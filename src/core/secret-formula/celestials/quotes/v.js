export const vQuotes = {
  initial: {
    id: 0,
    lines: [
      "真是可悲……"
    ],
  },
  unlock: {
    id: 1,
    lines: [
      "欢迎来到我的现实。",
      "真没想到你竟然能抵达这里。",
      "毕竟，这是属于我的领域……",
      "并非所有人都能像我这般伟大。",
    ],
  },
  realityEnter: {
    id: 2,
    lines: [
      "那就祝你好运吧！",
      "你会需要运气的。",
      "我的现实完美无瑕，你注定一败涂地。",
    ],
  },
  realityComplete: {
    id: 3,
    lines: [
      "这么快……",
      "别太把自己当回事了。",
      "这不过是个开始。",
      "你永远不可能比我更强。",
    ],
  },
  achievement1: {
    id: 4,
    requirement: () => V.spaceTheorems >= 1,
    lines: [
      "才区区一个？真是可悲。",
      "你的成就与我相比，简直黯然失色。",
    ],
  },
  achievement6: {
    id: 5,
    requirement: () => V.spaceTheorems >= 6,
    lines: [
      "这算不了什么。",
      "别太得意忘形了。",
    ],
  },
  hex1: {
    id: 6,
    requirement: () => player.celestials.v.runUnlocks.filter(a => a === 6).length >= 1,
    lines: [
      "别以为接下来的路会变轻松。",
      "区区这点微末成就，你倒挺沾沾自喜的。",
    ],
  },
  achievement12: {
    id: 7,
    requirement: () => V.spaceTheorems >= 12,
    lines: [
      "你究竟是怎么……",
      "这点成绩根本微不足道！",
      "你永远不可能将它们全部完成。",
    ],
  },
  achievement24: {
    id: 8,
    requirement: () => V.spaceTheorems >= 24,
    lines: [
      "不可能……",
      "当初我费了那么大劲才做到的事……",
    ],
  },
  hex3: {
    id: 9,
    requirement: () => player.celestials.v.runUnlocks.filter(a => a === 6).length >= 3,
    lines: [
      "不……不……不……",
      "这绝不可能……",
    ],
  },
  allAchievements: {
    id: 10,
    requirement: () => V.spaceTheorems >= 36,
    lines: [
      "我……你究竟是怎么做到的……",
      "我付出了那么多努力才拿到它们……",
      "我才是最伟大的……",
      "没有人能超越我……",
      "没有人……没有人……没有——",
    ],
  }
};
