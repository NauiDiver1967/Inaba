// 英検6級（予想問題） 大問2形式 対話文の空所補充 全50問（小学校高学年〜中1入門レベル・独自作成）
(function () {
  const rows = [
    // 日常・学校 (1-18)
    [[["Girl", "What time is it now, Ken?"], ["Boy", "(     ) Let's hurry!"]], ["It's eight thirty.", "It's Tuesday.", "It's sunny.", "It's in May."], 0, "日常・学校", "女の子: ケン、今何時？ / 男の子: 8時30分だよ。急ごう！", "What time is it? には時刻（It's eight thirty.）で答える。"],
    [[["Teacher", "What day is it today?"], ["Student", "(     ) We have English today."]], ["It's Thursday.", "It's nine o'clock.", "It's warm.", "It's my book."], 0, "日常・学校", "先生: 今日は何曜日ですか？ / 生徒: 木曜日です。今日は英語があります。", "What day is it? には曜日（Thursday）で答える。"],
    [[["Boy", "Where do you live, Emma?"], ["Girl", "(     ) Near the big park."]], ["I live in Sendai.", "I'm from Australia.", "I'm eleven.", "I like music."], 0, "日常・学校", "男の子: エマはどこに住んでいるの？ / 女の子: 仙台に住んでいるよ。大きな公園の近く。", "Where do you live?「どこに住んでいますか？」には I live in 〜。"],
    [[["Girl", "How's the weather today, Tom?"], ["Boy", "(     ) Let's play outside!"]], ["It's sunny and warm.", "It's Monday.", "It's ten o'clock.", "It's a kite."], 0, "日常・学校", "女の子: トム、今日の天気はどう？ / 男の子: 晴れて暖かいよ。外で遊ぼう！", "How's the weather? には天気（sunny and warm）で答える。"],
    [[["Boy", "What's your favorite subject, Yuka?"], ["Girl", "(     ) I love numbers."]], ["I like math best.", "I like winter best.", "I like dogs best.", "I like apples best."], 0, "日常・学校", "男の子: ユカの一番好きな教科は何？ / 女の子: 算数が一番好き。数字が大好きなの。", "subject「教科」＋ numbers「数字」から math。"],
    [[["Girl", "When is your birthday, Riku?"], ["Boy", "(     )"]], ["It's November fifth.", "It's Friday.", "It's four o'clock.", "It's in my room."], 0, "日常・学校", "女の子: リクの誕生日はいつ？ / 男の子: 11月5日だよ。", "When「いつ」＋ birthday には月日（November fifth）で答える。"],
    [[["Boy", "How do you go to school, Mika?"], ["Girl", "(     ) It takes fifteen minutes."]], ["I go by bus.", "I go at eight.", "I like my teacher.", "Yes, I do."], 0, "日常・学校", "男の子: ミカはどうやって学校へ行くの？ / 女の子: バスで行くよ。15分かかるの。", "How do you go 〜?「どうやって行く？」には手段（by bus）で答える。"],
    [[["Girl", "Who is that man in the kitchen?"], ["Boy", "(     ) He is cooking curry."]], ["He is my dad.", "He is in Tokyo.", "He is forty.", "He likes soccer."], 0, "日常・学校", "女の子: 台所にいるあの男の人はだれ？ / 男の子: お父さんだよ。カレーを作っているんだ。", "Who「だれ？」には人物（my dad）で答える。"],
    [[["Mother", "What time do you get up on Sundays?"], ["Son", "(     )"]], ["I usually get up at eight.", "I go to bed at ten.", "I eat toast.", "It's Sunday."], 0, "日常・学校", "母: 日曜日は何時に起きるの？ / 息子: ふだんは8時に起きるよ。", "What time do you get up? には起きる時刻で答える。"],
    [[["Girl", "What's your hobby, Ken?"], ["Boy", "(     ) Look at this robot!"]], ["I like making model kits.", "I'm twelve years old.", "It's four thirty.", "Yes, I do."], 0, "日常・学校", "女の子: ケン、趣味は何？ / 男の子: プラモデル作りが好きだよ。このロボット見て！", "What's your hobby?「趣味は何？」への自然な答え。"],
    [[["Boy", "Do you have any brothers or sisters?"], ["Girl", "(     ) His name is Kaito."]], ["Yes, I have one little brother.", "Yes, I am.", "No, I can't.", "It's my bag."], 0, "日常・学校", "男の子: 兄弟や姉妹はいる？ / 女の子: うん、弟が1人いるよ。名前はカイト。", "His name から男の子の兄弟（little brother）がいるとわかる。"],
    [[["Girl", "Where is your sister now, Leo?"], ["Boy", "(     ) She loves reading books."]], ["She is at the library.", "She is nine.", "She is very kind.", "She has two pens."], 0, "日常・学校", "女の子: レオ、妹（姉）さんは今どこ？ / 男の子: 図書館にいるよ。本を読むのが大好きなんだ。", "Where「どこ」＋ reading books から library（図書館）。"],
    [[["Teacher", "Did you finish your homework, Sora?"], ["Boy", "(     ) Here it is!"]], ["Yes, I did.", "Yes, I am.", "No, I can't.", "Thank you."], 0, "日常・学校", "先生: ソラ、宿題は終わりましたか？ / 男の子: はい、終わりました！これです！", "Did you 〜? への肯定の返事は Yes, I did.。"],
    [[["Boy", "What is your favorite season, Ami?"], ["Girl", "(     ) I love cherry blossoms."]], ["I like spring best.", "I like music best.", "I like Sunday best.", "I like pink best."], 0, "日常・学校", "男の子: アミの一番好きな季節は何？ / 女の子: 春が一番好き。桜が大好きなの。", "season「季節」＋ cherry blossoms「桜」から spring（春）。"],
    [[["Girl", "Is your dad a teacher, Ben?"], ["Boy", "(     ) He works at a hospital."]], ["No, he is a doctor.", "Yes, he is.", "No, I'm not.", "He is at home."], 0, "日常・学校", "女の子: ベンのお父さんは先生なの？ / 男の子: ううん、医者だよ。病院で働いているんだ。", "hospital「病院」で働いているので doctor。"],
    [[["Boy", "Whose umbrella is this?"], ["Girl", "(     ) Thank you!"]], ["Oh, it's mine!", "It's blue.", "It's rainy.", "It's near the door."], 0, "日常・学校", "男の子: これだれの傘？ / 女の子: あっ、私の！ありがとう！", "Whose 〜?「だれのもの？」には It's mine!。"],
    [[["Girl", "What are you doing now, Tom?"], ["Boy", "(     ) We have a test tomorrow."]], ["I'm studying math.", "I study every day.", "I'm in my room.", "It's seven o'clock."], 0, "日常・学校", "女の子: トム、今何しているの？ / 男の子: 算数を勉強しているよ。明日テストなんだ。", "What are you doing? には現在進行形（I'm studying 〜）で答える。"],
    [[["Boy", "How old is your cute cat?"], ["Girl", "(     ) She is still small."]], ["She is one year old.", "She is white.", "She likes fish.", "She is sleeping."], 0, "日常・学校", "男の子: かわいいネコは何歳なの？ / 女の子: 1歳だよ。まだ小さいんだ。", "How old には年齢（one year old）で答える。"],

    // 買い物・外食 (19-30)
    [[["Customer", "Excuse me. How much is this blue notebook?"], ["Clerk", "(     )"]], ["It's 200 yen.", "It's very big.", "It's on the table.", "Yes, it is."], 0, "買い物・外食", "客: すみません、この青いノートはいくらですか？ / 店員: 200円です。", "How much 〜?「いくら？」には金額（200 yen）で答える。"],
    [[["Waiter", "Are you ready to order?"], ["Woman", "(     ) A cheese sandwich and orange juice, please."]], ["Yes, please.", "No, thank you.", "Here you are.", "You're welcome."], 0, "買い物・外食", "店員: ご注文はお決まりですか？ / 女性: はい。チーズサンドとオレンジジュースをお願いします。", "注文を始める自然な返事。"],
    [[["Mother", "What would you like for breakfast, Ken?"], ["Boy", "(     )"]], ["I'd like toast and eggs.", "I like soccer.", "It's seven thirty.", "Yes, I do."], 0, "買い物・外食", "母: ケン、朝ごはんは何がいい？ / 男の子: トーストと卵がいいな。", "What would you like 〜? には I'd like 〜 で答える。"],
    [[["Clerk", "Can I help you?"], ["Girl", "(     ) Do you have any white socks?"]], ["Yes, please.", "You're welcome.", "I'm fine.", "Good morning."], 0, "買い物・外食", "店員: いらっしゃいませ。 / 女の子: はい、お願いします。白い靴下はありますか？", "店員への返事として Yes, please.。"],
    [[["Father", "How is the spaghetti, Yumi?"], ["Girl", "(     ) I want to eat it again."]], ["It's very delicious!", "It's 900 yen.", "It's in the kitchen.", "It's hot today."], 0, "買い物・外食", "父: ユミ、スパゲッティはどう？ / 女の子: すごくおいしいよ！また食べたいな。", "味を聞かれているので It's very delicious!。"],
    [[["Customer", "Can I have three bananas, please?"], ["Clerk", "(     ) That's 300 yen."]], ["Sure. Here you are.", "No, I can't.", "Thank you.", "See you."], 0, "買い物・外食", "客: バナナを3本ください。 / 店員: はい、どうぞ。300円になります。", "商品を渡すときは Here you are.。"],
    [[["Girl", "Which T-shirt do you like, the red one or the green one?"], ["Boy", "(     ) Green is my favorite color."]], ["I like the green one.", "Yes, I do.", "It's 1,000 yen.", "Here you are."], 0, "買い物・外食", "女の子: 赤いのと緑の、どっちのTシャツが好き？ / 男の子: 緑の方が好きだよ。緑が一番好きな色なんだ。", "選択疑問文への応答。"],
    [[["Mother", "Do you want some more rice, Sora?"], ["Boy", "(     ) I'm already full."]], ["No, thank you.", "Yes, please.", "Here you are.", "Me, too."], 0, "買い物・外食", "母: ソラ、ご飯のおかわりはいる？ / 男の子: いや、結構だよ。もうお腹いっぱいなんだ。", "full「満腹」なので No, thank you.。"],
    [[["Boy", "Oh, I'm very thirsty!"], ["Girl", "(     ) Let's buy some juice."]], ["Me, too!", "You're welcome.", "I'm sorry.", "Good night."], 0, "買い物・外食", "男の子: あー、すごくのどが渇いた！ / 女の子: 私も！ジュースを買おうよ。", "同じ状態のときの「私も！」は Me, too!。"],
    [[["Clerk", "Here is your bag and 200 yen change."], ["Customer", "(     )"]], ["Thank you! Goodbye.", "I'm sorry.", "Nice to meet you.", "Yes, I can."], 0, "買い物・外食", "店員: こちら商品とおつりの200円です。 / 客: ありがとうございます！さようなら。", "会計後のあいさつ Thank you! Goodbye.。"],
    [[["Girl", "Look! Those strawberries look so fresh!"], ["Mother", "(     ) Let's buy a box."]], ["They really do!", "It's Sunday.", "You're welcome.", "I'm fine."], 0, "買い物・外食", "女の子: 見て！あのイチゴすごく新鮮そう！ / 母: 本当にそうだね！1箱買おうか。", "agreeing with look... -> They really do!。"],
    [[["Boy", "How much are two pencils?"], ["Clerk", "(     )"]], ["They are 160 yen.", "It's a pencil.", "Yes, they are.", "They are long."], 0, "買い物・外食", "男の子: 鉛筆2本でいくらですか？ / 店員: 160円です。", "two pencils（複数）なので They are 160 yen.。"],

    // 予定・誘い・お願い (31-42)
    [[["Girl", "Let's go to the library after school!"], ["Boy", "(     ) I want to borrow a science book."]], ["Sure! Sounds good.", "No, I'm not.", "It's three o'clock.", "You're welcome."], 0, "予定・誘い・お願い", "女の子: 放課後、図書館へ行こうよ！ / 男の子: いいよ！いいね。理科の本を借りたいんだ。", "誘いに乗る返事 Sure! Sounds good.。"],
    [[["Boy", "What are you going to do this weekend?"], ["Girl", "(     ) I want to see the dolphins."]], ["I'm going to visit the aquarium.", "I go to school.", "It's Saturday.", "I like dolphins."], 0, "予定・誘い・お願い", "男の子: 今週末は何をする予定？ / 女の子: 水族館に行く予定だよ。イルカを見たいんだ。", "週末の予定を聞かれているので I'm going to 〜。"],
    [[["Mother", "Please clean your room before Grandma comes."], ["Girl", "(     ) I'll do it right now."]], ["OK, Mom.", "Thank you.", "You're welcome.", "Goodbye."], 0, "予定・誘い・お願い", "母: おばあちゃんが来る前に部屋を掃除してね。 / 女の子: わかった、お母さん。今すぐやるね。", "指示への返事 OK, Mom.。"],
    [[["Boy", "May I open the window? It's warm here."], ["Teacher", "(     )"]], ["Yes, please do.", "No, I'm not.", "Thank you.", "Good morning."], 0, "予定・誘い・お願い", "男の子: 窓を開けてもいいですか？ここは暑いです。 / 先生: はい、どうぞ開けてください。", "許可を出す表現 Yes, please do.。"],
    [[["Girl", "Can you ride a unicycle, Ken?"], ["Boy", "(     ) It looks hard."]], ["No, I can't.", "Yes, I can.", "Yes, I do.", "No, I'm not."], 0, "予定・誘い・お願い", "女の子: ケン、一輪車に乗れる？ / 男の子: ううん、乗れないよ。難しそうだね。", "It looks hard.「難しそう」と言っているので No, I can't.。"],
    [[["Boy", "Shall we practice soccer together tomorrow?"], ["Girl", "(     ) What time shall we meet?"]], ["Yes, let's!", "I'm sorry.", "You're welcome.", "It's sunny."], 0, "予定・誘い・お願い", "男の子: 明日いっしょにサッカーの練習しない？ / 女の子: うん、しよう！何時に会おうか？", "Shall we 〜?「〜しませんか？」に賛成する定番 Yes, let's!。"],
    [[["Girl", "Could you pass me that ruler, please?"], ["Boy", "(     )"]], ["Sure, here you go.", "Yes, I did.", "I'm eleven.", "Thank you."], 0, "予定・誘い・お願い", "女の子: その定規を取ってくれる？ / 男の子: いいよ、はいどうぞ。", "ものを渡すときの定番表現。"],
    [[["Boy", "Let's go hiking this Sunday!"], ["Girl", "(     ) I have a piano lesson."]], ["Sorry, I can't.", "Sounds fun!", "Here you are.", "You're welcome."], 0, "予定・誘い・お願い", "男の子: 今度の日曜日ハイキングに行こう！ / 女の子: ごめん、行けないの。ピアノのレッスンがあるんだ。", "理由をつけて断るときの定番 Sorry, I can't.。"],
    [[["Teacher", "Don't forget to bring your textbook tomorrow."], ["Students", "(     )"]], ["OK, we won't!", "Yes, we are.", "Thank you.", "See you yesterday."], 0, "予定・誘い・お願い", "先生: 明日、教科書を持ってくるのを忘れないでね。 / 生徒たち: はい、忘れません！", "Don't forget 〜 には won't（忘れない）を使って返す。"],
    [[["Girl", "Would you like to come to my birthday party?"], ["Boy", "(     ) Thank you for inviting me!"]], ["Yes, I'd love to!", "No, thank you.", "You're welcome.", "I'm fine."], 0, "予定・誘い・お願い", "女の子: 誕生日パーティーに来ない？ / 男の子: うん、ぜひ行きたい！誘ってくれてありがとう！", "Would you like to 〜? に喜んで応じる Yes, I'd love to!。"],
    [[["Boy", "Where shall we meet before the movie?"], ["Girl", "(     )"]], ["How about in front of the station?", "At three o'clock.", "By bike.", "Yes, we shall."], 0, "予定・誘い・お願い", "男の子: 映画の前にどこで待ち合わせしようか？ / 女の子: 駅の前はどう？", "Where「どこ」への場所提案 How about + 場所?。"],
    [[["Girl", "Can you teach me this math problem?"], ["Boy", "(     ) Let's look at it together."]], ["Of course!", "I'm hungry.", "It's Friday.", "Goodbye."], 0, "予定・誘い・お願い", "女の子: この算数の問題教えてくれる？ / 男の子: もちろん！いっしょに見てみよう。", "お願いを引き受ける返事 Of course!。"],

    // 相談・トラブル・意見 (43-50)
    [[["Boy", "I'm sorry I broke your pencil."], ["Girl", "(     ) I have another one."]], ["That's all right.", "Thank you.", "Good luck!", "Here you are."], 0, "相談・トラブル・意見", "男の子: 鉛筆を折っちゃってごめんね。 / 女の子: 大丈夫だよ。もう1本あるから。", "謝罪への「大丈夫だよ」は That's all right. / That's OK.。"],
    [[["Girl", "I'm nervous about the piano recital tomorrow."], ["Boy", "(     ) You practiced so hard!"]], ["Good luck! You can do it!", "Happy birthday!", "You're welcome.", "It's rainy."], 0, "相談・トラブル・意見", "女の子: 明日のピアノ発表会、緊張してるんだ。 / 男の子: がんばって！きっといけるよ！たくさん練習したもん！", "応援のフレーズ Good luck!。"],
    [[["Mother", "What's the matter, Ken? You look tired."], ["Boy", "(     )"]], ["I played soccer for three hours.", "I'm fine, thank you.", "It's sunny today.", "I like oranges."], 0, "相談・トラブル・意見", "母: ケン、どうしたの？疲れてるみたいよ。 / 男の子: 3時間もサッカーをしたんだ。", "疲れている理由を説明する自然な答え。"],
    [[["Girl", "Ouch! I fell down near the stairs."], ["Boy", "(     ) Can you walk?"]], ["Are you OK?", "Happy birthday!", "How much is it?", "Nice to meet you."], 0, "相談・トラブル・意見", "女の子: 痛い！階段の近くで転んじゃった。 / 男の子: 大丈夫？歩ける？", "転んだ相手を気遣う定番表現 Are you OK?。"],
    [[["Boy", "I can't find my library card anywhere."], ["Girl", "(     ) Maybe it's in your desk."]], ["Let's look for it together.", "That sounds delicious.", "Yes, it is.", "Good morning."], 0, "相談・トラブル・意見", "男の子: 図書館のカードがどこにも見つからないんだ。 / 女の子: 一緒に探そうよ。机の中にあるかもよ。", "探すのを手伝う表現 Let's look for it together.。"],
    [[["Girl", "Look! I won first prize in the art contest!"], ["Teacher", "(     ) Your painting is wonderful."]], ["Congratulations!", "I'm sorry.", "No, thank you.", "Excuse me?"], 0, "相談・トラブル・意見", "女の子: 見て！絵画コンテストで1等賞を取ったの！ / 先生: おめでとう！あなたの絵はすばらしいよ。", "お祝いの言葉 Congratulations!「おめでとう」。"],
    [[["Boy", "Oh no! It's raining, and I forgot my umbrella."], ["Girl", "(     ) You can use my extra one."]], ["Don't worry.", "Good night.", "I'm hungry.", "You're welcome."], 0, "相談・トラブル・意見", "男の子: うわっ！雨が降ってるのに傘を忘れたよ。 / 女の子: 心配しないで。私の予備のを使っていいよ。", "相手を安心させる表現 Don't worry.。"],
    [[["Girl", "I think summer is the best season because of the pool."], ["Boy", "(     ) Swimming in summer is so fun!"]], ["I agree with you!", "I'm ten.", "It's Monday.", "Here you are."], 0, "相談・トラブル・意見", "女の子: プールがあるから夏が一番いい季節だと思うな。 / 男の子: 同感だよ！夏のプールは最高に楽しいよね！", "相手の意見に賛成する表現 I agree with you!。"]
  ];

  window.EIKEN_D6 = rows.map((r, i) => ({
    id: `ekd6_${String(i + 1).padStart(3, "0")}`,
    grade: "6",
    turns: r[0],
    choices: r[1],
    answer: r[1][r[2]],
    scene: r[3],
    ja: r[4],
    exp: r[5]
  }));
})();
