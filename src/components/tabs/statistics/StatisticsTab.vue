<script>
import { MatterScale } from "./matter-scale";
import PrimaryButton from "@/components/PrimaryButton";

export default {
  name: "StatisticsTab",
  components: {
    PrimaryButton
  },
  data() {
    return {
      isDoomed: false,
      realTimeDoomed: TimeSpan.zero,
      totalAntimatter: new Decimal(0),
      realTimePlayed: TimeSpan.zero,
      timeSinceCreation: 0,
      uniqueNews: 0,
      totalNews: 0,
      secretAchievementCount: 0,
      infinity: {
        isUnlocked: false,
        count: new Decimal(0),
        banked: new Decimal(0),
        projectedBanked: new Decimal(0),
        bankRate: new Decimal(0),
        hasBest: false,
        best: TimeSpan.zero,
        this: TimeSpan.zero,
        thisReal: TimeSpan.zero,
        bestRate: new Decimal(0),
      },
      eternity: {
        isUnlocked: false,
        count: new Decimal(0),
        hasBest: false,
        best: TimeSpan.zero,
        this: TimeSpan.zero,
        thisReal: TimeSpan.zero,
        bestRate: new Decimal(0),
      },
      reality: {
        isUnlocked: false,
        count: 0,
        best: TimeSpan.zero,
        bestReal: TimeSpan.zero,
        this: TimeSpan.zero,
        thisReal: TimeSpan.zero,
        totalTimePlayed: TimeSpan.zero,
        bestRate: new Decimal(0),
        bestRarity: 0,
      },
      matterScale: [],
      lastMatterTime: 0,
      paperclips: 0,
      fullTimePlayed: 0,
    };
  },
  computed: {
    // These are here to avoid extra spaces in-game pre-reality and to get around codefactor 120-char limits in the
    // HTML template due to the fact that adding a linebreak also adds a space
    infinityCountString() {
      const num = this.infinity.count;
      return num.gt(0)
        ? `${this.formatDecimalAmount(num)} 次无限`
        : "尚未完成任何无限";
    },
    eternityCountString() {
      const num = this.eternity.count;
      return num.gt(0)
        ? `${this.formatDecimalAmount(num)} 次永恒`
        : "尚未完成任何永恒";
    },
    fullGameCompletions() {
      return player.records.fullGameCompletions;
    },
    startDate() {
      return Time.toDateTimeString(player.records.gameCreatedTime);
    },
    saveAge() {
      return TimeSpan.fromMilliseconds(this.timeSinceCreation);
    },
  },
  methods: {
    update() {
      const records = player.records;
      this.totalAntimatter.copyFrom(records.totalAntimatter);
      this.realTimePlayed.setFrom(records.realTimePlayed);
      this.fullTimePlayed = TimeSpan.fromMilliseconds(records.previousRunRealTime + records.realTimePlayed);
      this.uniqueNews = NewsHandler.uniqueTickersSeen;
      this.totalNews = player.news.totalSeen;
      this.secretAchievementCount = SecretAchievements.all.filter(a => a.isUnlocked).length;
      this.timeSinceCreation = Date.now() - player.records.gameCreatedTime;

      const progress = PlayerProgress.current;
      const isInfinityUnlocked = progress.isInfinityUnlocked;
      const infinity = this.infinity;
      const bestInfinity = records.bestInfinity;
      infinity.isUnlocked = isInfinityUnlocked;
      if (isInfinityUnlocked) {
        infinity.count.copyFrom(Currency.infinities);
        infinity.banked.copyFrom(Currency.infinitiesBanked);
        infinity.projectedBanked = new Decimal(0).plusEffectsOf(
          Achievement(131).effects.bankedInfinitiesGain,
          TimeStudy(191)
        );
        infinity.bankRate = infinity.projectedBanked.div(Math.clampMin(33, records.thisEternity.time)).times(60000);
        infinity.hasBest = bestInfinity.time < 999999999999;
        infinity.best.setFrom(bestInfinity.time);
        infinity.this.setFrom(records.thisInfinity.time);
        infinity.bestRate.copyFrom(bestInfinity.bestIPminEternity);
      }

      const isEternityUnlocked = progress.isEternityUnlocked;
      const eternity = this.eternity;
      const bestEternity = records.bestEternity;
      eternity.isUnlocked = isEternityUnlocked;
      if (isEternityUnlocked) {
        eternity.count.copyFrom(Currency.eternities);
        eternity.hasBest = bestEternity.time < 999999999999;
        eternity.best.setFrom(bestEternity.time);
        eternity.this.setFrom(records.thisEternity.time);
        eternity.bestRate.copyFrom(bestEternity.bestEPminReality);
      }

      const isRealityUnlocked = progress.isRealityUnlocked;
      const reality = this.reality;
      const bestReality = records.bestReality;
      reality.isUnlocked = isRealityUnlocked;

      if (isRealityUnlocked) {
        reality.count = Math.floor(Currency.realities.value);
        reality.best.setFrom(bestReality.time);
        reality.bestReal.setFrom(bestReality.realTime);
        reality.this.setFrom(records.thisReality.time);
        reality.totalTimePlayed.setFrom(records.totalTimePlayed);
        // Real time tracking is only a thing once reality is unlocked:
        infinity.thisReal.setFrom(records.thisInfinity.realTime);
        infinity.bankRate = infinity.projectedBanked.div(Math.clampMin(33, records.thisEternity.realTime)).times(60000);
        eternity.thisReal.setFrom(records.thisEternity.realTime);
        reality.thisReal.setFrom(records.thisReality.realTime);
        reality.bestRate.copyFrom(bestReality.RMmin);
        reality.bestRarity = Math.max(strengthToRarity(bestReality.glyphStrength), 0);
      }
      this.updateMatterScale();

      this.isDoomed = Pelle.isDoomed;
      this.realTimeDoomed.setFrom(player.records.realTimeDoomed);
      this.paperclips = player.news.specialTickerData.paperclips;
    },
    formatDecimalAmount(value) {
      return value.gt(1e9) ? format(value, 3) : formatInt(Math.floor(value.toNumber()));
    },
    // Only updates once per second to reduce jitter
    updateMatterScale() {
      if (Date.now() - this.lastMatterTime > 1000) {
        this.matterScale = MatterScale.estimate(Currency.antimatter.value);
        this.lastMatterTime = Date.now();
      }
    },
    realityClassObject() {
      return {
        "c-stats-tab-title": true,
        "c-stats-tab-reality": !this.isDoomed,
        "c-stats-tab-doomed": this.isDoomed,
      };
    }
  },
};
</script>

