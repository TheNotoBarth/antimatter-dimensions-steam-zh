import { DC } from "../constants";

import { credits } from "@/core/secret-formula/credits";

export const h2p = {
  /**
   * @template
   * {
   *  @property {String} name   Internal name for the tab entry
   *  @property {String} alias  Display name for the tab; if not present, will use the internal name
   *  @property {Number} id     Unique ID for each entry (generated in-game, not explicitly stated)
   *  @property {function: @return String} info         Text body of information for the entry
   *  @property {function: @return Boolean} isUnlocked  Condition for when the entry is visible and searchable
   *  @property {Array: String} tags  List of keywords which are linked to this tab in the search function
   *  @property {String} tab    Key of a tab+subtab combination which will default the h2p to this entry if opened
   * }
   */
  tabs: [
    {
      name: "关于本指南",
      info: () => `
欢迎来到游戏指南！
<br>
<br>
这个弹窗包含你在游戏进程中将会遇到的所有机制的详细说明与补充资料。随着你解锁新的功能和玩法，这里也会同步开放更多条目。如果你对游戏中的某项机制感到困惑，通常都能在对应的条目中找到有用的解答。
<br>
<br>
目前，每次打开游戏指南都会默认显示本页。当你完成第一次维度提升后，打开本弹窗将会自动跳转到与你当前所在标签页和子标签页最相关的指南条目（如果存在对应条目）。
`,
      isUnlocked: () => true,
      tags: ["指南", "游戏指南", "帮助", "说明", "弹窗", "关于", "h2p", "how", "to", "play", "modal"],
      tab: ""
    },
    {
      name: "你的存档",
      info: () => `
如果你是在网页浏览器中游玩，游戏存档会保存在电脑的浏览器数据中；如果你是在 Steam 上游玩，存档则会保存在 Steam 的安装目录中。这意味着清理浏览器缓存或 Cookie，或是从 Steam 完全卸载游戏，都会一并删除你的存档文件。
同样地，如果你在隐私模式或无痕窗口中游玩，下次打开浏览器时存档也不会保留。此外，存档按浏览器各自独立——例如你在 Chrome 上游玩的存档，在 Firefox 中是找不到的。最后，网页版与 Steam 版的存档也是完全相互独立的。
<br>
<br>
你可以使用“导出”功能在不同位置之间转移存档，这会将一串<i>非常</i>长、看似随机的字符复制到剪贴板中。这段文本包含了你的全部存档数据，只需将其粘贴到“导入”弹窗的文本框中即可重新加载进游戏。导入时必须完整复制整段存档文本，否则游戏可能无法识别为有效存档。某些聊天软件在跨设备传输文本时可能会截断部分内容，使用时请注意。
<br>
<br>
现实更新后的有效存档字符串以
<b>${GameSaveSerializer.startingString.savefile}</b> 开头，并以 <b>${GameSaveSerializer.endingString.savefile}</b> 结尾。
如果你导入的是现实更新之前版本的存档，则会以 <b>eyJ</b> 开头，并以 <b>In19</b>、<b>fX0=</b> 或 <b>fQ==</b> 结尾。如果以上条件均不满足，说明存档内容有缺失，将会导致导入失败。除了通过剪贴板导入导出外，你也可以直接从文本文件导入或导出存档。
<br>
你可以点击“选择存档”按钮，在三个独立的存档槽位之间切换。在绝大多数情况下，这三个存档完全互不干扰，导入和导出也只会影响当前所选的存档槽位。<b>唯一的例外是清理浏览器或 Steam 数据，这会导致三个存档全部被重置。</b>
<br>
<br>
游戏会定期自动保存，默认每 ${formatInt(30)} 秒保存一次。
关闭游戏前请留意这一点——除非等待自动保存触发或手动再保存一次，否则临近关闭前所做的操作可能不会被保存。自动保存的时间间隔可在设置中调整，其计时器显示在屏幕左下角。
<br>
<br>
游戏还会在累计一定的在线或离线时间后自动生成存档备份，你可以随时点击“打开自动存档备份菜单”按钮来查看并恢复这些备份。如果你想将存档回退到几分钟前或上次较长时间离线时的状态，这些备份会非常有用。
<br>
<br>
你也可以绑定 Google 账号，将游戏进度在线同步到云端，从而在任何登录同一账号的设备上继续游玩同一个存档。云存档仅支持在网页版与 Steam 版之间互通，Android 手机端的存档不会通过云存档自动同步。向云端保存或从云端读取时，通常会自动覆盖另一端存档；但如果另一端存档更旧或进度明显更高，则会弹出窗口询问你希望保留哪一份存档。
<br>
<br>
如果你希望彻底重玩，可以随时点击重置按钮彻底清空当前存档；届时会弹出确认框，需要按提示输入内容以防误操作。此操作只会清空当前存档槽位，不会影响其他存档槽位。<b>以此方式重置游戏完全不可逆，也不会提供任何永久增益、隐藏奖励或其他好处。</b>
`,
      isUnlocked: () => true,
      tags: ["存档", "选择存档", "云存档", "备份", "导入", "导出", "重置", "保存", "自动保存", "choose", "cloud", "google", "save", "import", "export", "reset"],
      tab: "options/saving"
    },
    {
      name: "自定义设置",
      info: () => `
游戏提供两套不同的界面布局——经典界面保留了现实更新前的《反物质维度》风格，而现代界面则采用更现代的深色主题设计。此外，还有多种主题可用于改变整个游戏的外观，其中部分隐藏主题可以通过导入特定短语来解锁。两套界面布局均支持所有主题。
<br>
<br>
游戏中用于显示数值的记数法默认为混合科学记数法（Mixed Scientific），但你可以在下拉菜单中切换为其他多种记数法。其中不少记数法属于趣味彩蛋，某些情况下会导致数字文本溢出到界面的其他区域——这并非漏洞。你还可以打开“指数记数法选项”菜单，自定义超大数值的显示方式，不过这在某些界面下可能会造成略显奇怪的排版效果。
<br>
<br>
游戏中的许多事件会触发全屏动画或需要确认的弹窗。这些动画和确认弹窗大多可以在设置中逐项关闭，但某项动画或确认的关闭开关只会在它至少触发过一次之后才会出现。
`,
      isUnlocked: () => true,
      tags: ["界面", "自定义", "设置", "主题", "记数法", "新闻", "指数", "动画", "确认", "快捷键", "经典", "现代", "显示", "UI", "update", "news", "theme", "notation", "comma", "exponent", "animation", "retry", "confirmation",
        "offline", "hotkey", "classic", "modern"],
      tab: "options/visual"
    },
    {
      name: "离线进度",
      info: () => `
《反物质维度》内置了一套离线追赶机制，当游戏关闭一段时间后重新打开时，会尝试模拟离线期间的游戏运行。由于游戏的数学机制过于复杂，无法在合理时间内以完全精度逐帧模拟，因此模拟结果只是近似准确。模拟结束后，游戏会汇总你在离开期间各项主要资源的变化情况。
<br>
<br>
如果游戏窗口一直开着，但长时间处于后台失焦或系统挂起状态，在你返回时游戏同样会尝试将这段错失的时间按离线进度处理。不过由于不同设备的处理机制不同，这一行为有时可能不太可靠。如果这导致了你不想要的效果，可以在设置中关闭该开关——关闭后，游戏会尝试将错失的全部时间合并到单个刻（tick）中一次性结算。
<br>
<br>
游戏按“刻（tick）”运行更新：每一刻中，所有维度与资源执行一次产出、所有自动购买器触发一次、所有倍率与数值同步更新，并刷新界面上的所有数字。游戏正常运行时默认每秒执行 ${formatInt(20)} 刻，但你可以在“设置”中调整“更新频率”。
以你当前的设置，游戏平均每秒运行 ${format(1000 / player.options.updateRate, 2, 1)} 刻，不过由于卡顿与 JavaScript 内部调度机制，单刻耗时可能会有百分之几的波动。
<br>
<br>
进行离线模拟时，每一刻的时间长度会被拉长以覆盖你的离线总时长——例如，若离线刻数设为 ${formatInt(1000)} 刻且离线了 1 小时，那么模拟中的每一刻将相当于 ${format(3.6, 1, 1)} 秒。对于游戏中的大多数机制而言这并无大碍，模拟结束后的资源总量仍然大致准确；但自动购买器是一个显著的例外——在这种情况下，自动购买器相当于每 ${format(3.6, 1, 1)} 秒才触发一次，在某些游戏阶段可能会产生较大影响。
<br>
<br>
${player.blackHole[0].unlocked
    ? `<b>黑洞的离线行为：</b>解锁黑洞后，离线进度模拟会尽量让每一刻包含大致相同的<i>游戏时间</i>。这在模拟过程中可能看起来像是黑洞处于激活状态的时间占比远高于平时，但实际上是因为游戏在黑洞激活期间放慢了每刻步长，并“快速跳过”了未激活的时段——因为未激活时段单位现实时间的产出要低得多。相比固定现实时间步长的模拟，这种方式通常对你更加有利。
      <br>
      <br>`
    : ""
}
离线模拟刻数可在 ${formatInt(500)} 到 ${formatInt(DC.E6)} 刻之间自由调节。刻数越少，模拟速度越快但精度越低；刻数越多，模拟结果越准确但耗时更长。每一模拟刻最多只能包含 1 天的时间，因此在极少数情况下（例如超过一年未打开游戏），你可能无法获得全部离线时间。
<br>
<br>
如有需要（例如为了排查问题、精确计时或进行“纯在线”挑战），你可以完全关闭离线进度。除此之外，离线进度从游戏一开始即默认开启。请注意：如果关闭了离线进度，统计中的总游玩时间在游戏关闭期间也会停止累计。
`,
      isUnlocked: () => true,
      tags: ["离线", "离线进度", "挂机", "模拟", "刻", "更新频率", "offline", "away", "progress"],
      tab: "options/gameplay"
    }, {
      name: "效果叠加",
      info: () => `
《反物质维度》中的绝大多数效果与升级大致可分为三类：
<br>
- <b>加法（Additive）：</b>这类效果通常用 +（或“增加”）加数字表示，会将数值累加到某个基础值上。多个加法效果彼此相加。有时也会以减法形式出现，用于降低资源消耗。
<br>
- <b>乘法（Multiplicative）：</b>这类效果通常用 ×（或“乘以”）加数字表示，偶尔也会以两个数字中间用 ➜ 连接的形式呈现。不同来源的乘法效果总是相乘叠加，而非相加。在某些情况下，负面效果或价格降低也会以除法形式归入此类。
<br>
- <b>幂次（Power）：</b>这类效果较为罕见，以 ^ 加数字表示。多个幂次效果会依次生效，等价于将各幂次指数相乘后再作为单个幂次施加。在少数情况下，负面效果也可能以小于 ${formatInt(1)} 的指数出现在此类中。
<br>
<br>
除非某项升级或奖励明确说明<i>替换</i>原有数值，否则上述所有效果都会相互叠加。若某项升级将旧数值替换为新数值，则替换发生在任何上述效果生效之前。计算一组效果的最终结果时，会先将同类效果各自合并，再依次按加法、乘法、幂次的顺序应用。
<br>
<br>
${PlayerProgress.realityUnlocked() || PlayerProgress.dilationUnlocked()
    ? "时间膨胀以及任何类膨胀效果都在上述所有效果叠加完成后<i>最后</i>生效。"
    : ""}
<br>
<br>
${PlayerProgress.realityUnlocked()
    ? `符文效果实际上包含两种叠加方式：符文同类效果之间的内部叠加方式，以及它们与游戏其他效果的叠加方式。两者不一定相同——例如，“反物质维度幂次”效果在多个符文之间是<i>加法叠加</i>的，随后总值会加上基础值 ${formatInt(1)}，再作为<i>幂次效果</i>作用于反物质维度。`
    : ""}
`,
      isUnlocked: () => true,
      tags: ["效果", "叠加", "加法", "乘法", "幂次", "除法", "时间膨胀", "符文", "计算", "effect", "stack", "combine", "add", "reduce", "multiply", "divide", "power", "dilation", "glyph"],
      tab: "options/gameplay"
    }, {
      name: "常见缩写",
      info: () => `
为了节省界面空间，游戏中的许多资源在文本中会以英文缩写形式显示。当你首次接触到新资源时，本指南条目会自动补充对应的缩写说明。
<br>
- <b>AM</b>：反物质（Antimatter）<br>
- <b>AD</b>：反物质维度（Antimatter Dimension）<br>
- <b>AG</b>：反物质星系（Antimatter Galaxy）<br>
${PlayerProgress.infinityUnlocked() ? "- <b>IP</b>：无限点数（Infinity Point）<br>" : ""}
${PlayerProgress.infinityUnlocked() ? "- <b>NC</b>：普通挑战（Normal Challenge）<br>" : ""}
${PlayerProgress.infinityUnlocked() ? "- <b>IC</b>：无限挑战（Infinity Challenge）<br>" : ""}
${InfinityDimension(1).isUnlocked || PlayerProgress.eternityUnlocked() ? "- <b>ID</b>：无限维度（Infinity Dimension）<br>" : ""}
${PlayerProgress.replicantiUnlocked() ? "- <b>RG</b>：复制器星系（Replicanti Galaxy）<br>" : ""}
${PlayerProgress.eternityUnlocked() ? "- <b>EP</b>：永恒点数（Eternity Point）<br>" : ""}
${PlayerProgress.eternityUnlocked() ? "- <b>TT</b>：时间之理（Time Theorem）<br>" : ""}
${PlayerProgress.eternityUnlocked() ? "- <b>TD</b>：时间维度（Time Dimension）<br>" : ""}
${PlayerProgress.eternityUnlocked() ? "- <b>EC</b>：永恒挑战（Eternity Challenge）<br>" : ""}
${PlayerProgress.dilationUnlocked() ? "- <b>TP</b>：超光速粒子（Tachyon Particle）<br>" : ""}
${PlayerProgress.dilationUnlocked() ? "- <b>DT</b>：膨胀时间（Dilated Time）<br>" : ""}
${PlayerProgress.dilationUnlocked() ? "- <b>TG</b>：超光速粒子星系（Tachyon Galaxy）<br>" : ""}
${PlayerProgress.realityUnlocked() ? "- <b>RM</b>：现实机器（Reality Machine）<br>" : ""}
${PlayerProgress.realityUnlocked() ? "- <b>AP</b>：自动机点数（Automator Point）<br>" : ""}
${PlayerProgress.realityUnlocked() ? "- <b>BH</b>：黑洞（Black Hole）<br>" : ""}
${MachineHandler.isIMUnlocked ? "- <b>iM</b>：虚幻机器（Imaginary Machine）<br>" : ""}
${Laitela.isUnlocked ? "- <b>DM</b>：暗物质（Dark Matter）<br>" : ""}
${Laitela.isUnlocked ? "- <b>DE</b>：暗能量（Dark Energy）<br>" : ""}
`,
      isUnlocked: () => true,
      tags: ["缩写", "简称", "术语", "反物质", "无限点数", "永恒点数", "现实机器", "虚幻机器", "时间之理", "超光速粒子", "膨胀时间", "暗物质", "暗能量", "abbreviation", "shorten", "am", "ad", "ag", "ip", "nc", "ic", "id", "rg", "ep", "tt", "td", "ec", "tp",
        "dt", "tg", "rm", "ap", "bh", "im", "dm", "de"],
      tab: ""
    }, {
      name: "反物质维度",
      info: () => `
反物质是贯穿整个游戏的核心资源，用于随着进度不断购买各种项目。首次打开游戏时，你拥有 ${formatInt(10)} 反物质，可以花费它购买第一反物质维度来正式开始游戏。
<br>
<br>
反物质维度是游戏中的生产单位。第一反物质维度生产反物质，之后的每一个反物质维度都会生产前一个维度，从而实现持续加速的增长。反物质维度共有八个。
<br>
<br>
<b>维度倍率：</b>每个维度名称旁都会显示一个倍率（例如：第一维度 ${formatX(1, 1, 1)}）。该维度的基础产量会乘以此数值。每购买 ${formatInt(10)} 个该维度，其倍率就会变为原来的 ${formatX(2)}，同时该维度的价格也会上涨。
<br>
<br>
<b>维度累计数量：</b>下一列显示的是你当前拥有的该维度总数量，包括你用反物质直接购买的数量，以及由更高一阶维度生产出来的数量。
<br>
<br>
<b>已购买维度数量：</b>在累计维度数量旁边的括号里，显示的是距离下一次倍率提升已购买该维度的数量。例如累计数量旁显示 (${formatInt(4)})，就表示你还需要再购买 ${formatInt(6)} 个该维度才能触发下一次倍率提升。
<br>
<br>
<b>维度每秒增长率：</b>这个百分比表示该维度每秒的增长幅度。${formatPercents(1)} 表示该维度每秒翻倍，可用于直观评估整体增速。
<br>
<br>
<b>单个购买与购至 ${formatInt(10)} 个：</b>当价格按钮高亮时，你可以消耗反物质购买单个维度；当“购至 ${formatInt(10)} 个”按钮高亮时，你可以一次性买齐距离该维度下一次维度倍率提升所需的数量。
<br>
<br>
<b>全部最大：</b>“全部最大”会先尽可能“购至 ${formatInt(10)} 个”地购买第一反物质维度，买不动后再买第二维度，以此类推直到第八反物质维度，最后再尽可能多地购买计数频率升级。
<br>
<br>
<b>各维度基础价格：</b>${Array.range(1, 8)
    .map(tier => format(AntimatterDimension(tier)._baseCost, 2, 2))
    .join("、")}
<br>
<b>每购满 ${formatInt(10)} 个的基础价格倍率：</b>${Array.range(1, 8)
  .map(tier => format(AntimatterDimension(tier)._baseCostMultiplier, 2, 2))
  .join("、")}
<br>
<br>
<b>快捷键：1、2、3、4、5、6、7、8</b> 用于将对应阶数的维度“购至 ${formatInt(10)} 个”（购买维度时按住 Shift 键则每次仅购买 ${formatInt(1)} 个而非 ${formatInt(10)} 个）；<b>M</b> 为全部最大。
`,
      isUnlocked: () => true,
      tags: ["维度", "反物质维度", "反物质", "普通维度", "全部最大", "倍率", "dims", "normal", "antimatter", "ad"],
      tab: "dimensions/antimatter"
    }, {
      name: "计数频率",
      info: () => `
游戏中的生产会在每一个“刻（tick）”发生，初始为每秒 1 刻。通过购买计数频率升级，你可以让反物质维度以更高的速率生产，就仿佛每秒经过了多个刻。
<br>
<br>
<b>计数频率：</b>显示每秒发生的游戏刻数。不足一整刻的小数部分也会被准确计入，按比例提升产量。请注意，实际计数频率是通过模拟计算的，游戏底层始终按你在“设置”标签页中选择的更新频率执行运算。
<br>
<br>
<b>价格：</b>将每秒刻数乘以所显示倍率所需消耗的反物质。（在没有任何星系时，每次购买提供 ${formatX(1.1245, 0, 3)}）
<br>
<br>
<b>购买最大：</b>用你当前拥有的反物质一次性购买尽可能多的计数频率升级。
<br>
<br>
<b>快捷键：T</b> 购买尽可能多的计数频率升级，<b>Shift+T</b> 仅购买单个升级；<b>M</b> 为全部最大。
`,
      isUnlocked: () => Tickspeed.isUnlocked,
      tags: ["计数频率", "频率", "速度", "维度", "前期", "时间", "dimension", "earlygame", "time"],
      tab: "dimensions/antimatter"
    }, {
      name: "维度提升",
      info: () => `
<b>维度提升：</b>重置你的反物质与所有反物质维度，作为回报，解锁更高一阶的反物质维度并增强你的维度倍率。
第一次维度提升需要 ${formatInt(20)} 个第四维度，第二次需要 ${formatInt(20)} 个第五维度，以此类推。
解锁全部 ${formatInt(8)} 个维度后，之后每次维度提升都会比上一次多需要 ${formatInt(15)} 个第八维度，不再解锁新维度，但仍会继续提高你的维度倍率。
<br>
<br>
你每拥有一次维度提升，第一维度都会获得一次 ${formatX(2)} 倍率。每升高一阶维度，获得该倍率的次数就会比前一阶少 1 次，最低为 ${formatInt(0)} 次。
例如，拥有 ${formatInt(3)} 次维度提升时，第一维度获得 ${formatX(8)}，第二维度获得 ${formatX(4)}，第三维度获得 ${formatX(2)}，其余维度不受影响。
<br>
<br>
<b>快捷键：D</b> 尝试执行一次维度提升。
`,
      isUnlocked: () => true,
      tags: ["维度提升", "维升", "维度", "重置", "前期", "dimboost", "reset", "earlygame"],
      tab: "dimensions/antimatter"
    }, {
      name: "反物质星系",
      info: () => `
购买一个反物质星系会将游戏重置回仅有 ${formatInt(4)} 个维度可用的状态，但前两个星系会分别使你的计数频率升级效果提高 +${format(0.02, 0, 2)}。随着你获得更多星系，该倍率会变得越来越强大。
<br>
<br>
虽然在仅购买几次计数频率升级时效果看起来微乎其微，但这项增益是累乘的，很快就会展现出惊人的威力。
<br>
<br>
第一个反物质星系需要 ${formatInt(80)} 个第八维度，之后每多一个星系都会额外多需要 ${formatInt(60)} 个。
<br>
<b>遥远星系价格递增：</b>超过 ${formatInt(100)} 个反物质星系后，相邻星系之间的价格增幅每增加一个星系就会额外提高 ${formatInt(2)}，即下一个星系多需 ${formatInt(62)} 个，再下一个多需 ${formatInt(64)} 个，以此类推。
<br>
<b>极远星系价格递增：</b>超过 ${formatInt(Galaxy.remoteStart)} 个反物质星系后，在遥远星系递增的基础上，<i>总</i>价格每增加一个星系还会额外上涨 ${formatPercents(0.002, 1)}。
<br>
<br>
<b>快捷键：G</b> 尝试购买一个反物质星系。
`,
      isUnlocked: () => true,
      tags: ["星系", "反物质星系", "第八维度", "重置", "计数频率", "前期", "8th", "reset", "galaxy", "earlygame"],
      tab: "dimensions/antimatter"
    }, {
      name: "维度献祭",
      info: () => `
<b>完成第五次维度提升后，你将解锁维度献祭。</b>
<br>
<br>
执行献祭会立即将所有非第八维度的拥有数量清零，但不会降低它们的倍率或当前价格。作为回报，第八维度的倍率将乘以显示的数值。虽然需要一点时间恢复之前的产量，但最终你会获得净收益的提升。
<br>
<br>
维度献祭的倍率取决于献祭时你拥有的第一维度数量，并可通过完成特定成就和挑战来改善公式。献祭倍率会在多次献祭间保留叠加，也就是说先以 ${formatX(10)} 献祭一次、再以 ${formatX(4)} 献祭一次，与先 ${formatX(8)} 再 ${formatX(5)} 的结果完全相同——两种情况下你最终都会获得总计 ${formatX(40)} 的献祭倍率。
<br>
<br>
<b>快捷键：S</b> 尝试执行维度献祭。
`,
      isUnlocked: () => Sacrifice.isVisible,
      tags: ["维度献祭", "献祭", "第八维度", "重置", "前期", "8th", "reset", "earlygame", "gods", "earlygame"],
      tab: "dimensions/antimatter"
    }, {
      name: "成就",
      info: () => `
每项成就都有各自的解锁条件，解锁后部分成就还会提供专属奖励。不同成就的难度与收益差异很大。
<br>
<br>
除了单项成就自身的奖励之外，每完成一项成就都会为所有反物质维度提供 ${formatX(1.03, 2, 2)} 倍率；每完整完成一整行成就，还会额外提供 ${formatX(1.25, 2, 2)} 倍率。所有成就合计提供的总倍率显示在成就图标区域的上方。
<br>
<br>
隐藏成就不会提供任何游戏内增益或优势，纯粹用于趣味探索。将鼠标悬停在隐藏成就上可以查看获取提示。
`,
      isUnlocked: () => true,
      tags: ["成就", "隐藏成就", "奖励", "前期", "earlygame", "awards", "earlygame"],
      tab: "achievements"
    }, {
      name: "无限",
      info: () => `
当你的反物质多到世界无法承受时（${formatInt(2)}<sup>${formatInt(1024)}</sup>，约 ${formatPostBreak(Number.MAX_VALUE, 6)}，常被称为“无限”），你将被迫执行一次“大坍缩”。这会重置你的反物质、反物质维度、维度提升和反物质星系。执行大坍缩有时也被称为“进行无限”。
<br>
<br>
你最终将能够突破 ${formatPostBreak(Number.MAX_VALUE, 6)}，但在此之前，任何超过该上限的数字都会显示为 ${format(Infinity)}。
<br>
<br>
每次完成无限都会获得 1 点无限点数（IP），可在新解锁的“无限”标签页中购买无限升级。这些升级必须按从上到下的顺序购买。你同时还会获得 1 次“无限次数”，即你执行大坍缩的累计次数。
<br>
<br>
“所有来源的无限点数 ×${formatInt(2)}”升级可以重复购买，但每次购买所需的无限点数都会变为原来的 ${formatInt(10)} 倍。
你需要先完成成就“无需 DLC”（No DLC required）才能开始购买这项升级。
<br>
<br>
<b>快捷键：C</b> 尝试执行一次大坍缩。
`,
      isUnlocked: () => PlayerProgress.infinityUnlocked(),
      tags: ["无限", "大坍缩", "无限点数", "无限升级", "重置", "转生", "前期", "crunch", "big", "upgrades", "ip", "reset", "prestige", "earlygame"],
      tab: "infinity/upgrades"
    }, {
      name: "普通挑战",
      info: () => `
首次无限后会解锁普通挑战；它们会以各种方式改变游戏机制，营造更严苛的无限条件。要完成一项挑战，你必须再次达到 ${formatPostBreak(Number.MAX_VALUE, 2)} 反物质。
<br>
<br>
每完成一项普通挑战都会奖励一个新的自动购买器，或解锁升级现有自动购买器的能力。
你可以多次重复挑战（但只有首次完成会发放奖励），也可以随时点击“退出挑战”按钮中途退出。
<br>
<br>
你的首次无限被视为第一个普通挑战，因此在解锁挑战时它已经是完成状态。
<br>
<br>
无限升级最右侧一列在挑战中不会生效。
`,
      isUnlocked: () => PlayerProgress.infinityUnlocked(),
      tags: ["普通挑战", "挑战", "无限", "自动购买器", "前期", "infinity", "autobuyer", "earlygame"],
      tab: "challenges/normal"
    }, {
      name: "自动购买器",
      info: () => `
自动购买器可以帮你自动购买维度、升级或执行重置。所有自动购买器的控制面板都位于“自动化”标签页下的“自动购买器”子标签页中，包括游戏后期解锁的新自动购买器。
<br>
<br>
反物质维度自动购买器和计数频率升级自动购买器会根据你的反物质总量自动解锁，而大多数其他自动购买器则需要购买升级或完成挑战才能解锁。
<br>
<br>
大多数自动购买器具有以下共通属性：
<br>
<br>
<b>自动购买器间隔：</b>自动购买器每次尝试购买之间的冷却时间。反物质维度自动购买器和计数频率升级自动购买器必须先完成对应的挑战，才能升级缩短它们的间隔。
<br>
<br>
<b>反物质维度自动购买器批量购买：</b>当某个自动购买器的间隔降至最低（${formatInt(100)} 毫秒）后，后续每次升级都会使该自动购买器每刻最多可购买的数量翻倍。此功能可按需关闭。
<br>
<br>
<b>反物质维度自动购买器购买模式：</b>维度自动购买器可以设置为“买单个”或“购至 ${formatInt(10)} 个”。设置为买单个时，批量购买会被禁用。
<br>
<br>
<b>计数频率自动购买器购买模式：</b>完成计数频率挑战（C9）后，计数频率自动购买器可以在每次触发时“买单个”或“购买最大”之间切换。
<br>
<br>
<b>维度提升自动购买器自定义：</b>你可以为维度提升自动购买器设置最大提升次数上限、达到多少个反物质星系后始终自动提升，以及（解锁后）按指定数量批量购买维度提升。一旦达到设定的星系阈值，自动购买器将忽略最大提升次数上限。
<br>
<br>
<b>最大星系数：</b>反物质星系自动购买器最多会自动购买的星系数量。
<br>
<br>
<b>大坍缩目标 IP：</b>打破无限后，你可以设定等待达到多少无限点数后再自动执行大坍缩。
<br>
<br>
<b>维度献祭自动购买器：</b>该自动购买器初始即为最短间隔，每刻均可尝试触发。
<br>
<br>
<b>动态数值：</b>升级后的重置类自动购买器拥有“达到指定阈值时触发重置”的模式。开启“动态数值”后，当你解锁会倍增该资源获取量的特定升级或成就时，该阈值也会自动按比例提高。
<br>
<br>
<b>暂停/恢复自动购买器：</b>该按钮会统一暂停或恢复所有已开启的自动购买器，不会改变各个自动购买器自身的开关状态，相当于一个总开关。
<br>
<br>
<b>启用/禁用所有自动购买器：</b>该按钮会逐一将所有自动购买器全部开启或关闭。
<br>
<br>
<b>快捷键：A</b>（暂停/恢复自动购买器）。
此外，按住 <b>Alt</b> 键再按下某个升级、维度或重置对应的快捷键，即可切换该项对应自动购买器的开关。
`,
      isUnlocked: () => true,
      tags: ["自动购买器", "自动化", "自动", "无限", "挑战", "奖励", "间隔", "前期", "infinity", "automation", "challenges", "rewards", "interval", "earlygame"],
      tab: "automation/autobuyers"
    }, {
      name: "打破无限",
      info: () => `
打破无限后，你不再受限于 ${formatPostBreak(Number.MAX_VALUE, 2)} 反物质，并且每次大坍缩可以根据坍缩时拥有的反物质数量获得超过 ${formatInt(1)} 点无限点数。
<br>
<br>
现在在 ${formatPostBreak(Number.MAX_VALUE, 2)} 反物质时大坍缩可获得约 ${format(1.78, 2, 2)} IP。反物质每再多乘一个 ${formatPostBreak(Number.MAX_VALUE, 2)} 因子，大坍缩获得的 IP 就会连续乘以 ${formatInt(10)}。该数值会在应用完所有倍率<i>之后</i>向下取整为整数。
<br>
<br>
所有维度的反物质价格在超过 ${formatPostBreak(Number.MAX_VALUE, 2)} 后都会开始更快上涨。超过 ${formatPostBreak(Number.MAX_VALUE, 2)} 后，相邻购买之间的价格涨幅<i>每次购买</i>都会再乘以 ${formatX(10)}，计数频率升级的价格也会出现类似的加速递增。
`,
      isUnlocked: () => Autobuyer.bigCrunch.hasMaxedInterval || PlayerProgress.eternityUnlocked(),
      tags: ["打破无限", "突破", "上限", "大坍缩", "升级", "中期", "limit", "crunch", "upgrades", "midgame"],
      tab: "infinity/break"
    }, {
      name: "无限维度",
      info: () => `
<b>解锁无限维度：</b>达到特定数量的反物质即可解锁对应的无限维度。
<br>
<br>
<b>购买无限维度：</b>无限维度只能以 ${formatInt(10)} 个为单位购买，并消耗无限点数。与其他维度类似，每次购买都会提供永久倍率；具体倍率取决于你购买的是哪一阶无限维度。<!-- Sorry Garnet :/ -->
<br>
<br>
<b>无限维度生产：</b>与反物质维度一样，每一阶无限维度都会生产低一阶的无限维度。
<br>
<br>
每次大坍缩后，由更高阶产出的无限维度会重置回你实际购买的数量。虽然产出的数量不会跨大坍缩保留，但你购买它们所获得的所有倍率都会永久保留。
<br>
<br>
<b>无限维度解锁阈值（反物质）：</b>${Array.range(1, 8)
    .map(tier => formatPostBreak(InfinityDimension(tier)._unlockRequirement))
    .join("、")}
<br>
<b>无限维度单次购买倍率：</b>${Array.range(1, 8)
    .map(tier => format(InfinityDimension(tier)._powerMultiplier))
    .join("、")}
<br>
<b>无限维度基础价格（IP）：</b>${Array.range(1, 8)
    .map(tier => format(InfinityDimension(tier)._baseCost))
    .join("、")}
<br>
<b>无限维度价格增长倍率：</b>${Array.range(1, 8)
    .map(tier => format(InfinityDimension(tier)._costMultiplier))
    .join("、")}
<br>
<br>
第一无限维度不生产反物质，而是生产“无限之力”，它会为所有反物质维度提供等于 (无限之力<sup>${formatInt(7)}</sup>) 的倍率。无限维度不受计数频率升级影响。
`,
      isUnlocked: () => Autobuyer.bigCrunch.hasMaxedInterval || PlayerProgress.eternityUnlocked(),
      tags: ["无限维度", "无限之力", "维度", "打破无限", "中期", "id", "power", "new", "dims", "unlock", "break", "midgame"],
      tab: "dimensions/infinity"
    }, {
      name: "无限挑战",
      // This one could use some work!
      info: () => `
无限挑战类似于普通挑战，但目标更高，整体难度也更大。它们不再仅仅解锁自动购买器，而是会以更加独特的方式全面增强你的各类生产。与普通挑战相同，无限升级最右侧一列在无限挑战中同样失效。
<br>
<br>
与一次性全部解锁的普通挑战不同，无限挑战需要你先达到特定数量的反物质才能逐个解锁尝试。
<br>
<br>
<b>无限挑战解锁阈值：</b>${GameDatabase.challenges.infinity
    .map(ic => formatPostBreak(ic.unlockAM)).join("、")}
`,
      isUnlocked: () => Autobuyer.bigCrunch.hasMaxedInterval || PlayerProgress.eternityUnlocked(),
      tags: ["无限挑战", "挑战", "奖励", "打破无限", "中期", "rewards", "break", "ic", "midgame"],
      tab: "challenges/infinity"
    }, {
      name: "复制器",
      info: () => `
复制器是在达到 ${format(DC.E140)} IP 时解锁的新资源。复制器并不生产其他东西，而是生产<i>它自己</i>，上限为 ${formatPostBreak(Number.MAX_VALUE, 2)}。复制器按自身的节拍增长，不受计数频率升级影响。每个复制器在每个复制间隔（初始为每秒一次）都有一定概率（初始为 ${formatPercents(0.01)}）复制出一个新的复制器，概率与间隔都可以消耗 IP 进行升级。
<br>
<br>
如果你购买了复制器星系上限升级，就可以将复制器数量重置回 ${formatInt(1)}，以换取一个“免费”的复制器星系。说它“免费”，是因为它的效果等同于反物质星系，却不会提高你下一个反物质星系的价格。不过，获取它仍然会触发与购买反物质星系相同的重置。
<br>
<br>
<b>快捷键：R</b> 尝试购买一个复制器星系。
<br>
复制器会为所有无限维度提供倍率，在复制器达到 ${formatPostBreak(Number.MAX_VALUE, 2)} 时达到上限 ${formatX(Math.pow(2, 20), 2, 2)}。
<br>
<br>
<b>复制概率升级价格：</b>基础 ${format(DC.E150)} IP，每次增长 ${formatX(DC.E15)} IP
<br>
<b>复制间隔升级价格：</b>基础 ${format(DC.E140)} IP，每次增长 ${formatX(DC.E10)} IP
<br>
<b>复制器星系上限升级价格：</b>基础 ${format(DC.E170)} IP，每次增长 ${formatX(DC.E25)} IP，且每次升级的价格倍率还会额外乘以 ${formatX(1e5)} IP，递增方式类似于遥远反物质星系。超过 ${formatInt(100)} 个复制器星系后，这个每次额外增长的 ${formatX(1e5)} 会变为 ${formatX(DC.E55)}。超过 ${formatInt(1000)} 个后，价格增长会从二次变为三次，${formatX(DC.E55)} 本身每次升级还会再乘以 ${formatX(DC.E5)}。
`,
      isUnlocked: () => Replicanti.areUnlocked || PlayerProgress.eternityUnlocked(),
      tags: ["复制器", "复制器星系", "复制", "间隔", "概率", "无限", "星系", "中期", "interval", "chance", "infinity", "galaxy", "galaxies", "midgame"],
      tab: "infinity/replicanti"
    }, {
      name: "永恒",
      info: () => `
达到 ${formatPostBreak(Number.MAX_VALUE, 2)} IP 后，你可以执行永恒重置。永恒会重置此前几乎全部进度，但会保留挑战时间、成就以及“统计”标签页“常规”分类下的各项数据。完成首次永恒后，你将开启更多全新内容。
<br>
<br>
与首次达到 ${formatPostBreak(Number.MAX_VALUE, 2)} 反物质时不同，你的 IP 可以直接突破 ${formatPostBreak(Number.MAX_VALUE, 2)} 而不会被强制重置。执行永恒前拥有的无限点数越多，获得的永恒点数（EP）就越多。每次完成永恒，你还会获得 1 次“永恒次数”。
<br>
<br>
永恒点数的获取公式与无限点数类似，只是改为根据无限点数而非反物质计算。在 ${formatPostBreak(Number.MAX_VALUE, 2)} IP 时可获得的基础永恒点数约为 ${format(1.62, 2, 2)} EP，IP 每再多乘一个 ${formatPostBreak(Number.MAX_VALUE, 2)} 因子，获得的 EP 就会乘以 ${formatInt(5)}。该数值总是向下取整，这意味着你在 ${formatPostBreak(Number.MAX_VALUE, 2)} IP 时可获得 ${formatInt(1)} EP，直到 ${formatPostBreak(DC.E349)} IP 才会达到 ${formatInt(2)} EP。
<br>
<br>
<b>快捷键：E</b> 尝试执行一次永恒重置。
`,
      isUnlocked: () => PlayerProgress.eternityUnlocked(),
      tags: ["永恒", "永恒点数", "重置", "转生", "中期", "eternal", "ep", "reset", "prestige", "midgame"],
      tab: "eternity/upgrades"
    }, {
      name: "永恒里程碑",
      info: () => `
为了让永恒流程更快捷顺手，随着你累计更多“永恒次数”，你将解锁各类增益效果。这些增益通常能让你在永恒开局即保留原本会重置的特定升级、解锁新的自动购买器以强化自动化，或让你在离线时按一定比例被动产出资源。
<br>
<br>
赠送升级的里程碑会在每次永恒开始时自动为你买满对应升级，相当于让你永久拥有它们。
<br>
<br>
所有新解锁的自动购买器除了会出现在“自动购买器”标签页外，在各自对应的手动按钮旁也会提供独立开关（例如，无限维度自动购买器也可以直接在无限维度标签页中切换）。对维度提升、反物质星系和大坍缩自动购买器的增强，则会直接更新它们在自动购买器标签页中已有的条目。
<br>
<br>
被动产出的里程碑按设计仅在离线时生效，并且可能需要按里程碑页面上的说明配置特定自动购买器设置才能正常工作。
`,
      isUnlocked: () => PlayerProgress.eternityUnlocked(),
      tags: ["永恒里程碑", "里程碑", "永恒", "永恒次数", "奖励", "自动化", "中期", "eternities", "rewards", "automation", "midgame"],
      tab: "eternity/milestones"
    }, {
      name: "时间维度",
      info: () => `
首次永恒后，你将解锁时间维度。你需要消耗永恒点数购买时间维度，它们生产“时间碎片”，而时间碎片会提供免费的计数频率升级。这些计数频率升级的效果与普通计数频率升级相同，但不会提高普通计数频率升级的价格。时间维度、时间碎片以及它们提供的计数频率升级都会在无限重置时保留，但每次永恒会重置。
<br>
<br>
与其他维度类似，第二时间维度生产第一时间维度，以此类推；与无限维度类似，每次永恒后产出的数量会重置回你实际购买的数量，但你通过购买获得的倍率升级都会保留。
<br>
<br>
每次购买都会使对应时间维度的倍率提高 ${formatX(4)}。每次升级的价格增长倍率为固定基础值，但到达 ${format(TimeDimension(1)._costIncreaseThresholds[0], 2)} EP 时该倍率会变为基础值的 ${formatX(1.5, 1, 1)}，到达 ${format(TimeDimension(1)._costIncreaseThresholds[1])} EP 时变为基础值的 ${formatX(2.2, 1, 1)}。这两次提高均会追溯生效（因此到达阈值时价格会发生跳涨），且仅作用于前四个时间维度。超过 ${format(TimeDimension(1)._costIncreaseThresholds[2])} EP 后，每次购买在计算涨价时会被视作购买了 4 次，导致价格陡然攀升。
<br>
<b>时间维度基础价格（EP）：</b>${Array.range(1, 8)
    .map(tier => format(TimeDimension(tier)._baseCost))
    .join("、")}
<br>
<b>时间维度基础价格增长倍率：</b>${Array.range(1, 8)
    .map(tier => format(TimeDimension(tier)._costMultiplier))
    .join("、")}
<br>
<br>
每次获得新的免费计数频率升级所需的时间碎片阈值比前一次高 ${formatPercents(0.33)}，购买相关时间研究后可降至 ${formatPercents(0.25)}。超过 ${formatInt(FreeTickspeed.softcap)} 次升级后，相邻免费计数频率升级之间的阈值倍率会以每 ${formatInt(50000)} 次升级约 ${formatX(1.35, 0, 2)}（每次升级 ${formatX(1.000006, 0, 6)}）的速率逐步提高。
`,
      isUnlocked: () => PlayerProgress.eternityUnlocked(),
      tags: ["时间维度", "时间碎片", "维度", "永恒", "计数频率", "中期", "dims", "td", "shards", "eternity", "midgame"],
      tab: "dimensions/time"
    }, {
      name: "时间研究",
      info: () => `
时间研究是永恒后解锁的强力升级，消耗一种名为“时间之理（TT）”的新资源。时间研究能够全面强化你迄今为止接触过的各种生产，甚至改变部分核心公式的运作方式。
<br>
<br>
时间之理是有限资源，每买一个价格都会上涨。你可以分别使用反物质、无限点数或永恒点数来购买时间之理，每次购买后价格都会按固定倍率提升。时间之理不会在永恒时重置。
<br>
<br>
时间研究以树状结构排布，你必须先购买前置研究才能继续向下延伸。最初你只能购买最顶部的那一项研究，之后只要负担得起，就能购买任意与已购研究直接相连的下方研究。但有以下三个例外：
<br>
在连线带有颜色的三岔分支处，同一时间只能选择三条路径中的一条。
<br>
当路径上遇到永恒挑战研究时，你至少需要完成与其相连的所有挑战各一次，才能继续向下访问后续研究；你不需要处于已购买该挑战研究的状态也能访问下方研究。
<br>
接近树底部、所有连线重新汇合之后，每对成对出现的研究中你只能二选一。
<br>
<br>
你可以按住 Shift 键点击某项时间研究，一次性买通到达该节点之前的全部前置研究。但如果路径上存在无法同时选择的分支（见上文），或者你的时间之理不足以买全前置研究，那么实际购入的研究可能与你预期不同。Shift 点击会按“贪心”策略，在继续向下之前尽量买满每一行。
<br>
<br>
<b>预设：</b>初始标有 1 到 6 的按钮可以将你当前的时间研究方案保存到对应槽位，方便日后一键快速购买。将鼠标悬停在按钮上即可通过提示框读取或保存槽位，也可以直接左键点击读取、Shift+点击保存。这些预设可以重命名，但不能给多个预设起相同的名字。
<br>
<br>
<b>导入研究树/编辑预设：</b>编辑预设或导入时间研究树时，弹窗会预览加载后将会购买哪些时间研究，并提示可能存在的错误。
对于三岔分支，你可以直接用英文分支名作为整条分支研究的简写。例如，你可以直接用 "antimatter" 来代替 "71, 81, 91, 101"，代表完整购买反物质维度分支。此外，如果时间研究字符串中包含有效的永恒挑战编号，在字符串末尾加上 "!" 即可让游戏在导入时尝试立即解锁并进入该永恒挑战。
<br>
<br>
<b>偏好设置：</b>点击齿轮图标会打开设置窗口，允许你为三岔分支选择“默认”路径。设置默认路径后，上文提到的 Shift 点击会在分叉处自动尝试购买你的偏好路径并继续向下延伸，而不会在分支处停住。如果你购买了相关的时间研究，还可以在此窗口中为维度分支同时选择两条路径。
<br>
<br>
<b>重置研究树（洗点）：</b>重置研究树可以清空当前已购买的时间研究并全额返还花费的时间之理。此操作完全免费，但仅在完成一次永恒时生效——你无法在永恒中途直接重置时间研究。
<br>
<br>
<b>时间之理价格：</b>
<br>
<b>反物质：</b>初始 ${format(DC.E20000)}，每购 1 个 ${formatX(DC.E20000)}
<br>
<b>无限点数：</b>初始 ${formatInt(1)}，每购 1 个 ${formatX(DC.E100)}
<br>
<b>永恒点数：</b>初始 ${formatInt(1)}，每购 1 个 ${formatX(2)}
`,
      isUnlocked: () => PlayerProgress.eternityUnlocked(),
      tags: ["时间研究", "时间之理", "研究树", "洗点", "预设", "永恒", "中期", "eternity", "ts", "theorems", "tree", "study", "midgame"],
      tab: "eternity/studies"
    }, {
      name: "永恒挑战",
      info: () => `
永恒挑战是通过时间研究树解锁的另一组挑战。解锁挑战需要消耗一定数量的时间之理，并在解锁时满足对应的附加要求。
<br>
<br>
进入永恒挑战后，你的目标变为达到指定的无限点数（IP）。完成挑战后，无需保持该永恒挑战研究处于购买状态，其奖励依然生效。永恒挑战的奖励与时间研究类似，但往往更加强力，而且无需占用时间之理即可永久生效。
<br>
<br>
同一时间只能解锁一个永恒挑战。
<br>
<br>
每个永恒挑战最多可以完成五次。每次完成后，奖励都会增强，但下一次完成的目标也会提高，再次解锁所需的附加要求同样会提高；而所需的时间之理数量保持不变。
<br>
<br>
达成某个永恒挑战的附加要求后，在该次永恒挑战完成之前，该研究的附加要求会被移除，也就是说你只需要达成一次附加要求。因此，你可以先用一套时间研究解锁永恒挑战，再洗点换用另一套研究去攻略挑战。EC11 和 EC12 是此规则的例外——即使你重置了时间研究，它们的维度分支限制依然有效。
`,
      isUnlocked: () => PlayerProgress.eternityUnlocked(),
      tags: ["永恒挑战", "挑战", "永恒", "研究", "时间", "奖励", "完成次数", "中期", "ec", "study", "time", "rewards", "completions", "midgame"],
      tab: "challenges/eternity"
    }, {
      name: "时间膨胀",
      info: () => `
购买 EC11、EC12 下方的时间研究即可解锁时间膨胀。你需要一棵能连到该研究的研究树、${formatInt(5000)} 枚未花费的时间之理、<i>累计</i>获得 ${formatInt(TimeStudy.dilation.totalTimeTheoremRequirement)} 枚时间之理，并分别完成 EC11 和 EC12 各五次。
<br>
<br>
开启时间膨胀会开始一次特殊的永恒。反物质维度、无限维度、时间维度倍率的<i>指数</i>与计数频率倍率的<i>指数</i>都会按 ${formatPow(0.75, 2, 2)} 压缩，因此效果大幅减弱。在这种状态下达到 ${formatPostBreak(Number.MAX_VALUE, 2)} 无限点数并完成永恒，即可获得新资源超光速粒子。
<br>
<br>
你可以反复进入时间膨胀。超光速粒子只增不减，每次只能增加到由当前膨胀中取得的反物质和粒子倍率决定的上限。通常只有提高粒子倍率，或在膨胀中大幅提高反物质产量，才能获得更多粒子。
<br>
<br>
超光速粒子会产生膨胀时间。膨胀时间达到指定阈值时会赠送超光速粒子星系，类似时间维度带来的计数频率升级。这些星系和复制器星系一样，会像反物质星系那样强化计数频率，却不会提高下一座反物质星系的成本。
<br>
<br>
解锁时间膨胀后，可以花费膨胀时间购买升级。第一行的第一项和第三项可以无限重复购买，第二项也能重复购买，但有次数上限。
`,
      isUnlocked: () => DilationTimeStudyState.studies[1].isBought || PlayerProgress.realityUnlocked(),
      tags: [
        "time dilation", "时间研究", "膨胀时间", "超光速粒子", "超光速粒子星系",
        "dial", "dt", "dilated", "tachyon", "particle", "study", "free", "galaxy", "galaxies", "midgame"],
      tab: "eternity/dilation"
    }, {
      name: "现实",
      info: () => `
当你达到 ${formatPostBreak(DC.E4000)} 永恒点数并完成前 ${formatInt(13)} 行成就后，就能购买解锁现实的时间研究。解锁后会出现新的标签页，其中有开启新现实的按钮。开启新现实几乎会重置此前的全部进度，并奖励现实机器、一枚符文和一点复兴点数。
<br>
<br>
现实重置也会清除前 ${formatInt(13)} 行成就及其奖励，也就是现实前的所有成就。「统计」页「常规」栏的数据以及各项挑战的最佳用时都会保留。
<br>
<br>
首次完成现实后，可以在「符文」页重开当前现实，下次可选的符文保持原样。<b>重开现实不会发放任何奖励，即使你已经满足正常完成现实的条件。</b>
<br>
<br>
重新满足成就条件即可拿回相应的奖励。除此之外，即使尚未满足要求，游戏也会每隔 ${timeDisplayNoDecimals(30 * 60000)} 自动解锁下一个未完成的成就。关掉自动解锁后，计时器会数到零并暂停，再次开启时立即解锁一个成就。离线时计时器照常前进。
<br>
<br>
现实机器可在「现实」页用来购买各项升级，是此后主要使用的货币。符文装备后才会生效。复兴点数可在「复兴」子标签页用来解锁复兴节点。
<br>
<br>
现实机器的收益完全取决于永恒点数。现实按钮会显示取得下一台现实机器所需的永恒点数。前 ${formatInt(10)} 台现实机器在 ${formatPostBreak(DC.E4000)} 与 ${formatPostBreak(DC.C10P16000D3)} 永恒点数之间随指数线性增加。此后，现实机器数量 = ${formatInt(1000)}<sup>log<sub>${formatInt(10)}</sub>(EP)/${formatInt(4000)}-${formatInt(1)}</sup>，超过 ${formatPostBreak(DC.C10P16000D3)} 永恒点数后，这个公式给出的收益高于线性增长。
<br>
<br>
符文等级由永恒点数、复制器和膨胀时间共同决定，最低为 ${formatInt(1)}。符文的类型、效果和稀有度随机决定。
<br>
<br>
每次现实恰好获得 ${formatInt(1)} 复兴点数。
<br>
<br>
<b>快捷键 Y</b>尝试进行现实重置。
`,
      isUnlocked: () => PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought,
      tags: [
        "reality", "现实机器", "符文", "复兴", "重置",
        "rm", "machines", "glyph", "perk", "reset", "prestige", "endgame", "lategame"],
      tab: "reality/upgrades"
    }, {
      name: "符文",
      info: () => `
符文可以装备，有四项属性。
<br>
<b>类型</b>决定符文通常强化的游戏内容，以及它可能具有哪些效果。
<br>
<b>等级</b>影响符文强度，取决于你在获得它的那次现实中积累的各种资源。
<br>
<b>稀有度</b>介于 ${formatPercents(0)} 和 ${formatPercents(1)} 之间，也会影响符文强度。它由随机决定，可受各种升级影响。百分比越高越好，不同范围会标为普通、罕见等。
<br>
<b>效果</b>是装备符文后获得的加成，一枚符文最多有四种。通常等级或稀有度越高，效果种类越多。
<br>
<b>首枚符文的效果和稀有度固定，等级取决于进入现实前的进度。符文一旦获得，属性就无法更改。</b>
<br>
<br>
要装备符文，可以双击背包里的图标，或将它拖到屏幕中央的装备槽。装备后的符文图标会变成圆形，右侧列表会显示新增效果。
<br>
<br>
装备多枚具有相同效果的符文时，效果会叠加。带「+」的通常相加，带「×」的通常相乘。
<br>
<br>
在一次现实中，随时可以把符文装备到<i>空</i>槽位，效果会立即生效。也可以把符文拖进已有符文的槽位来替换它，这会重开当前现实。
<br>
<br>
背包前几行是保护槽。即使背包已满，新符文也不会放进这些槽位，排序和自动清理也不会影响它们。如果没有空位，新符文会自动删除，解锁符文献祭后则会自动献祭。
<br>
<br>
按住 Shift 点击符文即可删除它，系统会先弹窗确认。同时按住 Shift 和 Ctrl 点击会跳过确认。<b>通过现实升级解锁符文献祭之前，删除符文只会腾出背包空间。</b>
<br>
<br>
解锁符文献祭后，可以关闭符文选择弹窗。想临时恢复本次现实的弹窗，可按住 Shift 点击现实按钮。关闭弹窗时，完成现实会从可选符文中随机选一枚。
<br>
<br>
点击弹窗外的一组圆形符文，可以打开摘要，一次查看这组符文的各项属性。摘要说明较短，方便分享。统计页的符文记录、已装备的符文和本次现实的候选符文都支持这个操作。
`,
      isUnlocked: () => PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought,
      tags: [
        "glyphs", "装备", "等级", "稀有度", "效果", "献祭",
        "reality", "sacrifice", "level", "endgame", "lategame"],
      tab: "reality/glyphs"
    }, {
      name: "复兴",
      info: () => `
复兴是在解锁现实后开放的一类升级，多数用来简化操作。你可以自己决定沿哪条路线购买，每项复兴均花费 ${formatInt(1)} 复兴点数。
<br>
<br>
每次现实获得 ${formatInt(1)} 复兴点数，可用来购买复兴树上的升级。起点的效果是「现实后可从 ${formatInt(Perk.firstPerk.config.effect)} 枚符文中选择」。只能购买紧邻已购节点的复兴。复兴树中有环，可以从任一方向推进。
<br>
<br>
复兴节点有圆形和菱形两种。菱形节点除了通常的效果，还会赠送自动机点数。节点的颜色大致表示这项复兴主要影响哪部分游戏内容。
`,
      isUnlocked: () => PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought,
      tags: [
        "perks", "复兴点数", "复兴树", "自动机点数",
        "pp", "reality", "tree", "endgame", "lategame"],
      tab: "reality/perks"
    }, {
      name: "自动机概览",
      info: () => `
累计达到 ${formatInt(AutomatorPoints.pointsForAutomator)} 点自动机点数即可解锁自动机。购买特定复兴或现实升级、解锁黑洞及完成更多现实都可以获得自动机点数。
<br>
<br>
自动机使用脚本语言，可自动完成游戏中的绝大多数操作。左侧面板用来输入指令，右侧有多个功能面板，具体可见自动机的介绍页。
<br>
<br>
点击自动机文档面板右上角的按钮可展开到全屏。也可以横向拖动两个面板之间的分隔线，给脚本或文档腾出更多空间。
<br>
<br>
点击脚本面板右上角的按钮，可在方块和文本编辑器之间切换。没有编程经验时可以先用方块模式。要添加命令，在右侧打开命令方块面板，把对应的方块拖到脚本中想要的位置。已放置的命令也能拖动调整顺序。切换模式时，自动机会尝试转换脚本，含有错误的部分可能丢失。
<br>
<br>
和整个存档一样，也可以在游戏中导入和导出单个自动机脚本。格式正确的脚本串以 <b>${GameSaveSerializer.startingString["automator script"]}</b> 开头，以 <b>${GameSaveSerializer.endingString["automator script"]}</b> 结尾。开头或结尾不对，表示复制粘贴时漏掉了一部分。导入会使用新的脚本槽，保留当前脚本。
<br>
<br>
<b>快捷键 U</b>暂停或恢复自动机。
`,
      isUnlocked: () => Player.automatorUnlocked,
      tags: [
        "automator overview", "自动化", "脚本", "方块", "编辑器", "自动机点数",
        "automation", "reality", "code", "script", "endgame", "lategame"],
      tab: "automation/automator"
    }, {
      name: "自动机技术细节",
      info: () => `
<b>技术限制</b>
<br>
<br>
为减少卡顿并控制存档体积，脚本有以下限制。
<br>
- 单个脚本最多 ${formatInt(AutomatorData.MAX_ALLOWED_SCRIPT_CHARACTERS)} 个字符，全部脚本合计最多 ${formatInt(AutomatorData.MAX_ALLOWED_TOTAL_CHARACTERS)} 个字符。
<br>
- 脚本名最多 ${formatInt(AutomatorData.MAX_ALLOWED_SCRIPT_NAME_LENGTH)} 个字符。
<br>
- 常量名最多 ${formatInt(AutomatorData.MAX_ALLOWED_CONSTANT_NAME_LENGTH)} 个字符，常量值最多 ${formatInt(AutomatorData.MAX_ALLOWED_CONSTANT_VALUE_LENGTH)} 个字符。
<br>
- 最多可以创建 ${formatInt(AutomatorData.MAX_ALLOWED_SCRIPT_COUNT)} 个脚本和 ${formatInt(AutomatorData.MAX_ALLOWED_CONSTANT_COUNT)} 个常量。
<br>
<br>
<b>脚本保存</b>
<br>
<br>
脚本会在编辑时自动保存，要等全局自动保存计时器（「距上次保存的时间」）触发后，才会写入游戏存档。退出游戏前若刚修改过脚本，请等到游戏保存一次再关闭。超出长度限制后作出的修改，会在脚本长度恢复到限制以内后保存。
<br>
<br>
<b>自动机刻</b>
<br>
<br>
自动机的执行计时器按现实时间计算，不受黑洞、时间符文效果或 EC12 的负面效果影响。它与主游戏的生产循环独立运行，因此在较快的执行速度下，一个生产刻内可能执行多条指令。
<br>
<br>
有些命令给游戏带来的计算量较大，在较慢的电脑上可能需要超过一个自动机刻。遇到这种情况，自动机会执行完该命令，再尽快执行后续指令，直到追上原本应以恒定速度执行的数量。
<br>
<br>
<b>与离线进度的相互作用</b>
<br>
<br>
模拟离线进度时，生产刻较长，资源会分批大量发放。依赖实时游戏状态的脚本在离线时可能因此出现异常。此外，PAUSE 命令也是按现实时间计算，离线时的表现可能有所不同。
`,
      isUnlocked: () => Player.automatorUnlocked,
      tags: [
        "automator technical details", "脚本限制", "常量", "保存", "离线", "自动机刻",
        "automation", "reality", "code", "script", "endgame", "lategame"],
      tab: "automation/automator"
    }, {
      name: "黑洞",
      info: () => `
黑洞会周期性地加快游戏速度。游戏先以正常速度运行一段时间，然后短时间大幅加速，再恢复正常速度，如此循环。
<br>
<br>
黑洞提供的游戏速度比计数频率更强，因为它会<i>同等影响</i>各种机制，包括只受计数频率部分影响的无限维度和时间维度、完全不受它影响的膨胀时间与时间之理产量，以及仅随时间增长的效果，例如放置路线的无限点数和永恒点数倍率。
<br>
<br>
游戏中大多数机制受游戏速度影响，例外会注明采用<i>现实时间</i>而非<i>游戏时间</i>，例如随时间自动完成永恒挑战的复兴。此后的时间说明通常指<i>游戏时间</i>。这也包括希望用时<i>更短</i>的情况，例如现实升级「极速复制」。
<br>
<br>
黑洞可用现实机器购买三种升级。
<br>
<b>间隔</b>是两次激活之间的休眠时间，每次升级缩短 ${formatPercents(0.2)}。
<br>
<b>速度倍率</b>是激活期间的游戏速度倍率，每次升级提升 ${formatPercents(0.35)}。
<br>
<b>持续时间</b>是每次激活后到恢复正常速度的时间，每次升级延长 ${formatPercents(0.3)}。
<br>
<br>
解锁黑洞后经过 ${formatInt(100)} 天<i>游戏时间</i>，可以购买解锁第二个黑洞的现实升级。第二个黑洞的计时器只在第一个黑洞激活时前进。例如，第一个黑洞持续 ${formatInt(4)} 分钟、第二个黑洞间隔 ${formatInt(8)} 分钟时，第二个黑洞每经过第一个黑洞的两个周期就会激活一次，与第一个黑洞的间隔无关。游戏顶部显示的是距第二个黑洞激活的实际时间，黑洞页则显示还需要多久的第一个黑洞激活时间。
<br>
<br>
黑洞的激活时间占比达到 ${formatPercents(0.9999, 2)} 时便会永久激活。两个黑洞各自独立计算。
<br>
<br>
离线期间，黑洞周期照常前进，速度加成也会完整生效。离线模拟用不同的刻长度分别计算激活与休眠时间，减少激活期间计算刻数过少的影响。详见「离线进度」。
<br>
<br>
暂停黑洞会冻结间隔和持续时间的计时。解除暂停后，需要 ${BlackHoles.ACCELERATION_TIME} 秒现实时间才能从休眠加速至全速。加速期间的计时仍按全速前进，因此频繁暂停会损失一部分加速时间。
<br>
<br>
暂停和恢复会同时作用于两个黑洞。开启黑洞页的相应设置，可在黑洞激活前 ${BlackHoles.ACCELERATION_TIME} 秒现实时间自动暂停。
<br>
<br>
<b>升级价格</b>
<br>
<b>间隔</b>初始价格为 ${formatInt(15)} 台现实机器，每次升级后价格乘以 ${formatX(3.5, 0, 1)}。
<br>
<b>速度倍率</b>初始价格为 ${formatInt(20)} 台现实机器，每次升级后价格乘以 ${formatX(2)}。
<br>
<b>持续时间</b>初始价格为 ${formatInt(10)} 台现实机器，每次升级后价格乘以 ${formatX(4)}。
<br>
<b>价格增长加快</b>超过 ${format(1e30)} 台现实机器时，每升级一次，价格增长倍率在原来的基础上 +${format(0.2, 0, 1)}。超过 ${format(Number.MAX_VALUE, 1)} 台现实机器后，改用新的计价方式，相当于各项升级都从 ${format(DC.E310)} 台现实机器起步，后续升级的费用依次乘以 ${format(1e6)}、${format(1e7)} 等倍率（相邻倍率相差 ${formatX(10)}）。
<br>
<b>第二个黑洞</b>每项升级的初始价格是第一个黑洞的 ${formatX(1000)}，价格增长倍率相同。
<br>
<br>
<b>快捷键 B</b>暂停或恢复黑洞。
`,
      isUnlocked: () => player.blackHole[0].unlocked,
      tags: [
        "black hole", "游戏速度", "激活", "持续时间", "间隔", "现实机器",
        "reality", "time", "speed", "duration", "interval", "rm", "endgame", "lategame"],
      tab: "reality/hole"
    }, {
      name: "天神",
      info: () => `
购买全部现实升级后会解锁第一位天神，「现实」旁也会出现「天神」标签页。第一个子标签页是「天神导航」地图，会随游戏进度更新。刚解锁时只能看到一部分，越接近下一阶段，地图上会揭晓越多内容，通常还会显示当前进度。
<br>
<br>
每位天神都有独特的机制、升级以及解锁和击败条件。你需要击败七位天神才能完成游戏。
<br>
<br>
每位天神都有自己的现实，各自与该天神及游戏其他部分的关联也各不相同。
<br>
<br>
天神超脱于时间。除非另有说明，天神引入的新机制均使用现实时间，不受游戏速度倍率影响。
`,
      isUnlocked: () => Teresa.isUnlocked,
      tags: [
        "celestials", "天神导航", "天神的现实", "挑战", "现实时间",
        "reality", "challenges", "endgame", "lategame"],
      tab: "celestials/celestial-navigation"
    }, {
      name: "特蕾莎，现实之神",
      alias: "特蕾莎",
      info: () => `
特蕾莎是第一位天神。购买所有现实升级，完成成就 147，即可解锁特蕾莎。
<br>
<br>
特蕾莎页面的进度条上方有「倾注现实机器」按钮。向容器倾注现实机器能提高现实机器倍率，已经倾注的无法取回。容器中达到 ${format(TeresaUnlocks.run.price)} 台现实机器时，即可解锁特蕾莎的现实。
<br>
<br>
${Teresa.runCompleted
    ? "完成特蕾莎的现实后，本次取得的反物质越多，符文献祭倍率越高"
    : "<div style='color: var(--color-bad);'>（完成特蕾莎的现实后可查看奖励）</div>"}。完成这次现实只是开始，你还需继续倾注现实机器。容器中达到 ${format(TeresaUnlocks.effarig.price)} 台时会解锁下一位天神。
<br>
<br>
${Teresa.runCompleted
    ? "完成特蕾莎的现实后还可以再次进入。" +
      "如果这次取得的反物质更多，奖励也会变得更强。"
    : "（完成特蕾莎的现实后可查看更多信息）"}
`,
      isUnlocked: () => Teresa.isUnlocked,
      tags: [
        "teresa, celestial of reality", "teresa", "特蕾莎", "倾注", "现实机器", "符文献祭",
        "rm", "endgame", "lategame", "perks", "sacrifice", "boo", "ghost", "celestial"],
      tab: "celestials/teresa"
    }, {
      name: "鹿颈长，古代遗迹之神",
      alias: "鹿颈长",
      info: () => `
鹿颈长是第二位天神。向特蕾莎的容器倾注至少 ${format(TeresaUnlocks.effarig.price)} 台现实机器即可解锁。
<br>
<br>
鹿颈长引入一种货币，名为遗迹碎片。现实中生效的不同符文效果越多，得到的遗迹碎片越多。永恒点数也有影响，但影响较小。从此每次现实都会获得遗迹碎片，可用来购买鹿颈长的各项解锁。
<br>
<br>
遗迹碎片可用来购买多项升级（见「进阶符文机制」），强化符文，并让全自动现实能够按效果和稀有度筛选符文。
<br>
<br>
鹿颈长的最后一项解锁是其自己的现实，花费 ${format(GameDatabase.celestials.effarig.unlocks.run.cost)} 遗迹碎片。
${EffarigUnlock.run.isUnlocked
    ? "鹿颈长的现实分为无限、永恒和现实三层，必须依次完成才能进入下一层。" +
      "完成鹿颈长的永恒即可解锁下一位天神。"
    : "<div style='color: var(--color-effarig--base);'>（解锁鹿颈长的现实后可查看详情）</div>"}
<br>
<br>
${EffarigUnlock.reality.isUnlocked
    ? `完成鹿颈长的现实会解锁新的符文类型：<span style='color: var(--color-effarig--base);'>鹿颈长</span>符文。鹿颈长符文有 ${formatInt(7)} 种可能的效果，可在符文筛选设置中查看。同一时间只能装备一枚鹿颈长符文。
${Ra.unlocks.glyphEffectCount.canBeApplied
    ? `太阳神内部的鹿颈长已达到 10 级，鹿颈长符文的效果限制随之解除。每枚符文最多可同时具备全部 ${formatInt(7)} 种效果。`
    : `鹿颈长符文最多有 ${formatInt(4)} 种效果。现实机器倍率与符文不稳定性无法同时出现在一枚符文上。`}`
    : "<span style='color: var(--color-effarig--base);'>（完成鹿颈长的现实后可查看奖励详情）</span>"}
<br>
<br>
`,
      isUnlocked: () => TeresaUnlocks.effarig.canBeApplied,
      tags: [
        "effarig, celestial of ancient relics", "effarig", "鹿颈长", "遗迹碎片", "符文", "筛选",
        "glyph", "sacrifice", "shards", "reality", "spectralflame", "lategame", "endgame", "celestial"],
      tab: "celestials/effarig"
    }, {
      name: "进阶符文机制",
      info: () => `
花费 ${format(GameDatabase.celestials.effarig.unlocks.adjuster.cost)} 遗迹碎片可购买符文等级调整功能。它可以设置永恒点数、膨胀时间、复制器和永恒次数的权重，改变它们对现实奖励中符文等级的影响。
<br>
<br>
花费 ${format(GameDatabase.celestials.effarig.unlocks.glyphFilter.cost)} 遗迹碎片可购买自动符文筛选。系统会按所选规则对候选符文打分，选出得分最高的符文。得分达到阈值时保留这枚符文，否则将其献祭。基本模式有三种。
<br>
<b>献祭总量最低</b>按该符文类型的累计献祭值评分，累计献祭值最低的类型得分最高。此模式没有阈值，所选符文总会献祭。
<br>
<b>效果数量</b>以符文的效果数量为得分。效果数量相同时优先选稀有度高的符文，筛选阈值由你在输入框中设置。
<br>
<b>稀有度阈值</b>以稀有度百分比为得分，可为每种符文单独设置阈值。
<br>
<br>
另外还有两种更灵活的模式，可在需要时使用。
<br>
<b>指定效果模式</b>以稀有度为基础得分，并按你设定的最低效果数量和指定效果调整得分。每缺少一项效果就扣除 ${formatInt(200)} 分，确保不符合条件的符文低于阈值。也可以为某种符文设定不可能满足的条件，以排除整个<i>类型</i>，例如要求力量符文具备至少 ${formatInt(6)} 项效果。
<br>
<b>效果评分模式</b>符文得分为稀有度与各项效果分值之和。你可以分别设置阈值和各项效果的分值，例如：
<br>
- 给次要效果 ${formatInt(5)} 分，这样即使缺少该效果，足够稀有的符文仍可保留。
<br>
- 给<i>不想要</i>的效果赋予很高的负分，以排除含该效果的符文，方便测试其他效果。
<br>
- 设置无法满足的条件（如阈值为 ${formatInt(999)}、所有效果为 ${formatInt(0)} 分），便能像指定效果模式一样排除整个符文类型。
<br>
<br>
所有符文类型共用一种筛选模式。例如，力量符文和时间符文不能分别使用「稀有度阈值」和「指定效果模式」。选定模式后，应逐种配置符文。切换模式时，各模式的设置都会保留。
<br>
<br>
解锁符文筛选后，候选符文的最高得分可在自动机中作为可比较的资源。开启现实自动购买器后，还可以让筛选器在没有候选符文会被保留且可以完成现实时立即进行现实。
<br>
<br>
花费 ${format(GameDatabase.celestials.effarig.unlocks.setSaves.cost)} 遗迹碎片可购买符文预设，解锁 ${formatInt(7)} 个槽位，用于保存当前装备的符文组合。已有组合须先删除才能重存。加载时会逐枚寻找并装备对应符文，找不到的会给出提示，其余照常装备。可以要求匹配等级、稀有度或两者，系统总会装备最好的匹配项。和其他圆形符文组合一样，点击任意符文即可查看整组摘要。
`,
      isUnlocked: () => EffarigUnlock.adjuster.isUnlocked,
      tags: [
        "advanced glyph mechanics", "符文等级", "权重", "符文筛选", "阈值", "符文组合",
        "glyph", "weight", "adjustment", "sacrifice", "filter", "threshold", "set", "save", "reality", "lategame",
        "endgame"],
      tab: "celestials/glyphfilter"
    }, {
      name: "无名氏，时间之神",
      alias: "无名氏",
      info: () => `
无名氏是第三位天神，完成鹿颈长的永恒后解锁。
<br>
<br>
解锁无名氏会立即开放两种与时间有关的机制。给黑洞充能可以储存游戏时间，主动停产则可以储存现实时间。储存的游戏时间也可用来购买无名氏的解锁项目。
<br>
<br>
给黑洞充能会把游戏速度设为 ${formatInt(1)}，利用原本的加速储存游戏时间。黑洞放能时会消耗储存的游戏时间，让游戏直接快进相同的时长。游戏速度倍率在储存时起作用，放能时不会改变快进的时长。
<br>
<br>
储存现实时间会停止所有生产，相当于暂停游戏。每过一秒现实时间，就按一定效率存入时间。你可以在「符文」页消耗储存的现实时间来扩增现实。完成现实时，游戏会用储存的时间尽可能重复模拟这次现实，发放相应的奖励。例如，储存了 ${formatInt(50)} 分钟时，扩增一次耗时 ${formatInt(10)} 分钟、原本奖励 ${format(DC.E30)} 台现实机器和 ${format(DC.E12)} 遗迹碎片的现实，你会获得 ${format(5e30)} 台现实机器、${format(5e12)} 遗迹碎片、${formatInt(5)} 枚符文（应用筛选设置后）和 ${formatInt(5)} 点复兴点数。
<br>
<br>
如果现实耗时不到 ${formatInt(1)} 秒，扩增倍数不会超过已储存的秒数。例如，储存 ${formatInt(1000)} 秒后扩增一次耗时 ${format(0.2, 2, 2)} 秒的现实，会消耗 ${formatInt(200)} 秒来模拟 ${formatInt(1000)} 次现实。
<br>
<br>
可以开启设置，将离线时间自动存为现实时间。
<br>
<br>
第一项解锁耗费 ${format(TimeSpan.fromMilliseconds(ENSLAVED_UNLOCKS.FREE_TICKSPEED_SOFTCAP.price).totalYears)} 年储存的游戏时间，会将时间维度带来的计数频率升级的软上限（价格开始更快上涨的位置）提高 ${format(1e5)} 次升级。
<br>
<br>
储存 ${format(TimeSpan.fromMilliseconds(ENSLAVED_UNLOCKS.RUN.price).totalYears)} 年游戏时间后可以解锁无名氏的现实。完成无名氏的现实会${Enslaved.isCompleted
    ? "解锁超立方体，详情见游戏指南的对应章节。"
    : "<span style='color: var(--color-bad);'>（完成无名氏的现实后可查看奖励详情）</span>"}
<br>
<br>
无名氏不会直接解锁下一位天神。
`,
      isUnlocked: () => EffarigUnlock.eternity.isUnlocked,
      tags: [
        "the nameless ones, celestial of time", "nameless ones", "无名氏", "储存的游戏时间", "储存的现实时间", "现实扩增", "黑洞",
        "reality", "time", "blackhole", "lategame", "endgame", "testers", "celestial",
        ...credits.people.map(p => p.name)
      ],
      tab: "celestials/enslaved"
    }, {
      name: "超立方体",
      info: () => `
完成无名氏的现实后，会解锁新资源超立方体。
<br>
<br>
无限维度通常最多购买 ${format(InfinityDimensions.HARDCAP_PURCHASES)} 次。因此，当你无法继续升级时，其倍率的增长也会受限。你可以用无限点数购买超立方体来提高这个上限。
<br>
<br>
超立方体的费用以超指数速度增长，每多买一个，效果也会显著增强。已购数量不会重置，因此开启新现实后，无需重新凑够购买费用就能享受更高的上限。
<br>
<br>
在「无限维度」页可以查看超立方体的数量和下一个的费用。当前无限点数旁也会显示距离下一个超立方体的进度。达到购买条件后，无限按钮的外观会改变，点击可跳转到「无限维度」页。
`,
      isUnlocked: () => Enslaved.isCompleted,
      tags: [
        "tesseracts", "无名氏", "无限维度", "购买上限",
        "reality", "lategame", "endgame", "tesseract", "id", "celestial"],
      tab: "celestials/tesseract"
    }, {
      name: "薇，成就之神",
      alias: "薇",
      info: () => `
薇通过成就 151（第 ${formatInt(15)} 行、第 ${formatInt(1)} 列，「你是真不需要它」）解锁。这个成就要求你在本次无限中没有购买第八反物质维度，却获得 ${formatInt(800)} 个反物质星系。
<br>
<br>
成就解锁了子标签页，完全解锁薇还要满足另一组条件。你需要完成 ${formatInt(GameDatabase.celestials.v.mainUnlock.realities.requirement)} 次现实，手中持有 ${format(GameDatabase.celestials.v.mainUnlock.realityMachines.requirement)} 台未花费的现实机器。此外，还要在同一次现实中达到 ${format(GameDatabase.celestials.v.mainUnlock.eternities.requirement)} 次永恒、${format(GameDatabase.celestials.v.mainUnlock.infinities.requirement)} 次无限、${format(GameDatabase.celestials.v.mainUnlock.dilatedTime.requirement)} 膨胀时间和 ${format(GameDatabase.celestials.v.mainUnlock.replicanti.requirement)} 复制器。
<br>
<br>
全部要求满足后，就可以进入薇的现实。
${VUnlocks.vAchievementUnlock.isUnlocked
    ? `完成现实只是开始。薇的现实有六项不同的挑战，每项都要求你在其中达到一定进度，完成后会奖励一个薇成就。薇成就会永久保留，离开薇的现实后也不会消失，可以分开完成。
      <br>
      <br>
      达成目标后，该项薇成就的要求会提高。达成新目标可再次获得成就，每类最多可完成六次。薇成就提供两种奖励。
      <br>
      - 薇成就总数达到指定数量后，自动解锁薇页面上的升级，无需花费资源。
      <br>
      - 每个薇成就还奖励一枚空间定理。
      <br>
      <br>
      获得 ${formatInt(2)} 个薇成就可解锁降低目标功能。花费复兴点数可以降低部分薇成就的要求，最低降到该成就最简单一阶的要求为止。花费不会随使用次数增加，后续各阶的目标也会一并降低。
      <br>
      <br>
      空间定理可以购买原本互斥的时间研究，例如改进无限点数公式后的多条节奏分支，或树底明暗研究中的两项。与时间之理一样，重置时间研究时会全额返还。积累足够的空间定理后，最终能同时购买所有时间研究！
      <br>
      <br>
      获得 ${formatInt(36)} 个薇成就，也就是完成薇的全部成就，即可解锁下一位天神。`
    : "<span style='color: var(--color-bad);'>（解锁薇的现实后可查看更多详情）</span>"}
`,
      isUnlocked: () => Achievement(151).isUnlocked,
      tags: [
        "v, celestial of achievements", "v", "薇", "薇成就", "空间定理", "挑战",
        "reality", "lategame", "endgame", "girlfriend", "challenges", "achievement", "space", "theorems",
        "study", "triad", "celestial"],
      tab: "celestials/v"
    }, {
      name: "太阳神，被遗忘之神",
      alias: "太阳神",
      info: () => `
太阳神是第五位天神，完成全部薇成就后解锁。太阳神会借助记忆重现并强化前几位天神的能力。随着进度推进，你会在太阳神<i>内部</i>陆续解锁此前的四位天神，获得与各自原有能力相关的升级。
<br>
<br>
太阳神内部的天神消耗记忆升级，记忆由记忆碎片随时间生成。只有进入太阳神的现实才能获得记忆碎片，碎片会按特定资源的数量自动产生。在储存现实时间时，即使处于太阳神的现实也不会获得碎片，但碎片仍会照常生成记忆。所有天神的等级之和达到 ${formatInt(Ra.remembrance.requiredLevels)} 时，会解锁追忆，让你选择一位天神在太阳神的现实中获得更多碎片。
<br>
<br>
记忆可用来提高记忆碎片产量、提高记忆产量和提升天神等级。太阳神初始只解锁特蕾莎。上一位天神达到 ${formatInt(8)} 级后，会解锁下一位。等级上限为 ${formatInt(25)}。
<br>
<br>
特蕾莎可以给无限升级充能，大幅强化它们。符文献祭值达到指定阈值时，符文效果也会增强。
<br>
<br>
鹿颈长达到 ${formatInt(2)} 级会解锁${Ra.unlocks.effarigUnlock.canBeApplied
    ? "新机制「符文炼金」。" +
      "之后还会强化鹿颈长符文，逐步消除符文生成中的绝大部分随机因素。符文炼金在游戏指南中有专门的章节。"
    : "<span style='color: var(--color-bad);'>（在太阳神内部解锁鹿颈长后可查看解锁详情）</span>"}
<br>
<br>
无名氏会解锁${Ra.unlocks.enslavedUnlock.canBeApplied
    ? "更多与黑洞充能有关的机制，并大幅强化黑洞。"
    : "<span style='color: var(--color-bad);'>（在太阳神内部解锁无名氏后可查看解锁详情）</span>"}
<br>
<br>
薇会解锁${Ra.unlocks.vUnlock.canBeApplied
    ? "三元研究。它们位于时间研究树底部附近，购买需要空间定理。" +
      "每项三元研究还要求买下附近的三项研究。" +
      "薇还会解锁几项难度更高的薇成就，完成后可获得额外的空间定理。"
    : "<span style='color: var(--color-bad);'>（在太阳神内部解锁薇后可查看解锁详情）</span>"}
<br>
<br>
太阳神不会直接解锁下一位天神。`,
      isUnlocked: () => VUnlocks.raUnlock.isUnlocked,
      tags: [
        "ra, celestial of the forgotten", "ra", "太阳神", "记忆", "记忆碎片", "追忆", "充能",
        "reality", "memories", "razenpok", "levels", "glyphs", "lategame", "endgame",
        "effarig", "teresa", "nameless", "v", "celestial"],
      tab: "celestials/ra"
    }, {
      name: "符文炼金资源",
      info: () => `
太阳神内部的鹿颈长达到 ${formatInt(2)} 级后解锁符文炼金。它可以将符文消耗并精炼成与其类型对应的炼金资源。在「符文」页把献祭类型改为「始终献祭」之外的选项，然后按通常的献祭步骤操作即可。每种炼金资源有独特的效果，可以在「炼金」页查看。
<br>
<br>
符文现在还有<i>精炼值</i>，决定它对应的炼金资源数量。精炼值与符文等级的立方成正比，${formatInt(10000)} 级符文对应 ${formatInt(10000)} 单位的炼金资源。但每枚符文精炼时只产出该值的 ${formatPercents(GlyphSacrificeHandler.glyphRefinementEfficiency)}。这些数值以稀有度 ${formatPercents(1)} 的符文为准。稀有度较低的符文仍有相同的精炼上限，实际产量则按比例减少。例如，稀有度为 ${formatPercents(0.5)} 的符文只产出一半资源。
<br>
<br>
每种炼金资源都有独立上限，等于你已精炼过的同类符文中的最高精炼值。例如，若你精炼的最高等级时间符文是 ${formatInt(8000)} 级（精炼值 ${formatInt(GlyphSacrificeHandler.levelRefinementValue(8000))}），精炼再多时间符文也只能积累到 ${formatInt(GlyphSacrificeHandler.levelRefinementValue(8000))} 单位的时间资源，直到你精炼一枚精炼值更高的时间符文。
`,
      isUnlocked: () => Ra.unlocks.unlockGlyphAlchemy.canBeApplied,
      // Oh god I'm so sorry this is so many words
      tags: [
        "glyph alchemy resources", "炼金", "精炼符文", "精炼值", "力量", "无限", "时间", "复制", "时间膨胀", "鹿颈长", "基数", "永恒", "维度", "暴胀", "交变", "协同", "动量", "退相干", "神秘力场", "增幅秘术", "无尽奥秘", "无界", "未知预言", "诸界奥义",
        "reality", "lategame", "endgame", "ra", "effarig", "alchemy", "power", "infinity", "time", "replication",
        "dilation", "cardinality", "eternity", "dimensionality", "inflation", "alternation", "synergism", "momentum",
        "decoherence", "force", "exponential", "uncountability", "boundless", "unpredictability", "multiversal",
        "reaction"],
      tab: "reality/alchemy"
    }, {
      name: "符文炼金反应",
      info: () => `
按照指定配方组合炼金资源，可以得到新的复合资源。不同配方在鹿颈长达到相应等级时解锁。每次现实只进行一次反应，现实扩增不会增加次数。试剂越多，反应产量越高，速度也越快。复合资源的上限等于所有试剂上限中的最低值。只有每种试剂的当前数量都大于产物，反应才会进行。
<br>
<br>
反应速度与可用试剂量成正比，只有超过产物当前数量的那部分试剂可用。例如，每种试剂各有 ${formatInt(10000)} 单位、产物有 ${formatInt(7500)} 单位时，计算反应速度只使用 ${formatInt(2500)} 单位的试剂。如果产物有 ${formatInt(0)} 单位，<i>全部</i>试剂都能参与，反应速度是前一种情况的 ${formatX(4)}。如果产物已有 ${formatInt(10000)} 单位，则没有可用试剂，反应也不会发生。
<br>
<br>
点击产物对应的圆圈，即可开启或关闭反应。可进行反应时，从各试剂指向产物的连线会呈流动状态。如果某根连线是静止的实线，表示对应的试剂不足，产物在其上限约束下无法继续增加。
`,
      isUnlocked: () => Ra.unlocks.unlockGlyphAlchemy.canBeApplied,
      tags: [
        "glyph alchemy reactions", "炼金", "反应", "试剂", "产物", "上限",
        "reality", "lategame", "endgame", "ra", "effarig", "alchemy", "power", "infinity", "time", "replication",
        "dilation", "cardinality", "eternity", "dimensionality", "inflation", "alternation", "synergism", "momentum",
        "decoherence", "force", "exponential", "uncountability", "boundless", "unpredictability", "multiversal",
        "reaction"],
      tab: "reality/alchemy"
    }, {
      name: "虚幻机器",
      info: () => `
当一次现实可获得至少 ${format(MachineHandler.baseRMCap)} 台现实机器时，就会解锁虚幻机器。现实机器也会达到 ${format(MachineHandler.baseRMCap)} 台的硬上限，数量不会再增加。
<br>
<br>
同时解锁「虚幻升级」页。虚幻升级和现实升级相似，每项都必须先满足条件解锁，再支付虚幻机器购买。前两行可反复购买，后三行只需购买一次。
<br>
<br>
虚幻机器的数量取决于两项数值。
<br>
<b>虚幻机器上限</b>取决于假设没有现实机器上限时，你在单次现实中所能获得的最高现实机器数量。它会持续更新，一旦预计收益超过此前的最高值，上限就会立即提高。
<br>
<b>当前虚幻机器</b>会随时间自动增长，越接近上限，增长越缓慢。默认情况下，每过一分钟就会补上<i>尚缺数量</i>的一半，也就是当前数量与上限之差的一半。增长速度不受任何游戏速度倍率影响。
<br>
<br>
虚幻升级可解锁最后两位天神。
`,
      isUnlocked: () => MachineHandler.isIMUnlocked,
      tags: [
        "imaginary machines", "虚幻升级", "现实机器", "上限", "产量",
        "imaginary", "machines", "reality", "lategame", "endgame"],
      tab: "reality/imag_upgrades"
    }, {
      name: "莱特拉，维度之神",
      alias: "莱特拉",
      info: () => `
莱特拉是第六位天神。花费 ${format(ImaginaryUpgrade(15).cost)} 台虚幻机器购买对应的虚幻升级即可解锁。
<br>
<br>
莱特拉引入暗物质。历史最高暗物质量会为连续统提供倍率。暗物质由暗物质维度产生，生产链和其他维度相似，但只有四个维度。第一暗物质维度立即解锁，更高阶的维度需通过虚幻升级解锁。解锁时会赠送 ${formatInt(1)} 个对应维度，此后只能由更高一阶的维度产生。
<br>
<br>
每隔一段时间，暗物质维度会生产暗物质或低一阶的暗物质维度，同时产生暗能量。每个周期的暗物质或维度产量，是暗物质倍率与当前维度数量的乘积。暗能量的产量与维度数量无关，可用于凝聚奇点，详见「奇点」。
<br>
<br>
暗物质维度的生产间隔最低可降到 ${formatInt(10)} 毫秒。达到最短间隔后可以升阶，最初会将暗物质产量乘以 ${formatInt(POWER_DM_PER_ASCENSION)}、暗能量产量乘以 ${formatInt(POWER_DE_PER_ASCENSION)}，同时把间隔乘以 ${formatInt(1200)}。升阶后可重新缩短间隔，再次达到 ${formatInt(10)} 毫秒时可继续升阶。
<br>
<br>
一项虚幻升级可以解锁「湮灭」重置。湮灭会重置暗物质和暗物质维度，永久提高适用于所有暗物质维度的暗物质倍率。多次湮灭提供的倍率增量会相加，每次湮灭增加的倍率可以低于上次。湮灭至少需要 ${format(Laitela.annihilationDMRequirement)} 暗物质。
<br>
<br>
莱特拉的现实会按你的表现，提高暗物质维度生产暗物质的倍率。每次在 ${formatInt(30)} 秒以内完成，即可使最高可用阶的维度在此后重试时永久失效。八次在 ${formatInt(30)} 秒以内完成并停用所有维度后，还会获得 ${formatX(8)} 的暗能量产量倍率。
<br>
<br>
莱特拉不会直接解锁下一位天神。
`,
      isUnlocked: () => Laitela.isUnlocked,
      tags: [
        "lai'tela, celestial of dimensions", "lai'tela", "莱特拉", "暗物质", "暗能量", "暗物质维度", "湮灭", "瓦解", "升阶",
        "omsi", "reality", "dark", "matter", "dimensions", "lategame", "endgame", "ascend", "celestial"],
      tab: "celestials/laitela"
    }, {
      name: "连续统",
      info: () => `
解锁莱特拉后，反物质维度与计数频率升级会切换到连续统生产模式。它保留原本的升级效果，还允许获得不足一次的升级。这些小数购买无需消耗反物质，仍会提供相应比例的倍率。
<br>
<br>
反物质维度与计数频率的购买按钮会显示当前反物质可负担的升级次数，次数随反物质平滑变化。例如持有 ${format(2e7)} 反物质时，计数频率的连续统值为 ${format(5.3, 0, 1)}（初始价格 ${format(1e3)}，每次价格乘以 ${formatX(10)}），因为你负担得起 ${formatInt(5)} 次升级，并已达到下次升级价格的大约 ${formatPercents(0.3)}。此时连续统提供的生产倍率为（升级倍率）<sup>${format(5.3, 0, 1)}</sup>。
<br>
<br>
某些升级会直接倍增连续统值，在不改变价格增长的情况下提高产量。若在「自动购买器」页关闭连续统，这些升级也会停用，产量可能下降。连续统启用时会接管反物质维度和计数频率的购买，自动购买器页会隐藏相关设置。
`,
      // Apparently continuumUnlocked is really important in a lot of places and if we keep it unlocked
      // Things break, so we check for the iMU instead.
      isUnlocked: () => ImaginaryUpgrade(15).isBought,
      tags: [
        "continuum", "反物质维度", "计数频率", "部分购买", "自动购买器",
        "continuum", "purchase", "reality", "lategame", "endgame"],
      tab: ""
    }, {
      name: "奇点",
      info: () => `
奇点是莱特拉引入的一种新资源。
<br>
<br>
积累 ${format(200)} 暗能量后，就可以把全部暗能量凝聚为奇点，暗能量随即归零。超过要求的暗能量也会一并消耗。凝聚不会改变暗物质及暗物质维度。
<br>
<br>
达到 ${formatInt(10)} 个奇点后，可自由将凝聚所需的暗能量门槛乘以或除以 ${formatInt(10)}，最低为 ${format(200)}。按此门槛凝聚所得的奇点数量会按<i>超过</i> ${formatInt(10)} 倍的幅度增减，愿意多等一会儿时，提高门槛更划算。
<br>
<br>
奇点可用于解锁奇点里程碑，其机制类似永恒里程碑。达到指定的奇点总数即可解锁，不会消耗奇点。里程碑分为一次性、可有限重复和可无限重复三类。
<br>
<br>
各类里程碑都带有图标，表示其加成的大致方向。
<br>
<b>ᛝ</b> 强化莱特拉特有的机制
<br>
<i class="fas fa-arrows-alt"></i> 让莱特拉的资源强化游戏的其他部分
<br>
<i class="fas fa-compress-arrows-alt"></i> 让莱特拉从其他游戏机制中获得强化
`,
      isUnlocked: () => Laitela.isUnlocked,
      tags: [
        "singularities", "莱特拉", "暗能量", "凝聚", "奇点里程碑",
        "reality", "lategame", "endgame", "laitela", "dark"],
      tab: ""
    }, {
      name: "佩勒，反物质之神",
      alias: "佩勒",
      info: () => `
购买最后一项虚幻升级并解锁佩勒后，其标签页上会出现「毁灭你的现实」按钮。毁灭现实须先完成当前可用的全部 ${formatInt(17)} 行成就，并积累每种炼金资源各 ${formatInt(25000)} 单位。
<br>
<br>
${Pelle.isDoomed
    ? `毁灭现实会开启新的<b>被毁灭的现实</b>，将游戏基本重置到刚解锁现实时的状态，且不会发放当前现实的奖励。
      <br>
      <br>
      进入被毁灭的现实后，「统计」页「常规」和「现实」栏的数据以及各项挑战的最佳用时都会保留。多种升级、时间研究、挑战与天神的奖励、复兴及其他机制将停用或失去效果。详情可在佩勒页面打开「显示被毁灭的现实中的效果」。
      <br>
      <br>
      末日重置会奖励新货币「遗物」。遗物收益取决于所有被毁灭的现实中曾达到的最高反物质、无限点数和永恒点数。遗物会产生现实碎片，用来购买佩勒升级。
      <br>
      <br>
      佩勒升级分为两类。第一行的五项可重复购买，直到各自的上限。它们会强化游戏的不同方面，让你更容易在被毁灭的现实中推进。
      <br>
      <br>
      下方的升级提供自动化功能和操作便利。这些功能只能通过购买佩勒升级解锁，例如完成普通挑战不会解锁自动购买器。点击升级上方的按钮可隐藏已购升级，也可点击 <i class="fas fa-compress-arrows-alt"></i> 图标收起整个面板。
      <br>
      <br>
      <b>快捷键 Z</b>尝试进行末日重置。`
    : "<span style='color: var(--color-bad);'><b>毁灭现实后可阅读本条目的其余内容。</b></span>"}
`,
      isUnlocked: () => Pelle.isUnlocked,
      tags: [
        "pelle, celestial of antimatter", "pelle", "佩勒", "毁灭现实", "被毁灭的现实", "末日", "遗物", "现实碎片",
        "reality", "antimatter", "lategame", "endgame", "final", "hevipelle", "celestial", "doom"],
      tab: "celestials/pelle"
    }, {
      name: "佩勒冲击",
      info: () => `
在被毁灭的现实中，推进到特定阶段就会遇到佩勒冲击。首次达到无限时会遇到第一道冲击，此后随进度陆续遇到更多冲击。每道冲击都会削弱一项游戏机制，点击冲击名称即可查看。每道冲击还会解锁一道裂痕。
<br>
<br>
点击裂痕条可在「空闲」和「填充中」之间切换，同时最多填充两道裂痕。填充时，裂痕每秒消耗其对应资源的 ${formatInt(3)}%。每道裂痕的效果取决于累计填充量。
${PelleStrikes.eternity.hasStrike
    ? `枯朽／腐败／凋零是个例外。累计汲取 ${formatPostBreak(DC.E2000)} 复制器后，它的效果将达到上限。`
    : ""}
此外，每道裂痕在填充到指定百分比时会发放里程碑奖励，共三项。
`,
      isUnlocked: () => PelleStrikes.infinity.hasStrike,
      tags: [
        "pelle strikes", "佩勒", "裂痕", "里程碑", "被毁灭的现实",
        "reality", "antimatter", "lategame", "endgame", "final", "pelle", "strike", "rift", "celestial"],
      tab: "celestials/pelle"
    }, {
      name: "星系生成器",
      info: () => `
轮回／递归／循环达到 ${formatInt(100)}% 时，会解锁<b>星系生成器</b>，自动产生星系。生成的星系和复制器星系、超光速粒子星系一样，像反物质星系那样强化计数频率，又不会提高下一个反物质星系的价格。同时会解锁五项升级。第一项提高星系的基础生成量，其余四项为基础生成量提供倍率。前两项分别花费反物质和生成的星系，复制器星系与超光速粒子星系无法用于购买。
<br>
<br>
<b>星系生成器</b>能生成的星系数量有上限。达到生成上限后，只有抽干裂痕才能提高上限。`,
      isUnlocked: () => Pelle.hasGalaxyGenerator,
      tags: [
        "the galaxy generator", "佩勒", "裂痕", "生成星系", "计数频率",
        "reality", "antimatter", "lategame", "endgame", "final", "pelle", "galaxy",
        "galaxies", "generator", "celestial"],
      tab: "celestials/pelle"
    }
  ]
};

