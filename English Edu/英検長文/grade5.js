// 英検5級 長文読解練習 全20問（10パッセージ×各2問・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "r5_p01",
      genre: "Eメール・手紙",
      title: "A Message from Ken",
      body: [
        "Hi, Yuta!",
        "Tomorrow is Saturday. I have a soccer game at Sakura Park in the morning. It starts at nine thirty. After the game, I want to eat curry at a restaurant near the station.",
        "Can you come to watch my game and have lunch with me? Please tell me tonight.",
        "Ken"
      ],
      ja: [
        "やあ、ユウタ！",
        "明日は土曜日だね。ぼくは午前中にさくら公園でサッカーの試合があるんだ。9時30分に始まるよ。試合のあと、駅の近くのレストランでカレーが食べたいな。",
        "試合を見に来て、ぼくといっしょにお昼を食べられる？今夜教えてね。",
        "ケン"
      ],
      questions: [
        {
          q: "What time does Ken's soccer game start?",
          choices: ["At 9:30 a.m.", "At 9:00 a.m.", "At 12:30 p.m.", "At 3:00 p.m."],
          answerIdx: 0,
          clue: "I have a soccer game at Sakura Park in the morning. It starts at nine thirty.",
          exp: "午前中（in the morning）の nine thirty（9:30）に始まるので At 9:30 a.m. が正解です。"
        },
        {
          q: "What does Ken want to do after the game?",
          choices: ["Eat curry near the station.", "Play tennis at school.", "Go to the library with Yuta.", "Cook dinner at home."],
          answerIdx: 0,
          clue: "After the game, I want to eat curry at a restaurant near the station.",
          exp: "試合のあと（After the game）、駅の近くのレストランでカレーを食べたいと書いてあります。"
        }
      ]
    },
    {
      id: "r5_p02",
      genre: "掲示・案内・広告",
      title: "Green Hill Library Notice",
      body: [
        "Welcome to Green Hill Library!",
        "Open: Tuesday to Sunday, 9:00 a.m. – 6:00 p.m.",
        "Closed: Mondays",
        "You can borrow up to five books for two weeks. Please do not eat or drink in the reading room. Free Wi-Fi is on the second floor."
      ],
      ja: [
        "グリーンヒル図書館へようこそ！",
        "開館：火曜日〜日曜日 午前9:00〜午後6:00",
        "休館：月曜日",
        "2週間で最大5冊まで本を借りられます。閲覧室では飲食しないでください。2階で無料Wi-Fiが使えます。"
      ],
      questions: [
        {
          q: "When is Green Hill Library closed?",
          choices: ["On Mondays.", "On Sundays.", "On Tuesdays.", "Every afternoon."],
          answerIdx: 0,
          clue: "Closed: Mondays",
          exp: "Closed: Mondays（休館：月曜日）と書かれているので On Mondays. が正解です。"
        },
        {
          q: "How many books can you borrow at one time?",
          choices: ["Five books.", "Two books.", "Six books.", "Nine books."],
          answerIdx: 0,
          clue: "You can borrow up to five books for two weeks.",
          exp: "five books（5冊）まで借りられると書いてあります（two weeks は期間「2週間」なのでひっかけに注意）。"
        }
      ]
    },
    {
      id: "r5_p03",
      genre: "物語・体験談",
      title: "Miki's Pet Dog",
      body: [
        "Miki has a small white dog. His name is Moko, and he is three years old. Every morning, Miki walks Moko in the park before school.",
        "Moko loves chasing yellow balls, and he can jump very high. In the evening, he sleeps under Miki's desk while she does her homework."
      ],
      ja: [
        "ミキは小さな白い犬を飼っています。名前はモコで、3歳です。毎朝、ミキは学校へ行く前に公園でモコの散歩をします。",
        "モコは黄色いボールを追いかけるのが大好きで、とても高くジャンプできます。夕方、ミキが宿題をしている間、モコは机の下で眠ります。"
      ],
      questions: [
        {
          q: "When does Miki walk Moko?",
          choices: ["Before school in the morning.", "During lunch break.", "Late at night.", "Only on Sundays."],
          answerIdx: 0,
          clue: "Every morning, Miki walks Moko in the park before school.",
          exp: "毎朝（Every morning）、学校の前に（before school）散歩をするので正解は1つ目です。"
        },
        {
          q: "Where does Moko sleep in the evening?",
          choices: ["Under Miki's desk.", "In the park.", "On the sofa.", "Inside a box."],
          answerIdx: 0,
          clue: "In the evening, he sleeps under Miki's desk while she does her homework.",
          exp: "under Miki's desk（ミキの机の下）で眠ると書かれています。"
        }
      ]
    },
    {
      id: "r5_p04",
      genre: "説明文・記事",
      title: "Sunny Bakery's Special Day",
      body: [
        "Sunny Bakery is a popular bread shop in our town. Mr. Ito opens the shop at seven o'clock every morning. Many people buy fresh bread before work.",
        "On Fridays, Sunny Bakery makes sweet apple pies. They are very popular, so they always sell out before noon."
      ],
      ja: [
        "サニーベーカリーは私たちの町で人気のパン屋さんです。伊藤さんは毎朝7時に店を開けます。仕事の前にたくさんの人が焼きたてのパンを買います。",
        "金曜日には、サニーベーカリーは甘いアップルパイを作ります。とても人気なので、いつも正午前に売り切れてしまいます。"
      ],
      questions: [
        {
          q: "What time does Sunny Bakery open every morning?",
          choices: ["At seven o'clock.", "At noon.", "At six thirty.", "At ten o'clock."],
          answerIdx: 0,
          clue: "Mr. Ito opens the shop at seven o'clock every morning.",
          exp: "at seven o'clock（7時に）開くと書かれています。"
        },
        {
          q: "What special item does the shop make on Fridays?",
          choices: ["Apple pies.", "Chocolate cakes.", "Banana bread.", "Sandwiches."],
          answerIdx: 0,
          clue: "On Fridays, Sunny Bakery makes sweet apple pies.",
          exp: "金曜日に sweet apple pies（甘いアップルパイ）を作ると書かれています。"
        }
      ]
    },
    {
      id: "r5_p05",
      genre: "Eメール・手紙",
      title: "Hana's Birthday Party",
      body: [
        "Dear Rina,",
        "Next Sunday is my thirteenth birthday! My family is having a small party at my house from two to four in the afternoon. My mother is going to bake a big strawberry cake.",
        "Please bring your favorite board game. See you on Sunday!",
        "Your friend, Hana"
      ],
      ja: [
        "リナへ",
        "次の日曜日はわたしの13歳の誕生日です！午後2時から4時まで、家で家族と小さなパーティーを開きます。母が大きなイチゴケーキを焼く予定です。",
        "お気に入りのボードゲームを持ってきてね。日曜日に会おうね！",
        "あなたの友だち、ハナより"
      ],
      questions: [
        {
          q: "How old will Hana be next Sunday?",
          choices: ["13 years old.", "12 years old.", "14 years old.", "15 years old."],
          answerIdx: 0,
          clue: "Next Sunday is my thirteenth birthday!",
          exp: "thirteenth（13回目の＝13歳の）誕生日なので 13 years old. が正解です。"
        },
        {
          q: "What does Hana ask Rina to bring?",
          choices: ["Her favorite board game.", "A strawberry cake.", "Some orange juice.", "Her camera."],
          answerIdx: 0,
          clue: "Please bring your favorite board game.",
          exp: "Please bring your favorite board game.（お気に入りのボードゲームを持ってきて）と頼んでいます。"
        }
      ]
    },
    {
      id: "r5_p06",
      genre: "物語・体験談",
      title: "Taro's Weekend in the Mountains",
      body: [
        "Last weekend, Taro visited his grandparents in the mountains. On Saturday afternoon, he helped his grandfather pick green apples in the garden.",
        "At night, the sky was very clear, and Taro saw hundreds of bright stars. He took many photos with his father's camera and showed them to his classmates on Monday."
      ],
      ja: [
        "先週末、タロウは山に住む祖父母を訪ねました。土曜日の午後、庭で祖父が青リンゴを摘むのを手伝いました。",
        "夜には空がとても澄んでいて、タロウは何百もの輝く星を見ました。お父さんのカメラでたくさん写真を撮り、月曜日にクラスメートに見せました。"
      ],
      questions: [
        {
          q: "What did Taro do on Saturday afternoon?",
          choices: ["He picked green apples.", "He swam in a river.", "He played video games.", "He washed his father's car."],
          answerIdx: 0,
          clue: "On Saturday afternoon, he helped his grandfather pick green apples in the garden.",
          exp: "祖父が青リンゴを摘むのを手伝った（picked green apples）ので1つ目が正解です。"
        },
        {
          q: "What did Taro show his classmates on Monday?",
          choices: ["Photos of the stars.", "Green apples from the garden.", "A new camera.", "A map of the mountains."],
          answerIdx: 0,
          clue: "Taro saw hundreds of bright stars. He took many photos with his father's camera and showed them to his classmates on Monday.",
          exp: "stars の写真をたくさん撮り、them（それら＝写真）をクラスメートに見せました。"
        }
      ]
    },
    {
      id: "r5_p07",
      genre: "掲示・案内・広告",
      title: "Midori Zoo Map Guide",
      body: [
        "Midori Zoo Spring Events",
        "10:30 a.m. – Penguin Walk near the East Gate",
        "1:15 p.m. – Monkey Snack Time at Monkey Hill",
        "3:00 p.m. – Elephant Talk in front of the Big Pool",
        "Children under six are free! Rainy-day shows are inside the Animal Hall."
      ],
      ja: [
        "みどり動物園 春のイベント",
        "午前10:30 — 東ゲート付近でペンギンのお散歩",
        "午後1:15 — お猿の山でお猿のおやつタイム",
        "午後3:00 — 大きなプール前でゾウのお話会",
        "6歳未満の子どもは無料です！雨の日のショーは動物ホールの中で行われます。"
      ],
      questions: [
        {
          q: "Where can visitors see the Penguin Walk?",
          choices: ["Near the East Gate.", "At Monkey Hill.", "Inside the Animal Hall.", "In front of the Big Pool."],
          answerIdx: 0,
          clue: "10:30 a.m. – Penguin Walk near the East Gate",
          exp: "Penguin Walk は near the East Gate（東ゲート付近）と案内されています。"
        },
        {
          q: "What time does the Elephant Talk start?",
          choices: ["At 3:00 p.m.", "At 10:30 a.m.", "At 1:15 p.m.", "At 6:00 p.m."],
          answerIdx: 0,
          clue: "3:00 p.m. – Elephant Talk in front of the Big Pool",
          exp: "Elephant Talk は 3:00 p.m.（午後3時）スタートです。"
        }
      ]
    },
    {
      id: "r5_p08",
      genre: "説明文・記事",
      title: "Sota's Morning Routine",
      body: [
        "Sota is a junior high school student in Oita. He wakes up at six thirty every weekday and drinks a glass of cold milk.",
        "He leaves home at seven forty and rides his blue bicycle to school. His favorite subject is music because he enjoys playing the guitar with his friends."
      ],
      ja: [
        "ソウタは大分の中学生です。平日は毎日6時30分に起きて、冷たい牛乳を1杯飲みます。",
        "7時40分に家を出て、青い自転車に乗って学校へ行きます。好きな教科は音楽で、友だちとギターを弾くのを楽しんでいるからです。"
      ],
      questions: [
        {
          q: "How does Sota go to school?",
          choices: ["By bicycle.", "By bus.", "By train.", "On foot."],
          answerIdx: 0,
          clue: "He leaves home at seven forty and rides his blue bicycle to school.",
          exp: "rides his blue bicycle to school（自転車に乗って学校へ行く）＝ By bicycle. が正解です。"
        },
        {
          q: "Why does Sota like music best?",
          choices: ["He enjoys playing the guitar with friends.", "The music teacher is very funny.", "Music class is always in the morning.", "He likes singing English songs alone."],
          answerIdx: 0,
          clue: "His favorite subject is music because he enjoys playing the guitar with his friends.",
          exp: "友だちとギターを弾くのが楽しいから（because he enjoys playing the guitar with his friends）と書かれています。"
        }
      ]
    },
    {
      id: "r5_p09",
      genre: "Eメール・手紙",
      title: "Postcard from Hokkaido",
      body: [
        "Hello, Grandma!",
        "My family is in Sapporo now. Today we went to a flower park and saw red, yellow, and purple flowers. The weather is cool and nice.",
        "For dinner, we ate warm ramen! Tomorrow we are going to buy cheese cookies for you.",
        "Love, Yuki"
      ],
      ja: [
        "おばあちゃん、こんにちは！",
        "いま家族で札幌にいます。今日は花の公園に行って、赤や黄色や紫の花を見ました。天気は涼しくて気持ちいいです。",
        "夕食には温かいラーメンを食べました！明日、おばあちゃんのためにチーズクッキーを買う予定です。",
        "ユキより"
      ],
      questions: [
        {
          q: "What is the weather like in Sapporo?",
          choices: ["Cool and nice.", "Very hot and sunny.", "Rainy and windy.", "Snowy and cold."],
          answerIdx: 0,
          clue: "The weather is cool and nice.",
          exp: "The weather is cool and nice.（涼しくて良い天気）とそのまま書かれています。"
        },
        {
          q: "What is Yuki going to buy for Grandma tomorrow?",
          choices: ["Cheese cookies.", "Fresh ramen.", "Red flowers.", "A postcard."],
          answerIdx: 0,
          clue: "Tomorrow we are going to buy cheese cookies for you.",
          exp: "for you（おばあちゃんのために）cheese cookies を買う予定と書いてあります。"
        }
      ]
    },
    {
      id: "r5_p10",
      genre: "説明文・記事",
      title: "Our School Garden",
      body: [
        "Behind our school gym, there is a small vegetable garden. Every Tuesday after school, ten students in the gardening club water the tomatoes and carrots.",
        "Last month, we picked forty red tomatoes. We gave half of them to the school kitchen for lunch, and everyone said they tasted wonderful!"
      ],
      ja: [
        "学校の体育館の裏に、小さな野菜畑があります。毎週火曜日の放課後、園芸部の10人の生徒がトマトとニンジンに水をやります。",
        "先月、私たちは40個の赤いトマトを収穫しました。その半分を給食のために学校の調理室に渡すと、みんなとてもおいしかったと言ってくれました！"
      ],
      questions: [
        {
          q: "When does the gardening club water the vegetables?",
          choices: ["Every Tuesday after school.", "Every Monday morning.", "On Saturday afternoons.", "Before lunch every day."],
          answerIdx: 0,
          clue: "Every Tuesday after school, ten students in the gardening club water the tomatoes and carrots.",
          exp: "毎週火曜日の放課後（Every Tuesday after school）に水やりをします。"
        },
        {
          q: "How many tomatoes did the club give to the school kitchen?",
          choices: ["Twenty tomatoes.", "Forty tomatoes.", "Ten tomatoes.", "Fifty tomatoes."],
          answerIdx: 0,
          clue: "Last month, we picked forty red tomatoes. We gave half of them to the school kitchen",
          exp: "40個（forty）の半分（half of them）なので 20個（Twenty tomatoes）が正解です！"
        }
      ]
    }
  ];

  window.EIKEN_R_5 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_5.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "5",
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
