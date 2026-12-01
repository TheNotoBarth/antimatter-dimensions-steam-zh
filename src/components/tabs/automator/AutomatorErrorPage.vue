<script>
export default {
  name: "AutomatorErrorPage",
  data() {
    return {
      errors: [],
    };
  },
  methods: {
    update() {
      this.errors = AutomatorData.currentErrors();
    },
    scrollToLine(line) {
      AutomatorScroller.scrollToLine(line);
      AutomatorHighlighter.updateHighlightedLine(line, LineEnum.Error);
    }
  }
};
</script>

<template>
  <div class="c-automator-docs-page">
    <div v-if="errors.length === 0">
      没有找到脚本错误！
    </div>
    <div v-else>
      <b>你的脚本存在以下{{ quantify("项错误", errors.length) }}：</b>
      <br>
      <span
        v-for="(error, i) in errors"
        :key="i"
      >
        <b>在第 {{ error.startLine }} 行：</b>
        <button
          v-tooltip="'跳转到指定行'"
          class="c-automator-docs--button fas fa-arrow-circle-right"
          @click="scrollToLine(error.startLine)"
        />
        <div class="c-automator-docs-page__indented">
          {{ error.info }}
        </div>
        <div class="c-automator-docs-page__indented">
          <i>修正建议：{{ error.tip }}</i>
        </div>
      </span>
      <i>
        前面的错误有时会让自动机无法正确读取余下的脚本，导致后续错误无法显示。IF 或 WHILE 等带有嵌套代码块的指令出错时，也可能让后续写法正确的指令被标为错误。原因不明时，修正建议可能不准确。
      </i>
    </div>
  </div>
</template>

<style scoped>

</style>
