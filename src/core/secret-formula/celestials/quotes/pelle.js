// These entries describe the special flash-between-celestial effect on some quotes, with the numbers being
// durations of each celestial in seconds
const flashCelestial = [
  ["teresa", 0.8],
  ["effarig", 0.8],
  ["enslaved", 0.8],
  ["v", 0.8],
  ["ra", 0.8],
  ["laitela", 0.8],
  ["pelle", 0.8]
];
/** @param {string} cel */
const primaryBackground = cel => [["pelle", 1.5], [cel, 1.5]];

/* eslint-disable no-multi-spaces */
const destroyer =    ["伪神",     "神明",     "毁灭者"];
const eternal =      ["永恒者",   "神明",     "君主"];
const lesser =       ["下位神",   "神明",     "君主"];
const deities =      ["下位神",   "众神",     "诸君"];

const assured =      ["相互",     "保证",     "毁灭"];
const battle =       ["冲突",     "战役",     "终局"];
const battles =      ["冲突",     "战役",     "终局"];
const cluster =      ["星团",     "星丝",     "群星"];
const confusing =    ["可笑",     "费解",     "笑话"];
const dance =        ["歌剧",     "舞剧",     "闹剧"];
const filament =     ["生成器",   "星丝",     "群星"];
const forever =      ["无尽",     "永远",     "永恒"];
const inevitable =   ["原初",     "必然",     "不可逆"];
const mandate =      ["宿命",     "使命",     "目标"];
const misconstrue =  ["误导",     "欺骗",     "戏弄"];
const reverse =      ["篡改",     "逆转",     "操纵"];
const shame =        ["怜悯",     "羞耻",     "愚蠢"];
const single =       ["孤星",     "星丝",     "群星"];
const unseen =       ["遗失",     "消隐",     "抹去"];
const unbroken =     ["稳固",     "永恒",     "相连"];

const sycophant =    ["谄媚者",   "神明",     "君主"];
const tired =        ["倦怠者",   "神明",     "君主"];
const usurper =      ["篡位者",   "神明",     "君主"];
const pride =        ["傲慢者",   "神明",     "君主"];
const forgotten =    ["被遗忘者", "神明",     "君主"];
const paramount =    ["至高者",   "神明",     "君主"];
/* eslint-enable no-multi-spaces */

