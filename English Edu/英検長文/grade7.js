// 英検7級（予想問題） やさしい読解トレーニング 全20問（10カード文×各2問・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "r7_p01",
      genre: "物語・体験談",
      title: "Leo's White Dog",
      body: [
        "Hi! I am Leo. I have a cute dog. His name is Shiro.",
        "Shiro is white and small. He likes apples and milk. Every morning, we run in the park together."
      ],
      ja: [
        "やあ！ぼくはレオです。かわいい犬を飼っています。名前はシロです。",
        "シロは白くて小さいです。りんごと牛乳が好きです。毎朝、いっしょに公園を走ります。"
      ],
      questions: [
        {
          q: "What color is Shiro?",
          choices: ["White.", "Black.", "Blue.", "Yellow."],
          answerIdx: 0,
          clue: "Shiro is white and small.",
          exp: "Shiro is white and small.（シロは白くて小さい）と書かれています。"
        },
        {
          q: "Where do Leo and Shiro run every morning?",
          choices: ["In the park.", "At school.", "In the room.", "At the zoo."],
          answerIdx: 0,
          clue: "Every morning, we run in the park together.",
          exp: "in the park（公園で）走る、と書いてあります。"
        }
      ]
    },
    {
      id: "r7_p02",
      genre: "Eメール・手紙",
      title: "Birthday Card from Hana",
      body: [
        "Happy Birthday, Mia!",
        "Today you are nine years old. Here is a pink bag for you. Let's eat strawberry cake at my house!"
      ],
      ja: [
        "ミア、お誕生日おめでとう！",
        "今日で9歳だね。ピンクのカバンをプレゼントするよ。わたしの家でいちごケーキを食べよう！"
      ],
      questions: [
        {
          q: "How old is Mia today?",
          choices: ["Nine years old.", "Seven years old.", "Ten years old.", "Five years old."],
          answerIdx: 0,
          clue: "Today you are nine years old.",
          exp: "nine years old（9歳）と書いてあります。"
        },
        {
          q: "What color is the present for Mia?",
          choices: ["Pink.", "Green.", "Red.", "White."],
          answerIdx: 0,
          clue: "Here is a pink bag for you.",
          exp: "a pink bag（ピンクのカバン）がプレゼントです。"
        }
      ]
    },
    {
      id: "r7_p03",
      genre: "掲示・案内・広告",
      title: "Zoo Sign: Cute Pandas!",
      body: [
        "Welcome to Sakura Zoo!",
        "See our two pandas, Momo and Koko. They eat green bamboo every day. Please do not feed the animals."
      ],
      ja: [
        "さくら動物園へようこそ！",
        "2頭のパンダ、モモとココを見てね。毎日緑の竹を食べています。動物にえさをあげないでください。"
      ],
      questions: [
        {
          q: "How many pandas are at Sakura Zoo?",
          choices: ["Two.", "One.", "Three.", "Four."],
          answerIdx: 0,
          clue: "See our two pandas, Momo and Koko.",
          exp: "two pandas（2頭のパンダ）と書いてあります。"
        },
        {
          q: "What do the pandas eat every day?",
          choices: ["Green bamboo.", "Red apples.", "Yellow bananas.", "White bread."],
          answerIdx: 0,
          clue: "They eat green bamboo every day.",
          exp: "green bamboo（緑の竹）を食べると書かれています。"
        }
      ]
    },
    {
      id: "r7_p04",
      genre: "物語・体験談",
      title: "Sora's School Bag",
      body: [
        "This is Sora's blue school bag. Inside the bag, there are three books and two yellow pens.",
        "Sora also has a small red apple for lunch."
      ],
      ja: [
        "これはソラの青い通学カバンです。カバンの中には、本が3冊と黄色いペンが2本入っています。",
        "ソラはお昼用の小さな赤いりんごも1つ持っています。"
      ],
      questions: [
        {
          q: "How many books are in Sora's bag?",
          choices: ["Three.", "Two.", "Four.", "Five."],
          answerIdx: 0,
          clue: "Inside the bag, there are three books and two yellow pens.",
          exp: "three books（3冊の本）が入っています。"
        },
        {
          q: "What color are Sora's pens?",
          choices: ["Yellow.", "Blue.", "Red.", "Pink."],
          answerIdx: 0,
          clue: "Inside the bag, there are three books and two yellow pens.",
          exp: "two yellow pens（2本の黄色いペン）と書かれています。"
        }
      ]
    },
    {
      id: "r7_p05",
      genre: "説明文・記事",
      title: "Animals That Can Swim",
      body: [
        "Fish can swim very fast in the water. Ducks can swim on the pond, too.",
        "Can cats swim? Many cats do not like water, so they like to sleep on a warm bed."
      ],
      ja: [
        "魚は水の中でとても速く泳ぐことができます。アヒルも池の上を泳げます。",
        "ネコは泳げるでしょうか？多くのネコは水が好きではないので、暖かいベッドの上で眠るのが好きです。"
      ],
      questions: [
        {
          q: "What can swim very fast in the water?",
          choices: ["Fish.", "Cats.", "Dogs.", "Birds."],
          answerIdx: 0,
          clue: "Fish can swim very fast in the water.",
          exp: "Fish can swim very fast（魚はとても速く泳げる）と書いてあります。"
        },
        {
          q: "Where do many cats like to sleep?",
          choices: ["On a warm bed.", "In the water.", "On a tree.", "In the park."],
          answerIdx: 0,
          clue: "so they like to sleep on a warm bed.",
          exp: "on a warm bed（暖かいベッドの上で）眠るのが好きと書いてあります。"
        }
      ]
    },
    {
      id: "r7_p06",
      genre: "Eメール・手紙",
      title: "Memo from Mom",
      body: [
        "Hi, Kenta!",
        "Look on the kitchen table. There are two bananas and one glass of orange juice for you. Please wash your hands first!"
      ],
      ja: [
        "ケンタへ！",
        "台所のテーブルの上を見てね。バナナが2本とオレンジジュースが1杯置いてあるよ。まず手を洗ってね！"
      ],
      questions: [
        {
          q: "Where are the bananas and orange juice?",
          choices: ["On the kitchen table.", "Under the chair.", "In the bag.", "At the park."],
          answerIdx: 0,
          clue: "Look on the kitchen table.",
          exp: "on the kitchen table（台所のテーブルの上）にあります。"
        },
        {
          q: "What should Kenta do first?",
          choices: ["Wash his hands.", "Drink milk.", "Open the window.", "Draw a picture."],
          answerIdx: 0,
          clue: "Please wash your hands first!",
          exp: "wash your hands first（まず手を洗ってね）と書かれています。"
        }
      ]
    },
    {
      id: "r7_p07",
      genre: "掲示・案内・広告",
      title: "Sunny Fruit Shop",
      body: [
        "Sunny Fruit Shop is open today!",
        "Red apples: 100 yen. Yellow bananas: 80 yen. Big watermelons: 500 yen. Come and enjoy sweet fruit!"
      ],
      ja: [
        "サニー果物屋さんは今日も営業中です！",
        "赤いりんご：100円。黄色いバナナ：80円。大きなスイカ：500円。甘い果物を買いに来てね！"
      ],
      questions: [
        {
          q: "How much is a red apple?",
          choices: ["100 yen.", "80 yen.", "500 yen.", "200 yen."],
          answerIdx: 0,
          clue: "Red apples: 100 yen.",
          exp: "Red apples: 100 yen（赤いりんご100円）と書いてあります。"
        },
        {
          q: "What is 80 yen at Sunny Fruit Shop?",
          choices: ["A yellow banana.", "A red apple.", "A big watermelon.", "A cake."],
          answerIdx: 0,
          clue: "Yellow bananas: 80 yen.",
          exp: "Yellow bananas: 80 yen（黄色いバナナ80円）が正解です。"
        }
      ]
    },
    {
      id: "r7_p08",
      genre: "物語・体験談",
      title: "Ami's Sunday",
      body: [
        "It is sunny today. Ami is in the garden with her little brother, Yuma.",
        "Ami draws big flowers with chalk. Yuma plays with a green ball and jumps happily."
      ],
      ja: [
        "今日は晴れです。アミは弟のユウマといっしょに庭にいます。",
        "アミはチョークで大きな花を描いています。ユウマは緑色のボールで遊び、楽しそうにジャンプしています。"
      ],
      questions: [
        {
          q: "How is the weather today?",
          choices: ["Sunny.", "Rainy.", "Snowy.", "Cold."],
          answerIdx: 0,
          clue: "It is sunny today.",
          exp: "It is sunny today.（今日は晴れ）と書いてあります。"
        },
        {
          q: "What does Ami draw in the garden?",
          choices: ["Big flowers.", "Cute cats.", "Green trees.", "Small stars."],
          answerIdx: 0,
          clue: "Ami draws big flowers with chalk.",
          exp: "big flowers（大きな花）を描いています。"
        }
      ]
    },
    {
      id: "r7_p09",
      genre: "説明文・記事",
      title: "Day Sky and Night Sky",
      body: [
        "In the daytime, the bright sun is in the sky. White clouds move slowly, and birds fly high.",
        "At night, the sky is dark black. We can see the round moon and many stars."
      ],
      ja: [
        "昼間は、明るい太陽が空にあります。白い雲がゆっくり動き、鳥が高く飛びます。",
        "夜になると、空は暗い黒色になります。丸い月とたくさんの星を見ることができます。"
      ],
      questions: [
        {
          q: "What is in the sky in the daytime?",
          choices: ["The bright sun.", "Many stars.", "The round moon.", "Snowmen."],
          answerIdx: 0,
          clue: "In the daytime, the bright sun is in the sky.",
          exp: "昼間（In the daytime）は明るい太陽（the bright sun）が空にあります。"
        },
        {
          q: "When can we see many stars?",
          choices: ["At night.", "In the morning.", "In the daytime.", "At lunch."],
          answerIdx: 0,
          clue: "At night, the sky is dark black. We can see the round moon and many stars.",
          exp: "At night（夜に）月やたくさんの星が見えます。"
        }
      ]
    },
    {
      id: "r7_p10",
      genre: "Eメール・手紙",
      title: "Let's Play Together!",
      body: [
        "Hello, Riku!",
        "Do you want to play after school? I have a new soccer ball. Meet me at the park at four o'clock. See you soon!",
        "Tom"
      ],
      ja: [
        "こんにちは、リク！",
        "放課後にいっしょに遊ばない？新しいサッカーボールを持っているんだ。4時に公園で会おう。またあとでね！",
        "トム"
      ],
      questions: [
        {
          q: "What new thing does Tom have?",
          choices: ["A soccer ball.", "A picture book.", "A blue cap.", "A toy car."],
          answerIdx: 0,
          clue: "I have a new soccer ball.",
          exp: "a new soccer ball（新しいサッカーボール）を持っています。"
        },
        {
          q: "Where will Tom and Riku meet?",
          choices: ["At the park.", "At the library.", "At Tom's house.", "At school."],
          answerIdx: 0,
          clue: "Meet me at the park at four o'clock.",
          exp: "at the park（公園で）会う約束をしています。"
        }
      ]
    }
  ];

  window.EIKEN_R_7 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_7.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "7",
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
