// 英検準2級＋（準2級プラス）長文読解練習 全20問（6パッセージ・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "rp2p_p01",
      genre: "Eメール・手紙",
      title: "High School Career Shadowing Program",
      body: [
        "Dear Second-Year Students,",
        "We are pleased to announce this winter's Three-Day Workplace Shadowing Program, scheduled for December 15 through 17. Unlike part-time jobs, career shadowing allows you to observe professionals up close—from hospital nurses and city civil engineers to bakery owners and veterinary assistants—during their actual workdays.",
        "This year, twenty-four local organizations have agreed to host up to three students each. Because popular placements such as the animal clinic and the prefectural museum fill up rapidly, students should list their top three choices on the online form by November 20.",
        "Please note that a brief 300-character reflection paragraph on why you want to observe your first-choice field is required as part of your application. Selected participants will attend a mandatory etiquette seminar on December 4.",
        "Career Guidance Office"
      ],
      ja: [
        "2年生のみなさんへ",
        "12月15日〜17日に予定されている、今冬の「3日間職場体験（シャドウイング）プログラム」についてご案内します。アルバイトとは異なり、キャリア・シャドウイングでは、病院の看護師や市の土木技術者からパン屋の店主や動物病院の助手まで、実際の勤務中にプロの仕事を間近で観察できます。",
        "今年は地元の24の団体が、それぞれ最大3名までの生徒を受け入れることに同意してくださいました。動物病院や県立博物館など人気の受入先はすぐに埋まるため、11月20日までにオンラインフォームで第3希望まで記入してください。",
        "なお、応募の一部として、第1希望の分野を見学したい理由を300字程度でまとめた短い志望動機が必要です。選ばれた参加者は12月4日の必須マナー講座に出席していただきます。",
        "進路指導室"
      ],
      questions: [
        {
          q: "How is workplace shadowing described as different from a part-time job?",
          choices: [
            "Students observe professionals during their real workdays.",
            "Students earn higher hourly wages after school.",
            "Participants work alone without any staff supervision.",
            "Students stay at the same company for three months."
          ],
          answerIdx: 0,
          clue: "career shadowing allows you to observe professionals up close—from hospital nurses and city civil engineers to bakery owners and veterinary assistants—during their actual workdays.",
          exp: "実際の勤務中にプロの仕事を間近で観察できる（observe professionals up close）点がアルバイトとの違いです。"
        },
        {
          q: "Why are students asked to list three choices on the online form?",
          choices: [
            "Because popular workplaces can fill up quickly.",
            "Because every student must visit three workplaces.",
            "Because only three local organizations joined this year.",
            "Because students can change workplaces every afternoon."
          ],
          answerIdx: 0,
          clue: "Because popular placements such as the animal clinic and the prefectural museum fill up rapidly, students should list their top three choices",
          exp: "人気の受入先はすぐ定員に達するため（fill up rapidly）第3希望まで書くよう求めています。"
        },
        {
          q: "What must students include with their application by November 20?",
          choices: [
            "A short paragraph explaining why they chose their first field.",
            "A signed certificate from last summer's seminar.",
            "A letter written by a hospital nurse or vet.",
            "A payment receipt for December transportation."
          ],
          answerIdx: 0,
          clue: "a brief 300-character reflection paragraph on why you want to observe your first-choice field is required as part of your application.",
          exp: "第1希望の分野を観察したい理由の短い文章（brief 300-character reflection paragraph）の提出が必要です。"
        }
      ]
    },
    {
      id: "rp2p_p02",
      genre: "説明文・記事",
      title: "Screen Reading vs. Paper Reading",
      body: [
        "Over the past decade, digital tablets and smartphones have transformed how teenagers read. Carrying hundreds of textbook chapters on a single lightweight screen is undeniably convenient, and built-in dictionaries let readers look up unfamiliar words within seconds.",
        "Yet educational researchers continue to examine whether reading on paper offers distinct mental benefits. Several university studies asked students to read identical short articles either on paper or on a tablet and then answer detailed comprehension questions. While both groups scored similarly on simple factual questions, the paper readers often performed slightly better when recalling the order of events or subtle arguments.",
        "Researchers suggest that physical pages give our brains spatial landmarks—such as remembering that a key point appeared at the top left of a printed page. Rather than abandoning screens, many educators recommend using digital devices for quick reference and printed pages when deep focus is needed."
      ],
      ja: [
        "この10年間で、デジタルタブレットとスマートフォンは10代の読書のあり方を一変させました。1台の軽量な画面に何百もの教科書の章を持ち運べるのは間違いなく便利で、内蔵辞書により知らない単語も数秒で調べられます。",
        "それでも教育研究者たちは、紙で読むことに特有の知的利点があるかどうかを調べ続けています。いくつかの大学の研究では、生徒たちに同じ短い記事を紙またはタブレットで読ませ、その後詳しい理解度テストを行いました。単純な事実確認問題では両グループの得点は似ていましたが、出来事の順番や繊細な主張を思い出す点では、紙で読んだ人の方がやや良い成績を収めることが多い結果となりました。",
        "研究者たちは、物理的なページが脳に「重要な点が印刷ページの左上にあった」といった空間的な目印を与えるからだと考えています。画面をやめるのではなく、素早い検索にはデジタル機器を使い、深い集中が必要なときには印刷ページを使うことを勧める教育者が多くいます。"
      ],
      questions: [
        {
          q: "In university studies, where did paper readers often score slightly better?",
          choices: [
            "When remembering event order and subtle arguments.",
            "When looking up unfamiliar words in a dictionary.",
            "When answering simple factual questions quickly.",
            "When reading hundreds of chapters at the same time."
          ],
          answerIdx: 0,
          clue: "the paper readers often performed slightly better when recalling the order of events or subtle arguments.",
          exp: "出来事の順序や繊細な議論（the order of events or subtle arguments）を思い出す問題で紙の読者がわずかに上回りました。"
        },
        {
          q: "According to researchers, why might printed pages help memory?",
          choices: [
            "They provide spatial clues like where text sits on a page.",
            "They always use larger fonts than digital tablets.",
            "They prevent readers from skipping difficult paragraphs.",
            "They encourage students to read twice as fast."
          ],
          answerIdx: 0,
          clue: "physical pages give our brains spatial landmarks—such as remembering that a key point appeared at the top left of a printed page.",
          exp: "ページの左上などの空間的手がかり（spatial landmarks）を脳に与えるからと説明されています。"
        },
        {
          q: "What do many educators recommend at the end of the passage?",
          choices: [
            "Using screens for quick checks and paper for deep focus.",
            "Replacing all paper textbooks with smartphones.",
            "Removing built-in dictionaries from school tablets.",
            "Reading only short articles on weekend afternoons."
          ],
          answerIdx: 0,
          clue: "many educators recommend using digital devices for quick reference and printed pages when deep focus is needed.",
          exp: "手早い調べ物にはデジタル、深い集中には印刷物と使い分けることを勧めています。"
        }
      ]
    },
    {
      id: "rp2p_p03",
      genre: "掲示・案内・広告",
      title: "Midori City Night Sky Reserve Rules",
      body: [
        "Notice to Visitors: Preserving Our Dark Skies",
        "Midori Valley was recently certified as a Dark Sky Reserve because its low level of artificial light makes the Milky Way clearly visible even without a telescope. To protect nocturnal wildlife and maintain clear stargazing conditions, visitors are asked to follow three guidelines:",
        "1. Shielded Flashlights Only: Please cover white flashlights with red cellophane (available free at the Visitor Cabin) so your eyes stay adjusted to darkness and local owls are not startled.",
        "2. Zero-Idle Parking: Turn off car headlights and engines immediately upon entering the Lookout Lot after 6:00 p.m.",
        "3. Pack Out Everything: No trash bins are placed along the ridge trail to avoid attracting wild animals. Please carry all wrappers and bottles home."
      ],
      ja: [
        "来訪者へのお知らせ：暗い夜空を守るために",
        "みどり渓谷は人工光が少なく望遠鏡なしでも天の川がくっきり見えるため、最近「星空保護区」に認定されました。夜行性の野生動物を守り、澄んだ星空観賞環境を保つため、以下の3つの指針をお守りください。",
        "1. 遮光ライトのみ使用：目が暗さに慣れた状態を保ち、地元のフクロウを驚かせないよう、白い懐中電灯は赤いセロハン（ビジター小屋で無料配布）で覆ってください。",
        "2. アイドリング禁止駐車：午後6時以降、展望駐車場に入ったら直ちに車のヘッドライトとエンジンを消してください。",
        "3. ごみはすべて持ち帰り：野生動物を引き寄せないよう尾根道にごみ箱は設置していません。包み紙やボトルはすべて持ち帰ってください。"
      ],
      questions: [
        {
          q: "Why was Midori Valley certified as a Dark Sky Reserve?",
          choices: [
            "Because there is very little artificial light there.",
            "Because the Visitor Cabin lends out free telescopes.",
            "Because owls only live along the ridge trail.",
            "Because cars are banned from the valley all day."
          ],
          answerIdx: 0,
          clue: "Midori Valley was recently certified as a Dark Sky Reserve because its low level of artificial light makes the Milky Way clearly visible",
          exp: "人工光が少ない（low level of artificial light）ことが認定理由です。"
        },
        {
          q: "Why should visitors put red cellophane over white flashlights?",
          choices: [
            "To help their eyes stay adjusted and avoid scaring owls.",
            "To make the Milky Way brighter on smartphone photos.",
            "To guide cars safely out of the Lookout Lot.",
            "To signal volunteers at the Visitor Cabin."
          ],
          answerIdx: 0,
          clue: "so your eyes stay adjusted to darkness and local owls are not startled.",
          exp: "目を暗闇に慣れたまま保ち、地元のフクロウを驚かせない（not startled）ためです。"
        },
        {
          q: "Why are there no trash bins along the ridge trail?",
          choices: [
            "So wild animals will not be attracted to the trail.",
            "Because trash trucks cannot climb the valley road.",
            "Because visitors are not allowed to bring bottles.",
            "To save money for building more lookout lots."
          ],
          answerIdx: 0,
          clue: "No trash bins are placed along the ridge trail to avoid attracting wild animals.",
          exp: "野生動物を引き寄せないようにするため（to avoid attracting wild animals）です。"
        }
      ]
    },
    {
      id: "rp2p_p04",
      genre: "物語・体験談",
      title: "The Unused Language Exchange Corner",
      body: [
        "When Rina joined the English club in her second year of high school, she noticed an international exchange corner near the school library that almost nobody used. Although colorful maps and travel guides were displayed there, students rarely stopped by because they were shy about speaking English.",
        "Wanting to change that, Rina teamed up with two exchange students from Thailand and Canada to launch a casual \"10-Minute Chat Table\" every Tuesday at lunch. Instead of strict grammar exercises, they placed simple prompt cards on the table—questions like \"What snack from your childhood do you miss?\" or \"Which local festival would you recommend?\"",
        "During the first week, only four students sat down. Yet word spread quickly that nobody laughed at pronunciation mistakes. By the end of the term, over thirty students crowded around the table each Tuesday, switching naturally between English phrases, gestures, and laughter."
      ],
      ja: [
        "リナが高校2年で英語部に入ったとき、学校図書館の近くにほとんど誰も使っていない国際交流コーナーがあることに気づきました。カラフルな地図や旅行ガイドが飾られてはいたものの、英語を話すのを恥ずかしがって生徒が立ち寄ることはめったにありませんでした。",
        "それを変えたいと思ったリナは、タイとカナダからの2人の留学生と協力し、毎週火曜日の昼休みに気軽な「10分間おしゃべりテーブル」を立ち上げました。厳しい文法練習の代わりに、「子どもの頃のおやつで懐かしいものは？」「おすすめのお祭りは？」といったシンプルな会話カードを表に置きました。",
        "最初の週は4人しか座りませんでした。しかし発音ミスを誰も笑わないという噂がすぐ広まりました。学期末までには毎週火曜日に30人以上の生徒がテーブルを囲み、英語のフレーズやジェスチャー、笑い声を自然に交えながら話すようになりました。"
      ],
      questions: [
        {
          q: "Why did few students stop by the exchange corner at first?",
          choices: [
            "They felt shy about speaking English.",
            "The library was closed during lunch break.",
            "The travel guides were too old to read.",
            "Only third-year students were allowed inside."
          ],
          answerIdx: 0,
          clue: "students rarely stopped by because they were shy about speaking English.",
          exp: "英語を話すことに気恥ずかしさを感じていた（shy about speaking English）ためです。"
        },
        {
          q: "What did Rina and the exchange students put on the lunch table?",
          choices: [
            "Simple question cards to start casual chats.",
            "Strict grammar worksheets for exam preparation.",
            "Dictionaries and pronunciation tests.",
            "Menus for snacks from Thailand and Canada."
          ],
          answerIdx: 0,
          clue: "Instead of strict grammar exercises, they placed simple prompt cards on the table—questions like",
          exp: "厳格な文法問題ではなく、会話を促すシンプルな質問カード（simple prompt cards）を置きました。"
        },
        {
          q: "Why did the number of participating students grow by the end of the term?",
          choices: [
            "Students heard nobody laughed at pronunciation mistakes.",
            "Teachers gave extra points for attending on Tuesdays.",
            "Everyone received free travel guides at the door.",
            "The English club canceled all other afternoon activities."
          ],
          answerIdx: 0,
          clue: "Yet word spread quickly that nobody laughed at pronunciation mistakes.",
          exp: "発音の間違いを誰も笑わないという評判（word spread quickly that nobody laughed at pronunciation mistakes）が広がったからです。"
        }
      ]
    },
    {
      id: "rp2p_p05",
      genre: "説明文・記事",
      title: "How Pocket Forests Help Neighborhoods",
      body: [
        "Most city planners think large parks require huge empty land, which is scarce in crowded neighborhoods. Yet an approach developed by Japanese botanist Akira Miyawaki shows that even a plot the size of two parking spaces can become a thriving \"pocket forest.\"",
        "Instead of planting a single type of decorative tree far apart, volunteers first enrich the soil with natural compost and then plant dozens of native tree and shrub species very close together. Because the young trees compete gently for sunlight, they grow up to ten times faster than trees in conventional city parks.",
        "Within just three years, a pocket forest becomes dense enough to create cool shade, absorb heavy rainwater like a sponge, and shelter songbirds and butterflies. Today, schools and local governments across Japan and Europe are transforming unused corners into tiny self-sustaining woods."
      ],
      ja: [
        "ほとんどの都市計画家は、大きな公園には広大な空き地が必要だと考えていますが、過密な市街地ではそうした土地は不足しています。しかし日本の植物学者・宮脇昭氏が開発した手法は、駐車場2台分ほどの区画でも生き生きとした「ポケットフォレスト（小さな森）」にできることを示しています。",
        "観賞用の1種類の木を間隔を空けて植える代わりに、ボランティアはまず自然な堆肥で土壌を豊かにし、その土地本来の在来種の木や低木を何十種類も非常に密接して植えます。若木たちが日光を求めて穏やかに競い合うため、従来の都市公園の木と比べて最大10倍の速さで成長します。",
        "わずか3年のうちにポケットフォレストは十分な密度になり、涼しい木陰を作り、スポンジのように大雨を吸収し、野鳥やチョウのすみかとなります。今日、日本やヨーロッパ中の学校や自治体が、使われていない一角を自立した小さな森へと変えています。"
      ],
      questions: [
        {
          q: "How large a space is needed to plant a pocket forest?",
          choices: [
            "Even a small area like two parking spaces.",
            "At least the size of a full soccer stadium.",
            "An entire mountain valley outside a city.",
            "A wide field next to a highway."
          ],
          answerIdx: 0,
          clue: "even a plot the size of two parking spaces can become a thriving \"pocket forest.\"",
          exp: "駐車場2台分ほど（the size of two parking spaces）の広さでも作れると書かれています。"
        },
        {
          q: "Why do trees in a pocket forest grow much faster than usual?",
          choices: [
            "Many native species are planted closely and compete for sunlight.",
            "Volunteers water them with chemical fertilizers every hour.",
            "Only one fast-growing foreign tree type is selected.",
            "They are grown indoors under warm lights first."
          ],
          answerIdx: 0,
          clue: "plant dozens of native tree and shrub species very close together. Because the young trees compete gently for sunlight, they grow up to ten times faster",
          exp: "多くの在来種を密に植えて光を求めて競い合うため速く育ちます。"
        },
        {
          q: "What happens when a pocket forest becomes dense after about three years?",
          choices: [
            "It provides shade, absorbs rainwater, and shelters wildlife.",
            "It stops needing sunlight and loses all its shrubs.",
            "Planners cut down half the trees for parking spaces.",
            "Volunteers must replace the soil with new compost."
          ],
          answerIdx: 0,
          clue: "Within just three years, a pocket forest becomes dense enough to create cool shade, absorb heavy rainwater like a sponge, and shelter songbirds and butterflies.",
          exp: "木陰を作り、雨水を吸収し、野鳥やチョウを保護する（shelters wildlife）効果があります。"
        },
        {
          q: "Who is adopting this idea today according to the passage?",
          choices: [
            "Schools and local governments in Japan and Europe.",
            "Only university botany labs in South America.",
            "Large shopping malls replacing parking lots with stores.",
            "Private farmers growing fruit trees for export."
          ],
          answerIdx: 0,
          clue: "Today, schools and local governments across Japan and Europe are transforming unused corners into tiny self-sustaining woods.",
          exp: "日本とヨーロッパの学校や自治体（schools and local governments）が取り入れています。"
        }
      ]
    },
    {
      id: "rp2p_p06",
      genre: "説明文・記事",
      title: "Why Eating Together Matters",
      body: [
        "With packed school schedules, evening cram classes, and late work shifts, eating dinner together as a family or with friends has become harder to coordinate. More people now eat quick solo meals while scrolling through news feeds or watching videos.",
        "However, sociologists and nutritionists point out that shared meals offer benefits far beyond conversation. Studies show that teenagers who regularly dine with family or friends tend to eat slower, enjoy a wider variety of vegetables, and report lower daily stress levels. Talking between bites naturally gives the stomach time to signal fullness, helping prevent overeating.",
        "Even when weekdays are busy, experts say sharing just two or three unhurried meals a week—with phones tucked out of sight—can strengthen trust and make everyday food taste noticeably better."
      ],
      ja: [
        "ぎっしり詰まった学校行事、夜の塾、遅い勤務シフトのため、家族や友人と一緒に夕食をとる調整は以前より難しくなっています。今ではニュースフィードをスクロールしたり動画を見たりしながら素早く一人で食事を済ませる人が増えています。",
        "しかし社会学者や栄養学者は、食事を共にすることには会話以上の大きな利点があると指摘します。研究によると、定期的に家族や友人と食事をする10代は、ゆっくり食べ、より多様な野菜を楽しみ、日々のストレス水準も低いと報告する傾向があります。一口ごとの合間に話すことで胃が満腹を知らせる時間が自然と生まれ、食べ過ぎを防ぐのにも役立ちます。",
        "平日が忙しくても、スマホを見えない場所にしまい、週に2〜3回でも急がない食事を共にすることで信頼関係が強まり、毎日の食事がぐっとおいしく感じられると専門家は言います。"
      ],
      questions: [
        {
          q: "Why has eating together become harder in recent years?",
          choices: [
            "Because people have busy schedules, cram classes, and late shifts.",
            "Because restaurants stopped offering large family tables.",
            "Because supermarkets mostly sell solo snack boxes.",
            "Because teenagers dislike talking during dinner."
          ],
          answerIdx: 0,
          clue: "With packed school schedules, evening cram classes, and late work shifts, eating dinner together as a family or with friends has become harder to coordinate.",
          exp: "過密な予定や塾、遅い勤務時間（packed school schedules, evening cram classes, and late work shifts）が原因です。"
        },
        {
          q: "How can talking between bites help physical health?",
          choices: [
            "It gives the stomach time to notice fullness and prevents overeating.",
            "It makes people finish dinner in half the usual time.",
            "It helps the body digest sweet desserts faster.",
            "It allows people to eat while watching videos."
          ],
          answerIdx: 0,
          clue: "Talking between bites naturally gives the stomach time to signal fullness, helping prevent overeating.",
          exp: "会話によって満腹信号を出す時間が生まれ、食べ過ぎを防ぎます。"
        },
        {
          q: "What else do shared meals tend to encourage among teenagers?",
          choices: [
            "Eating more varied vegetables and feeling less stress.",
            "Cooking elaborate meals every single morning.",
            "Checking news feeds more carefully at dinner.",
            "Skipping breakfast before busy school days."
          ],
          answerIdx: 0,
          clue: "teenagers who regularly dine with family or friends tend to eat slower, enjoy a wider variety of vegetables, and report lower daily stress levels.",
          exp: "多様な野菜を楽しみ、日々のストレスが下がる傾向があります。"
        },
        {
          q: "What practical advice do experts give for busy households?",
          choices: [
            "Share even two or three unhurried meals a week without phones.",
            "Eat breakfast together at five o'clock every morning.",
            "Turn off the television only on national holidays.",
            "Stop attending evening cram classes during exams."
          ],
          answerIdx: 0,
          clue: "sharing just two or three unhurried meals a week—with phones tucked out of sight—can strengthen trust",
          exp: "スマホを見えないところに置いて、週に2〜3回でもゆったり食事を共にするよう勧めています。"
        }
      ]
    }
  ];

  window.EIKEN_R_PRE2PLUS = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_PRE2PLUS.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "pre2plus",
        genre: p.genre,
        title: p.title,
        body: p.body,
        passageJa: p.ja,
        question: item.q,
        choices: item.choices,
        answer: item.choices[item.answerIdx],
        clue: item.clue,
        exp: item.exp
      });
    });
  });
})();
