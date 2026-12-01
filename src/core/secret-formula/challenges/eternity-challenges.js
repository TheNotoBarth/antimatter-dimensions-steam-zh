import { DC } from "../../constants";

const specialInfinityGlyphDisabledEffectText = () => (PelleRifts.chaos.milestones[1].canBeApplied
  ? "无限符文的佩勒专属效果同样被禁用。"
  : "");

export const eternityChallenges = [
  {
    id: 1,
    description: "禁用时间维度。",
    goal: DC.E1800,
    goalIncrease: DC.E200,
    reward: {
      description: "基于本次永恒消耗时间的时间维度加成",
      effect: completions =>
        Decimal.pow(Math.max(player.records.thisEternity.time / 10, 0.9), 0.3 + (completions * 0.05)),
      formatEffect: value => formatX(value, 2, 1)
    },
    // These will get notation-formatted and scrambled between for the final goal
    scrambleText: ["1e2600", "1e201600"],
  },
  {
    id: 2,
    description: "禁用无限维度。",
    goal: DC.E975,
    pelleGoal: DC.E1750,
    goalIncrease: DC.E175,
    reward: {
      description: "基于无限之力的第一无限维度加成",
      effect: completions => Currency.infinityPower.value.pow(1.5 / (700 - completions * 100)).clampMin(1),
      cap: DC.E100,
      formatEffect: value => formatX(value, 2, 1)
    }
  },
  {
    id: 3,
    description: "第五至第八反物质维度不产生任何产量。禁用维度献祭。",
    goal: DC.E600,
    pelleGoal: DC.E925,
    goalIncrease: DC.E75,
    reward: {
      description: () => `提高购买 ${formatInt(10)} 个反物质维度的倍率`,
      effect: completions => completions * 0.72,
      formatEffect: value => `+${format(value, 2, 2)}`
    }
  },
  {
    id: 4,
    description: `禁用所有无限次数加成与生成器。必须在指定无限次数内达成目标，否则挑战失败。`,
    goal: DC.E2750,
    goalIncrease: DC.E550,
    restriction: completions => Math.max(16 - 4 * completions, 0),
    checkRestriction: restriction => Currency.infinities.lte(restriction),
    formatRestriction: restriction => (restriction === 0
      ? "且不进行任何无限"
      : `且不超过 ${quantifyInt("次无限", restriction)}`),
    failedRestriction: "（无限次数过多，无法继续完成）",
    reward: {
      description: "基于未消耗无限点数的无限维度加成",
      effect: completions => Currency.infinityPoints.value.pow(0.003 + completions * 0.002),
      cap: DC.E200,
      formatEffect: value => formatX(value, 2, 1)
    }
  },
  {
    id: 5,
    description: () => `反物质星系价格增长立即开始（通常在 ${formatInt(100)} 个星系时开始）。维度提升价格增长大幅提高。`,
    goal: DC.E750,
    pelleGoal: DC.E1400,
    goalIncrease: DC.E400,
    reward: {
      description: "推迟遥远星系价格增长的起始点",
      effect: completions => completions * 5,
      formatEffect: value => `推迟 ${formatInt(value)} 个反物质星系`
    }
  },
  {
    id: 6,
    // The asterisk, if present, will get replaced with strings generated from the scramble text
    description: () => {
      if (Enslaved.isRunning) return "你*。提升最大复制器星系上限的成本大幅降低。";
      return "你无法通过常规方式获得反物质星系。提升最大复制器星系上限的成本大幅降低。";
    },
    goal: DC.E850,
    pelleGoal: DC.E1500,
    goalIncrease: DC.E250,
    reward: {
      description: "进一步降低反物质维度价格倍率的增长",
      effect: completions => completions * 0.2,
      formatEffect: value => {
        const total = Math.round(Player.dimensionMultDecrease + Effects.sum(EternityChallenge(6).reward)) - value;
        return `-${format(value, 2, 1)}（总计 ${formatX(total, 2, 1)}）`;
      }
    },
    scrambleText: ["无法通过常规方式获得反物质星系", "无㏰퐚过鸭规꟢方랜获ﻪﶓ反⁍质㮾星䂇"],
  },
  {
    id: 7,
    description:
      "第一时间维度生产第八无限维度，第一无限维度生产第七反物质维度。" +
      "计数频率同时直接作用于无限维度和时间维度。",
    goal: DC.E2000,
    pelleGoal: DC.E2700,
    goalIncrease: DC.E530,
    effect: () => TimeDimension(1).productionPerSecond,
    reward: {
      description: "第一时间维度生产第八无限维度",
      effect: completions => TimeDimension(1).productionPerSecond.pow(completions * 0.2).minus(1).clampMin(0),
      formatEffect: value => `${format(value, 2, 1)}/秒`
    }
  },
  {
    id: 8,
    description: () => `你只能升级无限维度 ${formatInt(50)} 次，升级复制器 ${formatInt(40)} 次。` +
      `禁用无限维度和复制器升级自动购买器。`,
    goal: DC.E1300,
    pelleGoal: DC.E2800,
    goalIncrease: DC.E900,
    reward: {
      description: "无限之力增强复制器星系",
      effect: completions => {
        const infinityPower = Math.log10(Currency.infinityPower.value.pLog10() + 1);
        return Math.max(0, Math.pow(infinityPower, 0.03 * completions) - 1);
      },
      formatEffect: value => formatPercents(value, 2)
    }
  },
  {
    id: 9,
    description: () => `你无法购买计数频率升级。无限之力改为以大幅削弱的效果加成时间维度。${specialInfinityGlyphDisabledEffectText()}`,
    goal: DC.E1750,
    pelleGoal: DC.E2900,
    goalIncrease: DC.E250,
    reward: {
      description: "基于时间碎片的无限维度加成",
      effect: completions => Currency.timeShards.value.pow(completions * 0.1).clampMin(1),
      cap: DC.E400,
      formatEffect: value => formatX(value, 2, 1)
    }
  },
  {
    id: 10,
    description: () => {
      let description = `禁用时间维度和无限维度。无限次数为反物质维度提供巨额加成（无限次数${formatPow(950)}）。${specialInfinityGlyphDisabledEffectText()}`;
      EternityChallenge(10).applyEffect(v => description += ` 当前：${formatX(v, 2, 1)}`);
      return description;
    },
    goal: DC.E3000,
    pelleGoal: DC.E3200,
    goalIncrease: DC.E300,
    effect: () => Decimal.pow(Currency.infinitiesTotal.value, 950).clampMin(1).pow(TimeStudy(31).effectOrDefault(1)),
    reward: {
      description: "基于无限次数的时间维度加成",
      effect: completions => {
        const mult = Currency.infinitiesTotal.value.times(2.783e-6).pow(0.4 + 0.1 * completions).clampMin(1);
        return mult.powEffectOf(TimeStudy(31));
      },
      formatEffect: value => {
        // Since TS31 is already accounted for in the effect prop, we need to "undo" it to display the base value here
        const mult = formatX(value, 2, 1);
        return TimeStudy(31).canBeApplied
          ? `${formatX(value.pow(1 / TimeStudy(31).effectValue), 2, 1)}（经 TS31 加成后：${mult}）`
          : mult;
      }
    }
  },
  {
    id: 11,
    description: () => `除无限之力和维度提升（对反物质维度）的加成外，禁用所有维度倍率与指数加成。${specialInfinityGlyphDisabledEffectText()}`,
    goal: DC.E450,
    pelleGoal: DC.E11200,
    goalIncrease: DC.E200,
    pelleGoalIncrease: DC.E1400,
    reward: {
      description: "进一步降低计数频率价格倍率的增长",
      effect: completions => completions * 0.07,
      formatEffect: value => {
        const total = Math.round(Player.tickSpeedMultDecrease + Effects.sum(EternityChallenge(11).reward)) - value;
        return `-${format(value, 2, 2)}（总计 ${formatX(total, 2, 2)}）`;
      }
    }
  },
  {
    id: 12,
    description: () => (PlayerProgress.realityUnlocked()
      ? `游戏运行速度减慢 ${formatInt(1000)} 倍；禁用所有其他游戏速度效果。必须在限定时间内达成目标，否则挑战失败。${specialInfinityGlyphDisabledEffectText()}`
      : `游戏运行速度减慢 ${formatInt(1000)} 倍。必须在限定时间内达成目标，否则挑战失败。`),
    goal: DC.E110000,
    pelleGoal: DC.E208000,
    goalIncrease: DC.E12000,
    restriction: completions => Math.max(10 - 2 * completions, 1) / 10,
    checkRestriction: restriction => Time.thisEternity.totalSeconds < restriction,
    formatRestriction: restriction => `且在 ${quantify("游戏内秒", restriction, 0, 1)}内。`,
    failedRestriction: "（速度过慢，无法继续完成）",
    reward: {
      description: "降低无限维度价格倍率",
      effect: completions => 1 - completions * 0.008,
      formatEffect: value => `x${formatPow(value, 3, 3)}`
    }
  }
];
