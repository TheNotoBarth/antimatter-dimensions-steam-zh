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
      name: "Time Dilation",
      info: () => `
Time Dilation is unlocked when you purchase the Time Study to unlock it below the EC11 and EC12 studies.
In order to purchase this Time Study, you need ${formatInt(5000)} unspent TT with a tree that can reach
the study, a <i>total</i> of ${formatInt(TimeStudy.dilation.totalTimeTheoremRequirement)} TT, and must have
completed both EC11 and EC12 five times each.
<br>
<br>
Dilating time will start a modified Eternity, called Time Dilation, in which all of your Antimatter/Infinity/Time
Dimension multipliers’ <i>exponents</i> and the tickspeed multipliers’ <i>exponent</i> will be raised to
${formatPow(0.75, 2, 2)}, significantly reducing them. If you can reach ${formatPostBreak(Number.MAX_VALUE, 2)} IP
to complete this Dilated Eternity, you will be rewarded with a new resource called Tachyon Particles.
<br>
<br>
You can Dilate as many times as you want, but Tachyon Particles cannot be "farmed" like other resources. Tachyon
Particles are never reduced, only increased, and they are increased up to a cap based on your TP multipliers and
antimatter earned in the current Dilation. As a result, you generally cannot increase your TP unless
you have gained a TP multiplier or are able to significantly increase your antimatter in Dilation.
<br>
<br>
Tachyon Particles generate another currency called Dilated Time. Dilated Time is translated into Tachyon Galaxies by
reaching thresholds similarly to the Tickspeed Upgrades gained from Time Dimensions. These Tachyon Galaxies are like
Replicanti Galaxies in that they affect tickspeed as if they were Antimatter Galaxies but they do not increase the cost
of your next Antimatter Galaxy.
<br>
<br>
Unlocking Time Dilation also unlocks upgrades you can purchase using Dilated Time. The first and third upgrades in the
first row of Dilation Upgrades can be repeatedly purchased as many times as you can afford them. The second upgrade can
also be repeatedly bought, but eventually reaches a cap.
`,
      isUnlocked: () => DilationTimeStudyState.studies[1].isBought || PlayerProgress.realityUnlocked(),
      tags: ["dial", "dt", "dilated", "tachyon", "particle", "study", "free", "galaxy", "galaxies", "midgame"],
      tab: "eternity/dilation"
    }, {
      name: "Reality",
      info: () => `
When you reach ${formatPostBreak(DC.E4000)} EP and have completed the first
${formatInt(13)} rows of Achievements, you will be able to purchase the Time Study that unlocks Reality.
Unlocking it opens a new tab, where you can find the button to make a new Reality. Starting a new Reality
will reset almost the entire game up to this point, but in exchange gives
you a new currency known as Reality Machines, a Glyph, and a Perk Point.
<br>
<br>
Unlike the other resets so far, you also lose the first ${formatInt(13)} rows of Achievements - that is, all of the
pre-Reality Achievements and all of their associated rewards. However, you will still keep all values under the General
header in the Statistics tab and all of your best Challenge times.
<br>
<br>
After completing your first Reality, the Glyphs tab contain a button which lets you restart your current Reality again,
without changing what your upcoming Glyph choices are. <b>Note that this will not give you any rewards, even if you
would otherwise be able to complete the Reality normally.</b>
<br>
<br>
You need to redo the requirements for each Achievement in order to get their rewards again, but you will also passively
unlock the next incomplete Achievement every ${timeDisplayNoDecimals(30 * 60000)} without any effort even if you
otherwise do not have the requirements to do so. This automatic completion can be disabled, in which case the timer will
count down to zero and pause, immediately completing another Achievement when unpaused. The timer still progresses
at the same rate while offline.
<br>
<br>
Reality Machines can be spent on different upgrades throughout the Reality tab and are your primary currency from this
point onwards. Glyphs are equippable objects which you must equip in order to use their boosts. Perk Points are another
currency that can be spent in the Perks subtab on different Perks.
<br>
<br>
Reality Machines scale purely off of EP, and the Reality button will tell you how much EP you need in order to gain
the next one. The first ${formatInt(10)} RM scale linearly in the exponent between
${formatPostBreak(DC.E4000)} EP and ${formatPostBreak(DC.C10P16000D3)} EP, and then past that
RM = ${formatInt(1000)}<sup>log<sub>${formatInt(10)}</sub>(EP)/${formatInt(4000)}-${formatInt(1)}</sup>. This formula
is higher RM gain than linear above ${formatPostBreak(DC.C10P16000D3)} EP.
<br>
<br>
Glyph level scales off of a combination of Eternity Points, Replicanti, and Dilated Time, with a minimum level of
${formatInt(1)}. The type, effects, and rarity of Glyphs are randomized.
<br>
<br>
You get exactly ${formatInt(1)} Perk Point per Reality.
<br>
<br>
<b>Hotkey: Y</b> will try to perform a Reality reset.
`,
      isUnlocked: () => PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought,
      tags: ["rm", "machines", "glyph", "perk", "reset", "prestige", "endgame", "lategame"],
      tab: "reality/upgrades"
    }, {
      name: "Glyphs",
      info: () => `
A Glyph is an equippable object that has four attributes:
<br>
<b>Type</b> - This is a name given to the Glyph based on what part of the game it will tend to boost
(eg. "Glyph of X"). This determines the possible effects it may have.
<br>
<b>Level</b> - This contributes to how strong your Glyph is, and it scales based how much of various
resources you obtained in the Reality you gained it from.
<br>
<b>Rarity</b> - This is a percentage, between ${formatPercents(0)} and ${formatPercents(1)}, which also
affects the strength of your Glyph. This is random, but can be influenced by various upgrades.
The percentage is effectively a quality
rating, higher values are better. Specific ranges of rarities are given names, such as Common or Uncommon.
<br>
<b>Effects</b> - These are the boosts that equipping the Glyph will give you, and can contain up to four effects.
Glyphs with higher level or rarity will generally have more effects than weaker Glyphs.
<br>
<b>Note: Your first Glyph will have a fixed effect and rarity, but its level will scale based on your progress before
any Reality content. Once you receive a Glyph, its attributes cannot be changed.</b>
<br>
<br>
To equip a Glyph, double-click or drag the icon from your inventory into one of the active circles in the middle
of the screen. When equipped, Glyph icons become circular and add their effects to the list on the right.
<br>
<br>
Equipping multiple Glyphs with the same effect will combine their effects; effects with "+" will generally add
their values together and effects with "×" will generally multiply their values together.
<br>
<br>
You can equip Glyphs into <i>empty</i> active slots at any time during a Reality, which will immediately apply the
effects of the new Glyph. You can also drag Glyphs into already-occupied slots to switch which ones you have equipped,
but this will restart your current Reality.
<br>
<br>
The slots in the first rows of your inventory are "protected" slots. New Glyphs will never be placed into them (even if
there is no more room in your inventory), and they are unaffected by the Sort and Auto clean buttons. If you run out of
space for new Glyphs in your inventory, any Glyphs you would receive will be automatically deleted (or sacrificed
if unlocked).
<br>
<br>
You can delete Glyphs from your inventory by shift-clicking them, which will prompt you with a confirmation dialog
asking if you are sure you want to delete the Glyph. Holding shift and ctrl together while clicking will bypass this
dialog. <b>However, deleting Glyphs will give you no benefit beyond clearing up inventory space if you do so before
unlocking Glyph Sacrifice from a Reality Upgrade!</b>
<br>
<br>
Once you unlock Glyph Sacrifice, you will be able to disable the Glyph Selection modal from appearing. If desired, you
can force the modal to appear again for this Reality (ignoring this setting) by shift-clicking the Reality button.
Completing a Reality with the selection modal disabled will choose a random Glyph from your options.
<br>
<br>
Clicking a group of circular Glyphs outside of a modal window will open up a modal which displays a detailed summary
of all those Glyphs and their various attributes. The summary will show the information for all Glyphs at once with
slightly shorter descriptions, making it more suitable for sharing with others. This can be done for Glyph records
in the Statistics page, your equipped Glyphs, and the Upcoming Glyph Selection this Reality.
`,
      isUnlocked: () => PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought,
      tags: ["reality", "sacrifice", "level", "endgame", "lategame"],
      tab: "reality/glyphs"
    }, {
      name: "Perks",
      info: () => `
Perks are a type of upgrade unlocked upon Reality. Each Perk effect varies, but most are QoL (quality of life)
improvements which you can choose your own path through. All Perks only require ${formatInt(1)} Perk Point to buy.
<br>
<br>
Each Reality you gain ${formatInt(1)} Perk Point which can be spent on an upgrade on the tree, starting with
"You can now choose from ${formatInt(Perk.firstPerk.config.effect)} Glyphs on Reality". You can only unlock Perks
which are directly adjacent
to Perks you already have, although there are loops in the tree which you can go through in either direction.
<br>
<br>
The Perk nodes can have two different shapes - circular or diamond. The only difference between the two is that
diamond-shaped Perks give Automator Points in addition to their normal effect. Different nodes also have
different colors, roughly indicating which part of the game they affect the most.
`,
      isUnlocked: () => PlayerProgress.realityUnlocked() || TimeStudy.reality.isBought,
      tags: ["pp", "reality", "tree", "endgame", "lategame"],
      tab: "reality/perks"
    }, {
      name: "Automator Overview",
      info: () => `
The Automator is unlocked upon reaching a total of ${formatInt(AutomatorPoints.pointsForAutomator)} Automator Points.
Automator Points are given when unlocking various Perks or Reality Upgrades, by unlocking the Black Hole, or by
simply completing more Realities.
<br>
<br>
The Automator uses a scripting language that allows you to automate nearly the entire game.
The interface has two panes, a script pane on the left where you enter the commands to automate the game and a pane
on the right which has multiple panels which do many different things as explained on the Automator Introduction page.
<br>
<br>
If you want a larger workspace, you can press the button in the top right corner of the documentation pane of the
Automator to expand it to fullscreen. You can also drag the boundary between the panes horizontally to resize the
panes if you want more room to write your script or read documentation.
<br>
<br>
By pressing the top-right button on the script pane, you can switch between the Automator's block and text editor
modes; the block mode may be more approachable if you are unfamiliar with programming. To enter commands in block mode,
select the command block pane on the right and drag the box for the relevant command into the script pane and drop it
where you want the command to go. Commands can be freely rearranged by dragging the blocks around if needed. Switching
between block and text mode will attempt to automatically translate your script as well, although you may lose part of
your converted script if it contains errors.
<br>
<br>
Just like your entire savefile, individual Automator scripts can be imported and exported from the game.
Properly-formatted script strings will begin with <b>${GameSaveSerializer.startingString["automator script"]}</b> and
end with <b>${GameSaveSerializer.endingString["automator script"]}</b>. If this is not the case then part of your script
was lost in the process of copy-pasting. The import function will load the script into a new slot; your current script
will not be lost or overwritten.
<br>
<br>
<b>Hotkey: U</b> will pause/unpause the Automator.
`,
      isUnlocked: () => Player.automatorUnlocked,
      tags: ["automation", "reality", "code", "script", "endgame", "lategame"],
      tab: "automation/automator"
    }, {
      name: "Automator Technical Details",
      info: () => `
<b>Technical Limits</b>
<br>
<br>
There are a few limitations to scripts in order to reduce lag and prevent save file size from getting too large.
These limits are as follows:
<br>
- Individual scripts are limited to a maximum of ${formatInt(AutomatorData.MAX_ALLOWED_SCRIPT_CHARACTERS)}
characters each and all scripts combined together cannot exceed ${formatInt(AutomatorData.MAX_ALLOWED_TOTAL_CHARACTERS)}
characters total.
<br>
- Script names cannot exceed ${formatInt(AutomatorData.MAX_ALLOWED_SCRIPT_NAME_LENGTH)} characters.
<br>
- Defined constants cannot have names longer than ${formatInt(AutomatorData.MAX_ALLOWED_CONSTANT_NAME_LENGTH)}
characters, or values longer than ${formatInt(AutomatorData.MAX_ALLOWED_CONSTANT_VALUE_LENGTH)} characters.
<br>
- You cannot have more than a total of ${formatInt(AutomatorData.MAX_ALLOWED_SCRIPT_COUNT)} scripts or
${formatInt(AutomatorData.MAX_ALLOWED_CONSTANT_COUNT)} defined constants.
<br>
<br>
<b>Script Saving</b>
<br>
<br>
Scripts are automatically saved as you edit them, but are not saved to your game save until the global autosave timer
(ie. "Time since last save") triggers a full game save. If you make changes to scripts right before closing the game,
you should wait until the game saves afterwards in order to not lose your changes. Any edits made to your scripts
while above the length limits will not be saved until you shorten your scripts to be below them again.
<br>
<br>
<b>Automator Ticks</b>
<br>
<br>
The Automator's "execution timer" is based on real time, and is therefore unaffected by things such as the Black Hole,
Time Glyph effects, and EC12's negative effect. However this execution timer runs entirely independently from the main
game's production loop, meaning that at faster speeds the Automator can run multiple commands per production tick.
<br>
<br>
Some commands are more intensive on the game's internal code and may take longer than a single Automator tick in order
to process on slower computers. In that case, the Automator will execute those commands and then attempt to "catch up"
by executing the following commands as quickly as possible until it has run as many commands as it should have at a
constant execution speed.
<br>
<br>
<b>Interactions with Offline Progress</b>
<br>
<br>
Longer production ticks during Offline Progress simulation means that all of your resources are effectively given
in large chunks instead of more continuously. This may have potentially adverse effects on your script's
behavior while offline, depending on how exactly your script depends on the game state to work properly.
Additionally, the PAUSE command may behave oddly due to it also being based on real time.
`,
      isUnlocked: () => Player.automatorUnlocked,
      tags: ["automation", "reality", "code", "script", "endgame", "lategame"],
      tab: "automation/automator"
    }, {
      name: "Black Hole",
      info: () => `
The Black Hole is a feature which speeds up how fast the game runs, on a periodic cycle.
The game will run at normal speed for some amount of time, then have a burst of running extremely fast for a short
period of time before going back to normal speed and repeating the cycle.
<br>
<br>
Increased game speed from Black Holes is much stronger than tickspeed because unlike tickspeed, it affects
<i>everything equally</i>, including things which are only partially affected by tickspeed
(eg. Infinity/Time Dimensions), things which are normally completely unaffected (eg. DT/TT generation),
and effects which are boosted purely on time spent (eg. idle path IP/EP multipliers).
<br>
<br>
While most features in the game are boosted by this increased game speed, there are some which remain unaffected.
In these cases, it will be specifically mentioned that a given time is stated as <i>real time</i> as opposed to
<i>game time</i>. One such example is the set of Perks which automatically completes Eternity Challenges over time.
Otherwise, it should be assumed from this point onward that all references to time are for <i>game time</i>.
Note that this also includes situations where you may want to have a <i>lower</i> amount of time spent, like
the Reality Upgrade "Replicative Rapidity" for example.
<br>
<br>
You can buy upgrades for the Black Hole by using Reality Machines. There are three upgrades for the Black Hole:
<br>
<b>Interval</b> - How long the Black Hole is inactive between bursts,
reduced by ${formatPercents(0.2)} per upgrade.
<br>
<b>Power</b> - How much faster the game runs during the temporary speed bursts,
increased by ${formatPercents(0.35)} per upgrade.
<br>
<b>Duration</b> - How long each speed burst lasts before going back to normal speed,
increased by ${formatPercents(0.3)} per upgrade.
<br>
<br>
${formatInt(100)} days of <i>game time</i> after unlocking the Black Hole, you unlock the ability to purchase
a Reality Upgrade that allows you to have a second Black Hole.
The timer on the second Black Hole only advances when the first Black Hole is active. So, for example, if the first
Black Hole has a duration of ${formatInt(4)} minutes and the second has an interval of ${formatInt(8)} minutes, the
second Black Hole will only activate once every two cycles of the first Black Hole regardless of how short the
first Black Hole's interval is. Note that the timer shown in the in-game header takes account of this and shows
the actual time until the second Black Hole activates; in the Black Hole tab, you can see the amount of time with
the first Black Hole active needed for the second Black Hole to activate.
<br>
<br>
When a Black Hole is active at least ${formatPercents(0.9999, 2)} of the time, it becomes permanently active.
This is tracked separately for the two Black Holes.
<br>
<br>
While offline, Black Hole cycles will still advance normally and their active speed boosts will apply fully as if the
game were still open. Offline time simulates segments of inactive and active Black Holes with different tick lengths
in order to reduce the negative effects of small tick count during active periods; the entry for "Offline Progress"
has been updated with more technical details.
<br>
<br>
The Black Holes can be paused, completely halting their interval/duration cycle. However, when unpausing them, it will
take ${BlackHoles.ACCELERATION_TIME} real-time seconds for them to go from inactive to their maximum boosted speed.
This acceleration time will still advance the cycle as if it were running at full speed; so
while pausing gives some more control, it also ultimately results in some boosted time being lost.
<br>
<br>
Pausing and unpausing affects both Black Holes; they cannot be paused or unpaused independently. They can be paused
automatically ${BlackHoles.ACCELERATION_TIME} real-time seconds before activation by toggling the relevant setting on
the Black Hole tab.
<br>
<br>
<b>Upgrade Cost Information:</b>
<br>
<b>Interval</b> - Base cost of ${formatInt(15)} RM and increase of ${formatX(3.5, 0, 1)} per upgrade.
<br>
<b>Power</b> - Base cost of ${formatInt(20)} RM and increase of ${formatX(2)} per upgrade.
<br>
<b>Duration</b> - Base cost of ${formatInt(10)} RM and increase of ${formatX(4)} per upgrade.
<br>
<b>Increased cost scaling:</b> Above ${format(1e30)} RM, the cost multiplier between purchases increases by an additive
+${format(0.2, 0, 1)} per upgrade. Above ${format(Number.MAX_VALUE, 1)} RM, a new scaling occurs which ignores all the
previous behavior. From this point, all upgrades instead behave as if they had an initial cost of ${format(DC.E310)}
and further upgrade costs increase by ${format(1e6)}, ${format(1e7)}, and so on (${formatX(10)} between upgrades).
<br>
<b>Black Hole 2:</b> All upgrades have an initial cost ${formatX(1000)} higher than the first Black Hole,
but the same cost multipliers.
<br>
<br>
<b>Hotkey: B</b> will pause/unpause the Black Holes.
`,
      isUnlocked: () => player.blackHole[0].unlocked,
      tags: ["reality", "time", "speed", "duration", "interval", "rm", "endgame", "lategame"],
      tab: "reality/hole"
    }, {
      name: "Celestials",
      info: () => `
Once you get all of the Reality Upgrades, the first Celestial is unlocked. This opens up a new tab for Celestials, next
to the Reality tab. The first subtab under the Celestials tab shows a map called "Celestial Navigation" which updates as
you progress through the game. Only part of the map will be visible when first unlocked, but new content will gradually
be revealed as you approach it, generally with a visual indication of your progress towards the next step.
<br>
<br>
Each Celestial has unique mechanics and upgrades, and you need to defeat all seven to beat the game.
Unlocking or defeating a Celestial has different conditions depending on the Celestial's mechanics.
<br>
<br>
All Celestials have their own Celestial Reality, but how the Reality is relevant to each Celestial and the rest of
the game will depend on the Celestial.
<br>
<br>
Celestials are timeless entities. Unless otherwise stated, any new mechanics introduced by Celestials are not affected
by game speed multipliers and instead refer specifically to real time instead of game time.
`,
      isUnlocked: () => Teresa.isUnlocked,
      tags: ["reality", "challenges", "endgame", "lategame"],
      tab: "celestials/celestial-navigation"
    }, {
      name: "Teresa, Celestial of Reality",
      alias: "Teresa",
      info: () => `
Teresa is the first Celestial. They are unlocked by Achievement 147, which requires obtaining all Reality Upgrades.
<br>
<br>
On the main screen, there is a bar with a button above it that says "Pour RM". This allows you to put your RM into the
container for a Reality Machine multiplier. RM which has been poured into the container cannot be retrieved.
When you reach ${format(TeresaUnlocks.run.price)} RM inside of the container, you unlock Teresa's Reality.
<br>
<br>
When you complete Teresa's Reality,
${Teresa.runCompleted
    ? "your Glyph Sacrifice is multiplied based on the amount of antimatter gained during the run"
    : "<div style='color: var(--color-bad);'>(complete Teresa's Reality to see the reward)</div>"}.
Completing Teresa's Reality is only part of the story; you need to keep pouring RM in order to progress. Once
you are at ${format(TeresaUnlocks.effarig.price)} RM in the container, you will unlock the next Celestial.
<br>
<br>
${Teresa.runCompleted
    ? "Teresa's Reality can be entered again after completing it, and its reward will become stronger if you " +
      "reach a higher amount of antimatter on this repeat run."
    : "(More information available - complete Teresa's Reality)"}
`,
      isUnlocked: () => Teresa.isUnlocked,
      tags: ["rm", "endgame", "lategame", "perks", "sacrifice", "boo", "ghost", "celestial"],
      tab: "celestials/teresa"
    }, {
      name: "Effarig, Celestial of Ancient Relics",
      alias: "Effarig",
      info: () => `
Effarig is the second Celestial you encounter.
They are unlocked by pouring at least ${format(TeresaUnlocks.effarig.price)} RM into Teresa's container.
<br>
<br>
Effarig introduces a currency called Relic Shards, which are obtained by using different kinds of Glyph effects during
a Reality. The number of distinct effects active during the Reality very strongly affects Relic Shard gain, and EP
affects it to a much lesser degree. Relic Shards are the currency for Effarig unlocks, and will be gained from every
Reality from now on.
<br>
<br>
Using Relic Shards, you can purchase multiple upgrades (see "Advanced Glyph Mechanics") which improve your Glyphs and
allow you to filter them based on their effects and rarity when you are doing fully automated Realities.
<br>
<br>
Effarig's final unlock is their own Reality at ${format(GameDatabase.celestials.effarig.unlocks.run.cost)} Relic
Shards.
${EffarigUnlock.run.isUnlocked
    ? "Their Reality is divided into three layers: Infinity, Eternity, and Reality. You must complete each layer " +
      "before getting access to the next one. Completing Effarig's Eternity unlocks the next Celestial."
    : "<div style='color: var(--color-effarig--base);'>(unlock Effarig's Reality to see details about it)</div>"
}
<br>
<br>
Completing Effarig's Reality unlocks
${EffarigUnlock.reality.isUnlocked
    ? `a new Glyph type, <span style='color: var(--color-effarig--base);'>Effarig</span> Glyphs. Effarig Glyphs have
      ${formatInt(7)} different possible effects, which you can view in the Glyph filter settings. You can only
      have one Effarig Glyph equipped at a time.
${Ra.unlocks.glyphEffectCount.canBeApplied
    ? `Due to having Effarig at level 10 within Ra, there are no longer any restrictions on effects that appear on
      Effarig Glyphs. Any given Effarig Glyph can now have up to all ${formatInt(7)} effects at the same time.`
    : `Effarig Glyphs can only have at most ${formatInt(4)} effects, and the RM multiplier and Glyph instability
      effects cannot appear together on the same Glyph.`}`
    : "<span style='color: var(--color-effarig--base);'>(complete Effarig's Reality to see reward details)</span>"}
<br>
<br>
`,
      isUnlocked: () => TeresaUnlocks.effarig.canBeApplied,
      tags: ["glyph", "sacrifice", "shards", "reality", "spectralflame", "lategame", "endgame", "celestial"],
      tab: "celestials/effarig"
    }, {
      name: "Advanced Glyph Mechanics",
      info: () => `
Glyph level Adjustment is purchasable for ${format(GameDatabase.celestials.effarig.unlocks.adjuster.cost)} Relic
Shards. This allows you to set weights for each resource (EP, DT, Replicanti, Eternities), in how much they affect the
level of Glyphs gained on Reality.
<br>
<br>
Automatic Glyph Filtering is purchasable for ${format(GameDatabase.celestials.effarig.unlocks.glyphFilter.cost)}
Relic Shards. This system uses one of many methods to assign a score to your Glyph choices, and then picks the choice
with the highest score. After picking this Glyph, it checks the score against a threshold and either keeps it if the
score is above the threshold, or sacrifices it instead. There are three basic modes:
<br>
<b>Lowest total sacrifice:</b> Glyphs are given a score based on how much sacrifice value you have of that
particular Glyph's type. Glyphs of the type you have the least sacrifice value in will have the highest score.
This mode does not have a threshold and always sacrifices your Glyphs.
<br>
<b>Number of effects:</b> Glyphs are given a score equal to the number of effects they have, and when multiple
Glyphs have the same effect count, Glyphs with higher rarity will be picked. The threshold they are
compared to is specified by your input in the text box.
<br>
<b>Rarity Threshold Mode:</b> Glyphs are given a score equal to their rarity percent. The comparison threshold
can be set individually per Glyph type.
<br>
<br>
Additionally, there are two more advanced modes with some additional flexibility. You may not need these initially, but
they can come in handy later on:
<br>
<b>Specified Effect Mode:</b> Glyphs are given a score equal to their rarity and checked against the rarity threshold
you specify, but this score is modified based on your inputs for effects. The Glyph will be checked for having a minimum
number of effects and having all of the effects you choose, and its score is lowered by ${formatInt(200)} for every
missing effect. This guarantees that any Glyph that does not have the effects you want will be below the threshold. You
can forbid specific Glyph <i>types</i> by setting impossible conditions (eg. at least ${formatInt(6)} effects on a Power
Glyph will prevent Power Glyphs from being selected).
<br>
<b>Effect Score Mode:</b> The score of a Glyph is calculated from its rarity plus the score of each effect it has,
and you can set the threshold and values of each effect individually. Some possible ways this could be used:
<br>
- Giving a weaker effect a value of ${formatInt(5)} allows you to keep Glyphs without that effect as long as they are
rarer to compensate for being weaker
<br>
- Assigning a large negative score to a certain effect you do <i>not</i> want will forbid Glyphs with that effect from
being selected; this can be useful for effect testing and other more limited situations
<br>
- Setting an impossible condition (eg. a threshold score of ${formatInt(999)} and all effects worth ${formatInt(0)})
will let you forbid entire types like Specified Effect Mode as well
<br>
<br>
The Glyph Filter mode is a global setting which applies to all Glyph types at once; for example, you cannot filter
power Glyphs with "Rarity Threshold" and time Glyphs with "Specified Effect". Selecting one mode will require
you to configure every Glyph type within its settings for proper filtering. Each filter mode has its own settings
which will be kept if you switch to another mode.
<br>
<br>
Unlocking the Glyph Filter also lets you use the highest Glyph score amongst your upcoming choices as a comparable
Currency in the Automator. Additionally, you can make your Filter force an immediate Reality (once available) if
none of the upcoming choices will be kept by the filter, as long as the Reality autobuyer is on.
<br>
<br>
Glyph Presets are purchasable for ${format(GameDatabase.celestials.effarig.unlocks.setSaves.cost)} Relic
Shards. This unlocks ${formatInt(7)} slots that allow you to save your currently equipped Glyphs into sets.
You cannot overwrite a set, you must delete it first. When you load a set, each Glyph in it is found and equipped.
If any are not found, it will display a warning, but equip all the rest regardless.
When loading a set, you can be Level and/or Rarity sensitive. The best Glyph from the possible Glyphs
will always be the one equipped. Just like other groups of circular Glyphs, you can click any of them
in order to bring up a modal summarizing the whole set of Glyphs.
`,
      isUnlocked: () => EffarigUnlock.adjuster.isUnlocked,
      tags: ["glyph", "weight", "adjustment", "sacrifice", "filter", "threshold", "set", "save", "reality", "lategame",
        "endgame"],
      tab: "celestials/glyphfilter"
    }, {
      name: "The Nameless Ones, Celestial of Time",
      alias: "Nameless Ones",
      info: () => `
The Nameless Ones are the third Celestial, unlocked by completing Effarig's Eternity.
<br>
<br>
When unlocking The Nameless Ones, you immediately gain access to two new mechanics related to time. You can store
"game time" by charging your Black Hole, and you can store "real time" by intentionally halting your production.
Stored game time is also used as a currency for purchasing unlocks from The Nameless Ones.
<br>
<br>
Charging your Black Hole gives you stored game time, which it does at the expense of setting your game speed to
${formatInt(1)}. The game is in effect using your increased game speed in order to store game time itself. Its
main use is to discharge the Black Hole, which takes uses your stored game time to skip forward in time by a duration
equal to the game time stored. This is different than regular game speed multipliers in that discharging is not subject
to any modifiers to game speed when it is used, only when it is stored.
<br>
<br>
Storing real time completely stops all production, effectively pausing your game. For every real-time second that
passes, you gain stored real time (modified by some efficiency factor). You can use stored real time in order to
amplify a Reality in the Glyphs tab. When you complete the Reality, this uses all of your stored real time at once
in order to attempt to repeat that
exact Reality over and over, giving you all the rewards you would normally get from the repetitions. For example, if
you have ${formatInt(50)} minutes stored and amplify a Reality which has lasted ${formatInt(10)} minutes and would
give ${format(DC.E30)} RM and ${format(DC.E12)} Relic Shards, the amplified Reality will give you ${format(5e30)} RM,
${format(5e12)} Relic Shards, ${formatInt(5)} Glyphs (subject to your filtering settings),
and ${formatInt(5)} Perk Points.
<br>
<br>
However, if your Reality has lasted for less than ${formatInt(1)} second, the amplification factor is capped by the
amount of seconds stored. For example, if you have ${formatInt(1000)} seconds stored and amplify a Reality which has
lasted ${format(0.2, 2, 2)} seconds, you will use ${formatInt(200)} seconds to simulate ${formatInt(1000)} Realities.
<br>
<br>
You can toggle a setting to automatically store offline time as stored real time.
<br>
<br>
Their first unlock costs ${format(TimeSpan.fromMilliseconds(ENSLAVED_UNLOCKS.FREE_TICKSPEED_SOFTCAP.price).totalYears)}
years of stored game time. It increases the softcap to Tickspeed Upgrades gained from Time Dimensions
(the point at which their cost starts increasing faster)
by ${format(1e5)} Tickspeed Upgrades.
<br>
<br>
At ${format(TimeSpan.fromMilliseconds(ENSLAVED_UNLOCKS.RUN.price).totalYears)} years of stored game time, you are able
to finally unlock their Reality. The reward for completing The Nameless Ones' Reality is
${Enslaved.isCompleted
    ? "unlocking Tesseracts, which have their own How To Play entry."
    : "<span style='color: var(--color-bad);'>(complete The Nameless Ones' Reality to see reward details)</span>"}
<br>
<br>
The Nameless Ones will not directly unlock the next Celestial.
`,
      isUnlocked: () => EffarigUnlock.eternity.isUnlocked,
      tags: ["reality", "time", "blackhole", "lategame", "endgame", "testers", "celestial",
        ...credits.people.map(p => p.name)
      ],
      tab: "celestials/enslaved"
    }, {
      name: "Tesseracts",
      info: () => `
Tesseracts are a new resource you unlock for completing The Nameless Ones' Reality.
<br>
<br>
Infinity Dimensions are normally capped at ${format(InfinityDimensions.HARDCAP_PURCHASES)} total purchases,
which limits how large their multipliers can grow since eventually you cannot upgrade them any more.
Tesseracts allow you to raise this cap by spending Infinity Points.
<br>
<br>
The cost of Tesseracts increases super-exponentially, but each successive Tesseract is significantly stronger than
the last in order to make up for that. Tesseract count is never reset, meaning that once purchased, you do not need
to reach the IP cost again in order to take advantage of the raised cap in later Realities.
<br>
<br>
You can see additional information about your current Tesseract count and the cost of the next one in the Infinity
Dimensions tab. Additionally, your current Infinity Points will now also show a percentage towards the next Tesseract.
If affordable, the Infinity button itself will visually change and bring you to the Infinity Dimension tab when clicked.
`,
      isUnlocked: () => Enslaved.isCompleted,
      tags: ["reality", "lategame", "endgame", "tesseract", "id", "celestial"],
      tab: "celestials/tesseract"
    }, {
      name: "V, Celestial of Achievements",
      alias: "V",
      info: () => `
V is a special Celestial in the sense that they are not unlocked by another Celestial,
but is instead unlocked by completing Achievement ID 151 (row ${formatInt(15)}, column ${formatInt(1)},
"You really didn't need it anyway"), which requires you to get ${formatInt(800)} Antimatter Galaxies
without buying 8th Antimatter Dimensions in your current Infinity.
<br>
<br>
After the subtab is unlocked from the Achievement, you are met with another set of requirements to fully unlock V.
You must have completed ${formatInt(GameDatabase.celestials.v.mainUnlock.realities.requirement)} Realities and have
${format(GameDatabase.celestials.v.mainUnlock.realityMachines.requirement)} unspent RM.
Additionally you need to reach ${format(GameDatabase.celestials.v.mainUnlock.eternities.requirement)} Eternities,
${format(GameDatabase.celestials.v.mainUnlock.infinities.requirement)} Infinities,
${format(GameDatabase.celestials.v.mainUnlock.dilatedTime.requirement)} Dilated Time, and
${format(GameDatabase.celestials.v.mainUnlock.replicanti.requirement)} Replicanti, all in the same Reality.
<br>
<br>
When you meet all of those requirements, you will be able to access V's Reality.
${VUnlocks.vAchievementUnlock.isUnlocked
    ? `However, completing the Reality itself is only the beginning. V has six different requirements, each of which
      require you to make a certain amount of progress within V's Reality. Completing a requirement rewards you with a
      V-Achievement.
      V-Achievements are permanent and persist after exiting V's Reality, and do not all need to be done simultaneously.
      <br>
      <br>
      After completing the requirement, the V-Achievement threshold then increases and can be completed again
      if you can reach the new goal.  You can complete each category of V-Achievement up to six times.
      Completed V-Achievements do two things:
      <br>
      - Upon reaching certain totals of V-Achievements, you automatically unlock upgrades on the V tab without needing
      to spend any resources.
      <br>
      - Each V-Achievement also gives you one Space Theorem.
      <br>
      <br>
      The goal reduction unlocked by having ${formatInt(2)} V-Achievements allows you to make some V-Achievement
      requirements easier to complete by spending Perk Points, down to a limit of whatever the easiest tier requires.
      The cost of reducing a goal does not increase as it is used, and will also reduce future tiers as well.
      <br>
      <br>
      Space Theorems allow you to purchase Time Studies which are normally forbidden, such as multiple paths in the
      Pace Split after the improved IP formula, or both Time Studies within a dark/light pair near the bottom.
      Like Time Theorems, they are freely given back every time you respec your studies.
      With enough Space Theorems you will eventually be able to purchase every single Time Study at once!
      <br>
      <br>
      Reaching ${formatInt(36)} V-Achievements (and therefore completing all of V's Achievements) unlocks the next
      Celestial.`
    : "<span style='color: var(--color-bad);'>(unlock V's Reality to see further details)</span>"}
`,
      isUnlocked: () => Achievement(151).isUnlocked,
      tags: ["reality", "lategame", "endgame", "girlfriend", "challenges", "achievement", "space", "theorems",
        "study", "triad", "celestial"],
      tab: "celestials/v"
    }, {
      name: "Ra, Celestial of the Forgotten",
      alias: "Ra",
      info: () => `
Ra is the fifth Celestial, unlocked by fully completing all of V's Achievements. They use their memories in order to
bring back positive effects from previous Celestials in a stronger way. Over time, you will unlock the previous four
Celestials <i>within</i> Ra, with each Celestial offering additional upgrades related to their original themes.
<br>
<br>
Each previous Celestial within Ra gains levels by using memories, which are generated passively over time from
Memory Chunks. Memory Chunks can only be gained by entering Ra's Reality, but inside of the Reality Chunks will
be generated passively based on certain resource totals. If you are storing real time, you will not gain any
Chunks inside of Ra's Reality, but Memories will still be generated normally. Having a total of
${formatInt(Ra.remembrance.requiredLevels)} levels across all Celestials unlocks Remembrance,
which allows you to choose a particular Celestial to gain more chunks while inside of Ra's Reality.
<br>
<br>
Memories can be spent on three things - an increase to Memory Chunk gain, an increase to Memory gain, and leveling up
the Celestial. You start Ra with only Teresa unlocked and each successive Celestial is unlocked by reaching level
${formatInt(8)} with the previous Celestial. Levels are capped at ${formatInt(25)}.
<br>
<br>
Teresa unlocks the ability to charge your Infinity Upgrades, making them much stronger. They also
improve your Glyph effects once you reach certain thresholds in Glyph sacrifice value.
<br>
<br>
At level ${formatInt(2)}, Effarig unlocks
${Ra.unlocks.effarigUnlock.canBeApplied
    ? "a new mechanic called Glyph Alchemy and later on also makes Effarig Glyphs stronger while gradually removing " +
      "almost all random elements of Glyph generation. Glyph Alchemy also has its own How To Play entry."
    : "<span style='color: var(--color-bad);'>(unlock Effarig within Ra to see unlock details)</span>"}
<br>
<br>
The Nameless Ones unlocks
${Ra.unlocks.enslavedUnlock.canBeApplied
    ? "additional mechanics related to charging the Black Holes, as well as making them significantly stronger."
    : "<span style='color: var(--color-bad);'>(unlock The Nameless Ones within Ra to see unlock details)</span>"}
<br>
<br>
V unlocks
${Ra.unlocks.vUnlock.canBeApplied
    ? "Triad Studies, which are new studies near the bottom of the tree which cost Space Theorems. Each Triad Study " +
      "requires you to also have the three nearby studies as well in order to purchase them. They also unlock a " +
      "smaller set of more difficult V-Achievements to complete for additional Space Theorems."
    : "<span style='color: var(--color-bad);'>(unlock V within Ra to see unlock details)</span>"}
<br>
<br>
Ra will not directly unlock the next Celestial.`,
      isUnlocked: () => VUnlocks.raUnlock.isUnlocked,
      tags: ["reality", "memories", "razenpok", "levels", "glyphs", "lategame", "endgame",
        "effarig", "teresa", "nameless", "v", "celestial"],
      tab: "celestials/ra"
    }, {
      name: "Glyph Alchemy Resources",
      info: () => `
Glyph Alchemy is a mechanic unlocked by reaching Effarig level ${formatInt(2)} in Ra. It unlocks the ability to
use up your Glyphs by refining them into Alchemy Resources associated with their type. You can refine Glyphs by
setting your Sacrifice Type to something other than "Always Sacrifice" in the Glyphs tab, and doing the normal
procedure for a sacrifice.
Each Alchemy Resource has a unique effect, which you can view on the Alchemy tab.
<br>
<br>
In addition to all their other properties, Glyphs now have a <i>refinement value</i> which determines how much of
its associated Alchemy Resource it is worth. This value is based on the cube of the Glyph's level, scaled
so that level ${formatInt(10000)} Glyphs correspond to ${formatInt(10000)} Alchemy Resources. A single Glyph itself,
however, only gives ${formatPercents(GlyphSacrificeHandler.glyphRefinementEfficiency)} of this value when refined.
These are values for ${formatPercents(1)} rarity Glyphs; Glyphs of lower rarity still have the same cap but give
proportionally less resources. For example, a ${formatPercents(0.5)} rarity Glyph will give only half as much.
<br>
<br>
Alchemy Resources cannot be gained indefinitely; there is a per-resource cap which is based on the highest refinement
value of all the Glyphs of that type you have refined. For example, if the highest level Time Glyph you have refined
is level ${formatInt(8000)} (refinement value: ${formatInt(GlyphSacrificeHandler.levelRefinementValue(8000))}), then no
matter how many Time Glyphs you refine, you can never have more than
${formatInt(GlyphSacrificeHandler.levelRefinementValue(8000))} of the Time resource until you refine another Time Glyph
with a higher refinement value.
`,
      isUnlocked: () => Ra.unlocks.unlockGlyphAlchemy.canBeApplied,
      // Oh god I'm so sorry this is so many words
      tags: ["reality", "lategame", "endgame", "ra", "effarig", "alchemy", "power", "infinity", "time", "replication",
        "dilation", "cardinality", "eternity", "dimensionality", "inflation", "alternation", "synergism", "momentum",
        "decoherence", "force", "exponential", "uncountability", "boundless", "unpredictability", "multiversal",
        "reaction"],
      tab: "reality/alchemy"
    }, {
      name: "Glyph Alchemy Reactions",
      info: () => `
Alchemy Resources can be combined together in certain combinations in order to create new compound resources, which
are unlocked at certain Effarig levels. Resources are combined once per Reality, unaffected by real time
amplification. Reactions have a higher yield and thus happen faster when your reagent amounts are higher. The cap for
compound resources is equal to the lowest cap amongst all of its reagents. In order for a reaction to occur, the
current amount of all reagents must be greater than the current amount of the produced resource.
<br>
<br>
Reaction speed is proportional to the amount of usable reagents for the reaction, but only reagent amounts above the
product amount are eligible for being used. For example, if you have ${formatInt(10000)} of all reagents and
${formatInt(7500)} of the product, only ${formatInt(2500)} of the reagents are used in calculating the reaction speed.
If you instead had ${formatInt(0)} of the product, <i>all</i> of the reagent is available for the reaction and it will
produce ${formatX(4)} faster. Lastly, if you had ${formatInt(10000)} of the product, then none of the reagent can be
used and the reaction will not run at all.
<br>
<br>
To activate or deactivate a reaction, click the circle corresponding to the reaction's product. When the reaction can
be applied, moving lines will be shown from all reagents to the product. If a connection is a solid line, that means
that the reaction cannot proceed due to not having enough of that reagent to get more of the product due to its cap.
`,
      isUnlocked: () => Ra.unlocks.unlockGlyphAlchemy.canBeApplied,
      tags: ["reality", "lategame", "endgame", "ra", "effarig", "alchemy", "power", "infinity", "time", "replication",
        "dilation", "cardinality", "eternity", "dimensionality", "inflation", "alternation", "synergism", "momentum",
        "decoherence", "force", "exponential", "uncountability", "boundless", "unpredictability", "multiversal",
        "reaction"],
      tab: "reality/alchemy"
    }, {
      name: "Imaginary Machines",
      info: () => `
Once you are able to gain at least ${format(MachineHandler.baseRMCap)} Reality Machines in a single Reality, you
unlock the ability to gain a new resource called Imaginary Machines. Reality Machines will also become hardcapped
at ${format(MachineHandler.baseRMCap)}; you will be unable to gain any more past this limit.
<br>
<br>
Additionally you unlock the Imaginary Upgrades tab, which contains a set of upgrades similar to the Reality Upgrades -
each upgrade has a condition you must fulfill to unlock it and an Imaginary Machine cost to actually purchase it.
The first two rows of upgrades can be repeatedly bought, while the other three are one-time upgrades.
<br>
<br>
Your iM amount is affected by two things:
<br>
<b>iM Cap</b> - There is a maximum amount of iM you can ever have, which is based on the highest RM amount you would
have been able to get if there were no RM cap. This is updated on a continual basis and thus will immediately increase
if you ever surpass your previous highest uncapped RM amount.
<br>
<b>Current iM</b> - Over time your current iM will passively rise towards your iM cap, in a way that slows down
exponentially as you approach the cap. By default iM slows down at a rate where the amount you are <i>missing</i>
(ie. your cap minus your current amount) is cut in half every minute. This growth rate is unaffected by any
modifiers to game speed.
<br>
<br>
Imaginary Machine upgrades will unlock the final two Celestials.
`,
      isUnlocked: () => MachineHandler.isIMUnlocked,
      tags: ["imaginary", "machines", "reality", "lategame", "endgame"],
      tab: "reality/imag_upgrades"
    }, {
      name: "Lai'tela, Celestial of Dimensions",
      alias: "Lai'tela",
      info: () => `
Lai'tela is the sixth Celestial, unlocked by purchasing the appropriate Imaginary Upgrade for
${format(ImaginaryUpgrade(15).cost)} iM.
<br>
<br>
Lai'tela gives a new currency called Dark Matter, which provides a multiplier to Continuum's effect
based on the highest amount of Dark Matter you have ever had. Dark Matter is produced by
Dark Matter Dimensions, in a similar cascading way to all other types of dimensions in the game. Unlike other
dimensions, there are only four Dark Matter Dimensions rather than eight. You start with the first one unlocked
immediately and the higher ones are unlocked via Imaginary Upgrades. When unlocking dimensions, you are given
${formatInt(1)} of the dimension and cannot gain more without having it produced from the next tier up.
<br>
<br>
Each Dark Matter Dimension, after a certain interval of time, generates two things: Dark Matter or the next lower
Dark Matter Dimension and another resource called Dark Energy. Dark Matter and Dark Matter Dimension production
per interval is equal to the product of your Dark Matter multiplier and the number of dimensions you have, while
Dark Energy production is independent of your dimension amount. Dark Energy is used to produce Singularities, which
have their own How To Play entry.
<br>
<br>
Dark Matter Dimensions can have their intervals upgraded down to a minimum of ${formatInt(10)}ms, at which point
you cannot upgrade the interval any further. You can choose to ascend Dark Matter Dimensions which reach
that point, which initially multiplies Dark Matter gain by ${formatInt(POWER_DM_PER_ASCENSION)} and Dark Energy by
${formatInt(POWER_DE_PER_ASCENSION)}. The interval gets multiplied by ${formatInt(1200)}, but can be upgraded once
again. Reaching ${formatInt(10)}ms again allows you to ascend again if you choose to.
<br>
<br>
An Imaginary Upgrade allows you to unlock a prestige called Annihilation. Annihilation resets your Dark Matter
and Dark Matter Dimensions, but adds to a permanent multiplier to Dark Matter that applies to all Dark Matter
Dimensions. You can Annihilate multiple times; the additions to the multiplier stack additively, and there is
no need to Annihilate for a greater addition each time. You must have at least
${format(Laitela.annihilationDMRequirement)} Dark Matter in order to Annihilate.
<br>
<br>
Lai'tela has a Reality which gives a multiplier to Dark Matter Dimensions' Dark Matter power based on how well you
do in the Reality. Whenever you complete the Reality in under ${formatInt(30)} seconds, your highest available
Dimension will be permanently disabled during further attempts of the Reality. Disabling all of your dimensions by
completing the Reality in under ${formatInt(30)} seconds eight times will also give you a ${formatX(8)} multiplier
to Dark Energy gain.
<br>
<br>
Lai'tela will not directly unlock the next Celestial.
`,
      isUnlocked: () => Laitela.isUnlocked,
      tags: ["omsi", "reality", "dark", "matter", "dimensions", "lategame", "endgame", "ascend", "celestial"],
      tab: "celestials/laitela"
    }, {
      name: "Continuum",
      info: () => `
When you unlock Lai'tela, your Antimatter Dimensions and Tickspeed Upgrades switch to a new mode of production
called Continuum, which gives the same effect as previously but allows for buying partial Dimension or
Tickspeed Upgrades. These fractional purchases are given for free without spending your antimatter and will provide
an appropriate portion of their multiplier.
<br>
<br>
The purchase buttons for Antimatter Dimensions and Tickspeed Upgrades become modified to display the number of upgrades
you would be able to purchase if Continuum was inactive, and the purchase count is scaled smoothly with antimatter.
For example, having ${format(2e7)} antimatter will give you a Continuum value of ${format(5.3, 0, 1)} for tickspeed
(initial cost of ${format(1e3)} and increase of ${formatX(10)}) since you can purchase it ${formatInt(5)} times and
are roughly ${formatPercents(0.3)} of the way to the next. Tickspeed Continuum in this case will then
give a production boost equal to (upgrade multiplier)<sup>${format(5.3, 0, 1)}</sup>.
<br>
<br>
Some upgrades will multiply Continuum value directly, which gives a production boost without affecting the cost
scaling. However, these upgrades will not function if Continuum is disabled on the Autobuyers page, which may result
in a loss of production if disabled. Continuum makes your autobuyers for Antimatter Dimensions and Tickspeed obsolete,
so all the related autobuyer settings for these autobuyers are now hidden on that tab as long as Continuum is active.
`,
      // Apparently continuumUnlocked is really important in a lot of places and if we keep it unlocked
      // Things break, so we check for the iMU instead.
      isUnlocked: () => ImaginaryUpgrade(15).isBought,
      tags: ["continuum", "purchase", "reality", "lategame", "endgame"],
      tab: ""
    }, {
      name: "Singularities",
      info: () => `
Singularities are a new resource which you can obtain using features within Lai'tela.
<br>
<br>
In order to obtain Singularities, you need to reach ${format(200)} Dark Energy. When you do, you get the option to
condense all your Dark Energy into a Singularity, resetting it back to zero. Any extra Dark Energy above this amount
do not carry over, and is thus wasted. Note that only Dark Energy is reset, the status of your Dark Matter and its
dimensions stays the same when condensing Singularities.
<br>
<br>
Once you reach ${formatInt(10)} Singularities, you can freely increase or decrease the Dark Energy requirement to
condense Singularities by a factor of ${formatInt(10)} (with a minimum of ${format(200)}). This increases or decreases
the number of Singularities gained from resetting at the cap by <i>more than</i> a factor of ${formatInt(10)}, making
higher caps worth more if you are willing to wait.
<br>
<br>
The purpose of Singularities is to unlock Singularity Milestones, which act similarly to Eternity Milestones. Unlocking
these milestones simply requires you to reach the total number of Singularities specified; Singularities are not spent.
There are three types of milestones - one-time milestones, milestones repeatable a limited number of times, and
milestones which can be repeated indefinitely.
<br>
<br>
Independently of the milestone type, milestones also have an icon indicating what kind of upgrade they generally give:
<br>
<b>ᛝ</b> These milestones help mechanics specific to Lai'tela
<br>
<i class="fas fa-arrows-alt"></i> These milestones let a resource in Lai'tela affect the rest of the game
<br>
<i class="fas fa-compress-arrows-alt"></i> These milestones improve Lai'tela based on something outside of Lai'tela
`,
      isUnlocked: () => Laitela.isUnlocked,
      tags: ["reality", "lategame", "endgame", "laitela", "dark"],
      tab: ""
    }, {
      name: "Pelle, Celestial of Antimatter",
      alias: "Pelle",
      info: () => `
When you purchase the last Imaginary Upgrade and unlock Pelle, you unlock their tab, where you can find a button to
"Doom your Reality". In order to Doom your Reality, you must have completed all ${formatInt(17)} rows of Achievements
available to you at this point, and attained ${formatInt(25000)} of each Alchemy Resource.
<br>
<br>
${Pelle.isDoomed
    ? `Dooming your Reality will start a new <b>Doomed Reality</b>, resetting almost the entire game up to
      Reality, not giving you any rewards from your progress in your current Reality.
      <br>
      <br>
      When you enter the Doomed Reality, you keep all values under the General and Reality headers in the Statistics
      tab and all of your best Challenge times. Inside Doomed Realities, multiple upgrades, Time Studies, Challenge and
      Celestial rewards, Perks, and other game mechanics are disabled or grant no reward.
      You can view the "Show effects in Doomed Reality" in Pelle tab for further information.
      <br>
      <br>
      Remnants are a new currency gained on Armageddon resets. Remnant gain is based on your best ever antimatter,
      Infinity Points, and Eternity Points across all Doomed Realities. Remnants produce Reality Shards which can be
      spent on Pelle Upgrades.
      <br>
      <br>
      Pelle Upgrades can be divided into two categories. The five upgrades in the first row can be repeatedly bought,
      but eventually reach a cap. They grant boosts to different aspects of the game, making progression within Doomed
      Realities easier.
      <br>
      <br>
      The other upgrades in the bottom rows offer automation and QoL (quality of life) improvements. Everything unlocked
      from these upgrades cannot be unlocked by their usual methods in the game; for example, none of the Normal
      Challenges will unlock autobuyers if completed since they are all locked behind Pelle Upgrades instead.
      You can toggle a button above upgrade to hide bought upgrades or click the
      <i class="fas fa-compress-arrows-alt"></i>-icon to collapse and hide the entire panel.
      <br>
      <br>
      <b>Hotkey: Z</b> will try to perform an Armageddon reset.`
    : "<span style='color: var(--color-bad);'><b>You must Doom your Reality to read the rest of this entry.</b></span>"
}
`,
      isUnlocked: () => Pelle.isUnlocked,
      tags: ["reality", "antimatter", "lategame", "endgame", "final", "hevipelle", "celestial", "doom"],
      tab: "celestials/pelle"
    }, {
      name: "Pelle Strikes",
      info: () => `
Pelle Strikes are encountered on different events in the Doomed Reality. You have encountered the first Pelle Strike by
reaching Infinity for the first time within a Doomed Reality. More Strikes eventually occur by further progression.
Each Pelle Strike adds a nerf to a specific aspect of the game, which can be seen by clicking on the Strike name.
Each Pelle Strike also unlocks a Rift bar.
<br>
<br>
Rift bars can be filled by clicking them to toggle between "Idle" and "Filling", although only two Rifts can be
"Filling" at any given time. When active, Rifts consume ${formatInt(3)}% of a Rift-specific resource per second. Each
Rift offers a Rift-specific effect which are based on the total amount filled.
${PelleStrikes.eternity.hasStrike
    ? `An exception for this is Decay/Collapse/Disarray, whose effect gets capped once you have drained a total of
    ${formatPostBreak(DC.E2000)} Replicanti.`
    : ""}
In addition, each Rift offers three milestone rewards for filling them up to a certain percentage.
`,
      isUnlocked: () => PelleStrikes.infinity.hasStrike,
      tags: ["reality", "antimatter", "lategame", "endgame", "final", "pelle", "strike", "rift", "celestial"],
      tab: "celestials/pelle"
    }, {
      name: "The Galaxy Generator",
      info: () => `
When you reach ${formatInt(100)}% Recursion/Dispersion/Destruction, you unlock the <b>Galaxy Generator</b>, which can
passively generate Galaxies. Generated Galaxies are like Replicanti Galaxies and Tachyon Galaxies in that they affect
tickspeed as if they were Antimatter Galaxies, but they do not increase the cost of your next Antimatter Galaxy. You
also unlock five new upgrades. The first upgrade increases the base amount of Galaxies generated. The other four
upgrades then give a multiplier to this base amount. The first two upgrades can be bought by spending antimatter and
Generated Galaxies. Replicanti or Tachyon Galaxies cannot be spent for purchasing those upgrades.
<br>
<br>
The <b>Galaxy Generator</b> has a maximum number of Galaxies it can generate, which can only be increased by draining
Rifts once the current cap has been reached.`,
      isUnlocked: () => Pelle.hasGalaxyGenerator,
      tags: ["reality", "antimatter", "lategame", "endgame", "final", "pelle", "galaxy",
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
