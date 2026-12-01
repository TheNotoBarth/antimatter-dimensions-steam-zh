<script>
import ResetModal from "@/components/modals/prestige/ResetModal";

export default {
  name: "BigCrunchModal",
  components: {
    ResetModal
  },
  data() {
    return {
      gainedInfinities: new Decimal(),
      gainedInfinityPoints: new Decimal(),
      startingBoosts: 0,
      startingAM: 10,
      willStartWithGalaxy: false
    };
  },
  computed: {
    isFirstInfinity() {
      return !PlayerProgress.infinityUnlocked();
    },
    message() {
      const info = this.isFirstInfinity ? this.firstInfinityInfo : ``;
      return `达成无限后，所有反物质维度、维度提升和反物质星系都会被重置。${info}`;
    },
    firstInfinityInfo() {
      return `作为回报，你将获得 1 点无限点数（IP），可用于购买“无限”标签页中的多项升级。
        你还将获得 1 次无限，该数值会显示在“统计”标签页中。`;
    },
    ipGainInfo() {
      return `你将获得 ${quantify("次无限", this.gainedInfinities, 2, 0)}和 ${quantify("点无限点数", this.gainedInfinityPoints, 2, 0)}。`;
    },
    startingResources() {
      const gainedResources = [];
      if (this.startingAM.gte(10)) gainedResources.push(`${quantify("反物质", this.startingAM, 2, 1)}`);
      if (this.startingBoosts > 0) gainedResources.push(`${quantify("次维度提升", this.startingBoosts)}`);
      if (this.willStartWithGalaxy) gainedResources.push(`${quantify("个反物质星系", 1)}`);

      return `你在下一次无限开始时将拥有 ${makeEnumeration(gainedResources)}。`;
    }
  },
  methods: {
    update() {
      this.gainedInfinities = gainedInfinities().round();
      this.gainedInfinityPoints = gainedInfinityPoints().round();
      this.startingBoosts = DimBoost.startingDimensionBoosts;
      this.startingAM = Currency.antimatter.startingValue;
      this.willStartWithGalaxy = InfinityUpgrade.skipResetGalaxy.isBought;
    },
    handleYesClick() {
      bigCrunchResetRequest();
      EventHub.ui.offAll(this);
      if (this.isFirstInfinity) {
        setTimeout(() => Modal.message.show(`每次手动触发无限时都会播放此动画。如果你想关闭它，可以在“设置”标签页中找到相应开关。游戏中的任何视觉动画在首次观看后都可以这样关闭。`, {}, 3), 2000);
      }
    }
  },
};
</script>

<template>
  <ResetModal
    header="你即将达成无限"
    :message="message"
    :gained-resources="ipGainInfo"
    :starting-resources="startingResources"
    :confirm-fn="handleYesClick"
    :alternate-condition="isFirstInfinity"
    :alternate-text="message"
    :confirm-option="isFirstInfinity ? undefined : 'bigCrunch'"
  />
</template>
