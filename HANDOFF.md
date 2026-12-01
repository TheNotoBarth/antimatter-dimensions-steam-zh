# 交接文档（HANDOFF）— 《反物质维度》Steam 源码级完全汉化

交接状态：第四节的汉化工作已经完成。本文件保留项目约束、完成范围和 Steam 版验收步骤。

---

## 一、项目基本信息
- **仓库目录**：`C:\Users\Noto\Desktop\project\antimatter-dimensions-steam-zh`
- **Steam 游戏目录**：`D:\SteamLibrary\steamapps\common\Antimatter Dimensions`
- **核心目标**：为 Steam 版《反物质维度》（Antimatter Dimensions）完成源码级简体中文汉化，核心专有名词严格对齐官方手机版（见根目录 `GLOSSARY.md`），其余说明/剧情自然流畅翻译即可。
- **验收要求**：用户说明**完成后无需启动游戏实机游玩验证**，但必须保证 **`npm run build:steam-release` 0 报错编译通过**、生成 Release 压缩包，并使用补丁器安全打补丁到 Steam 目录。

---

## 二、铁律（改代码前必读，绝对不能违反！）

1. **必须先读根目录 `GLOSSARY.md`**，所有游戏专有名词严格按表翻译（例如：`Time Theorems` = **时间之理**、`Perks` = **复兴**、`Perk Shop` = **复兴商店**、`Effarig` = **鹿颈长**、`The Nameless Ones` = **无名氏**、`Ra` = **太阳神**、`Lai'tela` = **莱特拉**、`Pelle` = **佩勒**、`Multiplier Breakdown` = **加成分解**）。
2. **绝对禁止翻译以下内容**：
   - **Automator 自动机脚本 DSL 关键字与命令代码**（如 `studies load`, `infinity`, `eternity`, `reality`, `auto`, `if`, `while`, `until`, `wait`, `notify`, `pause`, `black hole` 等；在 `components/tabs/automator/` 中只翻按钮、标题、提示、说明，绝不改命令代码和关键字）。
   - **Vue 组件 `name`、props 键名、`data()` 字段名、`player.*` 路径、CSS 类名（`class="..."`）、`<style>` 区块、内部事件名**。
   - **内部 ID / Key**：`Theme.name`、`Notation.name`（显示记数法名称时用 `notation.displayName || notation.name`，但选择/比较仍用 `notation.name`）、符文类型 `id`（`"power"`, `"infinity"` 等）、存档序列化键名、时间研究树导入串、Steam 成就 ID。
   - **`news/part*.js` 中的 `id`、`unlocked`、`chance`、`newsAnimSpd`、HTML 标签与 `${...}` 表达式**。
3. **维度序数注意**：`DimensionState.displayName` 和 `shortDisplayName` 已改为 `"第一"`～`"第八"`，在 Vue 中拼接时直接写 `${dim.shortDisplayName}反物质维度` 即可得到 `"第一反物质维度"`（不要额外加 `"第"` 或英文空格）。
4. **复数注意**：`format.js` 中的 `pluralize()` 已适配中文，不会自动加 `s`，`quantify("反物质", ...)` 可安全传入中文名词。
5. **小步提交 + 频繁编译检查**：每完成 1~2 个目录/任务就跑一次 `npm run build:steam-release` 检查有无语法错误，通过后立即 `git commit` 存阶段性成果！

---

## 三、现有实现

- Steam 构建输出到 `dist-steam/`。补丁器替换前端构建产物，包含简体中文界面和离线可用的思源黑体。
- Windows 用户可用压缩包中的一键安装与还原脚本。跨平台补丁器为 `patcher/patch-asar.py`，可保留原版备份与 Steam Firebase 云存档配置。
- 用户安装与源码构建见 [README.md](README.md)，术语以 [GLOSSARY.md](GLOSSARY.md) 为准，字体和译文来源见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

## 四、已完成的汉化任务

- [x] `src/core/secret-formula/h2p.js` 后半段的 24 条游戏指南已翻译并对照复核。
- [x] `src/core/secret-formula/news/` 的 `part2.js`、`part3.js`、`part6.js`、`part7.js`、`part8.js` 共 922 条新闻已翻译并对照复核。
- [x] 原清单中的 182 个组件及相关数据文件已按模块处理。后续扫描覆盖了全部 Vue 组件，补齐了永恒挑战子组件、升级费用和设置控件等可见文案。

原文件清单可通过本文件的 Git 历史查阅。各批次均已提交并通过 Steam 版编译。

---

## 五、全部汉化完成后的收尾步骤（按顺序执行）

### 1. 全量编译校验
```powershell
cd C:\Users\Noto\Desktop\project\antimatter-dimensions-steam-zh
npm run build:steam-release
```
确认输出 `DONE Compiled successfully` 且无报错。

### 2. 打包 GitHub Release 压缩包
```powershell
python patcher/build-release.py --version 1.0.3
```
将示例中的版本号换成本次打包版本。确认压缩包包含构建产物、Windows 安装脚本以及思源黑体和许可文件。

### 3. 应用到用户本地 Steam 游戏目录（含自动备份与插件保留）
先确认游戏未运行，然后执行：
```powershell
python patcher/patch-asar.py --game-dir "D:\SteamLibrary\steamapps\common\Antimatter Dimensions" --bundle dist-steam
```
验证输出：
- 首次安装生成 `app.asar.zh-cn-orig.bak`。已有备份继续保留。
- 提取并写入 Steam Firebase 云存档配置（`Preserved Steam Firebase Cloud Save config.`）。
- 仅在当前安装存在需保留的第三方脚本时输出对应的保留记录。
- 输出 `SUCCESS: Patched ... (... packed entries verified).`。

### 4. 提交最终 Git 记录
确认 `git status` 干净，所有代码均已提交到 `main` 分支，即可向用户汇报完成！
