<script>
import ResetModal from "@/components/modals/prestige/ResetModal";

export default {
  name: "EternityModal",
  components: {
    ResetModal
  },
  data() {
    return {
      exitingEC: false,
      startingIP: new Decimal(),
      gainedEternityPoints: new Decimal(),
      gainedEternities: new Decimal()
    };
  },
  computed: {
    message() {
      return PlayerProgress.eternityUnlocked()
        ? `永恒会重置大部分进度，保留成就、挑战记录和「统计」页「常规」栏的数据。`
        : `永恒会重置大部分进度，保留成就、挑战记录和「统计」页「常规」栏的数据。首次完成永恒还会获得一点永恒点数，并解锁各项升级。`;
    },
    gainedEPOnEternity() {
      return `永恒后将获得 ${quantify("次永恒", this.gainedEternities, 2)} 和 ${quantify("点永恒点数", this.gainedEternityPoints, 2)}。`;
    },
    startWithIP() {
      return this.startingIP.gt(0)
        ? `下次永恒开始时会拥有 ${quantify("点无限点数", this.startingIP, 2)}。`
        : ``;
    },
    eternityChallenge() {
      const ec = EternityChallenge.current;
      if (ec.isFullyCompleted) {
        return `永恒挑战 ${ec.id} 已全部完成。`;
      }
      if (!Perk.studyECBulk.isBought) {
        return `永恒挑战 ${ec.id} 的完成次数将增加 1 次。`;
      }
      const gainedCompletions = ec.gainedCompletionStatus.gainedCompletions;
      return `永恒挑战 ${ec.id} 的完成次数将增加 ${formatInt(gainedCompletions)} 次。`;
    }
  },
  methods: {
    update() {
      this.exitingEC = EternityChallenge.isRunning;
      this.startingIP = Currency.infinityPoints.startingValue;
      this.gainedEternityPoints = gainedEternityPoints();
      this.gainedEternities = gainedEternities();
    },
    handleYesClick() {
      animateAndEternity();
      EventHub.ui.offAll(this);
    }
  },
};
</script>

<template>
  <ResetModal
    :header="exitingEC ? '完成永恒挑战' : '你将要进行一次永恒'"
    :message="message"
    :gained-resources="gainedEPOnEternity"
    :starting-resources="startWithIP"
    :confirm-fn="handleYesClick"
    :alternate-condition="exitingEC"
    :alternate-text="exitingEC ? eternityChallenge : undefined"
    confirm-option="eternity"
  />
</template>
