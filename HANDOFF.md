# 交接文档（HANDOFF）— 《反物质维度》Steam 源码级完全汉化

> **给接手 AI 的说明**：本项目已完成全部架构、构建、打包安装器、核心逻辑汉化、绝大多数数据/剧情汉化与约 40% 的 Vue 组件汉化，当前代码 **`npm run build:steam-release` 已验证 0 报错编译通过**。请你严格按本文档完成剩余文件的汉化、编译校验、Git 阶段提交与 Steam 本地打补丁。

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

## 三、当前已完成部分（无需重做）

- ✅ **基础架构 & Steam 编译链**：`vue.config.js`（输出至 `dist-steam/`）、`public/index.html`、`public/stylesheets/zh-cn.css`、`public/js/steam-firebase-config.js`、`src/core/storage/firebase-config.js`（自动保留 Steam 云存档配置）。
- ✅ **核心格式化 & Steam 运行时**：`src/core/format.js`、`timespan.js`、`themes.js`、`notations.js`、`dimensions/dimension.js`、`src/steam/steam-runtime.js`、`steam-purchases.js`、`electron-runtime.js`。
- ✅ **全部 `src/core/`（非 secret-formula）**：69 个核心逻辑、自动购买器、天神、符文、存档、热键、自动机报错文件全部完成并提交（commit `d2ffe8d`）。
- ✅ **绝大部分 `src/core/secret-formula/`**：67/68 个含文本文件已完成（包括全部成就、隐藏成就、三大挑战、无限/永恒/现实/虚幻升级、复兴树、符文效果、炼金、七大天神机制与全部语录、天神导航、加成分解、自动机文档、更新日志、致谢、标签页等）。
- ✅ **滚动新闻（3/8）**：`src/core/secret-formula/news/part1.js`、`part4.js`、`part5.js` 已完成。
- ✅ **Vue 组件（121 个已完成）**：全部 `ui-modes/`、全部 `modals/` 根弹窗、`modals/catchup`、`modals/challenges`、`modals/cloud`、`modals/glyph-management`、`tabs/antimatter-dimensions/`、`tabs/infinity-dimensions/`、`tabs/infinity-upgrades/`、`tabs/break-infinity/` 等均已完成并编译通过。
- ✅ **跨平台补丁器 + GitHub Actions CI + 文档**：
  - `patcher/patch-asar.py`（跨平台 Python 3 增量 ASAR 补丁器，自动备份、自动提取原版 Steam Firebase 配置、自动保留已有插件如 `ad-points-chart.js`）
  - `patcher/install-windows.ps1` + `patcher/一键安装汉化.bat` + `patcher/一键还原英文原版.bat`（Windows 零依赖一键安装/还原）
  - `patcher/build-release.py`（打包轻量级 GitHub Release zip）
  - `.github/workflows/release-steam-zh.yml`、`README.md`、`THIRD_PARTY_NOTICES.md`、`GLOSSARY.md`

---

## 四、剩余待完成任务清单（按推荐顺序逐项完成）

### 任务 1：补完游戏指南 `src/core/secret-formula/h2p.js`（后半段 24 条）
- 前 24 条（第 1–605 行）已翻译完毕，**从第 606 行（`name: "Time Dilation"`）一直到文件末尾（第 1764 行）**共 24 条待翻译：
  `Time Dilation`, `Reality`, `Glyphs`, `Perks`, `Automator Overview`, `Automator Technical Details`, `Black Hole`, `Celestials`, `Teresa`, `Effarig`, `Advanced Glyph Mechanics`, `The Nameless Ones`, `Tesseracts`, `V`, `Ra`, `Glyph Alchemy Resources`, `Glyph Alchemy Reactions`, `Imaginary Machines`, `Lai'tela`, `Continuum`, `Singularities`, `Pelle`, `Pelle Strikes`, `The Galaxy Generator`。
- 翻译字段：`name`、`alias`、`info`（保留 HTML 标签），同时在 `tags` 数组中补充对应中文搜索词。
- 完成后运行 `npm run build:steam-release` 并 `git commit -m "feat(i18n): finish h2p.js localization"`。

