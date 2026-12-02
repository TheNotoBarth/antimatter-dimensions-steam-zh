# 《反物质维度》Steam 源码级完全汉化 Mod

本项目基于官方开源仓库 [IvarK/AntimatterDimensionsSourceCode](https://github.com/IvarK/AntimatterDimensionsSourceCode)（MIT 许可证）制作，为 **Steam 版《反物质维度》（Antimatter Dimensions）** 提供**源码级编译完全汉化**。

## 特性亮点

- **真正源码级完全汉化**：直接基于官方 Vue 2 + Steam 前端源码编译，彻底告别外挂式 DOM 文本替换带来的漏翻、错翻、闪烁与性能开销。
- **核心术语对齐官方手机版**：所有核心专有名词严格与《反物质维度》官方手机端中文保持一致（详见 [GLOSSARY.md](./GLOSSARY.md)），并针对中文习惯重写了复数与时间格式化逻辑（`format.js` / `timespan.js`）。
- **100% 保留 Steam 功能与兼容性**：
  - 完整保留 **Steam 成就**、**Steam 云存档（自动从原版提取配置）**、**Discord Rich Presence** 及 **商店**功能；
  - 完整保留 **Automator 自动机英文脚本语法**，社区攻略脚本可直接复制运行；
  - 完整保留存档、时间研究树导入串、符文筛选字符串、主题与记数法存档字段互通；
  - 自动兼容保留用户已安装的第三方辅助脚本（如点数图表插件等）。
- **零依赖、跨平台一键安装**：只替换前端构建产物，不分发任何官方音视频与平台原生二进制模块，安装包仅数 MB。

---

## 玩家安装指南

### Windows 玩家（推荐，无需任何额外软件）
1. 前往本仓库 **Releases** 页面，下载最新版的 `Antimatter-Dimensions-Steam-ZhCN-v*.zip` 并解压。
2. 确保游戏已关闭，双击运行 **`一键安装汉化.bat`**。
   - 脚本会自动检测你的 Steam 库目录（找不到时会弹出文件夹选择框）；
   - 首次安装会自动将原版备份为 `resources/app.asar.zh-cn-orig.bak`；
   - 安装完成后直接从 Steam 启动游戏即可。
3. **还原英文原版**：双击 **`一键还原英文原版.bat`**，或在 Steam 库中右键游戏 → 属性 → 已安装文件 → 点击 **“验证游戏文件的完整性”** 即可 100% 无损还原。

### macOS / Linux 玩家（Python 3 一键安装）
```bash
# 安装汉化
python3 patch-asar.py --game-dir "/path/to/Antimatter Dimensions"

# 还原原版
python3 patch-asar.py --game-dir "/path/to/Antimatter Dimensions" --restore
```

---

## 开发者从源码自行构建

```bash
# 1. 安装依赖
npm install --legacy-peer-deps

# 2. 编译 Steam 专用前端产物（输出至 dist-steam/）
npm run build:steam-release

# 3. 打包可发布的轻量级压缩包（输出至 release/）
python patcher/build-release.py --version 1.0.0

# 4. 或直接应用到本地 Steam 安装目录
python patcher/patch-asar.py --bundle dist-steam
```

---

## 许可与致谢

- 原版游戏源代码版权归 Hevipelle / IvarK 及社区贡献者所有，遵循 **MIT License**（见 [LICENSE](./LICENSE) 与 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)）。
- 感谢 [@Smirk1921](https://github.com/Smirk1921) 整理和维护 [AD-Zh-CN-Patch](https://github.com/Smirk1921/AD-Zh-CN-Patch) 的中文词库。本项目的大部分新闻译文取自该词库。
- 本汉化 Mod 为免费非商业社区开源项目，不包含任何官方闭源二进制文件或非开源素材。
