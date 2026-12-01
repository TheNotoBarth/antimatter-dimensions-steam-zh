<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "UndoGlyphModal",
  components: {
    ModalWrapperChoice
  },
  data() {
    return {
      showStoredGameTime: false,
    };
  },
  methods: {
    update() {
      this.showStoredGameTime = Enslaved.isUnlocked;
    },
    realityInvalidate() {
      this.emitClose();
      Modal.message.show("撤销符文装备仅在现实中可用！",
        { closeEvent: GAME_EVENT.REALITY_RESET_AFTER });
    },
    handleYesClick() {
      this.emitClose();
      Glyphs.undo();
    },
  },
};
</script>

<template>
  <ModalWrapperChoice
    option="glyphUndo"
    @confirm="handleYesClick"
  >
    <template #header>
      你即将撤销符文装备
    </template>
    <div
      class="c-modal-message__text c-text-wrapper"
    >
      最后装备的符文将被移除。
      现实将被重置，但部分内容将恢复至装备该符文时的状态：
      <br>
      <div class="c-text-wrapper">
        <br>- 反物质、无限点数和永恒点数
        <br>- 时间膨胀升级、超光速粒子和膨胀时间
        <br>- 时间之理和永恒挑战完成次数
        <br>- 时间维度和现实解锁状态
        <br>- 当前无限/永恒/现实的已用时间
        <span v-if="showStoredGameTime"><br>- 储存的游戏时间</span>
      </div>
      <br>
      请注意，如果你已经使某些特殊条件失效（例如在不生产反物质的情况下完成一次现实的成就），即使撤销后该条件仍会保持失效状态。在这些情况下，你需要在不使用撤销的情况下于单次现实内完成条件。
    </div>
  </ModalWrapperChoice>
</template>

<style scoped>
.c-text-wrapper {
  text-align: left;
}
</style>