### 任务 2：完成剩余 5 个滚动新闻分片（`src/core/secret-formula/news/`）
- [ ] `src/core/secret-formula/news/part2.js`
- [ ] `src/core/secret-formula/news/part3.js`
- [ ] `src/core/secret-formula/news/part6.js`
- [ ] `src/core/secret-formula/news/part7.js`
- [ ] `src/core/secret-formula/news/part8.js`
- 提示：每个文件约 185 条新闻，只需翻译 `text` / `get text()` / `onClick` 提示文字，**不要修改 `id`、`unlocked`、`chance`、`newsAnimSpd` 与 HTML/CSS**。每完成 1~2 个文件即可编译测试并 commit。

### 任务 3：完成剩余 182 个 Vue 组件（`src/components/`）
建议按模块分 4~5 次提交，每次改完 20~40 个文件就执行 `npm run build:steam-release` 验证编译并 `git commit`：

#### `src/components/ChallengeGrid.vue` (1 个文件)
- [ ] `src/components/ChallengeGrid.vue`

#### `src/components/DescriptionDisplay.vue` (1 个文件)
- [ ] `src/components/DescriptionDisplay.vue`

#### `src/components/ExpandingControlBox.vue` (1 个文件)
- [ ] `src/components/ExpandingControlBox.vue`

#### `src/components/GameUiComponentFixed.vue` (1 个文件)
- [ ] `src/components/GameUiComponentFixed.vue`

#### `src/components/GlyphTooltipEffect.vue` (1 个文件)
- [ ] `src/components/GlyphTooltipEffect.vue`

#### `src/components/HowToPlay.vue` (1 个文件)
- [ ] `src/components/HowToPlay.vue`

#### `src/components/SliderComponent.vue` (1 个文件)
- [ ] `src/components/SliderComponent.vue`

#### `src/components/modals/celestial-quotes` (2 个文件)
- [ ] `src/components/modals/celestial-quotes/CelestialQuoteHistoryDisplay.vue`
- [ ] `src/components/modals/celestial-quotes/CelestialQuoteLine.vue`

#### `src/components/modals/options` (15 个文件)
- [ ] `src/components/modals/options/InfoDisplayOptionsModal.vue`
- [ ] `src/components/modals/options/NewsOptionsModal.vue`
- [ ] `src/components/modals/options/NotationModal.vue`
- [ ] `src/components/modals/options/PreferredTreeModal.vue`
- [ ] `src/components/modals/options/SelectGlyphInfoDropdown.vue`
- [ ] `src/components/modals/options/glyph-appearance/CosmeticSetChoiceModal.vue`
- [ ] `src/components/modals/options/glyph-appearance/CosmeticSetDropdown.vue`
- [ ] `src/components/modals/options/glyph-appearance/GlyphCustomization.vue`
- [ ] `src/components/modals/options/glyph-appearance/GlyphCustomizationSingleType.vue`
- [ ] `src/components/modals/options/glyph-appearance/GlyphCustomizationSlidingWindow.vue`
- [ ] `src/components/modals/options/glyph-appearance/GlyphDisplayOptionsModal.vue`
- [ ] `src/components/modals/options/glyph-appearance/SingleGlyphAppearanceModal.vue`
- [ ] `src/components/modals/options/hidden-tabs/HiddenSubtabsButton.vue`
- [ ] `src/components/modals/options/hidden-tabs/HiddenTabGroup.vue`
- [ ] `src/components/modals/options/hidden-tabs/HiddenTabsModal.vue`

