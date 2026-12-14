// 英検5級 大問2形式 対話文の空所補充 全50問
(function () {
  const rows = [
    // 日常・学校 (1-18)
    [[["Boy", "Good morning, Yuki. How are you?"], ["Girl", "(     ) And you?"]], ["I'm fine, thank you.", "I'm eleven.", "I'm from Tokyo.", "Yes, I do."], 0, "日常・学校", "男の子: おはよう、ユキ。元気？ / 女の子: 元気だよ、ありがとう。あなたは？", "How are you?「調子はどう？」への定番応答は I'm fine, thank you.。"],
    [[["Girl", "What time is it now, Ken?"], ["Boy", "(     ) Let's hurry to school!"]], ["It's eight fifteen.", "It's Monday.", "It's sunny.", "It's my watch."], 0, "日常・学校", "女の子: ケン、今何時？ / 男の子: 8時15分だよ。急いで学校へ行こう！", "What time is it?「何時ですか？」には It's + 時刻 で答える。"],
    [[["Teacher", "What day is it today, everyone?"], ["Student", "(     ) We have music class today."]], ["It's Wednesday.", "It's three o'clock.", "It's in May.", "It's very hot."], 0, "日常・学校", "先生: みんな、今日は何曜日ですか？ / 生徒: 水曜日です。今日は音楽の授業があります。", "What day is it?「何曜日ですか？」には曜日（Wednesday）で答える。"],
    [[["Boy", "Where are you from, Lisa?"], ["Girl", "(     ) I live in Osaka now."]], ["I'm from Canada.", "I'm fine.", "I'm in the park.", "I'm a student."], 0, "日常・学校", "男の子: リサはどこ出身なの？ / 女の子: カナダ出身だよ。今は大阪に住んでいるよ。", "Where are you from?「出身はどこ？」には I'm from + 国名・地名。"],
    [[["Girl", "How old is your little brother, Tom?"], ["Boy", "(     ) He likes toy cars."]], ["He is five.", "He is tall.", "He is fine.", "He is at home."], 0, "日常・学校", "女の子: トム、弟さんは何歳なの？ / 男の子: 5歳だよ。ミニカーが好きなんだ。", "How old is 〜?「何歳ですか？」には年齢（five）で答える。"],
    [[["Boy", "Whose pencil case is this?"], ["Girl", "(     ) Thank you for finding it."]], ["It's mine.", "It's blue.", "It's on the desk.", "It's a pen."], 0, "日常・学校", "男の子: これだれの筆箱？ / 女の子: 私のよ。見つけてくれてありがとう。", "Whose 〜?「だれの〜？」には It's mine.「私のもの」で答える。"],
    [[["Mother", "Where is your school bag, Yuta?"], ["Son", "(     ) I'll get it now."]], ["It's under the table.", "It's very big.", "It's new.", "It's eight o'clock."], 0, "日常・学校", "母: ユウタ、通学カバンはどこ？ / 息子: テーブルの下にあるよ。今取ってくるね。", "Where is 〜?「どこ？」には場所を表す under the table で答える。"],
    [[["Girl", "Who is that man over there?"], ["Boy", "(     ) He teaches science."]], ["He is Mr. Sato.", "He is in the gym.", "He is thirty.", "He is from Kyoto."], 0, "日常・学校", "女の子: 向こうの男の人はだれ？ / 男の子: 佐藤先生だよ。理科を教えているんだ。", "Who is 〜?「だれですか？」には人物（Mr. Sato）で答える。"],
    [[["Boy", "What's your favorite subject, Mika?"], ["Girl", "(     ) I love drawing pictures."]], ["I like art.", "I like dogs.", "I like summer.", "I like apples."], 0, "日常・学校", "男の子: ミカの一番好きな教科は何？ / 女の子: 美術が好き。絵を描くのが大好きなんだ。", "favorite subject「好きな教科」＋ drawing pictures から art（美術）。"],
    [[["Girl", "Do you have any pets, Ken?"], ["Boy", "(     ) His name is Pochi."]], ["Yes, I have a dog.", "Yes, I am.", "No, I can't.", "Yes, it is."], 0, "日常・学校", "女の子: ケン、ペットを飼ってる？ / 男の子: うん、犬を飼ってるよ。名前はポチだよ。", "Do you have 〜? には Yes, I have ...（または Yes, I do.）で自然に答える。"],
    [[["Teacher", "Nice to meet you, Emma."], ["Student", "(     )"]], ["Nice to meet you, too.", "See you tomorrow.", "You're welcome.", "I'm sorry."], 0, "日常・学校", "先生: はじめまして、エマ。 / 生徒: こちらこそはじめまして。", "Nice to meet you. には Nice to meet you, too. で返す。"],
    [[["Boy", "See you tomorrow, Hana!"], ["Girl", "(     )"]], ["Bye! Have a nice evening.", "Good morning!", "Nice to meet you.", "Thank you very much."], 0, "日常・学校", "男の子: また明日ね、ハナ！ / 女の子: バイバイ！よい夕方をね。", "See you tomorrow!「また明日」への別れのあいさつは Bye!。"],
    [[["Girl", "Thank you for your help, Koji."], ["Boy", "(     )"]], ["You're welcome.", "Me, too.", "Yes, please.", "Here you are."], 0, "日常・学校", "女の子: 手伝ってくれてありがとう、コウジ。 / 男の子: どういたしまして。", "Thank you. への定番の返事は You're welcome.「どういたしまして」。"],
    [[["Boy", "How do you go to school, Amy?"], ["Girl", "(     ) It takes ten minutes."]], ["I walk to school.", "I go at eight.", "I like my school.", "I study English."], 0, "日常・学校", "男の子: エイミーはどうやって学校へ行くの？ / 女の子: 歩いて行くよ。10分かかるんだ。", "How do you go 〜?「どうやって行くか」には交通手段（walk）で答える。"],
    [[["Girl", "When is your birthday, Riku?"], ["Boy", "(     ) We always have a party."]], ["It's July tenth.", "It's Tuesday.", "It's at six.", "It's in my house."], 0, "日常・学校", "女の子: リクの誕生日はいつ？ / 男の子: 7月10日だよ。いつもパーティーをするんだ。", "When is your birthday? には月日（July tenth）で答える。"],
    [[["Boy", "How many books are on the desk?"], ["Girl", "(     ) Two are mine and three are Ken's."]], ["There are five.", "They are big.", "It is five yen.", "They are red."], 0, "日常・学校", "男の子: 机の上に本は何冊ある？ / 女の子: 5冊あるよ。2冊が私ので3冊がケンの。", "How many 〜?「いくつ？」には数（There are five.）で答える。"],
    [[["Girl", "What is your mother doing now?"], ["Boy", "(     ) It smells so good!"]], ["She is cooking curry.", "She is a teacher.", "She likes curry.", "She goes to work."], 0, "日常・学校", "女の子: お母さんは今何をしているの？ / 男の子: カレーを作っているよ。すごくいい匂い！", "What is 〜 doing?（現在進行形）には She is -ing で答える。"],
    [[["Boy", "How's the weather in Sapporo today?"], ["Girl", "(     ) Everything is white!"]], ["It's snowy.", "It's Monday.", "It's six o'clock.", "It's big."], 0, "日常・学校", "男の子: 今日の札幌の天気はどう？ / 女の子: 雪だよ。あたり一面真っ白！", "How's the weather?「天気はどう？」＋ white から It's snowy.。"],

    // 買い物・外食 (19-30)
    [[["Clerk", "Can I help you?"], ["Customer", "(     ) Where are the notebooks?"]], ["Yes, please.", "You're welcome.", "I'm fine.", "See you."], 0, "買い物・外食", "店員: いらっしゃいませ、何かお探しですか？ / 客: はい、お願いします。ノートはどこですか？", "Can I help you? に対して案内をお願いするときは Yes, please.。"],
    [[["Customer", "How much is this T-shirt?"], ["Clerk", "(     )"]], ["It's 1,500 yen.", "It's medium.", "It's very nice.", "There are two."], 0, "買い物・外食", "客: このTシャツはいくらですか？ / 店員: 1,500円です。", "How much is 〜?「いくら？」には値段（1,500 yen）で答える。"],
    [[["Mother", "Would you like some orange juice, Ken?"], ["Son", "(     ) I'm very thirsty."]], ["Yes, please.", "No, thank you.", "Here you are.", "You're welcome."], 0, "買い物・外食", "母: ケン、オレンジジュースはいかが？ / 息子: はい、お願いします。すごく喉が渇いているんだ。", "Would you like 〜? を受けるときは Yes, please.。thirsty「喉が渇いた」がヒント。"],
    [[["Waiter", "Are you ready to order?"], ["Woman", "(     ) I'd like a cheese pizza, please."]], ["Yes, I am.", "No, I don't.", "It's delicious.", "Thank you."], 0, "買い物・外食", "店員: ご注文はお決まりですか？ / 女性: はい。チーズピザをください。", "Are you ready 〜? に Yes, I am. と答えてから注文している。"],
    [[["Customer", "Can I have two apples, please?"], ["Clerk", "(     ) That's 300 yen."]], ["Sure. Here you are.", "No, I can't.", "Nice to meet you.", "I like apples."], 0, "買い物・外食", "客: りんごを2つください。 / 店員: かしこまりました。はいどうぞ。300円になります。", "品物を手渡すときの定番表現は Here you are.「はいどうぞ」。"],
    [[["Father", "How is the ramen, Yuka?"], ["Daughter", "(     ) I want to come here again."]], ["It's very delicious!", "It's 800 yen.", "It's in the kitchen.", "It's too late."], 0, "買い物・外食", "父: ユカ、ラーメンはどう？ / 娘: とってもおいしいよ！またここに来たいな。", "「また来たい」と言っているので It's very delicious!「とてもおいしい」。"],
    [[["Girl", "What would you like for lunch, Ben?"], ["Boy", "(     )"]], ["I'd like a hamburger.", "I like soccer.", "It's twelve o'clock.", "Yes, I do."], 0, "買い物・外食", "女の子: ベン、お昼は何が食べたい？ / 男の子: ハンバーガーがいいな。", "What would you like 〜?「何が欲しいですか？」には I'd like 〜 で答える。"],
    [[["Clerk", "What color do you like?"], ["Girl", "(     ) Do you have a pink cap?"]], ["I like pink.", "I like cats.", "I like winter.", "I like tennis."], 0, "買い物・外食", "店員: 何色がお好きですか？ / 女の子: ピンクが好きです。ピンクの帽子はありますか？", "What color 〜?＋ a pink cap から I like pink.。"],
    [[["Mother", "Do you want some more salad, Dad?"], ["Father", "(     ) I'm full."]], ["No, thank you.", "Yes, please.", "Here you are.", "That's right."], 0, "買い物・外食", "母: お父さん、サラダのおかわりはいる？ / 父: いや、結構だよ。お腹がいっぱいなんだ。", "I'm full.「満腹だ」と続いているので丁寧に断る No, thank you.。"],
    [[["Customer", "Excuse me. How much are these cookies?"], ["Clerk", "(     )"]], ["They're 200 yen.", "It's a cookie.", "They're sweet.", "Yes, they are."], 0, "買い物・外食", "客: すみません、これらのクッキーはいくらですか？ / 店員: 200円です。", "these cookies（複数）の値段を聞かれているので They're 200 yen.。"],
    [[["Boy", "This ice cream is great!"], ["Girl", "(     ) Let's buy one for Mom, too."]], ["I think so, too.", "I'm sorry.", "See you later.", "You're welcome."], 0, "買い物・外食", "男の子: このアイスクリーム最高だね！ / 女の子: 私もそう思うよ。お母さんにも1つ買おうよ。", "相手の感想に賛成するときの定番は I think so, too.「私もそう思う」。"],
    [[["Clerk", "Here is your change. Thank you!"], ["Customer", "(     )"]], ["Thank you. Goodbye!", "I'm sorry.", "Nice to meet you.", "Yes, I can."], 0, "買い物・外食", "店員: こちらがおつりです。ありがとうございました！ / 客: ありがとう。さようなら！", "会計を終えて店を出るときの自然な返答は Thank you. Goodbye!。"],

    // 予定・誘い・お願い (31-42)
    [[["Boy", "Let's play soccer after school!"], ["Girl", "(     ) I love soccer."]], ["Sure! That sounds fun.", "No, I'm not.", "It's four o'clock.", "Here you are."], 0, "予定・誘い・お願い", "男の子: 放課後にサッカーをしようよ！ / 女の子: いいよ！楽しそうだね。サッカー大好きなんだ。", "Let's 〜!「〜しよう」の誘いに賛成するときは Sure! / That sounds fun.。"],
    [[["Girl", "Can you play the piano, Ken?"], ["Boy", "(     ) But I can play the guitar."]], ["No, I can't.", "Yes, I can.", "No, I don't.", "Yes, I am."], 0, "予定・誘い・お願い", "女の子: ケン、ピアノを弾ける？ / 男の子: ううん、弾けないよ。でもギターは弾けるんだ。", "But「でも」で逆のことが続くので No, I can't.。"],
    [[["Boy", "May I use your eraser, Yuki?"], ["Girl", "(     )"]], ["Sure. Here you are.", "No, I don't.", "You're welcome.", "I'm fine."], 0, "予定・誘い・お願い", "男の子: ユキ、消しゴム借りてもいい？ / 女の子: もちろん。はいどうぞ。", "May I use 〜?「使ってもいい？」に貸すときの定番は Sure. Here you are.。"],
    [[["Girl", "What are you going to do this Sunday?"], ["Boy", "(     ) I want to see the pandas."]], ["I'm going to visit the zoo.", "I go to school.", "It's Sunday.", "I like pandas."], 0, "予定・誘い・お願い", "女の子: 今度の日曜日は何をする予定？ / 男の子: 動物園に行く予定だよ。パンダを見たいんだ。", "What are you going to do?（予定）＋ pandas から visit the zoo。"],
    [[["Mother", "Can you help me wash the dishes, Mika?"], ["Daughter", "(     ) I'll do it right now."]], ["Of course, Mom.", "No, I'm not.", "Thank you.", "See you soon."], 0, "予定・誘い・お願い", "母: ミカ、お皿洗いを手伝ってくれる？ / 娘: もちろん、お母さん。今すぐやるね。", "お願いを快く引き受けるときは Of course.「もちろん」。"],
    [[["Boy", "Shall we study at the library today?"], ["Girl", "(     ) It's quiet there."]], ["Good idea!", "You're welcome.", "I'm sorry.", "Me, too."], 0, "予定・誘い・お願い", "男の子: 今日、図書館で勉強しない？ / 女の子: いい考えだね！あそこは静かだし。", "提案に賛成するときの定番は Good idea!「いい考えだね！」。"],
    [[["Girl", "Would you like to come to my house tomorrow?"], ["Boy", "(     ) What time should I come?"]], ["Yes, I'd love to!", "No, I don't.", "I'm fine.", "Here you are."], 0, "予定・誘い・お願い", "女の子: 明日うちに来ない？ / 男の子: うん、ぜひ行きたい！何時に行けばいい？", "Would you like to 〜? への嬉しい返事は Yes, I'd love to!。"],
    [[["Teacher", "Please open your textbooks to page ten."], ["Student", "(     ) Which page?"]], ["Excuse me?", "Thank you.", "Good morning.", "Yes, I am."], 0, "予定・誘い・お願い", "先生: 教科書の10ページを開いてください。 / 生徒: すみません、もう一度お願いします。何ページですか？", "聞き取れずに聞き返すときの定番表現は Excuse me?「すみません（もう一度）？」。"],
    [[["Boy", "Can you pass me the salt, please?"], ["Girl", "(     )"]], ["Sure, here you go.", "Yes, I do.", "You're welcome.", "I'm hungry."], 0, "予定・誘い・お願い", "男の子: 塩を取ってくれる？ / 女の子: いいよ、はいどうぞ。", "ものを渡すときの自然な表現は Sure, here you go.。"],
    [[["Girl", "Let's go to the beach next weekend!"], ["Boy", "(     ) I have a baseball game."]], ["Sorry, I can't.", "Yes, let's!", "Good idea.", "You're welcome."], 0, "予定・誘い・お願い", "女の子: 来週末、海へ行こうよ！ / 男の子: ごめん、行けないんだ。野球の試合があるんだよ。", "断る理由（野球の試合がある）が続くので Sorry, I can't.。"],
    [[["Father", "Don't forget your umbrella, Sora."], ["Son", "(     ) Thanks, Dad."]], ["OK, I won't.", "Yes, I am.", "You're welcome.", "No, it isn't."], 0, "予定・誘い・お願い", "父: ソラ、傘を忘れないでね。 / 息子: うん、忘れないよ。ありがとう、お父さん。", "Don't forget 〜! への返事は OK, I won't.「わかった、忘れないよ」。"],
    [[["Boy", "What time shall we meet at the station?"], ["Girl", "(     )"]], ["How about ten o'clock?", "At the park.", "By bus.", "Yes, we shall."], 0, "予定・誘い・お願い", "男の子: 駅に何時に集合しようか？ / 女の子: 10時はどう？", "What time 〜? に時間を提案する表現は How about + 時刻?。"],

    // 相談・トラブル・意見 (43-50)
    [[["Girl", "I'm sorry I'm late, Ken."], ["Boy", "(     ) I just got here, too."]], ["That's OK.", "Thank you.", "Here you are.", "Good luck!"], 0, "相談・トラブル・意見", "女の子: 遅れてごめんね、ケン。 / 男の子: 大丈夫だよ。僕も今着いたところだから。", "I'm sorry. に対する「大丈夫だよ」は That's OK.。"],
    [[["Boy", "I have a big math test tomorrow."], ["Girl", "(     )"]], ["Good luck!", "Happy birthday!", "You're welcome.", "Excuse me."], 0, "相談・トラブル・意見", "男の子: 明日、大きな数学のテストがあるんだ。 / 女の子: がんばってね！", "テストや試合の前のかけ声は Good luck!「幸運を祈るよ・がんばって」。"],
    [[["Mother", "What's wrong, Yumi? You look sad."], ["Daughter", "(     )"]], ["I lost my favorite pen.", "I'm fine, thank you.", "It's sunny today.", "I like music."], 0, "相談・トラブル・意見", "母: どうしたの、ユミ？悲しそうだよ。 / 娘: お気に入りのペンをなくしちゃったの。", "What's wrong?「どうしたの？」には困っていること（ペンをなくした）を答える。"],
    [[["Boy", "Ouch! I hurt my leg."], ["Girl", "(     ) Let's go to the nurse's room."]], ["Are you OK?", "Happy birthday!", "How much is it?", "Nice to meet you."], 0, "相談・トラブル・意見", "男の子: 痛い！足をけがしちゃった。 / 女の子: 大丈夫？保健室へ行こう。", "けがをした相手を気づかう定番表現は Are you OK?「大丈夫？」。"],
    [[["Girl", "I can't find my math textbook."], ["Boy", "(     ) Maybe it's in your locker."]], ["Let's look for it together.", "That sounds delicious.", "Yes, it is.", "Good morning."], 0, "相談・トラブル・意見", "女の子: 数学の教科書が見つからないの。 / 男の子: 一緒に探そうよ。ロッカーにあるかもよ。", "探すのを手伝う表現 Let's look for it together.。"],
    [[["Boy", "Do you like cats or dogs, Emma?"], ["Girl", "(     ) They are so friendly."]], ["I like dogs better.", "Yes, I do.", "No, I don't.", "It's a dog."], 0, "相談・トラブル・意見", "男の子: エマはネコと犬、どっちが好き？ / 女の子: 犬の方が好きだよ。とても人懐っこいからね。", "A or B の選択疑問文には Yes/No ではなく I like dogs better. と答える。"],
    [[["Girl", "Look at my new shoes!"], ["Boy", "(     ) Blue looks great on you."]], ["They're very cool!", "It's seven o'clock.", "I'm sorry.", "No, thank you."], 0, "相談・トラブル・意見", "女の子: 私の新しい靴を見て！ / 男の子: すごくかっこいいね！青がとても似合ってるよ。", "shoes（複数）をほめる表現は They're very cool!。"],
    [[["Boy", "Oh no! It's starting to rain, and I don't have an umbrella."], ["Girl", "(     ) Mine is big enough for two."]], ["You can share mine.", "It's very sunny.", "See you tomorrow.", "You're welcome."], 0, "相談・トラブル・意見", "男の子: あっ、雨が降り出したのに傘を持ってないや。 / 女の子: 私のに一緒に入っていいよ。2人でも十分な大きさだから。", "傘を貸す・相合い傘する表現 You can share mine.。"]
  ];

  window.EIKEN_D5 = rows.map((r, i) => ({
    id: `ekd5_${String(i + 1).padStart(3, "0")}`,
    grade: "5",
    turns: r[0],
    choices: r[1],
    answer: r[1][r[2]],
    scene: r[3],
    ja: r[4],
    exp: r[5]
  }));
})();
