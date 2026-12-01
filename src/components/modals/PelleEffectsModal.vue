<script>
import ModalWrapper from "@/components/modals/ModalWrapper";
import PrimaryButton from "@/components/PrimaryButton";

export default {
  name: "PelleEffectsModal",
  components: {
    PrimaryButton,
    ModalWrapper,
  },
  computed: {
    nerfs() {
      return [
        // Numerical nerfs and disabled boosts
        "任何通过佩勒升级解锁的内容都无法通过常规途径解锁",
        "所有被毁灭前的无限点数和永恒点数倍率均已禁用",
        "基于最快无限速度的无限点数生成已禁用",
        "所有被毁灭前的复制器速度倍率均已禁用",
        `复制器在超过 ${format(Number.MAX_VALUE, 2)} 后减速更加剧烈`,
        "大多数永恒挑战难度增加",
        `所有星系的效果仅为原来的 ${formatPercents(0.5)}`,
        `反物质维度倍率除以 ${formatInt(10)}`,
        "成就倍率及许多成就奖励均已禁用",
        "所有无限次数和永恒次数的倍率与生成均已禁用",
        "黑洞已禁用",
        `现实升级“时间超越”已禁用`,

        // Initial QoL and automation
        "除成就 21 外，所有增加初始资源的奖励均已禁用",
        "所有防止资源被重置的奖励均已禁用",
        "所有降低解锁花费的复兴奖励均已禁用（ECR 组除外）",
        "自动完成无限挑战和永恒挑战已禁用",
        "所有维度和无限前自动购买器均已禁用，直到通过佩勒重新获取",
        "时间之理自动购买器已禁用",
        "所有与时间膨胀及之后阶段相关的自动化均已禁用",

        // Time studies + Dilation
        "基于游玩天数提升时间维度的永恒升级改为基于本次末日的时间",
        `除 ${formatX(2)} 可重复购买升级外，所有被毁灭前的膨胀时间倍率均已禁用`,
        "所有超光速粒子倍率均已禁用",
        "除时间膨胀升级外，所有被毁灭前的时间之理生成效果均已禁用",

        // Glyphs
        "符文装备已禁用，直到重新获取",
        `符文等级降低，且稀有度固定为 ${formatPercents(0)}`,
        "符文献祭、符文改造和符文炼金的效果均已禁用",

        // Celestial features
        "你无法进入任何其他天神的现实",
        "无法购买音乐符文",
        "鹿颈长的所有奖励均已禁用",
        "所有与储存时间相关的功能均已禁用",
        "薇的所有奖励均已禁用",
        `太阳神中特蕾莎 ${formatInt(1)} 级的效果已禁用`,
        "无限升级无法充能",
        "三元研究和空间定理已禁用",
        "除与暗物质维度和天神解锁相关的以外，所有虚幻升级均已禁用",
        "连续统和奇点奖励均已禁用"
      ];
    }
  }
};
</script>

<template>
  <ModalWrapper>
    <template #header>
      被毁灭的现实中被禁用与削弱的效果列表
    </template>
    <div class="pelle-effects-container">
      <p
        v-for="(nerf, idx) in nerfs"
        :key="idx"
      >
        {{ nerf }}
      </p>
    </div>
    <PrimaryButton
      class="o-primary-btn--width-medium c-modal-message__okay-btn c-modal__confirm-btn"
      @click="emitClose"
    >
      确定
    </PrimaryButton>
  </ModalWrapper>
</template>

<style scoped>
.pelle-effects-container {
  overflow-y: scroll;
  height: 40rem;
}

p {
  margin-bottom: 1rem;
}
</style>
