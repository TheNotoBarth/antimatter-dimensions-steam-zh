import { DC } from "../../constants";
import wordShift from "../../word-shift";

export const pelleStrikes = {
  infinity: {
    id: 1,
    requirementDescription: "达到无限",
    penaltyDescription: () => `反物质维度获得 ${formatPow(0.5, 1, 1)}`,
    rewardDescription: () => `解锁${wordShift.wordCycle(PelleRifts.vacuum.name)}，并获得永久的无限自动购买器`,
    rift: () => PelleRifts.vacuum
  },
  powerGalaxies: {
    id: 2,
    requirementDescription: "强化星系",
    penaltyDescription: () => `无限维度获得 ${formatPow(0.5, 1, 1)}`,
    rewardDescription: () => `解锁${wordShift.wordCycle(PelleRifts.decay.name)}`,
    rift: () => PelleRifts.decay
  },
  eternity: {
    id: 3,
    requirementDescription: "达到永恒",
    penaltyDescription: () => `复制器超过 ${format(DC.E2000)} 后速度进一步减缓`,
    rewardDescription: () => `解锁${wordShift.wordCycle(PelleRifts.chaos.name)}`,
    rift: () => PelleRifts.chaos
  },
  ECs: {
    id: 4,
    requirementDescription: () => `达到 ${formatInt(115)} 时间之理`,
    penaltyDescription: () => `在永恒挑战中，${wordShift.wordCycle(PelleRifts.vacuum.name)}的无限点数倍率效力仅为原来的 ${formatPercents(0.3)}，
      且上限为挑战目标的 ${formatPercents(0.15)}`,
    rewardDescription: () => `解锁${wordShift.wordCycle(PelleRifts.recursion.name)}`,
    rift: () => PelleRifts.recursion
  },
  dilation: {
    id: 5,
    requirementDescription: "开启时间膨胀",
    penaltyDescription: "时间膨胀永久激活",
    rewardDescription: () => `末日时保留时间膨胀研究，提升遗物获取量，并解锁${wordShift.wordCycle(PelleRifts.paradox.name)}`,
    rift: () => PelleRifts.paradox
  }
};
