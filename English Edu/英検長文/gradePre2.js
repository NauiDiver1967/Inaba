// 英検準2級 長文読解練習 全20問（6パッセージ・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "rp2_p01",
      genre: "Eメール・手紙",
      title: "Volunteer Orientation Schedule Update",
      body: [
        "Dear Student Volunteers,",
        "Thank you for signing up to help at the Regional Robotics Fair on Saturday, November 8. Because more than two hundred elementary school teams have registered this year—fifty more than last autumn—we have decided to add an extra orientation session.",
        "Instead of meeting at 8:30 a.m. at the East Entrance as stated on last week's flyer, please gather at 8:00 a.m. in Seminar Room B on the third floor. There, Ms. Fujita will explain how to guide visitors and demonstrate how the score tablets work. Lunch boxes and green tea will be provided at noon, and everyone will receive a volunteer certificate at 4:30 p.m.",
        "If you cannot arrive by 8:00 a.m., please reply to this email by Thursday afternoon.",
        "Best regards, Hiroshi Abe (Event Coordinator)"
      ],
      ja: [
        "学生ボランティアの皆さま",
        "11月8日（土）の地域ロボットフェアのサポートにご応募いただきありがとうございます。今年は昨年の秋より50チーム多い200以上の小学生チームが登録したため、追加の説明会を設けることにしました。",
        "先週のチラシに記載していた午前8:30に東入口集合ではなく、午前8:00に3階のセミナー室Bに集まってください。そこで藤田さんが来場者の案内方法とスコア用タブレットの操作方法を説明します。正午にはお弁当とお茶が用意され、午後4:30に全員へボランティア証明書をお渡しします。",
        "もし午前8:00までに到着できない場合は、木曜日の午後までにこのメールへ返信してください。",
        "よろしくお願いいたします。阿部博（イベント担当）"
      ],
      questions: [
        {
          q: "Why did the organizers decide to change the volunteer schedule?",
          choices: [
            "Because more teams registered than last year.",
            "Because the East Entrance is under repair.",
            "Because Ms. Fujita cannot arrive until noon.",
            "Because lunch boxes will be delivered late."
          ],
          answerIdx: 0,
          clue: "Because more than two hundred elementary school teams have registered this year—fifty more than last autumn—we have decided to add an extra orientation session.",
          exp: "昨年より50チーム多く200以上のチームが登録したため（more teams registered than last year）スケジュールを変更しています。"
        },
        {
          q: "Where should the volunteers gather at 8:00 a.m.?",
          choices: [
            "In Seminar Room B on the third floor.",
            "At the East Entrance of the building.",
            "Inside the elementary school cafeteria.",
            "At the robot testing booth outside."
          ],
          answerIdx: 0,
          clue: "please gather at 8:00 a.m. in Seminar Room B on the third floor.",
          exp: "3階のセミナー室B（Seminar Room B on the third floor）に集合するよう案内されています。"
        },
        {
          q: "What should a volunteer do if they cannot arrive by 8:00 a.m.?",
          choices: [
            "Reply to the email by Thursday afternoon.",
            "Call Ms. Fujita on Saturday morning.",
            "Pick up a certificate at noon.",
            "Wait at the East Entrance at 8:30 a.m."
          ],
          answerIdx: 0,
          clue: "If you cannot arrive by 8:00 a.m., please reply to this email by Thursday afternoon.",
          exp: "木曜午後までにこのメールへ返信すること（reply to this email by Thursday afternoon）が求められています。"
        }
      ]
    },
    {
      id: "rp2_p02",
      genre: "説明文・記事",
      title: "Why Bees Dance",
      body: [
        "When a honeybee finds a patch of flowers rich in sweet nectar, it does not keep the discovery a secret. Instead, it flies straight back to the hive to share the exact location with other worker bees.",
        "In the 1940s, an Austrian scientist named Karl von Frisch studied how bees communicate. He noticed that returning bees perform two main patterns of movement on the honeycomb. When flowers are close to the hive—within about fifty meters—the bee walks in a simple circle called a \"round dance.\" However, when the food source is farther away, the bee performs a \"waggle dance,\" moving in a figure-eight pattern while shaking its body.",
        "Amazingly, the direction of the middle part of the waggle dance tells other bees which way to fly compared with the sun, and the length of the dance shows the distance!"
      ],
      ja: [
        "ミツバチが甘い蜜を豊富に含む花の群生を見つけると、その発見を秘密にはしません。代わりに、他の働きバチに正確な場所を知らせるために巣箱へまっすぐ飛び戻ります。",
        "1940年代、オーストリアの科学者カール・フォン・フリッシュはハチがどのように意思疎通するかを研究しました。彼は戻ってきたハチが巣板の上で主に2種類の動きのパターンを行うことに気づきました。花が巣から約50メートル以内と近いとき、ハチは「円形ダンス」と呼ばれる単純な輪を描いて歩きます。一方、食料源がもっと遠いときは体を振りながら8の字に動く「尻振りダンス」を行います。",
        "驚くべきことに、尻振りダンスの中央部分の向きは太陽を基準にどの方向へ飛ぶべきかを他のハチに伝え、ダンスの長さは距離を示しているのです！"
      ],
      questions: [
        {
          q: "When does a honeybee perform a \"round dance\"?",
          choices: [
            "When flowers are within about fifty meters of the hive.",
            "When the sun is hidden behind dark rain clouds.",
            "When a food source is several kilometers away.",
            "When it wants to warn other bees about predators."
          ],
          answerIdx: 0,
          clue: "When flowers are close to the hive—within about fifty meters—the bee walks in a simple circle called a \"round dance.\"",
          exp: "花が巣の約50メートル以内にあるときに round dance を行います。"
        },
        {
          q: "What does the length of the waggle dance tell other bees?",
          choices: [
            "How far away the flowers are.",
            "How sweet the nectar tastes.",
            "What color the flowers are.",
            "How many bees should fly out."
          ],
          answerIdx: 0,
          clue: "and the length of the dance shows the distance!",
          exp: "ダンスの長さ（length）は距離（the distance＝How far away the flowers are）を示します。"
        },
        {
          q: "What did Karl von Frisch study in the 1940s?",
          choices: [
            "How honeybees communicate with each other.",
            "How to produce more honey in cold winters.",
            "Why bees build hives inside wooden boxes.",
            "How far worker bees can fly without resting."
          ],
          answerIdx: 0,
          clue: "an Austrian scientist named Karl von Frisch studied how bees communicate.",
          exp: "ミツバチがどのようにコミュニケーションをとるか（how bees communicate）を研究しました。"
        }
      ]
    },
    {
      id: "rp2_p03",
      genre: "掲示・案内・広告",
      title: "Hoshino Botanical Park Night Tour",
      body: [
        "Experience the Forest After Dark!",
        "Hoshino Botanical Park will hold special guided night walks every Friday and Saturday in July and August. Walk along lighted paths inside the glass conservatory and discover night-blooming flowers that only open their petals after sunset.",
        "Tour Times: 7:15 p.m. and 8:15 p.m. (Each tour lasts 45 minutes.)",
        "Tickets: High school students & adults: 700 yen / Junior high students & younger: 300 yen. Note: Online advance booking is required because each group is limited to 20 guests. Flash photography is not permitted inside the conservatory to protect sensitive plants and insects."
      ],
      ja: [
        "暗くなったあとの森を体験しよう！",
        "星野植物公園では7月と8月の毎週金・土曜日に特別なナイトガイドウォークを開催します。ライトアップされたガラス温室内の小道を歩き、日没後にだけ花びらを開く夜咲きの花を発見しましょう。",
        "ツアー時間：午後7:15と午後8:15（各回45分間）",
        "料金：高校生・大人 700円／中学生以下 300円。注意：各グループ20名限定のためオンライン事前予約が必要です。繊細な植物や昆虫を守るため、温室内でのフラッシュ撮影は禁止されています。"
      ],
      questions: [
        {
          q: "Why must guests book tickets online in advance?",
          choices: [
            "Because each tour group can only have up to 20 people.",
            "Because tickets at the gate cost twice as much.",
            "Because the conservatory closes at 7:00 p.m.",
            "Because guests must choose a flower to plant."
          ],
          answerIdx: 0,
          clue: "Online advance booking is required because each group is limited to 20 guests.",
          exp: "各回20名までに制限されているため（limited to 20 guests）事前予約が必須となっています。"
        },
        {
          q: "What are visitors NOT allowed to do inside the conservatory?",
          choices: [
            "Take photos using a camera flash.",
            "Walk along the lighted garden paths.",
            "Join the 8:15 p.m. tour with high schoolers.",
            "Smell the night-blooming flowers."
          ],
          answerIdx: 0,
          clue: "Flash photography is not permitted inside the conservatory to protect sensitive plants and insects.",
          exp: "フラッシュ撮影（Flash photography）は許可されていません。"
        },
        {
          q: "How much will one junior high student and one high school student pay in total?",
          choices: ["1,000 yen.", "1,400 yen.", "700 yen.", "600 yen."],
          answerIdx: 0,
          clue: "High school students & adults: 700 yen / Junior high students & younger: 300 yen.",
          exp: "中学生（300円）＋高校生（700円）＝ 1,000 yen. が正解です。"
        }
      ]
    },
    {
      id: "rp2_p04",
      genre: "物語・体験談",
      title: "Learning to Listen Without Rushing",
      body: [
        "When Kaito became captain of the school table tennis team last spring, he wanted the team to win every match right away. Whenever a younger player missed an easy return during practice, Kaito immediately shouted advice from the side of the court.",
        "However, after two weeks, several first-year players looked tense and stopped asking him questions. Confused, Kaito talked with his coach after practice. The coach suggested, \"Instead of pointing out every mistake immediately, try asking how the player felt about the shot first.\"",
        "The next day, Kaito waited quietly after a rally and asked, \"What did you notice about your racket angle there?\" To his surprise, the younger player answered accurately and smiled. By listening more carefully, Kaito noticed the team's atmosphere grew relaxed, and their footwork steadily improved."
      ],
      ja: [
        "昨春、カイトが学校の卓球部のキャプテンになったとき、チームがすぐにすべての試合に勝つことを望んでいました。練習中に下級生が簡単な返球をミスするたび、カイトはコート脇からすぐアドバイスを叫んでいました。",
        "しかし2週間後、数人の1年生は緊張した表情になり、彼に質問をしなくなってしまいました。困惑したカイトは練習後にコーチに相談しました。コーチは「すべてのミスをすぐ指摘する代わりに、まずそのショットについてどう感じたか聞いてみたらどうだ」と助言しました。",
        "翌日、カイトはラリーのあと静かに待ち、「今のラケットの角度、どう感じた？」と尋ねました。驚いたことに、下級生は的確に答え、笑顔を見せました。より丁寧に耳を傾けることで、チームの雰囲気が和らぎ、フットワークも着実に上達していくことにカイトは気づきました。"
      ],
      questions: [
        {
          q: "What problem did Kaito notice after two weeks as captain?",
          choices: [
            "Younger players looked nervous and stopped asking him questions.",
            "The team lost all its equipment during an away match.",
            "The coach decided to cancel afternoon table tennis practice.",
            "First-year students wanted to switch to another club."
          ],
          answerIdx: 0,
          clue: "several first-year players looked tense and stopped asking him questions.",
          exp: "1年生たちが緊張して質問しなくなった（looked tense and stopped asking him questions）ことが問題でした。"
        },
        {
          q: "What advice did the coach give Kaito?",
          choices: [
            "Ask players how they felt about a shot before giving feedback.",
            "Make younger players practice twice as many hours every day.",
            "Write down every mistake on a large board in the gym.",
            "Stop watching the first-year players during practice matches."
          ],
          answerIdx: 0,
          clue: "Instead of pointing out every mistake immediately, try asking how the player felt about the shot first.",
          exp: "すぐに指摘せず、まず選手自身がどう感じたか尋ねてみるよう助言しました。"
        },
        {
          q: "What happened after Kaito followed his coach's advice?",
          choices: [
            "The team became more relaxed and improved their footwork.",
            "The younger players refused to answer Kaito's questions.",
            "Kaito decided to give up being the team captain.",
            "Only the older members played in practice matches."
          ],
          answerIdx: 0,
          clue: "Kaito noticed the team's atmosphere grew relaxed, and their footwork steadily improved.",
          exp: "雰囲気（atmosphere）が和らぎ、フットワークが着実に上達しました。"
        }
      ]
    },
    {
      id: "rp2_p05",
      genre: "説明文・記事",
      title: "Cool Roofs in Growing Cities",
      body: [
        "In big cities with many concrete buildings and dark paved roads, summer temperatures are often several degrees higher than in nearby farming towns. This happens because dark surfaces absorb sunlight all day and release heat slowly even after sunset.",
        "To solve this problem, some cities are painting building rooftops bright white. These \"cool roofs\" work on a simple principle: just as wearing a white T-shirt keeps you cooler than wearing a black one in July, white roofs reflect most of the sun's rays back into the sky instead of absorbing them.",
        "Measurements in several neighborhoods showed that white rooftops can stay up to twenty degrees cooler than traditional dark roofs at midday. As a result, offices and apartments inside the buildings use less air conditioning, which lowers electricity bills and reduces strain on city power grids during heat waves."
      ],
      ja: [
        "コンクリートの建物や暗い色の舗装道路が多い大都市では、夏の気温が近くの農業の町より数度高くなることがよくあります。これは暗い表面が一日中太陽光を吸収し、日没後でさえゆっくり熱を放出するために起こります。",
        "この問題を解決するため、建物の屋上を明るい白に塗る都市もあります。こうした「クールルーフ」は単純な原理で機能します。つまり、7月に黒より白のTシャツを着る方が涼しいのと同じように、白い屋根は太陽光の大部分を吸収せず空へ反射するのです。",
        "いくつかの地区での測定では、白い屋上は正午において従来の暗い屋根より最大20度も涼しい状態を保てることが示されました。その結果、建物内のオフィスやマンションは冷房の使用量が減り、電気代を下げ、熱波の際の都市電力網への負担も軽減します。"
      ],
      questions: [
        {
          q: "Why are big cities often warmer than nearby farming towns in summer?",
          choices: [
            "Dark surfaces absorb sunlight and slowly release heat.",
            "White rooftops trap warm air inside apartments.",
            "City power grids produce too much heat at night.",
            "Farming towns get much more rain in July."
          ],
          answerIdx: 0,
          clue: "This happens because dark surfaces absorb sunlight all day and release heat slowly even after sunset.",
          exp: "暗い表面が日光を吸収してゆっくり熱を放出するためです。"
        },
        {
          q: "How does a white rooftop keep a building cooler?",
          choices: [
            "By reflecting most of the sun's rays back into the sky.",
            "By storing rainwater inside concrete walls.",
            "By blocking summer winds from entering offices.",
            "By turning sunlight directly into electricity."
          ],
          answerIdx: 0,
          clue: "white roofs reflect most of the sun's rays back into the sky instead of absorbing them.",
          exp: "太陽光線を空へ反射する（reflect most of the sun's rays）ことで温度上昇を防ぎます。"
        },
        {
          q: "According to measurements, how much cooler can white roofs stay at midday?",
          choices: [
            "Up to twenty degrees cooler than dark roofs.",
            "Only two or three degrees cooler than dark roofs.",
            "Half as hot as paved streets at midnight.",
            "About fifty degrees cooler during winter months."
          ],
          answerIdx: 0,
          clue: "white rooftops can stay up to twenty degrees cooler than traditional dark roofs at midday.",
          exp: "従来の暗い屋根より最大20度（up to twenty degrees）涼しく保たれます。"
        },
        {
          q: "What is one effect of using less air conditioning mentioned in the passage?",
          choices: [
            "Electricity bills become lower.",
            "More people walk to work in summer.",
            "Apartments need thicker concrete roofs.",
            "T-shirt sales rise sharply in July."
          ],
          answerIdx: 0,
          clue: "use less air conditioning, which lowers electricity bills and reduces strain on city power grids",
          exp: "電気代が下がり（lowers electricity bills）、電力網への負担を減らします。"
        }
      ]
    },
    {
      id: "rp2_p06",
      genre: "説明文・記事",
      title: "The Return of Repair Cafés",
      body: [
        "What do people usually do when a toaster stops heating or a favorite backpack zipper breaks? Many throw the broken item away and order a brand-new replacement online. However, in hundreds of towns across Europe and Asia, \"Repair Cafés\" are changing that habit.",
        "A Repair Café is a free community event held once or twice a month at a local hall or library. Skilled volunteers—such as retired mechanics, electricians, and tailors—sit at tables with tools and sewing machines. Residents bring broken lamps, bicycles, torn jackets, or toys and sit beside the experts to fix them together.",
        "The goal is not only to reduce household waste, though saving usable products certainly helps the planet. Visitors also learn practical repair skills and enjoy friendly conversations over coffee while waiting their turn."
      ],
      ja: [
        "トースターが温まらなくなったり、お気に入りのリュックのファスナーが壊れたりしたとき、人は普段どうするでしょうか？多くの人は壊れた物を捨て、ネットで新品の代替品を注文します。しかしヨーロッパやアジアの何百もの町で、「リペアカフェ」がその習慣を変えつつあります。",
        "リペアカフェは地域のホールや図書館で月1〜2回開かれる無料のコミュニティイベントです。退職した整備士や電気技師、仕立て屋などの熟練ボランティアが、工具やミシンを持ってテーブルに座ります。住民は壊れたランプや自転車、破れたジャケットやおもちゃを持ち込み、専門家の隣に座って一緒に修理します。",
        "目的は家庭ごみを減らすことだけではありません——まだ使える製品を救うことが地球に役立つのは確かですが。訪れた人は実用的な修理スキルも学び、順番を待ちながらコーヒー片手に親しみやすい会話も楽しみます。"
      ],
      questions: [
        {
          q: "Who helps visitors fix their broken items at a Repair Café?",
          choices: [
            "Skilled volunteers such as retired mechanics and tailors.",
            "Online store delivery drivers from the city.",
            "High school students taking final exams.",
            "Factory workers selling brand-new lamps."
          ],
          answerIdx: 0,
          clue: "Skilled volunteers—such as retired mechanics, electricians, and tailors—sit at tables with tools",
          exp: "退職した整備士・電気技師・仕立て屋などの熟練ボランティア（Skilled volunteers）が手伝います。"
        },
        {
          q: "How much does it cost to join a Repair Café event?",
          choices: [
            "It is free.",
            "It costs 500 yen per broken item.",
            "Visitors must buy a sewing machine.",
            "It depends on the town library rules."
          ],
          answerIdx: 0,
          clue: "A Repair Café is a free community event held once or twice a month",
          exp: "a free community event（無料の地域イベント）と明記されています。"
        },
        {
          q: "How do residents fix their items at the event?",
          choices: [
            "They sit beside the experts and repair items together.",
            "They drop off broken things and pick them up next month.",
            "They trade broken lamps for used bicycles.",
            "They watch online repair videos at home."
          ],
          answerIdx: 0,
          clue: "Residents bring broken lamps, bicycles, torn jackets, or toys and sit beside the experts to fix them together.",
          exp: "専門家の隣に座って一緒に修理する（sit beside the experts to fix them together）点が特徴です。"
        },
        {
          q: "What else do visitors gain besides reducing waste?",
          choices: [
            "Practical repair skills and friendly conversations.",
            "Discount coupons for new toasters online.",
            "Paid jobs at local electronics stores.",
            "Certificates for finishing coffee courses."
          ],
          answerIdx: 0,
          clue: "Visitors also learn practical repair skills and enjoy friendly conversations over coffee",
          exp: "最後の文に実用的な修理スキルと親しみやすい会話を楽しめると書かれています。"
        }
      ]
    }
  ];

  window.EIKEN_R_PRE2 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_PRE2.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "pre2",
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
