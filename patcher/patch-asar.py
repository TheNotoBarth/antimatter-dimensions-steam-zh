#!/usr/bin/env python3
"""
Cross-platform incremental ASAR patcher for Antimatter Dimensions (Steam Zh-CN).
- Zero external dependencies (Python 3.8+ standard library only).
- Preserves native Electron / Steam Greenworks binaries, audio, video, and images.
- Automatically extracts the player's original Steam firebaseConfig for cloud saving.
- Automatically backs up the original app.asar and supports one-command restore.
- Verifies archive integrity after writing.
"""

import argparse
import json
import os
import re
import shutil
import struct
import sys
from pathlib import Path

OBSOLETE_ZH_FILES = {
    "AppFiles/js/zh-cn-catalog.js",
    "AppFiles/js/zh-cn-runtime.js",
    "AppFiles/stylesheets/fonts/LXGWWenKai-Medium.ttf",
    "AppFiles/stylesheets/fonts/OFL.txt",
}

FIREBASE_KEYS = ("apiKey", "authDomain", "databaseURL", "projectId", "storageBucket", "messagingSenderId", "appId")
FIREBASE_PATTERN = re.compile(rb"\s*,\s*".join(
    fr'(?:(?<!\w){key}|"{key}")\s*:\s*"([^"]+)"'.encode("ascii")
    for key in FIREBASE_KEYS
))


def read_asar_header(asar_path: Path):
    with open(asar_path, "rb") as f:
        prefix = f.read(16)
        if len(prefix) < 16:
            raise ValueError(f"Invalid ASAR file (too small): {asar_path}")
        payload_size, header_size, header_payload_size, str_len = struct.unpack("<IIII", prefix)
        if payload_size != 4:
            raise ValueError(f"Unexpected ASAR pickle prefix size: {payload_size}")
        header_bytes = f.read(str_len)
        header = json.loads(header_bytes.decode("utf-8"))
        data_offset = 8 + header_size
    return header, data_offset


def flatten_asar_entries(node, prefix=""):
    """Return list of (rel_path, meta_dict) for every file in header."""
    out = []
    files = node.get("files", {})
    for name, meta in files.items():
        rel = f"{prefix}/{name}" if prefix else name
        if "files" in meta:
            out.extend(flatten_asar_entries(meta, rel))
        else:
            out.append((rel, meta))
    return out


def read_asar_member(asar_path: Path, header: dict, data_offset: int, rel_path: str):
    node = header
    for part in rel_path.split("/"):
        files = node.get("files")
        if not files or part not in files:
            return None
        node = files[part]
    if node.get("unpacked"):
        return None
    offset = int(node["offset"])
    size = int(node["size"])
    with open(asar_path, "rb") as f:
        f.seek(data_offset + offset)
        return f.read(size)


def extract_firebase_config(app_js_bytes: bytes):
    if not app_js_bytes:
        return None
    m = FIREBASE_PATTERN.search(app_js_bytes)
    if not m:
        return None
    return dict(zip(FIREBASE_KEYS, (value.decode("utf-8") for value in m.groups())))


