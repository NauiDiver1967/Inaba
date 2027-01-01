/**
 * 🀄 牌の呼び方・麻雀用語を覚えるコーナー
 * - タブ1：全34種＋赤ドラの麻雀牌 呼び方・分類・覚え方一覧（クリックで詳細拡大表示）
 * - タブ2：牌の読み方4択クイズ（グループ絞り込み・習得記録・アシスタント口調リアクション付き）
 * - タブ3：麻雀用語ミニ辞典（視覚的な牌サンプル付き・カテゴリ絞込・検索）＆ 用語4択クイズ
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  const STORAGE_KEY = "mj_terms_dojo_mastered_v1";

  // ========================================================================
  // 1. 全34種＋赤ドラ 牌の呼び方・覚え方データ
  // ========================================================================
  const NUM_READ = ["イー", "リャン", "サン", "スー", "ウー", "ロー", "チー", "パー", "キュー"];
  const NUM_KANJI = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];

  const TILE_GUIDE_LIST = [];

  // 萬子（0..8）
  for (let i = 0; i < 9; i++) {
    const n = i + 1;
    const isTerm = n === 1 || n === 9;
    TILE_GUIDE_LIST.push({
      key: "t_" + i,
      type: i,
      isRed: false,
      group: "manzu",
      groupLabel: "萬子（マンズ）",
      kanji: NUM_KANJI[i] + "萬",
      shortName: n + "萬",
      reading: NUM_READ[i] + "ワン",
      altReading: NUM_READ[i] + "マン",
      category: isTerm ? "数牌・老頭牌（么九牌）" : "数牌・中張牌",
      memo: isTerm
        ? "「一〜九」の漢数字と「萬」が書かれた牌。1と9は端の牌（老頭牌・么九牌）と呼ばれ、タンヤオには使えません。"
        : "漢数字がそのまま書かれているので一番読みやすいグループです。2〜8は「中張牌」でタンヤオに使えます。"
    });
  }

  // 筒子（9..17）
  const PIN_MEMOS = [
    "大きな花車のような丸が1つ。1筒は端の牌（老頭牌・么九牌）です。",
    "丸が縦に2つ並んだ牌。2〜8なのでタンヤオに使えます。",
    "丸が斜めに3つ並んだ牌。「サンピン」と呼びます。",
    "丸が四角に4つ並んだ牌。「スーピン」と呼びます。",
    "サイコロの5のように丸が5つ並んだ牌。赤5筒はドラ1翻になります。",
    "上に緑が2つ、下に赤が4つで合計6つ。「ローピン」と呼びます。",
    "上に斜め3つ＋下に4つで合計7つ。「チーピン」と呼びます。",
    "丸が2列×4段で合計8つ。「パーピン」と呼びます。",
    "丸が3×3で合計9つ。端の牌（老頭牌・么九牌）です。"
  ];
  for (let i = 0; i < 9; i++) {
    const n = i + 1;
    const isTerm = n === 1 || n === 9;
    TILE_GUIDE_LIST.push({
      key: "t_" + (9 + i),
      type: 9 + i,
      isRed: false,
      group: "pinzu",
      groupLabel: "筒子（ピンズ）",
      kanji: NUM_KANJI[i] + "筒",
      shortName: n + "筒",
      reading: NUM_READ[i] + "ピン",
      altReading: "",
      category: isTerm ? "数牌・老頭牌（么九牌）" : "数牌・中張牌",
      memo: PIN_MEMOS[i]
    });
  }

  // 索子（18..26）
  const SOU_MEMOS = [
    "竹ではなく「孔雀（鳥）」が描かれた特別な1の牌！最初は「1索＝鳥」と覚えましょう。",
    "竹が縦に2本。「リャンソー」または「リャンゾー」と呼びます。",
    "竹が上に1本、下に2本で合計3本。「サンソー」と呼びます。",
    "竹が2本×2段で合計4本。「スーソー」と呼びます。",
    "四隅4本＋真ん中に赤い竹1本で合計5本。赤5索は全部赤いドラ牌です。",
    "竹が3本×2段で合計6本。「ローソー」と呼びます。",
    "上に赤い竹1本＋下に6本で合計7本。「チーソー」と呼びます。",
    "M字のように斜めの竹も入った合計8本。「パーソー」と呼びます。",
    "竹が3本×3段で合計9本。端の牌（老頭牌・么九牌）です。"
  ];
  for (let i = 0; i < 9; i++) {
    const n = i + 1;
    const isTerm = n === 1 || n === 9;
    TILE_GUIDE_LIST.push({
      key: "t_" + (18 + i),
      type: 18 + i,
      isRed: false,
      group: "souzu",
      groupLabel: "索子（ソウズ）",
      kanji: NUM_KANJI[i] + "索",
      shortName: n + "索",
      reading: NUM_READ[i] + "ソー",
      altReading: n === 2 ? "リャンゾー" : n === 8 ? "パーゾー" : "",
      category: isTerm ? "数牌・老頭牌（么九牌）" : "数牌・中張牌",
      memo: SOU_MEMOS[i]
    });
  }

  // 字牌：風牌（27..30）・三元牌（31..33）
  const HONOR_GUIDES = [
    {
      type: 27, group: "wind", groupLabel: "字牌・風牌（カゼハイ）",
      kanji: "東", shortName: "東", reading: "トン", altReading: "ひがし",
      category: "字牌・風牌（么九牌）",
      memo: "方角の「東」。東場（東1〜4局）では誰でも3枚集めると1翻の『役牌』になる超重要な牌です！親の自風でもあります。"
    },
    {
      type: 28, group: "wind", groupLabel: "字牌・風牌（カゼハイ）",
      kanji: "南", shortName: "南", reading: "ナン", altReading: "みなみ",
      category: "字牌・風牌（么九牌）",
      memo: "方角の「南」。南場（半荘の後半）や、自分の席が南家のときに3枚揃えると『役牌（1翻）』になります。"
    },
    {
      type: 29, group: "wind", groupLabel: "字牌・風牌（カゼハイ）",
      kanji: "西", shortName: "西", reading: "シャー", altReading: "にし",
      category: "字牌・風牌（么九牌）",
      memo: "方角の「西」。読み方は「セイ」ではなく「シャー」！自分の席が西家のときに3枚揃えると『役牌（1翻）』になります。"
    },
    {
      type: 30, group: "wind", groupLabel: "字牌・風牌（カゼハイ）",
      kanji: "北", shortName: "北", reading: "ペー", altReading: "きた",
      category: "字牌・風牌（么九牌）",
      memo: "方角の「北」。読み方は「ホク」ではなく「ペー」！自分の席が北家のときに3枚揃えると『役牌（1翻）』になります。"
    },
    {
      type: 31, group: "dragon", groupLabel: "字牌・三元牌（サンゲンパイ）",
      kanji: "白", shortName: "白", reading: "ハク", altReading: "しろ",
      category: "字牌・三元牌（么九牌）",
      memo: "何も書かれていない真っ白な牌！どの席・どの局でも3枚揃えれば『役牌（1翻）』になる、初心者の強い味方です。"
    },
    {
      type: 32, group: "dragon", groupLabel: "字牌・三元牌（サンゲンパイ）",
      kanji: "發", shortName: "發", reading: "ハツ", altReading: "アオ（俗称）",
      category: "字牌・三元牌（么九牌）",
      memo: "緑色の「發」の字。白・中と並ぶ三元牌の1つで、3枚揃えればいつでも『役牌（1翻）』になります。"
    },
    {
      type: 33, group: "dragon", groupLabel: "字牌・三元牌（サンゲンパイ）",
      kanji: "中", shortName: "中", reading: "チュン", altReading: "",
      category: "字牌・三元牌（么九牌）",
      memo: "赤い「中」の字。読み方は「チュウ」ではなく「チュン」！3枚揃えればいつでも『役牌（1翻）』になります。"
    }
  ];

  HONOR_GUIDES.forEach(function (h) {
    TILE_GUIDE_LIST.push({
      key: "t_" + h.type,
      type: h.type,
      isRed: false,
      group: h.group,
      groupLabel: h.groupLabel,
      kanji: h.kanji,
      shortName: h.shortName,
      reading: h.reading,
      altReading: h.altReading,
      category: h.category,
      memo: h.memo
    });
  });

  // 赤ドラ（参考表示用）
  const RED_DORA_LIST = [
    {
      key: "red_4", type: 4, isRed: true, group: "red", groupLabel: "赤ドラ（アカドラ）",
      kanji: "赤五萬", shortName: "赤5萬", reading: "アカウーワン", altReading: "アカウーマン",
      category: "数牌・赤ドラ（+1翻）",
      memo: "5萬の4枚のうち1枚だけ赤く塗られた特別な牌！和了（あがり）の手牌に含まれているだけで無条件にドラ+1翻になります（※役にはならないので他の役と組み合わせます）。"
    },
    {
      key: "red_13", type: 13, isRed: true, group: "red", groupLabel: "赤ドラ（アカドラ）",
      kanji: "赤五筒", shortName: "赤5筒", reading: "アカウーピン", altReading: "",
      category: "数牌・赤ドラ（+1翻）",
      memo: "5筒の4枚のうち1枚だけ全部赤い特別な牌！持っているだけで和了時に+1翻のボーナスがつきます。"
    },
    {
      key: "red_22", type: 22, isRed: true, group: "red", groupLabel: "赤ドラ（アカドラ）",
      kanji: "赤五索", shortName: "赤5索", reading: "アカウーソー", altReading: "",
      category: "数牌・赤ドラ（+1翻）",
      memo: "5索の4枚のうち1枚だけ全部赤い特別な牌！なるべく切らずに手牌で活かすと打点がアップします。"
    }
  ];

  MJ.TILE_READINGS = TILE_GUIDE_LIST;

  // ========================================================================
  // 2. 麻雀用語ミニ辞典データ（視覚サンプル牌付き）
  // ========================================================================
  MJ.MAHJONG_TERMS = [
    // ---------- 基本・進行・席 ----------
    {
      id: "oya_ko", cat: "基本・進行・席",
      term: "親（おや）／子（こ）", reading: "オヤ ／ コ",
      desc: "その局の「東家（トンチャ）」が親、残り3人（南家・西家・北家）が子です。親は和了点が子の1.5倍になり、親が和了かテンパイすると連荘（もう一度親）になります。",
      tip: "親番は大きく稼ぐチャンス！逆に他家の親に振り込むと失点も1.5倍です。",
      quizPrompt: "その局の東家にあたり、和了すると点数が1.5倍になる立場を何と呼ぶ？",
      sampleTiles: [{ type: 27 }]
    },
    {
      id: "bakaze_jikaze", cat: "基本・進行・席",
      term: "場風（ばかぜ）／自風（じかぜ）", reading: "バカゼ ／ ジカゼ",
      desc: "「東1局〜東4局」の東のように場全体に効く風が『場風』、自分の席の方角（東・南・西・北）が『自風』です。どちらも3枚集めると1翻の役牌になります。",
      tip: "東場の親（東家）が東を3枚集めると、場風＋自風の「ダブ東（2翻）」になります！",
      quizPrompt: "自分の席の方角（東・南・西・北）に対応し、3枚揃えると役牌になる風牌を何と呼ぶ？",
      sampleTiles: [{ type: 27 }, { type: 28 }, { type: 29 }, { type: 30 }]
    },
    {
      id: "haipai_rihai", cat: "基本・進行・席",
      term: "配牌（はいぱい）／理牌（りーぱい）", reading: "ハイパイ ／ リーパイ",
      desc: "局の最初に配られる手牌（親14枚・子13枚）が『配牌』。配られた牌を萬子・筒子・索子・字牌の順にわかりやすく並べ替えることを『理牌』と言います。",
      tip: "このゲームでは4枚ずつ配牌したあと自動で理牌してくれます！",
      quizPrompt: "配られたバラバラの手牌を、種類や数字の順にわかりやすく並べ替えることを何と言う？"
    },
    {
      id: "tsumo_dahai", cat: "基本・進行・席",
      term: "ツモ ／ 打牌（だはい）", reading: "ツモ ／ ダハイ",
      desc: "山から牌を1枚引いてくることを『ツモ』、手牌から不要な牌を1枚捨てることを『打牌』と言います。麻雀は「1枚ツモって1枚打牌」を繰り返します。",
      tip: "自分で引いた牌で和了することも「ツモ（ツモ和了）」と呼びます。",
      quizPrompt: "自分の手牌から不要な牌を1枚選んで河に捨てることを何と言う？"
    },
    {
      id: "kawa", cat: "基本・進行・席",
      term: "河（かわ／ホー）", reading: "カワ ／ ホー",
      desc: "各プレイヤーが捨てた牌を6枚1列で並べていく場所のことです。相手の河を見ると、何を狙っているか・何が安全な牌かが推理できます。",
      tip: "序盤に字牌や1・9ばかり捨てていたらタンヤオ系、特定の色ばかり余っていたら染め手（混一色）のサインかも！",
      quizPrompt: "各プレイヤーが捨てた牌を並べておく卓上のエリアを何と呼ぶ？"
    },
    {
      id: "dora", cat: "基本・進行・席",
      term: "ドラ ／ ドラ表示牌", reading: "ドラ ／ ドラヒョウジハイ",
      desc: "和了したときに1枚につき+1翻のボーナスがつくラッキー牌が『ドラ』です。本番ルールではめくられた『ドラ表示牌』の「次の牌（例：3萬→4萬、北→東）」がドラになります。",
      tip: "ドラだけでは役にならない（役なしでは上がれない）点に注意！",
      quizPrompt: "和了時に持っているだけで1枚につき+1翻のボーナスがつく特別な牌を何と言う？",
      sampleTiles: [{ type: 2 }, { type: 3 }, { type: 4, isRed: true }]
    },
    {
      id: "renchan_honba", cat: "基本・進行・席",
      term: "連荘（れんちゃん）／本場（ほんば）", reading: "レンチャン ／ ホンバ",
      desc: "親が和了または流局時にテンパイすると、親が交代せず同じ局が続きます（連荘）。連荘や流局のたびに「1本場、2本場…」と増え、次の和了時に1本場につき+300点加算されます。",
      tip: "供託（リーチ棒1,000点）と本場がたまると、安い手でも一気に点棒を回収できます！",
      quizPrompt: "親が和了またはテンパイして、親が交代せずにもう一度親を続けることを何と言う？"
    },
    {
      id: "tonpu_hanchan", cat: "基本・進行・席",
      term: "東風戦（とんぷうせん）／半荘戦（はんちゃんせん）", reading: "トンプウセン ／ ハンチャンセン",
      desc: "東1〜東4局の4局で終わる短い対局が『東風戦』、さらに南1〜南4局まで行う標準的な対局が『半荘戦』です。",
      tip: "サクッと練習したい時は東風戦、じっくり逆転も楽しみたい時は半荘戦がおすすめ！",
      quizPrompt: "東1〜4局のあとに南1〜4局まで行う、合計8局（連荘除く）の標準的な対局形式は？"
    },
    {
      id: "yaochu_chunchan", cat: "基本・進行・席",
      term: "么九牌（ヤオチューパイ）／中張牌（チュンチャンパイ）", reading: "ヤオチューパイ ／ チュンチャンパイ",
      desc: "「1・9・字牌」をまとめて『么九牌』、「2〜8の数牌」を『中張牌』と呼びます。この区別を覚えるとタンヤオやチャンタが一瞬で理解できます！",
      tip: "中張牌だけで揃える＝断么九（タンヤオ）、么九牌を全ブロックに絡める＝チャンタ！",
      quizPrompt: "数牌の「1・9」と「字牌（東南西北白發中）」をまとめて何と呼ぶ？",
      sampleTiles: [{ type: 0 }, { type: 8 }, { type: 27 }, { type: 33 }]
    },

    // ---------- 手牌の形・待ち ----------
    {
      id: "mentsu_janto", cat: "手牌の形・待ち",
      term: "面子（メンツ）／雀頭（ジャントウ）", reading: "メンツ ／ ジャントウ",
      desc: "麻雀の基本の和了形は「3枚1組のブロック（面子）×4組 ＋ 同じ牌2枚のペア（雀頭／アタマ）×1組 ＝ 合計14枚」です。",
      tip: "まずは『3・3・3・3・2』の形を作るのが麻雀の第一歩！",
      quizPrompt: "基本の和了形「4面子1雀頭」において、同じ牌2枚のペア（アタマ）を何と呼ぶ？",
      sampleTiles: [{ type: 1 }, { type: 2 }, { type: 3 }, { type: 13 }, { type: 13 }]
    },
    {
      id: "shuntsu", cat: "手牌の形・待ち",
      term: "順子（シュンツ）", reading: "シュンツ",
      desc: "同じ種類の数牌で数字が3つ連続した組み合わせ（例：2萬・3萬・4萬）です。字牌では作れません。",
      tip: "一番作りやすい面子！4面子すべて順子にすると平和（ピンフ）が狙えます。",
      quizPrompt: "同じ種類の数牌が「2・3・4」のように3つ連続して並んだ面子を何と言う？",
      sampleTiles: [{ type: 1 }, { type: 2 }, { type: 3 }]
    },
    {
      id: "koutsu_kantsu", cat: "手牌の形・待ち",
      term: "刻子（コーツ）／槓子（カンツ）", reading: "コーツ ／ カンツ",
      desc: "まったく同じ牌を3枚揃えた組を『刻子』、4枚揃えてカンした組を『槓子』と呼びます。字牌でも作れます。",
      tip: "刻子を4組集めると対々和（トイトイ）や四暗刻になります。",
      quizPrompt: "「5筒・5筒・5筒」や「發・發・發」のように、同じ牌を3枚揃えた面子を何と言う？",
      sampleTiles: [{ type: 13 }, { type: 13 }, { type: 13 }]
    },
    {
      id: "toitsu_taatsu", cat: "手牌の形・待ち",
      term: "対子（トイツ）／搭子（ターツ）", reading: "トイツ ／ ターツ",
      desc: "同じ牌2枚のペアが『対子』、あと1枚で順子になる2枚組（例：4索・5索や6筒・8筒）が『搭子』です。",
      tip: "手牌は「面子＋搭子＋対子」で合計5ブロックを意識して組むと効率よくテンパイできます！",
      quizPrompt: "「4索・5索」や「6筒・8筒」のように、あと1枚引けば順子になる2枚組を何と言う？",
      sampleTiles: [{ type: 21 }, { type: 22 }]
    },
    {
      id: "ryanmen", cat: "手牌の形・待ち",
      term: "両面待ち（リャンメンまち）", reading: "リャンメンマチ",
      desc: "「4・5」のように真ん中で連続した2枚で、両端の「3」と「6」の2種類（最大8枚）を待つ最強の基本待ちです。",
      tip: "平和（ピンフ）の条件にもなるので、迷ったら両面待ちを残すのが鉄則！",
      quizPrompt: "「4索・5索」を持っていて「3索」と「6索」のどちらでも上がれる強い待ち方を何と言う？",
      sampleTiles: [{ type: 21 }, { type: 22 }]
    },
    {
      id: "kanchan_penchan", cat: "手牌の形・待ち",
      term: "嵌張待ち（カンチャン）／辺張待ち（ペンチャン）", reading: "カンチャン ／ ペンチャン",
      desc: "「4・6」の間の「5」だけを待つのが『嵌張待ち』、「1・2」の「3」や「8・9」の「7」だけを待つのが『辺張待ち』です（各最大4枚）。",
      tip: "両面（最大8枚）に比べると半分なので、途中で両面に乗り換えられるとグッと上がりやすくなります。",
      quizPrompt: "「4萬・6萬」のように数字が1つ飛んでいて、真ん中の「5萬」だけを待つ形を何と言う？",
      sampleTiles: [{ type: 3 }, { type: 5 }]
    },
    {
      id: "shanpon_tanki", cat: "手牌の形・待ち",
      term: "双碰待ち（シャンポン）／単騎待ち（タンキ）", reading: "シャンポン ／ タンキ",
      desc: "対子が2組あってどちらかを刻子にする待ちが『双碰待ち』（最大4枚）。4面子が完成し、残り1枚の雀頭相手を待つのが『単騎待ち』（最大3枚）です。",
      tip: "字牌の双碰待ちや単騎待ちは、相手が油断して捨てやすい強みもあります！",
      quizPrompt: "4つの面子が完成していて、残り1枚の雀頭（アタマ）の相方を待つ形を何と言う？",
      sampleTiles: [{ type: 31 }, { type: 31 }, { type: 15 }, { type: 15 }]
    },
    {
      id: "shanten_tenpai", cat: "手牌の形・待ち",
      term: "向聴（シャンテン）／聴牌（テンパイ）", reading: "シャンテン ／ テンパイ",
      desc: "あと1枚で和了できる状態が『テンパイ（0向聴）』。テンパイまであと1枚必要なのが『イーシャンテン（1向聴）』、あと2枚なら『リャンシャンテン（2向聴）』です。",
      tip: "アシスタント吹き出し右上に常に「○向聴」が表示されているので注目してみましょう！",
      quizPrompt: "あと1枚必要な牌が来れば和了（あがり）できる状態を何と言う？"
    },
    {
      id: "furiten", cat: "手牌の形・待ち",
      term: "フリテン", reading: "フリテン",
      desc: "自分の待ち牌が1種類でも自分の捨て牌（河）にあると『フリテン』になり、他家からロン和了ができなくなります（※自分でツモ和了することは可能！）。",
      tip: "例えば「3・6萬」待ちで過去に3萬を切っていると、6萬が出てもロンできません。ツモを狙いましょう！",
      quizPrompt: "自分の待ち牌をすでに自分で捨てていて、他家からのロン和了ができなくなる状態を何と言う？"
    },

    // ---------- 鳴き・宣言・和了 ----------
    {
      id: "menzen", cat: "鳴き・宣言・和了",
      term: "門前（メンゼン）", reading: "メンゼン",
      desc: "一度もポン・チー・明カンをせず、自分のツモだけで手牌を進めている状態のことです（暗カンは門前のまま）。",
      tip: "リーチ・平和・一盃口・門前ツモなど、高得点になりやすい多くの役は門前限定です！",
      quizPrompt: "ポン・チー・明カンなどの「鳴き」を一度もしていない手牌の状態を何と言う？"
    },
    {
      id: "pon_chi", cat: "鳴き・宣言・和了",
      term: "ポン ／ チー（鳴き・副露）", reading: "ポン ／ チー",
      desc: "他家が捨てた牌をもらって面子を作ることを『鳴き（副露）』と言います。同じ牌2枚で誰からでも刻子を作るのが『ポン』、左隣（上家）の捨て牌だけで順子を作るのが『チー』です。",
      tip: "鳴くとスピードは上がりますが、リーチができなくなるので「役牌・タンヤオ・トイトイ・ホンイツ」など鳴いても成立する役がある時に使いましょう！",
      quizPrompt: "左隣（上家）の捨て牌だけをもらって順子（3枚連続）を作る鳴きを何と言う？"
    },
    {
      id: "kan", cat: "鳴き・宣言・和了",
      term: "カン（暗槓・大明槓・加槓）", reading: "カン（アンカン・ダイミンカン・カカン）",
      desc: "同じ牌を4枚揃えて宣言すると『カン』になり、嶺上牌を1枚ツモって新しいドラ（カンドラ）が増えます。手牌の4枚で行う『暗槓』は門前が崩れません。",
      tip: "カンドラが増えると他家の手も高くなるので、自分の手が勝負手の時に使うのがコツ！",
      quizPrompt: "手牌の中に同じ牌を4枚揃えて宣言し、門前（メンゼン）が崩れないカンを何と言う？",
      sampleTiles: [{ type: 32 }, { type: 32 }, { type: 32 }, { type: 32 }]
    },
    {
      id: "riichi_dama", cat: "鳴き・宣言・和了",
      term: "リーチ（立直）／ダマテン（黙聴）", reading: "リーチ ／ ダマテン",
      desc: "門前でテンパイした時に1,000点棒を出して宣言するのが『リーチ（+1翻・裏ドラ＆一発チャンス）』。宣言せずにこっそりテンパイして待つことを『ダマテン』と言います。",
      tip: "リーチすると手牌を変えられなくなりますが、打点が跳ね上がるので基本はリーチが強力です！",
      quizPrompt: "門前でテンパイしているのに、あえてリーチを宣言せずこっそり和了を狙う戦術を何と言う？"
    },
    {
      id: "ron_tsumo", cat: "鳴き・宣言・和了",
      term: "ロン ／ ツモ（和了・アガリ）", reading: "ロン ／ ツモ",
      desc: "他家が捨てた牌で上がるのが『ロン』（捨てた人が全額支払い）、自分で引いた牌で上がるのが『ツモ』（他家3人で分担して支払い）です。",
      tip: "同じ手でも、門前ツモなら「門前清自摸和（+1翻）」がついてお得になります！",
      quizPrompt: "他家が捨てた牌で和了（あがり）を宣言し、捨てた人から点棒をもらうことを何と言う？"
    },
    {
      id: "ryukyoku", cat: "鳴き・宣言・和了",
      term: "流局（りゅうきょく）／ノーテン罰符", reading: "リュウキョク ／ ノーテンバップ",
      desc: "山の牌をすべて引き切っても誰も上がれなかった引き分けが『流局』です。流局時はテンパイしていない人（ノーテン）からテンパイしている人へ合計3,000点が支払われます。",
      tip: "終盤で上がり目が薄い時は、無理に攻めず流局狙いの安全運転も立派な作戦です。",
      quizPrompt: "山の牌をすべて使い切っても誰も和了できず、その局が引き分けで終わることを何と言う？"
    },

    // ---------- 守備・点数 ----------
    {
      id: "houjuu", cat: "守備・点数",
      term: "放銃（ほうじゅう／振り込み）", reading: "ホウジュウ ／ フリコミ",
      desc: "自分が捨てた牌で相手にロンされてしまうことです。麻雀では「いかに放銃を避けるか」が勝率アップの最大のカギになります。",
      tip: "相手がリーチしたら、アシスタントの危険度表示を参考に安全な牌を探しましょう！",
      quizPrompt: "自分が捨てた牌で相手にロン和了されてしまうことを何と言う？"
    },
    {
      id: "genbutsu", cat: "守備・点数",
      term: "現物（げんぶつ）", reading: "ゲンブツ",
      desc: "相手がすでに自分の河に捨てている牌（またはリーチ宣言後に通った牌）のことです。フリテンのルールにより、その相手に対しては100%ロンされない絶対安全牌です！",
      tip: "リーチを受けたら、まずは相手の河を見て「現物」がないか探すのが守備の基本です。",
      quizPrompt: "相手がすでに捨てており、フリテンのルール上100%ロンされない絶対安全な牌を何と言う？"
    },
    {
      id: "suji", cat: "守備・点数",
      term: "スジ（筋）", reading: "スジ",
      desc: "両面待ちの組み合わせである「1-4-7」「2-5-8」「3-6-9」の3つのグループのことです。例えば相手が4萬を捨てていれば、1萬・7萬は両面待ちには当たりません。",
      tip: "ただしカンチャン・ペンチャン・シャンポン・単騎待ちには当たる可能性があるので、現物よりは少し注意が必要です。",
      quizPrompt: "両面待ちの関係にある「1-4-7」「2-5-8」「3-6-9」のつながりを何と呼ぶ？",
      sampleTiles: [{ type: 0 }, { type: 3 }, { type: 6 }]
    },
    {
      id: "kabe_nochance", cat: "守備・点数",
      term: "壁（カベ）／ノーチャンス", reading: "カベ ／ ノーチャンス",
      desc: "例えば場に「8筒」が4枚すべて見えていると、相手は「7・8筒」や「8・9筒」の順子を作れないため「9筒」が非常に通りやすくなります。これを『壁（ノーチャンス）』と呼びます。",
      tip: "現物がない時、場に4枚見えている牌の外側を探すのは中級者へのステップアップ！",
      quizPrompt: "場に同じ数牌が4枚すべて見えており、その外側の牌で順子を作れないため安全度が高まる状況は？"
    },
    {
      id: "betaori", cat: "守備・点数",
      term: "ベタオリ", reading: "ベタオリ",
      desc: "相手からリーチや高そうな仕掛けが入ったとき、自分の和了をきっぱり諦めて、手牌を崩してでも現物などの安全牌だけを切り続ける完全守備戦術です。",
      tip: "自分の手がまだ遠い（2向聴以上）時に相手からリーチが来たら、勇気を出してベタオリするのがプロの鉄則！",
      quizPrompt: "相手のリーチに対し、自分の和了を完全に諦めて安全な牌だけを切り続ける守備戦術を何と言う？"
    },
    {
      id: "han_fu", cat: "守備・点数",
      term: "翻（ハン）／符（フ）", reading: "ハン ／ フ",
      desc: "麻雀の点数を決める2つの単位です。役やドラの数で増える『翻』がメインで、1翻増えるごとに点数が約2倍になります。5翻以上になると『符』の計算は不要になります。",
      tip: "まずは「1翻＝約1,000点、2翻＝約2,000点、3翻＝約4,000点、4〜5翻＝満貫8,000点（子）」の目安を覚えればOK！",
      quizPrompt: "麻雀の点数計算で、役やドラの数によって増え、1つ増えるごとに点数が約2倍になる単位は？"
    },
    {
      id: "mangan_yakuman", cat: "守備・点数",
      term: "満貫（マンガン）〜役満（ヤクマン）", reading: "マンガン ／ ハネマン ／ バイマン ／ ヤクマン",
      desc: "高得点の区切りです。子の和了で満貫（5翻）8,000点、跳満（6〜7翻）12,000点、倍満（8〜10翻）16,000点、三倍満（11〜12翻）24,000点、役満（13翻〜／専用役）32,000点（親はすべて1.5倍）！",
      tip: "「満貫8,000・親12,000」「役満32,000・親48,000」を覚えておくと点数感覚がつかめます！",
      quizPrompt: "子の和了で8,000点（親なら12,000点）となる、5翻（または4翻40符以上）の点数ランクは？"
    }
  ];

  // ========================================================================
  // 2-B. 用語4択クイズ専用バンク（1問＝1つの明確な用語のみ！複数併記なし）
  // ========================================================================
  MJ.TERM_QUIZ_BANK = [
    // ---------- 基本・進行・席 ----------
    {
      id: "q_oya", dictId: "oya_ko", cat: "基本・進行・席",
      answer: "親（おや）", reading: "オヤ",
      prompt: "その局の東家にあたり、和了すると点数が子の1.5倍になる立場を何と呼ぶ？",
      desc: "その局の「東家（トンチャ）」が親です。親が和了またはテンパイで流局すると連荘になります。",
      tip: "親番は大きく稼ぐチャンス！",
      sampleTiles: [{ type: 27 }]
    },
    {
      id: "q_ko", dictId: "oya_ko", cat: "基本・進行・席",
      answer: "子（こ）", reading: "コ",
      prompt: "その局で東家以外の3人（南家・西家・北家）を何と呼ぶ？",
      desc: "親（東家）以外の3人が「子」です。満貫は8,000点、親のツモ和了では全員均等に支払います。",
      tip: "親の番を終わらせるために子が素早く上がる作戦も有効です。"
    },
    {
      id: "q_bakaze", dictId: "bakaze_jikaze", cat: "基本・進行・席",
      answer: "場風（ばかぜ）", reading: "バカゼ",
      prompt: "「東1〜4局の東」のように、その場の全員に共通して役牌になる風牌を何と呼ぶ？",
      desc: "東場なら「東」、南場なら「南」が場風となり、どの席のプレイヤーでも3枚集めれば1翻の役牌になります。",
      tip: "東場では「東」が誰にとっても大事な牌です！",
      sampleTiles: [{ type: 27 }, { type: 28 }]
    },
    {
      id: "q_jikaze", dictId: "bakaze_jikaze", cat: "基本・進行・席",
      answer: "自風（じかぜ）", reading: "ジカゼ",
      prompt: "自分の席の方角（東・南・西・北）に対応し、3枚揃えると役牌になる風牌を何と呼ぶ？",
      desc: "自分が座っている席の風が「自風」です。例えば西家なら「西」を3枚揃えると1翻の役牌になります。",
      tip: "場風と自風が重なると「ダブ東」「ダブ南」で2翻になります！",
      sampleTiles: [{ type: 27 }, { type: 28 }, { type: 29 }, { type: 30 }]
    },
    {
      id: "q_haipai", dictId: "haipai_rihai", cat: "基本・進行・席",
      answer: "配牌（はいぱい）", reading: "ハイパイ",
      prompt: "局の開始時に各プレイヤーへ最初に配られる手牌（親14枚・子13枚）を何と呼ぶ？",
      desc: "局の最初に4枚ずつ配られる手牌が「配牌」です。親は14枚、子は13枚からスタートします。",
      tip: "配牌を見たら、まずは狙えそうな役と不要な孤立牌を確認しましょう！"
    },
    {
      id: "q_rihai", dictId: "haipai_rihai", cat: "基本・進行・席",
      answer: "理牌（りーぱい）", reading: "リーパイ",
      prompt: "配られたバラバラの手牌を、種類や数字の順にわかりやすく並べ替えることを何と言う？",
      desc: "手牌を左から萬子・筒子・索子・字牌の順に整えることを「理牌」と言います。",
      tip: "このゲームでは配牌直後に自動で理牌してくれます！"
    },
    {
      id: "q_dahai", dictId: "tsumo_dahai", cat: "基本・進行・席",
      answer: "打牌（だはい）", reading: "ダハイ",
      prompt: "自分の手牌から不要な牌を1枚選んで河に捨てることを何と言う？",
      desc: "手牌から不要な牌を1枚選んで場に出す動作を「打牌」と言います。",
      tip: "1枚ツモって1枚打牌するのが麻雀の基本サイクルです。"
    },
    {
      id: "q_kawa", dictId: "kawa", cat: "基本・進行・席",
      answer: "河（かわ）", reading: "カワ",
      prompt: "各プレイヤーが捨てた牌を6枚1列で並べておく卓上のエリアを何と呼ぶ？",
      desc: "各プレイヤーの前に捨て牌が並ぶ場所が「河（ホー）」です。相手の狙い役や安全牌を読む手がかりになります。",
      tip: "相手の河を見て「現物」を探すのが守備の第一歩です！"
    },
    {
      id: "q_dora", dictId: "dora", cat: "基本・進行・席",
      answer: "ドラ", reading: "ドラ",
      prompt: "和了時に持っているだけで1枚につき+1翻のボーナスがつく特別な牌を何と言う？",
      desc: "ドラ表示牌の「次の牌」がドラになります。赤5萬・赤5筒・赤5索もドラ+1翻です。",
      tip: "ドラだけでは役にならない点に注意しましょう！",
      sampleTiles: [{ type: 4, isRed: true }, { type: 13, isRed: true }, { type: 22, isRed: true }]
    },
    {
      id: "q_renchan", dictId: "renchan_honba", cat: "基本・進行・席",
      answer: "連荘（れんちゃん）", reading: "レンチャン",
      prompt: "親が和了または流局時にテンパイして、親が交代せずにもう一度親を続けることを何と言う？",
      desc: "親が続けて親番を行うことを「連荘」と呼び、連荘するたびに本場が増えていきます。",
      tip: "親番で連荘を重ねると一気に大量リードを築けます！"
    },
    {
      id: "q_honba", dictId: "renchan_honba", cat: "基本・進行・席",
      answer: "本場（ほんば）", reading: "ホンバ",
      prompt: "連荘や流局のたびに1つずつ増え、次の和了時に1つにつき+300点加算されるカウントを何と言う？",
      desc: "親の連荘や流局が続くと「1本場、2本場…」と増え、和了点に300点×本場数が上乗せされます。",
      tip: "本場がたまっている時は安くても上がる価値が高くなります。"
    },
    {
      id: "q_tonpu", dictId: "tonpu_hanchan", cat: "基本・進行・席",
      answer: "東風戦（とんぷうせん）", reading: "トンプウセン",
      prompt: "東1局から東4局までの4局（連荘除く）で決着がつく短い対局形式を何と言う？",
      desc: "東場だけで終了するスピーディーな対局形式が「東風戦」です。",
      tip: "短時間でサクッと遊びたい時にぴったりです！"
    },
    {
      id: "q_hanchan", dictId: "tonpu_hanchan", cat: "基本・進行・席",
      answer: "半荘戦（はんちゃんせん）", reading: "ハンチャンセン",
      prompt: "東1〜4局のあとに南1〜4局まで行う、合計8局（連荘除く）の標準的な対局形式を何と言う？",
      desc: "東場と南場の2周で行うのが「半荘戦」です。公式戦でも最もよく使われるルールです。",
      tip: "後半の南場で大逆転を狙えるのが醍醐味です！"
    },
    {
      id: "q_yaochu", dictId: "yaochu_chunchan", cat: "基本・進行・席",
      answer: "么九牌（ヤオチューパイ）", reading: "ヤオチューパイ",
      prompt: "数牌の「1・9」と「字牌（東南西北白發中）」をまとめて何と呼ぶ？",
      desc: "端の数字（1・9）と字牌の合計13種類を「么九牌」と呼びます。",
      tip: "チャンタや国士無双で主役になる牌グループです！",
      sampleTiles: [{ type: 0 }, { type: 8 }, { type: 27 }, { type: 33 }]
    },
    {
      id: "q_chunchan", dictId: "yaochu_chunchan", cat: "基本・進行・席",
      answer: "中張牌（チュンチャンパイ）", reading: "チュンチャンパイ",
      prompt: "1・9と字牌を除いた「2〜8の数牌」だけをまとめて何と呼ぶ？",
      desc: "萬子・筒子・索子の「2〜8」の牌を「中張牌」と呼びます。",
      tip: "中張牌だけで手牌を揃えると「断么九（タンヤオ）」になります！",
      sampleTiles: [{ type: 1 }, { type: 4 }, { type: 13 }, { type: 24 }]
    },

    // ---------- 手牌の形・待ち ----------
    {
      id: "q_mentsu", dictId: "mentsu_janto", cat: "手牌の形・待ち",
      answer: "面子（メンツ）", reading: "メンツ",
      prompt: "順子・刻子・槓子など、和了形を構成する「3枚（カンは4枚）1組のブロック」をまとめて何と呼ぶ？",
      desc: "基本の和了形は「4面子＋1雀頭」で作ります。面子には順子・刻子・槓子の3種類があります。",
      tip: "まずは手牌の中で面子を4組作ることを目指しましょう！",
      sampleTiles: [{ type: 1 }, { type: 2 }, { type: 3 }]
    },
    {
      id: "q_janto", dictId: "mentsu_janto", cat: "手牌の形・待ち",
      answer: "雀頭（ジャントウ）", reading: "ジャントウ",
      prompt: "基本の和了形「4面子1雀頭」において、同じ牌2枚のペア（アタマ）を何と呼ぶ？",
      desc: "和了形に必ず1組だけ必要な「同じ牌2枚のペア」を雀頭（アタマ）と呼びます。",
      tip: "平和（ピンフ）を狙う時は、役牌以外を雀頭にするのが条件です！",
      sampleTiles: [{ type: 13 }, { type: 13 }]
    },
    {
      id: "q_shuntsu", dictId: "shuntsu", cat: "手牌の形・待ち",
      answer: "順子（シュンツ）", reading: "シュンツ",
      prompt: "同じ種類の数牌が「2・3・4」のように数字が3つ連続して並んだ面子を何と言う？",
      desc: "同色3連番の面子が「順子」です。字牌では作れません。",
      tip: "一番作りやすい基本の面子です！",
      sampleTiles: [{ type: 1 }, { type: 2 }, { type: 3 }]
    },
    {
      id: "q_koutsu", dictId: "koutsu_kantsu", cat: "手牌の形・待ち",
      answer: "刻子（コーツ）", reading: "コーツ",
      prompt: "「5筒・5筒・5筒」や「發・發・發」のように、同じ牌を3枚揃えた面子を何と言う？",
      desc: "まったく同じ牌を3枚揃えた面子が「刻子」です。ポンで作ったものを明刻、自力で揃えたものを暗刻と呼びます。",
      tip: "刻子を4組集めると対々和（トイトイ）になります！",
      sampleTiles: [{ type: 13 }, { type: 13 }, { type: 13 }]
    },
    {
      id: "q_toitsu", dictId: "toitsu_taatsu", cat: "手牌の形・待ち",
      answer: "対子（トイツ）", reading: "トイツ",
      prompt: "同じ牌が2枚揃ったペアのことを何と呼ぶ？",
      desc: "同じ牌2枚のペアが「対子」です。雀頭の候補になったり、ポンして刻子にしたりできます。",
      tip: "対子を7組集めると「七対子（チートイツ）」という2翻役になります！",
      sampleTiles: [{ type: 31 }, { type: 31 }]
    },
    {
      id: "q_taatsu", dictId: "toitsu_taatsu", cat: "手牌の形・待ち",
      answer: "搭子（ターツ）", reading: "ターツ",
      prompt: "「4索・5索」や「6筒・8筒」のように、あと1枚引けば順子になる2枚組を何と言う？",
      desc: "順子の1歩手前の2枚組が「搭子」です。両面・嵌張・辺張の3種類があります。",
      tip: "面子と搭子と対子で合計5ブロックを意識すると手が進みやすくなります！",
      sampleTiles: [{ type: 21 }, { type: 22 }]
    },
    {
      id: "q_ryanmen", dictId: "ryanmen", cat: "手牌の形・待ち",
      answer: "両面待ち（リャンメン）", reading: "リャンメンマチ",
      prompt: "「4索・5索」を持っていて「3索」と「6索」のどちらでも上がれる強い待ち方を何と言う？",
      desc: "連続する2枚の両側2種（最大8枚）を待つ最も上がりやすい待ち形です。",
      tip: "迷ったら両面待ちを残すのが麻雀の基本セオリーです！",
      sampleTiles: [{ type: 21 }, { type: 22 }]
    },
    {
      id: "q_kanchan", dictId: "kanchan_penchan", cat: "手牌の形・待ち",
      answer: "嵌張待ち（カンチャン）", reading: "カンチャンマチ",
      prompt: "「4萬・6萬」のように数字が1つ飛んでいて、真ん中の「5萬」だけを待つ形を何と言う？",
      desc: "1つ飛ばしの間の牌（最大4枚）だけを待つ形が「嵌張待ち」です。",
      tip: "両面待ちに変化できそうなら乗り換えを狙いましょう。",
      sampleTiles: [{ type: 3 }, { type: 5 }]
    },
    {
      id: "q_penchan", dictId: "kanchan_penchan", cat: "手牌の形・待ち",
      answer: "辺張待ち（ペンチャン）", reading: "ペンチャンマチ",
      prompt: "「1萬・2萬」で「3萬」だけ、または「8萬・9萬」で「7萬」だけを待つ端の待ち方を何と言う？",
      desc: "端の2連番（1・2や8・9）から片側1種（最大4枚）だけを待つ形が「辺張待ち」です。",
      tip: "両面に比べると待ち枚数が半分なので、早めの手替わりが理想です。",
      sampleTiles: [{ type: 0 }, { type: 1 }]
    },
    {
      id: "q_shanpon", dictId: "shanpon_tanki", cat: "手牌の形・待ち",
      answer: "双碰待ち（シャンポン）", reading: "シャンポンマチ",
      prompt: "対子が2組残っていて、そのどちらか一方を3枚目の刻子にして上がる待ち方を何と言う？",
      desc: "2組の対子のうちどちらかが来れば刻子＋雀頭が完成する待ち方（最大4枚）です。",
      tip: "字牌の双碰待ちは相手が警戒しにくく狙い目です！",
      sampleTiles: [{ type: 31 }, { type: 31 }, { type: 15 }, { type: 15 }]
    },
    {
      id: "q_tanki", dictId: "shanpon_tanki", cat: "手牌の形・待ち",
      answer: "単騎待ち（タンキ）", reading: "タンキマチ",
      prompt: "4つの面子がすでに完成していて、残り1枚の雀頭（アタマ）の相方を待つ形を何と言う？",
      desc: "手牌の残り1枚と同じ牌（最大3枚）を引いて雀頭を完成させる待ち方が「単騎待ち」です。",
      tip: "字牌やスジの牌に待ちを変えやすいのが強みです！",
      sampleTiles: [{ type: 31 }]
    },
    {
      id: "q_tenpai", dictId: "shanten_tenpai", cat: "手牌の形・待ち",
      answer: "聴牌（テンパイ）", reading: "テンパイ",
      prompt: "あと1枚必要な牌が来れば和了（あがり）できる状態を何と言う？",
      desc: "和了まであと1枚の状態が「テンパイ（0向聴）」です。門前ならリーチをかけられます。",
      tip: "流局時にテンパイしていればノーテン者から点棒をもらえます！"
    },
    {
      id: "q_furiten", dictId: "furiten", cat: "手牌の形・待ち",
      answer: "フリテン", reading: "フリテン",
      prompt: "自分の待ち牌をすでに自分で捨てていて、他家からのロン和了ができなくなる状態を何と言う？",
      desc: "自分の待ち牌が1種でも自分の河にあるとフリテンとなり、ロン和了が禁止されます（ツモ和了は可能）。",
      tip: "フリテンになったらツモ和了を狙うか、待ちを変えましょう！"
    },

    // ---------- 鳴き・宣言・和了 ----------
    {
      id: "q_menzen", dictId: "menzen", cat: "鳴き・宣言・和了",
      answer: "門前（メンゼン）", reading: "メンゼン",
      prompt: "ポン・チー・明カンなどの「鳴き」を一度もしていない手牌の状態を何と言う？",
      desc: "他家から鳴かずに自力で組んでいる状態が「門前」です（暗槓は門前のまま）。",
      tip: "リーチや平和・一盃口は門前限定の強力な役です！"
    },
    {
      id: "q_pon", dictId: "pon_chi", cat: "鳴き・宣言・和了",
      answer: "ポン", reading: "ポン",
      prompt: "手牌に同じ牌が2枚ある時、他家の誰が捨てた3枚目でももらって刻子を作る鳴きを何と言う？",
      desc: "誰の捨て牌からでも同じ牌を3枚揃えて刻子にできる鳴きが「ポン」です。",
      tip: "役牌（白・發・中など）のポンは初心者が最も使いやすい武器です！"
    },
    {
      id: "q_chi", dictId: "pon_chi", cat: "鳴き・宣言・和了",
      answer: "チー", reading: "チー",
      prompt: "左隣（上家）の捨て牌だけをもらって順子（3枚連続）を作る鳴きを何と言う？",
      desc: "上家（左隣）が捨てた牌でのみ順子を作れる鳴きが「チー」です。",
      tip: "タンヤオや混一色など、鳴いても成立する役がある時に使いましょう！"
    },
    {
      id: "q_ankan", dictId: "kan", cat: "鳴き・宣言・和了",
      answer: "暗槓（アンカン）", reading: "アンカン",
      prompt: "自分の手牌の中に同じ牌を4枚揃えて宣言し、門前（メンゼン）が崩れないカンを何と言う？",
      desc: "自力で4枚揃えて行うカンが「暗槓」です。門前扱いのまま嶺上牌をツモり、新ドラが増えます。",
      tip: "門前が維持されるので、暗槓したあとでもリーチできます！",
      sampleTiles: [{ type: 32 }, { type: 32 }, { type: 32 }, { type: 32 }]
    },
    {
      id: "q_riichi", dictId: "riichi_dama", cat: "鳴き・宣言・和了",
      answer: "リーチ（立直）", reading: "リーチ",
      prompt: "門前でテンパイした時に1,000点棒を供託して宣言し、+1翻と裏ドラの権利を得る宣言は？",
      desc: "門前テンパイ時に1,000点を出して宣言する麻雀の象徴的な役です。一発や裏ドラで一気に高得点になります。",
      tip: "迷ったら良形テンパイはどんどんリーチしてOK！"
    },
    {
      id: "q_damaten", dictId: "riichi_dama", cat: "鳴き・宣言・和了",
      answer: "ダマテン（黙聴）", reading: "ダマテン",
      prompt: "門前でテンパイしているのに、あえてリーチを宣言せずこっそり和了を狙う戦術を何と言う？",
      desc: "すでに役があり十分な打点がある時など、相手に警戒させず上がるためにリーチしない戦術です。",
      tip: "役なしだとダマテンでは上がれないので注意しましょう！"
    },
    {
      id: "q_ron", dictId: "ron_tsumo", cat: "鳴き・宣言・和了",
      answer: "ロン", reading: "ロン",
      prompt: "他家が捨てた牌で和了（あがり）を宣言し、捨てた人から点棒をもらうことを何と言う？",
      desc: "他家の捨て牌で和了するのが「ロン」です。その牌を捨てた人が点数を全額支払います。",
      tip: "フリテン中はロンできないルールに気をつけましょう！"
    },
    {
      id: "q_tsumo", dictId: "ron_tsumo", cat: "鳴き・宣言・和了",
      answer: "ツモ", reading: "ツモ",
      prompt: "自分で山から引いてきた牌で和了（あがり）を宣言し、他家3人から点棒を分担してもらうことを何と言う？",
      desc: "自分のツモ牌で和了するのが「ツモ（ツモ和了）」です。門前なら「門前清自摸和（+1翻）」もつきます！",
      tip: "フリテン中でも自分のツモ和了なら上がれます！"
    },
    {
      id: "q_ryukyoku", dictId: "ryukyoku", cat: "鳴き・宣言・和了",
      answer: "流局（りゅうきょく）", reading: "リュウキョク",
      prompt: "山の牌をすべて使い切っても誰も和了できず、その局が引き分けで終わることを何と言う？",
      desc: "誰も上がれず山が尽きることを「流局」と言います。ノーテン者からテンパイ者へ合計3,000点が移動します。",
      tip: "終盤は無理をせず流局に持ち込む守備判断も大切です。"
    },

    // ---------- 守備・点数 ----------
    {
      id: "q_houjuu", dictId: "houjuu", cat: "守備・点数",
      answer: "放銃（ほうじゅう）", reading: "ホウジュウ",
      prompt: "自分が捨てた牌で相手にロン和了されてしまうこと（振り込み）を何と言う？",
      desc: "相手に当たり牌を打ってロンされることを「放銃」と言います。",
      tip: "放銃を減らすことが勝率アップの一番の近道です！"
    },
    {
      id: "q_genbutsu", dictId: "genbutsu", cat: "守備・点数",
      answer: "現物（げんぶつ）", reading: "ゲンブツ",
      prompt: "相手がすでに捨てており、フリテンのルール上100%ロンされない絶対安全な牌を何と言う？",
      desc: "相手自身の河にある牌（およびリーチ後に通った牌）はフリテン規定により絶対にロンされません。",
      tip: "相手のリーチを受けたら、まず現物を探しましょう！"
    },
    {
      id: "q_suji", dictId: "suji", cat: "守備・点数",
      answer: "スジ（筋）", reading: "スジ",
      prompt: "両面待ちの関係にある「1-4-7」「2-5-8」「3-6-9」の数字のつながりを何と呼ぶ？",
      desc: "例えば相手が4萬を捨てていれば、1萬・7萬は両面待ちには当たりにくい「スジ」の牌になります。",
      tip: "両面以外の待ちには当たることがあるので、現物の次に安全な牌として使いましょう。",
      sampleTiles: [{ type: 0 }, { type: 3 }, { type: 6 }]
    },
    {
      id: "q_kabe", dictId: "kabe_nochance", cat: "守備・点数",
      answer: "壁（ノーチャンス）", reading: "カベ（ノーチャンス）",
      prompt: "場に同じ数牌が4枚すべて見えており、その外側の牌で順子を作れないため安全度が高まる状況は？",
      desc: "例えば8筒が場に4枚見えていると7-8筒や8-9筒の順子が作れないため、外側の9筒が通りやすくなります。",
      tip: "現物がない時の心強い守備テクニックです！"
    },
    {
      id: "q_betaori", dictId: "betaori", cat: "守備・点数",
      answer: "ベタオリ", reading: "ベタオリ",
      prompt: "相手のリーチに対し、自分の和了を完全に諦めて安全な牌だけを切り続ける守備戦術を何と言う？",
      desc: "自分の手を崩してでも現物などの安全牌を優先し、絶対に放銃しないように守る戦術です。",
      tip: "自分の手が遠い時のベタオリはプロも徹底する勝つための技術です！"
    },
    {
      id: "q_han", dictId: "han_fu", cat: "守備・点数",
      answer: "翻（ハン）", reading: "ハン",
      prompt: "麻雀の点数計算で、役やドラの数によって増え、1つ増えるごとに点数が約2倍になる単位は？",
      desc: "役やドラの合計数を表す単位が「翻」です。5翻で満貫（子8,000点／親12,000点）になります。",
      tip: "まずは翻数でだいたいの点数をイメージできるようになればOK！"
    },
    {
      id: "q_mangan", dictId: "mangan_yakuman", cat: "守備・点数",
      answer: "満貫（マンガン）", reading: "マンガン",
      prompt: "子の和了で8,000点（親なら12,000点）となる、5翻（または4翻40符以上）の点数ランクは？",
      desc: "5翻で到達する高得点の基準が「満貫」です。ここから符の計算が不要になります。",
      tip: "「子8,000・親12,000」は真っ先に覚えたい数字です！"
    },
    {
      id: "q_yakuman", dictId: "mangan_yakuman", cat: "守備・点数",
      answer: "役満（ヤクマン）", reading: "ヤクマン",
      prompt: "国士無双や大三元など最高難度の役で、子の和了で32,000点（親なら48,000点）になる最高ランクは？",
      desc: "麻雀の最高峰ランクが「役満」です。一撃でトップに躍り出る夢の大物手です！",
      tip: "対戦設定の「いんちき！役満練習モード」で楽しく覚えられます！"
    }
  ];

  // ========================================================================
  // 状態管理
  // ========================================================================
  let masteredTiles = new Set();
  let masteredTerms = new Set();
  let currentTab = "tiles"; // "tiles" | "tile_quiz" | "terms"
  let selectedTileKey = "t_0";

  // 牌クイズ状態
  let tileQuizGroup = "all";
  let tileQuizCurrent = null;
  let tileQuizChoices = [];
  let tileQuizAnswered = false;
  let tileQuizStreak = 0;
  let tileQuizScore = 0;
  let tileQuizTotal = 0;

  // 用語辞典・用語クイズ状態
  let termViewMode = "dict"; // "dict" | "quiz"
  let termCatFilter = "all";
  let termSearchQuery = "";
  let termQuizCurrent = null;
  let termQuizChoices = [];
  let termQuizAnswered = false;
  let termQuizStreak = 0;
  let termQuizScore = 0;
  let termQuizTotal = 0;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const obj = JSON.parse(raw);
      if (obj && Array.isArray(obj.tiles)) masteredTiles = new Set(obj.tiles);
      if (obj && Array.isArray(obj.terms)) masteredTerms = new Set(obj.terms);
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        tiles: Array.from(masteredTiles),
        terms: Array.from(masteredTerms)
      }));
    } catch (_) {}
  }

  loadProgress();

  function el(id) { return document.getElementById(id); }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function getPersona() {
    if (MJ.AssistantAvatar && MJ.AssistantAvatar.getPersona) {
      return MJ.AssistantAvatar.getPersona();
    }
    return { id: "f_blazer", name: "ナビちゃん" };
  }

  function updateProgressBadge() {
    const badge = el("termsProgressBadge");
    if (!badge) return;
    const validTermCount = MJ.TERM_QUIZ_BANK.filter(function (q) { return masteredTerms.has(q.id); }).length;
    badge.textContent = "牌クイズ習得：" + masteredTiles.size + " / 34　用語：" + validTermCount + " / " + MJ.TERM_QUIZ_BANK.length;
  }

  function setTermsAssistant(slotPrefix, mood, headline, message) {
    const prof = MJ.AssistantAvatar ? MJ.AssistantAvatar.getProfile() : { bodyId: "f_blazer", name: "ナビちゃん" };
    const av = el(slotPrefix + "AvatarWrap");
    if (av && MJ.AssistantAvatar) {
      if (!av.querySelector(".asst-stage-figure")) {
        MJ.AssistantAvatar.renderInto(av, mood, prof);
      } else {
        MJ.AssistantAvatar.setMood(av, mood);
      }
    }
    if (el(slotPrefix + "AsstName")) el(slotPrefix + "AsstName").textContent = prof.name || "ナビちゃん";
    if (el(slotPrefix + "AsstHead")) el(slotPrefix + "AsstHead").textContent = headline;
    if (el(slotPrefix + "AsstMsg")) el(slotPrefix + "AsstMsg").textContent = message;
    const bub = el(slotPrefix + "SpeechBubble");
    if (bub) {
      bub.style.borderColor =
        mood === "celebrate" ? "#10b981" :
        mood === "warn" ? "#ef4444" :
        mood === "think" ? "#f59e0b" :
        "#2563eb";
    }
  }

  function personaReact(type, detail) {
    const p = getPersona().id;
    if (type === "correct") {
      if (p === "f_knit") return "大正解よ♪ 「" + detail + "」、しっかり覚えられているわね♪";
      if (p === "m_casual") return "ナイス正解！「" + detail + "」バッチリ読めたな！この調子でいこうぜ！";
      if (p === "m_suit") return "正解だ。「" + detail + "」を正確に判断できたな。次へ進もう。";
      return "大正解です！「" + detail + "」しっかり覚えられましたね！";
    }
    if (type === "wrong") {
      if (p === "f_knit") return "おしいわ♪ 正解は「" + detail + "」なのよ。ゆっくり覚えれば大丈夫♪";
      if (p === "m_casual") return "おっと残念！正解は「" + detail + "」だぜ！次に出たら絶対当てようぜ！";
      if (p === "m_suit") return "惜しいな。正解は「" + detail + "」だ。特徴をここで押さえておこう。";
      return "惜しいです！正解は「" + detail + "」ですよ。特徴を確認して次に活かしましょう！";
    }
    if (type === "tile_prompt") {
      if (p === "f_knit") return "この牌の読み方はどれかしら？模様や文字をよく見て選んでみてね♪";
      if (p === "m_casual") return "さあ問題だ！この牌は何て読む？4つの中からピンときたのを選べ！";
      if (p === "m_suit") return "この牌の正式な読みを4択から選択してくれ。対局中の判断速度に直結するぞ。";
      return "この麻雀牌の呼び方はどれでしょう？4つの選択肢から選んでみてくださいね！";
    }
    // term_prompt
    if (p === "f_knit") return "この説明にぴったりの麻雀用語はどれかしら？落ち着いて選んでみてね♪";
    if (p === "m_casual") return "麻雀用語クイズだぜ！説明を読んで当てはまる言葉を選ぼう！";
    if (p === "m_suit") return "次の説明に該当する麻雀用語を選べ。基礎用語を押さえると実戦の理解が深まる。";
    return "説明文に当てはまる麻雀用語を4つの中から選んでみましょう！";
  }

  // ========================================================================
  // タブ1：全34種＋赤ドラ 牌の呼び方一覧
  // ========================================================================
  function findTileEntryByKey(key) {
    const all = TILE_GUIDE_LIST.concat(RED_DORA_LIST);
    return all.find(function (t) { return t.key === key; }) || TILE_GUIDE_LIST[0];
  }

  function renderTileSpotlight() {
    const entry = findTileEntryByKey(selectedTileKey);
    const tileSlot = el("termsSpotTile");
    if (tileSlot) {
      tileSlot.innerHTML = "";
      tileSlot.appendChild(MJ.createTileEl({ id: 9000 + entry.type, type: entry.type, isRed: entry.isRed }));
    }
    if (el("termsSpotKanji")) el("termsSpotKanji").textContent = entry.kanji + "（" + entry.shortName + "）";
    if (el("termsSpotReading")) {
      el("termsSpotReading").textContent = entry.reading + (entry.altReading ? "　／　別名：" + entry.altReading : "");
    }
    if (el("termsSpotCat")) el("termsSpotCat").textContent = entry.groupLabel + "　｜　" + entry.category;
    if (el("termsSpotMemo")) el("termsSpotMemo").textContent = entry.memo;
  }

  function renderTilesChart() {
    const container = el("termsTilesChart");
    if (!container) return;
    container.innerHTML = "";

    const groups = [
      { id: "manzu", title: "萬子（マンズ／ワンズ）", sub: "漢数字＋「萬」の1〜9", items: TILE_GUIDE_LIST.filter(function (t) { return t.group === "manzu"; }) },
      { id: "pinzu", title: "筒子（ピンズ）", sub: "丸い模様の数が1〜9", items: TILE_GUIDE_LIST.filter(function (t) { return t.group === "pinzu"; }) },
      { id: "souzu", title: "索子（ソウズ）", sub: "竹の本数が2〜9（1索だけ鳥！）", items: TILE_GUIDE_LIST.filter(function (t) { return t.group === "souzu"; }) },
      { id: "honor", title: "字牌（ジーパイ）：風牌 ＆ 三元牌", sub: "方角の4種（東南西北）＋ 3色（白發中）", items: TILE_GUIDE_LIST.filter(function (t) { return t.group === "wind" || t.group === "dragon"; }) },
      { id: "red", title: "赤ドラ（アカドラ）", sub: "5萬・5筒・5索に各1枚ある+1翻ボーナス牌", items: RED_DORA_LIST }
    ];

    groups.forEach(function (g) {
      const sec = document.createElement("div");
      sec.className = "terms-tile-group";

      const head = document.createElement("div");
      head.className = "terms-group-head";
      head.innerHTML = `<span class="terms-group-title">${g.title}</span><span class="terms-group-sub">${g.sub}</span>`;
      sec.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "terms-tile-grid";

      g.items.forEach(function (item) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "terms-tile-card" + (item.key === selectedTileKey ? " is-active" : "") + (masteredTiles.has(item.key) ? " is-mastered" : "");
        card.dataset.tileKey = item.key;

        const tileWrap = document.createElement("div");
        tileWrap.className = "terms-tile-art";
        tileWrap.appendChild(MJ.createTileEl({ id: 9100 + item.type, type: item.type, isRed: item.isRed }));

        const readEl = document.createElement("div");
        readEl.className = "terms-tile-read";
        readEl.textContent = item.reading;

        const subEl = document.createElement("div");
        subEl.className = "terms-tile-kanji";
        subEl.textContent = item.shortName;

        card.appendChild(tileWrap);
        card.appendChild(readEl);
        card.appendChild(subEl);

        card.addEventListener("click", function () {
          selectedTileKey = item.key;
          if (MJ.Sound) MJ.Sound.playSelect();
          container.querySelectorAll(".terms-tile-card").forEach(function (c) {
            c.classList.toggle("is-active", c.dataset.tileKey === selectedTileKey);
          });
          renderTileSpotlight();
        });

        grid.appendChild(card);
      });

      sec.appendChild(grid);
      container.appendChild(sec);
    });

    renderTileSpotlight();
  }

  // ========================================================================
  // タブ2：牌の読み方4択クイズ
  // ========================================================================
  function getTileQuizPool() {
    if (tileQuizGroup === "manzu") return TILE_GUIDE_LIST.filter(function (t) { return t.group === "manzu"; });
    if (tileQuizGroup === "pinzu") return TILE_GUIDE_LIST.filter(function (t) { return t.group === "pinzu"; });
    if (tileQuizGroup === "souzu") return TILE_GUIDE_LIST.filter(function (t) { return t.group === "souzu"; });
    if (tileQuizGroup === "honor") return TILE_GUIDE_LIST.filter(function (t) { return t.group === "wind" || t.group === "dragon"; });
    return TILE_GUIDE_LIST;
  }

  function nextTileQuiz() {
    const pool = getTileQuizPool();
    // 未習得を少し優先しつつ前回と同じ牌は避ける
    const candidates = pool.filter(function (t) { return !tileQuizCurrent || t.key !== tileQuizCurrent.key; });
    const unmastered = candidates.filter(function (t) { return !masteredTiles.has(t.key); });
    const pickPool = unmastered.length > 0 && Math.random() < 0.7 ? unmastered : (candidates.length ? candidates : pool);
    tileQuizCurrent = pickPool[Math.floor(Math.random() * pickPool.length)];
    tileQuizAnswered = false;

    // 紛らわしい選択肢を混ぜた4択を作成
    const distractorPool = [];
    // 同グループの別牌を2枚程度
    const sameGroup = shuffleArr(TILE_GUIDE_LIST.filter(function (t) {
      return t.key !== tileQuizCurrent.key && (
        t.group === tileQuizCurrent.group ||
        ((tileQuizCurrent.group === "wind" || tileQuizCurrent.group === "dragon") && (t.group === "wind" || t.group === "dragon"))
      );
    }));
    // 同数字の別色牌（数牌の場合）
    const sameNum = tileQuizCurrent.type < 27
      ? shuffleArr(TILE_GUIDE_LIST.filter(function (t) {
          return t.key !== tileQuizCurrent.key && t.type < 27 && (t.type % 9) === (tileQuizCurrent.type % 9);
        }))
      : [];

    if (sameNum.length > 0) distractorPool.push(sameNum[0]);
    for (let i = 0; i < sameGroup.length && distractorPool.length < 3; i++) {
      if (!distractorPool.some(function (x) { return x.key === sameGroup[i].key; })) {
        distractorPool.push(sameGroup[i]);
      }
    }
    const fallback = shuffleArr(TILE_GUIDE_LIST.filter(function (t) { return t.key !== tileQuizCurrent.key; }));
    for (let i = 0; i < fallback.length && distractorPool.length < 3; i++) {
      if (!distractorPool.some(function (x) { return x.key === fallback[i].key; })) {
        distractorPool.push(fallback[i]);
      }
    }

    tileQuizChoices = shuffleArr([tileQuizCurrent].concat(distractorPool.slice(0, 3)));
    renderTileQuiz();
    setTermsAssistant("tileQuiz", "push", "🎯 牌の読み方クイズ！", personaReact("tile_prompt", ""));
  }

  function renderTileQuiz() {
    const stage = el("tileQuizTileSlot");
    if (stage && tileQuizCurrent) {
      stage.innerHTML = "";
      stage.appendChild(MJ.createTileEl({ id: 9500 + tileQuizCurrent.type, type: tileQuizCurrent.type, isRed: false }));
    }
    const stat = el("tileQuizStat");
    if (stat) {
      stat.textContent = "連続正解：" + tileQuizStreak + "　｜　正解数：" + tileQuizScore + " / " + tileQuizTotal;
    }

    const choicesEl = el("tileQuizChoices");
    if (choicesEl) {
      choicesEl.innerHTML = "";
      tileQuizChoices.forEach(function (ch) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "terms-quiz-choice";
        btn.dataset.tileKey = ch.key;
        btn.innerHTML = `<span class="tqc-main">${ch.reading}</span>` +
          (tileQuizAnswered ? `<span class="tqc-sub">（${ch.kanji}）</span>` : "");
        btn.disabled = tileQuizAnswered;
        btn.addEventListener("click", function () {
          answerTileQuiz(ch);
        });
        choicesEl.appendChild(btn);
      });
    }

    const explain = el("tileQuizExplain");
    if (explain && !tileQuizAnswered) {
      explain.style.display = "none";
      explain.innerHTML = "";
    }
  }

  function answerTileQuiz(chosen) {
    if (tileQuizAnswered || !tileQuizCurrent) return;
    tileQuizAnswered = true;
    tileQuizTotal++;
    const isCorrect = chosen.key === tileQuizCurrent.key;

    if (isCorrect) {
      tileQuizScore++;
      tileQuizStreak++;
      masteredTiles.add(tileQuizCurrent.key);
      saveProgress();
      updateProgressBadge();
      if (MJ.Sound) MJ.Sound.playWin();
      setTermsAssistant(
        "tileQuiz",
        "celebrate",
        "🎉 正解！" + tileQuizCurrent.reading + "（" + tileQuizCurrent.kanji + "）",
        personaReact("correct", tileQuizCurrent.reading + "・" + tileQuizCurrent.kanji)
      );
    } else {
      tileQuizStreak = 0;
      if (MJ.Sound) MJ.Sound.playDiscard();
      setTermsAssistant(
        "tileQuiz",
        "warn",
        "💡 正解は「" + tileQuizCurrent.reading + "（" + tileQuizCurrent.kanji + "）」",
        personaReact("wrong", tileQuizCurrent.reading + "・" + tileQuizCurrent.kanji)
      );
    }

    const stat = el("tileQuizStat");
    if (stat) {
      stat.textContent = "連続正解：" + tileQuizStreak + "　｜　正解数：" + tileQuizScore + " / " + tileQuizTotal;
    }

    document.querySelectorAll("#tileQuizChoices .terms-quiz-choice").forEach(function (btn) {
      const k = btn.dataset.tileKey;
      const item = findTileEntryByKey(k);
      btn.disabled = true;
      btn.innerHTML = `<span class="tqc-main">${item.reading}</span><span class="tqc-sub">（${item.kanji}）</span>`;
      if (k === tileQuizCurrent.key) btn.classList.add("is-correct");
      else if (k === chosen.key && !isCorrect) btn.classList.add("is-wrong");
    });

    const explain = el("tileQuizExplain");
    if (explain) {
      explain.style.display = "block";
      explain.className = "terms-quiz-explain " + (isCorrect ? "is-ok" : "is-warn");
      explain.innerHTML =
        `<strong>${tileQuizCurrent.kanji}（${tileQuizCurrent.reading}）</strong> — ${tileQuizCurrent.category}<br>` +
        `<span>${tileQuizCurrent.memo}</span>`;
    }
  }

  // ========================================================================
  // タブ3：麻雀用語辞典 ＆ 用語4択クイズ
  // ========================================================================
  function renderTermsDict() {
    const grid = el("termsDictGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const q = termSearchQuery.trim().toLowerCase();

    const filtered = MJ.MAHJONG_TERMS.filter(function (item) {
      const catOk = termCatFilter === "all" || item.cat === termCatFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = (item.term + " " + item.reading + " " + item.desc + " " + item.tip + " " + item.cat).toLowerCase();
      return hay.indexOf(q) >= 0;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="terms-empty-msg">該当する用語が見つかりませんでした。検索ワードを変えてみてください。</div>`;
      return;
    }

    filtered.forEach(function (item) {
      const cardMastered = masteredTerms.has(item.id) || MJ.TERM_QUIZ_BANK.some(function (q) {
        return q.dictId === item.id && masteredTerms.has(q.id);
      });
      const card = document.createElement("div");
      card.className = "terms-dict-card" + (cardMastered ? " is-mastered" : "");

      const top = document.createElement("div");
      top.className = "terms-dict-top";
      top.innerHTML =
        `<div class="terms-dict-name">${cardMastered ? "✅ " : ""}${item.term}</div>` +
        `<span class="terms-dict-cat">${item.cat}</span>`;
      card.appendChild(top);

      const read = document.createElement("div");
      read.className = "terms-dict-read";
      read.textContent = "読み：" + item.reading;
      card.appendChild(read);

      const desc = document.createElement("div");
      desc.className = "terms-dict-desc";
      desc.textContent = item.desc;
      card.appendChild(desc);

      if (item.sampleTiles && item.sampleTiles.length > 0) {
        const sampleRow = document.createElement("div");
        sampleRow.className = "terms-dict-samples";
        item.sampleTiles.forEach(function (st, idx) {
          sampleRow.appendChild(MJ.createTileEl({ id: 9800 + idx, type: st.type, isRed: Boolean(st.isRed) }));
        });
        card.appendChild(sampleRow);
      }

      if (item.tip) {
        const tip = document.createElement("div");
        tip.className = "terms-dict-tip";
        tip.textContent = "💡 " + item.tip;
        card.appendChild(tip);
      }

      grid.appendChild(card);
    });
  }

  function nextTermQuiz() {
    const pool = MJ.TERM_QUIZ_BANK;
    const candidates = pool.filter(function (t) { return !termQuizCurrent || t.id !== termQuizCurrent.id; });
    const unmastered = candidates.filter(function (t) { return !masteredTerms.has(t.id); });
    const pickPool = unmastered.length > 0 && Math.random() < 0.7 ? unmastered : candidates;
    termQuizCurrent = pickPool[Math.floor(Math.random() * pickPool.length)];
    termQuizAnswered = false;

    const sameCat = shuffleArr(pool.filter(function (t) { return t.id !== termQuizCurrent.id && t.cat === termQuizCurrent.cat; }));
    const others = shuffleArr(pool.filter(function (t) { return t.id !== termQuizCurrent.id && t.cat !== termQuizCurrent.cat; }));
    const distractors = sameCat.slice(0, 2).concat(others).slice(0, 3);
    termQuizChoices = shuffleArr([termQuizCurrent].concat(distractors));

    renderTermQuiz();
    setTermsAssistant("termQuiz", "push", "❓ 麻雀用語クイズ！", personaReact("term_prompt", ""));
  }

  function renderTermQuiz() {
    if (!termQuizCurrent) return;
    if (el("termQuizCat")) el("termQuizCat").textContent = "カテゴリ：" + termQuizCurrent.cat;
    if (el("termQuizPrompt")) el("termQuizPrompt").textContent = termQuizCurrent.prompt;
    const sampleEl = el("termQuizSamples");
    if (sampleEl) {
      sampleEl.innerHTML = "";
      if (termQuizCurrent.sampleTiles && termQuizCurrent.sampleTiles.length > 0) {
        sampleEl.style.display = "flex";
        termQuizCurrent.sampleTiles.forEach(function (st, idx) {
          sampleEl.appendChild(MJ.createTileEl({ id: 9900 + idx, type: st.type, isRed: Boolean(st.isRed) }));
        });
      } else {
        sampleEl.style.display = "none";
      }
    }
    if (el("termQuizStat")) {
      el("termQuizStat").textContent = "連続正解：" + termQuizStreak + "　｜　正解数：" + termQuizScore + " / " + termQuizTotal;
    }

    const choicesEl = el("termQuizChoices");
    if (choicesEl) {
      choicesEl.innerHTML = "";
      termQuizChoices.forEach(function (ch) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "terms-quiz-choice is-term-btn";
        btn.dataset.termId = ch.id;
        btn.innerHTML = `<span class="tqc-main">${ch.answer}</span>`;
        btn.disabled = termQuizAnswered;
        btn.addEventListener("click", function () {
          answerTermQuiz(ch);
        });
        choicesEl.appendChild(btn);
      });
    }

    const explain = el("termQuizExplain");
    if (explain && !termQuizAnswered) {
      explain.style.display = "none";
      explain.innerHTML = "";
    }
  }

  function answerTermQuiz(chosen) {
    if (termQuizAnswered || !termQuizCurrent) return;
    termQuizAnswered = true;
    termQuizTotal++;
    const isCorrect = chosen.id === termQuizCurrent.id;

    if (isCorrect) {
      termQuizScore++;
      termQuizStreak++;
      masteredTerms.add(termQuizCurrent.id);
      saveProgress();
      updateProgressBadge();
      if (MJ.Sound) MJ.Sound.playWin();
      setTermsAssistant("termQuiz", "celebrate", "🎉 正解！" + termQuizCurrent.answer, personaReact("correct", termQuizCurrent.answer));
    } else {
      termQuizStreak = 0;
      if (MJ.Sound) MJ.Sound.playDiscard();
      setTermsAssistant("termQuiz", "warn", "💡 正解は「" + termQuizCurrent.answer + "」", personaReact("wrong", termQuizCurrent.answer));
    }

    if (el("termQuizStat")) {
      el("termQuizStat").textContent = "連続正解：" + termQuizStreak + "　｜　正解数：" + termQuizScore + " / " + termQuizTotal;
    }

    document.querySelectorAll("#termQuizChoices .terms-quiz-choice").forEach(function (btn) {
      const id = btn.dataset.termId;
      btn.disabled = true;
      if (id === termQuizCurrent.id) btn.classList.add("is-correct");
      else if (id === chosen.id && !isCorrect) btn.classList.add("is-wrong");
    });

    const explain = el("termQuizExplain");
    if (explain) {
      explain.style.display = "block";
      explain.className = "terms-quiz-explain " + (isCorrect ? "is-ok" : "is-warn");
      explain.innerHTML =
        `<strong>${termQuizCurrent.answer}</strong>（読み：${termQuizCurrent.reading}）<br>` +
        `<span>${termQuizCurrent.desc}</span><br>` +
        `<span style="color:#fde68a;">💡 ${termQuizCurrent.tip}</span>`;
    }
  }

  function switchTermSubMode(mode) {
    termViewMode = mode;
    if (el("termsDictView")) el("termsDictView").style.display = mode === "dict" ? "block" : "none";
    if (el("termsTermQuizView")) el("termsTermQuizView").style.display = mode === "quiz" ? "block" : "none";
    document.querySelectorAll("#termsSubToggle .terms-sub-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.sub === mode);
    });
    if (mode === "dict") {
      renderTermsDict();
    } else {
      const av = el("termQuizAvatarWrap");
      if (av && MJ.AssistantAvatar) MJ.AssistantAvatar.renderInto(av, "push", MJ.AssistantAvatar.getProfile());
      nextTermQuiz();
    }
  }

  // ========================================================================
  // タブ切替・モーダル開閉・イベント登録
  // ========================================================================
  function switchTab(tabName) {
    currentTab = tabName;
    if (el("termsTilesPane")) el("termsTilesPane").style.display = tabName === "tiles" ? "block" : "none";
    if (el("termsTileQuizPane")) el("termsTileQuizPane").style.display = tabName === "tile_quiz" ? "block" : "none";
    if (el("termsGlossaryPane")) el("termsGlossaryPane").style.display = tabName === "terms" ? "block" : "none";

    document.querySelectorAll("#termsModeTabs .dojo-tab-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.tab === tabName);
    });

    if (tabName === "tiles") {
      renderTilesChart();
    } else if (tabName === "tile_quiz") {
      const av = el("tileQuizAvatarWrap");
      if (av && MJ.AssistantAvatar) MJ.AssistantAvatar.renderInto(av, "push", MJ.AssistantAvatar.getProfile());
      nextTileQuiz();
    } else if (tabName === "terms") {
      switchTermSubMode(termViewMode);
    }
  }

  function openTerms(initialTab) {
    const modal = el("termsModal");
    if (!modal) return;
    updateProgressBadge();
    switchTab(initialTab || "tiles");
    modal.classList.add("is-open");
  }

  function closeTerms() {
    const modal = el("termsModal");
    if (modal) modal.classList.remove("is-open");
  }

  function bindEvents() {
    ["btnOpenTermsSetup", "btnOpenTermsHud"].forEach(function (id) {
      const b = el(id);
      if (b) b.addEventListener("click", function () { openTerms("tiles"); });
    });
    if (el("btnCloseTerms")) el("btnCloseTerms").addEventListener("click", closeTerms);

    document.querySelectorAll("#termsModeTabs .dojo-tab-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchTab(b.dataset.tab); });
    });

    // 牌クイズ グループ切替＆次の問題
    document.querySelectorAll("#tileQuizGroupBar .dojo-filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        tileQuizGroup = b.dataset.group;
        document.querySelectorAll("#tileQuizGroupBar .dojo-filter-chip").forEach(function (x) {
          x.classList.toggle("is-active", x.dataset.group === tileQuizGroup);
        });
        nextTileQuiz();
      });
    });
    if (el("btnTileQuizNext")) el("btnTileQuizNext").addEventListener("click", nextTileQuiz);

    // 用語辞典・用語クイズ サブ切替＆カテゴリ・検索
    document.querySelectorAll("#termsSubToggle .terms-sub-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchTermSubMode(b.dataset.sub); });
    });
    document.querySelectorAll("#termsCatBar .dojo-filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        termCatFilter = b.dataset.cat;
        document.querySelectorAll("#termsCatBar .dojo-filter-chip").forEach(function (x) {
          x.classList.toggle("is-active", x.dataset.cat === termCatFilter);
        });
        renderTermsDict();
      });
    });
    const searchInput = el("termsSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        termSearchQuery = searchInput.value || "";
        renderTermsDict();
      });
    }
    if (el("btnTermQuizNext")) el("btnTermQuizNext").addEventListener("click", nextTermQuiz);
  }

  MJ.TermsDojo = {
    open: openTerms,
    close: closeTerms,
    switchTab: switchTab,
    switchTermSubMode: switchTermSubMode,
    nextTileQuiz: nextTileQuiz,
    nextTermQuiz: nextTermQuiz,
    getCurrentTileQuiz: function () { return tileQuizCurrent; },
    getCurrentTermQuiz: function () { return termQuizCurrent; }
  };

  window.addEventListener("DOMContentLoaded", bindEvents);
})();
