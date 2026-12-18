/**
 * コード脱出ラボ 第3弾拡張モジュール：
 * 1) Lv.1〜Lv.9（全36ステージ）への「共通テスト擬似言語（DNCL風）」コース付与
 * 2) Lv.10：2次元配列（表データ）＆ 疑似Web API 連携（4ステージ）
 * 3) Lv.11：データベース ＆ SQL 脱出（4ステージ）
 */
(function () {
  "use strict";

  const LEVELS = window.CODE_ESCAPE_LEVELS;
  const STAGES = window.CODE_ESCAPE_STAGES;
  if (!Array.isArray(LEVELS) || !Array.isArray(STAGES)) return;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // ===== 1. 既存 Lv.1〜Lv.9 へ共通テスト擬似言語（DNCL風）コースを追加 =====
  const DNCL_MAP = {
    lv1_1: {
      initialCode: "",
      blocks: [
        { label: "🖥️ 画面に \"OPEN\" を表示する", code: "表示する(\"OPEN\")" },
        { label: "💤 ダミー：\"SLEEP\" を表示する", code: "表示する(\"SLEEP\")" }
      ],
      quickChips: ["表示する(\"OPEN\")"],
      initialEnv: {},
      exportNames: [],
      solution: "表示する(\"OPEN\")",
      hint1: "「表示する(\"OPEN\")」ブロックを1回タップして実行ボタンを押しましょう！",
      hint2: "共通テスト擬似言語では「表示する(...)」で画面へ出力します。",
      terms: [
        { token: "表示する(...)", meaning: "共通テスト擬似言語でカッコの中身を画面に表示する命令" },
        { token: "\"OPEN\"", meaning: "「\" \"」で囲むと文字データ（文字列）になる" }
      ]
    },
    lv1_2: {
      initialCode: "表示する(\"HELLO\")",
      quickChips: ["\"STAR\""],
      initialEnv: {},
      exportNames: [],
      solution: "表示する(\"STAR\")",
      hint1: "HELLO を STAR に書き換えましょう（両端の \" \" は残します）。",
      hint2: "表示する(\"STAR\") にすればOK！",
      terms: [
        { token: "表示する(\"STAR\")", meaning: "文字列 \"STAR\" をそのまま出力する" }
      ]
    },
    lv1_3: {
      initialCode: "表示する(\"10 + 5\")",
      quickChips: ["10 + 5"],
      initialEnv: {},
      exportNames: [],
      solution: "表示する(10 + 5)",
      hint1: "\"10 + 5\" の前後にある「\"」を2つ消して計算させましょう。",
      hint2: "表示する(10 + 5) にすると 15 が出力されます！",
      terms: [
        { token: "10 + 5", meaning: "\" \" を外すと文字ではなく「数値の計算」として 15 になる" }
      ]
    },
    lv1_4: {
      initialCode: "",
      blocks: [
        { label: "② \"GO\" を表示する", code: "表示する(\"GO\")" },
        { label: "① \"READY\" を表示する", code: "表示する(\"READY\")" }
      ],
      quickChips: ["表示する(\"READY\")", "表示する(\"GO\")"],
      initialEnv: {},
      exportNames: [],
      solution: "表示する(\"READY\")\n表示する(\"GO\")",
      hint1: "上から1行ずつ順番に実行されます。",
      hint2: "① 表示する(\"READY\") → ② 表示する(\"GO\") の順に並べよう！",
      terms: [
        { token: "順次構造", meaning: "書いた行を上から順番に1行ずつ実行する基本ルール" }
      ]
    },
    lv2_1: {
      initialCode: "",
      blocks: [
        { label: "📦 変数 key に 7 を代入する", code: "key = 7" },
        { label: "📦 ダミー：key に 10 を代入", code: "key = 10" }
      ],
      quickChips: ["key = 7"],
      initialEnv: {},
      exportNames: ["key"],
      solution: "key = 7",
      hint1: "変数名 = 値（または ←）で箱に数字を入れます。",
      hint2: "「key = 7」を選んで実行しよう！",
      terms: [
        { token: "key = 7", meaning: "変数 key に 7 を代入する（共通テストでは「=」、旧DNCLでは「←」を使用）" }
      ]
    },
    lv2_2: {
      initialCode: "power = 10\n// この下に power = 30 を追加しよう\n",
      quickChips: ["power = 30"],
      initialEnv: {},
      exportNames: ["power"],
      solution: "power = 10\npower = 30",
      hint1: "次の行に「power = 30」と書くだけです。",
      hint2: "power = 30 を追加すると中身が 30 に上書きされます！",
      terms: [
        { token: "変数の上書き", meaning: "同じ変数に別の値を代入すると、新しい値に入れ替わる" }
      ]
    },
    lv2_3: {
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
      hint1: "a と b を作って足し算します。",
      hint2: "a = 25 → b = 17 → doorKey = a + b の順に並べよう！",
      terms: [
        { token: "doorKey = a + b", meaning: "変数 a と b の中身を取り出して足した結果を doorKey に代入する" }
      ]
    },
    lv2_4: {
      initialCode: "// cardA は \"28\"（文字）、cardB は 14（数値）です\ntotal = cardA + cardB",
      quickChips: ["整数(cardA)", " + cardB"],
      initialEnv: { cardA: "28", cardB: 14 },
      exportNames: ["total"],
      solution: "total = 整数(cardA) + cardB",
      hint1: "文字列 \"28\" を整数に変える「整数(cardA)」を使います。",
      hint2: "total = 整数(cardA) + cardB に書き換えよう！",
      terms: [
        { token: "整数(値)", meaning: "文字データ（\"28\"）を計算できる整数（28）へ変換する関数" }
      ]
    },
    lv3_1: {
      initialCode: "",
      blocks: [
        { label: "📦 最初は cool = 偽", code: "cool = 偽" },
        { label: "🔀 もし temp > 80 ならば:", code: "もし temp > 80 ならば:" },
        { label: "❄️ (字下げ) cool = 真", code: "    cool = 真" }
      ],
      quickChips: ["もし temp > 80 ならば:", "    cool = 真"],
      initialEnv: { temp: 92 },
      exportNames: ["cool"],
      solution: "cool = 偽\nもし temp > 80 ならば:\n    cool = 真",
      hint1: "「もし 条件 ならば:」の下を字下げします。",
      hint2: "cool = 偽 → もし temp > 80 ならば: → (字下げ) cool = 真 の順に並べよう！",
      terms: [
        { token: "もし 条件 ならば:", meaning: "共通テスト擬似言語の条件分岐。条件が成り立つとき字下げされた処理を実行する" },
        { token: "真 / 偽", meaning: "正しい（True）／誤り（False）を表す論理値" }
      ]
    },
    lv3_2: {
      initialCode: "// 代入の「=」を比較の「==」に直そう\nok = 偽\nもし pin = 777 ならば:\n    ok = 真",
      quickChips: ["==", "pin == 777"],
      initialEnv: { pin: 111 },
      exportNames: ["ok"],
      solution: "ok = 偽\nもし pin == 777 ならば:\n    ok = 真",
      hint1: "条件の中で同じか比べるには「==」を使います。",
      hint2: "もし pin == 777 ならば: に直そう！",
      terms: [
        { token: "==", meaning: "左右が等しいかを比べる比較演算子（代入は =）" }
      ]
    },
    lv3_3: {
      initialCode: "",
      blocks: [
        { label: "📦 変数 action を準備", code: "action = \"\"" },
        { label: "🔀 もし distance < 10 ならば:", code: "もし distance < 10 ならば:" },
        { label: "🛑 (字下げ) action = \"STOP\"", code: "    action = \"STOP\"" },
        { label: "🔁 そうでなければ:", code: "そうでなければ:" },
        { label: "🏃 (字下げ) action = \"GO\"", code: "    action = \"GO\"" }
      ],
      quickChips: ["もし distance < 10 ならば:", "そうでなければ:"],
      initialEnv: { distance: 6 },
      exportNames: ["action"],
      solution: "action = \"\"\nもし distance < 10 ならば:\n    action = \"STOP\"\nそうでなければ:\n    action = \"GO\"",
      hint1: "「そうでなければ:」が else にあたります。",
      hint2: "action = \"\" → もし distance < 10 ならば: → STOP → そうでなければ: → GO",
      terms: [
        { token: "そうでなければ:", meaning: "「もし〜」の条件に合わなかったときに実行される分岐（else）" }
      ]
    },
    lv3_4: {
      initialCode: "unlock = 偽\nもし powerOn または level >= 3 ならば:\n    unlock = 真",
      quickChips: ["かつ", "powerOn かつ level >= 3"],
      initialEnv: { powerOn: true, level: 3 },
      exportNames: ["unlock"],
      solution: "unlock = 偽\nもし powerOn かつ level >= 3 ならば:\n    unlock = 真",
      hint1: "「または」を「かつ」に直します。",
      hint2: "もし powerOn かつ level >= 3 ならば: に書き換えよう！",
      terms: [
        { token: "かつ / または", meaning: "「かつ」は両方成り立つ（AND）、「または」は片方でもOK（OR）" }
      ]
    },
    lv4_1: {
      initialCode: "",
      blocks: [
        { label: "📦 0番目を取り出す", code: "pin = codes[0]" },
        { label: "📦 ダミー：1番目を取り出す", code: "pin = codes[1]" }
      ],
      quickChips: ["pin = codes[0]"],
      initialEnv: { codes: [35, 82, 19] },
      exportNames: ["pin"],
      solution: "pin = codes[0]",
      hint1: "配列の添字は 0 から始まります。",
      hint2: "「pin = codes[0]」を選んで実行しよう！",
      terms: [
        { token: "codes[0]", meaning: "配列の先頭（0番目）の要素を取り出す添字指定" }
      ]
    },
    lv4_2: {
      initialCode: "// 2番目(25)と4番目(15)を足して 40 にしよう\ntotal = codes[0] + codes[2]",
      quickChips: ["codes[1]", "codes[3]"],
      initialEnv: { codes: [10, 25, 40, 15] },
      exportNames: ["total"],
      solution: "total = codes[1] + codes[3]",
      hint1: "0始まりなので 2番目は [1]、4番目は [3] です。",
      hint2: "total = codes[1] + codes[3] に直そう！",
      terms: [
        { token: "codes[1] + codes[3]", meaning: "N番目の要素は [N - 1] で取り出せる" }
      ]
    },
    lv4_3: {
      initialCode: "// slots = [10, 0, 30] の真ん中を 20 に直そう\nslots[0] = 20",
      quickChips: ["slots[1] = 20"],
      initialEnv: { slots: [10, 0, 30] },
      exportNames: ["slots"],
      solution: "slots[1] = 20",
      hint1: "真ん中はインデックス 1 です。",
      hint2: "slots[1] = 20 に直そう！",
      terms: [
        { token: "slots[1] = 20", meaning: "配列の特定位置の要素だけを直接書き換える" }
      ]
    },
    lv4_4: {
      initialCode: "",
      blocks: [
        { label: "🔁 i を 0 から 2 まで 1ずつ増やしながら繰り返す:", code: "i を 0 から 2 まで 1 ずつ増やしながら繰り返す:" },
        { label: "🔔 (字下げ) \"BEEP\" を表示する", code: "    表示する(\"BEEP\")" }
      ],
      quickChips: ["i を 0 から 2 まで 1 ずつ増やしながら繰り返す:", "    表示する(\"BEEP\")"],
      initialEnv: {},
      exportNames: [],
      solution: "i を 0 から 2 まで 1 ずつ増やしながら繰り返す:\n    表示する(\"BEEP\")",
      hint1: "0, 1, 2 の3回くり返します（共通テストは終値「2まで」を含みます）。",
      hint2: "2つのブロックを順に並べて実行しよう！",
      terms: [
        { token: "i を 0 から 2 まで 1 ずつ増やしながら繰り返す:", meaning: "共通テスト擬似言語の反復構文。0, 1, 2 の計3回実行される" }
      ]
    },
    lv5_1: {
      initialCode: "",
      blocks: [
        { label: "📦 charge = 0 を準備", code: "charge = 0" },
        { label: "🔁 batteries の各要素 b について繰り返す:", code: "batteries の各要素 b について繰り返す:" },
        { label: "➕ (字下げ) charge += b", code: "    charge += b" }
      ],
      quickChips: ["charge = 0", "batteries の各要素 b について繰り返す:", "    charge += b"],
      initialEnv: { batteries: [10, 20, 15] },
      exportNames: ["charge"],
      solution: "charge = 0\nbatteries の各要素 b について繰り返す:\n    charge += b",
      hint1: "配列から1個ずつ b に取り出して charge に足します。",
      hint2: "charge = 0 → 各要素 b について繰り返す: → (字下げ) charge += b",
      terms: [
        { token: "配列 の各要素 変数 について繰り返す:", meaning: "配列の全要素を先頭から順番に取り出すループ" }
      ]
    },
    lv5_2: {
      initialCode: "// 60以上 (s >= 60) の数だけを数えるように直そう\ncount = 0\nscores の各要素 s について繰り返す:\n    もし s >= 100 ならば:\n        count += 1",
      quickChips: ["s >= 60"],
      initialEnv: { scores: [80, 45, 90, 30, 75] },
      exportNames: ["count"],
      solution: "count = 0\nscores の各要素 s について繰り返す:\n    もし s >= 60 ならば:\n        count += 1",
      hint1: "100 を 60 に直すだけです。",
      hint2: "もし s >= 60 ならば: に変更しよう！",
      terms: [
        { token: "count += 1", meaning: "条件を満たす要素の個数を数えるカウンター加算" }
      ]
    },
    lv5_3: {
      initialCode: "",
      blocks: [
        { label: "📦 charge = 0", code: "charge = 0" },
        { label: "🔁 batteries の各要素 b について繰り返す:", code: "batteries の各要素 b について繰り返す:" },
        { label: "⚖️ (字下げ1) もし b >= 10 ならば:", code: "    もし b >= 10 ならば:" },
        { label: "⚡ (字下げ2) charge += b", code: "        charge += b" }
      ],
      quickChips: ["もし b >= 10 ならば:", "        charge += b"],
      initialEnv: { batteries: [12, 5, 30, 8, 25] },
      exportNames: ["charge"],
      solution: "charge = 0\nbatteries の各要素 b について繰り返す:\n    もし b >= 10 ならば:\n        charge += b",
      hint1: "ループの中で条件分岐し、条件に合うものだけ足します。",
      hint2: "4つのブロックを上から順に並べて実行しよう！",
      terms: [
        { token: "ループ × 条件分岐", meaning: "全データから条件に合うものだけを集計する基本パターン" }
      ]
    },
    lv5_4: {
      initialCode: "// 最後のパネル(インデックス4)まで足せるように直そう\ntotal = 0\ni を 0 から 要素数(panels) - 2 まで 1 ずつ増やしながら繰り返す:\n    total += panels[i]",
      quickChips: ["要素数(panels) - 1"],
      initialEnv: { panels: [4, 7, 2, 9, 8] },
      exportNames: ["total"],
      solution: "total = 0\ni を 0 から 要素数(panels) - 1 まで 1 ずつ増やしながら繰り返す:\n    total += panels[i]",
      hint1: "共通テストの「〜まで」はその数自身を含みます！要素数5なら最後の添字は「要素数 - 1」（= 4）です。",
      hint2: "「- 2」を「- 1」に直して 0 から 要素数(panels) - 1 まで繰り返そう！",
      terms: [
        { token: "要素数(panels)", meaning: "配列に入っているデータの個数（Pythonの len()、JSの .length）" },
        { token: "0 から 要素数 - 1 まで", meaning: "共通テスト擬似言語は「まで」を含むため、0〜4 の5回分は「要素数 - 1」と書く" }
      ]
    },
    lv6_1: {
      initialCode: "// x を 2倍にして返そう\n関数 doubleNum(x):\n    返す x",
      quickChips: ["    返す x * 2"],
      initialEnv: {},
      exportNames: ["doubleNum"],
      solution: "関数 doubleNum(x):\n    返す x * 2",
      hint1: "「返す x」を「返す x * 2」に直します。",
      hint2: "    返す x * 2 にして実行しよう！",
      terms: [
        { token: "関数 名前(引数):", meaning: "入力を受け取って処理する自作関数を定義する" },
        { token: "返す 値", meaning: "計算結果を呼び出し元へ戻す（return）" }
      ]
    },
    lv6_2: {
      initialCode: "// x を 2倍して 7 を足した値を返そう\n関数 decode(x):\n    返す x",
      quickChips: ["    返す x * 2 + 7"],
      initialEnv: {},
      exportNames: ["decode"],
      solution: "関数 decode(x):\n    返す x * 2 + 7",
      hint1: "x * 2 に + 7 をつけます。",
      hint2: "    返す x * 2 + 7 に書き換えよう！",
      terms: [
        { token: "関数の再利用", meaning: "1つ関数を作れば3つの鍵でも同じルールをそのまま使い回せる" }
      ]
    },
    lv6_3: {
      initialCode: "// card[\"level\"] と card[\"pin\"] を使おう\npassPin = 0\nもし card[\"level\"] >= 5 ならば:\n    passPin = 0",
      quickChips: ["    passPin = card[\"pin\"]"],
      initialEnv: { card: { name: "Aoi", level: 5, pin: 904 } },
      exportNames: ["passPin"],
      solution: "passPin = 0\nもし card[\"level\"] >= 5 ならば:\n    passPin = card[\"pin\"]",
      hint1: "passPin = 0 を card[\"pin\"] に直します。",
      hint2: "    passPin = card[\"pin\"] にして実行しよう！",
      terms: [
        { token: "card[\"pin\"]", meaning: "名前ラベル（キー）を指定してデータを取り出す連想配列／辞書アクセス" }
      ]
    },
    lv6_4: {
      initialCode: "// 15以上かつ偶数(s % 2 == 0)を足し、最後に + offset しよう\nfinalCode = 0\nsignals の各要素 s について繰り返す:\n    もし s >= 15 かつ s % 2 == 0 ならば:\n        finalCode += s\n",
      quickChips: ["finalCode += offset"],
      initialEnv: { signals: [14, 21, 9, 32, 18, 7], offset: 10 },
      exportNames: ["finalCode"],
      solution: "finalCode = 0\nsignals の各要素 s について繰り返す:\n    もし s >= 15 かつ s % 2 == 0 ならば:\n        finalCode += s\nfinalCode += offset",
      hint1: "ループが終わった後、左端（字下げなし）に offset を足す1行を書きます。",
      hint2: "最終行の左端に「finalCode += offset」を書けば完成！",
      terms: [
        { token: "s % 2 == 0", meaning: "2で割った余り(%)が 0 なら偶数と判定できる" }
      ]
    },
    lv7_1: {
      initialCode: "",
      blocks: [
        { label: "🔁 energy < 50 の間繰り返す:", code: "energy < 50 の間繰り返す:" },
        { label: "⚡ (字下げ) energy += 15", code: "    energy += 15" }
      ],
      quickChips: ["energy < 50 の間繰り返す:", "    energy += 15"],
      initialEnv: { energy: 10 },
      exportNames: ["energy"],
      solution: "energy < 50 の間繰り返す:\n    energy += 15",
      hint1: "「条件 の間繰り返す:」が while ループです。",
      hint2: "2つのブロックを順に並べて実行しよう！",
      terms: [
        { token: "条件 の間繰り返す:", meaning: "共通テスト擬似言語の while 反復。条件が真のあいだくり返す" }
      ]
    },
    lv7_2: {
      initialCode: "maxVal = temps[0]\ntemps の各要素 t について繰り返す:\n    もし t > maxVal ならば:\n        maxVal = temps[0]",
      quickChips: ["        maxVal = t"],
      initialEnv: { temps: [24, 38, 19, 45, 31] },
      exportNames: ["maxVal"],
      solution: "maxVal = temps[0]\ntemps の各要素 t について繰り返す:\n    もし t > maxVal ならば:\n        maxVal = t",
      hint1: "勝ったときは新しい値 t を入れます。",
      hint2: "maxVal = t に直そう！",
      terms: [
        { token: "maxVal = temps[0]", meaning: "最大値の初期値は先頭要素にする（負の数対策）" }
      ]
    },
    lv7_3: {
      initialCode: "minVal = logs[0]\ntotal = 0\nlogs の各要素 x について繰り返す:\n    total += x\n    もし x > minVal ならば:\n        minVal = x\navgVal = total",
      quickChips: ["x < minVal", "total / 要素数(logs)"],
      initialEnv: { logs: [18, 12, 24, 6] },
      exportNames: ["minVal", "avgVal"],
      solution: "minVal = logs[0]\ntotal = 0\nlogs の各要素 x について繰り返す:\n    total += x\n    もし x < minVal ならば:\n        minVal = x\navgVal = total / 要素数(logs)",
      hint1: "最小値は <、平均は total / 要素数(logs) です。",
      hint2: "x < minVal と avgVal = total / 要素数(logs) の2か所を直そう！",
      terms: [
        { token: "total / 要素数(logs)", meaning: "合計をデータの個数で割って平均値を求める" }
      ]
    },
    lv7_4: {
      initialCode: "c100 = 切り捨て(change / 100)\nrest = change % 100\nc10 = 0",
      quickChips: ["切り捨て(rest / 10)"],
      initialEnv: { change: 370 },
      exportNames: ["c100", "rest", "c10"],
      solution: "c100 = 切り捨て(change / 100)\nrest = change % 100\nc10 = 切り捨て(rest / 10)",
      hint1: "残額 rest を 10 で割って小数点以下を切り捨てます。",
      hint2: "c10 = 切り捨て(rest / 10) に直そう！",
      terms: [
        { token: "切り捨て(x) / %", meaning: "商の切り捨てと余りを使ったお釣り計算アルゴリズム" }
      ]
    },
    lv8_1: {
      initialCode: "foundIdx = -1\ni を 0 から 要素数(ids) - 1 まで 1 ずつ増やしながら繰り返す:\n    もし ids[i] == target ならば:\n        foundIdx = 0\n        抜ける",
      quickChips: ["foundIdx = i"],
      initialEnv: { ids: [104, 218, 309, 412, 520], target: 309 },
      exportNames: ["foundIdx"],
      solution: "foundIdx = -1\ni を 0 から 要素数(ids) - 1 まで 1 ずつ増やしながら繰り返す:\n    もし ids[i] == target ならば:\n        foundIdx = i\n        抜ける",
      hint1: "見つかった場所の添字 i を代入します。",
      hint2: "foundIdx = i に直そう！",
      terms: [
        { token: "抜ける", meaning: "目的が見つかったときにループを終了する命令（break）" }
      ]
    },
    lv8_2: {
      initialCode: "low = 0\nhigh = 要素数(nums) - 1\nfound = -1\nlow <= high の間繰り返す:\n    mid = 切り捨て((low + high) / 2)\n    もし nums[mid] == target ならば:\n        found = mid\n        抜ける\n    そうでなければもし nums[mid] < target ならば:\n        high = mid - 1\n    そうでなければ:\n        high = mid - 1",
      quickChips: ["low = mid + 1"],
      initialEnv: { nums: [10, 20, 30, 40, 50, 60, 70], target: 60 },
      exportNames: ["found"],
      solution: "low = 0\nhigh = 要素数(nums) - 1\nfound = -1\nlow <= high の間繰り返す:\n    mid = 切り捨て((low + high) / 2)\n    もし nums[mid] == target ならば:\n        found = mid\n        抜ける\n    そうでなければもし nums[mid] < target ならば:\n        low = mid + 1\n    そうでなければ:\n        high = mid - 1",
      hint1: "nums[mid] < target のときは右側を探すので low を動かします。",
      hint2: "low = mid + 1 に直して二分探索を完成させよう！",
      terms: [
        { token: "二分探索 (擬似言語)", meaning: "共通テストで最頻出！mid で半分に絞り込む探索手順" }
      ]
    },
    lv8_3: {
      initialCode: "",
      blocks: [
        { label: "🥤 ③ b = temp", code: "b = temp" },
        { label: "🥤 ② a = b", code: "a = b" },
        { label: "🥤 ① temp = a", code: "temp = a" }
      ],
      quickChips: ["temp = a", "a = b", "b = temp"],
      initialEnv: { a: 50, b: 20 },
      exportNames: ["a", "b", "temp"],
      solution: "temp = a\na = b\nb = temp",
      hint1: "まず a を temp に避難させます。",
      hint2: "temp = a → a = b → b = temp の順に並べよう！",
      terms: [
        { token: "temp = a → a = b → b = temp", meaning: "値を失わずに2変数を交換する定番パターン" }
      ]
    },
    lv8_4: {
      initialCode: "i を 0 から 要素数(arr) - 1 まで 1 ずつ増やしながら繰り返す:\n    j を 0 から 要素数(arr) - 2 まで 1 ずつ増やしながら繰り返す:\n        もし arr[j] > arr[j + 1] ならば:\n            temp = arr[j]\n            arr[j] = arr[j + 1]\n            arr[j + 1] = arr[j]",
      quickChips: ["arr[j + 1] = temp"],
      initialEnv: { arr: [40, 10, 30, 20] },
      exportNames: ["arr"],
      solution: "i を 0 から 要素数(arr) - 1 まで 1 ずつ増やしながら繰り返す:\n    j を 0 から 要素数(arr) - 2 まで 1 ずつ増やしながら繰り返す:\n        もし arr[j] > arr[j + 1] ならば:\n            temp = arr[j]\n            arr[j] = arr[j + 1]\n            arr[j + 1] = temp",
      hint1: "最後に避難させていた temp を arr[j + 1] に入れます。",
      hint2: "arr[j + 1] = temp に直そう！",
      terms: [
        { token: "バブルソート (2重ループ)", meaning: "隣どうしの比較と交換をくり返して小さい順に並べる" }
      ]
    },
    lv9_1: {
      initialCode: "",
      blocks: [
        { label: "🎲 1〜6の乱数を dice に入れる", code: "dice = 乱数(1, 6)" },
        { label: "🧱 ダミー：いつも 3 を入れる", code: "dice = 3" }
      ],
      quickChips: ["dice = 乱数(1, 6)"],
      initialEnv: {},
      exportNames: ["dice"],
      solution: "dice = 乱数(1, 6)",
      hint1: "乱数(1, 6) で 1〜6 の整数がランダムに出ます。",
      hint2: "dice = 乱数(1, 6) を選んで実行しよう！",
      terms: [
        { token: "乱数(1, 6)", meaning: "1以上6以下の整数をランダムに1つ生成する関数" }
      ]
    },
    lv9_2: {
      initialCode: "trials = 1\nheads = 0\ni を 0 から trials - 1 まで 1 ずつ増やしながら繰り返す:\n    coin = 乱数(0, 1)\n    もし coin == 1 ならば:\n        heads += 0\nrate = heads / trials",
      quickChips: ["trials = 100", "heads += 1"],
      initialEnv: {},
      exportNames: ["trials", "heads", "rate"],
      solution: "trials = 100\nheads = 0\ni を 0 から trials - 1 まで 1 ずつ増やしながら繰り返す:\n    coin = 乱数(0, 1)\n    もし coin == 1 ならば:\n        heads += 1\nrate = heads / trials",
      hint1: "trials を 100、heads += 1 に直します。",
      hint2: "2か所を直して100回実験してみよう！",
      terms: [
        { token: "乱数(0, 1)", meaning: "0と1を等確率で出すコインモデル" }
      ]
    },
    lv9_3: {
      initialCode: "n = 200\ninside = 0\ni を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:\n    x = 小数乱数()\n    y = 小数乱数()\n    もし x + y <= 1 ならば:\n        inside += 1\npiApprox = inside / n",
      quickChips: ["x * x + y * y <= 1", "4 * inside / n"],
      initialEnv: {},
      exportNames: ["n", "inside", "piApprox"],
      solution: "n = 200\ninside = 0\ni を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:\n    x = 小数乱数()\n    y = 小数乱数()\n    もし x * x + y * y <= 1 ならば:\n        inside += 1\npiApprox = 4 * inside / n",
      hint1: "円の内側は x*x + y*y <= 1、推定値は 4 倍します。",
      hint2: "2か所を直して円周率を推定しよう！",
      terms: [
        { token: "小数乱数()", meaning: "0以上1未満のランダムな小数を返す（モンテカルロ法の座標に利用）" }
      ]
    },
    lv9_4: {
      initialCode: "queue = 0\nmaxWait = 0\nhistory = []\narrivals の各要素 a について繰り返す:\n    queue += a\n    もし queue > maxWait ならば:\n        maxWait = queue\n    queue = queue - capacity\n    末尾に追加(history, queue)\nwaitLeft = queue",
      quickChips: ["最大(0, queue - capacity)"],
      initialEnv: { arrivals: [3, 4, 2, 1, 2], capacity: 2 },
      exportNames: ["waitLeft", "maxWait", "history"],
      solution: "queue = 0\nmaxWait = 0\nhistory = []\narrivals の各要素 a について繰り返す:\n    queue += a\n    もし queue > maxWait ならば:\n        maxWait = queue\n    queue = 最大(0, queue - capacity)\n    末尾に追加(history, queue)\nwaitLeft = queue",
      hint1: "人数がマイナスにならないよう 最大(0, queue - capacity) を使います。",
      hint2: "queue = 最大(0, queue - capacity) に直そう！",
      terms: [
        { token: "最大(0, ...)", meaning: "0未満にならないよう下限を0にそろえるモデル化処理" }
      ]
    }
  };

  STAGES.forEach(st => {
    if (DNCL_MAP[st.id]) {
      st.dncl = DNCL_MAP[st.id];
    }
  });

  // ===== 2. Lv.10（2次元配列と疑似Web API）＆ Lv.11（データベースSQL）追加 =====
  LEVELS.push(
    { level: 10, title: "Lv.10 APIと表データ", subtitle: "【情報Ⅰ発展・Ⅱ】2次元配列（表）とWeb API(JSON)の活用" },
    { level: 11, title: "Lv.11 SQLデータベース", subtitle: "【情報Ⅰ・Ⅱ】データベースの抽出・並べ替え・集計・JOIN" }
  );

  const EXTRA_STAGES = [
    // ==================== Lv.10：2次元配列と疑似Web API ====================
    {
      id: "lv10_1",
      level: 10,
      stepNum: 1,
      roomTitle: "Lv.10-1：表データ（2次元配列）を読む",
      stageLabel: "Lv.10 - Step 1",
      skillTag: "2次元配列 grid[行][列]",
      inputType: "blocks",
      sceneType: "panel_scanner",
      story: "情報Ⅱエリアに突入！表計算のような「2次元配列」grid = [[10, 20, 30], [40, 50, 60]] が表示されている。上から「1行目（2段目）」の左から「2列目（3つ目）」にある 60 を取り出そう！",
      mission: "2次元配列 grid から「インデックス1行目・2列目」の値 60 を取り出して val に代入しよう。",
      hotspots: [
        {
          id: "gridMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🧮",
          label: "2次元配列マップ",
          memo: "0行目:[10,20,30] / 1行目:[40,50,60] → grid[1][2] = 60",
          text: "『表データは [行番号][列番号] の2つで指定する！どちらも 0始まり なので 2段目・3つ目は grid[1][2] だ！』"
        }
      ],
      js: {
        initialCode: "",
        blocks: [
          { label: "📦 1行目・2列目 (60) を取り出す", code: "let val = grid[1][2];" },
          { label: "🧱 ダミー：grid[2][1] を取り出す", code: "let val = grid[2][1];" }
        ],
        quickChips: ["let val = grid[1][2];"],
        initialEnv: { grid: [[10, 20, 30], [40, 50, 60]] },
        exportNames: ["val"],
        solution: "let val = grid[1][2];",
        hint1: "行も列も 0 から数えます。grid[1] が [40, 50, 60]、その [2] 番目が 60 です。",
        hint2: "let val = grid[1][2]; を選んで実行しよう！",
        terms: [
          { token: "grid[行][列]", meaning: "配列の中に配列が入った「2次元配列（表）」の特定のマスを取り出す書き方" }
        ]
      },
      python: {
        initialCode: "",
        blocks: [
          { label: "📦 1行目・2列目 (60) を取り出す", code: "val = grid[1][2]" },
          { label: "🧱 ダミー：grid[2][1] を取り出す", code: "val = grid[2][1]" }
        ],
        quickChips: ["val = grid[1][2]"],
        initialEnv: { grid: [[10, 20, 30], [40, 50, 60]] },
        exportNames: ["val"],
        solution: "val = grid[1][2]",
        hint1: "grid[1] が [40, 50, 60]、その中の [2] が 60 です。",
        hint2: "val = grid[1][2] を選んで実行しよう！",
        terms: [
          { token: "grid[行][列]", meaning: "リストの中にリストが入った「2次元リスト（表）」の要素を取り出す書き方" }
        ]
      },
      dncl: {
        initialCode: "",
        blocks: [
          { label: "📦 1行目・2列目 (60) を取り出す", code: "val = grid[1][2]" },
          { label: "🧱 ダミー：grid[2][1] を取り出す", code: "val = grid[2][1]" }
        ],
        quickChips: ["val = grid[1][2]"],
        initialEnv: { grid: [[10, 20, 30], [40, 50, 60]] },
        exportNames: ["val"],
        solution: "val = grid[1][2]",
        hint1: "共通テストでも頻出の2次元配列！行→列の順に [1][2] と書きます。",
        hint2: "val = grid[1][2] を選んで実行しよう！",
        terms: [
          { token: "grid[1][2]", meaning: "2次元配列から「1行目の2列目」を取り出す添字指定" }
        ]
      },
      validate(engine, lang, code) {
        const r = engine.run(lang, code, { grid: [[10, 20, 30], [40, 50, 60]] }, ["val"]);
        if (!r.ok) return { pass: false, logs: r.logs, msg: r.error, screenText: "ERR" };
        if (r.vars.val !== 60) {
          return { pass: false, logs: r.logs, msg: `val が ${r.vars.val} です（60 になるはず）。[行][列] の順番を確認しよう！`, screenText: String(r.vars.val) };
        }
        return { pass: true, logs: r.logs, msg: "表の右下「60」を正確に取得！2次元配列の読み方をマスターした！", screenText: "VAL 60" };
      },
      crossLangNote: "画像データ（ピクセルの縦×横）や成績表・座席表もプログラムの中ではすべて2次元配列で扱います！"
    },

    {
      id: "lv10_2",
      level: 10,
      stepNum: 2,
      roomTitle: "Lv.10-2：表全体のデータを2重ループで集計",
      stageLabel: "Lv.10 - Step 2",
      skillTag: "2次元配列の2重ループ集計",
      inputType: "hybrid",
      sceneType: "conveyor_robot",
      story: "3クラス分のテスト結果表 table = [[10, 20], [30, 40], [5, 15]] がある。表の中に入っているすべての数字を足した合計 total（120）を2重ループで求めよう！",
      mission: "行ループ（row）の中に列ループ（val）を入れて、表のすべての数字を total に足し合わせよう。",
      hotspots: [
        {
          id: "sum2dMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "📊",
          label: "表集計メモ",
          memo: "外ループで行 row を取り出し、内ループで row の中身 val を total += val",
          text: "『1つ目の for で「1行分の配列 row」を取り出し、2つ目の for でその中の数字 val を1個ずつ total に足す！』"
        }
      ],
      js: {
        initialCode: "// 内側のループで row の各要素 val を total に足そう\nlet total = 0;\nfor (let row of table) {\n  for (let val of row) {\n    total += 0;\n  }\n}",
        quickChips: ["total += val;"],
        initialEnv: { table: [[10, 20], [30, 40], [5, 15]] },
        exportNames: ["total"],
        solution: "let total = 0;\nfor (let row of table) {\n  for (let val of row) {\n    total += val;\n  }\n}",
        hint1: "今「total += 0;」となっていて何も足されていません。",
        hint2: "「total += val;」に書き換えると 10+20+30+40+5+15 = 120 になります！",
        terms: [
          { token: "2次元配列の2重ループ", meaning: "外側で行 row を取り出し、内側で各マス val を処理する表計算の基本構造" }
        ]
      },
      python: {
        initialCode: "# 内側のループで row の各要素 val を total に足そう\ntotal = 0\nfor row in table:\n    for val in row:\n        total += 0",
        quickChips: ["        total += val"],
        initialEnv: { table: [[10, 20], [30, 40], [5, 15]] },
        exportNames: ["total"],
        solution: "total = 0\nfor row in table:\n    for val in row:\n        total += val",
        hint1: "今「total += 0」となっていて何も足されていません。",
        hint2: "「        total += val」に書き換えると 120 になります！",
        terms: [
          { token: "for row in table: → for val in row:", meaning: "行の取り出しと列の取り出しを2段重ねて全マスを走査する書き方" }
        ]
      },
      dncl: {
        initialCode: "total = 0\ntable の各要素 row について繰り返す:\n    row の各要素 val について繰り返す:\n        total += 0",
        quickChips: ["        total += val"],
        initialEnv: { table: [[10, 20], [30, 40], [5, 15]] },
        exportNames: ["total"],
        solution: "total = 0\ntable の各要素 row について繰り返す:\n    row の各要素 val について繰り返す:\n        total += val",
        hint1: "total += 0 の 0 を val に直します。",
        hint2: "        total += val にすれば全マス合計 120 になります！",
        terms: [
          { token: "表の全要素走査", meaning: "行ループと列ループの組み合わせで表全体の合計を計算する" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { table: [[10, 20], [30, 40], [5, 15]] }, ["total"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error, screenText: "ERR" };
        if (r1.vars.total !== 120) {
          return { pass: false, logs: r1.logs, msg: `total が ${r1.vars.total} です（120 になるはず）。内側のループで val を足そう！`, screenText: `${r1.vars.total}` };
        }
        const r2 = engine.run(lang, code, { table: [[1, 2], [3, 4]] }, ["total"]);
        if (!r2.ok || r2.vars.total !== 10) {
          return { pass: false, logs: r2.logs, msg: "別の表 [[1,2],[3,4]] でも合計 10 になるよう2重ループで計算しよう！", screenText: "RETRY" };
        }
        return { pass: true, logs: r1.logs, msg: "表データ全マスの合計 120 を一括集計！2次元配列の2重ループをマスターした！", screenText: "SUM 120" };
      },
      crossLangNote: "画像フィルタやゲームのマップ判定も、すべてこの「行→列の2重ループ」で動いています！"
    },

    {
      id: "lv10_3",
      level: 10,
      stepNum: 3,
      roomTitle: "Lv.10-3：Web API から天気JSONを取得する",
      stageLabel: "Lv.10 - Step 3",
      skillTag: "外部Web API連携（JSON取得）",
      inputType: "hybrid",
      sceneType: "vault_json",
      story: "研究所の外部サーバー（疑似Web API）\"/weather\" に天気データがある。プログラムから fetchApi(\"/weather\") を呼び出してJSONを取得し、降水確率 rainChance が 60 以上なら needUmbrella = true/True にしよう！",
      mission: "API \"/weather\" から data を取得し、data の中の rainChance が 60 以上なら needUmbrella を真にする処理を完成させよう。",
      hotspots: [
        {
          id: "apiMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🌐",
          label: "API仕様書 /weather",
          memo: "fetchApi(\"/weather\") → { city: \"LabTown\", weather: \"Rainy\", rainChance: 80, temp: 18 }",
          text: "『外部API \"/weather\" を呼ぶとJSONデータ { city, weather, rainChance, temp } が返る！rainChance >= 60 なら傘が必要！』"
        }
      ],
      js: {
        initialCode: "// API \"/weather\" を呼び出して rainChance をチェックしよう\nlet data = fetchApi(\"/sensors\");\nlet needUmbrella = false;\nif (data.rainChance >= 60) {\n  needUmbrella = true;\n}",
        quickChips: ["fetchApi(\"/weather\")"],
        initialEnv: {},
        exportNames: ["data", "needUmbrella"],
        solution: "let data = fetchApi(\"/weather\");\nlet needUmbrella = false;\nif (data.rainChance >= 60) {\n  needUmbrella = true;\n}",
        hint1: "今 2行目が \"/sensors\"（センサーAPI）になっていて rainChance が入っていません！",
        hint2: "fetchApi(\"/weather\") に直すと、天気JSON（rainChance = 80）が取得できて傘アラートがONになります！",
        terms: [
          { token: "fetchApi(\"/weather\")", meaning: "ネットワーク越しの外部Web APIへリクエストを送り、JSONデータを取得する仕組み" },
          { token: "data.rainChance", meaning: "取得したJSONデータの中から「降水確率（rainChance）」の値を取り出している" }
        ]
      },
      python: {
        initialCode: "# API \"/weather\" を呼び出して rainChance をチェックしよう\ndata = fetchApi(\"/sensors\")\nneedUmbrella = False\nif data[\"rainChance\"] >= 60:\n    needUmbrella = True",
        quickChips: ["fetchApi(\"/weather\")"],
        initialEnv: {},
        exportNames: ["data", "needUmbrella"],
        solution: "data = fetchApi(\"/weather\")\nneedUmbrella = False\nif data[\"rainChance\"] >= 60:\n    needUmbrella = True",
        hint1: "今 2行目が \"/sensors\" になっていて rainChance がありません！",
        hint2: "fetchApi(\"/weather\") に書き換えて実行しよう！",
        terms: [
          { token: "fetchApi(\"/weather\")", meaning: "外部Web APIから天気データ（辞書／JSON）を取得する呼び出し" },
          { token: "data[\"rainChance\"]", meaning: "APIレスポンスの辞書からキー名 \"rainChance\" の値を取り出す" }
        ]
      },
      dncl: {
        initialCode: "data = API取得(\"/sensors\")\nneedUmbrella = 偽\nもし data[\"rainChance\"] >= 60 ならば:\n    needUmbrella = 真",
        quickChips: ["API取得(\"/weather\")"],
        initialEnv: {},
        exportNames: ["data", "needUmbrella"],
        solution: "data = API取得(\"/weather\")\nneedUmbrella = 偽\nもし data[\"rainChance\"] >= 60 ならば:\n    needUmbrella = 真",
        hint1: "取得先を \"/weather\" に変更します。",
        hint2: "data = API取得(\"/weather\") に直そう！",
        terms: [
          { token: "API取得(\"/weather\")", meaning: "外部システム（Web API）が公開しているデータをプログラムから取得して活用する" }
        ]
      },
      validate(engine, lang, code) {
        const r = engine.run(lang, code, {}, ["data", "needUmbrella"]);
        if (!r.ok) return { pass: false, logs: r.logs, msg: r.error, screenText: "API ERR" };
        if (!r.vars.data || r.vars.data.rainChance !== 80) {
          return { pass: false, logs: r.logs, msg: "まだ \"/weather\" のデータが取得できていません！エンドポイント名を確認しよう。", screenText: "WRONG API" };
        }
        if (r.vars.needUmbrella !== true) {
          return { pass: false, logs: r.logs, msg: "rainChance が 80 なのに needUmbrella が真になっていません。", screenText: "NO ALERT" };
        }
        return {
          pass: true,
          logs: [`🌐 API取得: ${JSON.stringify(r.vars.data)}`],
          msg: "Web API \"/weather\" から降水確率80%を受信し、傘アラートを起動した！",
          screenText: "RAIN 80%"
        };
      },
      crossLangNote: "現代のアプリや天気・乗換案内サイトはすべて、この「APIを呼び出してJSONを受け取る」仕組みで動いています（情報Ⅰ発展・情報Ⅱ）。"
    },

    {
      id: "lv10_4",
      level: 10,
      stepNum: 4,
      roomTitle: "Lv.10-4：APIの通信ログから異常ユーザーを抽出",
      stageLabel: "Lv.10 - Step 4",
      skillTag: "API配列データのフィルタ抽出",
      inputType: "hybrid",
      sceneType: "dual_switch",
      story: "入館ログAPI \"/logs\" を呼ぶと、複数人の記録配列 `[{user:\"Ken\", status:\"OK\"}, {user:\"Mika\", status:\"ERROR\"}, ...]` が返ってくる。status が \"ERROR\" の人だけの名前を配列 errorUsers に集めて通報しよう！",
      mission: "fetchApi(\"/logs\") で取得したログをループし、status が \"ERROR\" の人の user 名を errorUsers に追加しよう（Mika, Goro）。",
      hotspots: [
        {
          id: "logsApiMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "📋",
          label: "API仕様書 /logs",
          memo: "記録ごとに status == \"ERROR\" か調べ、配列 errorUsers に user を追加",
          text: "『/logs はオブジェクトの配列を返す！for ループで1件ずつ item を取り、item.status == \"ERROR\" なら errorUsers に item.user を追加しよう！』"
        }
      ],
      js: {
        initialCode: "// status が \"ERROR\" の人の名前を errorUsers に追加しよう\nlet logList = fetchApi(\"/logs\");\nlet errorUsers = [];\nfor (let item of logList) {\n  if (item.status === \"OK\") {\n    errorUsers.push(item.user);\n  }\n}",
        quickChips: ["item.status === \"ERROR\"", "errorUsers.push(item.user);"],
        initialEnv: {},
        exportNames: ["errorUsers"],
        solution: "let logList = fetchApi(\"/logs\");\nlet errorUsers = [];\nfor (let item of logList) {\n  if (item.status === \"ERROR\") {\n    errorUsers.push(item.user);\n  }\n}",
        hint1: "今「item.status === \"OK\"」の正常な人を集めてしまっています！",
        hint2: "\"OK\" を \"ERROR\" に書き換えると [\"Mika\", \"Goro\"] が抽出できます！",
        terms: [
          { token: "errorUsers.push(item.user)", meaning: "見つかったエラー利用者の名前を新しい配列の末尾へ追加するメソッド" },
          { token: "API×配列×条件抽出", meaning: "Web APIから一覧を取得し、必要なデータだけを絞り込む実務王道パターン" }
        ]
      },
      python: {
        initialCode: "# status が \"ERROR\" の人の名前を errorUsers に追加しよう\nlogList = fetchApi(\"/logs\")\nerrorUsers = []\nfor item in logList:\n    if item[\"status\"] == \"OK\":\n        errorUsers.append(item[\"user\"])",
        quickChips: ["item[\"status\"] == \"ERROR\""],
        initialEnv: {},
        exportNames: ["errorUsers"],
        solution: "logList = fetchApi(\"/logs\")\nerrorUsers = []\nfor item in logList:\n    if item[\"status\"] == \"ERROR\":\n        errorUsers.append(item[\"user\"])",
        hint1: "今「\"OK\"」の人を集めてしまっています！",
        hint2: "\"OK\" を \"ERROR\" に直して実行しよう！",
        terms: [
          { token: "errorUsers.append(item[\"user\"])", meaning: "リストの末尾に要素を追加する append() メソッド" }
        ]
      },
      dncl: {
        initialCode: "logList = API取得(\"/logs\")\nerrorUsers = []\nlogList の各要素 item について繰り返す:\n    もし item[\"status\"] == \"OK\" ならば:\n        末尾に追加(errorUsers, item[\"user\"])",
        quickChips: ["\"ERROR\""],
        initialEnv: {},
        exportNames: ["errorUsers"],
        solution: "logList = API取得(\"/logs\")\nerrorUsers = []\nlogList の各要素 item について繰り返す:\n    もし item[\"status\"] == \"ERROR\" ならば:\n        末尾に追加(errorUsers, item[\"user\"])",
        hint1: "\"OK\" を \"ERROR\" に書き換えます。",
        hint2: "もし item[\"status\"] == \"ERROR\" ならば: に直そう！",
        terms: [
          { token: "末尾に追加(配列, 値)", meaning: "配列の最後に新しいデータを追加する手続き" }
        ]
      },
      validate(engine, lang, code) {
        const r = engine.run(lang, code, {}, ["errorUsers"]);
        if (!r.ok) return { pass: false, logs: r.logs, msg: r.error, screenText: "ERR" };
        const eu = r.vars.errorUsers;
        if (!Array.isArray(eu) || eu.join(",") !== "Mika,Goro") {
          return { pass: false, logs: r.logs, msg: `errorUsers が ${engine.formatValue(eu)} でした（["Mika", "Goro"] になるはず）。条件 \"ERROR\" を確認しよう！`, screenText: "WRONG LIST" };
        }
        return {
          pass: true,
          logs: [`🚨 異常ログ抽出: ${eu.join(", ")}`],
          msg: "Lv.10 クリア！APIから取得したJSON配列を絞り込み、データベース室（Lv.11）のロックが解除された！",
          screenText: "LV10 CLEAR"
        };
      },
      crossLangNote: "Web API + 配列ループ + 辞書アクセスを組み合わせると、あらゆるオンラインサービスのデータ処理が書けます！"
    },

    // ==================== Lv.11：データベースとSQL脱出（4ステージ） ====================
    {
      id: "lv11_1",
      level: 11,
      stepNum: 1,
      roomTitle: "Lv.11-1：SQLで必要な行と列を取り出す",
      stageLabel: "Lv.11 - Step 1",
      skillTag: "SQL：SELECT と WHERE（射影・選択）",
      inputType: "hybrid",
      sceneType: "vault_json",
      story: "ついに最終データベース室（情報Ⅰ・Ⅱ）！ここからはデータベース専用の言語「SQL」を使って表からデータを取り出す。社員テーブル staff から役職 role が 'admin' の人の「name と room」だけを取り出そう！",
      mission: "SQL文「SELECT name, room FROM staff WHERE role = 'admin'」が完成するように、SELECT と WHERE の条件を直そう。",
      hotspots: [
        {
          id: "sqlMemo1",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🗄️",
          label: "SQL基礎マニュアル",
          memo: "SELECT 列1, 列2 FROM 表名 WHERE 条件（文字列は 'admin'）",
          text: "『SQLの読み方：SELECT（どの列を見せるか＝射影） FROM（どの表から） WHERE（どの行に絞るか＝選択）！』"
        }
      ],
      _sqlTables: {
        staff: [
          { id: 1, name: "Aoi", role: "staff", room: "Lobby" },
          { id: 2, name: "Ken", role: "admin", room: "Core-1" },
          { id: 3, name: "Mika", role: "guest", room: "Lounge" },
          { id: 4, name: "Ren", role: "admin", room: "Core-2" }
        ]
      },
      _sqlSolution: "SELECT name, room FROM staff WHERE role = 'admin'",
      _sqlInitial: "SELECT name, room FROM staff WHERE role = 'guest'",
      _sqlChips: ["SELECT name, room", "FROM staff", "WHERE role = 'admin'"],
      _sqlTerms: [
        { token: "SELECT 列名", meaning: "表の中から表示したい列だけを取り出す操作（データベース用語で「射影」）" },
        { token: "FROM テーブル名", meaning: "データを探す対象の表（テーブル）を指定する句" },
        { token: "WHERE 条件", meaning: "条件に合う行だけを絞り込む操作（データベース用語で「選択」）" }
      ],
      validate(engine, lang, code) {
        const res = engine.runSql(code, this._sqlTables);
        if (!res.ok) return { pass: false, logs: [], msg: res.error, screenText: "SQL ERR" };
        if (res.columns.join(",").toLowerCase() !== "name,room") {
          return { pass: false, logs: [], msg: `表示列が [${res.columns.join(", ")}] です。「name, room」の2列だけを指定しよう！`, screenText: "COLS?", table: res };
        }
        const names = res.rows.map(r => r.name).join(",");
        if (names !== "Ken,Ren") {
          return { pass: false, logs: [], msg: `抽出された人が [${names || "0件"}] でした（admin の Ken, Ren になるはず）。WHERE role = 'admin' を確認しよう！`, screenText: `${res.rows.length}件`, table: res };
        }
        return {
          pass: true,
          logs: [`SQL実行成功: ${res.rows.length}件抽出`],
          msg: "admin権限の Ken と Ren の部屋を特定！SQLの「選択(WHERE)と射影(SELECT)」をマスターした！",
          screenText: "2 ROWS",
          table: res
        };
      },
      crossLangNote: "SQLは言語（JSやPython）に関係なく世界中のデータベースで共通して使われる標準言語です！"
    },

    {
      id: "lv11_2",
      level: 11,
      stepNum: 2,
      roomTitle: "Lv.11-2：成績順に並べ替える（ORDER BY）",
      stageLabel: "Lv.11 - Step 2",
      skillTag: "SQL：複数条件 AND と ORDER BY DESC",
      inputType: "hybrid",
      sceneType: "panel_scanner",
      story: "合格者テーブル scores から「score が 80以上（score >= 80）」の人の name と score を取り出し、点数が高い順（降順 DESC）に並べ替えて表示しよう！",
      mission: "WHERE score >= 80 と ORDER BY score DESC を設定して、高い点数から順に並べよう。",
      hotspots: [
        {
          id: "orderMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "📶",
          label: "並べ替えマニュアル",
          memo: "高い順（降順）は ORDER BY score DESC、小さい順（昇順）は ASC",
          text: "『ORDER BY 列名 DESC で大きい順（降順）、ASC で小さい順（昇順）に並べ替えられる！』"
        }
      ],
      _sqlTables: {
        scores: [
          { name: "Sora", score: 85 },
          { name: "Hina", score: 72 },
          { name: "Kaito", score: 96 },
          { name: "Yui", score: 80 }
        ]
      },
      _sqlSolution: "SELECT name, score FROM scores WHERE score >= 80 ORDER BY score DESC",
      _sqlInitial: "SELECT name, score FROM scores WHERE score >= 80 ORDER BY score ASC",
      _sqlChips: ["WHERE score >= 80", "ORDER BY score DESC"],
      _sqlTerms: [
        { token: "ORDER BY 列名 DESC", meaning: "検索結果を指定した列の「大きい順（降順＝Descending）」に並べ替える句" },
        { token: "ASC", meaning: "小さい順（昇順＝Ascending）に並べ替える指定" }
      ],
      validate(engine, lang, code) {
        const res = engine.runSql(code, this._sqlTables);
        if (!res.ok) return { pass: false, logs: [], msg: res.error, screenText: "SQL ERR" };
        if (res.columns.join(",").toLowerCase() !== "name,score") {
          return { pass: false, logs: [], msg: "SELECT name, score の2列を指定しよう！", screenText: "COLS?", table: res };
        }
        const order = res.rows.map(r => `${r.name}:${r.score}`).join(",");
        if (order !== "Kaito:96,Sora:85,Yui:80") {
          return { pass: false, logs: [], msg: `現在の順は [${order}] です（80点以上を高い順 Kaito:96, Sora:85, Yui:80 にしよう）。`, screenText: "ORDER?", table: res };
        }
        return {
          pass: true,
          logs: [`点数高い順: ${order}`],
          msg: "Kaito(96)→Sora(85)→Yui(80) の順に抽出完了！ランキング検索もSQLなら1行でできる！",
          screenText: "TOP: 96",
          table: res
        };
      },
      crossLangNote: "ランキング表示や最新順表示（ORDER BY 日時 DESC）はほぼすべてのWebサービスで使われています。"
    },

    {
      id: "lv11_3",
      level: 11,
      stepNum: 3,
      roomTitle: "Lv.11-3：件数を数える集計（COUNT）",
      stageLabel: "Lv.11 - Step 3",
      skillTag: "SQL：集計関数 COUNT(*)",
      inputType: "hybrid",
      sceneType: "badge_reader",
      story: "不正アクセス履歴テーブル access_logs の中から、status が 'DENIED'（拒否）になった件数が「何件あるか」を COUNT(*) で一発集計しよう！",
      mission: "SELECT COUNT(*) FROM access_logs WHERE status = 'DENIED' で拒否件数（3件）を数えよう。",
      hotspots: [
        {
          id: "countSqlMemo",
          x: 68, y: 84, w: 112, h: 80,
          icon: "🔢",
          label: "集計関数メモ",
          memo: "COUNT(*)＝行数、SUM(列)＝合計、AVG(列)＝平均",
          text: "『件数を数えるときは SELECT COUNT(*) FROM 表名 WHERE 条件！100万行あっても一瞬で数えられる！』"
        }
      ],
      _sqlTables: {
        access_logs: [
          { id: 1, user: "Ken", status: "OK" },
          { id: 2, user: "X01", status: "DENIED" },
          { id: 3, user: "X02", status: "DENIED" },
          { id: 4, user: "Aoi", status: "OK" },
          { id: 5, user: "X03", status: "DENIED" }
        ]
      },
      _sqlSolution: "SELECT COUNT(*) FROM access_logs WHERE status = 'DENIED'",
      _sqlInitial: "SELECT COUNT(*) FROM access_logs WHERE status = 'OK'",
      _sqlChips: ["SELECT COUNT(*)", "WHERE status = 'DENIED'"],
      _sqlTerms: [
        { token: "COUNT(*)", meaning: "条件に一致した行が全部で何件あるかを数えて返すSQLの集計関数" },
        { token: "SUM / AVG / MAX / MIN", meaning: "合計・平均・最大・最小もSELECTの中に書くだけで集計できる" }
      ],
      validate(engine, lang, code) {
        const res = engine.runSql(code, this._sqlTables);
        if (!res.ok) return { pass: false, logs: [], msg: res.error, screenText: "SQL ERR" };
        if (!/COUNT\s*\(/i.test(code)) {
          return { pass: false, logs: [], msg: "COUNT(*) を使って件数を集計しよう！", screenText: "NO COUNT", table: res };
        }
        const firstRow = res.rows[0] || {};
        const val = Object.values(firstRow)[0];
        if (val !== 3) {
          return { pass: false, logs: [], msg: `集計結果が ${val} 件でした（DENIED は 3件 あるはずです）。WHERE の条件を確認しよう！`, screenText: `${val}件`, table: res };
        }
        return {
          pass: true,
          logs: ["DENIED件数 = 3件"],
          msg: "不正アクセス 3件 を即座に集計！次はいよいよ最後のデータベース「JOIN（表の結合）」だ！",
          screenText: "COUNT: 3",
          table: res
        };
      },
      crossLangNote: "プログラム側でループを書かなくても、データベース側に COUNT / SUM / AVG を任せるのが高速処理のコツです。"
    },

    {
      id: "lv11_4",
      level: 11,
      stepNum: 4,
      roomTitle: "Lv.11-4 FINAL：2つの表をつなぐ「JOIN」で脱出！",
      stageLabel: "Lv.11 - Step 4 FINAL",
      skillTag: "SQL：表の結合（JOIN）",
      inputType: "hybrid",
      sceneType: "final_hatch",
      story: "最終ミッション！「社員名簿 users（id, name）」と「入館バッジ badges（user_id, room, active）」の2つの別々の表がある。users.id と badges.user_id をつなぎ合わせて、有効バッジ（active = 1）を持つ人の「users.name と badges.room」を取り出せば全課程クリア＆脱出だ！！",
      mission: "JOIN を使って users.id = badges.user_id で2つの表を結合し、badges.active = 1 のレコードを抽出するSQLを完成させよう！",
      hotspots: [
        {
          id: "joinMemo",
          x: 64, y: 80, w: 118, h: 82,
          icon: "🔗",
          label: "リレーショナル結合メモ",
          memo: "FROM users JOIN badges ON users.id = badges.user_id WHERE badges.active = 1",
          text: "『関係データベース（RDB）の真髄！共通のID（users.id = badges.user_id）をノリのようにして2つの表を JOIN（結合）する！』"
        }
      ],
      _sqlTables: {
        users: [
          { id: 1, name: "Aoi" },
          { id: 2, name: "Ken" },
          { id: 3, name: "Mika" }
        ],
        badges: [
          { user_id: 1, room: "Gate-A", active: 0 },
          { user_id: 2, room: "Exit-Hatch", active: 1 },
          { user_id: 3, room: "Lab-B", active: 1 }
        ]
      },
      _sqlSolution: "SELECT users.name, badges.room FROM users JOIN badges ON users.id = badges.user_id WHERE badges.active = 1",
      _sqlInitial: "SELECT users.name, badges.room FROM users JOIN badges ON users.id = badges.room WHERE badges.active = 1",
      _sqlChips: ["ON users.id = badges.user_id", "WHERE badges.active = 1"],
      _sqlTerms: [
        { token: "JOIN ... ON A = B", meaning: "2つの異なる表を、共通のID（主キーと外部キー）を頼りに1つの表へ合体させる「結合」" },
        { token: "リレーショナルデータベース", meaning: "データを重複させず複数の表に分けて管理し、必要なときに JOIN でつなぐ情報Ⅰ・Ⅱの核心技術" }
      ],
      validate(engine, lang, code) {
        const res = engine.runSql(code, this._sqlTables);
        if (!res.ok) return { pass: false, logs: [], msg: res.error, screenText: "SQL ERR" };
        if (res.columns.join(",").toLowerCase() !== "users.name,badges.room") {
          return { pass: false, logs: [], msg: "SELECT users.name, badges.room を指定しよう！", screenText: "COLS?", table: res };
        }
        const pairs = res.rows.map(r => `${r["users.name"]}:${r["badges.room"]}`).join(",");
        if (pairs !== "Ken:Exit-Hatch,Mika:Lab-B") {
          return { pass: false, logs: [], msg: `結合結果が [${pairs || "0件"}] でした（Ken:Exit-Hatch, Mika:Lab-B になるはず）。ON のつなぎ方（users.id = badges.user_id）を確認しよう！`, screenText: "JOIN?", table: res };
        }
        return {
          pass: true,
          logs: [`🔗 JOIN成功: ${pairs}`],
          msg: "2つの表の結合（JOIN）完了！すべての脱出ミッション＆文科省「情報Ⅰ・Ⅱ」プログラミングを完全制覇しました！！",
          screenText: "MASTERED!",
          table: res
        };
      },
      crossLangNote: "お疲れ様でした！JS・Python・共通テスト擬似言語・SQLまで「情報」のプログラミング全領域を体験し終えました！"
    }
  ];

  // SQLステージ（Lv.11）は JS/Python/DNCL どのコースタブからも同一のSQL入力で挑戦できるように設定を展開
  EXTRA_STAGES.forEach(st => {
    if (st._sqlTables) {
      const sqlEnv = deepClone(st._sqlTables);
      const makeSqlLangCfg = () => ({
        initialCode: st._sqlInitial,
        quickChips: st._sqlChips,
        initialEnv: sqlEnv,
        exportNames: [],
        solution: st._sqlSolution,
        hint1: "FROM の後のテーブル名・WHERE の条件・ON の結合列名を1つずつ確かめましょう。",
        hint2: `正解SQL：${st._sqlSolution}`,
        terms: st._sqlTerms,
        isSqlStage: true
      });
      st.js = makeSqlLangCfg();
      st.python = makeSqlLangCfg();
      st.dncl = makeSqlLangCfg();
    }
    STAGES.push(st);
  });
})();
