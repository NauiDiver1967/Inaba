/* ============================================================================
   進行形（be動詞 ＋ 〜ing）問題データ（全5レベル × 30問 ＝ 150問）
   - Level 1: イメージ判定＆「現在の習慣（現在形）」との使い分け（30問）
   - Level 2: パーツ作り「am / is / are ＋ -ing のつづりルール4パターン」（30問）
   - Level 3: 過去進行形（was / were ＋ -ing）＆ 疑問文・否定文（30問）
   - Level 4: 進行形にできない「状態動詞」の壁（know / like / want / have）（30問）
   - Level 5: 応用＆高校準備（近い未来・always進行形・現在完了進行形との違い）（30問）
   ※ [S]...[/S] は主語ハイライト、[T]...[/T] は時制・合図語句ハイライト
============================================================================ */
window.PROGRESSIVE_QUESTIONS = [
  // =========================================================================
  // Level 1: イメージ判定＆「ふだんの現在形」vs「今やっている進行形」（30問）
  // =========================================================================
  {
    id: "pg1_01",
    level: 1,
    topic: "イメージ判定",
    ruleTag: "ふだん vs 今この瞬間",
    question: "「私は[T]いま[/T]、本を読んでいるところです。」を表すのに使う時制はどっち？",
    jp: "今まさに動作の真っ最中です。",
    choices: ["現在進行形（am reading）", "現在形（read）"],
    answer: "現在進行形（am reading）",
    fixedOrder: true,
    speak: "I am reading a book now.",
    hint: "「いま〜しているところだ」は現在進行形（be ＋ -ing）を使います。",
    exp: "今この瞬間に進行中の動作を表すときは「現在進行形（be動詞 ＋ 動詞の-ing形）」を使います。"
  },
  {
    id: "pg1_02",
    level: 1,
    topic: "イメージ判定",
    ruleTag: "ふだん vs 今この瞬間",
    question: "「私は[T]毎日[/T]、本を読みます。」を表すのに使う時制はどっち？",
    jp: "いつもの習慣・くり返しです。",
    choices: ["現在形（read）", "現在進行形（am reading）"],
    answer: "現在形（read）",
    fixedOrder: true,
    speak: "I read a book every day.",
    hint: "「毎日（every day）」は今だけでなく普段の習慣を表します。",
    exp: "「毎日〜する」のような普段の習慣やくり返しは、進行形ではなく「現在形（read）」を使います。"
  },
  {
    id: "pg1_03",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "now（今）",
    question: "[S]Ken[/S] ___ soccer in the park [T]now[/T].",
    jp: "ケンは今、公園でサッカーをしている。",
    choices: ["is playing", "plays", "is play"],
    answer: "is playing",
    speak: "Ken is playing soccer in the park now.",
    hint: "文末に [T]now[/T]（今）があります。「is play」と原形のまま並べないように注意！",
    exp: "「now（今）」があるので現在進行形「is playing」にします。be動詞の後ろに一般動詞の原形（is play）を置くことはできません。"
  },
  {
    id: "pg1_04",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "every Sunday（毎週日曜）",
    question: "[S]Ken[/S] ___ soccer in the park [T]every Sunday[/T].",
    jp: "ケンは毎週日曜日に公園でサッカーをする。",
    choices: ["plays", "is playing", "play"],
    answer: "plays",
    speak: "Ken plays soccer in the park every Sunday.",
    hint: "[T]every Sunday[/T]（毎週日曜日）は習慣なので現在形（3単現の s も忘れずに）。",
    exp: "「every Sunday（毎週日曜）」は普段の習慣なので現在形「plays」を使います（Ken は3人称単数なので -s が必要）。"
  },
  {
    id: "pg1_05",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "Look!（見て！）",
    question: "[T]Look![/T] [S]The bus[/S] ___.",
    jp: "見て！バスが来ているよ！",
    choices: ["is coming", "comes", "come"],
    answer: "is coming",
    speak: "Look! The bus is coming.",
    hint: "「Look!（見て！）」は目の前で今起きていることへの呼びかけです。",
    exp: "「Look!（見て！）」「Listen!（聞いて！）」は『今まさに起きている最中』の強力な合図なので現在進行形「is coming」を使います。"
  },
  {
    id: "pg1_06",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "Listen!（聞いて！）",
    question: "[T]Listen![/T] [S]Someone[/S] ___ the piano.",
    jp: "聞いて！だれかがピアノを弾いているよ。",
    choices: ["is playing", "plays", "are playing"],
    answer: "is playing",
    speak: "Listen! Someone is playing the piano.",
    hint: "[T]Listen![/T] で今聞こえてくる動作に注目。Someone は単数扱いです。",
    exp: "「Listen!（聞いて！）」は現在進行形の合図です。Someone は単数扱いなので「is playing」になります。"
  },
  {
    id: "pg1_07",
    level: 1,
    topic: "誤文見抜き",
    ruleTag: "be ＋ 原形 はNG",
    question: "次のうち、英語として【正しい】文はどれ？",
    jp: "be動詞と一般動詞を一緒に使うときのルールを確認しよう。",
    choices: [
      "I am watching TV now.",
      "I am watch TV now.",
      "I watching TV now."
    ],
    answer: "I am watching TV now.",
    fixedOrder: true,
    speak: "I am watching TV now.",
    hint: "「be動詞 だけ」「-ing だけ」では進行形になりません！両方セットが必要です。",
    exp: "進行形は必ず「be動詞 ＋ 動詞の-ing形」の2語セットで作ります。I am watch（原形）や I watching（beなし）はどちらも誤りです。"
  },
  {
    id: "pg1_08",
    level: 1,
    topic: "誤文見抜き",
    ruleTag: "be動詞抜けはNG",
    question: "「ユミは今、数学を勉強しています。」を表す【正しい】文はどれ？",
    jp: "主語 Yumi に合うパーツがすべて揃っているものを選ぼう。",
    choices: [
      "Yumi is studying math now.",
      "Yumi studying math now.",
      "Yumi is study math now."
    ],
    answer: "Yumi is studying math now.",
    fixedOrder: true,
    speak: "Yumi is studying math now.",
    hint: "Yumi（3人称単数）の後ろに「is」と「studying」の両方が必要です。",
    exp: "「Yumi is studying math now.」が正しい進行形です。be動詞 is を落とさないようにしましょう。"
  },
  {
    id: "pg1_09",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "usually（ふだん）",
    question: "[S]My father[/S] [T]usually[/T] ___ coffee in the morning.",
    jp: "私の父はふだん朝にコーヒーを飲みます。",
    choices: ["drinks", "is drinking", "drinking"],
    answer: "drinks",
    speak: "My father usually drinks coffee in the morning.",
    hint: "[T]usually[/T]（ふだん・たいてい）は習慣を表す副詞です。",
    exp: "「usually（ふだん）」があるときは現在形を使います。主語 My father に合わせて「drinks」にします。"
  },
  {
    id: "pg1_10",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "right now（ちょうど今）",
    question: "[S]The students[/S] ___ lunch [T]right now[/T].",
    jp: "生徒たちはちょうど今、昼ごはんを食べているところです。",
    choices: ["are eating", "eat", "is eating"],
    answer: "are eating",
    speak: "The students are eating lunch right now.",
    hint: "[T]right now[/T]（まさに今）＋主語が複数（The students）です。",
    exp: "「right now（ちょうど今）」は現在進行形の合図です。主語が複数なので「are eating」になります。"
  },
  {
    id: "pg1_11",
    level: 1,
    topic: "意味の違い",
    ruleTag: "現在形 vs 進行形",
    question: "次の2つの英文の意味の違いとして正しいものは？\n① She speaks English.\n② She is speaking English.",
    jp: "普段できることか、今やっていることかを区別しよう。",
    choices: [
      "①は「（普段から能力として）英語を話す」／②は「（今まさに）英語を話している」",
      "①は「今英語を話している」／②は「毎日英語を話す」",
      "①も②もまったく同じ意味"
    ],
    answer: "①は「（普段から能力として）英語を話す」／②は「（今まさに）英語を話している」",
    fixedOrder: true,
    speak: "",
    hint: "現在形は『普段・能力・習慣』、進行形は『今この瞬間の動き』です。",
    exp: "① She speaks English. は「（普段）英語を話せる・話す」、② She is speaking English. は「（今ちょうど）英語を話している最中だ」という意味です。"
  },
  {
    id: "pg1_12",
    level: 1,
    topic: "意味の違い",
    ruleTag: "現在形 vs 進行形",
    question: "「今、雨が降っています。」を英語で言うとどっち？",
    jp: "窓の外を見たら、まさに雨が降っている場面です。",
    choices: [
      "It is raining now.",
      "It rains every day.",
      "It is rain now."
    ],
    answer: "It is raining now.",
    speak: "It is raining now.",
    hint: "rain（雨が降る）を進行形にするときは is ＋ raining にします。",
    exp: "今まさに降っているときは「It is raining now.」と言います（It is rain は誤り）。"
  },
  {
    id: "pg1_13",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "at the moment（今）",
    question: "[S]Tom[/S] can't answer the phone. [S]He[/S] ___ a shower [T]at the moment[/T].",
    jp: "トムは電話に出られません。彼は今シャワーを浴びているところです。",
    choices: ["is taking", "takes", "take"],
    answer: "is taking",
    speak: "He is taking a shower at the moment.",
    hint: "[T]at the moment[/T] は「まさに今この瞬間」という意味です。",
    exp: "「at the moment（今ちょうど）」は now と同じ進行形の合図です。「take a shower」を進行形にして「is taking」にします。"
  },
  {
    id: "pg1_14",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "always（いつも〜する）",
    question: "[S]We[/S] [T]always[/T] ___ our classroom after school.",
    jp: "私たちはいつも放課後に教室を掃除します。",
    choices: ["clean", "are cleaning", "cleans"],
    answer: "clean",
    speak: "We always clean our classroom after school.",
    hint: "[T]always[/T]（いつも）＋放課後の習慣です。",
    exp: "「いつも放課後に〜する」という日課・習慣には現在形「clean」を使います。"
  },
  {
    id: "pg1_15",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "on Saturdays（毎週土曜日に）",
    question: "[S]Mika[/S] ___ piano lessons [T]on Saturdays[/T].",
    jp: "ミカは毎週土曜日にピアノのレッスンを受けています（習慣）。",
    choices: ["takes", "is taking", "taking"],
    answer: "takes",
    speak: "Mika takes piano lessons on Saturdays.",
    hint: "「on Saturdays（毎週土曜に＝複数形）」はくり返される習慣です。",
    exp: "日本語では「受けている」と言いますが、毎週くり返す習慣なので英語では現在形「takes」を使います。"
  },
  {
    id: "pg1_16",
    level: 1,
    topic: "日本語の訳と時制",
    ruleTag: "「〜している」の罠①",
    question: "「父は銀行で働いています（＝仕事・普段の状態）。」に最も自然な英語は？",
    jp: "今この瞬間の動作だけでなく、普段の仕事を表しています。",
    choices: [
      "My father works at a bank.",
      "My father is working at a bank right now."
    ],
    answer: "My father works at a bank.",
    fixedOrder: true,
    speak: "My father works at a bank.",
    hint: "日本語の「〜している」には『普段の職業・習慣』もふくまれます！",
    exp: "日本語の「働いています」を全部 -ing にしないように注意！ 職業や普段の習慣なら現在形「works」を使います。"
  },
  {
    id: "pg1_17",
    level: 1,
    topic: "日本語の訳と時制",
    ruleTag: "「〜している」の罠②",
    question: "「母は今、台所で夕食を作っています。」ならどっち？",
    jp: "まさに今キッチンで作っている最中の動作です。",
    choices: [
      "My mother is cooking dinner in the kitchen now.",
      "My mother cooks dinner in the kitchen now."
    ],
    answer: "My mother is cooking dinner in the kitchen now.",
    fixedOrder: true,
    speak: "My mother is cooking dinner in the kitchen now.",
    hint: "「今（now）作っている最中」という目の前の動きです。",
    exp: "今まさに手を動かしている最中なので現在進行形「is cooking」を使います。"
  },
  {
    id: "pg1_18",
    level: 1,
    topic: "イメージ判定",
    ruleTag: "進行形の公式",
    question: "現在進行形の基本の公式として【正しい】のはどれ？",
    jp: "2つのパーツの組み合わせを確実に覚えよう。",
    choices: [
      "am / is / are ＋ 動詞の-ing形",
      "do / does ＋ 動詞の-ing形",
      "am / is / are ＋ 動詞の過去分詞"
    ],
    answer: "am / is / are ＋ 動詞の-ing形",
    fixedOrder: true,
    speak: "",
    hint: "be動詞の後ろに -ing（現在分詞）を続けます。",
    exp: "現在進行形は「am / is / are ＋ 動詞の-ing形」で作ります。（be＋過去分詞は受動態になります）"
  },
  {
    id: "pg1_19",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "every morning（毎朝）",
    question: "[S]I[/S] ___ to school by bike [T]every morning[/T].",
    jp: "私は毎朝自転車で通学しています。",
    choices: ["go", "am going", "going"],
    answer: "go",
    speak: "I go to school by bike every morning.",
    hint: "[T]every morning[/T]（毎朝）の習慣は現在形です。",
    exp: "毎朝のくり返しなので現在形「go」を使います。"
  },
  {
    id: "pg1_20",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "Be quiet!（静かにして！）",
    question: "[T]Be quiet![/T] [S]The baby[/S] ___.",
    jp: "静かにして！赤ちゃんが寝ているところだから。",
    choices: ["is sleeping", "sleeps", "sleep"],
    answer: "is sleeping",
    speak: "Be quiet! The baby is sleeping.",
    hint: "「静かにして！」＝「今まさに寝ている最中だから」という状況です。",
    exp: "「Be quiet!（静かに！）」や「Don't make noise!（うるさくしないで！）」は、今進行中の理由を続ける進行形の合図です。"
  },
  {
    id: "pg1_21",
    level: 1,
    topic: "パーツの役割",
    ruleTag: "進行形はだれと使う？",
    question: "次のうち、【進行形（現在進行形）】の合図になる語句のセットはどれ？",
    jp: "「今」や「目の前」を指す合図を選ぼう。",
    choices: [
      "now / right now / Look! / Listen!",
      "every day / usually / always / often",
      "yesterday / last week / two days ago"
    ],
    answer: "now / right now / Look! / Listen!",
    fixedOrder: true,
    speak: "",
    hint: "「今」「まさに今」「見て！」「聞いて！」が進行形の定番サインです。",
    exp: "now / right now / at the moment / Look! / Listen! が進行形の合図、every day / usually / often は現在形（習慣）の合図です。"
  },
  {
    id: "pg1_22",
    level: 1,
    topic: "イメージ判定",
    ruleTag: "今この瞬間",
    question: "[S]What[/S] ___ you doing [T]now[/T]?（今何をしているの？）",
    jp: "doing（-ing形）の前に必要なパーツは？",
    choices: ["are", "do", "did"],
    answer: "are",
    speak: "What are you doing now?",
    hint: "「〜している」を聞くときは Do you doing ではなく be動詞（are）を使います！",
    exp: "進行形の疑問文では be動詞（are）を使うので「What are you doing now?」となります。"
  },
  {
    id: "pg1_23",
    level: 1,
    topic: "イメージ判定",
    ruleTag: "ふだん何をするか",
    question: "[S]What[/S] ___ you do [T]after school every day[/T]?（毎日放課後何をするの？）",
    jp: "今回は do が原形で、[T]every day[/T]（毎日）がついています！",
    choices: ["do", "are", "is"],
    answer: "do",
    speak: "What do you do after school every day?",
    hint: "後ろの動詞が原形（do）で「毎日」の習慣を聞くときは一般動詞の疑問文です。",
    exp: "「What do you do 〜?」は習慣を聞く現在形の質問です（doing なら are、do なら do）。"
  },
  {
    id: "pg1_24",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "now（今）",
    question: "[S]My dogs[/S] ___ in the garden [T]now[/T].",
    jp: "私の犬たち（2匹以上）は今、庭で走っている。",
    choices: ["are running", "is running", "run"],
    answer: "are running",
    speak: "My dogs are running in the garden now.",
    hint: "主語が [S]My dogs[/S]（複数）であることに注目！",
    exp: "My dogs（複数）＋ now なので「are running」になります。"
  },
  {
    id: "pg1_25",
    level: 1,
    topic: "一時的な動作",
    ruleTag: "今は〜している（一時的）",
    question: "[S]She[/S] usually wears glasses, but [T]today[/T] she ___ contact lenses.",
    jp: "彼女はふだんメガネをかけていますが、今日はコンタクトレンズをつけています。",
    choices: ["is wearing", "wears", "wear"],
    answer: "is wearing",
    speak: "She usually wears glasses, but today she is wearing contact lenses.",
    hint: "前半が「ふだん（usually wears）」、後半が「今日だけ（today）」の一時的な状態です！",
    exp: "「いつもは〜だが、今日（今）は…している」という対比では、一時的に行っている後半を現在進行形（is wearing）にします。"
  },
  {
    id: "pg1_26",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "今まさに",
    question: "[S]Look at the sky![/S] [S]The birds[/S] ___ south.",
    jp: "空を見て！鳥たちが南へ飛んでいるよ。",
    choices: ["are flying", "fly", "is flying"],
    answer: "are flying",
    speak: "Look at the sky! The birds are flying south.",
    hint: "Look at 〜! と呼びかけていて、主語 The birds は複数です。",
    exp: "目の前で飛んでいる鳥たち（複数）を指しているので「are flying」を使います。"
  },
  {
    id: "pg1_27",
    level: 1,
    topic: "誤文見抜き",
    ruleTag: "does ＋ -ing はNG",
    question: "「ケンは今テレビを見ていますか？」を表す【正しい】文はどれ？",
    jp: "be動詞の文か一般動詞の文かをはっきりさせよう。",
    choices: [
      "Is Ken watching TV now?",
      "Does Ken watching TV now?",
      "Is Ken watch TV now?"
    ],
    answer: "Is Ken watching TV now?",
    fixedOrder: true,
    speak: "Is Ken watching TV now?",
    hint: "進行形の疑問文では Does ではなく Is が先頭に出ます。",
    exp: "進行形の疑問文は「Be動詞 ＋ 主語 ＋ 〜ing ...?」なので「Is Ken watching TV now?」が正解です。"
  },
  {
    id: "pg1_28",
    level: 1,
    topic: "合図の目印単語",
    ruleTag: "twice a week（週に2回）",
    question: "[S]Naoki[/S] ___ swimming [T]twice a week[/T].",
    jp: "ナオキは週に2回水泳に行きます。",
    choices: ["goes", "is going", "going"],
    answer: "goes",
    speak: "Naoki goes swimming twice a week.",
    hint: "「週に2回（twice a week）」はくり返される習慣です。",
    exp: "「週に2回」は習慣なので現在形「goes」を使います。"
  },
  {
    id: "pg1_29",
    level: 1,
    topic: "イメージ判定",
    ruleTag: "進行中の会話",
    question: "「今、夕食の準備をしているところなので待ってて。」に合う英語は？\nWait a minute. [S]I[/S] ___ dinner.",
    jp: "今まさに作っている最中です。",
    choices: ["am making", "make", "am make"],
    answer: "am making",
    speak: "Wait a minute. I am making dinner.",
    hint: "「ちょっと待って（Wait a minute）」＝今やっている最中だから！",
    exp: "今まさに作っている最中なので「I am making dinner.」を使います。"
  },
  {
    id: "pg1_30",
    level: 1,
    topic: "L1総チェック",
    ruleTag: "現在形 vs 進行形",
    question: "次のうち、文法的に【正しい】文はどれ？",
    jp: "動詞の形と時間の言葉（now / every day）の組み合わせを見よう。",
    choices: [
      "She is writing an email now.",
      "She writes an email now.",
      "She is writing an email every day."
    ],
    answer: "She is writing an email now.",
    fixedOrder: true,
    speak: "She is writing an email now.",
    hint: "now には進行形、every day には現在形が基本です。",
    exp: "「now（今）」には現在進行形（is writing）がぴったり合います（every day の習慣なら writes）。"
  },

  // =========================================================================
  // Level 2: パーツ作り「am / is / are ＋ -ing のつづりルール4パターン」（30問）
  // =========================================================================
  {
    id: "pg2_01",
    level: 2,
    topic: "be動詞の選択",
    ruleTag: "I → am",
    question: "[S]I[/S] ___ listening to music in my room.",
    jp: "私は自分の部屋で音楽を聴いています。",
    choices: ["am", "is", "are"],
    answer: "am",
    speak: "I am listening to music in my room.",
    hint: "主語が [S]I[/S] のときの現在の be動詞は？",
    exp: "主語が I なので be動詞は「am」を使います。"
  },
  {
    id: "pg2_02",
    level: 2,
    topic: "be動詞の選択",
    ruleTag: "3人称単数 → is",
    question: "[S]My little sister[/S] ___ drawing a picture.",
    jp: "私の妹は絵を描いている。",
    choices: ["is", "are", "am"],
    answer: "is",
    speak: "My little sister is drawing a picture.",
    hint: "「My little sister（妹ひとり）」は3人称単数（she）です。",
    exp: "主語が単数（she に言い換えられる）なので「is」を使います。"
  },
  {
    id: "pg2_03",
    level: 2,
    topic: "be動詞の選択",
    ruleTag: "複数 → are",
    question: "[S]Ken and Yuta[/S] ___ practicing basketball.",
    jp: "ケンとユウタはバスケットボールを練習している。",
    choices: ["are", "is", "am"],
    answer: "are",
    speak: "Ken and Yuta are practicing basketball.",
    hint: "主語が「ケンとユウタ」の2人（複数＝they）です。",
    exp: "「A and B」は2人（複数）なので「are」を使います。"
  },
  {
    id: "pg2_04",
    level: 2,
    topic: "つづり：そのまま-ing",
    ruleTag: "基本パターン",
    question: "「play（遊ぶ／弾く）」の -ing 形として正しいつづりは？",
    jp: "y で終わるときはどうなる？",
    choices: ["playing", "plaing", "playying"],
    answer: "playing",
    speak: "He is playing the guitar.",
    hint: "y で終わる動詞（play / study / fly）は y を i に変えずにそのまま -ing をつけます！",
    exp: "超重要！ 過去形（studied）や3単現（studies）と違って、-ing をつけるときは y を i に変えず「そのまま playing」にします（-iing にならない！）。"
  },
  {
    id: "pg2_05",
    level: 2,
    topic: "つづり：そのまま-ing",
    ruleTag: "子音字＋y でもそのまま！",
    question: "「study（勉強する）」の -ing 形として正しいつづりは？",
    jp: "studied に引っ張られないように注意しよう！",
    choices: ["studying", "studiing", "studing"],
    answer: "studying",
    speak: "She is studying English now.",
    hint: "study ＋ ing で、y はそのまま残します。",
    exp: "「studying」が正解！ y で終わる動詞に -ing をつけるとき、y は絶対に i に変わりません（try → trying / cry → crying / fly → flying）。"
  },
  {
    id: "pg2_06",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "発音しない -e ＋ ing",
    question: "「make（作る）」の -ing 形として正しいつづりは？",
    jp: "語尾の読まない e をどう処理する？",
    choices: ["making", "makeing", "makking"],
    answer: "making",
    speak: "Mom is making curry now.",
    hint: "発音しない最後の e は取ってから -ing をつけます。",
    exp: "語尾が「発音しない e」の動詞は、e を取って -ing をつけます（make → making）。"
  },
  {
    id: "pg2_07",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "write → writing",
    question: "[S]She[/S] is ___ a letter to her friend.",
    jp: "彼女は友だちに手紙を書いている。（write を使って）",
    choices: ["writing", "writeing", "writting"],
    answer: "writing",
    speak: "She is writing a letter to her friend.",
    hint: "write の最後の e を取って -ing をつけます（t は1つ！）。",
    exp: "write → 「writing」（t は1つだけ。過去分詞 written の tt と混同しないようにしよう）。"
  },
  {
    id: "pg2_08",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "take → taking",
    question: "[S]The tourists[/S] are ___ photos of the temple.",
    jp: "観光客たちはそのお寺の写真を撮っている。（take を使って）",
    choices: ["taking", "takeing", "takking"],
    answer: "taking",
    speak: "The tourists are taking photos of the temple.",
    hint: "take の最後の e を取って -ing をつけます。",
    exp: "take → 「taking」です（make → making、come → coming、use → using、have → having も同じルール）。"
  },
  {
    id: "pg2_09",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "have → having",
    question: "[S]We[/S] are ___ breakfast right now.",
    jp: "私たちはちょうど今、朝ごはんを食べている。（have を使って）",
    choices: ["having", "haveing", "havving"],
    answer: "having",
    speak: "We are having breakfast right now.",
    hint: "have の最後の e を取って -ing をつけます。",
    exp: "have → 「having」です。"
  },
  {
    id: "pg2_10",
    level: 2,
    topic: "つづり：eを取るパターンの例外",
    ruleTag: "ee で終わる動詞",
    question: "「see（見る・会う）」の -ing 形として正しいつづりは？",
    jp: "最後の e を発音する ee のときはどうなる？",
    choices: ["seeing", "seing", "see-ing"],
    answer: "seeing",
    speak: "I am seeing my doctor this afternoon.",
    hint: "see は e が2つあってしっかり発音するので、e は取りません！",
    exp: "例外ルール！「ee」で終わる単語（see / agree / free）は最後の e を取らず、そのまま「seeing」にします（agree → agreeing）。"
  },
  {
    id: "pg2_11",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "短母音＋子音 → 子音2回",
    question: "「run（走る）」の -ing 形として正しいつづりは？",
    jp: "短く発音する母音（u）＋子音（n）で終わっています。",
    choices: ["running", "runing", "runnning"],
    answer: "running",
    speak: "He is running fast.",
    hint: "「ラン」と短く切って終わるので、n を2回重ねて -ing をつけます。",
    exp: "「短い母音1つ＋子音1つ」で終わる単語は最後の子音を重ねます（run → running）。"
  },
  {
    id: "pg2_12",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "swim → swimming",
    question: "[S]The boys[/S] are ___ in the pool.",
    jp: "少年たちはプールで泳いでいる。（swim を使って）",
    choices: ["swimming", "swiming", "swimmming"],
    answer: "swimming",
    speak: "The boys are swimming in the pool.",
    hint: "swim も「短母音 i ＋ 子音 m」なので m を重ねます。",
    exp: "swim → 「swimming」（m が2つ）です。"
  },
  {
    id: "pg2_13",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "sit → sitting",
    question: "[S]A cat[/S] is ___ on the sofa.",
    jp: "ネコがソファの上に座っている。（sit を使って）",
    choices: ["sitting", "siting", "sittting"],
    answer: "sitting",
    speak: "A cat is sitting on the sofa.",
    hint: "sit の最後の t を重ねて -ing をつけます。",
    exp: "sit → 「sitting」（t が2つ）です。"
  },
  {
    id: "pg2_14",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "get → getting",
    question: "[S]It[/S] is ___ dark outside.",
    jp: "外がだんだん暗くなってきている。（get を使って）",
    choices: ["getting", "geting", "getteng"],
    answer: "getting",
    speak: "It is getting dark outside.",
    hint: "get（〜になる）の最後の t を2回重ねます。",
    exp: "get → 「getting」です。It is getting dark / cold / warm（だんだん〜になってきている）はよく使う表現です！"
  },
  {
    id: "pg2_15",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "stop → stopping",
    question: "[S]The rain[/S] is ___.",
    jp: "雨が止みかけている。（stop を使って）",
    choices: ["stopping", "stoping", "stoppping"],
    answer: "stopping",
    speak: "The rain is stopping.",
    hint: "stop（p で終わる）は p を2回重ねます。",
    exp: "stop → 「stopping」（p が2つ）です。shop → shopping、cut → cutting、put → putting も仲間です。"
  },
  {
    id: "pg2_16",
    level: 2,
    topic: "つづり：子音を重ねないひっかけ",
    ruleTag: "母音2つ＋子音 → 重ねない！",
    question: "「eat（食べる）」や「read（読む）」の -ing 形として正しいのはどれ？",
    jp: "e と a のように『母音が2つ』並んでいるときは子音を重ねる？",
    choices: [
      "eating / reading（重ねない）",
      "eatting / readding（重ねる）",
      "eateing / readeing"
    ],
    answer: "eating / reading（重ねない）",
    fixedOrder: true,
    speak: "They are eating lunch and reading books.",
    hint: "eat（ea）、read（ea）、wait（ai）、look（oo）のように母音が2つ並ぶときは重ねません！",
    exp: "要注意ひっかけ！ 子音を重ねるのは『短い母音1つ＋子音1つ』のときだけ。ea / oo / ai のように母音が2つ続くときは「eating / reading / cooking / raining」とそのままつけます。"
  },
  {
    id: "pg2_17",
    level: 2,
    topic: "つづり：子音を重ねないひっかけ",
    ruleTag: "visit → visiting（後ろにアクセントなし）",
    question: "「visit（訪れる）」の -ing 形として正しいつづりは？",
    jp: "VI-sit と『前』に強いアクセントがある2音節の単語です。",
    choices: ["visiting", "visitting", "visiteing"],
    answer: "visiting",
    speak: "We are visiting our aunt today.",
    hint: "後ろにアクセントがないときは、t を重ねずにそのまま -ing をつけます。",
    exp: "「visit → visiting」「listen → listening」「open → opening」は、強いアクセントが後ろにないので子音を重ねません！（逆に begin → beginning は後ろにアクセントがあるので n を重ねます）"
  },
  {
    id: "pg2_18",
    level: 2,
    topic: "つづり：ie → y ＋ ing",
    ruleTag: "lie / die の変化",
    question: "「lie（横たわる／うそをつく）」に -ing をつけた正しい形は？",
    jp: "-ie で終わる動詞の特別な変化です。",
    choices: ["lying", "lieing", "liing"],
    answer: "lying",
    speak: "The dog is lying on the floor.",
    hint: "-ie を「y」に変えてから -ing をつけます！",
    exp: "超重要パターン！ 「-ie」で終わる動詞（lie / die / tie）は、ie を「y」に変えて -ing をつけます（lie → lying / die → dying / tie → tying）。"
  },
  {
    id: "pg2_19",
    level: 2,
    topic: "つづり：ie → y ＋ ing",
    ruleTag: "tie → tying",
    question: "[S]He[/S] is ___ his shoelaces.",
    jp: "彼はくつひもを結んでいる。（tie を使って）",
    choices: ["tying", "tieing", "tiing"],
    answer: "tying",
    speak: "He is tying his shoelaces.",
    hint: "tie（結ぶ）も -ie で終わるので ie → y にします。",
    exp: "tie → 「tying」になります。"
  },
  {
    id: "pg2_20",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "come → coming",
    question: "[S]Spring[/S] is ___ soon.",
    jp: "もうすぐ春がやって来る（近づいている）。（come を使って）",
    choices: ["coming", "comeing", "comming"],
    answer: "coming",
    speak: "Spring is coming soon.",
    hint: "come の e を取って -ing にします（m は1つ！）。",
    exp: "come → 「coming」（e を取って -ing、m は重ねない）です。"
  },
  {
    id: "pg2_21",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "plan → planning",
    question: "[S]We[/S] are ___ a trip to Hokkaido.",
    jp: "私たちは北海道旅行を計画している。（plan を使って）",
    choices: ["planning", "planing", "planeing"],
    answer: "planning",
    speak: "We are planning a trip to Hokkaido.",
    hint: "plan（プラン）は短母音＋n なので n を2回重ねます。",
    exp: "plan → 「planning」（n が2つ）です。"
  },
  {
    id: "pg2_22",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "dance → dancing",
    question: "[S]Yuka[/S] is ___ on the stage.",
    jp: "ユカはステージの上で踊っている。（dance を使って）",
    choices: ["dancing", "danceing", "dansing"],
    answer: "dancing",
    speak: "Yuka is dancing on the stage.",
    hint: "dance の最後の e を取って -ing をつけます。",
    exp: "dance → 「dancing」です。"
  },
  {
    id: "pg2_23",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "use → using",
    question: "[S]Are[/S] you ___ this computer now?",
    jp: "今このコンピュータを使っていますか？（use を使って）",
    choices: ["using", "useing", "ussing"],
    answer: "using",
    speak: "Are you using this computer now?",
    hint: "use の最後の e を取って -ing にします。",
    exp: "use → 「using」です。"
  },
  {
    id: "pg2_24",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "chat → chatting",
    question: "[S]The girls[/S] are ___ in the classroom.",
    jp: "女の子たちは教室でおしゃべりしている。（chat を使って）",
    choices: ["chatting", "chating", "chatteing"],
    answer: "chatting",
    speak: "The girls are chatting in the classroom.",
    hint: "chat（チャット）は短母音 a ＋ t なので t を重ねます。",
    exp: "chat → 「chatting」（t が2つ）です。"
  },
  {
    id: "pg2_25",
    level: 2,
    topic: "つづり：そのまま-ing",
    ruleTag: "snow → snowing（wは重ねない）",
    question: "[S]It[/S] is ___ outside.",
    jp: "外で雪が降っている。（snow を使って）",
    choices: ["snowing", "snowwing", "snoweing"],
    answer: "snowing",
    speak: "It is snowing outside.",
    hint: "w や y で終わる動詞（snow / draw / show / play）は最後を重ねません！",
    exp: "w・y・x で終わる動詞は決して重ねません。そのまま「snowing」にします（draw → drawing / fix → fixing）。"
  },
  {
    id: "pg2_26",
    level: 2,
    topic: "be動詞の選択",
    ruleTag: "不可算名詞・単数扱い",
    question: "[S]Everyone[/S] ___ waiting for you.",
    jp: "みんなあなたを待っています。",
    choices: ["is", "are", "am"],
    answer: "is",
    speak: "Everyone is waiting for you.",
    hint: "「みんな（Everyone）」は意味は多くても文法上は『単数扱い』です！",
    exp: "Everyone / Everybody / Someone は単数扱いなので「is」を使います。"
  },
  {
    id: "pg2_27",
    level: 2,
    topic: "つづり：子音を重ねる",
    ruleTag: "begin → beginning",
    question: "[S]The concert[/S] is ___ now.",
    jp: "コンサートが今始まろうとしている。（begin を使って）",
    choices: ["beginning", "begining", "begineing"],
    answer: "beginning",
    speak: "The concert is beginning now.",
    hint: "begin は後ろの GIN に強いアクセントがあるため、n を2回重ねます。",
    exp: "begin → 「beginning」（n が2つ）です。"
  },
  {
    id: "pg2_28",
    level: 2,
    topic: "つづり：eを取るパターン",
    ruleTag: "smile → smiling",
    question: "[S]The baby[/S] is ___ at us.",
    jp: "赤ちゃんが私たちに向かってほほえんでいる。（smile を使って）",
    choices: ["smiling", "smileing", "smilling"],
    answer: "smiling",
    speak: "The baby is smiling at us.",
    hint: "smile の最後の e を取って -ing をつけます。",
    exp: "smile → 「smiling」です。"
  },
  {
    id: "pg2_29",
    level: 2,
    topic: "be動詞の選択",
    ruleTag: "短縮形 You're / We're / They're",
    question: "「彼女たちは今走っている。」を短縮形で表した正しい文は？",
    jp: "They are を短縮し、run の -ing 形も正しく選ぼう。",
    choices: [
      "They're running now.",
      "They're runing now.",
      "Their running now."
    ],
    answer: "They're running now.",
    speak: "They're running now.",
    hint: "They are ＝ They're（Their は「彼女たちの」）。run は n を重ねます。",
    exp: "「They're（＝They are）running now.」が正解です。"
  },
  {
    id: "pg2_30",
    level: 2,
    topic: "L2総チェック",
    ruleTag: "-ing のつづり確認",
    question: "次の4つの -ing 形の組み合わせのうち、【すべて正しい】ものはどれ？",
    jp: "e抜き・子音重ね・yそのまま・ie変化の総点検です。",
    choices: [
      "studying / making / running / lying",
      "studiing / makeing / running / lying",
      "studying / making / runing / lieing"
    ],
    answer: "studying / making / running / lying",
    fixedOrder: true,
    speak: "",
    hint: "study（そのまま）、make（e抜き）、run（n重ね）、lie（ie→y）を1つずつチェック！",
    exp: "完璧です！\n①そのまま: studying\n②eを取る: making\n③子音重ね: running\n④ie→y: lying\nの4パターンを確実に押さえられました。"
  },

  // =========================================================================
  // Level 3: 過去進行形（was / were ＋ -ing）＆ 疑問文・否定文（30問）
  // =========================================================================
  {
    id: "pg3_01",
    level: 3,
    topic: "過去進行形の基本",
    ruleTag: "was ＋ -ing",
    question: "[S]I[/S] ___ playing video games [T]at eight last night[/T].",
    jp: "私は昨夜の8時にちょうどテレビゲームをしていた。",
    choices: ["was", "am", "were"],
    answer: "was",
    speak: "I was playing video games at eight last night.",
    hint: "[T]at eight last night[/T]（昨夜の8時に）は過去の一時点です。主語 I の過去の be動詞は？",
    exp: "過去の特定の時刻に「〜している最中だった」は過去進行形（was / were ＋ -ing）を使います。I の過去形は「was」です。"
  },
  {
    id: "pg3_02",
    level: 3,
    topic: "過去進行形の基本",
    ruleTag: "were ＋ -ing",
    question: "[S]We[/S] ___ talking about the movie [T]then[/T].",
    jp: "私たちはそのとき、その映画について話していた。",
    choices: ["were", "was", "are"],
    answer: "were",
    speak: "We were talking about the movie then.",
    hint: "[T]then[/T]（そのとき）＝過去。主語が We（複数）なので…？",
    exp: "主語が We / you / 複数のときの過去進行形は「were ＋ -ing」を使います。「then（そのとき）」は過去進行形の定番の合図です。"
  },
  {
    id: "pg3_03",
    level: 3,
    topic: "過去進行形の基本",
    ruleTag: "過去の点 vs 過去進行",
    question: "[S]What[/S] ___ you doing [T]at 3 p.m. yesterday[/T]?",
    jp: "昨日の午後3時に何をしていましたか？",
    choices: ["were", "was", "did"],
    answer: "were",
    speak: "What were you doing at 3 p.m. yesterday?",
    hint: "主語が you で、後ろが doing（-ing形）です！",
    exp: "you の過去進行形は「were」を使うので「What were you doing 〜?」となります（did は不可）。"
  },
  {
    id: "pg3_04",
    level: 3,
    topic: "過去進行形＋When",
    ruleTag: "〜したとき、…していた",
    question: "[S]I[/S] ___ a book [T]when Ken came to my house[/T].",
    jp: "ケンが私の家に来たとき、私は本を読んでいた。",
    choices: ["was reading", "am reading", "readed"],
    answer: "was reading",
    speak: "I was reading a book when Ken came to my house.",
    hint: "「ケンが来た（came＝過去形）その瞬間にちょうど読んでいた」という過去進行形です。",
    exp: "「when ＋ 過去形（〜したとき）、…していた（was/were ＋ -ing）」は過去進行形の超定番パターンです！"
  },
  {
    id: "pg3_05",
    level: 3,
    topic: "過去進行形＋When",
    ruleTag: "電話が鳴ったとき",
    question: "[S]My mother[/S] ___ dinner [T]when the phone rang[/T].",
    jp: "電話が鳴ったとき、母は夕食を作っていた。",
    choices: ["was cooking", "is cooking", "cooked"],
    answer: "was cooking",
    speak: "My mother was cooking dinner when the phone rang.",
    hint: "rang（ring の過去形＝鳴った）とき、進行中だった動作です。",
    exp: "過去の出来事（電話が鳴った）が起きた瞬間に進行していたので「was cooking」にします。"
  },
  {
    id: "pg3_06",
    level: 3,
    topic: "現在進行形の疑問文",
    ruleTag: "Be動詞を先頭に",
    question: "「ケンは今、部屋を掃除していますか？」を表す正しい疑問文は？",
    jp: "現在進行形の疑問文の作り方を確認しよう。",
    choices: [
      "Is Ken cleaning his room now?",
      "Does Ken cleaning his room now?",
      "Ken is cleaning his room now?"
    ],
    answer: "Is Ken cleaning his room now?",
    speak: "Is Ken cleaning his room now?",
    hint: "肯定文「Ken is cleaning 〜.」の is を Ken の前に出します。",
    exp: "進行形の疑問文は Be動詞を主語の前に出して「Is Ken cleaning his room now?」にします。"
  },
  {
    id: "pg3_07",
    level: 3,
    topic: "進行形の疑問文への答え方",
    ruleTag: "Yes/No の答え方",
    question: "「Are your parents watching TV?（ご両親はテレビを見ていますか？）」に「はい、見ています」と答えると？",
    jp: "your parents（あなたのご両親＝複数）を代名詞に直して答えよう。",
    choices: [
      "Yes, they are.",
      "Yes, we are.",
      "Yes, they do."
    ],
    answer: "Yes, they are.",
    speak: "Yes, they are.",
    hint: "your parents は「彼ら（they）」、質問が Are なので答えも are で受けます。",
    exp: "質問の主語 your parents を they に変え、Are で聞かれているので「Yes, they are.」と答えます。"
  },
  {
    id: "pg3_08",
    level: 3,
    topic: "現在進行形の否定文",
    ruleTag: "be ＋ not ＋ -ing",
    question: "「私は今、音楽を聴いていません。」を表す正しい否定文は？",
    jp: "進行形の否定文で not を置く場所を確認しよう。",
    choices: [
      "I am not listening to music now.",
      "I don't listening to music now.",
      "I not am listening to music now."
    ],
    answer: "I am not listening to music now.",
    speak: "I am not listening to music now.",
    hint: "Be動詞（am/is/are/was/were）のすぐ後ろに not を置きます。",
    exp: "進行形の否定文は「be動詞 ＋ not ＋ -ing」です。don't / doesn't / didn't は使いません。"
  },
  {
    id: "pg3_09",
    level: 3,
    topic: "過去進行形の否定文",
    ruleTag: "wasn't / weren't",
    question: "「そのとき、雨は降っていませんでした。」を表す正しい文は？",
    jp: "It was raining then. を否定文にしよう。",
    choices: [
      "It wasn't raining then.",
      "It didn't raining then.",
      "It isn't raining then."
    ],
    answer: "It wasn't raining then.",
    speak: "It wasn't raining then.",
    hint: "was の後ろに not を入れた短縮形 wasn't を使います。",
    exp: "過去進行形の否定は「wasn't / weren't ＋ -ing」なので「It wasn't raining then.」になります。"
  },
  {
    id: "pg3_10",
    level: 3,
    topic: "過去進行形の疑問文と答え方",
    ruleTag: "Were you ...? → Yes, I was.",
    question: "「Were you sleeping at ten last night?」に「いいえ、寝ていませんでした」と答えると？",
    jp: "I（私）の過去の be動詞に注意！",
    choices: [
      "No, I wasn't.",
      "No, I weren't.",
      "No, I didn't."
    ],
    answer: "No, I wasn't.",
    speak: "No, I wasn't.",
    hint: "「Were you 〜?」でも、答える主語が I になったら was / wasn't になります！",
    exp: "超重要！ 「Were you 〜?」と聞かれても、答えるときは主語が I になるので「Yes, I was. / No, I wasn't.」になります（No, I weren't. は×）。"
  },
  {
    id: "pg3_11",
    level: 3,
    topic: "進行形の疑問文（Whoが主語）",
    ruleTag: "Who is 〜ing?",
    question: "「だれがキッチンで歌っているのですか？」を表す正しい英文は？",
    jp: "疑問詞 Who 自身が主語のときは単数扱い＋そのままの語順です。",
    choices: [
      "Who is singing in the kitchen?",
      "Who are singing in the kitchen?",
      "Who singing is in the kitchen?"
    ],
    answer: "Who is singing in the kitchen?",
    speak: "Who is singing in the kitchen?",
    hint: "「Who ＋ is ＋ 〜ing?」と、Who を3人称単数の主語として扱います。",
    exp: "Who が主語になるときは単数扱い（is / was）で「Who is singing 〜?」の語順になります。"
  },
  {
    id: "pg3_12",
    level: 3,
    topic: "過去進行形（主語に注意）",
    ruleTag: "everyone は単数扱い was",
    question: "[S]Everyone[/S] ___ laughing when I entered the room.",
    jp: "私が部屋に入ったとき、みんな笑っていた。",
    choices: ["was", "were", "are"],
    answer: "was",
    speak: "Everyone was laughing when I entered the room.",
    hint: "Everyone は単数扱いなので過去の be動詞も単数形を使います。",
    exp: "Everyone は単数扱いなので「was laughing」になります。"
  },
  {
    id: "pg3_13",
    level: 3,
    topic: "進行形の疑問詞疑問文",
    ruleTag: "Where / What / Why",
    question: "「あなたはなぜ笑っているのですか？」を英語で言うと？",
    jp: "疑問詞 Why ＋ 進行形の疑問文の語順（be ＋ 主語 ＋ -ing）です。",
    choices: [
      "Why are you laughing?",
      "Why you are laughing?",
      "Why do you laughing?"
    ],
    answer: "Why are you laughing?",
    speak: "Why are you laughing?",
    hint: "疑問詞の後ろは「are you laughing」と倒置の疑問文になります。",
    exp: "「Why ＋ are ＋ you ＋ laughing?」が正しい疑問文の語順です。"
  },
  {
    id: "pg3_14",
    level: 3,
    topic: "過去進行形の否定文",
    ruleTag: "複数の主語 weren't",
    question: "[S]They[/S] ___ listening to the teacher [T]at that time[/T].",
    jp: "彼らはそのとき先生の話を聞いていなかった。",
    choices: ["weren't", "wasn't", "didn't"],
    answer: "weren't",
    speak: "They weren't listening to the teacher at that time.",
    hint: "主語が They（複数）で [T]at that time[/T]（そのとき＝過去）です。",
    exp: "They（複数）の過去否定なので「weren't（were not）」を使います。"
  },
  {
    id: "pg3_15",
    level: 3,
    topic: "過去進行形＋While",
    ruleTag: "〜している間に（2つの進行）",
    question: "[S]Tom[/S] was playing the guitar [T]while[/T] [S]Amy[/S] ___ a song.",
    jp: "エイミーが歌を歌っている間、トムはギターを弾いていた。",
    choices: ["was singing", "is singing", "sings"],
    answer: "was singing",
    speak: "Tom was playing the guitar while Amy was singing a song.",
    hint: "トムが弾いていた（過去進行）のと同じ過去の時間に、エイミーも進行中でした。",
    exp: "「while（〜している間）」は2つの動作が同時に過去で進行していたことを表すときによく過去進行形同士で使います。"
  },
  {
    id: "pg3_16",
    level: 3,
    topic: "過去形 vs 過去進行形",
    ruleTag: "昨日の出来事 vs 昨日のその時刻",
    question: "「私は昨日の午後、部屋を掃除した（ただの過去の事実）。」ならどっち？",
    jp: "特定の時刻の真っ最中ではなく、「掃除した」という事実全体です。",
    choices: [
      "I cleaned my room yesterday afternoon.",
      "I was cleaning my room yesterday afternoon."
    ],
    answer: "I cleaned my room yesterday afternoon.",
    fixedOrder: true,
    speak: "I cleaned my room yesterday afternoon.",
    hint: "「〜した」という完了した過去の事実だけなら普通の過去形です。",
    exp: "「昨日〜した（完結した事実）」は過去形 cleaned、「昨日3時にちょうど〜していた（途中）」は過去進行形 was cleaning を使います。"
  },
  {
    id: "pg3_17",
    level: 3,
    topic: "過去形 vs 過去進行形",
    ruleTag: "昨日のその時刻の真っ最中",
    question: "「私は昨日の午後3時に、ちょうど部屋を掃除していたところだった。」ならどっち？",
    jp: "午後3時という瞬間に、掃除の途中だった場面です。",
    choices: [
      "I was cleaning my room at three yesterday afternoon.",
      "I cleaned my room at three yesterday afternoon."
    ],
    answer: "I was cleaning my room at three yesterday afternoon.",
    fixedOrder: true,
    speak: "I was cleaning my room at three yesterday afternoon.",
    hint: "「昨日の3時にちょうど〜していた（進行中）」です。",
    exp: "過去のある時刻（at three yesterday afternoon）に進行していたので過去進行形「was cleaning」がぴったりです。"
  },
  {
    id: "pg3_18",
    level: 3,
    topic: "否定文の短縮形",
    ruleTag: "is not / are not の短縮",
    question: "「彼は今、昼寝をしていません。」を自然な短縮形で言うと？",
    jp: "He is not sleeping の短縮形を選ぼう。",
    choices: [
      "He isn't sleeping now.",
      "He don't sleeping now.",
      "He am not sleeping now."
    ],
    answer: "He isn't sleeping now.",
    speak: "He isn't sleeping now.",
    hint: "is not → isn't（または He's not）を使います。",
    exp: "「He isn't sleeping now.」（または He's not sleeping now.）が正しい表現です。"
  },
  {
    id: "pg3_19",
    level: 3,
    topic: "疑問文の変換",
    ruleTag: "肯定文 → 疑問文",
    question: "「[S]The students[/S] were reading books.」を疑問文に直すと？",
    jp: "主語と be動詞の位置を入れ替えます。",
    choices: [
      "Were the students reading books?",
      "Did the students reading books?",
      "Was the students reading books?"
    ],
    answer: "Were the students reading books?",
    speak: "Were the students reading books?",
    hint: "were を文の先頭（主語 The students の前）に出します。",
    exp: "「Were the students reading books?」になります。"
  },
  {
    id: "pg3_20",
    level: 3,
    topic: "過去進行形の疑問詞",
    ruleTag: "Who was ...? / Where were ...?",
    question: "「そのとき、ケンはどこを走っていたのですか？」を表す正しい文は？",
    jp: "Where ＋ was ＋ Ken ＋ running ...? の語順を作ろう。",
    choices: [
      "Where was Ken running then?",
      "Where Ken was running then?",
      "Where did Ken running then?"
    ],
    answer: "Where was Ken running then?",
    speak: "Where was Ken running then?",
    hint: "疑問詞 Where の後ろは疑問文の語順（was Ken running）にします。",
    exp: "「Where was Ken running then?」が正解です。"
  },
  {
    id: "pg3_21",
    level: 3,
    topic: "過去進行形（主語 A and B）",
    ruleTag: "2人のときは were",
    question: "[S]Yumi and her brother[/S] ___ making a snowman [T]yesterday morning[/T].",
    jp: "ユミと弟は昨日の朝、雪だるまを作っていた。",
    choices: ["were", "was", "are"],
    answer: "were",
    speak: "Yumi and her brother were making a snowman yesterday morning.",
    hint: "ユミと弟＝2人（複数）で、時は昨日（過去）です。",
    exp: "複数主語＋過去なので「were」を使います。"
  },
  {
    id: "pg3_22",
    level: 3,
    topic: "現在進行形の疑問詞",
    ruleTag: "Who are you waiting for?",
    question: "「あなたはだれを待っているのですか？」の末尾に必要な前置詞は？\nWho are you waiting ___?",
    jp: "「〜を待つ」は wait の後ろに1語必要です。",
    choices: ["for", "to", "at"],
    answer: "for",
    speak: "Who are you waiting for?",
    hint: "「〜を待つ」＝ wait ○○ の熟語を思い出そう！",
    exp: "「wait for 〜（〜を待つ）」の for を文末に残して「Who are you waiting for?」と言います。"
  },
  {
    id: "pg3_23",
    level: 3,
    topic: "疑問文への返事",
    ruleTag: "Is it raining? → No, it isn't.",
    question: "「Is it raining outside?」に「いいえ、降っていません」と答えると？",
    jp: "主語 it と be動詞 is に合わせよう。",
    choices: [
      "No, it isn't.",
      "No, it doesn't.",
      "No, there isn't."
    ],
    answer: "No, it isn't.",
    speak: "No, it isn't.",
    hint: "Is it 〜? で聞かれたら it isn't で答えます。",
    exp: "「Is it 〜?」への否定の返事は「No, it isn't.」です。"
  },
  {
    id: "pg3_24",
    level: 3,
    topic: "過去進行形の場面理解",
    ruleTag: "過去進行形にしない（ただの順次動作）",
    question: "「昨日帰宅して、手を洗った。」のように動作が順番に起きたときは？\nI came home and ___ my hands yesterday.",
    jp: "同じ時刻に進行中ではなく、順番に「〜して、…した」という過去の動作です。",
    choices: ["washed", "was washing", "wash"],
    answer: "washed",
    speak: "I came home and washed my hands yesterday.",
    hint: "「帰宅した（came）→ 手を洗った（？）」と続く過去の出来事です。",
    exp: "「〜して、そして…した」と順番に起きた過去の事実は過去形同士を並べて「I came home and washed my hands.」にします。"
  },
  {
    id: "pg3_25",
    level: 3,
    topic: "過去進行形（主語：家族・動物）",
    ruleTag: "My cat was sleeping",
    question: "「私が起きたとき、私のネコはベッドの上で寝ていた。」の空欄は？\n[S]My cat[/S] ___ on my bed when I woke up.",
    jp: "単数の動物＋過去の進行中の動作です。",
    choices: ["was sleeping", "were sleeping", "is sleeping"],
    answer: "was sleeping",
    speak: "My cat was sleeping on my bed when I woke up.",
    hint: "My cat は1匹（単数）で、when I woke up（目が覚めたとき＝過去）です。",
    exp: "「My cat was sleeping on my bed 〜」となります。"
  },
  {
    id: "pg3_26",
    level: 3,
    topic: "語順チェック",
    ruleTag: "疑問文の語順",
    question: "「そのとき、あなたはだれと話していたのですか？」を表す正しい英文は？",
    jp: "Who / were / you / talking / with / then? の順番を確認しよう。",
    choices: [
      "Who were you talking with then?",
      "Who you were talking with then?",
      "Who did you talking with then?"
    ],
    answer: "Who were you talking with then?",
    speak: "Who were you talking with then?",
    hint: "疑問詞 Who の後ろに「were you talking with then?」を続けます。",
    exp: "「Who were you talking with then?」（または talking to）が正しい語順です。"
  },
  {
    id: "pg3_27",
    level: 3,
    topic: "過去進行形の表現",
    ruleTag: "all day yesterday（昨日一日中）",
    question: "「昨日一日中ずっと雨が降っていた。」を進行形で表すと？\n[S]It[/S] ___ [T]all day yesterday[/T].",
    jp: "昨日一日中ずっと降り続いていた様子を描写します。",
    choices: ["was raining", "is raining", "were raining"],
    answer: "was raining",
    speak: "It was raining all day yesterday.",
    hint: "主語 It ＋ 昨日（過去）の継続的動作なので was raining にします。",
    exp: "「all day yesterday（昨日一日中）」と組み合わせるときも過去進行形「It was raining all day yesterday.」がよく使われます。"
  },
  {
    id: "pg3_28",
    level: 3,
    topic: "誤文訂正",
    ruleTag: "Did ＋ -ing はNG",
    question: "次のうち、文法的に【間違いがある】文はどれ？",
    jp: "過去進行形のルール違反を見抜こう。",
    choices: [
      "Did she studying math at nine?",
      "Was she studying math at nine?",
      "She wasn't studying math at nine."
    ],
    answer: "Did she studying math at nine?",
    fixedOrder: true,
    speak: "",
    hint: "Did を使って -ing 形と組み合わせている文があります！",
    exp: "進行形の疑問文では Did ではなく「Was / Were」を使います。「Was she studying math at nine?」に直します。"
  },
  {
    id: "pg3_29",
    level: 3,
    topic: "進行形の語順（副詞の位置）",
    ruleTag: "just / still と進行形",
    question: "「私はまだ（今も）宿題をしている最中です。」を表すとき、still（まだ）を入れる自然な位置は？",
    jp: "be動詞の後ろ・-ing の前に置きます。",
    choices: [
      "I am still doing my homework.",
      "I still am doing my homework.",
      "I am doing still my homework."
    ],
    answer: "I am still doing my homework.",
    speak: "I am still doing my homework.",
    hint: "still は『be動詞と -ing の間』に挟み込むのが基本です！",
    exp: "still（まだ）は「am / is / are ＋ still ＋ 〜ing」のように be動詞の後ろに置きます。"
  },
  {
    id: "pg3_30",
    level: 3,
    topic: "L3総チェック",
    ruleTag: "現在・過去進行形の疑問否定",
    question: "進行形の疑問文・否定文のルールとして【正しい】まとめはどれ？",
    jp: "Be動詞の性質と同じになる理由を押さえよう。",
    choices: [
      "be動詞（am/is/are/was/were）をそのまま前に出して疑問文、後ろに not を置いて否定文にする",
      "現在なら Do/Does、過去なら Did を使って疑問文・否定文にする",
      "過去進行形の否定は didn't ＋ -ing にする"
    ],
    answer: "be動詞（am/is/are/was/were）をそのまま前に出して疑問文、後ろに not を置いて否定文にする",
    fixedOrder: true,
    speak: "",
    hint: "進行形は「be動詞の文」の仲間です！",
    exp: "大正解！ 進行形は「be動詞」が主軸なので、疑問文・否定文の作り方はすべて Be動詞のルールと同じです。"
  }
,

  // =========================================================================
  // Level 4: 進行形にできない「状態動詞」の壁（know / like / want / have）（30問）
  // =========================================================================
  {
    id: "pg4_01",
    level: 4,
    topic: "状態動詞：know",
    ruleTag: "知っている → 現在形のみ",
    question: "「私は彼のことをよく知っている。」を表す正しい英文はどっち？",
    jp: "日本語では「知っている」と訳しますが、英語ではどう表す？",
    choices: [
      "I know him very well.",
      "I am knowing him very well."
    ],
    answer: "I know him very well.",
    fixedOrder: true,
    speak: "I know him very well.",
    hint: "know（知っている）は途中でやめたり始めたりできない『状態』を表す動詞です。",
    exp: "超重要！ know（知っている）は状態動詞なので進行形（am knowing）にはせず、現在形「I know him very well.」にします。"
  },
  {
    id: "pg4_02",
    level: 4,
    topic: "状態動詞：like",
    ruleTag: "好きだ → 進行形×",
    question: "「ユミは犬が大好きだ（気に入っている）。」を表す正しい文は？",
    jp: "感情・好みを表す like / love は状態動詞です。",
    choices: [
      "Yumi likes dogs very much.",
      "Yumi is liking dogs very much."
    ],
    answer: "Yumi likes dogs very much.",
    fixedOrder: true,
    speak: "Yumi likes dogs very much.",
    hint: "like（好む）は進行形にしません。",
    exp: "like / love / hate のような感情・好みを表す動詞は状態動詞なので進行形にせず「likes」にします。"
  },
  {
    id: "pg4_03",
    level: 4,
    topic: "状態動詞：want",
    ruleTag: "ほしがっている → 進行形×",
    question: "「今、新しい自転車をほしがっている。」を表す正しい文は？\n[S]Ken[/S] ___ a new bicycle [T]now[/T].",
    jp: "now がついていても want は進行形にできません！",
    choices: ["wants", "is wanting", "wanting"],
    answer: "wants",
    speak: "Ken wants a new bicycle now.",
    hint: "「now（今）」があっても、want（ほしいと思う）は状態動詞です！",
    exp: "ひっかけ注意！ [T]now[/T] がついていても、want（ほしがっている）や need（必要としている）は状態動詞なので現在形「wants」にします。"
  },
  {
    id: "pg4_04",
    level: 4,
    topic: "状態動詞：have（所有）",
    ruleTag: "持っている → 進行形×",
    question: "「私は今、2匹のネコを飼っている（持っている）。」を表す正しい文は？",
    jp: "所有の have（持っている・飼っている）は状態動詞です。",
    choices: [
      "I have two cats now.",
      "I am having two cats now."
    ],
    answer: "I have two cats now.",
    fixedOrder: true,
    speak: "I have two cats now.",
    hint: "「所有している・飼っている」という意味の have は進行形にできません。",
    exp: "所有を表す have（持っている・家族やペットがいる）は状態動詞なので、進行形（am having）にはせず「I have two cats now.」にします。"
  },
  {
    id: "pg4_05",
    level: 4,
    topic: "動作の have vs 所有の have",
    ruleTag: "食べている → 進行形○！",
    question: "「ケンは今、朝ごはんを食べているところだ。」を表す正しい文は？",
    jp: "今回は「所有」ではなく「食べる」という動作の have です！",
    choices: [
      "Ken is having breakfast now.",
      "Ken has breakfast now."
    ],
    answer: "Ken is having breakfast now.",
    fixedOrder: true,
    speak: "Ken is having breakfast now.",
    hint: "have lunch / have a bath / have a good time のような『動作・体験』の have は進行形OK！",
    exp: "超頻出の使い分け！ 「所有の have」は進行形×、「食べる・シャワーを浴びる・楽しい時間を過ごす（have breakfast / have a good time）」などの動作の have は進行形「is having」にできます！"
  },
  {
    id: "pg4_06",
    level: 4,
    topic: "状態動詞：need",
    ruleTag: "必要としている → 進行形×",
    question: "「私は今、あなたの手助けを必要としています。」の空欄は？\n[S]I[/S] ___ your help [T]right now[/T].",
    jp: "right now があっても need は状態動詞です。",
    choices: ["need", "am needing", "needing"],
    answer: "need",
    speak: "I need your help right now.",
    hint: "need（必要としている）は進行形にできる？",
    exp: "need（必要である）も状態動詞なので、right now があっても進行形にせず現在形「need」を使います。"
  },
  {
    id: "pg4_07",
    level: 4,
    topic: "状態動詞：understand",
    ruleTag: "理解している → 進行形×",
    question: "「私はあなたの言っていることがわかります（理解している）。」の空欄は？\n[S]I[/S] ___ what you mean.",
    jp: "理解・認識の動詞 understand / remember は状態動詞です。",
    choices: ["understand", "am understanding", "understanding"],
    answer: "understand",
    speak: "I understand what you mean.",
    hint: "「わかっている」は『頭の中の状態』なので進行形にしません。",
    exp: "understand（理解している）・remember（覚えている）・forget（忘れる）などの認識動詞は原則進行形にせず現在形「understand」にします。"
  },
  {
    id: "pg4_08",
    level: 4,
    topic: "状態動詞：remember",
    ruleTag: "覚えている → 進行形×",
    question: "「彼女の名前をまだ覚えていますか？」を表す正しい疑問文は？",
    jp: "remember（覚えている）は状態動詞です。",
    choices: [
      "Do you still remember her name?",
      "Are you still remembering her name?"
    ],
    answer: "Do you still remember her name?",
    fixedOrder: true,
    speak: "Do you still remember her name?",
    hint: "remember は進行形にしないため、Do you 〜? で聞きます。",
    exp: "「覚えている」という状態を表す remember は進行形にせず「Do you still remember 〜?」とします。"
  },
  {
    id: "pg4_09",
    level: 4,
    topic: "状態動詞：belong to",
    ruleTag: "属している・所有物だ → 進行形×",
    question: "「このカバンは私のものです（私に属している）。」を表す正しい文は？",
    jp: "belong to 〜（〜に属する・〜のものだ）の進行形可否を判定しよう。",
    choices: [
      "This bag belongs to me.",
      "This bag is belonging to me."
    ],
    answer: "This bag belongs to me.",
    fixedOrder: true,
    speak: "This bag belongs to me.",
    hint: "「〜のものだ／〜（部活など）に所属している」は状態動詞です。",
    exp: "belong to 〜（〜に所属している・〜のものだ）は代表的な状態動詞なので「belongs to」にします。"
  },
  {
    id: "pg4_10",
    level: 4,
    topic: "状態動詞：resemble",
    ruleTag: "似ている → 進行形×",
    question: "「リサはお母さんにとてもよく似ている。」の空欄は？\n[S]Lisa[/S] ___ her mother very much.",
    jp: "「似ている（resemble）」は今だけ似たりやめたりする動作ではありません。",
    choices: ["resembles", "is resembling", "resembling"],
    answer: "resembles",
    speak: "Lisa resembles her mother very much.",
    hint: "resemble（似ている）は状態動詞なので進行形にしません。",
    exp: "resemble（似ている）も状態動詞です（3単現の s をつけて resembles にします）。"
  },
  {
    id: "pg4_11",
    level: 4,
    topic: "think の使い分け",
    ruleTag: "意見「〜だと思う」vs「考え中だ」",
    question: "「私は彼は親切だと思う（意見）。」を表す自然な英文は？",
    jp: "「〜だと思う（意見を持っている）」の think は状態動詞です。",
    choices: [
      "I think that he is kind.",
      "I am thinking that he is kind."
    ],
    answer: "I think that he is kind.",
    fixedOrder: true,
    speak: "I think that he is kind.",
    hint: "「意見を持っている（〜だと思う）」のときは現在形 I think です。",
    exp: "「〜だと思う（意見）」の意味の think は状態動詞なので「I think 〜」にします。（一方「今それについて考え中です」は I'm thinking about it. と進行形にできます！）"
  },
  {
    id: "pg4_12",
    level: 4,
    topic: "think の使い分け",
    ruleTag: "考えている最中 → 進行形○",
    question: "「静かにして、今この問題について考えている最中なんだ。」ならどっち？\nBe quiet! [S]I[/S] ___ about this problem.",
    jp: "頭を動かして「熟考している最中」の動作です。",
    choices: ["am thinking", "think", "thinks"],
    answer: "am thinking",
    speak: "Be quiet! I am thinking about this problem.",
    hint: "「〜について考えをめぐらせている最中（think about 〜）」は進行形OKです！",
    exp: "think about 〜（〜について今まさに頭を使って考えている）は『動作』なので進行形「am thinking」にできます。"
  },
  {
    id: "pg4_13",
    level: 4,
    topic: "動作の have（パーティー等）",
    ruleTag: "楽しい時間を過ごしている",
    question: "「私たちは今、パーティーを楽しんでいます。」の空欄は？\n[S]We[/S] ___ a great time at the party [T]now[/T].",
    jp: "have a great time（楽しい時間を過ごす）は動作・体験です。",
    choices: ["are having", "have", "are have"],
    answer: "are having",
    speak: "We are having a great time at the party now.",
    hint: "所有ではなく「体験している最中」なので進行形にできます！",
    exp: "「have a good/great time（楽しい時間を過ごす）」は進行形「are having」にできる代表的な表現です。"
  },
  {
    id: "pg4_14",
    level: 4,
    topic: "状態動詞：live（定住）",
    ruleTag: "住んでいる（長期）は現在形",
    question: "「私の叔父は大阪に住んでいる（ずっと暮らしている）。」の標準的な形は？",
    jp: "一時的な滞在ではなく、普段の居住地を述べる文です。",
    choices: [
      "My uncle lives in Osaka.",
      "My uncle is living in Osaka right now."
    ],
    answer: "My uncle lives in Osaka.",
    fixedOrder: true,
    speak: "My uncle lives in Osaka.",
    hint: "ずっとそこに住んでいる場合は現在形（lives）が基本です。",
    exp: "普段の居住地を言うときは現在形「lives」を使います。（※「今月だけ仮住まいしている」のような一時的な滞在を強調するときだけ is living を使います）"
  },
  {
    id: "pg4_15",
    level: 4,
    topic: "知覚・感覚動詞",
    ruleTag: "look / smell / taste（〜に見える・においがする）",
    question: "「このスープはおいしそうなにおいがする。」を表す正しい文は？",
    jp: "「〜のにおいがする（smell）」は状態・性質を表す用法です。",
    choices: [
      "This soup smells good.",
      "This soup is smelling good."
    ],
    answer: "This soup smells good.",
    fixedOrder: true,
    speak: "This soup smells good.",
    hint: "スープが自ら鼻を動かしているわけではなく「そういう性質・状態」です。",
    exp: "「〜に見える（look）」「〜のにおいがする（smell）」「〜の味がする（taste）」などの状態用法は進行形にせず「smells」を使います。"
  },
  {
    id: "pg4_16",
    level: 4,
    topic: "状態動詞：know（過去）",
    ruleTag: "過去も進行形にしない",
    question: "「そのとき私は彼の名前を知らなかった。」を表す正しい英文は？",
    jp: "過去の話でも know は進行形（was knowing）にはしません！",
    choices: [
      "I didn't know his name then.",
      "I wasn't knowing his name then."
    ],
    answer: "I didn't know his name then.",
    fixedOrder: true,
    speak: "I didn't know his name then.",
    hint: "know は現在でも過去でも進行形にできません。",
    exp: "状態動詞は『過去進行形』にもできません！「I didn't know his name then.」が正解です。"
  },
  {
    id: "pg4_17",
    level: 4,
    topic: "状態動詞：love",
    ruleTag: "愛している → 進行形×",
    question: "「彼女は日本のアニメが大好きだ。」の空欄は？\n[S]She[/S] ___ Japanese anime.",
    jp: "love も状態動詞です。",
    choices: ["loves", "is loving", "loving"],
    answer: "loves",
    speak: "She loves Japanese anime.",
    hint: "主語 She に合わせた現在形（3単現）を選びます。",
    exp: "love は状態動詞なので現在形「loves」を使います。"
  },
  {
    id: "pg4_18",
    level: 4,
    topic: "wear と put on の違い",
    ruleTag: "「身につけている」は進行形OKの動作扱い",
    question: "「ケンは今日、青いジャケットを着ている。」を表す自然な文は？",
    jp: "wear（身につけている）は「進行形」でもよく使います。",
    choices: [
      "Ken is wearing a blue jacket today.",
      "Ken wears a blue jacket today now."
    ],
    answer: "Ken is wearing a blue jacket today.",
    fixedOrder: true,
    speak: "Ken is wearing a blue jacket today.",
    hint: "「今日着ている（その状態が続いている）」は is wearing で自然に表せます！",
    exp: "wear（着ている）・hold（持っている／手に握っている）・sit（座っている）・stand（立っている）などは進行形「is wearing / is sitting / is standing」がよく使われます。"
  },
  {
    id: "pg4_19",
    level: 4,
    topic: "sit / stand の進行形",
    ruleTag: "姿勢の継続は進行形OK",
    question: "「女の人が木の下に立っている。」を表す自然な英文は？",
    jp: "今そこに立っている様子を目の前で描写しています。",
    choices: [
      "A woman is standing under the tree.",
      "A woman stands under the tree now."
    ],
    answer: "A woman is standing under the tree.",
    fixedOrder: true,
    speak: "A woman is standing under the tree.",
    hint: "「立っている（stand）」「座っている（sit）」は目の前の様子なら進行形にできます。",
    exp: "人の一時的な姿勢を表す stand / sit / lie は、目の前の情景なら「is standing / is sitting」と進行形にします。"
  },
  {
    id: "pg4_20",
    level: 4,
    topic: "状態動詞：have（姉妹がいる）",
    ruleTag: "家族がいる → 進行形×",
    question: "「ユキには姉が2人います。」を表す正しい文は？",
    jp: "家族・兄弟がいる関係の have です。",
    choices: [
      "Yuki has two older sisters.",
      "Yuki is having two older sisters."
    ],
    answer: "Yuki has two older sisters.",
    fixedOrder: true,
    speak: "Yuki has two older sisters.",
    hint: "兄弟や友人が「いる」の have は所有・関係の状態動詞です。",
    exp: "関係や所有を表す have は進行形にせず「has」を使います。"
  },
  {
    id: "pg4_21",
    level: 4,
    topic: "状態動詞：mean",
    ruleTag: "意味している → 進行形×",
    question: "「この単語はどういう意味ですか？」を表す正しい英語は？",
    jp: "mean（〜を意味する）は状態動詞です。",
    choices: [
      "What does this word mean?",
      "What is this word meaning?"
    ],
    answer: "What does this word mean?",
    fixedOrder: true,
    speak: "What does this word mean?",
    hint: "「どういう意味を持っているか」は不変の性質なので現在形で聞きます。",
    exp: "「What does this word mean?」が正しい定番表現です。"
  },
  {
    id: "pg4_22",
    level: 4,
    topic: "状態動詞：wish / hope",
    ruleTag: "「〜したいと思っている」",
    question: "「私は来年、カナダを訪れたいと思っている。」（want to を使って）",
    jp: "want は進行形にしません。",
    choices: [
      "I want to visit Canada next year.",
      "I am wanting to visit Canada next year."
    ],
    answer: "I want to visit Canada next year.",
    fixedOrder: true,
    speak: "I want to visit Canada next year.",
    hint: "「〜したい（want to）」は気持ち・願望の状態動詞です。",
    exp: "want to 〜 は進行形にせず「I want to visit 〜」とします。"
  },
  {
    id: "pg4_23",
    level: 4,
    topic: "状態動詞：contain / exist",
    ruleTag: "含んでいる → 進行形×",
    question: "「この箱には古い本が入っている（含んでいる）。」を表す正しい文は？",
    jp: "contain（中に入っている・含む）は状態動詞です。",
    choices: [
      "This box contains old books.",
      "This box is containing old books."
    ],
    answer: "This box contains old books.",
    fixedOrder: true,
    speak: "This box contains old books.",
    hint: "物の中身が入っている状態を表すので進行形にしません。",
    exp: "contain（含む）は状態動詞なので「contains」を使います。"
  },
  {
    id: "pg4_24",
    level: 4,
    topic: "see の使い分け",
    ruleTag: "見える（知覚）vs 会っている（予定・動作）",
    question: "「ほら、あそこに山が見えるよ！」と視界に入っていることを言うときは？（can see を使って）",
    jp: "自然に目に入ってくる「見える」は進行形（am seeing）にしません。",
    choices: [
      "Look! I can see a mountain over there.",
      "Look! I am seeing a mountain over there."
    ],
    answer: "Look! I can see a mountain over there.",
    fixedOrder: true,
    speak: "Look! I can see a mountain over there.",
    hint: "自然に目に入る・耳に入る（see / hear）は進行形にせず can see / can hear や現在形を使います。",
    exp: "知覚の see（目に入る）は進行形にせず「can see」や現在形を使います（※「医者に診てもらう／誰かと会う予定」の see なら進行形にできます）。"
  },
  {
    id: "pg4_25",
    level: 4,
    topic: "状態動詞チェック",
    ruleTag: "進行形にできる動詞はどれ？",
    question: "次の4つの文のうち、文法的に【進行形にしても正しい】文はどれ？",
    jp: "状態動詞と動作動詞を見分けよう。",
    choices: [
      "He is having lunch with his friends.",
      "He is knowing the answer.",
      "He is liking soccer."
    ],
    answer: "He is having lunch with his friends.",
    fixedOrder: true,
    speak: "He is having lunch with his friends.",
    hint: "know / like は状態動詞。昼食を「食べている」は動作です！",
    exp: "「have lunch（昼食を食べる）」は動作なので進行形 OK！ know / like は状態動詞なので進行形にできません。"
  },
  {
    id: "pg4_26",
    level: 4,
    topic: "状態動詞：hate",
    ruleTag: "きらいだ → 進行形×",
    question: "「私は早起きがきらいだ。」を表す正しい文は？",
    jp: "hate（ひどくきらいだ）も状態動詞です。",
    choices: [
      "I hate getting up early.",
      "I am hating getting up early."
    ],
    answer: "I hate getting up early.",
    fixedOrder: true,
    speak: "I hate getting up early.",
    hint: "like の反対の hate も好悪の状態動詞なので進行形にしません。",
    exp: "「I hate getting up early.」が正解です。"
  },
  {
    id: "pg4_27",
    level: 4,
    topic: "状態動詞：prefer",
    ruleTag: "〜の方を好む → 進行形×",
    question: "「私はコーヒーより紅茶のほうが好きだ。」を表す正しい文は？",
    jp: "prefer（〜の方をより好む）も心の状態動詞です。",
    choices: [
      "I prefer tea to coffee.",
      "I am preferring tea to coffee."
    ],
    answer: "I prefer tea to coffee.",
    fixedOrder: true,
    speak: "I prefer tea to coffee.",
    hint: "好みを表す動詞なので現在形を使います。",
    exp: "prefer（より好む）も進行形にせず「I prefer tea to coffee.」とします。"
  },
  {
    id: "pg4_28",
    level: 4,
    topic: "誤文見抜き",
    ruleTag: "状態動詞のミス発見",
    question: "次のうち、英語として【不自然（文法ミス）】な文はどれ？",
    jp: "状態動詞を誤って -ing にしてしまった文を探そう。",
    choices: [
      "She is wanting a new smartphone now.",
      "She is buying a new smartphone now.",
      "She is looking at a new smartphone now."
    ],
    answer: "She is wanting a new smartphone now.",
    fixedOrder: true,
    speak: "",
    hint: "buying（買っている）・looking at（見ている）は動作ですが、もう1つは…？",
    exp: "want（ほしい）は状態動詞なので「She wants a new smartphone now.」にする必要があります（is wanting は×）。"
  },
  {
    id: "pg4_29",
    level: 4,
    topic: "動作の have（電話・入浴）",
    ruleTag: "シャワーを浴びている",
    question: "「マイクは今、お風呂（入浴）に入っているところだから電話に出られない。」は？",
    jp: "「have a bath」は入浴するという動作です。",
    choices: [
      "Mike is having a bath right now.",
      "Mike has a bath right now."
    ],
    answer: "Mike is having a bath right now.",
    fixedOrder: true,
    speak: "Mike is having a bath right now.",
    hint: "「入浴している最中」は動作の have なので進行形にできます。",
    exp: "「have a bath / have a shower」は動作なので「is having a bath」と進行形にできます。"
  },
  {
    id: "pg4_30",
    level: 4,
    topic: "L4総チェック",
    ruleTag: "状態動詞まとめ",
    question: "次のうち、【原則として進行形（-ing）にできない状態動詞】だけのグループはどれ？",
    jp: "高校入試〜高校英語でも超重要なグループ分けです。",
    choices: [
      "know / like / want / need / belong",
      "run / swim / cook / talk / play",
      "write / make / watch / study / eat"
    ],
    answer: "know / like / want / need / belong",
    fixedOrder: true,
    speak: "",
    hint: "「知っている・好きだ・ほしい・必要だ・属している」の頭や心の状態動詞セットです。",
    exp: "know / like / want / need / belong / understand / remember / have（所有）は原則進行形にできない状態動詞の代表メンバーです！"
  },

  // =========================================================================
  // Level 5: 応用＆高校準備（近い未来・always進行形・現在完了進行形との違い）（30問）
  // =========================================================================
  {
    id: "pg5_01",
    level: 5,
    topic: "近い未来の予定",
    ruleTag: "往来発着＋進行形＝近い未来",
    question: "「彼は[T]明日[/T]、東京へ出発する予定だ。」を進行形で表すと？\n[S]He[/S] ___ for Tokyo [T]tomorrow[/T].",
    jp: "go / come / leave / arrive などの進行形は確定した近い未来を表します。",
    choices: ["is leaving", "leaves", "was leaving"],
    answer: "is leaving",
    speak: "He is leaving for Tokyo tomorrow.",
    hint: "準備や切符の手配などがすでに決まっている『近い未来の予定』です。",
    exp: "「往来・発着を表す動詞（go / come / leave / arrive など）＋ 現在進行形 ＋ 未来の語」で『（確定した予定として）近いうちに〜することになっている』を表します！"
  },
  {
    id: "pg5_02",
    level: 5,
    topic: "近い未来の予定",
    ruleTag: "this weekend（今週末）",
    question: "「今週末、京都に行く予定なんだ（もう手配済み）。」を表す表現は？\n[S]I[/S] ___ to Kyoto [T]this weekend[/T].",
    jp: "予定が決まっている表現として進行形を使おう。",
    choices: ["am going", "went", "was going"],
    answer: "am going",
    speak: "I am going to Kyoto this weekend.",
    hint: "「I am going to 場所 ＋ 未来」で「〜へ行く予定になっている」という意味になります。",
    exp: "「I am going to Kyoto this weekend.」は『行く予定がすでに決まっている』ニュアンスを伝えるよく使われる現在進行形です。"
  },
  {
    id: "pg5_03",
    level: 5,
    topic: "近い未来の予定",
    ruleTag: "次の駅で到着する",
    question: "「私たちが乗っている電車はまもなく新宿に到着します。」を表す自然な文は？",
    jp: "arrive（到着する）のような発着動詞の進行形です。",
    choices: [
      "The train is arriving at Shinjuku soon.",
      "The train was arriving at Shinjuku soon.",
      "The train arrives at Shinjuku yesterday."
    ],
    answer: "The train is arriving at Shinjuku soon.",
    speak: "The train is arriving at Shinjuku soon.",
    hint: "「もうすぐ〜に到着するところだ（is arriving soon）」というアナウンス表現です。",
    exp: "車内アナウンスでも「We are arriving at 〜 soon.」のように発着動詞の現在進行形で近い未来を表します。"
  },
  {
    id: "pg5_04",
    level: 5,
    topic: "always ＋ 進行形",
    ruleTag: "いつも〜してばかりいる（感情）",
    question: "「彼はいつも同じ間違いをしてばかりいる（もうウンザリ！）。」のニュアンスを表すには？\n[S]He[/S] is [T]always[/T] ___ the same mistake.",
    jp: "always を現在形ではなく「進行形」と組み合わせると特別な感情が出ます！",
    choices: ["making", "make", "makes"],
    answer: "making",
    speak: "He is always making the same mistake.",
    hint: "is の後ろに置くので -ing 形になります。",
    exp: "高校英語の重要表現！「be ＋ always ＋ 〜ing」で『（呆れたり感心したりして）いつも〜してばかりいる』という話し手の感情を表します。"
  },
  {
    id: "pg5_05",
    level: 5,
    topic: "always ＋ 進行形",
    ruleTag: "意味の違いを確認",
    question: "「Ken is always losing his key.」に込められた話し手の気持ちは？",
    jp: "Ken always loses 〜.（普通の事実）との違いを考えよう。",
    choices: [
      "「ケンはいつもカギをなくしてばかりだ（困ったものだ・呆れ）」",
      "「ケンは今この瞬間ちょうどカギをなくした」",
      "「ケンは一度もカギをなくしたことがない」"
    ],
    answer: "「ケンはいつもカギをなくしてばかりだ（困ったものだ・呆れ）」",
    fixedOrder: true,
    speak: "Ken is always losing his key.",
    hint: "always ＋ 進行形（is always losing）は『〜してばかりいる』という感情表現です。",
    exp: "「always / constantly ＋ 進行形」は「いつも〜してばかりいる」と、批判・呆れ・驚きなどの感情を込める表現です。"
  },
  {
    id: "pg5_06",
    level: 5,
    topic: "漸進的変化（だんだん〜）",
    ruleTag: "get / become ＋ 比較級",
    question: "「日はだんだん長くなってきている。」を表す自然な英文は？\n[S]The days[/S] ___ longer and longer.",
    jp: "ゆっくり変化が進んでいる途中を表す進行形です。",
    choices: ["are getting", "get", "were getting now"],
    answer: "are getting",
    speak: "The days are getting longer and longer.",
    hint: "主語 The days（複数）＋ 変化が進行中なので…？",
    exp: "「get / become ＋ 比較級 and 比較級」を進行形にすると『だんだん〜になってきている』という変化の途中を生き生きと表せます。"
  },
  {
    id: "pg5_07",
    level: 5,
    topic: "漸進的変化（だんだん〜）",
    ruleTag: "気温の変化",
    question: "「だんだん暖かくなってきている。」の空欄は？\n[S]It[/S] ___ warmer and warmer.",
    jp: "主語 It に合わせた進行形を選ぼう。",
    choices: ["is getting", "are getting", "getting"],
    answer: "is getting",
    speak: "It is getting warmer and warmer.",
    hint: "It（単数）なので is getting にします。",
    exp: "「It is getting warmer and warmer.（だんだん暖かくなってきている）」は日常会話でも頻出です。"
  },
  {
    id: "pg5_08",
    level: 5,
    topic: "進行形 vs 現在完了進行形",
    ruleTag: "今している（点）vs ずっとし続けている（線）",
    question: "「私は2時間ずっと勉強し続けている（2時間前から今までずっと）。」を表すのはどっち？",
    jp: "「for two hours（2時間ずっと）」という過去のスタートからの継続線があります！",
    choices: [
      "I have been studying for two hours.",
      "I am studying for two hours."
    ],
    answer: "I have been studying for two hours.",
    fixedOrder: true,
    speak: "I have been studying for two hours.",
    hint: "「2時間前から今までずっと」という期間（for 〜 / since 〜）があるときは単なる am studying では表せません！",
    exp: "超重要比較！\n・今やっている最中（点）＝ I am studying now.\n・過去から今までずっとやり続けている（線：for/sinceあり）＝ I have been studying for two hours."
  },
  {
    id: "pg5_09",
    level: 5,
    topic: "進行形 vs 現在完了進行形",
    ruleTag: "今朝からずっと降っている",
    question: "「今朝からずっと雨が降り続けている。」に正しい時制は？\n[S]It[/S] ___ [T]since this morning[/T].",
    jp: "[T]since this morning[/T]（今朝からずっと）が決め手です！",
    choices: [
      "has been raining",
      "is raining",
      "was raining"
    ],
    answer: "has been raining",
    speak: "It has been raining since this morning.",
    hint: "since があるので現在進行形（is raining）ではなく、現在完了進行形を使います。",
    exp: "「since ＋ 起点」や「for ＋ 期間」があるときは、現在進行形ではなく「have / has been 〜ing（現在完了進行形）」にします！"
  },
  {
    id: "pg5_10",
    level: 5,
    topic: "be being ＋ 形容詞",
    ruleTag: "普段と違って今は一時的に〜だ",
    question: "「トムは普段はとても静かなのに、今日に限ってとてもうるさく（意地悪く）振る舞っている。」のような『一時的な態度』を表す高校表現は？\n[S]Tom[/S] ___ very noisy [T]today[/T].",
    jp: "「いつもそう」ではなく「今日だけわざと／一時的にそういう態度を取っている」ときです。",
    choices: ["is being", "is", "has been"],
    answer: "is being",
    speak: "Tom is being very noisy today.",
    hint: "形容詞の前に「is being」を置くと『一時的に〜な態度をとっている』という特別なニュアンスになります。",
    exp: "高校レベルの知識！ 通常 be動詞は進行形にしませんが、「You are being silly.（今だけ変なことしてるよ）／ He is being nice today.（今日に限ってやけに優しいな）」のように『意図的・一時的な態度』を表すときだけ is being ＋ 形容詞 を使えます。"
  },
  {
    id: "pg5_11",
    level: 5,
    topic: "近い未来：準備が整った予定",
    ruleTag: "be ＋ -ing vs will",
    question: "「明日の夜、友達と夕食を食べる約束になっている。」を表す予定の表現は？\n[S]I[/S] ___ dinner with my friends [T]tomorrow night[/T].",
    jp: "もう約束済み・スケジュール入りの未来の予定です。",
    choices: ["am having", "had", "was having"],
    answer: "am having",
    speak: "I am having dinner with my friends tomorrow night.",
    hint: "すでに約束してスケジュールに入っている予定は現在進行形で表せます。",
    exp: "手帳に書いてあるような確定済みの個人的予定（人との食事・旅行・会議など）は現在進行形（am having / am meeting）でよく表します。"
  },
  {
    id: "pg5_12",
    level: 5,
    topic: "過去進行形 vs 過去完了進行形",
    ruleTag: "過去のある点 vs その時点までの継続",
    question: "「昨日8時に彼らが来たとき、私は30分間ずっと待っていたところだった。」（待っていた継続）を表す高校表現は？\nI ___ for 30 minutes when they arrived.",
    jp: "「過去のその時点までずっと〜し続けていた」です。",
    choices: [
      "had been waiting",
      "am waiting",
      "wait"
    ],
    answer: "had been waiting",
    speak: "I had been waiting for 30 minutes when they arrived.",
    hint: "過去の一時点（arrived）より前の30分間ずっと、なので過去完了進行形です。",
    exp: "高校レベル！「過去のある時点までずっと〜し続けていた」は過去完了進行形「had been 〜ing」で表します。"
  },
  {
    id: "pg5_13",
    level: 5,
    topic: "未来進行形（高校導入）",
    ruleTag: "明日の今ごろは〜しているだろう",
    question: "「明日の今ごろ、私は飛行機で沖縄へ向かっている最中だろう。」を表す形は？\nThis time tomorrow, [S]I[/S] ___ to Okinawa.",
    jp: "will ＋ 進行形 の組み合わせです。",
    choices: [
      "will be flying",
      "am flying yesterday",
      "will flying"
    ],
    answer: "will be flying",
    speak: "This time tomorrow, I will be flying to Okinawa.",
    hint: "助動詞 will の後ろは be動詞の原形（be）＋ -ing にします。",
    exp: "高校英語の重要時制「未来進行形（will be ＋ 〜ing）」で、『未来のある時点でちょうど〜している最中だろう』を表します。"
  },
  {
    id: "pg5_14",
    level: 5,
    topic: "進行形 × 受動態の予告",
    ruleTag: "〜されている最中だ（is being p.p.）",
    question: "「その橋は今、修理されている最中です。」のように『今まさに〜されている』を表す形は？\n[S]The bridge[/S] ___ repaired [T]now[/T].",
    jp: "進行形（be ＋ -ing）と受動態（be ＋ p.p.）を合体させます！",
    choices: [
      "is being",
      "is",
      "has been"
    ],
    answer: "is being",
    speak: "The bridge is being repaired now.",
    hint: "「be（is）＋ being ＋ 過去分詞（repaired）」が進行形の受動態です！",
    exp: "受動態との合体！「is ＋ being ＋ 過去分詞」で『今まさに〜されている最中だ』となります（次の「受動態」単元でも登場します！）。"
  },
  {
    id: "pg5_15",
    level: 5,
    topic: "動名詞 vs 現在分詞（進行形）",
    ruleTag: "-ing の役割を見抜く",
    question: "次の2つの文の「swimming」の違いとして正しいものは？\n① My hobby is swimming.\n② Ken is swimming in the pool.",
    jp: "同じ be ＋ -ing の形でも役割が違います！",
    choices: [
      "①は「泳ぐこと（動名詞）」／②は「泳いでいる（現在進行形）」",
      "①は「泳いでいる（進行形）」／②は「泳ぐこと（動名詞）」",
      "どちらも現在進行形"
    ],
    answer: "①は「泳ぐこと（動名詞）」／②は「泳いでいる（現在進行形）」",
    fixedOrder: true,
    speak: "",
    hint: "主語が My hobby（趣味）なら「私の趣味＝泳ぐこと」、Ken（人）なら「ケンは泳いでいる」です。",
    exp: "大事な見分け方！ 主語＝〜ing がイコールになる「My hobby is swimming（＝泳ぐこと）」は動名詞、「Ken is swimming（ケンが泳いでいる最中）」が進行形です。"
  },
  {
    id: "pg5_16",
    level: 5,
    topic: "動名詞 vs 現在分詞（進行形）",
    ruleTag: "見分けテスト",
    question: "次の文のうち、【現在進行形】の文はどれ？",
    jp: "主語と -ing の関係を見て判断しよう。",
    choices: [
      "Her brother is playing tennis now.",
      "His dream is playing soccer in Europe.",
      "Her favorite thing is reading novels."
    ],
    answer: "Her brother is playing tennis now.",
    fixedOrder: true,
    speak: "Her brother is playing tennis now.",
    hint: "「弟がテニスをしている最中」が進行形。「夢は〜すること」「好きなことは〜すること」は動名詞です。",
    exp: "「Her brother is playing tennis now.」だけが進行形です。残りの2つは「〜すること（動名詞）」が補語になっています。"
  },
  {
    id: "pg5_17",
    level: 5,
    topic: "会話表現：What are you doing ~?",
    ruleTag: "次の週末の予定を聞く",
    question: "「今度の土曜日は何をする予定ですか？」と相手の予定を自然に聞く表現は？",
    jp: "予定を聞くときの現在進行形です。",
    choices: [
      "What are you doing this Saturday?",
      "What did you doing this Saturday?",
      "What were you do this Saturday?"
    ],
    answer: "What are you doing this Saturday?",
    speak: "What are you doing this Saturday?",
    hint: "「What are you doing ＋ 未来の予定？」はネイティブが最もよく使う誘いの前置きです！",
    exp: "「What are you doing this Saturday?（今週の土曜日は何か予定ある？／何してる？）」は進行形を使った自然な未来の質問です。"
  },
  {
    id: "pg5_18",
    level: 5,
    topic: "進行形の言い換え",
    ruleTag: "look forward to ＋ -ing",
    question: "「私はあなたにお会いできるのを楽しみにしています。」を進行形で表すと？\nI am looking forward to ___ you.",
    jp: "look forward to の to は『前置詞』なので後ろは…？",
    choices: ["seeing", "see", "saw"],
    answer: "seeing",
    speak: "I am looking forward to seeing you.",
    hint: "ここでの to は不定詞の to ではなく前置詞の to！後ろは動名詞（-ing）になります。",
    exp: "入試超頻出の「I'm looking forward to ＋ -ing（〜するのを楽しみに待っています）」です。現在進行形で手紙の結びによく使われます！"
  },
  {
    id: "pg5_19",
    level: 5,
    topic: "つづりの総点検",
    ruleTag: "間違いやすい -ing",
    question: "次のうち、-ing のつづりが【間違っている】ものはどれ？",
    jp: "studying / lying / running / writeing をよく見よう。",
    choices: [
      "writeing",
      "studying",
      "lying"
    ],
    answer: "writeing",
    fixedOrder: true,
    speak: "",
    hint: "読まない e が残ったままの単語が1つあります。",
    exp: "write は最後の e を取って「writing」にするため、writeing は誤りです。"
  },
  {
    id: "pg5_20",
    level: 5,
    topic: "時制の総選択",
    ruleTag: "現在形／現在進行形／過去進行形／現在完了進行形",
    question: "「昨日は雪が降っていなかったのに、今は降っている。」を表す正しい文は？\nIt wasn't snowing yesterday, but it ___ now.",
    jp: "後半は「今」の進行形です。",
    choices: ["is snowing", "snows", "has snowed"],
    answer: "is snowing",
    speak: "It wasn't snowing yesterday, but it is snowing now.",
    hint: "「今は降っている（進行中）」を表す形を選びます。",
    exp: "後半は「it is snowing now」で現在の進行を表します。"
  },
  {
    id: "pg5_21",
    level: 5,
    topic: "状態動詞の例外（taste / feel）",
    ruleTag: "味見をしている vs 味がする",
    question: "「シェフは今、スープの味見をしている（自分で口に入れて確かめている）。」ならどっち？",
    jp: "「味がする（状態）」ではなく「味を確かめる（動作）」です！",
    choices: [
      "The chef is tasting the soup now.",
      "The chef tastes sweet now."
    ],
    answer: "The chef is tasting the soup now.",
    fixedOrder: true,
    speak: "The chef is tasting the soup now.",
    hint: "人が「味見をする」という意図的な動作は進行形にできます。",
    exp: "同じ taste でも「This soup tastes good.（味がする＝状態）」は進行形×、「The chef is tasting the soup.（味見をしている＝動作）」は進行形○になります！"
  },
  {
    id: "pg5_22",
    level: 5,
    topic: "過去進行形＋just",
    ruleTag: "ちょうど〜しようとしていた",
    question: "「私がちょうど出かけようとしていたとき、雨が降り始めた。」の空欄は？\nI ___ just ___ to leave when it started to rain.",
    jp: "was / going の位置関係を確認しよう。",
    choices: ["was / going", "am / going", "did / go"],
    answer: "was / going",
    speak: "I was just going to leave when it started to rain.",
    hint: "「be going to 〜（〜するつもり／するところ）」を過去進行形にすると「まさに〜しようとしていた」になります。",
    exp: "「I was just going to leave when 〜（ちょうど出かけようとしていたとき〜）」は物語や会話でよく使う表現です。"
  },
  {
    id: "pg5_23",
    level: 5,
    topic: "進行形：丁寧な依頼（過去進行形）",
    ruleTag: "I was wondering if 〜",
    question: "「もしよろしければ手伝っていただけないかと思いまして…」のように、控えめで丁寧な切り出し方に使われる表現は？",
    jp: "過去形・進行形にすると距離感が出て丁寧になります。",
    choices: [
      "I was wondering if you could help me.",
      "I am wonder if you could help me.",
      "I wondering if you help me."
    ],
    answer: "I was wondering if you could help me.",
    speak: "I was wondering if you could help me.",
    hint: "wonder（かなと思う）を過去進行形「I was wondering if 〜」にします。",
    exp: "高校・実用英語の定番丁寧表現「I was wondering if you could 〜.（〜していただけないかと思いまして）」！ 過去進行形にすることでガツガツしない柔らかい依頼になります。"
  },
  {
    id: "pg5_24",
    level: 5,
    topic: "進行形の疑問文＋否定",
    ruleTag: "今やっていないの？",
    question: "「今、テスト勉強をしている最中ですか？ それとももう終わりましたか？」の前半は？\n___ you still ___ for the test, or have you already finished?",
    jp: "「まだ〜している最中ですか」を進行形で聞きます。",
    choices: ["Are / studying", "Do / study", "Have / studying"],
    answer: "Are / studying",
    speak: "Are you still studying for the test, or have you already finished?",
    hint: "前半は「今まだ勉強中？」＝現在進行形、後半は「もう終えた？」＝現在完了形です。",
    exp: "進行形（Are you still studying）と現在完了形（have you already finished）の切り替えが自然に出る好例です！"
  },
  {
    id: "pg5_25",
    level: 5,
    topic: "進行形と受動態の対比入門",
    ruleTag: "〜している vs 〜されている",
    question: "次の2つの英文の意味の違いとして正しいものは？\n① He is washing his car.\n② His car is washed every Sunday.",
    jp: "「be＋-ing（進行形）」と「be＋過去分詞（受動態）」の違いを先取りチェック！",
    choices: [
      "①は「（今）車を洗っている」／②は「（毎週日曜に）車が洗われる」",
      "①は「車が洗われる」／②は「車を洗っている」",
      "どちらも受動態の文"
    ],
    answer: "①は「（今）車を洗っている」／②は「（毎週日曜に）車が洗われる」",
    fixedOrder: true,
    speak: "",
    hint: "同じ be動詞（is）でも、後ろが -ing なら「〜している（する側）」、過去分詞なら「〜される（される側）」です！",
    exp: "次の単元『受動態』への橋渡し！\n・be ＋ -ing ＝ 〜している（能動の進行形）\n・be ＋ 過去分詞 ＝ 〜される（受動態）\nこの形の違いをハッキリ区別しておこう！"
  },
  {
    id: "pg5_26",
    level: 5,
    topic: "誤文訂正（時制総合）",
    ruleTag: "間違いを1つ選ぶ",
    question: "次のうち、文法的に【間違いがある】文はどれ？",
    jp: "進行形・状態動詞・過去進行形のルールをチェックしよう。",
    choices: [
      "I am having a dog and two birds.",
      "I am having dinner with my family now.",
      "I was taking a bath when the bell rang."
    ],
    answer: "I am having a dog and two birds.",
    fixedOrder: true,
    speak: "",
    hint: "「ペットを飼っている（所有）」の have と「夕食を食べている（動作）」の have の違いです！",
    exp: "「犬や鳥を飼っている（所有）」は状態動詞なので進行形にはできず、「I have a dog and two birds.」にします。"
  },
  {
    id: "pg5_27",
    level: 5,
    topic: "誤文訂正（時制総合）",
    ruleTag: "間違いを1つ選ぶ",
    question: "次のうち、文法的に【間違いがある】文はどれ？",
    jp: "for（継続期間）と時制の組み合わせに注意！",
    choices: [
      "He is waiting here for two hours.",
      "He is waiting here right now.",
      "He has been waiting here for two hours."
    ],
    answer: "He is waiting here for two hours.",
    fixedOrder: true,
    speak: "",
    hint: "「for two hours（2時間ずっと）」がついているのに、普通の現在進行形を使ってしまっています！",
    exp: "「2時間ずっと待ち続けている」と過去のスタートからの長さを言うときは現在進行形（is waiting）ではなく現在完了進行形（has been waiting）を使います。"
  },
  {
    id: "pg5_28",
    level: 5,
    topic: "近い未来：come の進行形",
    ruleTag: "誰が来るの？",
    question: "「今夜のパーティーには誰が来る予定ですか？」を進行形で表すと？\nWho ___ to the party tonight?",
    jp: "Who が主語＋来る予定（近い未来の進行形）です。",
    choices: ["is coming", "are coming", "came"],
    answer: "is coming",
    speak: "Who is coming to the party tonight?",
    hint: "Who は単数扱い（is）、そして tonight（今夜）の予定なので is coming です。",
    exp: "「Who is coming 〜 tonight?（今夜だれが来るの？）」は発着動詞 come の現在進行形で近い未来の予定を聞く自然な文です。"
  },
  {
    id: "pg5_29",
    level: 5,
    topic: "時制の比較：4択整理",
    ruleTag: "習慣／今／昨日のその時／ずっと",
    question: "「私は毎日英語を勉強します（習慣）。」を表す文を1つ選ぼう。",
    jp: "4つの時制の違いを一気に整理しよう。",
    choices: [
      "I study English every day.",
      "I am studying English now.",
      "I was studying English at 8 last night."
    ],
    answer: "I study English every day.",
    speak: "I study English every day.",
    hint: "習慣・日常のくり返しを表す現在形を選びます。",
    exp: "・習慣：I study English every day.\n・今この瞬間：I am studying English now.\n・過去のある瞬間：I was studying English at 8.\nこの3つを迷わず使い分けられれば完璧です！"
  },
  {
    id: "pg5_30",
    level: 5,
    topic: "L5総まとめ",
    ruleTag: "進行形マスター",
    question: "進行形（be ＋ -ing）のルールまとめとして【すべて正しい】のはどれ？",
    jp: "レベル1〜5の重要ポイントを総復習しよう。",
    choices: [
      "動作の今/過去を表す／know・want・所有のhaveは進行形×／発着動詞の進行形で近い未来も表せる",
      "日本語が「〜している」なら、know や like もすべて be ＋ -ing にする",
      "be ＋ -ing の後ろを過去分詞にしても同じ進行形の意味になる"
    ],
    answer: "動作の今/過去を表す／know・want・所有のhaveは進行形×／発着動詞の進行形で近い未来も表せる",
    fixedOrder: true,
    speak: "",
    hint: "状態動詞の例外や、近い未来用法まで含めて正しい選択肢を選ぼう。",
    exp: "完璧です！ 進行形の基本から状態動詞の落とし穴・近い未来・現在完了進行形との違いまでしっかり整理できました！"
  }
];