#### `src/components/modals/prestige` (11 个文件)
- [ ] `src/components/modals/prestige/DimensionBoostModal.vue`
- [ ] `src/components/modals/prestige/EnterCelestialsModal.vue`
- [ ] `src/components/modals/prestige/EnterCelestialsRaPet.vue`
- [ ] `src/components/modals/prestige/EnterDilationModal.vue`
- [ ] `src/components/modals/prestige/EternityModal.vue`
- [ ] `src/components/modals/prestige/ExitChallengeModal.vue`
- [ ] `src/components/modals/prestige/ExitDilationModal.vue`
- [ ] `src/components/modals/prestige/HardResetModal.vue`
- [ ] `src/components/modals/prestige/RealityModal.vue`
- [ ] `src/components/modals/prestige/ReplicantiGalaxyModal.vue`
- [ ] `src/components/modals/prestige/ResetRealityModal.vue`

#### `src/components/modals/secret-themes` (1 个文件)
- [ ] `src/components/modals/secret-themes/s12-games.js`

#### `src/components/modals/time-study-modal-preview` (1 个文件)
- [ ] `src/components/modals/time-study-modal-preview/StudyStringPreview.vue`

#### `src/components/tabs/alchemy` (2 个文件)
- [ ] `src/components/tabs/alchemy/AlchemyResourceInfo.vue`
- [ ] `src/components/tabs/alchemy/AlchemyTab.vue`

#### `src/components/tabs/autobuyers` (16 个文件)
- [ ] `src/components/tabs/autobuyers/AutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/AutobuyerDropdownEntry.vue`
- [ ] `src/components/tabs/autobuyers/AutobuyerInput.vue`
- [ ] `src/components/tabs/autobuyers/AutobuyerIntervalButton.vue`
- [ ] `src/components/tabs/autobuyers/AutobuyerModeButton.vue`
- [ ] `src/components/tabs/autobuyers/AutobuyerToggles.vue`
- [ ] `src/components/tabs/autobuyers/AutobuyersTab.vue`
- [ ] `src/components/tabs/autobuyers/BigCrunchAutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/DimensionAutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/DimensionBoostAutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/DimensionBulkButton.vue`
- [ ] `src/components/tabs/autobuyers/EternityAutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/GalaxyAutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/MultipleAutobuyersBox.vue`
- [ ] `src/components/tabs/autobuyers/RealityAutobuyerBox.vue`
- [ ] `src/components/tabs/autobuyers/TickspeedAutobuyerBox.vue`

#### `src/components/tabs/automator` (20 个文件)
- [ ] `src/components/tabs/automator/AutomatorBlockSingleInput.vue`
- [ ] `src/components/tabs/automator/AutomatorBlockSingleRow.vue`
- [ ] `src/components/tabs/automator/AutomatorBlocks.vue`
- [ ] `src/components/tabs/automator/AutomatorControls.vue`
- [ ] `src/components/tabs/automator/AutomatorDataTransferPage.vue`
- [ ] `src/components/tabs/automator/AutomatorDataTransferSingleEntry.vue`
- [ ] `src/components/tabs/automator/AutomatorDefinePage.vue`
- [ ] `src/components/tabs/automator/AutomatorDefineSingleEntry.vue`
- [ ] `src/components/tabs/automator/AutomatorDocs.vue`
- [ ] `src/components/tabs/automator/AutomatorDocsCommandList.vue`
- [ ] `src/components/tabs/automator/AutomatorDocsIntroPage.vue`
- [ ] `src/components/tabs/automator/AutomatorDocsManPage.vue`
- [ ] `src/components/tabs/automator/AutomatorDocsTemplateList.vue`
- [ ] `src/components/tabs/automator/AutomatorEditor.vue`
- [ ] `src/components/tabs/automator/AutomatorErrorPage.vue`
- [ ] `src/components/tabs/automator/AutomatorEventLog.vue`
- [ ] `src/components/tabs/automator/AutomatorModeSwitch.vue`
- [ ] `src/components/tabs/automator/AutomatorPointsList.vue`
- [ ] `src/components/tabs/automator/AutomatorScriptDropdownEntryList.vue`
- [ ] `src/components/tabs/automator/AutomatorTab.vue`

