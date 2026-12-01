import { DC } from "../../constants";

const rebuyable = props => {
  props.cost = () => props.initialCost * Math.pow(props.costMult, player.reality.imaginaryRebuyables[props.id]);
  const { effect } = props;
  if (props.isDecimal) props.effect = () => Decimal.pow(effect, player.reality.imaginaryRebuyables[props.id]);
  else props.effect = () => effect * player.reality.imaginaryRebuyables[props.id];
  if (!props.formatEffect) props.formatEffect = value => `+${format(value, 2, 2)}`;
  props.formatCost = value => format(value, 2, 0);
  return props;
};

export const imaginaryUpgrades = [
  rebuyable({
    name: "时间强化器",
    id: 1,
    initialCost: 3,
    costMult: 60,
    description: () => `时间增幅器倍率增加 +${format(0.15, 2, 2)}`,
    effect: 0.15
  }),
  rebuyable({
    name: "复制强化器",
    id: 2,
    initialCost: 4,
    costMult: 60,
    description: () => `复制增幅器倍率增加 +${format(0.15, 2, 2)}`,
    effect: 0.15
  }),
  rebuyable({
    name: "永恒强化器",
    id: 3,
    initialCost: 1,
    costMult: 40,
    description: () => `永恒增幅器倍率增加 +${format(0.4, 2, 2)}`,
    effect: 0.4
  }),
  rebuyable({
    name: "超光速强化器",
    id: 4,
    initialCost: 5,
    costMult: 80,
    description: () => `超光速增幅器倍率增加 +${format(0.15, 2, 2)}`,
    effect: 0.15
  }),
  rebuyable({
    name: "无界强化器",
    id: 5,
    initialCost: 1,
    costMult: 30,
    description: () => `无界增幅器倍率增加 +${format(0.6, 2, 2)}`,
    effect: 0.6
  }),
  rebuyable({
    name: "椭圆物质性",
    id: 6,
    initialCost: 1e4,
    costMult: 500,
    description: () => `将现实机器上限提升 ${formatX(1e100)}`,
    effect: 1e100,
    formatEffect: value => `${formatX(value)}`,
    isDecimal: true
  }),
  rebuyable({
    name: "符文保障",
    id: 7,
    initialCost: 2e5,
    costMult: 500,
    description: () => `将符文不稳定性起始等级推迟 ${formatInt(200)} 级`,
    effect: 200,
    formatEffect: value => `+${formatInt(value)} 级`
  }),
  rebuyable({
    name: "双曲无限边形",
    id: 8,
    initialCost: 1e7,
    costMult: 800,
    description: () => `将无限维度乘以 ${format("1e100000")}`,
    effect: DC.E100000,
    formatEffect: value => `${formatX(value)}`,
    isDecimal: true
  }),
  rebuyable({
    name: "宇宙纤维",
    id: 9,
    initialCost: 1e9,
    costMult: 1000,
    description: () => `提升星系强度`,
    effect: 0.03,
    formatEffect: value => `+${formatPercents(value)}`,
  }),
  rebuyable({
    name: "熵态凝聚",
    id: 10,
    initialCost: 8e9,
    costMult: 2000,
    description: () => `提升奇点获取量`,
    effect: 1,
    formatEffect: value => `${formatX(1 + value, 2)}`
  }),
  {
    name: "干涉之疑",
    id: 11,
    cost: 5e7,
    requirement: () => `累计获得 ${format(1e90)} 遗迹碎片
      （当前拥有 ${format(player.celestials.effarig.relicShards, 2)}）`,
    hasFailed: () => false,
    checkRequirement: () => player.celestials.effarig.relicShards >= 1e90,
    checkEvent: GAME_EVENT.REALITY_RESET_AFTER,
    description: "基于总反物质量提升时间维度指数",
    effect: () => 1 + Math.log10(player.records.totalAntimatter.log10()) / 100,
    formatEffect: value => `${formatPow(value, 0, 4)}`,
    isDisabledInDoomed: true
  },
  {
    name: "幻象之果",
    id: 12,
    cost: 5e7,
    requirement: () => `在单一符文等级因素权重为 ${formatInt(100)} 的情况下制造一个
    ${formatInt(9000)} 级符文`,
    hasFailed: () => false,
    checkRequirement: () => Object.values(player.celestials.effarig.glyphWeights).some(w => w === 100) &&
      gainedGlyphLevel().actualLevel >= 9000,
    checkEvent: GAME_EVENT.REALITY_RESET_BEFORE,
    description: "基于可重复购买的虚幻升级数量获得免费维度提升",
    effect: () => 2e4 * ImaginaryUpgrades.totalRebuyables,
    formatEffect: value => `${format(value, 1)}`,
    isDisabledInDoomed: true
  },
  {
    name: "信息瞬逝",
    id: 13,
    cost: 5e7,
    requirement: () => `在无名氏的现实中达到 ${format(Number.MAX_VALUE, 2)} 预计现实机器`,
    hasFailed: () => !Enslaved.isRunning,
    // This is for consistency with the UI, which displays an amplified "projected RM" value on the reality button
    checkRequirement: () => Enslaved.isRunning &&
      MachineHandler.uncappedRM.times(simulatedRealityCount(false) + 1).gte(Number.MAX_VALUE),
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: "基于已购买的虚幻升级数量提升虚幻机器上限",
    effect: () => 1 + ImaginaryUpgrades.totalRebuyables / 20 + ImaginaryUpgrades.totalSinglePurchase / 2,
    formatEffect: value => `${formatX(value, 2, 1)}`,
    isDisabledInDoomed: true
  },
  {
    name: "入侵追忆",
    id: 14,
    cost: 3.5e8,
    formatCost: x => format(x, 1),
    requirement: () => `在永恒挑战 5 中达到 ${format("1e75000000000")} / 秒的计数频率`,
    hasFailed: () => false,
    checkRequirement: () => EternityChallenge(5).isRunning && Tickspeed.perSecond.exponent >= 7.5e10,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: () => `将所有维度的单次购买倍率提升至 ${formatPow(1.5, 0, 1)} 次方`,
    effect: 1.5,
    isDisabledInDoomed: true
  },
  {
    name: "理想虚构",
    id: 15,
    cost: 1e9,
    requirement: () => `在从未拥有过任何第一无限维度的情况下达到
      ${format("1e1500000000000")} 反物质`,
    hasFailed: () => player.requirementChecks.reality.maxID1.gt(0),
    checkRequirement: () => player.requirementChecks.reality.maxID1.eq(0) && player.antimatter.exponent >= 1.5e12,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    canLock: true,
    // This upgrade lock acts in multiple different conditions, but isn't 100% foolproof and also blocks a few edge
    // cases which technically should be allowed but would be hard to communicate in-game. Forbidden actions are:
    // - Purchasing any ID (edge case: this is acceptable for ID2-8 inside EC2 or EC10)
    // - Purchasing any TD with any amount of EC7 completions (edge case: acceptable within EC1 or EC10)
    // - Entering EC7 with any amount of purchased TD
    description: () => `${
      Pelle.isDoomed ? "解锁" : "将反物质维度转化为连续统并解锁"
    }维度之神——莱特拉`,
  },
  {
    name: "无质量动量",
    id: 16,
    cost: 3.5e9,
    formatCost: x => format(x, 1),
    requirement: () => `在 ${formatInt(30)} 秒内瓦解莱特拉的现实两次`,
    hasFailed: () => false,
    checkRequirement: () => Laitela.maxAllowedDimension <= 6,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: "解锁第二暗物质维度",
  },
  {
    name: "手性振荡",
    id: 17,
    cost: 6e9,
    requirement: () => `单次自动凝聚至少 ${formatInt(20)} 个奇点`,
    hasFailed: () => false,
    checkRequirement: () => Singularity.singularitiesGained >= 20 &&
      Currency.darkEnergy.gte(Singularity.cap * SingularityMilestone.autoCondense.effectOrDefault(Infinity)),
    checkEvent: GAME_EVENT.SINGULARITY_RESET_BEFORE,
    description: "解锁第三暗物质维度",
  },
  {
    name: "维度对称",
    id: 18,
    cost: 1.5e10,
    formatCost: x => format(x, 1),
    requirement: () => `总计拥有 ${formatInt(80000)} 个星系`,
    hasFailed: () => false,
    checkRequirement: () => Replicanti.galaxies.total + player.galaxies +
      player.dilation.totalTachyonGalaxies >= 80000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: "解锁第四暗物质维度",
  },
  {
    name: "确定性辐射",
    id: 19,
    cost: 2.8e10,
    formatCost: x => format(x, 1),
    requirement: () => `在本次现实中从未拥有超过 ${formatInt(8)} 项时间研究的情况下，
      达到 ${formatInt(3.85e6)} 计数频率连续统`,
    hasFailed: () => player.requirementChecks.reality.maxStudies > 8,
    checkRequirement: () => player.requirementChecks.reality.maxStudies <= 8 &&
      Tickspeed.continuumValue >= 3.85e6,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    canLock: true,
    lockEvent: () => `购买超过 ${formatInt(8)} 项时间研究`,
    description: "解锁暗物质湮灭"
  },
  {
    name: "真空加速",
    id: 20,
    cost: 3e12,
    requirement: () => `连续统增益达到至少 ${formatPercents(1)}`,
    hasFailed: () => false,
    checkRequirement: () => Laitela.matterExtraPurchaseFactor >= 2,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: () => `解锁可重复购买虚幻升级的自动购买器，且虚幻机器生成速度提升
      ${formatInt(10)} 倍`,
    effect: 10,
    isDisabledInDoomed: true
  },
  {
    name: "存在消除",
    id: 21,
    cost: 1e13,
    requirement: () => `在整个现实中全程禁用连续统的情况下达到 ${format("1e7400000000000")} 反物质`,
    hasFailed: () => !player.requirementChecks.reality.noContinuum,
    checkRequirement: () => player.requirementChecks.reality.noContinuum &&
      Currency.antimatter.value.log10() >= 7.4e12,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    canLock: true,
    lockEvent: "启用连续统",
    description: "基于虚幻机器数量提升湮灭倍率获取",
    effect: () => Math.clampMin(Math.pow(Math.log10(Currency.imaginaryMachines.value) - 10, 3), 1),
    formatEffect: value => `${formatX(value, 2, 1)}`,
    isDisabledInDoomed: true
  },
  {
    name: "彻底终结",
    id: 22,
    cost: 1.5e14,
    formatCost: x => format(x, 1),
    requirement: () => `在装备至少 ${formatInt(4)} 个诅咒符文的情况下，
      在鹿颈长的现实中达到 ${format("1e150000000000")} 反物质`,
    // Note: 4 cursed glyphs is -12 glyph count, but equipping a positive glyph in the last slot is allowed
    hasFailed: () => !Effarig.isRunning || player.requirementChecks.reality.maxGlyphs > -10,
    checkRequirement: () => Effarig.isRunning && player.requirementChecks.reality.maxGlyphs < -10 &&
      Currency.antimatter.value.exponent >= 1.5e11,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: () => `所有符文献祭总量提升至 ${format(1e100)}`,
    effect: 1e100,
    isDisabledInDoomed: true
  },
  {
    name: "平面净化",
    id: 23,
    cost: 6e14,
    requirement: () => `在装备至多 ${formatInt(0)} 个符文的情况下，
      在太阳神的现实中达到 ${formatInt(20000)} 符文等级`,
    hasFailed: () => !Ra.isRunning || player.requirementChecks.reality.maxGlyphs > 0,
    checkRequirement: () => Ra.isRunning && player.requirementChecks.reality.maxGlyphs <= 0 &&
      gainedGlyphLevel().actualLevel >= 20000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    description: "基于超立方体数量提升免费维度提升数量",
    effect: () => Math.floor(0.25 * Math.pow(Tesseracts.effectiveCount, 2)),
    formatEffect: value => `${formatX(value)}`,
    isDisabledInDoomed: true
  },
  {
    name: "绝对废止",
    id: 24,
    cost: 6e14,
    // We unfortunately don't have the UI space to be more descriptive on this button without causing text overflow,
    // so hopefully the additional modals (from the upgrade lock) will mostly communicate the idea that this is under
    // the same conditions as hard V's Post-destination
    requirement: () => `在黑洞完全反转的情况下，
      在太阳神的现实中拥有 ${formatInt(13000)} 个反物质星系`,
    hasFailed: () => !Ra.isRunning || player.requirementChecks.reality.slowestBH > 1e-300,
    checkRequirement: () => Ra.isRunning && player.requirementChecks.reality.slowestBH <= 1e-300 &&
      player.galaxies >= 13000,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    canLock: true,
    // Three locking events: uninvert, discharge, and entering (but not auto-completing) EC12
    description: "基于奇点数量提升免费维度提升强度",
    effect: () => Decimal.pow(player.celestials.laitela.singularities, 300),
    formatEffect: value => `${formatX(value, 2, 1)}`,
    isDisabledInDoomed: true
  },
  {
    name: "无所不在的湮灭",
    id: 25,
    cost: 1.6e15,
    formatCost: x => format(x, 1),
    requirement: () => `在所有维度均被禁用且至少有 ${formatInt(4)} 个空符文槽位的情况下，
      在莱特拉的现实中到达现实`,
    hasFailed: () => !Laitela.isRunning || Laitela.maxAllowedDimension !== 0 ||
      Glyphs.activeWithoutCompanion.length > 1,
    checkRequirement: () => Laitela.isRunning && Laitela.maxAllowedDimension === 0 &&
      Glyphs.activeWithoutCompanion.length <= 1 && TimeStudy.reality.isBought,
    checkEvent: GAME_EVENT.GAME_TICK_AFTER,
    canLock: true,
    lockEvent: "再装备一个非同伴符文",
    description: "解锁反物质之神——佩勒",
  },
];
