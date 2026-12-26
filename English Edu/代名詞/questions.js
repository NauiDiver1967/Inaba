// 代名詞の一覧定義と内蔵問題バンク（中学1年・中学2・3年・高校レベル 全70問）

window.PRONOUN_COLUMNS = [
  { key: "subject", label: "主格", sub: "〜は・が" },
  { key: "possessive", label: "所有格", sub: "〜の" },
  { key: "object", label: "目的格", sub: "〜を・に" },
  { key: "possessivePronoun", label: "所有代名詞", sub: "〜のもの" },
  { key: "reflexive", label: "再帰代名詞", sub: "〜自身", optional: true }
];

window.PRONOUN_ROWS = [
  {
    id: "i",
    label: "1人称単数",
    ja: "私",
    forms: {
      subject: "I",
      possessive: "my",
      object: "me",
      possessivePronoun: "mine",
      reflexive: "myself"
    }
  },
  {
    id: "you",
    label: "2人称単数",
    ja: "あなた",
    forms: {
      subject: "you",
      possessive: "your",
      object: "you",
      possessivePronoun: "yours",
      reflexive: "yourself"
    }
  },
  {
    id: "he",
    label: "3人称単数(男)",
    ja: "彼",
    forms: {
      subject: "he",
      possessive: "his",
      object: "him",
      possessivePronoun: "his",
      reflexive: "himself"
    }
  },
  {
    id: "she",
    label: "3人称単数(女)",
    ja: "彼女",
    forms: {
      subject: "she",
      possessive: "her",
      object: "her",
      possessivePronoun: "hers",
      reflexive: "herself"
    }
  },
  {
    id: "it",
    label: "3人称単数(モノ)",
    ja: "それ",
    forms: {
      subject: "it",
      possessive: "its",
      object: "it",
      possessivePronoun: null,
      reflexive: "itself"
    }
  },
  {
    id: "we",
    label: "1人称複数",
    ja: "私たち",
    forms: {
      subject: "we",
      possessive: "our",
      object: "us",
      possessivePronoun: "ours",
      reflexive: "ourselves"
    }
  },
  {
    id: "you_plural",
    label: "2人称複数",
    ja: "あなたたち",
    forms: {
      subject: "you",
      possessive: "your",
      object: "you",
      possessivePronoun: "yours",
      reflexive: "yourselves"
    }
  },
  {
    id: "they",
    label: "3人称複数",
    ja: "彼ら・彼女ら",
    forms: {
      subject: "they",
      possessive: "their",
      object: "them",
      possessivePronoun: "theirs",
      reflexive: "themselves"
    }
  }
];

// 格キーから日本語ラベルを取得するマップ
window.CASE_LABEL_MAP = {
  subject: "主格",
  possessive: "所有格",
  object: "目的格",
  possessivePronoun: "所有代名詞",
  reflexive: "再帰代名詞"
};

// 難易度ラベルマップ
window.PRONOUN_LEVEL_LABELS = {
  jhs1: "中学1年",
  jhs23: "中学2・3年",
  high: "高校"
};