def detect_preserved_scripts(old_index_bytes: bytes):
    """Detect optional non-i18n user scripts (e.g. ad-points-chart.js) in previous index.html."""
    if not old_index_bytes:
        return []
    text = old_index_bytes.decode("utf-8", errors="replace")
    preserved = []
    for m in re.finditer(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>', text, re.IGNORECASE):
        src = m.group(1)
        if src in (
            "js/chunk-vendors.js",
            "js/app.js",
            "js/steam-firebase-config.js",
            "js/zh-cn-catalog.js",
            "js/zh-cn-runtime.js",
        ):
            continue
        preserved.append(m.group(0))
    return preserved


def insert_tree_entry(tree: dict, rel_path: str, entry: dict):
    parts = rel_path.split("/")
    cur = tree
    for part in parts[:-1]:
        files = cur.setdefault("files", {})
        if part not in files or "files" not in files[part]:
            files[part] = {"files": {}}
        cur = files[part]
    cur.setdefault("files", {})[parts[-1]] = entry


def write_asar(out_path: Path, file_specs: list):
    """
    file_specs: list of (rel_path, meta_template, data_source)
    where data_source is either:
      - None (for unpacked entries or symlinks)
      - bytes (in-memory replacement data)
      - (source_file_path, offset, size) (stream-copy from existing asar)
    """
    new_header = {"files": {}}
    cursor = 0
    ordered_writes = []

    for rel_path, meta_template, data_source in file_specs:
        if data_source is None:
            # Unpacked file or link — preserve metadata as-is
            entry = dict(meta_template)
            insert_tree_entry(new_header, rel_path, entry)
        elif isinstance(data_source, bytes):
            entry = {"size": len(data_source), "offset": str(cursor)}
            if meta_template.get("executable"):
                entry["executable"] = True
            insert_tree_entry(new_header, rel_path, entry)
            ordered_writes.append(("bytes", data_source))
            cursor += len(data_source)
        else:
            src_path, src_offset, src_size = data_source
            entry = {"size": src_size, "offset": str(cursor)}
            if meta_template.get("executable"):
                entry["executable"] = True
            insert_tree_entry(new_header, rel_path, entry)
            ordered_writes.append(("slice", src_path, src_offset, src_size))
            cursor += src_size

    header_json = json.dumps(new_header, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    str_len = len(header_json)
    pad = (4 - (str_len % 4)) % 4
    header_payload_size = 4 + str_len + pad
    header_size = 4 + header_payload_size
    prefix = struct.pack("<IIII", 4, header_size, header_payload_size, str_len)

    tmp_path = out_path.with_suffix(".asar.tmp")
    with open(tmp_path, "wb") as out_f:
        out_f.write(prefix)
        out_f.write(header_json)
        if pad:
            out_f.write(b"\x00" * pad)

        open_files = {}
        try:
            for item in ordered_writes:
                if item[0] == "bytes":
                    out_f.write(item[1])
                else:
                    _, src_path, src_offset, src_size = item
                    sf = open_files.get(src_path)
                    if sf is None:
                        sf = open(src_path, "rb")
                        open_files[src_path] = sf
                    sf.seek(src_offset)
                    remaining = src_size
                    while remaining > 0:
                        chunk = sf.read(min(remaining, 1024 * 1024))
                        if not chunk:
                            raise IOError(f"Unexpected EOF reading {src_path}")
                        out_f.write(chunk)
                        remaining -= len(chunk)
        finally:
            for sf in open_files.values():
                sf.close()

    os.replace(tmp_path, out_path)


def verify_asar(asar_path: Path):
    header, data_offset = read_asar_header(asar_path)
    total_size = asar_path.stat().st_size
    entries = flatten_asar_entries(header)
    checked = 0
    for rel, meta in entries:
        if meta.get("unpacked") or "link" in meta:
            continue
        off = int(meta["offset"])
        sz = int(meta["size"])
        if data_offset + off + sz > total_size:
            raise ValueError(f"Corrupt entry {rel}: exceeds archive size")
        checked += 1
    return checked


def collect_bundle_replacements(bundle_dir: Path):
    """Collect compiled frontend files to write into AppFiles/."""
    replacements = {}
    allowed_files = {
        "index.html",
        "js/app.js",
        "js/app.js.map",
        "js/chunk-vendors.js",
        "js/chunk-vendors.js.map",
        "js/steam-firebase-config.js",
        "stylesheets/theme-S4.css",
        "stylesheets/zh-cn.css",
        "stylesheets/fonts/ADNewsGlitch-Bold.woff2",
        "stylesheets/fonts/NotoSans-OFL.txt",
        "stylesheets/fonts/SourceHanSansCN-VF.woff2",
        "stylesheets/fonts/SourceHanSans-OFL.txt",
    }
    for rel in allowed_files:
        p = bundle_dir / rel
        if p.is_file():
            replacements[f"AppFiles/{rel}"] = p.read_bytes()
    if "AppFiles/js/app.js" not in replacements or "AppFiles/index.html" not in replacements:
        raise FileNotFoundError(f"Bundle directory missing required built files: {bundle_dir}")
    return replacements


def find_steam_game_dir():
    candidates = []
    if sys.platform == "win32":
        for drive in ["C", "D", "E", "F", "G"]:
            candidates.append(Path(f"{drive}:/SteamLibrary/steamapps/common/Antimatter Dimensions"))
            candidates.append(Path(f"{drive}:/Program Files (x86)/Steam/steamapps/common/Antimatter Dimensions"))
            candidates.append(Path(f"{drive}:/Program Files/Steam/steamapps/common/Antimatter Dimensions"))
    elif sys.platform == "darwin":
        candidates.append(Path.home() / "Library/Application Support/Steam/steamapps/common/Antimatter Dimensions")
    else:
        candidates.append(Path.home() / ".local/share/Steam/steamapps/common/Antimatter Dimensions")
        candidates.append(Path.home() / ".steam/steam/steamapps/common/Antimatter Dimensions")

    for c in candidates:
        if (c / "resources" / "app.asar").is_file():
            return c
    return None


def main():
    parser = argparse.ArgumentParser(description="Antimatter Dimensions Steam Zh-CN ASAR Patcher")
    parser.add_argument("--game-dir", type=Path, help="Path to Antimatter Dimensions game folder")
    parser.add_argument("--asar", type=Path, help="Direct path to resources/app.asar")
    parser.add_argument("--bundle", type=Path, help="Path to compiled dist-steam / payload directory")
    parser.add_argument("--restore", action="store_true", help="Restore original app.asar from backup")
    parser.add_argument("--verify", action="store_true", help="Verify ASAR integrity only")
    parser.add_argument("--no-preserve-mods", action="store_true", help="Do not preserve extra script tags in index.html")
    args = parser.parse_args()

    asar_path = args.asar
    if not asar_path:
        game_dir = args.game_dir or find_steam_game_dir()
        if not game_dir:
            print("ERROR: Could not locate Antimatter Dimensions installation. Pass --game-dir or --asar.", file=sys.stderr)
            sys.exit(1)
        asar_path = game_dir / "resources" / "app.asar"

    if not asar_path.is_file():
        print(f"ERROR: app.asar not found at {asar_path}", file=sys.stderr)
        sys.exit(1)

    backup_path = asar_path.with_name("app.asar.zh-cn-orig.bak")

    if args.verify:
        count = verify_asar(asar_path)
        print(f"OK: Verified {count} packed entries in {asar_path}")
        return

    if args.restore:
        if not backup_path.is_file():
            print(f"ERROR: Backup not found at {backup_path}", file=sys.stderr)
            sys.exit(1)
        shutil.copy2(backup_path, asar_path)
        count = verify_asar(asar_path)
        print(f"RESTORED: {asar_path} from {backup_path} ({count} entries verified)")
        return

    bundle_dir = args.bundle
    if not bundle_dir:
        script_dir = Path(__file__).resolve().parent
        for cand in [script_dir / "payload", script_dir.parent / "dist-steam"]:
            if (cand / "js" / "app.js").is_file():
                bundle_dir = cand
                break
    if not bundle_dir or not bundle_dir.is_dir():
        print("ERROR: Compiled bundle directory not found. Pass --bundle.", file=sys.stderr)
        sys.exit(1)

    if not backup_path.is_file():
        print(f"Backing up original app.asar -> {backup_path}")
        shutil.copy2(asar_path, backup_path)

    src_asar = backup_path if backup_path.is_file() else asar_path
    cur_header, cur_offset = read_asar_header(asar_path)
    src_header, src_offset = read_asar_header(src_asar)

    # Extract Firebase config from original app.js (or current app.js)
    orig_app_js = read_asar_member(src_asar, src_header, src_offset, "AppFiles/js/app.js")
    fb_cfg = extract_firebase_config(orig_app_js)
    if not fb_cfg:
        cur_app_js = read_asar_member(asar_path, cur_header, cur_offset, "AppFiles/js/app.js")
        fb_cfg = extract_firebase_config(cur_app_js)

    replacements = collect_bundle_replacements(bundle_dir)
    if fb_cfg:
        print("Preserved Steam Firebase Cloud Save config.")
        replacements["AppFiles/js/steam-firebase-config.js"] = (
            "window.__AD_FIREBASE_CONFIG__ = " + json.dumps(fb_cfg, ensure_ascii=False) + ";\n"
        ).encode("utf-8")
    else:
        print("NOTE: No Steam Firebase config detected in source app.js; using default stub.")

    # Preserve extra non-i18n user mods (such as ad-points-chart.js) if present
    if not args.no_preserve_mods:
        old_index = read_asar_member(asar_path, cur_header, cur_offset, "AppFiles/index.html")
        extra_tags = detect_preserved_scripts(old_index)
        if extra_tags:
            idx_html = replacements["AppFiles/index.html"].decode("utf-8")
            inject = "\n  " + "\n  ".join(extra_tags) + "\n</head>"
            idx_html = idx_html.replace("</head>", inject, 1)
            replacements["AppFiles/index.html"] = idx_html.encode("utf-8")
            print(f"Preserved {len(extra_tags)} existing third-party script tag(s) in index.html.")

    # Build new ASAR file table based on current asar (so extra files like ad-points-chart.js stay intact)
    existing_entries = flatten_asar_entries(cur_header)
    file_specs = []
    seen = set()

    for rel, meta in existing_entries:
        if rel in OBSOLETE_ZH_FILES:
            continue
        seen.add(rel)
        if rel in replacements:
            file_specs.append((rel, meta, replacements[rel]))
        elif meta.get("unpacked") or "link" in meta:
            file_specs.append((rel, meta, None))
        else:
            file_specs.append((rel, meta, (asar_path, cur_offset + int(meta["offset"]), int(meta["size"]))))

    for rel, data in sorted(replacements.items()):
        if rel not in seen:
            file_specs.append((rel, {}, data))

    print(f"Writing patched ASAR -> {asar_path} ({len(file_specs)} entries)...")
    write_asar(asar_path, file_specs)
    checked = verify_asar(asar_path)
    print(f"SUCCESS: Patched {asar_path} ({checked} packed entries verified).")


if __name__ == "__main__":
    main()
