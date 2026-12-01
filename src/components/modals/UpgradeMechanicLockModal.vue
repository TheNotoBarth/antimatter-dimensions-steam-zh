<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "UpgradeMechanicLockModal",
  components: {
    ModalWrapperChoice
  },
  props: {
    upgrade: {
      type: Object,
      required: true
    },
    isImaginary: {
      type: Boolean,
      required: true,
    },
    specialLockText: {
      type: String,
      required: false,
      default: null,
    }
  },
  computed: {
    upgradeStr() {
      return this.isImaginary ? "虚幻升级" : "现实升级";
    },
    lockEvent() {
      return this.specialLockText ?? this.upgrade.lockEvent;
    }
  },
  methods: {
    disableLock() {
      this.upgrade.setMechanicLock(false);
    }
  }
};
</script>

<template>
  <ModalWrapperChoice
    @confirm="disableLock"
  >
    <template #header>
      {{ upgradeStr }}条件锁定
    </template>
    <div class="c-modal-message__text">
      你确定要{{ lockEvent }}吗？现在执行此操作将会导致你
      <span class="l-emphasis">
        无法满足{{ upgradeStr }}“{{ upgrade.name }}”的解锁条件
      </span>
      <span :ach-tooltip="upgrade.requirement">
        <i class="fas fa-question-circle" />
      </span>
      <br>
      <br>
      选择“取消”将直接关闭此弹窗且不产生任何影响；选择“禁用锁定”将关闭该升级的条件检查，并阻止此提示再次出现，除非你重新开启它。
      <br>
      <br>
      这两个选项都不会执行你刚才尝试的操作，因此你需要重新操作一次。
    </div>
    <template #confirm-text>
      禁用锁定
    </template>
  </ModalWrapperChoice>
</template>

<style scoped>
.l-emphasis {
  font-weight: bold;
  color: var(--color-bad);
}
</style>
