<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "ArmageddonModal",
  components: {
    ModalWrapperChoice
  },
  data() {
    return {
      isDoomed: false,
      remnantsGain: 0,
      realityShardGain: new Decimal(0),
      nextRealityShardGain: new Decimal(0),
      canArmageddon: false,
    };
  },
  computed: {
    topLabel() {
      if (!this.isDoomed) return `你即将毁灭你的现实`;
      return `你即将执行一次末日重置`;
    },
    message() {
      const isFirstReset = (Currency.remnants.eq(0))
        ? `这将每秒产生 ${format(this.nextRealityShardGain, 2, 2)} 现实碎片。`
        : `这将使你的现实碎片获取速率从每秒 ${format(this.realityShardGain, 2, 2)} 提升至每秒 ${format(this.nextRealityShardGain, 2, 2)}。`;

      return `末日将开启一次新的被毁灭的现实。你将获得 ${quantify("遗物", this.remnantsGain, 2, 0)}，${isFirstReset}`;
    }
  },
  methods: {
    update() {
      this.isDoomed = Pelle.isDoomed;
      this.remnantsGain = Pelle.remnantsGain;
      this.realityShardGain.copyFrom(Pelle.realityShardGainPerSecond);
      this.nextRealityShardGain.copyFrom(Pelle.nextRealityShardGain);
      this.canArmageddon = Pelle.canArmageddon;
    },
    handleYesClick() {
      Pelle.initializeRun();
    },
  },
};
</script>

<template>
  <ModalWrapperChoice
    :option="isDoomed ? 'armageddon' : undefined"
    @confirm="handleYesClick"
  >
    <template #header>
      {{ topLabel }}
    </template>
    <div
      v-if="!isDoomed"
      class="c-modal-message__text"
    >
      毁灭你的现实将重置除挑战记录、天神进度以及统计页面中“常规”和“现实”分类下的内容以外的一切。
      你不会从当前现实的进度中获得任何奖励。毁灭你的现实还会清理你大部分未受保护的符文，并禁用部分游戏机制。
      <br>
      <br>
      你确定要执行此操作吗？
    </div>
    <div
      v-else
      class="c-modal-message__text"
    >
      {{ message }}
    </div>
  </ModalWrapperChoice>
</template>
