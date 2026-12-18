// 英検3級・準2級・準2級＋・2級 英作文（ライティング）オリジナル練習問題＆解答例 全60問（各級15問）
// ※すべての英文・場面・人物名は過去問から転載せず独自に作成したオリジナル問題です。
(function () {
  function countWords(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean).length;
  }

  function makePrompt(cfg) {
    return {
      ...cfg,
      models: cfg.models.map(m => ({
        ...m,
        wordCount: countWords(m.text)
      }))
    };
  }

  window.EIKEN_WRITING_PROMPTS = [
    // ==================== 英検 3級 (15問：意見論述10問＋Eメール5問) ====================
    makePrompt({
      id: "ekw3_01",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "週末は外で過ごすのと家で過ごすのどちらが好き？",
      promptEn: "QUESTION: Do you like to spend your weekends outdoors or at home?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：週末は屋外で過ごすのと家で過ごすの、どちらが好きですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I like to spend my weekends ...", "I have two reasons.", "First, ...", "Second, ...", "It is good for my health."],
      models: [
        {
          stance: "屋外派（outdoors）の解答例",
          text: "I like to spend my weekends outdoors. I have two reasons. First, playing soccer in the park is very fun. Second, walking in the sun is good for my health.",
          ja: "私は週末を屋外で過ごすのが好きです。理由は2つあります。1つ目に、公園でサッカーをするのはとても楽しいです。2つ目に、太陽の下を歩くのは健康に良いです。",
          point: "結論 → I have two reasons. → First, ... → Second, ... の王道3級テンプレート。30語で語数も完璧です。"
        },
        {
          stance: "自宅派（at home）の解答例",
          text: "I like to spend my weekends at home. I have two reasons. First, I can relax and read comic books in my room. Second, I enjoy cooking lunch with my family.",
          ja: "私は週末を家で過ごすのが好きです。理由は2つあります。1つ目に、自分の部屋でリラックスしてマンガを読めます。2つ目に、家族と一緒に昼食を作るのが楽しいです。",
          point: "動詞 enjoy -ing や can を使って中学英語だけで自然かつ正確に表現しています（31語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_02",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "夏と冬、どちらの季節が好き？",
      promptEn: "QUESTION: Which season do you like better, summer or winter?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：夏と冬では、どちらの季節が好きですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I like ... better than ... .", "First, I can ...", "Second, I enjoy ...", "during the vacation"],
      models: [
        {
          stance: "夏派（summer）の解答例",
          text: "I like summer better than winter. I have two reasons. First, I can swim in the sea with my friends. Second, I love eating cold ice cream on hot days.",
          ja: "私は冬より夏の方が好きです。理由は2つあります。1つ目に、友だちと海で泳げます。2つ目に、暑い日に冷たいアイスクリームを食べるのが大好きです。",
          point: "like A better than B で質問に正確に答え、具体的な行動を2つ挙げています（30語）。"
        },
        {
          stance: "冬派（winter）の解答例",
          text: "I like winter better than summer. I have two reasons. First, I enjoy skiing with my father in Nagano. Second, eating hot soup after school makes me very happy.",
          ja: "私は夏より冬の方が好きです。理由は2つあります。1つ目に、父と長野でスキーをするのが楽しいです。2つ目に、放課後に温かいスープを食べるととても幸せになります。",
          point: "動名詞主語（eating hot soup ... makes me happy）が使えると文法評価が安定します（30語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_03",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "中学生は毎日英語を勉強するべき？",
      promptEn: "QUESTION: Do you think junior high school students should study English every day?\nWrite your opinion and TWO reasons in 25–35 words.",
      promptJa: "質問：中学生は毎日英語を勉強するべきだと思いますか？ あなたの意見と2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I think (that) ...", "I do not think (that) ...", "It is important to ...", "talk with people from other countries"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think junior high school students should study English every day. First, studying a little every day helps us remember new words. Second, English is useful when we travel abroad.",
          ja: "中学生は毎日英語を勉強するべきだと思います。1つ目に、毎日少しずつ勉強すると新しい単語を覚えるのに役立ちます。2つ目に、英語は海外旅行するときに役立ちます。",
          point: "remember new words / travel abroad という分かりやすい2理由で説得力があります（30語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think students should study English every day. First, they also need time for other subjects like math. Second, taking a rest on weekends is important for them.",
          ja: "生徒は毎日英語を勉強するべきだとは思いません。1つ目に、数学など他の教科の時間も必要です。2つ目に、週末に休むことも彼らにとって大切です。",
          point: "do not のように短縮形を使わずに書くと語数も稼ぎやすく丁寧な印象になります（30語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_04",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "将来行ってみたい国はどこ？",
      promptEn: "QUESTION: Which foreign country would you like to visit in the future?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：将来、どの外国を訪れてみたいですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I would like to visit ...", "I have two reasons.", "First, I want to see ...", "Second, I want to try ..."],
      models: [
        {
          stance: "オーストラリア（Australia）の解答例",
          text: "I would like to visit Australia in the future. First, I want to see cute koalas and kangaroos in nature. Second, I want to practice speaking English with local people.",
          ja: "将来オーストラリアを訪れてみたいです。1つ目に、自然の中でかわいいコアラやカンガルーを見たいです。2つ目に、現地の人と英語を話す練習をしたいです。",
          point: "would like to visit で質問の表現をそのまま活用すると文法ミスが減ります（30語）。"
        },
        {
          stance: "イタリア（Italy）の解答例",
          text: "I would like to visit Italy in the future. First, I love pizza and pasta, so I want to eat real Italian food. Second, I want to see famous old buildings.",
          ja: "将来イタリアを訪れてみたいです。1つ目に、ピザとパスタが大好きなので本場のイタリア料理を食べたいです。2つ目に、有名な古い建物を見たいです。",
          point: "食文化と観光名所という2つの視点はどの国にも応用しやすい万能パターンです（31語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_05",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "図書館と自分の部屋、どちらで勉強しやすい？",
      promptEn: "QUESTION: Do you prefer to study at a library or in your own room?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：図書館と自分の部屋では、どちらで勉強する方が好きですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I prefer to study ...", "First, it is very quiet.", "Second, I can use ...", "focus on my homework"],
      models: [
        {
          stance: "図書館派（library）の解答例",
          text: "I prefer to study at a library. I have two reasons. First, it is very quiet, so I can focus on my homework. Second, I can use many useful dictionaries there.",
          ja: "私は図書館で勉強する方が好きです。理由は2つあります。1つ目に、とても静かなので宿題に集中できます。2つ目に、そこでたくさんの役立つ辞書を使えます。",
          point: "quiet → focus on（集中できる）という因果関係が so で明確につながっています（31語）。"
        },
        {
          stance: "自室派（own room）の解答例",
          text: "I prefer to study in my own room. First, I do not need to carry heavy textbooks outside. Second, I can read English sentences aloud without bothering anyone.",
          ja: "私は自分の部屋で勉強する方が好きです。1つ目に、重い教科書を外へ運ぶ必要がありません。2つ目に、誰の迷惑にもならず英語の文を音読できます。",
          point: "without -ing「〜せずに」が使えると表現の幅がぐっと広がります（28語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_06",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "料理を学ぶことは大切？",
      promptEn: "QUESTION: Do you think it is important for students to learn how to cook?\nWrite your opinion and TWO reasons in 25–35 words.",
      promptJa: "質問：生徒が料理の仕方を学ぶことは大切だと思いますか？ あなたの意見と2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I think it is important to ...", "First, we can make healthy meals.", "Second, we can help our parents.", "save money"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think it is important for students to learn how to cook. First, they can make healthy meals for themselves. Second, cooking at home helps families save money.",
          ja: "生徒が料理を学ぶことは大切だと思います。1つ目に、自分のために健康的な食事を作れます。2つ目に、家で料理をすると家族の節約になります。",
          point: "「健康」と「お金の節約」は英検ライティングで最も使いやすい鉄板の2理由です（28語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think students need to learn cooking now. First, they are very busy with school classes and club activities. Second, they can easily learn it after they grow up.",
          ja: "生徒が今料理を学ぶ必要があるとは思いません。1つ目に、授業や部活でとても忙しいからです。2つ目に、大人になってからでも簡単に学べるからです。",
          point: "「今は忙しい」「あとから学べる」という反対理由の型も非常に便利です（31語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_07",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "ペットを飼うのは良いこと？",
      promptEn: "QUESTION: Do you think having a pet is good for children?\nWrite your opinion and TWO reasons in 25–35 words.",
      promptJa: "質問：ペットを飼うことは子どもにとって良いことだと思いますか？ あなたの意見と2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I think having a pet is ...", "First, children can learn ...", "Second, playing with pets ...", "take care of"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think having a pet is good for children. First, taking care of animals teaches them kindness. Second, playing with a dog or cat makes them feel happy every day.",
          ja: "ペットを飼うことは子どもにとって良いと思います。1つ目に、動物の世話をすることで優しさを学べます。2つ目に、犬やネコと遊ぶと毎日幸せな気持ちになります。",
          point: "take care of「世話をする」をうまく使ったわかりやすい3級満点モデル（30語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think having a pet is always good for children. First, taking care of pets costs a lot of money. Second, some children are too busy to walk dogs.",
          ja: "ペットを飼うことが子どもにとって常に良いとは思いません。1つ目に、ペットの世話にはたくさんお金がかかります。2つ目に、犬の散歩をするには忙しすぎる子どももいます。",
          point: "too ... to 〜「〜するには…すぎる」を使った自然な構成です（31語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_08",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "紙の本と電子書籍、どちらが好き？",
      promptEn: "QUESTION: Do you prefer reading paper books or e-books?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：紙の本と電子書籍では、どちらを読む方が好きですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I prefer reading ...", "First, paper books are easy on my eyes.", "Second, e-books are easy to carry.", "turn the pages"],
      models: [
        {
          stance: "紙の本派（paper books）の解答例",
          text: "I prefer reading paper books. I have two reasons. First, paper books are easier on my eyes than screens. Second, I can easily write notes on the pages.",
          ja: "私は紙の本を読む方が好きです。理由は2つあります。1つ目に、紙の本は画面より目に優しいです。2つ目に、ページに簡単にメモを書き込めます。",
          point: "「目に優しい」「書き込める」の2点は他のICT系テーマにも流用できます（29語）。"
        },
        {
          stance: "電子書籍派（e-books）の解答例",
          text: "I prefer reading e-books. I have two reasons. First, I can carry many books on one light tablet. Second, I can buy and read new books anytime at home.",
          ja: "私は電子書籍を読む方が好きです。理由は2つあります。1つ目に、1台の軽いタブレットで何冊も持ち歩けます。2つ目に、家でいつでも新しい本を買って読めます。",
          point: "carry many books / anytime at home と利便性を分かりやすく述べています（30語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_09",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "運動部と文化部、どちらがおすすめ？",
      promptEn: "QUESTION: Do you like sports clubs or culture clubs at school?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：学校では運動部と文化部のどちらが好きですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I like ... clubs better.", "First, we can become strong and healthy.", "Second, we can make good friends.", "learn new skills"],
      models: [
        {
          stance: "運動部派（sports clubs）の解答例",
          text: "I like sports clubs better. I have two reasons. First, playing sports every day helps me stay strong and healthy. Second, winning games with teammates is very exciting.",
          ja: "私は運動部の方が好きです。理由は2つあります。1つ目に、毎日スポーツをすると強く健康でいられます。2つ目に、チームメートと試合に勝つのはとてもワクワクします。",
          point: "stay strong and healthy と exciting で前向きな理由が2つそろっています（29語）。"
        },
        {
          stance: "文化部派（culture clubs）の解答例",
          text: "I like culture clubs better. I have two reasons. First, I can enjoy drawing or playing music in a calm room. Second, I still have enough energy to study at home.",
          ja: "私は文化部の方が好きです。理由は2つあります。1つ目に、落ち着いた部屋で絵を描いたり音楽を演奏したりできます。2つ目に、家で勉強する体力も十分残ります。",
          point: "enough energy to study のように不定詞を自然に使えています（31語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_10",
      grade: "3",
      taskType: "意見論述",
      wordMin: 25,
      wordMax: 35,
      title: "都会と田舎、どちらに住みたい？",
      promptEn: "QUESTION: Would you like to live in a big city or in the countryside?\nWrite your answer and TWO reasons in 25–35 words.",
      promptJa: "質問：大都会と田舎では、どちらに住みたいですか？ あなたの答えと2つの理由を25〜35語で書きなさい。",
      usefulPhrases: ["I would like to live in ...", "First, it is very convenient.", "Second, there is beautiful nature.", "fresh air and quiet nights"],
      models: [
        {
          stance: "都会派（big city）の解答例",
          text: "I would like to live in a big city. First, there are many shops, museums, and restaurants near stations. Second, taking trains makes it easy to go anywhere.",
          ja: "私は大都会に住みたいです。1つ目に、駅の近くにたくさんのお店や美術館、レストランがあります。2つ目に、電車に乗ればどこへでも簡単に行けます。",
          point: "there are 〜 と makes it easy to 〜 を使った読みやすい英文です（29語）。"
        },
        {
          stance: "田舎派（countryside）の解答例",
          text: "I would like to live in the countryside. First, the air is very clean and I can see many stars at night. Second, people there are kind and friendly.",
          ja: "私は田舎に住みたいです。1つ目に、空気がとてもきれいで夜にはたくさんの星が見えます。2つ目に、そこの人たちは親切で親しみやすいです。",
          point: "きれいな空気・星・人の優しさという中学単語だけでしっかり書ける模範解答（30語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_11",
      grade: "3",
      taskType: "Eメール",
      wordMin: 15,
      wordMax: 25,
      title: "【Eメール】海外の友人からの週末の質問への返信",
      promptEn: "From: Oliver\nHi! I heard you visited a new aquarium last Sunday. What animals did you see there? Also, what did you eat for lunch?\nYour friend, Oliver\n\nWrite a reply to Oliver answering BOTH questions (15–25 words, excluding Hi Oliver, and Best wishes,).",
      promptJa: "オリバーからのメール：「やあ！先週の日曜に新しい水族館へ行ったんだってね。そこでどんな動物を見たの？あと、お昼は何を食べたの？」2つの質問に答える返信を15〜25語で書きなさい。",
      usefulPhrases: ["Thank you for your e-mail.", "I saw ...", "For lunch, I ate ...", "It was very delicious."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. I saw penguins and dolphins at the aquarium. For lunch, I ate curry and rice. It was very delicious.",
          ja: "メールありがとう。水族館でペンギンとイルカを見たよ。お昼はカレーライスを食べたんだ。とてもおいしかったよ。",
          point: "2つの質問（見た動物・昼食）に過去形で正確に答えています（24語）。"
        },
        {
          stance: "簡潔な解答例",
          text: "I am glad to get your e-mail. I saw colorful fish and sea turtles. For lunch, I had tasty sandwiches near the sea.",
          ja: "メールをもらえてうれしいよ。カラフルな魚とウミガメを見たんだ。お昼は海の近くでおいしいサンドイッチを食べたよ。",
          point: "質問された2点を漏れなく過去形で答え、語数も23語でちょうど良いです。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_12",
      grade: "3",
      taskType: "Eメール",
      wordMin: 15,
      wordMax: 25,
      title: "【Eメール】夏休みの予定を聞く友人への返信",
      promptEn: "From: Clara\nHi! Summer vacation starts next week! Where are you going to go during the vacation? Also, who are you going with?\nBest, Clara\n\nWrite a reply to Clara answering BOTH questions in 15–25 words.",
      promptJa: "クララからのメール：「やあ！来週から夏休みだね！休み中はどこへ行く予定？あと、誰と行くの？」2つの質問に答える返信を15〜25語で書きなさい。",
      usefulPhrases: ["Thank you for your message.", "I am going to go to ...", "I am going with ...", "I am very excited."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. I am going to visit Okinawa during the vacation. I am going with my family. I am very excited.",
          ja: "メールありがとう。休み中は沖縄へ行く予定だよ。家族と一緒に行くんだ。とてもワクワクしているよ。",
          point: "be going to で未来の予定を正しく答え、2つの質問を過不足なくカバー（24語）。"
        },
        {
          stance: "別パターン解答例",
          text: "I am happy to hear from you. I will go to my grandparents' house in Nagano with my older brother. We will go fishing.",
          ja: "連絡をもらえてうれしいよ。兄と一緒に長野の祖父母の家へ行くつもりだよ。釣りをする予定なんだ。",
          point: "場所と同行者を1文にまとめ、楽しみな活動も一言添えて23語に収めています。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_13",
      grade: "3",
      taskType: "Eメール",
      wordMin: 15,
      wordMax: 25,
      title: "【Eメール】学校行事について尋ねる友人への返信",
      promptEn: "From: Noah\nHi! You said your school had a sports day last month. Which event did you join? Also, how was the weather on that day?\nSee you, Noah\n\nWrite a reply to Noah answering BOTH questions in 15–25 words.",
      promptJa: "ノアからのメール：「やあ！先月学校で運動会があったって言ってたね。どの種目に出たの？あと、その日の天気はどうだった？」2つの質問に答える返信を15〜25語で書きなさい。",
      usefulPhrases: ["Thank you for your e-mail.", "I joined ...", "The weather was ...", "We had a great time."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. I joined the relay race on sports day. The weather was sunny and warm, so everyone enjoyed it.",
          ja: "メールありがとう。運動会ではリレーに参加したよ。天気は晴れて暖かかったので、みんな楽しめたよ。",
          point: "参加種目（relay race）と天気（sunny and warm）を明確に回答（23語）。"
        },
        {
          stance: "別パターン解答例",
          text: "Thanks for writing to me. I ran in the 100-meter race. It was cloudy in the morning, but it became sunny later.",
          ja: "メールを書いてくれてありがとう。100メートル走に出たよ。朝は曇りだったけど、あとから晴れたんだ。",
          point: "天気の変化も自然な中学英語で表現できています（22語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_14",
      grade: "3",
      taskType: "Eメール",
      wordMin: 15,
      wordMax: 25,
      title: "【Eメール】好きなスポーツを尋ねる友人への返信",
      promptEn: "From: Mia\nHi! I joined a volleyball club this year. What sport do you like playing? Also, when do you usually play it?\nYour friend, Mia\n\nWrite a reply to Mia answering BOTH questions in 15–25 words.",
      promptJa: "ミアからのメール：「やあ！今年バレーボール部に入ったの。あなたは何のスポーツをするのが好き？あと、普段いつそれをするの？」2つの質問に答える返信を15〜25語で書きなさい。",
      usefulPhrases: ["That is great!", "I like playing ...", "I usually play it on ...", "with my classmates"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "That is great! I like playing basketball very much. I usually play it on Saturdays and Sundays with my friends at the park.",
          ja: "それはすごいね！私はバスケットボールをするのがとても好きだよ。普段は土日に公園で友だちとしているんだ。",
          point: "冒頭で相手の近況に反応（That is great!）するとEメールらしさがアップします（23語）。"
        },
        {
          stance: "別パターン解答例",
          text: "Volleyball sounds fun! I like playing badminton. I usually practice it every day after school in the gym with my club members.",
          ja: "バレーボール楽しそうだね！私はバドミントンをするのが好きだよ。普段は毎日放課後に体育館で部員と練習しているよ。",
          point: "スポーツ名と頻度・時間帯をシンプルにまとめた好解答です（22語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw3_15",
      grade: "3",
      taskType: "Eメール",
      wordMin: 15,
      wordMax: 25,
      title: "【Eメール】お気に入りの料理を尋ねる友人への返信",
      promptEn: "From: Lucas\nHi! I am learning how to make Japanese food. What is your favorite Japanese dish? Also, why do you like it?\nBest wishes, Lucas\n\nWrite a reply to Lucas answering BOTH questions in 15–25 words.",
      promptJa: "ルーカスからのメール：「やあ！日本料理の作り方を習っているんだ。あなたの一番好きな日本料理は何？あと、どうしてそれが好きなの？」2つの質問に答える返信を15〜25語で書きなさい。",
      usefulPhrases: ["Thank you for your e-mail.", "My favorite Japanese dish is ...", "I like it because ...", "It is easy to make."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. My favorite Japanese dish is ramen. I like it because the soup is very tasty and warms me up.",
          ja: "メールありがとう。一番好きな日本料理はラーメンだよ。スープがとてもおいしくて体を温めてくれるから好きなんだ。",
          point: "because を使って「なぜ好きか」をわかりやすく説明しています（24語）。"
        },
        {
          stance: "別パターン解答例",
          text: "I am glad you like Japanese food! My favorite dish is miso soup because it is healthy and goes well with rice.",
          ja: "日本料理が好きでうれしいよ！僕のお気に入りはみそ汁だよ。健康的だしご飯によく合うからね。",
          point: "goes well with「〜によく合う」を使うととても自然な英語になります（22語）。"
        }
      ]
    }),

    // ==================== 英検 準2級 (15問：意見論述10問＋Eメール5問) ====================
    makePrompt({
      id: "ekwp2_01",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "高校生はアルバイトをするべきか？",
      promptEn: "QUESTION: Do you think it is a good idea for high school students to have part-time jobs?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：高校生がアルバイトをするのは良い考えだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think it is a good idea for ... to ...", "First, ...", "Second, ...", "For these reasons, ...", "learn how to manage money"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think it is a good idea for high school students to have part-time jobs. First, they can learn the value of money and how to manage it carefully. Second, working with customers and older coworkers helps them improve their communication skills. For these reasons, having a part-time job is a great experience for students.",
          ja: "高校生がアルバイトをするのは良い考えだと思います。1つ目に、お金の価値と慎重な管理方法を学べます。2つ目に、客や年上の同僚と働くことでコミュニケーション力を高められます。これらの理由から、アルバイトは生徒にとって素晴らしい経験です。",
          point: "結論 → First → Second → For these reasons の4部構成で57語。準2級で高得点が狙える模範構成です。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think it is a good idea for high school students to have part-time jobs. First, they need enough time to study for exams and prepare for their future careers. Second, working late at night can make them too tired to focus in class. Therefore, high school students should focus on school life.",
          ja: "高校生がアルバイトをするのは良い考えだとは思いません。1つ目に、試験勉強や将来の進路準備に十分な時間が必要です。2つ目に、夜遅くまで働くと疲れて授業に集中できなくなります。したがって、高校生は学校生活に集中すべきです。",
          point: "too tired to focus や Therefore を用いた論理的な反対意見（57語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_02",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "学校はオンライン授業をもっと導入すべきか？",
      promptEn: "QUESTION: Do you think schools should use online classes more often?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：学校はオンライン授業をもっと頻繁に活用するべきだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think schools should ...", "First, students can ...", "In addition, ...", "save commuting time", "face-to-face communication"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think schools should use online classes more often. First, students can save commuting time and use that extra time for studying or resting at home. In addition, recorded online lessons allow students to review difficult parts as many times as they need. For these reasons, online classes are very helpful for learners.",
          ja: "学校はオンライン授業をもっと活用すべきだと思います。1つ目に、生徒は通学時間を節約し、その時間を家庭学習や休息に使えます。さらに、録画されたオンライン授業なら難しい箇所を必要なだけ復習できます。これらの理由から、オンライン授業は学習者にとても役立ちます。",
          point: "In addition / allow O to 〜 / as many times as を使いこなした54語の高得点解答。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think schools should use online classes more often. First, looking at a computer screen for many hours is bad for students' eyes and health. Second, students have fewer chances to talk face to face with their classmates and teachers. Therefore, regular classroom lessons are much better for high school students.",
          ja: "学校がオンライン授業をもっと増やすべきだとは思いません。1つ目に、長時間パソコン画面を見るのは生徒の目や健康に悪いです。2つ目に、クラスメートや先生と対面で話す機会が減ります。したがって、通常の教室での授業の方が高校生にはずっと良いです。",
          point: "「健康への影響」＋「対面コミュニケーション減少」という説得力抜群の2軸（55語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_03",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "博物館や美術館は子ども無料にすべきか？",
      promptEn: "QUESTION: Do you think museums should be free for children and students?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：博物館や美術館は子どもや学生に対して無料にするべきだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think museums should be free ...", "First, more young people will ...", "Second, ...", "learn about history and culture", "maintain the buildings"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think museums should be free for children and students. First, more young people will visit them and learn about history, science, and art outside school. Second, families with many children can enjoy educational trips without worrying about high costs. For these reasons, free admission for students is a wonderful idea.",
          ja: "博物館や美術館は子どもや学生に無料にすべきだと思います。1つ目に、より多くの若者が訪れ、学校外で歴史や科学、芸術を学べます。2つ目に、子どもの多い家庭も高い費用を気にせず教育的な外出を楽しめます。これらの理由から、学生の入場無料は素晴らしい考えです。",
          point: "without worrying about「〜を心配せずに」と free admission が高評価語彙（53語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think museums should be completely free for students. First, museums need enough money to repair old artworks and keep their buildings clean and safe. Second, if people pay a small entrance fee, they may value the exhibitions more carefully. Therefore, charging a low student price is more reasonable.",
          ja: "博物館を学生に完全無料にすべきだとは思いません。1つ目に、古い美術品を修復し建物を清潔・安全に保つには十分な資金が必要です。2つ目に、少額でも入場料を払えば展示をより大切に鑑賞するかもしれません。したがって、安い学生料金を取る方が合理的です。",
          point: "「維持費の確保」と「低額料金という折衷案」で論理性に厚みがあります（53語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_04",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "学校の制服は必要か？",
      promptEn: "QUESTION: Do you think it is better for students to wear school uniforms?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：生徒は学校の制服を着る方が良いと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think it is better to ...", "First, students do not have to ...", "Second, ...", "feel a sense of belonging", "express their individuality"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think it is better for students to wear school uniforms. First, they do not have to spend time choosing clothes every morning, which makes getting ready much easier. Second, uniforms help parents save money because students do not need many fashionable outfits. For these reasons, school uniforms are very practical.",
          ja: "生徒は学校の制服を着る方が良いと思います。1つ目に、毎朝服を選ぶ時間をかけずに済み、支度がとても楽になります。2つ目に、流行の服を何着も買う必要がないので親の節約にもなります。これらの理由から、学校の制服はとても実用的です。",
          point: "非制限用法 which makes ... を使った洗練された53語のエッセイ。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think it is better for students to wear school uniforms. First, wearing their own clothes lets students express their individuality and creativity every day. Second, they can easily choose comfortable clothes that match the weather, such as hot summers or cold winters. Therefore, free dress codes are better.",
          ja: "生徒が制服を着る方が良いとは思いません。1つ目に、私服を着ることで生徒は毎日自分の個性や創造性を表現できます。2つ目に、暑い夏や寒い冬など天気に合った快適な服を簡単に選べます。したがって、服装自由の方が良いです。",
          point: "express their individuality「個性を表現する」は準2級〜2級で重宝する語彙（53語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_05",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "公共交通機関をもっと利用するべきか？",
      promptEn: "QUESTION: Do you think people should use public transportation more often instead of cars?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：人々は車の代わりに公共交通機関をもっと利用するべきだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think people should ...", "First, it helps reduce air pollution.", "Second, ...", "traffic jams", "in rural areas"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think people should use public transportation more often instead of cars. First, trains and buses carry many passengers at once, which helps reduce air pollution and protect the environment. Second, using fewer cars will decrease heavy traffic jams in big cities. For these reasons, public transportation is better for society.",
          ja: "人々は車の代わりに公共交通機関をもっと使うべきだと思います。1つ目に、電車やバスは一度に大勢を運べるため大気汚染を減らし環境を守れます。2つ目に、車が減れば大都市の深刻な渋滞も減少します。これらの理由から、公共交通は社会にとってより良いです。",
          point: "reduce air pollution / decrease traffic jams と環境・都市問題の2理由が鮮明（54語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think everyone should always use public transportation instead of cars. First, in rural areas, buses and trains do not run frequently enough for daily shopping or hospital visits. Second, cars are much more convenient for families with small children or elderly people. Therefore, cars remain necessary for many people.",
          ja: "すべての人が常に車の代わりに公共交通を使うべきだとは思いません。1つ目に、地方では買い物や通院に十分な本数のバスや電車がありません。2つ目に、小さな子どもや高齢者がいる家庭には車の方がずっと便利です。したがって、車は多くの人に依然として必要です。",
          point: "rural areas「地方」の視点を取り入れた現実的で説得力のある反対意見（54語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_06",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "キャッシュレス決済はもっと普及すべきか？",
      promptEn: "QUESTION: Do you think more shops should accept cashless payments?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：もっと多くのお店がキャッシュレス決済に対応するべきだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think more shops should ...", "First, paying by smartphone is ...", "Second, ...", "foreign tourists", "spend too much money"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think more shops should accept cashless payments. First, paying with cards or smartphones is much faster than counting coins, so customers do not have to wait in long lines. Second, cashless systems make shopping much easier for foreign tourists visiting Japan. For these reasons, cashless payments should become more common.",
          ja: "もっと多くの店がキャッシュレス決済に対応すべきだと思います。1つ目に、カードやスマホ払いは小銭を数えるよりずっと速く、客が長い列で待たずに済みます。2つ目に、訪日外国人観光客にとっても買い物がずっと楽になります。これらの理由から、キャッシュレス決済はさらに広まるべきです。",
          point: "時短＋訪日観光客への利便性という現代的な2つの理由で54語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think all shops need to adopt cashless payments. First, small local stores have to pay high system fees, which can hurt their business. Second, some elderly customers find smartphone apps confusing and feel safer using cash. Therefore, shops should be free to keep accepting only cash if needed.",
          ja: "すべての店がキャッシュレス決済を導入する必要があるとは思いません。1つ目に、小さな個人店は高い手数料を払わねばならず経営の負担になります。2つ目に、スマホアプリを難しく感じ現金の方が安心な高齢者もいます。したがって、必要なら現金のみを続けられるべきです。",
          point: "手数料負担と高齢者への配慮というバランスの取れた反論（54語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_07",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "高校生は海外留学を経験するべきか？",
      promptEn: "QUESTION: Do you think it is good for high school students to study abroad?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：高校生が海外留学をするのは良いことだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think it is good for ...", "First, they can improve ...", "Second, ...", "understand different cultures", "become more independent"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think it is good for high school students to study abroad. First, living in another country helps them improve their foreign language skills quickly through daily conversation. Second, meeting people from different backgrounds teaches them to respect other cultures and become more independent. Therefore, studying abroad is a valuable experience.",
          ja: "高校生が留学するのは良いことだと思います。1つ目に、他国で暮らすことで日常会話を通じて語学力を素早く伸ばせます。2つ目に、異なる背景の人と出会うことで異文化を尊重しより自立できるようになります。したがって、留学は貴重な経験です。",
          point: "語学力向上＋異文化理解・自立心の2軸で準2級の王道解答（54語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think high school students have to study abroad. First, studying in a foreign country is very expensive, so it puts a heavy burden on families. Second, students today can easily practice languages with foreign teachers online from home. For these reasons, studying abroad is not necessary for everyone.",
          ja: "高校生が必ずしも留学する必要はないと思います。1つ目に、海外留学は非常に高額で家族に大きな負担をかけます。2つ目に、今の生徒は自宅からオンラインで外国人講師と簡単に語学練習ができます。これらの理由から、全員に留学が必要なわけではありません。",
          point: "費用面とオンライン代替手段の指摘が的確（53語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_08",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "学校でボランティア活動を必修にすべきか？",
      promptEn: "QUESTION: Do you think high school students should take part in volunteer activities?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：高校生はボランティア活動に参加するべきだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think high school students should ...", "First, they can help ...", "Second, ...", "local community", "feel proud of themselves"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think high school students should take part in volunteer activities. First, helping elderly people or cleaning local parks makes their community a better place to live. Second, working together with people of different ages gives students valuable social skills and confidence. For these reasons, volunteer work is very meaningful.",
          ja: "高校生はボランティア活動に参加すべきだと思います。1つ目に、高齢者支援や地域の公園清掃は地域をより住みよくします。2つ目に、異世代の人と協力することで貴重な社会性や自信が身につきます。これらの理由から、ボランティアはとても意義深いです。",
          point: "地域貢献＋本人の成長という2視点で構成された53語の良質な解答。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think all high school students should be required to do volunteer work. First, many students already have tight schedules with classes, homework, and club activities. Second, volunteer activities are most meaningful when people join them freely, not because they are forced. Therefore, participation should remain optional.",
          ja: "すべての高校生にボランティアを義務づけるべきだとは思いません。1つ目に、多くの生徒は授業・宿題・部活ですでに多忙です。2つ目に、ボランティアは強制されてではなく自発的に参加してこそ最も意義があります。したがって、参加は任意のままにすべきです。",
          point: "「自発性（freely / optional）」という鋭い視点で説得力抜群（52語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_09",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "公園や地域にもっと図書館・読書スペースを増やすべきか？",
      promptEn: "QUESTION: Do you think towns should build more public libraries?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：自治体はもっと公立図書館を増やすべきだと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think towns should ...", "First, people of all ages can ...", "Second, ...", "read books for free", "quiet place to study"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think towns should build more public libraries. First, people of all ages can borrow books and magazines for free, which encourages everyone to read more. Second, libraries provide a safe and quiet space where students can concentrate on their studies after school. For these reasons, having more libraries benefits the community.",
          ja: "自治体はもっと公立図書館を増やすべきだと思います。1つ目に、あらゆる年代の人が無料で本や雑誌を借りられ読書が促進されます。2つ目に、放課後に生徒が集中して勉強できる安全で静かな場を提供します。これらの理由から、図書館が増えると地域に利益があります。",
          point: "関係副詞 where や for free / benefits the community が自然に決まっています（55語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think towns need to build more public libraries. First, constructing and maintaining new buildings costs a great deal of tax money. Second, more people now read e-books and search for information online using their smartphones. Therefore, towns should invest in digital library services instead of new buildings.",
          ja: "自治体が新しい公立図書館をさらに建てる必要があるとは思いません。1つ目に、新設と維持には多額の税金がかかります。2つ目に、今ではスマホで電子書籍や情報を読む人が増えています。したがって、新館ではなく電子図書館サービスに投資すべきです。",
          point: "代替案（digital library services）で締めくくる構成がとてもスマートです（53語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_10",
      grade: "pre2",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "スポーツ観戦はスタジアムとテレビのどちらが良い？",
      promptEn: "QUESTION: Do you think it is better to watch sports at a stadium or on TV?\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "質問：スポーツ観戦はスタジアムとテレビのどちらが良いと思いますか？ あなたの意見と2つの理由を50〜60語で書きなさい。",
      usefulPhrases: ["I think it is better to ...", "First, at a stadium ...", "Second, on TV ...", "feel the excitement", "slow-motion replays"],
      models: [
        {
          stance: "スタジアム派（stadium）の解答例",
          text: "I think it is better to watch sports at a stadium. First, cheering together with thousands of other fans creates amazing excitement that you cannot experience at home. Second, seeing the players move right in front of you makes the game feel much more powerful. For these reasons, stadium viewing is unforgettable.",
          ja: "スポーツはスタジアムで観戦する方が良いと思います。1つ目に、何千人ものファンと一緒に応援することで家では味わえない興奮が生まれます。2つ目に、目の前で選手の動きを見ることで試合がずっと迫力あるものになります。これらの理由から、スタジアム観戦は忘れられない体験です。",
          point: "臨場感と一体感を具体語彙でしっかり表現しています（54語）。"
        },
        {
          stance: "テレビ派（TV）の解答例",
          text: "I think it is better to watch sports on TV. First, viewers can save money on tickets and travel costs while relaxing comfortably at home. Second, television broadcasts show close-up shots and slow-motion replays, making it easier to understand important plays. Therefore, watching sports on TV is more enjoyable for me.",
          ja: "スポーツはテレビで観る方が良いと思います。1つ目に、家でくつろぎながらチケット代や交通費を節約できます。2つ目に、テレビ中継はアップ映像やスロー再生があり重要なプレーを理解しやすいです。したがって、私にはテレビ観戦の方が楽しめます。",
          point: "分詞構文 making it easier to 〜 を入れたハイレベルな54語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_11",
      grade: "pre2",
      taskType: "Eメール",
      wordMin: 40,
      wordMax: 50,
      title: "【Eメール】地域のフードフェスティバルへ誘われた友人への返信",
      promptEn: "From: Daniel\nHi! I'm excited to tell you that our town is holding [an international food festival] next month. I want to visit it with my family. Have you ever been to a food festival? Also, what kind of food would you like to try there?\nBest, Daniel\n\nWrite a reply to Daniel (40–50 words) including:\n1) TWO questions about the underlined part [an international food festival]\n2) Answers to Daniel's questions.",
      promptJa: "ダニエルからのメール：「来月、町で【国際フードフェスティバル】が開かれるんだ！家族と行きたいな。フードフェスティバルに行ったことある？どんな料理を食べてみたい？」下線部に関する2つの質問と、ダニエルの質問への答えを含めて40〜50語で返信しなさい。",
      usefulPhrases: ["Thank you for your e-mail.", "How many countries ...?", "Where will it be held?", "I have been to ...", "I would like to try ..."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. The international food festival sounds wonderful! How many countries will have food stalls there? Also, is there an entrance fee? Yes, I went to a local food festival last autumn and really enjoyed it. I would love to try spicy Thai noodles there.",
          ja: "メールありがとう。国際フードフェスティバル、素敵だね！何カ国が屋台を出すの？あと、入場料はあるの？うん、去年の秋に地元のフードフェスに行ってすごく楽しんだよ。そこではスパイシーなタイの麺料理を食べてみたいな。",
          point: "下線部への2つの質問（国数・入場料）＋相手からの2つの質問への返答をすべて含めた49語の満点構成！"
        },
        {
          stance: "別パターン解答例",
          text: "I am glad to hear from you. That festival sounds fun! Where will it take place, and what time does it start? I have never been to a food festival before, so I am curious. If I go, I would like to try Italian pizza and Mexican tacos.",
          ja: "連絡ありがとう。そのフェス楽しそうだね！どこで開催されて、何時に始まるの？フードフェスに行ったことはないから興味津々だよ。行けたらイタリアンピザとメキシコのタコスを食べてみたいな。",
          point: "場所と開始時刻を2つの質問とし、経験の有無と食べたい料理に明確に回答（49語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_12",
      grade: "pre2",
      taskType: "Eメール",
      wordMin: 40,
      wordMax: 50,
      title: "【Eメール】新しいギターを始めた友人への返信",
      promptEn: "From: Sophie\nHi! Guess what? I recently started [taking guitar lessons] at a music studio near my house. Do you play any musical instruments? Also, what kind of music do you usually listen to?\nYour friend, Sophie\n\nWrite a reply to Sophie (40–50 words) including:\n1) TWO questions about [taking guitar lessons]\n2) Answers to Sophie's questions.",
      promptJa: "ソフィーからのメール：「最近、家の近くの音楽スタジオで【ギターレッスンを受け】始めたの！何か楽器は弾く？あと普段どんな音楽を聴くの？」下線部への2つの質問とソフィーの質問への答えを40〜50語で返信しなさい。",
      usefulPhrases: ["That sounds exciting!", "How often do you ...?", "What song are you practicing?", "I play the ...", "I usually listen to ..."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. Taking guitar lessons sounds really exciting! How often do you go to the studio? Also, what song are you practicing right now? I do not play any instruments yet, though I want to try the piano. I usually listen to J-pop while studying.",
          ja: "メールありがとう。ギターレッスンすごく楽しそうだね！どのくらいの頻度でスタジオに通っているの？あと今どんな曲を練習しているの？まだ楽器は何も弾けないけどピアノをやってみたいな。普段は勉強しながらJ-POPを聴いているよ。",
          point: "頻度＋練習曲の2質問と、楽器・普段聴く音楽の2回答が49語で完璧に収まっています。"
        },
        {
          stance: "別パターン解答例",
          text: "I am happy to hear your news! Is your guitar teacher kind, and how long is each lesson? Yes, I have played the flute in my school band for two years. I usually listen to classical music and movie soundtracks when I want to relax in my room.",
          ja: "うれしい知らせをありがとう！ギターの先生は親切？あと1回のレッスンはどれくらいの長さ？うん、学校の吹奏楽部で2年間フルートを吹いているよ。部屋でリラックスしたいときは普段クラシックや映画音楽を聴くんだ。",
          point: "現在完了（have played）と関係する2つの質問が自然な流れです（48語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_13",
      grade: "pre2",
      taskType: "Eメール",
      wordMin: 40,
      wordMax: 50,
      title: "【Eメール】植物園のボランティアをする友人への返信",
      promptEn: "From: Leo\nHi! This spring, I joined [a volunteer group] at the botanical garden in my city. Have you ever done any volunteer work? Also, do you like growing flowers or vegetables?\nBest wishes, Leo\n\nWrite a reply to Leo (40–50 words) including:\n1) TWO questions about [a volunteer group]\n2) Answers to Leo's questions.",
      promptJa: "レオからのメール：「この春、市の植物園の【ボランティアグループ】に入ったんだ。ボランティア活動をしたことある？あと、花や野菜を育てるのは好き？」下線部への2つの質問とレオへの返答を40〜50語で書きなさい。",
      usefulPhrases: ["That sounds wonderful!", "How many members are there?", "What kind of work do you do?", "I have volunteered at ...", "I enjoy growing ..."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thanks for your e-mail. Your volunteer group sounds wonderful! How many members are in the group? Also, what kind of tasks do you usually do at the garden? Yes, I helped clean a local park last summer. I love growing cherry tomatoes on our balcony every spring.",
          ja: "メールありがとう。ボランティアグループ素敵だね！メンバーは何人いるの？あと植物園では普段どんな作業をしているの？うん、去年の夏に地元の公園清掃を手伝ったよ。毎春ベランダでミニトマトを育てるのが大好きなんだ。",
          point: "人数＋作業内容の2質問と、清掃経験＋トマト栽培の2回答で48語。"
        },
        {
          stance: "別パターン解答例",
          text: "I am glad to hear from you! Which day of the week do you work there, and do you wear a uniform? I have never done volunteer work yet, but I want to try soon. I really like growing sunflowers because they make our yard bright and cheerful.",
          ja: "連絡ありがとう！何曜日に活動しているの？あと制服はある？ボランティアはまだ経験がないけど、もうすぐ挑戦してみたいな。庭が明るくなるからヒマワリを育てるのがとても好きだよ。",
          point: "経験がない場合でも「これからやってみたい」と前向きに返すと好印象です（49語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_14",
      grade: "pre2",
      taskType: "Eメール",
      wordMin: 40,
      wordMax: 50,
      title: "【Eメール】キャンプ旅行を計画している友人への返信",
      promptEn: "From: Hannah\nHi! Next month, my family is going on [a camping trip] in the mountains. Have you ever slept in a tent? Also, what outdoor activity do you enjoy most?\nSee you soon, Hannah\n\nWrite a reply to Hannah (40–50 words) including:\n1) TWO questions about [a camping trip]\n2) Answers to Hannah's questions.",
      promptJa: "ハンナからのメール：「来月、家族で山へ【キャンプ旅行】に行くの！テントで寝たことある？あと、一番好きなアウトドア活動は何？」下線部への2つの質問とハンナへの返答を40〜50語で書きなさい。",
      usefulPhrases: ["Your camping trip sounds fun!", "How many nights will you stay?", "What will you cook there?", "I have slept in a tent ...", "My favorite outdoor activity is ..."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thank you for your e-mail. Your camping trip sounds so exciting! How many nights are you going to stay? Also, what meals will you cook outdoors? Yes, I slept in a tent once during an elementary school camp. My favorite outdoor activity is cycling along the river.",
          ja: "メールありがとう。キャンプ旅行すごく楽しそうだね！何泊する予定？あと外でどんな料理を作るの？うん、小学校のキャンプで1回テントに泊まったことがあるよ。一番好きなアウトドアは川沿いのサイクリングだよ。",
          point: "泊数＋料理の2質問と、経験＋サイクリングの2回答でちょうど48語。"
        },
        {
          stance: "別パターン解答例",
          text: "That sounds like a great trip! How far is the campsite from your house, and is there a lake nearby? I have never slept in a tent, so I am a little jealous. I enjoy hiking most because the view from the top of a mountain is always amazing.",
          ja: "素敵な旅行になりそうだね！キャンプ場は家からどのくらい遠いの？あと近くに湖はある？テントで寝たことはないからちょっとうらやましいな。山頂からの景色がいつも素晴らしいからハイキングが一番好きだよ。",
          point: "I am a little jealous.「ちょっとうらやましいな」のような会話表現が光ります（49語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2_15",
      grade: "pre2",
      taskType: "Eメール",
      wordMin: 40,
      wordMax: 50,
      title: "【Eメール】オンライン英会話を始めた友人への返信",
      promptEn: "From: Ethan\nHi! I want to improve my Japanese, so I started [using a language learning app] last week. How do you usually study English? Also, what is the most difficult part of English for you?\nBest, Ethan\n\nWrite a reply to Ethan (40–50 words) including:\n1) TWO questions about [using a language learning app]\n2) Answers to Ethan's questions.",
      promptJa: "イーサンからのメール：「日本語を上達させたくて先週から【語学学習アプリを使い】始めたんだ。普段どうやって英語を勉強してる？あと英語で一番難しいのは何？」下線部への2つの質問と返答を40〜50語で書きなさい。",
      usefulPhrases: ["That is a smart way to study!", "Is the app free to use?", "How many minutes a day ...?", "I usually study English by ...", "The most difficult part is ..."],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Thanks for your e-mail. Using an app sounds very convenient! Is it free to use? Also, how many minutes a day do you practice with it? I usually study English by reading short stories and listening to podcasts. For me, remembering English idioms is the most difficult part.",
          ja: "メールありがとう。アプリを使うのとても便利そうだね！無料で使えるの？あと1日何分それで練習しているの？僕は普段、短い物語を読んだりポッドキャストを聴いたりして英語を勉強しているよ。僕には英語の熟語を覚えるのが一番難しいんだ。",
          point: "by -ing「〜することによって」と自然な2質問で49語の完璧な仕上がり。"
        },
        {
          stance: "別パターン解答例",
          text: "Good luck with your Japanese! Does the app have speaking exercises, and can you learn kanji on it? I study English by keeping a short diary every night. Speaking smoothly without stopping is the hardest part for me, so I want to practice talking more with you.",
          ja: "日本語の勉強がんばって！そのアプリにはスピーキング練習もあるの？あと漢字も学べる？僕は毎晩短い日記を書いて英語を勉強しているよ。止まらずに滑らかに話すのが一番難しいから、君ともっと話す練習をしたいな。",
          point: "最後の結びまでメールの相手を意識した温かみのある解答です（48語）。"
        }
      ]
    }),

    // ==================== 英検 準2級＋ (15問：意見論述10問＋英文要約5問) ====================
    makePrompt({
      id: "ekwp2p_01",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "高校の図書館は放課後もっと遅くまで開けるべきか？",
      promptEn: "TOPIC: Nowadays, some people say high school libraries should stay open later after school. Do you agree with this opinion?\nPOINTS: Study environment / Safety / Cost\nWrite your opinion and TWO reasons in 50–60 words using TWO of the points.",
      promptJa: "トピック：高校の図書館は放課後もっと遅くまで開けておくべきだという意見があります。賛成ですか？（観点：学習環境／安全性／費用）3つの観点のうち2つを参考に、50〜60語で書きなさい。",
      points: ["Study environment", "Safety", "Cost"],
      usefulPhrases: ["I agree that ...", "I do not think ...", "First, ...", "Second, ...", "For these reasons, ..."],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree that high school libraries should stay open later after school. First, they offer a quiet study environment for students who cannot easily focus at home or finish club activities late. Second, studying inside school is safer than walking around crowded shopping areas at night. For these reasons, keeping libraries open longer helps students.",
          ja: "高校の図書館は放課後もっと遅くまで開けるべきだという意見に賛成です。第1に、家で集中しにくい生徒や部活が遅く終わる生徒に静かな学習環境を提供できます。第2に、校内で勉強する方が夜に繁華街を歩くより安全です。これらの理由から、図書館を長く開けることは生徒の助けになります。",
          point: "Study environment と Safety の2観点を自然な流れでつなげた55語。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I do not think high school libraries should stay open later after school. First, keeping the building open at night increases electricity and staff costs for schools. Second, going home too late may raise safety concerns for students walking on dark streets alone. Therefore, libraries should close at their regular time.",
          ja: "高校の図書館を放課後もっと遅くまで開けるべきだとは思いません。第1に、夜間に施設を開けると学校の電気代や人件費が増えます。第2に、帰宅が遅くなりすぎると暗い道を一人で歩く生徒の安全面が心配です。したがって、図書館は通常の時間に閉めるべきです。",
          point: "Cost と Safety の両面から無理なく理由を整理した51語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_02",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "学校の課題はすべてタブレット等で提出すべきか？",
      promptEn: "TOPIC: More schools are using digital devices in class. Do you think students should submit all homework digitally instead of using paper?\nPOINTS: Convenience / Environment / Health\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：授業でデジタル機器を使う学校が増えています。生徒は紙ではなくすべてデジタルで宿題を提出すべきだと思いますか？（観点：利便性／環境／健康）50〜60語で書きなさい。",
      points: ["Convenience", "Environment", "Health"],
      usefulPhrases: ["I think students should ...", "First, it is more convenient to ...", "Second, ...", "save paper", "eye strain"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think students should submit their homework digitally. First, it is much more convenient because students never lose files and teachers can quickly return comments online. Second, using less paper helps protect the environment by saving trees and reducing classroom waste. For these reasons, digital homework is better for schools today.",
          ja: "生徒は宿題をデジタルで提出すべきだと思います。第1に、ファイルを失くすことがなく先生もオンラインで素早くコメントを返せるためとても便利です。第2に、紙の使用を減らすことで木を守り教室のごみを減らして環境保護につながります。これらの理由から、デジタル課題は現代の学校に適しています。",
          point: "Convenience と Environment の2軸をわかりやすく具体化した51語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think students should submit all homework digitally. First, looking at screens for long hours after school can harm students' eyes and sleep health. Second, writing by hand on paper helps learners remember new words and ideas more deeply than typing. Therefore, schools should continue using paper assignments as well.",
          ja: "生徒がすべての宿題をデジタルで提出すべきだとは思いません。第1に、放課後に長時間画面を見ると生徒の目や睡眠の健康を害する恐れがあります。第2に、紙に手で書く方がタイピングより新しい語句や考えを深く覚えられます。したがって、学校は紙の課題も併用し続けるべきです。",
          point: "all に着目して「健康」＋「手書きの学習効果」で反論した52語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_03",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "高校生は地域のボランティア活動を経験すべきか？",
      promptEn: "TOPIC: Do you think all high school students should take part in local volunteer activities before graduation?\nPOINTS: Community / Personal growth / Time\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：すべての高校生は卒業までに地域のボランティア活動に参加すべきだと思いますか？（観点：地域社会／個人の成長／時間）50〜60語で書きなさい。",
      points: ["Community", "Personal growth", "Time"],
      usefulPhrases: ["I think all high school students should ...", "First, ...", "Second, ...", "make connections", "busy schedule"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think all high school students should join local volunteer activities. First, helping neighbors makes the community stronger and teaches young people how to support others. Second, volunteering brings personal growth because students meet people of different ages and gain teamwork skills. Therefore, volunteer experience is valuable for every student.",
          ja: "すべての高校生は地域のボランティア活動に参加すべきだと思います。第1に、近隣の人々を助けることで地域社会が強くなり、若者が他人を支える方法を学べます。第2に、多様な世代の人と出会いチームワークを身につけられるため個人の成長につながります。したがって、ボランティア経験はすべての生徒にとって貴重です。",
          point: "Community と Personal growth をきれいに展開した50語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think all high school students should be required to volunteer. First, many students already have very little free time because of entrance exam preparation, club activities, and family duties. Second, forced volunteering does not always encourage true kindness or personal growth. For these reasons, volunteering should remain a free choice.",
          ja: "すべての高校生にボランティアを義務づけるべきだとは思いません。第1に、受験勉強や部活動、家の手伝いで自由時間がほとんどない生徒が多くいます。第2に、強制されたボランティアは必ずしも本当の思いやりや成長を促しません。これらの理由から、ボランティアは自由選択のままにすべきです。",
          point: "Time と義務化のデメリットを論理的に述べた53語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_04",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "若者はテレビよりネットでニュースを見るべきか？",
      promptEn: "TOPIC: Today, many young people check news on the Internet rather than on television. Do you think online news is better than TV news?\nPOINTS: Speed / Reliability / Variety\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：現在、多くの若者がテレビではなくインターネットでニュースを確認しています。ネットニュースはテレビのニュースより良いと思いますか？（観点：速さ／信頼性／多様性）50〜60語で書きなさい。",
      points: ["Speed", "Reliability", "Variety"],
      usefulPhrases: ["I think online news is better than ...", "First, ...", "Second, ...", "check the latest information", "false information"],
      models: [
        {
          stance: "賛成（ネット派）の解答例",
          text: "I think online news is better than TV news. First, the speed of online news is very helpful because readers can check the latest information anytime on their smartphones. Second, the Internet offers a wide variety of articles from around the world, giving young people broader views. Therefore, online news suits modern life.",
          ja: "ネットニュースはテレビニュースより良いと思います。第1に、スマホでいつでも最新情報を確認できるため速さの面でとても役立ちます。第2に、インターネットは世界中の多様な記事を提供しており、若者に広い視野を与えます。したがって、ネットニュースは現代の生活に合っています。",
          point: "Speed と Variety の観点をそのまま活かした明快な53語。"
        },
        {
          stance: "反対（テレビ派）の解答例",
          text: "I do not think online news is better than TV news. First, television programs usually check facts carefully before broadcasting, so their reliability is higher than many websites. Second, people online often read only topics they already like, whereas TV news introduces a variety of social issues. Thus, TV news remains more trustworthy.",
          ja: "ネットニュースがテレビニュースより良いとは思いません。第1に、テレビ番組は放送前に事実を慎重に確認するため多くのサイトより信頼性が高いです。第2に、ネットでは好きな話題ばかり読みがちですが、テレビは多様な社会問題を紹介してくれます。ゆえにテレビニュースの方が信頼できます。",
          point: "whereas（一方で）で対比を際立たせた53語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_05",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "バスや電車を学生に割引・無料化すべきか？",
      promptEn: "TOPIC: Some cities offer free or discounted bus and train rides for students. Do you think more cities should provide this service?\nPOINTS: Cost / Environment / Traffic\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：学生向けにバスや電車を無料または割引にする都市があります。もっと多くの都市がこの制度を導入すべきだと思いますか？（観点：費用／環境／交通）50〜60語で書きなさい。",
      points: ["Cost", "Environment", "Traffic"],
      usefulPhrases: ["I think more cities should ...", "First, it reduces ...", "Second, ...", "public transportation", "air pollution"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think more cities should offer free or cheaper rides for students. First, it lowers education costs for families whose children travel far to school every day. Second, encouraging young people to use public transportation reduces car traffic and helps protect the environment. For these reasons, student discounts bring clear benefits to communities.",
          ja: "より多くの都市が学生向けの無料または割引乗車を導入すべきだと思います。第1に、毎日遠くまで通学する子どもがいる家庭の教育費を下げられます。第2に、若者に公共交通機関の利用を促すことで車の交通量が減り環境保護にもなります。これらの理由から、学生割引は地域に明確な利益をもたらします。",
          point: "関係代名詞 whose を使い、Cost と Environment を結んだ53語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think cities should make buses and trains free for students. First, local governments would face high costs, leaving less money for repairing roads or hospitals. Second, buses and trains might become too crowded during morning rush hours, making daily travel harder for workers. Therefore, regular student fares are more practical.",
          ja: "都市が学生向けにバスや電車を無料にすべきだとは思いません。第1に、自治体が多額の費用を負担することになり、道路や病院の整備費が減ってしまいます。第2に、朝の通勤時間帯にバスや電車が混雑しすぎ、働く人の移動が大変になります。したがって、通常の学生運賃の方が現実的です。",
          point: "予算配分と朝の混雑という視点を入れた53語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_06",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "中高生はスマホの使用時間にルールを決めるべきか？",
      promptEn: "TOPIC: Do you think junior and senior high school students should have strict daily time limits on using smartphones?\nPOINTS: Health / Study / Communication\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：中高生は1日のスマートフォン使用時間に厳しい制限を設けるべきだと思いますか？（観点：健康／勉強／コミュニケーション）50〜60語で書きなさい。",
      points: ["Health", "Study", "Communication"],
      usefulPhrases: ["I think students should have ...", "First, ...", "Second, ...", "enough sleep", "focus on studying"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think students should have clear daily time limits on smartphones. First, using phones late at night harms their health by causing lack of sleep and tired eyes. Second, limiting screen time helps them focus better on their studies and spend more time talking with family. For these reasons, setting smart rules is helpful.",
          ja: "生徒はスマートフォンの1日の明確な使用時間制限を持つべきだと思います。第1に、夜遅くのスマホ利用は睡眠不足や目の疲れを引き起こし健康を害します。第2に、画面時間を制限すると勉強に集中でき家族と話す時間も増えます。これらの理由から、賢いルール作りは有益です。",
          point: "Health と Study/Communication を自然にカバーした54語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think students need strict daily time limits on smartphones. First, many students use phones for studying, such as checking English dictionaries or watching lesson videos. Second, learning how to control their own screen time is more useful than following strict rules. Therefore, students should manage phone use by themselves.",
          ja: "生徒にスマートフォンの厳しい時間制限が必要だとは思いません。第1に、英語辞書を引いたり授業動画を見たりと学習目的でスマホを使う生徒も多いです。第2に、厳しい規則に従うより自分で使用時間を管理する力を学ぶ方が役立ちます。したがって、スマホ管理は本人に任せるべきです。",
          point: "自主管理の大切さと学習活用を挙げた52語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_07",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "学校の授業でグループワークを増やすべきか？",
      promptEn: "TOPIC: Today, some educators suggest adding more group discussions to school classes. Do you think schools should increase group work?\nPOINTS: Communication / Critical thinking / Class time\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：学校の授業にもっとグループディスカッションを取り入れるべきだという提案があります。学校はグループワークを増やすべきだと思いますか？（観点：コミュニケーション／思考力／授業時間）50〜60語で書きなさい。",
      points: ["Communication", "Critical thinking", "Class time"],
      usefulPhrases: ["I think schools should increase ...", "First, ...", "Second, ...", "share ideas with classmates", "listen to different opinions"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think schools should include more group work in classes. First, working together helps students improve communication skills by sharing ideas and listening politely to classmates. Second, hearing different opinions develops critical thinking and leads to deeper understanding of each topic. For these reasons, group discussions are very effective for learning.",
          ja: "学校は授業にもっとグループワークを取り入れるべきだと思います。第1に、協力することでアイデアを共有し友人の話を丁寧に聴き、コミュニケーション力が高まります。第2に、異なる意見を聞くことで批判的思考力が育ち各テーマへの理解が深まります。これらの理由から、グループ討論は学習にとても効果的です。",
          point: "Communication と Critical thinking の両方を的確に表現した51語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think schools should increase group work too much. First, group discussions take a lot of class time, so teachers might struggle to cover all textbook units before exams. Second, quiet students sometimes feel uncomfortable speaking in groups and let other members do most of the work. Therefore, balanced teaching is better.",
          ja: "学校がグループワークを増やしすぎるべきだとは思いません。第1に、話し合いは多くの授業時間を取るため先生が試験前に教科書内容を終えにくくなります。第2に、おとなしい生徒は発言しづらく他の人に任せきりになることがあります。したがって、バランスの良い授業の方が良いです。",
          point: "Class time の制約と消極的な生徒への配慮に触れた54語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_08",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "店はプラスチック容器や包装をもっと減らすべきか？",
      promptEn: "TOPIC: Many stores use plastic packages to keep food fresh. Do you think shops should be required to reduce plastic packaging?\nPOINTS: Environment / Cost / Convenience\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：多くの店が食品を新鮮に保つためにプラスチック包装を使っています。店にはプラスチック包装の削減を義務づけるべきだと思いますか？（観点：環境／費用／利便性）50〜60語で書きなさい。",
      points: ["Environment", "Cost", "Convenience"],
      usefulPhrases: ["I think shops should be required to ...", "First, ...", "Second, ...", "ocean pollution", "food waste"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think shops should be required to reduce plastic packaging. First, cutting plastic waste helps protect the environment, especially oceans and wildlife harmed by garbage. Second, encouraging stores to use simple or reusable containers can lower packaging costs over time. For these reasons, reducing plastic in stores is a necessary step.",
          ja: "店にはプラスチック包装の削減を義務づけるべきだと思います。第1に、プラスチックごみを減らすことは、特にごみで傷つく海や野生生物などの環境保護に役立ちます。第2に、簡易包装や再利用可能な容器を使えば長期的には包装コストも下げられます。これらの理由から、店舗でのプラ削減は必要な一歩です。",
          point: "Environment と Cost の観点からわかりやすくまとめた51語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think strict rules should force all shops to cut plastic packaging. First, plastic covers keep food clean and fresh longer, which prevents food waste and keeps shopping convenient for busy families. Second, switching to eco-friendly materials often raises prices for customers. Thus, shops should choose packaging methods carefully themselves.",
          ja: "すべての店にプラスチック包装削減を厳しく義務づけるべきだとは思いません。第1に、プラスチック包装は食品を清潔で新鮮に長く保つため食品ロスを防ぎ忙しい家庭の買い物も便利にします。第2に、環境配慮素材への変更は客にとって価格上昇につながりがちです。ゆえに包装方法は店自身が慎重に選ぶべきです。",
          point: "食品ロス防止＋客の価格負担という鋭い視点（52語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_09",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "観光地は多言語の案内板やガイドを増やすべきか？",
      promptEn: "TOPIC: More international visitors are traveling to local towns in Japan. Do you think tourist areas should add more signs in several languages?\nPOINTS: Tourism / Local economy / Budget\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：日本の地方都市を訪れる外国人旅行者が増えています。観光地は多言語の案内表示をもっと増やすべきだと思いますか？（観点：観光／地域経済／予算）50〜60語で書きなさい。",
      points: ["Tourism", "Local economy", "Budget"],
      usefulPhrases: ["I think tourist areas should ...", "First, ...", "Second, ...", "foreign visitors", "local shops"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think tourist areas should add more signs in several languages. First, clear signs help foreign visitors explore safely and enjoy local culture without getting lost. Second, when more travelers feel welcome, they visit local shops and restaurants, boosting the local economy. For these reasons, multilingual signs are worth creating.",
          ja: "観光地は多言語の案内表示を増やすべきだと思います。第1に、分かりやすい表示は外国人旅行者が迷わず安全に巡り地域文化を楽しむ助けになります。第2に、歓迎されていると感じる旅行者が増えれば地元の店や飲食店を利用し地域経済が活性化します。これらの理由から、多言語表示を作る価値があります。",
          point: "Tourism と Local economy をしっかり結びつけた50語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think tourist areas need to build many new multilingual signs. First, replacing signs across a whole town takes a large budget that small communities could spend on public services instead. Second, today most travelers use smartphone translation apps to read maps and menus easily. Thus, digital guides are more practical.",
          ja: "観光地が多くの新しい多言語案内板を建てる必要はないと思います。第1に、町中の看板を付け替えるには大きな予算がかかり、小さな自治体はその分を公共サービスに回せます。第2に、今はほとんどの旅行者がスマホの翻訳アプリで地図やメニューを簡単に読めます。ゆえにデジタル案内の方が実用的です。",
          point: "Budget と翻訳アプリの普及を対比させた53語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_10",
      grade: "pre2plus",
      taskType: "意見論述",
      wordMin: 50,
      wordMax: 60,
      title: "学校の制服に自由選択制を広げるべきか？",
      promptEn: "TOPIC: Recently, more schools let students choose different uniform styles, such as slacks or skirts, or wear casual clothes. Should more schools give students this freedom?\nPOINTS: Individuality / Cost / Comfort\nWrite your opinion and TWO reasons in 50–60 words.",
      promptJa: "トピック：最近、スラックスやスカートなど制服のスタイルを自由に選べたり私服を認めたりする学校が増えています。もっと多くの学校がこうした自由を認めるべきですか？（観点：個性／費用／快適さ）50〜60語で書きなさい。",
      points: ["Individuality", "Cost", "Comfort"],
      usefulPhrases: ["I think more schools should ...", "First, ...", "Second, ...", "express individuality", "feel comfortable"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I think more schools should give students freedom to choose what they wear. First, allowing different styles lets young people feel comfortable in cold or hot weather at school. Second, choosing clothes helps students respect individuality and think for themselves. For these reasons, flexible uniform rules create a better school environment.",
          ja: "もっと多くの学校が生徒に服装を選ぶ自由を与えるべきだと思います。第1に、多様なスタイルを認めることで暑い日や寒い日でも学校で快適に過ごせます。第2に、服装を選ぶことは生徒が個性を尊重し自分で考える助けになります。これらの理由から、柔軟な制服ルールはより良い学校環境を作ります。",
          point: "Comfort と Individuality を自然に組み込んだ51語。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think schools need to change traditional uniform rules too quickly. First, buying many casual outfits for every school day can increase clothing costs for families. Second, common uniforms help students feel equal and save time choosing clothes each morning. Therefore, traditional uniforms still offer important benefits for schools.",
          ja: "学校が従来の制服ルールを急に変える必要はないと思います。第1に、毎日の通学用にたくさんの私服を買うと家庭の被服費が増える可能性があります。第2に、共通の制服は生徒の平等感を高め毎朝服を選ぶ時間も節約します。したがって、従来の制服には今でも大きな利点があります。",
          point: "Cost と平等性・時短という実用面を押さえた51語。"
        }
      ]
    }),

    // ==================== 英検 準2級＋ 要約問題 (5問：25〜35語) ====================
    makePrompt({
      id: "ekwp2p_11",
      grade: "pre2plus",
      taskType: "英文要約",
      wordMin: 25,
      wordMax: 35,
      title: "【英文要約】自転車シェアリング（Bike-Sharing）の利点と課題",
      promptEn: "Read the article below and summarize it in your own words in 25–35 words.\n\n[Paragraph 1]\nRecently, many cities have introduced bike-sharing programs. Through a smartphone app, residents and tourists can easily rent bicycles at stations near train stops and return them elsewhere.\n\n[Paragraph 2]\nThese programs bring clear benefits. Riding shared bikes reduces traffic jams and air pollution because fewer people use cars for short trips. It also gives users light daily exercise.\n\n[Paragraph 3]\nHowever, city officials still face problems. Sometimes too many bikes gather at popular stations while other areas have none left. Also, careless riders may park bikes illegally on narrow sidewalks.",
      promptJa: "【英文要約】3段落の英文（自転車シェアリングの仕組み・利点・課題）を読み、自分の言葉で25〜35語に要約しなさい。",
      usefulPhrases: ["Many cities offer ...", "Shared bikes help ...", "However, ...", "empty stations", "illegal parking"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Many cities offer bike-sharing programs to reduce traffic jams, lower air pollution, and encourage exercise. However, cities face problems such as uneven bike numbers at stations and illegal parking on sidewalks.",
          ja: "多くの都市は交通渋滞の緩和、大気汚染の軽減、運動の促進のために自転車シェア制度を提供している。しかし、駐輪場ごとの台数の偏りや歩道での違法駐輪といった課題もある。",
          point: "利点3つ＋課題2つを自分の言葉で簡潔につないだ31語！"
        },
        {
          stance: "別パターン解答例",
          text: "Shared bikes let city residents travel short distances without cars, cutting pollution and improving health. Still, balancing the number of bicycles across stations and preventing improper parking remain serious challenges.",
          ja: "シェア自転車は都市住民が車なしで短距離移動することを可能にし、汚染を減らし健康を改善する。それでも駐輪場間の台数調整や不適切な駐輪の防止が深刻な課題として残っている。",
          point: "言い換え（pollution / improper parking）が光る30語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_12",
      grade: "pre2plus",
      taskType: "英文要約",
      wordMin: 25,
      wordMax: 35,
      title: "【英文要約】デジタル教科書（Digital Textbooks）の導入",
      promptEn: "Read the article below and summarize it in your own words in 25–35 words.\n\n[Paragraph 1]\nIn recent years, more schools have started replacing heavy paper books with digital textbooks on tablets. Students can carry materials for every subject in one thin device.\n\n[Paragraph 2]\nDigital textbooks offer useful features. Students can zoom in on small maps, listen to foreign language audio, and watch short science videos right on the page, making lessons easier to understand.\n\n[Paragraph 3]\nOn the other hand, there are concerns. Batteries may run out during class, and reading on bright screens for many hours can cause tired eyes among young learners.",
      promptJa: "【英文要約】3段落の英文（デジタル教科書の普及・機能・懸念点）を読み、自分の言葉で25〜35語に要約しなさい。",
      usefulPhrases: ["More schools are using ...", "They help students ...", "However, ...", "battery issues", "eye strain"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "More schools use digital textbooks on tablets because audio and video tools make lessons lighter to carry and easier to understand. However, dead batteries and tired eyes from screens remain concerns.",
          ja: "持ち運びが軽く音声や動画機能で授業が理解しやすくなるため、タブレット上のデジタル教科書を使う学校が増えている。しかし、電池切れや画面による目の疲れが懸念として残っている。",
          point: "第1・第2段落を原因でまとめ、However で課題を添えた31語。"
        },
        {
          stance: "別パターン解答例",
          text: "Digital textbooks help students carry fewer books and learn better through sound and video features. Nevertheless, teachers worry about empty batteries in class and eye fatigue caused by long screen use.",
          ja: "デジタル教科書は生徒が持つ本を減らし音声や動画機能での理解を助ける。それでも教師たちは授業中の電池切れや長時間の画面使用による目の疲れを心配している。",
          point: "Nevertheless を使い、過不足なく31語に凝縮。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_13",
      grade: "pre2plus",
      taskType: "英文要約",
      wordMin: 25,
      wordMax: 35,
      title: "【英文要約】学校菜園（School Gardens）の取り組み",
      promptEn: "Read the article below and summarize it in your own words in 25–35 words.\n\n[Paragraph 1]\nA growing number of elementary and junior high schools are creating small vegetable gardens in their yards. Students work together to plant seeds, water crops, and harvest fresh food.\n\n[Paragraph 2]\nThis activity teaches valuable lessons. Children learn where food comes from and become more willing to eat healthy vegetables they grew themselves. It also encourages teamwork outside the classroom.\n\n[Paragraph 3]\nHowever, maintaining a garden is not always simple. Busy teachers must organize watering schedules during long summer holidays, and bad weather or insects can easily damage the plants.",
      promptJa: "【英文要約】3段落の英文（学校菜園での栽培・教育的効果・維持の難しさ）を読み、自分の言葉で25〜35語に要約しなさい。",
      usefulPhrases: ["Some schools grow vegetables ...", "This teaches ...", "However, ...", "summer holidays", "weather and insects"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Some schools create vegetable gardens to teach students about food, healthy eating, and teamwork. However, organizing care during summer vacations and protecting plants from bad weather and insects are difficult.",
          ja: "食品や健康的な食生活、チームワークを教えるために野菜園を作る学校がある。しかし、夏休み中の世話の計画や、悪天候・害虫から植物を守ることが難しい。",
          point: "要点を落とさずシンプルに言い換えた30語。"
        },
        {
          stance: "別パターン解答例",
          text: "Growing vegetables at school helps children appreciate food, eat healthier, and cooperate with classmates. Still, schools struggle to arrange holiday watering and protect crops from insects and harsh weather.",
          ja: "学校で野菜を育てることは子どもが食べ物に感謝し健康的に食べ協力するのに役立つ。それでも学校は休暇中の水やり手配や害虫・悪天候から作物を守ることに苦労している。",
          point: "appreciate food / harsh weather など自然な表現の29語。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_14",
      grade: "pre2plus",
      taskType: "英文要約",
      wordMin: 25,
      wordMax: 35,
      title: "【英文要約】公共の給水スポット（Water Refill Stations）",
      promptEn: "Read the article below and summarize it in your own words in 25–35 words.\n\n[Paragraph 1]\nTo cut plastic bottle waste, many train stations, parks, and schools are installing free water refill stations. Visitors can easily fill their reusable bottles with clean drinking water.\n\n[Paragraph 2]\nThese stations provide clear advantages. People save money instead of buying bottled drinks, and fewer plastic bottles end up in trash cans or oceans. Staying hydrated in hot summers also becomes easier.\n\n[Paragraph 3]\nYet, some challenges remain. Installing and cleaning the machines regularly costs local governments extra money, and some people still hesitate to use public taps for hygiene reasons.",
      promptJa: "【英文要約】3段落の英文（マイボトル用給水機の設置・利点・課題）を読み、自分の言葉で25〜35語に要約しなさい。",
      usefulPhrases: ["Many public places now have ...", "They help people ...", "However, ...", "cleaning costs", "hygiene concerns"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Public water refill stations help people save money, stay hydrated, and reduce plastic bottle waste. However, maintaining the machines costs money, and some users worry about hygiene.",
          ja: "公共の給水機は人々の節約・水分補給・ペットボトルごみ削減に役立つ。しかし、機器の維持に費用がかかり、衛生面を心配する利用者もいる。",
          point: "3段落の軸（効果＋2つの課題）を27語で的確に表現！"
        },
        {
          stance: "別パターン解答例",
          text: "Free water stations let citizens refill reusable bottles, lowering plastic waste and drink expenses. Still, local governments face maintenance costs, while certain people avoid public water dispensers over cleanliness worries.",
          ja: "無料給水所により市民はマイボトルに水を補充でき、プラごみと飲料代が減る。それでも自治体は維持費に直面し、清潔さへの懸念から公共給水機を避ける人もいる。",
          point: "cleanliness worries と言い換えた30語の模範解答。"
        }
      ]
    }),
    makePrompt({
      id: "ekwp2p_15",
      grade: "pre2plus",
      taskType: "英文要約",
      wordMin: 25,
      wordMax: 35,
      title: "【英文要約】博物館・美術館の夜間開館（Nighttime Openings）",
      promptEn: "Read the article below and summarize it in your own words in 25–35 words.\n\n[Paragraph 1]\nTraditionally, most museums close around five in the evening. Recently, however, several major museums have begun staying open until nine on Friday nights to attract new visitors.\n\n[Paragraph 2]\nNighttime openings offer clear benefits. Office workers and high school students who are busy during the day can enjoy art quietly after work or school, and museums earn extra ticket income.\n\n[Paragraph 3]\nOn the other hand, staying open late creates difficulties. Museums must pay higher wages to evening staff and spend more on lighting, while overall visitor numbers are sometimes smaller than expected.",
      promptJa: "【英文要約】3段落の英文（博物館の金曜夜間開館・利点・課題）を読み、自分の言葉で25〜35語に要約しなさい。",
      usefulPhrases: ["Some museums now open ...", "This allows busy people to ...", "However, ...", "higher staff costs", "fewer visitors"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Some museums now stay open on Friday nights so busy workers and students can visit and ticket sales rise. However, higher staff and lighting costs, along with smaller crowds, remain difficulties.",
          ja: "忙しい会社員や学生が訪れチケット収入が増えるよう金曜夜に開館する博物館がある。しかし、人件費と照明費の増加や思ったより少ない来館者数が課題として残っている。",
          point: "目的＋収入増＋2つの課題をバランスよく収めた31語。"
        },
        {
          stance: "別パターン解答例",
          text: "Evening museum hours let busy citizens enjoy exhibitions and bring extra revenue to museums. Yet, extended hours raise electricity and wage expenses, and attendance does not always meet expectations.",
          ja: "博物館の夜間開館により忙しい市民が展示を楽しめ博物館に収入増をもたらす。しかし延長開館は電気代や人件費を押し上げ、来館者数も常に期待通りとは限らない。",
          point: "revenue / attendance などの語彙も的確な29語。"
        }
      ]
    }),

    // ==================== 英検 2級 (15問：意見論述10問＋英文要約5問) ====================
    makePrompt({
      id: "ekw2_01",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "リモートワーク（在宅勤務）は今後さらに広がるべきか？",
      promptEn: "TOPIC: Today, many companies allow their employees to work from home. Do you think remote work will become even more common in the future?\nPOINTS: Communication / Productivity / Work-life balance\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：今日、多くの企業が従業員の在宅勤務を認めています。将来、リモートワークはさらに一般的になると思いますか？（観点：コミュニケーション／生産性／ワークライフバランス）80〜100語で書きなさい。",
      points: ["Communication", "Productivity", "Work-life balance"],
      usefulPhrases: ["I believe that ...", "I have two reasons to support my opinion.", "First, ...", "Second, ...", "In conclusion, ..."],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I believe that remote work will become even more common in the future. I have two reasons to support my opinion. First, working from home improves work-life balance. Employees can save hours of daily commuting time and spend more quality time with their families or hobbies. Second, remote work can raise productivity. Without frequent office interruptions, many workers can concentrate more deeply on important tasks and finish them efficiently. In conclusion, because of better work-life balance and higher productivity, remote work will continue to expand in the coming years.",
          ja: "将来、リモートワークはさらに一般的になると考えます。理由は2つあります。第1に、在宅勤務はワークライフバランスを改善します。毎日の通勤時間を何時間も節約でき、家族や趣味の時間を増やせます。第2に、生産性を高められます。職場での頻繁な中断がないため重要な業務に深く集中し効率よく終えられます。結論として、より良いワークライフバランスと高い生産性により、リモートワークは今後も拡大し続けるでしょう。",
          point: "2つの観点（Work-life balance / Productivity）を明示し、結論まで一貫した90語の2級高得点エッセイ。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think remote work will become much more common in the future. First, face-to-face communication is essential for teamwork. When employees work separately at home, misunderstandings happen more easily and creative discussions become harder to hold. Second, remote work does not always improve productivity. Many people find it difficult to stay motivated at home because of distractions such as household chores or family noise. For these reasons, although remote work has some benefits, more companies will likely return to regular office work.",
          ja: "将来、リモートワークが今よりずっと一般的になるとは思いません。第1に、チームワークには対面コミュニケーションが不可欠です。別々に在宅勤務すると誤解が生じやすく創造的な議論も難しくなります。第2に、必ずしも生産性が上がるわけではありません。家事や生活音などの妨げによりモチベーション維持が難しい人も多いです。これらの理由から、利点はあるものの通常の出社勤務に戻る企業が増えるでしょう。",
          point: "譲歩（although 〜）で締めくくることで説得力と構成点が大きく上がります（87語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_02",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "学校教育でAIツールの活用を積極的に認めるべきか？",
      promptEn: "TOPIC: Some people say that schools should encourage students to use AI tools in their studies. Do you agree with this opinion?\nPOINTS: Creativity / Efficiency / Fairness\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：学校は生徒が学習でAIツールを使うことを奨励すべきだという意見があります。賛成ですか？（観点：創造性／効率性／公平性）80〜100語で書きなさい。",
      points: ["Creativity", "Efficiency", "Fairness"],
      usefulPhrases: ["I agree with the opinion that ...", "I disagree with ...", "First, in terms of efficiency, ...", "However, ...", "Therefore, ..."],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree with the opinion that schools should encourage students to use AI tools in their studies. First, AI greatly improves learning efficiency. Students can quickly receive clear explanations for difficult math problems or check their English grammar anytime, even outside school hours. Second, AI can support creativity. By asking AI to suggest various viewpoints or outlines, students can explore broader ideas before writing their own reports. In conclusion, when taught properly by teachers, AI tools can help students learn more efficiently and creatively.",
          ja: "学校が生徒の学習でAIツール活用を奨励すべきだという意見に賛成です。第1に、AIは学習効率を大きく高めます。難しい数学の解説や英語の文法チェックを放課後でも素早く受けられます。第2に、創造性も支えられます。多様な視点や構成案をAIに出させることで、自分のレポートを書く前により広い発想を探れます。結論として、教師の適切な指導があればAIは効率的かつ創造的な学びに役立ちます。",
          point: "when taught properly という条件づけが議論の深みを増しています（88語）。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I disagree with the idea that schools should encourage students to use AI tools freely. First, relying too much on AI may harm students' creativity. If learners let technology write essays or solve problems for them, they will lose valuable opportunities to think independently. Second, there is a serious concern about fairness. Students who can afford paid advanced AI services might gain an unfair advantage over classmates using free versions. For these reasons, schools should be very careful and limit how AI tools are used.",
          ja: "学校がAIツールの自由な使用を奨励すべきだという意見には反対です。第1に、AIに頼りすぎると生徒の創造性を損ないます。作文や問題解決を技術に任せると、自分で考える貴重な機会を失います。第2に、公平性の深刻な懸念があります。有料の高性能AIを買える生徒が無料版を使う同級生より不当に有利になり得ます。これらの理由から、学校は慎重にAI利用を制限すべきです。",
          point: "Creativity と Fairness の2観点を明快に展開した89語の完成度の高い解答。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_03",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "プラスチック製包装材の使用を法律で厳しく規制すべきか？",
      promptEn: "TOPIC: Some people say that governments should strictly limit the use of plastic packaging. Do you agree with this opinion?\nPOINTS: Cost / Environment / Convenience\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：政府はプラスチック包装の使用を厳しく制限すべきだという意見があります。賛成ですか？（観点：コスト／環境／利便性）80〜100語で書きなさい。",
      points: ["Cost", "Environment", "Convenience"],
      usefulPhrases: ["I strongly agree that ...", "First, from an environmental point of view, ...", "Second, ...", "marine animals", "eco-friendly alternatives"],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree that governments should strictly limit the use of plastic packaging. First, from an environmental point of view, plastic waste takes hundreds of years to break down and seriously harms marine animals and ecosystems. Reducing unnecessary plastic is urgently needed to protect our planet. Second, stricter regulations will encourage companies to develop eco-friendly alternatives at a lower cost over time. Although paper or reusable containers may seem expensive at first, mass production will make them affordable. Therefore, limiting plastic packaging is essential for a sustainable future.",
          ja: "政府はプラスチック包装を厳しく制限すべきだという意見に賛成です。第1に、環境の観点から、プラごみは分解に数百年かかり海洋生物や生態系を深刻に傷つけます。不要なプラスチック削減は急務です。第2に、厳しい規制は企業が環境に優しい代替素材を次第に低コストで開発する後押しになります。最初は高価に見えても大量生産で手頃になるでしょう。したがって、持続可能な未来のため規制が不可欠です。",
          point: "break down / marine animals / sustainable future など2級にふさわしい環境語彙が豊富（92語）。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I do not think governments should strictly limit plastic packaging right now. First, replacing plastic with other materials would raise production costs significantly. As a result, food and daily necessities would become more expensive, placing a heavy burden on ordinary families. Second, plastic packaging offers important convenience and food safety. It is lightweight and keeps fresh food from spoiling quickly, which actually helps reduce food waste. In conclusion, instead of strict bans, governments should focus on improving plastic recycling systems.",
          ja: "今すぐ政府がプラスチック包装を厳しく制限すべきだとは思いません。第1に、他素材への置き換えは製造コストを大幅に上げ、食料品や日用品が値上がりして一般家庭の負担になります。第2に、プラスチック包装は重要な利便性と食品衛生をもたらします。軽量で生鮮食品の傷みを防ぎ、結果的に食品ロス削減にも役立ちます。結論として、厳しい禁止よりリサイクル体制の改善に注力すべきです。",
          point: "「食品ロス削減」という多角的な視点とリサイクル代替案が素晴らしい（85語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_04",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "地方都市は観光産業にもっと力を入れるべきか？",
      promptEn: "TOPIC: Some people say that local towns should make greater efforts to attract foreign tourists. Do you agree with this opinion?\nPOINTS: Culture / Economy / Daily life\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：地方の町は外国人観光客を呼び込むためにより一層努力すべきだという意見があります。賛成ですか？（観点：文化／経済／日常生活）80〜100語で書きなさい。",
      points: ["Culture", "Economy", "Daily life"],
      usefulPhrases: ["I agree that ...", "First, regarding the economy, ...", "Second, ...", "local businesses", "overcrowding"],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree that local towns should make greater efforts to attract foreign tourists. First, tourism can greatly boost the local economy. When international visitors stay at local inns, eat regional dishes, and buy traditional crafts, small businesses grow and new jobs are created for residents. Second, welcoming tourists helps preserve local culture. Seeing visitors appreciate historic festivals and traditional arts encourages younger generations to take pride in their hometowns and keep those customs alive. For these reasons, promoting tourism brings lasting benefits to local communities.",
          ja: "地方の町は外国人観光客誘致に一層努力すべきだと思います。第1に、観光は地域経済を大きく活性化させます。海外の訪問客が地元の宿に泊まり郷土料理を食べ伝統工芸品を買えば、小規模事業が成長し雇用も生まれます。第2に、観光客受け入れは地域文化の保存に役立ちます。歴史的な祭りや伝統芸能が評価されるのを見て若い世代が地元に誇りを持ち習慣を継承します。これらの理由から、観光振興は地域に持続的な利益をもたらします。",
          point: "boost the local economy / keep those customs alive が非常に自然な2級表現（91語）。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I disagree with the idea that local towns should focus heavily on attracting foreign tourists. First, a sudden increase in visitors can disturb residents' daily life. Overcrowded buses, loud noise, and littering often cause frustration among people who live quietly in small towns. Second, depending too much on tourism can make the local economy unstable. If a natural disaster or global crisis stops travel, towns without other industries will suffer severe financial damage. Therefore, towns should invest in diverse industries rather than relying mainly on tourism.",
          ja: "地方の町が外国人観光客誘致に過度に注力すべきだという意見には反対です。第1に、訪問客の急増は住民の日常生活を乱します。バスの混雑や騒音、ポイ捨ては静かに暮らす住民の不満を招きます。第2に、観光への過度な依存は地域経済を不安定にします。自然災害や国際危機で旅行が止まると他の産業がない町は深刻な打撃を受けます。したがって、観光頼みではなく多様な産業に投資すべきです。",
          point: "オーバーツーリズム＋経済の脆弱性という現代社会に即した2軸（91語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_05",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "キャッシュレス社会への完全移行は望ましいか？",
      promptEn: "TOPIC: Some people say that society should stop using physical cash completely and become fully cashless. Do you agree with this opinion?\nPOINTS: Convenience / Privacy / Safety\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：社会は現金の使用を完全にやめ、完全なキャッシュレス社会になるべきだという意見があります。賛成ですか？（観点：利便性／プライバシー／安全性）80〜100語で書きなさい。",
      points: ["Convenience", "Privacy", "Safety"],
      usefulPhrases: ["I agree / disagree that ...", "First, in terms of safety, ...", "Second, ...", "power outages", "personal information"],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree that society should become fully cashless in the future. First, cashless payments offer unmatched convenience. People do not need to carry heavy wallets or visit ATMs, and digital apps automatically record spending so managing a monthly budget becomes much easier. Second, removing physical cash can improve safety. Without cash kept inside stores or pockets, the risk of street theft and shop robberies is likely to decrease significantly. For these reasons, moving toward a completely cashless society will make everyday life smoother and safer.",
          ja: "将来、社会は完全キャッシュレスになるべきだと考えます。第1に、比類ない利便性があります。重い財布を持ち歩いたりATMへ行ったりする必要がなく、アプリが自動で支出を記録するため毎月の家計管理も楽になります。第2に、現金をなくすことで安全性が高まります。店舗やポケットに現金がなければ路上窃盗や店舗強盗のリスクが大きく減るでしょう。これらの理由から、完全キャッシュレス化は日常をより円滑で安全にします。",
          point: "家計管理の自動化＋防犯効果で説得力高く90語にまとめています。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I disagree with the opinion that society should stop using physical cash completely. First, cash is vital for safety during emergencies. When earthquakes or typhoons cause power outages and network failures, electronic payment systems stop working, leaving cash as the only reliable way to buy food and water. Second, a fully cashless society raises serious privacy concerns. Because every purchase is tracked digitally, people's personal habits and location data could be misused. Therefore, cash should remain available alongside digital payments.",
          ja: "社会が現金を完全にやめるべきだという意見には反対です。第1に、緊急時の安全にとって現金は不可欠です。地震や台風で停電や通信障害が起きると電子決済は止まり、食料や水を買う唯一の確実な手段は現金になります。第2に、完全キャッシュレスは深刻なプライバシー懸念を生みます。全購入履歴がデジタル追跡されるため個人の行動データが悪用される恐れがあります。したがって、デジタル決済と併用して現金も残すべきです。",
          point: "災害時の停電・通信障害とプライバシー保護は2級で非常に高く評価される論点（85語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_06",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "高校でプログラミング教育をさらに強化すべきか？",
      promptEn: "TOPIC: Today, digital technology is used in almost every industry. Do you think high schools should spend more time teaching computer programming?\nPOINTS: Future careers / Problem-solving / Study load\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：今日、ほぼすべての産業でデジタル技術が使われています。高校はプログラミング教育にもっと時間を割くべきだと思いますか？（観点：将来の仕事／問題解決力／学習負担）80〜100語で書きなさい。",
      points: ["Future careers", "Problem-solving", "Study load"],
      usefulPhrases: ["I believe high schools should ...", "First, ...", "Second, ...", "logical thinking", "core subjects"],
      models: [
        {
          stance: "賛成（Yes）の解答例",
          text: "I believe high schools should spend more time teaching computer programming. First, programming skills are highly valuable for students' future careers. Because almost every field, from medicine to design, relies on software today, learning how programs work gives young people wider job opportunities. Second, studying programming strengthens problem-solving abilities. Writing code requires students to break complex tasks into logical steps and fix mistakes patiently, which helps them in all subjects. In conclusion, expanding programming classes prepares high school students well for modern society.",
          ja: "高校はプログラミング教育にもっと時間を割くべきだと思います。第1に、プログラミング技術は将来のキャリアに非常に有益です。医療からデザインまでほぼ全分野がソフトウェアに依存する現代では、仕組みを学ぶことで職業の選択肢が広がります。第2に、問題解決力を鍛えられます。コードを書くことで複雑な課題を論理的な手順に分解し粘り強く修正する力が養われます。結論として、プログラミング教育の拡充は現代社会への良い準備になります。",
          point: "break complex tasks into logical steps のような明確な具体説明が◎（88語）。"
        },
        {
          stance: "反対（No）の解答例",
          text: "I do not think high schools should spend more time teaching computer programming. First, high school students already face a heavy study load. Adding more programming lessons would reduce time for core subjects such as Japanese, mathematics, and science, as well as club activities and sleep. Second, not every student plans to choose a career in technology. Students who are deeply interested in programming can study it through clubs, online courses, or university classes. Therefore, basic introductory lessons at high school are already sufficient.",
          ja: "高校がプログラミング教育にこれ以上時間を割くべきだとは思いません。第1に、高校生はすでに重い学習負担を抱えています。授業を増やせば国語・数学・理科などの主要教科や部活、睡眠時間が削られます。第2に、全員がIT分野の職業を目指すわけではありません。強い関心のある生徒は部活やオンライン講座、大学で学べます。したがって、高校では基礎的な入門授業で十分です。",
          point: "Study load と Future careers の両方を使って過不足なくまとめた87語。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_07",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "ニュースは紙の新聞よりネットで読む方が良いか？",
      promptEn: "TOPIC: Nowadays, many people read news online instead of buying printed newspapers. Do you think this is a good trend?\nPOINTS: Cost / Environment / Reliability\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：今日、多くの人が紙の新聞を買わずにオンラインでニュースを読んでいます。これは良い傾向だと思いますか？（観点：コスト／環境／信頼性）80〜100語で書きなさい。",
      points: ["Cost", "Environment", "Reliability"],
      usefulPhrases: ["I think this is a good trend.", "First, ...", "Second, ...", "save trees and paper", "fake news"],
      models: [
        {
          stance: "良い傾向（Yes）の解答例",
          text: "I think reading news online instead of printed newspapers is a good trend. First, it is much better for the environment. Producing and delivering millions of paper newspapers every morning consumes huge amounts of trees, ink, and fuel, whereas digital news creates no paper waste. Second, online news helps readers save on cost. Many reliable news websites offer free articles or cheaper digital plans, allowing students and families to stay informed about world events easily. For these reasons, the shift toward online news is positive.",
          ja: "紙の新聞の代わりにオンラインでニュースを読むのは良い傾向だと思います。第1に、環境にずっと良いです。毎朝何百万部もの紙新聞を製造・配達するには膨大な木・インク・燃料を消費しますが、デジタルなら紙ごみが出ません。第2に、費用の節約になります。信頼できるニュースサイトも多くが無料記事や割安プランを提供し、学生や家庭も気軽に世界の出来事を知れます。これらの理由から、オンライン化は前向きな流れです。",
          point: "whereas（一方で）を使った対比構文が2級の文法力をしっかりアピール（88語）。"
        },
        {
          stance: "問題がある（No）の解答例",
          text: "I do not think reading news only online is a good trend. First, there is a major issue with reliability. On the internet, false rumors and sensational articles spread rapidly without careful fact-checking, making it hard for readers to tell truth from fiction. Second, printed newspapers are still valuable because editors carefully verify information and present diverse topics on each page, whereas online users tend to read only stories that match their own views. Therefore, printed newspapers continue to play an important role in society.",
          ja: "オンラインだけでニュースを読むのは良い傾向だとは思いません。第1に、信頼性の大きな問題があります。ネット上では慎重な事実確認なしに誤情報や扇情的な記事が急速に広がり、真偽の見分けが困難です。第2に、紙新聞では編集者が情報を精査し多様な話題を紙面に載せるのに対し、ネットでは自分の考えに合う記事ばかり読みがちです。したがって、紙の新聞は社会で依然として重要な役割を果たしています。",
          point: "fact-checking / tell truth from fiction など2級上位の表現が光る89語。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_08",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "都市部にもっと緑地・公園を増やすべきか？",
      promptEn: "TOPIC: Some people say that large cities should create more parks and green spaces. Do you agree with this opinion?\nPOINTS: Cost / Health / Environment\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：大都市はもっと公園や緑地を作るべきだという意見があります。賛成ですか？（観点：コスト／健康／環境）80〜100語で書きなさい。",
      points: ["Cost", "Health", "Environment"],
      usefulPhrases: ["I strongly agree that ...", "First, parks improve citizens' health.", "Second, ...", "heat island effect", "limited land"],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I strongly agree that large cities should create more parks and green spaces. First, green areas greatly benefit residents' physical and mental health. People can jog, walk their dogs, or simply relax among trees, which helps reduce daily stress caused by busy urban life. Second, trees and plants improve the city environment. They absorb carbon dioxide, provide cool shade during hot summers, and help lower rising urban temperatures. In conclusion, building more parks makes big cities healthier and more comfortable places for everyone to live.",
          ja: "大都市はもっと公園や緑地を作るべきだという意見に強く賛成です。第1に、緑地は住民の心身の健康に大きな利益をもたらします。ジョギングや犬の散歩、木々の間での休息により忙しい都市生活のストレスを減らせます。第2に、木や植物は都市環境を改善します。二酸化炭素を吸収し暑い夏に涼しい日陰を作り都市の気温上昇を抑えます。結論として、公園を増やすことで大都市はより健康で快適な住まいになります。",
          point: "Health（心身両面）＋Environment（CO2吸収・気温低下）の王道89語。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I do not think large cities should focus on creating more new parks right now. First, buying land and maintaining large green spaces in crowded cities requires an enormous cost. That tax money could be used for more urgent needs, such as hospitals, childcare centers, or safer roads. Second, land in big cities is extremely limited, so turning wide areas into parks may reduce space for affordable housing and push rents even higher. Therefore, cities should improve existing parks rather than building many new ones.",
          ja: "今すぐ大都市が新しい公園を増やすことに注力すべきだとは思いません。第1に、過密な都市で土地を買い広い緑地を維持するには莫大なコストがかかります。その税金は病院や保育所、安全な道路などより緊急な課題に使えます。第2に、大都市の土地は極めて限られているため公園化は手頃な住宅用地を減らし家賃をさらに押し上げかねません。したがって、新設より既存公園の改善を行うべきです。",
          point: "住宅価格・税金の優先順位という社会的な視点が光る86語。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_09",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "高齢者の雇用機会をもっと増やすべきか？",
      promptEn: "TOPIC: As the population ages, some people say companies should create more job opportunities for elderly people. Do you agree with this opinion?\nPOINTS: Economy / Experience / Health\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：高齢化が進む中、企業は高齢者のための雇用機会をもっと増やすべきだという意見があります。賛成ですか？（観点：経済／経験／健康）80〜100語で書きなさい。",
      points: ["Economy", "Experience", "Health"],
      usefulPhrases: ["I agree that companies should ...", "First, ...", "Second, ...", "labor shortage", "stay active and healthy"],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree that companies should create more job opportunities for elderly people. First, employing older workers helps solve the serious labor shortage and supports the economy. Many seniors are still capable and willing to work, so hiring them keeps businesses running smoothly. Second, working helps elderly people stay physically and mentally healthy. Having a daily schedule and interacting with coworkers gives them a strong sense of purpose and prevents loneliness. For these reasons, offering flexible jobs to seniors benefits both companies and society.",
          ja: "企業は高齢者の雇用機会をもっと増やすべきだと考えます。第1に、シニア層の雇用は深刻な人手不足の解消と経済の下支えになります。働く能力と意欲のある高齢者は多く、採用により企業運営が円滑になります。第2に、働くことは高齢者の心身の健康維持に役立ちます。日々の予定や同僚との交流が生きがいを生み孤立を防ぎます。これらの理由から、柔軟な雇用機会の提供は企業と社会双方に有益です。",
          point: "labor shortage「人手不足」・sense of purpose「生きがい」を使った87語の優等生エッセイ。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I do not think companies should focus mainly on hiring more elderly people. First, working long hours can be risky for seniors' health. Even light work can cause fatigue or accidents as people grow older, so seniors deserve time to rest and enjoy hobbies after retirement. Second, increasing positions for older workers might reduce hiring and promotion opportunities for young graduates entering the job market. In conclusion, instead of asking elderly people to keep working, society should strengthen pension systems and support younger generations.",
          ja: "企業が主に高齢者の雇用を増やすことに注力すべきだとは思いません。第1に、長時間の労働は高齢者の健康リスクになり得ます。軽作業でも加齢に伴い疲労や事故が起きやすいため、定年後は休息や趣味を楽しむ時間を持つべきです。第2に、シニア枠の拡大は新卒の若者の採用や昇進機会を減らす恐れがあります。結論として、高齢者に働き続けさせるより年金制度の強化と若年層支援を行うべきです。",
          point: "Health と世代間バランスという説得力ある視点（89語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_10",
      grade: "2",
      taskType: "意見論述",
      wordMin: 80,
      wordMax: 100,
      title: "高校の授業で金融・お金の知識を教えるべきか？",
      promptEn: "TOPIC: Some people say that high schools should teach students how to manage money, such as budgeting and saving. Do you agree with this opinion?\nPOINTS: Future life / Safety / School curriculum\nWrite your essay in 80–100 words using TWO of the points.",
      promptJa: "トピック：高校は家計管理や貯蓄などのお金の管理方法を生徒に教えるべきだという意見があります。賛成ですか？（観点：将来の生活／安全性／学校のカリキュラム）80〜100語で書きなさい。",
      points: ["Future life", "Safety", "School curriculum"],
      usefulPhrases: ["I agree that high schools should ...", "First, ...", "Second, ...", "financial troubles", "avoid online scams"],
      models: [
        {
          stance: "賛成（Agree）の解答例",
          text: "I agree that high schools should teach students how to manage money. First, financial knowledge is essential for their future life as independent adults. Learning how to budget, save, and understand taxes before graduation helps young people avoid serious debt when they start living alone. Second, money education improves safety. Today, many young adults fall victim to online scams or misuse credit cards simply because they were never taught the risks. For these reasons, practical financial lessons should be an important part of high school education.",
          ja: "高校は生徒にお金の管理方法を教えるべきだと考えます。第1に、金融知識は自立した大人としての将来の生活に不可欠です。卒業前に予算管理・貯蓄・税金を学んでおけば一人暮らしを始めた際の深刻な借金を防げます。第2に、安全性を高めます。リスクを教わらなかったためにネット詐欺やクレジットカードの使いすぎに陥る若者が多いです。これらの理由から、実践的な金融教育は高校教育の重要な一部にすべきです。",
          point: "fall victim to online scams「ネット詐欺の被害に遭う」など具体性抜群（91語）。"
        },
        {
          stance: "反対（Disagree）の解答例",
          text: "I do not think high schools need to add special classes on managing money. First, the school curriculum is already overcrowded with required subjects and university entrance exam preparation. Adding another subject would put even more pressure on both students and teachers. Second, money management is something young people can learn more naturally at home with their families. Parents can teach practical habits, such as saving allowance or comparing prices at supermarkets, in daily life. Therefore, financial education is better handled outside the classroom.",
          ja: "高校が特別なお金の管理の授業を増やす必要があるとは思いません。第1に、学校のカリキュラムはすでに必修科目や大学入試対策で過密です。さらに科目を増やすと生徒と教師双方の負担が増えます。第2に、お金の管理は家庭で家族と自然に学べるものです。お小遣いの貯蓄やスーパーでの価格比較といった実践習慣は日常生活で親が教えられます。したがって、金融教育は教室の外で行う方が適切です。",
          point: "カリキュラム過密＋家庭教育の役割という明確な2論点（89語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_11",
      grade: "2",
      taskType: "英文要約",
      wordMin: 45,
      wordMax: 55,
      title: "【英文要約】屋上菜園（Rooftop Gardens）の利点と課題",
      promptEn: "Read the article below and summarize it in your own words in 45–55 words.\n\n[Paragraph 1]\nIn many crowded cities, buildings leave very little land for parks or farms. To solve this problem, more schools and office buildings have begun creating rooftop gardens. These green spaces allow city residents to grow fresh vegetables and flowers right above busy streets.\n\n[Paragraph 2]\nRooftop gardens bring several clear benefits. Growing plants on roofs helps keep buildings cooler in summer, which lowers electricity use for air conditioning. In addition, harvesting food locally reduces the need to transport vegetables over long distances, cutting carbon emissions.\n\n[Paragraph 3]\nHowever, creating rooftop gardens also involves challenges. Older buildings often cannot support the heavy weight of wet soil and plants without expensive structural repairs. Moreover, regular watering and care require dedicated volunteers or trained staff.",
      promptJa: "【英文要約】3段落の英文（都市部の屋上菜園の広がり・利点・課題）を読み、自分の言葉で45〜55語に要約しなさい。",
      usefulPhrases: ["More city buildings are ...", "They help ...", "However, ...", "high repair costs", "regular maintenance"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "To add greenery in crowded cities, many buildings are creating rooftop gardens to grow fresh food. These gardens keep buildings cooler, reduce energy use, and lower carbon emissions from food transport. However, older buildings may need costly repairs to hold the weight, and the plants require regular care by staff or volunteers.",
          ja: "過密な都市に緑を増やすため、多くの建物が新鮮な食材を育てる屋上菜園を作っている。屋上菜園は建物を涼しく保ち、電力消費や食品輸送による炭素排出を減らす。しかし、古い建物は重みに耐えるため高額な改修が必要な場合があり、植物にはスタッフやボランティアによる定期的な手入れも必要だ。",
          point: "第1段落（背景）→第2段落（利点2つ）→第3段落（課題2つ）をすべて押さえてちょうど51語！"
        },
        {
          stance: "言い換え重視モデル",
          text: "Many urban buildings now install rooftop gardens due to limited ground space. Such gardens lower indoor summer heat, save electricity, and cut transport-related emissions by producing local food. Nevertheless, high reinforcement costs for older roofs and the need for ongoing maintenance remain major obstacles.",
          ja: "地上の空間が限られる中、多くの都市の建物が屋上菜園を導入している。こうした菜園は夏の室内温度を下げ、節電し、地産地消により輸送関連の排出を減らす。それでも、古い屋根の高額な補強費と継続的な維持管理の必要性が大きな課題として残っている。",
          point: "原文表現を install / reinforcement / ongoing maintenance などに言い換えた45語の優秀要約。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_12",
      grade: "2",
      taskType: "英文要約",
      wordMin: 45,
      wordMax: 55,
      title: "【英文要約】図書館の「モノの貸出（Library of Things）」",
      promptEn: "Read the article below and summarize it in your own words in 45–55 words.\n\n[Paragraph 1]\nTraditionally, public libraries have lent books, magazines, and DVDs. Recently, however, some libraries have started a new service called a \"Library of Things,\" which lets residents borrow everyday items such as sewing machines, camping gear, and power tools.\n\n[Paragraph 2]\nThis service is popular for two main reasons. First, people can save money because they do not need to buy expensive items that they only use once or twice a year. Second, sharing goods within a community reduces waste and helps protect natural resources.\n\n[Paragraph 3]\nOn the other hand, running this service is not always easy for libraries. Staff members must spend extra time checking and repairing returned items to keep them safe. Also, storing bulky equipment takes up valuable space that could otherwise hold books.",
      promptJa: "【英文要約】3段落の英文（図書館での日用品貸出サービス・利点・課題）を読み、自分の言葉で45〜55語に要約しなさい。",
      usefulPhrases: ["Some public libraries now lend ...", "This helps residents ...", "On the other hand, ...", "checking and repairing", "storage space"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Some public libraries now lend everyday tools and equipment through a \"Library of Things.\" This service helps residents save money on rarely used items while reducing waste through sharing. However, libraries face difficulties because staff must spend time inspecting and fixing returned goods, and large items take up limited storage space.",
          ja: "一部の公立図書館では「モノの図書館」を通じて日用品や道具を貸し出している。このサービスは住民がめったに使わない品の購入費を節約し、共有によってごみも減らす。しかし、職員が返却品の点検・修理に時間を割く必要があり、大きな品が限られた保管場所を占めるという課題もある。",
          point: "3段落の要点をバランス良く言い換えて51語にまとめた2級満点レベルの要約。"
        },
        {
          stance: "簡潔モデル解答例",
          text: "Recently, several libraries have begun lending useful items like tools and camping gear. Borrowing instead of buying saves residents money and lowers community waste. Still, librarians must devote extra effort to maintaining returned items safely, and storing bulky objects reduces the room available for books.",
          ja: "最近、いくつかの図書館が工具やキャンプ用品などの便利な品を貸し出し始めた。買わずに借りることで住民の節約になり地域のごみも減る。それでも、司書は返却品の安全な維持管理に余分な労力を割く必要があり、かさばる物の保管は本のための空間を減らしてしまう。",
          point: "原文のコピペを避けつつ全要素を網羅した46語。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_13",
      grade: "2",
      taskType: "英文要約",
      wordMin: 45,
      wordMax: 55,
      title: "【英文要約】夜の街灯と光害（Light Pollution）対策",
      promptEn: "Read the article below and summarize it in your own words in 45–55 words.\n\n[Paragraph 1]\nBright streetlights make modern towns safer at night, yet excessive artificial light has created a growing issue known as light pollution. In response, several towns have begun installing special shielded lamps that direct light downward instead of into the sky.\n\n[Paragraph 2]\nUsing shielded lamps offers important advantages. Because less light escapes upward, residents can once again see starry night skies, and nocturnal animals such as owls and insects are less disturbed. Furthermore, focused lighting wastes less energy, lowering electricity bills for local governments.\n\n[Paragraph 3]\nDespite these benefits, replacing existing streetlights faces obstacles. Upgrading thousands of lamps across a city requires a large initial budget. In addition, some residents worry that dimmer streets might feel less secure when walking home late at night.",
      promptJa: "【英文要約】3段落の英文（光害対策の遮光街灯・利点・課題）を読み、自分の言葉で45〜55語に要約しなさい。",
      usefulPhrases: ["To reduce light pollution, ...", "These lamps ...", "However, ...", "high initial cost", "safety concerns"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "To reduce light pollution, some towns are installing shielded streetlights that shine downward. These lamps restore starry skies, protect nighttime wildlife, and cut municipal electricity costs by wasting less energy. However, replacing many old lamps requires a large upfront budget, and some residents worry that darker streets may feel less safe.",
          ja: "光害を減らすため、一部の自治体は下向きに照らす遮光街灯を導入している。これにより星空が戻り、夜行性の野生生物が守られ、無駄な電力が減って自治体の電気代も下がる。しかし、多数の旧式街灯の交換には高額な初期費用がかかり、暗い通りは治安面で不安だと感じる住民もいる。",
          point: "各段落の核心（対策・3利点・2課題）を51語に凝縮した模範解答。"
        },
        {
          stance: "別パターン解答例",
          text: "Several towns now use downward-facing streetlights to combat light pollution. This approach makes stars visible again, causes less harm to nocturnal wildlife, and lowers energy bills. Nevertheless, the high initial expense of changing existing lights and residents' fears about nighttime safety remain key challenges.",
          ja: "いくつかの町では光害対策として下向き街灯を使っている。この方法により星が再び見え、夜行性動物への悪影響が減り、電気代も下がる。それでも、既存照明の交換にかかる高額な初期費用と夜間の安全に対する住民の不安が主な課題として残っている。",
          point: "combat / approach / fears about nighttime safety と自然な言い換えで45語。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_14",
      grade: "2",
      taskType: "英文要約",
      wordMin: 45,
      wordMax: 55,
      title: "【英文要約】学校での昼寝タイム（Short Naps）の導入",
      promptEn: "Read the article below and summarize it in your own words in 45–55 words.\n\n[Paragraph 1]\nMany teenagers do not get enough sleep on weekdays because of homework, club activities, and smartphone use. To help students stay alert, a growing number of high schools have introduced a short fifteen-minute nap time right after lunch.\n\n[Paragraph 2]\nSupporters point out clear academic and health benefits. After a brief rest, students feel more refreshed and concentrate better during afternoon classes. Teachers also report that students show improved memory and make fewer careless mistakes on tests.\n\n[Paragraph 3]\nStill, the program has drawn some criticism. Certain educators argue that taking fifteen minutes out of the school day reduces valuable instruction time. Others note that some students cannot fall asleep quickly in a noisy classroom, making the break less effective for them.",
      promptJa: "【英文要約】3段落の英文（高校での15分間昼寝タイム導入・利点・批判）を読み、自分の言葉で45〜55語に要約しなさい。",
      usefulPhrases: ["Some high schools have introduced ...", "Short naps help students ...", "However, critics argue that ...", "instruction time", "noisy classrooms"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "Because many teenagers lack sleep, some high schools now offer a 15-minute nap after lunch. This brief rest helps students feel refreshed, focus better in afternoon classes, and improve memory and test accuracy. However, critics say it cuts teaching time, and some students struggle to sleep in noisy classrooms.",
          ja: "睡眠不足の十代が多いため、昼食後に15分の昼寝時間を設ける高校が増えている。短い休息は生徒をリフレッシュさせ、午後の授業への集中力や記憶力、テストの正確さを高める。しかし、批判派は授業時間が削られると主張し、騒がしい教室では眠れない生徒もいる。",
          point: "背景＋3つの効果＋2つの批判をテンポ良く49語にまとめたお手本要約。"
        },
        {
          stance: "別パターン解答例",
          text: "To address teenagers' sleep shortages, more high schools have added a short post-lunch nap. Supporters note that resting boosts afternoon concentration, memory, and test performance. Nevertheless, opponents worry that it shortens class hours and is ineffective for students who cannot easily fall asleep in noisy rooms.",
          ja: "十代の睡眠不足に対処するため、昼食後に短い昼寝を導入する高校が増えている。賛成派は休息が午後の集中力・記憶力・テスト成績を高めると指摘する。それでも反対派は授業時間が短くなり、うるさい部屋で寝つけない生徒には効果がないと懸念している。",
          point: "Supporters / opponents の対比構文が2級要約でとても読みやすい（47語）。"
        }
      ]
    }),
    makePrompt({
      id: "ekw2_15",
      grade: "2",
      taskType: "英文要約",
      wordMin: 45,
      wordMax: 55,
      title: "【英文要約】食品ロス削減アプリ（Food-Sharing Apps）の普及",
      promptEn: "Read the article below and summarize it in your own words in 45–55 words.\n\n[Paragraph 1]\nEvery day, bakeries and restaurants throw away large amounts of unsold food that is still safe to eat. Recently, smartphone apps have appeared that connect these shops with local customers who want to buy leftover meals at discounted prices.\n\n[Paragraph 2]\nBoth shops and consumers benefit from these apps. Businesses can recover some of their costs instead of paying to dispose of extra food, while customers enjoy tasty meals for less money. At the same time, cutting food waste helps protect the environment.\n\n[Paragraph 3]\nHowever, users sometimes face inconveniences. Because the available food depends on what remains unsold each day, customers usually cannot choose specific menu items in advance. Also, pickup times are often limited to late evening hours right before closing.",
      promptJa: "【英文要約】3段落の英文（売れ残り食品の割引販売アプリ・利点・不便な点）を読み、自分の言葉で45〜55語に要約しなさい。",
      usefulPhrases: ["New smartphone apps connect ...", "Shops ..., while customers ...", "However, ...", "cannot choose specific items", "late pickup times"],
      models: [
        {
          stance: "標準モデル解答例",
          text: "New smartphone apps connect restaurants and bakeries with customers to sell leftover food at lower prices. Shops earn back costs, buyers get affordable meals, and food waste decreases, helping the environment. However, users cannot pick specific dishes beforehand and often have to collect their food late at night.",
          ja: "新しいスマホアプリは飲食店やパン屋と客を結び、売れ残り食品を割安で販売している。店は費用を回収でき、客は手頃に食事を得られ、食品ロスが減って環境保護にもつながる。しかし、利用者は事前に具体的なメニューを選べず、夜遅くに受け取らなければならないことが多い。",
          point: "店・客・環境の3利点＋2つの不便点を過不足なく49語で要約！"
        },
        {
          stance: "別パターン解答例",
          text: "Food-sharing apps allow eateries to sell daily leftovers cheaply to nearby residents. This reduces disposal costs for shops, saves buyers money, and lowers environmental damage from food waste. Yet, customers face drawbacks because they cannot choose exact items in advance and must pick them up near closing time.",
          ja: "フードシェアアプリは飲食店が日々の余剰食品を近隣住民へ安く売ることを可能にする。これにより店の廃棄コストが減り、購入者の節約になり、食品ロスによる環境負荷も下がる。しかし、事前に正確な商品を選べず閉店間際に受け取る必要があるという欠点もある。",
          point: "eateries / drawbacks / exact items など語彙の言い換えが巧みな48語。"
        }
      ]
    })
  ];
})();
