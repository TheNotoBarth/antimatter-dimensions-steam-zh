<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "CloudInvalidDataModal",
  components: {
    ModalWrapperChoice,
  },
  props: {
    isSaving: {
      type: Boolean,
      required: true,
    }
  },
  computed: {
    conflict() {
      return this.$viewModel.modal.cloudConflict;
    },
    overwriteText() {
      return this.isSaving
        ? "覆盖云存档"
        : "从云端加载存档";
    }
  },
  methods: {
    ignore() {
      EventHub.dispatch(GAME_EVENT.CLOSE_MODAL);
    },
    overwrite() {
      this.conflict.onAccept?.();
      EventHub.dispatch(GAME_EVENT.CLOSE_MODAL);
    }
  },
};
</script>

<template>
  <ModalWrapperChoice
    class="c-modal-options__large"
    :cancel-class="'c-modal-message__okay-btn'"
    :confirm-class="'c-modal-message__okay-btn c-modal__confirm-btn'"
    :cancel-fn="overwrite"
    @confirm="ignore()"
  >
    <template #header>
      无法与云存档进行比较
    </template>
    在尝试比较你的存档时，游戏无法正确处理云存档中的数据。这很可能是因为云存档过于陈旧，使用了远早于当前版本的数据格式。
    <br>
    <br>
    <span v-if="isSaving">
      直接覆盖你的云存档通常是安全的。如果你想尝试将其转换为可用的有效存档格式，可以点击“云端读取”并强制加载该存档。
    </span>
    <span v-else>
      如果你愿意，可以尝试从云端加载数据。游戏会尝试转换云端数据的格式并进行加载，但这可能无法成功，在最坏的情况下，你可能需要重置此存档槽才能让游戏恢复正常。
    </span>
    <br>
    注意：无论你的设置如何，此弹窗都会显示，因为在问题解决之前，它会持续阻止每 10 分钟一次的自动云存档。
    <template #cancel-text>
      {{ overwriteText }}
    </template>
    <template #confirm-text>
      不覆盖
    </template>
  </ModalWrapperChoice>
</template>
