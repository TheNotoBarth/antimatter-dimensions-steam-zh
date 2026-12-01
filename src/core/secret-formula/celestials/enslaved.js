export const enslaved = {
  // These entries will be unlocked in no particular order
  progress: {
    hintsUnlocked: {
      id: 0,
      hint: "无名氏想要提供帮助，但这份帮助需要一些时间。",
      condition: () => `在未完成该现实的情况下，于现实内度过超过 ${formatInt(5)} 小时的现实时间；
        现实外的时间按 ${formatPercents(0.4)} 折算。计时器在解锁该现实后开始，并持续累积。`,
    },
    ec1: {
      id: 1,
      hint: "奇怪，自动永恒挑战复兴似乎无法正常工作。",
      condition: () => `一次性获得了超过 ${formatInt(5)} 次永恒挑战 1 的完成次数`,
    },
    feelEternity: {
      id: 2,
      hint: "在这个现实中，无限似乎比平时破碎得更严重，这还能修复吗？",
      condition: "试图修复无限，却发现并点击了“感受永恒”按钮",
    },
    ec6: {
      id: 3,
      hint: `有些挑战变得更难了，但也相应地强化了某些东西。
        真想知道这里有没有哪个挑战其实比正常情况下纯粹更有利。`,
      condition: () => `在完成 ${formatInt(5)} 次永恒挑战 6 后再次进入该挑战，以利用其更便宜的复制器星系`,
    },
    c10: {
      id: 4,
      hint: "有没有办法在没有第八反物质维度的情况下获得反物质星系？",
      condition: "利用普通挑战 10，通过第六反物质维度获得了超过 1 个反物质星系",
    },
    secretStudy: {
      id: 5,
      hint: "时间研究 12？那是什么？",
      condition: () => `点击了隐藏的时间研究，并额外获得了 ${formatInt(100)} 时间之理`,
    },
    storedTime: {
      id: 6,
      hint: "只要等待足够长的时间，这个现实的某些部分似乎就会被侵蚀殆尽。",
      condition: "通过释放储存的时间，使本次现实的游戏时间超过 1 年",
    },
    challengeCombo: {
      id: 7,
      hint: "我能不能利用一个挑战，绕过另一个挑战里的限制？",
      condition: "在处于永恒挑战 6 内部的同时进入了普通挑战 10",
    },
  },
  // These get unlocked sequentially
  glyphHints: [
    "无限符文和时间膨胀符文在这里受到的限制过于严格，几乎派不上用场。",
    "力量符文和时间符文在这里格外强大。",
    `鹿颈长符文只有在拥有合适词条时才有用，但没有它也能完成这个现实。
      复制符文非常有帮助，不过既非必需，也不如力量符文和时间符文那样强力。`
  ]
};
