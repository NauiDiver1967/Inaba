// 一般動詞 英語並べ替えトレーニング 問題データ（Level 1〜4・全72問）
// tokens: 正しい語順の配列（Level 1: SVO各1語 / Level 2: 文の構成要素チャンク / Level 3: 1語ずつ / Level 4: 疑問文・否定文）
// roles:  各トークンに対応する文法役割ラベル（解説・ヒント表示用）

window.GENERAL_VERB_REORDER_QUESTIONS = [
  /* =========================================================
   * Level 1：SVO それぞれ1単語（基本3語：だれが・どうする・なにを）18問
   * ========================================================= */
  {
    id: "gv1_01",
    level: 1,
    jp: "私は音楽が好きです。",
    tokens: ["I", "like", "music"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「私は（S）＋ 好きです（V）＋ 音楽が（O）」の順に並べます。",
    explanation: "英語の基本語順は「主語（S）→ 動詞（V）→ 目的語（O）」です。日本語の「音楽が好き」とは動詞と目的語の順番が逆になります。"
  },
  {
    id: "gv1_02",
    level: 1,
    jp: "私たちはサッカーをします。",
    tokens: ["We", "play", "soccer"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "スポーツを「する」は動詞 play を使います。",
    explanation: "「We（私たちは）→ play（する）→ soccer（サッカーを）」と、S → V → O の順に並びます。"
  },
  {
    id: "gv1_03",
    level: 1,
    jp: "あなたはケンを知っています。",
    tokens: ["You", "know", "Ken"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「知っている」を表す一般動詞は know です。",
    explanation: "「You（あなたは）→ know（知っている）→ Ken（ケンを）」の語順です。"
  },
  {
    id: "gv1_04",
    level: 1,
    jp: "彼らは英語を勉強します。",
    tokens: ["They", "study", "English"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「彼らは」は They、「勉強する」は study です。",
    explanation: "「They（彼らは）→ study（勉強する）→ English（英語を）」のSVO語順になります。"
  },
  {
    id: "gv1_05",
    level: 1,
    jp: "私は本を読みます。",
    tokens: ["I", "read", "books"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "主語 I のすぐ後ろに「読む（read）」を置きます。",
    explanation: "「I（私は）→ read（読む）→ books（本を）」の順に並びます。"
  },
  {
    id: "gv1_06",
    level: 1,
    jp: "彼女はテニスをします。",
    tokens: ["She", "plays", "tennis"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「彼女は（She）」が主語なので動詞に s がついた plays が続きます。",
    explanation: "「She（彼女は）→ plays（する）→ tennis（テニスを）」の語順です。"
  },
  {
    id: "gv1_07",
    level: 1,
    jp: "彼はコーヒーを飲みます。",
    tokens: ["He", "drinks", "coffee"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「飲む」は drinks、「コーヒー」は coffee です。",
    explanation: "「He（彼は）→ drinks（飲む）→ coffee（コーヒーを）」と SVO の順に並べます。"
  },
  {
    id: "gv1_08",
    level: 1,
    jp: "生徒たちは先生たちを助けます。",
    tokens: ["Students", "help", "teachers"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "日本語の「生徒たちは（S）→ 助けます（V）→ 先生たちを（O）」の順です。",
    explanation: "主語 Students の後に動詞 help、最後に目的語 teachers を置きます。"
  },
  {
    id: "gv1_09",
    level: 1,
    jp: "私は犬を飼っています（持っています）。",
    tokens: ["I", "have", "dogs"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「飼っている／持っている」は動詞 have を使います。",
    explanation: "「I（私は）→ have（飼っている）→ dogs（犬を）」の順になります。"
  },
  {
    id: "gv1_10",
    level: 1,
    jp: "ユミは漢字を書きます。",
    tokens: ["Yumi", "writes", "kanji"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「ユミは（Yumi）」の後ろに「書く（writes）」を置きます。",
    explanation: "「Yumi（ユミは）→ writes（書く）→ kanji（漢字を）」というSVOの基本形です。"
  },
  {
    id: "gv1_11",
    level: 1,
    jp: "トムは漫画（コミック）を集めています。",
    tokens: ["Tom", "collects", "comics"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「集める」は collects です。",
    explanation: "「Tom（トムは）→ collects（集める）→ comics（漫画を）」の語順です。"
  },
  {
    id: "gv1_12",
    level: 1,
    jp: "私たちは鳥を見ます。",
    tokens: ["We", "watch", "birds"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "じっと「見る／観察する」は watch です。",
    explanation: "「We（私たちは）→ watch（見る）→ birds（鳥を）」のSVO語順です。"
  },
  {
    id: "gv1_13",
    level: 1,
    jp: "ネコは魚を食べます。",
    tokens: ["Cats", "eat", "fish"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「食べる」は eat です。主語は Cats です。",
    explanation: "「Cats（ネコは）→ eat（食べる）→ fish（魚を）」と並べます。"
  },
  {
    id: "gv1_14",
    level: 1,
    jp: "彼女は手紙を送ります。",
    tokens: ["She", "sends", "letters"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「送る」を表す動詞 sends を使います。",
    explanation: "「She（彼女は）→ sends（送る）→ letters（手紙を）」のSVOの文です。"
  },
  {
    id: "gv1_15",
    level: 1,
    jp: "あなたは自転車が必要です。",
    tokens: ["You", "need", "bicycles"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「必要とする」は動詞 need です。",
    explanation: "「You（あなたは）→ need（必要とする）→ bicycles（自転車を）」の順です。"
  },
  {
    id: "gv1_16",
    level: 1,
    jp: "彼らはラーメンを作ります。",
    tokens: ["They", "cook", "ramen"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「料理する／作る」は cook です。",
    explanation: "「They（彼らは）→ cook（作る）→ ramen（ラーメンを）」の語順になります。"
  },
  {
    id: "gv1_17",
    level: 1,
    jp: "ケンはリンゴを洗います。",
    tokens: ["Ken", "washes", "apples"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「洗う」は washes です。",
    explanation: "「Ken（ケンは）→ washes（洗う）→ apples（リンゴを）」のSVO語順です。"
  },
  {
    id: "gv1_18",
    level: 1,
    jp: "私はスポーツを楽しみます。",
    tokens: ["I", "enjoy", "sports"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞）", "O（目的語）"],
    hint: "「楽しむ」は enjoy、「スポーツ」は sports です。",
    explanation: "「I（私は）→ enjoy（楽しむ）→ sports（スポーツを）」の順になります。"
  },

  /* =========================================================
   * Level 2：文の構成要素（意味のまとまり）ごとの並べ替え 18問
   * ========================================================= */
  {
    id: "gv2_01",
    level: 2,
    jp: "あそこを走っている少年は、おいしい日本食をとても上手に作ることができます。",
    tokens: ["The boy running over there", "can", "cook", "delicious Japanese food", "very well"],
    punctuation: ".",
    roles: ["S（主語句）", "助動詞", "V（動詞）", "O（目的語句）", "M（様子・修飾）"],
    hint: "「あそこを走っている少年は（S）＋ できる（can）＋ 作る（cook）＋ おいしい日本食を（O）＋ とても上手に（M）」の5ブロックです。",
    explanation: "長い主語（The boy running over there）の後、助動詞 can ＋ 動詞の原形 cook が続き、目的語（delicious Japanese food）、最後に様子を表す語句（very well）を置きます。"
  },
  {
    id: "gv2_02",
    level: 2,
    jp: "私の妹は毎日放課後に公園で友達とテニスをします。",
    tokens: ["My younger sister", "plays", "tennis", "with her friends", "at the park", "every day"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "O（目的語）", "M（だれと）", "M（場所）", "M（時）"],
    hint: "後半の飾り言葉は「だれと → 場所 → 時」の順に並べると自然な英語になります。",
    explanation: "SVO（My younger sister plays tennis）を作ったあと、「だれと（with her friends）」「どこで（at the park）」「いつ（every day）」の順につなげます。"
  },
  {
    id: "gv2_03",
    level: 2,
    jp: "メガネをかけた背の高い男性は、私たちの学校で英語を教えています。",
    tokens: ["The tall man with glasses", "teaches", "English", "to junior high students", "at our school"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "O（目的語）", "M（だれに）", "M（場所）"],
    hint: "主語は「メガネをかけた背の高い男性」。何を教えるか（English）の後に相手と場所を置きます。",
    explanation: "名詞句「The tall man with glasses」が全体の主語（S）になり、teaches（V）→ English（O）の後ろに修飾語句が続きます。"
  },
  {
    id: "gv2_04",
    level: 2,
    jp: "たくさんの学生が先週京都の古いお寺を訪れました。",
    tokens: ["Many high school students", "visited", "the old temple", "in Kyoto", "last week"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "O（目的語句）", "M（場所）", "M（時）"],
    hint: "主語 → 動詞(visited) → 目的語(古いお寺) → 場所 → 時 の順です。",
    explanation: "「とき（last week）」を表す言葉は文の一番最後に置くのが英語の基本ルールです。"
  },
  {
    id: "gv2_05",
    level: 2,
    jp: "東京に住んでいる私の兄は、来月大阪で新しい仕事を始めます。",
    tokens: ["My older brother living in Tokyo", "will", "start", "a new job", "in Osaka", "next month"],
    punctuation: ".",
    roles: ["S（主語句）", "助動詞", "V（動詞）", "O（目的語句）", "M（場所）", "M（時）"],
    hint: "「東京に住んでいる私の兄」が長い主語、未来の will の後に動詞の原形 start が続きます。",
    explanation: "主語句＋助動詞 will＋動詞 start＋目的語句 a new job＋場所（in Osaka）＋時（next month）の順です。"
  },
  {
    id: "gv2_06",
    level: 2,
    jp: "私たちのサッカーチームのキャプテンは、週末にいつも早起きします。",
    tokens: ["The captain of our soccer team", "always", "gets up", "early in the morning", "on weekends"],
    punctuation: ".",
    roles: ["S（主語句）", "頻度副詞", "V（句動詞）", "M（時間）", "M（時）"],
    hint: "頻度を表す always は一般動詞（gets up）のすぐ前に置きます。",
    explanation: "主語（The captain of our soccer team）の後ろに頻度副詞 always、続いて動詞 gets up、最後に朝早く・週末をのまとまりを並べます。"
  },
  {
    id: "gv2_07",
    level: 2,
    jp: "母は家族みんなのために台所で温かいスープを作ってくれます。",
    tokens: ["My mother", "often", "makes", "warm vegetable soup", "for our family", "in the kitchen"],
    punctuation: ".",
    roles: ["S（主語句）", "頻度副詞", "V（動詞）", "O（目的語句）", "M（だれのために）", "M（場所）"],
    hint: "often は一般動詞 makes の前に置きます。作ったもの（warm vegetable soup）が O です。",
    explanation: "「My mother often makes warm vegetable soup」を核にして、for our family と in the kitchen を後ろに付けます。"
  },
  {
    id: "gv2_08",
    level: 2,
    jp: "あの白い犬は毎朝公園の池のまわりをうれしそうに走ります。",
    tokens: ["That cute white dog", "runs", "around the pond", "in the park", "happily", "every morning"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "M（場所1）", "M（場所2）", "M（様子）", "M（時）"],
    hint: "「そのかわいい白い犬は（S）＋ 走る（V）＋ 池のまわり（場所）…」の順です。",
    explanation: "自動詞 runs の後ろに「池のまわり → 公園の中 → うれしそうに → 毎朝」と状況を補足するまとまりを続けます。"
  },
  {
    id: "gv2_09",
    level: 2,
    jp: "あなたのお父さんは次の日曜日に駅まで車で私を送ることができます。",
    tokens: ["Your father", "can", "drive", "me", "to the train station", "next Sunday"],
    punctuation: ".",
    roles: ["S（主語句）", "助動詞", "V（動詞）", "O（目的語）", "M（場所）", "M（時）"],
    hint: "「Your father（S）＋ can（助動詞）＋ drive（V）＋ me（O）」が中心の骨組みです。",
    explanation: "drive ＋ 人 ＋ to 場所 で「人を場所まで車で送る」という表現になります。"
  },
  {
    id: "gv2_10",
    level: 2,
    jp: "ギターを弾いている少女は、有名な英語の歌をとてもきれいな声で歌います。",
    tokens: ["The girl playing the guitar", "sings", "famous English songs", "in a clear voice"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "O（目的語句）", "M（様子）"],
    hint: "「ギターを弾いている少女」までが主語（S）で、1つのまとまりです。",
    explanation: "分詞を含む主語（The girl playing the guitar）＋ 動詞（sings）＋ 目的語（famous English songs）＋ 様子（in a clear voice）で文が完成します。"
  },
  {
    id: "gv2_11",
    level: 2,
    jp: "私たちのクラスメイトたちは文化祭のために教室でポスターを描きました。",
    tokens: ["Our classmates", "drew", "colorful posters", "in the classroom", "for the school festival"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞・過去）", "O（目的語句）", "M（場所）", "M（目的）"],
    hint: "「描きました」は draw の過去形 drew を使います。",
    explanation: "SVO（Our classmates drew colorful posters）に場所と目的のまとまりが続きます。"
  },
  {
    id: "gv2_12",
    level: 2,
    jp: "ケンジとユカは図書館で理科の宿題を一緒にしなければなりません。",
    tokens: ["Kenji and Yuka", "must", "finish", "their science homework", "together", "at the library"],
    punctuation: ".",
    roles: ["S（主語句）", "助動詞", "V（動詞）", "O（目的語句）", "M（様子）", "M（場所）"],
    hint: "「〜しなければならない」は助動詞 must を使い、動詞の原形 finish が続きます。",
    explanation: "「主語 ＋ must ＋ finish ＋ 宿題」という骨組みの後ろに、together と場所（at the library）を並べます。"
  },
  {
    id: "gv2_13",
    level: 2,
    jp: "その小さな喫茶店は日曜日以外の毎日おいしいパンを売っています。",
    tokens: ["That small cafe", "sells", "freshly baked bread", "every day", "except Sunday"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "O（目的語句）", "M（時）", "M（例外）"],
    hint: "「その小さな喫茶店は（S）＋ 売っている（sells）＋ 焼きたてのパンを（O）」が中心です。",
    explanation: "主語が単数のため sells に s がつきます。その後ろに目的語・頻度・例外表現を置きます。"
  },
  {
    id: "gv2_14",
    level: 2,
    jp: "日本の多くの若者がスマートフォンを使ってニュースを毎朝読みます。",
    tokens: ["Many young people in Japan", "read", "the daily news", "on their smartphones", "every morning"],
    punctuation: ".",
    roles: ["S（主語句）", "V（動詞）", "O（目的語句）", "M（手段）", "M（時）"],
    hint: "「日本の多くの若者」全体が主語（S）のまとまりです。",
    explanation: "「Many young people in Japan（S）＋ read（V）＋ the daily news（O）」に手段と時が続きます。"
  },
  {
    id: "gv2_15",
    level: 2,
    jp: "あの新しいカメラを使えば、誰でも美しい星空を簡単に撮ることができます。",
    tokens: ["Everyone", "can", "take", "amazing photos of stars", "easily", "with that new camera"],
    punctuation: ".",
    roles: ["S（主語）", "助動詞", "V（動詞）", "O（目的語句）", "M（様子）", "M（道具）"],
    hint: "英語の主語は「誰でも（Everyone）」です。道具を表す with that new camera は後ろに置きます。",
    explanation: "日本語では条件のように始まる文でも、英語では人（Everyone）を主語にして can take ... と組み立てるのが自然です。"
  },
  {
    id: "gv2_16",
    level: 2,
    jp: "隣の席に座っている少年は、休み時間にいつもおもしろい本を読んでいます。",
    tokens: ["The boy sitting next to me", "always", "reads", "interesting mystery books", "during the break"],
    punctuation: ".",
    roles: ["S（主語句）", "頻度副詞", "V（動詞）", "O（目的語句）", "M（時）"],
    hint: "「隣の席に座っている少年」が主語、そのあとに always ＋ reads がきます。",
    explanation: "主語句（The boy sitting next to me）＋ 頻度副詞（always）＋ 動詞（reads）＋ 目的語句 ＋ 時のまとまりです。"
  },
  {
    id: "gv2_17",
    level: 2,
    jp: "私たちのクラスは来週の金曜日に新しい転校生を温かく迎える予定です。",
    tokens: ["Our class", "will", "warmly", "welcome", "the new transfer student", "next Friday"],
    punctuation: ".",
    roles: ["S（主語句）", "助動詞", "M（様子）", "V（動詞）", "O（目的語句）", "M（時）"],
    hint: "未来の助動詞 will と動詞 welcome の間に「温かく（warmly）」が入ります。",
    explanation: "助動詞 will があるとき、程度や様子を表す副詞（warmly）は will と一般動詞の間に置くことができます。"
  },
  {
    id: "gv2_18",
    level: 2,
    jp: "彼女は家族へのクリスマスプレゼントを選ぶために大きなデパートへ行きました。",
    tokens: ["She", "went", "to the big department store", "to buy", "presents for her family"],
    punctuation: ".",
    roles: ["S（主語）", "V（動詞・過去）", "M（場所）", "目的（不定詞）", "O（目的語句）"],
    hint: "「行きました（went）」＋「場所（to ...）」のあとに「買うために（to buy ...）」をつなげます。",
    explanation: "不定詞の副詞的用法「to buy ＋ presents for her family（家族へのプレゼントを買うために）」が後半のまとまりになります。"
  },

  /* =========================================================
   * Level 3：単語ごとの並べ替え（1単語＝1ボタン）18問
   * ========================================================= */
  {
    id: "gv3_01",
    level: 3,
    jp: "あそこを走っている少年は、おいしい日本食をとても上手に作ることができます。",
    tokens: ["The", "boy", "running", "over", "there", "can", "cook", "delicious", "Japanese", "food", "very", "well"],
    punctuation: ".",
    roles: ["冠詞", "名詞", "分詞", "副詞", "副詞", "助動詞", "動詞", "形容詞", "形容詞", "名詞", "副詞", "副詞"],
    hint: "Level 2 と同じ文を1語ずつ組み立てます。「The boy running over there」で主語を作ったあと can cook と続けよう。",
    explanation: "文頭から「主語（The boy running over there）＋ 助動詞・動詞（can cook）＋ 目的語（delicious Japanese food）＋ 修飾語（very well）」の順に1語ずつ繋ぎます。"
  },
  {
    id: "gv3_02",
    level: 3,
    jp: "私は毎日放課後に友達と公園でテニスをします。",
    tokens: ["I", "play", "tennis", "with", "my", "friends", "at", "the", "park", "every", "day"],
    punctuation: ".",
    roles: ["主語", "動詞", "目的語", "前置詞", "所有格", "名詞", "前置詞", "冠詞", "名詞", "形容詞", "名詞"],
    hint: "I play tennis のあとに「with my friends」「at the park」「every day」の塊をイメージして並べましょう。",
    explanation: "「I play tennis（SVO）＋ with my friends（だれと）＋ at the park（どこで）＋ every day（いつ）」の語順です。"
  },
  {
    id: "gv3_03",
    level: 3,
    jp: "私の兄は毎週日曜日の朝に川沿いを走ります。",
    tokens: ["My", "brother", "runs", "along", "the", "river", "every", "Sunday", "morning"],
    punctuation: ".",
    roles: ["所有格", "名詞", "動詞", "前置詞", "冠詞", "名詞", "形容詞", "名詞", "名詞"],
    hint: "「〜に沿って」は前置詞 along を使います。時を表す表現は最後です。",
    explanation: "「My brother runs（SV）＋ along the river（場所）＋ every Sunday morning（時）」の順に並べます。"
  },
  {
    id: "gv3_04",
    level: 3,
    jp: "彼女は今、自分の部屋で熱心に英語を勉強しています。",
    tokens: ["She", "studies", "English", "very", "hard", "in", "her", "room", "now"],
    punctuation: ".",
    roles: ["主語", "動詞", "目的語", "副詞", "副詞", "前置詞", "所有格", "名詞", "副詞"],
    hint: "「とても一生懸命」は very hard です。場所（in her room）より前でも、後ろに時（now）を置きます。",
    explanation: "「She studies English（SVO）＋ very hard（程度）＋ in her room（場所）＋ now（時）」となります。"
  },
  {
    id: "gv3_05",
    level: 3,
    jp: "私たちは昨日図書館でとてもおもしろい本を見つけました。",
    tokens: ["We", "found", "a", "very", "interesting", "book", "at", "the", "library", "yesterday"],
    punctuation: ".",
    roles: ["主語", "動詞", "冠詞", "副詞", "形容詞", "名詞", "前置詞", "冠詞", "名詞", "副詞"],
    hint: "find の過去形 found を使います。a ＋ 副詞 ＋ 形容詞 ＋ 名詞 の語順に注意。",
    explanation: "「We found a very interesting book」で SVO を作り、後ろに場所と昨日（yesterday）を置きます。"
  },
  {
    id: "gv3_06",
    level: 3,
    jp: "あなたの妹はピアノをとても上手に弾くことができます。",
    tokens: ["Your", "sister", "can", "play", "the", "piano", "very", "well"],
    punctuation: ".",
    roles: ["所有格", "名詞", "助動詞", "動詞", "冠詞", "名詞", "副詞", "副詞"],
    hint: "楽器を弾くときは play the piano のように the が必要です。",
    explanation: "「Your sister can play the piano」の後ろに、程度を表す very well を置きます。"
  },
  {
    id: "gv3_07",
    level: 3,
    jp: "ケンは毎朝学校へ行く前に朝ごはんを食べます。",
    tokens: ["Ken", "eats", "breakfast", "before", "school", "every", "morning"],
    punctuation: ".",
    roles: ["主語", "動詞", "目的語", "前置詞", "名詞", "形容詞", "名詞"],
    hint: "「学校のまえに」は before school です。",
    explanation: "「Ken eats breakfast（SVO）」の後ろに before school と every morning を続けます。"
  },
  {
    id: "gv3_08",
    level: 3,
    jp: "彼らは来週の土曜日に新しい映画を見るつもりです。",
    tokens: ["They", "will", "watch", "a", "new", "movie", "next", "Saturday"],
    punctuation: ".",
    roles: ["主語", "助動詞", "動詞", "冠詞", "形容詞", "名詞", "形容詞", "名詞"],
    hint: "未来を表す will の後ろは動詞の原形 watch です。",
    explanation: "「They will watch a new movie ＋ next Saturday」の順になります。"
  },
  {
    id: "gv3_09",
    level: 3,
    jp: "私の父は東京にある大きな会社で働いています。",
    tokens: ["My", "father", "works", "at", "a", "big", "company", "in", "Tokyo"],
    punctuation: ".",
    roles: ["所有格", "名詞", "動詞", "前置詞", "冠詞", "形容詞", "名詞", "前置詞", "名詞"],
    hint: "小さい場所（at a big company）から大きな場所（in Tokyo）の順に並べます。",
    explanation: "「My father works」の後ろに「at a big company in Tokyo」という場所の修飾語が続きます。"
  },
  {
    id: "gv3_10",
    level: 3,
    jp: "この電車は毎朝7時にこの駅を出発します。",
    tokens: ["This", "train", "leaves", "this", "station", "at", "seven", "every", "morning"],
    punctuation: ".",
    roles: ["指示形容詞", "名詞", "動詞", "指示形容詞", "名詞", "前置詞", "数詞", "形容詞", "名詞"],
    hint: "「（場所）を出発する」は leave ＋ 場所 です（前置詞は不要）。",
    explanation: "「This train leaves this station（SVO）」に時刻 at seven と every morning が続きます。"
  },
  {
    id: "gv3_11",
    level: 3,
    jp: "私は冬休みに家族と北海道を訪れたいです。",
    tokens: ["I", "want", "to", "visit", "Hokkaido", "with", "my", "family", "this", "winter"],
    punctuation: ".",
    roles: ["主語", "動詞", "不定詞", "動詞", "目的語", "前置詞", "所有格", "名詞", "指示形容詞", "名詞"],
    hint: "「〜したい」は want to ＋ 動詞の原形 を使います。",
    explanation: "「I want to visit Hokkaido」の後ろに「with my family」「this winter」を並べます。"
  },
  {
    id: "gv3_12",
    level: 3,
    jp: "窓のそばに立っている少女は私に微笑みました。",
    tokens: ["The", "girl", "standing", "by", "the", "window", "smiled", "at", "me"],
    punctuation: ".",
    roles: ["冠詞", "名詞", "分詞", "前置詞", "冠詞", "名詞", "動詞", "前置詞", "代名詞"],
    hint: "「窓のそばに立っている少女」までで6単語の主語を作ります。",
    explanation: "「The girl standing by the window」が主語、動詞が smiled、at me が「私に向かって」です。"
  },
  {
    id: "gv3_13",
    level: 3,
    jp: "先生は私たちにとてもわかりやすい方法で歴史を教えてくれます。",
    tokens: ["Our", "teacher", "teaches", "us", "history", "in", "a", "clear", "way"],
    punctuation: ".",
    roles: ["所有格", "名詞", "動詞", "目的語1", "目的語2", "前置詞", "冠詞", "形容詞", "名詞"],
    hint: "teach ＋ 人（us）＋ 教科（history）で「人に教科を教える」になります。",
    explanation: "SVOO文型「Our teacher teaches us history」に「in a clear way（わかりやすい方法で）」が続きます。"
  },
  {
    id: "gv3_14",
    level: 3,
    jp: "あなたは図書館の中では他の人のために静かに話さなければなりません。",
    tokens: ["You", "must", "speak", "quietly", "inside", "the", "library"],
    punctuation: ".",
    roles: ["主語", "助動詞", "動詞", "副詞", "前置詞", "冠詞", "名詞"],
    hint: "「静かに話す」は speak quietly、「図書館の中で」は inside the library です。",
    explanation: "「You must speak quietly」のあとに場所を表す「inside the library」を置きます。"
  },
  {
    id: "gv3_15",
    level: 3,
    jp: "たくさんの子どもたちが昼休みに校庭で楽しく遊んでいます。",
    tokens: ["Many", "children", "play", "games", "happily", "on", "the", "school", "ground"],
    punctuation: ".",
    roles: ["形容詞", "名詞", "動詞", "目的語", "副詞", "前置詞", "冠詞", "名詞", "名詞"],
    hint: "「校庭で」は on the school ground です。",
    explanation: "「Many children play games happily」＋「on the school ground」の順になります。"
  },
  {
    id: "gv3_16",
    level: 3,
    jp: "私は母に誕生日プレゼントとして白いカバンを買いました。",
    tokens: ["I", "bought", "my", "mother", "a", "white", "bag", "for", "her", "birthday"],
    punctuation: ".",
    roles: ["主語", "動詞・過去", "所有格", "名詞", "冠詞", "形容詞", "名詞", "前置詞", "所有格", "名詞"],
    hint: "「buy ＋ 人 ＋ 物」の順で「人に物を買う」を作ります。",
    explanation: "「I bought my mother a white bag（SVOO）」＋「for her birthday」の語順です。"
  },
  {
    id: "gv3_17",
    level: 3,
    jp: "トムは昨夜寝る前に自分のカバンの中身を丁寧に確認しました。",
    tokens: ["Tom", "carefully", "checked", "his", "school", "bag", "last", "night"],
    punctuation: ".",
    roles: ["主語", "副詞", "動詞・過去", "所有格", "名詞", "名詞", "形容詞", "名詞"],
    hint: "「注意深く・丁寧に」を表す副詞 carefully は動詞 checked の前に置けます。",
    explanation: "「Tom carefully checked his school bag ＋ last night」という語順です。"
  },
  {
    id: "gv3_18",
    level: 3,
    jp: "私たちは毎朝学校へ行く途中で大きな白い犬を見かけます。",
    tokens: ["We", "see", "a", "big", "white", "dog", "on", "our", "way", "to", "school"],
    punctuation: ".",
    roles: ["主語", "動詞", "冠詞", "形容詞", "形容詞", "名詞", "前置詞", "所有格", "名詞", "前置詞", "名詞"],
    hint: "「学校へ行く途中で」は on our way to school です。",
    explanation: "「We see a big white dog」の後ろに「on our way to school」をつなげます。"
  },

  /* =========================================================
   * Level 4：疑問文・否定文の並べ替え 18問
   * ========================================================= */
  {
    id: "gv4_01",
    level: 4,
    subtype: "question",
    jp: "あなたは放課後に英語を勉強しますか。",
    tokens: ["Do", "you", "study", "English", "after", "school"],
    punctuation: "?",
    roles: ["助動詞", "主語", "動詞(原形)", "目的語", "前置詞", "名詞"],
    hint: "一般動詞の疑問文なので、文頭に Do を置き、そのあとに主語 you ＋ 動詞の原形 study を続けます。",
    explanation: "一般動詞（現在形・主語 you）の疑問文は「Do ＋ 主語 ＋ 動詞の原形 ...?」の形で作ります。"
  },
  {
    id: "gv4_02",
    level: 4,
    subtype: "negative",
    jp: "私は朝コーヒーを飲みません。",
    tokens: ["I", "do", "not", "drink", "coffee", "in", "the", "morning"],
    punctuation: ".",
    roles: ["主語", "助動詞", "否定語", "動詞(原形)", "目的語", "前置詞", "冠詞", "名詞"],
    hint: "一般動詞の否定文では、動詞の前に do not を置きます。",
    explanation: "「I do not drink coffee」で「私はコーヒーを飲みません」となり、後ろに時間帯を続けます。"
  },
  {
    id: "gv4_03",
    level: 4,
    subtype: "question",
    jp: "ケンは毎朝音楽を聴きますか。",
    tokens: ["Does", "Ken", "listen", "to", "music", "every", "morning"],
    punctuation: "?",
    roles: ["助動詞(3単現)", "主語", "動詞(原形)", "前置詞", "目的語", "形容詞", "名詞"],
    hint: "主語が Ken（三人称単数）なので、文頭は Does にし、動詞 listen には s を付けません。",
    explanation: "Does で始まる疑問文では、動詞は必ず原形（listen）に戻ります。listen to music で「音楽を聴く」です。"
  },
  {
    id: "gv4_04",
    level: 4,
    subtype: "negative",
    jp: "彼女は休日でもあまりテレビを見ません。",
    tokens: ["She", "does", "not", "watch", "TV", "very", "much"],
    punctuation: ".",
    roles: ["主語", "助動詞(3単現)", "否定語", "動詞(原形)", "目的語", "副詞", "副詞"],
    hint: "主語が She なので does not を使い、動詞は原形の watch にします。",
    explanation: "「not ... very much」で「あまり〜ない」という部分否定の自然な表現になります。"
  },
  {
    id: "gv4_05",
    level: 4,
    subtype: "question",
    jp: "あなたは昨日の夜、数学の宿題をしましたか。",
    tokens: ["Did", "you", "do", "your", "math", "homework", "last", "night"],
    punctuation: "?",
    roles: ["助動詞(過去)", "主語", "動詞(原形)", "所有格", "名詞", "名詞", "形容詞", "名詞"],
    hint: "過去の疑問文は文頭を Did にし、後ろの動詞は原形（do）にします。",
    explanation: "最初の Did が疑問文の目印、3番目の do が「（宿題を）する」という一般動詞です。"
  },
  {
    id: "gv4_06",
    level: 4,
    subtype: "negative",
    jp: "私たちは先週の日曜日、公園へ行きませんでした。",
    tokens: ["We", "did", "not", "go", "to", "the", "park", "last", "Sunday"],
    punctuation: ".",
    roles: ["主語", "助動詞(過去)", "否定語", "動詞(原形)", "前置詞", "冠詞", "名詞", "形容詞", "名詞"],
    hint: "過去の否定文は「did not ＋ 動詞の原形（go）」を使います。",
    explanation: "did not の後ろは過去形 went ではなく原形の go になる点に注意しましょう。"
  },
  {
    id: "gv4_07",
    level: 4,
    subtype: "question",
    jp: "あなたの妹は何の食べ物が好きですか。",
    tokens: ["What", "food", "does", "your", "sister", "like"],
    punctuation: "?",
    roles: ["疑問詞", "名詞", "助動詞", "所有格", "名詞", "動詞(原形)"],
    hint: "「何の食べ物」で What food を文頭に置き、その直後に does your sister like を続けます。",
    explanation: "疑問詞＋名詞（What food）に続いて、「does ＋ 主語（your sister）＋ 原形（like）」の疑問文の語順になります。"
  },
  {
    id: "gv4_08",
    level: 4,
    subtype: "question",
    jp: "彼らはどこでいつも昼食を食べますか。",
    tokens: ["Where", "do", "they", "usually", "eat", "lunch"],
    punctuation: "?",
    roles: ["疑問詞", "助動詞", "主語", "頻度副詞", "動詞(原形)", "目的語"],
    hint: "場所を聞く疑問詞 Where のあとに、do ＋ they ＋ usually ＋ eat と続けます。",
    explanation: "「Where do they ...?」の疑問文で、頻度を表す usually は一般動詞 eat のすぐ前に置きます。"
  },
  {
    id: "gv4_09",
    level: 4,
    subtype: "negative",
    jp: "トムはプールであまり上手に泳ぐことができません。",
    tokens: ["Tom", "cannot", "swim", "very", "well", "in", "the", "pool"],
    punctuation: ".",
    roles: ["主語", "助動詞(否定)", "動詞(原形)", "副詞", "副詞", "前置詞", "冠詞", "名詞"],
    hint: "助動詞 can の否定形は cannot、後ろは原形の swim です。",
    explanation: "助動詞を含む文を否定文にするときは、do/does は使わず助動詞の後ろに not を置きます（can + not = cannot）。"
  },
  {
    id: "gv4_10",
    level: 4,
    subtype: "question",
    jp: "あそこに立っている男の子を知っていますか。",
    tokens: ["Do", "you", "know", "the", "boy", "standing", "over", "there"],
    punctuation: "?",
    roles: ["助動詞", "主語", "動詞(原形)", "冠詞", "名詞", "分詞", "副詞", "副詞"],
    hint: "まず「Do you know」で「あなたは知っていますか」を作り、後ろに「あそこに立っている男の子」を置きます。",
    explanation: "目的語が長い名詞句（the boy standing over there）になっている疑問文です。"
  },
  {
    id: "gv4_11",
    level: 4,
    subtype: "negative",
    jp: "私の兄はこの本を読み終えませんでした。",
    tokens: ["My", "brother", "did", "not", "finish", "reading", "this", "book"],
    punctuation: ".",
    roles: ["所有格", "名詞", "助動詞(過去)", "否定語", "動詞(原形)", "動名詞", "指示形容詞", "名詞"],
    hint: "過去の否定なので did not finish を使い、後ろに「読むこと（reading）」を続けます。",
    explanation: "「My brother did not finish」の後ろに動名詞句 reading this book が続きます。"
  },
  {
    id: "gv4_12",
    level: 4,
    subtype: "question",
    jp: "あなたはいつ京都のおばあちゃんを訪ねる予定ですか。",
    tokens: ["When", "will", "you", "visit", "your", "grandmother", "in", "Kyoto"],
    punctuation: "?",
    roles: ["疑問詞", "助動詞(未来)", "主語", "動詞(原形)", "所有格", "名詞", "前置詞", "名詞"],
    hint: "「いつ」を聞く When の後ろに、未来の疑問文「will you visit ...?」を続けます。",
    explanation: "助動詞 will の疑問文は will を主語の前に出し、動詞は原形（visit）を使います。"
  },
  {
    id: "gv4_13",
    level: 4,
    subtype: "negative",
    jp: "この店の従業員は日曜日に店を開けません。",
    tokens: ["The", "workers", "do", "not", "open", "the", "shop", "on", "Sundays"],
    punctuation: ".",
    roles: ["冠詞", "名詞(複数)", "助動詞", "否定語", "動詞(原形)", "冠詞", "名詞", "前置詞", "名詞"],
    hint: "主語が複数（The workers）なので否定には do not を使います。",
    explanation: "主語が複数のときは三人称でも does ではなく do not ＋ 原形 open になります。"
  },
  {
    id: "gv4_14",
    level: 4,
    subtype: "question",
    jp: "なぜユミは昨日部活動に参加しなかったのですか。",
    tokens: ["Why", "didn't", "Yumi", "join", "the", "club", "yesterday"],
    punctuation: "?",
    roles: ["疑問詞", "助動詞(過去・否定)", "主語", "動詞(原形)", "冠詞", "名詞", "副詞"],
    hint: "「なぜ〜しなかったのですか」は Why didn't ＋ 主語 ＋ 動詞の原形 の語順にします。",
    explanation: "疑問詞 Why の後に「didn't ＋ 主語 ＋ 動詞の原形（join）」の否定疑問文が続きます。"
  },
  {
    id: "gv4_15",
    level: 4,
    subtype: "question",
    jp: "ケンとタケシは週末に一緒にオンラインゲームをしますか。",
    tokens: ["Do", "Ken", "and", "Takeshi", "play", "games", "together", "on", "weekends"],
    punctuation: "?",
    roles: ["助動詞", "主語1", "接続詞", "主語2", "動詞(原形)", "目的語", "副詞", "前置詞", "名詞"],
    hint: "「Ken and Takeshi」と2人いるので、文頭は Does ではなく Do を使います。",
    explanation: "主語が複数人（Ken and Takeshi）なので、現在形の疑問文では Do で始めます。"
  },
  {
    id: "gv4_16",
    level: 4,
    subtype: "negative",
    jp: "私の家族は家でペットを1匹も飼っていません。",
    tokens: ["My", "family", "does", "not", "have", "any", "pets", "at", "home"],
    punctuation: ".",
    roles: ["所有格", "名詞", "助動詞(3単現)", "否定語", "動詞(原形)", "形容詞", "名詞", "前置詞", "名詞"],
    hint: "否定文の中で「一つも〜ない」を表すときは some ではなく any を使います。",
    explanation: "「My family」を1つのまとまり（単数扱い）として does not have を続け、目的語に any pets を置きます。"
  },
  {
    id: "gv4_17",
    level: 4,
    subtype: "question",
    jp: "あなたはどうやって毎日学校へ通っていますか。",
    tokens: ["How", "do", "you", "go", "to", "school", "every", "day"],
    punctuation: "?",
    roles: ["疑問詞", "助動詞", "主語", "動詞(原形)", "前置詞", "名詞", "形容詞", "名詞"],
    hint: "交通手段や方法を聞くときは疑問詞 How で始めます。",
    explanation: "「How do you go to school?」で「どうやって学校へ行くのか」を尋ねる定番表現です。"
  },
  {
    id: "gv4_18",
    level: 4,
    subtype: "negative",
    jp: "私はその難しい質問の答えがわかりませんでした。",
    tokens: ["I", "did", "not", "know", "the", "answer", "to", "that", "question"],
    punctuation: ".",
    roles: ["主語", "助動詞(過去)", "否定語", "動詞(原形)", "冠詞", "名詞", "前置詞", "指示形容詞", "名詞"],
    hint: "過去の「わからなかった（知らなかった）」は did not know です。",
    explanation: "「その質問に対する答え」は「the answer to that question」と前置詞 to でつなぎます。"
  }
];
