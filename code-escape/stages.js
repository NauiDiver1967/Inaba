/**
 * コード脱出ラボ（JavaScript ＆ Python）全6レベル・24ステージ定義
 * まったくの初心者でも「1つずつ小さな成功体験」を積み重ねて自然に書けるようになる超スモールステップ構成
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
    { level: 6, title: "Lv.6 関数と脱出", subtitle: "道具（関数）・辞書を使って研究棟から脱出しよう！" }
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
    }
  ];
})();
