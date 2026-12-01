<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "SwitchAutomatorEditorModal",
  components: {
    ModalWrapperChoice
  },
  props: {
    callback: {
      type: Function,
      required: false,
      default: () => ({})
    },
    lostBlocks: {
      type: Number,
      required: false,
      default: 0,
    }
  },
  data() {
    return {
      errorCount: 0,
      isCurrentlyBlocks: false
    };
  },
  computed: {
    currentScriptID: {
      get() {
        return this.$viewModel.tabs.reality.automator.editorScriptID;
      },
      set(value) {
        this.$viewModel.tabs.reality.automator.editorScriptID = value;
      }
    },
    otherMode() {
      return this.isCurrentlyBlocks ? "文本" : "积木";
    }
  },
  methods: {
    update() {
      this.errorCount = AutomatorData.currentErrors().length;
      this.isCurrentlyBlocks = player.reality.automator.type === AUTOMATOR_TYPE.BLOCK;
    },
    toggleAutomatorMode() {
      AutomatorBackend.changeModes(this.currentScriptID);
      this.callback?.();
    }
  }
};
</script>

<template>
  <ModalWrapperChoice
    option="switchAutomatorMode"
    @confirm="toggleAutomatorMode"
  >
    <template #header>
      将自动机切换为{{ otherMode }}编辑器
    </template>
    <div class="c-modal-message__text">
      如果你的当前脚本正在运行，此操作将使其停止！
      <div v-if="errorCount">
        <br>
        你的脚本存在一些错误，可能无法正确转换为{{ otherMode }}模式。继续操作会使自动机仍然尝试解析这些行，但部分信息可能会丢失或无法正确转换。
      </div>
      <!-- Note: this can only ever appear on text-to-block -->
      <b v-if="lostBlocks">
        <br>
        警告：你的脚本中目前还有一些无法解析为特定命令的行。由于没有可供转换的积木块，这些行最终将被删除。
        如果错误发生在循环或 IF 语句的开头，这可能会导致你的大量脚本内容被删除！
        <span class="l-lost-text">
          现在切换编辑器模式将导致 {{ quantifyInt("行", lostBlocks) }}代码被永久丢失！
        </span>
      </b>
      <br>
      <span class="l-lost-text">
        不建议隐藏此确认提示，因为在脚本存在错误时尝试切换模式，可能会导致部分脚本立即且不可逆地丢失。
      </span>
      <br>
      <br>
      你确定要切换到{{ otherMode }}编辑器吗？
    </div>
    <template #confirm-text>
      切换模式
    </template>
  </ModalWrapperChoice>
</template>

<style scoped>
.l-lost-text {
  color: var(--color-bad);
}
</style>
