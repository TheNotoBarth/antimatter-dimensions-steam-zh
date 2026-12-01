<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";
import SaveInfoEntry from "@/components/modals/cloud/SaveInfoEntry";

export default {
  name: "CloudSaveConflictModal",
  components: {
    ModalWrapperChoice,
    SaveInfoEntry,
  },
  computed: {
    conflict() {
      return this.$viewModel.modal.cloudConflict;
    },
    older() {
      return this.conflict.saveComparison.older === -1;
    },
    farther() {
      return this.conflict.saveComparison.farther === -1;
    },
    hasDifferentName() {
      return this.conflict.cloud.saveName !== this.conflict.local.saveName;
    },
    wrongHash() {
      return this.conflict.saveComparison.hashMismatch;
    },
    suggestionText() {
      const goodStyle = `style="color: var(--color-good)"`;
      const badStyle = `style="color: var(--color-infinity)"`;

      const suggestions = ["保存到云端"];
      const cloudProg = this.conflict.cloud.compositeProgress, localProg = this.conflict.local.compositeProgress;
      const warnOverwrite = this.farther && Math.abs(cloudProg - localProg) > 0.15;
      suggestions.push(warnOverwrite
        ? `<b ${badStyle}>会覆盖一个进度明显更靠前的存档</b>`
        : `<b ${goodStyle}>大概率是安全的</b>`);
      if (this.hasDifferentName || this.wrongHash) {
        suggestions.push(` ${warnOverwrite ? "此外" : "不过"}，你可能会覆盖一个
          <b ${badStyle}>来自其他设备的存档</b>。`);
      }
      if (warnOverwrite || this.hasDifferentName || this.wrongHash) {
        suggestions.push(`<br><b ${badStyle}>你确定要覆盖云存档吗？</b>`);
      }
      return suggestions.join("");
    },
    noOverwriteInfo() {
      return `如果不覆盖，存档冲突将会持续发生。`;
    },
    overwriteInfo() {
      return `如果另一台设备同时在使用此 Google 账号进行云存档，此弹窗可能会反复出现。`;
    }
  },
  methods: {
    doNotSave() {
      player.options.cloudEnabled = false;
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
    @confirm="doNotSave()"
  >
    <template #header>
      保存游戏到云端
    </template>
    <span v-if="wrongHash">
      自你本次会话上次保存到云端以来，你的云存档已<b>被其他设备修改</b>。
    </span>
    <span v-else-if="hasDifferentName">
      你的本地存档与云存档<b>名称不同</b>。
    </span>
    <span v-else-if="older">
      保存到云端将会<b>覆盖一个更早的存档</b>。
    </span>
    <span v-else-if="farther">
      保存到云端将会<b>覆盖一个进度更靠前的存档</b>。
    </span>
    <span v-else>
      你的本地存档与云存档<b>看起来进度相近</b>。
    </span>
    <br>
    <SaveInfoEntry
      :save-data="conflict.local"
      :other-data="conflict.cloud"
      :save-id="conflict.saveId"
      :show-name="hasDifferentName"
      save-type="本地存档"
    />
    <SaveInfoEntry
      :save-data="conflict.cloud"
      :other-data="conflict.local"
      :save-id="conflict.saveId"
      :show-name="hasDifferentName"
      save-type="云存档"
    />
    <span v-html="suggestionText" />
    <br>
    <span>
      不覆盖将会关闭云存档功能；如果你想继续使用，需要之后手动重新开启。
      <span :ach-tooltip="noOverwriteInfo">
        <i class="fas fa-question-circle" />
      </span>
    </span>
    <span>
      覆盖将会在本次强制保存到云端；在大多数情况下，这可以避免此弹窗再次出现。
      <span :ach-tooltip="overwriteInfo">
        <i class="fas fa-question-circle" />
      </span>
    </span>
    <template #cancel-text>
      覆盖云存档
    </template>
    <template #confirm-text>
      不覆盖
    </template>
  </ModalWrapperChoice>
</template>
