// 動詞の時制（現在・過去・未来）ステップアップ問題データ（Level 1〜5・各20問・全100問）
// choices[0] が正答（Level 1 は固定順で表示、Level 2〜5 はシャッフル表示）

window.VERB_TENSE_QUESTIONS = [
  /* =========================================================
   * Level 1：タイムマーカー仕分け（過去 / 現在 / 未来）20問
   * ========================================================= */
  {
    id: "vt1_01", level: 1,
    target: "yesterday", sample: "I played soccer [T]yesterday[/T].", jp: "私は昨日サッカーをしました。",
    ruleTag: "基本の合図",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "「yesterday」は「きのう」という意味の言葉です。",
    explanation: "yesterday（昨日）はすでに終わった日のことなので「過去」を表す合図です。"
  },
  {
    id: "vt1_02", level: 1,
    target: "every day", sample: "Ken studies English [T]every day[/T].", jp: "ケンは毎日英語を勉強します。",
    ruleTag: "ふだんの習慣",
    choices: ["現在（ふだん・今の話）", "過去（きのう・前の話）", "未来（あした・これからの話）"],
    hint: "「every day（毎日）」は昨日も今日も明日も続ける習慣です。",
    explanation: "every day（毎日）のように「ふだん繰り返す習慣」を表す表現は「現在形」の合図です。"
  },
  {
    id: "vt1_03", level: 1,
    target: "tomorrow", sample: "We will visit Nara [T]tomorrow[/T].", jp: "私たちは明日奈良を訪れる予定です。",
    ruleTag: "基本の合図",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「tomorrow」は「あした」という意味です。",
    explanation: "tomorrow（明日）はこれから起きることなので「未来」を表す合図です。"
  },
  {
    id: "vt1_04", level: 1,
    target: "last night", sample: "She watched a movie [T]last night[/T].", jp: "彼女は昨夜映画を見ました。",
    ruleTag: "last ＋ 時間",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "「last 〜」は「この前の〜／昨〜」を意味します。",
    explanation: "last night（昨夜）や last week（先週）など「last ＋ 時」は「過去」の合図です。"
  },
  {
    id: "vt1_05", level: 1,
    target: "next Sunday", sample: "They will play tennis [T]next Sunday[/T].", jp: "彼らは次の日曜日にテニスをします。",
    ruleTag: "next ＋ 時間",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「next 〜」は「次の〜／来〜」を意味します。",
    explanation: "next Sunday（次の日曜日）や next year（来年）など「next ＋ 時」は「未来」の合図です。"
  },
  {
    id: "vt1_06", level: 1,
    target: "always", sample: "My father [T]always[/T] gets up at six.", jp: "私の父はいつも6時に起きます。",
    ruleTag: "頻度の言葉",
    choices: ["現在（ふだん・今の話）", "過去（きのう・前の話）", "未来（あした・これからの話）"],
    hint: "「always（いつも）」は普段のくり返しを表します。",
    explanation: "always（いつも）や usually（たいてい）は普段の状態・習慣なので「現在形」と一緒に使います。"
  },
  {
    id: "vt1_07", level: 1,
    target: "two days ago", sample: "He bought this bag [T]two days ago[/T].", jp: "彼は2日前にこのかばんを買いました。",
    ruleTag: "〜 ago",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "「〜 ago」は「今から〜前」という意味です。",
    explanation: "two days ago（2日前）のように「〜 ago」がついたら必ず「過去」の話です。"
  },
  {
    id: "vt1_08", level: 1,
    target: "soon", sample: "The train will arrive [T]soon[/T].", jp: "電車はもうすぐ到着するでしょう。",
    ruleTag: "これからの合図",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「soon」は「もうすぐ・まもなく」という意味です。",
    explanation: "soon（まもなく）はこれから先のことなので「未来」を表す文でよく使われます。"
  },
  {
    id: "vt1_09", level: 1,
    target: "every morning", sample: "I drink milk [T]every morning[/T].", jp: "私は毎朝牛乳を飲みます。",
    ruleTag: "every ＋ 時間",
    choices: ["現在（ふだん・今の話）", "過去（きのう・前の話）", "未来（あした・これからの話）"],
    hint: "「every 〜」は「毎〜」という習慣を表します。",
    explanation: "every morning（毎朝）は日課・習慣なので「現在形」を使います。"
  },
  {
    id: "vt1_10", level: 1,
    target: "last summer", sample: "We went to Okinawa [T]last summer[/T].", jp: "私たちは昨年の夏に沖縄へ行きました。",
    ruleTag: "last ＋ 季節",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "「last summer」は「去年の夏」です。",
    explanation: "去年の夏（last summer）は過ぎ去った時なので「過去」の合図です。"
  },
  {
    id: "vt1_11", level: 1,
    target: "next month", sample: "Yumi is going to move to Osaka [T]next month[/T].", jp: "ユミは来月大阪へ引っ越す予定です。",
    ruleTag: "next ＋ 時間",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「next month」は「来月」という意味です。",
    explanation: "来月（next month）はこれからの予定なので「未来」の合図です。"
  },
  {
    id: "vt1_12", level: 1,
    target: "on Saturdays", sample: "They often play baseball [T]on Saturdays[/T].", jp: "彼らは毎週土曜日にときどき（よく）野球をします。",
    ruleTag: "曜日＋s",
    choices: ["現在（ふだん・今の話）", "過去（きのう・前の話）", "未来（あした・これからの話）"],
    hint: "「on Saturdays（毎週土曜日に）」と s がついて習慣を表しています。",
    explanation: "on Saturdays（毎週土曜日に）は毎週の習慣なので「現在」の合図です。"
  },
  {
    id: "vt1_13", level: 1,
    target: "this morning", sample: "Tom got up at five [T]this morning[/T].", jp: "トムは今朝5時に起きました。",
    ruleTag: "今朝（ひっかけ注意）",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "同じ今日の「今朝」でも、日本文を見ると「起きました」ともう終わっています。",
    explanation: "this morning（今朝）は「もう終わった今日の朝」として話す場合、英語では「過去形」を使います。"
  },
  {
    id: "vt1_14", level: 1,
    target: "in 2030", sample: "Many robots will help us [T]in 2030[/T].", jp: "2030年には多くのロボットが私たちを助けるでしょう。",
    ruleTag: "将来の年号",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「in 2030」はこれから来る将来の年です。",
    explanation: "現在より先の年号を表すときは「未来」の表現（will など）を使います。"
  },
  {
    id: "vt1_15", level: 1,
    target: "in 2015", sample: "My brother started soccer [T]in 2015[/T].", jp: "私の兄は2015年にサッカーを始めました。",
    ruleTag: "過去の年号",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "「in 2015」はすでに過ぎた年です。",
    explanation: "現在より前の具体的な年（in 2015）は「過去」を表す合図です。"
  },
  {
    id: "vt1_16", level: 1,
    target: "usually", sample: "She [T]usually[/T] walks to school.", jp: "彼女はふだん（たいてい）歩いて通学します。",
    ruleTag: "頻度の言葉",
    choices: ["現在（ふだん・今の話）", "過去（きのう・前の話）", "未来（あした・これからの話）"],
    hint: "「usually」は「たいてい・ふだん」という意味です。",
    explanation: "usually（ふだん）は現在の習慣を表すため「現在形」の目印になります。"
  },
  {
    id: "vt1_17", level: 1,
    target: "tomorrow evening", sample: "I am going to call you [T]tomorrow evening[/T].", jp: "明日の夕方、あなたに電話するつもりです。",
    ruleTag: "明日の〜",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「tomorrow」が入っているので明日のことです。",
    explanation: "tomorrow evening（明日の夕方）はこれから先のことなので「未来」の合図です。"
  },
  {
    id: "vt1_18", level: 1,
    target: "when I was ten", sample: "I lived in Hokkaido [T]when I was ten[/T].", jp: "私は10歳のとき、北海道に住んでいました。",
    ruleTag: "昔の出来事",
    choices: ["過去（きのう・前の話）", "現在（ふだん・今の話）", "未来（あした・これからの話）"],
    hint: "「was（〜だった）」を含む過去の時期を表しています。",
    explanation: "「when I was ten（10歳のとき）」は過去の時点なので「過去」の話です。"
  },
  {
    id: "vt1_19", level: 1,
    target: "now (状態)", sample: "My aunt lives in Kyoto [T]now[/T].", jp: "私のおばは今京都に住んでいます。",
    ruleTag: "現在の状態",
    choices: ["現在（ふだん・今の話）", "過去（きのう・前の話）", "未来（あした・これからの話）"],
    hint: "「now（今）」の時点で京都に住んでいる現在の話です。",
    explanation: "live（住んでいる）や like（好きだ）など現在の状態を表すときは「現在形」を使います。"
  },
  {
    id: "vt1_20", level: 1,
    target: "this weekend", sample: "We will clean the garage [T]this weekend[/T].", jp: "私たちは今週末に車庫を掃除するつもりです。",
    ruleTag: "これからの週末",
    choices: ["未来（あした・これからの話）", "過去（きのう・前の話）", "現在（ふだん・今の話）"],
    hint: "「〜するつもりです」という今週末の予定です。",
    explanation: "これから迎える this weekend（今週末）の予定は「未来」の合図になります。"
  },

  /* =========================================================
   * Level 2：規則動詞の過去形と未来 will の基本 20問
   * ========================================================= */
  {
    id: "vt2_01", level: 2,
    sentence: "[S]We[/S] ___ soccer in the park [T]yesterday[/T].",
    jp: "私たちは昨日、公園でサッカーをしました。",
    ruleTag: "規則動詞（＋ed）",
    choices: ["played", "play", "will play"],
    hint: "「yesterday（昨日）」があるので、動詞に ed をつけた過去形にします。",
    explanation: "play の過去形はそのまま ed をつけた「played」です。"
  },
  {
    id: "vt2_02", level: 2,
    sentence: "[S]Ken[/S] ___ his grandparents [T]next Sunday[/T].",
    jp: "ケンは次の日曜日に祖父母を訪ねる予定です。",
    ruleTag: "未来（will＋原形）",
    choices: ["will visit", "visited", "visits"],
    hint: "「next Sunday（次の日曜日）」は未来の合図です。",
    explanation: "未来のことを表すときは「will ＋ 動詞の原形（visit）」にします。"
  },
  {
    id: "vt2_03", level: 2,
    sentence: "[S]I[/S] ___ to school [T]every morning[/T].",
    jp: "私は毎朝歩いて学校へ行きます。",
    ruleTag: "現在（習慣）",
    choices: ["walk", "walked", "will walk"],
    hint: "「every morning（毎朝）」は現在の習慣です。主語は I です。",
    explanation: "現在の習慣かつ主語が I なので、原形のまま「walk」を使います。"
  },
  {
    id: "vt2_04", level: 2,
    sentence: "[S]She[/S] ___ English very hard [T]last night[/T].",
    jp: "彼女は昨夜とても熱心に英語を勉強しました。",
    ruleTag: "子音＋y → ied",
    choices: ["studied", "studyed", "studies"],
    hint: "「last night（昨夜）」で過去です。study（子音d＋y）の過去形の綴りに注意！",
    explanation: "「子音字＋y」で終わる動詞の過去形は、y を i に変えて ed をつけます（studied）。"
  },
  {
    id: "vt2_05", level: 2,
    sentence: "[S]My aunt[/S] ___ in Sapporo [T]five years ago[/T].",
    jp: "私のおばは5年前、札幌に住んでいました。",
    ruleTag: "eで終わる（＋d）",
    choices: ["lived", "liveed", "will live"],
    hint: "「five years ago（5年前）」で過去です。live は e で終わっています。",
    explanation: "e で終わる動詞の過去形は d だけをつけます（lived）。"
  },
  {
    id: "vt2_06", level: 2,
    sentence: "[S]They[/S] ___ the classroom [T]tomorrow afternoon[/T].",
    jp: "彼らは明日の午後、教室を掃除するつもりです。",
    ruleTag: "未来（will＋原形）",
    choices: ["will clean", "cleaned", "clean"],
    hint: "「tomorrow afternoon（明日の午後）」という未来の合図があります。",
    explanation: "明日の予定なので「will ＋ 原形（will clean）」を使います。"
  },
  {
    id: "vt2_07", level: 2,
    sentence: "[S]The bus[/S] ___ in front of the station [T]ten minutes ago[/T].",
    jp: "そのバスは10分前に駅の前で停まりました。",
    ruleTag: "子音を重ねて＋ed",
    choices: ["stopped", "stoped", "stops"],
    hint: "「ten minutes ago（10分前）」で過去。stop は「短母音＋子音」なので p を重ねます。",
    explanation: "stop の過去形は p を2つ重ねて ed をつける「stopped」です。"
  },
  {
    id: "vt2_08", level: 2,
    sentence: "[S]Yumi[/S] ___ a funny movie on TV [T]last Saturday[/T].",
    jp: "ユミは先週の土曜日、テレビでおもしろい映画を見ました。",
    ruleTag: "規則動詞（＋ed）",
    choices: ["watched", "watches", "will watch"],
    hint: "「last Saturday（先週の土曜日）」は過去の合図です。",
    explanation: "過去の出来事なので watch に ed をつけて「watched」にします。"
  },
  {
    id: "vt2_09", level: 2,
    sentence: "[S]Tom[/S] ___ his mother in the kitchen [T]every weekend[/T].",
    jp: "トムは毎週末、台所で母を手伝います。",
    ruleTag: "現在（3単現も確認）",
    choices: ["helps", "helped", "will help"],
    hint: "「every weekend（毎週末）」は現在形。しかも主語が Tom（3人称単数）です！",
    explanation: "現在の習慣であり主語が Tom（he）なので「helps」になります。"
  },
  {
    id: "vt2_10", level: 2,
    sentence: "[S]I[/S] ___ that blue bike very much [T]when I was a child[/T].",
    jp: "私は子どものころ、あの青い自転車がとても好きでした。",
    ruleTag: "eで終わる（＋d）",
    choices: ["liked", "likeed", "like"],
    hint: "「when I was a child（子どものころ）」は過去の話です。",
    explanation: "like は e で終わるので d をつけて過去形「liked」にします。"
  },
  {
    id: "vt2_11", level: 2,
    sentence: "[S]We[/S] ___ a trip to Okinawa [T]next summer[/T].",
    jp: "私たちは来年の夏に沖縄旅行を計画するつもりです。",
    ruleTag: "未来（will＋原形）",
    choices: ["will plan", "planned", "plan"],
    hint: "「next summer（来年の夏）」は未来の合図です。",
    explanation: "未来の話なので「will plan」を使います。"
  },
  {
    id: "vt2_12", level: 2,
    sentence: "[S]Our class[/S] ___ a big school event [T]last month[/T].",
    jp: "私たちのクラスは先月、大きな学校行事を計画しました。",
    ruleTag: "子音を重ねて＋ed",
    choices: ["planned", "planed", "will plan"],
    hint: "「last month（先月）」で過去。plan は過去形にするとき n を重ねます。",
    explanation: "plan の過去形は n を重ねて ed をつける「planned」になります。"
  },
  {
    id: "vt2_13", level: 2,
    sentence: "[S]He[/S] ___ the piano very well [T]at the concert yesterday[/T].",
    jp: "彼は昨日のコンサートでとても上手にピアノを弾きました。",
    ruleTag: "母音＋y → そのまま＋ed",
    choices: ["played", "plaied", "plays"],
    hint: "play は「母音(a)＋y」なので y を i に変えません！",
    explanation: "「母音＋y」で終わる play の過去形は、そのまま ed をつける「played」です。"
  },
  {
    id: "vt2_14", level: 2,
    sentence: "[S]Ken[/S] ___ to solve the hard puzzle [T]this morning[/T].",
    jp: "ケンは今朝、その難しいパズルを解こうと挑戦しました。",
    ruleTag: "子音＋y → ied",
    choices: ["tried", "tryed", "tries"],
    hint: "「挑戦しました」で過去。try（子音r＋y）の過去形を選びましょう。",
    explanation: "「子音字＋y」なので y を i に変えて ed をつけ、「tried」にします。"
  },
  {
    id: "vt2_15", level: 2,
    sentence: "[S]My sister[/S] ___ her hands before dinner [T]every day[/T].",
    jp: "私の妹は毎日、夕食の前に手を洗います。",
    ruleTag: "現在（3単現）",
    choices: ["washes", "washed", "will wash"],
    hint: "「every day（毎日）」は現在の習慣、主語は My sister（＝ she）です。",
    explanation: "現在の話で主語が 3人称単数（My sister）なので「washes」を使います。"
  },
  {
    id: "vt2_16", level: 2,
    sentence: "[S]I[/S] ___ this dictionary [T]tonight[/T] to write my report.",
    jp: "私はレポートを書くために今夜この辞書を使うつもりです。",
    ruleTag: "未来（will＋原形）",
    choices: ["will use", "used", "use"],
    hint: "「これから〜するつもりです」という今夜の未来の予定です。",
    explanation: "未来の意志・予定なので「will use」にします。"
  },
  {
    id: "vt2_17", level: 2,
    sentence: "[S]She[/S] ___ the computer [T]two hours ago[/T].",
    jp: "彼女は2時間前にそのパソコンを使いました。",
    ruleTag: "eで終わる（＋d）",
    choices: ["used", "useed", "uses"],
    hint: "「two hours ago（2時間前）」で過去です。use は e で終わっています。",
    explanation: "use は e で終わるので d をつけて「used」にします。"
  },
  {
    id: "vt2_18", level: 2,
    sentence: "[S]We[/S] ___ the summer festival in Kyoto [T]last August[/T].",
    jp: "私たちは去年の8月に京都の夏祭りを楽しみました。",
    ruleTag: "母音＋y → そのまま＋ed",
    choices: ["enjoyed", "enjoied", "enjoy"],
    hint: "enjoy は「母音(o)＋y」なので、y を変えずにそのまま ed をつけます。",
    explanation: "「母音＋y」の規則変化なので「enjoyed」が正解です。"
  },
  {
    id: "vt2_19", level: 2,
    sentence: "[S]The movie[/S] ___ at seven o'clock [T]tomorrow[/T].",
    jp: "その映画は明日7時に始まる予定です。",
    ruleTag: "未来（will＋原形）",
    choices: ["will start", "started", "starts"],
    hint: "「tomorrow（明日）」があるので未来の形を選びます。",
    explanation: "未来のことなので「will start」を使います。"
  },
  {
    id: "vt2_20", level: 2,
    sentence: "[S]Students[/S] ___ their classroom after school [T]every Friday[/T].",
    jp: "生徒たちは毎週金曜日の放課後に教室を掃除します。",
    ruleTag: "現在（複数主語）",
    choices: ["clean", "cleaned", "will clean"],
    hint: "「every Friday（毎週金曜日）」は現在形。主語 Students は複数です。",
    explanation: "現在の習慣で主語が複数（Students）なので原形のまま「clean」にします。"
  },

  /* =========================================================
   * Level 3：重要「不規則動詞の過去形」特訓 20問
   * ========================================================= */
  {
    id: "vt3_01", level: 3,
    sentence: "[S]I[/S] ___ to the library with Ken [T]yesterday[/T].",
    jp: "私は昨日ケンと一緒に図書館へ行きました。",
    ruleTag: "go の過去形",
    choices: ["went", "goed", "go", "will go"],
    hint: "go は不規則動詞なので「goed」にはなりません！",
    explanation: "go（行く）の過去形はまったく形が変わって「went」になります。"
  },
  {
    id: "vt3_02", level: 3,
    sentence: "[S]We[/S] ___ a famous soccer player at the station [T]last Sunday[/T].",
    jp: "私たちは先週の日曜日、駅で有名なサッカー選手を見かけました。",
    ruleTag: "see の過去形",
    choices: ["saw", "seed", "see", "will see"],
    hint: "see（見る）の不規則過去形を選びましょう。",
    explanation: "see の過去形は「saw」です（seed は誤り）。"
  },
  {
    id: "vt3_03", level: 3,
    sentence: "[S]She[/S] ___ delicious curry for lunch [T]two days ago[/T].",
    jp: "彼女は2日前の昼食においしいカレーを食べました。",
    ruleTag: "eat の過去形",
    choices: ["ate", "eated", "eats", "will eat"],
    hint: "eat（食べる）の不規則過去形です。",
    explanation: "eat の過去形は「ate（エイト）」になります。"
  },
  {
    id: "vt3_04", level: 3,
    sentence: "[S]My father[/S] ___ a new bicycle for me [T]last week[/T].",
    jp: "私の父は先週、私に新しい自転車を買ってくれました。",
    ruleTag: "buy の過去形",
    choices: ["bought", "buyed", "buys", "will buy"],
    hint: "buy（買う）の過去形は -ought で終わる形になります。",
    explanation: "buy の過去形は「bought（ボート）」です（bring → brought と区別しよう）。"
  },
  {
    id: "vt3_05", level: 3,
    sentence: "[S]Ken[/S] ___ a long letter to his friend [T]last night[/T].",
    jp: "ケンは昨夜、友達に長い手紙を書きました。",
    ruleTag: "write の過去形",
    choices: ["wrote", "writed", "writes", "will write"],
    hint: "write（書く）は母音が変化して o になります。",
    explanation: "write の過去形は「wrote」です。"
  },
  {
    id: "vt3_06", level: 3,
    sentence: "[S]He[/S] ___ three English books [T]during the summer vacation last year[/T].",
    jp: "彼は去年の夏休みの間に英語の本を3冊読みました。",
    ruleTag: "read の過去形（綴り同じ）",
    choices: ["read", "readed", "reads", "will read"],
    hint: "「去年の夏休み」で過去ですが、read は過去形になっても綴りが変わりません！",
    explanation: "read の過去形は綴りは同じ「read」で、発音だけ「レッド」と変わります（過去の文なので reads は×）。"
  },
  {
    id: "vt3_07", level: 3,
    sentence: "[S]My mother[/S] ___ warm soup for us [T]this morning[/T].",
    jp: "私の母は今朝、私たちのために温かいスープを作りました。",
    ruleTag: "make の過去形",
    choices: ["made", "maked", "makes", "will make"],
    hint: "make（作る）の不規則過去形です。",
    explanation: "make の過去形は k が d に変わって「made」になります。"
  },
  {
    id: "vt3_08", level: 3,
    sentence: "[S]They[/S] ___ many beautiful photos in Nara [T]yesterday[/T].",
    jp: "彼らは昨日、奈良でたくさんの美しい写真を撮りました。",
    ruleTag: "take の過去形",
    choices: ["took", "taked", "take", "will take"],
    hint: "take（撮る・取る）の不規則過去形です。",
    explanation: "take の過去形は「took」になります。"
  },
  {
    id: "vt3_09", level: 3,
    sentence: "[S]Ms. Green[/S] ___ to our school [T]three years ago[/T].",
    jp: "グリーン先生は3年前に私たちの学校に来ました。",
    ruleTag: "come の過去形",
    choices: ["came", "comed", "comes", "will come"],
    hint: "come（来る）は o が a に変わる不規則動詞です。",
    explanation: "come の過去形は「came」です。"
  },
  {
    id: "vt3_10", level: 3,
    sentence: "[S]We[/S] ___ a great time at the science museum [T]yesterday[/T].",
    jp: "私たちは昨日、科学博物館でとても楽しい時間を過ごしました。",
    ruleTag: "have の過去形",
    choices: ["had", "haved", "has", "will have"],
    hint: "have の過去形です（3単現の has と混同しないように！）。",
    explanation: "have / has の過去形はどちらも「had」になります。"
  },
  {
    id: "vt3_11", level: 3,
    sentence: "[S]Yumi[/S] ___ me a nice birthday card [T]last Friday[/T].",
    jp: "ユミは先週の金曜日、私に素敵なバースデーカードをくれました。",
    ruleTag: "give の過去形",
    choices: ["gave", "gived", "gives", "will give"],
    hint: "give（与える・くれる）の不規則過去形です。",
    explanation: "give の過去形は i が a に変わって「gave」になります。"
  },
  {
    id: "vt3_12", level: 3,
    sentence: "[S]The dog[/S] ___ fast around the pond [T]a few minutes ago[/T].",
    jp: "その犬は数分前、池のまわりを速く走りました。",
    ruleTag: "run の過去形",
    choices: ["ran", "runned", "runs", "will run"],
    hint: "run（走る）は u が a に変わる不規則動詞です。",
    explanation: "run の過去形は「ran」です。"
  },
  {
    id: "vt3_13", level: 3,
    sentence: "[S]Ken[/S] ___ 500 meters in the pool [T]yesterday afternoon[/T].",
    jp: "ケンは昨日の午後、プールで500メートル泳ぎました。",
    ruleTag: "swim の過去形",
    choices: ["swam", "swimmed", "swims", "will swim"],
    hint: "swim（泳ぐ）も i が a に変わります。",
    explanation: "swim の過去形は「swam」です。"
  },
  {
    id: "vt3_14", level: 3,
    sentence: "[S]Our teacher[/S] ___ with an American visitor [T]after school yesterday[/T].",
    jp: "私たちの先生は昨日放課後、アメリカの訪問者と話しました。",
    ruleTag: "speak の過去形",
    choices: ["spoke", "speaked", "speaks", "will speak"],
    hint: "speak（話す）の不規則過去形です。",
    explanation: "speak の過去形は「spoke」になります。"
  },
  {
    id: "vt3_15", level: 3,
    sentence: "[S]I[/S] ___ my elementary school friend [T]in Kyoto last week[/T].",
    jp: "私は先週京都で小学校の友達に会いました。",
    ruleTag: "meet の過去形",
    choices: ["met", "meeted", "meet", "will meet"],
    hint: "meet（会う）は e が1つ減って短くなります。",
    explanation: "meet の過去形は「met」です。"
  },
  {
    id: "vt3_16", level: 3,
    sentence: "[S]She[/S] ___ up early to catch the first train [T]yesterday[/T].",
    jp: "彼女は昨日、始発電車に乗るため早く起きました。",
    ruleTag: "get の過去形",
    choices: ["got", "getted", "gets", "will get"],
    hint: "get（得る・起きる）の不規則過去形です。",
    explanation: "get の過去形は「got」です。"
  },
  {
    id: "vt3_17", level: 3,
    sentence: "[S]Tom[/S] ___ his lost wallet near the bench [T]two hours ago[/T].",
    jp: "トムは2時間前、ベンチの近くでなくした財布を見つけました。",
    ruleTag: "find の過去形",
    choices: ["found", "finded", "finds", "will find"],
    hint: "find（見つける）の不規則過去形です。",
    explanation: "find の過去形は「found」になります。"
  },
  {
    id: "vt3_18", level: 3,
    sentence: "[S]Everyone[/S] ___ the truth about the accident [T]last night[/T].",
    jp: "昨夜、誰もがその事故についての真実を知りました。",
    ruleTag: "know の過去形",
    choices: ["knew", "knowed", "knows", "will know"],
    hint: "know（知る）の過去形は -ew で終わります。",
    explanation: "know の過去形は「knew（ニュー）」です。"
  },
  {
    id: "vt3_19", level: 3,
    sentence: "[S]He[/S] ___ some cold orange juice [T]after the soccer game yesterday[/T].",
    jp: "彼は昨日サッカーの試合の後、冷たいオレンジジュースを少し飲みました。",
    ruleTag: "drink の過去形",
    choices: ["drank", "drinked", "drinks", "will drink"],
    hint: "drink（飲む）は i が a に変わります。",
    explanation: "drink の過去形は「drank」です。"
  },
  {
    id: "vt3_20", level: 3,
    sentence: "[S]Mika[/S] ___ her homemade cookies to the party [T]last Saturday[/T].",
    jp: "ミカは先週の土曜日、パーティーに手作りクッキーを持ってきました。",
    ruleTag: "bring の過去形（r に注意）",
    choices: ["brought", "bought", "bringed", "brings"],
    hint: "bring（持ってくる）の過去形です。buy の過去形 bought には r がありませんが、bring には r が残ります！",
    explanation: "bring の過去形は r が残る「brought（ブロート）」です（bought は buy の過去形）。"
  },

  /* =========================================================
   * Level 4：未来(will / be going to) ＆ 現在(3単現)・過去・未来ミックス 20問
   * ========================================================= */
  {
    id: "vt4_01", level: 4,
    sentence: "[S]I[/S] ___ visit Hokkaido [T]this summer[/T].",
    jp: "私はこの夏、北海道を訪れるつもりです（予定）。",
    ruleTag: "be going to（主語 I）",
    choices: ["am going to", "is going to", "going to", "was going to"],
    hint: "主語が「I」なので、be動詞は am を使います。",
    explanation: "前から決まっている予定を表すときは「be going to ＋ 原形」を使い、主語 I なら「am going to」になります。"
  },
  {
    id: "vt4_02", level: 4,
    sentence: "[S]She[/S] ___ join the tennis club [T]next month[/T].",
    jp: "彼女は来月テニス部に入る予定です。",
    ruleTag: "be going to（主語 She）",
    choices: ["is going to", "am going to", "are going to", "going to"],
    hint: "主語が「She（3人称単数）」なので、be動詞は is です。",
    explanation: "主語 She に合う be動詞は is なので「is going to」を選びます。"
  },
  {
    id: "vt4_03", level: 4,
    sentence: "[S]Ken and Yumi[/S] ___ practice the song [T]after school today[/T].",
    jp: "ケンとユミは今日の放課後、その歌を練習する予定です。",
    ruleTag: "be going to（複数主語）",
    choices: ["are going to", "is going to", "am going to", "was going to"],
    hint: "主語は「ケンとユミ（2人＝複数）」です。",
    explanation: "複数主語なので「are going to」を使います。"
  },
  {
    id: "vt4_04", level: 4,
    sentence: "Look at those dark clouds! [S]It[/S] ___ rain [T]soon[/T].",
    jp: "あの暗い雲を見て！もうすぐ雨が降りそうです。",
    ruleTag: "未来の予測（will）",
    choices: ["will", "rained", "rains", "is"],
    hint: "空を見て「もうすぐ雨が降るだろう」と予測する未来の文です（後ろは原形 rain）。",
    explanation: "予想・天気の未来には「will ＋ 原形」または「is going to ＋ 原形」を使います。選択肢では「will」が正解です。"
  },
  {
    id: "vt4_05", level: 4,
    sentence: "[S]He[/S] ___ math [T]every night[/T].",
    jp: "彼は毎晩数学を勉強します。",
    ruleTag: "3単現 vs 過去 vs 未来",
    choices: ["studies", "studied", "will study", "study"],
    hint: "①「every night（毎晩）」＝現在形 → ② 主語が He なので 3単現！",
    explanation: "時の目印が every night（現在）で主語が He なので、3単現の「studies」になります。"
  },
  {
    id: "vt4_06", level: 4,
    sentence: "[S]He[/S] ___ math [T]yesterday[/T].",
    jp: "彼は昨日数学を勉強しました。",
    ruleTag: "3単現 vs 過去 vs 未来",
    choices: ["studied", "studies", "will study", "study"],
    hint: "①「yesterday（昨日）」＝過去形！（主語が He でも過去形にします）",
    explanation: "過去を表す「yesterday」があるため、3単現ではなく過去形の「studied」を選びます。"
  },
  {
    id: "vt4_07", level: 4,
    sentence: "[S]He[/S] ___ math [T]tomorrow[/T].",
    jp: "彼は明日数学を勉強するつもりです。",
    ruleTag: "3単現 vs 過去 vs 未来",
    choices: ["will study", "studies", "studied", "will studies"],
    hint: "①「tomorrow（明日）」＝未来！助動詞 will の後ろは原形になります。",
    explanation: "未来なので「will study」です（will の後ろに s はつけません）。"
  },
  {
    id: "vt4_08", level: 4,
    sentence: "Your bag looks very heavy. [S]I[/S] ___ carry it for you.",
    jp: "かばんがとても重そうだね。私が持ってあげるよ。",
    ruleTag: "その場の意志（will）",
    choices: ["will", "am", "did", "was"],
    hint: "その場で思いついて「〜してあげるよ」と申し出るときは will を使います。",
    explanation: "その場での意志（〜しよう、〜してあげる）を表すときは「be going to」より「will」が自然です。"
  },
  {
    id: "vt4_09", level: 4,
    sentence: "[S]My sister[/S] ___ to Kyoto by train [T]every Monday[/T].",
    jp: "私の姉は毎週月曜日に電車で京都へ行きます。",
    ruleTag: "時制ミックス（現在3単現）",
    choices: ["goes", "went", "will go", "go"],
    hint: "「every Monday（毎週月曜日）」は現在の習慣。主語は My sister です。",
    explanation: "現在の習慣で主語が 3人称単数（My sister）なので「goes」が正解です。"
  },
  {
    id: "vt4_10", level: 4,
    sentence: "[S]My sister[/S] ___ to Kyoto by train [T]last Monday[/T].",
    jp: "私の姉は先週の月曜日に電車で京都へ行きました。",
    ruleTag: "時制ミックス（過去）",
    choices: ["went", "goes", "will go", "goed"],
    hint: "「last Monday（先週の月曜日）」＝ 過去です！",
    explanation: "過去の話なので go の不規則過去形「went」を使います。"
  },
  {
    id: "vt4_11", level: 4,
    sentence: "[S]My sister[/S] ___ to Kyoto by train [T]next Monday[/T].",
    jp: "私の姉は次の月曜日に電車で京都へ行く予定です。",
    ruleTag: "時制ミックス（未来）",
    choices: ["will go", "goes", "went", "will goes"],
    hint: "「next Monday（次の月曜日）」＝ 未来です！",
    explanation: "未来の予定なので「will go」を使います。"
  },
  {
    id: "vt4_12", level: 4,
    sentence: "[S]They[/S] are going to ___ a new library [T]next year[/T].",
    jp: "彼らは来年、新しい図書館を建てる予定です。",
    ruleTag: "going to の後ろは原形",
    choices: ["build", "built", "builds", "building"],
    hint: "「be going to」の to の後ろには動詞のどんな形が来るでしょう？",
    explanation: "「be going to ＋ 動詞の原形」がルールなので、原形の「build」を入れます。"
  },
  {
    id: "vt4_13", level: 4,
    sentence: "[S]Tom[/S] ___ a new notebook [T]yesterday[/T], and now uses it in class.",
    jp: "トムは昨日新しいノートを買い、今は授業で使っています。",
    ruleTag: "時制ミックス（不規則過去）",
    choices: ["bought", "buys", "will buy", "buyed"],
    hint: "空欄の後ろに「yesterday（昨日）」があります。",
    explanation: "前半は「昨日買った」過去の出来事なので「bought」になります。"
  },
  {
    id: "vt4_14", level: 4,
    sentence: "[S]The library[/S] ___ at nine o'clock [T]every morning[/T].",
    jp: "その図書館は毎朝9時に開きます。",
    ruleTag: "時制ミックス（現在3単現）",
    choices: ["opens", "opened", "will open", "open"],
    hint: "「every morning（毎朝）」は現在の習慣、主語は The library（＝ it）です。",
    explanation: "現在の定期的なルール・習慣かつ単数主語なので「opens」になります。"
  },
  {
    id: "vt4_15", level: 4,
    sentence: "[S]Our teacher[/S] ___ us a fun story [T]tomorrow morning[/T].",
    jp: "先生は明日の朝、私たちにおもしろい話をしてくれるでしょう。",
    ruleTag: "時制ミックス（未来）",
    choices: ["will tell", "tells", "told", "will told"],
    hint: "「tomorrow morning（明日の朝）」＝ 未来の話です。",
    explanation: "未来なので「will ＋ 原形（will tell）」を使います。"
  },
  {
    id: "vt4_16", level: 4,
    sentence: "[S]Ken[/S] ___ a lot of fruit after dinner [T]every evening[/T].",
    jp: "ケンは毎晩夕食後にたくさんの果物を食べます。",
    ruleTag: "時制ミックス（現在3単現）",
    choices: ["eats", "ate", "will eat", "eat"],
    hint: "「every evening（毎晩）」は現在。主語 Ken は 3人称単数です。",
    explanation: "現在＋3単現なので「eats」になります。"
  },
  {
    id: "vt4_17", level: 4,
    sentence: "[S]Ken[/S] ___ two apples after dinner [T]last night[/T].",
    jp: "ケンは昨夜夕食後にリンゴを2つ食べました。",
    ruleTag: "時制ミックス（不規則過去）",
    choices: ["ate", "eats", "will eat", "eated"],
    hint: "「last night（昨夜）」は過去です！",
    explanation: "過去の出来事なので eat の過去形「ate」を使います。"
  },
  {
    id: "vt4_18", level: 4,
    sentence: "[S]What[/S] are [S]you[/S] ___ do [T]this coming Sunday[/T]?",
    jp: "あなたは今度の日曜日、何をするつもりですか。",
    ruleTag: "be going to 疑問文",
    choices: ["going to", "will", "go to", "went to"],
    hint: "文頭に be動詞「are」があるので、「be going to」の形を作ります。",
    explanation: "「What are you going to do ...?」で「何をするつもりですか」と予定を尋ねます。"
  },
  {
    id: "vt4_19", level: 4,
    sentence: "[S]We[/S] ___ the science museum [T]two weeks ago[/T].",
    jp: "私たちは2週間前に科学博物館を訪れました。",
    ruleTag: "時制ミックス（規則過去）",
    choices: ["visited", "visit", "will visit", "visits"],
    hint: "「two weeks ago（2週間前）」＝ 過去です。",
    explanation: "過去の文なので規則変化の「visited」を使います。"
  },
  {
    id: "vt4_20", level: 4,
    sentence: "[S]Yumi[/S] is going to ___ her friend at the airport [T]tomorrow[/T].",
    jp: "ユミは明日、空港で友達に会う予定です。",
    ruleTag: "going to＋原形",
    choices: ["meet", "met", "meets", "meeting"],
    hint: "is going to の後ろには必ず原形が来ます。",
    explanation: "「is going to ＋ 原形」のルールに従い「meet」を選びます。"
  },

  /* =========================================================
   * Level 5：時制ミックスの疑問文・否定文 20問
   * ========================================================= */
  {
    id: "vt5_01", level: 5,
    sentence: "___ [S]you[/S] play tennis [T]yesterday[/T]?",
    jp: "あなたは昨日テニスをしましたか。",
    ruleTag: "過去の疑問文",
    choices: ["Did", "Do", "Will", "Does"],
    hint: "「yesterday（昨日）」の一般動詞の疑問文なので、文頭はどれでしょう？",
    explanation: "過去の一般動詞の疑問文は、主語に関わらず文頭に「Did」を置きます。"
  },
  {
    id: "vt5_02", level: 5,
    sentence: "[T]Did[/T] [S]Ken[/S] ___ to the park [T]last Sunday[/T]?",
    jp: "ケンは先週の日曜日、公園へ行きましたか。",
    ruleTag: "Did が過去を引き受ける！",
    choices: ["go", "went", "goes", "going"],
    hint: "文頭の「Did」がすでに過去を引き受けているので、後ろの動詞は元の形（原形）に戻ります！",
    explanation: "Did を使った疑問文では、went ではなく原形の「go」に戻すのが最重要ルールです。"
  },
  {
    id: "vt5_03", level: 5,
    sentence: "[S]She[/S] ___ watch TV [T]last night[/T].",
    jp: "彼女は昨夜、テレビを見ませんでした。",
    ruleTag: "過去の否定文",
    choices: ["didn't", "doesn't", "don't", "won't"],
    hint: "「last night（昨夜）」で過去、後ろに原形の watch があります。",
    explanation: "過去の一般動詞を否定にするときは、動詞の前に「didn't（did not）」を置きます。"
  },
  {
    id: "vt5_04", level: 5,
    sentence: "[S]I[/S] [T]didn't[/T] ___ my math homework [T]yesterday[/T].",
    jp: "私は昨日、数学の宿題をしませんでした。",
    ruleTag: "didn't の後ろは原形",
    choices: ["do", "did", "does", "done"],
    hint: "「didn't」が過去を表しているので、後ろは原形にします。",
    explanation: "didn't ＋ 動詞の原形 なので、did ではなく「do」を使います。"
  },
  {
    id: "vt5_05", level: 5,
    sentence: "___ [S]Ken[/S] come to the party [T]tomorrow[/T]?",
    jp: "ケンは明日パーティーに来ますか。",
    ruleTag: "未来の疑問文",
    choices: ["Will", "Did", "Does", "Do"],
    hint: "「tomorrow（明日）」の予定・未来を尋ねる疑問文です。",
    explanation: "未来の疑問文は助動詞「Will」を主語の前に出して「Will Ken come ...?」とします。"
  },
  {
    id: "vt5_06", level: 5,
    sentence: "[S]We[/S] ___ go out [T]tomorrow[/T] because it will rain.",
    jp: "雨が降る予定なので、私たちは明日出かけないつもりです。",
    ruleTag: "未来の否定文",
    choices: ["won't", "didn't", "don't", "doesn't"],
    hint: "「tomorrow（明日）」の未来の否定です（will not の短縮形）。",
    explanation: "will not の短縮形「won't（ウォウント）」を使うと未来の否定文になります。"
  },
  {
    id: "vt5_07", level: 5,
    sentence: "___ [S]Yumi[/S] study English [T]every day[/T]?",
    jp: "ユミは毎日英語を勉強しますか。",
    ruleTag: "現在・3単現の疑問文",
    choices: ["Does", "Did", "Will", "Do"],
    hint: "「every day（毎日）」は現在形。主語が Yumi（3人称単数）です！",
    explanation: "現在形・3人称単数の疑問文なので、文頭は「Does」を使います。"
  },
  {
    id: "vt5_08", level: 5,
    sentence: "[S]My brother[/S] ___ eat breakfast [T]this morning[/T].",
    jp: "私の兄は今朝、朝ごはんを食べませんでした。",
    ruleTag: "過去の否定文",
    choices: ["didn't", "doesn't", "won't", "isn't"],
    hint: "「食べませんでした」＝ 今朝の終わった過去の話です。",
    explanation: "過去の否定文なので「didn't」を入れます。"
  },
  {
    id: "vt5_09", level: 5,
    sentence: "What [T]did[/T] [S]you[/S] ___ at the store [T]yesterday[/T]?",
    jp: "あなたは昨日その店で何を買いましたか。",
    ruleTag: "疑問詞＋did＋原形",
    choices: ["buy", "bought", "buys", "buying"],
    hint: "疑問詞 What の後ろに「did」があるので、動詞はどうなりますか？",
    explanation: "did が過去を表しているため、後ろの動詞は bought ではなく原形の「buy」に戻ります。"
  },
  {
    id: "vt5_10", level: 5,
    sentence: "[S]He[/S] [T]doesn't[/T] ___ coffee [T]in the morning[/T].",
    jp: "彼は朝コーヒーを飲みません。",
    ruleTag: "現在の否定（原形）",
    choices: ["drink", "drinks", "drank", "drinking"],
    hint: "「in the morning（普段の朝）」で現在、前の doesn't が s を吸い取っています。",
    explanation: "doesn't の後ろは動詞の原形「drink」になります。"
  },
  {
    id: "vt5_11", level: 5,
    sentence: "[T]Will[/T] [S]she[/S] ___ her grandparents [T]next month[/T]?",
    jp: "彼女は来月、祖父母を訪ねる予定ですか。",
    ruleTag: "Will の後ろは原形",
    choices: ["visit", "visits", "visited", "visiting"],
    hint: "助動詞 Will があるときは主語が she でも動詞は原形です。",
    explanation: "Will の後ろは常に動詞の原形なので「visit」を選びます。"
  },
  {
    id: "vt5_12", level: 5,
    sentence: "No, they ___ .（Did they see the movie? への答え）",
    jp: "いいえ、見ませんでした。",
    ruleTag: "Did の質問への答え",
    choices: ["didn't", "don't", "won't", "weren't"],
    hint: "「Did ...?」で聞かれたら「did / didn't」で答えます。",
    explanation: "Did で始まる疑問文に「いいえ」で答えるときは「No, they didn't.」とします。"
  },
  {
    id: "vt5_13", level: 5,
    sentence: "[S]We[/S] ___ going to play soccer [T]tomorrow afternoon[/T].",
    jp: "私たちは明日の午後、サッカーをしない予定です。",
    ruleTag: "be going to の否定",
    choices: ["are not", "don't", "didn't", "will not"],
    hint: "後ろに「going to」がついているので、be動詞の否定形を作ります。",
    explanation: "「be going to」を否定文にするときは、be動詞の後ろに not を置きます（are not going to）。"
  },
  {
    id: "vt5_14", level: 5,
    sentence: "Where [T]did[/T] [S]Ken[/S] ___ his lost key [T]two hours ago[/T]?",
    jp: "ケンは2時間前、なくした鍵をどこで見つけましたか。",
    ruleTag: "Did＋不規則動詞の原形",
    choices: ["find", "found", "finds", "finding"],
    hint: "「did」が過去を引き受けているので、found を元の形に戻しましょう。",
    explanation: "did がある疑問文では過去形 found ではなく原形の「find」を使います。"
  },
  {
    id: "vt5_15", level: 5,
    sentence: "___ [S]it[/S] rain [T]this evening[/T]?",
    jp: "今夜、雨が降るでしょうか。",
    ruleTag: "未来の疑問文",
    choices: ["Will", "Does", "Did", "Is"],
    hint: "今夜これから雨が降るかどうか（未来）を聞いています。",
    explanation: "天候などの未来の予測を尋ねるときは「Will it rain ...?」を使います。"
  },
  {
    id: "vt5_16", level: 5,
    sentence: "[S]Tom[/S] [T]didn't[/T] ___ a letter to his cousin [T]last week[/T].",
    jp: "トムは先週、いとこに手紙を書きませんでした。",
    ruleTag: "didn't＋原形",
    choices: ["write", "wrote", "writes", "writing"],
    hint: "前に「didn't」があることに注意！wrote ではありません。",
    explanation: "didn't の後ろなので wrote を原形の「write」に戻します。"
  },
  {
    id: "vt5_17", level: 5,
    sentence: "___ [S]your sister[/S] clean her room [T]every Sunday[/T]?",
    jp: "あなたの妹は毎週日曜日、自分の部屋を掃除しますか。",
    ruleTag: "現在・3単現の疑問文",
    choices: ["Does", "Did", "Will", "Do"],
    hint: "「every Sunday（毎週日曜日）」＝ 現在形。主語は your sister（＝ she）です。",
    explanation: "現在の習慣で主語が 3人称単数なので「Does」で始めます。"
  },
  {
    id: "vt5_18", level: 5,
    sentence: "[S]I[/S] [T]won't[/T] ___ late for school [T]tomorrow[/T].",
    jp: "私は明日、学校に遅刻しないつもりです。",
    ruleTag: "won't＋原形",
    choices: ["be", "am", "was", "is"],
    hint: "「遅刻する」は be late です。助動詞 won't の後ろはどんな形になりますか？",
    explanation: "won't（will not）の後ろは am/is/are ではなく、be動詞の原形「be」になります。"
  },
  {
    id: "vt5_19", level: 5,
    sentence: "When [T]did[/T] [S]they[/S] ___ back to Japan [T]last month[/T]?",
    jp: "彼らは先月、いつ日本へ帰ってきましたか。",
    ruleTag: "Did＋原形",
    choices: ["come", "came", "comes", "coming"],
    hint: "「did」があるので、came ではなく原形を使います。",
    explanation: "did を使った疑問文なので、過去形 came を原形の「come」に戻します。"
  },
  {
    id: "vt5_20", level: 5,
    sentence: "Yes, she ___ .（Will Yumi join the club? への答え）",
    jp: "はい、参加する予定です。",
    ruleTag: "Will の質問への答え",
    choices: ["will", "does", "did", "is"],
    hint: "「Will ...?」で聞かれた疑問文の答え方です。",
    explanation: "Will で始まった疑問文には「Yes, she will.」のように will で答えます。"
  }
];
