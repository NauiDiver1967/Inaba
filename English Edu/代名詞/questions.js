// 代名詞の一覧定義と内蔵問題バンク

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

// 内蔵問題バンク（1セッション10問を重複なく出題できるよう豊富に用意）
window.BUILTIN_QUESTIONS = [
  // --- 主格 (subject) ---
  {
    sentence: "___ play tennis after school every Tuesday.",
    translation: "私は毎週火曜日の放課後にテニスをします。",
    answer: "I",
    caseType: "subject",
    level: "basic",
    explanation: "文の主語（〜は）の位置なので、1人称単数の主格「I」を使います。"
  },
  {
    sentence: "___ are very good at cooking Japanese food.",
    translation: "あなたは日本料理を作るのがとても上手ですね。",
    answer: "you",
    caseType: "subject",
    level: "basic",
    explanation: "文の主語（あなたは）の位置なので、2人称の主格「you」を使います。"
  },
  {
    sentence: "___ runs five kilometers every morning before breakfast.",
    translation: "彼は毎朝朝食前に5キロ走ります。",
    answer: "he",
    caseType: "subject",
    level: "basic",
    explanation: "「彼は」という主語なので、3人称単数男性の主格「he」を使います。"
  },
  {
    sentence: "___ wants to become a doctor in the future.",
    translation: "彼女は将来医者になりたいと思っています。",
    answer: "she",
    caseType: "subject",
    level: "basic",
    explanation: "「彼女は」という主語なので、3人称単数女性の主格「she」を使います。"
  },
  {
    sentence: "Look at that old clock. ___ still works well.",
    translation: "あの古い時計を見て。それは今でもよく動きます。",
    answer: "it",
    caseType: "subject",
    level: "basic",
    explanation: "「that old clock（それ）」を受ける主語なので、主格「it」を使います。"
  },
  {
    sentence: "___ are planning a surprise party for Kenji.",
    translation: "私たちは健二のためにサプライズパーティーを計画しています。",
    answer: "we",
    caseType: "subject",
    level: "basic",
    explanation: "「私たちは」という主語なので、1人称複数の主格「we」を使います。"
  },
  {
    sentence: "___ live in a quiet town near the mountains.",
    translation: "彼らは山の近くの静かな町に住んでいます。",
    answer: "they",
    caseType: "subject",
    level: "basic",
    explanation: "「彼らは」という主語なので、3人称複数の主格「they」を使います。"
  },
  {
    sentence: "Although it was raining, ___ decided to go hiking.",
    translation: "雨が降っていたけれども、私たちはハイキングに行くことに決めました。",
    answer: "we",
    caseType: "subject",
    level: "standard",
    explanation: "主節の主語「私たちは」を表すため、主格「we」が入ります。"
  },
  {
    sentence: "My sister bought a new camera, and ___ takes photos every day.",
    translation: "私の姉は新しいカメラを買い、彼女は毎日写真を撮っています。",
    answer: "she",
    caseType: "subject",
    level: "standard",
    explanation: "接続詞 and の後の主語「彼女は」なので、主格「she」を使います。"
  },
  {
    sentence: "When the students arrived at the station, ___ looked very excited.",
    translation: "生徒たちが駅に着いたとき、彼らはとてもワクワクしているように見えました。",
    answer: "they",
    caseType: "subject",
    level: "standard",
    explanation: "「生徒たち（彼ら）」を指す主語なので、複数形の主格「they」を使います。"
  },

  // --- 所有格 (possessive) ---
  {
    sentence: "I forgot ___ umbrella on the train this morning.",
    translation: "今朝、電車の中に私の傘を忘れてしまいました。",
    answer: "my",
    caseType: "possessive",
    level: "basic",
    explanation: "名詞 umbrella の前に置いて「私の〜」を表すので、所有格「my」を使います。"
  },
  {
    sentence: "May I borrow ___ dictionary for a few minutes?",
    translation: "数分間、あなたの辞書を借りてもいいですか。",
    answer: "your",
    caseType: "possessive",
    level: "basic",
    explanation: "名詞 dictionary を修飾して「あなたの〜」を表す所有格「your」を使います。"
  },
  {
    sentence: "Tom always keeps ___ desk very neat and clean.",
    translation: "トムはいつも彼の机をとてもきれいに整頓しています。",
    answer: "his",
    caseType: "possessive",
    level: "basic",
    explanation: "名詞 desk の前で「彼の〜」を表すので、所有格「his」を使います。"
  },
  {
    sentence: "Yuki showed me ___ favorite picture book yesterday.",
    translation: "ユキは昨日、彼女のお気に入りの絵本を私に見せてくれました。",
    answer: "her",
    caseType: "possessive",
    level: "basic",
    explanation: "名詞（favorite picture book）の前で「彼女の〜」を表す所有格「her」を使います。"
  },
  {
    sentence: "The cat is sleeping in ___ warm basket.",
    translation: "その猫はそれの（自分の）暖かいカゴの中で眠っています。",
    answer: "its",
    caseType: "possessive",
    level: "basic",
    explanation: "動物（その猫）の「それの〜」を表す所有格なので、「its」を使います（it's ではありません）。"
  },
  {
    sentence: "___ school has a large library with many English books.",
    translation: "私たちの学校には英語の本がたくさんある大きな図書館があります。",
    answer: "our",
    caseType: "possessive",
    level: "basic",
    explanation: "名詞 school の前に置いて「私たちの〜」を表す所有格「our」を使います。"
  },
  {
    sentence: "The children washed ___ hands before dinner.",
    translation: "子どもたちは夕食の前に彼らの手を洗いました。",
    answer: "their",
    caseType: "possessive",
    level: "basic",
    explanation: "名詞 hands の前で「彼らの〜」を表すので、所有格「their」を使います。"
  },
  {
    sentence: "Every company needs to protect ___ customers' personal data.",
    translation: "どの企業も自社の（それの）顧客の個人データを守る必要があります。",
    answer: "its",
    caseType: "possessive",
    level: "standard",
    explanation: "単数扱いの Every company を受けて「その企業の」を表すため、所有格「its」を使います。"
  },
  {
    sentence: "We should do ___ best to finish the project by Friday.",
    translation: "私たちは金曜日までにその計画を終えるために最善を尽くすべきです。",
    answer: "our",
    caseType: "possessive",
    level: "standard",
    explanation: "「do one's best（最善を尽くす）」の表現で、主語が We なので所有格「our」を使います。"
  },
  {
    sentence: "The musicians practiced hard for ___ first concert in Tokyo.",
    translation: "その音楽家たちは東京での彼らの初めてのコンサートに向けて一生懸命練習しました。",
    answer: "their",
    caseType: "possessive",
    level: "standard",
    explanation: "複数名詞 The musicians の「彼らの〜」なので、所有格「their」を使います。"
  },

  // --- 目的格 (object) ---
  {
    sentence: "Please call ___ when you arrive at the airport.",
    translation: "空港に着いたら私に電話をください。",
    answer: "me",
    caseType: "object",
    level: "basic",
    explanation: "動詞 call の目的語（私に）なので、目的格「me」を使います。"
  },
  {
    sentence: "I have a present for ___.",
    translation: "あなたへのプレゼントがあります。",
    answer: "you",
    caseType: "object",
    level: "basic",
    explanation: "前置詞 for の後ろに置く目的語なので、目的格「you」を使います。"
  },
  {
    sentence: "Everyone in our class likes ___ because he is very kind.",
    translation: "彼はとても親切なので、クラスの誰もが彼のことを好きです。",
    answer: "him",
    caseType: "object",
    level: "basic",
    explanation: "動詞 likes の目的語（彼を）なので、目的格「him」を使います。"
  },
  {
    sentence: "Did you meet ___ at the station this morning?",
    translation: "今朝、駅で彼女に会いましたか。",
    answer: "her",
    caseType: "object",
    level: "basic",
    explanation: "動詞 meet の目的語（彼女に）なので、目的格「her」を使います。"
  },
  {
    sentence: "This movie is very interesting. You should watch ___.",
    translation: "この映画はとてもおもしろいです。あなたはそれを見るべきです。",
    answer: "it",
    caseType: "object",
    level: "basic",
    explanation: "動詞 watch の目的語（それを）なので、目的格「it」を使います。"
  },
  {
    sentence: "Ms. Sato teaches ___ English history every Monday.",
    translation: "佐藤先生は毎週月曜日に私たちにイギリスの歴史を教えてくれます。",
    answer: "us",
    caseType: "object",
    level: "basic",
    explanation: "動詞 teaches の目的語（私たちに）なので、目的格「us」を使います。"
  },
  {
    sentence: "I bought some cookies and shared ___ with my friends.",
    translation: "私はクッキーをいくつか買い、友達とそれらを分け合いました。",
    answer: "them",
    caseType: "object",
    level: "basic",
    explanation: "複数名詞 some cookies を受ける動詞 shared の目的語なので、「them」を使います。"
  },
  {
    sentence: "Thank you for inviting ___ to your wedding ceremony.",
    translation: "私たちをあなたの結婚式に招待してくれてありがとうございます。",
    answer: "us",
    caseType: "object",
    level: "standard",
    explanation: "動名詞 inviting の目的語（私たちを）なので、目的格「us」を使います。"
  },
  {
    sentence: "My grandfather told ___ an exciting story about his childhood.",
    translation: "祖父は私に子ども時代のわくわくする話をしてくれました。",
    answer: "me",
    caseType: "object",
    level: "standard",
    explanation: "動詞 told の間接目的語（私に）なので、目的格「me」を使います。"
  },
  {
    sentence: "If you see the twins, please give ___ these tickets.",
    translation: "もしその双子に会ったら、彼らにこれらのチケットを渡してください。",
    answer: "them",
    caseType: "object",
    level: "standard",
    explanation: "動詞 give の目的語（彼らに）なので、複数形の目的格「them」を使います。"
  },
  {
    sentence: "Between you and ___, I think the plan will succeed.",
    translation: "ここだけの話（あなたと私の間では）、その計画は成功すると思います。",
    answer: "me",
    caseType: "object",
    level: "standard",
    explanation: "前置詞 between の後ろは目的格を置くため、「I」ではなく「me」を使います。"
  },

  // --- 所有代名詞 (possessivePronoun) ---
  {
    sentence: "That blue notebook on the table is ___.",
    translation: "テーブルの上にあるあの青いノートは私のものです。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "basic",
    explanation: "「私のもの（= my notebook）」を表すので、所有代名詞「mine」を使います。"
  },
  {
    sentence: "My bicycle is broken, so may I use ___?",
    translation: "私の自転車が壊れているので、あなたのものを使ってもいいですか。",
    answer: "yours",
    caseType: "possessivePronoun",
    level: "basic",
    explanation: "「あなたのもの（= your bicycle）」を表すので、所有代名詞「yours」を使います。"
  },
  {
    sentence: "This tennis racket is not mine; it is ___.",
    translation: "このテニスラケットは私のものではありません。彼のものです。",
    answer: "his",
    caseType: "possessivePronoun",
    level: "basic",
    explanation: "「彼の（もの）」を表す所有代名詞は、所有格と同じ形の「his」を使います。"
  },
  {
    sentence: "My bag is black, and ___ is light green.",
    translation: "私のかばんは黒で、彼女のものは薄緑色です。",
    answer: "hers",
    caseType: "possessivePronoun",
    level: "basic",
    explanation: "「彼女のもの（= her bag）」を表すので、所有代名詞「hers」を使います。"
  },
  {
    sentence: "Their classroom is on the second floor, and ___ is on the third floor.",
    translation: "彼らの教室は2階にあり、私たちのものは3階にあります。",
    answer: "ours",
    caseType: "possessivePronoun",
    level: "basic",
    explanation: "「私たちのもの（= our classroom）」を表すので、所有代名詞「ours」を使います。"
  },
  {
    sentence: "Our seats are in Row A, while ___ are in Row C.",
    translation: "私たちの席はA列で、彼らのものはC列です。",
    answer: "theirs",
    caseType: "possessivePronoun",
    level: "basic",
    explanation: "「彼らのもの（= their seats）」を表すので、所有代名詞「theirs」を使います。"
  },
  {
    sentence: "I couldn't find my key, so Ken lent me ___.",
    translation: "私は鍵が見つからなかったので、ケンが彼のもの（彼の鍵）を貸してくれました。",
    answer: "his",
    caseType: "possessivePronoun",
    level: "standard",
    explanation: "「彼のもの（= his key）」を表すので、所有代名詞「his」を使います。"
  },
  {
    sentence: "She compared her essay with ___ and noticed several differences.",
    translation: "彼女は自分の小論文を私のものと比べて、いくつかの違いに気づきました。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "standard",
    explanation: "「私のもの（= my essay）」を表すので、所有代名詞「mine」を使います。"
  },
  {
    sentence: "A friend of ___ is visiting from Osaka this weekend.",
    translation: "私の友達の一人が今週末、大阪から訪ねてきます。",
    answer: "mine",
    caseType: "possessivePronoun",
    level: "standard",
    explanation: "「a + 名詞 + of + 所有代名詞」で「〜の…のうちの一つ」を表すため、「mine」を使います。"
  },
  {
    sentence: "Your idea is practical, and ___ sounds very creative too.",
    translation: "あなたのアイデアは実用的ですが、彼女のものもとても創造的に聞こえます。",
    answer: "hers",
    caseType: "possessivePronoun",
    level: "standard",
    explanation: "「彼女のもの（= her idea）」が主語になっているため、所有代名詞「hers」を使います。"
  },
  {
    sentence: "We finished our presentation early, and then listened to ___.",
    translation: "私たちはプレゼンを早く終え、それから彼らのもの（彼らの発表）を聞きました。",
    answer: "theirs",
    caseType: "possessivePronoun",
    level: "standard",
    explanation: "「彼らのもの（= their presentation）」を表すので、所有代名詞「theirs」を使います。"
  },

  // --- 再帰代名詞 (reflexive：設定ON時に出題対象) ---
  {
    sentence: "I made this wooden chair by ___ last summer.",
    translation: "私は去年の夏、この木製のいすを自分自身で（一人で）作りました。",
    answer: "myself",
    caseType: "reflexive",
    level: "basic",
    explanation: "「by myself（一人で／自分自身で）」を表す再帰代名詞「myself」を使います。"
  },
  {
    sentence: "Please take care of ___ while traveling abroad.",
    translation: "海外旅行中は、あなた自身の体調に気をつけてください。",
    answer: "yourself",
    caseType: "reflexive",
    level: "basic",
    explanation: "命令文の相手（あなた）自身を指すため、再帰代名詞「yourself」を使います。"
  },
  {
    sentence: "He looked at ___ in the mirror before the interview.",
    translation: "彼は面接の前に鏡で彼自身を見ました。",
    answer: "himself",
    caseType: "reflexive",
    level: "basic",
    explanation: "主語 He と同じ人物を目的語にするため、再帰代名詞「himself」を使います。"
  },
  {
    sentence: "She taught ___ how to play the acoustic guitar.",
    translation: "彼女は彼女自身で（独学で）アコースティックギターの弾き方を学びました。",
    answer: "herself",
    caseType: "reflexive",
    level: "standard",
    explanation: "「teach oneself（独学する）」という表現で、主語が She なので「herself」を使います。"
  },
  {
    sentence: "The automatic door opened by ___ when we walked closer.",
    translation: "私たちが近づくと、その自動ドアはひとりでに（それ自身で）開きました。",
    answer: "itself",
    caseType: "reflexive",
    level: "standard",
    explanation: "主語が The automatic door（それ）なので、「by itself（ひとりでに）」となる「itself」を使います。"
  },
  {
    sentence: "We really enjoyed ___ at the summer music festival.",
    translation: "私たちは夏の音楽フェスティバルでとても楽しい時間を過ごしました（私たち自身を楽しみました）。",
    answer: "ourselves",
    caseType: "reflexive",
    level: "basic",
    explanation: "「enjoy oneself（楽しむ）」の表現で、主語が We なので「ourselves」を使います。"
  },
  {
    sentence: "The players introduced ___ to the new coach.",
    translation: "選手たちは新しいコーチに彼ら自身の自己紹介をしました。",
    answer: "themselves",
    caseType: "reflexive",
    level: "standard",
    explanation: "主語 The players（彼ら）が目的語と一致するため、再帰代名詞「themselves」を使います。"
  }
];
