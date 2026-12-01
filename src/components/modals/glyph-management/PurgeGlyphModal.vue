<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "PurgeGlyphModal",
  components: {
    ModalWrapperChoice
  },
  props: {
    harsh: {
      type: Boolean,
      required: true
    }
  },
  computed: {
    threshold() {
      return this.harsh ? 1 : 5;
    },
    extraMessage() {
      if (this.glyphsDeleted === 0) return `此操作不会清理任何符文。`;
      if (this.glyphsDeleted === this.glyphsTotal) return `此操作将清理你的全部符文。`;
      return `${this.harsh ? `强力清理` : `清理`}将移除你的 ${formatInt(this.glyphsDeleted)}/${formatInt(this.glyphsTotal)} 个符文。`;
    },
    explanation() {
      if (this.harsh) return `强力清理会移除仓库中严格弱于其他任意一个符文的符文。例如，如果某个符文与另一个符文拥有完全相同的效果，但所有效果的数值都更差，则该符文会被移除。`;
      return `清理会移除严格弱于其他符文的符文，同时保留足够凑齐一整套相同效果组合的数量。其规则与强力清理相同，区别在于常规清理只有在找到至少五个更强的符文（而非仅一个）时，才会移除该符文。`;
    },
    topLabel() {
      return `你即将${this.harsh ? `强力清理` : `清理`}你的符文`;
    },

    // These two don't need to be reactive since the modal force-closes itself whenever glyphs change
    glyphsTotal() {
      return Glyphs.inventory.filter(slot => slot !== null).length;
    },
    glyphsDeleted() {
      return Glyphs.autoClean(this.threshold, false);
    },
  },
  methods: {
    handleYesClick() {
      Glyphs.autoClean(this.threshold, true);
    },
  },
};
</script>

<template>
  <ModalWrapperChoice
    option="autoClean"
    @confirm="handleYesClick"
  >
    <template #header>
      {{ topLabel }}
    </template>
    <div class="c-modal-message__text">
      此操作可能会移除仓库中足够优秀、你之后可能还想使用的符文。清理操作将根据你的清理模式处理符文。你确定要执行此操作吗？
      <br>
      <br>
      {{ explanation }}
    </div>
    <br>
    <div class="c-modal-hard-reset-danger">
      {{ extraMessage }}
    </div>
  </ModalWrapperChoice>
</template>
