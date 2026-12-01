import { DC } from "../../constants";

export const effarigUnlocks = {
  adjuster: {
    id: 0,
    description: "可调节的符文等级因子权重",
    cost: 1e7,
    onPurchased: () => {
      Effarig.quotes.unlockWeights.show();
      ui.view.tabs.reality.openGlyphWeights = true;
      Tab.reality.glyphs.show();
    }
  },
  glyphFilter: {
    id: 1,
    description: "符文筛选",
    cost: 2e8,
    onPurchased: () => {
      Effarig.quotes.unlockGlyphFilter.show();
      player.reality.showSidebarPanel = GLYPH_SIDEBAR_MODE.FILTER_SETTINGS;
    }
  },
  setSaves: {
    id: 2,
    description: "符文预设",
    cost: 3e9,
    onPurchased: () => {
      Effarig.quotes.unlockSetSaves.show();
      player.reality.showSidebarPanel = GLYPH_SIDEBAR_MODE.SAVED_SETS;
    }
  },
  run: {
    id: 3,
    description: "鹿颈长的现实",
    cost: 5e11,
    onPurchased: () => {
      Effarig.quotes.unlockRun.show();
    }
  },
  infinity: {
    id: 4,
    label: "无限",
    get description() {
      return ` 复制器上限基于无限次数获得倍率加成
        无限次数会增加你的最大复制器星系数量
        在鹿颈长的现实中，基础无限点数获取上限为 ${format(DC.E200)}
        在鹿颈长的现实中，每种类型的无限点数倍率上限为 ${format(DC.E50)}`;
    },
  },
  eternity: {
    id: 5,
    label: "永恒",
    get description() {
      return ` 永恒次数会生成无限次数
        在鹿颈长的现实中，无限点数不再受到任何限制
        你解锁了无名氏`;
    },
  },
  reality: {
    id: 6,
    label: "现实",
    get description() {
      return " 你解锁了鹿颈长符文（最多同时装备 1 个，且部分效果相互排斥）";
    },
  }
};
