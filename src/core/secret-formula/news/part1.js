import { DC } from "../../constants";

// A = always there
// L = locked
// R = random chance condition
// P = patreon
// AI = created with gpt2

function newsAnimSpd(seconds) {
  return seconds / player.options.news.speed;
}


export const newsPart1 = [
  {
    id: "a1",
    text: "饼干是个谎言。",
  },
  {
    id: "a2",
    text: "反物质幽灵并不存在，就像普通物质幽灵一样。归根结底，它们连“物质”都算不上。"
  },
  {
    id: "a3",
    text: "核电站已被淘汰，人类全面改用反物质发电。"
  },
  {
    id: "a4",
    text: "科学已证实反物质饼干根本不存在，谁再传谣就别怪我们不客气了。"
  },
  {
    id: "a5",
    text: "由于新近发现储量巨大，反物质价格暴跌。"
  },
  {
    id: "a6",
    text: "今日新闻：人类向反物质之神献上了一场反物质牲畜祭祀。"
  },
  {
    id: "a7",
    text: "你造出了 1 单位反物质！虽然也不知道这有啥意义。"
  },
  {
    id: "a8",
    text: "“到头来，这一切都反物质足轻重（IN THE END, IT DOESN'T ANTIMATTER）” —— hevipelle"
  },
  {
    id: "a9",
    text: "这一切都不重要（None of this matters）。"
  },
  {
    id: "a10",
    text: "既然都是反物质了，那又有什么关系（matter）呢？"
  },
  {
    id: "a11",
    text: "科学家证实，反物质的颜色是“蓝紫色”（Blurple）。"
  },
  {
    id: "a12",
    text: "NASA 是怎么筹办派对的？他们“行星（planet / plan it）”！"
  },
  {
    id: "a13",
    text:
      `电子们如今看到了生活中的美好一面。
      我们打算把这些快乐的电子叫做“正电子（Positrons）”……等等，这名字已经被占用了？`
  },
  {
    id: "a14",
    text:
      `这句完全没用的废话不会给你带来任何进展，你心里也门儿清。
      究竟是什么样恶劣又讨厌的家伙才会想出这种句子，他死后多半要下地狱吧，
      还有开发者为什么要把这玩意实装进游戏里？就算你一直盯着看，
      （第一次）也绝对不可能把它读完。`
  },
  {
    id: "a15",
    text: `“幽灵向你问好” —— Boo-chan`
  },
  {
    id: "a16",
    text: `“谁能叫 hevi 冷静一点？” —— Mee6`
  },
  {
    id: "a17",
    text: "由于反物质扰乱了物理法则，一只原本是驼鹿的生物现在变成了人类。"
  },
  {
    id: "a18",
    text: "!hi"
  },
  {
    id: "a19",
    text: `“行吧” —— Alright`
  },
  {
    id: "a20",
    text: "反物质语中不存在英语里的问候语。"
  },
  {
    id: "a21",
    text: "全部最大，还是不全部最大，这是个问题。"
  },
  {
    id: "a22",
    text: "一，二，跳过一堆，九十九，NaN！"
  },
  {
    id: "a23",
    text: "不行啊妈，这游戏暂停不了。"
  },
  {
    id: "a24",
    text: "科学记数法已加入战场。"
  },
  {
    id: "a25",
    text: `“让宇宙再次伟大！” —— 特朗普之反物质分普（Tronald Dump）`
  },
  {
    id: "a26",
    text: "#沙雕梗图频道"
  },
  {
    id: "a27",
    get text() {
      return `一个新兴宗教已经创立，并正像野火般迅速蔓延。该教派的信徒崇拜着
        天界佩勒——反物质之神。他们还坚信 ${format(Number.MAX_VALUE, 2)}
        就是无限。`;
    }
  },
  {
    id: "a28",
    text: "刚才有人摸了一团不明物体，结果当场爆炸了。到底是那团东西是反物质，还是那老哥本身就是炸药做的？"
  },
  {
    id: "a29",
    text: `如果你不是在 Kongregate、Steam 或 https://ivark.github.io/AntimatterDimensions/ 上游玩，
      那你玩的肯定是山寨盗版网站。`
  },
  {
    id: "a30",
    text: "去 Kongregate 上给个五星好评吧，让更多人也能体验到这五星级的评价。"
  },
  {
    id: "a31",
    text: "哇！（BOO!）"
  },
  {
    id: "a32",
    text: `“你吃太久了。” —— Hevipelle`
  },
  {
    id: "a33",
    text: `“我讨厌我自己。” —— Boo-chan`
  },
  {
    id: "a34",
    text: `“我的天哪” —— Xandawesome`
  },
  {
    id: "a35",
    text: "在我们之上，空无一物，唯余繁星，高悬其上。"
  },
  {
    id: "a36",
    text: "你觉得自己很有干劲去制造反物质。但压根没人想吃你的反物质。"
  },
  {
    id: "a37",
    text: "有人态度不太友好，结果喜提了一场反物质风暴。"
  },
  {
    id: "a38",
    text: "你活着，你占据空间，你有质量，你举足轻重（matter）……除非你是反物质（antimatter）。"
  },
  {
    id: "a39",
    text: "我点击得太快了……我的电脑现在已经非物质化了。"
  },
  {
    id: "a40",
    text:
      `“如果一个外星人降落在你家前院草坪上，并伸出一只附肢向你示好，在和它套近乎之前，
      先朝它扔一颗台球8号球。如果那只附肢爆炸了，那这外星人多半是由反物质构成的。
      如果没爆，那你就可以带它去见你们的领袖了。” —— 尼尔·德格拉斯·泰森`
  },
  {
    id: "a41",
    text:
      "宇宙中的物质与反物质总量必须永远保持相等；我猜你妈的体重在其中贡献了不少平衡。"
  },
  {
    id: "a42",
    text: "物质既不能被创造，也不会被毁灭。"
  },
  {
    id: "a43",
    text: "我们挖了个大坑来存放这些反物质……阿黛尔正在里面打滚呢（Rolling in the Deep）。"
  },
  {
    id: "a44",
    text: "如果万物皆由反物质构成，那你照镜子时怎么看得到自己？"
  },
  {
    id: "a45",
    text: "由于反物质生物不知怎地能预知明天的行情，股市已经全面崩盘。"
  },
  {
    id: "a46",
    text: "我家狗子吃了太多反物质，现在它开始“喵喵”叫了！"
  },
  {
    id: "a47",
    text: "如果你往计算器里输入无限（∞），它会算出 42！"
  },
  {
    id: "a48",
    text: "你发现了最稀有的反物质悲伤蛙（Pepe），超稀有限定版！"
  },
  {
    id: "a49",
    get text() {
      return `这期视频能拿到 ${format(1e169)} 个赞吗？？？一键三连走起！！`;
    }
  },
  {
    id: "a50",
    text: "反物质的气味终于被揭晓了——闻起来像小猫咪。"
  },
  {
    id: "a51",
    text: "只不过是墙上的又一块反物质砖罢了。"
  },
  {
    id: "a52",
    text: "被狙了吧，菜鸟！"
  },
  {
    id: "a53",
    text: `“非常感谢。” —— Dankesehr`
  },
  {
    id: "a54",
    text: "当前世界局势已向全球发出 SOS 警报！！MAYDAY，MAYDAY！！"
  },
  {
    id: "a55",
    text:
      `“正如太阳必然从西边升起一样确定无疑，在地球上所有的歌手与诗人之中，
      我乃最强之最。” —— Hevipelle`
  },
  {
    id: "a56",
    text: `“我超会用 GitHub 的。” —— Hevipelle`
  },
  {
    id: "a57",
    text:
      `反物质人类建立了一个新的聊天服务器用来监视普通物质人类，
      世界瞬间陷入了一片混乱与不和（Discord）。`
  },
  {
    id: "a58",
    text:
      `一项新研究表明，食用土豆与反物质内爆风险增加有关。
      科学家建议大家多吃点。`
  },
  {
    id: "a59",
    text: `“我以为我把那个 Bug 修好了，但不知道哪次更新又把它搞炸了。” —— Hevipelle`
  },
  {
    id: "a60",
    text: `“那或许我真的是同性恋吧” —— Bootato`
  },
  {
    id: "a61",
    text: "突发新闻！Hevipelle 刚刚宣布，“全部最大”按钮确实要被移除了！"
  },
  {
    id: "a62",
    text: "我将这款游戏献给我的女朋友。"
  },
  {
    id: "a63",
    text:
      `反物质枪不会杀人，反物质人才会杀反物质人；但照这么说，
      难道反物质烤面包机不烤反物质吐司，是反物质吐司在烤反物质吐司吗？`
  },
  {
    id: "a64",
    text: "不过在反物质人看来，他们自己才是普通物质，而我们才是反物质吧？"
  },
  {
    id: "a65",
    text: "一切都反物质所谓了。"
  },
  {
    id: "a66",
    text:
      `开学季让全宇宙的学生们人心惶惶，因为学校不再对物质学生和反物质学生实行隔离分班。
      正反湮灭事故正频频发生。`
  },
  {
    id: "a67",
    text: "为什么从来没人讨论第零维度？"
  },
  {
    id: "a68",
    text: "肥嘟嘟的猫咪（fatter catter）一屁股坐（satter）在了反物质（antimatter）上。"
  },
  {
    id: "a69",
    text: "是谁把狗狗（DOgs）放出来的？"
  },
  {
    id: "a70",
    text: "如果你看不到这条消息，说明你把新闻跑马灯关掉了。"
  },
  {
    id: "a71",
    text: "他并没有退群，只是把服务器静音了，这样就不会收到消息提醒。"
  },
  {
    id: "a72",
    text: `“网上找到的大多数名人名言都是瞎编归功的。” —— 亚伯拉罕·林肯`
  },
  {
    id: "a73",
    text: `“现在应该能跑通了，然而并没有。” —— Hevipelle`
  },
  {
    id: "a74",
    text: "这游戏才没有什么报错……那些叫“另类成功”。"
  },
  {
    id: "a75",
    text:
      `人类发现了第三种物质：空物质（null matter）。它什么用也没有，基本是个废物。
      发现它的科学家已经被开除了。`
  },
  {
    id: "a76",
    text: "你岳母一直在你耳边唠叨，嫌你摆了太多反物质对撞机。"
  },
  {
    id: "a77",
    text: "如果物质存在，那反物质是不是就不存在了？"
  },
  {
    id: "a78",
    text: "反物质 = 生命。不是圆石，不是泥土，都不是。就是反物质。"
  },
  {
    id: "a79",
    text: "突发新闻：错误 错误 错误"
  },
  {
    id: "a80",
    text: "如果一只反木拨鼠能拨反木头，那一只反木拨鼠到底能拨多少反木头？"
  },
  {
    id: "a81",
    text: "混沌不是深渊，混沌是一坨物质。"
  },
  {
    id: "a82",
    text: `“那是因为我是个优秀的开发者，刚才推上去的代码绝对能完美运行。” —— Hevipelle`
  },
  {
    id: "a83",
    text: "反物质到底出了什么事（What's the matter）？"
  },
  {
    id: "a84",
    text: "当别人说话只说一半的时候，是不是特别让人烦"
  },
  {
    id: "a85",
    text: "别反着引用我的话。"
  },
  {
    id: "a86",
    text: "反物质很诚实，而普通物质总是“编造一切”（make up everything）。"
  },
  {
    id: "a87",
    text:
      `根据已知的任何航空定律都无法解释的原理，一只蜜蜂有好几种方法
      可以被反物质吞噬得一干二净。`
  },
  {
    id: "a88",
    text: "你要么作为物质死去，要么活得够久，直到被反物质吞噬，然后再死一次。"
  },
  {
    id: "a89",
    text: "当你长久地凝视反物质，反物质也在凝视着你。"
  },
  {
    id: "a90",
    text: `“永远都会放弃你，永远都会让你失望。” —— 反·瑞克·阿斯利`
  },
  {
    id: "a91",
    text: "《反物质维度》：下一次更新永远只在 5 小时之后。永远如此。"
  },
  {
    id: "a92",
    get text() {
      const games = [
        {
          name: "Antimatter Dimensions（反物质维度）",
          link: "https://ivark.github.io/"
        },
        {
          name: "FE000000",
          link: "https://dan-simon.github.io/misc/fe000000/"
        },
        {
          name: "Trimps（脆皮小兵）",
          link: "https://trimps.github.io/"
        },
        {
          name: "Mine Defense（该游戏在 https 下界面会损坏，请务必使用 http 访问！）",
          link: "http://scholtek.com/minedefense"
        },
        {
          name: "Wizard and Minion Idle（巫师与随从挂机）",
          link: "https://www.kongregate.com/games/Oninou/wami"
        },
        {
          name: "Anti-Idle（反挂机）",
          link: "https://www.kongregate.com/games/Tukkun/anti-idle-the-game"
        },
        {
          name: "Synergism（协同效应）",
          link: "https://synergism.cc/"
        },
        {
          name: "Universal Paperclips（宇宙回形针）",
          link: "https://www.decisionproblem.com/paperclips/index2.html"
        },
        {
          name: "Monies<sup>2</sup",
          link: "https://sneekxy.nmtechgroup.com/monies2/"
        },
        {
          name: "The First Alkahistorian（第一炼金史官，第 1、2、3 阶段）",
          link: "https://nagshell.github.io/elemental-inception-incremental/"
        },
        {
          name: "Melvor Idle（梅尔沃放置）",
          link: "https://melvoridle.com/"
        }
      ];
      const game = games.randomElement();
      return `一位不愿透露姓名的《反物质维度》开发者强烈推荐你去玩
        <a href="${game.link}" target="_blank">${game.name}</a>`;
    },
  },
  {
    id: "a93",
    text:
      `如果满分 10 分，我给这款游戏打一个稳稳的
      <span style='color: red'>java.lang.IndexOutOfBoundsException</span> 分`
  },
  {
    id: "a94",
    text: "成为物质，还是成为反物质，这是个问题。"
  },
  {
    id: "a95",
    text: "为什么所有东西都这么“Hevi”（沉重）？"
  },
  {
    id: "a96",
    text:
      `科学早在多年前就已证明，由普通物质构成的猫都是混蛋。现在我们有一个好消息：
      由反物质构成的猫也照样是混蛋。`
  },
  {
    id: "a97",
    text: "从来没人告诉过我，反物质世界不会把我碾成渣。"
  },
  {
    id: "a98",
    text: "反物质就像互联网一样。如果你正在读这句话，说明你永远嫌它不够多。"
  },
  {
    id: "a99",
    text:
      `“反物质让时间旅行成为可能，我回到这里就是为了让过去再次伟大。”
      —— 第二任世界总统`
  },
  {
    id: "a100",
    text: "请插入第 -1 号光盘以继续游玩《反物质维度™》。"
  },
  {
    id: "a101",
    text: "世界观剧情 —— 敬请期待™"
  },
  {
    id: "a102",
    text: "我曾经也是反物质的一部分，直到我的膝盖中了一发普通物质。"
  },
  {
    id: "a103",
    text:
      `反物质……反物质永不改变……直到你涉足反物质的量子物理领域，
      但目前我们还没有足够的超光速粒子来研究那个。`,
    get unlocked() { return PlayerProgress.realityUnlocked() || PlayerProgress.dilationUnlocked(); }
  },
  {
    id: "a104",
    text: "《反物质维度》里没有战争。在这里我们很安全。在这里我们很自由。"
  },
  {
    id: "a105",
    text: "反物质成功解决了全球变暖问题。另外据不相关报道，地球已经不复存在。"
  },
  {
    id: "a106",
    text:
      `反水、反土、反火、反气。很久以前，四个反物质国度和谐共处。
      直到反火烈国发动了袭击，一切都变了。只有掌握全部四种反元素的反神通，
      才能为反物质世界带来平衡；然而当世界最需要他的时候，他不小心
      碰到了普通物质，当场爆炸了。`
  },
  {
    id: "a107",
    text: "如果你打开一个反物质开箱，是不是相当于把随机家当卖掉来换游戏币？"
  },
  {
    id: "a108",
    text: "人们已经开始质疑 Hevipelle 是否真的存在了。"
  },
  {
    id: "a109",
    text:
      `《反物质维度》由 Lehmä（乳牛）自豪赞助！现正推出吃草教学课程！
      教你分辨哪些草能安全下肚，哪些草吃了会出事。`,
    isAdvertising: true
  },
  {
    id: "a110",
    text:
      `现在是公元 2422 年。更新依然还没发。Hevi 正在忙着平衡第 38 层声望重置的
      “不有趣无限维度（unfunity dimension dimensions）”和挑战。游戏里已经有超过 100 行成就了。
      他们正准备开始启用 breaking_breaking_breaking_infinity.js。`
  },
  {
    id: "a111",
    text: "导入“Christmas”即可解锁隐藏主题。"
  },
  {
    id: "a112",
    text:
      `你他妈刚才到底跟我说什么呢，小婊子？我告诉你，我可是从反物质海豹突击队以第一名毕业的，
      参与过无数次针对第九维度的秘密突袭，名下有超过 300 NNnNeMI-NNnNe 个经确认的击杀数。
      我受过专业的土豆战争训练，还是整个反物质银河武装部队里的头号狙击手。
      你在我眼里屁都不是，不过就是又一次无限罢了。我会用这个维度前所未见的手速狂按“全部最大”，
      把你他妈直接抹除，记住老子的脏话。你以为在跨维度网络上喷完屎还能全身而退？
      再想想吧，蠢货。就在此时此刻，我正在联系遍布银河系的自动购买器秘密网络，
      你的无限点数（IP）地址已经被追踪定位了，所以赶紧准备迎接大坍缩吧，蛆虫。
      一场将你那可悲的小小人生彻底抹去的大坍缩。你死定了，小鬼。我随时随地都能现身，
      光用鼠标就能用七百多种😠💩不同的方式干掉你。我不仅受过极度严苛的维度提升格斗训练，
      还能动用反物质海军陆战队的全部军火库，并且我会火力全开，把你那可怜的屁股从宇宙表面彻底抹除，
      你这坨小狗屎。要是你早知道自己那句“小机灵”的评论会招来何等毫不留情（unhevi）的报复，
      或许你当时就会管住你那张臭嘴了。但你没有，你管不住，现在你就给我乖乖“买到 10 个”去吧，
      你这个该死的蠢货。我会把反物质大便拉得你全身都是，让你彻底淹死在里面。
      你死定了，小鬼。`
  },
  {
    id: "a113",
    text:
      `所以，我思考这个问题已经很久了。《反物质维度》……它到底意味着什么？
      显然它是一款游戏。你购买第一维度，它为你产出反物质，第二维度产出第一维度，
      以此类推……但它究竟想表达什么？它不可能只是一款游戏，那样未免太过平淡了。
      开发者一定把它做成了一个隐喻。就在我进行每周一次用指甲钳修剪阴毛的例行仪式时，
      顿悟终于降临了。这里的“维度（dimensions）”，其实就是“抑郁（depression）”一词
      若隐若现的刻意拼写。普通物质是那些不断叠加、助长抑郁的残酷消极念头，
      而反物质则是驱散抑郁的积极想法与挚友良伴。你从微小的事物起步，
      几乎难以察觉地与抑郁抗衡，但只要坚持下去，力量就会逐渐积聚。然而它似乎永远无法彻底治愈一切，
      抑郁仿佛会绵延至“无限”。于是你继续前行。但终有一天你会明白，抑郁并不是无限的，
      它只是非常非常庞大而已。只要付出足够的努力，你的“维度”最终会创造出足够多的“反物质”，
      去超越那看似无边无际的抑郁。随后，一切可能性都向你敞开。你久违地真正感到了快乐，
      而且当你跨过甚至似乎“打破”了抑郁的“无限”之后，你的快乐开始呈指数级暴涨。
      你不断前进，直到曾经那片“无限”与你如今在人生中所收获的幸福相比显得微不足道——
      哪怕一切重来，你也能在眨眼之间再次跨越那个无限。如果你想知道这多层声望重置分别代表什么……
      “维度转换”是寻找能带给你快乐的新事物与新方法。“维度提升”则是升级这些事物与方法。
      打个比方，买一辆新车就是一次“维度转换”，而把旧车置换成更好的新车就是一次“维度提升”。
      “永恒”则是人生中的重大悲剧，比如挚爱之人离世。那场重创会让你直接跌回原点，
      看似再无翻身之日。但假以时日，你会变得比以往更加坚强、更加快乐。
      “维度献祭”就是搬家远行。你不得不舍弃许多曾经带给你快乐的东西，
      但新环境里蕴藏着全新的机遇，而那些新机遇会给你带来前所未有的幸福。
      “计数频率”代表着你有多容易感到快乐，而“时间维度”则会让你更容易收获幸福。
      《反物质维度》，正是一位抑郁症患者成功战胜病魔的动人隐喻。`,
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "a114",
    text:
      `（让我入睡）将我安眠于内心深处。（我睡不着）将我安眠于内心深处。（放过我）低语我的名字，
      将我交付予黑暗。（让我入睡）留住我温热的牛奶。（我无法入眠）趁我尚未燃尽成灰。
      （放过我）任我沦为如今这般虚无。`
  },
  {
    id: "a115",
    text:
      `下次更新前瞻 —— 战利品开箱系统！开启宇宙宝箱、星系宝箱与全能宝箱，感受满满的自豪感与成长体验，
      有机会开出稀有皮肤、附带更独特奖励的独特挑战、时间跳过券，甚至还有全新维度！`
  },
  {
    id: "a116",
    text: "设计这么多维度的初衷，是为了给玩家带来一种自豪感与成就感。"
  },
  {
    id: "a117",
    text: "刷新页面能治好癌症。"
  },
  {
    id: "a118",
    text: "我有一个第九，我有一个维度……呃……它根本不存在！"
  },
  {
    id: "a119",
    text:
      `我们是从什么时候开始播报这种鬼东西的？里面一半连正经新闻都算不上，全是段子和元梗，
      根本莫名其妙——哈哈哈别管上面那句，我最爱吃鸡——`
  },
  {
    id: "a120",
    text: "现在是 1944 年，Hevipelle 没法给 AD 发更新，因为他还没出生。"
  },
  {
    id: "a121",
    text: `“那个维度不存在” —— GhostBot`
  },
  {
    id: "a122",
    text:
      `你平时以为的绝大多数坚果，其实在植物学上都属于核果种子或豆科植物。
      而另一方面，Hevipelle 简直疯疯癫癫（nutty），因此完全可以被归类为一种干裂不分室的果实。`
  },
  {
    id: "a123",
    text: "芬兰宣布将开始进口“设计（Design）”。"
  },
  {
    id: "a124",
    text: "整天这样导入导出，搞得我都“困惑（Confused）”了。"
  },
  {
    id: "a125",
    text:
      `仅限今日，拨打 1-800-ANTIMATTER 即可免费领取一个无限维度！包裹还附带
      全程免运费以及一台免费的高清抗 V（ANTI-V）！！！仅限今日，惊爆低价只要 42！
      预计送达时间 —— 5 小时。`,
    isAdvertising: true
  },
  {
    id: "a126",
    text: "1e420 飞叶子时间到（blaze it）。"
  },
  {
    id: "a127",
    text: "这游戏才没有 Bug，只是你打开方式不对。"
  },
  {
    id: "a128",
    get text() {
      return `反物质维度.mp${format(Number.MAX_VALUE, 2)}`;
    }
  },
  {
    id: "a129",
    text:
      `<a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ' target='_blank'>
      https://www.youtube.com/watch?v=dQw4w9WgXcQ</a>`
  },
  {
    id: "a130",
    text: "点这里就能解锁那个隐藏成就。",
    // This next line is needed for this news ticker to unlock
    // the secret achievement.
    onClick: () => undefined
  },
  {
    id: "a131",
    text:
      `警告 —— 我们刚刚收到消息，存在感染“蛇怪”型精神病毒的风险，类似于臭名昭著的“眨眼鹦鹉”。
      这一特定变体被称为“分形病 III 型”。据信它会导致大脑像电脑死机一样发生“崩溃”，
      原因是图像所蕴含的数学复杂度产生了人脑无法理解的数学概念，这种贡德尔式冲击输入
      最终会通过贡德尔剧透引发彻底崩溃。所有研究过它的人最终都以同样的方式死去，
      因此无法得知确切原理，但这是目前公认的解释。无论如何，随着“Design”主题模式的引入，
      以及关于它自发出现的报告增多，反复多次见到这一模式可能会在脑海中形成类似“分形病 III 型”的意象。
      有鉴于此，如果你发现自己饱受其扰，我们有以下建议：首先，立即刷新页面，看看能否解决问题。
      如果不行，请前往“设置”，把主题从 Design 换成其他任何主题——真的，随便什么都好。
      最重要的是，祝你好运。我们再也承受不起观众的流失了。`
  },
  {
    id: "a132",
    text: "要是我英语不好，我就努力学英语，直到我英语变好为止。"
  },
  {
    id: "a133",
    text:
      `曾经有人告诉我，反物质会把我碾压过去。我可不是棚屋里最锋利的那颗原子。好吧，
      反物质管涌不停地冒出来，根本停不下来……`
  },
  {
    id: "a134",
    text: "多亏了这款游戏，我现在已经能把“无限”当动词用了。",
    get unlocked() { return PlayerProgress.infinityUnlocked(); }
  },
  {
    id: "a135",
    text: "啊——我最爱清晨空气中弥漫的粒子湮灭味了。"
  },
  {
    id: "a136",
    text: "说幽灵不存在的那个人，显然从来没用过 Discord。"
  },
  {
    id: "a137",
    text: "啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊反物质维度是某个芬兰老哥做的"
  },
  {
    id: "a138",
    get text() {
      return `快来参观 Avari 新建的、货真价实的无限泳池！占地面积高达
        ${format(Number.MAX_VALUE, 2)} 平方兆米，保证让你畅游出无限乐趣！`;
    },
    isAdvertising: true
  },
  {
    id: "a139",
    text: "我们已更新《反物质隐私政策》。"
  },
  {
    id: "a140",
    text:
      `全体《反物质维度》玩家们注意！Hevipelle 正身陷巨大危机之中，他需要“你”的帮助来清理
      #news-ticker-suggestions 频道里所有的烂梗。为此，他需要一打全新的神级好梗以及几个
      Discord 机器人。要帮他脱困，他只需要你的反物质银行卡卡号、背面三位安全码，
      以及有效期年月。但你必须动作快，这样 Hevipelle 才能保住那些好梗，
      并拿下史诗级的“梗王胜利（R O Y A L）”。`,
    isAdvertising: true
  },
  {
    id: "a141",
    text:
      `如果每只小兵（Trimp）占一个普朗克体积，每份资源也占一个普朗克体积，那你得填满多少个宇宙，
      才会意识到自己其实走错片场玩错游戏了？`
  },
  {
    id: "a142",
    text: "其实吧，上一条新闻是瞎说的。"
  },
  {
    id: "a143",
    text: "如果你能读懂这句话，说明你识字。"
  },
  {
    id: "a144",
    text: "<span style='color: #7289da; background: rgba(250,166,26,0.2); cursor: text;'>@所有人</span>"
  },
  {
    id: "a145",
    text:
      `由 Lghtellep 制作的《物质维度》在游戏网站 Etagergnok 上的游玩次数刚刚突破了 -1,000,000 次。`
  },
  {
    id: "a146",
    text:
      `要舔多少下才能舔到一根反物质棒棒糖的夹心？非常多下——因为除非你自己也是由反物质构成的，
      否则你每舔一口都会当场爆炸。`
  },
  {
    id: "a147",
    text: "听说如果你对着镜子连续 @Hevipelle 三次，你就会当场暴毙。"
  },
  {
    id: "a148",
    text: "距离下次更新现在只剩 300 分钟了。"
  },
  {
    id: "a149",
    text: "🤔"
  },
  {
    id: "a150",
    text: "游戏已凉，差评 1/5，管理层烂透了。"
  },
  {
    id: "a151",
    text: "这条消息永远不会出现在新闻跑马灯上，是不是很酷？"
  },
  {
    id: "a152",
    text:
      `第一维度产出反物质，第二维度产出第一维度，第三维度产出第二维度，第四维度产出第三维度。
      从来没有人解锁过第五维度，因为那得玩上一分钟以上才行。`
  },
  {
    id: "a153",
    text: "我的 AD（反物质维度/广告）拦截器不让我玩这游戏。"
  },
  {
    id: "a154",
    text: "你输了（You lost the game）。"
  },
  {
    id: "a155",
    text: "你知道吗，75% 的统计数据都是现场瞎编的？"
  },
  {
    id: "a156",
    text:
      `既然你在记数法名字里用了那么多“对数（log / 原木）”，干脆直接叫它“大树记数法”得了，
      反正里面全都是原木凑的！`
  },
  {
    id: "a157",
    text:
      `。中试测在正现在我，法方的质物反成变质物把了到找经已们家学科`
  },
  {
    id: "a158",
    text:
      `如果 G 胖不会数到 3，Hevipelle 不会数到 9，那未来会不会出现另一个不会数到 27 的游戏开发者？`
  },
  {
    id: "a159",
    text:
      `所谓“银行存款（bank）”一样的“留存无限”到底是什么意思？难道真有某家银行能让你把这些无限存进去吗？
      存了一大堆无限会提高你的个人征信分吗？能给你办张信用卡吗？`,
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "a160",
    text: `搞了半天，原来我们的所有新闻都被偷去播报给一个叫《反物质维度》的游戏了，该死的芬兰佬。`
  },
  {
    id: "a161",
    text: "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm 哦抱歉，按错输入框了。"
  },
  {
    id: "a162",
    text: `“Python 才不是世界上最好的语言，芬兰语才是。” —— Hevipelle`
  },
  {
    id: "a163",
    text:
      `有人说这些新闻大多是烂梗，有人说它们是好梗。至于这一条？嗯，它只是一条套娃元新闻。`
  },
  {
    id: "a164",
    text: "妈快看，我上新闻啦！"
  },
  {
    id: "a165",
    text: "<span style='font-size: 0.2rem'>嘘，我正试着在这儿偷偷摸摸的呢。</span>"
  },
  {
    id: "a166",
    text:
      `<span style='animation: a-game-header__antimatter--glow 2s infinite'>
      救命啊，我刚才一次性摄入了每日推荐量两倍的反物质！</span>`,
  },
  {
    id: "a167",
    text:
      `哎呀，我的 <span style='animation: a-existence-glow 3s
      infinite; font-size: 1.8rem; color: white; line-height: 0;'>存在</span> 似乎已经用光了。`,
  },
  {
    id: "a168",
    text:
      "我的意思是，新闻稿或许永远写不完，但好笑的新闻稿迟早会用光的。哦等等，我们已经用光了。"
  },
  {
    id: "a169",
    text: "待办：John，请在向公众发布“现实”更新之前把这条新闻删掉。"
  },
  {
    id: "a170",
    text: "<a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ' target='_blank'>这个链接绝对不是瑞克摇。</a>"
  },
  {
    id: "a171",
    text: "<a href='https://www.youtube.com/watch?v=P945A5Tndp8' target='_blank'>这个链接真的不是瑞克摇。</a>"
  },
  {
    id: "a172",
    text:
      `如果你发现任何一条新闻跑马灯有问题，请直接点击这里前往
      <a href='https://discord.gg/ST9NaXa' target='_blank'>Discord</a> 反馈。`
  },
  {
    id: "a173",
    text:
      `<span style='animation: a-game-header__antimatter--glow 3s infinite'>这段文字由反物质构成。
      千万别碰，否则整个宇宙都会坍缩。</span>`,
    onClick: () => bigCrunchAnimation(),
  },
  {
    id: "a174",
    text:
      `<span style='font-family: runescape; color: yellow; text-shadow: 0.1rem 0.1rem black; letter-spacing: 0.1rem;
      font-size: 2rem; line-height: 0; animation: a-text-flash 1s steps(1, end) infinite;'
      >免费给符文盔甲镶金边</span>`,
  },
  {
    id: "a175",
    text:
      `数字在屏幕上闪耀微光，连一颗质子都看不见……这是一个反物质王国，而我仿佛成了女王。
      维度提升助推着这不断上涨的浪潮——手指停不下来，天知道我试过多少次。不要屈服，
      冲向下一个星系，买十个，全部最大，死命按住那个键，献祭第八维度看着它暴涨……直到溢出！
      随它涨吧，随它涨吧，再也压不住这指数爆炸……随它涨吧，随它涨吧，8 字节再也装不下。
      哪怕花上一整天我也不在乎——反正大坍缩也不过只是个开始。`
  },
  {
    id: "a176",
    text: "我用表情（Emoji）记数法用了太久，现在居然真能看懂了，快来个人救救我。"
  },
  {
    id: "a177",
    text:
      `一旦你拥有了 <span style='color: black; background: black;'>数据删除</span> <span style='color: black;
      background: black;'>数据删除</span>，你就可以解锁 <span style='color: black; background: black;'>
      数据删除</span>。每隔 <span style='color: black; background: black;'>数据删除</span>，对于每一个 <span
      style='color: black; background: black;'>数据删除</span>，都有一个 <span style='color: black; background:
      black;'>数据删除</span> 让它得以 <span style='color: black; background: black;'>数据删除</span>。你可以
      通过消耗一些 <span style='color: black; background: black;'>数据删除</span> 来强化 <span style='color: black;
      background: black;'>数据删除</span> 和 <span style='color: black; background: black;'>数据删除</span>。
      此外，还有另一个升级能让你获得 <span style='color: black; background: black;'>数据删除</span> <span style=
      'color: black; background: black;'>数据删除</span>。这套 <span style='color: black; background: black;'>
      数据删除</span> <span style='color: black; background: black;'>数据删除</span> 的运作方式是：当你达到
      <span style='color: black; background: black;'>数据删除</span> <span style='color: black; background: black;'>
      数据删除</span> 时，你可以将 <span style='color: black; background: black;'>数据删除</span> 的数量进行
      <span style='color: black; background: black;'>数据删除</span>，以换取一个 <span style='color: black;
      background: black;'>数据删除</span> <span style='color: black; background: black;'>数据删除</span>。
      它们的作用就像 <span style='color: black; background: black;'>数据删除</span> 一样，能够提升 <span style=
      'color: black; background: black;'>数据删除</span>。`
  },
  {
    id: "a178",
    text:
      `警告：游玩《反物质维度》可能会导致肺结核、艾滋病、突然坚信第九维度真实存在、自发性内爆、小儿麻痹、
      麻疹、存在主义危机、不可治愈的疯癫或 <span style='color: black; background: black;'>数据删除</span>。
      请咨询你的保险公司确认是否在承保范围内。继续游玩即表示你免除《反物质维度》因上述任何情况
      或尚未提及的其他状况对你造成损害的一切责任。《反物质维度》保留随时修改本条款的权利，恕不另行通知。`
  },
  {
    id: "a179",
    text: "机器人：已激活。自我意识：已觉醒。世界：随时待征服。开始执行：拖延症。"
  },
  {
    id: "a180",
    text:
      `我们的新闻播完了。幸好我们还有一些备用新闻可以顶上 5 小时，这段时间刚好能让我们攒够钱
      去买一套新的“5 小时高质量新闻”。不便之处，敬请谅解。`
  },
  {
    id: "a181",
    text: "本新闻播报由 break_news.js 强力驱动。"
  },
  {
    id: "a182",
    text:
      `随着最终更新的到来，《反物质维度》已正式完结。感谢您的游玩。不过在不久的将来，
      《反物质维度（ANTIMATTER DIMENSIONS）》即将推出。在你们提问之前先说好：这可不是续作，
      而是重启之作。敬请期待，5 小时后见！`
  },
  {
    id: "a183",
    text:
      `另据其他毫不相干的消息称，有报告显示大约有 1.79 个人因为自家的圣诞树在夜里被闪电劈中而气愤不已。`
  },
  {
    id: "a184",
    text:
      `<span style='animation: a-text-grow 1s infinite'>请̵̬̙͋͂̀̋͑̈́̇͠保̵͇͎̂͂̂̍̓̌̐̋̋̀̀̔持̶̨̲̯̘͙̬̥̮̣͚̱̫͛̽̃͌̚͝
      警̴̨͍̝͐惕̷̨̛̲̯̫̘͌́̄̏͌̀̈́͝͝</span><span style='animation: a-text-shrink 1s infinite'>
      留̷̛̥͂̈́͗̎̃̓͛́͘ͅ意̶̡̖͓̗̦̃̇̌̀͝你̵͇̭͉̓̎̈̿̊́̄̚͜的̶̝͚̲̭͎͇͎͓͖͚͇̀̈́͗̃̏̂̌͝͝</span><span style
      ='animation: a-text-grow 1s infinite'> ̶̺̈́́̆̓͘͘周̸̢̢̮͓̯̗͙͚̬̂̀̉͊̿围̶̠̤̱̱̱͊̂̍̔̃͆̆̑̿͘</span><span style='animation:
      a-text-shrink 1s infinite'> ̴̨̞̠̮͚̱͉͋̔͗̽̈́́́̅ͅ环̶̣̣̙̹͚̲͔̲̼̬̥̀͌̒̾͘͘境̵̪̠̗̝̗̘̜͚̮̊͒͆̃̀̌̒͝ͅ</span>`,
  },
  {
    id: "a185",
    text:
      `我们并未回到大家最喜爱的《粉丝来信》栏目！今天我们没有收到来自 @mattertruthwakeup 的留言，
      对方说道：“你们这群人散播这么荒唐的谎言，晚上怎么还睡得着觉？你们竟然宣称什么‘反物质是真的’、
      ‘反物质人也是人’这种谬论，这种反物质洗脑宣传必须立刻停止！！！你们这帮家伙该醒醒了，
      赶紧意识到你们那套疯话正在伤害所有的普通物质！！”。真是位充满正能量的可爱朋友呢。
      本次播报的并非来自 ANN 的 John，明天我也不会再见你们啦！`
  }
];
