export const eternityMilestones = {
  autobuyerIPMult: {
    eternities: 1,
    reward: "解锁无限点数倍率自动购买器",
    pelleUseless: true
  },
  keepAutobuyers: {
    eternities: 2,
    reward: "永恒开始时自动完成所有普通挑战、拥有所有普通自动购买器，并已打破无限"
  },
  autobuyerReplicantiGalaxy: {
    eternities: 3,
    reward: "解锁复制器星系自动购买器"
  },
  keepInfinityUpgrades: {
    eternities: 4,
    reward: "永恒开始时保留所有无限升级",
    givenByPelle: () => PelleUpgrade.keepInfinityUpgrades.isBought,
    pelleUseless: true
  },
  bigCrunchModes: {
    eternities: 5,
    reward: "解锁更多大坍缩自动购买器选项"
  },
  autoEP: {
    eternities: 6,
    reward: () => {
      const EPmin = getOfflineEPGain(TimeSpan.fromMinutes(1).totalMilliseconds);
      const em200 = getEternitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        EternityMilestone.autoEternities.isReached).gt(0);
      const em1000 = getInfinitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        EternityMilestone.autoInfinities.isReached).gt(0);
      if (!player.options.offlineProgress) return "此里程碑原本提供离线永恒点数产出，但离线进度当前已禁用";
      const effectText = (em200 || em1000) ? "未生效" : `当前 ${format(EPmin, 2, 2)} EP/分钟`;
      return `离线时，获得过往永恒中最高每分钟永恒点数的 ${formatPercents(0.25)}（${effectText}）`;
    },
    activeCondition: () => (player.options.offlineProgress
      ? `只要另外两个离线里程碑（${formatInt(200)} 次或 ${formatInt(1000)} 次）均未生效即激活`
      : ""),
  },
  autoIC: {
    eternities: 7,
    reward: `解锁无限挑战后立即自动完成，并保留维度献祭自动购买器`,
    pelleUseless: true
  },
  keepBreakUpgrades: {
    eternities: 8,
    reward: "永恒开始时保留所有打破无限升级",
    givenByPelle: () => PelleUpgrade.keepBreakInfinityUpgrades.isBought,
    pelleUseless: true
  },
  autobuyMaxGalaxies: {
    eternities: 9,
    reward: "解锁反物质星系自动购买器的“购买最大”模式"
  },
  unlockReplicanti: {
    eternities: 10,
    reward: "初始即解锁复制器",
    givenByPelle: () => PelleUpgrade.replicantiStayUnlocked.isBought,
    pelleUseless: true
  },
  autobuyerID1: {
    eternities: 11,
    reward: "解锁第一无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID2: {
    eternities: 12,
    reward: "解锁第二无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID3: {
    eternities: 13,
    reward: "解锁第三无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID4: {
    eternities: 14,
    reward: "解锁第四无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID5: {
    eternities: 15,
    reward: "解锁第五无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID6: {
    eternities: 16,
    reward: "解锁第六无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID7: {
    eternities: 17,
    reward: "解锁第七无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerID8: {
    eternities: 18,
    reward: "解锁第八无限维度自动购买器",
    givenByPelle: () => PelleUpgrade.IDAutobuyers.isBought,
    pelleUseless: true
  },
  autoUnlockID: {
    eternities: 25,
    reward: "达到条件时自动解锁无限维度"
  },
  unlockAllND: {
    eternities: 30,
    reward: "初始即可购买所有反物质维度"
  },
  replicantiNoReset: {
    eternities: 40,
    reward: `复制器星系不再重置反物质、反物质维度、计数频率、维度献祭或维度提升`,
    pelleUseless: true
  },
  autobuyerReplicantiChance: {
    eternities: 50,
    reward: "解锁复制器概率升级自动购买器",
    givenByPelle: () => PelleUpgrade.replicantiAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerReplicantiInterval: {
    eternities: 60,
    reward: "解锁复制器间隔升级自动购买器",
    givenByPelle: () => PelleUpgrade.replicantiAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerReplicantiMaxGalaxies: {
    eternities: 80,
    reward: "解锁最大复制器星系升级自动购买器",
    givenByPelle: () => PelleUpgrade.replicantiAutobuyers.isBought,
    pelleUseless: true
  },
  autobuyerEternity: {
    eternities: 100,
    reward: "解锁永恒自动购买器"
  },
  autoEternities: {
    eternities: 200,
    reward: () => {
      if (!player.options.offlineProgress) return "此里程碑原本提供离线永恒次数产出，但离线进度当前已禁用";
      const eternities = getEternitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        player.eternities.gte(200));
      // As far as I can tell, using templates here as Codefactor wants would lead to nested templates,
      // which seems messy to say the least.
      const realTime = PlayerProgress.seenAlteredSpeed() ? "现实时间" : "";
      // eslint-disable-next-line prefer-template
      return `离线时，以最快${realTime}永恒速率的 ${formatPercents(0.5)} 获得永恒次数` +
        (eternities.gt(0) ? `（当前 ${format(eternities, 2, 2)}/小时）` : "（未生效）");
    },
    activeCondition: () => (player.options.offlineProgress
      ? `必须位于所有挑战和时间膨胀之外，且永恒自动购买器需设为在 0 EP 时永恒。` +
        `此里程碑的效果上限为 ${formatInt(33)} 毫秒。`
      : ""),
      pelleUseless: true
  },
  autoInfinities: {
    eternities: 1000,
    reward: () => {
      if (!player.options.offlineProgress) return "此里程碑原本提供离线无限次数产出，但离线进度当前已禁用";
      const infinities = getInfinitiedMilestoneReward(TimeSpan.fromHours(1).totalMilliseconds,
        player.eternities.gte(1000));
      // eslint-disable-next-line prefer-template
      return `离线时，获得本次永恒中最高每小时无限次数的 ${formatPercents(0.5)}` +
        (infinities.gt(0) ? `（当前 ${format(infinities, 2, 2)}/小时）` : "（未生效）");
    },
    activeCondition: () => (player.options.offlineProgress
      ? `必须位于普通挑战、无限挑战以及 EC4 和 EC12 之外，` +
        `大坍缩自动购买器需开启并设为时间模式且不超过 ${formatInt(5)} 秒，` +
        `同时永恒自动购买器必须关闭。`
      : ""),
      pelleUseless: true
  }
};