<template>
  <div class="c-stats-tab">
    <div>
      <PrimaryButton onclick="Modal.catchup.show(0)">
        查看内容摘要
      </PrimaryButton>
      <div class="c-stats-tab-title c-stats-tab-general">
        常规
      </div>
      <div class="c-stats-tab-general">
        <div>你累计制造了 {{ format(totalAntimatter, 2, 1) }} 反物质。</div>
        <div>你已经游玩了 {{ realTimePlayed }}（现实时间）。</div>
        <div v-if="reality.isUnlocked">
          你的存在已跨越 {{ reality.totalTimePlayed }}（游戏时间）。
        </div>
        <div>
          你的存档创建于 {{ startDate }}（{{ saveAge }}前）。
        </div>
        <br>
        <div>
          你总共见过 {{ quantifyInt("条新闻消息", totalNews) }}。
        </div>
        <div>
          你见过 {{ quantifyInt("条独特新闻消息", uniqueNews) }}。
        </div>
        <div>
          你已解锁了 {{ quantifyInt("个隐藏成就", secretAchievementCount) }}。
        </div>
        <div v-if="paperclips">
          你拥有 {{ quantifyInt("个无用回形针", paperclips) }}。
        </div>
        <div v-if="fullGameCompletions">
          <br>
          <b>
            你已完成整个游戏 {{ quantifyInt("次", fullGameCompletions) }}。
            <br>
            所有周目累计游玩 {{ fullTimePlayed }}。
          </b>
        </div>
      </div>
      <div>
        <br>
        <div class="c-matter-scale-container c-stats-tab-general">
          <div
            v-for="(line, i) in matterScale"
            :key="i"
          >
            {{ line }}
          </div>
          <br v-if="matterScale.length < 2">
          <br v-if="matterScale.length < 3">
        </div>
      </div>
      <br>
    </div>
    <div
      v-if="infinity.isUnlocked"
      class="c-stats-tab-subheader c-stats-tab-general"
    >
      <div class="c-stats-tab-title c-stats-tab-infinity">
        无限
      </div>
      <div>
        你拥有 {{ infinityCountString }}<span v-if="eternity.isUnlocked"> （本次永恒）</span>.
      </div>
      <div v-if="infinity.banked.gt(0)">
        你拥有 {{ formatDecimalAmount(infinity.banked.floor()) }} {{ pluralize("储备无限次数", infinity.banked.floor()) }}。
      </div>
      <div v-if="infinity.hasBest">
        最快一次无限用时 {{ infinity.best.toStringShort() }}。
      </div>
      <div v-else>
        尚无最快无限记录<span v-if="eternity.isUnlocked"> （本次永恒）</span>.
      </div>
      <div>
        本次无限已经用时 {{ infinity.this.toStringShort() }}。
        <span v-if="reality.isUnlocked">
          （{{ infinity.thisReal.toStringShort() }}现实时间）
        </span>
      </div>
      <div>
        无限点数每分钟最高收益
        <span v-if="eternity.count.gt(0)">（本次永恒） </span>
        为 {{ format(infinity.bestRate, 2, 2) }}。
      </div>
      <br>
    </div>
    <div
      v-if="eternity.isUnlocked"
      class="c-stats-tab-subheader c-stats-tab-general"
    >
      <div class="c-stats-tab-title c-stats-tab-eternity">
        永恒
      </div>
      <div>
        你拥有 {{ eternityCountString }}<span v-if="reality.isUnlocked"> （本次现实）</span>.
      </div>
      <div v-if="infinity.projectedBanked.gt(0)">
        你将在永恒时获得 {{ formatDecimalAmount(infinity.projectedBanked.floor()) }} {{ pluralize("储备无限次数", infinity.projectedBanked.floor()) }}（{{ formatDecimalAmount(infinity.bankRate) }}/分钟）。
      </div>
      <div v-else-if="infinity.banked.gt(0)">
        永恒时不会获得储备无限次数。
      </div>
      <div v-if="eternity.hasBest">
        最快一次永恒用时 {{ eternity.best.toStringShort() }}。
      </div>
      <div v-else>
        尚无最快永恒记录<span v-if="reality.isUnlocked"> （本次现实）</span>.
      </div>
      <div>
        本次永恒已经用时 {{ eternity.this.toStringShort() }}。
        <span v-if="reality.isUnlocked">
          （{{ eternity.thisReal.toStringShort() }}现实时间）
        </span>
      </div>
      <div>
        永恒点数每分钟最高收益
        <span v-if="reality.isUnlocked">（本次现实） </span>
        为 {{ format(eternity.bestRate, 2, 2) }}。
      </div>
      <br>
    </div>
    <div
      v-if="reality.isUnlocked"
      class="c-stats-tab-subheader c-stats-tab-general"
    >
      <div :class="realityClassObject()">
        {{ isDoomed ? "被毁灭的现实" : "现实" }}
      </div>
      <div>你已完成 {{ quantifyInt("次现实", reality.count) }}。</div>
      <div>按游戏时间计，最快一次现实用时 {{ reality.best.toStringShort() }}。</div>
      <div>按现实时间计，最快一次现实用时 {{ reality.bestReal.toStringShort() }}。</div>
      <div :class="{ 'c-stats-tab-doomed' : isDoomed }">
        已用时 {{ reality.this.toStringShort() }}（本次{{ isDoomed ? "末日" : "现实" }}，现实时间 {{ reality.thisReal.toStringShort() }}）。
      </div>
      <div
        v-if="isDoomed"
        class="c-stats-tab-doomed"
      >
        你已处于毁灭状态 {{ realTimeDoomed.toStringShort() }}（现实时间）。
      </div>
      <div>
        在一次现实中获得现实机器的最大速度：{{ format(reality.bestRate, 2, 2) }}/分
      </div>
      <div>符文稀有度的最大值为 {{ formatRarity(reality.bestRarity) }}。</div>
      <br>
    </div>
  </div>
</template>

<style scoped>
.c-matter-scale-container {
  height: 5rem;
}

.c-stats-tab-general {
  color: var(--color-text);
}

.c-stats-tab-title {
  font-size: 2rem;
  font-weight: bold;
}

.c-stats-tab-subheader {
  height: 15rem;
}

.c-stats-tab-infinity {
  color: var(--color-infinity);
}

.c-stats-tab-eternity {
  color: var(--color-eternity);
}

.c-stats-tab-reality {
  color: var(--color-reality);
}

.c-stats-tab-doomed {
  color: var(--color-pelle--base);
}
</style>