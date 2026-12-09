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
    label: "2人称",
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
   * ========================================================= */
  // --- 主格 (7問) ---
  {
    sentence: "___ play tennis after school every Tuesday.",
    translation: "私は毎週火曜日の放課後にテニスをします。",
    answer: "I",
    caseType: "subject",
    level: "jhs1",
    explanation: "文の主語（私は）の位置なので、1人称単数の主格「I」を使います。"
  },
  {
    sentence: "___ are very good at cooking Japanese food.",
    translation: "あなたは日本料理を作るのがとても上手ですね。",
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
    sentence: "Look at that old clock. ___ still works well.",
    translation: "あの古い時計を見て。それは今でもよく動きます。",
    answer: "it",
    caseType: "subject",
    level: "jhs1",
    explanation: "「that old clock（それ）」を受ける主語なので、主格「it」を使います。"
  },
  {
    sentence: "___ study English at school every day.",
    translation: "私たちは毎日学校で英語を勉強します。",
    answer: "we",
    caseType: "subject",
    level: "jhs1",
    explanation: "「私たちは」という主語なので、1人称複数の主格「we」を使います。"
  },
  {
    sentence: "___ live in a quiet town near the station.",
    translation: "彼らは駅の近くの静かな町に住んでいます。",
    answer: "they",
    caseType: "subject",
    level: "jhs1",
    explanation: "「彼らは」という主語なので、3人称複数の主格「they」を使います。"
  },

  // --- 所有格 (7問) ---
  {
    sentence: "I have ___ notebook in my bag.",
    translation: "私は私のかばんの中に私のノートを持っています。",
    answer: "my",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 notebook の前に置いて「私の〜」を表すので、所有格「my」を使います。"
  },
  {
    sentence: "Is this ___ pencil on the desk?",
    translation: "机の上にあるこれはあなたの鉛筆ですか。",
    answer: "your",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 pencil を修飾して「あなたの〜」を表す所有格「your」を使います。"
  },
  {
    sentence: "Tom always keeps ___ desk very clean.",
    translation: "トムはいつも彼の机をとてもきれいに保っています。",
    answer: "his",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞 desk の前で「彼の〜」を表すので、所有格「his」を使います。"
  },
  {
    sentence: "Yuki showed me ___ favorite picture book.",
    translation: "ユキは私に彼女のお気に入りの絵本を見せてくれました。",
    answer: "her",
    caseType: "possessive",
    level: "jhs1",
    explanation: "名詞（favorite picture book）の前で「彼女の〜」を表す所有格「her」を使います。"
  },
  {
    sentence: "This dog is cute. Look at ___ small ears.",
    translation: "この犬はかわいいです。それの小さな耳を見て。",
    answer: "its",
    caseType: "possessive",
    level: "jhs1",
    explanation: "動物（この犬）の「それの〜」を表す所有格なので、「its」を使います（it's ではありません）。"
  },
  {
    sentence: "___ school has a big library.",
    translation: "私たちの学校には大きな図書館があります。",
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
    sentence: "Please call ___ after dinner.",
    translation: "夕食のあとで私に電話してください。",
    answer: "me",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 call の目的語（私に）なので、目的格「me」を使います。"
  },
  {
    sentence: "I have a birthday present for ___.",
    translation: "私はあなたへの誕生日プレゼントを持っています。",
    answer: "you",
    caseType: "object",
    level: "jhs1",
    explanation: "前置詞 for の後ろに置く目的語なので、目的格「you」を使います。"
  },
  {
    sentence: "Everyone in our class likes ___.",
    translation: "私たちのクラスの誰もが彼のことを好きです。",
    answer: "him",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 likes の目的語（彼を）なので、目的格「him」を使います。"
  },
  {
    sentence: "I know ___ very well. She is my classmate.",
    translation: "私は彼女をよく知っています。彼女は私のクラスメイトです。",
    answer: "her",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 know の目的語（彼女を）なので、目的格「her」を使います。"
  },
  {
    sentence: "This movie is great. Let's watch ___ together.",
    translation: "この映画はすばらしいです。一緒にそれを見ましょう。",
    answer: "it",
    caseType: "object",
    level: "jhs1",
    explanation: "動詞 watch の目的語（それを）なので、目的格「it」を使います。"
  },

  // --- 所有代名詞 (3問) ---
  {
    sentence: "That blue notebook on the table is ___.",
    translation: "テーブルの上にあるあの青いノートは私のものです。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "jhs1",
    explanation: "「私のもの（= my notebook）」を表すので、所有代名詞「mine」を使います。"
  },
  {
    sentence: "Is this green pen ___?",
    translation: "この緑のペンはあなたのものですか。",
    answer: "yours",
    caseType: "possessivePronoun",
    level: "jhs1",
    explanation: "「あなたのもの（= your pen）」を表すので、所有代名詞「yours」を使います。"
  },
  {
    sentence: "My bag is black, and ___ is light green.",
    translation: "私のかばんは黒で、彼女のものは薄緑色です。",
    answer: "hers",
    caseType: "possessivePronoun",
    level: "jhs1",
    explanation: "「彼女のもの（= her bag）」を表すので、所有代名詞「hers」を使います。"
  },

  /* =========================================================
   * 中学2・3年レベル (jhs23: 24問)
   * ========================================================= */
  // --- 主格 (4問) ---
  {
    sentence: "Although it was raining, ___ decided to go hiking.",
    translation: "雨が降っていたけれども、私たちはハイキングに行くことに決めました。",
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
    sentence: "When the students arrived at the station, ___ looked very excited.",
    translation: "生徒たちが駅に着いたとき、彼らはとてもワクワクしているように見えました。",
    answer: "they",
    caseType: "subject",
    level: "jhs23",
    explanation: "「生徒たち（彼ら）」を指す主語なので、複数形の主格「they」を使います。"
  },
  {
    sentence: "Ken wanted to become a pilot when ___ was twelve years old.",
    translation: "ケンは12歳のとき、パイロットになりたいと思っていました。",
    answer: "he",
    caseType: "subject",
    level: "jhs23",
    explanation: "接続詞 when の中の主語（彼は）なので、主格「he」を使います。"
  },

  // --- 所有格 (4問) ---
  {
    sentence: "I forgot ___ umbrella on the train on my way to school.",
    translation: "学校へ行く途中の電車の中に私の傘を忘れてしまいました。",
    answer: "my",
    caseType: "possessive",
    level: "jhs23",
    explanation: "名詞 umbrella の前で「私の〜」を表す所有格「my」を使います。"
  },
  {
    sentence: "We should do ___ best to finish the science project by Friday.",
    translation: "私たちは金曜日までに理科の課題を終わらせるために最善を尽くすべきです。",
    answer: "our",
    caseType: "possessive",
    level: "jhs23",
    explanation: "「do one's best（最善を尽くす）」の表現で、主語が We なので所有格「our」を使います。"
  },
  {
    sentence: "The musicians practiced hard for ___ first concert in Kyoto.",
    translation: "その音楽家たちは京都での彼らの初めてのコンサートに向けて一生懸命練習しました。",
    answer: "their",
    caseType: "possessive",
    level: "jhs23",
    explanation: "複数名詞 The musicians の「彼らの〜」なので、所有格「their」を使います。"
  },
  {
    sentence: "The cat was sleeping quietly in ___ warm basket near the window.",
    translation: "その猫は窓のそばのそれの暖かいカゴの中で静かに眠っていました。",
    answer: "its",
    caseType: "possessive",
    level: "jhs23",
    explanation: "動物（その猫）の「それの〜」を表すため、所有格「its」を使います。"
  },

  // --- 目的格 (5問) ---
  {
    sentence: "Ms. Sato teaches ___ English history every Monday.",
    translation: "佐藤先生は毎週月曜日に私たちにイギリスの歴史を教えてくれます。",
    answer: "us",
    caseType: "object",
    level: "jhs23",
    explanation: "「teach ＋ 人 ＋ 物」の第4文型で、人（私たちに）にあたる目的格「us」を使います。"
  },
  {
    sentence: "I bought some cookies and shared ___ with my classmates.",
    translation: "私はクッキーをいくつか買い、クラスメイトとそれらを分け合いました。",
    answer: "them",
    caseType: "object",
    level: "jhs23",
    explanation: "複数名詞 some cookies を受ける動詞 shared の目的語なので、「them」を使います。"
  },
  {
    sentence: "Thank you for inviting ___ to your birthday party last week.",
    translation: "先週、私たちをあなたの誕生日パーティーに招待してくれてありがとう。",
    answer: "us",
    caseType: "object",
    level: "jhs23",
    explanation: "動名詞 inviting の目的語（私たちを）なので、目的格「us」を使います。"
  },
  {
    sentence: "My grandfather told ___ an exciting story about his childhood.",
    translation: "祖父は私に子ども時代のわくわくする話をしてくれました。",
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
    sentence: "This tennis racket is not mine; it is ___.",
    translation: "このテニスラケットは私のものではありません。彼のものです。",
    answer: "his",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「彼の（もの）」を表す所有代名詞は、所有格と同じ形の「his」を使います。"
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
    sentence: "Our seats are in Row A, while ___ are in Row C.",
    translation: "私たちの席はA列で、彼らのものはC列です。",
    answer: "theirs",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「彼らのもの（= their seats）」を表すので、所有代名詞「theirs」を使います。"
  },
  {
    sentence: "I couldn't find my key, so Ken kindly lent me ___.",
    translation: "私は鍵が見つからなかったので、ケンが親切に彼のもの（彼の鍵）を貸してくれました。",
    answer: "his",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「彼のもの（= his key）」を表すので、所有代名詞「his」を使います。"
  },
  {
    sentence: "A friend of ___ is going to visit from Osaka this weekend.",
    translation: "私の友達の一人が今週末、大阪から訪ねてくる予定です。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "jhs23",
    explanation: "「a ＋ 名詞 ＋ of ＋ 所有代名詞」で「〜の…のうちの一つ」を表すため、「mine」を使います。"
  },

  // --- 再帰代名詞 (5問：設定ON時に出題) ---
  {
    sentence: "I made this wooden chair by ___ last summer.",
    translation: "私は去年の夏、この木製のいすを自分自身で（一人で）作りました。",
    answer: "myself",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "「by myself（一人で／自分自身で）」を表す再帰代名詞「myself」を使います。"
  },
  {
    sentence: "Please take care of ___ while staying in London.",
    translation: "ロンドン滞在中は、あなた自身の体調に気をつけてください。",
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
    sentence: "She taught ___ how to play the acoustic guitar.",
    translation: "彼女は彼女自身で（独学で）アコースティックギターの弾き方を学びました。",
    answer: "herself",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "「teach oneself（独学する）」という表現で、主語が She なので「herself」を使います。"
  },
  {
    sentence: "We really enjoyed ___ at the summer music festival.",
    translation: "私たちは夏の音楽フェスティバルでとても楽しい時間を過ごしました（私たち自身を楽しみました）。",
    answer: "ourselves",
    caseType: "reflexive",
    level: "jhs23",
    explanation: "「enjoy oneself（楽しむ）」の表現で、主語が We なので「ourselves」を使います。"
  },

  /* =========================================================
   * 高校レベル (high: 24問)
   * ========================================================= */
  // --- 主格 (5問) ---
  {
    sentence: "Had ___ known about the schedule change earlier, we would have caught the earlier train.",
    translation: "もし私たちがその予定変更をもっと早く知っていたら、一つ前の電車に乗れただろうに。",
    answer: "we",
    caseType: "subject",
    level: "high",
    explanation: "仮定法過去完了の if が省略されて倒置した構文で、主語「私たちが」にあたる主格「we」が入ります。"
  },
  {
    sentence: "Not only did ___ win the national debate contest, but she also received a special award.",
    translation: "彼女は全国ディベート大会で優勝しただけでなく、特別賞も受賞しました。",
    answer: "she",
    caseType: "subject",
    level: "high",
    explanation: "否定語句 Not only が文頭に出て「did ＋ 主語 ＋ 原形」と倒置した文で、主語「彼女は」の「she」を使います。"
  },
  {
    sentence: "Being deeply moved by the documentary, ___ decided to volunteer for the organization.",
    translation: "そのドキュメンタリーに深く感動したので、彼らは団体でボランティアをすることに決めました。",
    answer: "they",
    caseType: "subject",
    level: "high",
    explanation: "分詞構文に続く主節の主語「彼らは」を表すため、主格「they」を使います。"
  },
  {
    sentence: "No matter how hard ___ tried to persuade the committee, he could not change their decision.",
    translation: "彼がどれほど熱心に委員会を説得しようとしても、決定を変えることはできませんでした。",
    answer: "he",
    caseType: "subject",
    level: "high",
    explanation: "譲歩を表す「No matter how ＋ 副詞 ＋ S ＋ V」の主語（彼は）なので、主格「he」が入ります。"
  },
  {
    sentence: "It is essential that ___ submit the research proposal before the deadline.",
    translation: "あなたが締め切り前に研究計画書を提出することが不可欠です。",
    answer: "you",
    caseType: "subject",
    level: "high",
    explanation: "重要性を表す形容詞 essential に続く that 節（仮定法現在）の主語「あなたが」として「you」が入ります。"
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
    sentence: "Despite ___ repeated efforts to negotiate, the two companies failed to reach an agreement.",
    translation: "交渉しようとする彼らの度重なる努力にもかかわらず、両社は合意に至りませんでした。",
    answer: "their",
    caseType: "possessive",
    level: "high",
    explanation: "前置詞 Despite に続く名詞句（repeated efforts）を修飾し、「彼らの」を表す所有格「their」を使います。"
  },
  {
    sentence: "I appreciate ___ taking the time to review my draft so carefully.",
    translation: "あなたが時間を割いて私の下書きを丁寧に確認してくださったことに感謝します。",
    answer: "your",
    caseType: "possessive",
    level: "high",
    explanation: "動名詞（taking）の意味上の主語を名詞・動名詞の前に置くため、所有格「your」を使います。"
  },
  {
    sentence: "The professor praised the student for ___ insightful analysis of the historical documents.",
    translation: "教授はその女子学生が歴史資料を鋭く分析した（彼女の洞察に満ちた分析）ことを称賛しました。",
    answer: "her",
    caseType: "possessive",
    level: "high",
    explanation: "名詞句「insightful analysis」を修飾し、その女子学生の「彼女の」を表す所有格「her」を使います。"
  },
  {
    sentence: "In spite of ___ busy schedule, the manager attended every regional meeting in person.",
    translation: "彼自身の（彼の）多忙なスケジュールにもかかわらず、その部長はすべての地域会議に直接出席しました。",
    answer: "his",
    caseType: "possessive",
    level: "high",
    explanation: "「In spite of ＋ 所有格 ＋ 名詞」の形で、「彼の」を表す所有格「his」が入ります。"
  },

  // --- 目的格 (5問) ---
  {
    sentence: "Between you and ___, I doubt whether the new policy will actually work.",
    translation: "ここだけの話（あなたと私の間では）、その新しい方針が本当に機能するか疑問に思っています。",
    answer: "me",
    caseType: "object",
    level: "high",
    explanation: "前置詞 between の後ろには必ず目的格を置くため、「I」ではなく「me」を使います。"
  },
  {
    sentence: "The manager assigned ___ the challenging task of reorganizing the international department.",
    translation: "部長は私たちに、国際部門を再編成するという難しい仕事を割り当てました。",
    answer: "us",
    caseType: "object",
    level: "high",
    explanation: "「assign ＋ 人 ＋ 仕事」の第4文型で、「私たちに」を表す目的格「us」が入ります。"
  },
  {
    sentence: "Because of his remarkable achievements, many young researchers deeply respect ___.",
    translation: "彼の目覚ましい業績のおかげで、多くの若手研究者が彼を深く尊敬しています。",
    answer: "him",
    caseType: "object",
    level: "high",
    explanation: "動詞 respect の目的語（彼を）にあたるため、目的格「him」を使います。"
  },
  {
    sentence: "The newly published guidelines make ___ much easier to compare environmental data.",
    translation: "新しく公開された指針により、環境データを比較すること（それ）がずっと容易になります。",
    answer: "it",
    caseType: "object",
    level: "high",
    explanation: "「make it ＋ 形容詞 ＋ to不定詞」の形式目的語構文なので、仮の目的語「it」が入ります。"
  },
  {
    sentence: "The committee interviewed three candidates, but none of ___ met all the requirements.",
    translation: "委員会は3人の候補者を面接しましたが、彼らのうち誰もすべての要件を満たしていませんでした。",
    answer: "them",
    caseType: "object",
    level: "high",
    explanation: "前置詞 of の目的語として「3人の候補者（彼ら）」を受けるため、目的格「them」を使います。"
  },

  // --- 所有代名詞 (5問) ---
  {
    sentence: "She compared her research paper with ___ and noticed several key differences.",
    translation: "彼女は自分の研究論文を私のものと比べて、いくつかの重要な違いに気づきました。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "比較対象「私の論文（= my research paper）」を1語で言い換える所有代名詞「mine」を使います。"
  },
  {
    sentence: "Your proposal is practical, whereas ___ focuses more on long-term innovation.",
    translation: "あなたの提案は実用的である一方、彼女のものは長期的な革新により焦点を当てています。",
    answer: "hers",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "対比の接続詞 whereas 以下の主語「彼女の提案（= her proposal）」を表す所有代名詞「hers」を使います。"
  },
  {
    sentence: "A former colleague of ___ recommended this technical book on artificial intelligence.",
    translation: "私の元同僚の一人が、人工知能に関するこの専門書を勧めてくれました。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "二重所有格「a ＋ 名詞 ＋ of ＋ 所有代名詞」の表現で、「私の元同僚の一人」には「mine」を使います。"
  },
  {
    sentence: "The neighbors have already renovated their house, so we should repair ___ before winter.",
    translation: "隣人たちはすでに彼らの家を改装したので、私たちも冬前に私たちのもの（私たちの家）を修理すべきです。",
    answer: "ours",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "目的語として「私たちの家（= our house）」を指すため、所有代名詞「ours」を使います。"
  },
  {
    sentence: "Our laboratory uses traditional methods, while ___ relies heavily on automated simulations.",
    translation: "私たちの研究室は伝統的な手法を用いている一方、彼らのもの（彼らの研究室）は自動シミュレーションに大きく依存しています。",
    answer: "theirs",
    caseType: "possessivePronoun",
    level: "high",
    explanation: "「彼らの研究室（= their laboratory）」が単数扱い動詞 relies の主語になっており、所有代名詞「theirs」が入ります。"
  },

  // --- 再帰代名詞 (4問：設定ON時に出題) ---
  {
    sentence: "The automatic system adjusted ___ to the sudden rise in room temperature.",
    translation: "その自動システムは、室温の急上昇に合わせてそれ自身（自ら）を自動調整しました。",
    answer: "itself",
    caseType: "reflexive",
    level: "high",
    explanation: "主語 The automatic system（それ）が自分自身を調整するため、再帰代名詞「itself」を使います。"
  },
  {
    sentence: "The participants introduced ___ briefly before starting the international workshop.",
    translation: "参加者たちは国際ワークショップを始める前に、彼ら自身の自己紹介を簡潔に行いました。",
    answer: "themselves",
    caseType: "reflexive",
    level: "high",
    explanation: "主語 The participants（彼ら）が目的語と一致するため、複数の再帰代名詞「themselves」を使います。"
  },
  {
    sentence: "You should not blame ___ for an outcome that was completely beyond your control.",
    translation: "あなた自身の力ではまったく制御できなかった結果について、あなた自身を責めるべきではありません。",
    answer: "yourself",
    caseType: "reflexive",
    level: "high",
    explanation: "「blame oneself（自分を責める）」という表現で、主語が You なので「yourself」を使います。"
  },
  {
    sentence: "The prime minister ___ attended the emergency summit to explain the economic measures.",
    translation: "首相自身がその経済対策を説明するために緊急首脳会議に出席しました。",
    answer: "himself",
    caseType: "reflexive",
    level: "high",
    explanation: "主語（男性の首相）を強調する強意用法の再帰代名詞「himself（〜自身が）」です。"
  }
];
