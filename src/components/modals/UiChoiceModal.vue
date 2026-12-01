<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "UiChoiceModal",
  components: {
    ModalWrapperChoice
  },
  computed: {
    listEntries() {
      return [
        `现在有更多游戏事件加入了动画效果。如果这些动画影响了你的性能或游戏体验，可以在“显示设置”标签页中将其关闭。`,
        `新的确认弹窗已取代默认的 JavaScript 警告窗口。你可以在“游戏玩法设置”标签页中将其关闭。`,
        "游戏现在还拥有全新的简洁布局，采用更加现代的设计理念打造。"
      ];
    }
  },
  methods: {
    handleYesClick() {
      GameOptions.toggleUI();
    },
  },
};
</script>

<template>
  <ModalWrapperChoice @confirm="handleYesClick">
    <template #header>
      界面改动
    </template>
    <div class="c-modal-message__text">
      我们检测到你加载了一个旧存档；自旧版本以来，游戏进行了以下几项界面改动：
      <br>
      <br>
      <div class="c-visual-change-list">
        <div
          v-for="(entry, i) in listEntries"
          :key="i"
          class="c-visual-change-list-entry"
        >
          <b>&bull;</b>
          {{ entry }}
        </div>
      </div>
      <br>
      <br>
      你可以随时在“显示设置”标签页中，于旧版游戏使用的经典界面和全新的现代界面之间自由切换。你现在想切换到现代界面吗？
    </div>
    <template #cancel-text>
      保持不变
    </template>
    <template #confirm-text>
      切换
    </template>
  </ModalWrapperChoice>
</template>

<style scoped>
.c-visual-change-list {
  display: inline-block;
  max-width: 45rem;
  text-align: left;
}

.c-visual-change-list-entry {
  display: flex;
  margin-bottom: 0.5rem;
  gap: 1rem;
}
</style>