// 内蔵問題バンク（計70問：jhs1=22問, jhs23=24問, high=24問）
window.BUILTIN_QUESTIONS = [
  /* =========================================================
   * 中学1年レベル (jhs1: 22問)
   * 学習範囲：be動詞・現在形の一般動詞（3単現含む）・命令文・Let's のみ
   * ========================================================= */
  // --- 主格 (7問) ---
  {
    sentence: "___ play tennis after school.",
    translation: "私は放課後にテニスをします。",
    answer: "I",
    caseType: "subject",
    level: "jhs1",
    explanation: "文の主語（私は）の位置なので、1人称単数の主格「I」を使います。"
  },
  {
    sentence: "___ are a kind student.",
    translation: "あなたは親切な生徒です。",
    answer: "you",
    caseType: "subject",
    level: "jhs1",
    explanation: "文の主語（あなたは）の位置なので、2人称の主格「you」を使います。"
  },
  {
    sentence: "___ runs in the park every morning.",
    translation: "彼は毎朝公園を走ります。",
    answer: "he",
    caseType: "subject",
    level: "jhs1",
    explanation: "「彼は」という主語なので、3人称単数男性の主格「he」を使います。"
  },
  {
    sentence: "___ likes music and plays the piano.",
    translation: "彼女は音楽が好きで、ピアノを弾きます。",
    answer: "she",
    caseType: "subject",
    level: "jhs1",
    explanation: "「彼女は」という主語なので、3人称単数女性の主格「she」を使います。"
  },
  {
    sentence: "Look at that dog. ___ is very cute.",
    translation: "あの犬を見て。それはとてもかわいいです。",
    answer: "it",
    caseType: "subject",
    level: "jhs1",
    explanation: "「that dog（それ）」を受ける主語なので、主格「it」を使います。"
  },
  {
    sentence: "___ study English at school.",
    translation: "私たちは学校で英語を勉強します。",
    answer: "we",
    caseType: "subject",
    level: "jhs1",
    explanation: "「私たちは」という主語なので、1人称複数の主格「we」を使います。"
  },
  {
    sentence: "___ live in Tokyo.",
    translation: "彼らは東京に住んでいます。",
    answer: "they",
    caseType: "subject",
    level: "jhs1",
    explanation: "「彼らは」という主語なので、3人称複数の主格「they」を使います。"
  },

  // --- 所有格 (7問) ---
  {
    sentence: "This is ___ new bag.",
    translation: "これは私の新しいかばんです。",
    answer: "my",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞（new bag）の前に置いて「私の〜」を表すので、所有格「my」を使います。"
  },
  {
    sentence: "Is this ___ pen?",
    translation: "これはあなたのペンですか。",
    answer: "your",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 pen の前で「あなたの〜」を表す所有格「your」を使います。"
  },
  {
    sentence: "Tom is in ___ room now.",
    translation: "トムは今、彼の部屋にいます。",
    answer: "his",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 room の前で「彼の〜」を表すので、所有格「his」を使います。"
  },
  {
    sentence: "Yuki loves ___ little cat.",
    translation: "ユキは彼女の小さな猫を大好きです。",
    answer: "her",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞（little cat）の前で「彼女の〜」を表す所有格「her」を使います。"
  },
  {
    sentence: "This cat is cute. Look at ___ small ears.",
    translation: "この猫はかわいいです。それの小さな耳を見て。",
    answer: "its",
    caseType: "possessive",
    level: "jhs1",
    explanation: "動物（この猫）の「それの〜」を表す所有格なので、「its」を使います（it's ではありません）。"
  },
  {
    sentence: "___ school is very big.",
    translation: "私たちの学校はとても大きいです。",
    answer: "our",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 school の前に置いて「私たちの〜」を表す所有格「our」を使います。"
  },
  {
    sentence: "Ken and Mika wash ___ hands before dinner.",
    translation: "ケンとミカは夕食の前に彼らの手を洗います。",
    answer: "their",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 hands の前で「彼らの〜」を表すので、所有格「their」を使います。"
  },

  // --- 目的格 (5問) ---
  {
    sentence: "Please call ___ tonight.",
    translation: "今夜、私に電話してください。",
    answer: "me",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 call の目的語（私に）なので、目的格「me」を使います。"
  },
  {
    sentence: "I have a nice gift for ___.",
    translation: "私はあなたへのすてきなプレゼントを持っています。",
    answer: "you",
    caseType: "object",
    level: "jhs1",
    explanation: "前置詞 for の後ろに置く目的語（あなたに）なので、目的格「you」を使います。"
  },
  {
    sentence: "I like ___ very much. He is my good friend.",
    translation: "私は彼がとても好きです。彼は私のよい友達です。",
    answer: "him",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 like の目的語（彼を）なので、目的格「him」を使います。"
  },
  {
    sentence: "I know ___ well. She is my classmate.",
    translation: "私は彼女をよく知っています。彼女は私のクラスメイトです。",
    answer: "her",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 know の目的語（彼女を）なので、目的格「her」を使います。"
  },
  {
    sentence: "This book is fun. Let's read ___ together.",
    translation: "この本はおもしろいです。一緒にそれを読みましょう。",
    answer: "it",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 read の目的語（それを）なので、目的格「it」を使います。"
  },

  // --- 所有代名詞 (3問) ---
  {
    sentence: "That blue pen is ___.",
    translation: "あの青いペンは私のものです。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "jhs1",
    explanation: "「私のもの（= my pen）」を表すので、所有代名詞「mine」を使います。"
  },
  {
    sentence: "Is this green notebook ___?",
    translation: "この緑のノートはあなたのものですか。",
    answer: "yours",
    caseType: "possessivePronoun",
    level: "jhs1",
    explanation: "「あなたのもの（= your notebook）」を表すので、所有代名詞「yours」を使います。"
  },
  {
    sentence: "My bag is black, and ___ is blue.",
    translation: "私のかばんは黒で、彼女のものは青です。",
    answer: "hers",
    caseType: "possessivePronoun",
    level: "jhs1",
    explanation: "「彼女のもの（= her bag）」を表すので、所有代名詞「hers」を使います。"
  },

  /* =========================================================
   * 中学2・3年レベル (jhs23: 24問)
   * 学習範囲：過去形・過去進行形・未来・接続詞(when/if/because)・
   *          不定詞・動名詞・助動詞・第4文型・受動態・基本の再帰代名詞
   * ========================================================= */
  // --- 主格 (4問) ---
  {
    sentence: "Because it was sunny, ___ went to the park together.",
    translation: "晴れていたので、私たちは一緒に公園へ行きました。",
    answer: "we",
    caseType: "subject",
    level: "jhs23",
    explanation: "主節の主語「私たちは」を表すため、主格「we」が入ります。"
  },
  {
    sentence: "My sister bought a new camera, and ___ takes photos every day.",
    translation: "私の姉は新しいカメラを買い、彼女は毎日写真を撮っています。",
    answer: "she",
    caseType: "subject",
    level: "jhs23",
    explanation: "接続詞 and の後の主語「彼女は」なので、主格「she」を使います。"
  },
  {
    sentence: "When the students arrived at the station, ___ looked very happy.",
    translation: "生徒たちが駅に着いたとき、彼らはとてもうれしそうに見えました。",
    answer: "they",
    caseType: "subject",
    level: "jhs23",
    explanation: "「生徒たち（彼ら）」を指す主語なので、複数形の主格「they」を使います。"
  },
  {
    sentence: "Ken wanted to be a pilot when ___ was twelve years old.",
    translation: "ケンは12歳のとき、パイロットになりたいと思っていました。",
    answer: "he",
    caseType: "subject",
    level: "jhs23",
    explanation: "接続詞 when の中の主語（彼は）なので、主格「he」を使います。"
  },

  // --- 所有格 (4問) ---
  {
    sentence: "I left ___ umbrella on the bus yesterday.",
    translation: "私は昨日、バスの中に私の傘を忘れてしまいました。",
    answer: "my",
    caseType: "possessive",
    level: "jhs23",
    explanation: "名詞 umbrella の前で「私の〜」を表す所有格「my」を使います。"
  },
  {
    sentence: "We should do ___ best for the school sports day.",
    translation: "私たちは学校の体育祭のために最善を尽くすべきです。",
    answer: "our",
    caseType: "possessive",
    level: "jhs23",
    explanation: "「do one's best（最善を尽くす）」の表現で、主語が We なので所有格「our」を使います。"
  },
  {
    sentence: "The students practiced hard for ___ school concert.",
    translation: "生徒たちは彼らの学校のコンサートに向けて一生懸命練習しました。",
    answer: "their",
    caseType: "possessive",
    level: "jhs23",
    explanation: "複数名詞 The students の「彼らの〜」なので、所有格「their」を使います。"
  },
  {
    sentence: "The cat was sleeping quietly in ___ warm basket.",
    translation: "その猫はそれの暖かいカゴの中で静かに眠っていました。",
    answer: "its",
    caseType: "possessive",
    level: "jhs23",
    explanation: "動物（その猫）の「それの〜」を表すため、所有格「its」を使います。"
  },

  // --- 目的格 (5問) ---
  {
    sentence: "Ms. Sato teaches ___ English every Monday.",
    translation: "佐藤先生は毎週月曜日に私たちに英語を教えてくれます。",
    answer: "us",
    caseType: "object",
    level: "jhs23",
    explanation: "「teach ＋ 人 ＋ 物」の第4文型で、人（私たちに）にあたる目的格「us」を使います。"
  },
  {
    sentence: "I bought some cookies and shared ___ with my friends.",
    translation: "私はクッキーをいくつか買い、友達とそれらを分け合いました。",
    answer: "them",
    caseType: "object",
    level: "jhs23",
    explanation: "複数名詞 some cookies を受ける動詞 shared の目的語なので、「them」を使います。"
  },
  {
    sentence: "Thank you for inviting ___ to your birthday party.",
    translation: "私たちをあなたの誕生日パーティーに招待してくれてありがとう。",
    answer: "us",
    caseType: "object",
    level: "jhs23",
    explanation: "動名詞 inviting の目的語（私たちを）なので、目的格「us」を使います。"
  },
  {
    sentence: "My grandfather told ___ an interesting story yesterday.",
    translation: "祖父は昨日、私におもしろい話をしてくれました。",
    answer: "me",
    caseType: "object",
    level: "jhs23",
    explanation: "「tell ＋ 人 ＋ 物」の間接目的語（私に）なので、目的格「me」を使います。"
  },
  {
    sentence: "If you meet Ken and Yumi, please give ___ these tickets.",
    translation: "もしケンとユミに会ったら、彼らにこれらのチケットを渡してください。",
    answer: "them",
    caseType: "object",
    level: "jhs23",
    explanation: "動詞 give の間接目的語（彼らに）なので、複数形の目的格「them」を使います。"
  },

  // --- 所有代名詞 (6問) ---
  {
    sentence: "My bicycle is broken, so may I use ___ to go to the library?",
    translation: "私の自転車が壊れているので、図書館へ行くのにあなたのものを使ってもいいですか。",
    answer: "yours",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「あなたのもの（= your bicycle）」を表す所有代名詞「yours」を使います。"
  },
  {
    sentence: "This tennis racket is not mine. It is ___.",
    translation: "このテニスラケットは私のものではありません。彼のものです。",
    answer: "his",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「彼のもの」を表す所有代名詞は、所有格と同じ形の「his」を使います。"
  },
  {
    sentence: "Their classroom is on the second floor, and ___ is on the third floor.",
    translation: "彼らの教室は2階にあり、私たちのものは3階にあります。",
    answer: "ours",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「私たちのもの（= our classroom）」を表すので、所有代名詞「ours」を使います。"
  },
  {
    sentence: "Our seats are near the window, and ___ are near the door.",
    translation: "私たちの席は窓の近くで、彼らのものはドアの近くです。",
    answer: "theirs",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「彼らのもの（= their seats）」を表すので、所有代名詞「theirs」を使います。"
  },
  {
    sentence: "I couldn't find my pen, so Ken kindly lent me ___.",
    translation: "私はペンが見つからなかったので、ケンが親切に彼のもの（彼のペン）を貸してくれました。",
    answer: "his",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「彼のもの（= his pen）」を表すので、所有代名詞「his」を使います。"
  },
  {
    sentence: "Her umbrella is pink, and ___ is yellow.",
    translation: "彼女の傘はピンクで、私のものは黄色です。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「私のもの（= my umbrella）」を表すので、所有代名詞「mine」を使います。"
  },

  // --- 再帰代名詞 (5問：設定ON時に出題) ---
  {
    sentence: "I made this wooden box by ___ last summer.",
    translation: "私は去年の夏、この木箱を自分自身で（一人で）作りました。",
    answer: "myself",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "「by myself（一人で／自分自身で）」を表す再帰代名詞「myself」を使います。"
  },
  {
    sentence: "Please take care of ___ when you go to Tokyo.",
    translation: "東京へ行くときは、あなた自身の体調に気をつけてください。",
    answer: "yourself",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "命令文の相手（あなた）自身を指すため、再帰代名詞「yourself」を使います。"
  },
  {
    sentence: "He looked at ___ in the mirror before the speech contest.",
    translation: "彼はスピーチコンテストの前に鏡で彼自身を見ました。",
    answer: "himself",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "主語 He と同じ人物を目的語にするため、再帰代名詞「himself」を使います。"
  },
  {
    sentence: "She introduced ___ in English to the new class.",
    translation: "彼女は新しいクラスに英語で彼女自身の自己紹介をしました。",
    answer: "herself",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "「introduce oneself（自己紹介する）」の表現で、主語が She なので「herself」を使います。"
  },
  {
    sentence: "We really enjoyed ___ at the summer festival.",
    translation: "私たちは夏祭りでとても楽しい時間を過ごしました（私たち自身を楽しみました）。",
    answer: "ourselves",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "「enjoy oneself（楽しむ）」の表現で、主語が We なので「ourselves」を使います。"
  },

  /* =========================================================
   * 高校レベル (high: 24問)
   * 学習範囲：仮定法・分詞構文・倒置・形式目的語・動名詞の意味上の主語・
   *          Although/whereas/while対比・二重所有格・強意用法の再帰代名詞
   * ========================================================= */
  // --- 主格 (5問) ---
  {
    sentence: "If ___ had left home earlier, we would have caught the first train.",
    translation: "もし私たちがもっと早く家を出ていたら、始発電車に乗れただろうに。",
    answer: "we",
    caseType: "subject",
    level: "high",
    explanation: "仮定法過去完了の if 節の主語「私たちが」にあたるため、主格「we」が入ります。"
  },
  {
    sentence: "Not only did ___ win the speech contest, but she also got a special prize.",
    translation: "彼女はスピーチコンテストで優勝しただけでなく、特別賞も受賞しました。",
    answer: "she",
    caseType: "subject",
    level: "high",
    explanation: "否定語句 Not only が文頭に出て「did ＋ 主語 ＋ 原形」と倒置した文で、主語「彼女は」の「she」を使います。"
  },
  {
    sentence: "Being moved by the movie, ___ decided to read the original book.",
    translation: "その映画に感動して、彼らは原作の本を読むことにしました。",
    answer: "they",
    caseType: "subject",
    level: "high",
    explanation: "分詞構文に続く主節の主語「彼らは」を表すため、主格「they」を使います。"
  },
  {
    sentence: "No matter how hard ___ tried, he could not solve the math problem.",
    translation: "彼がどれほど一生懸命頑張っても、その数学の問題を解くことはできませんでした。",
    answer: "he",
    caseType: "subject",
    level: "high",
    explanation: "譲歩を表す「No matter how ＋ 副詞 ＋ S ＋ V」の主語（彼は）なので、主格「he」が入ります。"
  },
  {
    sentence: "It is important that ___ check the schedule before the trip.",
    translation: "あなたが旅行の前に予定を確認することが重要です。",
    answer: "you",
    caseType: "subject",
    level: "high",
    explanation: "重要性を表す形容詞 important に続く that 節の主語「あなたが」として主格「you」が入ります。"
  },

  // --- 所有格 (5問) ---
  {
    sentence: "Every company has a responsibility to protect ___ customers' personal data.",
    translation: "どの企業も、自社の（それの）顧客の個人データを守る責任があります。",
    answer: "its",
    caseType: "possessive",
    level: "high",
    explanation: "単数扱いの Every company を受けて「その企業の」を表すため、所有格「its」を使います。"
  },
  {
    sentence: "Despite ___ hard work, the two teams could not reach an agreement.",
    translation: "彼らの懸命な努力にもかかわらず、両チームは合意に至りませんでした。",
    answer: "their",
    caseType: "possessive",
    level: "high",
    explanation: "前置詞 Despite に続く名詞句（hard work）を修飾し、「彼らの」を表す所有格「their」を使います。"
  },
  {
    sentence: "I appreciate ___ taking the time to check my report.",
    translation: "あなたが時間を割いて私のレポートを確認してくれたことに感謝します。",
    answer: "your",
    caseType: "possessive",
    level: "high",
    explanation: "動名詞（taking）の意味上の主語を前に置くため、所有格「your」を使います。"
  },
  {
    sentence: "The teacher praised the girl for ___ clear explanation during the discussion.",
    translation: "先生はその女子生徒の討論でのわかりやすい（彼女の明確な）説明を称賛しました。",
    answer: "her",
    caseType: "possessive",
    level: "high",
    explanation: "名詞句「clear explanation」を修飾し、その女子生徒の「彼女の」を表す所有格「her」を使います。"
  },
  {
    sentence: "In spite of ___ busy schedule, he always finds time to help his students.",
    translation: "彼の忙しいスケジュールにもかかわらず、彼はいつも生徒たちを助ける時間を見つけます。",
    answer: "his",
    caseType: "possessive",
    level: "high",
    explanation: "「In spite of ＋ 所有格 ＋ 名詞」の形で、「彼の」を表す所有格「his」が入ります。"
  },

  // --- 目的格 (5問) ---
  {
    sentence: "Between you and ___, I am not sure if the plan will work.",
    translation: "ここだけの話（あなたと私の間では）、その計画がうまくいくか確信がありません。",
    answer: "me",
    caseType: "object",
    level: "high",
    explanation: "前置詞 between の後ろには必ず目的格を置くため、「I」ではなく「me」を使います。"
  },
  {
    sentence: "The teacher asked ___ to prepare a short presentation in English.",
    translation: "先生は私たちに、英語で短いプレゼンテーションを準備するよう頼みました。",
    answer: "us",
    caseType: "object",
    level: "high",
    explanation: "「ask ＋ 人 ＋ to不定詞（人に〜するよう頼む）」の目的語（私たちに）なので、目的格「us」を使います。"
  },
  {
    sentence: "Because of his great achievements, many young players deeply respect ___.",
    translation: "彼の素晴らしい業績のおかげで、多くの若い選手が彼を深く尊敬しています。",
    answer: "him",
    caseType: "object",
    level: "high",
    explanation: "動詞 respect の目的語（彼を）にあたるため、目的格「him」を使います。"
  },
  {
    sentence: "This new app makes ___ much easier to study English words.",
    translation: "この新しいアプリのおかげで、英単語を勉強すること（それ）がずっと簡単になります。",
    answer: "it",
    caseType: "object",
    level: "high",
    explanation: "「make it ＋ 形容詞 ＋ to不定詞」の形式目的語構文なので、仮の目的語「it」が入ります。"
  },
  {
    sentence: "The club interviewed three students, but none of ___ had any experience.",
    translation: "その部は3人の生徒に面接しましたが、彼らのうち誰も経験がありませんでした。",
    answer: "them",
    caseType: "object",
    level: "high",
    explanation: "前置詞 of の目的語として「3人の生徒（彼ら）」を受けるため、目的格「them」を使います。"
  },

  // --- 所有代名詞 (5問) ---
  {
    sentence: "She compared her report with ___ and noticed several key differences.",
    translation: "彼女は自分のレポートを私のものと比べて、いくつかの重要な違いに気づきました。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "比較対象「私のレポート（= my report）」を1語で言い換える所有代名詞「mine」を使います。"
  },
  {
    sentence: "Your idea is practical, whereas ___ is much more creative.",
    translation: "あなたのアイデアは実用的である一方、彼女のものはずっと独創的です。",
    answer: "hers",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "対比の接続詞 whereas 以下の主語「彼女のアイデア（= her idea）」を表す所有代名詞「hers」を使います。"
  },
  {
    sentence: "A close friend of ___ is studying music in London.",
    translation: "私の親しい友達の一人がロンドンで音楽を学んでいます。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "二重所有格「a ＋ 名詞 ＋ of ＋ 所有代名詞」の表現で、「私の親しい友達の一人」には「mine」を使います。"
  },
  {
    sentence: "Our neighbors have already painted their house, so we will paint ___ next month.",
    translation: "隣人たちはすでに彼らの家を塗り直したので、私たちも来月私たちのもの（私たちの家）を塗り直す予定です。",
    answer: "ours",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "目的語として「私たちの家（= our house）」を指すため、所有代名詞「ours」を使います。"
  },
  {
    sentence: "Our club uses the main gym on Mondays, while ___ uses it on Tuesdays.",
    translation: "私たちの部は月曜日にメイン体育館を使い、一方、彼らのもの（彼らの部）は火曜日に使います。",
    answer: "theirs",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "対比の while 以下で「彼らの部（= their club）」が単数扱い動詞 uses の主語になっており、所有代名詞「theirs」が入ります。"
  },

  // --- 再帰代名詞 (4問：設定ON時に出題) ---
  {
    sentence: "The machine turns ___ off automatically after ten minutes.",
    translation: "その機械は10分後にそれ自身（自動）で電源が切れます。",
    answer: "itself",
    caseType: "reflexive",
    level: "high",
    explanation: "主語 The machine（それ）の電源を自ら切るという意味なので、再帰代名詞「itself」を使います。"
  },
  {
    sentence: "The players encouraged ___ before the final match began.",
    translation: "選手たちは決勝戦が始まる前に彼ら自身を励まし合いました。",
    answer: "themselves",
    caseType: "reflexive",
    level: "high",
    explanation: "主語 The players（彼ら）が目的語と一致するため、複数の再帰代名詞「themselves」を使います。"
  },
  {
    sentence: "You should not blame ___ for a mistake that anyone could make.",
    translation: "誰でも起こしうるミスについて、あなた自身を責めるべきではありません。",
    answer: "yourself",
    caseType: "reflexive",
    level: "high",
    explanation: "「blame oneself（自分を責める）」という表現で、主語が You なので「yourself」を使います。"
  },
  {
    sentence: "The captain ___ came to the station to welcome the new players.",
    translation: "キャプテン自身が新しい選手たちを迎えるために駅へ来ました。",
    answer: "himself",
    caseType: "reflexive",
    level: "high",
    explanation: "主語（男性のキャプテン）を強調する強意用法の再帰代名詞「himself（〜自身が）」です。"
  }
];
