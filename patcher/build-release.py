#!/usr/bin/env python3
"""
Package compiled dist-steam frontend bundle + zero-dependency patchers into a compact
GitHub Release zip (typically ~3-5 MB, no Steam/Electron proprietary binaries included).
"""

import argparse
import os
import zipfile
from pathlib import Path

PAYLOAD_FILES = [
    "index.html",
    "js/app.js",
    "js/chunk-vendors.js",
    "js/steam-firebase-config.js",
    "stylesheets/theme-S4.css",
    "stylesheets/zh-cn.css",
    "stylesheets/fonts/ADNewsGlitch-Bold.woff2",
    "stylesheets/fonts/NotoSans-OFL.txt",
    "stylesheets/fonts/SourceHanSansCN-VF.woff2",
    "stylesheets/fonts/SourceHanSans-OFL.txt",
]

PATCHER_FILES = [
    ("patcher/install-windows.ps1", "install-windows.ps1"),
    ("patcher/一键安装汉化.bat", "一键安装汉化.bat"),
    ("patcher/一键还原英文原版.bat", "一键还原英文原版.bat"),
    ("patcher/patch-asar.py", "patch-asar.py"),
    ("README.md", "README.md"),
    ("GLOSSARY.md", "GLOSSARY.md"),
    ("LICENSE", "LICENSE"),
    ("THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.md"),
]


def main():
    parser = argparse.ArgumentParser(description="Build GitHub Release zip package")
    parser.add_argument("--version", default="1.0.0", help="Release version tag")
    parser.add_argument("--include-maps", action="store_true", help="Include .js.map sourcemaps")
    args = parser.parse_args()

    repo = Path(__file__).resolve().parent.parent
    dist_dir = repo / "dist-steam"
    out_dir = repo / "release"
    out_dir.mkdir(exist_ok=True)
    zip_path = out_dir / f"Antimatter-Dimensions-Steam-ZhCN-v{args.version}.zip"

    files = list(PAYLOAD_FILES)
    if args.include_maps:
        files.extend(["js/app.js.map", "js/chunk-vendors.js.map"])

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel in files:
            src = dist_dir / rel
            if not src.is_file():
                raise FileNotFoundError(f"Missing built file: {src}. Run `npm run build:steam-release` first.")
            zf.write(src, f"payload/{rel}")
        for src_rel, dst_rel in PATCHER_FILES:
            src = repo / src_rel
            if src.is_file():
                zf.write(src, dst_rel)

    size_mb = zip_path.stat().st_size / (1024 * 1024)
    print(f"Created {zip_path} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