#### `src/components/tabs/black-hole` (5 个文件)
- [ ] `src/components/tabs/black-hole/BlackHoleChargingSliders.vue`
- [ ] `src/components/tabs/black-hole/BlackHoleStateRow.vue`
- [ ] `src/components/tabs/black-hole/BlackHoleTab.vue`
- [ ] `src/components/tabs/black-hole/BlackHoleUnlockButton.vue`
- [ ] `src/components/tabs/black-hole/BlackHoleUpgradeRow.vue`

#### `src/components/tabs/celestial-effarig` (1 个文件)
- [ ] `src/components/tabs/celestial-effarig/EffarigTab.vue`

#### `src/components/tabs/celestial-enslaved` (1 个文件)
- [ ] `src/components/tabs/celestial-enslaved/EnslavedTab.vue`

#### `src/components/tabs/celestial-laitela` (7 个文件)
- [ ] `src/components/tabs/celestial-laitela/AnnihilationButton.vue`
- [ ] `src/components/tabs/celestial-laitela/DarkMatterDimensionRow.vue`
- [ ] `src/components/tabs/celestial-laitela/LaitelaRunButton.vue`
- [ ] `src/components/tabs/celestial-laitela/LaitelaTab.vue`
- [ ] `src/components/tabs/celestial-laitela/SingularityMilestoneComponent.vue`
- [ ] `src/components/tabs/celestial-laitela/SingularityMilestonePane.vue`
- [ ] `src/components/tabs/celestial-laitela/SingularityPane.vue`

#### `src/components/tabs/celestial-navigation` (3 个文件)
- [ ] `src/components/tabs/celestial-navigation/CelestialNavigationTab.vue`
- [ ] `src/components/tabs/celestial-navigation/NodeOverlay.vue`
- [ ] `src/components/tabs/celestial-navigation/ProgressConnector.vue`

#### `src/components/tabs/celestial-pelle` (10 个文件)
- [ ] `src/components/tabs/celestial-pelle/ArmageddonButton.vue`
- [ ] `src/components/tabs/celestial-pelle/NewGame.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleBarPanel.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleGalaxyGeneratorPanel.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleRift.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleRiftBar.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleTab.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleUpgrade.vue`
- [ ] `src/components/tabs/celestial-pelle/PelleUpgradePanel.vue`
- [ ] `src/components/tabs/celestial-pelle/RemnantGainFactor.vue`

#### `src/components/tabs/celestial-ra` (4 个文件)
- [ ] `src/components/tabs/celestial-ra/RaPet.vue`
- [ ] `src/components/tabs/celestial-ra/RaPetLevelBar.vue`
- [ ] `src/components/tabs/celestial-ra/RaPetRemembranceButton.vue`
- [ ] `src/components/tabs/celestial-ra/RaTab.vue`

#### `src/components/tabs/celestial-teresa` (1 个文件)
- [ ] `src/components/tabs/celestial-teresa/TeresaTab.vue`

#### `src/components/tabs/celestial-v` (1 个文件)
- [ ] `src/components/tabs/celestial-v/VTab.vue`

#### `src/components/tabs/challenge-records` (1 个文件)
- [ ] `src/components/tabs/challenge-records/ChallengeRecordsList.vue`

#### `src/components/tabs/eternity-challenges` (1 个文件)
- [ ] `src/components/tabs/eternity-challenges/EternityChallengesTab.vue`

#### `src/components/tabs/eternity-milestones` (1 个文件)
- [ ] `src/components/tabs/eternity-milestones/EternityMilestonesTab.vue`

#### `src/components/tabs/eternity-upgrades` (2 个文件)
- [ ] `src/components/tabs/eternity-upgrades/EPMultiplierButton.vue`
- [ ] `src/components/tabs/eternity-upgrades/EternityUpgradesTab.vue`

#### `src/components/tabs/glyph-set-records` (1 个文件)
- [ ] `src/components/tabs/glyph-set-records/GlyphSetRecordsTab.vue`

