/**
 * 📖 役を覚える練習コーナー（役パズル道場）
 * - 配牌＋空き枠（？スロット）に対して、下の全34種パレットから必要な牌を選んで役を完成させる体験学習
 * - 選択中のアシスタントの口調で会話ガイド＋「📖 役ミニ解説」を連動表示
 * - 三色同順・一盃口・二盃口・一気通貫・純チャン・混一色・タンヤオなどの「高得点役の作り損ね」を自動検出し、
 *   成立した役と狙えた高得点役を比較しながら具体的に指摘！
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  const DOJO_STORAGE_KEY = "mj_yaku_dojo_mastered_v1";

  MJ.YAKU_DOJO_LESSONS = [
    // ================= 初級：基本の役 =================
    {
      id: "tanyao",
      tier: "初級",
      yakuKey: "tanyao",
      title: "断么九（タンヤオ）",
      targetMatch: "断么九",
      baseTiles: [1, 2, 3, 11, 12, 13, 19, 20, 22, 23, 4, 4], // 234m 345p 23s 56s 55m
      slotCount: 2,
      idealPick: [21, 24], // 4s, 7s
      isTsumo: false,
      hint: "索子の「2・3索」と「5・6索」を2〜8だけの牌で完成させましょう！（1索を使うとタンヤオが消えます）",
      missedTip: "1や9・字牌を1枚でも使うと『断么九（タンヤオ）』が消えてしまいます！「4索・7索」のように2〜8だけで揃えるとタンヤオ（+1翻）がつきます。"
    },
    {
      id: "yakuhai",
      tier: "初級",
      yakuKey: "yakuhai",
      title: "役牌（發）",
      targetMatch: "役牌：發",
      baseTiles: [0, 1, 2, 12, 13, 14, 24, 25, 26, 32, 32, 5], // 123m 456p 789s 發發 6m
      slotCount: 2,
      idealPick: [32, 5], // 發, 6m
      isTsumo: false,
      hint: "「發」を3枚（刻子）にして、「6萬」を2枚（雀頭）に揃えましょう！",
      missedTip: "「發」を3枚揃えると、鳴いても成立する便利な『役牌：發（+1翻）』になります！"
    },
    {
      id: "pinfu",
      tier: "初級",
      yakuKey: "pinfu",
      title: "平和（ピンフ）の雀頭",
      targetMatch: "平和",
      baseTiles: [1, 2, 3, 11, 12, 13, 14, 15, 16, 21, 22, 23], // 234m 345p 678p 456s
      slotCount: 2,
      idealPick: [22, 22], // 5s, 5s (non-yakuhai simple pair!)
      forcedWinType: 16, // 8p (ryanmen of 67p)
      isTsumo: false,
      hint: "4つの順子は完成済み！あとは「役牌（白・發・中・東）以外のペア（雀頭）」を2枚選びましょう。",
      missedTip: "『平和（ピンフ）』は白・發・中・場風（東）・自風（東）を雀頭にすると成立しません！数牌（例：5索×2）を雀頭にすると平和（さらに2〜8ならタンヤオも！）がつきます。"
    },
    {
      id: "chiitoi",
      tier: "初級",
      yakuKey: "chiitoi",
      title: "七対子（チートイツ）",
      targetMatch: "七対子",
      baseTiles: [0, 0, 5, 5, 10, 10, 16, 16, 20, 20, 27, 32], // 5 pairs + 東 + 發
      slotCount: 2,
      idealPick: [27, 32], // 東, 發
      isTsumo: false,
      hint: "同じ牌2枚のペアが5組できています。残りの「東」と「發」もペアにして7組揃えましょう！",
      missedTip: "同じ牌を2枚ずつ7組そろえると『七対子（2翻）』が完成します！"
    },

    // ================= 中級：高得点の役（作り損ねチェック重視！） =================
    {
      id: "iipeikou",
      tier: "中級",
      yakuKey: "iipeikou",
      title: "一盃口（イーペーコー）",
      targetMatch: "一盃口",
      baseTiles: [2, 3, 4, 2, 3, 14, 15, 16, 22, 23, 24, 10, 10], // 345m 34m 678p 567s 22p
      slotCount: 1,
      idealPick: [4], // 5m (NOT 2m!)
      isTsumo: false,
      hint: "萬子に「3・4・5萬」と「3・4萬」があります。2萬でも上がれますが、同じ並びを2組にするには…？",
      missedTip: "2萬でも平和・タンヤオで上がれますが、高得点の『一盃口（+1翻）』を作り損ねています！「5萬」を選ぶと「3・4・5萬」がピッタリ2組揃って一盃口がつきます！"
    },
    {
      id: "sanshoku",
      tier: "中級",
      yakuKey: "sanshoku",
      title: "三色同順（サンショク）",
      targetMatch: "三色同順",
      baseTiles: [1, 2, 3, 10, 11, 14, 15, 16, 19, 20, 21, 26, 26], // 234m 23p 678p 234s 99s
      slotCount: 1,
      idealPick: [12], // 4p (NOT 1p!)
      isTsumo: false,
      hint: "萬子と索子に「2・3・4」が揃っています！筒子の「2・3筒」に何を足せば3色すべて同じ並びになるでしょう？",
      missedTip: "1筒でも平和（1翻）で上がれますが、高得点の『三色同順（+2翻）』を作り損ねています！「4筒」を選ぶと萬子・筒子・索子すべてが「2・3・4」で揃い、一気に3翻になります！"
    },
    {
      id: "sanshoku_iipeikou",
      tier: "中級",
      yakuKey: "sanshoku",
      title: "三色同順＋一盃口（満貫！）",
      targetMatch: "三色同順",
      requireExtraMatch: "一盃口",
      baseTiles: [2, 3, 4, 2, 3, 11, 12, 20, 21, 22, 16, 16], // 345m 34m 34p 345s 88p
      slotCount: 2,
      idealPick: [4, 13], // 5m, 5p -> 三色同順(2) + 一盃口(1) + 断么九(1) + 平和(1) = 満貫!
      isTsumo: false,
      hint: "萬子「3・4萬」と筒子「3・4筒」の両方に注目！2萬・2筒ではなく、3・4・5に揃える2枚を選ぶと…？",
      missedTip: "2萬や2筒でも上がれますが、『三色同順（+2翻）』や『一盃口（+1翻）』を作り損ねています！「5萬」と「5筒」を選ぶと両方ついて一気に5翻・満貫（8,000点〜）になります！"
    },
    {
      id: "ittsu",
      tier: "中級",
      yakuKey: "ittsu",
      title: "一気通貫（イッツー）",
      targetMatch: "一気通貫",
      baseTiles: [18, 19, 20, 21, 22, 23, 24, 25, 3, 4, 5, 10, 10], // 123s 456s 78s 456m 22p
      slotCount: 1,
      idealPick: [26], // 9s (NOT 6s!)
      isTsumo: false,
      hint: "索子に「123・456・78」まで並んでいます！6索でも上がれますが、1〜9を一列につなげる牌は？",
      missedTip: "6索でも平和（1翻）になりますが、高得点の『一気通貫（+2翻）』を作り損ねています！「9索」を選ぶと索子の1〜9が一列につながり3翻へ大幅アップします！"
    },
    {
      id: "toitoi",
      tier: "中級",
      yakuKey: "toitoi",
      title: "対々和（トイトイ）＆三暗刻",
      targetMatch: "対々和",
      baseTiles: [1, 1, 1, 14, 14, 14, 22, 22, 7, 7, 32, 32], // 222m 666p 55s 88m 發發
      slotCount: 2,
      idealPick: [22, 32], // 5s, 發 -> 対々和 + 三暗刻 + 役牌：發
      isTsumo: false,
      hint: "すでに3枚組が2組、2枚組が3組あります。あと2組を3枚組（刻子）にすれば対々和が完成します！（發を含めるとさらに高得点）",
      missedTip: "すべての面子を同じ牌3枚組（刻子）で揃えると『対々和（2翻）』＋『三暗刻（2翻）』になります！"
    },
    {
      id: "junchan",
      tier: "中級",
      yakuKey: "junchan",
      title: "純全帯么九（ジュンチャン）",
      targetMatch: "純全帯么九",
      baseTiles: [0, 1, 2, 15, 16, 17, 19, 20, 24, 25, 26, 8, 8], // 123m 789p 23s 789s 99m
      slotCount: 1,
      idealPick: [18], // 1s (NOT 4s!)
      isTsumo: false,
      hint: "「123萬」「789筒」「789索」「99萬」とすべて1か9が入っています！残る「2・3索」につなげる高得点牌は？",
      missedTip: "4索でも平和（1翻）になりますが、高得点の『純全帯么九（+3翻）』を作り損ねています！「1索」を選ぶと全ブロックに1か9が入り、一気に4翻の高打点になります！"
    },
    {
      id: "chanta",
      tier: "中級",
      yakuKey: "chanta",
      title: "混全帯么九（チャンタ）",
      targetMatch: "混全帯么九",
      baseTiles: [0, 1, 2, 15, 16, 17, 19, 20, 27, 27, 27, 32, 32], // 123m 789p 23s 東東東 發發
      slotCount: 1,
      idealPick: [18], // 1s (NOT 4s!)
      isTsumo: false,
      hint: "すべての組に「1・9・字牌」を含める役！残る「2・3索」をチャンタのまま完成させる牌は？",
      missedTip: "4索でも東（1翻）で上がれますが、高得点の『混全帯么九（+2翻）』を作り損ねています！「1索」を選ぶと全組に1・9・字牌が入り3翻にアップします！"
    },
    {
      id: "sanshoku_doukou",
      tier: "中級",
      yakuKey: "sanshoku_doukou",
      title: "三色同刻（サンショクドウコウ）",
      targetMatch: "三色同刻",
      baseTiles: [4, 4, 4, 13, 13, 13, 22, 22, 1, 2, 3, 25, 25], // 555m 555p 55s 234m 88s
      slotCount: 1,
      idealPick: [22], // 5s (NOT 8s!)
      isTsumo: false,
      hint: "「5萬×3」と「5筒×3」が完成済み！8索でも上がれますが、3色同じ数字の刻子を揃えるには…？",
      missedTip: "8索でもタンヤオ（1翻）になりますが、レアな高得点役『三色同刻（+2翻）』を作り損ねています！「5索」を選ぶと5萬・5筒・5索すべてが刻子になります！"
    },
    {
      id: "honroutou",
      tier: "中級",
      yakuKey: "honroutou",
      title: "混老頭（ホンロウトウ）",
      targetMatch: "混老頭",
      baseTiles: [0, 0, 8, 8, 9, 9, 17, 17, 27, 27, 31, 31], // 11m 99m 11p 99p 東東 白白
      slotCount: 2,
      idealPick: [33, 33], // 中中 (any 1/9/honor pair!)
      isTsumo: false,
      hint: "1・9・字牌のペアが6組！最後の1組も「1・9・字牌」のペアにすると七対子＋混老頭（4翻）になります！",
      missedTip: "2〜8の数牌ペアを選ぶと『七対子（2翻）』止まりで『混老頭（+2翻）』を作り損ねてしまいます！「中×2」など1・9・字牌のペアを選びましょう！"
    },

    // ================= 上級：大物手・役満 =================
    {
      id: "honitsu",
      tier: "上級",
      yakuKey: "honitsu",
      title: "混一色（ホンイツ）",
      targetMatch: "混一色",
      baseTiles: [0, 1, 2, 3, 4, 5, 6, 7, 8, 31, 31, 31], // 123m 456m 789m 白白白
      slotCount: 2,
      idealPick: [27, 27], // 東東 (or any Manzu/Honor pair!)
      isTsumo: false,
      hint: "すでに萬子（1〜9）と「白」だけで揃っています！雀頭の2枚に筒子や索子を入れず、萬子か字牌を選びましょう。",
      missedTip: "筒子や索子を雀頭にすると『混一色（+3翻）』が消えてしまいます！「東×2」などの字牌、または「萬子×2」を雀頭にすると混一色＋一気通貫＋白で跳満（6翻）になります！"
    },
    {
      id: "chinitsu",
      tier: "上級",
      yakuKey: "chinitsu",
      title: "清一色（チンイツ）",
      targetMatch: "清一色",
      baseTiles: [9, 10, 11, 12, 13, 14, 15, 16, 17, 10, 10, 10], // 123p 456p 789p 222p
      slotCount: 2,
      idealPick: [13, 13], // 55p (any Pinzu pair!)
      isTsumo: false,
      hint: "12枚すべてが筒子！雀頭にも字牌や別色を混ぜず、筒子だけのペアを2枚選ぶと6翻の清一色＋一気通貫＝倍満に！",
      missedTip: "字牌のペアだと『混一色（3翻）』止まり、萬子・索子だと色が消えてしまいます！「5筒×2」など筒子のペアを選ぶと『清一色（6翻）』＋一気通貫で倍満になります！"
    },
    {
      id: "ryanpeikou",
      tier: "上級",
      yakuKey: "ryanpeikou",
      title: "二盃口（リャンペーコー）",
      targetMatch: "二盃口",
      baseTiles: [1, 2, 3, 1, 2, 3, 13, 14, 15, 13, 14, 25, 25], // 234m*2 567p 56p 88s
      slotCount: 1,
      idealPick: [15], // 7p (NOT 4p!)
      isTsumo: false,
      hint: "萬子に「234萬×2組」ができています！筒子も「567筒×2組」にすると、一盃口の上位役『二盃口（3翻）』に進化します！",
      missedTip: "4筒でも『一盃口（1翻）』で上がれますが、さらに上位の『二盃口（3翻・+2翻アップ！）』を作り損ねています！「7筒」を選ぶと「567筒」も2組揃い満貫になります！"
    },
    {
      id: "shousangen",
      tier: "上級",
      yakuKey: "shousangen",
      title: "小三元（ショウサンゲン）",
      targetMatch: "小三元",
      baseTiles: [31, 31, 31, 32, 32, 33, 33, 1, 2, 3, 13, 14], // 白白白 發發 中中 234m 56p
      slotCount: 2,
      idealPick: [32, 15], // 發, 7p (or 中, 4p/7p)
      isTsumo: false,
      hint: "白が3枚、發と中が2枚ずつ！發か中のどちらかを3枚（刻子）にし、残る「5・6筒」を順子に完成させましょう。",
      missedTip: "三元牌（白・發・中）のうち2種を3枚、残り1種を2枚（雀頭）にすると『小三元（2翻＋役牌2＝実質4翻・満貫）』が成立します！"
    },
    {
      id: "kokushi",
      tier: "役満",
      yakuKey: "kokushi",
      title: "国士無双（役満）",
      targetMatch: "国士無双",
      baseTiles: [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32],
      slotCount: 2,
      idealPick: [33, 33],
      isTsumo: true,
      hint: "1・9・字牌の全13種のうち12種まで揃っています！足りない最後の1種（中）と、どれかもう1枚のペアを選びましょう。",
      missedTip: "1・9・字牌の全13種をすべて1枚以上集め、そのうち1種だけ2枚にすると伝説の役満『国士無双』が完成します！"
    },
    {
      id: "daisangen",
      tier: "役満",
      yakuKey: "daisangen",
      title: "大三元（役満）",
      targetMatch: "大三元",
      baseTiles: [31, 31, 31, 32, 32, 33, 33, 1, 2, 3, 12, 12], // 白白白 發發 中中 234m 44p
      slotCount: 2,
      idealPick: [32, 33],
      isTsumo: false,
      hint: "白はすでに3枚！残る「發」と「中」をあと1枚ずつ選んで、三元牌すべてを3枚組にしましょう！",
      missedTip: "白・發・中の3種類すべてを3枚（刻子）揃えると役満『大三元』が成立します！"
    },
    {
      id: "suuankou",
      tier: "役満",
      yakuKey: "suuankou",
      title: "四暗刻（役満）",
      targetMatch: "四暗刻",
      baseTiles: [1, 1, 1, 14, 14, 14, 22, 22, 7, 7, 11, 11], // 222m 666p 55s 88m 33p
      slotCount: 2,
      idealPick: [22, 7],
      isTsumo: true,
      hint: "暗刻が2組、対子が3組！対子（5索・8萬・3筒）のうち2つを3枚組にして暗刻を4組揃えましょう！",
      missedTip: "鳴かずに同じ牌3枚（暗刻）を4組＋雀頭でツモ和了すると役満『四暗刻』になります！"
    },
    {
      id: "shousuushii",
      tier: "役満",
      yakuKey: "shousuushii",
      title: "小四喜（役満）",
      targetMatch: "小四喜",
      baseTiles: [27, 27, 27, 28, 28, 29, 29, 30, 30, 3, 4, 5], // 東東東 南南 西西 北北 456m
      slotCount: 2,
      idealPick: [28, 29],
      isTsumo: false,
      hint: "東が3枚、南・西・北が2枚ずつ！南・西・北のうち2種を3枚組にし、残り1種を雀頭にすると小四喜です！",
      missedTip: "東・南・西・北のうち3種を刻子、残り1種を雀頭（2枚）にすると役満『小四喜』が成立します！"
    },
    {
      id: "daisuushii",
      tier: "役満",
      yakuKey: "daisuushii",
      title: "大四喜（役満）",
      targetMatch: "大四喜",
      baseTiles: [27, 27, 27, 28, 28, 28, 29, 29, 30, 30, 22, 22], // 東東東 南南南 西西 北北 55s
      slotCount: 2,
      idealPick: [29, 30],
      isTsumo: false,
      hint: "東・南は3枚ずつ完成！残る「西」と「北」を1枚ずつ選んで4風すべてを刻子にしましょう！",
      missedTip: "東・南・西・北の4種類すべてを3枚（刻子）揃えると役満『大四喜』が成立します！"
    },
    {
      id: "tsuuiisou",
      tier: "役満",
      yakuKey: "tsuuiisou",
      title: "字一色（役満）",
      targetMatch: "字一色",
      baseTiles: [27, 27, 27, 28, 28, 31, 31, 31, 32, 32, 33, 33], // 東東東 南南 白白白 發發 中中
      slotCount: 2,
      idealPick: [28, 32],
      isTsumo: false,
      hint: "すべて字牌！南・發・中のうち2つを1枚ずつ足して刻子4組＋雀頭1組にしましょう！",
      missedTip: "数牌を1枚も使わず字牌（東南西北白發中）だけで揃えると役満『字一色』が成立します！"
    },
    {
      id: "ryuuiisou",
      tier: "役満",
      yakuKey: "ryuuiisou",
      title: "緑一色（役満）",
      targetMatch: "緑一色",
      baseTiles: [19, 20, 21, 19, 20, 21, 23, 23, 25, 25, 32, 32], // 234s*2 66s 88s 發發
      slotCount: 2,
      idealPick: [23, 25],
      isTsumo: false,
      hint: "緑色の牌（2・3・4・6・8索と發）だけで完成させましょう！6索・8索・發のうち2種を刻子にします。",
      missedTip: "2・3・4・6・8索と發の「緑色の牌だけ」で14枚すべてを揃えると役満『緑一色』が成立します！"
    },
    {
      id: "chinroutou",
      tier: "役満",
      yakuKey: "chinroutou",
      title: "清老頭（役満）",
      targetMatch: "清老頭",
      baseTiles: [0, 0, 0, 8, 8, 9, 9, 9, 17, 17, 18, 18], // 111m 99m 111p 99p 11s
      slotCount: 2,
      idealPick: [8, 17],
      isTsumo: false,
      hint: "1と9だけの豪華手！9萬・9筒・1索のうち2つを3枚組（刻子）にして完成させましょう！",
      missedTip: "字牌を含めず数牌の「1と9だけ」で4刻子＋1雀頭を揃えると役満『清老頭』が成立します！"
    },
    {
      id: "chuuren",
      tier: "役満",
      yakuKey: "chuuren",
      title: "九蓮宝燈（役満）",
      targetMatch: "九蓮宝燈",
      baseTiles: [0, 0, 0, 1, 2, 3, 4, 5, 6, 8, 8, 4], // 11123456799m + 5m
      slotCount: 2,
      idealPick: [7, 8],
      isTsumo: true,
      hint: "萬子で「1112345678999＋同色1枚」を作る究極の役満！いま足りない「8萬」と3枚目の「9萬」を選びましょう！",
      missedTip: "同じ色の数牌だけで「1112345678999」＋同色のどれか1枚を門前で揃えると役満『九蓮宝燈』が成立します！"
    }
  ];

  // ========================================================================
  // 📚 日本式リーチ麻雀 全38役 完全ミニ辞典（1翻〜役満）
  // ========================================================================
  MJ.ALL_38_YAKU_CATALOG = [
    // 1翻（11役）
    { group: "1翻", name: "立直（リーチ）", tag: "1翻・門前のみ", desc: "鳴かずにテンパイして1,000点棒を出し宣言する基本役。裏ドラのチャンス付き。" },
    { group: "1翻", name: "一発（イッパツ）", tag: "1翻・門前のみ", desc: "リーチ宣言から1巡以内（誰の鳴きも入らない状態）にツモ・ロン和了すると付くボーナス役。" },
    { group: "1翻", name: "門前清自摸和（ツモ）", tag: "1翻・門前のみ", desc: "鳴かずに自分のツモ牌で和了すると付く基本役。リーチなしでも成立します。" },
    { group: "1翻", name: "断么九（タンヤオ）", tag: "1翻・鳴きOK", desc: "1・9・字牌を使わず、数牌の「2〜8」だけで揃える超重要役。", lessonId: "tanyao" },
    { group: "1翻", name: "平和（ピンフ）", tag: "1翻・門前のみ", desc: "門前で4順子＋役牌以外の雀頭＋両面待ちで揃える王道役。", lessonId: "pinfu" },
    { group: "1翻", name: "一盃口（イーペーコー）", tag: "1翻・門前のみ", desc: "同じ色・同じ数字の順子（例：345萬×2組）を2セット揃える役。", lessonId: "iipeikou" },
    { group: "1翻", name: "役牌（ヤクハイ）", tag: "1翻・鳴きOK", desc: "白・發・中、または場風・自風を3枚揃えるだけで成立するスピード役。", lessonId: "yakuhai" },
    { group: "1翻", name: "海底撈月（ハイテイ）", tag: "1翻・鳴きOK", desc: "その局の山の「最後の1枚」をツモって和了したときに付く幸運の役。" },
    { group: "1翻", name: "河底撈魚（ホウテイ）", tag: "1翻・鳴きOK", desc: "その局の「最後の捨て牌」でロン和了したときに付く役。" },
    { group: "1翻", name: "嶺上開花（リンシャン）", tag: "1翻・鳴きOK", desc: "カンをして補充した嶺上牌（リンシャンハイ）でそのままツモ和了する役。" },
    { group: "1翻", name: "槍槓（チャンカン）", tag: "1翻・鳴きOK", desc: "他家がポンに1枚足して「加槓」しようとしたその牌でロン和了するレア役。" },
    // 2翻（11役）
    { group: "2翻", name: "ダブル立直", tag: "2翻・門前のみ", desc: "誰の鳴きも入らない「第1巡目」の打牌でいきなりリーチを宣言すると2翻になります。" },
    { group: "2翻", name: "七対子（チートイツ）", tag: "2翻・門前のみ", desc: "同じ牌2枚のペア（対子）を異なる7種類で揃える特殊役。", lessonId: "chiitoi" },
    { group: "2翻", name: "三色同順（サンショク）", tag: "2翻（鳴き1翻）", desc: "萬子・筒子・索子すべてで同じ数字の順子（例：234×3色）を揃える花形役。", lessonId: "sanshoku" },
    { group: "2翻", name: "一気通貫（イッツー）", tag: "2翻（鳴き1翻）", desc: "同じ色の数牌で「123・456・789」と1〜9を一列に揃える爽快な役。", lessonId: "ittsu" },
    { group: "2翻", name: "混全帯么九（チャンタ）", tag: "2翻（鳴き1翻）", desc: "4面子と雀頭のすべてに「1・9・字牌」を1枚以上含めて揃える役。", lessonId: "chanta" },
    { group: "2翻", name: "対々和（トイトイ）", tag: "2翻・鳴きOK", desc: "4面子すべてを同じ牌3枚組（刻子）で揃える役。ポンと相性抜群！", lessonId: "toitoi" },
    { group: "2翻", name: "三暗刻（サンアンコウ）", tag: "2翻・鳴きOK", desc: "ポンせず自分で集めた3枚組（暗刻）を3組そろえる高打点役。", lessonId: "toitoi" },
    { group: "2翻", name: "三色同刻", tag: "2翻・鳴きOK", desc: "萬子・筒子・索子で同じ数字の刻子（例：5萬×3・5筒×3・5索×3）を揃えるレア役。", lessonId: "sanshoku_doukou" },
    { group: "2翻", name: "三槓子（サンカンツ）", tag: "2翻・鳴きOK", desc: "1局のうちに1人で「カン」を3回成立させて和了する超レア役。" },
    { group: "2翻", name: "小三元（ショウサンゲン）", tag: "2翻＋役牌2", desc: "白・發・中のうち2種を刻子、残り1種を雀頭にする役（実質4翻で満貫以上確定）。", lessonId: "shousangen" },
    { group: "2翻", name: "混老頭（ホンロウトウ）", tag: "2翻＋対々/七対", desc: "「1・9・字牌」だけで14枚すべてを揃える役（必ず対々和か七対子が複合）。", lessonId: "honroutou" },
    // 3翻（3役）
    { group: "3翻", name: "混一色（ホンイツ）", tag: "3翻（鳴き2翻）", desc: "数牌1種類と字牌だけで揃える代表的高打点役。", lessonId: "honitsu" },
    { group: "3翻", name: "純全帯么九（ジュンチャン）", tag: "3翻（鳴き2翻）", desc: "字牌を使わず、全ブロックに数牌の「1か9」を含めるチャンタの上位役。", lessonId: "junchan" },
    { group: "3翻", name: "二盃口（リャンペーコー）", tag: "3翻・門前のみ", desc: "一盃口（同じ順子2組）を2セット揃える豪華な門前役。", lessonId: "ryanpeikou" },
    // 6翻（1役）
    { group: "6翻", name: "清一色（チンイツ）", tag: "6翻（鳴き5翻）", desc: "字牌すら使わず、たった1種類の数牌だけで14枚すべてを揃える大物手！", lessonId: "chinitsu" },
    // 役満（12役）
    { group: "役満", name: "国士無双（コクシムソウ）", tag: "役満・門前のみ", desc: "1・9・字牌の全13種を1枚ずつ＋どれか1種を2枚にする伝説の役満。", lessonId: "kokushi" },
    { group: "役満", name: "四暗刻（スーアンコウ）", tag: "役満・門前のみ", desc: "鳴かずに暗刻を4組＋雀頭で揃える役満（ツモ和了または単騎ロン）。", lessonId: "suuankou" },
    { group: "役満", name: "大三元（ダイサンゲン）", tag: "役満・鳴きOK", desc: "白・發・中の三元牌すべてを3枚ずつ（刻子）揃える人気No.1役満。", lessonId: "daisangen" },
    { group: "役満", name: "字一色（ツーイーソー）", tag: "役満・鳴きOK", desc: "数牌を一切使わず、字牌（東南西北白發中）だけで揃える役満。", lessonId: "tsuuiisou" },
    { group: "役満", name: "小四喜（ショウスーシー）", tag: "役満・鳴きOK", desc: "東・南・西・北のうち3種を刻子、残り1種を雀頭にする役満。", lessonId: "shousuushii" },
    { group: "役満", name: "大四喜（ダイスーシー）", tag: "役満・鳴きOK", desc: "東・南・西・北の風牌すべてを3枚ずつ（刻子）揃える超ド級役満。", lessonId: "daisuushii" },
    { group: "役満", name: "緑一色（リューイーソー）", tag: "役満・鳴きOK", desc: "緑色の牌（2・3・4・6・8索と發）だけで14枚すべてを揃える役満。", lessonId: "ryuuiisou" },
    { group: "役満", name: "清老頭（チンロウトウ）", tag: "役満・鳴きOK", desc: "字牌を使わず、数牌の「1と9」だけで4刻子＋1雀頭を揃える役満。", lessonId: "chinroutou" },
    { group: "役満", name: "四槓子（スーカンツ）", tag: "役満・鳴きOK", desc: "1局のうちに1人で「カン」を4回すべて成立させて和了する奇跡の役満。" },
    { group: "役満", name: "九蓮宝燈（チューレン）", tag: "役満・門前のみ", desc: "1種類の数牌で「1112345678999」＋同色1枚を門前で揃える究極の役満。", lessonId: "chuuren" },
    { group: "役満", name: "天和（テンホウ）", tag: "役満・親限定", desc: "親の最初の配牌14枚がすでに和了の形になっていたときに成立する幻の役満。" },
    { group: "役満", name: "地和（チーホウ）", tag: "役満・子限定", desc: "誰の鳴きも入らない子の第1ツモでそのまま和了したときに成立する幻の役満。" }
  ];

  let masteredSet = loadMastered();
  let curIndex = 0;
  let curInstance = null;
  let picks = []; // array of tileType (or null) length = slotCount

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function buildDynamicTips(inst) {
    const idealStr = inst.idealPick.map(function (t) { return MJ.tileName(t); }).join("・");
    const id = inst.id;
    if (id === "tanyao") {
      return {
        hint: "1・9・字牌を1枚も使わず、数牌の「2〜8」だけで2つのターツを完成させましょう！（例：" + idealStr + "）",
        missedTip: "1や9・字牌を1枚でも使うと『断么九（タンヤオ）』が消えてしまいます！「" + idealStr + "」など2〜8だけで揃えるとタンヤオ（+1翻）がつきます。"
      };
    }
    if (id === "yakuhai") {
      const yhName = MJ.tileName(inst.idealPick[0]);
      return {
        hint: "役牌「" + yhName + "」を3枚（刻子）にし、残りの孤立牌を2枚（雀頭）に揃えましょう！",
        missedTip: "「" + yhName + "」を3枚揃えると、鳴いても成立する便利な『役牌：" + yhName + "（+1翻）』になります！"
      };
    }
    if (id === "pinfu") {
      return {
        hint: "4つの順子は完成済み！あとは「役牌（白・發・中・東）以外の数牌ペア（雀頭）」を2枚選びましょう。",
        missedTip: "『平和（ピンフ）』は白・發・中・東（場風・自風）を雀頭にすると成立しません！「" + idealStr + "」など数牌のペアを雀頭にすると平和がつきます。"
      };
    }
    if (id === "chiitoi") {
      return {
        hint: "対子（ペア）がすでに5組できています！残りの孤立している2枚をそれぞれペアにして7組揃えましょう。",
        missedTip: "同じ牌を2枚ずつ7組そろえると『七対子（2翻）』が完成します！（今回の答え：" + idealStr + "）"
      };
    }
    if (id === "iipeikou") {
      return {
        hint: "同じ色の中にほぼ同じ順子が2組あります。逆側でも上がれますが、ピッタリ同じ並び2組にする牌は？",
        missedTip: "逆の端でも平和などで上がれますが、『一盃口（+1翻）』を作り損ねています！「" + idealStr + "」を選ぶと同じ順子が2組揃って一盃口がつきます！"
      };
    }
    if (id === "sanshoku") {
      return {
        hint: "他の2色ですでに同じ数字の順子が揃っています！残る1色も同じ数字の並びになる牌を選びましょう。",
        missedTip: "逆の端でも平和（1翻）で上がれますが、高得点の『三色同順（+2翻）』を作り損ねています！「" + idealStr + "」を選ぶと3色すべてが同じ数字で揃い大幅アップします！"
      };
    }
    if (id === "sanshoku_iipeikou") {
      return {
        hint: "2箇所の両面待ちに注目！安い端ではなく「3色同じ並び」と「同じ順子2組」を同時に叶える2枚は？",
        missedTip: "逆の端でも上がれますが、『三色同順（+2翻）』や『一盃口（+1翻）』を作り損ねています！「" + idealStr + "」を選ぶと両方ついて一気に満貫クラスになります！"
      };
    }
    if (id === "ittsu") {
      const sName = ["萬子", "筒子", "索子"][MJ.tileSuit(inst.idealPick[0])];
      return {
        hint: sName + "で1〜9が一列につながりかけています！内側ではなく端の牌を選んで123・456・789を完成させましょう。",
        missedTip: "内側の牌でも平和になりますが、『一気通貫（+2翻）』を作り損ねています！「" + idealStr + "」を選ぶと" + sName + "の1〜9が一列につながり3翻になります！"
      };
    }
    if (id === "toitoi") {
      return {
        hint: "すでに3枚組が2組、2枚組が3組あります。あと2組を3枚組（刻子）にすれば対々和＋三暗刻が完成します！",
        missedTip: "すべての面子を同じ牌3枚組（刻子）で揃えると『対々和（2翻）』＋『三暗刻（2翻）』になります！"
      };
    }
    if (id === "junchan") {
      return {
        hint: "どのブロックにも「1か9」が入っています！残るターツも1か9を含む側で完成させましょう。",
        missedTip: "内側の牌でも平和（1翻）になりますが、『純全帯么九（+3翻）』を作り損ねています！「" + idealStr + "」を選ぶと全ブロックに1か9が入り一気に4翻になります！"
      };
    }
    if (id === "chanta") {
      return {
        hint: "すべての組に「1・9・字牌」を含める役！残るターツも1か9を含む側で完成させましょう。",
        missedTip: "内側の牌でも役牌のみで上がれますが、『混全帯么九（+2翻）』を作り損ねています！「" + idealStr + "」を選ぶと全組に1・9・字牌が入り高得点になります！"
      };
    }
    if (id === "sanshoku_doukou") {
      const num = (inst.idealPick[0] % 9) + 1;
      return {
        hint: "他の2色で「" + num + "」の3枚組（刻子）が完成済み！残る1色も「" + num + "」を3枚組にしましょう。",
        missedTip: "別の対子を刻子にしても上がれますが、『三色同刻（+2翻）』を作り損ねています！「" + idealStr + "」を選ぶと3色すべて「" + num + "」の刻子が揃います！"
      };
    }
    if (id === "honroutou") {
      return {
        hint: "1・9・字牌のペアが6組！最後の1組も「1・9・字牌」のペアにすると七対子＋混老頭（4翻）になります！",
        missedTip: "2〜8の数牌ペアを選ぶと『七対子（2翻）』止まりで『混老頭（+2翻）』を作り損ねてしまいます！1・9・字牌のペア（例：" + idealStr + "）を選びましょう！"
      };
    }
    if (id === "honitsu") {
      const suitTile = inst.baseTiles.find(function (t) { return t < 27; });
      const sName = ["萬子", "筒子", "索子"][suitTile !== undefined ? MJ.tileSuit(suitTile) : 0];
      return {
        hint: "すでに" + sName + "と字牌だけで揃っています！雀頭の2枚も「" + sName + "」か「字牌」のペアを選びましょう。",
        missedTip: "他の色の数牌を雀頭にすると『混一色（+3翻）』が消えてしまいます！「" + idealStr + "」など字牌か" + sName + "のペアを選びましょう！"
      };
    }
    if (id === "chinitsu") {
      const sName = ["萬子", "筒子", "索子"][MJ.tileSuit(inst.idealPick[0])];
      return {
        hint: "12枚すべてが" + sName + "！雀頭にも字牌や別色を混ぜず、" + sName + "だけのペアを2枚選びましょう。",
        missedTip: "字牌だと『混一色（3翻）』止まり、別色だと色が消えてしまいます！「" + idealStr + "」など" + sName + "のペアを選ぶと『清一色（6翻）』になります！"
      };
    }
    if (id === "ryanpeikou") {
      return {
        hint: "すでに一盃口が1組できています！もう1組も同じ並び2セットにして上位役『二盃口（3翻）』を目指しましょう。",
        missedTip: "逆の端でも『一盃口（1翻）』になりますが、『二盃口（3翻・+2翻アップ！）』を作り損ねています！「" + idealStr + "」を選ぶと満貫になります！"
      };
    }
    if (id === "shousangen") {
      return {
        hint: "三元牌（白・發・中）のうち1種が3枚、残り2種が2枚ずつ！あと1種を3枚にし、残る順子も完成させましょう。",
        missedTip: "三元牌のうち2種を3枚、残り1種を2枚（雀頭）にすると『小三元（2翻＋役牌2＝実質4翻・満貫）』が成立します！（例：" + idealStr + "）"
      };
    }
    if (id === "kokushi") {
      const missName = MJ.tileName(inst.idealPick[0]);
      return {
        hint: "1・9・字牌の全13種のうち12種まで揃っています！足りない最後の1種「" + missName + "」と、どれか么九牌もう1枚を選びましょう。",
        missedTip: "1・9・字牌の全13種をすべて1枚以上集め、そのうち1種だけ2枚にすると役満『国士無双』が完成します！"
      };
    }
    return {
      hint: inst.hint + "（例：" + idealStr + "）",
      missedTip: inst.missedTip
    };
  }

  function generateLessonInstance(lesson, prevSignature) {
    const yaochuAll = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];

    for (let attempt = 0; attempt < 10; attempt++) {
      let baseTiles = lesson.baseTiles.slice();
      let idealPick = lesson.idealPick.slice();
      let forcedWinType = lesson.forcedWinType;
      let targetMatch = lesson.targetMatch;
      let title = lesson.title;

      if (lesson.id === "kokushi") {
        // 13種の么九牌から毎回ランダムに1種を欠けさせる
        const shuffledY = shuffleArr(yaochuAll);
        const missing = shuffledY[0];
        baseTiles = shuffledY.slice(1);
        idealPick = [missing, missing];
      } else if (lesson.id === "ryuuiisou") {
        // 緑一色：234s×2 + 6s×2 + 8s×2 + 發×2 から欠ける2枚を毎回変化
        const variants = [
          { base: [19, 20, 21, 19, 20, 21, 23, 23, 25, 25, 32, 32], ideal: [23, 25] },
          { base: [19, 20, 21, 23, 23, 23, 25, 25, 32, 32, 19, 20], ideal: [21, 25] },
          { base: [19, 20, 21, 19, 20, 21, 23, 23, 23, 25, 32, 32], ideal: [25, 32] },
          { base: [23, 23, 23, 25, 25, 25, 32, 32, 19, 20, 19, 20], ideal: [21, 21] }
        ];
        const v = variants[randInt(0, variants.length - 1)];
        baseTiles = v.base.slice();
        idealPick = v.ideal.slice();
      } else if (lesson.id === "sanshoku") {
        // 三色同順：数字 k∈[1..5] (234〜678)・欠ける色・高/低端を毎回ランダム生成
        const k = randInt(1, 5); // 0-indexed start (1=234, 5=678)
        const suits = shuffleArr([0, 1, 2]);
        const sA = suits[0] * 9, sB = suits[1] * 9, sC = suits[2] * 9;
        const dropHigh = Math.random() < 0.5;
        // 他の1面子と雀頭を安全に構築（同じ牌が4枚超えないように）
        const extraStart = k <= 2 ? 5 : 0; // 678 or 123
        const pairNum = k <= 2 ? 8 : 0;
        const cPart = dropHigh ? [sC + k, sC + k + 1] : [sC + k + 1, sC + k + 2];
        const ans = dropHigh ? sC + k + 2 : sC + k;
        baseTiles = [
          sA + k, sA + k + 1, sA + k + 2,
          sB + k, sB + k + 1, sB + k + 2,
          cPart[0], cPart[1],
          sA + extraStart, sA + extraStart + 1, sA + extraStart + 2,
          sB + pairNum, sB + pairNum
        ];
        idealPick = [ans];
      } else if (lesson.id === "sanshoku_doukou") {
        // 三色同刻：数字 n∈[1..7] (2〜8)・欠ける色を毎回ランダム生成
        const n = randInt(1, 7);
        const suits = shuffleArr([0, 1, 2]);
        const sA = suits[0] * 9, sB = suits[1] * 9, sC = suits[2] * 9;
        const seqStart = n <= 3 ? 5 : 1;
        const pairN = n === 7 ? 1 : 7;
        baseTiles = [
          sA + n, sA + n, sA + n,
          sB + n, sB + n, sB + n,
          sC + n, sC + n,
          sA + seqStart, sA + seqStart + 1, sA + seqStart + 2,
          sC + pairN, sC + pairN
        ];
        idealPick = [sC + n];
      } else {
        // 汎用対称変換：色のシャッフル(6通り) × 左右反転(2通り) × 三元牌シャッフル(6通り) × 風牌シャッフル
        const suitPerm = shuffleArr([0, 1, 2]);
        const mirror = Math.random() < 0.5;
        const dragonPerm = shuffleArr([31, 32, 33]);
        // 場風・自風が東(27)なので、chanta / pinfu では東を動かさない
        const keepEast = lesson.id === "chanta" || lesson.id === "pinfu";
        const windPerm = keepEast ? [27].concat(shuffleArr([28, 29, 30])) : shuffleArr([27, 28, 29, 30]);

        function remap(t) {
          if (t < 27) {
            const s = suitPerm[MJ.tileSuit(t)];
            const n = mirror ? (8 - (t % 9)) : (t % 9);
            return s * 9 + n;
          }
          if (t <= 30) return windPerm[t - 27];
          return dragonPerm[t - 31];
        }

        baseTiles = lesson.baseTiles.map(remap);
        idealPick = lesson.idealPick.map(remap);
        if (forcedWinType !== undefined) forcedWinType = remap(forcedWinType);
        if (lesson.id === "yakuhai") {
          const dName = MJ.tileName(idealPick[0]);
          targetMatch = "役牌：" + dName;
          title = "役牌（" + dName + "）";
        }
      }

      const inst = Object.assign({}, lesson, {
        title,
        targetMatch,
        baseTiles,
        idealPick,
        forcedWinType
      });
      const tips = buildDynamicTips(inst);
      inst.hint = tips.hint;
      inst.missedTip = tips.missedTip;

      const sig = baseTiles.slice().sort(function (a, b) { return a - b; }).join(",");
      const check = evaluateLessonHand(inst, inst.idealPick);
      if (check && check.win) {
        const names = check.win.yaku.map(function (y) { return y.name; });
        const okMain = names.some(function (n) { return n.indexOf(inst.targetMatch) >= 0; });
        const okExtra = !inst.requireExtraMatch || names.some(function (n) { return n.indexOf(inst.requireExtraMatch) >= 0; });
        if (okMain && okExtra) {
          if (!prevSignature || sig !== prevSignature || attempt >= 6) {
            return inst;
          }
        }
      }
    }
    return Object.assign({}, lesson);
  }

  function loadMastered() {
    try {
      const raw = localStorage.getItem(DOJO_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return new Set(arr);
      }
    } catch (_) {}
    return new Set();
  }

  function saveMastered() {
    try {
      localStorage.setItem(DOJO_STORAGE_KEY, JSON.stringify(Array.from(masteredSet)));
    } catch (_) {}
  }

  function el(id) {
    return document.getElementById(id);
  }

  function getPersona() {
    const prof = MJ.AssistantAvatar ? MJ.AssistantAvatar.getProfile() : null;
    const id = prof && prof.bodyId ? prof.bodyId : "f_blazer";
    return (MJ.ASSISTANT_PERSONAS && MJ.ASSISTANT_PERSONAS[id]) || {
      id: "f_blazer",
      name: "ナビちゃん",
      toneEnd: "ですよ。"
    };
  }

  function personaPromptText(lesson, persona) {
    const name = lesson.title;
    if (persona.id === "f_knit") {
      return "あら、いい配牌ね♪ この形なら『" + name + "』が作れそうよ！下の牌からあと" + lesson.slotCount + "枚選んで完成させてみましょう♪";
    }
    if (persona.id === "m_casual") {
      return "おっ、いい配牌だぜ！こいつは『" + name + "』が作れそうだ！下の牌からあと" + lesson.slotCount + "枚選んで完成させてみようぜ！";
    }
    if (persona.id === "m_suit") {
      return "配牌を確認した。この構成なら『" + name + "』が狙える。下の牌から最適な" + lesson.slotCount + "枚を選び、高打点で完成させてくれ。";
    }
    return "配牌チェックです！『" + name + "』の役が作れそうですよ。下から必要な牌を" + lesson.slotCount + "枚選んで完成させましょう！";
  }

  function buildTilesFromTypes(types) {
    return types.map(function (t, i) {
      return { id: 500 + i, type: t, isRed: false };
    });
  }

  function evaluateLessonHand(lesson, pickTypes) {
    const allTypes = lesson.baseTiles.concat(pickTypes);
    const counts = new Array(34).fill(0);
    for (let i = 0; i < allTypes.length; i++) counts[allTypes[i]]++;
    for (let t = 0; t < 34; t++) {
      if (counts[t] > 4) return { error: "overflow" };
    }

    const tiles = buildTilesFromTypes(allTypes);
    const sh = MJ.calcShanten(MJ.countsFromTiles(tiles), 0);
    if (sh !== -1) return { notComplete: true, shanten: sh };

    // 選んだ牌（または指定和了牌）を和了牌候補として最も高得点になる評価を採用
    const winCandidates = lesson.forcedWinType !== undefined
      ? [lesson.forcedWinType]
      : pickTypes.slice();

    let bestRes = null;
    for (let i = 0; i < winCandidates.length; i++) {
      const wt = winCandidates[i];
      const winTile = tiles.find(function (x) { return x.type === wt; }) || tiles[tiles.length - 1];
      const res = MJ.evaluateWin({
        handTiles: tiles,
        melds: [],
        winTile: winTile,
        isTsumo: Boolean(lesson.isTsumo),
        isRiichi: false,
        isDoubleRiichi: false,
        isIppatsu: false,
        isHaitei: false,
        isRinshan: false,
        seatWind: 27,
        roundWind: 27,
        doraIndicators: [],
        uraIndicators: [],
        isDealer: true
      });
      if (res && (!bestRes || res.han > bestRes.han || res.totalPoints > bestRes.totalPoints)) {
        bestRes = res;
      }
    }
    if (!bestRes) return { noYaku: true };
    return { win: bestRes };
  }

  function renderDojoStages() {
    const bar = el("dojoStageBar");
    if (!bar) return;
    bar.innerHTML = "";
    MJ.YAKU_DOJO_LESSONS.forEach(function (ls, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dojo-stage-chip" + (idx === curIndex ? " is-active" : "") + (masteredSet.has(ls.id) ? " is-done" : "");
      btn.innerHTML =
        `<span class="dojo-tier-tag tier-${ls.tier === "初級" ? "b" : ls.tier === "中級" ? "m" : ls.tier === "役満" ? "y" : "h"}">${ls.tier}</span>` +
        `<span>${masteredSet.has(ls.id) ? "✅ " : ""}${ls.title}</span>`;
      btn.addEventListener("click", function () {
        loadLesson(idx);
      });
      bar.appendChild(btn);
    });
    const prog = el("dojoProgressBadge");
    if (prog) {
      prog.textContent = "習得済み：" + masteredSet.size + " / " + MJ.YAKU_DOJO_LESSONS.length;
    }
  }

  function renderDojoHand() {
    const lesson = curInstance || MJ.YAKU_DOJO_LESSONS[curIndex];
    const row = el("dojoHandRow");
    if (!row) return;
    row.innerHTML = "";

    const baseSorted = MJ.sortHand(buildTilesFromTypes(lesson.baseTiles));
    baseSorted.forEach(function (t) {
      const tileEl = MJ.createTileEl(t);
      tileEl.classList.add("dojo-fixed-tile");
      row.appendChild(tileEl);
    });

    // 空きスロット（？）または選択済みの牌
    for (let s = 0; s < lesson.slotCount; s++) {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "dojo-slot" + (s === 0 ? " is-sep" : "");
      if (picks[s] !== null && picks[s] !== undefined) {
        slot.classList.add("is-filled");
        slot.title = "クリックで外す";
        slot.appendChild(MJ.createTileEl({ id: 900 + s, type: picks[s], isRed: false }));
        slot.addEventListener("click", (function (slotIdx) {
          return function () {
            picks[slotIdx] = null;
            if (MJ.Sound) MJ.Sound.playSelect();
            renderDojoHand();
            renderDojoPalette();
            syncDojoButtons();
            clearFeedbackBox();
          };
        })(s));
      } else {
        slot.innerHTML = `<span class="dojo-slot-q">？</span><span class="dojo-slot-sub">選択</span>`;
      }
      row.appendChild(slot);
    }
  }

  function renderDojoPalette() {
    const pal = el("dojoPalette");
    if (!pal) return;
    const lesson = curInstance || MJ.YAKU_DOJO_LESSONS[curIndex];
    const usedCounts = new Array(34).fill(0);
    lesson.baseTiles.forEach(function (t) { usedCounts[t]++; });
    picks.forEach(function (t) { if (t !== null && t !== undefined) usedCounts[t]++; });
    const hasEmpty = picks.some(function (p) { return p === null || p === undefined; });

    const groups = [
      { label: "萬子", types: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
      { label: "筒子", types: [9, 10, 11, 12, 13, 14, 15, 16, 17] },
      { label: "索子", types: [18, 19, 20, 21, 22, 23, 24, 25, 26] },
      { label: "字牌", types: [27, 28, 29, 30, 31, 32, 33] }
    ];

    pal.innerHTML = "";
    groups.forEach(function (g) {
      const grpRow = document.createElement("div");
      grpRow.className = "dojo-pal-row";
      const lbl = document.createElement("span");
      lbl.className = "dojo-pal-label";
      lbl.textContent = g.label;
      grpRow.appendChild(lbl);

      const tilesWrap = document.createElement("div");
      tilesWrap.className = "dojo-pal-tiles";
      g.types.forEach(function (tp) {
        const tileBtn = MJ.createTileEl({ id: 800 + tp, type: tp, isRed: false }, { button: true });
        if (usedCounts[tp] >= 4 || !hasEmpty) {
          tileBtn.classList.add("is-disabled");
          tileBtn.disabled = true;
        } else {
          tileBtn.addEventListener("click", function () {
            const emptyIdx = picks.findIndex(function (p) { return p === null || p === undefined; });
            if (emptyIdx < 0) return;
            picks[emptyIdx] = tp;
            if (MJ.Sound) MJ.Sound.playSelect();
            renderDojoHand();
            renderDojoPalette();
            syncDojoButtons();
            clearFeedbackBox();
          });
        }
        tilesWrap.appendChild(tileBtn);
      });
      grpRow.appendChild(tilesWrap);
      pal.appendChild(grpRow);
    });
  }

  function syncDojoButtons() {
    const checkBtn = el("btnDojoCheck");
    const ready = picks.every(function (p) { return p !== null && p !== undefined; });
    if (checkBtn) checkBtn.disabled = !ready;
  }

  function clearFeedbackBox() {
    const box = el("dojoResultCompare");
    if (box) {
      box.style.display = "none";
      box.innerHTML = "";
    }
  }

  function setDojoAssistant(mood, headline, message, yakuInfo) {
    const prof = MJ.AssistantAvatar ? MJ.AssistantAvatar.getProfile() : { bodyId: "f_blazer", name: "ナビちゃん" };
    const av = el("dojoAvatarWrap");
    if (av && MJ.AssistantAvatar) {
      if (!av.querySelector(".asst-stage-figure")) {
        MJ.AssistantAvatar.renderInto(av, mood, prof);
      } else {
        MJ.AssistantAvatar.setMood(av, mood);
      }
    }
    if (el("dojoAsstName")) el("dojoAsstName").textContent = prof.name || "ナビちゃん";
    if (el("dojoAsstHead")) el("dojoAsstHead").textContent = headline;
    if (el("dojoAsstMsg")) el("dojoAsstMsg").textContent = message;

    const bub = el("dojoSpeechBubble");
    if (bub) {
      bub.style.borderColor =
        mood === "celebrate" ? "#10b981" :
        mood === "warn" ? "#ef4444" :
        mood === "think" ? "#f59e0b" :
        "#2563eb";
    }

    if (yakuInfo) {
      if (el("dojoYakuName")) el("dojoYakuName").textContent = yakuInfo.name;
      if (el("dojoYakuTag")) el("dojoYakuTag").textContent = yakuInfo.tag;
      if (el("dojoYakuDesc")) el("dojoYakuDesc").textContent = yakuInfo.desc;
    }
  }

  function loadLesson(idx, keepSameInstance) {
    curIndex = (idx + MJ.YAKU_DOJO_LESSONS.length) % MJ.YAKU_DOJO_LESSONS.length;
    const baseLesson = MJ.YAKU_DOJO_LESSONS[curIndex];
    if (!keepSameInstance || !curInstance || curInstance.id !== baseLesson.id) {
      const prevSig = curInstance && curInstance.id === baseLesson.id
        ? curInstance.baseTiles.slice().sort(function (a, b) { return a - b; }).join(",")
        : null;
      curInstance = generateLessonInstance(baseLesson, prevSig);
    }
    const lesson = curInstance;
    picks = new Array(lesson.slotCount).fill(null);

    const persona = getPersona();
    const yakuInfo = (MJ.YAKU_GUIDE && MJ.YAKU_GUIDE[lesson.yakuKey]) || {
      name: lesson.title,
      tag: "役解説",
      desc: ""
    };

    if (el("dojoLessonTitle")) {
      el("dojoLessonTitle").textContent = "Q" + (curIndex + 1) + ". " + lesson.title + " を作ってみよう！（あと" + lesson.slotCount + "枚選択）";
    }
    setDojoAssistant("push", "🎯 " + lesson.title + " チャレンジ！", personaPromptText(lesson, persona), yakuInfo);
    clearFeedbackBox();
    renderDojoStages();
    renderDojoHand();
    renderDojoPalette();
    syncDojoButtons();
  }

  function checkCurrentLesson() {
    const lesson = curInstance || MJ.YAKU_DOJO_LESSONS[curIndex];
    if (picks.some(function (p) { return p === null || p === undefined; })) return;
    const persona = getPersona();
    const yakuInfo = (MJ.YAKU_GUIDE && MJ.YAKU_GUIDE[lesson.yakuKey]) || null;

    const evalUser = evaluateLessonHand(lesson, picks);
    const evalIdeal = evaluateLessonHand(lesson, lesson.idealPick);
    const cmpBox = el("dojoResultCompare");

    // 1. 和了形になっていない
    if (evalUser.notComplete) {
      if (MJ.Sound) MJ.Sound.playDiscard();
      setDojoAssistant(
        "think",
        "🤔 まだ和了の形になっていません",
        "4面子1雀頭（または七対子・国士無双）の形にあと一歩届いていません！" + lesson.hint,
        yakuInfo
      );
      if (cmpBox) {
        cmpBox.style.display = "block";
        cmpBox.className = "dojo-compare-box is-miss";
        cmpBox.innerHTML = `<strong>現在の状態：</strong>まだ未完成（${evalUser.shanten === 0 ? "テンパイ" : evalUser.shanten + "向聴"}） — スロットの牌をクリックして入れ替えてみましょう！`;
      }
      return;
    }

    // 2. 役なし
    if (evalUser.noYaku) {
      if (MJ.Sound) MJ.Sound.playDiscard();
      setDojoAssistant(
        "warn",
        "⚠ 形は揃いましたが「役なし」です！",
        "麻雀は1つ以上の役がないと上がれません。" + lesson.missedTip,
        yakuInfo
      );
      if (cmpBox) {
        cmpBox.style.display = "block";
        cmpBox.className = "dojo-compare-box is-warn";
        cmpBox.innerHTML = `<strong>判定：</strong>形は完成しましたが <strong>0翻（役なし）</strong> です。ヒントを参考に役がつく牌を選んでみましょう！`;
      }
      return;
    }

    // 3. 和了成立！目標役（および追加目標役）を達成しているか＆高得点作り損ねがないか確認
    const res = evalUser.win;
    const idealRes = evalIdeal.win;
    const userYakuNames = res.yaku.map(function (y) { return y.name; });
    const hasMainTarget = userYakuNames.some(function (n) { return n.indexOf(lesson.targetMatch) >= 0; });
    const hasExtraTarget = !lesson.requireExtraMatch || userYakuNames.some(function (n) { return n.indexOf(lesson.requireExtraMatch) >= 0; });

    if (!hasMainTarget || !hasExtraTarget) {
      // ★ 高得点の役を作り損ねた！（例：三色同順を逃して平和のみ、一盃口を逃してピンフのみ等）
      if (MJ.Sound) MJ.Sound.playDiscard();
      const missingLabels = [];
      if (!hasMainTarget) missingLabels.push(lesson.targetMatch);
      if (!hasExtraTarget) missingLabels.push(lesson.requireExtraMatch);
      const userSummary = res.yaku.map(function (y) { return y.name + "(" + y.han + "翻)"; }).join("・");
      const idealSummary = idealRes ? idealRes.yaku.map(function (y) { return y.name + "(" + y.han + "翻)"; }).join("・") : lesson.title;
      const idealPickNames = lesson.idealPick.map(function (t) { return MJ.tileName(t); }).join("・");

      setDojoAssistant(
        "warn",
        "💡 おしい！高得点の『" + missingLabels.join("・") + "』を作り損ねています！",
        "今の形でも「" + userSummary + "（計" + res.han + "翻）」で上がれますが、もっと高得点が狙えます！ " + lesson.missedTip,
        yakuInfo
      );

      if (cmpBox) {
        cmpBox.style.display = "block";
        cmpBox.className = "dojo-compare-box is-warn";
        cmpBox.innerHTML =
          `<div class="dojo-cmp-row"><span class="dojo-cmp-badge is-cur">あなたの完成形</span><span>${userSummary} ＝ <strong>${res.han}翻（${res.totalPoints.toLocaleString()}点）</strong></span></div>` +
          `<div class="dojo-cmp-row"><span class="dojo-cmp-badge is-best">高得点ルート</span><span>「<strong>${idealPickNames}</strong>」を選ぶと → ${idealSummary} ＝ <strong>${idealRes ? idealRes.han + "翻（" + idealRes.totalPoints.toLocaleString() + "点）" : ""}</strong>！</span></div>`;
      }
      return;
    }

    // 4. 大正解！目標の高得点役を見事完成！
    masteredSet.add(lesson.id);
    saveMastered();
    renderDojoStages();
    if (MJ.Sound) MJ.Sound.playWin();

    const winYakuStr = res.yaku.map(function (y) { return y.name + "（" + (res.isYakuman ? "役満" : y.han + "翻") + "）"; }).join("・");
    const praise =
      persona.id === "f_knit" ? "素敵！完璧に『" + lesson.title + "』を完成させたわね♪ この感覚を覚えておきましょう♪" :
      persona.id === "m_casual" ? "よっしゃあ！！見事『" + lesson.title + "』を完成させたぜ！バッチリ覚えたな！" :
      persona.id === "m_suit" ? "見事だ。『" + lesson.title + "』の成立を確認した。実戦でもこの形を見逃さないようにしてくれ。" :
      "大正解です！見事『" + lesson.title + "』を完成させました！実戦でもぜひ狙ってみましょうね！";

    setDojoAssistant("celebrate", "🎉 大正解！『" + lesson.title + "』完成！", praise, yakuInfo);
    if (cmpBox) {
      cmpBox.style.display = "block";
      cmpBox.className = "dojo-compare-box is-ok";
      cmpBox.innerHTML =
        `<div class="dojo-cmp-row"><span class="dojo-cmp-badge is-ok">✅ 成立役</span><span>${winYakuStr}</span></div>` +
        `<div class="dojo-cmp-row"><span class="dojo-cmp-badge is-best">打点</span><span><strong>${res.limitLabel ? res.limitLabel + " " : ""}${res.totalPoints.toLocaleString()}点</strong>（親和了換算）</span></div>`;
    }
  }

  let curDictFilter = "all";

  function switchDojoTab(tabName) {
    const isDict = tabName === "dict";
    if (el("dojoPuzzlePane")) el("dojoPuzzlePane").style.display = isDict ? "none" : "block";
    if (el("dojoDictPane")) el("dojoDictPane").style.display = isDict ? "block" : "none";
    document.querySelectorAll("#dojoModeTabs .dojo-tab-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.tab === tabName);
    });
    if (isDict) renderDojoDict();
  }

  function renderDojoDict() {
    const grid = el("dojoDictGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const list = MJ.ALL_38_YAKU_CATALOG.filter(function (item) {
      return curDictFilter === "all" || item.group === curDictFilter;
    });
    list.forEach(function (item) {
      const card = document.createElement("div");
      card.className = "dojo-dict-card" + (item.group === "役満" ? " is-yakuman" : "");
      const hasLesson = Boolean(item.lessonId);
      const lessonIdx = hasLesson
        ? MJ.YAKU_DOJO_LESSONS.findIndex(function (x) { return x.id === item.lessonId; })
        : -1;
      const done = hasLesson && masteredSet.has(item.lessonId);
      card.innerHTML =
        `<div class="dojo-dict-top">` +
          `<span class="dojo-dict-name">${done ? "✅ " : ""}${item.name}</span>` +
          `<span class="dojo-dict-tag">${item.tag}</span>` +
        `</div>` +
        `<div class="dojo-dict-desc">${item.desc}</div>` +
        (lessonIdx >= 0
          ? `<button type="button" class="dojo-dict-try-btn" data-lesson-idx="${lessonIdx}">🧩 パズルで作ってみる →</button>`
          : `<div class="dojo-dict-note">※状況・特殊条件で成立する役（本編の対局で自動判定されます）</div>`);
      const tryBtn = card.querySelector(".dojo-dict-try-btn");
      if (tryBtn) {
        tryBtn.addEventListener("click", function () {
          switchDojoTab("puzzle");
          loadLesson(lessonIdx);
        });
      }
      grid.appendChild(card);
    });
  }

  function openDojo() {
    const modal = el("dojoModal");
    if (!modal) return;
    const av = el("dojoAvatarWrap");
    if (av && MJ.AssistantAvatar) {
      MJ.AssistantAvatar.renderInto(av, "push", MJ.AssistantAvatar.getProfile());
    }
    switchDojoTab("puzzle");
    loadLesson(curIndex);
    modal.classList.add("is-open");
  }

  function closeDojo() {
    const modal = el("dojoModal");
    if (modal) modal.classList.remove("is-open");
  }

  function bindDojoEvents() {
    const openBtns = ["btnOpenDojoHud", "btnOpenDojoSetup"];
    openBtns.forEach(function (id) {
      const b = el(id);
      if (b) b.addEventListener("click", openDojo);
    });
    if (el("btnCloseDojo")) el("btnCloseDojo").addEventListener("click", closeDojo);
    if (el("btnDojoCheck")) el("btnDojoCheck").addEventListener("click", checkCurrentLesson);
    if (el("btnDojoReset")) {
      el("btnDojoReset").addEventListener("click", function () {
        loadLesson(curIndex, true);
      });
    }
    if (el("btnDojoVariant")) {
      el("btnDojoVariant").addEventListener("click", function () {
        loadLesson(curIndex, false);
      });
    }
    if (el("btnDojoRandom")) {
      el("btnDojoRandom").addEventListener("click", function () {
        let next = randInt(0, MJ.YAKU_DOJO_LESSONS.length - 1);
        if (next === curIndex && MJ.YAKU_DOJO_LESSONS.length > 1) {
          next = (next + 1) % MJ.YAKU_DOJO_LESSONS.length;
        }
        loadLesson(next, false);
      });
    }
    if (el("btnDojoHint")) {
      el("btnDojoHint").addEventListener("click", function () {
        const lesson = curInstance || MJ.YAKU_DOJO_LESSONS[curIndex];
        const yakuInfo = (MJ.YAKU_GUIDE && MJ.YAKU_GUIDE[lesson.yakuKey]) || null;
        setDojoAssistant("think", "💡 ヒント", lesson.hint, yakuInfo);
      });
    }
    if (el("btnDojoNext")) {
      el("btnDojoNext").addEventListener("click", function () {
        loadLesson(curIndex + 1, false);
      });
    }
    document.querySelectorAll("#dojoModeTabs .dojo-tab-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        switchDojoTab(b.dataset.tab);
      });
    });
    document.querySelectorAll("#dojoDictFilterBar .dojo-filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        curDictFilter = b.dataset.group;
        document.querySelectorAll("#dojoDictFilterBar .dojo-filter-chip").forEach(function (x) {
          x.classList.toggle("is-active", x.dataset.group === curDictFilter);
        });
        renderDojoDict();
      });
    });
  }

  MJ.YakuDojo = {
    open: openDojo,
    close: closeDojo,
    loadLesson: loadLesson,
    checkCurrentLesson: checkCurrentLesson,
    switchTab: switchDojoTab,
    getCurrentInstance: function () { return curInstance; },
    _setPicksForTest: function (arr) {
      picks = arr.slice();
      renderDojoHand();
      renderDojoPalette();
      syncDojoButtons();
    }
  };

  window.addEventListener("DOMContentLoaded", bindDojoEvents);
})();
