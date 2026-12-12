/**
 * ステップアップ・タイピングバトル 語彙データ＆柔軟ローマ字判定エンジン
 * STAGE 1: ホームポジション中段 (a s d f g h j k l)
 * STAGE 2: 中段 ＋ 上一段 (q w e r t y u i o p)
 * STAGE 3: 中段 ＋ 下一段 (z x c v b n m)
 * STAGE 4: キーボード全体 (a-z ＋ space)
 */
(function () {
  const STAGE_DEFS = {
    1: {
      id: 1,
      name: "STAGE 1：ホームポジション",
      badge: "中段のみ",
      keysDesc: "A S D F G H J K L",
      allowedRegex: /^[asdfghjkl]+$/,
      enemyName: "ホームスライム",
      bossName: "ミドル・ゴーレム",
      enemyIcon: "🟢",
      bossIcon: "🗿"
    },
    2: {
      id: 2,
      name: "STAGE 2：ホーム ＋ 上一段",
      badge: "中段＋上段",
      keysDesc: "中段 ＋ Q W E R T Y U I O P",
      allowedRegex: /^[asdfghjklqwertyuiop]+$/,
      enemyName: "アッパーバード",
      bossName: "スカイドラゴン",
      enemyIcon: "🦅",
      bossIcon: "🐉"
    },
    3: {
      id: 3,
      name: "STAGE 3：ホーム ＋ 下一段",
      badge: "中段＋下段",
      keysDesc: "中段 ＋ Z X C V B N M",
      allowedRegex: /^[asdfghjklzxcvbnm]+$/,
      enemyName: "アンダーウルフ",
      bossName: "シャドウナイト",
      enemyIcon: "🐺",
      bossIcon: "⚔️"
    },
    4: {
      id: 4,
      name: "STAGE 4：キーボード全体",
      badge: "全キー総合",
      keysDesc: "上・中・下段すべてのキー",
      allowedRegex: /^[a-z ]+$/,
      enemyName: "フルキーデーモン",
      bossName: "キーボード魔王",
      enemyIcon: "👾",
      bossIcon: "👑"
    }
  };

  // 日本語ひらがな → ローマ字候補テーブル
  const KANA_ROMAJI = {
    "あ": ["a"], "い": ["i"], "う": ["u"], "え": ["e"], "お": ["o"],
    "か": ["ka"], "き": ["ki"], "く": ["ku"], "け": ["ke"], "こ": ["ko"],
    "さ": ["sa"], "し": ["shi", "si"], "す": ["su"], "せ": ["se"], "そ": ["so"],
    "た": ["ta"], "ち": ["chi", "ti"], "つ": ["tsu", "tu"], "て": ["te"], "と": ["to"],
    "な": ["na"], "に": ["ni"], "ぬ": ["nu"], "ね": ["ne"], "の": ["no"],
    "は": ["ha"], "ひ": ["hi"], "ふ": ["fu", "hu"], "へ": ["he"], "ほ": ["ho"],
    "ま": ["ma"], "み": ["mi"], "む": ["mu"], "め": ["me"], "も": ["mo"],
    "や": ["ya"], "ゆ": ["yu"], "よ": ["yo"],
    "ら": ["ra"], "り": ["ri"], "る": ["ru"], "れ": ["re"], "ろ": ["ro"],
    "わ": ["wa"], "を": ["wo"], "ん": ["nn", "n"],
    "が": ["ga"], "ぎ": ["gi"], "ぐ": ["gu"], "げ": ["ge"], "ご": ["go"],
    "ざ": ["za"], "じ": ["ji", "zi"], "ず": ["zu"], "ぜ": ["ze"], "ぞ": ["zo"],
    "だ": ["da"], "ぢ": ["di"], "づ": ["du"], "で": ["de"], "ど": ["do"],
    "ば": ["ba"], "び": ["bi"], "ぶ": ["bu"], "べ": ["be"], "ぼ": ["bo"],
    "ぱ": ["pa"], "ぴ": ["pi"], "ぷ": ["pu"], "ぺ": ["pe"], "ぽ": ["po"],
    "きゃ": ["kya"], "きゅ": ["kyu"], "きょ": ["kyo"],
    "ぎゃ": ["gya"], "ぎゅ": ["gyu"], "ぎょ": ["gyo"],
    "しゃ": ["sha", "sya"], "しゅ": ["shu", "syu"], "しょ": ["sho", "syo"],
    "じゃ": ["ja", "zya", "jya"], "じゅ": ["ju", "zyu", "jyu"], "じょ": ["jo", "zyo", "jyo"],
    "ちゃ": ["cha", "tya"], "ちゅ": ["chu", "tyu"], "ちょ": ["cho", "tyo"],
    "にゃ": ["nya"], "にゅ": ["nyu"], "にょ": ["nyo"],
    "ひゃ": ["hya"], "ひゅ": ["hyu"], "ひょ": ["hyo"],
    "みゃ": ["mya"], "みゅ": ["myu"], "みょ": ["myo"],
    "りゃ": ["rya"], "りゅ": ["ryu"], "りょ": ["ryo"],
    "びゃ": ["bya"], "びゅ": ["byu"], "びょ": ["byo"],
    "ぴゃ": ["pya"], "ぴゅ": ["pyu"], "ぴょ": ["pyo"],
    "ぁ": ["la", "xa"], "ぃ": ["li", "xi"], "ぅ": ["lu", "xu"], "ぇ": ["le", "xe"], "ぉ": ["lo", "xo"],
    "ゃ": ["lya", "xya"], "ゅ": ["lyu", "xyu"], "ょ": ["lyo", "xyo"],
    "っ": ["ltu", "xtu"]
  };

  /**
   * かな文字列をモーラごとの候補配列へ変換（ステージの許可キーでフィルタも可能）
   */
  function buildRomajiTokens(kana, stageId) {
    const allowed = stageId && STAGE_DEFS[stageId] ? STAGE_DEFS[stageId].allowedRegex : /^[a-z]+$/;
    const tokens = [];
    let i = 0;

    while (i < kana.length) {
      const ch = kana[i];
      const next = kana[i + 1] || "";

      // 拗音（2文字）
      if ("ゃゅょぁぃぅぇぉ".includes(next) && KANA_ROMAJI[ch + next]) {
        const opts = KANA_ROMAJI[ch + next].filter(o => allowed.test(o));
        tokens.push(opts.length ? opts : KANA_ROMAJI[ch + next]);
        i += 2;
        continue;
      }

      // 促音「っ」: 次モーラの子音重ねを先頭候補にする
      if (ch === "っ") {
        const restKana = kana.slice(i + 1);
        const subNext = restKana[1] && "ゃゅょぁぃぅぇぉ".includes(restKana[1])
          ? KANA_ROMAJI[restKana.slice(0, 2)]
          : KANA_ROMAJI[restKana[0]];
        const doubledOpts = [];
        if (subNext) {
          subNext.forEach(c => {
            if (!"aiueon".includes(c[0]) && allowed.test(c[0])) {
              if (!doubledOpts.includes(c[0])) doubledOpts.push(c[0]);
            }
          });
        }
        const fallback = ["ltu", "xtu"].filter(o => allowed.test(o));
        const all = doubledOpts.concat(fallback);
        tokens.push(all.length ? all : ["t"]);
        i += 1;
        continue;
      }

      // 「ん」: 後ろが母音/y/n/末尾なら nn のみ、子音前なら n も許容
      if (ch === "ん") {
        const canSingleN = next && !"あいうえおなにぬねのやゆよにゃにゅにょん".includes(next);
        const opts = canSingleN ? ["n", "nn"] : ["nn"];
        const filtered = opts.filter(o => allowed.test(o));
        tokens.push(filtered.length ? filtered : opts);
        i += 1;
        continue;
      }

      const base = KANA_ROMAJI[ch] || [ch];
      const filtered = base.filter(o => allowed.test(o));
      tokens.push(filtered.length ? filtered : base);
      i += 1;
    }

    return tokens;
  }

  // ===== 日本語ローマ字データ（STAGE 1〜4） =====
  // すべて各STAGEのキー範囲内で打てることを保証したリスト
  const WORDS_JA = {
    1: [
      { display: "あさ（朝）", kana: "あさ" },
      { display: "かさ（傘）", kana: "かさ" },
      { display: "はは（母）", kana: "はは" },
      { display: "さか（坂）", kana: "さか" },
      { display: "あか（赤）", kana: "あか" },
      { display: "はだ（肌）", kana: "はだ" },
      { display: "がか（画家）", kana: "がか" },
      { display: "ささ（笹）", kana: "ささ" },
      { display: "かが（加賀）", kana: "かが" },
      { display: "さが（佐賀）", kana: "さが" },
      { display: "さかさ（逆さ）", kana: "さかさ" },
      { display: "はだか（裸）", kana: "はだか" },
      { display: "かさかさ", kana: "かさかさ" },
      { display: "ははは", kana: "ははは" },
      { display: "さあ（さあ行こう）", kana: "さあ" },
      { display: "だか（駄菓子など）", kana: "だが" },
      { display: "はか（墓）", kana: "はか" },
      { display: "じゃが（じゃがいも）", kana: "じゃが" },
      { display: "基礎連打：asdf", raw: "asdf" },
      { display: "基礎連打：jkl", raw: "jkl" },
      { display: "基礎連打：fghj", raw: "fghj" },
      { display: "基礎連打：fafa", raw: "fafa" },
      { display: "基礎連打：lala", raw: "lala" },
      { display: "基礎連打：jjkkll", raw: "jjkkll" }
    ],
    2: [
      { display: "そら（空）", kana: "そら" },
      { display: "ほし（星）", kana: "ほし" },
      { display: "つき（月）", kana: "つき" },
      { display: "さくら（桜）", kana: "さくら" },
      { display: "とり（鳥）", kana: "とり" },
      { display: "りす（リス）", kana: "りす" },
      { display: "とら（虎）", kana: "とら" },
      { display: "うさぎ（兎）", kana: "うさぎ" },
      { display: "いるか（イルカ）", kana: "いるか" },
      { display: "あき（秋）", kana: "あき" },
      { display: "はる（春）", kana: "はる" },
      { display: "ふゆ（冬）", kana: "ふゆ" },
      { display: "ゆき（雪）", kana: "ゆき" },
      { display: "はれ（晴れ）", kana: "はれ" },
      { display: "いけ（池）", kana: "いけ" },
      { display: "えき（駅）", kana: "えき" },
      { display: "うた（歌）", kana: "うた" },
      { display: "こえ（声）", kana: "こえ" },
      { display: "とけい（時計）", kana: "とけい" },
      { display: "つくえ（机）", kana: "つくえ" },
      { display: "いす（椅子）", kana: "いす" },
      { display: "すいか（西瓜）", kana: "すいか" },
      { display: "おかし（お菓子）", kana: "おかし" },
      { display: "すし（寿司）", kana: "すし" },
      { display: "かき（柿）", kana: "かき" },
      { display: "くり（栗）", kana: "くり" },
      { display: "ほたる（蛍）", kana: "ほたる" },
      { display: "たいよう（太陽）", kana: "たいよう" },
      { display: "えいご（英語）", kana: "えいご" },
      { display: "りか（理科）", kana: "りか" },
      { display: "れきし（歴史）", kana: "れきし" },
      { display: "がっこう（学校）", kana: "がっこう" },
      { display: "あした（明日）", kana: "あした" },
      { display: "きょう（今日）", kana: "きょう" },
      { display: "おいしい（美味しい）", kana: "おいしい" },
      { display: "やさしい（優しい）", kana: "やさしい" },
      { display: "あたらしい（新しい）", kana: "あたらしい" },
      { display: "つよい（強い）", kana: "つよい" }
    ],
    3: [
      { display: "はな（花）", kana: "はな" },
      { display: "さかな（魚）", kana: "さかな" },
      { display: "ばなな（バナナ）", kana: "ばなな" },
      { display: "なかま（仲間）", kana: "なかま" },
      { display: "かばん（鞄）", kana: "かばん" },
      { display: "かんばん（看板）", kana: "かんばん" },
      { display: "まんが（漫画）", kana: "まんが" },
      { display: "なな（七）", kana: "なな" },
      { display: "まだ（未だ）", kana: "まだ" },
      { display: "なか（中）", kana: "なか" },
      { display: "はかま（袴）", kana: "はかま" },
      { display: "さば（鯖）", kana: "さば" },
      { display: "かま（鎌）", kana: "かま" },
      { display: "はま（浜）", kana: "はま" },
      { display: "まさか（正か）", kana: "まさか" },
      { display: "だんだん（段々）", kana: "だんだん" },
      { display: "さかば（酒場）", kana: "さかば" },
      { display: "さんま（秋刀魚）", kana: "さんま" },
      { display: "なんば（難波）", kana: "なんば" },
      { display: "かんだ（神田）", kana: "かんだ" },
      { display: "じゃま（邪魔）", kana: "じゃま" },
      { display: "基礎連打：zxcv", raw: "zxcv" },
      { display: "基礎連打：bnm", raw: "bnm" },
      { display: "基礎連打：vbnm", raw: "vbnm" }
    ],
    4: [
      { display: "おはようございます", kana: "おはようございます" },
      { display: "ありがとうございます", kana: "ありがとうございます" },
      { display: "よろしくお願いします", kana: "よろしくおねがいします" },
      { display: "いっしょうけんめい", kana: "いっしょうけんめい" },
      { display: "しんかんせん（新幹線）", kana: "しんかんせん" },
      { display: "しょうがっこう（小学校）", kana: "しょうがっこう" },
      { display: "こうとうがっこう（高等学校）", kana: "こうとうがっこう" },
      { display: "ぷろぐらみんぐ（プログラミング）", kana: "ぷろぐらみんぐ" },
      { display: "ちきゅうおんだんか（地球温暖化）", kana: "ちきゅうおんだんか" },
      { display: "じこすいせんぶん（自己推薦文）", kana: "じこすいせんぶん" },
      { display: "にちじょうせいかつ（日常生活）", kana: "にちじょうせいかつ" },
      { display: "としょかん（図書館）", kana: "としょかん" },
      { display: "たいいくかん（体育館）", kana: "たいいくかん" },
      { display: "ちゅうしゃじょう（駐車場）", kana: "ちゅうしゃじょう" },
      { display: "ゆうびんきょく（郵便局）", kana: "ゆうびんきょく" },
      { display: "せんたくもの（洗濯物）", kana: "せんたくもの" },
      { display: "あさごはん（朝ご飯）", kana: "あさごはん" },
      { display: "ばんごはん（晩ご飯）", kana: "ばんごはん" },
      { display: "ともだち（友達）", kana: "ともだち" },
      { display: "べんきょう（勉強）", kana: "べんきょう" },
      { display: "しゅくだい（宿題）", kana: "しゅくだい" },
      { display: "うんどうかい（運動会）", kana: "うんどうかい" },
      { display: "ぶんかさい（文化祭）", kana: "ぶんかさい" },
      { display: "しゅうがくりょこう（修学旅行）", kana: "しゅうがくりょこう" },
      { display: "そつぎょうしき（卒業式）", kana: "そつぎょうしき" },
      { display: "けいざいがく（経済学）", kana: "けいざいがく" },
      { display: "じょうほうかがく（情報科学）", kana: "じょうほうかがく" },
      { display: "たいぴんぐますたー", kana: "たいぴんぐますたー" }
    ]
  };

  // ===== 英語データ（STAGE 1〜4） =====
  // すべて各STAGEの許可キー範囲内の英単語・フレーズ
  const WORDS_EN = {
    1: [
      { display: "ask（尋ねる）", raw: "ask" },
      { display: "add（足す）", raw: "add" },
      { display: "all（すべての）", raw: "all" },
      { display: "dad（お父さん）", raw: "dad" },
      { display: "sad（悲しい）", raw: "sad" },
      { display: "had（持っていた）", raw: "had" },
      { display: "has（持っている）", raw: "has" },
      { display: "fall（落ちる・秋）", raw: "fall" },
      { display: "half（半分）", raw: "half" },
      { display: "hall（ホール）", raw: "hall" },
      { display: "flag（旗）", raw: "flag" },
      { display: "glad（うれしい）", raw: "glad" },
      { display: "glass（ガラス・コップ）", raw: "glass" },
      { display: "flash（閃光）", raw: "flash" },
      { display: "salad（サラダ）", raw: "salad" },
      { display: "dash（ダッシュ）", raw: "dash" },
      { display: "shall（〜しましょうか）", raw: "shall" },
      { display: "flask（フラスコ）", raw: "flask" },
      { display: "asks（尋ねる：三単現）", raw: "asks" },
      { display: "falls（落ちる：三単現）", raw: "falls" },
      { display: "lads（少年たち）", raw: "lads" },
      { display: "ash（灰）", raw: "ash" },
      { display: "drill: asdf", raw: "asdf" },
      { display: "drill: jkl", raw: "jkl" }
    ],
    2: [
      { display: "like（好きだ）", raw: "like" },
      { display: "play（遊ぶ・弾く）", raw: "play" },
      { display: "work（働く・仕事）", raw: "work" },
      { display: "look（見る・〜に見える）", raw: "look" },
      { display: "read（読む）", raw: "read" },
      { display: "write（書く）", raw: "write" },
      { display: "walk（歩く）", raw: "walk" },
      { display: "talk（話す）", raw: "talk" },
      { display: "wait（待つ）", raw: "wait" },
      { display: "stay（滞在する）", raw: "stay" },
      { display: "sleep（眠る）", raw: "sleep" },
      { display: "hear（聞こえる）", raw: "hear" },
      { display: "feel（感じる）", raw: "feel" },
      { display: "keep（保つ）", raw: "keep" },
      { display: "help（助ける）", raw: "help" },
      { display: "hope（望む）", raw: "hope" },
      { display: "wish（願う）", raw: "wish" },
      { display: "study（勉強する）", raw: "study" },
      { display: "start（始める）", raw: "start" },
      { display: "apple（りんご）", raw: "apple" },
      { display: "water（水）", raw: "water" },
      { display: "paper（紙）", raw: "paper" },
      { display: "story（物語）", raw: "story" },
      { display: "today（今日）", raw: "today" },
      { display: "earth（地球）", raw: "earth" },
      { display: "light（光・軽い）", raw: "light" },
      { display: "quiet（静かな）", raw: "quiet" },
      { display: "great（素晴らしい）", raw: "great" },
      { display: "happy（幸せな）", raw: "happy" },
      { display: "pretty（かわいい）", raw: "pretty" },
      { display: "early（早い）", raw: "early" },
      { display: "world（世界）", raw: "world" },
      { display: "youth（青春・若者）", raw: "youth" },
      { display: "sport（スポーツ）", raw: "sport" },
      { display: "flower（花）", raw: "flower" },
      { display: "leader（リーダー）", raw: "leader" },
      { display: "future（未来）", raw: "future" },
      { display: "power（力）", raw: "power" }
    ],
    3: [
      { display: "man（男性）", raw: "man" },
      { display: "can（できる・缶）", raw: "can" },
      { display: "hand（手）", raw: "hand" },
      { display: "land（土地・陸）", raw: "land" },
      { display: "band（バンド）", raw: "band" },
      { display: "sand（砂）", raw: "sand" },
      { display: "bank（銀行・土手）", raw: "bank" },
      { display: "back（後ろ・背中）", raw: "back" },
      { display: "black（黒）", raw: "black" },
      { display: "snack（おやつ）", raw: "snack" },
      { display: "small（小さい）", raw: "small" },
      { display: "calm（穏やかな）", raw: "calm" },
      { display: "clam（あさり・貝）", raw: "clam" },
      { display: "scan（スキャンする）", raw: "scan" },
      { display: "jam（ジャム）", raw: "jam" },
      { display: "ham（ハム）", raw: "ham" },
      { display: "lamb（子羊）", raw: "lamb" },
      { display: "mask（マスク）", raw: "mask" },
      { display: "jazz（ジャズ）", raw: "jazz" },
      { display: "smash（スマッシュ）", raw: "smash" },
      { display: "cash（現金）", raw: "cash" },
      { display: "blank（空白）", raw: "blank" },
      { display: "hands（手：複数）", raw: "hands" },
      { display: "fan（ファン・扇風機）", raw: "fan" }
    ],
    4: [
      { display: "school（学校）", raw: "school" },
      { display: "morning（朝）", raw: "morning" },
      { display: "teacher（先生）", raw: "teacher" },
      { display: "student（生徒）", raw: "student" },
      { display: "computer（コンピュータ）", raw: "computer" },
      { display: "question（質問）", raw: "question" },
      { display: "important（重要な）", raw: "important" },
      { display: "beautiful（美しい）", raw: "beautiful" },
      { display: "tomorrow（明日）", raw: "tomorrow" },
      { display: "remember（覚えている）", raw: "remember" },
      { display: "friend（友達）", raw: "friend" },
      { display: "science（科学・理科）", raw: "science" },
      { display: "music（音楽）", raw: "music" },
      { display: "camera（カメラ）", raw: "camera" },
      { display: "library（図書館）", raw: "library" },
      { display: "hospital（病院）", raw: "hospital" },
      { display: "vacation（休暇）", raw: "vacation" },
      { display: "practice（練習）", raw: "practice" },
      { display: "good morning", raw: "good morning" },
      { display: "thank you very much", raw: "thank you very much" },
      { display: "never give up", raw: "never give up" },
      { display: "i like english", raw: "i like english" },
      { display: "keep smiling", raw: "keep smiling" },
      { display: "try your best", raw: "try your best" },
      { display: "believe in yourself", raw: "believe in yourself" },
      { display: "time flies fast", raw: "time flies fast" },
      { display: "step by step", raw: "step by step" },
      { display: "dream comes true", raw: "dream comes true" }
    ]
  };

  // ===== アルファベット練習データ（STAGE 1〜4：単語ではなく指運び特化） =====
  const WORDS_ALPHA = {
    1: [
      { display: "ホーム基礎（人差し指）", raw: "fff jjj" },
      { display: "ホーム基礎（人差し指交互）", raw: "fjfj jfjf" },
      { display: "ホーム基礎（中指）", raw: "ddd kkk" },
      { display: "ホーム基礎（薬指）", raw: "sss lll" },
      { display: "ホーム基礎（小指・左）", raw: "aaa fff" },
      { display: "ホーム中央（G・H）", raw: "fgf jhj" },
      { display: "中段ステップ（左手順）", raw: "asdf asdf" },
      { display: "中段ステップ（左手逆）", raw: "fdsa fdsa" },
      { display: "中段ステップ（右手）", raw: "jkl jkl" },
      { display: "中段ステップ（右手逆）", raw: "lkj lkj" },
      { display: "中段クロス（人・中）", raw: "dfjk fdjk" },
      { display: "中段クロス（薬・人）", raw: "slaf lasf" },
      { display: "中段リレー（左→右）", raw: "asdf hjkl" },
      { display: "中段リレー（内→外）", raw: "gfdsa hjkl" },
      { display: "中段ミックス ①", raw: "aksl djfh" },
      { display: "中段ミックス ②", raw: "gash fjdk" },
      { display: "中段ミックス ③", raw: "ladk sghj" },
      { display: "中段リズム練習 ①", raw: "ffdd ssaa" },
      { display: "中段リズム練習 ②", raw: "jjkk llaa" },
      { display: "中段全キー通し", raw: "asdfghjkl" }
    ],
    2: [
      { display: "上段ステップ（人差し指・左）", raw: "frf ftf" },
      { display: "上段ステップ（人差し指・右）", raw: "juj jyj" },
      { display: "上段ステップ（中指）", raw: "ded kik" },
      { display: "上段ステップ（薬指）", raw: "sws lol" },
      { display: "上段ステップ（小指）", raw: "aqa plp" },
      { display: "上段左手（QWER）", raw: "qwer rewq" },
      { display: "上段右手（UIOP）", raw: "uiop poiu" },
      { display: "上段中央（RTYU）", raw: "rtyu uytr" },
      { display: "上中段往復（左）", raw: "aqswdefr" },
      { display: "上中段往復（右）", raw: "jukilopo" },
      { display: "上中段交互（人差し指）", raw: "furytjhg" },
      { display: "上中段交互（中・薬指）", raw: "eidkslwo" },
      { display: "上段全キー通し ①", raw: "qwertyuiop" },
      { display: "上段全キー通し ②", raw: "poiuytrewq" },
      { display: "上中段ミックス ①", raw: "qpalwosk" },
      { display: "上中段ミックス ②", raw: "eidjrufh" },
      { display: "上中段ミックス ③", raw: "tyghujik" },
      { display: "上中段ミックス ④", raw: "werf sdjk" },
      { display: "上中段リズム ①", raw: "qwe asd rty fgh" },
      { display: "上中段リズム ②", raw: "uio jkl poi lkj" }
    ],
    3: [
      { display: "下段ステップ（人差し指・左）", raw: "fvf fbf" },
      { display: "下段ステップ（人差し指・右）", raw: "jnj jmj" },
      { display: "下段ステップ（中指・薬指）", raw: "dcd sxs" },
      { display: "下段ステップ（小指）", raw: "aza lkl" },
      { display: "下段左手（ZXCV）", raw: "zxcv vcxz" },
      { display: "下段右手（BNM）", raw: "bnm mnb" },
      { display: "下段中央（VBNM）", raw: "vbnm mnbv" },
      { display: "下中段往復（左）", raw: "azsxdcfv" },
      { display: "下中段往復（右）", raw: "jhbnmkl" },
      { display: "下中段交互（人差し指）", raw: "fvbjnmgh" },
      { display: "下中段交互（薬・小指）", raw: "azsxlm" },
      { display: "下段全キー通し ①", raw: "zxcvbnm" },
      { display: "下段全キー通し ②", raw: "mnbvcxz" },
      { display: "下中段ミックス ①", raw: "zmalxskd" },
      { display: "下中段ミックス ②", raw: "cndjvbgh" },
      { display: "下中段ミックス ③", raw: "bghnjmkl" },
      { display: "下中段リズム ①", raw: "zxc asd vbn jkl" },
      { display: "下中段リズム ②", raw: "bnm hjk vcx fds" }
    ],
    4: [
      { display: "縦列ステップ（左小・薬・中）", raw: "qaz wsx edc" },
      { display: "縦列ステップ（左人差し指）", raw: "rfv tgb" },
      { display: "縦列ステップ（右人差し指）", raw: "yhn ujm" },
      { display: "縦列ステップ（右中・薬・小）", raw: "ik ol p" },
      { display: "A〜Z 通し（前半）", raw: "abcdefghijklm" },
      { display: "A〜Z 通し（後半）", raw: "nopqrstuvwxyz" },
      { display: "Z〜A 逆走（前半）", raw: "zyxwvutsrqpon" },
      { display: "Z〜A 逆走（後半）", raw: "mlkjihgfedcba" },
      { display: "全段ランダム練習 ①", raw: "qpmzwoalxn" },
      { display: "全段ランダム練習 ②", raw: "eicskdjruv" },
      { display: "全段ランダム練習 ③", raw: "fhtbgyjmkl" },
      { display: "全段ランダム練習 ④", raw: "abcfgrtuyz" },
      { display: "全段交互リレー ①", raw: "qpwoeiruty" },
      { display: "全段交互リレー ②", raw: "alskdjfhg" },
      { display: "全段交互リレー ③", raw: "zmxncbv" },
      { display: "英語圏定番パングラム（前半）", raw: "the quick brown fox" },
      { display: "英語圏定番パングラム（後半）", raw: "jumps over the lazy dog" }
    ]
  };

  /**
   * 1問分の出題オブジェクトを生成する
   * entry.kana があれば柔軟なローマ字トークン列を生成、entry.raw なら1文字ごとの完全一致トークン列を生成
   */
  function compileEntry(entry, stageId) {
    if (entry.kana) {
      const tokens = buildRomajiTokens(entry.kana, stageId);
      return {
        display: entry.display,
        kana: entry.kana,
        tokens
      };
    }
    const chars = entry.raw.toLowerCase().split("");
    return {
      display: entry.display,
      kana: entry.raw,
      tokens: chars.map(c => [c])
    };
  }

  window.INABA_TYPING = {
    STAGE_DEFS,
    WORDS_JA,
    WORDS_EN,
    WORDS_ALPHA,
    compileEntry,
    buildRomajiTokens
  };
})();
