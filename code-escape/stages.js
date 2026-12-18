/**
 * コード脱出ラボ（JavaScript ＆ Python）全9レベル・36ステージ定義
 * まったくの初心者でも「1つずつ小さな成功体験」を積み重ねて、情報Ⅰ・Ⅱのプログラミングまで自然に身につく構成
 */
(function () {
  "use strict";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  window.CODE_ESCAPE_LEVELS = [
    { level: 1, title: "Lv.1 表示と順番", subtitle: "まずは1行ずつ文字や計算を画面に出してみよう" },
    { level: 2, title: "Lv.2 変数と計算", subtitle: "データを入れる「箱（変数）」と文字・数値の違いを知ろう" },
    { level: 3, title: "Lv.3 条件分岐 if", subtitle: "「もし〜なら」で仕掛けの動きを切り替えよう" },
    { level: 4, title: "Lv.4 リストと回数", subtitle: "0番目からの番号つきデータと、決まった回数のくり返し" },
    { level: 5, title: "Lv.5 ループ応用", subtitle: "たくさんのデータを自動で集計・チェックしよう" },
    { level: 6, title: "Lv.6 関数と脱出", subtitle: "道具（関数）・辞書を使って研究棟から脱出しよう！" },
    { level: 7, title: "Lv.7 whileと定番技", subtitle: "【情報Ⅰ】条件反復・最大最小・お釣り計算をマスター" },
    { level: 8, title: "Lv.8 探索とソート", subtitle: "【情報Ⅰ・Ⅱ】線形探索・二分探索・並べ替えアルゴリズム" },
    { level: 9, title: "Lv.9 乱数と予測", subtitle: "【情報Ⅰ】乱数・モンテカルロ法・待ち行列シミュレーション" }
  ];

  window.CODE_ESCAPE_STAGES = [
    // ==================== Lv.1：表示と順番（4ステージ） ====================
    {
      id: "lv1_1",
      level: 1,
      stepNum: 1,
      roomTitle: "Lv.1-1：スリープ状態の制御端末",
      stageLabel: "Lv.1 - Step 1",
      skillTag: "1行の命令を実行する",
      inputType: "blocks",
      sceneType: "door_keypad",
      story: "目の前の端末がスリープ状態だ。まずはプログラミングの第一歩として、画面に「OPEN」という文字を表示する命令を1つだけ動かしてみよう。",
      mission: "ブロックを1つ選んで、画面に \"OPEN\" を表示する命令を実行しよう。",
      hotspots: [
        {
          id: "screen",
          x: 245, y: 62, w: 96, h: 80,
          icon: "🖥️",
          label: "暗いモニター",
          memo: "起動コマンド：\"OPEN\" を画面に表示する",
          text: "モニターの隅に小さなシールが貼られている。『起動するには OPEN と表示せよ』"
        },
        {
          id: "note",
          x: 62, y: 84, w: 96, h: 72,
          icon: "📝",
          label: "操作メモ",
          memo: "画面に出す命令：JSは console.log(...) / Pythonは print(...)",
          text: "『プログラムの最初の一歩は「画面に文字を出す」こと。下のブロックから1つ選んでみよう！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "🖥️ 画面に \"OPEN\" を表示する", code: "console.log(\"OPEN\");" },
          { label: "💤 ダミー：\"SLEEP\" を表示する", code: "console.log(\"SLEEP\");" }
        ],
        quickChips: ["console.log(\"OPEN\");"],
        initialEnv: {},
        exportNames: [],
        solution: "console.log(\"OPEN\");",
        hint1: "緑色の「画面に \"OPEN\" を表示する」ブロックを1回クリック／タップして、「実行」ボタンを押してみましょう！",
        hint2: "正しい命令は console.log(\"OPEN\"); の1行だけです。",
        terms: [
          { token: "console.log(...)", meaning: "カッコ ( ) の中身を画面に表示する命令" },
          { token: "\"OPEN\"", meaning: "「\" \"」で囲むと、計算などではない「文字（文字列）」になる" },
          { token: ";", meaning: "JavaScriptで「ここで1つの命令が終わり」を表す区切り" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "🖥️ 画面に \"OPEN\" を表示する", code: "print(\"OPEN\")" },
          { label: "💤 ダミー：\"SLEEP\" を表示する", code: "print(\"SLEEP\")" }
        ],
        quickChips: ["print(\"OPEN\")"],
        initialEnv: {},
        exportNames: [],
        solution: "print(\"OPEN\")",
        hint1: "「画面に \"OPEN\" を表示する」ブロックを1回タップして、「実行」ボタンを押してみよう！",
        hint2: "Pythonで画面に文字を出す命令は print(\"OPEN\") です。",
        terms: [
          { token: "print(...)", meaning: "カッコ ( ) の中身を画面に表示する組み込み関数" },
          { token: "\"OPEN\"", meaning: "「\" \"」で囲むと、計算などではない「文字（文字列）」になる" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.logs.length === 0) {
          return { pass: false, logs: res.logs, msg: "まだ何も表示されていません。ブロックを選んでから実行してみよう！", screenText: "SLEEP" };
        }
        if (res.logs[0] !== "OPEN") {
          return { pass: false, logs: res.logs, msg: `「${res.logs[0]}」が表示されました。メモにあるとおり \"OPEN\" を表示させよう！`, screenText: res.logs[0] };
        }
        return { pass: true, logs: res.logs, msg: "おめでとう！人生初のプログラム実行で端末が目を覚ました！", screenText: "OPEN!" };
      },
      crossLangNote: "文字などを画面に表示する命令は、JS が「console.log(...)」、Python が「print(...)」です。"
    },

    {
      id: "lv1_2",
      level: 1,
      stepNum: 2,
      roomTitle: "Lv.1-2：合言葉を書き換えよう",
      stageLabel: "Lv.1 - Step 2",
      skillTag: "文字列の書き換え",
      inputType: "hybrid",
      sceneType: "door_keypad",
      story: "端末は起きたが、ロック画面が別の合言葉を求めている。今度はすでに書いてあるコードの文字を「1か所だけ」書き換えてみよう。",
      mission: "部屋で見つけた合言葉 \"STAR\" が画面に出るように、\"HELLO\" の部分だけを書き換えよう。",
      hotspots: [
        {
          id: "tag",
          x: 68, y: 86, w: 96, h: 72,
          icon: "🏷️",
          label: "合言葉タグ",
          memo: "今日の合言葉は \"STAR\"",
          text: "金属タグの刻印：『合言葉：STAR（必ず \" \" で囲んで入力すること）』"
        }
      ],
      js: {
        initialCode: "console.log(\"HELLO\");",
        quickChips: ["\"STAR\""],
        initialEnv: {},
        exportNames: [],
        solution: "console.log(\"STAR\");",
        hint1: "HELLO の5文字を消して、代わりに STAR と入力しましょう（両側の \" \" は消さずに残します）。",
        hint2: "console.log(\"STAR\"); になっていればOK！",
        terms: [
          { token: "console.log(\"STAR\")", meaning: "文字 \"STAR\" をそのまま画面へ出力する" },
          { token: "\" \" / ' '", meaning: "文字を囲む記号。閉じ忘れると文法エラーになる" }
        ]
      },
      python: {
        initialCode: "print(\"HELLO\")",
        quickChips: ["\"STAR\""],
        initialEnv: {},
        exportNames: [],
        solution: "print(\"STAR\")",
        hint1: "HELLO の5文字を消して、代わりに STAR と入力しましょう（両側の \" \" は消さずに残します）。",
        hint2: "print(\"STAR\") になっていればOK！",
        terms: [
          { token: "print(\"STAR\")", meaning: "文字 \"STAR\" をそのまま画面へ出力する" },
          { token: "\" \" / ' '", meaning: "文字を囲む記号。閉じ忘れると文法エラーになる" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.logs[0] !== "STAR") {
          return { pass: false, logs: res.logs, msg: `現在は「${res.logs[0] || "なし"}」が出力されています。HELLO を STAR に直してみよう！`, screenText: res.logs[0] || "---" };
        }
        return { pass: true, logs: res.logs, msg: "合言葉「STAR」が認証された！文字を \" \" で囲むルールもバッチリ！", screenText: "STAR OK" };
      },
      crossLangNote: "文字（文字列）を表すときは、JSでもPythonでも必ず \"...\" または '...' で囲みます。"
    },

    {
      id: "lv1_3",
      level: 1,
      stepNum: 3,
      roomTitle: "Lv.1-3：計算されない数字の謎",
      stageLabel: "Lv.1 - Step 3",
      skillTag: "「文字」と「数値」の違い",
      inputType: "hybrid",
      sceneType: "badge_reader",
      story: "ロック解除には 10 + 5 の計算結果「15」を表示させたい。ところが今のコードを実行すると「10 + 5」という文字のまま出てしまって計算されない！",
      mission: "\"10 + 5\" を囲んでいるクォート（\" \"）を2つとも消して、計算結果の 15 を表示させよう。",
      hotspots: [
        {
          id: "hintBoard",
          x: 68, y: 92, w: 100, h: 74,
          icon: "💡",
          label: "研究員のメモ",
          memo: "\" \" で囲むと文字、囲まないと数値・計算になる",
          text: "メモ：『\"10 + 5\" と書くとただの文字。\" \" を外して 10 + 5 にするとパソコンが足し算してくれる！』"
        }
      ],
      js: {
        initialCode: "console.log(\"10 + 5\");",
        quickChips: ["10 + 5"],
        initialEnv: {},
        exportNames: [],
        solution: "console.log(10 + 5);",
        hint1: "\"10 + 5\" の前後にある「\"」を2つ消してみてください。",
        hint2: "console.log(10 + 5); にすると、15 と計算して表示されます！",
        terms: [
          { token: "10 + 5", meaning: "\" \" をつけない数字どうしの足し算は「数値計算」になり 15 になる" },
          { token: "\"10 + 5\"", meaning: "\" \" をつけると計算されず、文字の並びとしてそのまま出てしまう" }
        ]
      },
      python: {
        initialCode: "print(\"10 + 5\")",
        quickChips: ["10 + 5"],
        initialEnv: {},
        exportNames: [],
        solution: "print(10 + 5)",
        hint1: "\"10 + 5\" の前後にある「\"」を2つ消してみてください。",
        hint2: "print(10 + 5) にすると、15 と計算して表示されます！",
        terms: [
          { token: "10 + 5", meaning: "\" \" をつけない数字どうしの足し算は「数値計算」になり 15 になる" },
          { token: "\"10 + 5\"", meaning: "\" \" をつけると計算されず、文字の並びとしてそのまま出てしまう" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.logs[0] === "10 + 5") {
          return { pass: false, logs: res.logs, msg: "まだ文字「10 + 5」のままです！\" \" を外して計算させてみよう。", screenText: "10 + 5" };
        }
        if (res.logs[0] !== "15") {
          return { pass: false, logs: res.logs, msg: `「${res.logs[0] || "なし"}」が出力されました。10 + 5 の答え 15 が表示されるようにしよう！`, screenText: res.logs[0] || "---" };
        }
        if (/15/.test(code) && !/\+/.test(code)) {
          return { pass: false, logs: res.logs, msg: "15 と直書きせず、10 + 5 の足し算で計算させてみよう！", screenText: "USE +" };
        }
        return { pass: true, logs: res.logs, msg: "正解！『\"\" で囲むと文字・囲まないと数値の計算』という超重要なルールを突破した！", screenText: "15 OK" };
      },
      crossLangNote: "数値として計算したいときは \" \" をつけない。JS・Python 共通の大事なルールです！"
    },

    {
      id: "lv1_4",
      level: 1,
      stepNum: 4,
      roomTitle: "Lv.1-4：順番に2つの合図を送ろう",
      stageLabel: "Lv.1 - Step 4",
      skillTag: "上から順番に動く（順次実行）",
      inputType: "blocks",
      sceneType: "door_keypad",
      story: "Lv.1の出口ドアは「1番目に READY、2番目に GO」の順番で表示しないと開かない。コンピュータは上の行から順番に命令をこなしていくぞ。",
      mission: "1行目に \"READY\"、2行目に \"GO\" が表示されるよう、ブロックを正しい順番に並べて扉を開こう！",
      hotspots: [
        {
          id: "orderLamp",
          x: 245, y: 66, w: 100, h: 86,
          icon: "🚦",
          label: "順番ランプ",
          memo: "1番目に \"READY\"、2番目に \"GO\"",
          text: "ランプ表示：『順序チェック：① READY → ② GO の順に送信せよ』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "② \"GO\" を表示する", code: "console.log(\"GO\");" },
          { label: "① \"READY\" を表示する", code: "console.log(\"READY\");" }
        ],
        quickChips: ["console.log(\"READY\");", "console.log(\"GO\");"],
        initialEnv: {},
        exportNames: [],
        solution: "console.log(\"READY\");\nconsole.log(\"GO\");",
        hint1: "プログラムは上の行から順番に実行されます。",
        hint2: "① READY のブロック → ② GO のブロック の順番に並べよう！",
        terms: [
          { token: "順次実行", meaning: "プログラムは「上の行から下の行へ」1行ずつ順番に動く仕組み" },
          { token: "console.log(...)", meaning: "2行書くと、書いた順番に2回画面へ表示される" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "② \"GO\" を表示する", code: "print(\"GO\")" },
          { label: "① \"READY\" を表示する", code: "print(\"READY\")" }
        ],
        quickChips: ["print(\"READY\")", "print(\"GO\")"],
        initialEnv: {},
        exportNames: [],
        solution: "print(\"READY\")\nprint(\"GO\")",
        hint1: "プログラムは上の行から順番に実行されます。",
        hint2: "① READY のブロック → ② GO のブロック の順番に並べよう！",
        terms: [
          { token: "順次実行", meaning: "プログラムは「上の行から下の行へ」1行ずつ順番に動く仕組み" },
          { token: "print(...)", meaning: "2行書くと、書いた順番に2回画面へ表示される" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.logs.length < 2) {
          return { pass: false, logs: res.logs, msg: "まだ2つ表示されていません。READY と GO の両方のブロックを並べよう！", screenText: `${res.logs.length}/2` };
        }
        if (res.logs[0] !== "READY" || res.logs[1] !== "GO") {
          return { pass: false, logs: res.logs, msg: `順番が「${res.logs[0]} → ${res.logs[1]}」になっています！READY が先、GO が後になるように並べよう。`, screenText: "ORDER!" };
        }
        return { pass: true, logs: res.logs, msg: "Lv.1 クリア！「表示」と「文字/数値」「上から順」を身につけて次の部屋（Lv.2）へ進んだ！", screenText: "LV1 CLEAR" };
      },
      crossLangNote: "複数の命令は上から1行ずつ順番に実行されます（これをプログラミングの「順次処理」といいます）。"
    },

    // ==================== Lv.2：変数と計算（4ステージ） ====================
    {
      id: "lv2_1",
      level: 2,
      stepNum: 1,
      roomTitle: "Lv.2-1：数字を入れる「箱」を作ろう",
      stageLabel: "Lv.2 - Step 1",
      skillTag: "変数（値に名前をつける）",
      inputType: "blocks",
      sceneType: "door_keypad",
      story: "Lv.2のロッカールームに入った。壁には「数字の 7 をそのまま書くのではなく、key という名前の『箱（変数）』に入れておけ」と指示がある。",
      mission: "部屋で見つけた数字 7 を、変数 key に保存する1行を組み立てよう。",
      hotspots: [
        {
          id: "locker7",
          x: 68, y: 88, w: 94, h: 74,
          icon: "🔑",
          label: "7番ロッカー",
          memo: "key に 7 を入れる",
          text: "ロッカーのメモ：『パスワードは数字の 7。変数 key に代入（=）して待機せよ。』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 変数 key という箱に 7 を入れる", code: "let key = 7;" },
          { label: "📦 ダミー：key に 10 を入れる", code: "let key = 10;" }
        ],
        quickChips: ["let key = 7;"],
        initialEnv: {},
        exportNames: ["key"],
        solution: "let key = 7;",
        hint1: "プログラミングの「=」は『等しい』ではなく『右の値を左の箱に入れる』という意味です。",
        hint2: "「let key = 7;」のブロックを選んで実行してみよう！",
        terms: [
          { token: "let", meaning: "JavaScriptで「新しい箱（変数）を作る」ときの宣言" },
          { token: "=", meaning: "「右の値を左の箱に入れる（代入）」という意味" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 変数 key という箱に 7 を入れる", code: "key = 7" },
          { label: "📦 ダミー：key に 10 を入れる", code: "key = 10" }
        ],
        quickChips: ["key = 7"],
        initialEnv: {},
        exportNames: ["key"],
        solution: "key = 7",
        hint1: "プログラミングの「=」は『等しい』ではなく『右の値を左の箱に入れる』という意味です。",
        hint2: "「key = 7」のブロックを選んで実行してみよう！",
        terms: [
          { token: "key = 7", meaning: "Pythonでは let を書かずに「変数名 = 値」で箱を作って入れられる" },
          { token: "=", meaning: "「右の値を左の箱に入れる（代入）」という意味" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["key"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.vars.key !== 7) {
          return { pass: false, logs: res.logs, msg: `変数 key の中身が ${engine.formatValue(res.vars.key)} です。7 を入れてみよう！`, screenText: String(res.vars.key ?? "---") };
        }
        return { pass: true, logs: res.logs, msg: "箱「key」に 7 が入りました！変数（名前つきの箱）の使い方を覚えた！", screenText: "key = 7" };
      },
      crossLangNote: "JSは最初に箱を作るとき「let 箱名 = 値;」、Pythonは「箱名 = 値」と書きます。"
    },

    {
      id: "lv2_2",
      level: 2,
      stepNum: 2,
      roomTitle: "Lv.2-2：箱の中身を入れ替えよう",
      stageLabel: "Lv.2 - Step 2",
      skillTag: "変数の上書き更新",
      inputType: "hybrid",
      sceneType: "badge_reader",
      story: "次の端末では power という箱に最初 10 が入っている。でもロック解除には 30 が必要だ！最初の行は消さずに、次の行で power の中身を新しく上書きしてみよう。",
      mission: "2行目を追加して、変数 power の中身を 30 に書き換えよう（注意：JSでは2回目は let を書きません）。",
      hotspots: [
        {
          id: "meter",
          x: 266, y: 92, w: 100, h: 80,
          icon: "🔋",
          label: "パワーゲージ",
          memo: "目標パワー：30（最初10が入っている）",
          text: "『現在パワー 10 → 30 に設定し直せば解除可能！』"
        }
      ],
      js: {
        initialCode: "let power = 10;\n// この下の行で power に 30 を入れ直そう\n",
        quickChips: ["power = 30;"],
        initialEnv: {},
        exportNames: ["power"],
        solution: "let power = 10;\npower = 30;",
        hint1: "2回目に中身を入れ替えるときは let をつけずに「power = 新しい数字;」と書きます。",
        hint2: "2行目に「power = 30;」と書くと、10 が消えて 30 に変わります！",
        terms: [
          { token: "power = 30;", meaning: "すでに作った変数に let なしで「=」すると中身を新しく書き換えられる" }
        ]
      },
      python: {
        initialCode: "power = 10\n# この下の行で power に 30 を入れ直そう\n",
        quickChips: ["power = 30"],
        initialEnv: {},
        exportNames: ["power"],
        solution: "power = 10\npower = 30",
        hint1: "Pythonもそのまま次の行に「power = 30」と書くだけです。",
        hint2: "2行目に「power = 30」を書くと、中身が 10 から 30 に上書きされます！",
        terms: [
          { token: "power = 30", meaning: "同じ変数名にもう一度「=」すると、古い値が消えて新しい値に上書きされる" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["power"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.vars.power !== 30) {
          return { pass: false, logs: res.logs, msg: `power が ${engine.formatValue(res.vars.power)} のままです。次の行で power = 30 にしてみよう！`, screenText: `${res.vars.power}` };
        }
        return { pass: true, logs: res.logs, msg: "パワーが 10 から 30 へ上書きされた！『変数の中身はあとから変えられる』を体験クリア！", screenText: "30W OK" };
      },
      crossLangNote: "変数の中身を入れ替えるときは、JS でも Python でも「箱名 = 新しい値」と書きます。"
    },

    {
      id: "lv2_3",
      level: 2,
      stepNum: 3,
      roomTitle: "Lv.2-3：2つの箱を足し算する",
      stageLabel: "Lv.2 - Step 3",
      skillTag: "変数どうしの計算",
      inputType: "blocks",
      sceneType: "door_keypad",
      story: "扉の前に左右2つの配電盤がある。左の箱 a に 25、右の箱 b に 17 を入れて、2つの箱を足した結果を doorKey という新しい箱に入れよう。",
      mission: "部屋の手がかり（25 と 17）を変数 a と b に入れ、a + b の答えを doorKey にセットしよう。",
      hotspots: [
        {
          id: "boxL",
          x: 62, y: 80, w: 90, h: 72,
          icon: "🔌",
          label: "左パネル",
          memo: "a = 25",
          text: "左パネルの数値：『a = 25』"
        },
        {
          id: "boxR",
          x: 274, y: 112, w: 90, h: 72,
          icon: "🔋",
          label: "右パネル",
          memo: "b = 17",
          text: "右パネルの数値：『b = 17。doorKey = a + b で開く！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 a に 25 を入れる", code: "let a = 25;" },
          { label: "📦 b に 17 を入れる", code: "let b = 17;" },
          { label: "➕ a + b を doorKey に入れる", code: "let doorKey = a + b;" }
        ],
        quickChips: ["let a = 25;", "let b = 17;", "let doorKey = a + b;"],
        initialEnv: {},
        exportNames: ["a", "b", "doorKey"],
        solution: "let a = 25;\nlet b = 17;\nlet doorKey = a + b;",
        hint1: "数字の 42 を直接書くのではなく、まず a と b の2つの箱を作ってから足し算します。",
        hint2: "a = 25 → b = 17 → doorKey = a + b の3つを順番に並べよう。",
        terms: [
          { token: "a + b", meaning: "変数名を書くと「箱の中身」が取り出されて足し算される" },
          { token: "let doorKey = ...", meaning: "計算した結果をさらに別の箱（doorKey）に保存できる" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 a に 25 を入れる", code: "a = 25" },
          { label: "📦 b に 17 を入れる", code: "b = 17" },
          { label: "➕ a + b を doorKey に入れる", code: "doorKey = a + b" }
        ],
        quickChips: ["a = 25", "b = 17", "doorKey = a + b"],
        initialEnv: {},
        exportNames: ["a", "b", "doorKey"],
        solution: "a = 25\nb = 17\ndoorKey = a + b",
        hint1: "数字の 42 を直接書くのではなく、まず a と b の2つの箱を作ってから足し算します。",
        hint2: "a = 25 → b = 17 → doorKey = a + b の3つを順番に並べよう。",
        terms: [
          { token: "a + b", meaning: "変数名を書くと「箱の中身」が取り出されて足し算される" },
          { token: "doorKey = ...", meaning: "計算した結果をさらに別の変数（doorKey）に保存できる" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["a", "b", "doorKey"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.vars.a !== 25 || res.vars.b !== 17 || res.vars.doorKey !== 42) {
          return { pass: false, logs: res.logs, msg: `a=${res.vars.a}, b=${res.vars.b}, doorKey=${res.vars.doorKey} です（25 + 17 = 42 になるようにしよう）。`, screenText: String(res.vars.doorKey ?? "---") };
        }
        return { pass: true, logs: res.logs, msg: "変数どうしの足し算で 42 を計算！箱に入れた値を使って計算する仕組みをマスター！", screenText: "OPEN 42" };
      },
      crossLangNote: "変数名を使って a + b のように書くと、中身が変わっても同じ計算式で答えを出せます。"
    },

    {
      id: "lv2_4",
      level: 2,
      stepNum: 4,
      roomTitle: "Lv.2-4：文字を数字に変える修理",
      stageLabel: "Lv.2 - Step 4",
      skillTag: "型変換バグの修理",
      inputType: "hybrid",
      sceneType: "badge_reader",
      story: "Lv.2最後のドア！カードリーダーの cardA に文字の \"28\"、cardB に数値の 14 が入っている。Lv.1で学んだとおり、文字と数字はそのまま足せないぞ！",
      mission: "文字の cardA を数値に変換してから cardB と足して、total を数値の 42 に直そう。",
      hotspots: [
        {
          id: "manual",
          x: 64, y: 120, w: 96, h: 70,
          icon: "📘",
          label: "修理マニュアル",
          memo: "文字→数値：JSは Number(cardA) / Pythonは int(cardA)",
          text: "『文字を数字に変える方法：JavaScript は Number(値)、Python は int(値) を使うこと。』"
        }
      ],
      js: {
        initialCode: "// cardA は \"28\"（文字）、cardB は 14（数値）です\nlet total = cardA + cardB;",
        quickChips: ["Number(cardA)", " + cardB"],
        initialEnv: { cardA: "28", cardB: 14 },
        exportNames: ["total"],
        solution: "let total = Number(cardA) + cardB;",
        hint1: "JSで \"28\" + 14 をすると、文字が合体して \"2814\" になってしまいます。",
        hint2: "cardA を「Number(cardA)」に書き換えてみよう！",
        terms: [
          { token: "Number(値)", meaning: "文字データ（\"28\"）を、計算できる数値（28）に変換する関数" },
          { token: "文字列の連結", meaning: "JSでは \"28\" + 14 のように片方が文字だと \"2814\" と文字がつながってしまう" }
        ]
      },
      python: {
        initialCode: "# cardA は \"28\"（文字）、cardB は 14（数値）です\ntotal = cardA + cardB",
        quickChips: ["int(cardA)", " + cardB"],
        initialEnv: { cardA: "28", cardB: 14 },
        exportNames: ["total"],
        solution: "total = int(cardA) + cardB",
        hint1: "Pythonでは文字 \"28\" と数値 14 を足すとエラーになります。",
        hint2: "cardA を「int(cardA)」に書き換えてみよう！",
        terms: [
          { token: "int(値)", meaning: "文字データ（\"28\"）を整数（28）に変換する組み込み関数（integer＝整数）" },
          { token: "str(値)", meaning: "逆に、数値を文字に変換したいときに使う関数" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, { cardA: "28", cardB: 14 }, ["total"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.vars.total === "2814") {
          return { pass: false, logs: res.logs, msg: "文字列の \"2814\" になってしまいました！cardA を数値に変換してから足そう。", screenText: "2814" };
        }
        if (res.vars.total !== 42) {
          return { pass: false, logs: res.logs, msg: `total が ${engine.formatValue(res.vars.total)} です。数値の 42 に直そう！`, screenText: String(res.vars.total ?? "---") };
        }
        return { pass: true, logs: res.logs, msg: "Lv.2 クリア！変数の扱いと型変換のコツをつかんで次のフロア（Lv.3）へ！", screenText: "LV2 CLEAR" };
      },
      crossLangNote: "文字を整数・数値に変えるときは JS「Number(...)」、Python「int(...)」を使います。"
    },

    // ==================== Lv.3：条件分岐 if（4ステージ） ====================
    {
      id: "lv3_1",
      level: 3,
      stepNum: 1,
      roomTitle: "Lv.3-1：「もし熱ければ」冷やす",
      stageLabel: "Lv.3 - Step 1",
      skillTag: "基本の if（条件が1つのとき）",
      inputType: "blocks",
      sceneType: "laser_hall",
      story: "Lv.3は高熱のボイラー室。温度 temp が 80 より高いときだけ、冷却装置 cool に true/True（ON）を入れたい。まずは「もし〜なら」だけのシンプルな形を作ろう。",
      mission: "temp > 80 のときだけ cool を ON（true / True）にするブロックを組み立てよう。",
      hotspots: [
        {
          id: "thermo",
          x: 72, y: 82, w: 94, h: 74,
          icon: "🌡️",
          label: "温度計パネル",
          memo: "条件：temp > 80 のとき cool = true/True",
          text: "警告表示：『温度 temp が 80 を超えたら（temp > 80）冷却 cool を ON にせよ。』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 最初は cool = false (OFF)", code: "let cool = false;" },
          { label: "🔀 もし temp > 80 なら {", code: "if (temp > 80) {" },
          { label: "❄️ cool を true (ON) にする", code: "  cool = true;" },
          { label: "✅ }", code: "}" }
        ],
        quickChips: ["if (temp > 80) {", "cool = true;", "}"],
        initialEnv: { temp: 92 },
        exportNames: ["cool"],
        solution: "let cool = false;\nif (temp > 80) {\n  cool = true;\n}",
        hint1: "最初に cool = false を準備してから、「if (temp > 80) {」で条件をチェックします。",
        hint2: "let cool = false; → if (temp > 80) { → cool = true; → } の順に並べよう！",
        terms: [
          { token: "if (条件) { ... }", meaning: "「もし条件が合っていたら、{ } の中だけ実行する」という命令" },
          { token: ">", meaning: "左が右「より大きい」かを調べる比較記号" },
          { token: "true / false", meaning: "ON/OFF や はい/いいえ を表す真偽値（しんぎち）" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 最初は cool = False (OFF)", code: "cool = False" },
          { label: "🔀 もし temp > 80 なら :", code: "if temp > 80:" },
          { label: "❄️ (字下げ) cool = True (ON)", code: "    cool = True" }
        ],
        quickChips: ["if temp > 80:", "    cool = True"],
        initialEnv: { temp: 92 },
        exportNames: ["cool"],
        solution: "cool = False\nif temp > 80:\n    cool = True",
        hint1: "if temp > 80: の次の行はスペース4つで字下げします。",
        hint2: "cool = False → if temp > 80: → (字下げ) cool = True の順に並べよう！",
        terms: [
          { token: "if 条件:", meaning: "「もし条件が合っていたら、字下げされた行を実行する」という命令（最後に「:」必須）" },
          { token: "字下げ（インデント）", meaning: "if: の中身であることを表すスペース4つ分の段差" },
          { token: "True / False", meaning: "Pythonで ON/OFF を表す真偽値（先頭が大文字）" }
        ]
      },
      validate(engine, lang, code) {
        const hot = engine.run(lang, code, { temp: 92 }, ["cool"]);
        if (!hot.ok) return { pass: false, logs: hot.logs, msg: hot.error, screenText: "ERR" };
        const cold = engine.run(lang, code, { temp: 50 }, ["cool"]);
        if (!cold.ok) return { pass: false, logs: cold.logs, msg: cold.error, screenText: "ERR" };
        if (hot.vars.cool !== true) {
          return { pass: false, logs: hot.logs, msg: "temp = 92（熱い！）のに cool が ON(true/True) になっていません。", screenText: "HOT!" };
        }
        if (cold.vars.cool !== false) {
          return { pass: false, logs: cold.logs, msg: "temp = 50（安全）のときまで cool が ON になっています！if文の中に cool = true を入れよう。", screenText: "ALWAYS ON" };
        }
        return { pass: true, logs: hot.logs, msg: "熱いときだけ冷却装置が起動した！「条件が合うときだけ実行する」if の基本をクリア！", screenText: "COOLED" };
      },
      crossLangNote: "ON/OFF（真偽値）は JS が小文字「true / false」、Python は先頭が大文字「True / False」です。"
    },

    {
      id: "lv3_2",
      level: 3,
      stepNum: 2,
      roomTitle: "Lv.3-2：「同じかどうか」を比べる罠",
      stageLabel: "Lv.3 - Step 2",
      skillTag: "比較の「== / ===」と代入の「=」",
      inputType: "hybrid",
      sceneType: "dual_switch",
      story: "認証ゲートが故障して、どんな番号を入れても素通りしてしまう！コードを見ると、比べるための「== / ===」ではなく、箱に入れる「=」になっていた！",
      mission: "if文の中の「=」を、同じか比べる演算子（JSは ===、Pythonは ==）に直そう。",
      hotspots: [
        {
          id: "eqNote",
          x: 68, y: 92, w: 100, h: 74,
          icon: "⚖️",
          label: "イコール注意書き",
          memo: "代入は =、同じか比べるのは JS: === / Python: ==",
          text: "『= が1つだと値を書き換えてしまう！同じかどうか比べるには JS なら ===、Python なら == を使え！』"
        }
      ],
      js: {
        initialCode: "// pin が 777 と「同じなら」ok を true にしたいのに…\nlet ok = false;\nif (pin = 777) {\n  ok = true;\n}",
        quickChips: ["===", "pin === 777"],
        initialEnv: { pin: 111 },
        exportNames: ["ok"],
        solution: "let ok = false;\nif (pin === 777) {\n  ok = true;\n}",
        hint1: "if (pin = 777) だと、pin の中に 777 を代入してしまい、毎回 true 扱いになってしまいます。",
        hint2: "「=」を「===」（または ==）に直して「if (pin === 777)」にしよう！",
        terms: [
          { token: "===", meaning: "左と右が「同じ値か」を比べる記号（厳密等価）" },
          { token: "=", meaning: "比べる記号ではなく「代入（右を左に入れる）」の記号" }
        ]
      },
      python: {
        initialCode: "# pin が 777 と「同じなら」ok を True にしたいのに…\nok = False\nif pin = 777:\n    ok = True",
        quickChips: ["==", "pin == 777"],
        initialEnv: { pin: 111 },
        exportNames: ["ok"],
        solution: "ok = False\nif pin == 777:\n    ok = True",
        hint1: "Pythonでは if文の中に代入「=」を書くと文法エラーになります。",
        hint2: "「=」を「==」2つに直して「if pin == 777:」にしよう！",
        terms: [
          { token: "==", meaning: "左と右が「同じ値か」を比べる記号（イコール2つ）" },
          { token: "=", meaning: "比べる記号ではなく「代入（右を左に入れる）」の記号" }
        ]
      },
      validate(engine, lang, code) {
        const right = engine.run(lang, code, { pin: 777 }, ["ok"]);
        if (!right.ok) return { pass: false, logs: right.logs, msg: right.error, screenText: "ERR" };
        const wrong = engine.run(lang, code, { pin: 111 }, ["ok"]);
        if (!wrong.ok) return { pass: false, logs: wrong.logs, msg: wrong.error, screenText: "ERR" };
        if (right.vars.ok !== true || wrong.vars.ok !== false) {
          return { pass: false, logs: right.logs, msg: "pin=777 のときだけ true、111 のときは false になるよう「比べるイコール」に直そう！", screenText: "LEAK!" };
        }
        return { pass: true, logs: [], msg: "見破った！『入れる =』と『比べる == / ===』の違いを完全に理解した！", screenText: "PIN OK" };
      },
      crossLangNote: "初心者が一番ハマりやすいポイント！代入は「=」1個、同じか比べるのは JS「===」、Python「==」です。"
    },

    {
      id: "lv3_3",
      level: 3,
      stepNum: 3,
      roomTitle: "Lv.3-3：そうでなければ（if / else）",
      stageLabel: "Lv.3 - Step 3",
      skillTag: "2択の分かれ道 if / else",
      inputType: "blocks",
      sceneType: "laser_hall",
      story: "レーザー通路の前だ。距離 distance が 10 未満なら action を \"STOP\"、そうでなければ \"GO\" と切り替える2択のプログラムを組もう。",
      mission: "distance < 10 のときは \"STOP\"、そうでないときは \"GO\" がセットされるように並べよう。",
      hotspots: [
        {
          id: "sensor",
          x: 78, y: 82, w: 94, h: 74,
          icon: "📡",
          label: "距離マニュアル",
          memo: "distance < 10 なら \"STOP\"、else なら \"GO\"",
          text: "『10より近ければ STOP、10以上なら GO。else は「そうでなければ」を表す！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 変数 action を準備", code: "let action = \"\";" },
          { label: "🔀 もし distance < 10 なら {", code: "if (distance < 10) {" },
          { label: "🛑 action = \"STOP\";", code: "  action = \"STOP\";" },
          { label: "🔁 } そうでなければ {", code: "} else {" },
          { label: "🏃 action = \"GO\";", code: "  action = \"GO\";" },
          { label: "✅ }", code: "}" }
        ],
        quickChips: ["if (distance < 10) {", "} else {"],
        initialEnv: { distance: 6 },
        exportNames: ["action"],
        solution: "let action = \"\";\nif (distance < 10) {\n  action = \"STOP\";\n} else {\n  action = \"GO\";\n}",
        hint1: "if の条件に当てはまらなかったときに実行されるのが else です。",
        hint2: "action = \"\" → if (distance < 10) { → STOP → } else { → GO → } の順に並べよう。",
        terms: [
          { token: "else { ... }", meaning: "if の条件に当てはまらなかったとき（「そうでなければ」）に実行する命令" },
          { token: "<", meaning: "左が右「より小さい（未満）」かを比べる比較記号" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 変数 action を準備", code: "action = \"\"" },
          { label: "🔀 もし distance < 10 なら :", code: "if distance < 10:" },
          { label: "🛑 (字下げ) action = \"STOP\"", code: "    action = \"STOP\"" },
          { label: "🔁 そうでなければ else:", code: "else:" },
          { label: "🏃 (字下げ) action = \"GO\"", code: "    action = \"GO\"" }
        ],
        quickChips: ["if distance < 10:", "else:"],
        initialEnv: { distance: 6 },
        exportNames: ["action"],
        solution: "action = \"\"\nif distance < 10:\n    action = \"STOP\"\nelse:\n    action = \"GO\"",
        hint1: "else: の後にもコロン「:」と字下げ（スペース4つ）が必要です。",
        hint2: "action = \"\" → if distance < 10: → (字下げ) STOP → else: → (字下げ) GO の順に並べよう。",
        terms: [
          { token: "else:", meaning: "if の条件に当てはまらなかったとき（「そうでなければ」）に実行する命令" },
          { token: "<", meaning: "左が右「より小さい（未満）」かを比べる比較記号" }
        ]
      },
      validate(engine, lang, code) {
        const t1 = engine.run(lang, code, { distance: 6 }, ["action"]);
        if (!t1.ok) return { pass: false, logs: t1.logs, msg: t1.error, screenText: "ERR" };
        const t2 = engine.run(lang, code, { distance: 15 }, ["action"]);
        if (!t2.ok) return { pass: false, logs: t2.logs, msg: t2.error, screenText: "ERR" };
        if (t1.vars.action !== "STOP" || t2.vars.action !== "GO") {
          return { pass: false, logs: t1.logs, msg: `distance=6 では "${t1.vars.action}"、15 では "${t2.vars.action}" でした。近ければ STOP、遠ければ GO にしよう！`, screenText: "FAIL" };
        }
        return { pass: true, logs: t1.logs, msg: "レーザーを見事回避！2択の条件分岐 if / else を身につけた！", screenText: "SAFE PASS" };
      },
      crossLangNote: "「もしAなら〜、そうでなければ…」は両言語とも if と else を使います。"
    },

    {
      id: "lv3_4",
      level: 3,
      stepNum: 4,
      roomTitle: "Lv.3-4：「かつ（両方）」で2重ロック",
      stageLabel: "Lv.3 - Step 4",
      skillTag: "論理演算（&& / and）",
      inputType: "hybrid",
      sceneType: "dual_switch",
      story: "Lv.3出口の2重扉は「電源がON」かつ「認証レベルが3以上」の2つを同時に満たしたときだけ開くはず。今は「または（OR）」になっていて危険だ！",
      mission: "「または」の演算子を「かつ（両方満たす）」に書き換えて、正しく2重ロックをかけよう。",
      hotspots: [
        {
          id: "blueprint",
          x: 68, y: 92, w: 96, h: 74,
          icon: "📐",
          label: "2重ロック仕様",
          memo: "両方満たす「かつ」：JSは && / Pythonは and",
          text: "仕様：『powerOn が真、かつ level >= 3 のときだけ unlock を真にすること。』"
        }
      ],
      js: {
        initialCode: "let unlock = false;\nif (powerOn || level >= 3) {\n  unlock = true;\n}",
        quickChips: ["&&", "powerOn && level >= 3"],
        initialEnv: { powerOn: true, level: 3 },
        exportNames: ["unlock"],
        solution: "let unlock = false;\nif (powerOn && level >= 3) {\n  unlock = true;\n}",
        hint1: "「||」は『どちらか片方でOK』という意味です。",
        hint2: "JSで『A かつ B』を表す記号は「&&」です。|| を && に書き換えよう！",
        terms: [
          { token: "&&", meaning: "左の条件「かつ」右の条件（両方とも成り立つときだけ真になる）" },
          { token: "||", meaning: "左「または」右（どちらか片方が成り立てば真になる）" },
          { token: ">=", meaning: "左が右「以上（同じ値も含む）」かを比べる記号" }
        ]
      },
      python: {
        initialCode: "unlock = False\nif powerOn or level >= 3:\n    unlock = True",
        quickChips: ["and", "powerOn and level >= 3"],
        initialEnv: { powerOn: true, level: 3 },
        exportNames: ["unlock"],
        solution: "unlock = False\nif powerOn and level >= 3:\n    unlock = True",
        hint1: "「or」は『どちらか片方でOK』という意味です。",
        hint2: "Pythonで『A かつ B』は英単語の「and」です。or を and に書き換えよう！",
        terms: [
          { token: "and", meaning: "左の条件「かつ」右の条件（両方とも成り立つときだけ真になる）" },
          { token: "or", meaning: "左「または」右（どちらか片方が成り立てば真になる）" },
          { token: ">=", meaning: "左が右「以上（同じ値も含む）」かを比べる記号" }
        ]
      },
      validate(engine, lang, code) {
        const cases = [
          { env: { powerOn: true, level: 3 }, expect: true, name: "電源ON・Lv3" },
          { env: { powerOn: true, level: 1 }, expect: false, name: "電源ON・Lv1" },
          { env: { powerOn: false, level: 5 }, expect: false, name: "電源OFF・Lv5" }
        ];
        for (const c of cases) {
          const res = engine.run(lang, code, c.env, ["unlock"]);
          if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
          if (Boolean(res.vars.unlock) !== c.expect) {
            return { pass: false, logs: res.logs, msg: `テスト「${c.name}」で結果が ${res.vars.unlock} でした。「両方満たす」演算子に直そう！`, screenText: "ALARM!" };
          }
        }
        return { pass: true, logs: [], msg: "Lv.3 クリア！条件分岐を自在に操れるようになって Lv.4 へ進んだ！", screenText: "LV3 CLEAR" };
      },
      crossLangNote: "「かつ」は JS「&&」/ Python「and」、「または」は JS「||」/ Python「or」です。"
    },

    // ==================== Lv.4：リストと回数（4ステージ） ====================
    {
      id: "lv4_1",
      level: 4,
      stepNum: 1,
      roomTitle: "Lv.4-1：0番目から始まるデータ列",
      stageLabel: "Lv.4 - Step 1",
      skillTag: "配列・リストの0番目を取り出す",
      inputType: "blocks",
      sceneType: "panel_scanner",
      story: "Lv.4はデータをまとめて扱うエリア。端末に3つの番号が並んだリスト codes = [35, 82, 19] がある。先頭の「35」を取り出したいけれど、番号の最初は何番目だろう？",
      mission: "プログラミングの番号（インデックス）は「0番目」から始まる！codes の先頭「35」を取り出して pin に入れよう。",
      hotspots: [
        {
          id: "zeroMemo",
          x: 68, y: 84, w: 100, h: 74,
          icon: "0️⃣",
          label: "ロッカーの番号札",
          memo: "先頭は 0番目：codes[0] = 35",
          text: "『注意：コンピュータは数を 0 から数える！1番目＝codes[0]、2番目＝codes[1]、3番目＝codes[2]』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 0番目（先頭）を取り出す", code: "let pin = codes[0];" },
          { label: "📦 ダミー：1番目を取り出す", code: "let pin = codes[1];" }
        ],
        quickChips: ["let pin = codes[0];"],
        initialEnv: { codes: [35, 82, 19] },
        exportNames: ["pin"],
        solution: "let pin = codes[0];",
        hint1: "人間は「1番目」と呼びますが、プログラムでは「0番目」と呼びます。",
        hint2: "「let pin = codes[0];」を選ぶと、先頭の 35 が取り出せます！",
        terms: [
          { token: "[35, 82, 19]", meaning: "複数の値をまとめて順番に並べて入れる「配列（Array）」" },
          { token: "codes[0]", meaning: "配列の先頭（0番目）の値を取り出す書き方" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 0番目（先頭）を取り出す", code: "pin = codes[0]" },
          { label: "📦 ダミー：1番目を取り出す", code: "pin = codes[1]" }
        ],
        quickChips: ["pin = codes[0]"],
        initialEnv: { codes: [35, 82, 19] },
        exportNames: ["pin"],
        solution: "pin = codes[0]",
        hint1: "人間は「1番目」と呼びますが、プログラムでは「0番目」と呼びます。",
        hint2: "「pin = codes[0]」を選ぶと、先頭の 35 が取り出せます！",
        terms: [
          { token: "[35, 82, 19]", meaning: "複数の値をまとめて順番に並べて入れる「リスト（list）」" },
          { token: "codes[0]", meaning: "リストの先頭（0番目）の値を取り出す書き方" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, { codes: [35, 82, 19] }, ["pin"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.vars.pin === 82) {
          return { pass: false, logs: res.logs, msg: "82 は「1番目（人間の2番目）」です！先頭は「0番目」の codes[0] を使おう。", screenText: "82 (idx 1)" };
        }
        if (res.vars.pin !== 35) {
          return { pass: false, logs: res.logs, msg: `pin が ${engine.formatValue(res.vars.pin)} でした。codes[0] で先頭の 35 を取り出そう！`, screenText: "---" };
        }
        return { pass: true, logs: res.logs, msg: "先頭「35」をゲット！『プログラムは 0 から数える』という大切な常識を習得した！", screenText: "PIN 35" };
      },
      crossLangNote: "配列（JS）もリスト（Python）も、先頭が [0]、2番目が [1] という番号ルールは世界共通です。"
    },

    {
      id: "lv4_2",
      level: 4,
      stepNum: 2,
      roomTitle: "Lv.4-2：狙った場所どうしを足す",
      stageLabel: "Lv.4 - Step 2",
      skillTag: "複数の要素にアクセス",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "次の金庫はリスト codes = [10, 25, 40, 15] のうち、「2番目の数字（25）」と「4番目の数字（15）」を足した合計 40 を求めている！",
      mission: "0始まりを意識して、2番目と4番目の要素を取り出して足し、total が 40 になるよう直そう。",
      hotspots: [
        {
          id: "idxChart",
          x: 68, y: 84, w: 102, h: 74,
          icon: "🗂️",
          label: "番号対応表",
          memo: "0→10, 1→25, 2→40, 3→15",
          text: "『codes = [10, 25, 40, 15] の番号は左から 0, 1, 2, 3。つまり2番目は [1]、4番目は [3] だ！』"
        }
      ],
      js: {
        initialCode: "// 25 と 15 を足して 40 にしよう\nlet total = codes[0] + codes[2];",
        quickChips: ["codes[1]", "codes[3]"],
        initialEnv: { codes: [10, 25, 40, 15] },
        exportNames: ["total"],
        solution: "let total = codes[1] + codes[3];",
        hint1: "今は [0](10) と [2](40) を足して 50 になっています。番号を1つずつ確認しましょう。",
        hint2: "25 は [1]、15 は [3] です。「let total = codes[1] + codes[3];」に直そう！",
        terms: [
          { token: "codes[1] / codes[3]", meaning: "左から 0, 1, 2, 3 と数えるため、2番目が [1]、4番目が [3] になる" }
        ]
      },
      python: {
        initialCode: "# 25 と 15 を足して 40 にしよう\ntotal = codes[0] + codes[2]",
        quickChips: ["codes[1]", "codes[3]"],
        initialEnv: { codes: [10, 25, 40, 15] },
        exportNames: ["total"],
        solution: "total = codes[1] + codes[3]",
        hint1: "今は [0](10) と [2](40) を足して 50 になっています。",
        hint2: "25 は [1]、15 は [3] です。「total = codes[1] + codes[3]」に直そう！",
        terms: [
          { token: "codes[1] / codes[3]", meaning: "左から 0, 1, 2, 3 と数えるため、2番目が [1]、4番目が [3] になる" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, { codes: [10, 25, 40, 15] }, ["total"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        if (res.vars.total !== 40) {
          return { pass: false, logs: res.logs, msg: `total が ${engine.formatValue(res.vars.total)} です。codes[1](25) と codes[3](15) を足して 40 にしよう！`, screenText: String(res.vars.total ?? "---") };
        }
        return { pass: true, logs: res.logs, msg: "正確に 25 + 15 = 40 を取り出せた！0始まりの感覚がばっちり身についてきた！", screenText: "40 OK" };
      },
      crossLangNote: "「N番目の要素」を取り出すときは [N - 1] になります（1番目→[0]、4番目→[3]）。"
    },

    {
      id: "lv4_3",
      level: 4,
      stepNum: 3,
      roomTitle: "Lv.4-3：リストの壊れた1マスを直す",
      stageLabel: "Lv.4 - Step 3",
      skillTag: "要素の書き換え",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "電力リスト slots = [10, 0, 30] の真ん中だけ「0」に壊れている！リストの2番目のマスを直接「20」に書き換えて修理しよう。",
      mission: "slots の真ん中（インデックス 1）に 20 を代入して、[10, 20, 30] に修理しよう。",
      hotspots: [
        {
          id: "slotBoard",
          x: 245, y: 82, w: 108, h: 80,
          icon: "🔧",
          label: "破損スロット",
          memo: "slots[1] = 20 で修理",
          text: "『スロット状態：[10, 0, 30]。壊れているのはインデックス 1。slots[1] = 20 で復旧！』"
        }
      ],
      js: {
        initialCode: "// slots = [10, 0, 30] の真ん中を 20 に書き換えよう\nslots[0] = 20;",
        quickChips: ["slots[1] = 20;"],
        initialEnv: { slots: [10, 0, 30] },
        exportNames: ["slots"],
        solution: "slots[1] = 20;",
        hint1: "今は slots[0]（先頭の10）を上書きしてしまっています。",
        hint2: "真ん中はインデックス 1 なので「slots[1] = 20;」に書き換えよう！",
        terms: [
          { token: "slots[1] = 20;", meaning: "配列の 1番目（2つ目のマス）の中身だけを 20 に書き換える代入" }
        ]
      },
      python: {
        initialCode: "# slots = [10, 0, 30] の真ん中を 20 に書き換えよう\nslots[0] = 20",
        quickChips: ["slots[1] = 20"],
        initialEnv: { slots: [10, 0, 30] },
        exportNames: ["slots"],
        solution: "slots[1] = 20",
        hint1: "今は slots[0]（先頭の10）を上書きしてしまっています。",
        hint2: "真ん中はインデックス 1 なので「slots[1] = 20」に書き換えよう！",
        terms: [
          { token: "slots[1] = 20", meaning: "リストの 1番目（2つ目のマス）の中身だけを 20 に書き換える代入" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, { slots: [10, 0, 30] }, ["slots"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        const s = res.vars.slots;
        if (!Array.isArray(s) || s[0] !== 10 || s[1] !== 20 || s[2] !== 30) {
          return { pass: false, logs: res.logs, msg: `現在の slots は ${engine.formatValue(s)} です。[10, 20, 30] になるよう直そう！`, screenText: "BROKEN" };
        }
        return { pass: true, logs: res.logs, msg: "電力スロット [10, 20, 30] 復旧！配列の好きな場所を書き換える技も習得した！", screenText: "FIXED!" };
      },
      crossLangNote: "リストの中の1か所だけを書き換える書き方「リスト[番号] = 新しい値」は両言語でまったく同じです。"
    },

    {
      id: "lv4_4",
      level: 4,
      stepNum: 4,
      roomTitle: "Lv.4-4：同じ合図を3回くり返す",
      stageLabel: "Lv.4 - Step 4",
      skillTag: "決まった回数のくり返し（for）",
      inputType: "blocks",
      sceneType: "conveyor_robot",
      story: "Lv.4の出口ベルは「3回連続で BEEP と鳴らす」と開く仕組み。同じ行を3回コピーする代わりに、プログラミングの「くり返し（forループ）」を初めて使ってみよう！",
      mission: "forループのブロックを並べて、\"BEEP\" をちょうど3回出力させよう。",
      hotspots: [
        {
          id: "bell",
          x: 268, y: 76, w: 96, h: 86,
          icon: "🔔",
          label: "3回鳴るベル",
          memo: "for で \"BEEP\" を 3回くり返す",
          text: "『BEEP を3回鳴らすと解除！range(3) や i < 3 は「3回くり返す」という意味だ。』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "🔁 3回くり返すループを始める {", code: "for (let i = 0; i < 3; i++) {" },
          { label: "🔔 画面に \"BEEP\" と出す", code: "  console.log(\"BEEP\");" },
          { label: "✅ ループを閉じる }", code: "}" }
        ],
        quickChips: ["for (let i = 0; i < 3; i++) {", "console.log(\"BEEP\");"],
        initialEnv: {},
        exportNames: [],
        solution: "for (let i = 0; i < 3; i++) {\n  console.log(\"BEEP\");\n}",
        hint1: "まず「3回くり返すループを始める {」を置き、その中に「\"BEEP\" と出す」を入れます。",
        hint2: "for (let i = 0; i < 3; i++) { → console.log(\"BEEP\"); → } の3つを順番に並べよう！",
        terms: [
          { token: "for (let i = 0; i < 3; i++)", meaning: "i を 0 から始めて 3未満の間（0, 1, 2 の3回）くり返すループ構文" },
          { token: "i++", meaning: "変数 i の値を 1 だけ増やす（i = i + 1 の省略形）" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "🔁 3回くり返すループを始める :", code: "for i in range(3):" },
          { label: "🔔 (字下げ) \"BEEP\" と出す", code: "    print(\"BEEP\")" }
        ],
        quickChips: ["for i in range(3):", "    print(\"BEEP\")"],
        initialEnv: {},
        exportNames: [],
        solution: "for i in range(3):\n    print(\"BEEP\")",
        hint1: "range(3) で「0, 1, 2」の3回くり返します。次の行は字下げを忘れずに！",
        hint2: "for i in range(3): → (字下げ) print(\"BEEP\") の2つを並べよう！",
        terms: [
          { token: "range(3)", meaning: "0, 1, 2 の3個の連続した数字を順番に作り出す組み込み関数" },
          { token: "for i in ...:", meaning: "「range(3) の中身を順番に i に入れながら、字下げされた行をくり返す」" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        const beeps = res.logs.filter(x => x === "BEEP").length;
        if (beeps !== 3 || res.logs.length !== 3) {
          return { pass: false, logs: res.logs, msg: `BEEP が ${beeps}回 鳴りました（3回ちょうど鳴らす必要があります）。ループの中身を確認しよう！`, screenText: `${beeps} / 3` };
        }
        return { pass: true, logs: res.logs, msg: "Lv.4 クリア！BEEP が3回響き渡り、ロボット工場（Lv.5）への扉が開いた！", screenText: "BEEP x3!" };
      },
      crossLangNote: "決まった回数くり返すなら、Python は「for i in range(回数):」がとても短くて読みやすいですね！"
    },

    // ==================== Lv.5：ループ応用（4ステージ） ====================
    {
      id: "lv5_1",
      level: 5,
      stepNum: 1,
      roomTitle: "Lv.5-1：リストを全部まとめて足す",
      stageLabel: "Lv.5 - Step 1",
      skillTag: "配列・リストの合計ループ",
      inputType: "blocks",
      sceneType: "conveyor_robot",
      story: "ロボット工場のコンベアに電池パック batteries = [10, 20, 15] が流れてきた。今度は条件なしで、リストに入っている電池を「すべて」足し合わせて充電しよう！",
      mission: "forループで batteries の中から1つずつ取り出して、charge（初期値0）に全部足そう（10 + 20 + 15 = 45）。",
      hotspots: [
        {
          id: "chargeGauge",
          x: 266, y: 92, w: 100, h: 82,
          icon: "⚡",
          label: "充電メーター",
          memo: "batteries のすべてを charge に足す（合計 45）",
          text: "『リストの中身を1個ずつ取り出して足す「for 〜 of」/「for 〜 in」を使えば、数が何個あっても自動で全部足せる！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 合計用 charge = 0 を作る", code: "let charge = 0;" },
          { label: "🔁 batteries から1つずつ b を取る", code: "for (let b of batteries) {" },
          { label: "➕ charge に b を足す（charge += b）", code: "  charge += b;" },
          { label: "✅ }", code: "}" }
        ],
        quickChips: ["let charge = 0;", "for (let b of batteries) {", "charge += b;"],
        initialEnv: { batteries: [10, 20, 15] },
        exportNames: ["charge"],
        solution: "let charge = 0;\nfor (let b of batteries) {\n  charge += b;\n}",
        hint1: "「charge += b」は「charge = charge + b（今の合計に b を足す）」の短い書き方です。",
        hint2: "charge = 0 → for (let b of batteries) { → charge += b; → } の順に並べよう。",
        terms: [
          { token: "for (let b of batteries)", meaning: "配列 batteries の中身を先頭から1個ずつ変数 b に取り出しながらくり返す" },
          { token: "charge += b", meaning: "今の charge に b を足して入れ直す（charge = charge + b と同じ意味）" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 合計用 charge = 0 を作る", code: "charge = 0" },
          { label: "🔁 batteries から1つずつ b を取る", code: "for b in batteries:" },
          { label: "➕ (字下げ) charge に b を足す", code: "    charge += b" }
        ],
        quickChips: ["charge = 0", "for b in batteries:", "    charge += b"],
        initialEnv: { batteries: [10, 20, 15] },
        exportNames: ["charge"],
        solution: "charge = 0\nfor b in batteries:\n    charge += b",
        hint1: "「charge += b」は「今の合計に b を足す」という便利な書き方です。",
        hint2: "charge = 0 → for b in batteries: → (字下げ) charge += b の順に並べよう。",
        terms: [
          { token: "for b in batteries:", meaning: "リスト batteries の中身を先頭から1個ずつ変数 b に取り出しながらくり返す" },
          { token: "charge += b", meaning: "今の charge に b を足して入れ直す（charge = charge + b と同じ意味）" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { batteries: [10, 20, 15] }, ["charge"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.charge !== 45) {
          return { pass: false, logs: r1.logs, msg: `charge が ${engine.formatValue(r1.vars.charge)} でした（10 + 20 + 15 = 45 のはず）。`, screenText: `${r1.vars.charge}W` };
        }
        const r2 = engine.run(lang, code, { batteries: [5, 8, 12] }, ["charge"]);
        if (!r2.ok || r2.vars.charge !== 25) {
          return { pass: false, logs: r2.logs, msg: "45と直接書かずに、batteries をループで足し合わせよう！", screenText: "FIX" };
        }
        return { pass: true, logs: r1.logs, msg: "全電池の合計 45W を一発で計算！リストの合計パターンをマスターした！", screenText: "45W OK" };
      },
      crossLangNote: "合計を求めるときの『変数 = 0 を準備 → forループで += する』は、プロも毎日使う鉄板パターンです。"
    },

    {
      id: "lv5_2",
      level: 5,
      stepNum: 2,
      roomTitle: "Lv.5-2：条件に合う個数を数える",
      stageLabel: "Lv.5 - Step 2",
      skillTag: "ループ＋if でカウント",
      inputType: "hybrid",
      sceneType: "conveyor_robot",
      story: "検査ラインにデータ scores = [80, 45, 90, 30, 75] が流れてきた。「60点以上の合格品が何個あるか」を自動で数えて count に記録しよう。",
      mission: "すでに書かれたループの「条件」を直して、60以上（s >= 60）の個数（3個）を count に数えよう。",
      hotspots: [
        {
          id: "counterMemo",
          x: 68, y: 92, w: 102, h: 74,
          icon: "🔢",
          label: "合格基準表",
          memo: "60以上 (s >= 60) なら count += 1（80, 90, 75 で3個）",
          text: "『合格ラインは 60点以上（s >= 60）。今は条件が s >= 100 になっていて 0個 と判定されているぞ！』"
        }
      ],
      js: {
        initialCode: "// 60以上 (s >= 60) の数だけを数えるように直そう\nlet count = 0;\nfor (let s of scores) {\n  if (s >= 100) {\n    count += 1;\n  }\n}",
        quickChips: ["s >= 60", "count += 1;"],
        initialEnv: { scores: [80, 45, 90, 30, 75] },
        exportNames: ["count"],
        solution: "let count = 0;\nfor (let s of scores) {\n  if (s >= 60) {\n    count += 1;\n  }\n}",
        hint1: "今は「if (s >= 100)」となっているため、1つも合格になっていません。",
        hint2: "「100」を「60」に書き換えるだけで、80, 90, 75 の3個が数えられます！",
        terms: [
          { token: "count += 1", meaning: "条件に合うたびに数を「1つ増やす」カウンターの定番表現" },
          { token: "for の中の if", meaning: "すべてのデータを1個ずつチェックして、合格品だけを拾い上げる組み合わせ" }
        ]
      },
      python: {
        initialCode: "# 60以上 (s >= 60) の数だけを数えるように直そう\ncount = 0\nfor s in scores:\n    if s >= 100:\n        count += 1",
        quickChips: ["s >= 60", "count += 1"],
        initialEnv: { scores: [80, 45, 90, 30, 75] },
        exportNames: ["count"],
        solution: "count = 0\nfor s in scores:\n    if s >= 60:\n        count += 1",
        hint1: "今は「if s >= 100:」となっているため、1つも合格になっていません。",
        hint2: "「100」を「60」に書き換えるだけで、80, 90, 75 の3個が数えられます！",
        terms: [
          { token: "count += 1", meaning: "条件に合うたびに数を「1つ増やす」カウンターの定番表現" },
          { token: "for の中の if", meaning: "すべてのデータを1個ずつチェックして、合格品だけを拾い上げる組み合わせ" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { scores: [80, 45, 90, 30, 75] }, ["count"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.count !== 3) {
          return { pass: false, logs: r1.logs, msg: `count が ${engine.formatValue(r1.vars.count)} でした（80, 90, 75 の3個になるはず）。条件 s >= 60 を確認しよう！`, screenText: `${r1.vars.count}個` };
        }
        const r2 = engine.run(lang, code, { scores: [60, 59, 61] }, ["count"]);
        if (!r2.ok || r2.vars.count !== 2) {
          return { pass: false, logs: r2.logs, msg: "60点ちょうども含まれる「60以上（>= 60）」になっているか確認しよう！", screenText: "BOUNDARY" };
        }
        return { pass: true, logs: r1.logs, msg: "合格品3個を正確にカウント！『ループの中で if を使って数える』ができるようになった！", screenText: "COUNT 3" };
      },
      crossLangNote: "個数を数えるときは「count += 1」（1増やす）、合計を求めるときは「total += 値」（中身を足す）です。"
    },

    {
      id: "lv5_3",
      level: 5,
      stepNum: 3,
      roomTitle: "Lv.5-3：良い電池だけを選んで充電",
      stageLabel: "Lv.5 - Step 3",
      skillTag: "条件つき合計（ループ × if）",
      inputType: "blocks",
      sceneType: "conveyor_robot",
      story: "次の大きなシャッターは 10以上の良品電池だけ（batteries = [12, 5, 30, 8, 25]）を合計して充電する必要がある。古い電池（5や8）はスキップしよう！",
      mission: "forループの中に if (b >= 10) を組み合わせて、良品電池の合計 67 を charge に集めよう。",
      hotspots: [
        {
          id: "filterMemo",
          x: 68, y: 100, w: 98, h: 74,
          icon: "🔋",
          label: "選別ルール",
          memo: "b >= 10 の電池だけ charge に足す（12+30+25 = 67）",
          text: "『Step1（合計）と Step2（ループの中に if）を合体させよう！12 + 30 + 25 = 67 で開く！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 合計用 charge = 0 を作る", code: "let charge = 0;" },
          { label: "🔁 batteries から b を1つずつ取る", code: "for (let b of batteries) {" },
          { label: "⚖️ もし b >= 10 なら {", code: "  if (b >= 10) {" },
          { label: "⚡ charge に b を足す", code: "    charge += b;" },
          { label: "✅ 閉じカッコ }", code: "  }\n}" }
        ],
        quickChips: ["let charge = 0;", "for (let b of batteries) {", "if (b >= 10) {", "charge += b;"],
        initialEnv: { batteries: [12, 5, 30, 8, 25] },
        exportNames: ["charge"],
        solution: "let charge = 0;\nfor (let b of batteries) {\n  if (b >= 10) {\n    charge += b;\n  }\n}",
        hint1: "Step1 の「charge += b」の前に「if (b >= 10) {」を入れるイメージです。",
        hint2: "charge = 0 → for → if (b >= 10) → charge += b → 閉じカッコ } の順に並べよう！",
        terms: [
          { token: "for × if × +=", meaning: "条件に合うデータだけを集計する「フィルタリング＋合計」の黄金パターン" },
          { token: "b >= 10", meaning: "取り出した電池 b が 10以上 のときだけ if の中へ進む" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 合計用 charge = 0 を作る", code: "charge = 0" },
          { label: "🔁 batteries から b を1つずつ取る", code: "for b in batteries:" },
          { label: "⚖️ (字下げ1) もし b >= 10 なら :", code: "    if b >= 10:" },
          { label: "⚡ (字下げ2) charge に b を足す", code: "        charge += b" }
        ],
        quickChips: ["charge = 0", "for b in batteries:", "    if b >= 10:", "        charge += b"],
        initialEnv: { batteries: [12, 5, 30, 8, 25] },
        exportNames: ["charge"],
        solution: "charge = 0\nfor b in batteries:\n    if b >= 10:\n        charge += b",
        hint1: "for の中に if を入れるので、charge += b はさらに深い字下げ（スペース8個）になります。",
        hint2: "charge = 0 → for → (字下げ1) if b >= 10: → (字下げ2) charge += b の順に並べよう！",
        terms: [
          { token: "for × if × +=", meaning: "条件に合うデータだけを集計する「フィルタリング＋合計」の黄金パターン" },
          { token: "2段階の字下げ", meaning: "for の中（4つ）＋ さらに if の中（8つ）と段差を深くして所属を表す" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { batteries: [12, 5, 30, 8, 25] }, ["charge"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.charge !== 67) {
          return { pass: false, logs: r1.logs, msg: `charge が ${engine.formatValue(r1.vars.charge)} です（12+30+25 = 67 になるはず）。if が正しく入っているか見直そう！`, screenText: `${r1.vars.charge}W` };
        }
        const r2 = engine.run(lang, code, { batteries: [20, 4, 15] }, ["charge"]);
        if (!r2.ok || r2.vars.charge !== 35) {
          return { pass: false, logs: r2.logs, msg: "別の電池リストでも動くよう、ループとifで計算しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "良品電池 67W のみ抽出チャージ完了！フィルタリング処理ができるようになった！", screenText: "67W FULL!" };
      },
      crossLangNote: "「データ一覧から条件に合うものだけ選んで計算する」のは、AIやアプリ開発でも一番よく使う技術です。"
    },

    {
      id: "lv5_4",
      level: 5,
      stepNum: 4,
      roomTitle: "Lv.5-4：最後の1枚が抜けるバグ",
      stageLabel: "Lv.5 - Step 4",
      skillTag: "添字ループと「1回足りない」バグ修正",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "5連パネル panels = [4, 7, 2, 9, 8] の合計 30 をスキャンしたいのに、最後の「8」だけ反応しない！番号つきループの範囲に「- 1」が余分に混ざっているようだ。",
      mission: "番号つきループから余計な「- 1」を消して、5枚すべて（合計 30）がスキャンされるように直そう。",
      hotspots: [
        {
          id: "lenNote",
          x: 68, y: 84, w: 108, h: 78,
          icon: "📶",
          label: "パネル表示",
          memo: "5個の配列は 0〜4 番目。length - 1 だと 0〜3 で止まる！",
          text: "『長さ 5 の配列に対して「< 5」や「range(5)」にすると 0,1,2,3,4 の5回きっちり回る！- 1 は不要！』"
        }
      ],
      js: {
        initialCode: "// 最後の panels[4] (= 8) まで全部足せるよう直そう\nlet total = 0;\nfor (let i = 0; i < panels.length - 1; i++) {\n  total += panels[i];\n}",
        quickChips: ["panels.length", "i < panels.length"],
        initialEnv: { panels: [4, 7, 2, 9, 8] },
        exportNames: ["total"],
        solution: "let total = 0;\nfor (let i = 0; i < panels.length; i++) {\n  total += panels[i];\n}",
        hint1: "panels.length は 5 です。今 i < 5 - 1 なので、4（つまり0,1,2,3）で終わっています。",
        hint2: "「- 1」を消して「for (let i = 0; i < panels.length; i++)」に直してみよう！",
        terms: [
          { token: "panels.length", meaning: "配列 panels に何個のデータが入っているか（長さ＝5）を調べるプロパティ" },
          { token: "i < panels.length", meaning: "0 から 長さ未満（0, 1, 2, 3, 4）までちょうど全要素にアクセスする条件" }
        ]
      },
      python: {
        initialCode: "# 最後の panels[4] (= 8) まで全部足せるよう直そう\ntotal = 0\nfor i in range(len(panels) - 1):\n    total += panels[i]",
        quickChips: ["range(len(panels))", "len(panels)"],
        initialEnv: { panels: [4, 7, 2, 9, 8] },
        exportNames: ["total"],
        solution: "total = 0\nfor i in range(len(panels)):\n    total += panels[i]",
        hint1: "range(5) は 0, 1, 2, 3, 4 の5個を作ります。今は len(panels) - 1 なので 3 で止まっています。",
        hint2: "「- 1」を消して「for i in range(len(panels)):」に直してみよう！",
        terms: [
          { token: "len(panels)", meaning: "リスト panels に何個のデータが入っているか（長さ＝5）を返す組み込み関数" },
          { token: "range(len(panels))", meaning: "0 から 長さ未満（0, 1, 2, 3, 4）までのインデックス番号を自動で作る" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { panels: [4, 7, 2, 9, 8] }, ["total"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.total === 22) {
          return { pass: false, logs: r1.logs, msg: "まだ 22（4枚分）です！「- 1」を消して5枚目の 8 も足されるようにしよう！", screenText: "4/5 (22)" };
        }
        if (r1.vars.total !== 30) {
          return { pass: false, logs: r1.logs, msg: `total が ${engine.formatValue(r1.vars.total)} です（30 になるはず）。`, screenText: String(r1.vars.total) };
        }
        const r2 = engine.run(lang, code, { panels: [1, 2, 3, 4] }, ["total"]);
        if (!r2.ok || r2.vars.total !== 10) {
          return { pass: false, logs: r2.logs, msg: "length / len を使って、配列の長さに応じて回るようにしよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.5 クリア！5枚すべて（total = 30）が光り、最終エリア（Lv.6）の扉が開いた！", screenText: "LV5 CLEAR" };
      },
      crossLangNote: "配列の長さは JS「配列.length」、Python「len(リスト)」。「1つズレるバグ」に気づけるのは大きな成長です！"
    },

    // ==================== Lv.6：関数と脱出（4ステージ） ====================
    {
      id: "lv6_1",
      level: 6,
      stepNum: 1,
      roomTitle: "Lv.6-1：受け取った数を2倍にする機械",
      stageLabel: "Lv.6 - Step 1",
      skillTag: "はじめての関数（return）",
      inputType: "hybrid",
      sceneType: "cipher_machine",
      story: "最終エリアに入った！ここには「数を入れると決まった計算をして返してくれる道具（＝関数）」を作る装置がある。まずは「受け取った数 x を 2倍にして返す」だけの道具を作ろう。",
      mission: "関数 doubleNum(x) の中身を書き換えて、x * 2 を返す（return）ようにしよう。",
      hotspots: [
        {
          id: "fnMemo",
          x: 68, y: 82, w: 100, h: 74,
          icon: "⚙️",
          label: "関数ミニガイド",
          memo: "return x * 2 で計算結果を返せる",
          text: "『関数は自動販売機！入れた材料 (x) を加工して、return で結果をポンと外へ返してくれる！』"
        }
      ],
      js: {
        initialCode: "// x を 2倍にして返そう\nfunction doubleNum(x) {\n  return x;\n}",
        quickChips: ["return x * 2;", "* 2"],
        initialEnv: {},
        exportNames: ["doubleNum"],
        solution: "function doubleNum(x) {\n  return x * 2;\n}",
        hint1: "今は「return x;」と、受け取った数字をそのまま返しています。",
        hint2: "「return x * 2;」に書き換えて実行してみよう（かけ算は「*」です）！",
        terms: [
          { token: "function 名前(x)", meaning: "「x を受け取って決まった処理をする道具（関数）」を新しく作る宣言" },
          { token: "return ...", meaning: "関数の中で計算した答えを「はいどうぞ」と呼び出し元へ返す命令" },
          { token: "*", meaning: "プログラミングでかけ算（×）を表す記号（アスタリスク）" }
        ]
      },
      python: {
        initialCode: "# x を 2倍にして返そう\ndef doubleNum(x):\n    return x",
        quickChips: ["    return x * 2", "* 2"],
        initialEnv: {},
        exportNames: ["doubleNum"],
        solution: "def doubleNum(x):\n    return x * 2",
        hint1: "今は「return x」と、受け取った数字をそのまま返しています。",
        hint2: "「    return x * 2」に書き換えて実行してみよう（かけ算は「*」です）！",
        terms: [
          { token: "def 名前(x):", meaning: "「x を受け取って決まった処理をする道具（関数）」を定義する宣言（define）" },
          { token: "return ...", meaning: "関数の中で計算した答えを呼び出し元へ返す命令" },
          { token: "*", meaning: "プログラミングでかけ算（×）を表す記号（アスタリスク）" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["doubleNum"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        const fn = res.vars.doubleNum;
        if (typeof fn !== "function") {
          return { pass: false, logs: res.logs, msg: "関数 doubleNum が見つかりません。関数名は変えずに残そう！", screenText: "NO FN" };
        }
        if (fn(5) !== 10 || fn(12) !== 24) {
          return { pass: false, logs: res.logs, msg: `doubleNum(5) の結果が ${engine.formatValue(fn(5))} でした（10 になるはず）。return x * 2 にしよう！`, screenText: `${fn(5)}` };
        }
        return { pass: true, logs: res.logs, msg: "自動販売機「doubleNum」が完成！関数が「値を受け取って返す道具」だと実感できた！", screenText: "x2 OK!" };
      },
      crossLangNote: "関数を作るときは JS「function 名前(引数)」、Python「def 名前(引数):」。結果を返す「return」は共通です。"
    },

    {
      id: "lv6_2",
      level: 6,
      stepNum: 2,
      roomTitle: "Lv.6-2：3つの鍵をまとめて暗号解読",
      stageLabel: "Lv.6 - Step 2",
      skillTag: "関数の応用と再利用",
      inputType: "hybrid",
      sceneType: "cipher_machine",
      story: "3つの鍵穴 [5, 10, 18] を一気に開ける暗号機だ！同じ式を3回書く代わりに、1つの関数 decode(x) に「2倍して 7 を足す」ルールを登録して動かそう。",
      mission: "関数 decode(x) が「x * 2 + 7」を返すように完成させて、3つの鍵 [17, 27, 43] を開けよう。",
      hotspots: [
        {
          id: "cipherNote",
          x: 68, y: 80, w: 100, h: 74,
          icon: "🔐",
          label: "暗号計算式",
          memo: "decode(x) は x * 2 + 7 を return する",
          text: "『解読式：x を 2倍して 7 を足す（x * 2 + 7）。例：5 → 17、10 → 27、18 → 43』"
        }
      ],
      js: {
        initialCode: "// x を2倍して7を足した値を return で返そう\nfunction decode(x) {\n  return x;\n}",
        quickChips: ["return x * 2 + 7;", "* 2 + 7"],
        initialEnv: {},
        exportNames: ["decode"],
        solution: "function decode(x) {\n  return x * 2 + 7;\n}",
        hint1: "Step1 の「x * 2」に「+ 7」を付け足すだけです。",
        hint2: "return x * 2 + 7; に書き換えて実行しよう！",
        terms: [
          { token: "decode(x)", meaning: "1度関数を作っておけば、引数を 5, 10, 18 と変えて何度でも呼び出して使える" },
          { token: "return x * 2 + 7", meaning: "かけ算（*）が足し算（+）より先に計算されて結果が返る" }
        ]
      },
      python: {
        initialCode: "# x を2倍して7を足した値を return で返そう\ndef decode(x):\n    return x",
        quickChips: ["    return x * 2 + 7", "* 2 + 7"],
        initialEnv: {},
        exportNames: ["decode"],
        solution: "def decode(x):\n    return x * 2 + 7",
        hint1: "Step1 の「x * 2」に「+ 7」を付け足すだけです。",
        hint2: "    return x * 2 + 7 に書き換えて実行しよう！",
        terms: [
          { token: "decode(x)", meaning: "1度関数を定義しておけば、5, 10, 18 のように引数を変えて何度でも再利用できる" },
          { token: "return x * 2 + 7", meaning: "算数と同じく * が + より先に計算されて結果が返る" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["decode"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error, screenText: "ERR" };
        const fn = res.vars.decode;
        if (typeof fn !== "function") {
          return { pass: false, logs: res.logs, msg: "関数 decode が見つかりません。", screenText: "NO FN" };
        }
        const ins = [5, 10, 18];
        const exps = [17, 27, 43];
        for (let i = 0; i < ins.length; i++) {
          const out = fn(ins[i]);
          if (out !== exps[i]) {
            return { pass: false, logs: res.logs, msg: `decode(${ins[i]}) が ${engine.formatValue(out)} でした（正解は ${exps[i]}）。x * 2 + 7 にしよう！`, screenText: `${out}` };
          }
        }
        return { pass: true, logs: res.logs, msg: "3つの鍵 [17, 27, 43] を1つの関数で一括解除！関数の便利さを体験できた！", screenText: "17-27-43" };
      },
      crossLangNote: "1つ関数を作っておけば、引数を変えて何度でも使い回せます。"
    },

    {
      id: "lv6_3",
      level: 6,
      stepNum: 3,
      roomTitle: "Lv.6-3：名前ラベル付きデータから取り出す",
      stageLabel: "Lv.6 - Step 3",
      skillTag: "オブジェクト／辞書の参照",
      inputType: "hybrid",
      sceneType: "vault_json",
      story: "次の認証装置にはユーザー情報 card = { name: \"Aoi\", level: 5, pin: 904 } が入っている。番号 [0] ではなく、「\"level\" や \"pin\" という名前ラベル」を使ってデータを取り出してみよう！",
      mission: "card の level が 5 以上なら、passPin に card の中の pin（904）を入れよう。",
      hotspots: [
        {
          id: "dictMemo",
          x: 68, y: 92, w: 108, h: 78,
          icon: "🪪",
          label: "データ構造メモ",
          memo: "JSは card.level / card.pin、Pythonは card[\"level\"] / card[\"pin\"]",
          text: "『名前で取り出すデータ（オブジェクト／辞書）：JSは ドット「card.pin」、Pythonは 角カッコ「card[\"pin\"]」で取り出す！』"
        }
      ],
      js: {
        initialCode: "// card.level と card.pin を使って認証を通そう\nlet passPin = 0;\nif (card.level >= 5) {\n  passPin = 0;\n}",
        quickChips: ["card.pin", "passPin = card.pin;"],
        initialEnv: { card: { name: "Aoi", level: 5, pin: 904 } },
        exportNames: ["passPin"],
        solution: "let passPin = 0;\nif (card.level >= 5) {\n  passPin = card.pin;\n}",
        hint1: "if (card.level >= 5) は合っています！その下の「passPin = 0;」の 0 を書き換えましょう。",
        hint2: "「passPin = card.pin;」にすると、card の中の pin（904）が取り出せます！",
        terms: [
          { token: "{ key: value }", meaning: "番号ではなく「名前ラベル（キー）」をつけて値をまとめるオブジェクト" },
          { token: "card.pin", meaning: "ドット「.」を使って、オブジェクト card の中の pin を取り出す書き方" }
        ]
      },
      python: {
        initialCode: "# card[\"level\"] と card[\"pin\"] を使って認証を通そう\npassPin = 0\nif card[\"level\"] >= 5:\n    passPin = 0",
        quickChips: ["card[\"pin\"]", "    passPin = card[\"pin\"]"],
        initialEnv: { card: { name: "Aoi", level: 5, pin: 904 } },
        exportNames: ["passPin"],
        solution: "passPin = 0\nif card[\"level\"] >= 5:\n    passPin = card[\"pin\"]",
        hint1: "if card[\"level\"] >= 5: は合っています！その下の「passPin = 0」の 0 を書き換えましょう。",
        hint2: "「    passPin = card[\"pin\"]」にすると、904 が取り出せます！",
        terms: [
          { token: "{\"key\": value}", meaning: "番号ではなく「名前ラベル（キー）」をつけて値をまとめる辞書（dict）" },
          { token: "card[\"pin\"]", meaning: "角カッコとキー名を使って、辞書 card の中の pin を取り出す書き方" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { card: { name: "Aoi", level: 5, pin: 904 } }, ["passPin"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.passPin !== 904) {
          return { pass: false, logs: r1.logs, msg: `passPin が ${engine.formatValue(r1.vars.passPin)} です（904 になるはず）。card から pin を取り出そう！`, screenText: "DENIED" };
        }
        const r2 = engine.run(lang, code, { card: { name: "Ren", level: 2, pin: 123 } }, ["passPin"]);
        if (!r2.ok || r2.vars.passPin !== 0) {
          return { pass: false, logs: r2.logs, msg: "level が 2 のときは passPin が 0 のままになるよう条件を確認しよう！", screenText: "LEAK" };
        }
        return { pass: true, logs: r1.logs, msg: "ラベル名から「904」を取り出して認証突破！いよいよ最後の脱出ハッチだ！", screenText: "PIN 904" };
      },
      crossLangNote: "名前ラベルで値を取り出す方法：JS は「変数.ラベル名」、Python は「変数[\"ラベル名\"]」です。"
    },

    {
      id: "lv6_4",
      level: 6,
      stepNum: 4,
      roomTitle: "Lv.6-4 FINAL：自分の手で脱出しよう！",
      stageLabel: "Lv.6 - Step 4 FINAL",
      skillTag: "総合チャレンジ（脱出ハッチ）",
      inputType: "free",
      sceneType: "final_hatch",
      story: "ついに地上への最終ハッチ！これまで学んだ「変数・if分岐・&&/and・ループ・% 2 による偶数判定」を全部使って、最後の解除コード finalCode を自力で完成させよう！",
      mission: "配列 signals = [14, 21, 9, 32, 18, 7] から「15以上」かつ「偶数（% 2 が 0）」だけを足し、最後に offset (10) を加えて finalCode を計算しよう（32 + 18 + 10 = 60）！",
      hotspots: [
        {
          id: "finalSpec",
          x: 64, y: 80, w: 112, h: 80,
          icon: "🗝️",
          label: "最終解除ルール",
          memo: "s >= 15 かつ s % 2 == 0 を足し、ループの外で + offset（答え60）",
          text: "『① finalCode = 0 ② signals を for で1個ずつ s に取り出す ③ s >= 15 かつ 偶数 なら足す ④ 最後に offset を足す！』"
        },
        {
          id: "hatchDoor",
          x: 256, y: 66, w: 118, h: 120,
          icon: "🚪",
          label: "地上へのハッチ",
          memo: "",
          text: "あと少しで地上だ！補助キーやヒントも活用しながら落ち着いて組み立ててみよう！"
        }
      ],
      js: {
        initialCode: "// ここまで学んだ力を使えば書ける！\nlet finalCode = 0;\n// 1. signals を for (let s of signals) で回そう\n// 2. if (s >= 15 && s % 2 === 0) なら finalCode += s;\n// 3. 最後に finalCode += offset;\n",
        quickChips: [
          "for (let s of signals) {\n  ",
          "if (s >= 15 && s % 2 === 0) {\n    ",
          "finalCode += s;\n",
          "finalCode += offset;"
        ],
        initialEnv: { signals: [14, 21, 9, 32, 18, 7], offset: 10 },
        exportNames: ["finalCode"],
        solution: "let finalCode = 0;\nfor (let s of signals) {\n  if (s >= 15 && s % 2 === 0) {\n    finalCode += s;\n  }\n}\nfinalCode += offset;",
        hint1: "偶数の判定は「2で割った余り(%)が0」つまり「s % 2 === 0」です。補助キーボタンも押して入力できます！",
        hint2: "for の中で「if (s >= 15 && s % 2 === 0) { finalCode += s; }」を書き、ループの外（最後）で「finalCode += offset;」を足します。",
        terms: [
          { token: "s % 2 === 0", meaning: "「%」は割り算の余り。2で割った余りが 0 なら「偶数」と判定できる！" },
          { token: "for × if × &&", meaning: "ループ・条件・論理演算を組み合わせて思いどおりのデータを抽出する技術" }
        ]
      },
      python: {
        initialCode: "# ここまで学んだ力を使えば書ける！\nfinalCode = 0\n# 1. signals を for s in signals: で回そう\n# 2. if s >= 15 and s % 2 == 0: なら finalCode += s\n# 3. 最後に左端に戻して finalCode += offset\n",
        quickChips: [
          "for s in signals:\n    ",
          "if s >= 15 and s % 2 == 0:\n        ",
          "finalCode += s\n",
          "finalCode += offset"
        ],
        initialEnv: { signals: [14, 21, 9, 32, 18, 7], offset: 10 },
        exportNames: ["finalCode"],
        solution: "finalCode = 0\nfor s in signals:\n    if s >= 15 and s % 2 == 0:\n        finalCode += s\nfinalCode += offset",
        hint1: "偶数は「s % 2 == 0」で表します。for の下は4字下げ、if の中は8字下げです。",
        hint2: "ループの中で finalCode += s を実行し、最後の「finalCode += offset」は左端（字下げなし）に書きます！",
        terms: [
          { token: "s % 2 == 0", meaning: "「%」は割り算の余り。2で割った余りが 0 なら「偶数」と判定できる！" },
          { token: "ループの外の字下げ", meaning: "最後に1回だけ足したい finalCode += offset は、インデントを外して左端に書く" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { signals: [14, 21, 9, 32, 18, 7], offset: 10 }, ["finalCode"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.finalCode !== 60) {
          return {
            pass: false,
            logs: r1.logs,
            msg: `finalCode が ${engine.formatValue(r1.vars.finalCode)} でした（32 + 18 + 10 = 60 のはず）。15以上かつ偶数、最後の + offset を見直そう！`,
            screenText: String(r1.vars.finalCode)
          };
        }
        const r2 = engine.run(lang, code, { signals: [16, 20, 11, 25], offset: 5 }, ["finalCode"]);
        if (!r2.ok || r2.vars.finalCode !== 41) {
          return { pass: false, logs: r2.logs, msg: "数字を直書きせず、for・if・offset を使って計算しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "FINAL CODE 60 認証完了！重厚なハッチが開き、朝の光の中へ脱出成功！！", screenText: "ESCAPED!" };
      },
      crossLangNote: "お疲れ様でした！ゼロから始めて、変数・型・条件・論理・リスト・ループ・関数・辞書まで一通りすべて自分の手で書けるようになりました！"
    },

    // ==================== Lv.7：while反復と定番アルゴリズム（4ステージ） ====================
    {
      id: "lv7_1",
      level: 7,
      stepNum: 1,
      roomTitle: "Lv.7-1：満タンになるまで充電（while）",
      stageLabel: "Lv.7 - Step 1",
      skillTag: "条件くり返し while",
      inputType: "blocks",
      sceneType: "conveyor_robot",
      story: "地上に出たと思ったら、実はそこは情報Ⅰの「地下研究エリア」だった！非常用バッテリー energy は今 10。目標の 50 以上になるまで、回数を決めずに「50未満のあいだ充電し続ける」プログラムを組もう。",
      mission: "while を使って「energy が 50 未満（energy < 50）のあいだ energy に 15 を足し続ける」ブロックを組み立てよう（トレース表で変化を見てみよう！）。",
      hotspots: [
        {
          id: "whileSpec",
          x: 68, y: 88, w: 102, h: 74,
          icon: "🔋",
          label: "充電仕様書",
          memo: "energy < 50 のあいだ energy += 15（10→25→40→55）",
          text: "『回数が決まっていないときは while を使う！「energy < 50 の間はずっと +15 する」と 55 になった瞬間に自動で止まる！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "🔁 energy < 50 のあいだくり返す {", code: "while (energy < 50) {" },
          { label: "⚡ energy に 15 を足す", code: "  energy += 15;" },
          { label: "✅ }", code: "}" }
        ],
        quickChips: ["while (energy < 50) {", "energy += 15;"],
        initialEnv: { energy: 10 },
        exportNames: ["energy"],
        solution: "while (energy < 50) {\n  energy += 15;\n}",
        hint1: "最初に用意された energy (10) が 50 未満の間だけ、中で +15 をくり返します。",
        hint2: "while (energy < 50) { → energy += 15; → } の3つを並べて実行しよう！実行後「👣 トレース」もおすすめ！",
        terms: [
          { token: "while (条件) { ... }", meaning: "回数が決まっていなくても「条件が成り立っているあいだずっと」くり返す命令" },
          { token: "無限ループに注意", meaning: "中で energy が増えないと条件がずっと真のまま止まらなくなる" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "🔁 energy < 50 のあいだくり返す :", code: "while energy < 50:" },
          { label: "⚡ (字下げ) energy に 15 を足す", code: "    energy += 15" }
        ],
        quickChips: ["while energy < 50:", "    energy += 15"],
        initialEnv: { energy: 10 },
        exportNames: ["energy"],
        solution: "while energy < 50:\n    energy += 15",
        hint1: "while の最後にもコロン「:」をつけ、次の行をスペース4つで字下げします。",
        hint2: "while energy < 50: → (字下げ) energy += 15 を並べて実行しよう！",
        terms: [
          { token: "while 条件:", meaning: "回数が決まっていなくても「条件が成り立っているあいだずっと」くり返す命令" },
          { token: "終了条件", meaning: "energy が 55 になった瞬間に energy < 50 が False になり、ループを抜け出す" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { energy: 10 }, ["energy"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.energy !== 55) {
          return { pass: false, logs: r1.logs, msg: `energy が ${engine.formatValue(r1.vars.energy)} でした（10→25→40→55 のはず）。条件と加算を確認しよう！`, screenText: `${r1.vars.energy}W` };
        }
        const r2 = engine.run(lang, code, { energy: 40 }, ["energy"]);
        if (!r2.ok || r2.vars.energy !== 55) {
          return { pass: false, logs: r2.logs, msg: "別の初期値（40）でも 55 になるよう while ループを使おう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "10→25→40→55 で自動停止！回数が決まっていないくり返し「while」をマスターした！", screenText: "55W OK" };
      },
      crossLangNote: "回数が決まっているなら for、条件を満たすまで続けるなら while を使い分けます（情報Ⅰの重要ポイント）。"
    },

    {
      id: "lv7_2",
      level: 7,
      stepNum: 2,
      roomTitle: "Lv.7-2：いちばん高い温度（最大値）を探す",
      stageLabel: "Lv.7 - Step 2",
      skillTag: "最大値アルゴリズム",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "5つの冷却機から温度データ temps = [24, 38, 19, 45, 31] が届いた。この中からいちばん高い温度 maxVal（45）を見つけ出そう！",
      mission: "仮の最大値 maxVal = temps[0] からスタートし、もっと大きい値 t が見つかるたびに maxVal を入れ替える最大値アルゴリズムを完成させよう。",
      hotspots: [
        {
          id: "maxMemo",
          x: 68, y: 84, w: 108, h: 78,
          icon: "🏆",
          label: "チャンピオン方式メモ",
          memo: "maxVal = temps[0] を仮の1位にして、t > maxVal なら交代！",
          text: "『最大値の探し方：まず先頭 temps[0] を仮のチャンピオン maxVal にして、順番に戦わせて勝ったら (t > maxVal) 交代させる！』"
        }
      ],
      js: {
        initialCode: "// 仮の最大値 maxVal を temps[0] にして、大きい値が見つかったら更新しよう\nlet maxVal = temps[0];\nfor (let t of temps) {\n  if (t > maxVal) {\n    maxVal = temps[0];\n  }\n}",
        quickChips: ["maxVal = t;", "t > maxVal"],
        initialEnv: { temps: [24, 38, 19, 45, 31] },
        exportNames: ["maxVal"],
        solution: "let maxVal = temps[0];\nfor (let t of temps) {\n  if (t > maxVal) {\n    maxVal = t;\n  }\n}",
        hint1: "今は勝ったときに「maxVal = temps[0];」と最初の値に戻してしまっています！",
        hint2: "「maxVal = t;」に書き換えて、より大きい t でチャンピオンを交代させよう！",
        terms: [
          { token: "maxVal = temps[0]", meaning: "最大値は「0」ではなく、必ず配列の先頭（実在する値）で初期化する（マイナスの値対策）" },
          { token: "if (t > maxVal)", meaning: "今の暫定チャンピオンより大きい値 t が出たときだけ maxVal を更新する" }
        ]
      },
      python: {
        initialCode: "# 仮の最大値 maxVal を temps[0] にして、大きい値が見つかったら更新しよう\nmaxVal = temps[0]\nfor t in temps:\n    if t > maxVal:\n        maxVal = temps[0]",
        quickChips: ["maxVal = t", "t > maxVal"],
        initialEnv: { temps: [24, 38, 19, 45, 31] },
        exportNames: ["maxVal"],
        solution: "maxVal = temps[0]\nfor t in temps:\n    if t > maxVal:\n        maxVal = t",
        hint1: "今は勝ったときに「maxVal = temps[0]」と先頭の値に戻してしまっています！",
        hint2: "「        maxVal = t」に書き換えて、より大きい t でチャンピオンを交代させよう！",
        terms: [
          { token: "maxVal = temps[0]", meaning: "仮の最大値は「0」ではなく必ず先頭要素で初期化する（全データが負の数のときも正しく動く）" },
          { token: "if t > maxVal:", meaning: "今の暫定1位より大きい値 t が出たら maxVal を塗り替える" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { temps: [24, 38, 19, 45, 31] }, ["maxVal"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.maxVal !== 45) {
          return { pass: false, logs: r1.logs, msg: `maxVal が ${engine.formatValue(r1.vars.maxVal)} です（45 になるはず）。更新行を確認しよう！`, screenText: `${r1.vars.maxVal}` };
        }
        const r2 = engine.run(lang, code, { temps: [-10, -3, -20] }, ["maxVal"]);
        if (!r2.ok || r2.vars.maxVal !== -3) {
          return { pass: false, logs: r2.logs, msg: "マイナスの温度 [-10, -3, -20] でも最大値 -3 が出せるよう、temps[0] スタートを守ろう！", screenText: "NEG ERR" };
        }
        return { pass: true, logs: r1.logs, msg: "最高温度 45 を発見！情報Ⅰ定番の「最大値探索アルゴリズム」をマスターした！", screenText: "MAX 45" };
      },
      crossLangNote: "仮のチャンピオンを temps[0] にするのは「もし全データがマイナスだったら 0 が勝ってしまう」バグを防ぐ重要な知恵です。"
    },

    {
      id: "lv7_3",
      level: 7,
      stepNum: 3,
      roomTitle: "Lv.7-3：最小値と平均値を同時に求める",
      stageLabel: "Lv.7 - Step 3",
      skillTag: "最小値・平均の算出",
      inputType: "hybrid",
      sceneType: "badge_reader",
      story: "電力ログ logs = [18, 12, 24, 6] を分析しよう。いちばん小さい値 minVal（6）と、全員の平均 avgVal（15）の2つを計算して認証を通過しよう。",
      mission: "最小値を探す条件の向き（<）と、平均を求める「合計 ÷ 個数」を完成させよう。",
      hotspots: [
        {
          id: "statMemo",
          x: 68, y: 86, w: 108, h: 78,
          icon: "📊",
          label: "統計計算シート",
          memo: "最小値は x < minVal で更新、平均は sum / 要素数",
          text: "『最小値は「今の1番小さい値より小さい（x < minVal）」とき更新！平均は total ÷ 配列の長さ（.length / len）！』"
        }
      ],
      js: {
        initialCode: "// 最小値 minVal と 平均 avgVal を求めよう\nlet minVal = logs[0];\nlet total = 0;\nfor (let x of logs) {\n  total += x;\n  if (x > minVal) {\n    minVal = x;\n  }\n}\nlet avgVal = total;",
        quickChips: ["x < minVal", "total / logs.length"],
        initialEnv: { logs: [18, 12, 24, 6] },
        exportNames: ["minVal", "avgVal"],
        solution: "let minVal = logs[0];\nlet total = 0;\nfor (let x of logs) {\n  total += x;\n  if (x < minVal) {\n    minVal = x;\n  }\n}\nlet avgVal = total / logs.length;",
        hint1: "今「x > minVal」になっているため最大値になってしまっています。逆向きにしよう！",
        hint2: "① if (x < minVal) に直す ／ ② let avgVal = total / logs.length; に直す の2か所を修正しよう！",
        terms: [
          { token: "if (x < minVal)", meaning: "これまでの最小値より「小さい（<）」ときに更新すると最小値が残る" },
          { token: "total / logs.length", meaning: "合計を要素数（.length）で割ると平均値（avg）になる" }
        ]
      },
      python: {
        initialCode: "# 最小値 minVal と 平均 avgVal を求めよう\nminVal = logs[0]\ntotal = 0\nfor x in logs:\n    total += x\n    if x > minVal:\n        minVal = x\navgVal = total",
        quickChips: ["x < minVal", "total / len(logs)"],
        initialEnv: { logs: [18, 12, 24, 6] },
        exportNames: ["minVal", "avgVal"],
        solution: "minVal = logs[0]\ntotal = 0\nfor x in logs:\n    total += x\n    if x < minVal:\n        minVal = x\navgVal = total / len(logs)",
        hint1: "今「x > minVal」になっているため最大値になってしまっています。",
        hint2: "① if x < minVal: に直す ／ ② avgVal = total / len(logs) に直す の2か所を修正しよう！",
        terms: [
          { token: "if x < minVal:", meaning: "これまでの最小値より「小さい（<）」ときに更新すると最小値が求まる" },
          { token: "total / len(logs)", meaning: "合計を要素数 len(logs) で割ると平均値（avg）が求まる" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { logs: [18, 12, 24, 6] }, ["minVal", "avgVal"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.minVal !== 6) {
          return { pass: false, logs: r1.logs, msg: `minVal が ${engine.formatValue(r1.vars.minVal)} です（6 になるはず）。不等号の向きを確認しよう！`, screenText: `MIN:${r1.vars.minVal}` };
        }
        if (r1.vars.avgVal !== 15) {
          return { pass: false, logs: r1.logs, msg: `avgVal が ${engine.formatValue(r1.vars.avgVal)} です（合計60 ÷ 4個 = 15 のはず）。`, screenText: `AVG:${r1.vars.avgVal}` };
        }
        const r2 = engine.run(lang, code, { logs: [10, 30] }, ["minVal", "avgVal"]);
        if (!r2.ok || r2.vars.minVal !== 10 || r2.vars.avgVal !== 20) {
          return { pass: false, logs: r2.logs, msg: "別の配列でも動くように length / len を使って割り算しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "最小値 6 と平均値 15 を一発算出！データ分析の基本統計をクリア！", screenText: "MIN6 AVG15" };
      },
      crossLangNote: "1回の for ループの中で「合計」と「最小値（または最大値）」を同時に計算するととても効率的です。"
    },

    {
      id: "lv7_4",
      level: 7,
      stepNum: 4,
      roomTitle: "Lv.7-4：お釣りの硬貨枚数を最小に（貪欲法）",
      stageLabel: "Lv.7 - Step 4",
      skillTag: "お釣りアルゴリズム（整数除算と余り）",
      inputType: "hybrid",
      sceneType: "door_keypad",
      story: "地下売店の自動精算機にお釣り change = 370 円を返す命令を出そう。まず大きい「100円玉（c100）」をできるだけ多く使い、残りの金額（rest）を「10円玉（c10）」で返す情報Ⅰの定番アルゴリズムだ！",
      mission: "370円から100円玉の枚数 c100（3枚）と、残りの金額 rest（70円）を使った10円玉の枚数 c10（7枚）を計算しよう。",
      hotspots: [
        {
          id: "coinMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🪙",
          label: "硬貨計算メモ",
          memo: "商(切り捨て)と余り(%)：JSは Math.floor(a/b) / Pythonは a//b",
          text: "『370 ÷ 100 の商は 3（100円玉3枚）、余り 370 % 100 は 70（残り70円）。残りを10で割れば10円玉の枚数が出る！』"
        }
      ],
      js: {
        initialCode: "// change = 370 のとき c100=3, c10=7 になるよう直そう\nlet c100 = Math.floor(change / 100);\nlet rest = change % 100;\nlet c10 = 0;",
        quickChips: ["Math.floor(rest / 10)", "rest % 100"],
        initialEnv: { change: 370 },
        exportNames: ["c100", "rest", "c10"],
        solution: "let c100 = Math.floor(change / 100);\nlet rest = change % 100;\nlet c10 = Math.floor(rest / 10);",
        hint1: "c100 と rest はすでに正しく書けています！4行目の「c10 = 0」を書き換えましょう。",
        hint2: "「let c10 = Math.floor(rest / 10);」にすると、70 ÷ 10 の 7枚 が出ます！",
        terms: [
          { token: "Math.floor(x)", meaning: "小数点以下を切り捨てて整数にする関数（JSでは 370 / 100 が 3.7 になるため使う）" },
          { token: "change % 100", meaning: "100で割った「余り」を求める（お釣りの残り金額を取り出せる）" }
        ]
      },
      python: {
        initialCode: "# change = 370 のとき c100=3, c10=7 になるよう直そう\nc100 = change // 100\nrest = change % 100\nc10 = 0",
        quickChips: ["rest // 10"],
        initialEnv: { change: 370 },
        exportNames: ["c100", "rest", "c10"],
        solution: "c100 = change // 100\nrest = change % 100\nc10 = rest // 10",
        hint1: "Pythonの「//」は小数点以下を切り捨てる整数割り算です。4行目の「c10 = 0」を直しましょう。",
        hint2: "「c10 = rest // 10」にすると、70 // 10 = 7枚 が出ます！",
        terms: [
          { token: "//（整数除算）", meaning: "割り算の「商の整数部分」だけを求める演算子（例：370 // 100 → 3）" },
          { token: "%（剰余）", meaning: "割り算の「余り」を求める演算子（例：370 % 100 → 70）" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { change: 370 }, ["c100", "rest", "c10"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.c100 !== 3 || r1.vars.rest !== 70 || r1.vars.c10 !== 7) {
          return { pass: false, logs: r1.logs, msg: `c100=${r1.vars.c100}, rest=${r1.vars.rest}, c10=${r1.vars.c10} です（3枚, 残り70, 7枚になるはず）。`, screenText: "COIN ERR" };
        }
        const r2 = engine.run(lang, code, { change: 240 }, ["c100", "rest", "c10"]);
        if (!r2.ok || r2.vars.c100 !== 2 || r2.vars.c10 !== 4) {
          return { pass: false, logs: r2.logs, msg: "change = 240 でも c100=2, c10=4 になるよう式で計算しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.7 クリア！100円×3枚・10円×7枚を正確に計算し、探索・ソート区画（Lv.8）へ入った！", screenText: "LV7 CLEAR" };
      },
      crossLangNote: "大きい単位から順番に商(//)と余り(%)で決めていくやり方を「貪欲法（Greedy Algorithm）」と呼びます。"
    },

    // ==================== Lv.8：探索とソート（4ステージ） ====================
    {
      id: "lv8_1",
      level: 8,
      stepNum: 1,
      roomTitle: "Lv.8-1：端から順に探す「線形探索」",
      stageLabel: "Lv.8 - Step 1",
      skillTag: "線形探索（リニアサーチ）",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "棚のIDリスト ids = [104, 218, 309, 412, 520] の中から、目的の鍵 target = 309 が「何番目（インデックス）」にあるかを探し出したい。見つからないときは -1 のままにするルールだ。",
      mission: "先頭から1個ずつ調べるループを直し、ids[i] と target が一致したら foundIdx に番号 i を入れて break（探索終了）しよう！",
      hotspots: [
        {
          id: "linMemo",
          x: 68, y: 84, w: 108, h: 78,
          icon: "🔎",
          label: "探索手順メモ",
          memo: "ids[i] == target なら foundIdx = i にして break",
          text: "『線形探索：0番目から順にチェックし、見つかったら foundIdx = i を記録して break でループを抜ける！』"
        }
      ],
      js: {
        initialCode: "// 見つかったら foundIdx に番号 i を入れよう（今は 0 のままになっている）\nlet foundIdx = -1;\nfor (let i = 0; i < ids.length; i++) {\n  if (ids[i] === target) {\n    foundIdx = 0;\n    break;\n  }\n}",
        quickChips: ["foundIdx = i;", "break;"],
        initialEnv: { ids: [104, 218, 309, 412, 520], target: 309 },
        exportNames: ["foundIdx"],
        solution: "let foundIdx = -1;\nfor (let i = 0; i < ids.length; i++) {\n  if (ids[i] === target) {\n    foundIdx = i;\n    break;\n  }\n}",
        hint1: "今は見つかったときに「foundIdx = 0;」と固定の0を入れてしまっています。",
        hint2: "「foundIdx = i;」に書き換えると、309 の場所であるインデックス 2 が見つかります！",
        terms: [
          { token: "線形探索", meaning: "配列の先頭から順番に1つずつ目的の値を探す最も基本的な探索方法" },
          { token: "break", meaning: "目的が見つかった時点で、残りを探さずにループを途中で終了する命令" },
          { token: "初期値 -1", meaning: "「まだ見つかっていない」を表す合図として、配列の番号には存在しない -1 をよく使う" }
        ]
      },
      python: {
        initialCode: "# 見つかったら foundIdx に番号 i を入れよう（今は 0 のままになっている）\nfoundIdx = -1\nfor i in range(len(ids)):\n    if ids[i] == target:\n        foundIdx = 0\n        break",
        quickChips: ["foundIdx = i", "break"],
        initialEnv: { ids: [104, 218, 309, 412, 520], target: 309 },
        exportNames: ["foundIdx"],
        solution: "foundIdx = -1\nfor i in range(len(ids)):\n    if ids[i] == target:\n        foundIdx = i\n        break",
        hint1: "今は見つかったときに「foundIdx = 0」と固定の0を入れてしまっています。",
        hint2: "「        foundIdx = i」に書き換えると、インデックス 2 が見つかります！",
        terms: [
          { token: "線形探索", meaning: "リストの先頭から順番に1つずつ目的の値を探す基本的な探索方法" },
          { token: "break", meaning: "目的が見つかった瞬間に、残りを探さずループを途中で打ち切る命令" },
          { token: "初期値 -1", meaning: "「見つからない」状態を表す目印として、インデックスにはありえない -1 を入れておく" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { ids: [104, 218, 309, 412, 520], target: 309 }, ["foundIdx"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.foundIdx !== 2) {
          return { pass: false, logs: r1.logs, msg: `foundIdx が ${engine.formatValue(r1.vars.foundIdx)} です（309 は 2番目です）。foundIdx = i になっているか確認しよう！`, screenText: `IDX:${r1.vars.foundIdx}` };
        }
        const r2 = engine.run(lang, code, { ids: [104, 218, 309], target: 999 }, ["foundIdx"]);
        if (!r2.ok || r2.vars.foundIdx !== -1) {
          return { pass: false, logs: r2.logs, msg: "存在しない値（999）を探したときは -1 のままになるようにしよう！", screenText: "NOT -1" };
        }
        return { pass: true, logs: r1.logs, msg: "2番目（309）を発見！「線形探索（リニアサーチ）」と break の使い方を覚えた！", screenText: "FOUND [2]" };
      },
      crossLangNote: "データ数が N 個あるとき、線形探索は最悪 N 回チェックが必要です。次はもっと速い探索法を見てみましょう！"
    },

    {
      id: "lv8_2",
      level: 8,
      stepNum: 2,
      roomTitle: "Lv.8-2：半分ずつ絞る「二分探索」",
      stageLabel: "Lv.8 - Step 2",
      skillTag: "二分探索（バイナリサーチ）",
      inputType: "hybrid",
      sceneType: "vault_json",
      story: "並んだデータ nums = [10, 20, 30, 40, 50, 60, 70] から target = 60 を探そう！端から探す代わりに、真ん中 mid を見て「小さければ右半分へ、大きければ左半分へ」一気に絞り込む最強の技「二分探索」を修理しよう。",
      mission: "真ん中の値 nums[mid] が target より小さいときに、探索範囲の左端 low を mid + 1 へ動かして正しい場所（5番目）を見つけよう！（クリア後ぜひ「👣 トレース」で動きを見てみよう）",
      hotspots: [
        {
          id: "binMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "📖",
          label: "二分探索の極意",
          memo: "nums[mid] < target なら右半分を探すため low = mid + 1",
          text: "『昇順なら真ん中 mid を調べるだけ！真ん中が目標より小さければ左側はもう不要なので low = mid + 1 に進める！』"
        }
      ],
      js: {
        initialCode: "// 二分探索の else if 部分を直して、範囲が正しく狭まるようにしよう\nlet low = 0;\nlet high = nums.length - 1;\nlet found = -1;\nwhile (low <= high) {\n  let mid = Math.floor((low + high) / 2);\n  if (nums[mid] === target) {\n    found = mid;\n    break;\n  } else if (nums[mid] < target) {\n    high = mid - 1;\n  } else {\n    high = mid - 1;\n  }\n}",
        quickChips: ["low = mid + 1;", "high = mid - 1;"],
        initialEnv: { nums: [10, 20, 30, 40, 50, 60, 70], target: 60 },
        exportNames: ["found"],
        solution: "let low = 0;\nlet high = nums.length - 1;\nlet found = -1;\nwhile (low <= high) {\n  let mid = Math.floor((low + high) / 2);\n  if (nums[mid] === target) {\n    found = mid;\n    break;\n  } else if (nums[mid] < target) {\n    low = mid + 1;\n  } else {\n    high = mid - 1;\n  }\n}",
        hint1: "else if (nums[mid] < target) のとき、target は mid より「右側」にあります。",
        hint2: "11行目の「high = mid - 1;」を「low = mid + 1;」に直すと、範囲の左端が右へ動いて 60 が見つかります！",
        terms: [
          { token: "二分探索", meaning: "昇順に並んだデータから、毎回候補を「半分」に減らしながら超高速で探すアルゴリズム" },
          { token: "mid = Math.floor((low + high) / 2)", meaning: "探索範囲の「真ん中の番号」を計算する式" },
          { token: "low = mid + 1", meaning: "真ん中より大きい値を探すとき、左半分を捨てて右半分へ絞り込む動き" }
        ]
      },
      python: {
        initialCode: "# 二分探索の elif 部分を直して、範囲が正しく狭まるようにしよう\nlow = 0\nhigh = len(nums) - 1\nfound = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if nums[mid] == target:\n        found = mid\n        break\n    elif nums[mid] < target:\n        high = mid - 1\n    else:\n        high = mid - 1",
        quickChips: ["low = mid + 1", "high = mid - 1"],
        initialEnv: { nums: [10, 20, 30, 40, 50, 60, 70], target: 60 },
        exportNames: ["found"],
        solution: "low = 0\nhigh = len(nums) - 1\nfound = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if nums[mid] == target:\n        found = mid\n        break\n    elif nums[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1",
        hint1: "elif nums[mid] < target: のとき、target は mid より「右側（大きい方）」にあります。",
        hint2: "11行目の「high = mid - 1」を「low = mid + 1」に直すと、右半分へ絞り込めて 60 が見つかります！",
        terms: [
          { token: "二分探索", meaning: "昇順に並んだデータから、毎回候補を「半分」に削りながら超高速で探すアルゴリズム" },
          { token: "mid = (low + high) // 2", meaning: "探索範囲の「真ん中のインデックス」を整数で求める式" },
          { token: "low = mid + 1", meaning: "真ん中より右側（大きい側）に目的があるとき、探索範囲の左端を進める操作" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { nums: [10, 20, 30, 40, 50, 60, 70], target: 60 }, ["found"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.found !== 5) {
          return { pass: false, logs: r1.logs, msg: `found が ${engine.formatValue(r1.vars.found)} です（60 は 5番目です）。nums[mid] < target のときの更新を見直そう！`, screenText: `IDX:${r1.vars.found}` };
        }
        const r2 = engine.run(lang, code, { nums: [10, 20, 30, 40, 50, 60, 70], target: 20 }, ["found"]);
        if (!r2.ok || r2.vars.found !== 1) {
          return { pass: false, logs: r2.logs, msg: "左側にある 20（1番目）を探すテストも通るか確認しよう！", screenText: "LEFT ERR" };
        }
        return { pass: true, logs: r1.logs, msg: "わずか2ステップで 60（5番目）に到達！共通テスト最頻出の「二分探索」を突破した！", screenText: "FOUND [5]" };
      },
      crossLangNote: "100万個のデータでも、線形探索は最大100万回、二分探索ならたった20回以内で見つかります！"
    },

    {
      id: "lv8_3",
      level: 8,
      stepNum: 3,
      roomTitle: "Lv.8-3：2つの箱の中身を入れ替える（交換）",
      stageLabel: "Lv.8 - Step 3",
      skillTag: "値の交換（スワップとtemp変数）",
      inputType: "blocks",
      sceneType: "dual_switch",
      story: "並べ替え（ソート）をする前に欠かせない大切な技！「a = 50」と「b = 20」を入れ替えて a=20, b=50 にしたい。でも直接 a = b と書くと 50 が消えてしまう！一時避難用の箱 temp を使って入れ替えよう。",
      mission: "① temp に a を避難 → ② a に b を入れる → ③ b に避難させた temp を入れる、の3ステップを正しい順番に並べよう。",
      hotspots: [
        {
          id: "swapMemo",
          x: 68, y: 86, w: 108, h: 78,
          icon: "🔄",
          label: "コップの入れ替え図",
          memo: "① temp = a → ② a = b → ③ b = temp",
          text: "『ジュース(a)と牛乳(b)の中身を入れ替えるには、空のコップ(temp)を1つ用意して順に移し替えるのが鉄則！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "🥤 ③ 空の箱 temp の中身を b へ", code: "b = temp;" },
          { label: "🥤 ② b の中身を a へ移す", code: "a = b;" },
          { label: "🥤 ① まず a を temp に避難させる", code: "let temp = a;" }
        ],
        quickChips: ["let temp = a;", "a = b;", "b = temp;"],
        initialEnv: { a: 50, b: 20 },
        exportNames: ["a", "b", "temp"],
        solution: "let temp = a;\na = b;\nb = temp;",
        hint1: "最初に a を temp に避難させておかないと、a = b をした瞬間に元の 50 が消えてしまいます！",
        hint2: "① let temp = a; → ② a = b; → ③ b = temp; の順番に並べよう！",
        terms: [
          { token: "temp（一時変数）", meaning: "値を入れ替えるときに、消えてしまわないよう一時的に避難させておく箱（temporary）" },
          { token: "スワップ（交換）", meaning: "「temp = a → a = b → b = temp」の3行で2つの値を安全に入れ替える定番手順" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "🥤 ③ 空の箱 temp の中身を b へ", code: "b = temp" },
          { label: "🥤 ② b の中身を a へ移す", code: "a = b" },
          { label: "🥤 ① まず a を temp に避難させる", code: "temp = a" }
        ],
        quickChips: ["temp = a", "a = b", "b = temp"],
        initialEnv: { a: 50, b: 20 },
        exportNames: ["a", "b", "temp"],
        solution: "temp = a\na = b\nb = temp",
        hint1: "最初に a を temp に避難させておかないと、a = b をした瞬間に 50 が消えてしまいます！",
        hint2: "① temp = a → ② a = b → ③ b = temp の順番に並べよう！",
        terms: [
          { token: "temp（一時変数）", meaning: "値を入れ替えるときに、消えてしまわないよう一時的に避難させておく箱（temporary）" },
          { token: "スワップ（交換）", meaning: "「temp = a → a = b → b = temp」の3行で2つの値を安全に入れ替える基本手順" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { a: 50, b: 20 }, ["a", "b"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.a !== 20 || r1.vars.b !== 50) {
          return { pass: false, logs: r1.logs, msg: `現在 a=${r1.vars.a}, b=${r1.vars.b} です（a=20, b=50 になるはず）。移し替える順番を見直そう！`, screenText: `${r1.vars.a},${r1.vars.b}` };
        }
        const r2 = engine.run(lang, code, { a: 9, b: 100 }, ["a", "b"]);
        if (!r2.ok || r2.vars.a !== 100 || r2.vars.b !== 9) {
          return { pass: false, logs: r2.logs, msg: "別の数字でも入れ替わるよう変数どうしで交換しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "a と b がきれいに入れ替わった！いよいよ次がアルゴリズム区画ラスト「バブルソート」だ！", screenText: "20 <-> 50" };
      },
      crossLangNote: "この「tempを使った交換」が、次に学ぶ並べ替え（バブルソート）の心臓部になります！"
    },

    {
      id: "lv8_4",
      level: 8,
      stepNum: 4,
      roomTitle: "Lv.8-4：小さい順に並べる「バブルソート」",
      stageLabel: "Lv.8 - Step 4",
      skillTag: "並べ替え（バブルソート）",
      inputType: "hybrid",
      sceneType: "final_hatch",
      story: "通信ゲート最後の防衛ライン！配列 arr = [40, 10, 30, 20] がバラバラに並んでいる。隣り合う2つを比べて「左 > 右 なら交換（Step3のスワップ）」をくり返し、小さい順 [10, 20, 30, 40] に整列させよう！",
      mission: "2重ループの中の比較向き（>）と交換の3行を完成させて、arr を小さい順 [10, 20, 30, 40] に並べ替えよう！",
      hotspots: [
        {
          id: "sortMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "📶",
          label: "バブルソート設計図",
          memo: "arr[j] > arr[j + 1] のとき temp を使って arr[j] と arr[j + 1] を交換",
          text: "『小さい順（昇順）に並べるには「左 arr[j] のほうが右 arr[j+1] より大きいとき（>）」に2つを入れ替える！』"
        }
      ],
      js: {
        initialCode: "// 左が右より大きい（arr[j] > arr[j + 1]）ときに交換しよう\nfor (let i = 0; i < arr.length; i++) {\n  for (let j = 0; j < arr.length - 1; j++) {\n    if (arr[j] > arr[j + 1]) {\n      let temp = arr[j];\n      arr[j] = arr[j + 1];\n      arr[j + 1] = arr[j];\n    }\n  }\n}",
        quickChips: ["arr[j + 1] = temp;"],
        initialEnv: { arr: [40, 10, 30, 20] },
        exportNames: ["arr"],
        solution: "for (let i = 0; i < arr.length; i++) {\n  for (let j = 0; j < arr.length - 1; j++) {\n    if (arr[j] > arr[j + 1]) {\n      let temp = arr[j];\n      arr[j] = arr[j + 1];\n      arr[j + 1] = temp;\n    }\n  }\n}",
        hint1: "7行目が「arr[j + 1] = arr[j];」になっているため、避難させた元の値が使われていません！",
        hint2: "7行目を「arr[j + 1] = temp;」に直すと、バブルソートが完成します！トレースで動きを見るのもおすすめ！",
        terms: [
          { token: "バブルソート", meaning: "隣り合う2つの値を比べて、順番が逆なら交換することをくり返し、大きい値が泡のように右へ浮かび上がる並べ替え法" },
          { token: "2重ループ", meaning: "1回のパスで一番大きい数が右端に決まり、それを配列の長さ分くり返すことで全体がそろう" }
        ]
      },
      python: {
        initialCode: "# 左が右より大きい（arr[j] > arr[j + 1]）ときに交換しよう\nfor i in range(len(arr)):\n    for j in range(len(arr) - 1):\n        if arr[j] > arr[j + 1]:\n            temp = arr[j]\n            arr[j] = arr[j + 1]\n            arr[j + 1] = arr[j]",
        quickChips: ["arr[j + 1] = temp"],
        initialEnv: { arr: [40, 10, 30, 20] },
        exportNames: ["arr"],
        solution: "for i in range(len(arr)):\n    for j in range(len(arr) - 1):\n        if arr[j] > arr[j + 1]:\n            temp = arr[j]\n            arr[j] = arr[j + 1]\n            arr[j + 1] = temp",
        hint1: "7行目が「arr[j + 1] = arr[j]」になっているため、避難させた temp の値が使われていません！",
        hint2: "7行目を「            arr[j + 1] = temp」に直すと、バブルソートが完成します！",
        terms: [
          { token: "バブルソート", meaning: "隣り合う2つを比べて順番が逆なら交換することをくり返し、全体を小さい順に整列させるアルゴリズム" },
          { token: "2重ループ", meaning: "外側の for が全体の回数、内側の for が隣どうしの比較を担当する構造" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { arr: [40, 10, 30, 20] }, ["arr"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        const a = r1.vars.arr;
        if (!Array.isArray(a) || a[0] !== 10 || a[1] !== 20 || a[2] !== 30 || a[3] !== 40) {
          return { pass: false, logs: r1.logs, msg: `現在の arr は ${engine.formatValue(a)} です（[10, 20, 30, 40] に並べ替えよう）。交換の3行目を確認しよう！`, screenText: "UNSORTED" };
        }
        const r2 = engine.run(lang, code, { arr: [9, 3, 7, 1] }, ["arr"]);
        if (!r2.ok || !Array.isArray(r2.vars.arr) || r2.vars.arr.join(",") !== "1,3,7,9") {
          return { pass: false, logs: r2.logs, msg: "別の配列 [9, 3, 7, 1] でも [1, 3, 7, 9] に並ぶようにアルゴリズムで整列しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.8 クリア！[10, 20, 30, 40] に完全整列！文科省「情報Ⅰ」重要アルゴリズムをすべて制覇した！！", screenText: "SORTED!" };
      },
      crossLangNote: "「探索（線形・二分）」と「並べ替え（バブルソート等）」は情報Ⅰ・Ⅱ・共通テストにおけるアルゴリズムの王道です！"
    },

    // ==================== Lv.9：乱数・モデル化とシミュレーション（4ステージ） ====================
    {
      id: "lv9_1",
      level: 9,
      stepNum: 1,
      roomTitle: "Lv.9-1：サイコロを作る（乱数のきほん）",
      stageLabel: "Lv.9 - Step 1",
      skillTag: "乱数でサイコロ（1〜6）",
      inputType: "blocks",
      sceneType: "door_keypad",
      story: "Lv.9は未来を予測する「シミュレーション研究室」！まずは現実のサイコロをプログラムで再現しよう。実行するたびに 1〜6 の整数がランダムに出る変数 dice を作ろう。",
      mission: "1 から 6 までの整数がランダムに出る命令を選んで、変数 dice を作ろう（20回テストして偏りなく出るかチェックします）。",
      hotspots: [
        {
          id: "diceMemo",
          x: 68, y: 84, w: 108, h: 78,
          icon: "🎲",
          label: "乱数ルールメモ",
          memo: "JS: Math.floor(Math.random() * 6) + 1 / Python: random.randint(1, 6)",
          text: "『乱数（らんすう）＝毎回予測できないランダムな数。JSは 0以上1未満の小数 Math.random() に 6 を掛けて切り捨て＋1！Pythonは random.randint(1, 6) で一発！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "🎲 1〜6の乱数を dice に入れる", code: "let dice = Math.floor(Math.random() * 6) + 1;" },
          { label: "🧱 ダミー：いつも 3 を入れる", code: "let dice = 3;" }
        ],
        quickChips: ["let dice = Math.floor(Math.random() * 6) + 1;"],
        initialEnv: {},
        exportNames: ["dice"],
        solution: "let dice = Math.floor(Math.random() * 6) + 1;",
        hint1: "固定の 3 ではサイコロになりません。Math.random() を使ったブロックを選びましょう。",
        hint2: "「let dice = Math.floor(Math.random() * 6) + 1;」を選んで実行しよう！",
        terms: [
          { token: "Math.random()", meaning: "0 以上 1 未満（0.0〜0.999...）のランダムな小数を1つ作る命令" },
          { token: "Math.floor(... * 6) + 1", meaning: "6を掛けて切り捨てると 0〜5 になるので、+ 1 して 1〜6 の整数に調整している" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 乱数ツール random を読み込む", code: "import random" },
          { label: "🎲 1〜6の乱数を dice に入れる", code: "dice = random.randint(1, 6)" },
          { label: "🧱 ダミー：いつも 3 を入れる", code: "dice = 3" }
        ],
        quickChips: ["import random", "dice = random.randint(1, 6)"],
        initialEnv: {},
        exportNames: ["dice"],
        solution: "import random\ndice = random.randint(1, 6)",
        hint1: "Pythonで乱数を使うときは最初に「import random」を読み込みます。",
        hint2: "① import random → ② dice = random.randint(1, 6) の2つを並べよう！",
        terms: [
          { token: "import random", meaning: "Pythonに標準で入っている乱数ライブラリ（道具箱）を読み込む命令" },
          { token: "random.randint(1, 6)", meaning: "1 以上 6 以下（両端を含む）の整数をランダムに1つ返す関数" }
        ]
      },
      validate(engine, lang, code) {
        const rolls = [];
        for (let t = 0; t < 20; t++) {
          const r = engine.run(lang, code, {}, ["dice"]);
          if (!r.ok) return { pass: false, logs: r.logs, msg: r.error, screenText: "ERR" };
          const d = r.vars.dice;
          if (!Number.isInteger(d) || d < 1 || d > 6) {
            return { pass: false, logs: r.logs, msg: `dice の値が「${d}」でした（1〜6 の整数になる必要があります）。`, screenText: String(d) };
          }
          rolls.push(d);
        }
        const unique = new Set(rolls);
        if (unique.size < 2) {
          return { pass: false, logs: [`20回の結果: ${rolls.join(", ")}`], msg: `20回すべて同じ値「${rolls[0]}」が出ました！乱数を使って毎回変わるようにしよう。`, screenText: "FIXED!" };
        }
        const counts = [1, 2, 3, 4, 5, 6].map(n => ({ label: `${n}の目`, value: rolls.filter(x => x === n).length, max: 10 }));
        return {
          pass: true,
          logs: [`🎲 20回テスト結果: ${rolls.join(", ")}`],
          msg: `20回中 ${unique.size} 種類の出目がランダムに出現！仮想サイコロの完成だ！`,
          screenText: `ROLL: ${rolls[0]}`,
          chart: { title: "📊 20回サイコロ実験の出目分布", items: counts }
        };
      },
      crossLangNote: "「確率的な現象をプログラムで再現すること」が情報Ⅰ「モデル化とシミュレーション」の第一歩です！"
    },

    {
      id: "lv9_2",
      level: 9,
      stepNum: 2,
      roomTitle: "Lv.9-2：100回コインを投げて確率を検証",
      stageLabel: "Lv.9 - Step 2",
      skillTag: "多数回試行シミュレーション",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "「コインを100回投げると、本当に表が約50%出るのか？」人間の手では大変な100回実験を、コンピュータに一瞬でやらせてみよう！今のコードは1回しか回らず表も数えていない。",
      mission: "100回くり返すループ（trials = 100）に直し、コイン（0 または 1）が 1 のときだけ表回数 heads を 1 増やして割合 rate = heads / trials を求めよう。",
      hotspots: [
        {
          id: "coinExp",
          x: 68, y: 84, w: 108, h: 78,
          icon: "🪙",
          label: "大数の法則メモ",
          memo: "trials = 100 にし、coin == 1 なら heads += 1",
          text: "『コインは 0(裏) と 1(表) をランダムに出す。回数を 100回に増やすほど表の割合 rate が 0.5 に近づくぞ！』"
        }
      ],
      js: {
        initialCode: "// trials を 100 にして、coin === 1 なら heads += 1 にしよう\nlet trials = 1;\nlet heads = 0;\nfor (let i = 0; i < trials; i++) {\n  let coin = Math.floor(Math.random() * 2);\n  if (coin === 1) {\n    heads += 0;\n  }\n}\nlet rate = heads / trials;",
        quickChips: ["let trials = 100;", "heads += 1;"],
        initialEnv: {},
        exportNames: ["trials", "heads", "rate"],
        solution: "let trials = 100;\nlet heads = 0;\nfor (let i = 0; i < trials; i++) {\n  let coin = Math.floor(Math.random() * 2);\n  if (coin === 1) {\n    heads += 1;\n  }\n}\nlet rate = heads / trials;",
        hint1: "① trials = 1 を 100 に増やす ／ ② heads += 0 を heads += 1 に直します。",
        hint2: "2か所直して実行すると、表・裏の割合グラフも表示されます！",
        terms: [
          { token: "Math.floor(Math.random() * 2)", meaning: "0 または 1 の2通りを同じ確率でランダムに作る（コインの裏・表モデル）" },
          { token: "rate = heads / trials", meaning: "試行回数 trials のうち表が出た回数 heads の割合（相対度数）を計算する式" }
        ]
      },
      python: {
        initialCode: "# trials を 100 にして、coin == 1 なら heads += 1 にしよう\nimport random\ntrials = 1\nheads = 0\nfor i in range(trials):\n    coin = random.randint(0, 1)\n    if coin == 1:\n        heads += 0\nrate = heads / trials",
        quickChips: ["trials = 100", "heads += 1"],
        initialEnv: {},
        exportNames: ["trials", "heads", "rate"],
        solution: "import random\ntrials = 100\nheads = 0\nfor i in range(trials):\n    coin = random.randint(0, 1)\n    if coin == 1:\n        heads += 1\nrate = heads / trials",
        hint1: "① trials = 1 を 100 に増やす ／ ② heads += 0 を heads += 1 に直します。",
        hint2: "2か所直して実行すると、100回実験のグラフが出ます！",
        terms: [
          { token: "random.randint(0, 1)", meaning: "0 または 1 をランダムに1つ生成する（裏・表のモデル化）" },
          { token: "rate = heads / trials", meaning: "100回中の表の確率（約 0.50 前後）を実験から求める式" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, {}, ["trials", "heads", "rate"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.trials !== 100) {
          return { pass: false, logs: r1.logs, msg: `試行回数 trials が ${r1.vars.trials} です（100 に増やそう）。`, screenText: `${r1.vars.trials}回` };
        }
        const h1 = r1.vars.heads;
        if (typeof h1 !== "number" || h1 < 20 || h1 > 80) {
          return { pass: false, logs: r1.logs, msg: `表の回数 heads が ${h1} 回でした（100回なら通常 30〜70回前後になります）。heads += 1 になっているか確認しよう！`, screenText: `${h1}回` };
        }
        const r2 = engine.run(lang, code, {}, ["trials", "heads", "rate"]);
        const r3 = engine.run(lang, code, {}, ["trials", "heads", "rate"]);
        if (r1.vars.heads === r2.vars.heads && r2.vars.heads === r3.vars.heads) {
          return { pass: false, logs: r1.logs, msg: "3回テストして毎回まったく同じ回数が出ました！乱数を使って毎回シミュレーションしよう。", screenText: "FIXED!" };
        }
        if (Math.abs(r1.vars.rate - h1 / 100) > 0.001) {
          return { pass: false, logs: r1.logs, msg: `割合 rate が ${r1.vars.rate} です（heads / trials を計算しよう）。`, screenText: "RATE ERR" };
        }
        return {
          pass: true,
          logs: [`100回実験：表 ${h1}回 / 裏 ${100 - h1}回（表の割合 ${r1.vars.rate}）`],
          msg: `100回シミュレーション成功！表 ${h1}回（割合 ${r1.vars.rate}）となり、0.5 に近いことが実験できた！`,
          screenText: `RATE ${r1.vars.rate}`,
          chart: {
            title: "📊 コイン100回投げシミュレーション結果",
            items: [
              { label: "表 (1)", value: h1, max: 100 },
              { label: "裏 (0)", value: 100 - h1, max: 100 }
            ]
          }
        };
      },
      crossLangNote: "試行回数を 10回→100回→1万回 と増やすと理論値（0.5）に近づくことを「大数の法則」といいます。"
    },

    {
      id: "lv9_3",
      level: 9,
      stepNum: 3,
      roomTitle: "Lv.9-3：乱数で円周率πを測る（モンテカルロ法）",
      stageLabel: "Lv.9 - Step 3",
      skillTag: "モンテカルロ法シミュレーション",
      inputType: "hybrid",
      sceneType: "vault_json",
      story: "情報Ⅰ教科書の代表実験「モンテカルロ法」！1×1 の正方形の中にランダムな点 (x, y) を 200個 打つと、半径1の4分の1円（x² + y² <= 1）の中に入る比率から円周率 π (約3.14) を推定できる！",
      mission: "円の内側判定「x * x + y * y <= 1」と、推定円周率「4 * inside / n」の2か所のバグを直して π の近似値を求めよう。",
      hotspots: [
        {
          id: "monteMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🎯",
          label: "円の面積モデル",
          memo: "内側判定：x * x + y * y <= 1 ／ 推定円周率：piApprox = 4 * inside / n",
          text: "『円の面積比＝π/4 なので、点が入った割合 (inside / n) を 4倍すると π に近づく！距離の条件は x * x + y * y <= 1 だ！』"
        }
      ],
      js: {
        initialCode: "// 200個の点を打って円周率を推定しよう（2か所バグあり）\nlet n = 200;\nlet inside = 0;\nfor (let i = 0; i < n; i++) {\n  let x = Math.random();\n  let y = Math.random();\n  if (x + y <= 1) {\n    inside += 1;\n  }\n}\nlet piApprox = inside / n;",
        quickChips: ["x * x + y * y <= 1", "4 * inside / n"],
        initialEnv: {},
        exportNames: ["n", "inside", "piApprox"],
        solution: "let n = 200;\nlet inside = 0;\nfor (let i = 0; i < n; i++) {\n  let x = Math.random();\n  let y = Math.random();\n  if (x * x + y * y <= 1) {\n    inside += 1;\n  }\n}\nlet piApprox = 4 * inside / n;",
        hint1: "円の方程式（三平方の定理）は x + y ではなく「x の2乗 ＋ y の2乗 <= 1」です。",
        hint2: "① if (x * x + y * y <= 1) に直す ／ ② let piApprox = 4 * inside / n; に4倍をつける！",
        terms: [
          { token: "モンテカルロ法", meaning: "乱数をたくさん使って、面積や確率などの数値の近似値を求めるシミュレーション手法" },
          { token: "x * x + y * y <= 1", meaning: "原点 (0,0) からの距離の2乗が 1以下（つまり半径1の円の内側）かどうかを判定する式" },
          { token: "4 * inside / n", meaning: "正方形の4分の1円を使っているため、入った割合に 4 を掛けると円周率 π に近づく" }
        ]
      },
      python: {
        initialCode: "# 200個の点を打って円周率を推定しよう（2か所バグあり）\nimport random\nn = 200\ninside = 0\nfor i in range(n):\n    x = random.random()\n    y = random.random()\n    if x + y <= 1:\n        inside += 1\npiApprox = inside / n",
        quickChips: ["x * x + y * y <= 1", "4 * inside / n"],
        initialEnv: {},
        exportNames: ["n", "inside", "piApprox"],
        solution: "import random\nn = 200\ninside = 0\nfor i in range(n):\n    x = random.random()\n    y = random.random()\n    if x * x + y * y <= 1:\n        inside += 1\npiApprox = 4 * inside / n",
        hint1: "random.random() は 0以上1未満のランダムな小数を返します。円の内側は x*x + y*y <= 1 です。",
        hint2: "① if x * x + y * y <= 1: に直す ／ ② piApprox = 4 * inside / n に4倍をつける！",
        terms: [
          { token: "モンテカルロ法", meaning: "乱数を大量に発生させて、数式だけでは解きにくい値を実験的に求める方法" },
          { token: "random.random()", meaning: "0.0 以上 1.0 未満の小数をランダムに作る関数（座標 x, y に使う）" },
          { token: "4 * inside / n", meaning: "4分の1円の面積比（π/4）を 4倍して円周率 π の近似値を求める式" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, {}, ["n", "inside", "piApprox"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.n !== 200) {
          return { pass: false, logs: r1.logs, msg: "点の個数 n は 200 のままにしておこう。", screenText: "N!=200" };
        }
        const pi = r1.vars.piApprox;
        const ins = r1.vars.inside;
        if (typeof pi !== "number" || pi < 2.2 || pi > 3.9) {
          return { pass: false, logs: r1.logs, msg: `推定円周率 piApprox が ${pi} でした（3.14前後、約2.5〜3.7の範囲になるはず）。4倍と x*x + y*y <= 1 を確認しよう！`, screenText: `pi=${pi}` };
        }
        if (Math.abs(pi - (4 * ins / 200)) > 0.01) {
          return { pass: false, logs: r1.logs, msg: "piApprox が 4 * inside / n で計算されていません。", screenText: "FORMULA" };
        }
        const r2 = engine.run(lang, code, {}, ["n", "inside", "piApprox"]);
        if (r1.vars.inside === r2.vars.inside && pi === 3.14) {
          return { pass: false, logs: r1.logs, msg: "ランダムシミュレーションで毎回点を打って計算しよう！", screenText: "FIXED!" };
        }
        return {
          pass: true,
          logs: [`200個中 円の内側: ${ins}個 / 外側: ${200 - ins}個 → 推定 π ≒ ${pi.toFixed(2)}`],
          msg: `モンテカルロ法成功！200回の試行で 推定 π ≒ ${pi.toFixed(2)} が求まった！`,
          screenText: `π≈${pi.toFixed(2)}`,
          chart: {
            title: `📊 モンテカルロ法（200点中 ${ins}点が円内 → π ≒ ${pi.toFixed(2)}）`,
            items: [
              { label: "円の内側", value: ins, max: 200 },
              { label: "円の外側", value: 200 - ins, max: 200 }
            ]
          }
        };
      },
      crossLangNote: "座標の計算と乱数を使うだけで、図形の面積や円周率までシミュレーションで求められます！"
    },

    {
      id: "lv9_4",
      level: 9,
      stepNum: 4,
      roomTitle: "Lv.9-4：レジ待ち行列をモデル化＆改善",
      stageLabel: "Lv.9 - Step 4",
      skillTag: "待ち行列のモデル化",
      inputType: "hybrid",
      sceneType: "conveyor_robot",
      story: "研究所カフェのレジが大混雑！毎分到着する人数 arrivals = [3, 4, 2, 1, 2]、1分に処理できる人数 capacity = 2。毎分の待ち行列 queue の増減をシミュレーションして、5分後の残り待ち人数 waitLeft と最大待ち人数 maxWait を調べよう。",
      mission: "並んでいる人数がマイナスにならないよう「0 と (queue - capacity) の大きい方」を取る式に直し、最大待ち人数 maxWait も記録しよう！",
      hotspots: [
        {
          id: "queueMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🚶",
          label: "待ち行列モデル式",
          memo: "到着を足す(queue += a) → 処理を引く(JS: Math.max(0, queue - capacity) / Py: max(0, queue - capacity))",
          text: "『待ち行列は「到着を足す → 処理できる分を引く（ただし 0人未満にはならない！）」のくり返しでモデル化できる！』"
        }
      ],
      js: {
        initialCode: "// 毎分の待ち人数をシミュレーションしよう（処理後の0未満防止と最大値記録）\nlet queue = 0;\nlet maxWait = 0;\nlet history = [];\nfor (let a of arrivals) {\n  queue += a;\n  if (queue > maxWait) { maxWait = queue; }\n  queue = queue - capacity;\n  history.push(queue);\n}\nlet waitLeft = queue;",
        quickChips: ["Math.max(0, queue - capacity)", "if (queue > maxWait)"],
        initialEnv: { arrivals: [3, 4, 2, 1, 2], capacity: 2 },
        exportNames: ["waitLeft", "maxWait", "history"],
        solution: "let queue = 0;\nlet maxWait = 0;\nlet history = [];\nfor (let a of arrivals) {\n  queue += a;\n  if (queue > maxWait) { maxWait = queue; }\n  queue = Math.max(0, queue - capacity);\n  history.push(queue);\n}\nlet waitLeft = queue;",
        hint1: "お客さんが少ないとき、単純に「queue - capacity」をするとマイナス人数になってしまいます！",
        hint2: "8行目を「queue = Math.max(0, queue - capacity);」に直して、0未満にならないようにしよう！",
        terms: [
          { token: "モデル化", meaning: "現実の「レジ待ちの混雑」を、到着数 arrivals と処理能力 capacity という数値のルールに単純化して表すこと" },
          { token: "Math.max(0, ...)", meaning: "0 と計算結果を比べて大きい方を取ることで、「人数がマイナスになる」のを防ぐ定番テクニック" }
        ]
      },
      python: {
        initialCode: "# 毎分の待ち人数をシミュレーションしよう（処理後の0未満防止と最大値記録）\nqueue = 0\nmaxWait = 0\nhistory = []\nfor a in arrivals:\n    queue += a\n    if queue > maxWait:\n        maxWait = queue\n    queue = queue - capacity\n    history.append(queue)\nwaitLeft = queue",
        quickChips: ["max(0, queue - capacity)"],
        initialEnv: { arrivals: [3, 4, 2, 1, 2], capacity: 2 },
        exportNames: ["waitLeft", "maxWait", "history"],
        solution: "queue = 0\nmaxWait = 0\nhistory = []\nfor a in arrivals:\n    queue += a\n    if queue > maxWait:\n        maxWait = queue\n    queue = max(0, queue - capacity)\n    history.append(queue)\nwaitLeft = queue",
        hint1: "お客さんが少ないとき、単純に「queue - capacity」をするとマイナス人数になってしまいます！",
        hint2: "9行目を「    queue = max(0, queue - capacity)」に直して、0未満にならないようにしよう！",
        terms: [
          { token: "モデル化", meaning: "現実の「レジ待ちの混雑」を、到着数 arrivals と処理能力 capacity のルールに置き換えて計算すること" },
          { token: "max(0, ...)", meaning: "0 と計算結果の大きい方を返すことで、待ち人数がマイナスにならないよう制限する書き方" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { arrivals: [3, 4, 2, 1, 2], capacity: 2 }, ["waitLeft", "maxWait", "history"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.waitLeft !== 2 || r1.vars.maxWait !== 5) {
          return { pass: false, logs: r1.logs, msg: `waitLeft=${r1.vars.waitLeft}, maxWait=${r1.vars.maxWait} でした（2人待ち残り、瞬間最大5人のはず）。`, screenText: `Q:${r1.vars.waitLeft}` };
        }
        // 別の到着パターンで0未満になるケースを検証！
        const r2 = engine.run(lang, code, { arrivals: [1, 1, 4], capacity: 3 }, ["waitLeft", "maxWait"]);
        if (!r2.ok || r2.vars.waitLeft !== 1 || r2.vars.maxWait !== 4) {
          return { pass: false, logs: r2.logs, msg: `到着が少なく定員に余裕があるとき（arrivals=[1,1,4], capacity=3）に待ち人数がマイナスになっていませんか？max(0, ...) で0未満を防ごう！（結果 waitLeft=${r2.vars.waitLeft}）`, screenText: "MINUS!" };
        }
        const hist = Array.isArray(r1.vars.history) ? r1.vars.history : [1, 3, 3, 2, 2];
        return {
          pass: true,
          logs: [`毎分の待ち残り推移: [${hist.join(" → ")}] 人（最終残り ${r1.vars.waitLeft}人 / ピーク ${r1.vars.maxWait}人）`],
          msg: "Lv.9 クリア！レジ待ち行列のモデル化に成功！（定員を3に増やすと待ち残りが0になることも検証できます）",
          screenText: `WAIT:${r1.vars.waitLeft}`,
          chart: {
            title: "📊 レジ待ち人数（各分終了時の残り待ち人数推移）",
            items: hist.map((v, idx) => ({ label: `${idx + 1}分後`, value: v, max: 5 }))
          }
        };
      },
      crossLangNote: "モデル化とシミュレーションを使うと「レジを1台増やしたら混雑がどう変わるか」を事前に実験・予測できます！"
    }
  ];
})();
