import { DC } from "../constants";

export const catchupResources = [
  {
    name: "反物质维度",
    id: 0,
    requiredStage: PROGRESS_STAGE.PRE_INFINITY,
    description: "每个反物质维度都会持续生产下一阶的反物质维度，而最低阶的反物质维度则生产反物质。"
  },
  {
    name: "计数频率升级",
    id: 1,
    openH2pEntry: "计数频率",
    requiredStage: PROGRESS_STAGE.PRE_INFINITY,
    description: "计数频率升级能让反物质维度像时间流逝得更快一样，加速生产其他反物质维度或反物质。"
  },
  {
    name: "自动购买器",
    id: 2,
    requiredStage: PROGRESS_STAGE.PRE_INFINITY,
    description: "自动购买器是游戏内置的自动化功能，能够在资源足够时自动为你购买反物质维度相关升级。"
  },
  {
    name: "维度提升",
    id: 3,
    requiredStage: PROGRESS_STAGE.PRE_INFINITY,
    description: "当你拥有一定数量的当前最高阶反物质维度时，可以通过重置所有反物质维度和计数频率来获得维度提升，从而为反物质维度提供倍率加成。"
  },
  {
    name: "反物质星系",
    id: 4,
    requiredStage: PROGRESS_STAGE.PRE_INFINITY,
    description: "可以通过重置反物质维度和维度提升来获得反物质星系，它会以复利方式显著增强计数频率升级的效果。"
  },
  {
    name: "无限",
    id: 5,
    requiredStage: PROGRESS_STAGE.EARLY_INFINITY,
    description: () => `无限是第一个主要重置层级。当反物质达到 ${format(Number.MAX_VALUE, 2)} 时，你可以重置此前的所有进度，以解锁全新内容与资源。`
  },
  {
    name: "无限点数",
    id: 6,
    openH2pEntry: "无限",
    requiredStage: PROGRESS_STAGE.EARLY_INFINITY,
    description: "无限点数是完成首次无限后的核心资源，可用于购买在无限重置后依然保留的各种功能与升级。"
  },
  {
    name: "普通挑战",
    id: 7,
    openH2pEntry: "普通挑战",
    requiredStage: PROGRESS_STAGE.EARLY_INFINITY,
    description: () => `挑战要求你在更苛刻的限制条件下达到 ${format(Number.MAX_VALUE, 2)} 反物质。完成挑战可以升级你的自动购买器。`
  },
  {
    name: "打破无限",
    id: 8,
    requiredStage: PROGRESS_STAGE.BREAK_INFINITY,
    description: () => `将大坍缩自动购买器升级至满级后，你可以突破 ${format(Number.MAX_VALUE, 2)} 反物质的上限，并随着反物质数量的增长获得更多无限点数。`
  },
  {
    name: "无限维度",
    id: 9,
    requiredStage: PROGRESS_STAGE.BREAK_INFINITY,
    description: "无限维度与反物质维度一样逐阶生产。最低阶的无限维度会生产无限之力，为所有反物质维度提供巨额倍率加成。"
  },
  {
    name: "无限挑战",
    id: 10,
    requiredStage: PROGRESS_STAGE.BREAK_INFINITY,
    description: () => `无限挑战是目标反物质高于 ${format(Number.MAX_VALUE, 2)} 的全新挑战，完成后可获得升级与产量加成奖励。`
  },
  {
    name: "复制器",
    id: 11,
    requiredStage: PROGRESS_STAGE.REPLICANTI,
    description: () => `复制器是一种会随时间自我增殖的资源，可为所有无限维度提供倍率加成。` +
      `当复制器达到 ${format(Number.MAX_VALUE, 2)} 时，可将其重置为 ${formatInt(1)} 以换取一个不增加反物质星系价格的额外星系。复制器也会在每次无限后重置。`
  },
  {
    name: "永恒",
    id: 12,
    requiredStage: PROGRESS_STAGE.EARLY_ETERNITY,
    description: () => `永恒是第二个主要重置层级。当无限点数达到 ${format(Number.MAX_VALUE, 2)} 时，你可以重置此前的所有进度，解锁全新的内容与资源。`
  },
  {
    name: "永恒点数",
    id: 13,
    openH2pEntry: "永恒",
    requiredStage: PROGRESS_STAGE.EARLY_ETERNITY,
    description: "永恒点数是完成首次永恒后的核心资源，其获取量取决于完成永恒时你拥有的无限点数。"
  },
  {
    name: "时间研究",
    id: 14,
    requiredStage: PROGRESS_STAGE.EARLY_ETERNITY,
    description: "时间研究是一套类似技能树的升级系统，每次永恒后都可以无损重新分配。研究树的某些分支存在互斥限制，无法同时选择特定研究。"
  },
  {
    name: "永恒里程碑",
    id: 15,
    requiredStage: PROGRESS_STAGE.EARLY_ETERNITY,
    description: "永恒里程碑是一系列内置的自动化与便捷功能，只需累计完成更多次永恒即可解锁，无需消耗任何资源。"
  },
  {
    name: "时间维度",
    id: 16,
    requiredStage: PROGRESS_STAGE.EARLY_ETERNITY,
    description: "时间维度同样以逐阶方式生产，其中最低阶生产时间碎片。时间碎片会给予你额外的计数频率升级，且不会增加反物质购买计数频率升级的价格。"
  },
  {
    name: "永恒挑战",
    id: 17,
    requiredStage: PROGRESS_STAGE.ETERNITY_CHALLENGES,
    description: "永恒挑战是附带特殊规则的永恒，需要达到指定的无限点数目标方可完成。每个挑战最多可完成五次，难度逐次递增，同时提供越来越强力的奖励。"
  },
  {
    name: "时间膨胀",
    id: 18,
    requiredStage: PROGRESS_STAGE.EARLY_DILATION,
    description: () => "时间膨胀是一种特殊永恒，其中计数频率与所有维度倍率都会被大幅削弱。完成膨胀状态下的永恒可获得超光速粒子。"
  },
  {
    name: "超光速粒子",
    id: 19,
    openH2pEntry: "时间膨胀",
    requiredStage: PROGRESS_STAGE.EARLY_DILATION,
    description: () => "超光速粒子无法通过反复刷取获得，你必须在时间膨胀下的永恒中达到更高的反物质记录才能增加其数量。超光速粒子会持续生产膨胀时间。"
  },
  {
    name: "现实",
    id: 20,
    requiredStage: PROGRESS_STAGE.EARLY_REALITY,
    description: () => `现实是第三个也是最后一个主要重置层级。当永恒点数达到 ${format(DC.E4000)} 时，你可以选择重置此前的所有进度，以解锁全新内容并获取新资源。`
  },
  {
    name: "现实机器",
    id: 21,
    openH2pEntry: "现实",
    requiredStage: PROGRESS_STAGE.EARLY_REALITY,
    description: "现实机器是完成首次现实后的核心资源，其获取量取决于完成现实时的永恒点数。"
  },
  {
    name: "复兴",
    id: 22,
    requiredStage: PROGRESS_STAGE.EARLY_REALITY,
    description: "复兴是类似永恒里程碑的可解锁功能，主要提供便捷性与自动化增强。每次完成现实都会获得复兴点数，用于购买复兴。"
  },
  {
    name: "符文",
    id: 23,
    requiredStage: PROGRESS_STAGE.EARLY_REALITY,
    description: "符文是可装备的强化道具，只能在两次现实之间卸下。每次完成现实，你都可以从多个新生成的随机符文中选择其一；可选符文的平均品质取决于你在该次现实中多项资源的最高记录。"
  },
  {
    name: "自动机",
    id: 24,
    openH2pEntry: "自动机概述",
    requiredStage: PROGRESS_STAGE.EARLY_REALITY,
    description: "自动机是游戏内置的脚本自动化系统，配合足够的升级与复兴后，最终可以让你全自动完成现实。"
  },
  {
    name: "黑洞",
    id: 25,
    requiredStage: PROGRESS_STAGE.EARLY_REALITY,
    description: "黑洞会以周期性循环的方式加速整个游戏的运行。它对截至目前的所有游戏内容都会生效，效果等同于保持游戏开启相应倍数的时长。"
  },
  {
    name: "特蕾莎",
    id: 26,
    requiredStage: PROGRESS_STAGE.TERESA,
    description: "特蕾莎是第一位天神，拥有难度更高的专属现实，并根据完成进度大幅增强符文献祭效果。其解锁的升级侧重于更方便地测试与自动化现实。"
  },
  {
    name: "鹿颈长",
    id: 27,
    requiredStage: PROGRESS_STAGE.EFFARIG,
    description: "鹿颈长是第二位天神，其现实会限制你的符文并施加递增的削弱效果，但每抵达一个新的重置层级都会给予奖励。其解锁的升级使用名为“遗迹碎片”的新资源购买，侧重于自动选择与筛选大量获取的符文。"
  },
  {
    name: "无名氏",
    id: 28,
    openH2pEntry: "无名氏",
    requiredStage: PROGRESS_STAGE.ENSLAVED,
    description: "无名氏是第三位天神，其现实拥有一长串极其严苛的削弱，但成功突破后将解锁超立方体。无名氏还会改造你的黑洞，使其能够储存时间。"
  },
  {
    name: "储存时间",
    id: 29,
    openH2pEntry: "无名氏",
    requiredStage: PROGRESS_STAGE.ENSLAVED,
    description: "你的黑洞可以通过两种方式储存时间。为黑洞充能可以暂存加速后的游戏时间，并在之后一次性释放以实现瞬间推进；储存现实时间则可利用真实时间来模拟多次现实（按倍增后的收益结算该次现实的资源），或替代离线进度。"
  },
  {
    name: "超立方体",
    id: 30,
    requiredStage: PROGRESS_STAGE.ENSLAVED,
    description: "无限维度无法无限购买，除第八无限维度外，其余维度都有购买次数的硬性上限。每个超立方体都会永久大幅提高这一上限。"
  },
  {
    name: "薇",
    id: 31,
    requiredStage: PROGRESS_STAGE.V,
    description: "薇是第四位天神，其现实与特蕾莎的现实类似，但只在达到特定资源里程碑时给予奖励。薇会提供名为“空间定理”的新资源，让你无需遵循分支限制即可购买额外的时间研究。"
  },
  {
    name: "太阳神",
    id: 32,
    requiredStage: PROGRESS_STAGE.RA,
    description: "太阳神是第五位天神，其专属现实会根据你在其中的各项资源总量生成“记忆碎片”。太阳神侧重于强化前四位天神的既有升级与主题机制，并补全最后一批自动化与便捷功能。"
  },
  {
    name: "记忆",
    id: 33,
    openH2pEntry: "太阳神",
    requiredStage: PROGRESS_STAGE.RA,
    description: "太阳神掌控着前四位天神，并根据记忆碎片数量随时间生产记忆。这些记忆可用于提升前四位天神的等级，在达到特定等级时解锁强力升级。"
  },
  {
    name: "充能无限升级",
    id: 34,
    openH2pEntry: "太阳神",
    requiredStage: PROGRESS_STAGE.RA,
    description: "特蕾莎的记忆允许你为无限升级充能，在保持类似机制的前提下大幅强化其效果。已充能的升级只能在两次现实之间更改。"
  },
  {
    name: "符文炼金",
    id: 35,
    requiredStage: PROGRESS_STAGE.RA,
    description: "鹿颈长的记忆解锁了符文炼金，它采用改进版的符文献祭机制来提供众多增益。通过提炼符文获得的资源需要彼此组合发生炼金反应，才能将其效果升至满级。"
  },
  {
    name: "扩增黑洞",
    id: 36,
    openH2pEntry: "太阳神",
    requiredStage: PROGRESS_STAGE.RA,
    description: "无名氏的记忆会扩增黑洞充能效率，使储存的游戏时间大于实际流逝的游戏时间。此外，释放储存时间现在也可以重复且自动进行。"
  },
  {
    name: "困难薇成就",
    id: 37,
    openH2pEntry: "太阳神",
    requiredStage: PROGRESS_STAGE.RA,
    description: "薇的记忆解锁了原版薇现实的强化模式，包含更加严苛的目标以及一套名为“三元研究”的全新时间研究。"
  },
  {
    name: "虚幻机器",
    id: 38,
    requiredStage: PROGRESS_STAGE.IMAGINARY_MACHINES,
    description: () => `虚幻机器是在现实机器达到 ${format(DC.E1000)} 后解锁的新资源。它会随时间被动生成，其上限取决于你在历史最远的一次现实中本可获得的现实机器数量。`
  },
  {
    name: "莱特拉",
    id: 39,
    requiredStage: PROGRESS_STAGE.LAITELA,
    description: "莱特拉是第六位天神，其现实具有独特的完成条件，并根据你的完成速度提供递进奖励。莱特拉解锁的新机制主要围绕名为“暗物质”的资源展开。"
  },
  {
    name: "连续统",
    id: 40,
    requiredStage: PROGRESS_STAGE.LAITELA,
    description: "连续统是一种全新的生产模式，能够让你的反物质维度以仿佛购买了小数级升级的方式进行生产，而无需实际执行购买操作。"
  },
  {
    name: "暗物质维度",
    id: 41,
    openH2pEntry: "莱特拉",
    requiredStage: PROGRESS_STAGE.LAITELA,
    description: "暗物质维度同样逐阶生产，但采用按间隔触发的机制，而非连续产出。最低阶暗物质维度生产暗物质，而所有阶暗物质维度都会生产暗能量。"
  },
  {
    name: "维度重置机制",
    id: 42,
    openH2pEntry: "莱特拉",
    requiredStage: PROGRESS_STAGE.LAITELA,
    description: "暗物质维度有两种重置方式。湮灭会重置所有暗物质维度，换取对全部暗物质维度的永久倍率加成；飞升则提高单个维度的产量，同时重置该维度的间隔。"
  },
  {
    name: "奇点",
    id: 43,
    requiredStage: PROGRESS_STAGE.LAITELA,
    description: "暗能量可用于凝聚奇点，并根据奇点总数提供各种加成。凝聚奇点时，超出凝聚阈值的多余暗能量会被浪费。"
  },
  {
    name: "佩勒",
    id: 44,
    requiredStage: PROGRESS_STAGE.PELLE,
    description: "佩勒是第七位也是最后一位天神，会永久毁灭你的存档世界，将你投入一个极其艰难且无法逃离的特殊现实。"
  },
  {
    name: "末日",
    id: 45,
    openH2pEntry: "佩勒",
    requiredStage: PROGRESS_STAGE.PELLE,
    description: "末日是佩勒专属的重置方式，可随时触发。它会将进度重置回被毁灭的现实起点，同时给予可生产现实碎片的遗物。"
  },
  {
    name: "佩勒冲击与裂痕",
    id: 46,
    openH2pEntry: "佩勒冲击",
    requiredStage: PROGRESS_STAGE.PELLE,
    description: "在佩勒的现实中达到特定进度里程碑时，会触发佩勒冲击，永久对被毁灭的现实施加新的削弱。每次冲击都会伴随一道裂痕，让你能够消耗特定资源以换取加成。这些裂痕在末日重置后依然永久解锁。"
  },
];
