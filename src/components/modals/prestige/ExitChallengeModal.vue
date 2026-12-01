<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "ExitChallengeModal",
  components: {
    ModalWrapperChoice
  },
  props: {
    challengeName: {
      type: String,
      required: true,
    },
    normalName: {
      type: String,
      required: true,
    },
    isCelestial: Boolean,
    hasHigherLayers: {
      type: Boolean,
      required: true,
    },
    exitFn: {
      type: Function,
      required: true,
    }
  },
  computed: {
    isRestarting() {
      return this.isCelestial ? player.options.retryCelestial : player.options.retryChallenge;
    }
  },
  methods: {
    handleYesClick() {
      this.exitFn();
      EventHub.ui.offAll(this);
    }
  },
};
</script>

<template>
  <ModalWrapperChoice
    option="exitChallenge"
    @confirm="handleYesClick"
  >
    <template #header>
      你即将{{ isRestarting ? "重试" : "退出" }}{{ challengeName }}
    </template>

    <div class="c-modal-message__text">
      <span v-if="isRestarting">
        确认后将立即重新开始{{ challengeName }}。
      </span>
      <span v-else>
        退出后将回到普通{{ normalName }}，本次挑战的限制随之解除。
      </span>
      <span v-if="hasHigherLayers">
        更高层级的限制仍然生效。
      </span>
    </div>
    <template #confirm-text>
      {{ isRestarting ? "重试" : "退出" }}
    </template>
  </ModalWrapperChoice>
</template>
