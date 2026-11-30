<#
.SYNOPSIS
  《反物质维度》Steam 源码级完全汉化 — 零依赖 Windows 一键安装 / 还原脚本
  无需安装 Node.js、Python 或 7-Zip，直接使用 Windows 内置 PowerShell 修补本地 app.asar。
#>
param(
  [switch]$Restore,
  [string]$GameDir = ""
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$ObsoleteFiles = @(
  "AppFiles/js/zh-cn-catalog.js",
  "AppFiles/js/zh-cn-runtime.js",
  "AppFiles/stylesheets/fonts/LXGWWenKai-Medium.ttf",
  "AppFiles/stylesheets/fonts/OFL.txt"
)

function Find-SteamGameDir {
  $steamPaths = @()
  foreach ($reg in @(
    "HKCU:\Software\Valve\Steam",
    "HKLM:\SOFTWARE\WOW6432Node\Valve\Steam",
    "HKLM:\SOFTWARE\Valve\Steam"
  )) {
    if (Test-Path $reg) {
      $p = (Get-ItemProperty -Path $reg -ErrorAction SilentlyContinue).SteamPath
      if (-not $p) { $p = (Get-ItemProperty -Path $reg -ErrorAction SilentlyContinue).InstallPath }
      if ($p) { $steamPaths += $p.Replace("/", "\") }
    }
  }

  $libraryRoots = New-Object System.Collections.Generic.List[string]
  foreach ($sp in ($steamPaths | Select-Object -Unique)) {
    if (Test-Path $sp) { $libraryRoots.Add($sp) }
    $vdf = Join-Path $sp "steamapps\libraryfolders.vdf"
    if (Test-Path $vdf) {
      $content = Get-Content -LiteralPath $vdf -Raw -Encoding UTF8
      foreach ($m in [regex]::Matches($content, '"path"\s+"([^"]+)"')) {
        $lp = $m.Groups[1].Value.Replace("\\", "\")
        if (Test-Path $lp) { $libraryRoots.Add($lp) }
      }
    }
  }
  foreach ($drv in @("C", "D", "E", "F", "G")) {
    $cand = "${drv}:\SteamLibrary"
    if (Test-Path $cand) { $libraryRoots.Add($cand) }
  }

  foreach ($root in ($libraryRoots | Select-Object -Unique)) {
    $game = Join-Path $root "steamapps\common\Antimatter Dimensions"
    if (Test-Path (Join-Path $game "resources\app.asar")) {
      return $game
    }
  }
  return $null
}

function Prompt-SelectGameDir {
  Add-Type -AssemblyName System.Windows.Forms
  $dlg = New-Object System.Windows.Forms.FolderBrowserDialog
  $dlg.Description = "请选择《反物质维度》(Antimatter Dimensions) 的 Steam 安装目录"
  if ($dlg.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
    return $dlg.SelectedPath
  }
  return $null
}

function Read-AsarHeader([string]$AsarPath) {
  $fs = [System.IO.File]::OpenRead($AsarPath)
  try {
    $br = New-Object System.IO.BinaryReader($fs)
    $payloadSize = $br.ReadUInt32()
    $headerSize = $br.ReadUInt32()
    $headerPayloadSize = $br.ReadUInt32()
    $strLen = $br.ReadUInt32()
    if ($payloadSize -ne 4) { throw "无效的 ASAR 文件头: $AsarPath" }
    $jsonBytes = $br.ReadBytes([int]$strLen)
    $jsonText = [System.Text.Encoding]::UTF8.GetString($jsonBytes)
    Add-Type -AssemblyName System.Web.Extensions
    $ser = New-Object System.Web.Script.Serialization.JavaScriptSerializer
    $ser.MaxJsonLength = 67108864
    $header = $ser.DeserializeObject($jsonText)
    return @{ Header = $header; DataOffset = [int64](8 + $headerSize) }
  } finally {
    $fs.Dispose()
  }
}

function Flatten-AsarTree($Node, [string]$Prefix, $List) {
  $files = $Node["files"]
  if ($null -eq $files) { return }
  foreach ($key in $files.Keys) {
    $meta = $files[$key]
    $rel = if ($Prefix) { "$Prefix/$key" } else { $key }
    if ($meta -is [System.Collections.IDictionary] -and $meta.ContainsKey("files")) {
      Flatten-AsarTree $meta $rel $List
    } else {
      $List.Add(@{ Path = $rel; Meta = $meta })
    }
  }
}

function Read-AsarMemberBytes([string]$AsarPath, $Header, [int64]$DataOffset, [string]$RelPath) {
  $node = $Header
  foreach ($part in $RelPath.Split("/")) {
    if (-not $node.ContainsKey("files") -or -not $node["files"].ContainsKey($part)) { return $null }
    $node = $node["files"][$part]
  }
  if ($node.ContainsKey("unpacked") -and $node["unpacked"]) { return $null }
  $off = [int64]$node["offset"]
  $sz = [int]$node["size"]
  $fs = [System.IO.File]::OpenRead($AsarPath)
  try {
    $fs.Seek($DataOffset + $off, [System.IO.SeekOrigin]::Begin) | Out-Null
    $buf = New-Object byte[] $sz
    $read = 0
    while ($read -lt $sz) {
      $n = $fs.Read($buf, $read, $sz - $read)
      if ($n -le 0) { break }
      $read += $n
    }
    return $buf
  } finally {
    $fs.Dispose()
  }
}

function Insert-AsarEntry($Tree, [string]$RelPath, $Entry) {
  $parts = $RelPath.Split("/")
  $cur = $Tree
  for ($i = 0; $i -lt $parts.Length - 1; $i++) {
    $p = $parts[$i]
    if (-not $cur.ContainsKey("files")) {
      $cur["files"] = New-Object "System.Collections.Generic.Dictionary[string,object]"
    }
    if (-not $cur["files"].ContainsKey($p)) {
      $sub = New-Object "System.Collections.Generic.Dictionary[string,object]"
      $sub["files"] = New-Object "System.Collections.Generic.Dictionary[string,object]"
      $cur["files"][$p] = $sub
    }
    $cur = $cur["files"][$p]
  }
  if (-not $cur.ContainsKey("files")) {
    $cur["files"] = New-Object "System.Collections.Generic.Dictionary[string,object]"
  }
  $cur["files"][$parts[$parts.Length - 1]] = $Entry
}

# 1. Check running game
$running = Get-Process -Name "Antimatter Dimensions" -ErrorAction SilentlyContinue
if ($running) {
  Write-Host "[警告] 检测到《反物质维度》正在运行，请先关闭游戏再重新执行本脚本！" -ForegroundColor Yellow
  exit 1
}

# 2. Locate game directory
if (-not $GameDir) {
  $GameDir = Find-SteamGameDir
}
if (-not $GameDir -or -not (Test-Path (Join-Path $GameDir "resources\app.asar"))) {
  Write-Host "未能自动定位 Steam 游戏目录，请在弹出的窗口中手动选择 Antimatter Dimensions 文件夹..." -ForegroundColor Yellow
  $GameDir = Prompt-SelectGameDir
}
if (-not $GameDir -or -not (Test-Path (Join-Path $GameDir "resources\app.asar"))) {
  Write-Host "[错误] 未找到 resources\app.asar，操作已取消。" -ForegroundColor Red
  exit 1
}

$AsarPath = Join-Path $GameDir "resources\app.asar"
$BackupPath = Join-Path $GameDir "resources\app.asar.zh-cn-orig.bak"
Write-Host "游戏目录: $GameDir" -ForegroundColor Cyan

# 3. Restore mode
if ($Restore) {
  if (-not (Test-Path $BackupPath)) {
    Write-Host "[错误] 未找到备份文件: $BackupPath" -ForegroundColor Red
    Write-Host "提示: 你也可以在 Steam 库中右键游戏 -> 属性 -> 已安装文件 -> 验证游戏文件的完整性来还原原版。" -ForegroundColor Yellow
    exit 1
  }
  Copy-Item -LiteralPath $BackupPath -Destination $AsarPath -Force
  Write-Host "[成功] 已从备份还原英文原版 app.asar！" -ForegroundColor Green
  exit 0
}

# 4. Locate payload
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PayloadDir = Join-Path $ScriptDir "payload"
if (-not (Test-Path (Join-Path $PayloadDir "js\app.js"))) {
  $PayloadDir = Join-Path (Split-Path -Parent $ScriptDir) "dist-steam"
}
if (-not (Test-Path (Join-Path $PayloadDir "js\app.js"))) {
  Write-Host "[错误] 未找到编译好的汉化文件目录 (payload 或 dist-steam)。" -ForegroundColor Red
  exit 1
}

# 5. Backup original app.asar once
if (-not (Test-Path $BackupPath)) {
  Write-Host "正在备份原版 app.asar -> app.asar.zh-cn-orig.bak ..."
  Copy-Item -LiteralPath $AsarPath -Destination $BackupPath -Force
}

# 6. Read existing ASAR and extract Firebase config & third-party scripts
$curInfo = Read-AsarHeader $AsarPath
$bakInfo = Read-AsarHeader $BackupPath

$origAppJs = Read-AsarMemberBytes $BackupPath $bakInfo.Header $bakInfo.DataOffset "AppFiles/js/app.js"
if ($null -eq $origAppJs) {
  $origAppJs = Read-AsarMemberBytes $AsarPath $curInfo.Header $curInfo.DataOffset "AppFiles/js/app.js"
}

$fbJson = $null
if ($null -ne $origAppJs) {
  $ascii = [System.Text.Encoding]::ASCII.GetString($origAppJs)
  $m = [regex]::Match($ascii, 'apiKey\s*:\s*"([^"]+)"\s*,\s*authDomain\s*:\s*"([^"]+)"\s*,\s*databaseURL\s*:\s*"([^"]+)"\s*,\s*projectId\s*:\s*"([^"]+)"\s*,\s*storageBucket\s*:\s*"([^"]+)"\s*,\s*messagingSenderId\s*:\s*"([^"]+)"\s*,\s*appId\s*:\s*"([^"]+)"')
  if ($m.Success) {
    $fbObj = [ordered]@{
      apiKey = $m.Groups[1].Value
      authDomain = $m.Groups[2].Value
      databaseURL = $m.Groups[3].Value
      projectId = $m.Groups[4].Value
      storageBucket = $m.Groups[5].Value
      messagingSenderId = $m.Groups[6].Value
      appId = $m.Groups[7].Value
    }
    $fbJson = ($fbObj | ConvertTo-Json -Compress)
    Write-Host "已自动提取并保留 Steam 云存档配置 (Firebase)。" -ForegroundColor Green
  }
}

# 7. Load payload replacements
$Replacements = New-Object "System.Collections.Generic.Dictionary[string,byte[]]"
foreach ($rel in @(
  "index.html",
  "js/app.js",
  "js/app.js.map",
  "js/chunk-vendors.js",
  "js/chunk-vendors.js.map",
  "js/steam-firebase-config.js",
  "stylesheets/zh-cn.css"
)) {
  $fp = Join-Path $PayloadDir ($rel.Replace("/", "\"))
  if (Test-Path $fp) {
    $Replacements["AppFiles/$rel"] = [System.IO.File]::ReadAllBytes($fp)
  }
}

if ($fbJson) {
  $Replacements["AppFiles/js/steam-firebase-config.js"] = [System.Text.Encoding]::UTF8.GetBytes("window.__AD_FIREBASE_CONFIG__ = $fbJson;`n")
}

# Preserve existing non-i18n user scripts (e.g. ad-points-chart.js)
$oldIndexBytes = Read-AsarMemberBytes $AsarPath $curInfo.Header $curInfo.DataOffset "AppFiles/index.html"
if ($null -ne $oldIndexBytes) {
  $oldIndexText = [System.Text.Encoding]::UTF8.GetString($oldIndexBytes)
  $extraScripts = New-Object System.Collections.Generic.List[string]
  foreach ($m in [regex]::Matches($oldIndexText, '<script\b[^>]*\bsrc=["'']([^"'']+)["''][^>]*>\s*</script>', 'IgnoreCase')) {
    $src = $m.Groups[1].Value
    if ($src -notin @("js/chunk-vendors.js", "js/app.js", "js/steam-firebase-config.js", "js/zh-cn-catalog.js", "js/zh-cn-runtime.js")) {
      $extraScripts.Add($m.Value)
    }
  }
  if ($extraScripts.Count -gt 0) {
    $newIdx = [System.Text.Encoding]::UTF8.GetString($Replacements["AppFiles/index.html"])
    $inject = "`n  " + ($extraScripts -join "`n  ") + "`n</head>"
    $newIdx = $newIdx.Replace("</head>", $inject)
    $Replacements["AppFiles/index.html"] = [System.Text.Encoding]::UTF8.GetBytes($newIdx)
    Write-Host "已自动保留 $($extraScripts.Count) 个已有扩展脚本 (如图表插件等)。" -ForegroundColor Green
  }
}

# 8. Rebuild ASAR cleanly
$Existing = New-Object System.Collections.Generic.List[object]
Flatten-AsarTree $curInfo.Header "" $Existing

$NewTree = New-Object "System.Collections.Generic.Dictionary[string,object]"
$NewTree["files"] = New-Object "System.Collections.Generic.Dictionary[string,object]"
$Writes = New-Object System.Collections.Generic.List[object]
$Seen = New-Object "System.Collections.Generic.HashSet[string]"
[int64]$Cursor = 0

foreach ($item in $Existing) {
  $rel = $item.Path
  $meta = $item.Meta
  if ($ObsoleteFiles -contains $rel) { continue }
  $Seen.Add($rel) | Out-Null

  if ($Replacements.ContainsKey($rel)) {
    $bytes = $Replacements[$rel]
    $entry = New-Object "System.Collections.Generic.Dictionary[string,object]"
    $entry["size"] = $bytes.Length
    $entry["offset"] = $Cursor.ToString()
    if ($meta.ContainsKey("executable") -and $meta["executable"]) { $entry["executable"] = $true }
    Insert-AsarEntry $NewTree $rel $entry
    $Writes.Add(@{ Kind = "bytes"; Data = $bytes })
    $Cursor += $bytes.Length
  } elseif (($meta.ContainsKey("unpacked") -and $meta["unpacked"]) -or $meta.ContainsKey("link")) {
    Insert-AsarEntry $NewTree $rel $meta
  } else {
    $sz = [int64]$meta["size"]
    $origOff = [int64]$meta["offset"]
    $entry = New-Object "System.Collections.Generic.Dictionary[string,object]"
    $entry["size"] = $sz
    $entry["offset"] = $Cursor.ToString()
    if ($meta.ContainsKey("executable") -and $meta["executable"]) { $entry["executable"] = $true }
    Insert-AsarEntry $NewTree $rel $entry
    $Writes.Add(@{ Kind = "slice"; Offset = ($curInfo.DataOffset + $origOff); Size = $sz })
    $Cursor += $sz
  }
}

foreach ($rel in ($Replacements.Keys | Sort-Object)) {
  if (-not $Seen.Contains($rel)) {
    $bytes = $Replacements[$rel]
    $entry = New-Object "System.Collections.Generic.Dictionary[string,object]"
    $entry["size"] = $bytes.Length
    $entry["offset"] = $Cursor.ToString()
    Insert-AsarEntry $NewTree $rel $entry
    $Writes.Add(@{ Kind = "bytes"; Data = $bytes })
    $Cursor += $bytes.Length
  }
}

Add-Type -AssemblyName System.Web.Extensions
$ser = New-Object System.Web.Script.Serialization.JavaScriptSerializer
$ser.MaxJsonLength = 67108864
$headerJsonBytes = [System.Text.Encoding]::UTF8.GetBytes($ser.Serialize($NewTree))
[uint32]$strLen = $headerJsonBytes.Length
[uint32]$pad = (4 - ($strLen % 4)) % 4
[uint32]$headerPayloadSize = 4 + $strLen + $pad
[uint32]$headerSize = 4 + $headerPayloadSize

$TmpPath = "$AsarPath.tmp"
Write-Host "正在写入汉化版 app.asar ..."
$inFs = [System.IO.File]::OpenRead($AsarPath)
$outFs = [System.IO.File]::Create($TmpPath)
try {
  $bw = New-Object System.IO.BinaryWriter($outFs)
  $bw.Write([uint32]4)
  $bw.Write($headerSize)
  $bw.Write($headerPayloadSize)
  $bw.Write($strLen)
  $bw.Write($headerJsonBytes)
  if ($pad -gt 0) { $bw.Write((New-Object byte[] $pad)) }
  $bw.Flush()

  $buf = New-Object byte[] (1024 * 1024)
  foreach ($w in $Writes) {
    if ($w.Kind -eq "bytes") {
      $outFs.Write($w.Data, 0, $w.Data.Length)
    } else {
      $inFs.Seek($w.Offset, [System.IO.SeekOrigin]::Begin) | Out-Null
      [int64]$rem = $w.Size
      while ($rem -gt 0) {
        $toRead = [int][Math]::Min($rem, $buf.Length)
        $n = $inFs.Read($buf, 0, $toRead)
        if ($n -le 0) { throw "读取原 app.asar 时意外到达文件末尾" }
        $outFs.Write($buf, 0, $n)
        $rem -= $n
      }
    }
  }
} finally {
  $outFs.Dispose()
  $inFs.Dispose()
}

Move-Item -LiteralPath $TmpPath -Destination $AsarPath -Force

# 9. Quick read-back verification
$ver = Read-AsarHeader $AsarPath
$verList = New-Object System.Collections.Generic.List[object]
Flatten-AsarTree $ver.Header "" $verList
Write-Host ""
Write-Host "==============================================" -ForegroundColor Green
Write-Host "  安装成功！共校验 $($verList.Count) 个归档条目。" -ForegroundColor Green
Write-Host "  现在可以直接从 Steam 启动《反物质维度》！" -ForegroundColor Green
Write-Host "==============================================" -ForegroundColor Green
