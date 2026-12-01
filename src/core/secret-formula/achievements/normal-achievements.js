import { DC } from "../../constants";

export const normalAchievements = [
  {
    id: 11,
    name: "千里之行，始于足下",
    description: "购买 1 个第一反物质维度。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 12,
    name: "100 反物质可不少",
    description: "购买 1 个第二反物质维度。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 13,
    name: "《半衰期 3》确认发售！",
    description: "购买 1 个第三反物质维度。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 14,
    name: "求生维度 4",
    description: "购买 1 个第四反物质维度。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 15,
    name: "五维反物质重拳",
    description: "购买 1 个第五反物质维度。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 16,
    name: "我们买不起 9 个",
    get description() {
      return Enslaved.isRunning
        ? "购买 1 个第六反物质维度（反正它们永远派不上用场）"
        : "购买 1 个第六反物质维度。";
    },
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 17,
    name: "这可不是靠运气的成就",
    description: "购买 1 个第七反物质维度。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 18,
    name: "距无限仅差 90 度",
    get description() {
      return Enslaved.isRunning
        ? "购买 1 个第八反物质维度（别习惯了）"
        : "购买 1 个第八反物质维度。";
    },
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 21,
    name: "飞向无限！",
    description: "达到无限。",
    checkRequirement: () => true,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `开局拥有 ${formatInt(100)} 反物质。`; },
    effect: 100
  },
  {
    id: 22,
    name: "假新闻！",
    get description() { return `见过 ${formatInt(50)} 条不同的新闻消息。`; },
    checkRequirement: () => NewsHandler.uniqueTickersSeen >= 50,
    checkEvent: GAME_EVENT.REALITY_RESET_AFTER
  },
  {
    id: 23,
    name: "第九维度是个谎言",
    get description() { return `恰好拥有 ${formatInt(99)} 个第八反物质维度。`; },
    checkRequirement: () => AntimatterDimension(8).amount.eq(99),
    get reward() { return `第八反物质维度增强 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 24,
    name: "反物质启示录",
    get description() { return `反物质超过 ${format(DC.E80)}。`; },
    checkRequirement: () => Currency.antimatter.exponent >= 80,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 25,
    name: "极限提升",
    get description() { return `购买 ${formatInt(10)} 次维度提升。`; },
    checkRequirement: () => DimBoost.purchasedBoosts >= 10,
    checkEvent: GAME_EVENT.DIMBOOST_AFTER
  },
  {
    id: 26,
    name: "翻越高墙",
    description: "购买 1 个反物质星系。",
    checkRequirement: () => true,
    checkEvent: GAME_EVENT.GALAXY_RESET_BEFORE
  },
  {
    id: 27,
    name: "双星系",
    get description() { return `购买 ${formatInt(2)} 个反物质星系。`; },
    checkRequirement: () => player.galaxies >= 2,
    checkEvent: GAME_EVENT.GALAXY_RESET_AFTER
  },
  {
    id: 28,
    name: "这样做毫无意义……",
    get description() {
      return `在拥有超过 ${format(DC.E150)} 个第一反物质维度时，单独购买 1 个第一反物质维度。`;
    },
    checkRequirement: () => AntimatterDimension(1).amount.exponent >= 150,
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
    get reward() { return `第一反物质维度增强 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 31,
    name: "我忘了削弱这个",
    get description() { return `使任意反物质维度的倍率超过 ${formatX(DC.E31)}。`; },
    checkRequirement: () => AntimatterDimensions.all.some(x => x.multiplier.exponent >= 31),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `第一反物质维度增强 ${formatPercents(0.05)}。`; },
    effect: 1.05
  },
  {
    id: 32,
    name: "诸神甚悦",
    get description() { return `在普通挑战 8 之外，通过维度献祭获得超过 ${formatX(600)} 的倍率。`; },
    checkRequirement: () => !NormalChallenge(8).isOnlyActiveChallenge && Sacrifice.totalBoost.gte(600),
    checkEvent: GAME_EVENT.SACRIFICE_RESET_AFTER,
    get reward() {
      return `维度献祭效果增强。
      ${Sacrifice.getSacrificeDescription({ "Achievement32": false, "Achievement57": false, "Achievement88": false })} ➜
      ${Sacrifice.getSacrificeDescription({ "Achievement32": true, "Achievement57": false, "Achievement88": false })}`;
    },
    effect: 0.1,
  },
  {
    id: 33,
    name: "好多好多个无限",
    get description() { return `达到无限 ${formatInt(10)} 次。`; },
    checkRequirement: () => Currency.infinities.gte(10),
    checkEvent: GAME_EVENT.BIG_CRUNCH_AFTER
  },
  {
    id: 34,
    name: "反正你本来也不需要它",
    description: "在不拥有任何第八反物质维度的情况下达到无限。",
    checkRequirement: () => AntimatterDimension(8).totalAmount.eq(0),
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `第一至第七反物质维度增强 ${formatPercents(0.02)}。`; },
    effect: 1.02
  },
  {
    id: 35,
    name: "休想睡觉",
    get description() {
      return PlayerProgress.realityUnlocked()
        ? `连续离线超过 ${formatInt(6)} 小时（现实时间）。`
        : `连续离线超过 ${formatInt(6)} 小时。`;
    },
    checkRequirement: () => Date.now() - player.lastUpdate >= 21600000,
    checkEvent: GAME_EVENT.GAME_TICK_BEFORE
  },
  {
    id: 36,
    name: "幽闭恐惧症",
    get description() {
      return `仅凭 ${formatInt(1)} 个反物质星系达到无限。（达到无限时会重置反物质星系。）`;
    },
    checkRequirement: () => player.galaxies === 1,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `初始计数频率乘以 ${format(1.02, 2, 2)}。`; },
    effect: 1 / 1.02
  },
  {
    id: 37,
    name: "真快！",
    get description() { return `在 ${formatInt(2)} 小时内达到无限。`; },
    checkRequirement: () => Time.thisInfinityRealTime.totalHours <= 2,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `开局拥有 ${formatInt(5000)} 反物质。`; },
    effect: 5000
  },
  {
    id: 38,
    name: "我不信神",
    get description() {
      return `在不进行维度献祭的情况下购买 1 个反物质星系。
        （达到无限时会重置反物质星系。）`;
    },
    checkRequirement: () => player.requirementChecks.infinity.noSacrifice,
    checkEvent: GAME_EVENT.GALAXY_RESET_BEFORE
  },
  {
    id: 41,
    name: "无需 DLC",
    get description() { return `购买 ${formatInt(16)} 项无限升级。`; },
    checkRequirement: () => player.infinityUpgrades.size >= 16,
    checkEvent: [
      GAME_EVENT.INFINITY_UPGRADE_BOUGHT,
      GAME_EVENT.REALITY_RESET_AFTER,
      GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT
    ],
    get reward() {
      return `解锁两项新的无限升级——${formatX(2)} 无限点数倍率与离线生成无限点数。`;
    },
  },
  {
    id: 42,
    name: "超级音速",
    get description() {
      return `在反物质超过 ${format(DC.E63)} 时，使每秒反物质产量超过当前反物质总量。`;
    },
    checkRequirement: () =>
      Currency.antimatter.exponent >= 63 &&
      Currency.antimatter.productionPerSecond.gt(Currency.antimatter.value),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 43,
    name: "风水轮流转……",
    description:
      "使第八反物质维度的倍率最高，第七反物质维度的倍率次高，以此类推。",
    checkRequirement: () => {
      const multipliers = Array.range(1, 8).map(tier => AntimatterDimension(tier).multiplier);
      for (let i = 0; i < multipliers.length - 1; i++) {
        if (multipliers[i].gte(multipliers[i + 1])) return false;
      }
      return true;
    },
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() {
      return `每个反物质维度按阶数获得加成
      （第八维度获得 ${formatPercents(0.08)}，第七维度获得 ${formatPercents(0.07)}，以此类推）。`;
    }
  },
  {
    id: 44,
    name: "30 秒速战速决",
    get description() {
      return `连续 ${formatInt(30)} 秒保持每秒反物质产量超过当前反物质总量。`;
    },
    checkRequirement: () => AchievementTimers.marathon1
      .check(Currency.antimatter.productionPerSecond.gt(Currency.antimatter.value), 30),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
  },
  {
    id: 45,
    name: "比土豆还快",
    get description() { return `达到每秒超过 ${format(DC.E29)} 次计数。`; },
    checkRequirement: () => Tickspeed.current.exponent <= -26,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `初始计数频率乘以 ${formatX(1.02, 0, 2)}。`; },
    effect: 0.98
  },
  {
    id: 46,
    name: "多元维度",
    get description() { return `使除第八维度外的所有反物质维度数量均达到 ${format(DC.E12)}。`; },
    checkRequirement: () => AntimatterDimension(7).amount.exponent >= 12,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 47,
    name: "无畏挑战者",
    get description() { return `完成 ${formatInt(3)} 个普通挑战。`; },
    checkRequirement: () => NormalChallenges.all.countWhere(c => c.isCompleted) >= 3,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT],
  },
  {
    id: 48,
    name: "反挑战大师",
    get description() { return `完成全部 ${formatInt(12)} 个普通挑战。`; },
    checkRequirement: () => NormalChallenges.all.countWhere(c => !c.isCompleted) === 0,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT],
    get reward() { return `所有维度增强 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 51,
    name: "极限突破",
    description: "打破无限。",
    checkRequirement: () => player.break,
    checkEvent: [GAME_EVENT.BREAK_INFINITY, GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT],
  },
  {
    id: 52,
    name: "自动化时代",
    description: "将所有反物质维度与计数频率升级自动购买器的间隔升至最满。",
    checkRequirement: () => Autobuyer.antimatterDimension.zeroIndexed.concat(Autobuyer.tickspeed)
      .every(a => a.isUnlocked && a.hasMaxedInterval),
    checkEvent: [GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT]
  },
  {
    id: 53,
    name: "绝对不值当",
    description: "将所有普通自动购买器的间隔升至最满。",
    // The upgradeable autobuyers are dimensions, tickspeed, dimension boost,
    // galaxy, and big crunch (the ones you get from normal challenges).
    // We don't count autobuyers which can be upgraded via e.g. perks as upgradeable.
    checkRequirement: () => Autobuyers.upgradeable
      .every(a => a.isUnlocked && a.hasMaxedInterval),
    checkEvent: [GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT]
  },
  {
    id: 54,
    name: "更快了！",
    get description() { return `在 ${formatInt(10)} 分钟以内达到无限。`; },
    checkRequirement: () => Time.thisInfinityRealTime.totalMinutes <= 10,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `开局拥有 ${format(5e5)} 反物质。`; },
    effect: 5e5
  },
  {
    id: 55,
    name: "永远也没那么长",
    get description() { return `在 ${formatInt(1)} 分钟以内达到无限。`; },
    checkRequirement: () => Time.thisInfinityRealTime.totalMinutes <= 1,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `开局拥有 ${format(5e10)} 反物质。`; },
    effect: 5e10
  },
  {
    id: 56,
    name: "死去活来",
    get description() {
      return `在 ${formatInt(3)} 分钟以内完成第二反物质维度自动购买器挑战。`;
    },
    checkRequirement: () => NormalChallenge(2).isOnlyActiveChallenge && Time.thisInfinityRealTime.totalMinutes <= 3,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() {
      return `在每次无限的前 ${formatInt(3)} 分钟内，所有反物质维度变得更强。`;
    },
    effect: () => Math.max(6 / (Time.thisInfinity.totalMinutes + 3), 1),
    effectCondition: () => Time.thisInfinity.totalMinutes < 3,
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 57,
    name: "诸神的恩赐",
    get description() {
      return `在 ${formatInt(3)} 分钟以内完成第八反物质维度自动购买器挑战。`;
    },
    checkRequirement: () => NormalChallenge(8).isOnlyActiveChallenge && Time.thisInfinityRealTime.totalMinutes <= 3,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() {
      return `维度献祭效果增强。
      ${Sacrifice.getSacrificeDescription({ "Achievement32": true, "Achievement57": false, "Achievement88": false })} ➜
      ${Sacrifice.getSacrificeDescription({ "Achievement32": true, "Achievement57": true, "Achievement88": false })}`;
    },
    effect: 0.1
  },
  {
    id: 58,
    name: "问题不大。",
    get description() { return `在 ${formatInt(3)} 分钟以内完成计数频率自动购买器挑战。`; },
    checkRequirement: () => NormalChallenge(9).isOnlyActiveChallenge && Time.thisInfinityRealTime.totalMinutes <= 3,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() {
      return `每购买 ${formatInt(10)} 个反物质维度的倍率提升 +${formatPercents(0.01)}。`;
    },
    effect: 1.01
  },
  {
    id: 61,
    name: "批量拉满",
    get description() {
      return `将所有反物质维度自动购买器的批量购买数量升至
        ${formatInt(Autobuyer.antimatterDimension.bulkCap)}。`;
    },
    checkRequirement: () => Autobuyer.antimatterDimension.zeroIndexed.every(x => x.hasMaxedBulk),
    checkEvent: [GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_TEN_BOUGHT,
      GAME_EVENT.SAVE_CONVERTED_FROM_PREVIOUS_VERSION],
    reward: "维度自动购买器的批量购买数量无上限。"
  },
  {
    id: 62,
    name: "哟，你还在呢？",
    get description() { return `达到每分钟 ${format(DC.E8)} 无限点数。`; },
    checkRequirement: () => Player.bestRunIPPM.exponent >= 8,
    checkEvent: GAME_EVENT.BIG_CRUNCH_AFTER
  },
  {
    id: 63,
    name: "崭新开端",
    description: "开始生成无限之力。",
    checkRequirement: () => Currency.infinityPower.gt(1),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 64,
    name: "零死亡通关",
    description: "在普通挑战中，不进行维度提升也不购买反物质星系的情况下达到无限。",
    checkRequirement: () => player.galaxies === 0 && DimBoost.purchasedBoosts === 0 && NormalChallenge.isRunning,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `第一至第四反物质维度增强 ${formatPercents(0.25)}。`; },
    effect: 1.25
  },
  {
    id: 65,
    name: "也没那么难嘛",
    get description() { return `使所有普通挑战的最佳用时之和低于 ${formatInt(3)} 分钟。`; },
    checkRequirement: () => Time.challengeSum.totalMinutes < 3,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.REALITY_RESET_AFTER],
    get reward() {
      return `在每次无限的前 ${formatInt(3)} 分钟内，所有反物质维度变得更强，
      但仅在挑战中生效。`;
    },
    effect: () => (Player.isInAnyChallenge ? Math.max(4 / (Time.thisInfinity.totalMinutes + 1), 1) : 1),
    effectCondition: () => Player.isInAnyChallenge && Time.thisInfinity.totalMinutes < 3,
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 66,
    name: "比平方土豆还快",
    get description() { return `达到每秒超过 ${format(DC.E58)} 次计数。`; },
    checkRequirement: () => Tickspeed.current.exponent <= -55,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `初始计数频率乘以 ${formatX(1.02, 0, 2)}。`; },
    effect: 0.98
  },
  {
    id: 67,
    name: "无限挑战性",
    description: "完成任意一个无限挑战。",
    checkRequirement: () => InfinityChallenges.completed.length > 0,
    checkEvent: [GAME_EVENT.INFINITY_CHALLENGE_COMPLETED, GAME_EVENT.REALITY_RESET_AFTER]
  },
  {
    id: 68,
    name: "你重打这关就是为了拿成就吧？",
    get description() {
      return `在 ${formatInt(10)} 秒以内完成第三反物质维度自动购买器挑战。`;
    },
    checkRequirement: () => NormalChallenge(3).isOnlyActiveChallenge && Time.thisInfinityRealTime.totalSeconds <= 10,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `第一反物质维度增强 ${formatPercents(0.5)}。`; },
    effect: 1.5
  },
  {
    id: 71,
    name: "错误 909：未找到维度",
    description:
      `在第二反物质维度自动购买器挑战中，仅凭单个第一反物质维度且不进行维度提升
      或购买反物质星系的情况下达到无限。`,
    checkRequirement: () =>
      NormalChallenge(2).isOnlyActiveChallenge &&
      AntimatterDimension(1).amount.eq(1) &&
      DimBoost.purchasedBoosts === 0 &&
      player.galaxies === 0,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `第一反物质维度变为原来的 ${formatInt(3)} 倍。`; },
    effect: 3
  },
  {
    id: 72,
    name: "无限多到装不下",
    get description() {
      return `使所有反物质维度的倍率均超过 ${formatX(Decimal.NUMBER_MAX_VALUE, 1)}。`;
    },
    checkRequirement: () => AntimatterDimensions.all.every(x => x.multiplier.gte(Decimal.NUMBER_MAX_VALUE)),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `所有反物质维度增强 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 73,
    name: "此成就不存在",
    get description() { return `达到 ${formatPostBreak(DC.D9_9999E9999, 4)} 反物质。`; },
    checkRequirement: () => Currency.antimatter.gte(DC.D9_9999E9999),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "基于当前反物质数量，为反物质维度提供倍率加成。",
    effect: () => Currency.antimatter.value.pow(0.00002).plus(1),
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 74,
    name: "分秒必争",
    get description() { return `使所有普通挑战的最佳用时之和低于 ${formatInt(5)} 秒。`; },
    checkRequirement: () => Time.challengeSum.totalSeconds < 5,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.REALITY_RESET_AFTER],
    get reward() { return `所有反物质维度增强 ${formatPercents(0.4)}，但仅在挑战中生效。`; },
    effect: 1.4,
    effectCondition: () => Player.isInAnyChallenge
  },
  {
    id: 75,
    name: "还有新维度？？？",
    description: "解锁第四无限维度。",
    checkRequirement: () => InfinityDimension(4).isUnlocked,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "你的成就倍率加成同样作用于无限维度。",
    effect: () => Achievements.power
  },
  {
    id: 76,
    name: "每个维度一天",
    get description() { return `累计游玩 ${formatInt(8)} 天。`; },
    checkRequirement: () => Time.totalTimePlayed.totalDays >= 8,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "基于累计游玩时间，为反物质维度提供极微小的倍率加成。",
    effect: () => Math.max(Math.pow(Time.totalTimePlayed.totalDays / 2, 0.05), 1),
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 77,
    name: "一百万可不少",
    get description() { return `达到 ${format(1e6)} 无限之力。`; },
    checkRequirement: () => Currency.infinityPower.exponent >= 6,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 78,
    name: "弹指一瞬",
    get description() { return `在 ${formatInt(250)} 毫秒以内达到无限。`; },
    checkRequirement: () => Time.thisInfinityRealTime.totalMilliseconds <= 250,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() {
      return `开局拥有 ${format(5e25)} 反物质。`;
    },
    effect: 5e25
  },
  {
    id: 81,
    name: "游戏设计是我的挚爱",
    get description() { return `在 ${formatInt(15)} 秒以内完成无限挑战 5。`; },
    checkRequirement: () => InfinityChallenge(5).isRunning && Time.thisInfinityRealTime.totalSeconds <= 15,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE
  },
  {
    id: 82,
    name: "反反挑战大师",
    get description() { return `完成全部 ${formatInt(8)} 个无限挑战。`; },
    checkRequirement: () => InfinityChallenges.completed.length === 8,
    checkEvent: [GAME_EVENT.INFINITY_CHALLENGE_COMPLETED, GAME_EVENT.REALITY_RESET_AFTER],
  },
  {
    id: 83,
    name: "居然能买 50 个星系？！？！",
    get description() { return `拥有 ${formatInt(50)} 个反物质星系。`; },
    checkRequirement: () => player.galaxies >= 50,
    checkEvent: GAME_EVENT.GALAXY_RESET_AFTER,
    get reward() { return `每拥有一个反物质星系，计数频率加快略超 ${formatPercents(0.05)}。`; },
    effect: () => DC.D0_95.pow(player.galaxies),
    formatEffect: value => `${formatX(value.recip(), 2, 2)}`
  },
  {
    id: 84,
    name: "家有余粮",
    get description() { return `达到 ${formatPostBreak("1e35000")} 反物质。`; },
    checkRequirement: () => Currency.antimatter.exponent >= 35000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "未花费的反物质越多，反物质维度越强。",
    effect: () => Currency.antimatter.value.pow(0.00002).plus(1),
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 85,
    name: "你的无限点数全归我们了",
    get description() { return `通过大坍缩获得 ${format(DC.E150)} 无限点数。`; },
    checkRequirement: () => gainedInfinityPoints().exponent >= 150,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `额外获得 ${formatX(4)} 无限点数倍率。`; },
    effect: 4
  },
  {
    id: 86,
    name: "兄弟，你会扭曲时间吗？",
    get description() { return `使每次计数频率升级的速度提升达到 ${formatX(1000)}。`; },
    checkRequirement: () => Tickspeed.multiplier.recip().gte(1000),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `所有星系增强 ${formatPercents(0.01)}。`; },
    effect: 1.01
  },
  {
    id: 87,
    name: "两百万次无限",
    get description() { return `达到无限 ${format(DC.D2E6)} 次。`; },
    checkRequirement: () => Currency.infinities.gt(DC.D2E6),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() {
      return `持续时间超过 ${formatInt(5)} 秒的无限，
      获得的无限次数变为 ${formatX(250)}。`;
    },
    effect: 250,
    effectCondition: () => Time.thisInfinity.totalSeconds > 5
  },
  {
    id: 88,
    name: "又一个无限彩蛋",
    get description() {
      return `在单次维度献祭中获得 ${formatX(Decimal.NUMBER_MAX_VALUE, 1, 0)} 的倍率。`;
    },
    checkRequirement: () => Sacrifice.nextBoost.gte(Decimal.NUMBER_MAX_VALUE),
    checkEvent: GAME_EVENT.SACRIFICE_RESET_BEFORE,
    get reward() {
      return `维度献祭效果增强。
      ${Sacrifice.getSacrificeDescription({ "Achievement32": true, "Achievement57": true, "Achievement88": false })} ➜
      ${Sacrifice.getSacrificeDescription({ "Achievement32": true, "Achievement57": true, "Achievement88": true })}`;
    },
    effect: 0.1
  },
  {
    id: 91,
    name: "荒诞之速",
    get description() {
      return `在 ${formatInt(2)} 秒以内通过大坍缩获得 ${format(DC.E200)} 无限点数。`;
    },
    checkRequirement: () => gainedInfinityPoints().exponent >= 200 && Time.thisInfinityRealTime.totalSeconds <= 2,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() {
      return `在每次无限的前 ${formatInt(5)} 秒内，
      所有反物质维度大幅增强。`;
    },
    effect: () => Math.max((5 - Time.thisInfinity.totalSeconds) * 60, 1),
    effectCondition: () => Time.thisInfinity.totalSeconds < 5,
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 92,
    name: "绝不刹车！",
    get description() {
      return `在 ${formatInt(20)} 秒以内通过大坍缩获得 ${format(DC.E250)} 无限点数。`;
    },
    checkRequirement: () => gainedInfinityPoints().exponent >= 250 && Time.thisInfinityRealTime.totalSeconds <= 20,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() {
      return `在每次无限的前 ${formatInt(60)} 秒内，
      所有反物质维度大幅增强。`;
    },
    effect: () => Math.max((1 - Time.thisInfinity.totalMinutes) * 100, 1),
    effectCondition: () => Time.thisInfinity.totalMinutes < 1,
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 93,
    name: "全速超载",
    get description() { return `通过大坍缩获得 ${format(DC.E300)} 无限点数。`; },
    checkRequirement: () => gainedInfinityPoints().exponent >= 300,
    checkEvent: GAME_EVENT.BIG_CRUNCH_BEFORE,
    get reward() { return `额外获得 ${formatX(4)} 无限点数倍率。`; },
    effect: 4
  },
  {
    id: 94,
    name: "4.3333 分钟的无限",
    get description() { return `达到 ${format(DC.E260)} 无限之力。`; },
    checkRequirement: () => Currency.infinityPower.exponent >= 260,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "无限之力获取翻倍。",
    effect: 2
  },
  {
    id: 95,
    name: "这真的安全吗？",
    get description() { return `在 ${formatInt(1)} 小时以内获得 ${format(Decimal.NUMBER_MAX_VALUE, 1, 0)} 复制器。`; },
    get reward() { return `达到无限时保留复制器以及 ${formatInt(1)} 个复制器星系。`; },
    checkRequirement: () =>
      (Replicanti.amount.eq(Decimal.NUMBER_MAX_VALUE) || player.replicanti.galaxies > 0) &&
      Time.thisInfinityRealTime.totalHours <= 1,
    checkEvent: GAME_EVENT.REPLICANTI_TICK_AFTER
  },
  {
    id: 96,
    name: "时间是相对的",
    description: "达到永恒。",
    checkRequirement: () => true,
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE
  },
  {
    id: 97,
    name: "宛如脚踩乐高",
    get description() { return `使所有无限挑战的最佳用时之和低于 ${format(6.66, 2, 2)} 秒。`; },
    checkRequirement: () => Time.infinityChallengeSum.totalSeconds < 6.66,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.REALITY_RESET_AFTER],
  },
  {
    id: 98,
    name: "距无限仅差 0 度",
    description: "解锁第八无限维度。",
    checkRequirement: () => InfinityDimension(8).isUnlocked,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 101,
    name: "哪有空买前七个",
    description: "在不购买第一至第七反物质维度的情况下达到永恒。",
    checkRequirement: () => player.requirementChecks.eternity.onlyAD8,
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE
  },
  {
    id: 102,
    name: "这一步走了一永恒",
    description: "达成全部永恒里程碑。",
    checkRequirement: () => EternityMilestone.all.every(m => m.isReached),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 103,
    name: "此成就并不存在 II",
    get description() { return `达到 ${formatPostBreak(DC.D9_99999E999, 5, 0)} 无限点数。`; },
    checkRequirement: () => Currency.infinityPoints.exponent >= 1000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() {
      return `优化无限点数计算公式：log(x)/${formatInt(308)} ➜ log(x)/${formatFloat(307.8, 1)}`;
    },
    effect: 307.8
  },
  {
    id: 104,
    name: "这算哪门子永恒",
    get description() { return `在 ${formatInt(30)} 秒以内达到永恒。`; },
    checkRequirement: () => Time.thisEternity.totalSeconds <= 30,
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE,
    get reward() { return `每次永恒开局拥有 ${format(5e25)} 无限点数。`; },
    effect: 5e25
  },
  {
    id: 105,
    name: "无限时间",
    get description() { return `从时间维度获得 ${formatInt(308)} 次计数频率升级。`; },
    checkRequirement: () => player.totalTickGained >= 308,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "基于计数频率，为时间维度提供倍率加成。",
    effect: () => Tickspeed.perSecond.pow(0.000005),
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 106,
    name: "虫群来袭",
    get description() { return `在 ${formatInt(15)} 秒内获得 ${formatInt(10)} 个复制器星系。`; },
    checkRequirement: () => Replicanti.galaxies.total >= 10 && Time.thisInfinity.totalSeconds <= 15,
    checkEvent: GAME_EVENT.REPLICANTI_TICK_AFTER
  },
  {
    id: 107,
    name: "这玩意真需要看攻略吗？",
    get description() { return `在无限次数少于 ${formatInt(10)} 次的情况下达到永恒。`; },
    checkRequirement: () => Currency.infinities.lt(10),
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE
  },
  {
    id: 108,
    name: "我们买得起 9 个了！",
    get description() { return `在恰好拥有 ${formatInt(9)} 个复制器的情况下达到永恒。`; },
    checkRequirement: () => Replicanti.amount.round().eq(9),
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE
  },
  {
    id: 111,
    name: "老铁，听说你喜欢无限……",
    get description() {
      return `使最近 ${formatInt(10)} 次无限中，每一次获得的无限点数都至少是上一次的
      ${format(Decimal.NUMBER_MAX_VALUE, 1, 0)} 倍。`;
    },
    checkRequirement: () => {
      if (player.records.recentInfinities.some(i => i[0] === Number.MAX_VALUE)) return false;
      const infinities = player.records.recentInfinities.map(run => run[2]);
      for (let i = 0; i < infinities.length - 1; i++) {
        if (infinities[i].lt(infinities[i + 1].times(Decimal.NUMBER_MAX_VALUE))) return false;
      }
      return true;
    },
    checkEvent: GAME_EVENT.BIG_CRUNCH_AFTER,
    reward: "维度提升和反物质星系不再重置你的反物质。"
  },
  {
    id: 112,
    name: "再也不干了",
    get description() { return `使所有无限挑战的最佳用时之和低于 ${formatInt(750)} 毫秒。`; },
    checkRequirement: () => Time.infinityChallengeSum.totalMilliseconds < 750,
    checkEvent: [GAME_EVENT.BIG_CRUNCH_AFTER, GAME_EVENT.REALITY_RESET_AFTER]
  },
  {
    id: 113,
    name: "永恒就是新无限",
    get description() { return `在 ${formatInt(250)} 毫秒以内达到永恒。`; },
    checkRequirement: () => Time.thisEternity.totalMilliseconds <= 250,
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE,
    get reward() { return `永恒次数获取变为 ${formatX(2)}。`; },
    effect: 2,
  },
  {
    id: 114,
    name: "你就是个错误",
    description: "在任意永恒挑战中失败。",
    checkRequirement: () => true,
    checkEvent: GAME_EVENT.CHALLENGE_FAILED,
    reward: "一丝正在消逝的成就感。",
    effect: () => "Sense of accomplishment (fading)"
  },
  {
    id: 115,
    name: "早知道刷够 7 次永恒了",
    description: "在永恒挑战中开启一个无限挑战。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 116,
    name: "我真的需要无限吗",
    get description() { return `仅凭 ${formatInt(1)} 次无限达到永恒。`; },
    checkRequirement: () => Currency.infinities.lte(1),
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE,
    reward: "基于无限次数，为无限点数提供倍率加成。",
    effect: () => Decimal.pow(Currency.infinitiesTotal.value.clampMin(1), LOG10_2 / 4).powEffectOf(TimeStudy(31)),
    cap: () => Effarig.eternityCap,
    formatEffect: value => {
      // Since TS31 is already accounted for in the effect prop, we need to "undo" it to display the base value here
      const mult = formatX(value, 2, 2);
      return TimeStudy(31).canBeApplied
        ? `${formatX(value.pow(1 / TimeStudy(31).effectValue), 2, 1)}（应用时间研究 31 后：${mult}）`
        : mult;
    }
  },
  {
    id: 117,
    name: "超市大甩卖维度提升！",
    get description() { return `一次性批量购买 ${formatInt(750)} 次维度提升。`; },
    checkRequirement: ([bulk]) => bulk >= 750,
    checkEvent: GAME_EVENT.DIMBOOST_AFTER,
    get reward() {
      return `维度提升对反物质维度的倍率提高 ${formatPercents(0.01)}。`;
    },
    effect: 1.01
  },
  {
    id: 118,
    name: "突破 9000 了！",
    get description() { return `使维度献祭的总倍率达到 ${formatPostBreak(DC.E9000)}。`; },
    checkRequirement: () => Sacrifice.totalBoost.exponent >= 9000,
    checkEvent: GAME_EVENT.SACRIFICE_RESET_AFTER,
    reward: `维度献祭不再重置你的反物质维度，
      且开启自动购买器后每帧都会自动触发。`,
  },
  {
    id: 121,
    name: "能拿到无限的无限点数吗？",
    get description() { return `达到 ${formatPostBreak("1e30008")} 无限点数。`; },
    checkRequirement: () => Currency.infinityPoints.exponent >= 30008,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 122,
    name: "你已经死了。",
    description: "在不购买第二至第八反物质维度的情况下达到永恒。",
    checkRequirement: () => player.requirementChecks.eternity.onlyAD1,
    checkEvent: GAME_EVENT.ETERNITY_RESET_BEFORE
  },
  {
    id: 123,
    name: "再等 5 次永恒就更新了",
    get description() { return `累计完成 ${formatInt(50)} 次不同的永恒挑战层级。`; },
    checkRequirement: () => EternityChallenges.completions >= 50,
    checkEvent: GAME_EVENT.ETERNITY_RESET_AFTER
  },
  {
    id: 124,
    name: "细水长流",
    get description() {
      return `在单次无限中，连续 ${formatInt(60)} 秒保持每秒无限之力产量
      超过当前无限之力总量。`;
    },
    checkRequirement: () => AchievementTimers.marathon2
      .check(
        !EternityChallenge(7).isRunning &&
        InfinityDimension(1).productionPerSecond.gt(Currency.infinityPower.value),
        60
      ),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 125,
    name: "自讨苦吃",
    get description() {
      return `在当前永恒中不拥有任何无限次数、且不拥有任何第一反物质维度的情况下，
      达到 ${format(DC.E90)} 无限点数。`;
    },
    checkRequirement: () => Currency.infinityPoints.exponent >= 90 &&
      player.requirementChecks.eternity.noAD1 && Currency.infinities.eq(0),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "基于本次无限已持续的时间，为无限点数提供倍率加成。",
    effect() {
      const thisInfinity = Time.thisInfinity.totalSeconds * 10 + 1;
      return DC.D2.pow(Math.log(thisInfinity) * Math.min(Math.pow(thisInfinity, 0.11), 500));
    },
    cap: () => Effarig.eternityCap,
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 126,
    name: "流行音乐",
    get description() { return `使复制器星系的数量达到反物质星系数量的 ${formatInt(180)} 倍。`; },
    checkRequirement: () => Replicanti.galaxies.total >= 180 * player.galaxies && player.galaxies > 0,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() {
      return `购买复制器星系时，将复制器除以 ${format(Decimal.NUMBER_MAX_VALUE, 1, 0)}，
      而非重置为 ${formatInt(1)}。`;
    },
  },
  {
    id: 127,
    name: "我还想要新的声望层呢……",
    get description() { return `达到 ${format(Decimal.NUMBER_MAX_VALUE, 1, 0)} 永恒点数。`; },
    checkRequirement: () => Currency.eternityPoints.gte(Decimal.NUMBER_MAX_VALUE),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 128,
    name: "到底要怎样才能摆脱你",
    get description() { return `在不装备任何时间研究的情况下，达到 ${formatPostBreak("1e22000")} 无限点数。`; },
    checkRequirement: () => Currency.infinityPoints.exponent >= 22000 && player.timestudy.studies.length === 0,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "时间维度倍率乘以你当前拥有的时间研究数量。",
    effect: () => Math.max(player.timestudy.studies.length, 1),
    formatEffect: value => `${formatX(value)}`
  },
  {
    id: 131,
    name: "绝无良心消费",
    get description() { return `拥有 ${format(DC.D2E9)} 储存的无限次数。`; },
    checkRequirement: () => Currency.infinitiesBanked.gt(DC.D2E9),
    checkEvent: [GAME_EVENT.ETERNITY_RESET_AFTER, GAME_EVENT.SAVE_CONVERTED_FROM_PREVIOUS_VERSION],
    get reward() {
      return `无限次数获取变为 ${formatX(2)}，且每次永恒后
      永久保留 ${formatPercents(0.05)} 的无限次数作为储存的无限次数。`;
    },
    effects: {
      infinitiesGain: 2,
      bankedInfinitiesGain: () => Currency.infinities.value.times(0.05).floor()
    }

  },
  {
    id: 132,
    name: "独一无二的雪花",
    get description() {
      return `在当前永恒中未获得任何复制器星系的情况下，
        拥有 ${formatInt(569)} 个反物质星系。`;
    },
    checkRequirement: () => player.galaxies >= 569 && player.requirementChecks.eternity.noRG,
    checkEvent: GAME_EVENT.GALAXY_RESET_AFTER,
    reward: "基于反物质星系数量，为超光速粒子与膨胀时间获取提供倍率加成。",
    effect: () => 1.22 * Math.max(Math.pow(player.galaxies, 0.04), 1),
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 133,
    name: "反正我从来就不喜欢无限那套",
    get description() {
      return `在不购买任何无限维度、也不购买 ${formatX(2)} 无限点数倍率升级的情况下，
      达到 ${formatPostBreak(DC.E200000)} 无限点数。`;
    },
    checkRequirement: () =>
      Array.dimensionTiers.map(InfinityDimension).every(dim => dim.baseAmount === 0) &&
      player.IPMultPurchases === 0 &&
      Currency.infinityPoints.exponent >= 200000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "每次永恒开局即解锁并完成全部无限挑战。"
  },
  {
    id: 134,
    name: "什么时候才算够？",
    get description() { return `达到 ${formatPostBreak(DC.E18000)} 复制器。`; },
    checkRequirement: () => Replicanti.amount.exponent >= 18000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() {
      return `当复制器低于 ${format(replicantiCap(), 1)} 时，复制器增长速度变为原来的 ${formatInt(2)} 倍。`;
    }
  },
  {
    id: 135,
    name: "比土豆的 286078 次方还快",
    get description() { return `达到每秒超过 ${formatPostBreak("1e8296262")} 次计数。`; },
    checkRequirement: () => Tickspeed.current.exponent <= -8296262,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 136,
    name: "早就告诉过你，时间是相对的",
    description: "进行一次时间膨胀。",
    checkEvent: GAME_EVENT.ACHIEVEMENT_EVENT_OTHER,
  },
  {
    id: 137,
    name: "膨胀思维已上线！",
    get description() {
      return `在时间膨胀状态下，于 ${formatInt(1)} 分钟以内
      达到 ${formatPostBreak("1e260000")} 反物质。`;
    },
    checkRequirement: () =>
      Currency.antimatter.exponent >= 260000 &&
      Time.thisEternity.totalMinutes <= 1 &&
      player.dilation.active,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `处于时间膨胀状态时，膨胀时间与时间之理的获取变为 ${formatX(2)}。`; },
    effect: () => (player.dilation.active ? 2 : 1),
  },
  {
    id: 138,
    name: "原来要这样才能摆脱你。",
    get description() {
      return `在时间膨胀状态下，不装备任何时间研究并达到 ${formatPostBreak("1e26000")} 无限点数。`;
    },
    checkRequirement: () =>
      player.timestudy.studies.length === 0 &&
      player.dilation.active &&
      Currency.infinityPoints.exponent >= 26000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "移除主动路线与挂机路线中时间研究 131 和 133 的负面效果。"
  },
  {
    id: 141,
    name: "回到现实",
    description: "创造一个新的现实。",
    checkRequirement: () => true,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    get reward() {
      return `无限点数获取 ${formatX(4)}，且每购买 ${formatInt(10)} 个
      反物质维度的倍率提升 +${format(0.1, 0, 1)}。`;
    },
    effects: {
      ipGain: 4,
      buyTenMult: 0.1
    }
  },
  {
    id: 142,
    name: "这玩意怎么用？",
    description: "解锁自动机。",
    checkRequirement: () => Player.automatorUnlocked,
    checkEvent: [GAME_EVENT.REALITY_RESET_AFTER, GAME_EVENT.REALITY_UPGRADE_BOUGHT, GAME_EVENT.PERK_BOUGHT,
      GAME_EVENT.BLACK_HOLE_UNLOCKED],
    get reward() { return `维度提升效果增强 ${formatPercents(0.5)}。`; },
    effect: 1.5,
  },
  {
    id: 143,
    name: "老铁，听说你喜欢换皮……",
    get description() {
      return `使最近 ${formatInt(10)} 次永恒中，每一次获得的永恒点数都至少是上一次的
      ${format(Decimal.NUMBER_MAX_VALUE, 1, 0)} 倍。`;
    },
    checkRequirement: () => {
      if (player.records.recentEternities.some(i => i[0] === Number.MAX_VALUE)) return false;
      const eternities = player.records.recentEternities.map(run => run[2]);
      for (let i = 0; i < eternities.length - 1; i++) {
        if (eternities[i].lt(eternities[i + 1].times(Decimal.NUMBER_MAX_VALUE))) return false;
      }
      return true;
    },
    checkEvent: GAME_EVENT.ETERNITY_RESET_AFTER,
    reward: "反物质星系不再重置维度提升。"
  },
  {
    id: 144,
    name: "这是《星际穿越》的彩蛋吗？",
    description: "解锁黑洞。",
    checkRequirement: () => BlackHole(1).isUnlocked,
    checkEvent: GAME_EVENT.BLACK_HOLE_UNLOCKED,
  },
  {
    id: 145,
    name: "你确定没把这两个搞反？",
    description: "使任意一个黑洞的间隔时间短于其持续时间。",
    checkRequirement: () => BlackHoles.list.some(bh => bh.interval < bh.duration),
    checkEvent: GAME_EVENT.BLACK_HOLE_UPGRADE_BOUGHT,
    get reward() { return `黑洞间隔缩短 ${formatPercents(0.1)}。`; },
    effect: 0.9
  },
  {
    id: 146,
    name: "复兴人生",
    description: "购买全部复兴。",
    checkRequirement: () => player.reality.perks.size === Perks.all.length,
    checkEvent: GAME_EVENT.PERK_BOUGHT,
    get reward() { return `符文稀有度 +${formatPercents(0.01)}。`; },
    effect: 1
  },
  {
    id: 147,
    name: "现实主宰",
    description: "购买全部现实升级。",
    checkRequirement: () => RealityUpgrades.allBought,
    checkEvent: GAME_EVENT.REALITY_UPGRADE_BOUGHT,
    reward: "解锁现实之神——特蕾莎。"
  },
  {
    id: 148,
    name: "皇家同花顺",
    description: "同时装备每种基础符文各 1 枚并完成一次现实。",
    checkRequirement: () => BASIC_GLYPH_TYPES
      .every(type => Glyphs.activeList.some(g => g.type === type)),
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    reward: "获得的符文等级按已装备的不同符文种类数增加。",
    effect: () => (new Set(Glyphs.activeWithoutCompanion.map(g => g.type))).size,
    formatEffect: value => `+${formatInt(value)}`
  },
  {
    id: 151,
    name: "你是真不需要它",
    get description() {
      return `在当前无限中不购买第八反物质维度的情况下，
      获得 ${formatInt(800)} 个反物质星系。`;
    },
    checkRequirement: () => player.galaxies >= 800 && player.requirementChecks.infinity.noAD8,
    checkEvent: GAME_EVENT.GALAXY_RESET_AFTER,
    reward: "解锁成就之神——薇。"
  },
  {
    id: 152,
    name: "哥们，还有更多符文吗？",
    get description() { return `在符文仓库中拥有 ${formatInt(100)} 枚符文。`; },
    checkRequirement: () => Glyphs.inventoryList.length >= 100,
    checkEvent: GAME_EVENT.GLYPHS_CHANGED
  },
  {
    id: 153,
    name: "不如叫“真无所谓”",
    description: "在不生产任何反物质的情况下完成一次现实。",
    checkRequirement: () => player.requirementChecks.reality.noAM,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
  },
  {
    id: 154,
    name: "我就是速度",
    get description() { return `在 ${formatInt(5)} 秒（游戏时间）以内完成一次现实。`; },
    checkRequirement: () => Time.thisReality.totalSeconds <= 5,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    get reward() { return `每次现实有 ${formatPercents(0.1)} 的几率获得 ${formatX(2)} 现实次数和复兴点数。`; },
    effect: 0.1
  },
  {
    id: 155,
    name: "成就 #15983",
    get description() { return `累计游玩 ${formatFloat(13.7, 1)} 十亿年。`; },
    checkRequirement: () => Time.totalTimePlayed.totalYears > 13.7e9,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `黑洞持续时间延长 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 156,
    name: "大学辍学生",
    description: "在不购买任何时间之理的情况下完成一次现实。",
    checkRequirement: () => player.requirementChecks.reality.noPurchasedTT,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    get reward() { return `自动生成的时间之理变为 ${formatX(2.5, 0, 1)}，外加一张免费的麦当劳™️优惠券。`; },
    effect: 2.5
  },
  {
    id: 157,
    name: "效果拔群！",
    get description() { return `获得一枚拥有 ${formatInt(4)} 条效果的符文。`; },
    checkRequirement: () => Glyphs.activeList.concat(Glyphs.inventoryList).map(
      glyph => getGlyphEffectsFromBitmask(glyph.effects, 0, 0)
        .filter(effect => effect.isGenerated).length
    ).max() >= 4,
    checkEvent: GAME_EVENT.GLYPHS_CHANGED
  },
  {
    id: 158,
    name: "老兄，你这是钻进黑洞里了吧？",
    description: "使两个黑洞均变为永久激活。",
    checkRequirement: () => BlackHole(1).isPermanent && BlackHole(2).isPermanent,
    checkEvent: GAME_EVENT.BLACK_HOLE_UPGRADE_BOUGHT,
    get reward() { return `黑洞威力提升 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 161,
    name: "小子，这你就错了",
    get description() { return `在时间膨胀状态下达到 ${formatPostBreak(DC.E1E8)} 反物质。`; },
    checkRequirement: () => Currency.antimatter.exponent >= 100000000 && player.dilation.active,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 162,
    name: "重装游戏再进群",
    description: "同时拥有全部时间研究。",
    checkRequirement: () => player.timestudy.studies.length >= 58,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 163,
    name: "小菜一碟！轻轻松松！",
    get description() {
      return `在当前现实中游戏时间不足 ${formatInt(1)} 秒的情况下，
      将全部永恒挑战各完成 ${formatInt(5)} 次。`;
    },
    checkRequirement: () => EternityChallenges.all.map(ec => ec.completions).min() >= 5 &&
      Time.thisReality.totalSeconds <= 1,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 164,
    name: "无限乘以二",
    get description() { return `累计达到 ${format(Decimal.NUMBER_MAX_VALUE, 1)} 次无限。`; },
    checkRequirement: () => Currency.infinitiesTotal.gte(Decimal.NUMBER_MAX_VALUE),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `无限次数获取变为 ×${formatInt(1024)}。`; },
    effect: 1024
  },
  {
    id: 165,
    name: "完美平衡",
    get description() { return `在所有符文等级权重完全相等的情况下，获得一枚 ${formatInt(5000)} 级符文。`; },
    checkRequirement: () => gainedGlyphLevel().actualLevel >= 5000 &&
      ["repl", "dt", "eternities"].every(
        i => player.celestials.effarig.glyphWeights[i] === player.celestials.effarig.glyphWeights.ep),
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    reward: "解锁符文等级因子的最优自动调整。"
  },
  {
    id: 166,
    name: "妙啊妙啊。",
    get description() { return `获得一枚等级恰好为 ${formatInt(6969)} 级的符文。`; },
    checkRequirement: () => gainedGlyphLevel().actualLevel === 6969,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    get reward() { return `符文等级 +${formatInt(69)}。`; },
    effect: 69
  },
  {
    id: 167,
    name: "声望层先生？抱歉，名单上没您",
    get description() { return `达到 ${format(Decimal.NUMBER_MAX_VALUE, 1, 0)} 现实机器。`; },
    checkRequirement: () => Currency.realityMachines.gte(Decimal.NUMBER_MAX_VALUE),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    reward: "基于当前现实机器数量，获得更多现实机器。",
    effect: () => Math.clampMin(1, Currency.realityMachines.value.log2()),
    formatEffect: value => `${formatX(value, 2, 2)}`
  },
  {
    id: 168,
    name: "哇哦，进度过半啦",
    get description() { return `使太阳神的天神记忆总等级达到 ${formatInt(50)} 级。`; },
    checkRequirement: () => Ra.totalPetLevel >= 50,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    get reward() { return `记忆获取增加 ${formatPercents(0.1)}。`; },
    effect: 1.1
  },
  {
    id: 171,
    name: "神明大喜",
    description: "将每种可献祭的符文各献祭至少一次。",
    checkRequirement: () => Object.values(player.reality.glyphs.sac).every(s => s > 0),
    checkEvent: GAME_EVENT.GLYPHS_CHANGED,
    get reward() { return `符文献祭效果变为 ${formatX(2)}。`; },
    effect: 2,
  },
  {
    id: 172,
    name: "现实漫游指南",
    get description() {
      return `在没有任何充能的无限升级、未装备任何符文且未购买任何三元研究的情况下，
      通过现实获得 ${format(Decimal.NUMBER_MAX_VALUE, 1)} 现实机器。`;
    },
    checkRequirement: () => MachineHandler.gainedRealityMachines.gte(Decimal.NUMBER_MAX_VALUE) &&
      player.celestials.ra.charged.size === 0 && Glyphs.activeWithoutCompanion.length === 0 &&
      player.requirementChecks.reality.noTriads,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
  },
  {
    id: 173,
    name: "此成就绝不存在 III",
    get description() { return `达到 ${formatPostBreak(DC.D9_99999E999, 5, 0)} 现实机器。`; },
    checkRequirement: () => player.reality.realityMachines.gte(DC.D9_99999E999),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 174,
    name: "你不是已经有两个这玩意了吗？",
    description: "获得一个奇点。",
    checkRequirement: () => true,
    checkEvent: GAME_EVENT.SINGULARITY_RESET_BEFORE
  },
  {
    id: 175,
    name: "首位反史学家",
    get description() { return `使所有符文炼金资源均达到 ${formatInt(Ra.alchemyResourceCap)}。`; },
    checkRequirement: () => AlchemyResources.all.every(x => x.amount >= Ra.alchemyResourceCap),
    checkEvent: GAME_EVENT.REALITY_RESET_AFTER,
    get reward() {
      return `“协同”可突破 ${formatPercents(1)} 上限，且“动量”增长速度变为 ${formatX(10)}。`;
    },
    effect: 10,
  },
  {
    id: 176,
    name: "老妈数到三了",
    description: "湮灭你的暗物质维度。",
  },
  {
    id: 177,
    name: "这一步走了一天神",
    description: "将全部奇点里程碑各完成至少一次。",
    checkRequirement: () => SingularityMilestones.all.every(x => x.completions > 0),
    checkEvent: GAME_EVENT.SINGULARITY_RESET_AFTER,
  },
  {
    id: 178,
    name: "毁灭世界者",
    get description() { return `拥有 ${formatInt(100000)} 个反物质星系。`; },
    checkRequirement: () => player.galaxies >= 100000,
    checkEvent: GAME_EVENT.GALAXY_RESET_AFTER,
    get reward() { return `所有星系增强 ${formatPercents(0.01)}。`; },
    effect: 1.01
  },
  {
    id: 181,
    displayId: 666,
    name: "反物质维度：毁灭永恒",
    description: "毁灭你的现实。",
    checkRequirement: () => Pelle.isDoomed,
    checkEvent: GAME_EVENT.REALITY_RESET_AFTER,
  },
  {
    id: 182,
    name: "再来一次",
    description: "永久重获全部反物质维度自动购买器。",
    checkRequirement: () => PelleUpgrade.antimatterDimAutobuyers1.canBeApplied &&
      PelleUpgrade.antimatterDimAutobuyers2.canBeApplied,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
  {
    id: 183,
    name: "毁灭既视感",
    description: "在被毁灭的现实中完成无限挑战 5。",
    checkRequirement: () => Pelle.isDoomed && InfinityChallenge(5).isCompleted,
    checkEvent: GAME_EVENT.INFINITY_CHALLENGE_COMPLETED,
    // Weirdly specific reward? Yes, its V's ST bonus because we forgot to disable it
    // when balancing Pelle and only realised too late.
    get reward() { return `所有反物质维度提升至 ${formatPow(1.0812403840463596, 0, 3)} 次方。`; },
    effect: 1.0812403840463596
  },
  {
    id: 184,
    name: "三振出局！",
    description: "遭遇第三次佩勒冲击。",
    checkRequirement: () => PelleStrikes.eternity.hasStrike,
    checkEvent: GAME_EVENT.PELLE_STRIKE_UNLOCKED
  },
  {
    id: 185,
    name: "八十七年前",
    description: "遭遇第四次佩勒冲击。",
    checkRequirement: () => PelleStrikes.ECs.hasStrike,
    checkEvent: GAME_EVENT.PELLE_STRIKE_UNLOCKED
  },
  {
    id: 186,
    displayId: 181,
    name: "病态执念",
    description: `在被毁灭的现实中购买时间研究 181。`,
  },
  {
    id: 187,
    name: "关于膨胀时间的那一集",
    description: "在被毁灭的现实中解锁时间膨胀。",
    checkRequirement: () => PelleStrikes.dilation.hasStrike,
    checkEvent: GAME_EVENT.PELLE_STRIKE_UNLOCKED,
    // We forgot to disable a singularity milestone while balancing Pelle; now it's disabled
    // and this upgrade has the same effect as it used to.
    get reward() {
      return `每次可重复购买的膨胀时间倍率升级的倍率
      额外乘以 ${formatX(1.35, 0, 2)}。`;
    },
    effect: 1.35
  },
  {
    id: 188,
    name: "终章",
    description: "通关游戏。",
    checkRequirement: () => GameEnd.endState > END_STATE_MARKERS.GAME_END && !GameEnd.removeAdditionalEnd,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER
  },
];
