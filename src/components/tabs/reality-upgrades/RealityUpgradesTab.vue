<script>
import RealityUpgradeButton from "./RealityUpgradeButton";

export default {
  name: "RealityUpgradesTab",
  components: {
    RealityUpgradeButton
  },
  computed: {
    upgrades: () => RealityUpgrades.all,
    costScalingTooltip: () => `现实机器超过 ${format(1e30)} 台时，价格增长加快。超过 ${format(Decimal.NUMBER_MAX_VALUE, 1)} 台时，价格增长会进一步加快。`,
    possibleTooltip: () => `棋盘格表示本次现实已无法解锁该升级，条纹表示仍有机会解锁。`,
    lockTooltip: () => `条件尚未失败且升级尚未解锁时才可使用。`,
  },
  methods: {
    id(row, column) {
      return (row - 1) * 5 + column - 1;
    }
  }
};
</script>

<template>
  <div class="l-reality-upgrade-grid">
    <div class="c-reality-upgrade-infotext">
      将鼠标悬停在 <i class="fas fa-question-circle" /> 图标以查看更多信息。
      <br>
      首行升级可反复购买，价格逐次提高，
      <span :ach-tooltip="costScalingTooltip">
        <i class="fas fa-question-circle" />
      </span>
      其余只能购买一次。
      <br>
      达成一次性升级的解锁条件后，即可随时购买。
      <span :ach-tooltip="possibleTooltip">
        <i class="fas fa-question-circle" />
      </span>
      <br>
      默认情况下，未解锁的升级会显示解锁条件和效果，已解锁的升级会显示效果、当前加成和价格。按住 Shift 可切换两种显示方式。
      <br>
      按住 Shift 点击带有 <i class="fas fa-lock-open" /> 的升级即可锁定解锁条件，阻止本次现实中会让该条件失败的操作。
      <span :ach-tooltip="lockTooltip">
        <i class="fas fa-question-circle" />
      </span>
      <br>
      每完成一排已购买的升级，你的符文等级都会提高{{ formatInt(1) }}。
    </div>
    <div
      v-for="row in 5"
      :key="row"
      class="l-reality-upgrade-grid__row"
    >
      <RealityUpgradeButton
        v-for="column in 5"
        :key="id(row, column)"
        :upgrade="upgrades[id(row, column)]"
      />
    </div>
  </div>
</template>

<style scoped>
.c-reality-upgrade-infotext {
  color: var(--color-text);
  margin: -1rem 0 1.5rem;
}
</style>
