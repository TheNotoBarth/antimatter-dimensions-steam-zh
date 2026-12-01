<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "ReplicantiGalaxyModal",
  components: {
    ModalWrapperChoice
  },
  data() {
    return {
      replicanti: new Decimal(),
      divideReplicanti: false,
      canBeBought: 0,
    };
  },
  computed: {
    topLabel() {
      return `你将要购买 ${quantifyInt("Replicanti Galaxy", this.canBeBought)} 个复制器星系`;
    },
    message() {
      const reductionString = this.divideReplicanti
        ? `每购买一个复制器星系，复制器数量就会除以 ${format(Number.MAX_VALUE, 2, 2)}（${format(this.replicanti, 2, 2)} → ${format(this.replicanti.divide(Decimal.NUMBER_MAX_VALUE.pow(this.canBeBought)), 2, 2)}）`
        : `将复制器数量重置为 ${formatInt(1)}`;
      return `复制器星系对计数频率的强化与反物质星系相同。它不会提高反物质星系的价格，也不受反物质星系专属倍率影响。购买后会${reductionString}。`;
    }
  },
  methods: {
    update() {
      this.replicanti.copyFrom(player.replicanti.amount);
      this.divideReplicanti = Achievement(126).isUnlocked;
      this.canBeBought = Replicanti.galaxies.gain;
      if (this.replicanti.lt(Number.MAX_VALUE)) this.emitClose();
    },
    handleYesClick() {
      replicantiGalaxy(false);
    },
  },
};
</script>

<template>
  <ModalWrapperChoice
    option="replicantiGalaxy"
    @confirm="handleYesClick"
  >
    <template #header>
      {{ topLabel }}
    </template>
    <div class="c-modal-message__text">
      {{ message }}
    </div>
  </ModalWrapperChoice>
</template>
