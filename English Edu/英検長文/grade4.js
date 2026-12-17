// 英検4級 長文読解練習 全20問（8パッセージ・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "r4_p01",
      genre: "掲示・案内・広告",
      title: "City Sports Center Summer Classes",
      body: [
        "Join Our Summer Swimming & Tennis Classes!",
        "Dates: August 1 – August 20 (Closed on Wednesdays)",
        "Morning Swimming (9:30–10:30): For beginners (Ages 8–14)",
        "Afternoon Tennis (2:00–3:30): Bring your own racket and water bottle.",
        "Fee: 2,500 yen per course. Sign up at the front desk by July 25."
      ],
      ja: [
        "夏の水泳＆テニス教室に参加しよう！",
        "期間：8月1日〜8月20日（水曜休館）",
        "午前の水泳（9:30〜10:30）：初心者向け（8〜14歳）",
        "午後のテニス（2:00〜3:30）：ラケットと水筒を持参してください。",
        "料金：1コース 2,500円。7月25日までに受付でお申し込みください。"
      ],
      questions: [
        {
          q: "What should students bring to the afternoon tennis class?",
          choices: ["A racket and a water bottle.", "A swimming cap.", "A basketball.", "2,500 yen on August 20."],
          answerIdx: 0,
          clue: "Afternoon Tennis (2:00–3:30): Bring your own racket and water bottle.",
          exp: "午後のテニス教室では自分のラケットと水筒（your own racket and water bottle）を持参するよう案内されています。"
        },
        {
          q: "When is the last day to sign up for the summer classes?",
          choices: ["July 25.", "August 1.", "August 20.", "Every Wednesday."],
          answerIdx: 0,
          clue: "Sign up at the front desk by July 25.",
          exp: "by July 25（7月25日までに）申し込む必要があるため July 25. が正解です。"
        }
      ]
    },
    {
      id: "r4_p02",
      genre: "Eメール・手紙",
      title: "Email from Lisa About a Science Project",
      body: [
        "Hi, Koji,",
        "Are you free this Saturday afternoon? Our science teacher asked us to make a poster about clean energy by next Wednesday. I found some great pictures of solar panels on the Internet, and I printed them out.",
        "Can we meet at the city library at one thirty on Saturday? Let's bring colored pencils and glue too. Please text me if another time is better for you.",
        "Best, Lisa"
      ],
      ja: [
        "コウジへ",
        "今週土曜日の午後は空いている？理科の先生から、来週水曜日までにクリーンエネルギーについてのポスターを作るよう言われているよね。ネットでソーラーパネルのいい写真をいくつか見つけて印刷したよ。",
        "土曜の1時30分に市立図書館で会えるかな？色鉛筆とのりも持ってこようね。別の時間がよければメッセージしてね。",
        "リサより"
      ],
      questions: [
        {
          q: "Why did Lisa send this email to Koji?",
          choices: ["To plan a meeting for their science poster.", "To ask Koji for his math homework.", "To invite Koji to a birthday dinner.", "To borrow a camera from Koji."],
          answerIdx: 0,
          clue: "Can we meet at the city library at one thirty on Saturday?",
          exp: "理科のポスター作りの打ち合わせ（図書館で会う予定）を決めるためにメールを送っています。"
        },
        {
          q: "What did Lisa already prepare?",
          choices: ["Pictures of solar panels.", "Colored pencils.", "A bottle of glue.", "A science textbook."],
          answerIdx: 0,
          clue: "I found some great pictures of solar panels on the Internet, and I printed them out.",
          exp: "ソーラーパネルの写真を見つけて印刷した（printed them out）ので Pictures of solar panels. が正解です。"
        }
      ]
    },
    {
      id: "r4_p03",
      genre: "物語・体験談",
      title: "A Rainy Sunday Visit",
      body: [
        "Last Sunday, Mai wanted to go cycling along the river with her cousin, Leo. However, when she looked out the window at eight o'clock, it was raining heavily.",
        "Leo called Mai and said, \"Let's go to the art museum instead!\" They took a bus downtown and spent three hours looking at colorful animal paintings. Before going home, they drank hot cocoa at the museum café. Mai thought the rainy day became a great memory."
      ],
      ja: [
        "先週の日曜日、マイはいとこのレオと川沿いでサイクリングをしたがっていました。しかし8時に窓の外を見ると、激しい雨が降っていました。",
        "レオがマイに電話をして「代わりに美術館に行こうよ！」と言いました。2人はバスで中心街へ行き、色鮮やかな動物の絵を見て3時間過ごしました。家に帰る前に美術館のカフェでホットココアを飲みました。マイは雨の日が素晴らしい思い出になったと思いました。"
      ],
      questions: [
        {
          q: "Why didn't Mai and Leo go cycling last Sunday?",
          choices: ["Because it was raining heavily.", "Because Leo's bicycle was broken.", "Because Mai had to study.", "Because the river park was closed."],
          answerIdx: 0,
          clue: "when she looked out the window at eight o'clock, it was raining heavily.",
          exp: "激しく雨が降っていた（it was raining heavily）ためサイクリングに行けませんでした。"
        },
        {
          q: "How long did they stay at the art museum?",
          choices: ["For three hours.", "For eight hours.", "For thirty minutes.", "All week."],
          answerIdx: 0,
          clue: "They took a bus downtown and spent three hours looking at colorful animal paintings.",
          exp: "spent three hours（3時間過ごした）と明記されています。"
        },
        {
          q: "What did they do before going home?",
          choices: ["They drank hot cocoa at a café.", "They rode a train to the river.", "They bought animal paintings.", "They met Mai's parents."],
          answerIdx: 0,
          clue: "Before going home, they drank hot cocoa at the museum café.",
          exp: "帰宅前に美術館のカフェでホットココアを飲みました。"
        }
      ]
    },
    {
      id: "r4_p04",
      genre: "説明文・記事",
      title: "Why Sleep Helps Us Learn",
      body: [
        "Do you sometimes stay up late studying before a big test? Many students think reading late at night helps them remember more facts. However, doctors say sleep is just as important as studying.",
        "When we sleep, our brains organize the new words and ideas we learned during the day. Students who sleep eight hours a night often focus better in class and solve problems faster than tired students."
      ],
      ja: [
        "大切なテストの前に夜更かしして勉強することがありますか？多くの生徒は夜遅くまで読む方が多くの知識を覚えられると思っています。しかし医師たちは、睡眠も勉強と同じくらい大切だと言います。",
        "私たちが眠っている間、脳は日中に学んだ新しい単語や考えを整理します。毎晩8時間眠る生徒は、疲れている生徒より授業によく集中でき、問題を早く解けることが多いのです。"
      ],
      questions: [
        {
          q: "What do doctors say about sleep?",
          choices: ["Sleep is as important as studying.", "Reading at night is better than sleeping.", "Students only need four hours of sleep.", "Sleep makes students forget new words."],
          answerIdx: 0,
          clue: "doctors say sleep is just as important as studying.",
          exp: "just as important as studying（勉強と同じくらい重要だ）と述べられています。"
        },
        {
          q: "What happens in our brains while we sleep?",
          choices: ["They organize what we learned during the day.", "They stop working completely.", "They create harder math tests.", "They forget boring classes."],
          answerIdx: 0,
          clue: "When we sleep, our brains organize the new words and ideas we learned during the day.",
          exp: "日中に学んだ新しい語や考えを脳が整理する（organize）と書かれています。"
        }
      ]
    },
    {
      id: "r4_p05",
      genre: "Eメール・手紙",
      title: "Volunteer Day at the Park",
      body: [
        "Dear Members of the Volunteer Club,",
        "Thank you for joining last month's river cleanup! This Sunday, November 12, we will plant fifty young trees in Aoba Park from 9:00 a.m. to 11:30 a.m.",
        "Please wear old clothes and sturdy shoes because the ground may be muddy. We will give everyone a bottle of tea and sandwiches after the work. If it rains, we will move the event to November 19.",
        "Mr. Takahashi"
      ],
      ja: [
        "ボランティア部のみなさんへ",
        "先月の河川清掃への参加ありがとうございました！今週日曜日の11月12日、午前9:00から11:30まで青葉公園で50本の若木を植えます。",
        "地面がぬかるんでいるかもしれないので、古い服と丈夫な靴を着てきてください。作業のあと全員にお茶とサンドイッチをお渡しします。雨の場合は11月19日に延期します。",
        "高橋先生"
      ],
      questions: [
        {
          q: "What will the club members do this Sunday?",
          choices: ["Plant fifty young trees in a park.", "Clean up the school library.", "Sell sandwiches at the station.", "Wash cars for local people."],
          answerIdx: 0,
          clue: "This Sunday, November 12, we will plant fifty young trees in Aoba Park",
          exp: "今度の日曜日（11月12日）は青葉公園で50本の若木を植えます（先月が river cleanup です）。"
        },
        {
          q: "Why should students wear old clothes and sturdy shoes?",
          choices: ["Because the ground may be muddy.", "Because it will be very snowy.", "Because they will paint the school gate.", "Because they have to run a race."],
          answerIdx: 0,
          clue: "Please wear old clothes and sturdy shoes because the ground may be muddy.",
          exp: "地面がぬかるんでいるかもしれないから（because the ground may be muddy）が理由です。"
        },
        {
          q: "What will happen if it rains on November 12?",
          choices: ["The event will be held on November 19.", "They will plant trees inside the gym.", "They will eat lunch at nine o'clock.", "The club will cancel the event forever."],
          answerIdx: 0,
          clue: "If it rains, we will move the event to November 19.",
          exp: "雨天時は11月19日に変更（move the event to November 19）されます。"
        }
      ]
    },
    {
      id: "r4_p06",
      genre: "物語・体験談",
      title: "Kenji's First Cooking Challenge",
      body: [
        "Kenji usually helps his parents by washing dishes, but last Friday he decided to cook dinner by himself for the first time. His mother wrote down a simple recipe for vegetable omelet and left it on the kitchen table.",
        "First, Kenji cut onions, carrots, and green peppers into small pieces. He almost burned the onions, so he turned down the heat quickly. When his parents came home at six thirty, the hot omelet was ready on the table. \"This tastes even better than a restaurant's!\" his father smiled."
      ],
      ja: [
        "ケンジは普段皿洗いで両親を手伝っていますが、先週金曜日に初めて一人で夕食を作ることにしました。お母さんが野菜オムレツの簡単なレシピを書き留めて台所のテーブルに置いてくれました。",
        "最初に、ケンジは玉ねぎ、ニンジン、ピーマンを小さく切りました。玉ねぎを焦がしそうになったので、急いで火を弱めました。6時30分に両親が帰宅したとき、温かいオムレツがテーブルに並んでいました。「レストランのより美味しいぞ！」とお父さんは笑いました。"
      ],
      questions: [
        {
          q: "How does Kenji usually help his parents?",
          choices: ["By washing dishes.", "By cooking breakfast.", "By shopping for vegetables.", "By cleaning the bathroom."],
          answerIdx: 0,
          clue: "Kenji usually helps his parents by washing dishes",
          exp: "普段は皿洗いで（by washing dishes）手伝っている、と1文目にあります。"
        },
        {
          q: "Why did Kenji turn down the heat quickly?",
          choices: ["He almost burned the onions.", "His mother came into the kitchen.", "The omelet was too cold.", "He finished eating dinner."],
          answerIdx: 0,
          clue: "He almost burned the onions, so he turned down the heat quickly.",
          exp: "玉ねぎを焦がしそうになった（almost burned the onions）ため、火を弱めました。"
        },
        {
          q: "What did Kenji's father think of the omelet?",
          choices: ["He thought it tasted very good.", "He thought it was too salty.", "He wanted to eat at a restaurant.", "He didn't have time to eat it."],
          answerIdx: 0,
          clue: "\"This tastes even better than a restaurant's!\" his father smiled.",
          exp: "レストランのものより美味しいとほめたので He thought it tasted very good. が正解です。"
        }
      ]
    },
    {
      id: "r4_p07",
      genre: "説明文・記事",
      title: "The History of the Sandwich",
      body: [
        "Many people enjoy eating sandwiches for lunch because they are quick and easy to carry. Did you know where the name \"sandwich\" came from?",
        "About two hundred fifty years ago, there was a British man named John Montagu, the Earl of Sandwich. He loved playing card games for many hours and did not want to stop for meals. One day, he asked his cook to put slices of meat between two pieces of bread so he could eat with one hand while holding cards in the other. Soon his friends began asking for \"the same as Sandwich!\" and the food became famous around the world."
      ],
      ja: [
        "多くの人が手軽に持ち運べるためお昼にサンドイッチを食べるのを楽しみます。「サンドイッチ」という名前がどこから来たか知っていますか？",
        "約250年前、サンドイッチ伯爵ジョン・モンタギューというイギリス人がいました。彼はカードゲームを何時間も遊ぶのが大好きで、食事のために中断したくありませんでした。ある日、片手でカードを持ったままもう一方の手で食べられるよう、2枚のパンの間に肉を挟むよう料理人に頼みました。まもなく友人たちも「サンドイッチと同じものを！」と頼むようになり、その食べ物は世界中で有名になりました。"
      ],
      questions: [
        {
          q: "Why did John Montagu ask his cook to put meat between bread?",
          choices: ["So he could eat without stopping his card game.", "Because he did not have any plates.", "Because he wanted to sell bread to his friends.", "Because he didn't like eating hot soup."],
          answerIdx: 0,
          clue: "did not want to stop for meals. One day, he asked his cook to put slices of meat between two pieces of bread so he could eat with one hand while holding cards",
          exp: "食事のためにカードゲームを止めたくなかった（eat with one hand while holding cards）のが理由です。"
        },
        {
          q: "How did the food get the name \"sandwich\"?",
          choices: ["Friends asked for the same meal as the Earl of Sandwich.", "A famous bakery in London invented the word.", "Bread was originally called sandwich in Britain.", "A popular card game was named Sandwich."],
          answerIdx: 0,
          clue: "his friends began asking for \"the same as Sandwich!\" and the food became famous around the world.",
          exp: "友人たちが「サンドイッチ伯爵と同じものを」と注文したことから広まりました。"
        },
        {
          q: "Which statement is true about John Montagu?",
          choices: ["He lived about 250 years ago.", "He was a famous French chef.", "He hated playing games with friends.", "He opened a restaurant in Japan."],
          answerIdx: 0,
          clue: "About two hundred fifty years ago, there was a British man named John Montagu",
          exp: "約250年前（About two hundred fifty years ago）のイギリス人でした。"
        }
      ]
    },
    {
      id: "r4_p08",
      genre: "掲示・案内・広告",
      title: "Riverside Bicycle Rental",
      body: [
        "Explore the River Path by Bike!",
        "Rental Hours: 9:00 a.m. – 5:00 p.m. (Closed on rainy days)",
        "Prices: Kids' Bike (500 yen / 2 hours), Adult City Bike (800 yen / 2 hours), Helmet (Free)",
        "Note: Please return all bikes before 5:00 p.m. Free maps of the 10-kilometer river path are available at the counter."
      ],
      ja: [
        "自転車でリバーパスを探検しよう！",
        "貸出時間：午前9:00〜午後5:00（雨天休業）",
        "料金：子ども用（500円／2時間）、大人用シティバイク（800円／2時間）、ヘルメット（無料）",
        "注意：自転車は午後5:00までにお返しください。10キロのリバーパスの無料マップをカウンターで配布しています。"
      ],
      questions: [
        {
          q: "How much does it cost to rent a helmet?",
          choices: ["It is free.", "It is 500 yen.", "It is 800 yen.", "It is 200 yen."],
          answerIdx: 0,
          clue: "Helmet (Free)",
          exp: "Helmet (Free) と書かれているので無料（It is free.）です。"
        },
        {
          q: "Where can visitors get a free map of the river path?",
          choices: ["At the counter.", "On the adult city bikes.", "Inside the river park café.", "Only on rainy days."],
          answerIdx: 0,
          clue: "Free maps of the 10-kilometer river path are available at the counter.",
          exp: "at the counter（カウンターで）手に入ると書かれています。"
        }
      ]
    }
  ];

  window.EIKEN_R_4 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_4.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "4",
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
