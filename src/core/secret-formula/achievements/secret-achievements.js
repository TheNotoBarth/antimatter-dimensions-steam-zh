export const secretAchievements = [
  {
    id: 11,
    name: "第一个总是免费的",
    description: "点击这个成就。"
  },
  {
    id: 12,
    name: "以防万一",
    get description() { return `在不刷新页面的情况下保存 ${formatInt(100)} 次。`; }
  },
  {
    id: 13,
    name: "致敬总有回报",
    description: "致以敬意。"
  },
  {
    id: 14,
    name: "我也是",
    description: "说点调皮的话。"
  },
  {
    id: 15,
    name: "来个桶滚翻！",
    description: "做一次桶滚翻。",
  },
  {
    id: 16,
    name: "你很享受痛苦吗？",
    get description() {
      return `在达到过一次永恒后，使用“折磨人”的记数法持续 ${formatInt(10)} 分钟（现实时间）。`;
    },
    checkRequirement: () => AchievementTimers.pain
      .check(PlayerProgress.eternityUnlocked() && Notations.current.isPainful, 600),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 17,
    name: "30 条命",
    description: "输入科乐美秘籍。"
  },
  {
    id: 18,
    name: "觉得自己够幸运吗，小子？",
    get description() {
      return `每秒都有 ${formatInt(1)}/${formatInt(1e5)} 的几率获得此成就。`;
    }
  },
  {
    id: 21,
    name: "快去现实里好好学习吧",
    description: "购买隐藏的时间研究。"
  },
  {
    id: 22,
    name: "深度油炸",
    get description() { return `在使用表情符号记数法时，累计购买 ${formatInt(1e5)} 个反物质星系。`; },
    checkRequirement: () => player.requirementChecks.permanent.emojiGalaxies >= 1e5,
    checkEvent: GAME_EVENT.GALAXY_RESET_AFTER
  },
  {
    id: 23,
    name: "站住，你这犯罪败类！",
    description: "打开控制台。"
  },
  {
    id: 24,
    name: "真新闻",
    description: "点击一条点击后会触发效果的新闻条消息。"
  },
  {
    id: 25,
    name: "嘘……这是个秘密",
    description: "发现一个隐藏主题。"
  },
  {
    id: 26,
    name: "你真是个失败者",
    get description() {
      return `在不刷新页面的情况下，在永恒挑战中失败 ${formatInt(10)} 次。
      你这辈子到底在干什么啊……`;
    },
    checkRequirement: (function() {
      let count = 0;
      return () => ++count >= 10;
    }()),
    checkEvent: GAME_EVENT.CHALLENGE_FAILED
  },
  {
    id: 27,
    name: "这游戏又不叫《物质维度》，对吧？",
    description: "获得无限多的物质。",
    checkRequirement: () => Currency.matter.gte(Decimal.NUMBER_MAX_VALUE),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 28,
    name: "妙啊。",
    description: "别装作不知道自己干了什么。"
  },
  {
    id: 31,
    name: "你该多下载点内存了",
    get description() { return `将刷新间隔设为 ${formatInt(200)} 毫秒。`; }
  },
  {
    id: 32,
    name: "小于等于 0.001",
    get description() {
      return `使最快无限或最快永恒用时小于等于 ${format(0.001, 3, 3)} 秒。`;
    },
    checkRequirement: () =>
      Time.bestInfinity.totalMilliseconds <= 1 ||
      Time.bestEternity.totalMilliseconds <= 1,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.ETERNITY_RESET_AFTER]
  },
  {
    id: 33,
    name: "英明的理财决策",
    description: "点击购买 STD 币的按钮。"
  },
  {
    id: 34,
    name: "你知道这玩意怎么用吧？",
    description: "在时间研究树为空时执行重置。"
  },
  {
    id: 35,
    name: "要不要告诉他们可以全部最大呢……",
    get description() { return `单独购买计数频率升级 ${formatInt(1e5)} 次。`; },
    checkRequirement: () => player.requirementChecks.permanent.singleTickspeed >= 1e5,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 36,
    name: "在你离开期间……什么也没发生。",
    description: "看到在你离开期间什么也没发生。"
  },
  {
    id: 37,
    name: "你照着说明做了",
    description: "听从指示。"
  },
  {
    id: 38,
    name: "悬崖勒马",
    description: "输入确认文字后关闭硬重置弹窗。"
  },
  {
    id: 41,
    name: "那个维度不存在",
    description: "尝试购买第九维度。"
  },
  {
    id: 42,
    name: "我真可耻",
    description: "尝试利用永恒挑战 12 来加速时间。"
  },
  {
    id: 43,
    name: "魔音贯耳",
    description: "使所有已装备的符文均为音乐符文。",
    checkRequirement: () => Glyphs.active.length && Glyphs.active.every(x => Glyphs.isMusicGlyph(x)),
    checkEvent: GAME_EVENT.GLYPHS_EQUIPPED_CHANGED
  },
  {
    id: 44,
    name: "这下统计满意了吗？",
    get description() { return `目不转睛地盯着统计标签页看满 ${formatInt(15)} 分钟（现实时间）。`; },
    checkRequirement: () => AchievementTimers.stats.check(Tab.statistics.isOpen, 900),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 45,
    name: "拖来拖去没完没了",
    description: "拖动复兴节点满一分钟。",
    checkRequirement: () => player.requirementChecks.permanent.perkTreeDragging++ / 100 >= 60
  },
  {
    id: 46,
    name: "未雨绸缪",
    description: "储存一整天的现实时间。"
  },
  {
    id: 47,
    name: "ALT+ 隐身",
    description: "隐藏所有可隐藏的标签页。"
  },
  {
    id: 48,
    name: "栈溢出",
    description: "使自动机的报错数量超过代码行数。"
  },
];