#### `src/components/tabs/glyphs` (21 个文件)
- [ ] `src/components/tabs/glyphs/CurrentGlyphEffects.vue`
- [ ] `src/components/tabs/glyphs/EquippedGlyphs.vue`
- [ ] `src/components/tabs/glyphs/GlyphInventory.vue`
- [ ] `src/components/tabs/glyphs/GlyphLevelsAndWeights.vue`
- [ ] `src/components/tabs/glyphs/GlyphPeek.vue`
- [ ] `src/components/tabs/glyphs/GlyphsTab.vue`
- [ ] `src/components/tabs/glyphs/RealityAmplifyButton.vue`
- [ ] `src/components/tabs/glyphs/RealityReminder.vue`
- [ ] `src/components/tabs/glyphs/ResetRealityButton.vue`
- [ ] `src/components/tabs/glyphs/SacrificedGlyphs.vue`
- [ ] `src/components/tabs/glyphs/SingleGlyphCustomzationPanel.vue`
- [ ] `src/components/tabs/glyphs/sidebar/AutoSacrificeAdvancedTab.vue`
- [ ] `src/components/tabs/glyphs/sidebar/AutoSacrificeEffectTab.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphAutosortButtonGroup.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphCleanButtonGroup.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphFilterPanel.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphProtectedRowButtonGroup.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphRejectionPanel.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphSetSavePanel.vue`
- [ ] `src/components/tabs/glyphs/sidebar/GlyphSortButtonGroup.vue`
- [ ] `src/components/tabs/glyphs/sidebar/SelectedEffectToggle.vue`

#### `src/components/tabs/imaginary-upgrades` (1 个文件)
- [ ] `src/components/tabs/imaginary-upgrades/ImaginaryUpgradesTab.vue`

#### `src/components/tabs/infinity-challenges` (1 个文件)
- [ ] `src/components/tabs/infinity-challenges/InfinityChallengesTab.vue`

#### `src/components/tabs/normal-achievements` (2 个文件)
- [ ] `src/components/tabs/normal-achievements/NormalAchievement.vue`
- [ ] `src/components/tabs/normal-achievements/NormalAchievementsTab.vue`

#### `src/components/tabs/normal-challenges` (2 个文件)
- [ ] `src/components/tabs/normal-challenges/NormalChallengeBox.vue`
- [ ] `src/components/tabs/normal-challenges/NormalChallengesTab.vue`

#### `src/components/tabs/options-gameplay` (1 个文件)
- [ ] `src/components/tabs/options-gameplay/OptionsGameplayTab.vue`

#### `src/components/tabs/options-saving` (2 个文件)
- [ ] `src/components/tabs/options-saving/OptionsSavingTab.vue`
- [ ] `src/components/tabs/options-saving/SaveFileName.vue`

#### `src/components/tabs/options-visual` (4 个文件)
- [ ] `src/components/tabs/options-visual/OptionsVisualTab.vue`
- [ ] `src/components/tabs/options-visual/SelectNotationDropdown.vue`
- [ ] `src/components/tabs/options-visual/SelectSidebarDropdown.vue`
- [ ] `src/components/tabs/options-visual/SelectThemeDropdown.vue`

#### `src/components/tabs/past-prestige-runs` (2 个文件)
- [ ] `src/components/tabs/past-prestige-runs/PastPrestigeRunsContainer.vue`
- [ ] `src/components/tabs/past-prestige-runs/PastPrestigeRunsTab.vue`

#### `src/components/tabs/perks` (2 个文件)
- [ ] `src/components/tabs/perks/PerkPointLabel.vue`
- [ ] `src/components/tabs/perks/PerksTab.vue`

#### `src/components/tabs/reality-upgrades` (1 个文件)
- [ ] `src/components/tabs/reality-upgrades/RealityUpgradesTab.vue`

#### `src/components/tabs/replicanti` (3 个文件)
- [ ] `src/components/tabs/replicanti/ReplicantiGainText.vue`
- [ ] `src/components/tabs/replicanti/ReplicantiGalaxyButton.vue`
- [ ] `src/components/tabs/replicanti/ReplicantiTab.vue`

#### `src/components/tabs/secret-achievements` (1 个文件)
- [ ] `src/components/tabs/secret-achievements/SecretAchievementTab.vue`