(function() {
  for (let i = 0; i < h2p.tabs.length; i++) {
    const tab = h2p.tabs[i];
    tab.id = i;
    if (tab.alias === undefined) tab.alias = tab.name;

    tab.searchTermsRelevance = {};
  }

  const searchIndex = {};

  const addTerm = (term, tab) => {
    let entry = searchIndex[term];
    if (entry === undefined) {
      entry = [];
      searchIndex[term] = entry;
    }
    if (entry.includes(tab)) return;
    entry.push(tab);
  };

  const addWord = (word, tab) => {
    const lowerCase = word.toLowerCase();
    for (let i = 0; i < lowerCase.length; i++) {
      const term = lowerCase.slice(0, i + 1);
      addTerm(term, tab);
      if (tab.searchTermsRelevance[term] === undefined) {
        tab.searchTermsRelevance[term] = ((i + 1) / lowerCase.length) ** 0.65;
      } else {
        tab.searchTermsRelevance[term] = Math.max(tab.searchTermsRelevance[term], ((i + 1) / lowerCase.length) ** 0.65);
      }
    }
  };

  const addPhrase = (phrase, tab) => {
    addWord(phrase, tab);
    for (const part of phrase.split(" ")) {
      addWord(part, tab);
    }
  };

  for (const tab of h2p.tabs) {
    addPhrase(tab.name, tab);
  }
  for (const tab of h2p.tabs) {
    for (const tag of tab.tags) {
      addPhrase(tag, tab);
    }
  }
  for (const tab of h2p.tabs) {
    addPhrase(tab.alias, tab);
  }

  const map2dToObject = function(arr, keyFun, valueFun) {
    const out = {};
    for (let idx1 = 0; idx1 < arr.length; idx1++) {
      for (let idx2 = 0; idx2 < arr[idx1].length; idx2++) {
        out[keyFun(arr[idx1][idx2], idx1, idx2)] = valueFun(arr[idx1][idx2], idx1, idx2);
      }
    }
    return out;
  };

  // Very suboptimal code coming up. If anybody has a better solution, PLEASE, implement it.
  const keyboardify = keybrd => map2dToObject(keybrd.split(",").map(str => str.split("")),
    key => key, (_key, x, y) => ({ x, y }));

  const qwerty = keyboardify(`1234567890,qwertyuiop,asdfghjkl,zxcvbnm`);
  const qwertz = keyboardify(`1234567890,qwertzuiop,asdfghjkl,yxcvbnm`);
  const azerty = keyboardify(`1234567890,azertyuiop,qsdfghjklm,wxcvbn`);
  const dvorak = keyboardify(`1234567890,'<>pyfgcrl,aoeuidhtns,;qjkxbmwvz`);
  const colemak = keyboardify(`1234567890,qwfpgjluy,arstdhneio,zxcvbkm`);
  const workman = keyboardify(`1234567890,qdrwbjfup,ashtgyneoi,zxmcvkl`);
  const qwprf = keyboardify(`1234567890,qwprfyukl,asdtghnioe,zxcvbjm`);

  const keyboards = [qwerty, qwertz, azerty, dvorak, colemak, workman, qwprf];

  const keyboardDist = function(a, b, keyboard) {
    const aPos = keyboard[a], bPos = keyboard[b];
    if (!aPos || !bPos) return 100;
    return Math.max(Math.abs(aPos.x - bPos.x), Math.abs(aPos.y - bPos.y));
  };

  // I copied this code based on OSA distance off wikipedia, with a few added changes.
  // The cost for "substitution" (third item of the first Math.min) is replaced from a static value
  // to a function which roughly estimates how likely the user is to mispress the key based on its
  // minimum distance from several common keyboard layouts.
  // I have no idea how the actual "distance" calculation works but as long as it does don't touch it.
  const howBadlyTypoedWithKeyboard = function(a, b, keyboard) {
    // If they're the same, skip all calculations
    if (a === b) return 0;
    const aLen = a.length;
    const bLen = b.length;
    // If they're way too different, don't bother
    if (Math.abs(aLen - bLen) > 3) return 100;
    // 2d Array with dimensions aLen + 1 x bLen + 1
    const d = new Array(aLen + 1).fill(0).map(() => new Array(bLen + 1).fill(0));

    for (let i = 0; i <= aLen; i++) {
      d[i][0] = i;
    }
    for (let i = 0; i <= bLen; i++) {
      d[0][i] = i;
    }

    for (let i = 1; i <= aLen; i++) {
      for (let j = 1; j <= bLen; j++) {
        const distance = keyboardDist(a[i - 1], b[j - 1], keyboard);
        const cost = distance === 0 ? 0 : 0.3 + distance * distance * 0.25;
        d[i][j] = Math.min(
          d[i - 1][j] + 0.55,
          d[i][j - 1] + 0.7,
          d[i - 1][j - 1] + cost
        );
      }
    }
    return d[aLen][bLen];
  };

  const howBadlyTypoed = function(a, b) {
    // Arbitrarily large number
    let minTypoed = 1e10;
    for (const keyboard of keyboards) {
      minTypoed = Math.min(minTypoed, howBadlyTypoedWithKeyboard(a, b, keyboard));
    }
    return minTypoed;
  };

  const specialChars = ["'", "\"", ",", "-", ".", "_"];

  const replaceSpecialChars = function(str) {
    let result = str;
    for (const i of specialChars) {
      result = result.replaceAll(i, "");
    }
    return result;
  };

  // There are a LOT of magic numbers in this code, mostly from arbitrary choices for "What number is large enough to
  // act as a placeholder for 'basically not found'?"
  // This will need some cleanup if possible.
  h2p.search = query => {
    const truncatedQuery = replaceSpecialChars(query);
    if (truncatedQuery === "") return h2p.tabs.map(x => ({ tab: x, relevance: 1.5 }));
    const searchTerms = truncatedQuery.toLowerCase().split(" ").filter(str => str !== "");

    // A higher "Relevance" value actually means it's further away from the search, important to keep in mind
    const relevances = Array.repeat(1e4, h2p.tabs.length);
    for (const searchWord of searchTerms) {
      const minimumRequirement = Math.min(searchWord.length - 0.9, 3) * 0.5;
      for (const searchIndexStr in searchIndex) {
        const typoThreshold = howBadlyTypoed(replaceSpecialChars(searchIndexStr), searchWord);
        if (typoThreshold < minimumRequirement) {
          for (const tab of searchIndex[searchIndexStr]) {
            const maxRelevance = tab.searchTermsRelevance[searchIndexStr];
            const decrease = Math.max(maxRelevance * 1.6 - 0.9, 0);
            relevances[tab.id] = Math.min(relevances[tab.id], Math.max(typoThreshold, 1 - maxRelevance) - decrease);
          }
        }
      }
    }
    const results = h2p.tabs.filter(x => relevances[x.id] < 0.9)
      .map(x => ({ tab: x, relevance: relevances[x.id] }));
    // Provide both the relevance and the tab itself

    // Sort by id first, then push more relevant results to top.
    results.sort((a, b) => a.tab.id - b.tab.id).sort((a, b) => a.relevance - b.relevance);
    // Provide both the relevance and the tab itself
    return results;
  };
}());
