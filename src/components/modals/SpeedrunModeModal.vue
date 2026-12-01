<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";
import PrimaryButton from "@/components/PrimaryButton";

export default {
  name: "SpeedrunModeModal",
  components: {
    PrimaryButton,
    ModalWrapperChoice,
  },
  data() {
    return {
      onInfoPage: true,
      name: "",
      confirmPhrase: "",
    };
  },
  computed: {
    willStartRun() {
      return this.confirmPhrase === "Gotta Go Fast!";
    },
  },
  methods: {
    nextPage() {
      this.onInfoPage = false;
    },
    startRun() {
      if (!this.willStartRun) return;
      this.emitClose();
      Speedrun.prepareSave(Speedrun.generateName(this.name));
    },
  },
};
</script>

<template>
  <ModalWrapperChoice
    :show-cancel="!onInfoPage && !willStartRun"
    :show-confirm="!onInfoPage && willStartRun"
    confirm-class="o-primary-btn--width-medium c-modal-hard-reset-btn c-modal__confirm-btn"
    @confirm="startRun"
  >
    <template #header>
      进入速通模式
    </template>
    <div
      v-if="onInfoPage"
      class="c-modal-message__text"
    >
      这将开启一个包含额外统计追踪的存档，记录你达到游戏各关键节点的时间。这些信息将显示在屏幕右下角以及“统计”下的专属子标签页中。
      <br>
      <br>
      默认情况下几乎所有动画和确认提示都已关闭，但你可以在达到对应进度前自由更改任何设置。开始流程后，游戏会保持暂停状态直到你的反物质数量发生变化，以便你在正式开始前调整好所有设置。为了避免在优化速通开局前进行漫长等待，系统还会免费赠送少量成就。
      <br>
      <br>
      <i>
        速通模式不包含任何额外游戏内容。
      </i>
      <br>
      <br>
      <PrimaryButton
        class="o-primary-btn--width-medium c-modal-hard-reset-btn c-modal__confirm-btn"
        @click="nextPage"
      >
        继续
      </PrimaryButton>
    </div>
    <div
      v-else
      class="c-modal-message__text"
    >
      你可以在下方输入文本来为你的速通存档命名。这不会影响游戏玩法，仅用于标识该存档属于你。如果不输入名称，系统将自动生成一个随机名称。只要计时器尚未开始，你随时可以点击速通信息框中的名称进行修改。
      <input
        ref="name"
        v-model="name"
        type="text"
        class="c-modal-input c-modal-hard-reset__input"
        @keyup.esc="emitClose"
      >
      <br>
      <br>
      速通存档可以像普通存档一样导入和导出。导入速通存档会将其标记为“分段（Segmented）”速通，因为导入导出可用于单独优化游戏的各个阶段。未进行过导入的存档将保持为“单段（Single-segment）”速通。
      <br>
      <br>
      如有需要，你可以在开始速通前前往“设置”标签页修改符文随机种子。
      <br>
      <br>
      <div class="c-modal-hard-reset-danger">
        开始速通会将你的存档重置回游戏最初状态。部分内容会被保留，例如全流程通关统计、显示设置、自动机脚本和符文外观，但除此之外就如同你刚刚通关整个游戏并在制作人员名单界面选择重新开始一样。请在下方输入 "Gotta Go Fast!" 以确认并（重新）开始速通。
      </div>
      <input
        ref="confirmPhrase"
        v-model="confirmPhrase"
        type="text"
        class="c-modal-input c-modal-hard-reset__input"
        @keyup.esc="emitClose"
      >
    </div>
    <template #confirm>
      开始速通！
    </template>
    <template #cancel>
      取消
    </template>
  </ModalWrapperChoice>
</template>
