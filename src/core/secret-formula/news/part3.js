import { DC } from "../../constants";

// A = always there
// L = locked
// R = random chance condition
// P = patreon
// AI = created with gpt2

function newsAnimSpd(seconds) {
  return seconds / player.options.news.speed;
}


export const newsPart3 = [
  {
    id: "a372",
    text:
      `要是在森林里迷路了，就看看周围的树。据说苔藓长在树的北面，所以等你看完一棵树，就会有个游荡的吉他手跑过来，问你想不想听《Wonderwall》。`
  },
  {
    id: "a373",
    text:
      `为纪念正反两张元素周期表结下的友谊，双方互换元素。Mony 本体去了反物质周期表，Anti-mony（锑）却留在普通物质这边。`
  },
  {
    id: "a374",
    text: "这条新闻滚动消息专为宣传用途而设计。"
  },
  {
    id: "a375",
    text:
      `你可能知道，人们习惯送特定材质的礼物来纪念周年。最经典的是 25 周年送银、50 周年送金。以下是一些鲜为人知的周年礼物：37 周年送菠萝，66 周年送地狱石，82 周年送利蛇纹石，86 周年送 Nitrowhisperin，95 周年送铁燧岩，100 周年送 Hatchettite，110 周年送金银合金，111 周年送 Yakitoda，119 周年送福特石，120 周年送血石，125 周年送天青石，140 周年送煤玉，145 周年送石油，150 周年送钢，198 周年送 Cummingtonite，200 周年送混凝土，210 周年送 Laserblue，250 周年送铝硼锆钙石，255 周年送 Parisite，260 周年送寄生虫，300 周年送碳纳米管，310 周年送汞，340 周年送火星土壤，370 周年送镎，380 周年送铀，390 周年送钚，400 周年送 Xium，420 周年送烈焰棒，430 周年送石棉，444 周年送尖牙陆鲨，666 周年送猩红矿，777 周年送 Lagga。`
  },
  {
    id: "a376",
    text:
      `多家科技巨头联手打造了一套专门生成说唱歌词的新神经网络，名为 RAP-3。首批歌词包括：“叫我普罗米修斯，带火这事我最熟”，以及“看我金环一个接一个，叫我索尼克就对了”。评论家表示，它距离取代传统音乐仍有一段路要走。`
  },
  {
    id: "a377",
    text:
      `安卓 20 预计将在不久的将来推出，新的内部代号规则也随之揭晓。目前拟定的第一个代号是“反物质”。这恰好符合下一代安卓手机的预测：以湮灭供能的它们将是史上最会爆炸的手机。消息人士称，一支经费十亿美元的研究团队正在给安卓 21 起名：照惯例以 B 开头，还得“仔细想想，其实也不太糟”。`
  },
  {
    id: "a378",
    text: "假如每单位反物质都是一个苹果，你攒的苹果够让全天下的医生绕道走三千年。"
  },
  {
    id: "a379",
    get text() {
      return `${format(Number.MAX_VALUE, 2)} PIECE！${format(Number.MAX_VALUE, 2)} PIECE 真的存在！`;
    }
  },
  {
    id: "a380",
    text:
      `FitnessGram 往返跑是一项多阶段有氧能力测试，难度会逐步提高。20 米往返跑将在 30 秒后开始，请在起跑线列队。起初速度较慢。听到这个信号，速度就会加快，每分钟加速一次。[哔] 每次听到这个声音前，都应跑完一个单程。[叮] 请沿直线跑，尽可能坚持。第二次未能在提示音前跑完一个单程时，测试结束。听到“开始”后起跑。各就各位，预备，开始。`
  },
  {
    id: "a381",
    text: "为什么叫第二维度？你把第一维度放进，把第二维度放出吃维度。"
  },
  {
    id: "a382",
    text:
      "1993 年后出生的 AD 玩家都不会讲笑话……他们只知道五小时、回形针、1.79e308 和第 9 维度。"
  },
  {
    id: "a383",
    text:
      "比一个反笑话更好的只有“二”。我是说数字二，不是两个反笑话。我就是喜欢二。"
  },
  {
    id: "a384",
    text: "点这里，什么也不会发生。"
  },
  {
    id: "a385",
    text:
      `真奇怪……苹果为什么跳过 iPhone 9，微软又为什么跳过 Windows 9……难道他们被某位游戏开发者收买了？`
  },
  {
    id: "a386",
    text: "十位医生中有九位建议你千万别碰反物质。第十位至今杳无音信。"
  },
  {
    id: "a387",
    text:
      `春天，人类建起一根柱子；夏天，又建起一根。整个秋天，它们都安然屹立。然而到了冬天，其中一根遭遇了意外的 ZW 级“升天”事件（定义参见《抽象多维逆因果物理学》）。据推测，它坠入了一处维度漏洞；按照定义，它在那里必须占据比自身更多的维度。目前，寻回该柱并使其返回基准现实的行动均告失败（详情参见测试日志 2453-3e9a-50d1-84fc）。`
  },
  {
    id: "a388",
    text:
      `鉴于近期事件，我们谨发布一份正式声明。《反物质维度》™ 与 Jimmy 的“违反因果律脑虫”™ 绝无任何关联。我们不认可该产品，也未参与其研发；该产品曾卷入多起灾难性的维度失稳及现实倾覆事故。我们几乎可以肯定，自己没有在 08/12/1994 5:30:26 UTC 签署合同，更没有事先讨论过如何从破坏和扭曲维度中获利。వ' 星系第五猎户臂从未建设过工业区；即便建过，我们也没有按照“斯克兰顿现实反锚”机制安装局部异常。此外，43 号站点的 异常废料净化设施 AAF-D绝未发生任何时间循环。如果事态看起来确实如此，我们深表歉意，今后一定会更加彻底地打击错误信息。`
  },
  {
    id: "a389",
    text: "要是能把宇宙里的反物质压成饼干就好了……"
  },
  {
    id: "a390",
    text:
      `你们敢信吗？离更新只剩五小时。再过五小时就更新啦。哇哦，听到这个消息我太开心了。离更新只剩五小时。天哪，敢信吗？再五小时就更新。也来得太快了。更新，只剩五小时。`
  },
  {
    id: "l1",
    text: "你刚刚造出了第 1,000,000,000,000,000 个反物质。这个吃起来像鸡肉。",
    get unlocked() { return Currency.antimatter.exponent === 15; }
  },
  {
    id: "l2",
    text: "求削弱星系。",
    get unlocked() { return player.galaxies === 2 || Currency.infinities.gt(0); }
  },
  {
    id: "l3",
    text: "什么叫不止二维？？？我们就在屏幕上，显然这里只有两个维度。",
    get unlocked() { return AntimatterDimension(3).amount.gt(0) || DimBoost.totalBoosts > 0; }
  },
  {
    id: "l4",
    text: "“无限到底有多大？”——实打实每个人都至少问过一次。",
    get unlocked() { return AntimatterDimension(8).amount.eq(190) || Currency.infinities.gt(0); }
  },
  {
    id: "l5",
    text: "嗯，第 4 维度还行吧……",
    get unlocked() { return AntimatterDimension(4).amount.gt(0) && AntimatterDimension(5).amount.eq(0); }
  },
  {
    id: "l6",
    text:
      `反物质居民似乎比我们更怕数字 13。他们为了让百分比里不出现 13，连整个星系都毁掉了。`,
    get unlocked() { return player.galaxies > 0 || Currency.infinities.gt(0); }
  },
  {
    id: "l7",
    text: "要理解维度献祭，你还真得有个理论物理学博士学位。抱歉！",
    get unlocked() { return player.sacrificed.e >= 10 || DimBoost.totalBoosts >= 6; }
  },
  {
    id: "l8",
    text: "一个新成立的数字标准化小组提出了一种数字表示法，用表情符号来表示数字。",
    get unlocked() { return player.requirementChecks.permanent.emojiGalaxies > 0; }
  },
  {
    id: "l9",
    text: "反物质冰淇淋摊最近开张了，口味多达 10²⁷ 种！",
    get unlocked() { return player.records.totalAntimatter.e >= 27; }
  },
  {
    id: "l10",
    text:
      `天上的佩勒女神造了太多反物质，只好再造一个星系。现在就能在西南方的天空看到它。`,
    get unlocked() { return player.galaxies > 0 || Currency.infinities.gt(0); }
  },
  {
    id: "l11",
    text: "第 9 维度是个谎言。",
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l12",
    text: "9 的平方根是 3，所以第 9 维度不可能存在。",
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l13",
    text: "你被第 9 维度同化了？快给精神科医生打电话！",
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l14",
    text: "为什么没有第 9 维度？因为 7 吃了 9（英语里 8 和“吃了”同音）。",
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l15",
    text: "第九维度不可能存在，因为满口 Nein（德语的“不”，听起来像英语的 nine）的纳粹早在二战就输了。",
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l16",
    text:
      `就算打破了第四面墙，在摊上坏事之前也还有第五、第六、第七和第八面墙要打破，应该没事。`,
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l17",
    text:
      `Hevipelle 要睡觉，得满足几个条件。首先，天上得出现蓝月。其次，北极圈内得有一座指定城镇整整一个月没见过阳光。再次，他得发布一次《反物质维度》更新。最后，Discord 上不能有人抵达第 9 维度。只有这样他才能睡，最多睡六个小时，然后硬把自己叫醒，免得拿到离线成就。`,
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l18",
    text: "如果第 9 维度代表一切邪恶，3 就是万恶之根吗？",
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l19",
    text:
      `我要 1e29 份 9 号餐，一份加大号的 1e9 号餐，一份多加复制器的 6 号餐，一份 1e7 号餐，两份 4e5 号餐，其中一份加物质，再来一份大号时间涡旋。`,
    get unlocked() {
      return DimBoost.totalBoosts >= 5 ||
      player.galaxies > 0 ||
      PlayerProgress.infinityUnlocked();
    }
  },
  {
    id: "l20",
    text: "无限：唯一一个本就该被打破的东西。",
    get unlocked() { return PlayerProgress.infinityUnlocked(); }
  },
  {
    id: "l21",
    get text() { return `我有 ${format(Number.MAX_VALUE, 2)} 个麻烦，但没有一个是反物质（antimatter）。`; },
    get unlocked() { return Currency.infinities.gt(0) && !PlayerProgress.hasBroken(); }
  },
  {
    id: "l22",
    text: "《反表情奇幻冒险》大获成功！",
    get unlocked() { return player.requirementChecks.permanent.emojiGalaxies >= 5; }
  },
  {
    id: "l23",
    text: "要是这游戏是 Valve 做的，「零死亡通关」成就肯定拿不到。",
    get unlocked() { return Achievement(64).isUnlocked; }
  },
  {
    id: "l24",
    text: "佛罗里达男子尝试首轮达成「零死亡通关」，结果被宇宙热寂拦下。",
    get unlocked() { return Achievement(64).isUnlocked; }
  },
  {
    id: "l25",
    text: "“才完成一半的成就，也算不得什么成就。”——Boo",
    get unlocked() { return Achievements.effectiveCount >= GameDatabase.achievements.normal.length / 2; }
  },
  {
    id: "l26",
    text:
      `灭霸戴着满配无限手套登场，发现 Hevi 戴的是满配永恒手套，肯定要大失所望。`,
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l27",
    text:
      "发现了一种奇特的新材料。它似乎能呈指数增长，但只对反物质的生产有帮助。",
    get unlocked() { return PlayerProgress.replicantiUnlocked() && player.replicanti.chance === 0.01; }
  },
  {
    id: "l28",
    text: "看来这种叫“复制器”的东西，增殖速度已经到头了。",
    get unlocked() { return player.replicanti.chance === 1 && player.replicanti.interval === 1; }
  },
  {
    id: "l29",
    text:
      `即便一秒只写下三个数码，把你的反物质总量写完，也比等 Hevipelle 更新游戏快。`,
    get unlocked() { return Currency.antimatter.exponent >= 100000; }
  },
  {
    id: "l30",
    text: "Hevi 就是随便挑几句话塞进游戏里吗？",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 30; }
  },
  {
    id: "l31",
    text: "一家新成立的新闻公司成了我们的对手。他们完全由反物质构成。",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 80; }
  },
  {
    id: "l32",
    text: "我们能连续说多少次“反”，才会让人不想再听？",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 100; }
  },
  {
    id: "l33",
    text: "Hevi 现在还会看 #news-ticker-suggestions 吗？",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 120; }
  },
  {
    id: "l34",
    text: "多来几句名言！——hevipelle",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 135; }
  },
  {
    id: "l35",
    text: "一名男子用反物质毁灭了已知宇宙。为了排解孤独，他开始写滚动新闻。",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 150; }
  },
  {
    id: "l36",
    text: "就快到了！",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 160; }
  },
  {
    id: "l37",
    text: "你现在可以停下来了",
    get unlocked() { return NewsHandler.uniqueTickersSeen >= 165; }
  },
  {
    id: "l38",
    text: "你这该死的开挂佬。",
    get unlocked() { return NewsHandler.uniqueTickersSeen > GameDatabase.news.length; }
  },
  {
    id: "l39",
    text: "亚洲男子试图夺走 -1 秒最快无限纪录的奖杯，而且他真做到了！",
    get unlocked() { return NewsHandler.hasSeenNews("l1"); }
  },
  {
    id: "l40",
    text:
      `我打破了第 8 面墙。那里只有混沌。Slabdrill 正举行仪式，把反物质献给第 9 维度。这是我的最后一条记录。愿 Hevipelle 怜悯我们的灵魂。我们没听劝，当初真该听的。`,
    get unlocked() { return NewsHandler.hasSeenNews("l58"); }
  },
  {
    id: "l41",
    text: "“不是说五小时后就更新吗……”——玩了五个多小时的新玩家",
    get unlocked() { return Time.totalTimePlayed.totalHours >= 5; }
  },
  {
    id: "l42",
    text:
      `昨天有人叫我等五小时更新。今天都到了，更新怎么还没来！我该怎么办？`,
    get unlocked() { return Time.totalTimePlayed.totalHours >= 5; }
  },
  {
    id: "l43",
    text: "你知道自己不可能在 -1 秒内达到无限，对吧？",
    get unlocked() { return player.records.bestInfinity.time === 0.1; }
  },
  {
    id: "l44",
    text: "反物质尼莫住在哪里？住在 NNnNeMI-NNnNe 里。",
    get unlocked() { return player.records.totalAntimatter.e >= 3e6; }
  },
  {
    id: "l45",
    text: "《反表情奇幻冒险 MMMCMXCIX》大获成功！",
    get unlocked() { return player.requirementChecks.permanent.emojiGalaxies >= 3999; }
  },
  {
    id: "l46",
    text: "成就已解锁！",
    get unlocked() { return Achievements.effectiveCount >= GameDatabase.achievements.normal.length; }
  },
  {
    id: "l47",
    text: "成就只要求两百万，可没要你刷到二十亿……",
    get unlocked() { return Currency.infinities.gt(2e9); }
  },
  {
    id: "l48",
    text: "保持这个速度！",
    get unlocked() { return AchievementTimers.marathon1.time > 1200; }
  },
  {
    id: "l49",
    text: "总有一天，你会停下这没完没了的刷刷刷。",
    get unlocked() { return Currency.eternities.gt(50000); }
  },
  {
    id: "l50",
    text: "差不多可以收手，别再刷永恒次数了……",
    get unlocked() { return Currency.eternities.gt(DC.D2E6); }
  },
  {
    id: "l51",
    text: "你是认真的吗？",
    get unlocked() { return Time.worstChallenge.totalSeconds <= 1; }
  },
  {
    id: "l52",
    text: "时机是关键。",
    get unlocked() { return player.records.thisEternity.realTime < 10; }
  },
  {
    id: "l53",
    text: "想刷无限次数，为什么不直接买对应的时间研究？",
    get unlocked() { return !TimeStudy(32).isBought && Currency.infinities.gt(72000 * 168); }
  },
  {
    id: "l54",
    get text() {
      const names = [];
      if (PlayerProgress.infinityUnlocked()) names.push("无限");
      if (PlayerProgress.eternityUnlocked()) names.push("永恒");
      if (PlayerProgress.dilationUnlocked()) names.push("时间膨胀");
      if (PlayerProgress.realityUnlocked()) names.push("现实");

      const game1Name = names.randomElement();
      let game2Name = names.randomElement();
      while (game2Name === game1Name) {
        game2Name = names.randomElement();
      }
      return `《宝可梦 ${game1Name}》和《宝可梦 ${game2Name}》刚刚发售！新一代登场后，` +
        "宝可梦总数已达 1e151。祝你早日全部收服！";
    },
    get unlocked() { return PlayerProgress.eternityUnlocked(); },
    isAdvertising: true
  },
  {
    id: "l55",
    get text() {
      const recipes = [
        "复制器蛋糕：收集一些复制器，放进烤箱，然后看着它膨胀。再膨胀。再膨胀。",
        "反物质蛋糕：抓一把反物质放进烤箱，然后就听见<b>砰<b>的一声。",
        "永恒蛋糕：取一些永恒点数，放进烤箱，慢慢等……",
        "无限蛋糕：取一些无限点数，放进烤箱，看它们把时空震碎。"
      ];
      const recipe = recipes.randomElement();
      return `怎么烤${recipe}`;
    },
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l56",
    text: "现实挑战是新的第 9 维度，第 9 维度是新的橙色。",
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l57",
    text:
      `杰克在学校熬过了漫长的一天，回家路上遇到一个古怪的小东西。透明，却看不透。闪闪发光，却又暗沉。沉甸甸的，却没有重量。他把它带给妈妈看。“妈妈，我在人行道上捡到这个，能留下吗？”妈妈转过身，看清儿子手里的东西，瞳孔骤然放大：“杰克，立刻把那东西拿出屋！”杰克很困惑，这东西看着毫无危险。“可是妈妈，为什——”他还没说完，那东西就以难以置信的速度分裂了。刚复制出来的一份从他手里滑落在地。妈妈冲过来想抓住它，它却又复制了一次。“杰克……不管发生什么，记住妈妈爱你。”她把他搂进怀里。“妈、妈妈，这是怎么了？”杰克的声音因恐惧而颤抖。妈妈落下一滴眼泪，沉声说：“⭔⭚⦕꒜ 牌复制器……”复制器不断增殖，而且越来越快。它们先填满了房屋底部的三分之一，接着是一半，再接着是整幢房子。母子俩夹在家里的墙壁和复制器之间，只能在这口无机的棺材里耗尽肺中最后的空气。但这远远没有结束。复制器开始在屋外增殖，如同闪闪发光的泥石流倾泻而出。几个邻居发现了这些近乎液态的异物，转身想跑。可复制器仍在加速复制。不一会儿，它们就盖住了整个街区，整个街区成了它们。接着是好几个街区。整座城市。周边的城市。全国。所有国家。整个星球。整个太阳系。整个银河系。一切。`,
    get unlocked() { return player.replicanti.unl; }
  },
  {
    id: "l58",
    text:
      `Hevipelle、反物质、无限点数与永恒点数，构成了神圣的“三位一体”。这三种资源让我们得以领受 Hevi 的恩赐——时间之理。借助时间之理，我们向 Hevi 伸出双手，高呼：“Hevi，请在这美好的一天赐福于我们！”Hevi 果真应允，赐下时间研究的祝福。这份祝福力量过于强大，Hevi 因而限制了它。祂说：“我将赐予你们三条道路。”于是人类作出了选择：一条是反物质维度，短捷而廉价，能带来即时满足；一条是无限维度，强大、迅速而折中；还有一条是时间维度，象征人类漫长的等待与挣扎。就在人类选择之际，大地迸开裂缝，一条巨蛇蜿蜒而出，向众人冷笑：“我将赐予你们强大的第九维度！吾乃 Slabdrill，一切 Unhevi 之主。”人类挺身而出：“滚开，Slabdrill！我们绝不要你那邪恶的异端！”Hevi 也随之升起，以神一般的伟力击倒 Slabdrill。当他的尸身坠入大地时，他哭喊道：“我绝不会就此消亡！Hevi 会背——”话未说完，便跌入物质深渊。Hevi 又赐给人类永恒升级，使无限维度与时间维度更加强大；随后，祂献上最伟大的礼物——永恒点数倍增器。祂说：“它们会让获得的全部永恒点数变为五倍，但价格却会变为原来的五十倍。务必善加利用。”于是人类带着新力量踏上旅途，而 Slabdrill 的遗言仍在脑海中回荡。`,
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l59",
    text:
      `关于 Replicanti 的单数形式，各派依然吵得不可开交。“单数是 Replicantus”派的基地遭到“单数也是 Replicanti”派洗劫，许多维度被抢走了。“复数才是 Replicantis”派试图黑进词典，失败后至今还在避风头。`,
    get unlocked() { return player.replicanti.unl; }
  },
  {
    id: "l60",
    get text() {
      return `突发新闻！时间碎片矿井坍塌，${Math.floor(20 + Math.random() * 236)} 名矿工被困井下！`;
    },
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l61",
    text:
      `反物质专家称，千禧一代正在毁掉挑战产业。“如今他们一开局，挑战就已经过了，无限也打破了。早就不是以前那样了。”`,
    get unlocked() { return PlayerProgress.infinityUnlocked(); }
  },
  {
    id: "l62",
    text:
      `计算机科学家群情激愤：“无限点数算什么？IP 明明是互联网协议！”
争论仍在升级，七点为您继续报道。`,
    get unlocked() { return PlayerProgress.infinityUnlocked(); }
  },
  {
    id: "l63",
    text:
      `你觉得时间变慢了吗？研究显示，现在 1 秒约持续 1.3 秒。
科学家将这一现象称为时间膨胀。`,
    get unlocked() { return PlayerProgress.dilationUnlocked(); }
  },
  {
    id: "l64",
    text:
      `反物质学界的不公：新生只能选择一个研究方向，精英却能三个全选。
“这也太不公平了，凭什么他们可以？”一名受挫学生质问道。`,
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l65",
    text:
      `原来根本没人知道无限点数长什么样。就连负责储存它的人也被明确禁止观看，据说是因为“看一眼就会死”，所以他们有时得蒙着眼睛工作。但今天就不同了。我现在就站在无限点数仓库门口，马上就能告诉大家它们长什么样。三、二、一——`,
    get unlocked() { return PlayerProgress.infinityUnlocked(); }
  },
  {
    id: "l66",
    text:
      `时间膨胀实验失败，导致时空出现肉眼可见的异常，举世震惊。如今只要抬头，就能在夜空中看到它，就在天球赤道正上方。`,
    get unlocked() { return PlayerProgress.dilationUnlocked(); }
  },
  {
    id: "l67",
    text:
      `把碾碎的时间碎片吸进鼻子，正在最无聊的一群人中慢慢变成一种流行挑战。据说它带来的亢奋感，会让人觉得整个世界都在身边加速，因此这项活动被称为 <span style="color: var(--color-eternity)">延时摄影挑战</span>。 &nbsp;&nbsp
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
由于人们莫名其妙地连续几天忘记喝水，脱水死亡人数暴增。死者体内发现了微量时间碎片。`,
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l68",
    get text() {
      let protestText = "";
      if (InfinityChallenge(4).isRunning)
        protestText =
          `先来采访这位觉得无限挑战 4 最难的先生。您怎么看？「最糟的肯定是无限挑战 4 啊！我到底该怎么打？我试了那么多次，每次都卡住，连终点的影子都看不见！这要怎么过啊？」真是一位热情的先生。这里是本地新闻，我们稍后带来进一步报道。`;
      else if (InfinityChallenge(5).isRunning)
        protestText =
          `接下来看看这位举着「IC5 不公平」牌子的先生。你们这一派想表达什么？「牌子上不是写了吗？你的理解力要是这么差，无限挑战 5 会直接碾过你，连公平竞争的机会都不——」真是……有意思。这里是本地新闻，我们稍后带来进一步报道。`;
      else
        protestText =
          `最后，我们来和这位似乎哪边都不站的女性聊聊。你对此事有何看法？“就我个人而言，我觉得计数频率自动购买器挑战比那两个都要糟——” “抓住她！！” “等等，不要——” 好吧，事情似乎急转直下，所以我要尽快远离这是非之地。我是你们的本地新闻主持人，我们会在……某天带着更多消息回来。`;
      return `大家好，这里是向来可靠的本地新闻。今天大批民众涌上街头，为哪个无限挑战最难吵得不可开交。${protestText}`;
    },
    get unlocked() { return InfinityChallenge(1).isUnlocked || PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l69",
    text: "我跟复制器绝交了。复制器星系才是我最好的朋友。",
    get unlocked() { return PlayerProgress.replicantiUnlocked(); }
  },
  {
    id: "l70",
    text:
      `“隐私天神 Zurkrbarg”宣布，计划推出旗下热门社交媒体宇宙“All”的新版本。`,
    get unlocked() { return Teresa.isUnlocked; }
  },
  {
    id: "l71",
    text: "还有其他语言等着支持……我得先学会编程。",
    get unlocked() { return Player.canEternity || PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l72",
    get text() {
      const scenarios = [
        `选手们在永恒挑战 8 的荒原上挣扎求生，复制器和无限维度都快用完了，他们该怎么办？`,
        "我们来调查一则报道，据称有座时间碎片矿井在 26:90 坍塌了。",
        "我们请来一位业余玩家聊聊无限挑战 9 会给什么奖励。",
        "我们在 ANN 的朋友们将为我们讲解他们是如何制作节目的。",
        "我们请来了本地的放置类玩家，让他们讲解自己是如何游玩心爱游戏的。",
        `<span style='font-family: Barrio'>交出 10,000 枚“支持开发者”代币，否则你将再也看不到 RealiTV。</span>`,
        "我们来详细剖析昨天为我们城市供能的黑洞到底哪里出了问题。",
        "我们来看看未来 10 天的天气预报。",
        `必须支付 ${format(player.reality.realityMachines.times(10).max(10))} 台现实机器才能继续收看本节目。`,
        "我们见证了催眠无人机的发布。",
        "我们伟大崇高的统治者准许我们拥有一单位反物质。",
        `比尔·奈将解释复制器如何复制，还会教你辨识危险的阴谋论，例如「吃反物质完全没事」和「反物质星系不值得买」。`,
        "世界上最杰出的哲学家将辩论：我们才是真正的反物质吗？",
        "本台面包师将解释，普通物品怎么一没人盯着就变成了蛋糕。"
      ];
      const scenario = scenarios.randomElement();
      return `RealiTV 下期预告：${scenario}`;
    },
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l73",
    text: "很久以前，在一个遥远、非常遥远的星系里，费用增长规则变了。",
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l74",
    text: "隆重推出新功能：现实研究！在现实中学习，即可获得游戏内收益！",
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l75",
    text:
      `在《反物质维度》，我们为产品品质深感自豪。举个例子：你知道每一个无限点数都是独一无二的吗？没错！它们各有不同的性格、感情和思想……知道这些之后，希望你今晚还能睡得安稳……还记得自己花掉的那些无限点数吗？它们也有家人，而家人都很想念它们……看看你都做了什么。你这个怪物。`,
    get unlocked() { return PlayerProgress.infinityUnlocked(); }
  },
  {
    id: "l76",
    text: "所以你到无限之后那一层了？差不多也该到「时间」了……",
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "l77",
    text: "借助选择性繁育和尖端表观遗传学技术，改良你的复兴。",
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l78",
    text:
      `警告：转基因复兴点数严禁食用、触碰、吸入、呼出、意念接触、用可见或不可见的眼睛来回扫视。请远离易燃的、可燃的、导电的、绝缘的、可变的、生物的或机械的物质。继续存在，风险自负。`,
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l79",
    text:
      `与大众认知相反，星际反物质税务局确实允许你为通过不正当手段获得的反物质缴税，也就是不经法定维度或官方挑战机制获取的收入。NY-8N 条款列出了三种具体方式：非法新闻滚动条赠礼、未经承认的维度，以及篡改时空结构；另设“其他”一项，以涵盖今后可能出现的独特反物质获取方式。虽然你必须按 99% 的最高反物质税率缴纳，但长远来看仍可能省钱：如果天神的一项决定迫使你切换现实，IARS 可将你已缴税款的一部分作为退税返还，你还可以扣除聘请仲裁代理人的费用。当然，任何值得花上几台现实机器请来的[未找到玩家引用]都知道，隐藏非法犯罪所得的真正办法，是使用定制口袋维度、超拼接波形银行和纳米壳；只是这些技术需要投入大量研发才能实施。因此，只有当你富得无法藏住收益、却又穷得无法藏住收益时，我们才建议申报非法反物质收入。`,
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l80",
    get text() {
      return `“平均每人每年生产 ${format("3e999999996", 2)} 反物质”其实是统计错误。普通人一年的产量是 0。住在山洞里的“开发者维度”格奥尔格每天生产超过 ${format("1e1000000000", 2)}，属于异常值，本来就不该纳入统计。`;
    },
    get unlocked() { return PlayerProgress.hasBroken(); }
  },
  {
    id: "l81",
    text:
      `数学定律遭到改写，世界陷入混乱！许多曾被认为是无限的东西，如今不过是特别大的数字！`,
    get unlocked() { return PlayerProgress.hasBroken(); }
  },
  {
    id: "l82",
    get text() {
      return `安提亚的大抄写员们辛勤劳作了许多年。诸神交给他们一项艰巨任务：完整写出一个长得不可理喻的数字。抄写员轮班工作，每人每秒写下几个数码，日夜不停，仿佛经历了整个永恒。终于，在
${TimeSpan.fromSeconds(Currency.antimatter.value.log10() / 3).toString()} 之后，他们完成了这项不可能的任务。那一周，当他们前去礼拜诸神时，只传去一条简单的信息：“这一切有何意义？我们多年的劳动究竟重要在哪里？”诸神郑重答道：“我们只是想知道，为了给游戏做一项统计，把它完整写出来需要多久。”`;
    },
    // 3 years of time to write
    get unlocked() { return Currency.antimatter.value.gte("1e777600"); }
  },
  {
    id: "l83",
    text:
      `《反物质维度》更新说明：处理了天神问题。让反物质更加关注湮灭。添加了嘴。移除了嘴。阻止不速之客恶意收购商店。修复新闻条悬在半空的问题。死亡的复制器会留在原来的星系。将[已删节]从“不速之客”的定义中移除。超光速粒子会卡在屏幕左上角并抹掉时间。为星系旋转方向加入科里奥利效应。`,
    get unlocked() { return Teresa.isUnlocked; }
  },
  {
    id: "l84",
    get text() {
      return `顺带一提，你目前有 ${player.news.specialTickerData.paperclips} 个无用回形针。也许该找个地方把它们花掉。`;
    },
    get unlocked() { return player.news.specialTickerData.paperclips > 0; }
  },
  {
    id: "l85",
    text:
      `在“反着来日”，离下次更新还有 -5 小时。你先开始积攒物质。囤下海量物质后，就得进入“无穷小”。等无穷小点数足够多，你就可以进入“瞬息”，也就是最短的时间单位。过上一段时间，等你攒够了瞬息，就能收缩时间。靠收缩时间带来的提升，你最终能进入“幻想”，也就是维护的最后一层。可最后你发现，一切只是一场梦。你的反物质安然无恙，离下次更新依然还有 5 小时。`,
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l86",
    text:
      `你好，玩家。我想和你玩个游戏。你面前有一堆复制器，它们目前被冻结在时间中，无法复制。你的右侧有一台计算机，正以空白存档运行《反物质维度》。你必须抵达无限。然而，一旦购买第一维度，复制器便会开始复制。你知道它们复制得有多快；如果它们塞满房间，你就会窒息。若能在此之前抵达无限，它们将再次被冻结。时间正在流逝。现在开始。`,
    get unlocked() { return PlayerProgress.replicantiUnlocked(); }
  },
  {
    id: "l87",
    text:
      `“一沙一世界，一花一天堂。掌中握无限，一小时里见永恒，再过五小时左右见现实™️。”——反威廉·布莱克`,
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "l88",
    text:
      `我们对全新的符文机制深表歉意。设计初衷，是让玩家在解锁稀有符文时获得自豪感与成就感。初始数值是根据最后一轮测试的数据，以及上线前对里程碑奖励所作的其他调整而确定的。除此之外，我们还会每日考察每位玩家的平均获得点数的速度，并持续进行调整，确保玩家面对的挑战既引人入胜、回报丰厚，当然也能通过游玩达成。`,
    get unlocked() { return PlayerProgress.realityUnlocked(); }
  },
  {
    id: "r1",
    text: "这条新闻比其他新闻稀有 100 倍。",
    get unlocked() { return Math.random() < 0.01; }
  },
  {
    id: "p1",
    text: "这是 JOJO 梗吗？",
  },
  {
    id: "p2",
    text: "数字涨涨涨——！"
  },
  /* eslint-disable max-len */
  {
    id: "ai1",
    text: "如果你就是游戏本身，那你可以作弊解锁一个隐藏成就……不过得花 e1100 反物质！？"
  },
  {
    id: "ai2",
    text: "“嗯，我不知道该怎么修。”——顺带一提，某个尚未解锁成就的人"
  },
  {
    id: "ai3",
    text: "我以为永恒之后得彻底重置游戏，结果随机把我分到了一局没有存档的开局 😦",
    get unlocked() { return PlayerProgress.eternityUnlocked(); }
  },
  {
    id: "ai4",
    text: "我还以为五小时前就更新了……看来只能再把更新推迟五小时。"
  },
  {
    id: "ai5",
    get text() { return `本地男子在冰柜里发现了 ${format(Number.MAX_VALUE, 2)} 个普朗克体积。`; }
  },
  {
    id: "ai6",
    text: "啊哈哈，这滚动新闻的点子可真烂。"
  },
  {
    id: "ai7",
    text: "你现在是空着肚子玩，接下来就该空着钱包玩了。"
  },
  {
    id: "ai8",
    text: "先……点起来。别想着浪费时间。动手就是了。"
  },
  {
    id: "ai9",
    text: "说什么第 9 维度产生第 8 维度，这也太离谱了。"
  },
  {
    id: "ai10",
    text: "……这么说来，[已删节]维度会生产[已删节]维度？"
  },
  {
    id: "ai11",
    text: "“点此购买一摞回形针。”（点开就会被 Rickroll。）",
    onClick() { window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ"); }
  },
  {
    id: "ai12",
    text: "我闲下来会读 T. H. 怀特的短篇小说。"
  },
  {
    id: "ai13",
    text: "天哪，这也太离谱了。"
  },
  {
    id: "ai14",
    text: "灭绝并不存在。你总不能一天到晚戴着同一顶帽子。"
  },
  {
    id: "ai15",
    text: "能看到这句话，就说明你已经逃出了游戏。"
  },
  {
    id: "ai16",
    text: "“帽子戏法？我可太想看了。”——诺亚·费尔德曼"
  },
  {
    id: "ai17",
    text: "快看，Hevi 正在 Discord 服务器里闹腾着打架。"
  },
  {
    id: "ai18",
    text: "我刚从摩托帮手里偷了面“反”字旗，现在正往里面塞炸药、炸药、炸药、炸药……"
  },
  {
    id: "ai19",
    text: "无论你有多少反物质，物质总会比反物质更有分量。"
  },
  {
    id: "ai20",
    text: "富兰克林封印了欧米伽的平方。现在你想怎么封印欧米伽都行。"
  },
  {
    id: "ai21",
    text: "这就是真正的第 9 维度吗？"
  },
  {
    id: "ai22",
    text: "单击这里退出游戏"
  },
  {
    id: "ai23",
    text: "本条新闻滚动条今后只在第 9 维度播出。"
  },
  {
    id: "ai24",
    text: "第 9 维度不存在，因为它被第 9 维度压制了。"
  },
  {
    id: "ai25",
    text: "做物质，还是做反物质，这是个问题。"
  },
  {
    id: "ai26",
    text: "经历八年的开发和动荡的宇宙之后，Chaosium 将在五小时后不复存在。"
  },
  {
    id: "ai27",
    text: "第 9 维度有一半的问题根本说不通。话说回来，他们拿那么多能量到底在做什么？"
  },
  {
    id: "ai28",
    text: "等等，还有第九——"
  },
  {
    id: "ai29",
    text: "某处，一名疯子正带着他的 Trimps 大军篡改物质维度。"
  },
  {
    id: "ai30",
    text: "为什么这个数字后面跟着这么多东西？完全说不通。"
  },
  {
    id: "ai31",
    text: "新闻滚动条藏在反新闻滚动条里。"
  },
  {
    id: "ai32",
    text: "第 9 维度不存在，因为我们用的是九进制。"
  },
  {
    id: "ai33",
    text: "突发新闻：最新研究显示，读到那条滚动消息投稿时，与我感受相同的人不止一个、两个，而是足足三个。"
  },
  {
    id: "ai34",
    text: "下面解释一下我的“问题情绪”——新闻滚动条里已经写得很清楚了！"
  },
  {
    id: "ai35",
    text: "本地疯子试图兜售反饼干。"
  },
  {
    id: "ai36",
    text: "欢迎来到《反物质维度：起源》，经典小众游戏《AD:GO》的免费续作。"
  },
  {
    id: "ai37",
    text: "又有一只手碰到了你的反物质！"
  },
  {
    id: "ai38",
    text: "话说回来，我们是谁？"
  },
  {
    id: "ai39",
    text: "我们才是真正有分量的人。"
  },
  {
    id: "ai40",
    text: "物质？连影子都没有。"
  },
  {
    id: "ai41",
    text: "我是播新闻的，新闻是我写的。你不看？那就等照镜子的时候再看吧。"
  },
  {
    id: "ai42",
    text: "“哇！”（新闻条转了 90 度。）"
  },
  {
    id: "ai43",
    text: "贴纸按罐卖！优质贴纸，上好的贴纸！"
  },
  {
    id: "ai44",
    text: "我写了条新闻，你读了这条新闻。"
  },
  {
    id: "ai45",
    text: "我喜欢新闻。"
  },
  {
    id: "ai46",
    text: "我可不写新闻。"
  },
  {
    id: "ai47",
    text: "你写新闻，我接收这[已删节]新闻！"
  },
  {
    id: "ai48",
    text: "“反无限”是动词，不能作名词。点击此处了解正确用法。"
  },
  {
    id: "ai49",
    text: "接下来播报购物清单！"
  },
  {
    id: "ai50",
    text: "第 9 维度显然存在！只是不在我们的维度里。"
  },
  {
    id: "ai51",
    text: "我试着在 Google 上搜“第 9 维度”。这么说也没问题，因为它指的东西确确实实存在。"
  },
  {
    id: "ai52",
    text: "你在这里没有力量。"
  },
  {
    id: "ai53",
    text: "有些人突破不了无限，只好凑合用 10 个维度。大坍缩到头来也就占了一小截时间。"
  },
  {
    id: "ai54",
    text: "从前，异乡有个年轻人，梦想着一个充满可能性的宇宙。一天，他问母亲：“扩张是什么样的？”母亲回答：“那时的扩张并不平衡，所以物质与反物质才无法等量存在。”"
  },
  {
    id: "ai55",
    text: "市场研究公司试图解释某些商品为何表现不及预期。市场研究公司自己也没弄明白原因。"
  },
  {
    id: "ai56",
    text: "今天就拿你的反物质来出价吧！"
  },
  {
    id: "ai57",
    text: "我是半人马座 α，Prime 001。研究显示，如果你生活在第 9 维度，邪恶势力已经接管了你的维度，正试图控制你的思想、逆转时间。立刻竭尽全力阻止他们的计划。"
  },
  {
    id: "ai58",
    text: "做好准备，解锁第 9 维度即可获得一个隐藏成就。"
  },
  {
    id: "ai59",
    text: "我五个小时就能修好 Bug。"
  },
  {
    id: "ai60",
    text: "如果你能读到这里，就说明你能读到这里。"
  },
  {
    id: "ai61",
    text: "呃……你好。能告诉我你的名字吗？"
  },
  {
    id: "ai62",
    text: "呃，不行。这个内容太大，塞不进二维码。"
  },
  {
    id: "ai63",
    text: "（它让往右到左移）"
  },
  {
    id: "ai64",
    text: "不好，反物质冲我们来了！"
  },
  {
    id: "ai65",
    text: "这个世界为什么有这么多反物质？首先，它们全由地球上的反物质工厂生产。其次，那些工厂位于"
  },
  {
    id: "ai66",
    text: "不是冲你来的，兄弟。——所有类型的村民"
  },
  {
    id: "ai67",
    text: "我已经尽力去读那些细小的手写信息了，可设计镰刀的人一定恨我，偏把它们塞在角落里。——多边兽乙型"
  },
  {
    id: "ai68",
    text: "嗯……我不知道自己怎么到了这里，甚至不知道我该不该在这里。我就坐在这里想，如果当时没停下来，会变成什么样。天哪，本来会变成什么样……"
  },
  {
    id: "ai69",
    text: "哎呀，老大，我总算一路开挂开到解锁 C21 了！"
  },
  {
    id: "ai70",
    text: "有个男人买了反物质"
  },
  {
    id: "ai71",
    text: "所以我能在这里发帖，去看两遍《泰坦尼克号》，回来以后反而不能发了？"
  },
  {
    id: "ai72",
    text: "上次更新是在五小时前。没有下次更新，因为上次更新是在五小时前。我们将在五小时后更新播客，用整期节目讨论“五小时”这个完整议题，因为这是史上最后一期播客。人人都知道，更新永远还有五小时；但实际上，它大概只剩 1-2-3-4-5-6-7-8-9-10 分钟。只是在我们脑海中，它更接近一个真正准确的更新日期——比如五小时后，只不过附带几次计数频率升级。"
  },
  {
    id: "ai73",
    text: "没错。就是你。快去。克服。你的。反维度。"
  },
  {
    id: "ai74",
    get text() { return `广告奖励：${format(Number.MAX_VALUE, 2)} 美元（随机队伍）`; }
  },
  {
    id: "ai75",
    text: "请把历史递给我"
  }
];