#### `src/components/tabs/shop` (2 个文件)
- [ ] `src/components/tabs/shop/ShopButton.vue`
- [ ] `src/components/tabs/shop/ShopTab.vue`

#### `src/components/tabs/speedrun-milestones` (5 个文件)
- [ ] `src/components/tabs/speedrun-milestones/PreviousSpeedrunInfo.vue`
- [ ] `src/components/tabs/speedrun-milestones/PreviousSpeedrunTab.vue`
- [ ] `src/components/tabs/speedrun-milestones/SpeedrunMilestoneCompare.vue`
- [ ] `src/components/tabs/speedrun-milestones/SpeedrunMilestoneSingle.vue`
- [ ] `src/components/tabs/speedrun-milestones/SpeedrunMilestonesTab.vue`

#### `src/components/tabs/statistics` (4 个文件)
- [ ] `src/components/tabs/statistics/MultiplierBreakdownEntry.vue`
- [ ] `src/components/tabs/statistics/MultiplierBreakdownTab.vue`
- [ ] `src/components/tabs/statistics/StatisticsTab.vue`
- [ ] `src/components/tabs/statistics/matter-scale.js`

#### `src/components/tabs/time-dilation` (2 个文件)
- [ ] `src/components/tabs/time-dilation/DilationButton.vue`
- [ ] `src/components/tabs/time-dilation/TimeDilationTab.vue`

#### `src/components/tabs/time-dimensions` (4 个文件)
- [ ] `src/components/tabs/time-dimensions/ClassicTimeDimensionRow.vue`
- [ ] `src/components/tabs/time-dimensions/ClassicTimeDimensionsTab.vue`
- [ ] `src/components/tabs/time-dimensions/ModernTimeDimensionRow.vue`
- [ ] `src/components/tabs/time-dimensions/ModernTimeDimensionsTab.vue`

#### `src/components/tabs/time-studies` (8 个文件)
- [ ] `src/components/tabs/time-studies/DilationTimeStudy.vue`
- [ ] `src/components/tabs/time-studies/ECTimeStudy.vue`
- [ ] `src/components/tabs/time-studies/EnslavedTimeStudy.vue`
- [ ] `src/components/tabs/time-studies/SecretTimeStudy.vue`
- [ ] `src/components/tabs/time-studies/TimeStudiesTab.vue`
- [ ] `src/components/tabs/time-studies/tt-shop/TimeStudySaveLoadButton.vue`
- [ ] `src/components/tabs/time-studies/tt-shop/TimeTheoremBuyButton.vue`
- [ ] `src/components/tabs/time-studies/tt-shop/TimeTheoremShop.vue`

> 特别提醒：检查 `src/components/modals/options/SelectNotationModal.vue`（或记数法选择按钮组件），确保展示记数法名字时优先使用 `notation.displayName || notation.name`，内部赋值仍用 `notation.name`。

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
python patcher/build-release.py --version 1.0.0
```
检查生成 `release/Antimatter-Dimensions-Steam-ZhCN-v1.0.0.zip`（约 3~5 MB）。

### 3. 应用到用户本地 Steam 游戏目录（含自动备份与插件保留）
先确认游戏未运行，然后执行：
```powershell
python patcher/patch-asar.py --game-dir "D:\SteamLibrary\steamapps\common\Antimatter Dimensions" --bundle dist-steam
```
验证输出：
- 自动将当前 `app.asar` 备份为 `app.asar.zh-cn-orig.bak`；
- 自动提取并写入原版 Steam Firebase 云存档配置（`Preserved Steam Firebase Cloud Save config.`）；
- 自动保留用户原有的 `ad-points-chart.js` 插件（`Preserved 1 existing third-party script tag(s)`）；
- 输出 `SUCCESS: Patched ... (... packed entries verified).`。

### 4. 提交最终 Git 记录并清理 `HANDOFF.md`（可选）
确认 `git status` 干净，所有代码均已提交到 `main` 分支，即可向用户汇报完成！
