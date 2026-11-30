import { Effarig } from "./effarig";
import { Enslaved } from "./enslaved";
import { Laitela } from "./laitela/laitela";
import { Pelle } from "./pelle/pelle";
import { Ra } from "./ra/ra";
import { Teresa } from "./teresa";
import { V } from "./V";

export const Celestials = {
  teresa: Teresa,
  effarig: Effarig,
  enslaved: Enslaved,
  v: V,
  ra: Ra,
  laitela: Laitela,
  pelle: Pelle
};

GameDatabase.celestials.descriptions = [
  {
    name: "特蕾莎",
    effects() {
      return `禁用符文的时间之理生成效果。
      无限点数和永恒点数的获取大幅降低（x^${format(0.55, 2, 2)}）。`;
    },
  },
  {
    name: "鹿颈长",
    effects() {
      return `所有维度倍率、游戏速度和计数频率均像处于时间膨胀中一样大幅降低。
      无限之力会减轻产能和游戏速度惩罚，时间碎片会减轻计数频率惩罚。
      符文等级暂时限制在 ${formatInt(Effarig.glyphLevelCap)}，稀有度不受影响。`;
    },
    description() {
      return `首次完成鹿颈长的现实中的某一阶段后，你将退出该现实。`;
    }
  },
  {
    name: "无名氏",
    effects() {
      return `符文等级至少提升至 ${formatInt(5000)}。
      无限维度、时间维度与第八反物质维度各自限购 ${formatInt(1)} 次。
      反物质维度倍率始终处于膨胀状态（相关符文效果仍仅在实际时间膨胀中生效）。
      时间研究 192（移除复制器上限）被锁定。
      黑洞被禁用。
      超光速粒子与膨胀时间的获取大幅降低。
      禁用时间膨胀符文的时间之理生成效果。
      部分挑战的目标提高。
      释放储存的游戏时间时效果大幅削弱（指数^${format(0.55, 2, 2)}）。`;
    }
  },
  {
    name: "薇",
    effects() {
      const vEffect = `所有维度倍率、永恒点数获取、无限点数获取以及每秒膨胀时间获取均取平方根。
      复制器间隔取平方。`;
      const vEffectAdditional = `
      禁用增幅秘术符文炼金效果。`;

      return Ra.unlocks.unlockGlyphAlchemy.canBeApplied
        ? vEffect + vEffectAdditional
        : vEffect;
    }
  },
  {
    name: "太阳神",
    effects() {
      return `你只有 ${formatInt(4)} 次维度提升，且无法获得更多。
      购买计数频率的倍率固定为 ${formatX(1.1245, 0, 3)}。`;
    },
  },
  {
    name: "莱特拉",
    effects() {
      let disabledDims;
      const highestActive = 8 - Laitela.difficultyTier;
      const tierNames = ["", "第二", "第三", "第四", "第五", "第六", "第七", "第八"];
      switch (highestActive) {
        case 0:
          disabledDims = "所有维度";
          break;
        case 7:
          disabledDims = "第八维度";
          break;
        default:
          disabledDims = `${tierNames[highestActive]}及更高维度`;
          break;
      }
      const disabledText = highestActive === 8
        ? ""
        : `${disabledDims}的产能被禁用。`;

      return `无限点数和永恒点数的获取处于膨胀状态。
      游戏速度降至 ${formatInt(1)}，并在 ${formatInt(10)} 分钟内逐渐恢复。
      黑洞的储存、释放、脉冲与反转均被禁用。
      ${disabledText}`;
    },
    description() {
      return `反物质会在此现实中产生熵。\
      当熵达到 ${formatPercents(1)} 时，现实将发生瓦解，\
      你将根据达到 ${formatPercents(1)} 的速度获得奖励。
      在不到 ${formatInt(30)} 秒内瓦解现实会使其难度大幅提升，\
      作为回报你将获得更强大的奖励。\
      完成 ${formatInt(8)} 次还将使暗能量获取 ${formatX(8)}。`;
    }
  },

];
