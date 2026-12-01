<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "BreakInfinityModal",
  components: {
    ModalWrapperChoice
  },
  computed: {
    message() {
      const infinity = formatPostBreak(Number.MAX_VALUE, 2);
      return `打破无限将使你能够获得超过 ${infinity} 的反物质${PlayerProgress.eternityUnlocked()
        ? "。" : `，并允许查看超过 ${infinity} 的数值。`}
        反物质超过 ${infinity} 后，维度和计数频率升级的价格增长速度将会加快。
        大坍缩时，你将根据超过 ${infinity} 的反物质产量获得额外的无限点数。\
        ${EternityMilestone.keepAutobuyers.isReached ? "" : `\n此外，这还将解锁打破无限升级，并将所有普通挑战自动购买器升至满级。`}`.split("\n");
    },
  },
  methods: {
    handleYesClick() {
      breakInfinity();
    }
  },
};
</script>

<template>
  <ModalWrapperChoice
    :show-cancel="false"
    @confirm="handleYesClick"
  >
    <template #header>
      你即将打破无限
    </template>
    <div class="c-modal-message__text">
      <span
        v-for="(line, index) in message"
        :key="index"
      >
        {{ line }} <br>
      </span>
    </div>
    <template #confirm-text>
      打破无限
    </template>
  </ModalWrapperChoice>
</template>
