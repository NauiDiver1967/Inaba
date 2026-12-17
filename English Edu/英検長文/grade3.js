// 英検3級 長文読解練習 全20問（6パッセージ・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "r3_p01",
      genre: "掲示・案内・広告",
      title: "International Food Festival at Oak High School",
      body: [
        "Oak High School International Food Festival!",
        "Date & Time: Saturday, October 18, 10:30 a.m. – 3:00 p.m.",
        "Place: School Gymnasium & Courtyard",
        "Come taste dishes from eight countries prepared by our cooking club and exchange students! Small tasting tickets cost 100 yen each, and you can buy a set of six tickets for 500 yen at the courtyard booth.",
        "Special Event: At 1:00 p.m., Ms. Carter from Canada will teach everyone how to make traditional maple pancakes on the main stage. All profits will go toward buying English picture books for local elementary schools."
      ],
      ja: [
        "オーク高校 国際フードフェスティバル！",
        "日時：10月18日（土）午前10:30〜午後3:00",
        "場所：学校体育館＆中庭",
        "料理部と留学生が用意した8か国の料理を味わいに来てください！試食チケットは1枚100円で、中庭のブースでは6枚セットを500円で購入できます。",
        "特別イベント：午後1:00から、カナダ出身のカーター先生がメインステージで伝統的なメープルパンケーキの作り方を皆さんに教えます。収益はすべて地元の小学校に英語の絵本を購入するために使われます。"
      ],
      questions: [
        {
          q: "How much does a set of six tasting tickets cost?",
          choices: ["500 yen.", "100 yen.", "600 yen.", "800 yen."],
          answerIdx: 0,
          clue: "you can buy a set of six tickets for 500 yen at the courtyard booth.",
          exp: "6枚セット（a set of six tickets）は500円と書かれています。"
        },
        {
          q: "What will Ms. Carter do at 1:00 p.m.?",
          choices: ["Show how to make maple pancakes.", "Sell English picture books.", "Perform traditional Canadian dances.", "Serve dishes from eight countries."],
          answerIdx: 0,
          clue: "At 1:00 p.m., Ms. Carter from Canada will teach everyone how to make traditional maple pancakes on the main stage.",
          exp: "メープルパンケーキの作り方を教えると記載されています。"
        },
        {
          q: "How will the money from the festival be used?",
          choices: ["To buy English picture books for elementary schools.", "To build a new courtyard booth.", "To invite more exchange students.", "To repair the school gymnasium."],
          answerIdx: 0,
          clue: "All profits will go toward buying English picture books for local elementary schools.",
          exp: "All profits（すべての収益）は地元の小学校用の英語絵本の購入に使われます。"
        }
      ]
    },
    {
      id: "r3_p02",
      genre: "Eメール・手紙",
      title: "An Email About a Homestay Preparation",
      body: [
        "Dear Mrs. Brown,",
        "My name is Ren Takahashi, and I am a fifteen-year-old student from Oita, Japan. I am very excited to stay with your family in Melbourne for two weeks next month!",
        "Before I arrive, I would like to ask two questions. First, is there anything I should not bring into Australia, such as certain snacks? I want to bring Japanese green tea and origami paper as small gifts for your children. Second, what kind of clothes should I pack? In Japan it is very hot right now, so I want to be ready for the weather in Melbourne.",
        "I am looking forward to meeting everyone soon!",
        "Sincerely, Ren"
      ],
      ja: [
        "ブラウン様",
        "私の名前は高橋レンで、日本の大分出身の15歳の生徒です。来月メルボルンで2週間、ご家族のもとへホームステイするのをとても楽しみにしています！",
        "到着する前に2つ質問があります。1つ目は、特定のお菓子など、オーストラリアに持ち込むべきでないものはありますか？お子さんたちへのお土産に日本の緑茶と折り紙を持っていきたいと思っています。2つ目は、どんな服を詰めるべきですか？日本では今とても暑いので、メルボルンの天気に備えたいです。",
        "もうすぐ皆さんにお会いできるのを楽しみにしています！",
        "敬具、レン"
      ],
      questions: [
        {
          q: "How long will Ren stay with Mrs. Brown's family?",
          choices: ["For two weeks.", "For one month.", "For fifteen days.", "Until next summer."],
          answerIdx: 0,
          clue: "I am very excited to stay with your family in Melbourne for two weeks next month!",
          exp: "for two weeks（2週間）滞在する予定です。"
        },
        {
          q: "What gifts is Ren planning to bring for the children?",
          choices: ["Green tea and origami paper.", "Australian snacks.", "Summer clothes from Japan.", "Postcards of Oita."],
          answerIdx: 0,
          clue: "I want to bring Japanese green tea and origami paper as small gifts for your children.",
          exp: "日本の緑茶（green tea）と折り紙（origami paper）をお土産に考えています。"
        },
        {
          q: "Why does Ren ask about clothes?",
          choices: ["Because he wants to prepare for the weather in Melbourne.", "Because he lost his suitcase in Japan.", "Because his school requires a uniform.", "Because he wants to buy new jackets."],
          answerIdx: 0,
          clue: "In Japan it is very hot right now, so I want to be ready for the weather in Melbourne.",
          exp: "メルボルンの気候（日本と季節が逆など）に備えるため尋ねています。"
        }
      ]
    },
    {
      id: "r3_p03",
      genre: "説明文・記事",
      title: "The Clever Crow",
      body: [
        "Crows are often seen in parks and city streets, and many people think they are noisy birds. However, scientists have discovered that crows are actually some of the smartest animals on Earth.",
        "In one famous experiment, researchers put a piece of food inside a narrow glass tube with a little water at the bottom. The crow could not reach the food with its beak. After looking at the tube for a few seconds, the crow picked up small stones nearby and dropped them into the water. As more stones went in, the water level rose higher and higher until the food floated to the top!",
        "Scientists also found that crows can remember human faces and even pass information about dangerous places to other crows."
      ],
      ja: [
        "カラスは公園や街路でよく見かけられ、うるさい鳥だと思っている人も多いです。しかし科学者たちは、カラスが実は地球上で最も賢い動物の仲間であることを発見しました。",
        "ある有名な実験では、研究者たちが底に少し水が入った細いガラス管の中に食べ物を入れました。カラスはくちばしでその食べ物に届きませんでした。数秒管を見つめたあと、カラスは近くにあった小石を拾い上げて水の中に落としました。小石がさらに多く入るにつれて水位がどんどん上がり、ついに食べ物が一番上まで浮かび上がりました！",
        "科学者たちはさらに、カラスが人間の顔を覚えることができ、危険な場所についての情報を仲間のカラスに伝えることさえできると発見しました。"
      ],
      questions: [
        {
          q: "Why couldn't the crow reach the food at first?",
          choices: ["The glass tube was too narrow and deep.", "The food was locked inside a metal box.", "Other birds scared the crow away.", "There were too many stones in the tube."],
          answerIdx: 0,
          clue: "researchers put a piece of food inside a narrow glass tube with a little water at the bottom. The crow could not reach the food with its beak.",
          exp: "細いガラス管の底にあったためくちばしが届きませんでした。"
        },
        {
          q: "How did the crow get the food?",
          choices: ["By dropping stones into the water to raise its level.", "By breaking the glass tube with a stick.", "By asking a researcher for help.", "By waiting until the water dried up."],
          answerIdx: 0,
          clue: "the crow picked up small stones nearby and dropped them into the water. As more stones went in, the water level rose higher and higher",
          exp: "小石を水に落として水位を上げる（raise its level）ことで食べ物を浮かび上がらせました。"
        },
        {
          q: "What else can crows do according to the passage?",
          choices: ["Remember human faces.", "Speak short human words.", "Fly across oceans in winter.", "Open glass jars with keys."],
          answerIdx: 0,
          clue: "Scientists also found that crows can remember human faces",
          exp: "最後の段落に remember human faces（人間の顔を覚える）とあります。"
        }
      ]
    },
    {
      id: "r3_p04",
      genre: "物語・体験談",
      title: "A Guitar from Grandpa",
      body: [
        "When Aoi turned fourteen, her grandfather gave her an old wooden guitar that he had played when he was young. One string was missing, and the wood had a few scratches, so Aoi took it to a music shop near the station to fix it.",
        "At first, pressing the strings made her fingers hurt, and she wanted to give up. However, she watched beginner lesson videos every evening and practiced for twenty minutes before dinner. After three months, she was able to play her grandfather's favorite folk song smoothly.",
        "At the family New Year dinner, Aoi played the song for everyone. Her grandfather listened quietly with tears of joy in his eyes."
      ],
      ja: [
        "アオイが14歳になったとき、祖父は若い頃に弾いていた古い木製のギターを彼女にくれました。弦が1本欠けており、木にもいくつか傷があったので、アオイは修理するために駅近くの楽器店へ持って行きました。",
        "最初は弦を押さえると指が痛くなり、やめたいと思いました。しかし毎晩初心者向けのレッスン動画を見て、夕食前に20分間練習しました。3か月後、彼女は祖父のお気に入りのフォークソングを滑らかに弾けるようになりました。",
        "家族のお正月の夕食会で、アオイはみんなのためにその曲を演奏しました。祖父は喜びの涙を目に浮かべながら静かに聴いていました。"
      ],
      questions: [
        {
          q: "Why did Aoi take the guitar to a music shop?",
          choices: ["To repair the missing string and scratches.", "To sell it and buy a new electric guitar.", "To ask the shop clerk to teach her a song.", "To check how much money it was worth."],
          answerIdx: 0,
          clue: "One string was missing, and the wood had a few scratches, so Aoi took it to a music shop near the station to fix it.",
          exp: "弦が1本なく傷もあったため修理（fix it）するために楽器店へ持って行きました。"
        },
        {
          q: "How did Aoi learn to play the guitar?",
          choices: ["By watching lesson videos and practicing daily.", "By taking expensive lessons at school.", "By asking her friends in the band.", "By reading music books at the library."],
          answerIdx: 0,
          clue: "she watched beginner lesson videos every evening and practiced for twenty minutes before dinner.",
          exp: "毎晩レッスン動画を見て練習しました。"
        },
        {
          q: "How did Aoi's grandfather feel when she played the song?",
          choices: ["He was deeply moved and happy.", "He was worried about the old guitar.", "He thought the song was too loud.", "He asked her to play a faster song."],
          answerIdx: 0,
          clue: "Her grandfather listened quietly with tears of joy in his eyes.",
          exp: "with tears of joy（喜びの涙を浮かべて）から深く感動して喜んだことが分かります。"
        }
      ]
    },
    {
      id: "r3_p05",
      genre: "説明文・記事",
      title: "Community Book Boxes",
      body: [
        "Have you ever seen a small wooden box filled with books standing in a neighborhood park or near a café? These tiny boxes are called \"Community Book Boxes,\" and they have become popular in many towns around the world.",
        "The rule is very simple: \"Take a book, leave a book.\" Anyone can open the door and borrow a novel, a picture book, or a cookbook for free. People do not need a library card or have to return the book by a certain date. Later, when they finish reading a book they own at home, they can put it inside the box for someone else to enjoy.",
        "Through these small boxes, neighbors often discover new stories and feel more connected to their community."
      ],
      ja: [
        "近所の公園やカフェの近くに、本がいっぱい詰まった小さな木の箱が立っているのを見たことがありますか？これらの小さな箱は「コミュニティ・ブックボックス」と呼ばれ、世界中の多くの町で人気になっています。",
        "ルールはとてもシンプルで「1冊取って、1冊置いていく」です。誰でもドアを開けて小説や絵本や料理本を無料で借りることができます。図書館カードは必要なく、決まった期日までに返す必要もありません。あとで家で自分が持っている本を読み終えたら、他の誰かが楽しめるように箱の中に入れることができます。",
        "こうした小さな箱を通じて、近所の人々は新しい物語に出会い、地域とのつながりをより強く感じるようになります。"
      ],
      questions: [
        {
          q: "What is the simple rule of Community Book Boxes?",
          choices: ["Take a book and leave a book.", "Pay 100 yen to borrow any novel.", "Return every book within three days.", "Show your library card before opening."],
          answerIdx: 0,
          clue: "The rule is very simple: \"Take a book, leave a book.\"",
          exp: "Take a book, leave a book. がルールです。"
        },
        {
          q: "Which statement is true about borrowing books from the box?",
          choices: ["People do not need a library card.", "Only children can borrow picture books.", "The box is open only on weekends.", "Visitors must write their names in a notebook."],
          answerIdx: 0,
          clue: "People do not need a library card or have to return the book by a certain date.",
          exp: "図書館カードも返却期限も不要と明記されています。"
        },
        {
          q: "What do people put inside the box later?",
          choices: ["Books from home that they finished reading.", "Old magazines from cafés.", "Letters for the neighborhood park.", "Money to buy new wooden boxes."],
          answerIdx: 0,
          clue: "when they finish reading a book they own at home, they can put it inside the box for someone else to enjoy.",
          exp: "家で自分が所有していて読み終えた本を入れます。"
        },
        {
          q: "What is one benefit of Community Book Boxes mentioned in the passage?",
          choices: ["Neighbors feel more connected to their community.", "Local bookstores sell twice as many novels.", "Students finish their school homework faster.", "Parks become quieter on weekday afternoons."],
          answerIdx: 0,
          clue: "neighbors often discover new stories and feel more connected to their community.",
          exp: "地域とのつながりをより感じられる（feel more connected to their community）点が挙げられています。"
        }
      ]
    },
    {
      id: "r3_p06",
      genre: "Eメール・手紙",
      title: "Changes to Next Week's Choir Practice",
      body: [
        "Hi Everyone,",
        "We have two important changes for next week's choir practice before the winter concert. Please read this message carefully.",
        "First, on Tuesday afternoon, the music room is going to be painted, so we cannot use it. Instead, we will practice in Room 205 on the second floor. Please remember to bring your song folders with you. Second, on Thursday, our practice will finish thirty minutes later than usual—at five thirty instead of five o'clock—because we need extra time to practice the final song with the piano.",
        "Please let your parents know about the Thursday pickup time. See you Tuesday!",
        "Ms. Morita (Choir Advisor)"
      ],
      ja: [
        "みなさんへ",
        "冬のコンサートの前に、来週の合唱部練習について2つの大事な変更があります。このメッセージを注意深く読んでください。",
        "1つ目、火曜日の午後、音楽室がペンキ塗り替えになるため使えません。代わりに2階の205号室で練習します。楽譜ファイルを忘れずに持ってきてください。2つ目、木曜日はピアノと合わせて最後の曲を練習する追加時間が必要なため、練習が普段より30分遅い5時30分に終わります（普段の5時ではなく）。",
        "木曜日の迎えの時間について保護者の方に伝えてください。では火曜日に！",
        "森田先生（合唱部顧問）"
      ],
      questions: [
        {
          q: "Why can't the choir use the music room on Tuesday?",
          choices: ["Because it is going to be painted.", "Because another club reserved it.", "Because the piano is broken.", "Because the concert starts on Tuesday."],
          answerIdx: 0,
          clue: "on Tuesday afternoon, the music room is going to be painted, so we cannot use it.",
          exp: "音楽室が塗装される（is going to be painted）ため使えません。"
        },
        {
          q: "Where will the choir practice on Tuesday?",
          choices: ["In Room 205 on the second floor.", "In the school gymnasium.", "In the courtyard.", "At the city concert hall."],
          answerIdx: 0,
          clue: "Instead, we will practice in Room 205 on the second floor.",
          exp: "代わりに2階の205号室（Room 205）で練習します。"
        },
        {
          q: "What time will Thursday's practice finish?",
          choices: ["At 5:30 p.m.", "At 5:00 p.m.", "At 4:30 p.m.", "At 6:00 p.m."],
          answerIdx: 0,
          clue: "our practice will finish thirty minutes later than usual—at five thirty instead of five o'clock",
          exp: "いつもより30分遅い5時30分（five thirty）に終わります。"
        },
        {
          q: "What does Ms. Morita remind students to tell their parents?",
          choices: ["About the later pickup time on Thursday.", "About buying tickets for the winter concert.", "About helping paint the music room.", "About bringing snacks on Tuesday."],
          answerIdx: 0,
          clue: "Please let your parents know about the Thursday pickup time.",
          exp: "木曜日の迎えの時間（Thursday pickup time）が普段より遅くなることを伝えるよう指示しています。"
        }
      ]
    }
  ];

  window.EIKEN_R_3 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_3.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "3",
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
