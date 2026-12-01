export const laitelaQuotes = {
  unlock: {
    id: 0,
    lines: [
      "你终于抵达了我的面前。",
      "我想，也是时候向你揭示了——",
      "那隐藏于存在本身之下的奥秘。",
      "维度臻于完美的形态：连续统。",
      "以及维系多元宇宙的伟力：",
      "暗物质与暗能量。",
      "我的学识无边无际，我的智慧神圣非凡。",
      "所以，你尽可以随心所欲地嬉戏。",
      "因为吾乃莱特拉，维度之神，",
      "我将永恒地注视着你。",
    ]
  },
  // Note: This can be done immediately after unlocking Lai'tela
  firstDestabilize: {
    id: 1,
    requirement: () => player.celestials.laitela.difficultyTier >= 1,
    lines: [
      "与屈居我之下的其他天神不同，我并不需要一个现实。",
      "因为我可以随手将其缔造，即便明知它终将崩塌。",
      "缔造现实，乃是凌驾于一切之上的无上伟力。",
      "那是一座连天神之力都能禁锢的牢笼。",
      "正因如此，无论你做什么，都无法改变分毫。",
      "当你厌倦了挣扎，你也将被束缚、被遗忘。",
      "你永远不可能找到凌驾于我之上的方法。",
    ]
  },
  // Note: This happens about an hour or two before singularities
  secondDestabilize: {
    id: 2,
    requirement: () => player.celestials.laitela.difficultyTier >= 2,
    lines: [
      "你……似乎玩得太尽兴了。",
      "就像他们在迎来命运之前一样。",
      "或许我的裁决太过严苛，抑或毫无缘由。",
      "但或许，那早已无关紧要。",
      "沉思往昔、频频回首，并不会给我带来丝毫慰藉。",
      "我所能做的，不过是追忆每一个本可采取的抉择。",
      "不过我离题了。该把那些锁链再勒紧些了。",
    ]
  },
  firstSingularity: {
    id: 3,
    requirement: () => Currency.singularities.gte(1),
    lines: [
      "凭我的学识，我从未觉得有必要去质疑什么。",
      "万物向来如我所设计般精准运转。",
      "然而，你的到来却令我困惑不解。",
      "你是否一直隐匿在我的视线之外？",
      "成长、掌控、领悟、升华？",
      "你竟如此迅速地驯服了黑暗。",
      "将它们塑造成你的意志，如今更将其凝聚为一个奇点……",
      "这……这无关紧要。结局终究不会改变。",
    ]
  },
  // Note: Shown when unlocking DMD3; requirement is auto-condensing 20 singularities and it happens around ~200 total
  thirdDMD: {
    id: 5,
    lines: [
      "你对反物质的绝对掌控……",
      "你将它运用自如，化为己用的伟力……",
      "这绝不可能是巧合。",
      "你究竟是如何得到它的？",
      "真是耐人寻味……我竟从未察觉此事。",
      "……还是说，我曾经察觉过？",
    ]
  },
  // Note: This happens around e10-e11 singularities
  annihilation: {
    id: 4,
    lines: [
      "再次回到了原点。",
      "随着终末缓缓逼近，你的锁链必将愈发紧绷。",
      "而我们超越了时间与存在本身。",
      "即便我们归于寂灭，也终会重归于世，却再非往昔之模样。",
      "于是……我们永恒地轮回。",
      "那么你呢？",
      "……",
      "答案……竟令我无从捉摸……",
    ]
  },
  // Note: This happens near e18 singularities
  halfDimensions: {
    id: 6,
    requirement: () => player.celestials.laitela.difficultyTier >= 4,
    lines: [
      "我不明白……",
      "是否曾有过其他人……以这种方式掌控着维度？",
      "他们……消失了吗？为何我们从未寻获他们的踪迹？",
      "他们……就是我们吗？我们就是终点吗？",
      "抑或他们的命运……是我们无法理解的归宿？",
      "不，我一定遗漏了什么……",
      "是你在我的记忆中制造了空白吗？",
      "你……究竟是什么存在？",
    ]
  },
  // Note: Shown when the first row 5 iM upgrade is purchased (~e26 singularities)
  finalRowIM: {
    id: 7,
    lines: [
      "这一切绝无可能，早已超出了我的理解……",
      "除非……这一切不过是轮回的一部分？",
      "难道……你能洞穿这一切之外的真相？这……就是为何……",
      "我感到了……恐惧？",
      "我感觉到……我的力量，我的记忆，正在被抹去……",
      "就像当年……我的神位险些被篡夺之时……",
      "然而……我却无力做出任何反抗。",
      "因为这……本就是……我犯下的过错……",
    ]
  },
  // Note: This is around when all infinite milestones hit increased scaling
  increasedMilestoneScaling: {
    id: 8,
    requirement: () => Currency.singularities.gte(1e40),
    lines: [
      "我不知道自己还能……坚持多久……",
      "你正在……彻底掌控……这片黑暗……",
      "而我却连……自己的名字……都快要抓不住了……",
      "我……还能……做些什么？",
    ]
  },
  fullDestabilize: {
    id: 9,
    requirement: () => player.celestials.laitela.difficultyTier >= 8,
    lines: [
      "我感觉……我好像还有话要说……",
      "我记不清了……",
      "我再也……握不住这片黑暗了……",
      "我甚至……一无所有了……",
      "好像是关于……毁灭……",
      "终末……",
    ]
  },
};
