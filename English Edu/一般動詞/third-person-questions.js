// 三人称単数現在形トレーニング 問題データ（Level 1〜5・各20問・全100問）
// choices[0] が正答（出題時に毎回シャッフルするか、2択・固定順オプションで提示する）

window.THIRD_PERSON_QUESTIONS = [
  /* =========================================================
   * Level 1：人称の仕分け（1人称・2人称・3人称）20問
   * ========================================================= */
  {
    id: "tp1_01", level: 1,
    target: "I", jp: "私は",
    ruleTag: "基本の1人称",
    choices: ["1人称（自分・私たち）", "2人称（相手）", "3人称（それ以外）"], fixedOrder: true,
    hint: "話している「自分自身」のことを指しています。",
    explanation: "「I（私）」は話している本人を表すので、1人称です。"
  },
  {
    id: "tp1_02", level: 1,
    target: "you", jp: "あなたは",
    ruleTag: "基本の2人称",
    choices: ["2人称（相手）", "1人称（自分・私たち）", "3人称（それ以外）"], fixedOrder: true,
    hint: "目の前で話しかけている「相手」を指しています。",
    explanation: "「you（あなた）」は話しかけている相手を表すので、2人称です。"
  },
  {
    id: "tp1_03", level: 1,
    target: "we", jp: "私たちは",
    ruleTag: "1人称（複数）",
    choices: ["1人称（自分・私たち）", "2人称（相手）", "3人称（それ以外）"], fixedOrder: true,
    hint: "「私」が仲間に入っているグループは 1人称 です。",
    explanation: "「we（私たち）」は自分を含んだ集まりなので、1人称（複数）になります。"
  },
  {
    id: "tp1_04", level: 1,
    target: "Ken", jp: "ケンは",
    ruleTag: "人の名前",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「私（I）」でも「あなた（you）」でもない人の名前です。",
    explanation: "自分（1人称）でも相手（2人称）でもない話題の人物「Ken」は 3人称です。"
  },
  {
    id: "tp1_05", level: 1,
    target: "my mother", jp: "私の母は",
    ruleTag: "ひっかけ注意",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「my（私の）」がついていますが、話している本人（私）ではなく「母」のことです。",
    explanation: "「my」がついても主役は「母」なので、I でも you でもない 3人称になります。"
  },
  {
    id: "tp1_06", level: 1,
    target: "my friend", jp: "私の友達は",
    ruleTag: "ひっかけ注意",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「私の」がついていますが、話題になっているのは「友達」です。",
    explanation: "「my friend」は自分でも相手でもない第3者のことなので、3人称です。"
  },
  {
    id: "tp1_07", level: 1,
    target: "your brother", jp: "あなたの兄（弟）は",
    ruleTag: "ひっかけ注意",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「your（あなたの）」がついていますが、目の前の「あなた」本人ではありません。",
    explanation: "「あなたの兄」は会話の相手本人ではないため、3人称になります。"
  },
  {
    id: "tp1_08", level: 1,
    target: "she", jp: "彼女は",
    ruleTag: "代名詞",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "自分でも相手でもない「あの女性」を指す言葉です。",
    explanation: "「she（彼女）」は話題の女性を指す 3人称の代名詞です。"
  },
  {
    id: "tp1_09", level: 1,
    target: "he", jp: "彼は",
    ruleTag: "代名詞",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "自分でも相手でもない「あの男性」を指す言葉です。",
    explanation: "「he（彼）」は話題の男性を指す 3人称の代名詞です。"
  },
  {
    id: "tp1_10", level: 1,
    target: "they", jp: "彼らは・それらは",
    ruleTag: "代名詞（複数）",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「私」も「あなた」も入っていない「あの人たち／それら」です。",
    explanation: "「they」は自分・相手以外の複数の人やモノを指す 3人称です。"
  },
  {
    id: "tp1_11", level: 1,
    target: "this dog", jp: "この犬は",
    ruleTag: "動物",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "動物やモノも、自分・相手以外なので同じグループに入ります。",
    explanation: "人やモノ・動物は「私・あなた」以外すべて 3人称になります。"
  },
  {
    id: "tp1_12", level: 1,
    target: "Tokyo", jp: "東京は",
    ruleTag: "地名・場所",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "都市の名前や場所も「話題に出てくるモノ・コト」です。",
    explanation: "地名「Tokyo」も、自分や相手以外の話題なので 3人称です。"
  },
  {
    id: "tp1_13", level: 1,
    target: "Ken and I", jp: "ケンと私は",
    ruleTag: "「〜と私」",
    choices: ["1人称（自分・私たち）", "2人称（相手）", "3人称（それ以外）"], fixedOrder: true,
    hint: "「Ken」がいても、「私（I）」がメンバーに入っていれば「私たち（we）」になります。",
    explanation: "「Ken and I ＝ 私たち（we）」なので、1人称になります。"
  },
  {
    id: "tp1_14", level: 1,
    target: "you and Yumi", jp: "あなたとユミは",
    ruleTag: "「あなたと〜」",
    choices: ["2人称（相手）", "1人称（自分・私たち）", "3人称（それ以外）"], fixedOrder: true,
    hint: "「私」は入っていませんが、話しかけている「あなた（you）」が入っています。",
    explanation: "「you and Yumi ＝ あなたたち（you）」なので、2人称（複数）です。"
  },
  {
    id: "tp1_15", level: 1,
    target: "our teacher", jp: "私たちの先生は",
    ruleTag: "ひっかけ注意",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「our（私たちの）」がついていますが、主語の中心は「先生」です。",
    explanation: "「our teacher」は「先生」1人のこと（彼または彼女）なので、3人称です。"
  },
  {
    id: "tp1_16", level: 1,
    target: "these books", jp: "これらの本は",
    ruleTag: "モノ（複数）",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「本」はモノなので、自分でも相手でもありません。",
    explanation: "複数のモノ「these books」は 3人称（複数）です。"
  },
  {
    id: "tp1_17", level: 1,
    target: "music", jp: "音楽は",
    ruleTag: "コト・数えない名詞",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「音楽」も話題にのぼるモノ・コトの1つです。",
    explanation: "抽象的なコト「music」も I / you 以外なので 3人称になります。"
  },
  {
    id: "tp1_18", level: 1,
    target: "Ms. Sato", jp: "佐藤先生は",
    ruleTag: "人の名前",
    choices: ["3人称（それ以外）", "1人称（自分・私たち）", "2人称（相手）"], fixedOrder: true,
    hint: "「私」でも「あなた」でもない第3者の名前です。",
    explanation: "先生の名前「Ms. Sato」は自分・相手以外の人物なので 3人称です。"
  },
  {
    id: "tp1_19", level: 1,
    target: "you guys", jp: "きみたちは（あなたがたは）",
    ruleTag: "2人称（複数）",
    choices: ["2人称（相手）", "1人称（自分・私たち）", "3人称（それ以外）"], fixedOrder: true,
    hint: "目の前の相手たち「きみたち（＝複数の you）」に話しかけています。",
    explanation: "相手が複数人であっても、目の前の相手「you」なので 2人称です。"
  },
  {
    id: "tp1_20", level: 1,
    target: "my sister and I", jp: "私の妹と私は",
    ruleTag: "「〜と私」",
    choices: ["1人称（自分・私たち）", "2人称（相手）", "3人称（それ以外）"], fixedOrder: true,
    hint: "最後についている「and I（と私）」を見落とさないようにしましょう。",
    explanation: "「私」が含まれているため「私たち（we）」と同じになり、1人称です。"
  },

  /* =========================================================
   * Level 2：代名詞への置きかえ（he / she / it / they / we）20問
   * ========================================================= */
  {
    id: "tp2_01", level: 2,
    target: "Ken", jp: "ケンは",
    ruleTag: "男性1人 → ？",
    choices: ["he（彼）", "she（彼女）", "it（それ）", "they（彼ら）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "男性1人の名前です。",
    explanation: "ケンは1人の男性なので「he」に置きかえられます（3人称単数！）。"
  },
  {
    id: "tp2_02", level: 2,
    target: "Yumi", jp: "ユミは",
    ruleTag: "女性1人 → ？",
    choices: ["she（彼女）", "he（彼）", "it（それ）", "they（彼女ら）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "女性1人の名前です。",
    explanation: "ユミは1人の女性なので「she」に置きかえられます（3人称単数！）。"
  },
  {
    id: "tp2_03", level: 2,
    target: "my father", jp: "私の父は",
    ruleTag: "男性1人 → ？",
    choices: ["he（彼）", "she（彼女）", "it（それ）", "we（私たち）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "「my」がついても主役は「お父さん（1人の男性）」です。",
    explanation: "「私の父」は1人の男性なので「he」に直せます（3人称単数！）。"
  },
  {
    id: "tp2_04", level: 2,
    target: "this old clock", jp: "この古い時計は",
    ruleTag: "モノ1つ → ？",
    choices: ["it（それ）", "he（彼）", "she（彼女）", "they（それら）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "時計が1つだけです。",
    explanation: "1つのモノなので「it」に置きかえられます（3人称単数！）。"
  },
  {
    id: "tp2_05", level: 2,
    target: "Ken and Yumi", jp: "ケンとユミは",
    ruleTag: "2人以上 → ？",
    choices: ["they（彼ら）", "he（彼）", "she（彼女）", "we（私たち）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "2人いるので単数ではなく複数になります。",
    explanation: "ケンとユミの「2人」なので「they（彼ら）」になります（複数なので3単現の s は不要！）。"
  },
  {
    id: "tp2_06", level: 2,
    target: "my two dogs", jp: "私の2匹の犬は",
    ruleTag: "動物2匹以上 → ？",
    choices: ["they（それら）", "it（それ）", "he（彼）", "we（私たち）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "「dogs」と語尾に s がついて2匹以上になっています。",
    explanation: "動物やモノでも2つ以上の複数なら「they」に直します（3単現になりません！）。"
  },
  {
    id: "tp2_07", level: 2,
    target: "your younger sister", jp: "あなたの妹は",
    ruleTag: "女性1人 → ？",
    choices: ["she（彼女）", "he（彼）", "it（それ）", "they（彼女ら）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "妹1人のことを指しています。",
    explanation: "1人の女性なので「she」に置きかえられます（3人称単数！）。"
  },
  {
    id: "tp2_08", level: 2,
    target: "these apples", jp: "これらのリンゴは",
    ruleTag: "モノ複数 → ？",
    choices: ["they（それら）", "it（それ）", "he（彼）", "she（彼女）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "these（これら）や apples（複数形）に注目しましょう。",
    explanation: "複数のモノなので「they（それら）」に直せます（複数なので s は不要！）。"
  },
  {
    id: "tp2_09", level: 2,
    target: "a cute cat", jp: "1匹のかわいい猫は",
    ruleTag: "動物1匹 → ？",
    choices: ["it（それ）", "they（それら）", "we（私たち）", "she（彼女）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "「a」がついているので1匹だけの動物です。",
    explanation: "1匹の動物は（性別を特定しないとき）基本「it」に置きかえます（3人称単数！）。"
  },
  {
    id: "tp2_10", level: 2,
    target: "Ken and I", jp: "ケンと私は",
    ruleTag: "「〜と私」 → ？",
    choices: ["we（私たち）", "they（彼ら）", "he（彼）", "it（それ）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "「私（I）」が入っていると「彼ら」ではなく「私たち」になります。",
    explanation: "自分が含まれている2人以上なので「we（私たち）」になります（1人称複数！）。"
  },
  {
    id: "tp2_11", level: 2,
    target: "Mr. Smith", jp: "スミス先生（男性）は",
    ruleTag: "男性1人 → ？",
    choices: ["he（彼）", "she（彼女）", "it（それ）", "they（彼ら）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "Mr. は男性に対する敬称です。",
    explanation: "Mr. Smith は1人の男性なので「he」に直せます（3人称単数！）。"
  },
  {
    id: "tp2_12", level: 2,
    target: "Ms. Tanaka", jp: "田中先生（女性）は",
    ruleTag: "女性1人 → ？",
    choices: ["she（彼女）", "he（彼）", "it（それ）", "they（彼女ら）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "Ms. は女性に対する敬称です。",
    explanation: "Ms. Tanaka は1人の女性なので「she」に直せます（3人称単数！）。"
  },
  {
    id: "tp2_13", level: 2,
    target: "Mt. Fuji", jp: "富士山は",
    ruleTag: "1つの山 → ？",
    choices: ["it（それ）", "they（それら）", "he（彼）", "we（私たち）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "富士山は世界に1つの山（モノ）です。",
    explanation: "1つの場所・モノなので「it」に置きかえられます（3人称単数！）。"
  },
  {
    id: "tp2_14", level: 2,
    target: "my parents", jp: "私の両親（父母）は",
    ruleTag: "両親＝2人 → ？",
    choices: ["they（彼ら）", "he（彼）", "she（彼女）", "it（それ）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "parents の最後に s がついており、父と母の2人を指します。",
    explanation: "両親は2人なので「they（彼ら）」になります（複数なので3単現ではありません）。"
  },
  {
    id: "tp2_15", level: 2,
    target: "water", jp: "水は",
    ruleTag: "数えられない名詞 → ？",
    choices: ["it（それ）", "they（それら）", "we（私たち）", "he（彼）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "水や音楽など「数えられない名詞」はいつも1つ（単数）扱いです。",
    explanation: "数えられない名詞は単数扱いなので「it」に直せます（3人称単数！）。"
  },
  {
    id: "tp2_16", level: 2,
    target: "the students in my class", jp: "私のクラスの生徒たちは",
    ruleTag: "長い主語（複数） → ？",
    choices: ["they（彼ら）", "he（彼）", "it（それ）", "we（私たち）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "主語の中心は「students（生徒たち）」と複数形です。",
    explanation: "中心となる名詞が students（複数）なので「they」に置きかえます。"
  },
  {
    id: "tp2_17", level: 2,
    target: "the boy running over there", jp: "あそこを走っている少年は",
    ruleTag: "長い主語（単数） → ？",
    choices: ["he（彼）", "they（彼ら）", "she（彼女）", "it（それ）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "長いですが、中心は「the boy（1人の男の子）」です。",
    explanation: "どれほど長くなっても中心が1人の男の子なので「he」に直せます（3人称単数！）。"
  },
  {
    id: "tp2_18", level: 2,
    target: "Japanese food", jp: "日本食は",
    ruleTag: "食べ物（数えない） → ？",
    choices: ["it（それ）", "they（それら）", "he（彼）", "she（彼女）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "food（食べ物全体）は数えない単数扱いの名詞です。",
    explanation: "Japanese food は「it」に置きかえられます（3人称単数！）。"
  },
  {
    id: "tp2_19", level: 2,
    target: "Tom and his brother", jp: "トムと彼の弟は",
    ruleTag: "2人 → ？",
    choices: ["they（彼ら）", "he（彼）", "it（それ）", "we（私たち）"], fixedOrder: true,
    isThirdSingular: false,
    hint: "トム1人だけでなく「と彼の弟」の2人組です。",
    explanation: "2人なので「they（彼ら）」になります（複数扱い）。"
  },
  {
    id: "tp2_20", level: 2,
    target: "this English dictionary", jp: "この英語の辞書は",
    ruleTag: "1冊の本 → ？",
    choices: ["it（それ）", "they（それら）", "she（彼女）", "he（彼）"], fixedOrder: true,
    isThirdSingular: true,
    hint: "this（この）＋ 単数の辞書 1冊です。",
    explanation: "1つのモノなので「it」に置きかえられます（3人称単数！）。"
  },

  /* =========================================================
   * Level 3：「動詞に s をつける？ つけない？」○×判定 20問
   * ========================================================= */
  {
    id: "tp3_01", level: 3,
    subject: "She", tense: "", afterVerb: "tennis every day.",
    baseVerb: "play", jp: "彼女は毎日テニスをします。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "主語が「She（彼女）」1人で、現在の習慣を表す文です。",
    explanation: "主語が「She（3人称単数）」で現在形なので、動詞に s をつけます（plays）。"
  },
  {
    id: "tp3_02", level: 3,
    subject: "I", tense: "", afterVerb: "music very much.",
    baseVerb: "like", jp: "私は音楽がとても好きです。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "主語が「I（1人称）」のときはどうだったでしょうか？",
    explanation: "主語「I」は 1人称なので、動詞に s はつけません（like のまま）。"
  },
  {
    id: "tp3_03", level: 3,
    subject: "You", tense: "", afterVerb: "English very well.",
    baseVerb: "speak", jp: "あなたはとても上手に英語を話します。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "主語は「You（2人称）」です。",
    explanation: "主語「You」は 2人称なので、動詞に s はつけません（speak のまま）。"
  },
  {
    id: "tp3_04", level: 3,
    subject: "Ken", tense: "", afterVerb: "to school by bike.",
    baseVerb: "go", jp: "ケンは自転車で学校へ行きます。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「Ken」は代名詞にすると「he（1人）」になります。",
    explanation: "「Ken（＝he）」は 3人称単数・現在形なので、語尾に es がつきます（goes）。"
  },
  {
    id: "tp3_05", level: 3,
    subject: "Ken and Tom", tense: "", afterVerb: "soccer after school.",
    baseVerb: "play", jp: "ケンとトムは放課後にサッカーをします。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "「ケンとトム」は何人いますか？（＝ they）",
    explanation: "2人以上（they）は「複数」なので、動詞に s はつけません（play のまま）。"
  },
  {
    id: "tp3_06", level: 3,
    subject: "My mother", tense: "", afterVerb: "dinner every evening.",
    baseVerb: "cook", jp: "私の母は毎晩夕食を作ります。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「My mother」は「she（1人）」に直せます。",
    explanation: "「My mother（＝she）」は 3人称単数・現在形なので、s をつけます（cooks）。"
  },
  {
    id: "tp3_07", level: 3,
    subject: "The students", tense: "", afterVerb: "hard in the library.",
    baseVerb: "study", jp: "その生徒たちは図書館で熱心に勉強します。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "「students」の最後に s がついて複数人になっています。",
    explanation: "複数名詞「The students（＝they）」なので、動詞に s はつけません（study のまま）。"
  },
  {
    id: "tp3_08", level: 3,
    subject: "This bus", tense: "", afterVerb: "at Kyoto Station.",
    baseVerb: "stop", jp: "このバスは京都駅に停まります。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「This bus」は1台のモノ（＝ it）です。",
    explanation: "「This bus（＝it）」は 3人称単数・現在形なので、s をつけます（stops）。"
  },
  {
    id: "tp3_09", level: 3,
    subject: "He", tense: "yesterday", afterVerb: "tennis with his brother.",
    baseVerb: "play", jp: "彼は昨日、兄とテニスをしました。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "「yesterday（昨日）」というオレンジ色の目印に注目！現在の話でしょうか？",
    explanation: "主語は He ですが、「昨日」という【過去】の文なので 3単現の s はつけません（過去形 played になります）。"
  },
  {
    id: "tp3_10", level: 3,
    subject: "She", tense: "can", afterVerb: "very fast.",
    baseVerb: "swim", jp: "彼女はとても速く泳ぐことができます。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "動詞の前に助動詞「can（〜できる）」があることに注目！",
    explanation: "主語は She でも、助動詞 can / will がある文では動詞は必ず原形（swim）にします。"
  },
  {
    id: "tp3_11", level: 3,
    subject: "Yumi", tense: "", afterVerb: "two cute cats.",
    baseVerb: "have", jp: "ユミはかわいい猫を2匹飼っています。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「Yumi」は1人の女性（＝ she）で、現在の話です。",
    explanation: "「Yumi（＝she）」が主語の現在形なので変化します（have → has になります）。"
  },
  {
    id: "tp3_12", level: 3,
    subject: "We", tense: "", afterVerb: "Japanese songs together.",
    baseVerb: "sing", jp: "私たちは一緒に日本の歌を歌います。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "「We（私たち）」は 1人称の複数です。",
    explanation: "「We」は 1人称複数なので、s はつけません（sing のまま）。"
  },
  {
    id: "tp3_13", level: 3,
    subject: "That bird", tense: "", afterVerb: "high in the sky.",
    baseVerb: "fly", jp: "あの鳥は空高く飛びます。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「That bird」は1羽の鳥（＝ it）です。",
    explanation: "「That bird（＝it）」は 3人称単数・現在形なので変化します（fly → flies）。"
  },
  {
    id: "tp3_14", level: 3,
    subject: "My sister and I", tense: "", afterVerb: "to the park on Sundays.",
    baseVerb: "walk", jp: "私の妹と私は日曜日に公園へ歩きます。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "「My sister and I ＝ 私たち（we）」になります。",
    explanation: "「私」が入って複数（we）になるため、s はつけません（walk のまま）。"
  },
  {
    id: "tp3_15", level: 3,
    subject: "Mr. Yamada", tense: "", afterVerb: "math at this school.",
    baseVerb: "teach", jp: "山田先生はこの学校で数学を教えています。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「Mr. Yamada」は1人の先生（＝ he）です。",
    explanation: "3人称単数・現在形なので、語尾に es がつきます（teaches）。"
  },
  {
    id: "tp3_16", level: 3,
    subject: "Ken", tense: "will", afterVerb: "his grandparents next week.",
    baseVerb: "visit", jp: "ケンは来週、祖父母を訪ねる予定です。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "未来を表す助動詞「will」があることに注目！",
    explanation: "助動詞 will の後ろは主語が Ken でも必ず動詞の原形（visit）にします。"
  },
  {
    id: "tp3_17", level: 3,
    subject: "Hot water", tense: "", afterVerb: "hands very easily.",
    baseVerb: "warm", jp: "お湯は手をとても簡単に温めます。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "「Hot water」は数えられない名詞（＝ it）です。",
    explanation: "数えられない名詞は単数（it）扱いなので、現在形では s をつけます（warms）。"
  },
  {
    id: "tp3_18", level: 3,
    subject: "They", tense: "", afterVerb: "a lot of fruit after lunch.",
    baseVerb: "eat", jp: "彼らは昼食のあとにたくさんの果物を食べます。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "主語が「They（彼ら＝複数）」です。",
    explanation: "「They」は複数なので、動詞に s はつけません（eat のまま）。"
  },
  {
    id: "tp3_19", level: 3,
    subject: "The boy over there", tense: "", afterVerb: "comics very well.",
    baseVerb: "draw", jp: "あそこにいる男の子は漫画をとても上手に描きます。",
    choices: ["◯ s をつける（3人称・単数・現在）", "× つけない（そのまま）"], fixedOrder: true,
    hint: "長くても主語の中心は「The boy（1人＝ he）」です。",
    explanation: "「The boy over there」は 3人称単数（he）なので、現在形では s をつけます（draws）。"
  },
  {
    id: "tp3_20", level: 3,
    subject: "My brother", tense: "last night", afterVerb: "for the science test.",
    baseVerb: "study", jp: "私の兄は昨夜、理科のテストの勉強をしました。",
    choices: ["× つけない（そのまま）", "◯ s をつける（3人称・単数・現在）"], fixedOrder: true,
    hint: "「last night（昨夜）」という過去を表す目印があります。",
    explanation: "主語は My brother ですが過去の文なので 3単現にはならず、過去形 studied になります。"
  },

  /* =========================================================
   * Level 4：動詞の語尾変化＆穴埋め 20問
   * ========================================================= */
  {
    id: "tp4_01", level: 4,
    sentence: "[S]Ken[/S] ___ the guitar every afternoon.",
    jp: "ケンは毎日午後ギターを弾きます。",
    ruleTag: "基本（＋s）",
    choices: ["plays", "plaies", "play"],
    hint: "play の語尾は「母音(a)＋y」なので、そのまま s をつけるだけです！",
    explanation: "「母音（a, i, u, e, o）＋ y」で終わる語は、y を i に変えずそのまま s をつけます（plays）。"
  },
  {
    id: "tp4_02", level: 4,
    sentence: "[S]She[/S] ___ English very hard every day.",
    jp: "彼女は毎日とても熱心に英語を勉強します。",
    ruleTag: "子音＋y → ies",
    choices: ["studies", "studys", "study"],
    hint: "study の語尾は「子音(d)＋y」です。y をどう変えるか確認しよう。",
    explanation: "「子音字＋y」で終わる動詞は、y を i に変えて es をつけます（study → studies）。"
  },
  {
    id: "tp4_03", level: 4,
    sentence: "[S]My father[/S] ___ to work by train.",
    jp: "私の父は電車で仕事に行きます。",
    ruleTag: "o で終わる → ＋es",
    choices: ["goes", "gos", "go"],
    hint: "go は「o」で終わる動詞です。",
    explanation: "「s, o, ch, sh, x」で終わる動詞には es をつけます（go → goes）。"
  },
  {
    id: "tp4_04", level: 4,
    sentence: "[S]Yumi[/S] ___ TV after dinner.",
    jp: "ユミは夕食のあとにテレビを見ます。",
    ruleTag: "ch で終わる → ＋es",
    choices: ["watches", "watchs", "watch"],
    hint: "watch の語尾は「ch」です。",
    explanation: "「ch」で終わる動詞は、発音しやすくするため es をつけます（watches）。"
  },
  {
    id: "tp4_05", level: 4,
    sentence: "[S]He[/S] ___ a cute white dog.",
    jp: "彼はかわいい白い犬を飼っています。",
    ruleTag: "特別な形（have）",
    choices: ["has", "haves", "have"],
    hint: "have は「haves」ではなく特別な形になります！",
    explanation: "have の 3人称単数現在形は不規則で「has」になります。"
  },
  {
    id: "tp4_06", level: 4,
    sentence: "[S]Ms. Sato[/S] ___ us science at school.",
    jp: "佐藤先生は学校で私たちに理科を教えてくれます。",
    ruleTag: "ch で終わる → ＋es",
    choices: ["teaches", "teachs", "teach"],
    hint: "teach の最後も「ch」で終わっています。",
    explanation: "「ch」で終わるので es をつけて「teaches」にします。"
  },
  {
    id: "tp4_07", level: 4,
    sentence: "[S]Tom[/S] ___ his hands before lunch.",
    jp: "トムは昼食の前に手を洗います。",
    ruleTag: "sh で終わる → ＋es",
    choices: ["washes", "washs", "wash"],
    hint: "wash の語尾は「sh」です。",
    explanation: "「sh」で終わる動詞にも es をつけます（washes）。"
  },
  {
    id: "tp4_08", level: 4,
    sentence: "[S]This airplane[/S] ___ to London every Friday.",
    jp: "この飛行機は毎週金曜日にロンドンへ飛びます。",
    ruleTag: "子音＋y → ies",
    choices: ["flies", "flys", "fly"],
    hint: "fly は「子音(l)＋y」で終わる動詞です。",
    explanation: "「子音字＋y」なので、y を i に変えて es をつけます（fly → flies）。"
  },
  {
    id: "tp4_09", level: 4,
    sentence: "[S]Ken and Yumi[/S] ___ soccer together on Saturdays.",
    jp: "ケンとユミは土曜日に一緒にサッカーをします。",
    ruleTag: "主語チェック（複数）",
    choices: ["play", "plays", "plaies"],
    hint: "主語をよく見てください。「ケンとユミ」と2人いますよ！",
    explanation: "主語が複数（they 扱い）なので、動詞に s はつけず原形のまま「play」にします。"
  },
  {
    id: "tp4_10", level: 4,
    sentence: "[S]She[/S] ___ her homework right after school.",
    jp: "彼女は放課後すぐに宿題をします。",
    ruleTag: "o で終わる → ＋es",
    choices: ["does", "dos", "do"],
    hint: "一般動詞の do も「o」で終わる動詞です。",
    explanation: "do は「o」で終わるので es をつけて「does」になります（発音はダズ）。"
  },
  {
    id: "tp4_11", level: 4,
    sentence: "[S]My uncle[/S] ___ old bicycles very well.",
    jp: "私のおじは古い自転車をとても上手に修理します。",
    ruleTag: "x で終わる → ＋es",
    choices: ["fixes", "fixs", "fix"],
    hint: "fix の語尾は「x」です。",
    explanation: "「s, o, ch, sh, x」で終わる動詞には es をつけるため、「fixes」になります。"
  },
  {
    id: "tp4_12", level: 4,
    sentence: "[S]He[/S] ___ to solve the difficult math problem.",
    jp: "彼はその難しい数学の問題を解こうとします。",
    ruleTag: "子音＋y → ies",
    choices: ["tries", "trys", "try"],
    hint: "try の語尾は「子音(r)＋y」です。",
    explanation: "「子音字＋y」なので y を i に変えて es をつけます（try → tries）。"
  },
  {
    id: "tp4_13", level: 4,
    sentence: "[S]Our teacher[/S] ___ reading mystery novels.",
    jp: "私たちの先生は推理小説を読むことを楽しみます。",
    ruleTag: "母音＋y → ＋s",
    choices: ["enjoys", "enjoies", "enjoy"],
    hint: "enjoy の語尾は「母音(o)＋y」です。",
    explanation: "「母音＋y」のときは y を変えず、そのまま s をつけるだけです（enjoys）。"
  },
  {
    id: "tp4_14", level: 4,
    sentence: "[S]That little baby[/S] ___ loudly every night.",
    jp: "あの小さな赤ちゃんは毎晩大きな声で泣きます。",
    ruleTag: "子音＋y → ies",
    choices: ["cries", "crys", "cry"],
    hint: "cry は「子音(r)＋y」で終わっています。",
    explanation: "「子音字＋y」なので y を i に変えて es をつけます（cry → cries）。"
  },
  {
    id: "tp4_15", level: 4,
    sentence: "[S]My brother[/S] ___ five kilometers every morning.",
    jp: "私の兄は毎朝5キロ走ります。",
    ruleTag: "基本（＋s）",
    choices: ["runs", "runes", "run"],
    hint: "普通の動詞なので、そのまま s をつけます。",
    explanation: "特別な語尾ではないのでそのまま s をつけて「runs」にします。"
  },
  {
    id: "tp4_16", level: 4,
    sentence: "[S]The cat[/S] ___ two mice in the garden.",
    jp: "その猫は庭で2匹のネズミを捕まえます。",
    ruleTag: "ch で終わる → ＋es",
    choices: ["catches", "catchs", "catch"],
    hint: "catch の最後も「ch」で終わっています。",
    explanation: "「ch」で終わるため es をつけて「catches」にします。"
  },
  {
    id: "tp4_17", level: 4,
    sentence: "[S]We[/S] ___ many good books in the school library.",
    jp: "私たちは学校の図書館でたくさんの良い本を持っています（見つけます）。",
    ruleTag: "主語チェック（We）",
    choices: ["have", "has", "haves"],
    hint: "主語は「We（私たち）」＝ 1人称複数です！",
    explanation: "主語が We のときは 3人称単数ではないので「have」のまま使います。"
  },
  {
    id: "tp4_18", level: 4,
    sentence: "[S]Mika[/S] ___ fresh fruit at this shop every week.",
    jp: "ミカは毎週この店で新鮮な果物を買います。",
    ruleTag: "母音＋y → ＋s",
    choices: ["buys", "buies", "buy"],
    hint: "buy の語尾は「母音(u)＋y」です。",
    explanation: "「母音＋y」で終わるため、y を i に変えずそのまま s をつけます（buys）。"
  },
  {
    id: "tp4_19", level: 4,
    sentence: "[S]The train[/S] ___ Kyoto Station at eight.",
    jp: "その電車は8時に京都駅を出発します。",
    ruleTag: "基本（＋s）",
    choices: ["leaves", "leavs", "leave"],
    hint: "e で終わる通常の動詞なので、そのまま s をつけるだけです。",
    explanation: "The train（＝it）が主語の現在形なので、そのまま s をつけて「leaves」にします。"
  },
  {
    id: "tp4_20", level: 4,
    sentence: "[S]Ken's sister[/S] ___ a long letter to her friend.",
    jp: "ケンの妹は友達に長い手紙を書きます。",
    ruleTag: "基本（＋s）",
    choices: ["writes", "writs", "write"],
    hint: "「Ken's sister」は 1人の女性（＝ she）です。",
    explanation: "3人称単数・現在形なので、そのまま s をつけて「writes」にします。"
  },

  /* =========================================================
   * Level 5：疑問文・否定文（does / doesn't の「s 吸い取り」）20問
   * ========================================================= */
  {
    id: "tp5_01", level: 5,
    sentence: "___ [S]Ken[/S] play tennis after school?",
    jp: "ケンは放課後にテニスをしますか。",
    ruleTag: "疑問文（Do / Does）",
    choices: ["Does", "Do", "Is"],
    hint: "主語は Ken（3人称単数）で、一般動詞 play の疑問文です。",
    explanation: "主語が 3人称単数（Ken）の一般動詞の疑問文は、文頭に「Does」を置きます。"
  },
  {
    id: "tp5_02", level: 5,
    sentence: "[T]Does[/T] [S]she[/S] ___ coffee in the morning?",
    jp: "彼女は朝コーヒーを飲みますか。",
    ruleTag: "s 吸い取り（原形に戻す！）",
    choices: ["drink", "drinks", "drinking"],
    hint: "文頭の「Does」がすでに s を吸い取ってくれています！",
    explanation: "Does を使った疑問文では、動詞は必ず s をとった元の形（原形：drink）に戻ります。"
  },
  {
    id: "tp5_03", level: 5,
    sentence: "[S]He[/S] ___ watch TV very much.",
    jp: "彼はあまりテレビを見ません。",
    ruleTag: "否定文（don't / doesn't）",
    choices: ["doesn't", "don't", "isn't"],
    hint: "主語が He（3人称単数）で、後ろに一般動詞 watch があります。",
    explanation: "3人称単数の一般動詞を否定にするときは、動詞の前に「doesn't（does not）」を置きます。"
  },
  {
    id: "tp5_04", level: 5,
    sentence: "[S]My brother[/S] [T]doesn't[/T] ___ early on Sundays.",
    jp: "私の兄は日曜日には早く起きません。",
    ruleTag: "s 吸い取り（原形に戻す！）",
    choices: ["get up", "gets up", "got up"],
    hint: "前の「doesn't」が s を吸い取っているので、後ろの動詞は原形にします。",
    explanation: "doesn't の後ろは 3単現の s をつけず、原形の「get up」にします。"
  },
  {
    id: "tp5_05", level: 5,
    sentence: "___ [S]they[/S] study Japanese at school?",
    jp: "彼らは学校で日本語を勉強しますか。",
    ruleTag: "疑問文（複数主語）",
    choices: ["Do", "Does", "Are"],
    hint: "主語は「they（彼ら＝複数）」なので Does ではありません。",
    explanation: "主語が複数（they）なので、疑問文の文頭は「Do」を使います。"
  },
  {
    id: "tp5_06", level: 5,
    sentence: "[T]Does[/T] [S]Ken[/S] ___ a smartphone?",
    jp: "ケンはスマートフォンを持っていますか。",
    ruleTag: "have の疑問文",
    choices: ["have", "has", "haves"],
    hint: "元の肯定文では「has」でしたが、文頭に「Does」が出るとどうなりますか？",
    explanation: "Does が s を吸い取るので、has も元の形（原形）の「have」に戻ります！"
  },
  {
    id: "tp5_07", level: 5,
    sentence: "[S]She[/S] [T]doesn't[/T] ___ any pets at home.",
    jp: "彼女は家でペットを1匹も飼っていません。",
    ruleTag: "have の否定文",
    choices: ["have", "has", "having"],
    hint: "「doesn't」の後ろなので、has ではなく元の形を使います。",
    explanation: "doesn't の後ろでは has が原形に戻って「have」になります。"
  },
  {
    id: "tp5_08", level: 5,
    sentence: "___ [S]your father[/S] cook dinner on weekends?",
    jp: "あなたのお父さんは週末に夕食を作りますか。",
    ruleTag: "疑問文（名詞主語）",
    choices: ["Does", "Do", "Is"],
    hint: "「your father」は「he（1人の男性）」に置きかえられます。",
    explanation: "主語が「your father（3人称単数）」の疑問文なので、文頭は「Does」になります。"
  },
  {
    id: "tp5_09", level: 5,
    sentence: "[S]Ken and Yumi[/S] ___ live near the station.",
    jp: "ケンとユミは駅の近くに住んでいません。",
    ruleTag: "否定文（複数主語）",
    choices: ["don't", "doesn't", "aren't"],
    hint: "主語は「ケンとユミ（2人＝ they）」です。",
    explanation: "主語が複数（they 扱い）なので、否定には「don't」を使います。"
  },
  {
    id: "tp5_10", level: 5,
    sentence: "What sport [T]does[/T] [S]Tom[/S] ___ best?",
    jp: "トムは何のスポーツが一番好きですか。",
    ruleTag: "疑問詞＋does",
    choices: ["like", "likes", "liking"],
    hint: "疑問詞の後ろに「does」が来ているので、動詞は原形になります。",
    explanation: "「What sport does Tom like ...?」のように、does があるので「like」に s はつけません。"
  },
  {
    id: "tp5_11", level: 5,
    sentence: "___ [S]this bus[/S] go to Kyoto Station?",
    jp: "このバスは京都駅に行きますか。",
    ruleTag: "疑問文（モノ主語）",
    choices: ["Does", "Do", "Is"],
    hint: "「this bus」は「it（1台）」に置きかえられます。",
    explanation: "3人称単数「this bus（＝it）」が主語の一般動詞疑問文なので「Does」を使います。"
  },
  {
    id: "tp5_12", level: 5,
    sentence: "[S]Yumi[/S] [T]doesn't[/T] ___ math after dinner.",
    jp: "ユミは夕食後に数学を勉強しません。",
    ruleTag: "s 吸い取り（原形に戻す！）",
    choices: ["study", "studies", "studys"],
    hint: "肯定文なら studies ですが、「doesn't」がついています。",
    explanation: "doesn't があるので、ies をとった原形の「study」に戻ります。"
  },
  {
    id: "tp5_13", level: 5,
    sentence: "Where ___ [S]your sister[/S] work?",
    jp: "あなたの姉はどこで働いていますか。",
    ruleTag: "疑問詞＋do/does",
    choices: ["does", "do", "is"],
    hint: "主語は「your sister（＝ she）」です。",
    explanation: "主語が 3人称単数（your sister）なので、疑問詞の後ろには「does」が入ります。"
  },
  {
    id: "tp5_14", level: 5,
    sentence: "[S]My dog[/S] ___ eat fish at all.",
    jp: "私の犬はまったく魚を食べません。",
    ruleTag: "否定文（動物1匹）",
    choices: ["doesn't", "don't", "isn't"],
    hint: "「My dog」は1匹の犬（＝ it）です。",
    explanation: "主語 My dog（3人称単数）の一般動詞否定文なので「doesn't」を使います。"
  },
  {
    id: "tp5_15", level: 5,
    sentence: "[T]Does[/T] [S]your teacher[/S] ___ you a lot of homework?",
    jp: "あなたの先生はあなたにたくさんの宿題を出しますか。",
    ruleTag: "s 吸い取り（原形に戻す！）",
    choices: ["give", "gives", "gave"],
    hint: "文頭に「Does」があるので、後ろの動詞はどうなるでしょう？",
    explanation: "Does がある疑問文では、主語が単数でも動詞は原形の「give」になります。"
  },
  {
    id: "tp5_16", level: 5,
    sentence: "[S]We[/S] ___ know the answer to this question.",
    jp: "私たちはこの質問の答えを知りません。",
    ruleTag: "否定文（We）",
    choices: ["don't", "doesn't", "aren't"],
    hint: "主語が「We（1人称複数）」なので doesn't は使いません。",
    explanation: "主語が We の一般動詞否定文では「don't」を使います。"
  },
  {
    id: "tp5_17", level: 5,
    sentence: "___ [S]Ken and his brother[/S] play baseball?",
    jp: "ケンと彼の弟は野球をしますか。",
    ruleTag: "疑問文（2人）",
    choices: ["Do", "Does", "Are"],
    hint: "「ケンと彼の弟」は2人（＝ they）です！",
    explanation: "2人以上の複数主語なので、「Does」ではなく「Do」で始めます。"
  },
  {
    id: "tp5_18", level: 5,
    sentence: "[S]The shop[/S] [T]doesn't[/T] ___ at nine on Sundays.",
    jp: "その店は日曜日には9時に開きません。",
    ruleTag: "s 吸い取り（原形に戻す！）",
    choices: ["open", "opens", "opening"],
    hint: "「doesn't」が s を吸い取っています。",
    explanation: "doesn't の後ろは動詞の原形「open」にします。"
  },
  {
    id: "tp5_19", level: 5,
    sentence: "When [T]does[/T] [S]the train[/S] ___ Tokyo Station?",
    jp: "その電車はいつ東京駅を出発しますか。",
    ruleTag: "s 吸い取り（原形に戻す！）",
    choices: ["leave", "leaves", "left"],
    hint: "前に「does」があることに注意しましょう。",
    explanation: "does がある疑問文なので、leaves ではなく原形の「leave」を使います。"
  },
  {
    id: "tp5_20", level: 5,
    sentence: "No, she ___ .（Does Yumi like music? への答え）",
    jp: "いいえ、彼女は好きではありません。",
    ruleTag: "Does の質問への答え方",
    choices: ["doesn't", "don't", "isn't"],
    hint: "「Does ...?」で聞かれたら「does / doesn't」で答えます。",
    explanation: "Does で始まる疑問文に「いいえ」で答えるときは「No, she doesn't.」と does で受けます。"
  }
];