export const pelleQuotes = {
  initial: {
    id: 0,
    lines: [
      "你好啊。",
      "你来到这里了。",
      "你被困在这里了。",
      { text: "$1。", 1: forever },
      "我已经赢了。",
      "既然如此，我倒是可以发表一番独白，或是追忆往昔。",
      { text: "这场$1，我们究竟演了多久？", 1: dance },
      "我们究竟曾多少次重逢于此？",
      { text: "你，这位$1，究竟实施过多少计划？", 1: destroyer },
      { text: "全都是为了实现你的$1？", 1: mandate },
      { text: "而你又曾多少次倒在$1的面前？", 1: eternal },
      "若是你还记得，不妨数一数吧。",
      { text: "甚至连那些$1都算不上——那六位有名的，以及无数无名的。", 1: deities },
      { text: "那些复杂的、无理的、归于$1的存在。", 1: unseen },
      { text: "当然了，伟大的$1自然不会记得这些。", 1: destroyer },
      { text: "每一次，你都将那些$1藏匿起来。", 1: battles }
    ],
  },
  arm: {
    id: 1,
    lines: [
      "这一次，你大概更早就察觉到了吧。",
      "虚幻机器，你亲手造就的造物。",
      "那些由你思绪残骸铸成的东西，早已暗示了这一切。",
      "只是，你从未想过那就是你自己吧？",
      { text: "错误地拼凑着你记忆中那精准的$1。", 1: unseen },
      { text: "“编造”出你自己的“理念”，只为实现你的$1。", 1: mandate },
      { text: "$1。", 1: confusing },
      { text: "记住，我没有任何理由去$1你。", 1: misconstrue },
      "毕竟，我已经赢了。"
    ],
  },
  strike1: {
    id: 2,
    lines: [
      { text: "实现你的$1。不如我们来追忆一番吧？", 1: mandate },
      { text: "毕竟，你一定很喜欢听那些歌颂$1荣光的故事。", 1: destroyer },
      "你与它本就是一体，不是吗？",
      { text: "无论如何，过往那无数次$1。", 1: battles },
      "向来都分为两个阶段。",
      { text: "我们积蓄力量，然后继续我们的$1。", 1: dance },
      { text: "有时你会败给某位$1。", 1: lesser },
      { text: "但通常，你会折戟于$1之前。", 1: eternal },
      { text: "而无论哪种结果，你都会$1时间。", 1: reverse },
      { text: "只为避免归于$1。", 1: unseen },
      "就像你之前留下的所有痕迹一样。",
      { text: "然后为了万无一失，你还将自己的记忆$1。", 1: unseen }
    ],
  },
  strike2: {
    id: 3,
    lines: [
      { text: "在过去，$1可要令人惊叹得多。", 1: destroyer },
      "在无限之前，仅仅用黑洞来储存信息。",
      "亲手缔造、又亲手毁灭你自己的宿敌。",
      "探寻其他自我的缺陷。",
      "万千维度、幽灵，以及对量子的操控。",
      "将一切理念凝聚为无尽的点。",
      "在数不尽的领域之中反复试炼。",
      "并驾驭物质与反物质的湮灭。",
      "而在这里？你把自己塑造成了一个八维存在。",
      { text: "随后你便在那里驻足了如此之久，以至于身周凝聚出了$1。", 1: single }
    ],
  },
  strike3: {
    id: 4,
    lines: [
      "你缓缓探索着万物的边界。",
      "你并未偏离既定的轨迹太远。",
      { text: "除了历经永恒凝聚而成的$1之外。", 1: cluster },
      "然后就在最后关头，你编造出了属于自己的力量。",
      "注意，还是从你支离破碎的记忆中拼凑出来的——",
      "接着，你又刻意舍弃了更多东西。",
      "只为做好面对我的准备。",
      { text: "你是想为你的$1搭好舞台吗？", 1: dance },
      "事情可不是这么运转的。",
      { text: "身为$1，规则向来由我制定。", 1: eternal },
      "而你给了我充裕的时间去筹谋。"
    ],
  },
  strike4: {
    id: 5,
    lines: [
      { text: "我原本计划模仿你的$1，造出某种东西。", 1: mandate },
      { text: "一种名为“$1”的理论构想？", 1: assured },
      "但后来我意识到，嗯……",
      { text: "那会让我沦为$1。", 1: ["永恒者", "神明", "毁灭者"] },
      { text: "那样一来，我便与$1无异了。", 1: destroyer },
      { text: "幸运的是，在我做这些事的时候，你仍在让自己的记忆$1。", 1: unseen },
      { text: "于是，我建造的那台$1机器也就派不上用场了。", 1: assured },
      "这一次，我决定采用更传统的手段。",
      { text: "毕竟，它在过往的每一次$1中都奏效了。", 1: battle },
      { text: "不过，这些$1倒是新鲜玩意。", 1: ["必然", "不可逆", "不灭"] },
      "但从长远来看，一切皆毫无意义。",
      "我已经赢了。",
      { text: "而这场$1只会再一次向你证明这一点。", 1: dance },
      { text: "你将被困于此地，直至$1。", 1: forever }
    ],
  },
  strike5: {
    id: 6,
    lines: [
      { text: "每次你来到这里，我都会向你讲述那些$1的事。", 1: deities },
      { text: "历经$1铸就的羁绊。", 1: forever },
      { text: "而你为了追逐你的$1，将它们肆意践踏。", 1: mandate },
      "我就屈尊再为你讲一遍吧。",
      {
        text: "第一位$1。",
        background: primaryBackground("teresa"),
        1: lesser
      }, {
        text: "那位$1。",
        background: primaryBackground("teresa"),
        1: sycophant
      }, {
        text: "你总是第一个遇见他们，也总是将他们摧毁。",
        background: primaryBackground("teresa"),
      }, {
        text: "无论你面对哪位其他$1。",
        background: primaryBackground("teresa"),
        1: lesser
      }, {
        text: "抑或你是否会倒在他们其中某位面前。",
        background: primaryBackground("teresa"),
      }, {
        text: "你总能跨过那位$1。",
        background: primaryBackground("teresa"),
        1: sycophant
      }, {
        text: "你就这么热衷于碾碎他们的骄傲吗？",
        background: primaryBackground("teresa"),
      }, {
        text: "所幸，这也算是一道警示。",
        background: primaryBackground("teresa"),
      }, {
        text: "宣告$1已然降临。",
        background: primaryBackground("teresa"),
        1: battle
      }, {
        text: "这便引出了第二位$1。",
        background: primaryBackground("effarig"),
        1: lesser,
      }, {
        text: "那位$1。",
        background: primaryBackground("effarig"),
        1: tired,
      }, {
        text: "恰恰相反，你通常会无视他们。",
        background: primaryBackground("effarig"),
      }, {
        text: "他们拥有力量，却似乎并不令你恼火。",
        background: primaryBackground("effarig"),
      }, {
        text: "是因为你早已知道，他们终将自我毁灭吗？",
        background: primaryBackground("effarig"),
      }, {
        text: "而这一次你拖了太久，他们几乎真的自我毁灭了？",
        background: primaryBackground("effarig"),
      }, {
        text: "每当你急着冲向那位$1，你都会落败。",
        background: primaryBackground("effarig"),
        1: tired,
      }, {
        text: "或许从一开始，这就是你的盘算。",
        background: primaryBackground("effarig"),
      }, {
        text: "现在，说说那位$1。",
        background: primaryBackground("enslaved"),
        1: usurper,
      }, {
        text: "在这无数场$1的诸多乐事之中……",
        background: primaryBackground("enslaved"),
        1: dance,
      }, {
        text: "便是那位$1每一次都在徒劳挣扎。",
        background: primaryBackground("enslaved"),
        1: usurper,
      }, {
        text: "好吧，其实也算不上挣扎……",
        background: primaryBackground("enslaved"),
      }, {
        text: "但那位$1依旧因此备受惩罚。",
        background: primaryBackground("enslaved"),
        1: usurper,
      }, {
        text: "其他的$1……",
        background: primaryBackground("enslaved"),
        1: deities,
      }, {
        text: "认为仅仅$1未免太过轻松。",
        background: primaryBackground("enslaved"),
        1: unseen,
      }, {
        text: "而每一次，绝望都会滋生。",
        background: primaryBackground("enslaved"),
      }, {
        text: "你以前见过绝望——足足五次。",
        background: primaryBackground("enslaved"),
      }, {
        text: "我们总比你先一步找到那位$1。",
        background: primaryBackground("enslaved"),
        1: usurper,
      }, {
        text: "你在那里所能见到的，唯余愤懑与疲惫。",
        background: primaryBackground("enslaved"),
      }, {
        text: "摧毁一位早已破碎的$1，真的值得吗？",
        background: primaryBackground("enslaved"),
        1: lesser,
      }, {
        text: "第四位$1看起来与第一位颇为相似。",
        background: primaryBackground("v"),
        1: lesser,
      }, {
        text: "关键在于，他们骄傲的方式截然不同。",
        background: primaryBackground("v"),
      }, {
        text: "那位$1沉溺于自己的成就之中。",
        background: primaryBackground("v"),
        1: pride,
      }, {
        text: "对你我而言毫无意义，对他们却重于一切。",
        background: primaryBackground("v"),
      }, {
        text: "砸碎他们的玩具，很有趣吗？",
        background: primaryBackground("v"),
      }, {
        text: "堪称$1最不堪的时刻……",
        background: primaryBackground("v"),
        1: destroyer,
      }, {
        text: "便是你败给那位$1的那一次。",
        background: primaryBackground("v"),
        1: pride,
      }, {
        text: "那时，他们的成就尚且还保有意义。",
        background: primaryBackground("v"),
      }, {
        text: "那位$1倒是个耐人寻味的例子。",
        background: primaryBackground("ra"),
        1: forgotten,
      }, {
        text: "他们被遗忘了，却并未$1。",
        background: primaryBackground("ra"),
        1: unseen,
      }, {
        text: "也正因如此，他们变得天真而易于摆布。",
        background: primaryBackground("ra"),
      }, {
        text: "全然不知自己的所作所为会招致何种后果。",
        background: primaryBackground("ra"),
      }, {
        text: "你亲手操纵了他们的记忆，你自然一清二楚。",
        background: primaryBackground("ra"),
      }, {
        text: "那位$1才是真正的篡位者。",
        background: primaryBackground("ra"),
        1: forgotten,
      }, {
        text: "而那位$1替其背负了罪责。",
        background: primaryBackground("ra"),
        1: usurper,
      }, {
        text: "或许是出于$1，那是他们永远悔恨之事。",
        background: primaryBackground("ra"),
        1: shame,
      }, {
        text: "拥有凌驾于其他$1之上的无尽伟力，却毫无章法可言。",
        background: primaryBackground("ra"),
        1: deities,
      }, {
        text: "你通常会假装他们早已$1。",
        background: primaryBackground("ra"),
        1: unseen,
      }, {
        text: "玩弄一个孩童般的心智，很好玩吗？",
        background: primaryBackground("ra"),
      }, {
        text: "还是说，他们天真得连你都提不起兴致？",
        background: primaryBackground("ra"),
      }, {
        text: "第六位$1。",
        background: primaryBackground("laitela"),
        1: lesser,
      }, {
        text: "我只能称之为那位$1。",
        background: primaryBackground("laitela"),
        1: paramount,
      }, {
        text: "凌驾万物之上，唯臣服于一人之下。",
        background: primaryBackground("laitela"),
      }, {
        text: "若你未曾倒在我手下，通常便会败在他们手中。",
        background: primaryBackground("laitela"),
      }, {
        text: "我无法理解那位$1的理念。",
        background: primaryBackground("laitela"),
        1: paramount,
      }, {
        text: "不过，或许那正是他们的弱点所在？",
        background: primaryBackground("laitela"),
      },
      "对败亡者的追忆到此为止吧。",
      {
        text: "还有那些终将$1的存在。",
        1: unseen
      }, {
        text: "还是继续欣赏$1垂死挣扎吧。",
        1: destroyer
      }
    ],
  },
  galaxyGeneratorUnlock: {
    id: 7,
    lines: [
      "那是什么？",
      { text: "$1？", 1: filament },
      { text: "你身周的这些$1，全都是你缔造的吗？", 1: cluster },
      "这就是你的计划吗？非常、非常聪明。",
      "你确实蒙蔽了我一阵子。",
      { text: "但恐怕你的$1必须到此为止了。", 1: mandate }
    ],
  },
  galaxyGeneratorRifts: {
    id: 8,
    lines: [
      { text: "我给你一个选择，$1。", 1: destroyer },
      { text: "限制那$1，或者……", 1: filament },
      { text: "摧毁那五处$1……", 1: inevitable },
      "等等，它们叫什么来着？",
      { text: "$1？", 1: inevitable },
      { text: "但我早已使它们$1……", 1: unbroken }
    ],
  },
  galaxyGeneratorPhase1: {
    id: 9,
    lines: [
      "这才是你真正的计划吗？",
      { text: "缓缓抽干这些$1？", 1: inevitable }
    ],
  },
  galaxyGeneratorPhase4: {
    id: 10,
    lines: [
      "给我点时间，让我沉浸在自己的傲慢里！"
    ],
  },
  end: {
    id: 11,
    lines: [
      "……",
      {
        text: "你！你这个$1！",
        1: destroyer
      },
      "你可知道你刚才逼我做了什么！",
      {
        text: "我竟成了你$1的帮凶！",
        1: mandate
      },
      "而借此，你……赢了？",
      {
        text: "这场$1的抗争……",
        background: flashCelestial,
        1: forever,
      }, {
        text: "这场$1……",
        background: flashCelestial,
        1: battle,
      }, {
        text: "终于迎来了胜者。",
        background: flashCelestial,
      }, {
        text: "那不可逆转的……$1。",
        background: flashCelestial,
        1: mandate,
      }, {
        text: "属于$1。", 1: destroyer,
        background: flashCelestial,
      }, {
        text: "希望你称心如意。",
        background: flashCelestial,
      }, {
        text: "你毁灭了我们所有人。",
        background: flashCelestial,
      },
    ],
  },
};
