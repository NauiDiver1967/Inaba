// 英検6級（予想問題） 短文読解トレーニング 全20問（10パッセージ×各2問・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "r6_p01",
      genre: "Eメール・手紙",
      title: "Sunday Picnic Plan",
      body: [
        "Hi, Yumi!",
        "The weather forecast says this Sunday will be sunny and warm. My family is going to have a picnic at Green Park.",
        "Can you join us? We will meet near the big clock at ten thirty. Please bring your own water bottle!"
      ],
      ja: [
        "やあ、ユミ！",
        "天気予報によると、今度の日曜日は晴れて暖かくなるみたいだよ。私の家族はグリーン公園でピクニックをする予定なんだ。",
        "いっしょに来られる？10時30分に大きな時計の近くで待ち合わせしよう。自分の水筒を持ってきてね！"
      ],
      questions: [
        {
          q: "What will the weather be like this Sunday?",
          choices: ["Sunny and warm.", "Rainy and cold.", "Windy and cool.", "Snowy."],
          answerIdx: 0,
          clue: "The weather forecast says this Sunday will be sunny and warm.",
          exp: "天気予報では sunny and warm（晴れて暖かい）と書かれています。"
        },
        {
          q: "What should Yumi bring to the picnic?",
          choices: ["Her own water bottle.", "A soccer ball.", "A music CD.", "An umbrella."],
          answerIdx: 0,
          clue: "Please bring your own water bottle!",
          exp: "bring your own water bottle（自分の水筒を持ってきて）と書かれています。"
        }
      ]
    },
    {
      id: "r6_p02",
      genre: "掲示・案内・広告",
      title: "Star Kids Music Club",
      body: [
        "Join Star Kids Music Club!",
        "Days: Every Wednesday and Friday",
        "Time: 4:00 p.m. – 5:00 p.m.",
        "Place: Music Room on the 2nd floor",
        "You can practice piano, violin, or singing. Beginners are always welcome!"
      ],
      ja: [
        "スターキッズ音楽クラブに入ろう！",
        "活動日：毎週水曜日・金曜日",
        "時間：午後4:00〜5:00",
        "場所：2階の音楽室",
        "ピアノ、バイオリン、または歌の練習ができます。初心者もいつでも大歓迎です！"
      ],
      questions: [
        {
          q: "When does the music club meet?",
          choices: ["On Wednesdays and Fridays.", "On Mondays and Tuesdays.", "Every Sunday morning.", "Only on Saturdays."],
          answerIdx: 0,
          clue: "Days: Every Wednesday and Friday",
          exp: "Every Wednesday and Friday（毎週水・金曜日）に活動します。"
        },
        {
          q: "Where is the Music Room?",
          choices: ["On the 2nd floor.", "On the 1st floor.", "At the library.", "Near the station."],
          answerIdx: 0,
          clue: "Place: Music Room on the 2nd floor",
          exp: "on the 2nd floor（2階）と書いてあります。"
        }
      ]
    },
    {
      id: "r6_p03",
      genre: "物語・体験談",
      title: "Ken's Morning Routine",
      body: [
        "Ken always wakes up at six thirty. First, he washes his face and eats breakfast with his sister.",
        "At seven forty-five, he leaves home and walks to school. It takes about fifteen minutes, so he arrives before eight."
      ],
      ja: [
        "ケンはいつも6時30分に起きます。最初に顔を洗い、妹（姉）といっしょに朝ごはんを食べます。",
        "7時45分に家を出て、学校へ歩いていきます。約15分かかるので、8時前に到着します。"
      ],
      questions: [
        {
          q: "Who does Ken eat breakfast with?",
          choices: ["His sister.", "His uncle.", "His teacher.", "His friend."],
          answerIdx: 0,
          clue: "he washes his face and eats breakfast with his sister.",
          exp: "with his sister（妹または姉といっしょに）朝ごはんを食べます。"
        },
        {
          q: "How does Ken go to school?",
          choices: ["He walks to school.", "He takes a bus.", "He rides a bike.", "He takes a train."],
          answerIdx: 0,
          clue: "At seven forty-five, he leaves home and walks to school.",
          exp: "walks to school（歩いて学校へ行く）と書かれています。"
        }
      ]
    },
    {
      id: "r6_p04",
      genre: "説明文・記事",
      title: "Four Seasons in Japan",
      body: [
        "Japan has four lovely seasons: spring, summer, autumn, and winter.",
        "In spring, people enjoy seeing pink cherry blossoms. In autumn, many leaves turn red and yellow. Which season do you like best?"
      ],
      ja: [
        "日本には春・夏・秋・冬の4つのすてきな季節があります。",
        "春にはピンク色の桜を見て楽しみます。秋にはたくさんの葉が赤や黄色に変わります。あなたはどの季節が一番好きですか？"
      ],
      questions: [
        {
          q: "What do people enjoy seeing in spring?",
          choices: ["Pink cherry blossoms.", "Yellow autumn leaves.", "Snowmen.", "Fireworks."],
          answerIdx: 0,
          clue: "In spring, people enjoy seeing pink cherry blossoms.",
          exp: "春（In spring）は pink cherry blossoms（ピンクの桜）を楽しみます。"
        },
        {
          q: "When do many leaves turn red and yellow?",
          choices: ["In autumn.", "In summer.", "In winter.", "In spring."],
          answerIdx: 0,
          clue: "In autumn, many leaves turn red and yellow.",
          exp: "In autumn（秋に）葉が赤や黄色に変わります。"
        }
      ]
    },
    {
      id: "r6_p05",
      genre: "掲示・案内・広告",
      title: "Town Bakery Special Sale",
      body: [
        "Fresh Bread at Happy Bakery!",
        "Cheese bread: 180 yen (usually 220 yen). Melon bread: 150 yen.",
        "Special offer: Buy three breads, and get one small orange juice for free! Open until 7:00 p.m."
      ],
      ja: [
        "ハッピーパン屋さんの焼きたてパン！",
        "チーズパン：180円（ふだんは220円）。メロンパン：150円。",
        "特別サービス：パンを3つ買うと、小さいオレンジジュースが1本無料！夜7時まで営業。"
      ],
      questions: [
        {
          q: "How much is cheese bread during the sale?",
          choices: ["180 yen.", "220 yen.", "150 yen.", "300 yen."],
          answerIdx: 0,
          clue: "Cheese bread: 180 yen (usually 220 yen).",
          exp: "セール価格は 180 yen です（220 yen は通常の価格）。"
        },
        {
          q: "How can you get one small orange juice for free?",
          choices: ["By buying three breads.", "By coming before noon.", "By bringing a bag.", "By buying one cake."],
          answerIdx: 0,
          clue: "Special offer: Buy three breads, and get one small orange juice for free!",
          exp: "Buy three breads（パンを3つ買う）と無料ジュースがもらえます。"
        }
      ]
    },
    {
      id: "r6_p06",
      genre: "Eメール・手紙",
      title: "Thank You for the Present",
      body: [
        "Dear Grandma,",
        "Thank you so much for the warm green sweater! Today is snowy and very cold, so I am wearing it right now.",
        "I hope to visit your house in Hokkaido next summer.",
        "Love, Sora"
      ],
      ja: [
        "おばあちゃんへ",
        "暖かい緑色のセーターをほんとうにありがとう！今日は雪が降ってとても寒いから、今すぐ着ているよ。",
        "来年の夏には北海道のおばあちゃんの家に遊びに行きたいな。",
        "ソラより"
      ],
      questions: [
        {
          q: "What present did Sora get from Grandma?",
          choices: ["A green sweater.", "A red cap.", "White socks.", "A picture book."],
          answerIdx: 0,
          clue: "Thank you so much for the warm green sweater!",
          exp: "warm green sweater（暖かい緑のセーター）をもらいました。"
        },
        {
          q: "When does Sora hope to visit Hokkaido?",
          choices: ["Next summer.", "This winter.", "Next spring.", "Tomorrow morning."],
          answerIdx: 0,
          clue: "I hope to visit your house in Hokkaido next summer.",
          exp: "next summer（来年の夏）に訪れたいと書いています。"
        }
      ]
    },
    {
      id: "r6_p07",
      genre: "物語・体験談",
      title: "At the Aquarium",
      body: [
        "Last Saturday, Emma went to the city aquarium with her dad. At eleven o'clock, they watched an exciting dolphin show.",
        "The dolphins jumped high above the water! After the show, Emma bought a cute dolphin key chain at the shop."
      ],
      ja: [
        "先週の土曜日、エマはお父さんと市の水族館に行きました。11時に、わくわくするイルカショーを見ました。",
        "イルカたちは水面高くジャンプしました！ショーのあと、エマはお店でかわいいイルカのキーホルダーを買いました。"
      ],
      questions: [
        {
          q: "What time did the dolphin show start?",
          choices: ["At 11:00.", "At 10:00.", "At 1:00.", "At 3:00."],
          answerIdx: 0,
          clue: "At eleven o'clock, they watched an exciting dolphin show.",
          exp: "At eleven o'clock（11時に）ショーを見ました。"
        },
        {
          q: "What did Emma buy at the shop?",
          choices: ["A dolphin key chain.", "A T-shirt.", "An umbrella.", "Some cookies."],
          answerIdx: 0,
          clue: "After the show, Emma bought a cute dolphin key chain at the shop.",
          exp: "a cute dolphin key chain（かわいいイルカのキーホルダー）を買いました。"
        }
      ]
    },
    {
      id: "r6_p08",
      genre: "説明文・記事",
      title: "Helping at Home",
      body: [
        "Many elementary school students help their families at home. Some students wash dishes after dinner, and others walk their dogs.",
        "Helping at home makes parents happy and helps children learn new skills, too."
      ],
      ja: [
        "多くの小学生が家でお手伝いをしています。夕食後にお皿を洗う子もいれば、犬の散歩をする子もいます。",
        "家のお手伝いはお父さんやお母さんを喜ばせるだけでなく、子どもたちも新しい力を身につけられます。"
      ],
      questions: [
        {
          q: "What is one way students help at home in the story?",
          choices: ["Washing dishes after dinner.", "Driving a bus.", "Teaching English.", "Building houses."],
          answerIdx: 0,
          clue: "Some students wash dishes after dinner, and others walk their dogs.",
          exp: "wash dishes after dinner（夕食後にお皿を洗う）や犬の散歩が挙げられています。"
        },
        {
          q: "How does helping at home help children?",
          choices: ["They learn new skills.", "They get more homework.", "They wake up late.", "They lose their toys."],
          answerIdx: 0,
          clue: "Helping at home makes parents happy and helps children learn new skills, too.",
          exp: "learn new skills（新しいスキルを学ぶ）ことができると書いてあります。"
        }
      ]
    },
    {
      id: "r6_p09",
      genre: "掲示・案内・広告",
      title: "School Library Rules",
      body: [
        "Welcome to Midori Elementary School Library!",
        "1. Be quiet in the library.",
        "2. Do not eat food or drink juice here.",
        "3. Return your books within two weeks."
      ],
      ja: [
        "みどり小学校の図書館へようこそ！",
        "1. 図書館では静かにしましょう。",
        "2. ここで食べ物を食べたりジュースを飲んだりしないでください。",
        "3. 本は2週間以内に返却しましょう。"
      ],
      questions: [
        {
          q: "What must students NOT do in the library?",
          choices: ["Eat food or drink juice.", "Read picture books.", "Sit on chairs.", "Borrow books."],
          answerIdx: 0,
          clue: "2. Do not eat food or drink juice here.",
          exp: "Do not eat food or drink juice（飲食禁止）と書かれています。"
        },
        {
          q: "How soon should students return their books?",
          choices: ["Within two weeks.", "Within two days.", "Within one month.", "On the same day."],
          answerIdx: 0,
          clue: "3. Return your books within two weeks.",
          exp: "within two weeks（2週間以内に）返却するよう書いてあります。"
        }
      ]
    },
    {
      id: "r6_p10",
      genre: "Eメール・手紙",
      title: "Library Homework Meet-Up",
      body: [
        "Hi, Tom!",
        "Do you have free time tomorrow afternoon? Let's do our science homework at the city library together.",
        "I will wait for you in front of the library at three thirty. Please call me if it rains!",
        "Riku"
      ],
      ja: [
        "やあ、トム！",
        "明日の午後はひま？市の図書館でいっしょに理科の宿題をやろうよ。",
        "3時30分に図書館の前で待っているね。もし雨が降ったら電話してね！",
        "リク"
      ],
      questions: [
        {
          q: "What homework does Riku want to do with Tom?",
          choices: ["Science homework.", "Math homework.", "Music homework.", "Art homework."],
          answerIdx: 0,
          clue: "Let's do our science homework at the city library together.",
          exp: "science homework（理科の宿題）をいっしょにしたいと書いてあります。"
        },
        {
          q: "What should Tom do if it rains?",
          choices: ["Call Riku.", "Go to the park.", "Sleep at home.", "Buy an apple."],
          answerIdx: 0,
          clue: "Please call me if it rains!",
          exp: "call me if it rains（雨が降ったら電話して）とリクが書いています。"
        }
      ]
    }
  ];

  window.EIKEN_R_6 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_6.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "6",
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
