/**
 * 書いて覚える語形変化 全120問データ（各カテゴリ30問）
 * Level 1: 名詞の複数形 (30問)
 * Level 2: 三単現の s (30問)
 * Level 3: 〜ing 形 (30問)
 * Level 4: 過去分詞 p.p. (30問)
 */
(function () {
  window.WORD_FORMS_GUIDES = {
    1: {
      badge: "Level 1｜名詞の複数形（30問）",
      targetLabel: "複数形",
      catchcopy: "基本は -s！語尾が s/x/sh/ch/o・子音＋y・f/fe・不規則変化を区別しよう",
      story: "数えられる名詞が2つ以上あるときは複数形にします。まずはそのまま s をつける基本から、es をつける語尾、y を i に変えて es、f/fe を ves に変える形、そして暗記必須の不規則複数形（child → children 等）まで書いて定着させましょう。",
      rules: [
        "基本：そのまま -s（book → books, apple → apples）",
        "s, x, sh, ch, o で終わる：-es（box → boxes, bus → buses, tomato → tomatoes）",
        "子音字＋y：y を i に変えて -es（city → cities, baby → babies ※母音＋y は boy → boys）",
        "f / fe → -ves（leaf → leaves, knife → knives）＆不規則（child → children, tooth → teeth）"
      ]
    },
    2: {
      badge: "Level 2｜三単現の s（30問）",
      targetLabel: "三単現の形",
      catchcopy: "主語が he / she / it（三人称単数）で現在形のとき、動詞に s / es / ies！",
      story: "一般動詞の三人称単数現在形（三単現）は、名詞の複数形とほぼ同じつづりルールです。特に「study → studies（子音＋y）」と「play → plays（母音＋y）」の違い、そして「have → has」の不規則変化を体で覚えましょう。",
      rules: [
        "基本：そのまま -s（like → likes, speak → speaks）",
        "s, x, sh, ch, o で終わる：-es（go → goes, watch → watches, wash → washes）",
        "子音字＋y：y を i に変えて -es（study → studies, try → tries）※play → plays に注意！",
        "不規則：have → has（haves にしない！）"
      ]
    },
    3: {
      badge: "Level 3｜〜ing 形（現在分詞・動名詞：30問）",
      targetLabel: "〜ing 形",
      catchcopy: "e をとる・最後の文字を重ねる・ie を y に変える！4つのルールを手で覚えよう",
      story: "進行形（be＋〜ing）や動名詞で使う 〜ing 形は、つづりの変化ミスがとても多い単元です。make → making（e をとる）、run → running（最後を重ねる）、die → dying（ie → y）のパターンを実際に書いて確実に覚えましょう。",
      rules: [
        "基本：そのまま -ing（play → playing, study → studying ※y は変えない！）",
        "発音しない e で終わる：e をとって -ing（make → making, write → writing, come → coming）",
        "短母音＋子音1文字：最後の子音を重ねて -ing（run → running, swim → swimming, stop → stopping）",
        "ie で終わる：ie を y に変えて -ing（die → dying, lie → lying）"
      ]
    },
    4: {
      badge: "Level 4｜過去分詞 p.p.（30問）",
      targetLabel: "過去分詞（p.p.）",
      catchcopy: "現在完了（have＋p.p.）や受動態（be＋p.p.）の要！規則変化＋頻出不規則を完全定着",
      story: "過去分詞は中学2・3年から高校英語まで最重要のパーツです。規則変化（-ed / -d / -ied / 重子音-ed）に加え、入試や英検で最頻出の不規則変化（written, spoken, taken, gone, done, seen, bought 等）を書いてスペルまで完璧にしましょう。",
      rules: [
        "規則変化：-ed（played）、eで終わる→-d（used）、子音＋y→-ied（studied）、短母音＋子音→重ねて-ed（stopped）",
        "ABB型（過去形＝過去分詞）：make-made-made, buy-bought-bought, build-built-built",
        "ABC型（-en / -n で終わる）：write-wrote-written, eat-ate-eaten, take-took-taken, see-saw-seen",
        "ABA / AAA型：come-came-come, run-ran-run, cut-cut-cut, read-read-read"
      ]
    }
  };

  function makeItem(id, level, base, meaning, answer, stemPrefix, rule, example) {
    return {
      id,
      level,
      base,
      meaning,
      answer,
      stemPrefix,
      rule,
      example,
      hint: `ルール「${rule}」を使って「${base}」を変化させてみよう（全部で ${answer.length} 文字）！`,
      exp: `「${base}（${meaning}）」→「${answer}」（${rule}）｜例文：${example}`
    };
  }

  window.WORD_FORMS_QUESTIONS = [
    // ==================== Level 1: 名詞の複数形 (30問) ====================
    makeItem("wf1_01", 1, "book", "本", "books", "book", "基本：そのまま -s", "I have three books."),
    makeItem("wf1_02", 1, "apple", "りんご", "apples", "apple", "基本：そのまま -s", "She bought two apples."),
    makeItem("wf1_03", 1, "student", "生徒", "students", "student", "基本：そのまま -s", "Many students are in the gym."),
    makeItem("wf1_04", 1, "friend", "友だち", "friends", "friend", "基本：そのまま -s", "They are good friends."),
    makeItem("wf1_05", 1, "boy", "男の子", "boys", "boy", "母音＋y：そのまま -s", "Two boys are playing soccer."),
    makeItem("wf1_06", 1, "day", "日", "days", "day", "母音＋y：そのまま -s", "We stayed there for five days."),
    makeItem("wf1_07", 1, "key", "かぎ", "keys", "key", "母音＋y：そのまま -s", "Where are my keys?"),
    makeItem("wf1_08", 1, "bus", "バス", "buses", "bus", "s で終わる：-es", "Two buses arrived at the station."),
    makeItem("wf1_09", 1, "box", "箱", "boxes", "box", "x で終わる：-es", "Please carry these boxes."),
    makeItem("wf1_10", 1, "dish", "お皿・料理", "dishes", "dish", "sh で終わる：-es", "I washed the dishes after dinner."),
    makeItem("wf1_11", 1, "watch", "腕時計", "watches", "watch", "ch で終わる：-es", "He collects old watches."),
    makeItem("wf1_12", 1, "class", "クラス・授業", "classes", "class", "s で終わる：-es", "I have six classes today."),
    makeItem("wf1_13", 1, "bench", "ベンチ", "benches", "bench", "ch で終わる：-es", "There are three benches in the park."),
    makeItem("wf1_14", 1, "tomato", "トマト", "tomatoes", "tomato", "o で終わる：-es", "Add two fresh tomatoes."),
    makeItem("wf1_15", 1, "potato", "じゃがいも", "potatoes", "potato", "o で終わる：-es", "We grew potatoes in our garden."),
    makeItem("wf1_16", 1, "piano", "ピアノ", "pianos", "piano", "例外の o：そのまま -s", "There are two pianos in the hall."),
    makeItem("wf1_17", 1, "city", "都市", "cities", "cit", "子音＋y → -ies", "Tokyo and Osaka are big cities."),
    makeItem("wf1_18", 1, "baby", "赤ちゃん", "babies", "bab", "子音＋y → -ies", "The babies are sleeping quietly."),
    makeItem("wf1_19", 1, "story", "物語", "stories", "stor", "子音＋y → -ies", "She writes interesting stories."),
    makeItem("wf1_20", 1, "country", "国", "countries", "countr", "子音＋y → -ies", "He has visited many countries."),
    makeItem("wf1_21", 1, "library", "図書館", "libraries", "librar", "子音＋y → -ies", "Our city has four libraries."),
    makeItem("wf1_22", 1, "leaf", "葉", "leaves", "lea", "f → -ves", "The leaves turn red in autumn."),
    makeItem("wf1_23", 1, "knife", "ナイフ", "knives", "kni", "fe → -ves", "Put the forks and knives on the table."),
    makeItem("wf1_24", 1, "wolf", "オオカミ", "wolves", "wol", "f → -ves", "Wolves live in packs."),
    makeItem("wf1_25", 1, "child", "子ども", "children", "", "不規則複数形", "The children are playing outside."),
    makeItem("wf1_26", 1, "man", "男性", "men", "", "不規則複数形（a → e）", "Two men were talking at the door."),
    makeItem("wf1_27", 1, "woman", "女性", "women", "", "不規則複数形（a → e）", "Those women are doctors."),
    makeItem("wf1_28", 1, "tooth", "歯", "teeth", "", "不規則複数形（oo → ee）", "Brush your teeth every morning."),
    makeItem("wf1_29", 1, "foot", "足", "feet", "", "不規則複数形（oo → ee）", "My feet are tired from walking."),
    makeItem("wf1_30", 1, "mouse", "ネズミ", "mice", "", "不規則複数形", "Cats like to chase mice."),

    // ==================== Level 2: 三単現の s (30問) ====================
    makeItem("wf2_01", 2, "like", "好む", "likes", "like", "基本：そのまま -s", "Ken likes music very much."),
    makeItem("wf2_02", 2, "speak", "話す", "speaks", "speak", "基本：そのまま -s", "She speaks English well."),
    makeItem("wf2_03", 2, "read", "読む", "reads", "read", "基本：そのまま -s", "He reads a book every night."),
    makeItem("wf2_04", 2, "live", "住む", "lives", "live", "基本：そのまま -s", "My aunt lives in Kyoto."),
    makeItem("wf2_05", 2, "make", "作る", "makes", "make", "基本：そのまま -s", "My father makes delicious curry."),
    makeItem("wf2_06", 2, "know", "知っている", "knows", "know", "基本：そのまま -s", "Everyone knows that song."),
    makeItem("wf2_07", 2, "play", "遊ぶ・演奏する", "plays", "play", "母音＋y：そのまま -s", "Tom plays tennis after school."),
    makeItem("wf2_08", 2, "enjoy", "楽しむ", "enjoys", "enjoy", "母音＋y：そのまま -s", "She enjoys cooking on weekends."),
    makeItem("wf2_09", 2, "stay", "滞在する", "stays", "stay", "母音＋y：そのまま -s", "He stays home on rainy days."),
    makeItem("wf2_10", 2, "buy", "買う", "buys", "buy", "母音＋y：そのまま -s", "She buys bread at that shop."),
    makeItem("wf2_11", 2, "say", "言う", "says", "say", "母音＋y：そのまま -s", "The sign says Keep Out."),
    makeItem("wf2_12", 2, "go", "行く", "goes", "go", "o で終わる：-es", "He goes to school by bike."),
    makeItem("wf2_13", 2, "do", "する", "does", "do", "o で終わる：-es", "She does her homework early."),
    makeItem("wf2_14", 2, "watch", "見る", "watches", "watch", "ch で終わる：-es", "My brother watches soccer on TV."),
    makeItem("wf2_15", 2, "teach", "教える", "teaches", "teach", "ch で終わる：-es", "Ms. Sato teaches math."),
    makeItem("wf2_16", 2, "catch", "捕まえる", "catches", "catch", "ch で終わる：-es", "He catches the early train."),
    makeItem("wf2_17", 2, "wash", "洗う", "washes", "wash", "sh で終わる：-es", "She washes her hands before meals."),
    makeItem("wf2_18", 2, "finish", "終える", "finishes", "finish", "sh で終わる：-es", "School finishes at three thirty."),
    makeItem("wf2_19", 2, "push", "押す", "pushes", "push", "sh で終わる：-es", "He pushes the heavy door."),
    makeItem("wf2_20", 2, "pass", "通る・渡す", "passes", "pass", "s で終わる：-es", "The bus passes our house."),
    makeItem("wf2_21", 2, "miss", "逃す・恋しく思う", "misses", "miss", "s で終わる：-es", "She misses her old friends."),
    makeItem("wf2_22", 2, "mix", "混ぜる", "mixes", "mix", "x で終わる：-es", "He mixes blue and yellow paint."),
    makeItem("wf2_23", 2, "fix", "修理する", "fixes", "fix", "x で終わる：-es", "My uncle fixes old bicycles."),
    makeItem("wf2_24", 2, "study", "勉強する", "studies", "stud", "子音＋y → -ies", "Yuki studies English every day."),
    makeItem("wf2_25", 2, "try", "試す・努力する", "tries", "tr", "子音＋y → -ies", "He always tries his best."),
    makeItem("wf2_26", 2, "cry", "泣く", "cries", "cr", "子音＋y → -ies", "The baby cries when hungry."),
    makeItem("wf2_27", 2, "fly", "飛ぶ", "flies", "fl", "子音＋y → -ies", "A bird flies over the river."),
    makeItem("wf2_28", 2, "carry", "運ぶ", "carries", "carr", "子音＋y → -ies", "She carries a big backpack."),
    makeItem("wf2_29", 2, "worry", "心配する", "worries", "worr", "子音＋y → -ies", "My mother worries about me."),
    makeItem("wf2_30", 2, "have", "持っている", "has", "", "不規則（have → has）", "She has two cute cats."),

    // ==================== Level 3: 〜ing 形 (30問) ====================
    makeItem("wf3_01", 3, "play", "遊ぶ・演奏する", "playing", "play", "基本：そのまま -ing", "They are playing basketball."),
    makeItem("wf3_02", 3, "study", "勉強する", "studying", "study", "y は変えずに -ing", "He is studying in his room."),
    makeItem("wf3_03", 3, "read", "読む", "reading", "read", "基本：そのまま -ing", "I enjoy reading comics."),
    makeItem("wf3_04", 3, "listen", "聞く", "listening", "listen", "基本：そのまま -ing（nを重ねない）", "She is listening to music."),
    makeItem("wf3_05", 3, "visit", "訪れる", "visiting", "visit", "基本：そのまま -ing（tを重ねない）", "We are visiting Nara next week."),
    makeItem("wf3_06", 3, "eat", "食べる", "eating", "eat", "基本：そのまま -ing（長母音は重ねない）", "The dog is eating its food."),
    makeItem("wf3_07", 3, "open", "開ける", "opening", "open", "基本：そのまま -ing（nを重ねない）", "He is opening the window."),
    makeItem("wf3_08", 3, "make", "作る", "making", "mak", "e をとって -ing", "Mom is making dinner now."),
    makeItem("wf3_09", 3, "write", "書く", "writing", "writ", "e をとって -ing", "She is writing a letter."),
    makeItem("wf3_10", 3, "come", "来る", "coming", "com", "e をとって -ing", "Winter is coming soon."),
    makeItem("wf3_11", 3, "take", "取る・撮る", "taking", "tak", "e をとって -ing", "He is taking pictures of flowers."),
    makeItem("wf3_12", 3, "use", "使う", "using", "us", "e をとって -ing", "Are you using this computer?"),
    makeItem("wf3_13", 3, "have", "持つ・食べる", "having", "hav", "e をとって -ing", "We are having lunch together."),
    makeItem("wf3_14", 3, "live", "住む", "living", "liv", "e をとって -ing", "He is living in London now."),
    makeItem("wf3_15", 3, "dance", "踊る", "dancing", "danc", "e をとって -ing", "They are dancing on the stage."),
    makeItem("wf3_16", 3, "smile", "ほほえむ", "smiling", "smil", "e をとって -ing", "The girl is smiling happily."),
    makeItem("wf3_17", 3, "ride", "乗る", "riding", "rid", "e をとって -ing", "Ken is riding his bicycle."),
    makeItem("wf3_18", 3, "give", "与える", "giving", "giv", "e をとって -ing", "She is giving a speech."),
    makeItem("wf3_19", 3, "run", "走る", "running", "run", "短母音＋子音：n を重ねて -ing", "He is running in the park."),
    makeItem("wf3_20", 3, "swim", "泳ぐ", "swimming", "swim", "短母音＋子音：m を重ねて -ing", "Swimming is my favorite sport."),
    makeItem("wf3_21", 3, "sit", "座る", "sitting", "sit", "短母音＋子音：t を重ねて -ing", "A cat is sitting on the sofa."),
    makeItem("wf3_22", 3, "stop", "止まる", "stopping", "stop", "短母音＋子音：p を重ねて -ing", "The train is stopping now."),
    makeItem("wf3_23", 3, "get", "得る・なる", "getting", "get", "短母音＋子音：t を重ねて -ing", "It is getting dark outside."),
    makeItem("wf3_24", 3, "put", "置く", "putting", "put", "短母音＋子音：t を重ねて -ing", "She is putting books in her bag."),
    makeItem("wf3_25", 3, "cut", "切る", "cutting", "cut", "短母音＋子音：t を重ねて -ing", "He is cutting vegetables."),
    makeItem("wf3_26", 3, "plan", "計画する", "planning", "plan", "短母音＋子音：n を重ねて -ing", "We are planning a school trip."),
    makeItem("wf3_27", 3, "shop", "買い物する", "shopping", "shop", "短母音＋子音：p を重ねて -ing", "I went shopping yesterday."),
    makeItem("wf3_28", 3, "begin", "始まる", "beginning", "begin", "アクセント短母音：n を重ねて -ing", "The movie is beginning now."),
    makeItem("wf3_29", 3, "die", "死ぬ・枯れる", "dying", "d", "ie → y にして -ing", "The old tree is dying."),
    makeItem("wf3_30", 3, "lie", "横たわる・うそをつく", "lying", "l", "ie → y にして -ing", "The dog is lying on the grass."),

    // ==================== Level 4: 過去分詞 p.p. (30問) ====================
    makeItem("wf4_01", 4, "play", "遊ぶ・演奏する", "played", "play", "規則変化：そのまま -ed", "Baseball is played all over Japan."),
    makeItem("wf4_02", 4, "use", "使う", "used", "use", "規則変化：e で終わるので -d", "English is used in many countries."),
    makeItem("wf4_03", 4, "study", "勉強する", "studied", "stud", "規則変化：子音＋y → -ied", "I have studied English for three years."),
    makeItem("wf4_04", 4, "try", "試す", "tried", "tr", "規則変化：子音＋y → -ied", "Have you ever tried sushi?"),
    makeItem("wf4_05", 4, "stop", "止める", "stopped", "stop", "規則変化：p を重ねて -ed", "The rain has finally stopped."),
    makeItem("wf4_06", 4, "plan", "計画する", "planned", "plan", "規則変化：n を重ねて -ed", "The party was planned by students."),
    makeItem("wf4_07", 4, "go", "行く", "gone", "", "不規則（go - went - gone）", "He has gone to Canada."),
    makeItem("wf4_08", 4, "do", "する", "done", "", "不規則（do - did - done）", "I have already done my homework."),
    makeItem("wf4_09", 4, "see", "見る", "seen", "", "不規則（see - saw - seen）", "Have you ever seen Mount Fuji?"),
    makeItem("wf4_10", 4, "eat", "食べる", "eaten", "", "不規則（eat - ate - eaten）", "Someone has eaten my cake."),
    makeItem("wf4_11", 4, "write", "書く", "written", "", "不規則（write - wrote - written）", "This novel was written in 1990."),
    makeItem("wf4_12", 4, "speak", "話す", "spoken", "", "不規則（speak - spoke - spoken）", "English is spoken in Australia."),
    makeItem("wf4_13", 4, "take", "取る・撮る", "taken", "", "不規則（take - took - taken）", "This photo was taken in Kyoto."),
    makeItem("wf4_14", 4, "give", "与える", "given", "", "不規則（give - gave - given）", "I was given this watch by my dad."),
    makeItem("wf4_15", 4, "know", "知っている", "known", "", "不規則（know - knew - known）", "She is known to everyone here."),
    makeItem("wf4_16", 4, "show", "見せる", "shown", "", "不規則（show - showed - shown）", "The movie was shown at school."),
    makeItem("wf4_17", 4, "break", "壊す", "broken", "", "不規則（break - broke - broken）", "The window was broken by the wind."),
    makeItem("wf4_18", 4, "choose", "選ぶ", "chosen", "", "不規則（choose - chose - chosen）", "She was chosen as team captain."),
    makeItem("wf4_19", 4, "make", "作る", "made", "", "不規則（make - made - made）", "This desk is made of wood."),
    makeItem("wf4_20", 4, "build", "建てる", "built", "", "不規則（build - built - built）", "That temple was built 400 years ago."),
    makeItem("wf4_21", 4, "buy", "買う", "bought", "", "不規則（buy - bought - bought）", "I have just bought a new bag."),
    makeItem("wf4_22", 4, "bring", "持ってくる", "brought", "", "不規則（bring - brought - brought）", "He has brought snacks for everyone."),
    makeItem("wf4_23", 4, "teach", "教える", "taught", "", "不規則（teach - taught - taught）", "French is taught at this school."),
    makeItem("wf4_24", 4, "catch", "捕まえる", "caught", "", "不規則（catch - caught - caught）", "The big fish was caught by Ken."),
    makeItem("wf4_25", 4, "find", "見つける", "found", "", "不規則（find - found - found）", "My lost key was found in the room."),
    makeItem("wf4_26", 4, "keep", "保つ・飼う", "kept", "", "不規則（keep - kept - kept）", "The milk must be kept cold."),
    makeItem("wf4_27", 4, "send", "送る", "sent", "", "不規則（send - sent - sent）", "The email was sent this morning."),
    makeItem("wf4_28", 4, "sing", "歌う", "sung", "", "不規則（sing - sang - sung）", "This song is sung around the world."),
    makeItem("wf4_29", 4, "swim", "泳ぐ", "swum", "", "不規則（swim - swam - swum）", "Have you ever swum in the ocean?"),
    makeItem("wf4_30", 4, "begin", "始める", "begun", "", "不規則（begin - began - begun）", "The concert has already begun.")
  ];
})();
