<script>
export default {
  name: "AutomatorDocsIntroPage",
};
</script>

<template>
  <div>
    欢迎使用自动机！
    <br>
    <br>
    这里概述自动机的功能。各项功能的细节见「游戏指南」或相应标签页。
    <br>
    <br>
    <b>脚本语言：</b> 自动机使用独特的脚本语言，输入对应的指令，来执行某些游戏内的操作。点击 <div class="fas fa-list c-automator-button-icon" /> 即可打开可用指令列表。你还可以为各种数值定义常量作为简称，相关设置位于
    <div class="fas fa-book c-automator-button-icon" /> 页面。
    <br>
    <br>
    <b>布局：</b> 左侧是脚本编辑区，可启动、停止脚本或设置循环执行。右侧是文档和其他面板。点击右上角的
    <div class="fas fa-expand-arrows-alt c-automator-button-icon" /> 将自动机展开至全屏，方便编辑。
    <br>
    <br>
    <b>编辑器模式：</b> 可用方块编辑器（默认）或文本编辑器编写脚本。使用左侧面板右上角的开关在两种模式之间切换。含有错误的脚本可能无法完整转换，部分内容可能丢失。
    <br>
    <br>
    <b>切换脚本：</b> 你可以在第二行按钮的“当前脚本”下拉列表中，在多个脚本之间进行切换，或新建脚本。点击
    <div class="fas fa-edit c-automator-button-icon" /> 和
    <div class="fas fa-trash c-automator-button-icon" /> 按钮可重命名或删除正在显示的脚本。自动机将保留至少一个脚本，以便编辑。删除最后一个脚本后，自动机将自动创建一个空白脚本。
    <br>
    <br>
    <b>编写脚本：</b> 在方块编辑器中，可从方块面板
    <div class="fas fa-cubes c-automator-button-icon" />拖入命令。在文本编辑器中，可直接在左侧输入命令。两种模式都可以使用模板生成器 <div class="fas fa-file-code c-automator-button-icon" />提供的小型预设脚本。可使用 <div class="fas fa-arrow-rotate-left c-automator-button-icon" /> 或
    <div class="fas fa-arrow-rotate-right c-automator-button-icon" />（或对应快捷键）执行有限次数的撤销/重做操作。
切换编辑器模式、转换脚本格式或删除脚本时，编辑历史将被清空。
    <br>
    <br>
    <b>调试：</b> 调试脚本的两个主要工具是错误列表
    <div class="fas fa-exclamation-triangle c-automator-button-icon" /> 以修复导致脚本无法运行的错误。指令事件日志 <div class="fas fa-eye c-automator-button-icon" /> 用于确定脚本是否按你的预期运行。
    <br>
    <br>
    <b>导入/导出：</b> 若要以文本格式导出或导入自动机脚本，可分别使用
    <div class="fas fa-file-export c-automator-button-icon" /> 和
    <div class="fas fa-file-import c-automator-button-icon" /> 按钮来导出和导入自动机脚本，若有需要，你可以点击 <div class="fas fa-window-restore c-automator-button-icon" /> 按钮来导出该脚本对应的额外数据（如常量的值和时间研究预设）。
    <br>
    <br>
    <b>保存脚本：</b> 脚本的改动可能不会立即写入存档，详见「游戏指南」的自动机章节。自动机顶部显示两项字符限制，用于减少卡顿。
  </div>
</template>

<style scoped>
.c-automator-button-icon {
  padding: 0.3rem 0.8rem;
  width: 3.3rem;
  border: var(--var-border-width, 0.2rem) solid var(--color-automator-controls-border);
  border-radius: var(--var-border-radius, 0.3rem);
  color: var(--color-automator-docs-font);
  background-color: var(--color-automator-controls-inactive);
}
</style>
