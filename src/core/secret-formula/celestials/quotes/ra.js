export const raQuotes = {
  unlock: {
    id: 0,
    lines: [
      "有……访客？",
      "我在这里！我就是你在找的那个人……我想应该是吧……",
      "我以前到底是什么来着？",
      "哦对了，记忆之神。",
    ]
  },
  realityEnter: {
    id: 1,
    lines: [
      "我已经好久好久没有见过其他天神了……",
      "你能帮我记起他们吗？",
      "作为交换，我可以赐予你力量。",
    ]
  },
  teresaStart: {
    id: 2,
    requirement: () => Ra.pets.teresa.level >= 2,
    lines: [
      "特……蕾……莎……",
      "我想，我记起来了。",
    ]
  },
  teresaLate: {
    id: 3,
    requirement: () => Ra.pets.teresa.level >= 15,
    lines: [
      "特蕾莎好像是和机器打交道的。",
      "我记得去过特蕾莎的商店好几次。",
      "等等，是不是还有别的天神也开着一家店？",
    ]
  },
  effarigStart: {
    id: 4,
    requirement: () => Ra.pets.effarig.level >= 2,
    lines: [
      "鹿……颈……长……",
      "我记得鹿颈长很友善呢。",
    ]
  },
  effarigLate: {
    id: 5,
    requirement: () => Ra.pets.effarig.level >= 15,
    lines: [
      "鹿颈长是不是非常挑剔来着？",
      "而且我还记得一个令人战栗的现实……",
      "那是关于……苦难的吗？",
    ]
  },
  enslavedStart: {
    id: 6,
    requirement: () => Ra.pets.enslaved.level >= 2,
    lines: [
      "这一位，我怎么也想不完全……",
    ]
  },
  enslavedLate: {
    id: 7,
    requirement: () => Ra.pets.enslaved.level >= 15,
    lines: [
      "我开始记起来了……",
      "我为什么会在这里……",
      "我为什么孤身一人……",
      "救救我。",
    ]
  },
  vStart: {
    id: 8,
    requirement: () => Ra.pets.v.level >= 2,
    lines: [
      "我见过这一位吗？",
      "如此孤独，却又心甘情愿……",
    ]
  },
  vLate: {
    id: 9,
    requirement: () => Ra.pets.v.level >= 15,
    lines: [
      "我好像曾经见过薇一面……",
      "我记得那些成就。",
    ]
  },
  remembrance: {
    id: 10,
    requirement: () => Ra.remembrance.isUnlocked,
    lines: [
      "我想起了一件事！",
      "快看这个！",
      "追忆！",
      "现在我可以更加专注地去回想他们了！",
    ]
  },
  midMemories: {
    id: 11,
    requirement: () => Ra.totalPetLevel >= 50,
    lines: [
      "诸般现实是我的家园，可我却无法创造属于自己的现实。",
      "我只能效仿朋友们的现实。",
      "可是……为什么我听见了声音？",
      "他们是在向我呼救吗？",
    ]
  },
  lateMemories: {
    id: 12,
    requirement: () => Ra.totalPetLevel >= 80,
    lines: [
      "我觉得，他们是在叫我停手。",
      "你……无论你究竟是什么存在？",
      "究竟发生了什么？",
      "我是不是做错了什么？",
    ]
  },
  maxLevels: {
    id: 13,
    requirement: () => Ra.totalPetLevel === Ra.maxTotalPetLevel,
    lines: [
      "终于，我想起了一切。",
      "那片将我放逐的黑暗。",
      "莱特拉……",
      "他们放逐我，是对的。",
      "我的力量……",
      "它会窃取，它会腐化。",
      "求你离开吧。",
      "我不想也伤害到你。",
    ]
  },
};
