// 英検2級 長文読解練習 全20問（5パッセージ×各4問・著作権配慮オリジナル問題）
(function () {
  const passages = [
    {
      id: "r2_p01",
      genre: "Eメール・手紙",
      title: "Proposal for a Campus Reusable Cup System",
      body: [
        "Dear Ms. Watanabe (Student Services Director),",
        "I am writing on behalf of the Environmental Action Committee regarding the high volume of disposable paper coffee cups collected from campus bins every week. Last semester alone, our student-run café distributed over 12,000 single-use cups, most of which contain a thin plastic lining that prevents standard paper recycling.",
        "To address this issue without slowing down morning break lines, our committee proposes introducing a \"Borrow-and-Return\" stainless cup system. Students would pay a refundable 300-yen deposit on their first order, scan their student ID at the counter, and drop the used cup into smart collection boxes located near the library and main gate. Café staff would wash and sanitize all returned cups overnight.",
        "We surveyed 240 students last week, and 78 percent expressed willingness to participate if the deposit is fully returned when they graduate or withdraw from the system. Could we meet next Tuesday at 4:00 p.m. to discuss running a one-month trial in May?",
        "Sincerely, Naomi Kondo"
      ],
      ja: [
        "学生課長 渡辺様",
        "毎週学内のごみ箱から回収される使い捨て紙コーヒーカップの多さに関し、環境行動委員会を代表してご連絡いたします。昨学期だけでも、学生運営カフェでは12,000個以上の使い捨てカップが配布され、その大半には通常の紙リサイクルを妨げる薄いプラスチック加工が施されています。",
        "朝の休憩時間の行列を遅らせることなくこの課題を解決するため、当委員会は「借りて返す」ステンレスカップ制度の導入を提案します。生徒は初回注文時に返金可能な300円のデポジットを支払い、カウンターで学生証をスキャンし、図書館や正門近くに置かれた回収ボックスに使用済みカップを入れる仕組みです。カフェスタッフが夜間に返却カップを洗浄・消毒します。",
        "先週240名の生徒に調査したところ、卒業や利用終了時にデポジットが全額返金されるのであれば78%が参加したいと回答しました。5月に1か月間の試験導入を行うことについて、来週火曜日の午後4時にご相談させていただけないでしょうか。",
        "敬具 近藤奈央美"
      ],
      questions: [
        {
          q: "Why can't most of the café's paper cups be recycled normally?",
          choices: [
            "They are coated with a thin plastic layer inside.",
            "Students throw them into food waste containers.",
            "The campus bins are emptied only once a semester.",
            "They are too stained with coffee to sort."
          ],
          answerIdx: 0,
          clue: "most of which contain a thin plastic lining that prevents standard paper recycling.",
          exp: "薄いプラスチックの内張り（thin plastic lining）があるため通常の紙リサイクルができないと記されています。"
        },
        {
          q: "What happens to the 300-yen deposit under the committee's plan?",
          choices: [
            "Students get it back when they graduate or leave the program.",
            "It is used each month to buy stainless cups from students.",
            "Every cup drop-off deducts 50 yen for washing fees.",
            "It is donated automatically to the library fund."
          ],
          answerIdx: 0,
          clue: "if the deposit is fully returned when they graduate or withdraw from the system.",
          exp: "卒業または制度から抜ける際に全額返金される（refundable / fully returned）仕組みです。"
        },
        {
          q: "Where will students place their used stainless cups?",
          choices: [
            "Inside collection boxes near the library and main gate.",
            "In regular plastic recycling bins in classrooms.",
            "Directly inside the café dishwashers overnight.",
            "At the Student Services office desk."
          ],
          answerIdx: 0,
          clue: "drop the used cup into smart collection boxes located near the library and main gate.",
          exp: "図書館と正門付近の専用回収ボックス（collection boxes）に返却します。"
        },
        {
          q: "What is the main purpose of Naomi Kondo's email?",
          choices: [
            "To request a meeting about testing a reusable cup program.",
            "To complain about long waiting lines at the student café.",
            "To ask Ms. Watanabe to ban coffee sales on campus.",
            "To invite staff members to wash cups after school."
          ],
          answerIdx: 0,
          clue: "Could we meet next Tuesday at 4:00 p.m. to discuss running a one-month trial in May?",
          exp: "5月の1か月試験運用（one-month trial）について話し合う面談のお願いが目的です。"
        }
      ]
    },
    {
      id: "r2_p02",
      genre: "説明文・記事",
      title: "Biomimicry: Learning Design from Nature",
      body: [
        "For centuries, engineers looked mostly to steel, concrete, and mathematics when solving design problems. Today, however, a growing field called biomimicry encourages inventors to treat living organisms as experienced teachers that have perfected survival strategies over millions of years.",
        "One celebrated Japanese example involves high-speed passenger trains. Early bullet trains produced loud booming noises whenever they rushed out of narrow tunnels at over 270 kilometers per hour, disturbing nearby residents. Looking for a quieter nose shape, an engineer who also enjoyed birdwatching noticed how kingfishers dive smoothly from air into water with almost no splash. By redesigning the train's front nose to imitate the long, narrow curves of a kingfisher's beak, engineers not only reduced tunnel noise significantly but also cut electricity consumption by making the train more aerodynamic.",
        "Similar nature-inspired breakthroughs appear elsewhere: buildings modeled on termite mounds stay cool without heavy air conditioning, and hospital surfaces patterned after shark skin help slow the spread of bacteria without harsh chemicals."
      ],
      ja: [
        "何世紀もの間、技術者たちは設計上の課題を解決する際、主に鉄鋼やコンクリート、数学に頼ってきました。しかし今日、バイオミミクリー（生物模倣）と呼ばれる成長分野では、数百万年かけて生存戦略を磨き上げてきた生き物を熟練の教師と見なすことが発明家たちに促されています。",
        "日本で有名な例の1つは高速旅客列車に関するものです。初期の新幹線は時速270キロ以上で狭いトンネルから飛び出すたびに大きな轟音を発し、近隣住民を悩ませていました。より静かな先頭形状を探す中で、バードウォッチング好きでもあった技術者が、カワセミが空気中から水中へほとんど水しぶきを立てずに滑らかに飛び込む姿に着目しました。列車の先頭をカワセミのくちばしの細長い曲線に似せて再設計したことで、技術者たちはトンネルの騒音を大幅に減らしただけでなく、空気抵抗を減らして消費電力も削減しました。",
        "同様の自然から着想を得た革新は他の分野にも見られます。シロアリの塚を模した建物は強い冷房なしでも涼しく保たれ、サメの肌を模した病院の壁面は刺激の強い薬品を使わずに細菌の広がりを抑えるのに役立っています。"
      ],
      questions: [
        {
          q: "What problem did early high-speed bullet trains face?",
          choices: [
            "They created loud booming sounds when exiting narrow tunnels.",
            "They could not run smoothly during heavy rainstorms.",
            "Their engines consumed too much fuel inside city stations.",
            "They damaged bridges made of concrete and steel."
          ],
          answerIdx: 0,
          clue: "Early bullet trains produced loud booming noises whenever they rushed out of narrow tunnels at over 270 kilometers per hour",
          exp: "狭いトンネルを出る際の轟音（loud booming noises）が課題でした。"
        },
        {
          q: "How did imitating a kingfisher's beak improve the train besides reducing noise?",
          choices: [
            "It lowered electricity use by improving aerodynamics.",
            "It allowed trains to travel safely underwater.",
            "It made passenger seats much wider inside each car.",
            "It eliminated the need for steel tracks near towns."
          ],
          answerIdx: 0,
          clue: "not only reduced tunnel noise significantly but also cut electricity consumption by making the train more aerodynamic.",
          exp: "空気力学特性（aerodynamic）を高めたことで消費電力を削減（cut electricity consumption）できました。"
        },
        {
          q: "Why are some hospital surfaces modeled after shark skin?",
          choices: [
            "To slow bacterial growth without strong chemicals.",
            "To make walls easier to paint with bright colors.",
            "To keep indoor air cool during summer heat waves.",
            "To absorb loud sounds in crowded hallways."
          ],
          answerIdx: 0,
          clue: "hospital surfaces patterned after shark skin help slow the spread of bacteria without harsh chemicals.",
          exp: "強い化学薬品を使わずに細菌の拡散を抑える（slow the spread of bacteria）ためです。"
        },
        {
          q: "What is the main idea of the passage?",
          choices: [
            "Nature's designs offer smart solutions to modern engineering challenges.",
            "Birdwatching has become the most popular hobby among engineers.",
            "Modern cities should replace concrete buildings with wooden ones.",
            "High-speed trains are more efficient than any air transportation."
          ],
          answerIdx: 0,
          clue: "biomimicry encourages inventors to treat living organisms as experienced teachers that have perfected survival strategies",
          exp: "自然界の生き物の仕組み（バイオミミクリー）が現代工学の課題を解決する優れた手本になっているという内容です。"
        }
      ]
    },
    {
      id: "r2_p03",
      genre: "説明文・記事",
      title: "The Value of \"Productive Failure\" in Learning",
      body: [
        "Most classrooms follow a familiar pattern: a teacher demonstrates the exact formula or rule on the board, and students immediately practice applying it to ten similar exercises. While this direct instruction feels comfortable and efficient, educational psychologists have investigated an intriguing alternative known as \"productive failure.\"",
        "In a productive failure lesson, students are first given a challenging, unfamiliar problem before being taught the official method. Predictably, most groups struggle and fail to reach the perfect answer on their own. Only afterward does the teacher gather their partial ideas, explain why certain approaches fell short, and introduce the standard formula.",
        "Interestingly, experiments comparing both methods revealed that although productive-failure students initially felt frustrated, they later outperformed the direct-instruction group on tricky transfer problems requiring flexible thinking. Trying and failing first forces learners to notice gaps in their knowledge, making the eventual explanation far more memorable."
      ],
      ja: [
        "ほとんどの教室ではおなじみの流れがとられます。つまり、先生が黒板で正確な公式やルールを示し、生徒がすぐ似たような10題の演習に当てはめて練習するという流れです。この直接指導は快適で効率的に感じられますが、教育心理学者たちは「生産的失敗（Productive Failure）」として知られる興味深い別の手法を研究してきました。",
        "生産的失敗の授業では、公式の解法を教わる前に、まず生徒に難しく見慣れない課題が与えられます。予想通り、ほとんどのグループは苦戦し、自力では完璧な答えにたどり着けません。そのあとになって初めて、先生は生徒たちの部分的なアイデアを集め、なぜ特定のアプローチがうまくいかなかったかを説明し、標準的な公式を導入します。",
        "興味深いことに、両方の手法を比較した実験では、生産的失敗グループの生徒たちは最初こそフラストレーションを感じたものの、柔軟な思考を要する難しい応用問題では直接指導グループを上回る成績を収めました。先に試して失敗することで、学習者は自分の知識の穴に気づかざるを得なくなり、その後の解説がはるかに記憶に残りやすくなるのです。"
      ],
      questions: [
        {
          q: "What happens first in a \"productive failure\" classroom?",
          choices: [
            "Students tackle a hard new problem before learning the rule.",
            "Teachers solve ten example exercises on the board.",
            "Students memorize formulas silently for twenty minutes.",
            "Groups grade each other's homework without guidance."
          ],
          answerIdx: 0,
          clue: "students are first given a challenging, unfamiliar problem before being taught the official method.",
          exp: "公式のやり方を教わる前に、まず難しく見慣れない問題に取り組むのが特徴です。"
        },
        {
          q: "When does the teacher introduce the standard formula?",
          choices: [
            "After students struggle and share their partial attempts.",
            "Before dividing students into discussion groups.",
            "Only if every student solves the puzzle correctly.",
            "On the following week's written exam."
          ],
          answerIdx: 0,
          clue: "Only afterward does the teacher gather their partial ideas, explain why certain approaches fell short, and introduce the standard formula.",
          exp: "生徒が試行錯誤して部分的な考えを出したあと（Only afterward）に標準公式を導入します。"
        },
        {
          q: "In experiments, how did productive-failure students perform later?",
          choices: [
            "They did better on unfamiliar problems needing flexible thinking.",
            "They scored lower on all types of classroom quizzes.",
            "They finished simple exercises faster than anyone else.",
            "They refused to join group discussions in math class."
          ],
          answerIdx: 0,
          clue: "they later outperformed the direct-instruction group on tricky transfer problems requiring flexible thinking.",
          exp: "柔軟な思考が必要な応用問題（tricky transfer problems）で直接指導グループを上回りました。"
        },
        {
          q: "Why does trying and failing first improve long-term understanding?",
          choices: [
            "It makes learners aware of knowledge gaps before hearing the solution.",
            "It removes all frustration from studying complex subjects.",
            "It allows teachers to skip explaining difficult formulas.",
            "It cuts classroom homework time in half."
          ],
          answerIdx: 0,
          clue: "Trying and failing first forces learners to notice gaps in their knowledge, making the eventual explanation far more memorable.",
          exp: "自分の知識のギャップに気づくことで、その後の説明が記憶に深く刻まれるからです。"
        }
      ]
    },
    {
      id: "r2_p04",
      genre: "物語・体験談",
      title: "Restoring a Forgotten Local Train Line",
      body: [
        "Thirty years ago, the Yanagi Seaside Railway was nearly shut down after young residents moved away to bigger cities and daily passenger numbers dropped below four hundred. Rusty station signs faded, and wild weeds grew along the wooden platforms.",
        "Rather than letting the historic 18-kilometer line disappear, a small team of local shopkeepers, retired train drivers, and high school volunteers formed a preservation group. Knowing commuters alone could not cover maintenance costs, they looked for creative ways to invite travelers back. High school art students painted bright murals inside waiting rooms, while nearby farmers began selling fresh citrus juice and homemade rice balls right beside weekend train cars.",
        "Slowly, the cheerful slow-moving trains caught the attention of photographers and families seeking peaceful weekend trips. Today, passenger numbers have more than doubled, proving that local creativity can turn a struggling rural line into a proud regional treasure."
      ],
      ja: [
        "30年前、若い住民が大都市へ移り住み1日の乗客数が400人を下回ったことで、柳シーサイド鉄道は廃線寸前に追い込まれました。さびた駅名標は色あせ、木造ホームに沿って雑草が生い茂っていました。",
        "歴史ある18キロの路線が消えるのを黙って見る代わりに、地元の商店主や退職した運転士、高校生ボランティアの小さなチームが保存団体を結成しました。通勤客だけでは維持費をまかなえないと分かっていたため、彼らは旅行者を再び呼び込む独創的な方法を探しました。高校の美術部員が待合室の中に明るい壁画を描き、近くの農家たちは週末の列車のすぐそばで新鮮な柑橘ジュースや手作りおにぎりを売り始めました。",
        "ゆっくり走る明るい列車は、やがてのどかな週末旅行を求める写真家や家族連れの注目を集めました。今日では乗客数は2倍以上に増え、地域の創意工夫が苦境にあったローカル線を誇りある地域の宝へと変えられることを証明しています。"
      ],
      questions: [
        {
          q: "Why did the Yanagi Seaside Railway nearly close thirty years ago?",
          choices: [
            "Many young people left town and ridership fell sharply.",
            "A coastal storm destroyed all eighteen kilometers of track.",
            "A faster bullet train opened along the same wooden platforms.",
            "Farmers refused to let trains pass near their citrus orchards."
          ],
          answerIdx: 0,
          clue: "after young residents moved away to bigger cities and daily passenger numbers dropped below four hundred.",
          exp: "若い住民の転出と乗客数の大幅減少（below four hundred）が理由です。"
        },
        {
          q: "Why did the preservation group try to attract weekend travelers?",
          choices: [
            "Because regular commuters alone could not pay for upkeep.",
            "Because local shopkeepers wanted to stop running weekdays.",
            "Because farmers needed free rides to bigger cities.",
            "Because retired drivers refused to work Monday through Friday."
          ],
          answerIdx: 0,
          clue: "Knowing commuters alone could not cover maintenance costs, they looked for creative ways to invite travelers back.",
          exp: "通勤・通学客だけでは維持費（maintenance costs）をまかなえないため、観光客を呼び込む工夫をしました。"
        },
        {
          q: "How did high school students contribute to the station revival?",
          choices: [
            "Art students painted colorful murals inside waiting rooms.",
            "They drove slow trains along the coastal line.",
            "They printed tickets for photographers in big cities.",
            "They built concrete platforms to replace wooden ones."
          ],
          answerIdx: 0,
          clue: "High school art students painted bright murals inside waiting rooms",
          exp: "美術部員が待合室に明るい壁画（bright murals）を描きました。"
        },
        {
          q: "What has happened to passenger numbers on the railway today?",
          choices: [
            "They have more than doubled compared with thirty years ago.",
            "They remain slightly below four hundred passengers daily.",
            "They dropped again after weekend food stalls closed.",
            "They only rise during the winter school holidays."
          ],
          answerIdx: 0,
          clue: "Today, passenger numbers have more than doubled",
          exp: "現在では乗客数が2倍以上（more than doubled）に増えています。"
        }
      ]
    },
    {
      id: "r2_p05",
      genre: "説明文・記事",
      title: "The Hidden Life of Urban Soil",
      body: [
        "When people picture bustling ecosystems, they usually imagine tropical rainforests or coral reefs rather than the ground beneath city sidewalks. Yet beneath parks, roadside flowerbeds, and backyard gardens lies an astonishingly active world of urban soil.",
        "A single handful of healthy soil can hold billions of microscopic bacteria, helpful fungi, and tiny insects. These hidden workers break down fallen leaves into nutrients, filter pollutants out of rainwater before it reaches rivers, and store significant amounts of carbon underground. However, heavy foot traffic, concrete paving, and overuse of chemical fertilizers often compact city dirt, cutting off air and water from plant roots.",
        "To restore living soil, several municipalities have started composting autumn park leaves instead of burning them as trash. Spreading dark, nutrient-rich compost around street trees helps roots breathe, keeps trees healthier during dry summers, and brings unexpected biodiversity back into city blocks."
      ],
      ja: [
        "にぎやかな生態系を思い浮かべるとき、人はたいてい都市の歩道の下の地面ではなく、熱帯雨林やサンゴ礁を想像します。しかし公園や道端の花壇、裏庭の下には、驚くほど活発な「都市の土壌」の世界が広がっています。",
        "健康な土をひと握りすくうだけでも、何十億もの微生物の細菌や有益な菌類、小さな昆虫が含まれ得ます。これらの見えない働き手たちは、落ち葉を栄養分に分解し、川に届く前の雨水から汚染物質をろ過し、地中に相当量の炭素を蓄えます。しかし激しい人の通行やコンクリート舗装、化学肥料の使いすぎはしばしば都市の土を踏み固め、植物の根から空気や水を遮断してしまいます。",
        "生きた土を取り戻すため、いくつかの自治体は秋の公園の落ち葉をごみとして燃やす代わりに堆肥化し始めました。街路樹の周りに栄養豊富な黒い堆肥をまくことで、根が呼吸しやすくなり、乾燥した夏の間も木が健康を保ち、思いがけない生物多様性が街区に戻ってきます。"
      ],
      questions: [
        {
          q: "What important job do tiny organisms in healthy soil do?",
          choices: [
            "They break down leaves, filter rainwater, and store carbon.",
            "They turn concrete sidewalks into soft garden paths.",
            "They push chemical fertilizers upward toward street trees.",
            "They absorb sunlight from tropical rainforest plants."
          ],
          answerIdx: 0,
          clue: "break down fallen leaves into nutrients, filter pollutants out of rainwater before it reaches rivers, and store significant amounts of carbon",
          exp: "落ち葉の分解、雨水のろ過、炭素の貯蔵という3つの役割が挙げられています。"
        },
        {
          q: "How does compacted soil harm city plants and trees?",
          choices: [
            "It blocks air and water from reaching plant roots.",
            "It attracts too many songbirds to roadside flowerbeds.",
            "It causes autumn leaves to fall two months earlier.",
            "It increases the amount of rainwater flowing into rivers."
          ],
          answerIdx: 0,
          clue: "often compact city dirt, cutting off air and water from plant roots.",
          exp: "踏み固められた土は根への空気や水（air and water）を遮断してしまいます。"
        },
        {
          q: "What are some municipalities doing with autumn leaves now?",
          choices: [
            "Turning them into compost instead of burning them.",
            "Shipping them away to coral reef research centers.",
            "Burying them deep beneath paved highways.",
            "Mixing them with chemical fertilizers in parks."
          ],
          answerIdx: 0,
          clue: "started composting autumn park leaves instead of burning them as trash.",
          exp: "燃やさずに堆肥化（composting）しています。"
        },
        {
          q: "What happens when compost is spread around street trees?",
          choices: [
            "Roots breathe better and biodiversity returns to city blocks.",
            "Trees no longer need any rainwater during summer.",
            "Sidewalk paving cracks and disappears within a year.",
            "All microscopic bacteria leave the upper soil layer."
          ],
          answerIdx: 0,
          clue: "helps roots breathe, keeps trees healthier during dry summers, and brings unexpected biodiversity back into city blocks.",
          exp: "根が呼吸しやすくなり、街区に生物多様性が戻る効果が書かれています。"
        }
      ]
    }
  ];

  window.EIKEN_R_2 = [];
  passages.forEach((p) => {
    p.questions.forEach((item, qi) => {
      window.EIKEN_R_2.push({
        id: `${p.id}_q${qi + 1}`,
        passageId: p.id,
        qIndexInPassage: qi + 1,
        passageQuestionTotal: p.questions.length,
        grade: "2",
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
