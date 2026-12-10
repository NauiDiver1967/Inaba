/* ============================================================================
   受動態（be動詞 ＋ 過去分詞）問題データ（全5レベル × 30問 ＝ 150問）
   - Level 1: 視点チェンジ！「する側（能動）」vs「される側（受動）」判定（30問）
   - Level 2: パーツ作り「現在・過去の be動詞 ＋ 過去分詞(p.p.)」（30問）
   - Level 3: 疑問文・否定文・助動詞つき受動態 ＆「能動 ↔ 受動」書き換え（30問）
   - Level 4: by を使わない受動態（重要イディオム）＆ 第4文型（人＋モノ）（30問）
   - Level 5: 総仕上げ＆高校準備（進行形×受動態・現在完了×受動態・群動詞）（30問）
   ※ [S]...[/S] は主語ハイライト、[T]...[/T] は時制・受動合図ハイライト
============================================================================ */
window.PASSIVE_QUESTIONS = [
  // =========================================================================
  // Level 1: 視点チェンジ！「する側（能動態）」vs「される側（受動態）」（30問）
  // =========================================================================
  {
    id: "pv1_01",
    level: 1,
    topic: "視点判定",
    ruleTag: "する側 vs される側",
    question: "[S]この手紙[/S]は、ケンによって書かれた。",
    jp: "主語（先頭の「この手紙」）は動作を『する側』？『される側』？",
    choices: ["される側（受動態）", "する側（能動態）"],
    answer: "される側（受動態）",
    fixedOrder: true,
    speak: "This letter was written by Ken.",
    hint: "手紙が自分でペンを持って書くのか、誰かに「書かれる」のかを考えよう。",
    exp: "主語「この手紙」は自分で書くのではなく「書かれる側」なので受動態（be動詞 ＋ 過去分詞）を使います。"
  },
  {
    id: "pv1_02",
    level: 1,
    topic: "視点判定",
    ruleTag: "する側 vs される側",
    question: "[S]ケン[/S]がこの手紙を書いた。",
    jp: "主語（先頭の「ケン」）は動作を『する側』？『される側』？",
    choices: ["する側（能動態）", "される側（受動態）"],
    answer: "する側（能動態）",
    fixedOrder: true,
    speak: "Ken wrote this letter.",
    hint: "ケンは自分でペンを持って動作を『する側』です。",
    exp: "主語「ケン」が動作をする主人公なので、ふつうの文（能動態：Ken wrote 〜）を使います。"
  },
  {
    id: "pv1_03",
    level: 1,
    topic: "視点判定",
    ruleTag: "主語は人だけとは限らない",
    question: "[S]英語[/S]は世界中で話されている。",
    jp: "英語（English）が自分から口を開いて話すか？それとも人に話されるか？",
    choices: [
      "English is spoken all over the world.",
      "English speaks all over the world."
    ],
    answer: "English is spoken all over the world.",
    fixedOrder: true,
    speak: "English is spoken all over the world.",
    hint: "主語「英語（モノ）」は自分では話せません。『人によって話される側』です。",
    exp: "主語が「英語（モノ）」で『〜される』という意味なので、受動態「English is spoken 〜」にします。"
  },
  {
    id: "pv1_04",
    level: 1,
    topic: "視点判定",
    ruleTag: "人が『〜される』場合もある",
    question: "[S]その歌[/S]はたくさんの人々に愛されている。",
    jp: "主語「その歌（This song）」に合うのはどっち？",
    choices: [
      "This song is loved by many people.",
      "This song loves by many people."
    ],
    answer: "This song is loved by many people.",
    fixedOrder: true,
    speak: "This song is loved by many people.",
    hint: "歌は愛する側ではなく「愛される側」。後ろに [T]by many people[/T] もあります。",
    exp: "「多くの人々に愛される」なので受動態「is loved by many people」を使います。"
  },
  {
    id: "pv1_05",
    level: 1,
    topic: "視点判定",
    ruleTag: "受動態の公式",
    question: "受動態（〜される）の基本の公式として【正しい】のはどれ？",
    jp: "進行形（be＋-ing）や完了形（have＋p.p.）と混同しないようにしよう。",
    choices: [
      "be動詞 ＋ 過去分詞",
      "be動詞 ＋ 動詞の-ing形",
      "have / has ＋ 過去分詞"
    ],
    answer: "be動詞 ＋ 過去分詞",
    fixedOrder: true,
    speak: "",
    hint: "「〜である（be）」＋「〜された状態（過去分詞）」が合体します。",
    exp: "受動態の基本公式は「be動詞（am/is/are/was/were）＋ 過去分詞」です。前置詞「by 〜（〜によって）」とセットでよく使います。"
  },
  {
    id: "pv1_06",
    level: 1,
    topic: "意味の違い",
    ruleTag: "by の意味",
    question: "受動態の文に出てくる「[T]by[/T] ＋ 人・もの」の最も基本的な意味は？\nThis picture was painted [T]by[/T] my sister.",
    jp: "誰がその動作をしたのかを表す前置詞です。",
    choices: ["〜によって", "〜のために", "〜のそばで"],
    answer: "〜によって",
    fixedOrder: true,
    speak: "This picture was painted by my sister.",
    hint: "「この絵は私の姉○○描かれた。」の ○○ に入る日本語です。",
    exp: "受動態で動作主（する人）を表すときは「by 〜（〜によって）」を使います。"
  },
  {
    id: "pv1_07",
    level: 1,
    topic: "視点判定",
    ruleTag: "する側 vs される側",
    question: "[S]トム[/S]が昨日、その窓を割った。",
    jp: "主語トムが「割った」のか「割られた」のか見分けよう。",
    choices: [
      "Tom broke the window yesterday.",
      "Tom was broken the window yesterday."
    ],
    answer: "Tom broke the window yesterday.",
    fixedOrder: true,
    speak: "Tom broke the window yesterday.",
    hint: "「トムは割られた」ではなく「トムが割った（する側）」です！",
    exp: "主語「トム」が動作をする側なので能動態「Tom broke the window yesterday.」にします。"
  },
  {
    id: "pv1_08",
    level: 1,
    topic: "視点判定",
    ruleTag: "する側 vs される側",
    question: "[S]その窓[/S]は昨日、トムによって割られた。",
    jp: "今度は主語が「その窓（The window）」になりました！",
    choices: [
      "The window was broken by Tom yesterday.",
      "The window broke by Tom yesterday."
    ],
    answer: "The window was broken by Tom yesterday.",
    fixedOrder: true,
    speak: "The window was broken by Tom yesterday.",
    hint: "主語「窓」はトムによって『割られる側』です。",
    exp: "主語が「窓（される側）」なので受動態「The window was broken by Tom 〜」を使います。"
  },
  {
    id: "pv1_09",
    level: 1,
    topic: "人が主語の受動態",
    ruleTag: "人も『される側』になる",
    question: "[S]ケン[/S]はみんなに好かれている。",
    jp: "ケン（人）が主語でも、「〜に好かれている＝愛される側」なので…？",
    choices: [
      "Ken is liked by everyone.",
      "Ken likes by everyone."
    ],
    answer: "Ken is liked by everyone.",
    fixedOrder: true,
    speak: "Ken is liked by everyone.",
    hint: "主語が人だからといって能動態とは限りません。「好かれる側」に注目！",
    exp: "主語が人（Ken）でも、「みんなに好かれる・招待される・ほめられる・名前を呼ばれる」などは受動態（is liked）を使います。"
  },
  {
    id: "pv1_10",
    level: 1,
    topic: "人が主語の受動態",
    ruleTag: "招待される",
    question: "[S]私[/S]はそのパーティーに招待された。",
    jp: "「招待する（invite）」のどちらの形？",
    choices: [
      "I was invited to the party.",
      "I invited to the party."
    ],
    answer: "I was invited to the party.",
    fixedOrder: true,
    speak: "I was invited to the party.",
    hint: "私が誰かを招待したのではなく、私が『招待された側』です。",
    exp: "「招待された」なので受動態「I was invited to the party.」にします。"
  },
  {
    id: "pv1_11",
    level: 1,
    topic: "意味の聞き取り",
    ruleTag: "日本語訳を選ぶ",
    question: "「This room is cleaned every morning.」の意味として正しいのはどれ？",
    jp: "is ＋ cleaned（過去分詞）の文です。",
    choices: [
      "この部屋は毎朝掃除されます。",
      "この部屋は毎朝掃除します。",
      "この部屋を昨日掃除しました。"
    ],
    answer: "この部屋は毎朝掃除されます。",
    fixedOrder: true,
    speak: "This room is cleaned every morning.",
    hint: "主語は This room（この部屋）で、is ＋ cleaned（受動態）です。",
    exp: "「is ＋ 過去分詞」なので「〜される（現在の受動態）」。したがって「この部屋は毎朝掃除されます」となります。"
  },
  {
    id: "pv1_12",
    level: 1,
    topic: "意味の聞き取り",
    ruleTag: "過去分詞 vs 現在進行形",
    question: "「He is teaching English.」と「English is taught by him.」の違いは？",
    jp: "be＋-ing（教えている）と be＋過去分詞（教えられる）の比較です。",
    choices: [
      "前者は「彼は英語を教えている（能動・進行）」／後者は「英語は彼によって教えられている（受動）」",
      "どちらも「彼は英語を教えられている」という意味",
      "前者は受動態／後者は現在進行形"
    ],
    answer: "前者は「彼は英語を教えている（能動・進行）」／後者は「英語は彼によって教えられている（受動）」",
    fixedOrder: true,
    speak: "",
    hint: "-ing は「〜している」、過去分詞は「〜される」です。",
    exp: "be ＋ -ing（teaching）＝教えている、be ＋ 過去分詞（taught）＝教えられる、と形から意味が一発で決まります！"
  },
  {
    id: "pv1_13",
    level: 1,
    topic: "視点判定",
    ruleTag: "建てられる",
    question: "[S]このお城[/S]は300年前に建てられた。",
    jp: "お城（castle）が主語。自分でお城を建てるか、人に建てられるか？",
    choices: [
      "This castle was built 300 years ago.",
      "This castle built 300 years ago."
    ],
    answer: "This castle was built 300 years ago.",
    fixedOrder: true,
    speak: "This castle was built 300 years ago.",
    hint: "お城は人によって『建てられた側』です。",
    exp: "お城は「建てられる側」なので was built（受動態）を使います。This castle built 〜 とすると「お城が何かを建てた」になってしまいます。"
  },
  {
    id: "pv1_14",
    level: 1,
    topic: "視点判定",
    ruleTag: "写真を撮った vs 撮られた",
    question: "[S]この写真[/S]は去年、京都で撮られた。",
    jp: "主語「この写真（This photo）」に注目しよう。",
    choices: [
      "This photo was taken in Kyoto last year.",
      "This photo took in Kyoto last year."
    ],
    answer: "This photo was taken in Kyoto last year.",
    fixedOrder: true,
    speak: "This photo was taken in Kyoto last year.",
    hint: "写真は人によって『撮られる側』です。",
    exp: "「撮られた」なので受動態「was taken」を使います。"
  },
  {
    id: "pv1_15",
    level: 1,
    topic: "視点判定",
    ruleTag: "使われている",
    question: "[S]このパソコン[/S]は生徒たちに使われている。",
    jp: "主語「このパソコン（This computer）」は使う側？使われる側？",
    choices: [
      "This computer is used by the students.",
      "This computer uses by the students."
    ],
    answer: "This computer is used by the students.",
    fixedOrder: true,
    speak: "This computer is used by the students.",
    hint: "パソコンは人に『使われる側』です。",
    exp: "「使われる」は受動態「is used」を使います。"
  },
  {
    id: "pv1_16",
    level: 1,
    topic: "人が主語の受動態",
    ruleTag: "〜と呼ばれる",
    question: "[S]そのネコ[/S]は「シロ」と呼ばれている。",
    jp: "ネコが自分で呼ぶのではなく、人から「シロ」と呼ばれる（is called 〜）。",
    choices: [
      "The cat is called Shiro.",
      "The cat calls Shiro."
    ],
    answer: "The cat is called Shiro.",
    fixedOrder: true,
    speak: "The cat is called Shiro.",
    hint: "「〜と呼ばれている」は受動態の超定番「be called ＋ 名前」です。",
    exp: "「is called Shiro（シロと呼ばれている）」は動物・場所・人の呼び名を表す頻出表現です。"
  },
  {
    id: "pv1_17",
    level: 1,
    topic: "視点判定",
    ruleTag: "生まれる（be born）",
    question: "[S]私[/S]は2010年に東京で生まれました。",
    jp: "英語では「産まれる（bear の受動態）」で表します！",
    choices: [
      "I was born in Tokyo in 2010.",
      "I born in Tokyo in 2010."
    ],
    answer: "I was born in Tokyo in 2010.",
    fixedOrder: true,
    speak: "I was born in Tokyo in 2010.",
    hint: "「生まれた」は必ず be動詞（was / were）＋ born を使います！",
    exp: "「生まれる」は「親に産み落とされる」という受動態なので、必ず「was / were born」と be動詞をつけます（I born 〜 は×）。"
  },
  {
    id: "pv1_18",
    level: 1,
    topic: "誤文見抜き",
    ruleTag: "be動詞抜けはNG",
    question: "次のうち、英語として【正しい】受動態の文はどれ？",
    jp: "be動詞と過去分詞が両方揃っている文を選ぼう。",
    choices: [
      "Japanese is taught at this school.",
      "Japanese taught at this school.",
      "Japanese is teaching at this school."
    ],
    answer: "Japanese is taught at this school.",
    fixedOrder: true,
    speak: "Japanese is taught at this school.",
    hint: "「日本語はこの学校で教えられています」という意味になる文です。",
    exp: "受動態は「be動詞（is）＋ 過去分詞（taught）」が必要です。"
  },
  {
    id: "pv1_19",
    level: 1,
    topic: "誤文見抜き",
    ruleTag: "過去分詞の代わりに原形はNG",
    question: "次のうち、「この本は多くの子どもたちに読まれています」を表す【正しい】文はどれ？",
    jp: "read の過去分詞も read（レッド）です。",
    choices: [
      "This book is read by many children.",
      "This book reads by many children.",
      "This book is reading by many children."
    ],
    answer: "This book is read by many children.",
    fixedOrder: true,
    speak: "This book is read by many children.",
    hint: "read - read(レッド) - read(レッド)。受動態なので is ＋ read です。",
    exp: "「This book is read（レッド）by many children.」が正しい受動態です。"
  },
  {
    id: "pv1_20",
    level: 1,
    topic: "視点判定",
    ruleTag: "発明された",
    question: "[S]電話[/S]はベルによって発明された。",
    jp: "主語は「電話（The telephone）」。発明する側？発明される側？",
    choices: [
      "The telephone was invented by Bell.",
      "The telephone invented by Bell."
    ],
    answer: "The telephone was invented by Bell.",
    fixedOrder: true,
    speak: "The telephone was invented by Bell.",
    hint: "電話はベルによって「発明された（受動態）」です。",
    exp: "「invent（発明する）」の受動態「was invented by Bell」を使います。"
  },
  {
    id: "pv1_21",
    level: 1,
    topic: "視点判定",
    ruleTag: "する側（能動）",
    question: "[S]ベル[/S]が電話を発明した。",
    jp: "今度は主語が「ベル（Bell）」です！",
    choices: [
      "Bell invented the telephone.",
      "Bell was invented the telephone."
    ],
    answer: "Bell invented the telephone.",
    fixedOrder: true,
    speak: "Bell invented the telephone.",
    hint: "ベル本人が「発明した側」なので普通の過去形です。",
    exp: "主語がベル本人なので能動態「Bell invented the telephone.」にします。"
  },
  {
    id: "pv1_22",
    level: 1,
    topic: "視点判定",
    ruleTag: "見つけられた",
    question: "[S]なくしたカギ[/S]が昨日、机の下で見つかった（見つけられた）。",
    jp: "カギが自分で何かを見つけたのか、見つけられたのか？",
    choices: [
      "The lost key was found under the desk yesterday.",
      "The lost key found under the desk yesterday."
    ],
    answer: "The lost key was found under the desk yesterday.",
    fixedOrder: true,
    speak: "The lost key was found under the desk yesterday.",
    hint: "カギは誰かに「発見される側」です。",
    exp: "「見つかった（見つけられた）」なので受動態「was found」を使います。"
  },
  {
    id: "pv1_23",
    level: 1,
    topic: "視点判定",
    ruleTag: "日本語の「〜ている」に注意",
    question: "「このお店では日本の食べ物が売られています。」に最も合う文は？",
    jp: "日本語の「売られている（＝売られる状態）」を受動態で表します。",
    choices: [
      "Japanese food is sold at this shop.",
      "Japanese food sells at this shop."
    ],
    answer: "Japanese food is sold at this shop.",
    fixedOrder: true,
    speak: "Japanese food is sold at this shop.",
    hint: "食べ物はお店で『売られる側』です（sell の過去分詞は sold）。",
    exp: "「売られている」＝「売られる側」なので受動態「is sold」を使います。"
  },
  {
    id: "pv1_24",
    level: 1,
    topic: "視点判定",
    ruleTag: "作られた（in ＋ 国）",
    question: "[S]このカメラ[/S]は[T]日本で作られた[/T]。",
    jp: "「どこで作られたか（made in Japan）」を表す文です。",
    choices: [
      "This camera was made in Japan.",
      "This camera made in Japan."
    ],
    answer: "This camera was made in Japan.",
    fixedOrder: true,
    speak: "This camera was made in Japan.",
    hint: "カメラは工場で「作られた側」なので was made にします。",
    exp: "「be made in ＋ 場所（〜で作られる）」も受動態の定番です。"
  },
  {
    id: "pv1_25",
    level: 1,
    topic: "視点判定",
    ruleTag: "人が主語：ほめられた",
    question: "[S]リサ[/S]は先生にほめられた。",
    jp: "リサがほめたのではなく「ほめられた側」です。",
    choices: [
      "Lisa was praised by her teacher.",
      "Lisa praised by her teacher."
    ],
    answer: "Lisa was praised by her teacher.",
    fixedOrder: true,
    speak: "Lisa was praised by her teacher.",
    hint: "「praise（ほめる）」を受動態にして「ほめられた」にします。",
    exp: "「Lisa was praised by her teacher.」が正解です。"
  },
  {
    id: "pv1_26",
    level: 1,
    topic: "視点判定",
    ruleTag: "閉まっている／閉められる",
    question: "[S]その図書館[/S]は毎週月曜日に閉館します（閉められます）。",
    jp: "図書館が自分でドアを閉めるのではなく、職員に閉められる側です。",
    choices: [
      "The library is closed on Mondays.",
      "The library is closing by Mondays."
    ],
    answer: "The library is closed on Mondays.",
    fixedOrder: true,
    speak: "The library is closed on Mondays.",
    hint: "「be closed（閉まっている・閉館される）」は受動態（または形容詞的表現）を使います。",
    exp: "「The library is closed on Mondays.」で「図書館は毎週月曜日が休館日です（閉められます）」になります。"
  },
  {
    id: "pv1_27",
    level: 1,
    topic: "意味の聞き取り",
    ruleTag: "能動 vs 受動の訳",
    question: "「Dogs are kept as pets in many homes.」の正しい意味は？",
    jp: "keep（飼う）の受動態「are kept」の意味を取ろう。",
    choices: [
      "犬は多くの家庭でペットとして飼われています。",
      "犬が多くの家庭でペットを飼っています。",
      "私たちは昨日、犬をペットとして飼いました。"
    ],
    answer: "犬は多くの家庭でペットとして飼われています。",
    fixedOrder: true,
    speak: "Dogs are kept as pets in many homes.",
    hint: "主語 Dogs（犬たち）＋ are kept（飼われる）です。",
    exp: "「are kept（飼われている）」という受動態なので「犬は多くの家庭でペットとして飼われています」となります。"
  },
  {
    id: "pv1_28",
    level: 1,
    topic: "視点判定",
    ruleTag: "壊れた vs 壊された",
    question: "[S]私の自転車[/S]が先週盗まれた。",
    jp: "steal（盗む）の受動態を作ろう。",
    choices: [
      "My bicycle was stolen last week.",
      "My bicycle stole last week."
    ],
    answer: "My bicycle was stolen last week.",
    fixedOrder: true,
    speak: "My bicycle was stolen last week.",
    hint: "自転車が主語なので「盗まれた（受動態）」です。",
    exp: "steal - stole - stolen なので「was stolen」を使います。"
  },
  {
    id: "pv1_29",
    level: 1,
    topic: "視点判定",
    ruleTag: "する側（能動）",
    question: "[S]彼女[/S]はとても上手にフランス語を話す。",
    jp: "今回は主語「彼女」がフランス語を話す（する側）です！",
    choices: [
      "She speaks French very well.",
      "She is spoken French very well."
    ],
    answer: "She speaks French very well.",
    fixedOrder: true,
    speak: "She speaks French very well.",
    hint: "「彼女がフランス語に話される」はおかしいですね。「彼女が話す（能動）」です。",
    exp: "主語 She が動作をする側なので能動態「She speaks French very well.」にします。"
  },
  {
    id: "pv1_30",
    level: 1,
    topic: "L1総チェック",
    ruleTag: "する vs される",
    question: "「この歌は世界中で知られています」のように『主語が動作を受ける側』のときに必ず使う2つのパーツは？",
    jp: "受動態の骨組みを確認しよう。",
    choices: [
      "be動詞 ＋ 過去分詞",
      "have ＋ 過去分詞",
      "be動詞 ＋ 原形"
    ],
    answer: "be動詞 ＋ 過去分詞",
    fixedOrder: true,
    speak: "",
    hint: "be動詞で主語・時制を表し、過去分詞で「〜される」を表します。",
    exp: "受動態は必ず「be動詞 ＋ 過去分詞」で作ります！"
  },

  // =========================================================================
  // Level 2: パーツ作り「現在・過去の be動詞 ＋ 過去分詞(p.p.)」（30問）
  // =========================================================================
  {
    id: "pv2_01",
    level: 2,
    topic: "be動詞の選択（現在）",
    ruleTag: "単数 → is",
    question: "[S]Spanish[/S] ___ spoken in Mexico.",
    jp: "メキシコではスペイン語が話されている。",
    choices: ["is", "are", "was"],
    answer: "is",
    speak: "Spanish is spoken in Mexico.",
    hint: "「今も話されている」現在の事実で、Spanish は単数（言語名）です。",
    exp: "一般的事実（現在）＋単数主語なので「is」を使います。"
  },
  {
    id: "pv2_02",
    level: 2,
    topic: "be動詞の選択（現在）",
    ruleTag: "複数 → are",
    question: "[S]These apples[/S] ___ grown in Aomori.",
    jp: "これらのリンゴは青森で栽培されている。",
    choices: ["are", "is", "were"],
    answer: "are",
    speak: "These apples are grown in Aomori.",
    hint: "主語は [S]These apples[/S]（複数）で、現在の一般的な説明です。",
    exp: "複数主語（These apples）＋現在の受動態なので「are」を使います。"
  },
  {
    id: "pv2_03",
    level: 2,
    topic: "be動詞の選択（過去）",
    ruleTag: "単数・過去 → was",
    question: "[S]This bridge[/S] ___ built [T]in 1998[/T].",
    jp: "この橋は1998年に建てられた。",
    choices: ["was", "is", "were"],
    answer: "was",
    speak: "This bridge was built in 1998.",
    hint: "[T]in 1998[/T]（1998年に＝過去）で、This bridge は1つ（単数）です。",
    exp: "過去の出来事（in 1998）＋単数主語なので「was」を使います。"
  },
  {
    id: "pv2_04",
    level: 2,
    topic: "be動詞の選択（過去）",
    ruleTag: "複数・過去 → were",
    question: "[S]Those houses[/S] ___ destroyed by the typhoon [T]last year[/T].",
    jp: "それらの家は昨年、台風によって破壊された。",
    choices: ["were", "was", "are"],
    answer: "were",
    speak: "Those houses were destroyed by the typhoon last year.",
    hint: "[S]Those houses[/S]（複数）で、[T]last year[/T]（昨年＝過去）です。",
    exp: "複数主語＋過去なので「were」を使います。"
  },
  {
    id: "pv2_05",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "speak - spoke - spoken",
    question: "[S]English and French[/S] are ___ in Canada.",
    jp: "カナダでは英語とフランス語が話されている。",
    choices: ["spoken", "spoke", "speak"],
    answer: "spoken",
    speak: "English and French are spoken in Canada.",
    hint: "speak の過去分詞は？",
    exp: "speak - spoke - 「spoken」なので、are spoken となります。"
  },
  {
    id: "pv2_06",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "write - wrote - written",
    question: "[S]This novel[/S] was ___ by Soseki Natsume.",
    jp: "この小説は夏目漱石によって書かれた。",
    choices: ["written", "wrote", "writing"],
    answer: "written",
    speak: "This novel was written by Soseki Natsume.",
    hint: "write の過去分詞は t が2つ重なります。",
    exp: "write - wrote - 「written」です。"
  },
  {
    id: "pv2_07",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "make - made - made",
    question: "[S]Tofu[/S] is ___ from soybeans.",
    jp: "豆腐は大豆から作られる。",
    choices: ["made", "make", "making"],
    answer: "made",
    speak: "Tofu is made from soybeans.",
    hint: "make の過去分詞は過去形と同じ形です。",
    exp: "make - made - 「made」です。"
  },
  {
    id: "pv2_08",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "build - built - built",
    question: "[S]Kinkaku-ji[/S] was ___ more than 600 years ago.",
    jp: "金閣寺は600年以上前に建てられた。",
    choices: ["built", "build", "builded"],
    answer: "built",
    speak: "Kinkaku-ji was built more than 600 years ago.",
    hint: "build（建てる）は語尾の d が t に変わります。",
    exp: "build - built - 「built」です。"
  },
  {
    id: "pv2_09",
    level: 2,
    topic: "重要ひっかけ：過去形 vs 受動態",
    ruleTag: "built（建てた）vs was built（建てられた）",
    question: "「この神社は1200年に建てられた」を表す【正しい】文はどっち？",
    jp: "built だけ（過去形）にすると意味が真逆になります！",
    choices: [
      "This shrine was built in 1200.",
      "This shrine built in 1200."
    ],
    answer: "This shrine was built in 1200.",
    fixedOrder: true,
    speak: "This shrine was built in 1200.",
    hint: "built だけでは「この神社が（何かを）建てた」という意味になってしまいます！",
    exp: "超重要ひっかけ！ built / made / used のような「過去形と過去分詞が同じ単語」は、前に be動詞（was / is）をつけないと能動態になってしまいます。「建てられた」は必ず「was built」！"
  },
  {
    id: "pv2_10",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "teach - taught - taught",
    question: "[S]Science[/S] is ___ by Mr. Tanaka.",
    jp: "理科は田中先生によって教えられている。",
    choices: ["taught", "teached", "teach"],
    answer: "taught",
    speak: "Science is taught by Mr. Tanaka.",
    hint: "teach の過去分詞は？",
    exp: "teach - taught - 「taught」です。"
  },
  {
    id: "pv2_11",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "catch - caught - caught",
    question: "[S]A big fish[/S] was ___ by my father yesterday.",
    jp: "昨日、大きな魚が父に釣られた（捕まえられた）。",
    choices: ["caught", "catched", "catch"],
    answer: "caught",
    speak: "A big fish was caught by my father yesterday.",
    hint: "catch の過去形・過去分詞は a が入ります（taught の仲間）。",
    exp: "catch - caught - 「caught」です。"
  },
  {
    id: "pv2_12",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "sell - sold - sold",
    question: "[S]Fresh vegetables[/S] are ___ at that market.",
    jp: "新鮮な野菜があの市場で売られている。",
    choices: ["sold", "selled", "sell"],
    answer: "sold",
    speak: "Fresh vegetables are sold at that market.",
    hint: "sell（売る）の過去分詞は？",
    exp: "sell - sold - 「sold」です。"
  },
  {
    id: "pv2_13",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "break - broke - broken",
    question: "[S]My smartphone screen[/S] was ___ yesterday.",
    jp: "昨日、スマホの画面が割れてしまった（割られた）。",
    choices: ["broken", "broke", "breaking"],
    answer: "broken",
    speak: "My smartphone screen was broken yesterday.",
    hint: "break の過去分詞は broken です（broke は過去形）。",
    exp: "break - broke - 「broken」なので was broken にします。"
  },
  {
    id: "pv2_14",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "eat - ate - eaten",
    question: "[S]Sushi[/S] is ___ all around the world.",
    jp: "寿司は世界中で食べられている。",
    choices: ["eaten", "ate", "eat"],
    answer: "eaten",
    speak: "Sushi is eaten all around the world.",
    hint: "eat の過去分詞は？",
    exp: "eat - ate - 「eaten」です。"
  },
  {
    id: "pv2_15",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "know - knew - known",
    question: "[S]Mt. Fuji[/S] is ___ all over the world.",
    jp: "富士山は世界中で知られている。",
    choices: ["known", "knew", "know"],
    answer: "known",
    speak: "Mt. Fuji is known all over the world.",
    hint: "know の過去分詞は？",
    exp: "know - knew - 「known」です。"
  },
  {
    id: "pv2_16",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "find - found - found",
    question: "[S]An old coin[/S] was ___ in the garden.",
    jp: "古いコインが庭で見つけられた。",
    choices: ["found", "find", "founded"],
    answer: "found",
    speak: "An old coin was found in the garden.",
    hint: "find の過去分詞は found（founded は「設立された」という別動詞 found の過去分詞です！）。",
    exp: "find - found - 「found」です（※「創立された」なら founded ですが、「見つけられた」は found です）。"
  },
  {
    id: "pv2_17",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "draw - drew - drawn",
    question: "[S]This manga[/S] was ___ by a famous artist.",
    jp: "このマンガは有名な作家によって描かれた。",
    choices: ["drawn", "drew", "draw"],
    answer: "drawn",
    speak: "This manga was drawn by a famous artist.",
    hint: "draw（描く）の過去分詞は最後が -n になります。",
    exp: "draw - drew - 「drawn」です。"
  },
  {
    id: "pv2_18",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "see - saw - seen",
    question: "[S]A strange light[/S] was ___ in the sky last night.",
    jp: "昨夜、不思議な光が空に見られた（目撃された）。",
    choices: ["seen", "saw", "see"],
    answer: "seen",
    speak: "A strange light was seen in the sky last night.",
    hint: "see の過去分詞は？",
    exp: "see - saw - 「seen」です。"
  },
  {
    id: "pv2_19",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "throw - threw - thrown",
    question: "[S]Empty bottles[/S] shouldn't be ___ into the river.",
    jp: "空きビンは川に投げ捨てられるべきではない。（throw の過去分詞）",
    choices: ["thrown", "threw", "throw"],
    answer: "thrown",
    speak: "Empty bottles shouldn't be thrown into the river.",
    hint: "throw の変化は know と同じ（-ew / -own）です。",
    exp: "throw - threw - 「thrown」です。"
  },
  {
    id: "pv2_20",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "hold - held - held",
    question: "[S]The Olympic Games[/S] are ___ every four years.",
    jp: "オリンピックは4年ごとに開催される。",
    choices: ["held", "holded", "hold"],
    answer: "held",
    speak: "The Olympic Games are held every four years.",
    hint: "hold（開催する・持つ）の過去分詞は「held」です。",
    exp: "hold - held - 「held」で、「be held（開催される）」は超重要表現です！ Games が複数なので are held になります。"
  },
  {
    id: "pv2_21",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "choose - chose - chosen",
    question: "[S]Yuka[/S] was ___ as the team captain.",
    jp: "ユカはチームのキャプテンに選ばれた。",
    choices: ["chosen", "chose", "choose"],
    answer: "chosen",
    speak: "Yuka was chosen as the team captain.",
    hint: "choose の過去分詞は o が1つになって -en がつきます。",
    exp: "choose - chose - 「chosen」（o が1つ！）です。"
  },
  {
    id: "pv2_22",
    level: 2,
    topic: "規則動詞の過去分詞",
    ruleTag: "stop → stopped",
    question: "[S]The train[/S] was ___ by the heavy snow.",
    jp: "電車は大雪によって止められた。",
    choices: ["stopped", "stoped", "stopping"],
    answer: "stopped",
    speak: "The train was stopped by the heavy snow.",
    hint: "stop に -ed をつけるときも p を重ねます。",
    exp: "stop → 「stopped」（p が2つ）です。"
  },
  {
    id: "pv2_23",
    level: 2,
    topic: "規則動詞の過去分詞",
    ruleTag: "carry → carried",
    question: "[S]The heavy boxes[/S] were ___ into the room.",
    jp: "重い箱は部屋の中へ運ばれた。",
    choices: ["carried", "carryed", "carrying"],
    answer: "carried",
    speak: "The heavy boxes were carried into the room.",
    hint: "「子音字＋y」の carry の過去分詞は y を i に変えて -ed です。",
    exp: "carry → 「carried」（y を i に変えて -ed）です。"
  },
  {
    id: "pv2_24",
    level: 2,
    topic: "時制の使い分け",
    ruleTag: "現在（is/are）vs 過去（was/were）",
    question: "[S]These cookies[/S] ___ made by my grandmother [T]this morning[/T].",
    jp: "これらのクッキーは今朝、祖母によって作られた。",
    choices: ["were", "are", "was"],
    answer: "were",
    speak: "These cookies were made by my grandmother this morning.",
    hint: "主語 These cookies（複数）＋ [T]this morning[/T]（今朝作られた＝過去）です！",
    exp: "「今朝作られた」という過去の出来事で主語が複数なので「were」を使います。"
  },
  {
    id: "pv2_25",
    level: 2,
    topic: "時制の使い分け",
    ruleTag: "主語の一致（one of the ...）",
    question: "[S]One of the windows[/S] ___ broken yesterday.",
    jp: "昨日、窓のうちの1枚が割られた。",
    choices: ["was", "were", "are"],
    answer: "was",
    speak: "One of the windows was broken yesterday.",
    hint: "主語の中心は windows ではなく [S]One[/S]（1つ＝単数）です！",
    exp: "超頻出の主語ひっかけ！「One of ＋ 複数名詞」の中心の主語は「One（1つ）」なので、単数の「was」を使います！"
  },
  {
    id: "pv2_26",
    level: 2,
    topic: "人称代名詞の受動態",
    ruleTag: "by の後ろは目的格！",
    question: "「この絵は彼女によって描かれた。」の [T]by[/T] の後ろに入る形は？\nThis picture was painted [T]by[/T] ___.",
    jp: "前置詞 by の後ろは「彼女を・彼女に」の『目的格』にします。",
    choices: ["her", "she", "hers"],
    answer: "her",
    speak: "This picture was painted by her.",
    hint: "she - her - her - hers のうち、前置詞の後ろに置く3番目の形は？",
    exp: "by（前置詞）の後ろには必ず代名詞の目的格（me / him / her / us / them）を置きます。主格 she は置けません！"
  },
  {
    id: "pv2_27",
    level: 2,
    topic: "人称代名詞の受動態",
    ruleTag: "we → us / they → them",
    question: "「このルールは私たちによって決められた。」の空欄は？\nThis rule was decided [T]by[/T] ___.",
    jp: "we の目的格を入れよう。",
    choices: ["us", "we", "our"],
    answer: "us",
    speak: "This rule was decided by us.",
    hint: "we - our - 「？」 - ours です。",
    exp: "by の後ろなので目的格「us」を使います。"
  },
  {
    id: "pv2_28",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "send - sent - sent",
    question: "[S]Many emails[/S] are ___ every day.",
    jp: "毎日たくさんのメールが送られている。",
    choices: ["sent", "send", "sended"],
    answer: "sent",
    speak: "Many emails are sent every day.",
    hint: "send（送る）は d が t に変わります（build と同じタイプ）。",
    exp: "send - sent - 「sent」です。"
  },
  {
    id: "pv2_29",
    level: 2,
    topic: "不規則過去分詞",
    ruleTag: "wear - wore - worn",
    question: "[S]Kimono[/S] is still ___ on special days in Japan.",
    jp: "日本では特別な日に今でも着物が着られている。",
    choices: ["worn", "wore", "wear"],
    answer: "worn",
    speak: "Kimono is still worn on special days in Japan.",
    hint: "wear（着ている）の過去分詞は「worn」です。",
    exp: "wear - wore - 「worn」です。"
  },
  {
    id: "pv2_30",
    level: 2,
    topic: "L2総チェック",
    ruleTag: "受動態パーツ総確認",
    question: "次のうち、文法的に【正しい】受動態の文はどれ？",
    jp: "主語・時制・be動詞・過去分詞をすべてチェックしよう。",
    choices: [
      "These songs were written by him ten years ago.",
      "These songs was written by he ten years ago.",
      "These songs wrote by him ten years ago."
    ],
    answer: "These songs were written by him ten years ago.",
    fixedOrder: true,
    speak: "These songs were written by him ten years ago.",
    hint: "These songs（複数）＋ ten years ago（過去）＋ by ＋ 目的格（him）です！",
    exp: "完璧です！ 複数主語なので were、過去分詞 written、by の後ろは目的格 him で「These songs were written by him ten years ago.」が正解です。"
  },

  // =========================================================================
  // Level 3: 疑問文・否定文・助動詞つき受動態＆「能動↔受動」書き換え（30問）
  // =========================================================================
  {
    id: "pv3_01",
    level: 3,
    topic: "受動態の疑問文",
    ruleTag: "Be動詞を前に出す",
    question: "「この部屋は毎日掃除されますか？」を表す正しい疑問文は？",
    jp: "This room is cleaned every day. を疑問文にします。",
    choices: [
      "Is this room cleaned every day?",
      "Does this room cleaned every day?",
      "Is this room clean every day?"
    ],
    answer: "Is this room cleaned every day?",
    speak: "Is this room cleaned every day?",
    hint: "受動態は be動詞の文なので、is を主語の前に出します（Does は使わない！）。",
    exp: "受動態の疑問文は「Be動詞 ＋ 主語 ＋ 過去分詞 ...?」です。過去分詞 cleaned もそのまま残します。"
  },
  {
    id: "pv3_02",
    level: 3,
    topic: "受動態の疑問文（過去）",
    ruleTag: "Was / Were を前に出す",
    question: "「これらの写真はあなたの父によって撮られましたか？」の正しい文は？",
    jp: "These photos were taken by your father. を疑問文にしよう。",
    choices: [
      "Were these photos taken by your father?",
      "Did these photos taken by your father?",
      "Was these photos taken by your father?"
    ],
    answer: "Were these photos taken by your father?",
    speak: "Were these photos taken by your father?",
    hint: "these photos は複数なので Were を先頭に出します。",
    exp: "複数主語なので「Were these photos taken by your father?」になります。"
  },
  {
    id: "pv3_03",
    level: 3,
    topic: "疑問文への答え方",
    ruleTag: "Yes/No の答え方",
    question: "「Was this temple built 500 years ago?」に「はい、そうです」と答えると？",
    jp: "this temple を代名詞 it に直して答えよう。",
    choices: [
      "Yes, it was.",
      "Yes, it did.",
      "Yes, this was."
    ],
    answer: "Yes, it was.",
    speak: "Yes, it was.",
    hint: "Was 〜? で聞かれたら it ＋ was で受けます（this は it に変える）。",
    exp: "「Yes, it was. / No, it wasn't.」と答えます。"
  },
  {
    id: "pv3_04",
    level: 3,
    topic: "受動態の否定文",
    ruleTag: "be ＋ not ＋ 過去分詞",
    question: "「この車は日本では売られていません。」を表す正しい文は？",
    jp: "is の後ろに not を置きます。",
    choices: [
      "This car isn't sold in Japan.",
      "This car doesn't sold in Japan.",
      "This car isn't sell in Japan."
    ],
    answer: "This car isn't sold in Japan.",
    speak: "This car isn't sold in Japan.",
    hint: "be動詞の後ろに not（isn't）を入れ、sold は過去分詞のままにします。",
    exp: "受動態の否定文は「be動詞 ＋ not ＋ 過去分詞」です。doesn't や didn't は使いません。"
  },
  {
    id: "pv3_05",
    level: 3,
    topic: "受動態の否定文（過去）",
    ruleTag: "wasn't / weren't",
    question: "「その窓はケンによって割られたのではありません。」を表す文は？",
    jp: "was の否定形を使おう。",
    choices: [
      "The window wasn't broken by Ken.",
      "The window didn't broken by Ken.",
      "The window wasn't broke by Ken."
    ],
    answer: "The window wasn't broken by Ken.",
    speak: "The window wasn't broken by Ken.",
    hint: "wasn't ＋ 過去分詞（broken）です。",
    exp: "「The window wasn't broken by Ken.」が正解です。"
  },
  {
    id: "pv3_06",
    level: 3,
    topic: "疑問詞＋受動態",
    ruleTag: "When was 〜 built?",
    question: "「このお城はいつ建てられたのですか？」を表す正しい英文は？",
    jp: "疑問詞 When の後ろは受動態の疑問文（was ＋ 主語 ＋ built）にします。",
    choices: [
      "When was this castle built?",
      "When this castle was built?",
      "When did this castle built?"
    ],
    answer: "When was this castle built?",
    speak: "When was this castle built?",
    hint: "疑問詞 When ＋ was ＋ this castle ＋ built? の語順です。",
    exp: "「When was this castle built?」が正確な語順です。"
  },
  {
    id: "pv3_07",
    level: 3,
    topic: "疑問詞＋受動態",
    ruleTag: "Where is 〜 made?",
    question: "「この時計はどこで作られたのですか？」の空欄は？\nWhere ___ this watch made?",
    jp: "作られた（過去）なので、単数 this watch に合う過去の be動詞を選びます。",
    choices: ["was", "is", "did"],
    answer: "was",
    speak: "Where was this watch made?",
    hint: "「作られた（過去）」＋ this watch（単数）です。",
    exp: "「Where was this watch made?」となります。"
  },
  {
    id: "pv3_08",
    level: 3,
    topic: "疑問詞＋受動態",
    ruleTag: "By whom / Who ... by?",
    question: "「この曲はだれによって書かれたのですか？」を表す一般的な疑問文は？",
    jp: "Who を使って文末に by を残す形を作ろう。",
    choices: [
      "Who was this song written by?",
      "Who wrote this song by?",
      "Who was written this song by?"
    ],
    answer: "Who was this song written by?",
    speak: "Who was this song written by?",
    hint: "「Who ＋ was ＋ this song ＋ written ＋ by?」のように、もとの場所の by を最後に残します。",
    exp: "「Who was this song written by?」（かたい言い方なら By whom was this song written?）が定番の形です！"
  },
  {
    id: "pv3_09",
    level: 3,
    topic: "助動詞＋受動態",
    ruleTag: "will be ＋ 過去分詞",
    question: "「その新しい公園は来月開園されるでしょう。」の空欄は？\n[S]The new park[/S] [T]will[/T] ___ opened next month.",
    jp: "助動詞 will の後ろなので be動詞は『原形』になります！",
    choices: ["be", "is", "was"],
    answer: "be",
    speak: "The new park will be opened next month.",
    hint: "助動詞（will / can / must / should）の後ろには必ず『原形の be』を置きます！",
    exp: "助動詞＋受動態の公式は「助動詞 ＋ be ＋ 過去分詞」です。is や was ではなく必ず原形の「be」を使います。"
  },
  {
    id: "pv3_10",
    level: 3,
    topic: "助動詞＋受動態",
    ruleTag: "can be ＋ 過去分詞",
    question: "「その星はここから見ることができます（見られることができます）。」を表す文は？\n[S]That star[/S] can ___ from here.",
    jp: "can ＋ be ＋ 過去分詞（seen）の形です。",
    choices: ["be seen", "seen", "is seen"],
    answer: "be seen",
    speak: "That star can be seen from here.",
    hint: "can の後ろは be の原形＋過去分詞（seen）です。",
    exp: "「That star can be seen from here.」で「見ることができる（見られうる）」となります。"
  },
  {
    id: "pv3_11",
    level: 3,
    topic: "助動詞＋受動態",
    ruleTag: "must be ＋ 過去分詞",
    question: "「この部屋は毎日掃除されなければなりません。」の空欄は？\n[S]This room[/S] must ___ every day.",
    jp: "must ＋ be ＋ 過去分詞（cleaned）です。",
    choices: ["be cleaned", "cleaned", "be clean"],
    answer: "be cleaned",
    speak: "This room must be cleaned every day.",
    hint: "must の後ろは原形 be＋過去分詞 cleaned です。",
    exp: "「must be cleaned（掃除されなければならない）」となります。"
  },
  {
    id: "pv3_12",
    level: 3,
    topic: "能動 → 受動の書き換え",
    ruleTag: "現在形の書き換え",
    question: "「[S]Many people[/S] speak English in Australia.」を受動態に書き換えると？",
    jp: "目的語 English を主語にし、動作主 many people を後ろに置きます。",
    choices: [
      "English is spoken by many people in Australia.",
      "English was spoken by many people in Australia.",
      "English spoken by many people in Australia."
    ],
    answer: "English is spoken by many people in Australia.",
    speak: "English is spoken by many people in Australia.",
    hint: "元の文が現在形（speak）なので、受動態の be動詞も現在の is にします。",
    exp: "時制を変えないのが書き換えの鉄則！ 元の文が現在形（speak）なら「is spoken」にします。"
  },
  {
    id: "pv3_13",
    level: 3,
    topic: "能動 → 受動の書き換え",
    ruleTag: "過去形の書き換え",
    question: "「[S]My uncle[/S] painted this picture.」を受動態に書き換えると？",
    jp: "元の文が過去形（painted）です！",
    choices: [
      "This picture was painted by my uncle.",
      "This picture is painted by my uncle.",
      "This picture painted by my uncle."
    ],
    answer: "This picture was painted by my uncle.",
    speak: "This picture was painted by my uncle.",
    hint: "元の文が過去形（painted）なので、be動詞も過去の was にします。",
    exp: "過去形（painted）→ 受動態は「was painted by my uncle」になります。"
  },
  {
    id: "pv3_14",
    level: 3,
    topic: "能動 → 受動の書き換え",
    ruleTag: "主語と目的語・単数複数",
    question: "「[S]Ken[/S] took these photos.」を受動態に書き換えると？",
    jp: "新しい主語「these photos（複数）」＋ 過去（took）に注意！",
    choices: [
      "These photos were taken by Ken.",
      "These photos was taken by Ken.",
      "Ken was taken these photos."
    ],
    answer: "These photos were taken by Ken.",
    speak: "These photos were taken by Ken.",
    hint: "新主語 these photos は複数、時制は過去なので be動詞は were です。",
    exp: "「These photos were taken by Ken.」が正解です。"
  },
  {
    id: "pv3_15",
    level: 3,
    topic: "能動 → 受動の書き換え",
    ruleTag: "代名詞の格変化",
    question: "「[S]She[/S] invited [T]me[/T] to the party.」を受動態に書き換えると？",
    jp: "目的語 me → 主語 I、主語 She → by her に変化します！",
    choices: [
      "I was invited to the party by her.",
      "I was invited to the party by she.",
      "Me was invited to the party by her."
    ],
    answer: "I was invited to the party by her.",
    speak: "I was invited to the party by her.",
    hint: "先頭に出る me は主格 I に、by の後ろに来る She は目的格 her に変わります。",
    exp: "主語と目的語を入れ替えるときは、代名詞の格（I ↔ me、she ↔ her）も正しく変えます！"
  },
  {
    id: "pv3_16",
    level: 3,
    topic: "by 〜 の省略",
    ruleTag: "by people / by them を省く",
    question: "「People use this road every day.」を自然な受動態にするとき、通常省略されるものは？\nThis road is used every day ( ___ ).",
    jp: "「人々によって」「だれか不明な人によって」のように一般論のときは省きます。",
    choices: [
      "by people を書かずに省略する",
      "every day を必ず省略する",
      "is を省略する"
    ],
    answer: "by people を書かずに省略する",
    fixedOrder: true,
    speak: "This road is used every day.",
    hint: "「一般の人々（people / they / someone）」が動作主のときはわざわざ言いません。",
    exp: "超重要ポイント！ 「by people」「by them」「by someone」のように動作主が一般的な人や不明なときは、ふつう by 〜 ごと省略します。"
  },
  {
    id: "pv3_17",
    level: 3,
    topic: "受動 → 能動の書き換え",
    ruleTag: "逆変換",
    question: "「This window was cleaned by Tom.」を能動態（普通の文）に戻すと？",
    jp: "by の後ろの Tom を主語に戻します。",
    choices: [
      "Tom cleaned this window.",
      "Tom cleans this window.",
      "Tom was cleaned this window."
    ],
    answer: "Tom cleaned this window.",
    speak: "Tom cleaned this window.",
    hint: "was cleaned（過去）なので、Tom を主語にした過去形 cleaned に戻します。",
    exp: "「Tom cleaned this window.」に戻ります。"
  },
  {
    id: "pv3_18",
    level: 3,
    topic: "助動詞＋受動態の疑問文",
    ruleTag: "Can 〜 be ＋ 過去分詞?",
    question: "「この本はこの図書館で借りることができますか（借りられますか）？」は？",
    jp: "borrow（借りる）を can ＋ 受動態 の疑問文にします。",
    choices: [
      "Can this book be borrowed at this library?",
      "Is this book can borrowed at this library?",
      "Can this book borrowed at this library?"
    ],
    answer: "Can this book be borrowed at this library?",
    speak: "Can this book be borrowed at this library?",
    hint: "助動詞 Can がある文の疑問文なので Can を先頭に出し、主語の後ろに be borrowed を続けます。",
    exp: "「Can ＋ 主語 ＋ be ＋ 過去分詞 ...?」の語順になります。"
  },
  {
    id: "pv3_19",
    level: 3,
    topic: "助動詞＋受動態の否定文",
    ruleTag: "shouldn't be / mustn't be",
    question: "「ここで写真を撮ってはいけません（撮られてはならない）。」を受動態で表すと？\n[S]Photos[/S] ___ here.",
    jp: "「〜されてはならない（mustn't be ＋ 過去分詞）」です。",
    choices: [
      "must not be taken",
      "must not taken",
      "aren't must be taken"
    ],
    answer: "must not be taken",
    speak: "Photos must not be taken here.",
    hint: "must の後ろに not を置き、その後ろに be taken を続けます。",
    exp: "「Photos must not be taken here.（ここで写真は撮られてはならない＝撮影禁止）」という掲示などによく使われる表現です！"
  },
  {
    id: "pv3_20",
    level: 3,
    topic: "受動態の副詞の位置",
    ruleTag: "often / always / still",
    question: "「この歌は今でもよく歌われている。」で、often を入れる正しい場所は？\nThis song ( A ) is ( B ) sung ( C ).",
    jp: "be動詞と過去分詞のどこに置く？",
    choices: [
      "( B ) is と sung の間（This song is often sung.）",
      "( A ) This song と is の間",
      "( C ) 文末のみ"
    ],
    answer: "( B ) is と sung の間（This song is often sung.）",
    fixedOrder: true,
    speak: "This song is often sung.",
    hint: "Be動詞のルールと同じ！ often / always / usually / still は be動詞の後ろに置きます。",
    exp: "頻度副詞（often / always）や still は「be動詞と過去分詞の間」に挟みます（This song is often sung.）。"
  },
  {
    id: "pv3_21",
    level: 3,
    topic: "be going to ＋ 受動態",
    ruleTag: "〜される予定だ",
    question: "「来月、新しい体育館が建てられる予定です。」の空欄は？\n[S]A new gym[/S] is going to ___ next month.",
    jp: "be going to ＋ 動詞の原形（be）＋ 過去分詞 です。",
    choices: ["be built", "built", "is built"],
    answer: "be built",
    speak: "A new gym is going to be built next month.",
    hint: "to の後ろは動詞の原形（be）＋ 過去分詞（built）になります。",
    exp: "「is going to be built（建てられる予定だ）」となります。"
  },
  {
    id: "pv3_22",
    level: 3,
    topic: "疑問詞＋受動態",
    ruleTag: "What language is spoken 〜?",
    question: "「ブラジルでは何語が話されていますか？」を表す正しい英文は？",
    jp: "What language がひとまとまりの疑問詞（主語）になります。",
    choices: [
      "What language is spoken in Brazil?",
      "What language speaks in Brazil?",
      "What language are spoken in Brazil?"
    ],
    answer: "What language is spoken in Brazil?",
    speak: "What language is spoken in Brazil?",
    hint: "「何語（単数）」が主語の位置にあるので is spoken になります。",
    exp: "「What language is spoken in 〜?」は国や地域の言語を聞く定番の表現です。"
  },
  {
    id: "pv3_23",
    level: 3,
    topic: "疑問詞＋受動態",
    ruleTag: "How is 〜 spelled / pronounced?",
    question: "「この言葉は日本語で何と言いますか？（どのように言われますか）」の空欄は？\nHow ___ this word said in Japanese?",
    jp: "say の過去分詞は said。主語 this word は単数・現在の質問です。",
    choices: ["is", "does", "are"],
    answer: "is",
    speak: "How is this word said in Japanese?",
    hint: "「この言葉はどのように言われるか」なので be動詞 is を使います。",
    exp: "「How is 〜 said in Japanese?」や「How is 〜 spelled?（つづりはどう書かれますか）」などで使われます。"
  },
  {
    id: "pv3_24",
    level: 3,
    topic: "受動態の否定文（複数）",
    ruleTag: "aren't / weren't",
    question: "「それらのパソコンは今は使われていません。」の空欄は？\n[S]Those computers[/S] ___ used now.",
    jp: "複数主語 Those computers ＋ 今（現在）の否定です。",
    choices: ["aren't", "isn't", "weren't"],
    answer: "aren't",
    speak: "Those computers aren't used now.",
    hint: "Those computers は複数、now は現在です。",
    exp: "「Those computers aren't used now.」が正解です。"
  },
  {
    id: "pv3_25",
    level: 3,
    topic: "書き換え練習（否定文）",
    ruleTag: "didn't → wasn't / weren't",
    question: "「[S]He[/S] didn't write this email.」を受動態に書き換えると？",
    jp: "否定文＋過去の書き換えです。",
    choices: [
      "This email wasn't written by him.",
      "This email didn't written by him.",
      "This email isn't written by him."
    ],
    answer: "This email wasn't written by him.",
    speak: "This email wasn't written by him.",
    hint: "元の文は「過去の否定（didn't）」なので、wasn't ＋ 過去分詞 にします。",
    exp: "「This email wasn't written by him.」となります。"
  },
  {
    id: "pv3_26",
    level: 3,
    topic: "書き換え練習（疑問文）",
    ruleTag: "Did 〜? → Was / Were 〜?",
    question: "「[S]Did[/S] Yumi make this cake?」を受動態に書き換えると？",
    jp: "過去の疑問文を受動態の疑問文にします。",
    choices: [
      "Was this cake made by Yumi?",
      "Is this cake made by Yumi?",
      "Did this cake made by Yumi?"
    ],
    answer: "Was this cake made by Yumi?",
    speak: "Was this cake made by Yumi?",
    hint: "this cake を主語にして、過去（Did）なので Was を先頭に出します。",
    exp: "「Was this cake made by Yumi?」になります。"
  },
  {
    id: "pv3_27",
    level: 3,
    topic: "受動態の短い答え",
    ruleTag: "Are these books ...? → No, they aren't.",
    question: "「Are these books written in English?」に「いいえ、ちがいます」と答えると？",
    jp: "these books（複数）を代名詞に直して受けます。",
    choices: [
      "No, they aren't.",
      "No, these aren't.",
      "No, it isn't."
    ],
    answer: "No, they aren't.",
    speak: "No, they aren't.",
    hint: "these books（複数）の代名詞は they です。",
    exp: "「Are these books 〜?」には「Yes, they are. / No, they aren't.」と答えます。"
  },
  {
    id: "pv3_28",
    level: 3,
    topic: "書き換え：時制＋助動詞",
    ruleTag: "will のある文の書き換え",
    question: "「[S]Mr. Sato[/S] will teach our class next year.」を受動態にすると？",
    jp: "Our class を主語にし、will の後ろを be ＋ 過去分詞 にします。",
    choices: [
      "Our class will be taught by Mr. Sato next year.",
      "Our class will taught by Mr. Sato next year.",
      "Our class is taught by Mr. Sato next year."
    ],
    answer: "Our class will be taught by Mr. Sato next year.",
    speak: "Our class will be taught by Mr. Sato next year.",
    hint: "will ＋ be ＋ taught（teach の過去分詞）を忘れないように！",
    exp: "「Our class will be taught by Mr. Sato next year.」が正解です。"
  },
  {
    id: "pv3_29",
    level: 3,
    topic: "誤文訂正",
    ruleTag: "助動詞の後ろの罠",
    question: "次のうち、文法的に【間違いがある】文はどれ？",
    jp: "助動詞と受動態の組み合わせを確認しよう。",
    choices: [
      "This door can opened with this key.",
      "This door can be opened with this key.",
      "This door was opened with this key."
    ],
    answer: "This door can opened with this key.",
    fixedOrder: true,
    speak: "",
    hint: "助動詞 can の後ろに be が抜けている文があります！",
    exp: "助動詞の後ろに受動態を続けるときは必ず原形の「be」が必要です（can be opened）。"
  },
  {
    id: "pv3_30",
    level: 3,
    topic: "L3総チェック",
    ruleTag: "疑問・否定・助動詞まとめ",
    question: "受動態の疑問文・否定文・助動詞つき表現について【正しい】まとめはどれ？",
    jp: "レベル3の重要ルールを振り返ろう。",
    choices: [
      "疑問文はbe動詞を前へ／否定文はbe動詞の後ろにnot／助動詞の後ろは原形のbe＋過去分詞",
      "受動態の疑問文も Do / Did を使って聞く",
      "will の後ろに受動態を置くときは will is ＋ 過去分詞にする"
    ],
    answer: "疑問文はbe動詞を前へ／否定文はbe動詞の後ろにnot／助動詞の後ろは原形のbe＋過去分詞",
    fixedOrder: true,
    speak: "",
    hint: "be動詞が中心になっていることと、助動詞の後ろは原形になることを思い出そう。",
    exp: "ばっちりです！ 受動態も Be動詞の仲間なので、疑問・否定・助動詞の扱いはすべて基本ルール通りになります。"
  }
,

  // =========================================================================
  // Level 4: by を使わない受動態（重要イディオム）＆ 第4文型（人＋モノ）（30問）
  // =========================================================================
  {
    id: "pv4_01",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be interested in（興味がある）",
    question: "「私は日本の歴史に興味があります。」の空欄に入る前置詞は？\n[S]I[/S] am interested [T]___[/T] Japanese history.",
    jp: "興味の対象を表す前置詞（〜の中に意識が入っているイメージ）です。",
    choices: ["in", "by", "at"],
    answer: "in",
    speak: "I am interested in Japanese history.",
    hint: "interest（興味を持たせる）から来た定番熟語「be interested ○○」です。",
    exp: "超定番イディオム！「be interested in 〜（〜に興味がある）」は by ではなく「in」を使います。"
  },
  {
    id: "pv4_02",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be surprised at（〜に驚く）",
    question: "「私たちはその知らせを聞いて驚いた。」の空欄に入る前置詞は？\n[S]We[/S] were surprised [T]___[/T] the news.",
    jp: "驚きの的（点）を指す前置詞です。",
    choices: ["at", "in", "with"],
    answer: "at",
    speak: "We were surprised at the news.",
    hint: "点（一点の出来事・知らせ）に驚くので「○○」を使います（by でも in でもありません）。",
    exp: "「be surprised at 〜（〜に驚く）」（ニュースなどの一点に向かって驚くイメージ）が定番です（by も使われることがありますが試験基本は at）。"
  },
  {
    id: "pv4_03",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be covered with（〜でおおわれている）",
    question: "「その山は雪でおおわれている。」の空欄に入る前置詞は？\n[S]The mountain[/S] is covered [T]___[/T] snow.",
    jp: "おおっている「材料・道具（〜を使って）」を表す前置詞です。",
    choices: ["with", "by", "in"],
    answer: "with",
    speak: "The mountain is covered with snow.",
    hint: "「〜でおおわれている」＝ be covered ○○ です。",
    exp: "「be covered with 〜（〜でおおわれている）」は with を使います。"
  },
  {
    id: "pv4_04",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be filled with（〜でいっぱいだ）",
    question: "「その箱は古い写真でいっぱいだった。」の空欄は？\n[S]The box[/S] was filled [T]___[/T] old photos.",
    jp: "「〜で満たされている（＝be full of と同じ意味）」の受動態表現です。",
    choices: ["with", "of", "by"],
    answer: "with",
    speak: "The box was filled with old photos.",
    hint: "be full 「of」ですが、be filled 「○○」になります！",
    exp: "よく比較で出ます！ 「be full of 〜」＝「be filled with 〜（〜で満たされている／いっぱいだ）」。filled は with を使います。"
  },
  {
    id: "pv4_05",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be known to（〜に知られている）",
    question: "「その歌手は日本の若い人々に広く知られている。」の空欄は？\n[S]The singer[/S] is well known [T]___[/T] young people in Japan.",
    jp: "「誰々に知られている」の向き（方向）を表す前置詞です。",
    choices: ["to", "for", "with"],
    answer: "to",
    speak: "The singer is well known to young people in Japan.",
    hint: "相手（人）の方向に向かって知られているので「to」を使います。",
    exp: "known の前置詞は使い分けが超重要です！\n・be known to ＋ 人（〜に知られている）\n・be known for ＋ 理由・特徴（〜で有名だ）\n・be known as ＋ 資格・名前（〜として知られている）"
  },
  {
    id: "pv4_06",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be known for（〜で有名だ）",
    question: "「京都は美しいお寺で有名だ（よく知られている）。」の空欄は？\n[S]Kyoto[/S] is well known [T]___[/T] its beautiful temples.",
    jp: "「何が理由で有名か（famous for と同じ）」を表します！",
    choices: ["for", "to", "as"],
    answer: "for",
    speak: "Kyoto is well known for its beautiful temples.",
    hint: "後ろが『人』ではなく『有名な理由（美しいお寺）』です。",
    exp: "「be known for 〜」＝「be famous for 〜（〜で有名だ）」です。"
  },
  {
    id: "pv4_07",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be known as（〜として知られている）",
    question: "「彼は偉大な科学者として知られている。」の空欄は？\n[S]He[/S] is known [T]___[/T] a great scientist.",
    jp: "「〜という肩書き・立場で（イコールの関係）」を表します。",
    choices: ["as", "to", "for"],
    answer: "as",
    speak: "He is known as a great scientist.",
    hint: "「彼 ＝ 偉大な科学者」のように資格・肩書きを言うときは「〜として」の as です。",
    exp: "「be known as 〜（〜として知られている）」です。"
  },
  {
    id: "pv4_08",
    level: 4,
    topic: "材料の of vs 原料の from",
    ruleTag: "be made of（見た目そのまま）",
    question: "「この机は木で作られている。」の空欄は？\n[S]This desk[/S] is made [T]___[/T] wood.",
    jp: "机を見れば「木だ」とすぐわかる物理的な『材料』です。",
    choices: ["of", "from", "with"],
    answer: "of",
    speak: "This desk is made of wood.",
    hint: "見ればすぐ元の材料（木・紙・ガラスなど）がわかるときは「of」です。",
    exp: "超重要対比！ 見た目に元の素材が残っている材料（机←木）は「be made of」、姿形や性質が変わってしまう原料（ワイン←ぶどう／チーズ←牛乳／紙←木）は「be made from」を使います！"
  },
  {
    id: "pv4_09",
    level: 4,
    topic: "材料の of vs 原料の from",
    ruleTag: "be made from（姿が変わる原料）",
    question: "「チーズは牛乳から作られます。」の空欄は？\n[S]Cheese[/S] is made [T]___[/T] milk.",
    jp: "液体だった牛乳が固形のチーズに姿を変えています！",
    choices: ["from", "of", "in"],
    answer: "from",
    speak: "Cheese is made from milk.",
    hint: "元の姿（牛乳・ブドウ・大豆など）から化学変化・加工で別物に変わるときは「from」です。",
    exp: "チーズ（←牛乳）、バター（←牛乳）、ワイン（←ぶどう）、豆腐（←大豆）、紙（←木）のように性質・見た目が変わる原料は「be made from」を使います。"
  },
  {
    id: "pv4_10",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be pleased with（〜に満足・喜んでいる）",
    question: "「先生は私のテスト結果に満足している（喜んでいる）。」の空欄は？\n[S]My teacher[/S] is pleased [T]___[/T] my test score.",
    jp: "satisfied with / pleased with に共通する前置詞です。",
    choices: ["with", "by", "in"],
    answer: "with",
    speak: "My teacher is pleased with my test score.",
    hint: "「満足する・喜ぶ」系（be pleased / be satisfied）は「○○」を使います。",
    exp: "「be pleased with 〜（〜を喜んでいる・満足している）」「be satisfied with 〜（〜に満足している）」は with と仲良しです。"
  },
  {
    id: "pv4_11",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be crowded with（〜で混雑している）",
    question: "「その駅はたくさんの人で混雑していた。」の空欄は？\n[S]The station[/S] was crowded [T]___[/T] many people.",
    jp: "crowd（混雑させる）の受動態＋前置詞です。",
    choices: ["with", "at", "to"],
    answer: "with",
    speak: "The station was crowded with many people.",
    hint: "covered with / filled with と同じく「〜でいっぱい」系のイメージです！",
    exp: "「be crowded with 〜（〜で混雑している）」も with を使います。"
  },
  {
    id: "pv4_12",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be worried about（〜を心配している）",
    question: "「母は私の健康を心配している。」の空欄は？\n[S]My mother[/S] is worried [T]___[/T] my health.",
    jp: "「〜について」心配する、なので前置詞は？",
    choices: ["about", "with", "of"],
    answer: "about",
    speak: "My mother is worried about my health.",
    hint: "「〜について（○○）心配させられている＝心配している」です。",
    exp: "「be worried about 〜（〜を心配している）」は about を使います。"
  },
  {
    id: "pv4_13",
    level: 4,
    topic: "by 以外の前置詞",
    ruleTag: "be excited about（〜にワクワクしている）",
    question: "「私たちは修学旅行にワクワクしている。」の空欄は？\n[S]We[/S] are excited [T]___[/T] the school trip.",
    jp: "感情系（excited）＋ 前置詞です。",
    choices: ["about", "in", "by"],
    answer: "about",
    speak: "We are excited about the school trip.",
    hint: "旅行「について」ワクワクしている、という前置詞です。",
    exp: "「be excited about 〜（〜にワクワク・興奮している）」は about（または at）を使います。"
  },
  {
    id: "pv4_14",
    level: 4,
    topic: "感情を表す過去分詞 vs -ing",
    ruleTag: "人＝-ed／モノ＝-ing",
    question: "「その映画はおもしろかった（ワクワクさせるものだった）ので、私はワクワクした。」の正しい組み合わせは？\nThe movie was ___, so I was ___.",
    jp: "「主語がモノ」のときと「主語が人」のときで形が変わります！",
    choices: [
      "exciting / excited",
      "excited / exciting",
      "excited / excited"
    ],
    answer: "exciting / excited",
    speak: "The movie was exciting, so I was excited.",
    hint: "モノ（映画）は『ワクワクさせる側（-ing）』、人（私）は『ワクワクさせられる側（過去分詞 -ed）』です！",
    exp: "超重要ルール！\n・モノが主語＝人に感情を起こさせる側 → -ing（interesting / exciting / surprising）\n・人が主語＝感情を起こされる側 → 過去分詞（interested / excited / surprised）"
  },
  {
    id: "pv4_15",
    level: 4,
    topic: "感情を表す過去分詞 vs -ing",
    ruleTag: "interested vs interesting",
    question: "「私はその本が『とてもおもしろい』と思った。」に合う形容詞（分詞）は？\n[S]The book[/S] was very ___.",
    jp: "主語が「本（モノ）」です！",
    choices: ["interesting", "interested", "interest"],
    answer: "interesting",
    speak: "The book was very interesting.",
    hint: "「本」は興味を抱く側ではなく、人間に興味を起こさせる側です。",
    exp: "主語が The book（モノ）なので「interesting」を使います（interested にすると「その本が何かに興味を持っている」になり変です）。"
  },
  {
    id: "pv4_16",
    level: 4,
    topic: "第4文型（SVOO）の受動態",
    ruleTag: "人（me/I）を主語にする",
    question: "「He gave [S]me[/S] this watch.」で、「私（I）」を主語にして受動態にすると？",
    jp: "give（与える）の目的語「me」を主語にします。",
    choices: [
      "I was given this watch by him.",
      "I gave this watch by him.",
      "I was gave this watch by him."
    ],
    answer: "I was given this watch by him.",
    speak: "I was given this watch by him.",
    hint: "「私は彼によってこの腕時計を与えられた（＝もらった）」です。give の過去分詞は given！",
    exp: "第4文型（give ＋ 人 ＋ モノ）は目的語が2つあるため、人を主語にして「I was given this watch by him.（私は彼からこの時計をもらった）」にできます！"
  },
  {
    id: "pv4_17",
    level: 4,
    topic: "第4文型（SVOO）の受動態",
    ruleTag: "モノを主語にすると to が要る",
    question: "「He gave me [S]this watch[/S].」で、今度は「this watch」を主語にすると？\nThis watch was given ___ me by him.",
    jp: "「モノ」が主語のとき、後ろに残った「人（me）」の前に何が必要？",
    choices: ["to", "for", "by"],
    answer: "to",
    speak: "This watch was given to me by him.",
    hint: "give / teach / show / tell / send など「相手に向けて渡す」動詞はモノ主語のとき「○○ 人」にします。",
    exp: "「モノ」を主語にした第4文型の受動態では、人の前に前置詞を補います！ give / teach / show / tell / send は「to ＋ 人」です（This watch was given to me 〜）。"
  },
  {
    id: "pv4_18",
    level: 4,
    topic: "第4文型（SVOO）の受動態",
    ruleTag: "buy / make / cook（モノ主語で for）",
    question: "「My mother bought me [S]this bag[/S].」で、「this bag」を主語にすると？\nThis bag was bought ___ me by my mother.",
    jp: "buy（買ってあげる）・make（作ってあげる）のときは to ではなく…？",
    choices: ["for", "to", "with"],
    answer: "for",
    speak: "This bag was bought for me by my mother.",
    hint: "「私のために（○○ me）」買ってくれた、なので前置詞は？",
    exp: "buy / make / cook のような『誰かのためにしてあげる』動詞を受動態（モノ主語）にするときは「for ＋ 人」を使います！（※ちなみにこれらで「人」を主語にする受動態 I was bought 〜 は普通使わない点も高校で習います）"
  },
  {
    id: "pv4_19",
    level: 4,
    topic: "第4文型（SVOO）の受動態",
    ruleTag: "teach ＋ 人 ＋ 教科",
    question: "「Ms. Brown teaches us English.」で、「us（私たち＝We）」を主語にした受動態は？",
    jp: "「私たちはブラウン先生に英語を教わっている」を作ろう。",
    choices: [
      "We are taught English by Ms. Brown.",
      "We are taught to English by Ms. Brown.",
      "We taught English by Ms. Brown."
    ],
    answer: "We are taught English by Ms. Brown.",
    speak: "We are taught English by Ms. Brown.",
    hint: "人（We）が主語のときは、モノ（English）の前に to は要りません！",
    exp: "「人」が主語のときは「We are taught English by Ms. Brown.」とそのままモノを続けます（English を主語にするときだけ English is taught to us 〜 と to が入ります）。"
  },
  {
    id: "pv4_20",
    level: 4,
    topic: "第4文型（SVOO）の受動態",
    ruleTag: "show（見せる）＋ モノ主語",
    question: "「Ken showed Yumi the photo.」を「The photo」を主語にして受動態にすると？",
    jp: "show（相手に向かって見せる）なのでモノ主語のときの前置詞に注意！",
    choices: [
      "The photo was shown to Yumi by Ken.",
      "The photo was shown for Yumi by Ken.",
      "The photo was showed Yumi by Ken."
    ],
    answer: "The photo was shown to Yumi by Ken.",
    speak: "The photo was shown to Yumi by Ken.",
    hint: "show の過去分詞は shown、相手がいるので「to Yumi」にします。",
    exp: "「The photo was shown to Yumi by Ken.」が正解です。"
  },
  {
    id: "pv4_21",
    level: 4,
    topic: "第5文型（SVOC）の受動態（導入）",
    ruleTag: "call ＋ O ＋ C → be called C",
    question: "「Everyone calls him Ken.」を受動態にすると？\nHe is ___ by everyone.",
    jp: "「彼はみんなにケンと呼ばれている」を作ろう。",
    choices: [
      "called Ken",
      "called to Ken",
      "calling Ken"
    ],
    answer: "called Ken",
    speak: "He is called Ken by everyone.",
    hint: "呼ばれる名前（Ken）はそのまま後ろに続けます（to は不要）。",
    exp: "「He is called Ken (by everyone).」のように、call A B（AをBと呼ぶ）の受動態は「A is called B」となります。"
  },
  {
    id: "pv4_22",
    level: 4,
    topic: "前置詞の使い分け",
    ruleTag: "be disappointed with / at",
    question: "「彼は自分のテストの結果にがっかりした。」に合う表現は？\n[S]He[/S] was disappointed ___ his test result.",
    jp: "surprised と似たニュアンスで「〜にがっかりする」です。",
    choices: ["with / at", "by / of", "into / from"],
    answer: "with / at",
    speak: "He was disappointed with his test result.",
    hint: "「結果・物事」に対してがっかりするときは with または at を使います。",
    exp: "「be disappointed with / at 〜（〜にがっかりしている）」も by を使わない受動態表現です。"
  },
  {
    id: "pv4_23",
    level: 4,
    topic: "前置詞の使い分け",
    ruleTag: "be tired of（飽き飽き）vs from（疲れた）",
    question: "「私は毎日同じものを食べるのに飽き飽きしている。」を表すのはどっち？\n[S]I[/S] am tired ___ eating the same food every day.",
    jp: "「うんざり・飽きている」の意味になる前置詞です。",
    choices: ["of", "with", "by"],
    answer: "of",
    speak: "I am tired of eating the same food every day.",
    hint: "「〜に飽き飽きしている」は be tired ○○ です（肉体的に疲れたは be tired from）。",
    exp: "熟語の区別！ 「be tired of 〜（〜に飽きている・うんざり）」 vs 「be tired from 〜（〜で体が疲れている）」。"
  },
  {
    id: "pv4_24",
    level: 4,
    topic: "前置詞のまとめ",
    ruleTag: "前置詞クイズ",
    question: "「このリングは金（gold）でできています。」の空欄は？\n[S]This ring[/S] is made [T]___[/T] gold.",
    jp: "見た目で「金」だとわかる材料です！",
    choices: ["of", "from", "with"],
    answer: "of",
    speak: "This ring is made of gold.",
    hint: "金の色・素材そのままが残っているので…？",
    exp: "材料がそのまま残っているので「be made of gold」を使います。"
  },
  {
    id: "pv4_25",
    level: 4,
    topic: "前置詞のまとめ",
    ruleTag: "前置詞クイズ",
    question: "「日本酒はお米から作られます。」の空欄は？\n[S]Sake[/S] is made [T]___[/T] rice.",
    jp: "固体のお米が発酵して透明なお酒に姿を変えています！",
    choices: ["from", "of", "at"],
    answer: "from",
    speak: "Sake is made from rice.",
    hint: "見た目が元の米とは別のもの（液体のお酒）に変化しています。",
    exp: "元の原料から姿形・性質が変わるため「be made from rice」を使います。"
  },
  {
    id: "pv4_26",
    level: 4,
    topic: "誤文訂正",
    ruleTag: "by の誤用を見抜く",
    question: "次のうち、前置詞の使い方が【不自然（テストでバツになりやすい）】ものはどれ？",
    jp: "by 以外の前置詞を使うイディオムを思い出そう。",
    choices: [
      "I am interested by music.",
      "I am covered with mud.",
      "She was surprised at the news."
    ],
    answer: "I am interested by music.",
    fixedOrder: true,
    speak: "",
    hint: "「興味がある」で by を使ってしまっている文があります！",
    exp: "「興味がある」は「be interested in 〜」なので、by ではなく in を使います。"
  },
  {
    id: "pv4_27",
    level: 4,
    topic: "第4文型（SVOO）の語順",
    ruleTag: "tell ＋ 人 ＋ モノ",
    question: "「私たちは彼からそのニュースを聞かされた（教えられた）。」の自然な文は？",
    jp: "tell（伝える）の受動態で、人（We）を主語にします。",
    choices: [
      "We were told the news by him.",
      "We were told to the news by him.",
      "We told the news by him."
    ],
    answer: "We were told the news by him.",
    speak: "We were told the news by him.",
    hint: "人（We）が主語なので、the news の前に to は不要です。",
    exp: "「We were told the news by him.」が正解です。"
  },
  {
    id: "pv4_28",
    level: 4,
    topic: "by 以外の前置詞（複合）",
    ruleTag: "be injured / hurt / killed in",
    question: "「彼は先月の交通事故でケガをした（負傷させられた）。」の自然な形は？\n[S]He[/S] was injured [T]in[/T] a traffic accident last month.",
    jp: "事故「の中で」負傷した、という意味の前置詞 in との組み合わせです。",
    choices: [
      "was injured in",
      "injured by",
      "was injuring in"
    ],
    answer: "was injured in",
    speak: "He was injured in a traffic accident last month.",
    hint: "事故でケガをする＝「ケガをさせられる」なので受動態 was injured を使います。",
    exp: "「be injured in an accident（事故でケガをする）」のように、英語ではケガや事故の被害も受動態で表します。"
  },
  {
    id: "pv4_29",
    level: 4,
    topic: "第5文型（SVOC）の受動態",
    ruleTag: "keep / leave ＋ O ＋ 形容詞",
    question: "「ドアは開けたままにされていた。」を表す正しい文は？\n[S]The door[/S] was ___ open.",
    jp: "leave O open（Oを開けたままにする）や keep O open の受動態です。",
    choices: ["left", "leaving", "leave"],
    answer: "left",
    speak: "The door was left open.",
    hint: "leave（〜のままにしておく）の過去分詞は「left」です。",
    exp: "「The door was left open.（ドアが開けっ放しにされていた）」もよく使われる受動態です。"
  },
  {
    id: "pv4_30",
    level: 4,
    topic: "L4総チェック",
    ruleTag: "イディオムの前置詞まとめ",
    question: "次の受動態イディオムの組み合わせのうち、【すべて正しい】ものはどれ？",
    jp: "in / at / with / from の最終チェックです。",
    choices: [
      "be interested in / be surprised at / be covered with / be made from",
      "be interested at / be surprised in / be covered by / be made of",
      "be interested with / be surprised to / be covered in / be made by"
    ],
    answer: "be interested in / be surprised at / be covered with / be made from",
    fixedOrder: true,
    speak: "",
    hint: "interested「in」、surprised「at」、covered「with」のペアを確認しよう。",
    exp: "完璧です！ これらの『by を使わない受動態イディオム』は中学3年〜高校入試・高校英語すべてで超頻出なのでこのセットで完璧に覚えよう！"
  },

  // =========================================================================
  // Level 5: 総仕上げ＆高校準備（進行形×受動態・現在完了×受動態・群動詞）（30問）
  // =========================================================================
  {
    id: "pv5_01",
    level: 5,
    topic: "進行形 vs 受動態 vs 進行受動",
    ruleTag: "is making / is made / is being made",
    question: "「今まさに、新しい図書館が建てられている最中です。」を表す形は？\n[S]A new library[/S] ___ [T]right now[/T].",
    jp: "「進行形（be＋-ing）」と「受動態（be＋過去分詞）」の合体形です！",
    choices: [
      "is being built",
      "is building",
      "is built"
    ],
    answer: "is being built",
    speak: "A new library is being built right now.",
    hint: "is building だと「図書館が何かを建てている」になり、is built だと「今まさに進行中」感が出ません！",
    exp: "高校必須文法「現在進行形の受動態」＝『am / is / are ＋ being ＋ 過去分詞（今まさに〜されている最中）』です！"
  },
  {
    id: "pv5_02",
    level: 5,
    topic: "進行形 vs 受動態 vs 進行受動",
    ruleTag: "過去進行形の受動態",
    question: "「私が昨日そこを通ったとき、その橋は修理されている最中だった。」は？\n[S]The bridge[/S] ___ when I passed there yesterday.",
    jp: "過去の進行中の受動態（was / were ＋ being ＋ 過去分詞）です。",
    choices: [
      "was being repaired",
      "was repairing",
      "repaired"
    ],
    answer: "was being repaired",
    speak: "The bridge was being repaired when I passed there yesterday.",
    hint: "過去（was）＋ 進行（being）＋ 受動（repaired）を順番につなぎます。",
    exp: "「was / were ＋ being ＋ 過去分詞」で『（過去のある時点で）まさに〜されている最中だった』を表します。"
  },
  {
    id: "pv5_03",
    level: 5,
    topic: "進行形 vs 受動態 徹底見分け",
    ruleTag: "意味の違いを完璧に",
    question: "次の3つの文の「正しい意味」の並び順はどれ？\n① He is washing the car.\n② The car is washed every week.\n③ The car is being washed now.",
    jp: "形（-ing／過去分詞／being＋過去分詞）を見比べよう。",
    choices: [
      "①彼は車を洗っている／②車は毎週洗われる／③車は今洗われている最中だ",
      "①車は洗われている／②彼は車を洗っている／③彼は車を洗い終えた",
      "①②③すべて「車は洗われている」"
    ],
    answer: "①彼は車を洗っている／②車は毎週洗われる／③車は今洗われている最中だ",
    fixedOrder: true,
    speak: "",
    hint: "is ＋ -ing（能動進行）、is ＋ p.p.（一般受動）、is ＋ being ＋ p.p.（進行受動）です。",
    exp: "これで見分けは完璧！\n① be + -ing → 〜している\n② be + 過去分詞 → 〜される\n③ be + being + 過去分詞 → 今まさに〜されている最中だ"
  },
  {
    id: "pv5_04",
    level: 5,
    topic: "現在完了の受動態",
    ruleTag: "have / has been ＋ 過去分詞",
    question: "「その駅はすでに新しく建て替えられてしまった（今、新しい状態だ）。」の空欄は？\n[S]The station[/S] ___ [T]already[/T] rebuilt.",
    jp: "現在完了（has＋p.p.）＋ 受動態（be＋p.p.）の合体です！",
    choices: ["has / been", "is / been", "has / being"],
    answer: "has / been",
    speak: "The station has already been rebuilt.",
    hint: "「has ＋ already ＋ been（beの過去分詞）＋ rebuilt（過去分詞）」の順になります。",
    exp: "高校重要文法「現在完了の受動態」＝『have / has ＋ been ＋ 過去分詞（〜されてしまった／ずっと〜されている）』です！ already は has と been の間に挟みます。"
  },
  {
    id: "pv5_05",
    level: 5,
    topic: "現在完了の受動態",
    ruleTag: "まだ〜されていない",
    question: "「その問題は[T]まだ[/T]解決されていない。」を受動態＋現在完了で表すと？\n[S]The problem[/S] ___ solved [T]yet[/T].",
    jp: "not 〜 yet と受動態の合体です。",
    choices: [
      "hasn't been",
      "isn't been",
      "haven't been"
    ],
    answer: "hasn't been",
    speak: "The problem hasn't been solved yet.",
    hint: "The problem は単数なので hasn't、その後ろに been ＋ solved を続けます。",
    exp: "「hasn't been solved yet（まだ解決されていない）」となります。"
  },
  {
    id: "pv5_06",
    level: 5,
    topic: "現在完了の受動態",
    ruleTag: "今までずっと〜されている",
    question: "「この神社は何百年もの間、大切に守られてきた。」の空欄は？\n[S]This shrine[/S] ___ protected [T]for hundreds of years[/T].",
    jp: "継続を表す「for hundreds of years」と受動態の合体！",
    choices: [
      "has been",
      "is being",
      "was"
    ],
    answer: "has been",
    speak: "This shrine has been protected for hundreds of years.",
    hint: "何百年も前から今までずっと守られてきた、なので現在完了＋受動態です。",
    exp: "「has been protected for 〜（〜の間ずっと守られてきた）」は歴史紹介文などで超頻出です！"
  },
  {
    id: "pv5_07",
    level: 5,
    topic: "群動詞（句動詞）の受動態",
    ruleTag: "前置詞を落とさない！",
    question: "「Everyone laughed at him.」を受動態に書き換えると？",
    jp: "laugh at 〜（〜を笑う）を1つの動詞のように扱います。",
    choices: [
      "He was laughed at by everyone.",
      "He was laughed by everyone.",
      "He laughed at by everyone."
    ],
    answer: "He was laughed at by everyone.",
    speak: "He was laughed at by everyone.",
    hint: "at を消してしまうと「笑われた」になりません！ at の後ろに by everyone を続けます。",
    exp: "超重要ルール！「laugh at」は2語で1つの動詞セット。受動態にするときも「was laughed at by everyone」と、at を絶対に落とさず by の前に残します！"
  },
  {
    id: "pv5_08",
    level: 5,
    topic: "群動詞（句動詞）の受動態",
    ruleTag: "take care of（世話をする）",
    question: "「His aunt took care of the dog.」を受動態にすると？\n[S]The dog[/S] ___ by his aunt.",
    jp: "take care of（〜の世話をする）は3語で1つのセットです。",
    choices: [
      "was taken care of",
      "was taken care",
      "took care of"
    ],
    answer: "was taken care of",
    speak: "The dog was taken care of by his aunt.",
    hint: "care of の「of」を絶対に忘れないようにしよう！",
    exp: "「The dog was taken care of by his aunt.」のように、前置詞 of までしっかり残します（was taken good care of のように well を good にすることもあります）。"
  },
  {
    id: "pv5_09",
    level: 5,
    topic: "群動詞（句動詞）の受動態",
    ruleTag: "look up to（尊敬する）",
    question: "「多くの生徒がその先生を尊敬している。」を受動態にすると？\n[S]The teacher[/S] is ___ by many students.",
    jp: "look up to（〜を尊敬する）を1つのセットとして受動態にします。",
    choices: [
      "looked up to",
      "looked up",
      "looked"
    ],
    answer: "looked up to",
    speak: "The teacher is looked up to by many students.",
    hint: "up と to の両方を残した後ろに by many students を続けます。",
    exp: "「is looked up to by 〜」と前置詞 to までしっかり残します。"
  },
  {
    id: "pv5_10",
    level: 5,
    topic: "群動詞（句動詞）の受動態",
    ruleTag: "speak to（話しかける）",
    question: "「私は知らない人に話しかけられた。」を表す正しい英文は？",
    jp: "speak to 〜（〜に話しかける）の受動態です。",
    choices: [
      "I was spoken to by a stranger.",
      "I was spoken by a stranger.",
      "I spoke to by a stranger."
    ],
    answer: "I was spoken to by a stranger.",
    speak: "I was spoken to by a stranger.",
    hint: "speak「to」を残して「was spoken to by a stranger」にします。",
    exp: "「I was spoken to by a stranger.」が正解です。"
  },
  {
    id: "pv5_11",
    level: 5,
    topic: "知覚・使役動詞の受動態（高校）",
    ruleTag: "be made to ＋ 原形",
    question: "「My mother made me clean my room.（母は私に部屋を掃除させた）」を受動態にすると、消えていた何が登場する？\nI was made ___ my room by my mother.",
    jp: "使役動詞 make の受動態では、原形不定詞の前に to が復活します！",
    choices: ["to clean", "clean", "cleaning"],
    answer: "to clean",
    speak: "I was made to clean my room by my mother.",
    hint: "能動態では make O 原形（toなし）ですが、受動態にすると「to」が復活します！",
    exp: "高校英語の超頻出文法！「make ＋ 人 ＋ 動詞の原形（〜させる）」を受動態にすると、「be made to ＋ 動詞の原形（〜させられる）」と to が復活します！"
  },
  {
    id: "pv5_12",
    level: 5,
    topic: "知覚動詞の受動態（高校）",
    ruleTag: "be seen to ＋ 原形",
    question: "「彼は一人で走っていくのを見られた。」を表す高校文法の文は？\n[S]He[/S] was seen ___ away alone.",
    jp: "see ＋ 人 ＋ 原形 の受動態でも to が復活します。",
    choices: ["to run", "ran", "run"],
    answer: "to run",
    speak: "He was seen to run away alone.",
    hint: "see O 原形 の受動態は「be seen to ＋ 原形」または「be seen ＋ -ing」になります。",
    exp: "知覚動詞 see / hear も能動態の原形が受動態になると「was seen to run」と to が戻ります。"
  },
  {
    id: "pv5_13",
    level: 5,
    topic: "未来完了・助動詞完了の受動態",
    ruleTag: "must have been / should have been",
    question: "「その手紙は昨日届けられるべきだったのに（実際は届かなかった）。」のような後悔・非難の表現は？\nThe letter should ___ delivered yesterday.",
    jp: "should have ＋ 過去分詞 に受動態を合体させます。",
    choices: [
      "have been",
      "be",
      "had been"
    ],
    answer: "have been",
    speak: "The letter should have been delivered yesterday.",
    hint: "「〜すべきだった（should have p.p.）」＋「配達される（been delivered）」の合体です。",
    exp: "「should have been ＋ 過去分詞（〜されるべきだったのに）」は大学入試でもおなじみの表現です。"
  },
  {
    id: "pv5_14",
    level: 5,
    topic: "動作の受動態 vs 状態の受動態",
    ruleTag: "get ＋ 過去分詞（〜になる／される）",
    question: "「ケンは事故でケガをした（ケガをするという出来事が起きた）。」を会話表現でよく言う形は？\n[S]Ken[/S] ___ hurt in the accident.",
    jp: "be動詞の代わりに変化を表す動詞を使って受動態を会話調にします。",
    choices: ["got", "had", "made"],
    answer: "got",
    speak: "Ken got hurt in the accident.",
    hint: "get married（結婚する）、get lost（道に迷う）、get hurt（ケガをする）でおなじみの動詞です！",
    exp: "「get ＋ 過去分詞」は『〜という状態になる・〜される』という動作の変化を表す、会話でとてもよく使われる受動態です（get hurt / get lost / get married / get caught）。"
  },
  {
    id: "pv5_15",
    level: 5,
    topic: "不定詞の受動態（高校導入）",
    ruleTag: "to be ＋ 過去分詞",
    question: "「彼はみんなに好かれたがっている（好かれることを望んでいる）。」の空欄は？\n[S]He[/S] wants ___ liked by everyone.",
    jp: "want to 〜 の後ろに受動態「好かれる」を入れます！",
    choices: ["to be", "be", "being"],
    answer: "to be",
    speak: "He wants to be liked by everyone.",
    hint: "「to ＋ 原形 be ＋ 過去分詞」で『〜されること』という意味になります。",
    exp: "不定詞の受動態「to be ＋ 過去分詞」で「〜されること」になります。want to be liked（好かれたい）、need to be repaired（修理される必要がある）。"
  },
  {
    id: "pv5_16",
    level: 5,
    topic: "動名詞の受動態（高校導入）",
    ruleTag: "being ＋ 過去分詞",
    question: "「私は写真を撮られるのが好きではない。」の空欄は？\n[S]I[/S] don't like ___ my picture taken. / I don't like ___ photographed.",
    jp: "like ＋ 動名詞（〜されること）の形を作ろう（後半の空欄に入る2語は？）。\nI don't like ___.",
    choices: [
      "being photographed",
      "to photographed",
      "be photographed"
    ],
    answer: "being photographed",
    speak: "I don't like being photographed.",
    hint: "「〜すること（being）」＋「写真を撮られる（photographed）」の合体です！",
    exp: "動名詞の受動態「being ＋ 過去分詞」で『〜されること』を表します（I hate being laughed at.＝笑われるのが嫌いだ）。"
  },
  {
    id: "pv5_17",
    level: 5,
    topic: "受動態にできない動詞（罠）",
    ruleTag: "自動詞や所有の have は受動態不可",
    question: "次のうち、英語として【不自然（受動態にできない）】文はどれ？",
    jp: "自動詞（目的語を取らない動詞）や状態所有の have は受動態にできません！",
    choices: [
      "A nice car is had by him.",
      "A nice car was bought by him.",
      "A nice car is driven by him."
    ],
    answer: "A nice car is had by him.",
    fixedOrder: true,
    speak: "",
    hint: "所有の「have（持っている）」は原則受動態にできません！",
    exp: "超重要！「He has a nice car.（所有）」や「It happened yesterday.（自動詞 happen）」などは受動態にできません（× A nice car is had by him.）。"
  },
  {
    id: "pv5_18",
    level: 5,
    topic: "受動態の無生物主語（It is said that ...）",
    ruleTag: "〜と言われている",
    question: "「彼は天才だと言われている。」を表す高校重要構文は？\n___ that he is a genius.",
    jp: "形式主語 It を使った受動態構文です。",
    choices: [
      "It is said",
      "He is said",
      "It says"
    ],
    answer: "It is said",
    speak: "It is said that he is a genius.",
    hint: "「It is said that ＋ 文」＝「〜と言われている」という決まり文句です。",
    exp: "「It is said that 〜（〜と言われている）」「It is believed that 〜（〜と信じられている）」は長文読解で毎回登場する重要構文です！"
  },
  {
    id: "pv5_19",
    level: 5,
    topic: "進行形×受動態 確認",
    ruleTag: "今作られている最中",
    question: "「今、私たちの夕食が作られているところだ。」を正しく表すのは？",
    jp: "主語が Our dinner（モノ）＋ 今作られている最中です。",
    choices: [
      "Our dinner is being cooked now.",
      "Our dinner is cooking now.",
      "Our dinner has cooked now."
    ],
    answer: "Our dinner is being cooked now.",
    speak: "Our dinner is being cooked now.",
    hint: "夕食が自分で料理するのではなく「作られている最中」です。",
    exp: "「Our dinner is being cooked now.」が正しい現在進行形の受動態です。"
  },
  {
    id: "pv5_20",
    level: 5,
    topic: "現在完了×受動態 確認",
    ruleTag: "Have you ever been + p.p.?",
    question: "「あなたはこれまでに外国でインタビューされたことがありますか？」の空欄は？\nHave you ever ___ interviewed abroad?",
    jp: "経験の現在完了 ＋ 受動態（インタビューされる）です。",
    choices: ["been", "being", "be"],
    answer: "been",
    speak: "Have you ever been interviewed abroad?",
    hint: "Have you ever ＋ be動詞の過去分詞（？）＋ 過去分詞 です。",
    exp: "「Have you ever been ＋ 過去分詞 ...?（これまでに〜されたことがありますか？）」もよく使います！"
  },
  {
    id: "pv5_21",
    level: 5,
    topic: "by 以外の前置詞（総合）",
    ruleTag: "be satisfied with",
    question: "「彼女はその結果に満足している。」の空欄は？\n[S]She[/S] is satisfied [T]___[/T] the result.",
    jp: "pleased with の仲間です。",
    choices: ["with", "by", "to"],
    answer: "with",
    speak: "She is satisfied with the result.",
    hint: "「満足している」は with を使います。",
    exp: "「be satisfied with 〜（〜に満足している）」です。"
  },
  {
    id: "pv5_22",
    level: 5,
    topic: "分詞の形容詞的用法との区別",
    ruleTag: "壊れた窓 vs 割られた",
    question: "「私たちは割れた窓を修理した。」の「割れた（broken）」の品詞的な働きは？\nWe fixed the [T]broken[/T] window.",
    jp: "be動詞がなく、名詞 window の前にくっついています。",
    choices: [
      "名詞（window）を修飾する過去分詞（「割られた・割れた〜」）",
      "過去形の動詞（「割った」）",
      "受動態の文そのもの"
    ],
    answer: "名詞（window）を修飾する過去分詞（「割られた・割れた〜」）",
    fixedOrder: true,
    speak: "We fixed the broken window.",
    hint: "受動態から進んだ「分詞の名詞修飾」です！",
    exp: "過去分詞1語が名詞の前に置かれると「〜された（名詞）」と修飾します（broken window＝割られた窓、fallen leaves＝落ち葉、spoken English＝話し言葉の英語）。"
  },
  {
    id: "pv5_23",
    level: 5,
    topic: "分詞の後置修飾との接続",
    ruleTag: "「〜によって書かれた本」",
    question: "「夏目漱石によって書かれたその本」を表す表現は？\nThe book ___ by Soseki Natsume",
    jp: "「書かれた（受動の意味）」で2語以上のカタマリを後ろからかけます。",
    choices: [
      "written",
      "writing",
      "wrote"
    ],
    answer: "written",
    speak: "The book written by Soseki Natsume is famous.",
    hint: "本は「書かれた側」なので過去分詞（written）を使います。",
    exp: "「The book written by Soseki 〜（漱石によって書かれた本）」のように、受動態の「過去分詞＋by〜」のカタマリをそのまま名詞の後ろに置いて修飾できます！"
  },
  {
    id: "pv5_24",
    level: 5,
    topic: "群動詞の受動態（応用）",
    ruleTag: "put off（延期する）",
    question: "「悪天候のため、試合は来週に延期された。」（put off の受動態）\nThe game was ___ until next week because of bad weather.",
    jp: "put - put - put（A-A-A型）＋ 副詞 off を落とさずに受動態にします。",
    choices: [
      "put off",
      "putted off",
      "put"
    ],
    answer: "put off",
    speak: "The game was put off until next week because of bad weather.",
    hint: "put の過去分詞は put のままで、off を必ず残します。",
    exp: "「be put off（延期される）」です（put off ＝ postpone）。"
  },
  {
    id: "pv5_25",
    level: 5,
    topic: "誤文訂正（総合）",
    ruleTag: "前置詞落とし発見",
    question: "次のうち、文法的に【誤りがある】文はどれ？",
    jp: "群動詞の受動態や時制のルールを点検しよう。",
    choices: [
      "The sick dog was taken care by Ken.",
      "The sick dog was taken care of by Ken.",
      "The sick dog is being taken care of by Ken."
    ],
    answer: "The sick dog was taken care by Ken.",
    fixedOrder: true,
    speak: "",
    hint: "take care 「of」が抜け落ちている文があります！",
    exp: "take care of の「of」は絶対に省略できません！「was taken care of by Ken」が正解です。"
  },
  {
    id: "pv5_26",
    level: 5,
    topic: "誤文訂正（総合）",
    ruleTag: "進行受動 vs 能動進行",
    question: "次のうち、文法的に【不自然（意味がおかしい）】な文はどれ？",
    jp: "モノが主語のとき、進行形にするか進行受動にするか考えよう。",
    choices: [
      "My bicycle is repairing at the shop now.",
      "My bicycle is being repaired at the shop now.",
      "A mechanic is repairing my bicycle now."
    ],
    answer: "My bicycle is repairing at the shop now.",
    fixedOrder: true,
    speak: "",
    hint: "「私の自転車が何かを修理している」になってしまっている文があります！",
    exp: "自転車は『修理される側』なので「My bicycle is being repaired 〜」にする必要があります。"
  },
  {
    id: "pv5_27",
    level: 5,
    topic: "使い分け：4時制×能動受動",
    ruleTag: "「〜された」vs「〜されている最中」vs「〜されてしまった」",
    question: "「このアプリはすでに100万人以上にダウンロードされた（完了・結果）。」に最も合うのは？\nThis app ___ already ___ downloaded by over a million people.",
    jp: "already があるので現在完了の受動態です。",
    choices: [
      "has / been",
      "is / being",
      "was / being"
    ],
    answer: "has / been",
    speak: "This app has already been downloaded by over a million people.",
    hint: "already があるので「has already been downloaded」にします。",
    exp: "「has already been downloaded（すでにダウンロードされてしまった／達成された）」となります。"
  },
  {
    id: "pv5_28",
    level: 5,
    topic: "書き換え：時制総合",
    ruleTag: "現在完了の受動書き換え",
    question: "「Someone has cleaned the room.」を受動態にすると？",
    jp: "by someone は省略してOK、has cleaned の形に注意！",
    choices: [
      "The room has been cleaned.",
      "The room is been cleaned.",
      "The room was being cleaned."
    ],
    answer: "The room has been cleaned.",
    speak: "The room has been cleaned.",
    hint: "元の文が現在完了（has cleaned）なので、受動態も現在完了（has been cleaned）にします。",
    exp: "「The room has been cleaned.」が正解です。"
  },
  {
    id: "pv5_29",
    level: 5,
    topic: "意味の聞き取り（高校）",
    ruleTag: "使役動詞の受動態",
    question: "「I was made to wait for an hour.」の正しい意味は？",
    jp: "be made to ＋ 原形 の意味を取ろう。",
    choices: [
      "私は1時間待たされた。",
      "私は1時間待つことを作った。",
      "私は誰かを1時間待たせた。"
    ],
    answer: "私は1時間待たされた。",
    fixedOrder: true,
    speak: "I was made to wait for an hour.",
    hint: "make 人 原形（〜させる）の受動態なので「〜させられた」です。",
    exp: "「was made to wait（待たされた）」という意味になります。"
  },
  {
    id: "pv5_30",
    level: 5,
    topic: "L5総まとめ",
    ruleTag: "受動態マスター",
    question: "受動態（be ＋ 過去分詞）の重要ポイントまとめとして【すべて正しい】ものはどれ？",
    jp: "Level 1〜5の集大成を確認しよう！",
    choices: [
      "基本は be＋p.p.／by以外の前置詞(interested in等)／進行受動は be being p.p.／群動詞の前置詞は残す",
      "現在完了の受動態は has being ＋ 過去分詞、進行形の受動態は is been ＋ 過去分詞",
      "laugh at のような熟語を受動態にするときは at を消して by に変える"
    ],
    answer: "基本は be＋p.p.／by以外の前置詞(interested in等)／進行受動は be being p.p.／群動詞の前置詞は残す",
    fixedOrder: true,
    speak: "",
    hint: "being（進行）と been（完了）の区別、群動詞の扱いを確認しよう！",
    exp: "完璧です！ 基本の be＋過去分詞から、イディオム・第4文型・進行形×受動・現在完了×受動・群動詞まで、高校英語にもそのままつながる知識がすべて揃いました！"
  }
];

