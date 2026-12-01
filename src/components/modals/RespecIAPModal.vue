<script>
import ModalWrapperChoice from "@/components/modals/ModalWrapperChoice";

export default {
  name: "RespecIAPModal",
  components: {
    ModalWrapperChoice
  },
  methods: {
    returnedSTDCount() {
      let std = 0;
      for (const purchase of ShopPurchase.all) {
        if (purchase.config.instantPurchase) continue;
        std += purchase.purchases * purchase.cost;
      }
      return std;
    },
    handleYesClick() {
      ShopPurchaseData.respecAll();
      EventHub.ui.offAll(this);
    }
  },
};
</script>

<template>
  <ModalWrapperChoice
    option="respecIAP"
    @confirm="handleYesClick"
  >
    <template #header>
      你即将重置你的商店购买项
    </template>
    <div class="c-modal-message__text">
      你确定要重置你的商店购买项吗？此操作不消耗任何费用，并将返还你在所有永久倍率购买项上花费的 {{ returnedSTDCount() }}
      <img
        src="images/std_coin.png"
        class="o-shop-button-button__img"
      >。
      <br>
      <br>
      用于离线进度和符文外观的花费将不会被退还。符文外观套装一旦购买即为永久拥有，不会被丢失或重置。
      <br>
      <br>
      <b class="o-warning">除非你再次购买 STD 币，否则你将无法再次重置。</b>
    </div>
  </ModalWrapperChoice>
</template>

<style scoped>
.c-modal-message__text {
  vertical-align: middle;
}

.o-shop-button-button__img {
  height: 2.5rem;
  vertical-align: middle;
}

.o-warning {
  color: var(--color-infinity);
}
</style>
