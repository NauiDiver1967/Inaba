// 英検7級（予想問題） 大問2形式 対話文の空所補充 全50問（小学校中学年〜英語入門レベル・独自作成）
(function () {
  const rows = [
    // 日常・学校 (1-18)
    [[["Girl", "Hello! I'm Hana."], ["Boy", "(     ) I'm Leo."]], ["Hi, Hana!", "Good night!", "Thank you.", "I'm eight."], 0, "日常・学校", "女の子: こんにちは！ハナです。 / 男の子: やあ、ハナ！ぼくはレオだよ。", "あいさつされたら Hi, 〜! と元気に返す。"],
    [[["Teacher", "Good morning, Sora."], ["Student", "(     )"]], ["Good morning!", "See you!", "I'm sorry.", "Yes, I do."], 0, "日常・学校", "先生: おはよう、ソラ。 / 生徒: おはようございます！", "Good morning. には Good morning! で返す。"],
    [[["Boy", "How are you today, Mei?"], ["Girl", "(     )"]], ["I'm fine, thank you.", "I'm seven.", "It's red.", "Yes, I can."], 0, "日常・学校", "男の子: メイ、今日の調子はどう？ / 女の子: 元気だよ、ありがとう。", "How are you? の定番の答えは I'm fine, thank you.。"],
    [[["Girl", "Nice to meet you, Tom!"], ["Boy", "(     )"]], ["Nice to meet you, too.", "You're welcome.", "Here you are.", "Good night."], 0, "日常・学校", "女の子: はじめまして、トム！ / 男の子: こちらこそはじめまして。", "Nice to meet you. には Nice to meet you, too. で返事をする。"],
    [[["Boy", "What's this, Yuki?"], ["Girl", "(     ) It can jump!"]], ["It's a frog.", "It's blue.", "I'm happy.", "Yes, it is."], 0, "日常・学校", "男の子: ユキ、これなあに？ / 女の子: カエルだよ。ジャンプできるよ！", "What's this?「これ何？」には It's a 〜 で物の名前を答える。"],
    [[["Girl", "What color is your new bag?"], ["Boy", "(     ) I love blue."]], ["It's blue.", "It's big.", "It's five.", "It's a bag."], 0, "日常・学校", "女の子: 新しいカバンは何色？ / 男の子: 青だよ。青が大好きなんだ。", "What color 〜?「何色？」には色（It's blue.）で答える。"],
    [[["Teacher", "How many pencils are on the desk?"], ["Student", "(     ) Look!"]], ["One, two, three. Three pencils!", "They are yellow.", "It's my desk.", "Yes, I do."], 0, "日常・学校", "先生: 机の上に鉛筆は何本ありますか？ / 生徒: 1、2、3。3本です！見て！", "How many 〜?「いくつ？」には数（Three pencils!）で答える。"],
    [[["Boy", "Do you like strawberries, Ami?"], ["Girl", "(     ) They are sweet!"]], ["Yes, I do.", "Yes, I am.", "No, I can't.", "It's red."], 0, "日常・学校", "男の子: アミはイチゴが好き？ / 女の子: うん、好きだよ！甘いもん！", "Do you like 〜? には Yes, I do. で答える。"],
    [[["Girl", "Do you like snakes, Ken?"], ["Boy", "(     ) They are scary."]], ["No, I don't.", "Yes, I do.", "Yes, I am.", "No, it isn't."], 0, "日常・学校", "女の子: ケン、ヘビは好き？ / 男の子: ううん、好きじゃないよ。こわいよ。", "scary「こわい」と言っているので No, I don't.。"],
    [[["Boy", "Can you swim, Rina?"], ["Girl", "(     ) I swim at the pool."]], ["Yes, I can.", "Yes, I do.", "No, I'm not.", "It's a fish."], 0, "日常・学校", "男の子: リナ、泳げる？ / 女の子: うん、泳げるよ。プールで泳ぐんだ。", "Can you 〜? には Yes, I can. で答える。"],
    [[["Girl", "Who is that girl?"], ["Boy", "(     ) She likes music."]], ["She is my sister, Miki.", "She is in the park.", "She is happy.", "It's a piano."], 0, "日常・学校", "女の子: あの女の子はだれ？ / 男の子: 妹のミキだよ。音楽が好きなんだ。", "Who「だれ？」には人物（my sister, Miki）で答える。"],
    [[["Mother", "Where is your cap, Kenta?"], ["Boy", "(     )"]], ["It's on the sofa.", "It's green.", "I'm fine.", "Yes, I have one."], 0, "日常・学校", "母: ケンタ、帽子はどこ？ / 男の子: ソファの上にあるよ。", "Where「どこ？」には場所（on the sofa）で答える。"],
    [[["Boy", "See you tomorrow, Yuta!"], ["Boy2", "(     )"]], ["Bye! See you!", "Good morning!", "Thank you.", "I'm nine."], 0, "日常・学校", "男の子: ユウタ、また明日ね！ / 男の子2: バイバイ！またね！", "別れのあいさつには Bye! See you! と返す。"],
    [[["Girl", "How old are you, Ben?"], ["Boy", "(     )"]], ["I'm nine.", "I'm fine.", "I'm happy.", "I'm in Tokyo."], 0, "日常・学校", "女の子: ベン、何歳なの？ / 男の子: 9歳だよ。", "How old are you?「何歳？」には年齢（I'm nine.）で答える。"],
    [[["Teacher", "Stand up, please."], ["Students", "(     )"]], ["Yes, Ms. Sato!", "Thank you!", "You're welcome.", "I'm sorry."], 0, "日常・学校", "先生: 立ってください。 / 生徒たち: はい、佐藤先生！", "先生の指示には Yes, Ms. 〜! と返事をする。"],
    [[["Boy", "What animal do you like, Mia?"], ["Girl", "(     ) They are so cute."]], ["I like pandas!", "I like apples!", "I like blue!", "I like soccer!"], 0, "日常・学校", "男の子: ミアはどの動物が好き？ / 女の子: パンダが好き！すごくかわいいよね。", "What animal「何の動物」に対して動物（pandas）を選ぶ。"],
    [[["Girl", "Look at the sky! What is that?"], ["Boy", "(     ) It's round and yellow."]], ["It's the moon!", "It's a dog!", "It's a desk!", "It's water!"], 0, "日常・学校", "女の子: 空を見て！あれは何？ / 男の子: 月だよ！丸くて黄色いね。", "夜空の丸くて黄色いものは the moon（月）。"],
    [[["Boy", "I'm very sleepy now."], ["Mother", "(     )"]], ["Good night, Ken.", "Good morning!", "Here you are.", "Thank you."], 0, "日常・学校", "男の子: もうすごく眠いや。 / 母: おやすみ、ケン。", "寝る前のあいさつは Good night。"],

    // 買い物・外食 (19-30)
    [[["Mother", "Do you want an apple, Leo?"], ["Boy", "(     ) Apples are yummy!"]], ["Yes, please.", "No, thank you.", "You're welcome.", "See you."], 0, "買い物・外食", "母: レオ、りんごはいる？ / 男の子: うん、お願い。りんごはおいしいね！", "欲しいときの返事は Yes, please.。"],
    [[["Father", "Here is a glass of milk for you."], ["Girl", "(     )"]], ["Thank you, Dad!", "I'm sorry.", "Nice to meet you.", "Good morning."], 0, "買い物・外食", "父: はい、牛乳を1杯どうぞ。 / 女の子: ありがとう、お父さん！", "何かをもらったときは Thank you!。"],
    [[["Girl", "What do you want for lunch, Sora?"], ["Boy", "(     )"]], ["I want curry and rice!", "I like cats!", "It's yellow!", "Yes, I can!"], 0, "買い物・外食", "女の子: ソラ、昼ごはんは何が食べたい？ / 男の子: カレーライスがいいな！", "What do you want 〜? には食べ物（curry and rice）で答える。"],
    [[["Boy", "This ice cream is very cold and sweet!"], ["Girl", "(     )"]], ["Yummy! I like it, too.", "I'm ten.", "It's a pen.", "Stand up!"], 0, "買い物・外食", "男の子: このアイスクリームすごく冷たくて甘いね！ / 女の子: おいしい！私も好きだよ。", "おいしさを共感するときは Yummy! I like it, too.。"],
    [[["Clerk", "Can I help you?"], ["Girl", "(     ) A red cap, please."]], ["Yes, please.", "No, I'm not.", "Good night.", "I'm fine."], 0, "買い物・外食", "店員: いらっしゃいませ。 / 女の子: はい、お願いします。赤い帽子をください。", "お願いをするときは Yes, please.。"],
    [[["Boy", "I'm hungry, Mom!"], ["Mother", "(     ) Have some bread."]], ["Here you are.", "Thank you.", "See you.", "Goodbye."], 0, "買い物・外食", "男の子: お母さん、お腹がすいたよ！ / 母: はいどうぞ。パンを食べなさい。", "食べ物を渡すときは Here you are.。"],
    [[["Mother", "Do you want more water, Yumi?"], ["Girl", "(     ) I'm full."]], ["No, thank you.", "Yes, please.", "Here you are.", "Hello!"], 0, "買い物・外食", "母: ユミ、もっとお水いる？ / 女の子: いや、もういいよ。お腹いっぱい。", "いらないときは丁寧に No, thank you.。"],
    [[["Girl", "Thank you for the orange juice!"], ["Boy", "(     )"]], ["You're welcome!", "I'm sorry.", "It's five.", "Yes, I do."], 0, "買い物・外食", "女の子: オレンジジュースありがとう！ / 男の子: どういたしまして！", "Thank you. への返事は You're welcome!。"],
    [[["Boy", "What fruit do you like best?"], ["Girl", "(     )"]], ["I like bananas best!", "I like dogs best!", "I like green best!", "I like math best!"], 0, "買い物・外食", "男の子: 一番好きな果物は何？ / 女の子: バナナが一番好き！", "fruit（果物）の質問なので bananas を選ぶ。"],
    [[["Girl", "Look at that birthday cake!"], ["Boy", "(     )"]], ["Wow! It looks yummy!", "It's a dog!", "See you tomorrow!", "Sit down!"], 0, "買い物・外食", "女の子: あの誕生日ケーキを見て！ / 男の子: わあ！おいしそうだね！", "食べ物をほめるときは It looks yummy!。"],
    [[["Clerk", "Two oranges! Here you are."], ["Boy", "(     )"]], ["Thank you!", "I'm fine.", "Nice to meet you.", "Good morning."], 0, "買い物・外食", "店員: オレンジ2つですね！はいどうぞ。 / 男の子: ありがとうございます！", "品物を受け取ったら Thank you!。"],
    [[["Boy", "How many cookies are in the box?"], ["Girl", "(     ) Let's share!"]], ["There are six!", "They are white.", "I like cakes.", "It's sunny."], 0, "買い物・外食", "男の子: 箱の中にクッキーは何個ある？ / 女の子: 6個あるよ！分けよう！", "How many 〜? には個数（There are six!）で答える。"],

    // 予定・誘い・お願い (31-42)
    [[["Boy", "Let's play tag in the park!"], ["Girl", "(     )"]], ["Sure! Let's go!", "I'm eight.", "It's red.", "You're welcome."], 0, "予定・誘い・お願い", "男の子: 公園でおにごっこをしよう！ / 女の子: いいよ！行こう！", "Let's 〜!「〜しよう」への賛成は Sure! Let's go!。"],
    [[["Girl", "Can you draw a cat?"], ["Boy", "(     ) Look at my picture!"]], ["Yes, I can.", "Yes, I am.", "No, I don't.", "Thank you."], 0, "予定・誘い・お願い", "女の子: ネコを描ける？ / 男の子: うん、描けるよ。ぼくの絵を見て！", "Can you 〜? に Yes, I can. と答えて絵を見せている。"],
    [[["Boy", "Can you jump high like a rabbit?"], ["Girl", "(     ) But I can run fast!"]], ["No, I can't.", "Yes, I can.", "Yes, I do.", "It's a rabbit."], 0, "予定・誘い・お願い", "男の子: ウサギみたいに高く跳べる？ / 男の子→女の子: ううん、跳べないよ。でも速く走れるよ！", "But「でも」と続いているので最初は No, I can't.。"],
    [[["Girl", "Please open the box, Ken."], ["Boy", "(     ) Oh! It's a cute puppy!"]], ["OK!", "Sorry.", "Good night.", "I'm five."], 0, "予定・誘い・お願い", "女の子: ケン、箱を開けてみて。 / 男の子: わかった！あっ、かわいい子犬だ！", "お願いを引き受けるときは OK!。"],
    [[["Boy", "May I use your red pen?"], ["Girl", "(     )"]], ["Sure. Here you are.", "Yes, I am.", "No, I don't.", "Good morning."], 0, "予定・誘い・お願い", "男の子: 赤いペンを借りてもいい？ / 女の子: いいよ、はいどうぞ。", "ものを貸すときは Sure. Here you are.。"],
    [[["Girl", "Let's sing an English song!"], ["Boy", "(     ) I love singing!"]], ["Good idea!", "I'm sorry.", "You're welcome.", "Goodbye."], 0, "予定・誘い・お願い", "女の子: 英語の歌を歌おう！ / 男の子: いい考えだね！歌うの大好きなんだ！", "提案に賛成するときは Good idea!。"],
    [[["Teacher", "Please wash your hands now."], ["Boy", "(     )"]], ["OK, Ms. Green!", "Thank you.", "I'm fine.", "Happy birthday!"], 0, "予定・誘い・お願い", "先生: 今すぐ手を洗ってください。 / 男の子: はい、グリーン先生！", "言われたことに返事するときは OK, 〜!。"],
    [[["Boy", "Can you help me carry this big box?"], ["Girl", "(     )"]], ["Of course!", "It's black.", "I'm eight.", "See you."], 0, "予定・誘い・お願い", "男の子: この大きな箱を運ぶの手伝ってくれる？ / 女の子: もちろん！", "手伝いを引き受けるときは Of course!。"],
    [[["Girl", "Let's go to the zoo on Sunday!"], ["Boy", "(     ) I want to see the lions."]], ["Sounds fun!", "No, thank you.", "You're welcome.", "It's blue."], 0, "予定・誘い・お願い", "女の子: 日曜日に動物園へ行こうよ！ / 男の子: 楽しそうだね！ライオンが見たいな。", "楽しそうな誘いに乗るときは Sounds fun!。"],
    [[["Mother", "Come here, Mika. Look at this flower."], ["Girl", "(     )"]], ["Wow, it's so pretty!", "Goodbye!", "I'm sorry.", "No, I can't."], 0, "予定・誘い・お願い", "母: ミカ、こっちへ来てこの花を見て。 / 女の子: わあ、すごくきれい！", "花を見てほめるときは Wow, it's so pretty!。"],
    [[["Boy", "Do you have a ball?"], ["Girl", "(     ) Let's play catch!"]], ["Yes, I do.", "Yes, I am.", "No, I don't.", "It's big."], 0, "予定・誘い・お願い", "男の子: ボールを持ってる？ / 女の子: うん、持ってるよ。キャッチボールしよう！", "Do you have 〜? に Yes, I do. で答えている。"],
    [[["Girl", "Let's dance together!"], ["Boy", "(     ) I'm tired."]], ["Sorry, I can't.", "Yes, let's!", "Here you are.", "Thank you!"], 0, "予定・誘い・お願い", "女の子: いっしょに踊ろう！ / 男の子: ごめん、できないよ。疲れているんだ。", "I'm tired.「疲れた」と断っているので Sorry, I can't.。"],

    // 相談・トラブル・意見 (43-50)
    [[["Boy", "Happy birthday, Yuki!"], ["Girl", "(     )"]], ["Thank you so much!", "You're welcome.", "I'm sorry.", "Good morning."], 0, "相談・トラブル・意見", "男の子: ユキ、お誕生日おめでとう！ / 女の子: ほんとうにありがとう！", "お祝いへの返事は Thank you so much!。"],
    [[["Girl", "Oh, no! I dropped my pencil."], ["Boy", "(     ) Here you are."]], ["I got it for you.", "Goodbye!", "It's hot.", "I'm ten."], 0, "相談・トラブル・意見", "女の子: あっ、鉛筆を落としちゃった。 / 男の子: 拾ったよ。はいどうぞ。", "落としたものを拾って渡す自然なひと言 I got it for you.。"],
    [[["Boy", "I'm sorry! I stepped on your foot."], ["Girl", "(     )"]], ["That's OK.", "Thank you.", "Here you are.", "Good job!"], 0, "相談・トラブル・意見", "男の子: ごめんね！足を踏んじゃった。 / 女の子: 大丈夫だよ。", "謝られたときの「気にしてないよ」は That's OK.。"],
    [[["Girl", "Look at my cute drawing of a dog!"], ["Boy", "(     )"]], ["Wow! You are good at drawing!", "It's cold.", "See you.", "You're welcome."], 0, "相談・トラブル・意見", "女の子: 見て、かわいい犬の絵だよ！ / 男の子: わあ！絵を描くのが上手だね！", "絵を見せられたときのほめ言葉。"],
    [[["Mother", "What's wrong, Leo?"], ["Boy", "(     )"]], ["I'm sad. I lost my ball.", "I'm fine, thank you.", "It's yellow.", "Good morning."], 0, "相談・トラブル・意見", "母: レオ、どうしたの？ / 男の子: 悲しいんだ。ボールをなくしちゃった。", "What's wrong?「どうしたの？」に困っている理由を答える。"],
    [[["Girl", "It's very hot today!"], ["Boy", "(     ) Let's drink cold water."]], ["Yes, it is.", "No, I don't.", "Thank you.", "I'm seven."], 0, "相談・トラブル・意見", "女の子: 今日はすごく暑いね！ / 男の子: 本当だね！冷たい水を飲もうよ。", "It's 〜. への同意は Yes, it is.。"],
    [[["Boy", "Which do you like, red or pink?"], ["Girl", "(     )"]], ["I like pink!", "Yes, I do.", "It's a bag.", "I'm fine."], 0, "相談・トラブル・意見", "男の子: 赤とピンク、どっちが好き？ / 女の子: ピンクが好き！", "A or B の質問には好きな方（I like pink!）を答える。"],
    [[["Girl", "I can read ten English words now!"], ["Teacher", "(     )"]], ["Good job!", "I'm sorry.", "Goodbye!", "No, thank you."], 0, "相談・トラブル・意見", "女の子: 英語の単語を10個読めるようになったよ！ / 先生: よくできたね！", "できたことをほめるときは Good job!。"]
  ];

  window.EIKEN_D7 = rows.map((r, i) => ({
    id: `ekd7_${String(i + 1).padStart(3, "0")}`,
    grade: "7",
    turns: r[0],
    choices: r[1],
    answer: r[1][r[2]],
    scene: r[3],
    ja: r[4],
    exp: r[5]
  }));
})();
