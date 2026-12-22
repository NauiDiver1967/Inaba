/**
 * コード脱出ラボ：レベル別・累積復習コーナー問題集（Lv.1〜Lv.11 各5問＝計55問）
 * - すべての問題で「自分でキーボード入力」して挑戦する形式
 * - 例：Lv.2 の復習なら Lv.1 の内容も含むなど、下位レベルの内容も組み合わせて定着を図る
 */
(function () {
  "use strict";

  function makeSqlLangConfig(opts) {
    const tables = JSON.parse(JSON.stringify(opts.tables));
    const cfg = {
      initialEnv: tables,
      exportNames: [],
      quickChips: opts.quickChips || ["SELECT ", "FROM ", "WHERE ", "ORDER BY "],
      solution: opts.solution,
      hint1: opts.hint1,
      hint2: opts.hint2,
      terms: opts.terms || [],
      isSqlStage: true
    };
    return { js: cfg, python: cfg, dncl: cfg };
  }

  window.CODE_ESCAPE_REVIEWS = [
    // ==================== Lv.1 復習（5問：Lv.1 表示と順番） ====================
    {
      id: "rev_1_1",
      level: 1,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1",
      title: "文字を画面に表示しよう",
      skillTag: "文字列の出力",
      purpose: "まずはキーボードで1行だけ命令を打ち込んでみよう。文字列を囲むダブルクォート \" \" を忘れずに、画面に \"UNLOCK\" を表示しよう。",
      mission: "画面（出力ログ）に \"UNLOCK\" と表示する命令をキーボードで入力して実行しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["console.log(", "\"UNLOCK\"", ");"],
        solution: "console.log(\"UNLOCK\");",
        hint1: "画面に出す命令は console.log(\"...\"); です。",
        hint2: "console.log(\"UNLOCK\"); とそのまま入力して実行してみよう！",
        terms: [
          { token: "console.log(...)", meaning: "カッコ内の値を画面に出力するJavaScriptの基本命令" },
          { token: "\"UNLOCK\"", meaning: "文字データを表すときは \" \" で囲む" }
        ]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["print(", "\"UNLOCK\"", ")"],
        solution: "print(\"UNLOCK\")",
        hint1: "画面に出す命令は print(\"...\") です。",
        hint2: "print(\"UNLOCK\") と入力して実行してみよう！",
        terms: [
          { token: "print(...)", meaning: "カッコ内の値を画面に出力するPythonの基本関数" },
          { token: "\"UNLOCK\"", meaning: "文字データを表すときは \" \" で囲む" }
        ]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["表示する(", "\"UNLOCK\"", ")"],
        solution: "表示する(\"UNLOCK\")",
        hint1: "共通テスト擬似言語では 表示する(\"...\") を使います。",
        hint2: "表示する(\"UNLOCK\") と入力して実行してみよう！",
        terms: [
          { token: "表示する(...)", meaning: "共通テスト擬似言語で画面に結果を表示する命令" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (res.logs.length !== 1 || res.logs[0] !== "UNLOCK") {
          return { pass: false, logs: res.logs, msg: `出力が「${res.logs.join(" / ") || "(なし)"}」でした。\"UNLOCK\" だけを1行表示しよう！` };
        }
        return { pass: true, logs: res.logs, msg: "正解！文字列の出力コマンドを自分の手で正確に入力できました！" };
      }
    },
    {
      id: "rev_1_2",
      level: 1,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.1",
      title: "足し算の計算結果を表示しよう",
      skillTag: "数値計算の出力",
      purpose: "\"25 + 17\" とクォートで囲むと文字のまま出てしまう。クォートなしで式を書き、コンピュータに計算させた結果 42 を出力しよう。",
      mission: "25 + 17 の計算結果（42）を画面に表示しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["console.log(", "25 + 17", ");"],
        solution: "console.log(25 + 17);",
        hint1: "数字の計算なので \" \" は付けずにカッコの中へ書きます。",
        hint2: "console.log(25 + 17); と入力しよう。",
        terms: [
          { token: "25 + 17", meaning: "クォートを付けないと数値の計算として扱われ 42 になる" }
        ]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["print(", "25 + 17", ")"],
        solution: "print(25 + 17)",
        hint1: "数字の計算なので \" \" は付けずにカッコの中へ書きます。",
        hint2: "print(25 + 17) と入力しよう。",
        terms: [
          { token: "25 + 17", meaning: "クォートを付けないと数値の計算として扱われ 42 になる" }
        ]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["表示する(", "25 + 17", ")"],
        solution: "表示する(25 + 17)",
        hint1: "計算結果を出したいときは \" \" を付けません。",
        hint2: "表示する(25 + 17) と入力しよう。",
        terms: [
          { token: "25 + 17", meaning: "クォートを外すと足し算が計算されて 42 が出力される" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (/42/.test(code) && !/25/.test(code)) {
          return { pass: false, logs: res.logs, msg: "42 を直接書かず、25 + 17 の式を計算させてみよう！" };
        }
        if (res.logs[0] !== "42") {
          return { pass: false, logs: res.logs, msg: `出力が「${res.logs[0] || "(なし)"}」でした。25 + 17 を計算して 42 が出るようにしよう！` };
        }
        return { pass: true, logs: res.logs, msg: "正解！数値と文字列の違いをしっかり使い分けられています！" };
      }
    },
    {
      id: "rev_1_3",
      level: 1,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.1",
      title: "かけ算と引き算の優先順位",
      skillTag: "四則演算（* と -）",
      purpose: "プログラミングではかけ算を「*」で表す。算数と同じくかけ算が先に計算されることを使って、12 * 8 - 6 の結果（90）を表示しよう。",
      mission: "12 * 8 - 6 の計算結果（90）を画面に表示しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["console.log(", " * ", " - ", ");"],
        solution: "console.log(12 * 8 - 6);",
        hint1: "かけ算は半角のアスタリスク「*」を使います。",
        hint2: "console.log(12 * 8 - 6); と入力しよう。",
        terms: [
          { token: "*", meaning: "かけ算を表す演算子。引き算「-」より先に計算される" }
        ]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["print(", " * ", " - ", ")"],
        solution: "print(12 * 8 - 6)",
        hint1: "かけ算は半角のアスタリスク「*」を使います。",
        hint2: "print(12 * 8 - 6) と入力しよう。",
        terms: [
          { token: "*", meaning: "かけ算を表す演算子。引き算「-」より先に計算される" }
        ]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["表示する(", " * ", " - ", ")"],
        solution: "表示する(12 * 8 - 6)",
        hint1: "12 * 8 - 6（または 12 × 8 - 6）を計算させます。",
        hint2: "表示する(12 * 8 - 6) と入力しよう。",
        terms: [
          { token: "* / ×", meaning: "かけ算の記号。足し算・引き算より優先して計算される" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!/[*×]/.test(code)) {
          return { pass: false, logs: res.logs, msg: "90 を直接書かず、12 * 8 - 6 の計算式を書こう！" };
        }
        if (res.logs[0] !== "90") {
          return { pass: false, logs: res.logs, msg: `出力が「${res.logs[0] || "(なし)"}」でした（正解は 90）。式を確かめよう！` };
        }
        return { pass: true, logs: res.logs, msg: "正解！四則演算の記号もバッチリです！" };
      }
    },
    {
      id: "rev_1_4",
      level: 1,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.1",
      title: "2行を順番に出力する（順次構造）",
      skillTag: "上から順番に実行",
      purpose: "プログラムは書いた順番に上から1行ずつ動く。1行目に \"STEP1\"、2行目に \"CLEAR\" が表示されるよう2行入力しよう。",
      mission: "1行目に \"STEP1\"、2行目に \"CLEAR\" を順番に画面へ表示しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["console.log(\"STEP1\");", "console.log(\"CLEAR\");"],
        solution: "console.log(\"STEP1\");\nconsole.log(\"CLEAR\");",
        hint1: "console.log(...); を2行続けて書きます。",
        hint2: "1行目：console.log(\"STEP1\");\n2行目：console.log(\"CLEAR\");",
        terms: [
          { token: "順次構造", meaning: "命令が書かれた上から下へ1行ずつ順に実行される基本構造" }
        ]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["print(\"STEP1\")", "print(\"CLEAR\")"],
        solution: "print(\"STEP1\")\nprint(\"CLEAR\")",
        hint1: "print(...) を2行続けて書きます。",
        hint2: "1行目：print(\"STEP1\")\n2行目：print(\"CLEAR\")",
        terms: [
          { token: "順次構造", meaning: "命令が書かれた上から下へ1行ずつ順に実行される基本構造" }
        ]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["表示する(\"STEP1\")", "表示する(\"CLEAR\")"],
        solution: "表示する(\"STEP1\")\n表示する(\"CLEAR\")",
        hint1: "表示する(...) を2行続けて書きます。",
        hint2: "1行目：表示する(\"STEP1\")\n2行目：表示する(\"CLEAR\")",
        terms: [
          { token: "順次構造", meaning: "命令が書かれた上から下へ1行ずつ順に実行される基本構造" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (res.logs.length !== 2 || res.logs[0] !== "STEP1" || res.logs[1] !== "CLEAR") {
          return { pass: false, logs: res.logs, msg: `出力が [${res.logs.join(", ")}] でした。1行目 STEP1、2行目 CLEAR になるよう2行書こう！` };
        }
        return { pass: true, logs: res.logs, msg: "正解！上から順番に動く「順次構造」を再現できました！" };
      }
    },
    {
      id: "rev_1_5",
      level: 1,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1",
      title: "文字列とわり算・足し算の合わせ技",
      skillTag: "Lv.1 総まとめ",
      purpose: "Lv.1の総まとめ！1行目には文字 \"CODE\" を、2行目にはわり算を含む式 100 / 4 + 5 の答え（30）を表示しよう。",
      mission: "1行目に \"CODE\"、2行目に 100 / 4 + 5 の計算結果（30）を表示しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["console.log(", "\"CODE\"", "100 / 4 + 5", ");"],
        solution: "console.log(\"CODE\");\nconsole.log(100 / 4 + 5);",
        hint1: "わり算は半角のスラッシュ「/」です。1行目は文字列、2行目は数値の式を書きます。",
        hint2: "console.log(\"CODE\");\nconsole.log(100 / 4 + 5);",
        terms: [
          { token: "/", meaning: "プログラミングでわり算（÷）を表す記号" }
        ]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["print(", "\"CODE\"", "100 / 4 + 5", ")"],
        solution: "print(\"CODE\")\nprint(100 / 4 + 5)",
        hint1: "わり算は「/」です。100 / 4 は 25、+ 5 で 30 になります。",
        hint2: "print(\"CODE\")\nprint(100 / 4 + 5)",
        terms: [
          { token: "/", meaning: "わり算を表す記号（Pythonでは整数どうしでも小数の 25.0 になることがあります）" }
        ]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["表示する(", "\"CODE\"", "100 / 4 + 5", ")"],
        solution: "表示する(\"CODE\")\n表示する(100 / 4 + 5)",
        hint1: "1行目に文字列 \"CODE\"、2行目に式 100 / 4 + 5 を表示します。",
        hint2: "表示する(\"CODE\")\n表示する(100 / 4 + 5)",
        terms: [
          { token: "/ ÷", meaning: "わり算を表す演算子" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!/[\/÷]/.test(code)) {
          return { pass: false, logs: res.logs, msg: "30 を直接書かず、100 / 4 + 5 の式を計算させよう！" };
        }
        if (res.logs.length !== 2 || res.logs[0] !== "CODE" || Number(res.logs[1]) !== 30) {
          return { pass: false, logs: res.logs, msg: `出力が [${res.logs.join(", ")}] でした。1行目に CODE、2行目に 30 が出るようにしよう！` };
        }
        return { pass: true, logs: res.logs, msg: "Lv.1 キーボード復習 全5問クリア！次の Lv.2 へ進めます！" };
      }
    },

    // ==================== Lv.2 復習（5問：Lv.1 ＋ Lv.2 変数と計算） ====================
    {
      id: "rev_2_1",
      level: 2,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1（下位復習）",
      title: "【下位復習 Lv.1】文字と計算を2行で出力",
      skillTag: "Lv.1 基礎の定着",
      purpose: "まずは Lv.1 の復習から！1行目に \"CHECK\"、2行目にかけ算 15 * 4 の答え（60）をキーボードで書いて表示しよう。",
      mission: "1行目に \"CHECK\"、2行目に 15 * 4 の結果（60）を出力しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["console.log(", "\"CHECK\"", "15 * 4", ");"],
        solution: "console.log(\"CHECK\");\nconsole.log(15 * 4);",
        hint1: "1行目は文字なので \" \" で囲み、2行目は計算なので \" \" を外します。",
        hint2: "console.log(\"CHECK\");\nconsole.log(15 * 4);",
        terms: [{ token: "順次実行＋計算", meaning: "Lv.1の基本：1行ずつ文字や計算を出力できる" }]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["print(", "\"CHECK\"", "15 * 4", ")"],
        solution: "print(\"CHECK\")\nprint(15 * 4)",
        hint1: "1行目は \"CHECK\"、2行目は 15 * 4 を print します。",
        hint2: "print(\"CHECK\")\nprint(15 * 4)",
        terms: [{ token: "順次実行＋計算", meaning: "Lv.1の基本：1行ずつ文字や計算を出力できる" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["表示する(", "\"CHECK\"", "15 * 4", ")"],
        solution: "表示する(\"CHECK\")\n表示する(15 * 4)",
        hint1: "1行目は \"CHECK\"、2行目は 15 * 4 を 表示する(...) に書きます。",
        hint2: "表示する(\"CHECK\")\n表示する(15 * 4)",
        terms: [{ token: "順次実行＋計算", meaning: "Lv.1の基本：1行ずつ文字や計算を出力できる" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!/[*×]/.test(code)) return { pass: false, logs: res.logs, msg: "60 を直書きせず 15 * 4 を計算させよう！" };
        if (res.logs.length !== 2 || res.logs[0] !== "CHECK" || Number(res.logs[1]) !== 60) {
          return { pass: false, logs: res.logs, msg: `出力が [${res.logs.join(", ")}] でした（CHECK と 60 の2行になるはず）。` };
        }
        return { pass: true, logs: res.logs, msg: "下位レベル Lv.1 の知識がしっかり定着しています！" };
      }
    },
    {
      id: "rev_2_2",
      level: 2,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.2",
      title: "変数に値を入れて画面に表示しよう",
      skillTag: "変数定義と出力",
      purpose: "変数 code という名前の箱を作り、そこに数値 2026 を入れる。そして Lv.1 で学んだ表示命令で変数 code の中身を画面に出そう。",
      mission: "変数 code に数値 2026 を代入し、画面に 2026 を表示しよう。",
      js: {
        initialEnv: {},
        exportNames: ["code"],
        quickChips: ["let code = 2026;", "console.log(code);"],
        solution: "let code = 2026;\nconsole.log(code);",
        hint1: "変数を作るときは let 変数名 = 値; です。表示するときは \"code\" ではなく code と書きます。",
        hint2: "let code = 2026;\nconsole.log(code);",
        terms: [
          { token: "let code = 2026;", meaning: "code という箱を作って 2026 をしまう宣言" },
          { token: "console.log(code)", meaning: "\" \" を付けずに書くと変数の中身（2026）が表示される" }
        ]
      },
      python: {
        initialEnv: {},
        exportNames: ["code"],
        quickChips: ["code = 2026", "print(code)"],
        solution: "code = 2026\nprint(code)",
        hint1: "Pythonでは let は不要で、変数名 = 値 と書きます。",
        hint2: "code = 2026\nprint(code)",
        terms: [
          { token: "code = 2026", meaning: "code という箱を作って 2026 をしまう" },
          { token: "print(code)", meaning: "\" \" を付けずに書くと変数の中身（2026）が表示される" }
        ]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["code"],
        quickChips: ["code = 2026", "表示する(code)"],
        solution: "code = 2026\n表示する(code)",
        hint1: "code = 2026（または code ← 2026）で代入し、表示する(code) で出力します。",
        hint2: "code = 2026\n表示する(code)",
        terms: [
          { token: "code = 2026 / code ← 2026", meaning: "変数 code に 2026 を代入する" }
        ]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["code"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (res.vars.code !== 2026) {
          return { pass: false, logs: res.logs, msg: `変数 code が ${engine.formatValue(res.vars.code)} でした（2026 にしよう）。` };
        }
        if (res.logs[0] !== "2026") {
          return { pass: false, logs: res.logs, msg: `変数 code を画面に表示（console.log / print / 表示する）しよう！` };
        }
        return { pass: true, logs: res.logs, msg: "正解！変数の代入と表示の組み合わせが完璧です！" };
      }
    },
    {
      id: "rev_2_3",
      level: 2,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.2",
      title: "箱の中身を足して上書き更新しよう",
      skillTag: "変数の上書き更新（+=）",
      purpose: "あらかじめ変数 score = 50 が用意されている。ここに 35 を足して変数 score を 85 に更新し、さらに更新後の score を表示しよう。",
      mission: "用意された score（50）に 35 を足して更新（85）し、画面に表示しよう（let は不要）。",
      js: {
        initialEnv: { score: 50 },
        exportNames: ["score"],
        quickChips: ["score += 35;", "console.log(score);"],
        solution: "score += 35;\nconsole.log(score);",
        hint1: "すでにある箱を更新するので let は付けず、score = score + 35; または score += 35; と書きます。",
        hint2: "score += 35;\nconsole.log(score);",
        terms: [
          { token: "score += 35", meaning: "「score = score + 35」と同じ意味。今の値に35を足して上書きする" }
        ]
      },
      python: {
        initialEnv: { score: 50 },
        exportNames: ["score"],
        quickChips: ["score += 35", "print(score)"],
        solution: "score += 35\nprint(score)",
        hint1: "score = score + 35 または score += 35 のあとに print(score) を書きます。",
        hint2: "score += 35\nprint(score)",
        terms: [
          { token: "score += 35", meaning: "今の score に 35 を足して上書きする省略記法" }
        ]
      },
      dncl: {
        initialEnv: { score: 50 },
        exportNames: ["score"],
        quickChips: ["score += 35", "表示する(score)"],
        solution: "score += 35\n表示する(score)",
        hint1: "score = score + 35 または score += 35 を書いて表示する(score) を呼びます。",
        hint2: "score += 35\n表示する(score)",
        terms: [
          { token: "score += 35", meaning: "変数の中身を35増やして更新する" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { score: 50 }, ["score"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.score !== 85 || r1.logs[0] !== "85") {
          return { pass: false, logs: r1.logs, msg: `score=${r1.vars.score}, 出力=${r1.logs[0]} でした。score を +35 して 85 を表示しよう！` };
        }
        const r2 = engine.run(lang, code, { score: 10 }, ["score"]);
        if (!r2.ok || r2.vars.score !== 45) {
          return { pass: false, logs: r2.logs, msg: "85 を直接代入せず、元の score に 35 を足す計算を書こう！" };
        }
        return { pass: true, logs: r1.logs, msg: "正解！変数の更新と出力がスムーズに書けました！" };
      }
    },
    {
      id: "rev_2_4",
      level: 2,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.2",
      title: "2つの変数どうしを計算して出力",
      skillTag: "変数どうしの演算",
      purpose: "単価 price と個数 qty が用意されている。2つをかけ算して変数 total を作り、その結果を画面に表示しよう。",
      mission: "price * qty の結果を新しい変数 total に入れ、画面に total を表示しよう。",
      js: {
        initialEnv: { price: 180, qty: 4 },
        exportNames: ["total"],
        quickChips: ["let total = price * qty;", "console.log(total);"],
        solution: "let total = price * qty;\nconsole.log(total);",
        hint1: "数字の 180 や 4 ではなく、変数名 price と qty を使ってかけ算します。",
        hint2: "let total = price * qty;\nconsole.log(total);",
        terms: [
          { token: "price * qty", meaning: "変数どうしを計算すれば、元の値が変わっても正しい合計が出る" }
        ]
      },
      python: {
        initialEnv: { price: 180, qty: 4 },
        exportNames: ["total"],
        quickChips: ["total = price * qty", "print(total)"],
        solution: "total = price * qty\nprint(total)",
        hint1: "total = price * qty と書いたあと print(total) で表示します。",
        hint2: "total = price * qty\nprint(total)",
        terms: [
          { token: "price * qty", meaning: "変数どうしを計算すれば、単価や個数が変わっても同じ式で動く" }
        ]
      },
      dncl: {
        initialEnv: { price: 180, qty: 4 },
        exportNames: ["total"],
        quickChips: ["total = price * qty", "表示する(total)"],
        solution: "total = price * qty\n表示する(total)",
        hint1: "total = price * qty を計算して、表示する(total) で表示します。",
        hint2: "total = price * qty\n表示する(total)",
        terms: [
          { token: "price * qty", meaning: "変数どうしをかけ算して別の変数 total に入れる" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { price: 180, qty: 4 }, ["total"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.total !== 720 || r1.logs[0] !== "720") {
          return { pass: false, logs: r1.logs, msg: `total=${r1.vars.total}, 出力=${r1.logs[0]} でした（720 のはず）。` };
        }
        const r2 = engine.run(lang, code, { price: 250, qty: 3 }, ["total"]);
        if (!r2.ok || r2.vars.total !== 750) {
          return { pass: false, logs: r2.logs, msg: "720 を直書きせず price * qty で計算しよう！" };
        }
        return { pass: true, logs: r1.logs, msg: "正解！別の値でも動く計算式が書けました！" };
      }
    },
    {
      id: "rev_2_5",
      level: 2,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.2",
      title: "文字を数値へ型変換して足し算＆出力",
      skillTag: "型変換と計算出力",
      purpose: "文字列 numA = \"30\" と数値 numB = 12 がある。そのまま足すと \"3012\" やエラーになるため、numA を数値へ変換してから numB と足して変数 sum を作り、表示しよう。",
      mission: "numA を数値に変換して numB と足した変数 sum を作り、画面に sum を表示しよう。",
      js: {
        initialEnv: { numA: "30", numB: 12 },
        exportNames: ["sum"],
        quickChips: ["let sum = Number(numA) + numB;", "console.log(sum);"],
        solution: "let sum = Number(numA) + numB;\nconsole.log(sum);",
        hint1: "JavaScriptで文字列を数値に変換するには Number(numA) を使います。",
        hint2: "let sum = Number(numA) + numB;\nconsole.log(sum);",
        terms: [
          { token: "Number(文字列)", meaning: "\"30\" のような文字を数値 30 に変換する" }
        ]
      },
      python: {
        initialEnv: { numA: "30", numB: 12 },
        exportNames: ["sum"],
        quickChips: ["sum = int(numA) + numB", "print(sum)"],
        solution: "sum = int(numA) + numB\nprint(sum)",
        hint1: "Pythonで文字列を整数に変換するには int(numA) を使います。",
        hint2: "sum = int(numA) + numB\nprint(sum)",
        terms: [
          { token: "int(文字列)", meaning: "\"30\" のような文字を整数 30 に変換する" }
        ]
      },
      dncl: {
        initialEnv: { numA: "30", numB: 12 },
        exportNames: ["sum"],
        quickChips: ["sum = 整数(numA) + numB", "表示する(sum)"],
        solution: "sum = 整数(numA) + numB\n表示する(sum)",
        hint1: "共通テスト擬似言語では 整数(numA) で整数に変換できます。",
        hint2: "sum = 整数(numA) + numB\n表示する(sum)",
        terms: [
          { token: "整数(文字列)", meaning: "\"30\" を数値の 30 に変換する型変換関数" }
        ]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { numA: "30", numB: 12 }, ["sum"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.sum !== 42 || r1.logs[0] !== "42") {
          return { pass: false, logs: r1.logs, msg: `sum=${engine.formatValue(r1.vars.sum)}, 出力=${r1.logs[0]} でした（数値 42 のはず）。型変換関数を使おう！` };
        }
        const r2 = engine.run(lang, code, { numA: "15", numB: 20 }, ["sum"]);
        if (!r2.ok || r2.vars.sum !== 35) {
          return { pass: false, logs: r2.logs, msg: "42 を直書きせず numA を型変換して numB と足そう！" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.2 キーボード復習 全5問クリア！Lv.1＋Lv.2 の基礎が完璧です！" };
      }
    },

    // ==================== Lv.3 復習（5問：Lv.1〜Lv.2 ＋ Lv.3 条件分岐 if） ====================
    {
      id: "rev_3_1",
      level: 3,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1〜Lv.2（下位復習）",
      title: "【下位復習 Lv.1〜2】変数計算と出力",
      skillTag: "Lv.1〜2 の確認",
      purpose: "まずは Lv.1〜Lv.2 の復習！変数 base と bonus が用意されている。base を 2倍して bonus を足した値 power を作り、画面に表示しよう。",
      mission: "変数 power = base * 2 + bonus を作り、画面に表示しよう。",
      js: {
        initialEnv: { base: 40, bonus: 15 },
        exportNames: ["power"],
        quickChips: ["let power = base * 2 + bonus;", "console.log(power);"],
        solution: "let power = base * 2 + bonus;\nconsole.log(power);",
        hint1: "let power = ... で変数を作り、console.log(power); で表示します。",
        hint2: "let power = base * 2 + bonus;\nconsole.log(power);",
        terms: [{ token: "変数の計算と表示", meaning: "Lv.1・Lv.2の土台となるデータ加工と出力" }]
      },
      python: {
        initialEnv: { base: 40, bonus: 15 },
        exportNames: ["power"],
        quickChips: ["power = base * 2 + bonus", "print(power)"],
        solution: "power = base * 2 + bonus\nprint(power)",
        hint1: "power = base * 2 + bonus のあと print(power) を書きます。",
        hint2: "power = base * 2 + bonus\nprint(power)",
        terms: [{ token: "変数の計算と表示", meaning: "Lv.1・Lv.2の土台となるデータ加工と出力" }]
      },
      dncl: {
        initialEnv: { base: 40, bonus: 15 },
        exportNames: ["power"],
        quickChips: ["power = base * 2 + bonus", "表示する(power)"],
        solution: "power = base * 2 + bonus\n表示する(power)",
        hint1: "power = base * 2 + bonus を書いて 表示する(power) で出します。",
        hint2: "power = base * 2 + bonus\n表示する(power)",
        terms: [{ token: "変数の計算と表示", meaning: "Lv.1・Lv.2の土台となるデータ加工と出力" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { base: 40, bonus: 15 }, ["power"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.power !== 95 || r1.logs[0] !== "95") {
          return { pass: false, logs: r1.logs, msg: `power=${r1.vars.power}, 出力=${r1.logs[0]} でした（95 のはず）。` };
        }
        const r2 = engine.run(lang, code, { base: 10, bonus: 5 }, ["power"]);
        if (!r2.ok || r2.vars.power !== 25) return { pass: false, logs: r2.logs, msg: "変数 base と bonus を使って計算しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！下位レベルの計算・出力も完璧です！" };
      }
    },
    {
      id: "rev_3_2",
      level: 3,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.3",
      title: "温度が30以上なら警告に変える（if）",
      skillTag: "基本の if 文",
      purpose: "変数 temp と alert（初期値 \"SAFE\"）がある。temp が 30 以上（>= 30）のときだけ alert を \"HOT\" に書き換えよう。",
      mission: "if を使って、temp >= 30 のときだけ alert = \"HOT\" に更新しよう。",
      js: {
        initialEnv: { temp: 34, alert: "SAFE" },
        exportNames: ["alert"],
        quickChips: ["if (temp >= 30) {", "  alert = \"HOT\";", "}"],
        solution: "if (temp >= 30) {\n  alert = \"HOT\";\n}",
        hint1: "JSのif文は if (条件) { 処理 } と書きます。alert は既にあるので let は付けません。",
        hint2: "if (temp >= 30) {\n  alert = \"HOT\";\n}",
        terms: [{ token: "if (条件) { ... }", meaning: "条件が成り立つときだけ中の処理を実行する" }]
      },
      python: {
        initialEnv: { temp: 34, alert: "SAFE" },
        exportNames: ["alert"],
        quickChips: ["if temp >= 30:", "    alert = \"HOT\""],
        solution: "if temp >= 30:\n    alert = \"HOT\"",
        hint1: "Pythonはコロンのあとに次の行をスペース4個で字下げします。",
        hint2: "if temp >= 30:\n    alert = \"HOT\"",
        terms: [{ token: "if 条件: ＋ 字下げ", meaning: "インデントされた行だけが条件成立時に動く" }]
      },
      dncl: {
        initialEnv: { temp: 34, alert: "SAFE" },
        exportNames: ["alert"],
        quickChips: ["もし temp >= 30 ならば:", "    alert = \"HOT\""],
        solution: "もし temp >= 30 ならば:\n    alert = \"HOT\"",
        hint1: "「もし temp >= 30 ならば:」の次の行を字下げして alert = \"HOT\" を書きます。",
        hint2: "もし temp >= 30 ならば:\n    alert = \"HOT\"",
        terms: [{ token: "もし 条件 ならば:", meaning: "共通テスト擬似言語の条件分岐文" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { temp: 34, alert: "SAFE" }, ["alert"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.alert !== "HOT") return { pass: false, logs: r1.logs, msg: `temp=34 のとき alert が ${r1.vars.alert} でした（\"HOT\" のはず）。` };
        const r2 = engine.run(lang, code, { temp: 25, alert: "SAFE" }, ["alert"]);
        if (!r2.ok || r2.vars.alert !== "SAFE") return { pass: false, logs: r2.logs, msg: "temp=25 のときは \"SAFE\" のまま保つよう if の中に書こう！" };
        const r3 = engine.run(lang, code, { temp: 30, alert: "SAFE" }, ["alert"]);
        if (!r3.ok || r3.vars.alert !== "HOT") return { pass: false, logs: r3.logs, msg: "30ちょうどを含む「>= 30（以上）」になっているか確認しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！境界値（30以上）も正しく判定できています！" };
      }
    },
    {
      id: "rev_3_3",
      level: 3,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.3",
      title: "if / else で表示を切り替える",
      skillTag: "二択分岐（if / else）＋出力",
      purpose: "変数 point が用意されている。Lv.1 の画面表示と Lv.3 の二択分岐を組み合わせ、60 以上なら \"PASS\"、そうでなければ \"RETRY\" を表示しよう。",
      mission: "point >= 60 なら \"PASS\"、そうでなければ \"RETRY\" を画面に表示しよう。",
      js: {
        initialEnv: { point: 55 },
        exportNames: [],
        quickChips: ["if (point >= 60) {", "} else {", "console.log("],
        solution: "if (point >= 60) {\n  console.log(\"PASS\");\n} else {\n  console.log(\"RETRY\");\n}",
        hint1: "if (...) { ... } else { ... } の両方に console.log を書きます。",
        hint2: "if (point >= 60) {\n  console.log(\"PASS\");\n} else {\n  console.log(\"RETRY\");\n}",
        terms: [{ token: "if / else", meaning: "条件が真なら上、偽なら下の処理へ分かれる2択構造" }]
      },
      python: {
        initialEnv: { point: 55 },
        exportNames: [],
        quickChips: ["if point >= 60:", "else:", "    print("],
        solution: "if point >= 60:\n    print(\"PASS\")\nelse:\n    print(\"RETRY\")",
        hint1: "if point >= 60: と else: の両方に字下げして print(...) を書きます。",
        hint2: "if point >= 60:\n    print(\"PASS\")\nelse:\n    print(\"RETRY\")",
        terms: [{ token: "if / else:", meaning: "条件が真なら上、偽なら else のブロックが動く" }]
      },
      dncl: {
        initialEnv: { point: 55 },
        exportNames: [],
        quickChips: ["もし point >= 60 ならば:", "そうでなければ:", "    表示する("],
        solution: "もし point >= 60 ならば:\n    表示する(\"PASS\")\nそうでなければ:\n    表示する(\"RETRY\")",
        hint1: "「もし ... ならば:」と「そうでなければ:」を使います。",
        hint2: "もし point >= 60 ならば:\n    表示する(\"PASS\")\nそうでなければ:\n    表示する(\"RETRY\")",
        terms: [{ token: "そうでなければ:", meaning: "共通テスト擬似言語の else 節" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { point: 55 }, []);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.logs[0] !== "RETRY") return { pass: false, logs: r1.logs, msg: `point=55 の出力が「${r1.logs[0] || "(なし)"}」でした（RETRY のはず）。` };
        const r2 = engine.run(lang, code, { point: 72 }, []);
        if (!r2.ok || r2.logs[0] !== "PASS") return { pass: false, logs: r2.logs, msg: "point=72 のときは PASS を表示しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！分岐と表示の組み合わせがしっかり書けました！" };
      }
    },
    {
      id: "rev_3_4",
      level: 3,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.3",
      title: "「かつ（AND）」で2つの条件を同時に判定",
      skillTag: "論理演算（AND / かつ）",
      purpose: "変数 age と ticket がある。「age が 12 以上」かつ「ticket が 1 に等しい」ときだけ変数 entry に \"OK\"、そうでなければ \"NO\" を入れよう。",
      mission: "age >= 12 かつ ticket == 1 のとき entry = \"OK\"、それ以外は \"NO\" にしよう。",
      js: {
        initialEnv: { age: 15, ticket: 1 },
        exportNames: ["entry"],
        quickChips: ["let entry = \"NO\";", "if (age >= 12 && ticket === 1) {", " && ", " === "],
        solution: "let entry = \"NO\";\nif (age >= 12 && ticket === 1) {\n  entry = \"OK\";\n}",
        hint1: "「かつ」は &&、「等しい」は ===（または ==）です。",
        hint2: "let entry = \"NO\";\nif (age >= 12 && ticket === 1) {\n  entry = \"OK\";\n}",
        terms: [{ token: "&&", meaning: "左と右の両方の条件を満たすときだけ true（AND）" }]
      },
      python: {
        initialEnv: { age: 15, ticket: 1 },
        exportNames: ["entry"],
        quickChips: ["if age >= 12 and ticket == 1:", "else:", " and ", " == "],
        solution: "if age >= 12 and ticket == 1:\n    entry = \"OK\"\nelse:\n    entry = \"NO\"",
        hint1: "Pythonの「かつ」は and、「等しい」は == です。",
        hint2: "if age >= 12 and ticket == 1:\n    entry = \"OK\"\nelse:\n    entry = \"NO\"",
        terms: [{ token: "and", meaning: "両方の条件を満たすときだけ True になる論理演算子" }]
      },
      dncl: {
        initialEnv: { age: 15, ticket: 1 },
        exportNames: ["entry"],
        quickChips: ["もし age >= 12 かつ ticket == 1 ならば:", "そうでなければ:", " かつ "],
        solution: "もし age >= 12 かつ ticket == 1 ならば:\n    entry = \"OK\"\nそうでなければ:\n    entry = \"NO\"",
        hint1: "2つの条件は「かつ」でつなぎます。",
        hint2: "もし age >= 12 かつ ticket == 1 ならば:\n    entry = \"OK\"\nそうでなければ:\n    entry = \"NO\"",
        terms: [{ token: "かつ", meaning: "2つの条件がどちらも成り立つか判定する" }]
      },
      validate(engine, lang, code) {
        const c1 = engine.run(lang, code, { age: 15, ticket: 1 }, ["entry"]);
        if (!c1.ok) return { pass: false, logs: c1.logs, msg: c1.error };
        if (c1.vars.entry !== "OK") return { pass: false, logs: c1.logs, msg: `age=15, ticket=1 なのに entry=${c1.vars.entry} でした（\"OK\" のはず）。` };
        const c2 = engine.run(lang, code, { age: 10, ticket: 1 }, ["entry"]);
        const c3 = engine.run(lang, code, { age: 15, ticket: 0 }, ["entry"]);
        if (!c2.ok || c2.vars.entry !== "NO" || !c3.ok || c3.vars.entry !== "NO") {
          return { pass: false, logs: c1.logs, msg: "片方だけ満たすときは \"NO\" になるよう「かつ（AND）」で判定しよう！" };
        }
        return { pass: true, logs: c1.logs, msg: "正解！複合条件 AND を使いこなせています！" };
      }
    },
    {
      id: "rev_3_5",
      level: 3,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1 〜 Lv.3",
      title: "3段階の判定＋画面出力（else if / elif）",
      skillTag: "多岐分岐と出力の総合",
      purpose: "Lv.1〜Lv.3の総合問題！変数 rankScore に応じて、80以上なら grade=\"A\"、50以上なら \"B\"、それ未満なら \"C\" を入れ、最後に grade を画面表示しよう。",
      mission: "grade に \"A\" / \"B\" / \"C\" を代入し、最後に画面に grade を表示しよう。",
      js: {
        initialEnv: { rankScore: 68 },
        exportNames: ["grade"],
        quickChips: ["let grade = \"C\";", "if (rankScore >= 80) {", "} else if (rankScore >= 50) {", "console.log(grade);"],
        solution: "let grade = \"C\";\nif (rankScore >= 80) {\n  grade = \"A\";\n} else if (rankScore >= 50) {\n  grade = \"B\";\n}\nconsole.log(grade);",
        hint1: "if → else if → else の順に上から判定し、最後に console.log(grade); を実行します。",
        hint2: "let grade = \"C\";\nif (rankScore >= 80) {\n  grade = \"A\";\n} else if (rankScore >= 50) {\n  grade = \"B\";\n}\nconsole.log(grade);",
        terms: [{ token: "else if", meaning: "最初の条件に合わなかったときに追加の条件を調べる分岐" }]
      },
      python: {
        initialEnv: { rankScore: 68 },
        exportNames: ["grade"],
        quickChips: ["if rankScore >= 80:", "elif rankScore >= 50:", "else:", "print(grade)"],
        solution: "if rankScore >= 80:\n    grade = \"A\"\nelif rankScore >= 50:\n    grade = \"B\"\nelse:\n    grade = \"C\"\nprint(grade)",
        hint1: "Pythonの2番目の条件は elif です。最後の print(grade) は左端に戻します。",
        hint2: "if rankScore >= 80:\n    grade = \"A\"\nelif rankScore >= 50:\n    grade = \"B\"\nelse:\n    grade = \"C\"\nprint(grade)",
        terms: [{ token: "elif", meaning: "else if の略。上の条件に合わない場合の次の条件" }]
      },
      dncl: {
        initialEnv: { rankScore: 68 },
        exportNames: ["grade"],
        quickChips: ["もし rankScore >= 80 ならば:", "そうでなければもし rankScore >= 50 ならば:", "そうでなければ:", "表示する(grade)"],
        solution: "もし rankScore >= 80 ならば:\n    grade = \"A\"\nそうでなければもし rankScore >= 50 ならば:\n    grade = \"B\"\nそうでなければ:\n    grade = \"C\"\n表示する(grade)",
        hint1: "「もし」→「そうでなければもし」→「そうでなければ」の順で書きます。",
        hint2: "もし rankScore >= 80 ならば:\n    grade = \"A\"\nそうでなければもし rankScore >= 50 ならば:\n    grade = \"B\"\nそうでなければ:\n    grade = \"C\"\n表示する(grade)",
        terms: [{ token: "そうでなければもし ... ならば:", meaning: "共通テスト擬似言語での elif 表現" }]
      },
      validate(engine, lang, code) {
        const cases = [
          { s: 85, exp: "A" },
          { s: 68, exp: "B" },
          { s: 40, exp: "C" }
        ];
        for (const c of cases) {
          const r = engine.run(lang, code, { rankScore: c.s }, ["grade"]);
          if (!r.ok) return { pass: false, logs: r.logs, msg: r.error };
          if (r.vars.grade !== c.exp || r.logs[0] !== c.exp) {
            return { pass: false, logs: r.logs, msg: `rankScore=${c.s} のとき grade=${r.vars.grade}, 出力=${r.logs[0]} でした（${c.exp} のはず）。` };
          }
        }
        return { pass: true, logs: ["B"], msg: "Lv.3 キーボード復習 全5問クリア！Lv.1〜3 がつながりました！" };
      }
    },

    // ==================== Lv.4 復習（5問：Lv.1〜Lv.3 ＋ Lv.4 配列と回数ループ） ====================
    {
      id: "rev_4_1",
      level: 4,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1〜Lv.3（下位復習）",
      title: "【下位復習 Lv.1〜3】「または（OR）」判定と出力",
      skillTag: "論理和 OR と表示",
      purpose: "Lv.1〜3の復習！「speed が 100 より大きい」または「fuel が 10 未満」のとき warn = \"DANGER\"、そうでなければ \"OK\" にして画面に表示しよう。",
      mission: "speed > 100 または fuel < 10 のとき warn = \"DANGER\"、それ以外は \"OK\" にして表示しよう。",
      js: {
        initialEnv: { speed: 80, fuel: 5 },
        exportNames: ["warn"],
        quickChips: ["let warn = \"OK\";", "if (speed > 100 || fuel < 10) {", " || ", "console.log(warn);"],
        solution: "let warn = \"OK\";\nif (speed > 100 || fuel < 10) {\n  warn = \"DANGER\";\n}\nconsole.log(warn);",
        hint1: "「または」は || を使います。",
        hint2: "let warn = \"OK\";\nif (speed > 100 || fuel < 10) {\n  warn = \"DANGER\";\n}\nconsole.log(warn);",
        terms: [{ token: "||", meaning: "左右どちらかの条件を1つでも満たせば true（OR）" }]
      },
      python: {
        initialEnv: { speed: 80, fuel: 5 },
        exportNames: ["warn"],
        quickChips: ["if speed > 100 or fuel < 10:", "else:", " or ", "print(warn)"],
        solution: "if speed > 100 or fuel < 10:\n    warn = \"DANGER\"\nelse:\n    warn = \"OK\"\nprint(warn)",
        hint1: "Pythonの「または」は or です。",
        hint2: "if speed > 100 or fuel < 10:\n    warn = \"DANGER\"\nelse:\n    warn = \"OK\"\nprint(warn)",
        terms: [{ token: "or", meaning: "どちらか一方でも True なら全体が True になる" }]
      },
      dncl: {
        initialEnv: { speed: 80, fuel: 5 },
        exportNames: ["warn"],
        quickChips: ["もし speed > 100 または fuel < 10 ならば:", "そうでなければ:", " または ", "表示する(warn)"],
        solution: "もし speed > 100 または fuel < 10 ならば:\n    warn = \"DANGER\"\nそうでなければ:\n    warn = \"OK\"\n表示する(warn)",
        hint1: "「または」で2つの条件をつなぎます。",
        hint2: "もし speed > 100 または fuel < 10 ならば:\n    warn = \"DANGER\"\nそうでなければ:\n    warn = \"OK\"\n表示する(warn)",
        terms: [{ token: "または", meaning: "どちらか一方でも満たせば条件成立（OR）" }]
      },
      validate(engine, lang, code) {
        const tests = [
          { speed: 80, fuel: 5, exp: "DANGER" },
          { speed: 120, fuel: 50, exp: "DANGER" },
          { speed: 80, fuel: 50, exp: "OK" }
        ];
        for (const t of tests) {
          const r = engine.run(lang, code, { speed: t.speed, fuel: t.fuel }, ["warn"]);
          if (!r.ok) return { pass: false, logs: r.logs, msg: r.error };
          if (r.vars.warn !== t.exp || r.logs[0] !== t.exp) {
            return { pass: false, logs: r.logs, msg: `speed=${t.speed}, fuel=${t.fuel} で warn=${r.vars.warn} でした（${t.exp} のはず）。` };
          }
        }
        return { pass: true, logs: ["DANGER"], msg: "正解！下位レベル Lv.3 の OR 条件もしっかり身についています！" };
      }
    },
    {
      id: "rev_4_2",
      level: 4,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.4",
      title: "配列の先頭（0番目）と2番目を足す",
      skillTag: "配列のインデックス",
      purpose: "配列（リスト）nums = [10, 25, 40, 55] が用意されている。インデックスが「0始まり」なのを思い出し、0番目と2番目を足した値 ans（50）を作ろう。",
      mission: "nums[0] と nums[2] を足し合わせた変数 ans（50）を作ろう。",
      js: {
        initialEnv: { nums: [10, 25, 40, 55] },
        exportNames: ["ans"],
        quickChips: ["let ans = nums[0] + nums[2];"],
        solution: "let ans = nums[0] + nums[2];",
        hint1: "先頭が nums[0]、1番目が nums[1]、2番目が nums[2] です。",
        hint2: "let ans = nums[0] + nums[2];",
        terms: [{ token: "nums[0]", meaning: "配列の先頭要素は 1 ではなく 0 番目から数える" }]
      },
      python: {
        initialEnv: { nums: [10, 25, 40, 55] },
        exportNames: ["ans"],
        quickChips: ["ans = nums[0] + nums[2]"],
        solution: "ans = nums[0] + nums[2]",
        hint1: "先頭は nums[0]、2番目は nums[2]（40）です。",
        hint2: "ans = nums[0] + nums[2]",
        terms: [{ token: "nums[0]", meaning: "リストの添字は 0 始まり" }]
      },
      dncl: {
        initialEnv: { nums: [10, 25, 40, 55] },
        exportNames: ["ans"],
        quickChips: ["ans = nums[0] + nums[2]"],
        solution: "ans = nums[0] + nums[2]",
        hint1: "nums[0] + nums[2] を ans に代入します。",
        hint2: "ans = nums[0] + nums[2]",
        terms: [{ token: "nums[0]", meaning: "配列の先頭要素を取り出す添字指定" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { nums: [10, 25, 40, 55] }, ["ans"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.ans !== 50) return { pass: false, logs: r1.logs, msg: `ans=${r1.vars.ans} でした（50 のはず）。インデックスは 0 始まりです！` };
        const r2 = engine.run(lang, code, { nums: [3, 100, 7, 200] }, ["ans"]);
        if (!r2.ok || r2.vars.ans !== 10) return { pass: false, logs: r2.logs, msg: "50 を直書きせず nums[0] + nums[2] を使おう！" };
        return { pass: true, logs: r1.logs, msg: "正解！0始まりの配列インデックスが完璧です！" };
      }
    },
    {
      id: "rev_4_3",
      level: 4,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.4",
      title: "for ループで 1 から 5 まで順番に表示",
      skillTag: "回数くり返し（for）",
      purpose: "Lv.1 の表示と Lv.4 のくり返しを組み合わせよう。for 文を使って 1, 2, 3, 4, 5 の5つの数字を順番に表示しよう。",
      mission: "for 文を使い、1 から 5 までの整数を1つずつ順番に表示しよう。",
      js: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["for (let i = 1; i <= 5; i++) {", "  console.log(i);", "}"],
        solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
        hint1: "i = 1 から始めて i <= 5 のあいだ i++ しながら console.log(i); を呼びます。",
        hint2: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
        terms: [{ token: "for (let i = 1; i <= 5; i++)", meaning: "i を 1, 2, 3, 4, 5 と1ずつ増やしながら5回くり返す" }]
      },
      python: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["for i in range(1, 6):", "    print(i)"],
        solution: "for i in range(1, 6):\n    print(i)",
        hint1: "range(1, 6) は「1 から 6 未満」、つまり 1, 2, 3, 4, 5 を作ります。",
        hint2: "for i in range(1, 6):\n    print(i)",
        terms: [{ token: "range(1, 6)", meaning: "1 から始まり 6 の手前（5）までの整数列を作る" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: [],
        quickChips: ["i を 1 から 5 まで 1 ずつ増やしながら繰り返す:", "    表示する(i)"],
        solution: "i を 1 から 5 まで 1 ずつ増やしながら繰り返す:\n    表示する(i)",
        hint1: "「i を 1 から 5 まで 1 ずつ増やしながら繰り返す:」の下を字下げして表示します。",
        hint2: "i を 1 から 5 まで 1 ずつ増やしながら繰り返す:\n    表示する(i)",
        terms: [{ token: "i を 1 から 5 まで...", meaning: "指定した開始値から終了値（5を含む）まで繰り返す" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, []);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!/for|繰り返す/.test(code)) return { pass: false, logs: res.logs, msg: "5行書かずに for / 繰り返す ループで書いてみよう！" };
        if (res.logs.join(",") !== "1,2,3,4,5") {
          return { pass: false, logs: res.logs, msg: `出力が [${res.logs.join(", ")}] でした（1, 2, 3, 4, 5 の5つになるはず）。` };
        }
        return { pass: true, logs: res.logs, msg: "正解！ループの開始・終了範囲を正確にコントロールできています！" };
      }
    },
    {
      id: "rev_4_4",
      level: 4,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.4",
      title: "ループで 1 から 5 までを合計する",
      skillTag: "累積加算（total += i）",
      purpose: "変数 total = 0 を用意し、for ループで 1〜5 を順番に total に足し合わせて 15 を作ろう。",
      mission: "1 から 5 までの合計 15 を変数 total に求めよう。",
      js: {
        initialEnv: {},
        exportNames: ["total"],
        quickChips: ["let total = 0;", "for (let i = 1; i <= 5; i++) {", "  total += i;", "}"],
        solution: "let total = 0;\nfor (let i = 1; i <= 5; i++) {\n  total += i;\n}",
        hint1: "ループの前に total = 0 を作り、ループの中で total += i; と足していきます。",
        hint2: "let total = 0;\nfor (let i = 1; i <= 5; i++) {\n  total += i;\n}",
        terms: [{ token: "total += i", meaning: "くり返すたびに i の値を total へ積み上げる累積加算" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["total"],
        quickChips: ["total = 0", "for i in range(1, 6):", "    total += i"],
        solution: "total = 0\nfor i in range(1, 6):\n    total += i",
        hint1: "total = 0 を先に書いてから for i in range(1, 6): で total += i します。",
        hint2: "total = 0\nfor i in range(1, 6):\n    total += i",
        terms: [{ token: "total += i", meaning: "くり返すたびに i の値を total へ積み上げる累積加算" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["total"],
        quickChips: ["total = 0", "i を 1 から 5 まで 1 ずつ増やしながら繰り返す:", "    total += i"],
        solution: "total = 0\ni を 1 から 5 まで 1 ずつ増やしながら繰り返す:\n    total += i",
        hint1: "total = 0 のあと、1 から 5 までのループ内で total += i を実行します。",
        hint2: "total = 0\ni を 1 から 5 まで 1 ずつ増やしながら繰り返す:\n    total += i",
        terms: [{ token: "total += i", meaning: "累積加算の基本パターン" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["total"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!/for|while|繰り返す/.test(code)) return { pass: false, logs: res.logs, msg: "直接 15 を入れず、ループを使って計算しよう！" };
        if (res.vars.total !== 15) return { pass: false, logs: res.logs, msg: `total=${res.vars.total} でした（1+2+3+4+5 = 15 のはず）。` };
        return { pass: true, logs: res.logs, msg: "正解！ループを使った合計計算が書けました！" };
      }
    },
    {
      id: "rev_4_5",
      level: 4,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1 〜 Lv.4",
      title: "配列を回して 10 より大きい数だけ出力",
      skillTag: "Lv.1〜4 の融合",
      purpose: "配列 codes には複数の数字が入っている。配列の各要素を取り出し、10 より大きい（> 10）値だけを順番に画面表示しよう（Lv.1＋Lv.3＋Lv.4）。",
      mission: "codes の要素のうち 10 より大きい数だけを順番に表示しよう。",
      js: {
        initialEnv: { codes: [12, 8, 25, 5] },
        exportNames: [],
        quickChips: ["for (let c of codes) {", "  if (c > 10) {", "    console.log(c);", "}"],
        solution: "for (let c of codes) {\n  if (c > 10) {\n    console.log(c);\n  }\n}",
        hint1: "for (let c of codes) で1つずつ取り出し、if (c > 10) のときだけ表示します。",
        hint2: "for (let c of codes) {\n  if (c > 10) {\n    console.log(c);\n  }\n}",
        terms: [{ token: "for..of ＋ if", meaning: "配列の中身を順番に取り出して条件判定する定番の組み合わせ" }]
      },
      python: {
        initialEnv: { codes: [12, 8, 25, 5] },
        exportNames: [],
        quickChips: ["for c in codes:", "    if c > 10:", "        print(c)"],
        solution: "for c in codes:\n    if c > 10:\n        print(c)",
        hint1: "for c in codes: の中（4字下げ）に if c > 10:、さらに8字下げで print(c) です。",
        hint2: "for c in codes:\n    if c > 10:\n        print(c)",
        terms: [{ token: "2段階の字下げ", meaning: "for の中の if の中、という2重の所属をスペース4個＋4個で表す" }]
      },
      dncl: {
        initialEnv: { codes: [12, 8, 25, 5] },
        exportNames: [],
        quickChips: ["codes の各要素 c について繰り返す:", "    もし c > 10 ならば:", "        表示する(c)"],
        solution: "codes の各要素 c について繰り返す:\n    もし c > 10 ならば:\n        表示する(c)",
        hint1: "「codes の各要素 c について繰り返す:」の中に「もし c > 10 ならば:」を書きます。",
        hint2: "codes の各要素 c について繰り返す:\n    もし c > 10 ならば:\n        表示する(c)",
        terms: [{ token: "配列 の各要素 x について繰り返す:", meaning: "配列の先頭から末尾まで順番に取り出す反復文" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { codes: [12, 8, 25, 5] }, []);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.logs.join(",") !== "12,25") {
          return { pass: false, logs: r1.logs, msg: `出力が [${r1.logs.join(", ")}] でした（12, 25 のはず）。「> 10」の条件を確認しよう！` };
        }
        const r2 = engine.run(lang, code, { codes: [10, 30, 9] }, []);
        if (!r2.ok || r2.logs.join(",") !== "30") {
          return { pass: false, logs: r2.logs, msg: "10ちょうどのときは出力されない「> 10（より大きい）」か確認しよう！" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.4 キーボード復習 全5問クリア！配列とループが身についています！" };
      }
    },

    // ==================== Lv.5 復習（5問：Lv.1〜Lv.4 ＋ Lv.5 ループ応用） ====================
    {
      id: "rev_5_1",
      level: 5,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1〜Lv.4（下位復習）",
      title: "【下位復習 Lv.1〜4】10未満の要素を出力",
      skillTag: "配列・条件・出力",
      purpose: "Lv.1〜4の復習！配列 items の要素のうち、10 未満（< 10）のものだけを画面に表示しよう。",
      mission: "items の各要素を調べ、10 未満の値だけを順番に表示しよう。",
      js: {
        initialEnv: { items: [3, 14, 7, 20] },
        exportNames: [],
        quickChips: ["for (let x of items) {", "  if (x < 10) {", "    console.log(x);"],
        solution: "for (let x of items) {\n  if (x < 10) {\n    console.log(x);\n  }\n}",
        hint1: "for (let x of items) と if (x < 10) を組み合わせます。",
        hint2: "for (let x of items) {\n  if (x < 10) {\n    console.log(x);\n  }\n}",
        terms: [{ token: "for × if", meaning: "全件チェックの基本構造" }]
      },
      python: {
        initialEnv: { items: [3, 14, 7, 20] },
        exportNames: [],
        quickChips: ["for x in items:", "    if x < 10:", "        print(x)"],
        solution: "for x in items:\n    if x < 10:\n        print(x)",
        hint1: "for x in items: の下に if x < 10: を書きます。",
        hint2: "for x in items:\n    if x < 10:\n        print(x)",
        terms: [{ token: "for × if", meaning: "全件チェックの基本構造" }]
      },
      dncl: {
        initialEnv: { items: [3, 14, 7, 20] },
        exportNames: [],
        quickChips: ["items の各要素 x について繰り返す:", "    もし x < 10 ならば:", "        表示する(x)"],
        solution: "items の各要素 x について繰り返す:\n    もし x < 10 ならば:\n        表示する(x)",
        hint1: "「items の各要素 x について繰り返す:」の中で x < 10 を判定します。",
        hint2: "items の各要素 x について繰り返す:\n    もし x < 10 ならば:\n        表示する(x)",
        terms: [{ token: "for × if", meaning: "全件チェックの基本構造" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { items: [3, 14, 7, 20] }, []);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.logs.join(",") !== "3,7") return { pass: false, logs: r1.logs, msg: `出力が [${r1.logs.join(", ")}] でした（3, 7 のはず）。` };
        const r2 = engine.run(lang, code, { items: [10, 9, 1] }, []);
        if (!r2.ok || r2.logs.join(",") !== "9,1") return { pass: false, logs: r2.logs, msg: "10 は含まれない「< 10（未満）」か確認しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！下位レベルの配列走査もスムーズです！" };
      }
    },
    {
      id: "rev_5_2",
      level: 5,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.4 ＋ Lv.5",
      title: "配列すべての合計を計算する",
      skillTag: "配列の総和",
      purpose: "商品価格の配列 prices が用意されている。合計用の変数 sumPrice = 0 を作り、全要素を足し合わせよう。",
      mission: "prices の全要素を合計した値（600）を変数 sumPrice に求めよう。",
      js: {
        initialEnv: { prices: [120, 250, 80, 150] },
        exportNames: ["sumPrice"],
        quickChips: ["let sumPrice = 0;", "for (let p of prices) {", "  sumPrice += p;", "}"],
        solution: "let sumPrice = 0;\nfor (let p of prices) {\n  sumPrice += p;\n}",
        hint1: "let sumPrice = 0; で箱をゼロにしてから、for (let p of prices) で足します。",
        hint2: "let sumPrice = 0;\nfor (let p of prices) {\n  sumPrice += p;\n}",
        terms: [{ token: "sumPrice += p", meaning: "取り出した要素 p を合計箱に足し込む" }]
      },
      python: {
        initialEnv: { prices: [120, 250, 80, 150] },
        exportNames: ["sumPrice"],
        quickChips: ["sumPrice = 0", "for p in prices:", "    sumPrice += p"],
        solution: "sumPrice = 0\nfor p in prices:\n    sumPrice += p",
        hint1: "sumPrice = 0 を先に書いて、for p in prices: で sumPrice += p します。",
        hint2: "sumPrice = 0\nfor p in prices:\n    sumPrice += p",
        terms: [{ token: "sumPrice += p", meaning: "取り出した要素 p を合計箱に足し込む" }]
      },
      dncl: {
        initialEnv: { prices: [120, 250, 80, 150] },
        exportNames: ["sumPrice"],
        quickChips: ["sumPrice = 0", "prices の各要素 p について繰り返す:", "    sumPrice += p"],
        solution: "sumPrice = 0\nprices の各要素 p について繰り返す:\n    sumPrice += p",
        hint1: "sumPrice = 0 を作ったあと、prices の各要素 p を足し込みます。",
        hint2: "sumPrice = 0\nprices の各要素 p について繰り返す:\n    sumPrice += p",
        terms: [{ token: "sumPrice += p", meaning: "全要素を累積加算する" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { prices: [120, 250, 80, 150] }, ["sumPrice"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.sumPrice !== 600) return { pass: false, logs: r1.logs, msg: `sumPrice=${r1.vars.sumPrice} でした（600 のはず）。` };
        const r2 = engine.run(lang, code, { prices: [10, 20, 30] }, ["sumPrice"]);
        if (!r2.ok || r2.vars.sumPrice !== 60) return { pass: false, logs: r2.logs, msg: "600 を直書きせず prices をループで合計しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！どんな長さの配列でも合計できるコードになりました！" };
      }
    },
    {
      id: "rev_5_3",
      level: 5,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.3 ＋ Lv.5",
      title: "合格者の人数をカウントする",
      skillTag: "カウンター（count += 1）",
      purpose: "テスト結果配列 scores の中から、60 点以上（>= 60）の人数を数えて変数 passCount に記録しよう。",
      mission: "scores のうち 60 以上の個数を数えて passCount（4）に求めよう。",
      js: {
        initialEnv: { scores: [72, 45, 88, 60, 54, 91] },
        exportNames: ["passCount"],
        quickChips: ["let passCount = 0;", "for (let s of scores) {", "  if (s >= 60) {", "    passCount += 1;"],
        solution: "let passCount = 0;\nfor (let s of scores) {\n  if (s >= 60) {\n    passCount += 1;\n  }\n}",
        hint1: "個数を数えるときは中身 s ではなく「1」を足します（passCount += 1;）。",
        hint2: "let passCount = 0;\nfor (let s of scores) {\n  if (s >= 60) {\n    passCount += 1;\n  }\n}",
        terms: [{ token: "passCount += 1", meaning: "条件に合うたびに件数を 1 増やすカウンター処理" }]
      },
      python: {
        initialEnv: { scores: [72, 45, 88, 60, 54, 91] },
        exportNames: ["passCount"],
        quickChips: ["passCount = 0", "for s in scores:", "    if s >= 60:", "        passCount += 1"],
        solution: "passCount = 0\nfor s in scores:\n    if s >= 60:\n        passCount += 1",
        hint1: "60点ちょうども含むため >= 60 にし、passCount += 1 で件数を増やします。",
        hint2: "passCount = 0\nfor s in scores:\n    if s >= 60:\n        passCount += 1",
        terms: [{ token: "passCount += 1", meaning: "条件に合うたびに件数を 1 増やすカウンター処理" }]
      },
      dncl: {
        initialEnv: { scores: [72, 45, 88, 60, 54, 91] },
        exportNames: ["passCount"],
        quickChips: ["passCount = 0", "scores の各要素 s について繰り返す:", "    もし s >= 60 ならば:", "        passCount += 1"],
        solution: "passCount = 0\nscores の各要素 s について繰り返す:\n    もし s >= 60 ならば:\n        passCount += 1",
        hint1: "passCount = 0 のあと、ループ内の if で s >= 60 なら passCount += 1 します。",
        hint2: "passCount = 0\nscores の各要素 s について繰り返す:\n    もし s >= 60 ならば:\n        passCount += 1",
        terms: [{ token: "passCount += 1", meaning: "条件一致の件数を数える" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { scores: [72, 45, 88, 60, 54, 91] }, ["passCount"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.passCount !== 4) return { pass: false, logs: r1.logs, msg: `passCount=${r1.vars.passCount} でした（72,88,60,91 の 4 のはず）。` };
        const r2 = engine.run(lang, code, { scores: [60, 59] }, ["passCount"]);
        if (!r2.ok || r2.vars.passCount !== 1) return { pass: false, logs: r2.logs, msg: "60点ちょうどを含む「>= 60」でカウントしよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！境界値 60 も含めて正確にカウントできました！" };
      }
    },
    {
      id: "rev_5_4",
      level: 5,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.3 〜 Lv.5",
      title: "偶数だけを取り出して合計する",
      skillTag: "余り演算（% 2）＋ 条件付き合計",
      purpose: "配列 vals の中から、2で割った余りが 0 の数（＝偶数）だけを合計して変数 evenSum（42）を求めよう。",
      mission: "vals の中の偶数だけを合計した値 evenSum（42）を求めよう。",
      js: {
        initialEnv: { vals: [4, 11, 16, 7, 22, 9] },
        exportNames: ["evenSum"],
        quickChips: ["let evenSum = 0;", "if (v % 2 === 0) {", "evenSum += v;"],
        solution: "let evenSum = 0;\nfor (let v of vals) {\n  if (v % 2 === 0) {\n    evenSum += v;\n  }\n}",
        hint1: "偶数の判定は v % 2 === 0 です。",
        hint2: "let evenSum = 0;\nfor (let v of vals) {\n  if (v % 2 === 0) {\n    evenSum += v;\n  }\n}",
        terms: [{ token: "v % 2 === 0", meaning: "2で割った余り(%)が 0 なら偶数" }]
      },
      python: {
        initialEnv: { vals: [4, 11, 16, 7, 22, 9] },
        exportNames: ["evenSum"],
        quickChips: ["evenSum = 0", "if v % 2 == 0:", "evenSum += v"],
        solution: "evenSum = 0\nfor v in vals:\n    if v % 2 == 0:\n        evenSum += v",
        hint1: "偶数の判定は v % 2 == 0 です。",
        hint2: "evenSum = 0\nfor v in vals:\n    if v % 2 == 0:\n        evenSum += v",
        terms: [{ token: "v % 2 == 0", meaning: "2で割った余り(%)が 0 なら偶数" }]
      },
      dncl: {
        initialEnv: { vals: [4, 11, 16, 7, 22, 9] },
        exportNames: ["evenSum"],
        quickChips: ["evenSum = 0", "もし v % 2 == 0 ならば:", "evenSum += v"],
        solution: "evenSum = 0\nvals の各要素 v について繰り返す:\n    もし v % 2 == 0 ならば:\n        evenSum += v",
        hint1: "偶数の判定は「v % 2 == 0」です。",
        hint2: "evenSum = 0\nvals の各要素 v について繰り返す:\n    もし v % 2 == 0 ならば:\n        evenSum += v",
        terms: [{ token: "v % 2 == 0", meaning: "2で割った余り(%)が 0 なら偶数" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { vals: [4, 11, 16, 7, 22, 9] }, ["evenSum"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.evenSum !== 42) return { pass: false, logs: r1.logs, msg: `evenSum=${r1.vars.evenSum} でした（4+16+22 = 42 のはず）。` };
        const r2 = engine.run(lang, code, { vals: [2, 3, 8] }, ["evenSum"]);
        if (!r2.ok || r2.vars.evenSum !== 10) return { pass: false, logs: r2.logs, msg: "42 を直書きせず偶数だけを足そう！" };
        return { pass: true, logs: r1.logs, msg: "正解！% を使った偶数フィルタリング集計が完璧です！" };
      }
    },
    {
      id: "rev_5_5",
      level: 5,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1 〜 Lv.5",
      title: "添字ループで配列の全要素を2倍して合計",
      skillTag: "length / len と総仕上げ",
      purpose: "配列の長さ（length / len / 要素数）を使った添字ループを書こう。data の各要素を 2倍して doubleTotal（200）に合計し、最後に表示しよう。",
      mission: "添字ループで data の各要素 * 2 を合計した doubleTotal を作り、最後に画面表示しよう。",
      js: {
        initialEnv: { data: [10, 20, 30, 40] },
        exportNames: ["doubleTotal"],
        quickChips: ["let doubleTotal = 0;", "for (let i = 0; i < data.length; i++) {", "doubleTotal += data[i] * 2;", "console.log(doubleTotal);"],
        solution: "let doubleTotal = 0;\nfor (let i = 0; i < data.length; i++) {\n  doubleTotal += data[i] * 2;\n}\nconsole.log(doubleTotal);",
        hint1: "i < data.length で 0 から末尾まで漏れなく回せます（- 1 は付けません）。",
        hint2: "let doubleTotal = 0;\nfor (let i = 0; i < data.length; i++) {\n  doubleTotal += data[i] * 2;\n}\nconsole.log(doubleTotal);",
        terms: [{ token: "i < data.length", meaning: "配列の全要素を添字 0〜長さ-1 まで抜けなくたどる条件" }]
      },
      python: {
        initialEnv: { data: [10, 20, 30, 40] },
        exportNames: ["doubleTotal"],
        quickChips: ["doubleTotal = 0", "for i in range(len(data)):", "    doubleTotal += data[i] * 2", "print(doubleTotal)"],
        solution: "doubleTotal = 0\nfor i in range(len(data)):\n    doubleTotal += data[i] * 2\nprint(doubleTotal)",
        hint1: "range(len(data)) で 0 から 長さ-1 まで回せます。",
        hint2: "doubleTotal = 0\nfor i in range(len(data)):\n    doubleTotal += data[i] * 2\nprint(doubleTotal)",
        terms: [{ token: "range(len(data))", meaning: "リストの全要素の添字を自動生成する定番表現" }]
      },
      dncl: {
        initialEnv: { data: [10, 20, 30, 40] },
        exportNames: ["doubleTotal"],
        quickChips: ["doubleTotal = 0", "i を 0 から 要素数(data) - 1 まで 1 ずつ増やしながら繰り返す:", "    doubleTotal += data[i] * 2", "表示する(doubleTotal)"],
        solution: "doubleTotal = 0\ni を 0 から 要素数(data) - 1 まで 1 ずつ増やしながら繰り返す:\n    doubleTotal += data[i] * 2\n表示する(doubleTotal)",
        hint1: "添字は 0 から 要素数(data) - 1 まで回します。",
        hint2: "doubleTotal = 0\ni を 0 から 要素数(data) - 1 まで 1 ずつ増やしながら繰り返す:\n    doubleTotal += data[i] * 2\n表示する(doubleTotal)",
        terms: [{ token: "0 から 要素数(data) - 1 まで", meaning: "0始まり配列の最後の添字は「要素数 - 1」" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { data: [10, 20, 30, 40] }, ["doubleTotal"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.doubleTotal !== 200 || r1.logs[0] !== "200") {
          return { pass: false, logs: r1.logs, msg: `doubleTotal=${r1.vars.doubleTotal}, 出力=${r1.logs[0]} でした（200 のはず）。` };
        }
        const r2 = engine.run(lang, code, { data: [5, 10] }, ["doubleTotal"]);
        if (!r2.ok || r2.vars.doubleTotal !== 30) {
          return { pass: false, logs: r2.logs, msg: "配列の長さに応じたループ（length / len / 要素数）で書こう！" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.5 キーボード復習 全5問クリア！データ集計の基礎が完成しました！" };
      }
    },

    // ==================== Lv.6 復習（5問：Lv.1〜Lv.5 ＋ Lv.6 関数・辞書） ====================
    {
      id: "rev_6_1",
      level: 6,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.3〜Lv.5（下位復習）",
      title: "【下位復習 Lv.3〜5】個数と合計を同時に求める",
      skillTag: "Lv.5 集計の応用",
      purpose: "配列 logs の中から 10 以上の値の「個数 cnt」と「合計 sumVal」の両方を1回のループで求めよう。",
      mission: "logs の 10 以上の要素について、個数を cnt、合計を sumVal に求めよう（例：[5,18,12,3,20] → cnt=3, sumVal=50）。",
      js: {
        initialEnv: { logs: [5, 18, 12, 3, 20] },
        exportNames: ["cnt", "sumVal"],
        quickChips: ["let cnt = 0;", "let sumVal = 0;", "if (x >= 10) {", "cnt += 1;", "sumVal += x;"],
        solution: "let cnt = 0;\nlet sumVal = 0;\nfor (let x of logs) {\n  if (x >= 10) {\n    cnt += 1;\n    sumVal += x;\n  }\n}",
        hint1: "if (x >= 10) の中で cnt += 1; と sumVal += x; の両方を実行します。",
        hint2: "let cnt = 0;\nlet sumVal = 0;\nfor (let x of logs) {\n  if (x >= 10) {\n    cnt += 1;\n    sumVal += x;\n  }\n}",
        terms: [{ token: "cnt += 1 と sumVal += x", meaning: "件数と合計を1回のループで同時に集計する実務テク" }]
      },
      python: {
        initialEnv: { logs: [5, 18, 12, 3, 20] },
        exportNames: ["cnt", "sumVal"],
        quickChips: ["cnt = 0", "sumVal = 0", "if x >= 10:", "cnt += 1", "sumVal += x"],
        solution: "cnt = 0\nsumVal = 0\nfor x in logs:\n    if x >= 10:\n        cnt += 1\n        sumVal += x",
        hint1: "if x >= 10: の中に cnt += 1 と sumVal += x の2行を入れます。",
        hint2: "cnt = 0\nsumVal = 0\nfor x in logs:\n    if x >= 10:\n        cnt += 1\n        sumVal += x",
        terms: [{ token: "cnt += 1 と sumVal += x", meaning: "件数と合計を同時に集計する" }]
      },
      dncl: {
        initialEnv: { logs: [5, 18, 12, 3, 20] },
        exportNames: ["cnt", "sumVal"],
        quickChips: ["cnt = 0", "sumVal = 0", "もし x >= 10 ならば:", "cnt += 1", "sumVal += x"],
        solution: "cnt = 0\nsumVal = 0\nlogs の各要素 x について繰り返す:\n    もし x >= 10 ならば:\n        cnt += 1\n        sumVal += x",
        hint1: "条件成立ブロック内に cnt += 1 と sumVal += x を並べます。",
        hint2: "cnt = 0\nsumVal = 0\nlogs の各要素 x について繰り返す:\n    もし x >= 10 ならば:\n        cnt += 1\n        sumVal += x",
        terms: [{ token: "複数行の同時集計", meaning: "1回の走査で件数と合計を両方計算する" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { logs: [5, 18, 12, 3, 20] }, ["cnt", "sumVal"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.cnt !== 3 || r1.vars.sumVal !== 50) {
          return { pass: false, logs: r1.logs, msg: `cnt=${r1.vars.cnt}, sumVal=${r1.vars.sumVal} でした（cnt=3, sumVal=50 のはず）。` };
        }
        const r2 = engine.run(lang, code, { logs: [10, 9, 11] }, ["cnt", "sumVal"]);
        if (!r2.ok || r2.vars.cnt !== 2 || r2.vars.sumVal !== 21) return { pass: false, logs: r2.logs, msg: "10ちょうども含む「>= 10」で計算しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！下位レベルの集計テクもばっちりです！" };
      }
    },
    {
      id: "rev_6_2",
      level: 6,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.6",
      title: "3倍して1を足す関数 calcKey(n) を作る",
      skillTag: "関数定義と return",
      purpose: "ゼロから自分で関数を書いてみよう！引数 n を受け取り、n * 3 + 1 を計算して返す関数 calcKey(n) を定義しよう。",
      mission: "引数 n に対して n * 3 + 1 を返す関数 calcKey(n) を作ろう。",
      js: {
        initialEnv: {},
        exportNames: ["calcKey"],
        quickChips: ["function calcKey(n) {", "  return n * 3 + 1;", "}"],
        solution: "function calcKey(n) {\n  return n * 3 + 1;\n}",
        hint1: "function calcKey(n) { ... } の中に return n * 3 + 1; を書きます。",
        hint2: "function calcKey(n) {\n  return n * 3 + 1;\n}",
        terms: [{ token: "function 名前(引数)", meaning: "再利用できる計算の部品（関数）を定義する" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["calcKey"],
        quickChips: ["def calcKey(n):", "    return n * 3 + 1"],
        solution: "def calcKey(n):\n    return n * 3 + 1",
        hint1: "def calcKey(n): の次の行に字下げして return n * 3 + 1 を書きます。",
        hint2: "def calcKey(n):\n    return n * 3 + 1",
        terms: [{ token: "def 名前(引数):", meaning: "Pythonで関数を定義する構文" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["calcKey"],
        quickChips: ["関数 calcKey(n):", "    返す n * 3 + 1"],
        solution: "関数 calcKey(n):\n    返す n * 3 + 1",
        hint1: "「関数 calcKey(n):」の下に「返す n * 3 + 1」を書きます。",
        hint2: "関数 calcKey(n):\n    返す n * 3 + 1",
        terms: [{ token: "関数 ... / 返す ...", meaning: "共通テスト擬似言語での関数定義と戻り値" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["calcKey"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        const fn = res.vars.calcKey;
        if (typeof fn !== "function") return { pass: false, logs: res.logs, msg: "関数 calcKey(n) が定義されていません。" };
        if (fn(4) !== 13 || fn(10) !== 31) {
          return { pass: false, logs: res.logs, msg: `calcKey(4)=${fn(4)}, calcKey(10)=${fn(10)} でした（13 と 31 のはず）。` };
        }
        return { pass: true, logs: res.logs, msg: "正解！ゼロから関数を自力で書けました！" };
      }
    },
    {
      id: "rev_6_3",
      level: 6,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.3 ＋ Lv.6",
      title: "関数の中で条件分岐して文字列を返す",
      skillTag: "関数 × if/else",
      purpose: "Lv.3の分岐と Lv.6の関数を組み合わせよう。引数 score が 80 以上なら \"GOLD\"、そうでなければ \"SILVER\" を返す関数 judgeRank(score) を作ろう。",
      mission: "score >= 80 なら \"GOLD\"、そうでなければ \"SILVER\" を返す関数 judgeRank(score) を作ろう。",
      js: {
        initialEnv: {},
        exportNames: ["judgeRank"],
        quickChips: ["function judgeRank(score) {", "if (score >= 80) {", "return \"GOLD\";", "return \"SILVER\";"],
        solution: "function judgeRank(score) {\n  if (score >= 80) {\n    return \"GOLD\";\n  }\n  return \"SILVER\";\n}",
        hint1: "if (score >= 80) { return \"GOLD\"; } else { return \"SILVER\"; } と書けます。",
        hint2: "function judgeRank(score) {\n  if (score >= 80) {\n    return \"GOLD\";\n  } else {\n    return \"SILVER\";\n  }\n}",
        terms: [{ token: "関数内の return", meaning: "return が実行された時点でその値が返って関数が終了する" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["judgeRank"],
        quickChips: ["def judgeRank(score):", "    if score >= 80:", "        return \"GOLD\"", "    else:", "        return \"SILVER\""],
        solution: "def judgeRank(score):\n    if score >= 80:\n        return \"GOLD\"\n    else:\n        return \"SILVER\"",
        hint1: "def の下に if/else を字下げ（4字下げ＋8字下げ）で書きます。",
        hint2: "def judgeRank(score):\n    if score >= 80:\n        return \"GOLD\"\n    else:\n        return \"SILVER\"",
        terms: [{ token: "def × if", meaning: "条件に応じて戻り値を切り替える関数パターン" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["judgeRank"],
        quickChips: ["関数 judgeRank(score):", "    もし score >= 80 ならば:", "        返す \"GOLD\"", "    そうでなければ:", "        返す \"SILVER\""],
        solution: "関数 judgeRank(score):\n    もし score >= 80 ならば:\n        返す \"GOLD\"\n    そうでなければ:\n        返す \"SILVER\"",
        hint1: "関数の中で「もし score >= 80 ならば:」と「そうでなければ:」を使います。",
        hint2: "関数 judgeRank(score):\n    もし score >= 80 ならば:\n        返す \"GOLD\"\n    そうでなければ:\n        返す \"SILVER\"",
        terms: [{ token: "関数内の条件分岐", meaning: "条件により返す値を切り替える" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["judgeRank"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        const fn = res.vars.judgeRank;
        if (typeof fn !== "function") return { pass: false, logs: res.logs, msg: "関数 judgeRank(score) が見つかりません。" };
        if (fn(80) !== "GOLD" || fn(95) !== "GOLD" || fn(79) !== "SILVER") {
          return { pass: false, logs: res.logs, msg: `judgeRank(80)=${fn(80)}, judgeRank(79)=${fn(79)} でした（80以上がGOLD、79以下がSILVER）。` };
        }
        return { pass: true, logs: res.logs, msg: "正解！条件によって結果が変わる判定関数が作れました！" };
      }
    },
    {
      id: "rev_6_4",
      level: 6,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.2 〜 Lv.6",
      title: "辞書データからラベル指定で計算する",
      skillTag: "オブジェクト／辞書の活用",
      purpose: "ユーザー辞書 user = { name: \"Ren\", level: 4, bonus: 150 } が用意されている。user の level が 3 以上なら bonus * 2 を、そうでなければ bonus をそのまま変数 reward に入れよう。",
      mission: "user の level >= 3 なら reward = bonus * 2、そうでなければ reward = bonus を代入しよう。",
      js: {
        initialEnv: { user: { name: "Ren", level: 4, bonus: 150 } },
        exportNames: ["reward"],
        quickChips: ["let reward = user.bonus;", "if (user.level >= 3) {", "reward = user.bonus * 2;"],
        solution: "let reward = user.bonus;\nif (user.level >= 3) {\n  reward = user.bonus * 2;\n}",
        hint1: "JSでは user.level と user.bonus（または user[\"level\"]）で参照できます。",
        hint2: "let reward = user.bonus;\nif (user.level >= 3) {\n  reward = user.bonus * 2;\n}",
        terms: [{ token: "user.level / user[\"level\"]", meaning: "名前ラベル（キー）で辞書から値を取り出す方法" }]
      },
      python: {
        initialEnv: { user: { name: "Ren", level: 4, bonus: 150 } },
        exportNames: ["reward"],
        quickChips: ["if user[\"level\"] >= 3:", "    reward = user[\"bonus\"] * 2", "else:", "    reward = user[\"bonus\"]"],
        solution: "if user[\"level\"] >= 3:\n    reward = user[\"bonus\"] * 2\nelse:\n    reward = user[\"bonus\"]",
        hint1: "Pythonの辞書ではキーを user[\"level\"] のように \" \" で囲んで取り出します。",
        hint2: "if user[\"level\"] >= 3:\n    reward = user[\"bonus\"] * 2\nelse:\n    reward = user[\"bonus\"]",
        terms: [{ token: "user[\"level\"]", meaning: "辞書からキー名を指定して値を取り出す" }]
      },
      dncl: {
        initialEnv: { user: { name: "Ren", level: 4, bonus: 150 } },
        exportNames: ["reward"],
        quickChips: ["もし user[\"level\"] >= 3 ならば:", "    reward = user[\"bonus\"] * 2", "そうでなければ:", "    reward = user[\"bonus\"]"],
        solution: "もし user[\"level\"] >= 3 ならば:\n    reward = user[\"bonus\"] * 2\nそうでなければ:\n    reward = user[\"bonus\"]",
        hint1: "user[\"level\"] と user[\"bonus\"] を使って条件分岐します。",
        hint2: "もし user[\"level\"] >= 3 ならば:\n    reward = user[\"bonus\"] * 2\nそうでなければ:\n    reward = user[\"bonus\"]",
        terms: [{ token: "user[\"bonus\"]", meaning: "連想配列からキー名を指定して値を参照する" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { user: { name: "Ren", level: 4, bonus: 150 } }, ["reward"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.reward !== 300) return { pass: false, logs: r1.logs, msg: `level=4, bonus=150 なのに reward=${r1.vars.reward} でした（300 のはず）。` };
        const r2 = engine.run(lang, code, { user: { name: "Ken", level: 2, bonus: 120 } }, ["reward"]);
        if (!r2.ok || r2.vars.reward !== 120) return { pass: false, logs: r2.logs, msg: "level=2, bonus=120 のときは 120 のままになるよう条件を確認しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！辞書データの読み出しと条件計算がバッチリです！" };
      }
    },
    {
      id: "rev_6_5",
      level: 6,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1 〜 Lv.6",
      title: "自作関数をループで呼び出して集計＆出力",
      skillTag: "Lv.1〜6 総仕上げ",
      purpose: "Lv.1〜6の総まとめ！引数 x が 10 以上なら x、そうでなければ 0 を返す関数 filterVal(x) を作り、配列 nums の全要素に filterVal を通した合計 ans（27）を求めて表示しよう。",
      mission: "関数 filterVal(x) を定義し、nums の各要素に適用した合計 ans（27）を作って画面表示しよう。",
      js: {
        initialEnv: { nums: [6, 15, 4, 12] },
        exportNames: ["filterVal", "ans"],
        quickChips: ["function filterVal(x) {", "let ans = 0;", "ans += filterVal(n);", "console.log(ans);"],
        solution: "function filterVal(x) {\n  if (x >= 10) {\n    return x;\n  }\n  return 0;\n}\nlet ans = 0;\nfor (let n of nums) {\n  ans += filterVal(n);\n}\nconsole.log(ans);",
        hint1: "① filterVal(x) を作る ② ans = 0 にして for (let n of nums) の中で ans += filterVal(n); ③ console.log(ans);",
        hint2: "function filterVal(x) {\n  if (x >= 10) return x;\n  return 0;\n}\nlet ans = 0;\nfor (let n of nums) {\n  ans += filterVal(n);\n}\nconsole.log(ans);",
        terms: [{ token: "ans += filterVal(n)", meaning: "自作関数をループの中で何度も呼び出して結果を集計する" }]
      },
      python: {
        initialEnv: { nums: [6, 15, 4, 12] },
        exportNames: ["filterVal", "ans"],
        quickChips: ["def filterVal(x):", "ans = 0", "ans += filterVal(n)", "print(ans)"],
        solution: "def filterVal(x):\n    if x >= 10:\n        return x\n    return 0\nans = 0\nfor n in nums:\n    ans += filterVal(n)\nprint(ans)",
        hint1: "先に def filterVal(x): を定義してから、下の for 文の中で filterVal(n) を呼びます。",
        hint2: "def filterVal(x):\n    if x >= 10:\n        return x\n    return 0\nans = 0\nfor n in nums:\n    ans += filterVal(n)\nprint(ans)",
        terms: [{ token: "関数の定義と呼び出し", meaning: "処理を関数に閉じ込めてループ側からシンプルに使う" }]
      },
      dncl: {
        initialEnv: { nums: [6, 15, 4, 12] },
        exportNames: ["filterVal", "ans"],
        quickChips: ["関数 filterVal(x):", "ans = 0", "ans += filterVal(n)", "表示する(ans)"],
        solution: "関数 filterVal(x):\n    もし x >= 10 ならば:\n        返す x\n    返す 0\nans = 0\nnums の各要素 n について繰り返す:\n    ans += filterVal(n)\n表示する(ans)",
        hint1: "関数 filterVal(x): を先に定義し、ループで filterVal(n) を足し込みます。",
        hint2: "関数 filterVal(x):\n    もし x >= 10 ならば:\n        返す x\n    返す 0\nans = 0\nnums の各要素 n について繰り返す:\n    ans += filterVal(n)\n表示する(ans)",
        terms: [{ token: "関数の再利用", meaning: "フィルタのルールを関数に分離してスッキリ書く" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { nums: [6, 15, 4, 12] }, ["filterVal", "ans"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (typeof r1.vars.filterVal !== "function") return { pass: false, logs: r1.logs, msg: "関数 filterVal(x) を定義しよう！" };
        if (r1.vars.filterVal(10) !== 10 || r1.vars.filterVal(9) !== 0) {
          return { pass: false, logs: r1.logs, msg: "filterVal は 10 以上ならそのまま、10 未満なら 0 を返すようにしよう！" };
        }
        if (r1.vars.ans !== 27 || r1.logs[0] !== "27") {
          return { pass: false, logs: r1.logs, msg: `ans=${r1.vars.ans}, 出力=${r1.logs[0]} でした（27 のはず）。` };
        }
        const r2 = engine.run(lang, code, { nums: [10, 20, 3] }, ["ans"]);
        if (!r2.ok || r2.vars.ans !== 30) return { pass: false, logs: r2.logs, msg: "別の配列でも動くよう nums をループで回そう！" };
        return { pass: true, logs: r1.logs, msg: "Lv.6 キーボード復習 全5問クリア！基礎文法を完全に使いこなしています！" };
      }
    },

    // ==================== Lv.7 復習（5問：Lv.1〜Lv.6 ＋ Lv.7 while・最大最小・硬貨） ====================
    {
      id: "rev_7_1",
      level: 7,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.4〜Lv.6（下位復習）",
      title: "【下位復習 Lv.4〜6】正の数だけ合計する関数",
      skillTag: "関数 × 配列 × 条件合計",
      purpose: "Lv.4〜6の復習！数値の配列 arr を受け取り、0より大きい（> 0）数だけを合計して返す関数 sumPositive(arr) を作ろう。",
      mission: "配列 arr の中の正の数（> 0）だけを合計して返す関数 sumPositive(arr) を定義しよう。",
      js: {
        initialEnv: {},
        exportNames: ["sumPositive"],
        quickChips: ["function sumPositive(arr) {", "let s = 0;", "if (x > 0) s += x;", "return s;"],
        solution: "function sumPositive(arr) {\n  let s = 0;\n  for (let x of arr) {\n    if (x > 0) {\n      s += x;\n    }\n  }\n  return s;\n}",
        hint1: "関数の中で合計変数 s = 0 を作り、for (let x of arr) で x > 0 なら足して return s; します。",
        hint2: "function sumPositive(arr) {\n  let s = 0;\n  for (let x of arr) {\n    if (x > 0) s += x;\n  }\n  return s;\n}",
        terms: [{ token: "関数＋配列走査", meaning: "配列を受け取って集計結果を返す関数パターン" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["sumPositive"],
        quickChips: ["def sumPositive(arr):", "    s = 0", "    for x in arr:", "        if x > 0:", "    return s"],
        solution: "def sumPositive(arr):\n    s = 0\n    for x in arr:\n        if x > 0:\n            s += x\n    return s",
        hint1: "def の中で s = 0 を作り、for と if で正の数だけ足してから return s します。",
        hint2: "def sumPositive(arr):\n    s = 0\n    for x in arr:\n        if x > 0:\n            s += x\n    return s",
        terms: [{ token: "関数＋配列走査", meaning: "リストを受け取って集計結果を返す関数パターン" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["sumPositive"],
        quickChips: ["関数 sumPositive(arr):", "    s = 0", "    arr の各要素 x について繰り返す:", "    返す s"],
        solution: "関数 sumPositive(arr):\n    s = 0\n    arr の各要素 x について繰り返す:\n        もし x > 0 ならば:\n            s += x\n    返す s",
        hint1: "関数の中で s = 0 を作り、最後に「返す s」を書きます。",
        hint2: "関数 sumPositive(arr):\n    s = 0\n    arr の各要素 x について繰り返す:\n        もし x > 0 ならば:\n            s += x\n    返す s",
        terms: [{ token: "関数＋配列走査", meaning: "配列を受け取って集計結果を返す関数パターン" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["sumPositive"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        const fn = res.vars.sumPositive;
        if (typeof fn !== "function") return { pass: false, logs: res.logs, msg: "関数 sumPositive(arr) が見つかりません。" };
        if (fn([-3, 5, 0, 8, -2]) !== 13 || fn([-1, -5]) !== 0) {
          return { pass: false, logs: res.logs, msg: `sumPositive([-3,5,0,8,-2])=${fn([-3, 5, 0, 8, -2])} でした（13 のはず）。` };
        }
        return { pass: true, logs: res.logs, msg: "正解！関数×配列×条件の復習が完璧です！" };
      }
    },
    {
      id: "rev_7_2",
      level: 7,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.7",
      title: "while で条件を満たすまで充電＆回数カウント",
      skillTag: "while 反復と回数記録",
      purpose: "用意された fuel（初期値 5）が 40 未満のあいだ、10 ずつ足し続けよう。同時に、何回充電したかを変数 steps に数えよう（結果 fuel=45, steps=4）。",
      mission: "while で fuel < 40 のあいだ fuel += 10 と steps += 1 を実行し、回数 steps を求めよう。",
      js: {
        initialEnv: { fuel: 5 },
        exportNames: ["fuel", "steps"],
        quickChips: ["let steps = 0;", "while (fuel < 40) {", "fuel += 10;", "steps += 1;"],
        solution: "let steps = 0;\nwhile (fuel < 40) {\n  fuel += 10;\n  steps += 1;\n}",
        hint1: "while の前に let steps = 0; を用意し、ループの中で fuel += 10; と steps += 1; を書きます。",
        hint2: "let steps = 0;\nwhile (fuel < 40) {\n  fuel += 10;\n  steps += 1;\n}",
        terms: [{ token: "while (条件)", meaning: "回数が決まっていない処理を条件が成り立つあいだ繰り返す" }]
      },
      python: {
        initialEnv: { fuel: 5 },
        exportNames: ["fuel", "steps"],
        quickChips: ["steps = 0", "while fuel < 40:", "    fuel += 10", "    steps += 1"],
        solution: "steps = 0\nwhile fuel < 40:\n    fuel += 10\n    steps += 1",
        hint1: "while fuel < 40: の中に fuel += 10 と steps += 1 を字下げして書きます。",
        hint2: "steps = 0\nwhile fuel < 40:\n    fuel += 10\n    steps += 1",
        terms: [{ token: "while 条件:", meaning: "終了条件に達するまで繰り返す反復" }]
      },
      dncl: {
        initialEnv: { fuel: 5 },
        exportNames: ["fuel", "steps"],
        quickChips: ["steps = 0", "fuel < 40 の間繰り返す:", "    fuel += 10", "    steps += 1"],
        solution: "steps = 0\nfuel < 40 の間繰り返す:\n    fuel += 10\n    steps += 1",
        hint1: "「fuel < 40 の間繰り返す:」の中で fuel と steps を増やします。",
        hint2: "steps = 0\nfuel < 40 の間繰り返す:\n    fuel += 10\n    steps += 1",
        terms: [{ token: "条件 の間繰り返す:", meaning: "共通テスト擬似言語の while 文" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { fuel: 5 }, ["fuel", "steps"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.fuel !== 45 || r1.vars.steps !== 4) {
          return { pass: false, logs: r1.logs, msg: `fuel=${r1.vars.fuel}, steps=${r1.vars.steps} でした（fuel=45, steps=4 のはず）。` };
        }
        const r2 = engine.run(lang, code, { fuel: 25 }, ["fuel", "steps"]);
        if (!r2.ok || r2.vars.fuel !== 45 || r2.vars.steps !== 2) {
          return { pass: false, logs: r2.logs, msg: "別の初期値 fuel=25 でも正しく動くよう while で書こう！" };
        }
        return { pass: true, logs: r1.logs, msg: "正解！条件反復とステップカウントが正確です！" };
      }
    },
    {
      id: "rev_7_3",
      level: 7,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.4 〜 Lv.7",
      title: "マイナスの数も正しい最大値アルゴリズム",
      skillTag: "最大値（先頭初期化）",
      purpose: "配列 temps にはマイナスの温度 [-5, -12, -2, -8] が入っている！仮の最大値 maxTemp を「0」ではなく配列の先頭で初期化して、正しく -2 を求めよう。",
      mission: "配列 temps の最大値（-2）を変数 maxTemp に求めよう（負だけの配列でも動くように！）。",
      js: {
        initialEnv: { temps: [-5, -12, -2, -8] },
        exportNames: ["maxTemp"],
        quickChips: ["let maxTemp = temps[0];", "for (let t of temps) {", "if (t > maxTemp) maxTemp = t;"],
        solution: "let maxTemp = temps[0];\nfor (let t of temps) {\n  if (t > maxTemp) {\n    maxTemp = t;\n  }\n}",
        hint1: "let maxTemp = temps[0]; から始めれば、すべてマイナスでも最大値 -2 が見つかります。",
        hint2: "let maxTemp = temps[0];\nfor (let t of temps) {\n  if (t > maxTemp) {\n    maxTemp = t;\n  }\n}",
        terms: [{ token: "maxTemp = temps[0]", meaning: "0初期化だと負の数ばかりのとき 0 が残ってしまうため、必ず先頭要素で初期化する" }]
      },
      python: {
        initialEnv: { temps: [-5, -12, -2, -8] },
        exportNames: ["maxTemp"],
        quickChips: ["maxTemp = temps[0]", "for t in temps:", "    if t > maxTemp:", "        maxTemp = t"],
        solution: "maxTemp = temps[0]\nfor t in temps:\n    if t > maxTemp:\n        maxTemp = t",
        hint1: "maxTemp = temps[0] で初期化し、t > maxTemp なら更新します。",
        hint2: "maxTemp = temps[0]\nfor t in temps:\n    if t > maxTemp:\n        maxTemp = t",
        terms: [{ token: "maxTemp = temps[0]", meaning: "マイナスの配列でも正しく最大値を見つける鉄則" }]
      },
      dncl: {
        initialEnv: { temps: [-5, -12, -2, -8] },
        exportNames: ["maxTemp"],
        quickChips: ["maxTemp = temps[0]", "temps の各要素 t について繰り返す:", "    もし t > maxTemp ならば:", "        maxTemp = t"],
        solution: "maxTemp = temps[0]\ntemps の各要素 t について繰り返す:\n    もし t > maxTemp ならば:\n        maxTemp = t",
        hint1: "最初に maxTemp = temps[0] を入れます。",
        hint2: "maxTemp = temps[0]\ntemps の各要素 t について繰り返す:\n    もし t > maxTemp ならば:\n        maxTemp = t",
        terms: [{ token: "maxTemp = temps[0]", meaning: "仮の最大値は配列の先頭要素にする" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { temps: [-5, -12, -2, -8] }, ["maxTemp"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.maxTemp !== -2) return { pass: false, logs: r1.logs, msg: `maxTemp=${r1.vars.maxTemp} でした（-2 のはず）。0 初期化していませんか？` };
        const r2 = engine.run(lang, code, { temps: [-50, -10, -30] }, ["maxTemp"]);
        if (!r2.ok || r2.vars.maxTemp !== -10) return { pass: false, logs: r2.logs, msg: "別のマイナス配列でも動くよう temps[0] で初期化しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！負のデータでも破綻しない最大値アルゴリズムが完成しました！" };
      }
    },
    {
      id: "rev_7_4",
      level: 7,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.5 ＋ Lv.7",
      title: "最小値と平均値を1回のループで求める",
      skillTag: "最小値と平均値",
      purpose: "配列 times = [16, 8, 24, 12] から、最小値 minTime（8）と平均値 avgTime（15）の両方を計算しよう。",
      mission: "times の最小値 minTime と平均値 avgTime を求めよう。",
      js: {
        initialEnv: { times: [16, 8, 24, 12] },
        exportNames: ["minTime", "avgTime"],
        quickChips: ["let minTime = times[0];", "let total = 0;", "if (t < minTime) minTime = t;", "let avgTime = total / times.length;"],
        solution: "let minTime = times[0];\nlet total = 0;\nfor (let t of times) {\n  total += t;\n  if (t < minTime) minTime = t;\n}\nlet avgTime = total / times.length;",
        hint1: "minTime = times[0] と total = 0 を作り、ループ後に total / times.length を求めます。",
        hint2: "let minTime = times[0];\nlet total = 0;\nfor (let t of times) {\n  total += t;\n  if (t < minTime) {\n    minTime = t;\n  }\n}\nlet avgTime = total / times.length;",
        terms: [{ token: "total / times.length", meaning: "合計を要素数で割って平均値を求める" }]
      },
      python: {
        initialEnv: { times: [16, 8, 24, 12] },
        exportNames: ["minTime", "avgTime"],
        quickChips: ["minTime = times[0]", "total = 0", "if t < minTime:", "avgTime = total / len(times)"],
        solution: "minTime = times[0]\ntotal = 0\nfor t in times:\n    total += t\n    if t < minTime:\n        minTime = t\navgTime = total / len(times)",
        hint1: "最小値は < で比較し、平均値は total / len(times) で計算します。",
        hint2: "minTime = times[0]\ntotal = 0\nfor t in times:\n    total += t\n    if t < minTime:\n        minTime = t\navgTime = total / len(times)",
        terms: [{ token: "total / len(times)", meaning: "合計を要素数で割って平均値を求める" }]
      },
      dncl: {
        initialEnv: { times: [16, 8, 24, 12] },
        exportNames: ["minTime", "avgTime"],
        quickChips: ["minTime = times[0]", "total = 0", "もし t < minTime ならば:", "avgTime = total / 要素数(times)"],
        solution: "minTime = times[0]\ntotal = 0\ntimes の各要素 t について繰り返す:\n    total += t\n    もし t < minTime ならば:\n        minTime = t\navgTime = total / 要素数(times)",
        hint1: "平均は total / 要素数(times) です。",
        hint2: "minTime = times[0]\ntotal = 0\ntimes の各要素 t について繰り返す:\n    total += t\n    もし t < minTime ならば:\n        minTime = t\navgTime = total / 要素数(times)",
        terms: [{ token: "total / 要素数(times)", meaning: "合計 ÷ 個数 で平均を算出する" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { times: [16, 8, 24, 12] }, ["minTime", "avgTime"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.minTime !== 8 || r1.vars.avgTime !== 15) {
          return { pass: false, logs: r1.logs, msg: `minTime=${r1.vars.minTime}, avgTime=${r1.vars.avgTime} でした（8 と 15 のはず）。` };
        }
        const r2 = engine.run(lang, code, { times: [10, 30, 20] }, ["minTime", "avgTime"]);
        if (!r2.ok || r2.vars.minTime !== 10 || r2.vars.avgTime !== 20) {
          return { pass: false, logs: r2.logs, msg: "別の配列でも動くようループと length / len で計算しよう！" };
        }
        return { pass: true, logs: r1.logs, msg: "正解！統計処理（最小値・平均値）がバッチリ書けました！" };
      }
    },
    {
      id: "rev_7_5",
      level: 7,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.1 〜 Lv.7",
      title: "切り捨てと余りで硬貨枚数（500・100・10円）を計算",
      skillTag: "整数商と余りのアルゴリズム",
      purpose: "金額 amount（例：680円）を、大きい硬貨から順に両替しよう。500円玉 c500、100円玉 c100、10円玉 c10 の枚数を求めよう（680 → 1枚, 1枚, 8枚）。",
      mission: "amount から c500、c100、c10（それぞれ切り捨て商と余り % を使って）を求めよう。",
      js: {
        initialEnv: { amount: 680 },
        exportNames: ["c500", "c100", "c10"],
        quickChips: ["Math.floor(", " % 500", " % 100", " / 10)"],
        solution: "let c500 = Math.floor(amount / 500);\nlet r1 = amount % 500;\nlet c100 = Math.floor(r1 / 100);\nlet r2 = r1 % 100;\nlet c10 = Math.floor(r2 / 10);",
        hint1: "500円の枚数は Math.floor(amount / 500)、残りは amount % 500。同じ流れで 100円・10円を計算します。",
        hint2: "let c500 = Math.floor(amount / 500);\nlet r1 = amount % 500;\nlet c100 = Math.floor(r1 / 100);\nlet r2 = r1 % 100;\nlet c10 = Math.floor(r2 / 10);",
        terms: [{ token: "Math.floor(a / b) と a % b", meaning: "商（枚数）と余り（残金）をセットで求めるお釣り計算" }]
      },
      python: {
        initialEnv: { amount: 680 },
        exportNames: ["c500", "c100", "c10"],
        quickChips: [" // 500", " % 500", " // 100", " % 100", " // 10"],
        solution: "c500 = amount // 500\nr1 = amount % 500\nc100 = r1 // 100\nr2 = r1 % 100\nc10 = r2 // 10",
        hint1: "Pythonでは // で切り捨て整数商、% で余りを求められます。",
        hint2: "c500 = amount // 500\nr1 = amount % 500\nc100 = r1 // 100\nr2 = r1 % 100\nc10 = r2 // 10",
        terms: [{ token: "// と %", meaning: "整数商（//）と余り（%）でお釣りの枚数を計算する" }]
      },
      dncl: {
        initialEnv: { amount: 680 },
        exportNames: ["c500", "c100", "c10"],
        quickChips: ["切り捨て(amount / 500)", "amount % 500", "切り捨て(r1 / 100)", "切り捨て(r2 / 10)"],
        solution: "c500 = 切り捨て(amount / 500)\nr1 = amount % 500\nc100 = 切り捨て(r1 / 100)\nr2 = r1 % 100\nc10 = 切り捨て(r2 / 10)",
        hint1: "切り捨て(amount / 500) で500円の枚数、amount % 500 で残額を出して次へ渡します。",
        hint2: "c500 = 切り捨て(amount / 500)\nr1 = amount % 500\nc100 = 切り捨て(r1 / 100)\nr2 = r1 % 100\nc10 = 切り捨て(r2 / 10)",
        terms: [{ token: "切り捨て(...) と %", meaning: "共通テスト頻出の硬貨・時刻換算アルゴリズム" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { amount: 680 }, ["c500", "c100", "c10"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.c500 !== 1 || r1.vars.c100 !== 1 || r1.vars.c10 !== 8) {
          return { pass: false, logs: r1.logs, msg: `c500=${r1.vars.c500}, c100=${r1.vars.c100}, c10=${r1.vars.c10} でした（1, 1, 8 のはず）。` };
        }
        const r2 = engine.run(lang, code, { amount: 1240 }, ["c500", "c100", "c10"]);
        if (!r2.ok || r2.vars.c500 !== 2 || r2.vars.c100 !== 2 || r2.vars.c10 !== 4) {
          return { pass: false, logs: r2.logs, msg: "1240円（2, 2, 4）など任意の金額でも動くよう計算式で書こう！" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.7 キーボード復習 全5問クリア！情報Ⅰの定番アルゴリズムが身につきました！" };
      }
    },

    // ==================== Lv.8 復習（5問：Lv.1〜Lv.7 ＋ Lv.8 探索・ソート） ====================
    {
      id: "rev_8_1",
      level: 8,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1〜Lv.7（下位復習）",
      title: "【下位復習 Lv.1〜7】while でHPを削り残りを表示",
      skillTag: "while × 出力の定着",
      purpose: "Lv.7までの復習！変数 hp（初期値 100）と damage（初期値 25）がある。hp が 20 より大きい（> 20）あいだ hp から damage を引き続け、ループ後の残り hp を画面表示しよう。",
      mission: "while で hp > 20 のあいだ hp -= damage をくり返し、最終 hp を画面に表示しよう。",
      js: {
        initialEnv: { hp: 100, damage: 25 },
        exportNames: ["hp"],
        quickChips: ["while (hp > 20) {", "  hp -= damage;", "console.log(hp);"],
        solution: "while (hp > 20) {\n  hp -= damage;\n}\nconsole.log(hp);",
        hint1: "while (hp > 20) { hp -= damage; } のあとに console.log(hp); を書きます。",
        hint2: "while (hp > 20) {\n  hp -= damage;\n}\nconsole.log(hp);",
        terms: [{ token: "while ＋ 出力", meaning: "条件を満たさなくなったらループを抜けて次の行へ進む" }]
      },
      python: {
        initialEnv: { hp: 100, damage: 25 },
        exportNames: ["hp"],
        quickChips: ["while hp > 20:", "    hp -= damage", "print(hp)"],
        solution: "while hp > 20:\n    hp -= damage\nprint(hp)",
        hint1: "print(hp) はループが終わったあと左端に戻して書きます。",
        hint2: "while hp > 20:\n    hp -= damage\nprint(hp)",
        terms: [{ token: "while ＋ 出力", meaning: "ループ後の字下げを戻した行が終了後に実行される" }]
      },
      dncl: {
        initialEnv: { hp: 100, damage: 25 },
        exportNames: ["hp"],
        quickChips: ["hp > 20 の間繰り返す:", "    hp -= damage", "表示する(hp)"],
        solution: "hp > 20 の間繰り返す:\n    hp -= damage\n表示する(hp)",
        hint1: "ループが終わったら左端で 表示する(hp) を呼びます。",
        hint2: "hp > 20 の間繰り返す:\n    hp -= damage\n表示する(hp)",
        terms: [{ token: "条件 の間繰り返す:", meaning: "回数が決まっていない反復処理" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { hp: 100, damage: 25 }, ["hp"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.hp !== 0 || r1.logs[0] !== "0") {
          return { pass: false, logs: r1.logs, msg: `hp=${r1.vars.hp}, 出力=${r1.logs[0]} でした（100→75→50→25→0 で 0 のはず）。` };
        }
        const r2 = engine.run(lang, code, { hp: 90, damage: 30 }, ["hp"]);
        if (!r2.ok || r2.vars.hp !== 0) return { pass: false, logs: r2.logs, msg: "別の値でも動くよう while と damage で計算しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！下位レベルの while 処理も完璧です！" };
      }
    },
    {
      id: "rev_8_2",
      level: 8,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.4 〜 Lv.8",
      title: "線形探索で target の場所（添字）を探す",
      skillTag: "線形探索と break",
      purpose: "配列 codes = [15, 28, 42, 51, 63] の先頭から順に調べ、target と一致したらその添字を変数 idx に入れてループを抜けよう（見つからない場合は -1）。",
      mission: "codes から target の添字を線形探索で変数 idx に求めよう（見つからない時は -1）。",
      js: {
        initialEnv: { codes: [15, 28, 42, 51, 63], target: 51 },
        exportNames: ["idx"],
        quickChips: ["let idx = -1;", "for (let i = 0; i < codes.length; i++) {", "if (codes[i] === target) {", "idx = i;", "break;"],
        solution: "let idx = -1;\nfor (let i = 0; i < codes.length; i++) {\n  if (codes[i] === target) {\n    idx = i;\n    break;\n  }\n}",
        hint1: "最初に idx = -1 にしておき、codes[i] === target なら idx = i; break; とします。",
        hint2: "let idx = -1;\nfor (let i = 0; i < codes.length; i++) {\n  if (codes[i] === target) {\n    idx = i;\n    break;\n  }\n}",
        terms: [{ token: "break", meaning: "目的のものが見つかった瞬間に無駄な探索を打ち切る命令" }]
      },
      python: {
        initialEnv: { codes: [15, 28, 42, 51, 63], target: 51 },
        exportNames: ["idx"],
        quickChips: ["idx = -1", "for i in range(len(codes)):", "if codes[i] == target:", "idx = i", "break"],
        solution: "idx = -1\nfor i in range(len(codes)):\n    if codes[i] == target:\n        idx = i\n        break",
        hint1: "idx = -1 で初期化し、codes[i] == target なら idx = i して break します。",
        hint2: "idx = -1\nfor i in range(len(codes)):\n    if codes[i] == target:\n        idx = i\n        break",
        terms: [{ token: "線形探索（リニアサーチ）", meaning: "先頭から1つずつ順番に調べていく基本の探索法" }]
      },
      dncl: {
        initialEnv: { codes: [15, 28, 42, 51, 63], target: 51 },
        exportNames: ["idx"],
        quickChips: ["idx = -1", "i を 0 から 要素数(codes) - 1 まで 1 ずつ増やしながら繰り返す:", "もし codes[i] == target ならば:", "idx = i", "抜ける"],
        solution: "idx = -1\ni を 0 から 要素数(codes) - 1 まで 1 ずつ増やしながら繰り返す:\n    もし codes[i] == target ならば:\n        idx = i\n        抜ける",
        hint1: "見つかったら idx = i を代入し、「抜ける」でループを止めます。",
        hint2: "idx = -1\ni を 0 から 要素数(codes) - 1 まで 1 ずつ増やしながら繰り返す:\n    もし codes[i] == target ならば:\n        idx = i\n        抜ける",
        terms: [{ token: "抜ける", meaning: "見つかった位置でループを終了する（break）" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { codes: [15, 28, 42, 51, 63], target: 51 }, ["idx"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.idx !== 3) return { pass: false, logs: r1.logs, msg: `target=51 のとき idx=${r1.vars.idx} でした（3 のはず）。` };
        const r2 = engine.run(lang, code, { codes: [15, 28, 42, 51, 63], target: 99 }, ["idx"]);
        if (!r2.ok || r2.vars.idx !== -1) return { pass: false, logs: r2.logs, msg: "見つからないときは -1 のままになるよう初期値 idx = -1 にしよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！線形探索を見事に自力で書けました！" };
      }
    },
    {
      id: "rev_8_3",
      level: 8,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.1 ＋ Lv.2 ＋ Lv.8",
      title: "一時変数 temp で2つの変数を交換して表示",
      skillTag: "変数のスワップ（交換）",
      purpose: "ソートの心臓部「スワップ」！用意された x と y の値を、一時変数 temp を使って安全に入れ替え、入れ替え後の x と y を順番に画面表示しよう。",
      mission: "temp を使って x と y の中身を交換し、1行目に x、2行目に y を表示しよう。",
      js: {
        initialEnv: { x: 11, y: 99 },
        exportNames: ["x", "y"],
        quickChips: ["let temp = x;", "x = y;", "y = temp;", "console.log(x);", "console.log(y);"],
        solution: "let temp = x;\nx = y;\ny = temp;\nconsole.log(x);\nconsole.log(y);",
        hint1: "temp = x → x = y → y = temp の順に入れ替えたあと、x と y を表示します。",
        hint2: "let temp = x;\nx = y;\ny = temp;\nconsole.log(x);\nconsole.log(y);",
        terms: [{ token: "temp（一時退避）", meaning: "片方の値が上書きで消えないよう仮置きする変数" }]
      },
      python: {
        initialEnv: { x: 11, y: 99 },
        exportNames: ["x", "y"],
        quickChips: ["temp = x", "x = y", "y = temp", "print(x)", "print(y)"],
        solution: "temp = x\nx = y\ny = temp\nprint(x)\nprint(y)",
        hint1: "temp = x → x = y → y = temp の順に書きます。",
        hint2: "temp = x\nx = y\ny = temp\nprint(x)\nprint(y)",
        terms: [{ token: "temp = x → x = y → y = temp", meaning: "2変数を入れ替える基本手順" }]
      },
      dncl: {
        initialEnv: { x: 11, y: 99 },
        exportNames: ["x", "y"],
        quickChips: ["temp = x", "x = y", "y = temp", "表示する(x)", "表示する(y)"],
        solution: "temp = x\nx = y\ny = temp\n表示する(x)\n表示する(y)",
        hint1: "temp に x を逃がしてから x = y、最後に y = temp です。",
        hint2: "temp = x\nx = y\ny = temp\n表示する(x)\n表示する(y)",
        terms: [{ token: "値の交換（スワップ）", meaning: "並び替えアルゴリズムで必ず使う基本操作" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { x: 11, y: 99 }, ["x", "y"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.x !== 99 || r1.vars.y !== 11 || r1.logs.join(",") !== "99,11") {
          return { pass: false, logs: r1.logs, msg: `x=${r1.vars.x}, y=${r1.vars.y}, 出力=[${r1.logs.join(",")}] でした（x=99, y=11 になるはず）。` };
        }
        const r2 = engine.run(lang, code, { x: 5, y: 8 }, ["x", "y"]);
        if (!r2.ok || r2.vars.x !== 8 || r2.vars.y !== 5) return { pass: false, logs: r2.logs, msg: "99や11を直書きせず変数どうしを交換しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！スワップの3行をそらで書けるようになりました！" };
      }
    },
    {
      id: "rev_8_4",
      level: 8,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.3 〜 Lv.8",
      title: "二分探索（バイナリサーチ）を完成させる",
      skillTag: "二分探索アルゴリズム",
      purpose: "小さい順に並んだ配列 arr = [5, 12, 19, 27, 35, 44, 58] から target の位置を二分探索で探し、添字を found に代入しよう（見つからない時は -1）。",
      mission: "二分探索（low, high, mid）を自分で書いて、arr から target の添字を found に求めよう。",
      js: {
        initialEnv: { arr: [5, 12, 19, 27, 35, 44, 58], target: 44 },
        exportNames: ["found"],
        quickChips: ["let low = 0;", "let high = arr.length - 1;", "let found = -1;", "while (low <= high) {", "Math.floor((low + high) / 2)"],
        solution: "let low = 0;\nlet high = arr.length - 1;\nlet found = -1;\nwhile (low <= high) {\n  let mid = Math.floor((low + high) / 2);\n  if (arr[mid] === target) {\n    found = mid;\n    break;\n  } else if (arr[mid] < target) {\n    low = mid + 1;\n  } else {\n    high = mid - 1;\n  }\n}",
        hint1: "mid = Math.floor((low + high) / 2) で真ん中を調べ、target より小さければ low = mid + 1、大きければ high = mid - 1 に狭めます。",
        hint2: "let low = 0;\nlet high = arr.length - 1;\nlet found = -1;\nwhile (low <= high) {\n  let mid = Math.floor((low + high) / 2);\n  if (arr[mid] === target) {\n    found = mid;\n    break;\n  } else if (arr[mid] < target) {\n    low = mid + 1;\n  } else {\n    high = mid - 1;\n  }\n}",
        terms: [{ token: "二分探索", meaning: "毎回探索範囲を半分ずつ狭めることで高速に検索するアルゴリズム" }]
      },
      python: {
        initialEnv: { arr: [5, 12, 19, 27, 35, 44, 58], target: 44 },
        exportNames: ["found"],
        quickChips: ["low = 0", "high = len(arr) - 1", "found = -1", "while low <= high:", "(low + high) // 2"],
        solution: "low = 0\nhigh = len(arr) - 1\nfound = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        found = mid\n        break\n    elif arr[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1",
        hint1: "mid = (low + high) // 2 で中央の添字を計算し、大小比較で low / high を更新します。",
        hint2: "low = 0\nhigh = len(arr) - 1\nfound = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        found = mid\n        break\n    elif arr[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1",
        terms: [{ token: "二分探索", meaning: "毎回探索範囲を半分ずつ狭める高速アルゴリズム" }]
      },
      dncl: {
        initialEnv: { arr: [5, 12, 19, 27, 35, 44, 58], target: 44 },
        exportNames: ["found"],
        quickChips: ["low = 0", "high = 要素数(arr) - 1", "found = -1", "low <= high の間繰り返す:", "切り捨て((low + high) / 2)"],
        solution: "low = 0\nhigh = 要素数(arr) - 1\nfound = -1\nlow <= high の間繰り返す:\n    mid = 切り捨て((low + high) / 2)\n    もし arr[mid] == target ならば:\n        found = mid\n        抜ける\n    そうでなければもし arr[mid] < target ならば:\n        low = mid + 1\n    そうでなければ:\n        high = mid - 1",
        hint1: "arr[mid] < target なら右半分へ（low = mid + 1）、それ以外は左半分へ（high = mid - 1）絞ります。",
        hint2: "low = 0\nhigh = 要素数(arr) - 1\nfound = -1\nlow <= high の間繰り返す:\n    mid = 切り捨て((low + high) / 2)\n    もし arr[mid] == target ならば:\n        found = mid\n        抜ける\n    そうでなければもし arr[mid] < target ならば:\n        low = mid + 1\n    そうでなければ:\n        high = mid - 1",
        terms: [{ token: "二分探索（共通テスト頻出）", meaning: "整列済みデータに対して中央値と比較し探索範囲を半減させる" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { arr: [5, 12, 19, 27, 35, 44, 58], target: 44 }, ["found"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.found !== 5) return { pass: false, logs: r1.logs, msg: `target=44 のとき found=${r1.vars.found} でした（5 のはず）。` };
        const r2 = engine.run(lang, code, { arr: [5, 12, 19, 27, 35, 44, 58], target: 5 }, ["found"]);
        const r3 = engine.run(lang, code, { arr: [5, 12, 19, 27, 35, 44, 58], target: 30 }, ["found"]);
        if (!r2.ok || r2.vars.found !== 0 || !r3.ok || r3.vars.found !== -1) {
          return { pass: false, logs: r1.logs, msg: "先頭（5→0）や存在しない値（30→-1）でも正しく動くよう二分探索を書こう！" };
        }
        return { pass: true, logs: r1.logs, msg: "正解！共通テスト最頻出の二分探索を自力で組み上げました！" };
      }
    },
    {
      id: "rev_8_5",
      level: 8,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.4 〜 Lv.8",
      title: "バブルソート（応用：大きい順＝降順に並べ替え）",
      skillTag: "2重ループ × スワップ応用",
      purpose: "本編では小さい順でしたが、復習では応用として配列 scores を「大きい順（降順）」にバブルソートで並べ替えよう！隣り合う比較の向き（<）に注意しよう。",
      mission: "scores = [15, 40, 25, 60] をバブルソートで大きい順 [60, 40, 25, 15] に並べ替えよう。",
      js: {
        initialEnv: { scores: [15, 40, 25, 60] },
        exportNames: ["scores"],
        quickChips: ["for (let i = 0; i < scores.length; i++) {", "for (let j = 0; j < scores.length - 1; j++) {", "if (scores[j] < scores[j + 1]) {"],
        solution: "for (let i = 0; i < scores.length; i++) {\n  for (let j = 0; j < scores.length - 1; j++) {\n    if (scores[j] < scores[j + 1]) {\n      let temp = scores[j];\n      scores[j] = scores[j + 1];\n      scores[j + 1] = temp;\n    }\n  }\n}",
        hint1: "左 scores[j] が右 scores[j + 1] より小さいとき（<）に入れ替えると、大きい順に並びます！",
        hint2: "for (let i = 0; i < scores.length; i++) {\n  for (let j = 0; j < scores.length - 1; j++) {\n    if (scores[j] < scores[j + 1]) {\n      let temp = scores[j];\n      scores[j] = scores[j + 1];\n      scores[j + 1] = temp;\n    }\n  }\n}",
        terms: [{ token: "scores[j] < scores[j + 1]", meaning: "比較の向きを < にすると、大きい値が左へ集まり降順になる" }]
      },
      python: {
        initialEnv: { scores: [15, 40, 25, 60] },
        exportNames: ["scores"],
        quickChips: ["for i in range(len(scores)):", "for j in range(len(scores) - 1):", "if scores[j] < scores[j + 1]:"],
        solution: "for i in range(len(scores)):\n    for j in range(len(scores) - 1):\n        if scores[j] < scores[j + 1]:\n            temp = scores[j]\n            scores[j] = scores[j + 1]\n            scores[j + 1] = temp",
        hint1: "左 scores[j] が右 scores[j + 1] より小さい（<）ときに temp で交換します。",
        hint2: "for i in range(len(scores)):\n    for j in range(len(scores) - 1):\n        if scores[j] < scores[j + 1]:\n            temp = scores[j]\n            scores[j] = scores[j + 1]\n            scores[j + 1] = temp",
        terms: [{ token: "降順バブルソート", meaning: "左 < 右 のとき交換すると大きい順に整列する" }]
      },
      dncl: {
        initialEnv: { scores: [15, 40, 25, 60] },
        exportNames: ["scores"],
        quickChips: ["i を 0 から 要素数(scores) - 1 まで 1 ずつ増やしながら繰り返す:", "j を 0 から 要素数(scores) - 2 まで 1 ずつ増やしながら繰り返す:", "もし scores[j] < scores[j + 1] ならば:"],
        solution: "i を 0 から 要素数(scores) - 1 まで 1 ずつ増やしながら繰り返す:\n    j を 0 から 要素数(scores) - 2 まで 1 ずつ増やしながら繰り返す:\n        もし scores[j] < scores[j + 1] ならば:\n            temp = scores[j]\n            scores[j] = scores[j + 1]\n            scores[j + 1] = temp",
        hint1: "もし scores[j] < scores[j + 1] ならば: で隣同士を交換します。",
        hint2: "i を 0 から 要素数(scores) - 1 まで 1 ずつ増やしながら繰り返す:\n    j を 0 から 要素数(scores) - 2 まで 1 ずつ増やしながら繰り返す:\n        もし scores[j] < scores[j + 1] ならば:\n            temp = scores[j]\n            scores[j] = scores[j + 1]\n            scores[j + 1] = temp",
        terms: [{ token: "降順バブルソート", meaning: "不等号の向きを変えるだけで大きい順・小さい順を切り替えられる" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { scores: [15, 40, 25, 60] }, ["scores"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (!Array.isArray(r1.vars.scores) || r1.vars.scores.join(",") !== "60,40,25,15") {
          return { pass: false, logs: r1.logs, msg: `現在の scores は ${engine.formatValue(r1.vars.scores)} です（[60, 40, 25, 15] に並べ替えよう）。` };
        }
        const r2 = engine.run(lang, code, { scores: [3, 9, 1, 7] }, ["scores"]);
        if (!r2.ok || !Array.isArray(r2.vars.scores) || r2.vars.scores.join(",") !== "9,7,3,1") {
          return { pass: false, logs: r2.logs, msg: "別の配列 [3, 9, 1, 7] でも [9, 7, 3, 1] に整列するように書こう！" };
        }
        return { pass: true, logs: r1.logs, msg: "Lv.8 キーボード復習 全5問クリア！探索とソートを完全マスターしました！" };
      }
    },

    // ==================== Lv.9 復習（5問：Lv.1〜Lv.8 ＋ Lv.9 乱数とシミュレーション） ====================
    {
      id: "rev_9_1",
      level: 9,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.6〜Lv.8（下位復習）",
      title: "【下位復習 Lv.6〜8】配列探索関数 findPos(arr, target)",
      skillTag: "関数 × 探索の復習",
      purpose: "Lv.6〜8の復習！配列 arr と探す値 target の2つを引数にとり、一致した先頭の添字を返す関数 findPos(arr, target)（なければ -1）を作ろう。",
      mission: "findPos(arr, target) を定義し、見つかった位置または -1 を return しよう。",
      js: {
        initialEnv: {},
        exportNames: ["findPos"],
        quickChips: ["function findPos(arr, target) {", "if (arr[i] === target) return i;", "return -1;"],
        solution: "function findPos(arr, target) {\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] === target) {\n      return i;\n    }\n  }\n  return -1;\n}",
        hint1: "見つけた瞬間に return i; で返せば、そのままループも関数も終了します。",
        hint2: "function findPos(arr, target) {\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] === target) return i;\n  }\n  return -1;\n}",
        terms: [{ token: "関数内の早期 return", meaning: "見つかった時点で return i とすれば break 不要で抜けられる" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["findPos"],
        quickChips: ["def findPos(arr, target):", "    for i in range(len(arr)):", "        if arr[i] == target:", "            return i", "    return -1"],
        solution: "def findPos(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1",
        hint1: "ループの中で見つかったら return i、ループを最後まで抜けてしまったら return -1 します。",
        hint2: "def findPos(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1",
        terms: [{ token: "2引数の探索関数", meaning: "データと検索対象を渡して汎用的に使える関数" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["findPos"],
        quickChips: ["関数 findPos(arr, target):", "    i を 0 から 要素数(arr) - 1 まで 1 ずつ増やしながら繰り返す:", "        もし arr[i] == target ならば:", "            返す i", "    返す -1"],
        solution: "関数 findPos(arr, target):\n    i を 0 から 要素数(arr) - 1 まで 1 ずつ増やしながら繰り返す:\n        もし arr[i] == target ならば:\n            返す i\n    返す -1",
        hint1: "見つかったら「返す i」、ループ終了後は「返す -1」を書きます。",
        hint2: "関数 findPos(arr, target):\n    i を 0 から 要素数(arr) - 1 まで 1 ずつ増やしながら繰り返す:\n        もし arr[i] == target ならば:\n            返す i\n    返す -1",
        terms: [{ token: "2引数の関数", meaning: "カンマ区切りで複数データを受け取る" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["findPos"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        const fn = res.vars.findPos;
        if (typeof fn !== "function") return { pass: false, logs: res.logs, msg: "関数 findPos(arr, target) が見つかりません。" };
        if (fn([10, 20, 30], 20) !== 1 || fn([10, 20, 30], 99) !== -1) {
          return { pass: false, logs: res.logs, msg: `findPos([10,20,30], 20)=${fn([10, 20, 30], 20)} でした（1 と -1 のはず）。` };
        }
        return { pass: true, logs: res.logs, msg: "正解！関数×線形探索の復習が完璧です！" };
      }
    },
    {
      id: "rev_9_2",
      level: 9,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.2 ＋ Lv.9",
      title: "サイコロ2個の合計 diceSum を乱数で作る",
      skillTag: "1〜6の乱数 × 加算",
      purpose: "1〜6 の整数乱数を2回作り（d1 と d2）、その合計を diceSum に代入しよう（2〜12 の間で毎回ランダムに変わればOK）。",
      mission: "1〜6の乱数を2個生成して足し、変数 diceSum（2〜12）を作ろう。",
      js: {
        initialEnv: {},
        exportNames: ["diceSum"],
        quickChips: ["Math.floor(Math.random() * 6) + 1", "let diceSum = d1 + d2;"],
        solution: "let d1 = Math.floor(Math.random() * 6) + 1;\nlet d2 = Math.floor(Math.random() * 6) + 1;\nlet diceSum = d1 + d2;",
        hint1: "1個のサイコロは Math.floor(Math.random() * 6) + 1 です。これを2回分作って足します。",
        hint2: "let d1 = Math.floor(Math.random() * 6) + 1;\nlet d2 = Math.floor(Math.random() * 6) + 1;\nlet diceSum = d1 + d2;",
        terms: [{ token: "d1 + d2", meaning: "2つの乱数を足すことで 7 が出やすい確率分布が自然にできる" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["diceSum"],
        quickChips: ["import random", "random.randint(1, 6)", "diceSum = d1 + d2"],
        solution: "import random\nd1 = random.randint(1, 6)\nd2 = random.randint(1, 6)\ndiceSum = d1 + d2",
        hint1: "import random のあと、random.randint(1, 6) を2回呼んで足します。",
        hint2: "import random\nd1 = random.randint(1, 6)\nd2 = random.randint(1, 6)\ndiceSum = d1 + d2",
        terms: [{ token: "random.randint(1, 6)", meaning: "1〜6の整数をランダムに生成する" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["diceSum"],
        quickChips: ["乱数(1, 6)", "diceSum = d1 + d2"],
        solution: "d1 = 乱数(1, 6)\nd2 = 乱数(1, 6)\ndiceSum = d1 + d2",
        hint1: "乱数(1, 6) を2回呼んで合計を diceSum に入れます。",
        hint2: "d1 = 乱数(1, 6)\nd2 = 乱数(1, 6)\ndiceSum = d1 + d2",
        terms: [{ token: "乱数(1, 6)", meaning: "1以上6以下の整数乱数を作る" }]
      },
      validate(engine, lang, code) {
        const rolls = [];
        for (let t = 0; t < 15; t++) {
          const r = engine.run(lang, code, {}, ["diceSum"]);
          if (!r.ok) return { pass: false, logs: r.logs, msg: r.error };
          const s = r.vars.diceSum;
          if (!Number.isInteger(s) || s < 2 || s > 12) {
            return { pass: false, logs: r.logs, msg: `diceSum が ${s} でした（2〜12 の整数になるはずです）。` };
          }
          rolls.push(s);
        }
        if (new Set(rolls).size < 2) {
          return { pass: false, logs: [`15回の値: ${rolls.join(", ")}`], msg: "毎回同じ値になっています。乱数を2回使って毎回変わるようにしよう！" };
        }
        return { pass: true, logs: [`15回テストの合計値: ${rolls.join(", ")}`], msg: "正解！ランダムな2個のサイコロモデルが作れました！" };
      }
    },
    {
      id: "rev_9_3",
      level: 9,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.4 ＋ Lv.5 ＋ Lv.9",
      title: "200回の当たり確率シミュレーション",
      skillTag: "多数回試行 × カウンター",
      purpose: "1〜10の整数乱数を trials = 200 回引き、3 以下（<= 3）が出たら「当たり」として win を 1 増やし、確率 rate = win / trials を計算しよう。",
      mission: "trials = 200 回、1〜10の乱数が 3 以下なら win += 1 して rate = win / trials を求めよう。",
      js: {
        initialEnv: {},
        exportNames: ["trials", "win", "rate"],
        quickChips: ["let trials = 200;", "let win = 0;", "Math.floor(Math.random() * 10) + 1", "let rate = win / trials;"],
        solution: "let trials = 200;\nlet win = 0;\nfor (let i = 0; i < trials; i++) {\n  let n = Math.floor(Math.random() * 10) + 1;\n  if (n <= 3) {\n    win += 1;\n  }\n}\nlet rate = win / trials;",
        hint1: "1〜10の乱数は Math.floor(Math.random() * 10) + 1 です。200回ループで n <= 3 を数えます。",
        hint2: "let trials = 200;\nlet win = 0;\nfor (let i = 0; i < trials; i++) {\n  let n = Math.floor(Math.random() * 10) + 1;\n  if (n <= 3) win += 1;\n}\nlet rate = win / trials;",
        terms: [{ token: "win / trials", meaning: "試行回数に対する当たりの割合（理論値 0.3 に近づく）" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["trials", "win", "rate"],
        quickChips: ["import random", "trials = 200", "win = 0", "random.randint(1, 10)", "rate = win / trials"],
        solution: "import random\ntrials = 200\nwin = 0\nfor i in range(trials):\n    n = random.randint(1, 10)\n    if n <= 3:\n        win += 1\nrate = win / trials",
        hint1: "random.randint(1, 10) を200回引き、n <= 3 なら win += 1 します。",
        hint2: "import random\ntrials = 200\nwin = 0\nfor i in range(trials):\n    n = random.randint(1, 10)\n    if n <= 3:\n        win += 1\nrate = win / trials",
        terms: [{ token: "win / trials", meaning: "実験から確率（相対度数）を求める式" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["trials", "win", "rate"],
        quickChips: ["trials = 200", "win = 0", "乱数(1, 10)", "rate = win / trials"],
        solution: "trials = 200\nwin = 0\ni を 0 から trials - 1 まで 1 ずつ増やしながら繰り返す:\n    n = 乱数(1, 10)\n    もし n <= 3 ならば:\n        win += 1\nrate = win / trials",
        hint1: "乱数(1, 10) が 3 以下なら win += 1 します。",
        hint2: "trials = 200\nwin = 0\ni を 0 から trials - 1 まで 1 ずつ増やしながら繰り返す:\n    n = 乱数(1, 10)\n    もし n <= 3 ならば:\n        win += 1\nrate = win / trials",
        terms: [{ token: "乱数(1, 10)", meaning: "1〜10の整数をランダムに作る" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, {}, ["trials", "win", "rate"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.trials !== 200) return { pass: false, logs: r1.logs, msg: `trials が ${r1.vars.trials} でした（200 にしよう）。` };
        if (typeof r1.vars.win !== "number" || r1.vars.win < 20 || r1.vars.win > 110) {
          return { pass: false, logs: r1.logs, msg: `win=${r1.vars.win} が極端です（200回中 約60回 前後になるはず）。乱数の範囲と <= 3 を確認しよう！` };
        }
        if (Math.abs((r1.vars.rate || 0) - r1.vars.win / 200) > 0.001) {
          return { pass: false, logs: r1.logs, msg: "rate = win / trials で割合を計算しよう！" };
        }
        return { pass: true, logs: [`win=${r1.vars.win}/200, rate=${r1.vars.rate}`], msg: "正解！確率シミュレーションをゼロから書けました！" };
      }
    },
    {
      id: "rev_9_4",
      level: 9,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.3〜Lv.5 ＋ Lv.9",
      title: "小数乱数で領域面積を推定する",
      skillTag: "小数乱数 × 座標判定",
      purpose: "0以上1未満の小数乱数 x, y を trials = 200 回生成し、三角形領域「x + y <= 1」に入る回数 hit と割合 ratio = hit / trials（理論値 0.5 前後）を求めよう。",
      mission: "200回 x, y の小数乱数を作り、x + y <= 1 を満たす回数 hit と割合 ratio を求めよう。",
      js: {
        initialEnv: {},
        exportNames: ["trials", "hit", "ratio"],
        quickChips: ["let trials = 200;", "let hit = 0;", "Math.random()", "if (x + y <= 1) {", "let ratio = hit / trials;"],
        solution: "let trials = 200;\nlet hit = 0;\nfor (let i = 0; i < trials; i++) {\n  let x = Math.random();\n  let y = Math.random();\n  if (x + y <= 1) {\n    hit += 1;\n  }\n}\nlet ratio = hit / trials;",
        hint1: "x = Math.random() と y = Math.random() を作り、x + y <= 1 を数えます。",
        hint2: "let trials = 200;\nlet hit = 0;\nfor (let i = 0; i < trials; i++) {\n  let x = Math.random();\n  let y = Math.random();\n  if (x + y <= 1) hit += 1;\n}\nlet ratio = hit / trials;",
        terms: [{ token: "Math.random()", meaning: "0以上1未満の小数を1つ返す関数" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["trials", "hit", "ratio"],
        quickChips: ["import random", "trials = 200", "hit = 0", "random.random()", "ratio = hit / trials"],
        solution: "import random\ntrials = 200\nhit = 0\nfor i in range(trials):\n    x = random.random()\n    y = random.random()\n    if x + y <= 1:\n        hit += 1\nratio = hit / trials",
        hint1: "random.random() で0〜1の小数が得られます。",
        hint2: "import random\ntrials = 200\nhit = 0\nfor i in range(trials):\n    x = random.random()\n    y = random.random()\n    if x + y <= 1:\n        hit += 1\nratio = hit / trials",
        terms: [{ token: "random.random()", meaning: "0以上1未満の小数を返す" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["trials", "hit", "ratio"],
        quickChips: ["trials = 200", "hit = 0", "小数乱数()", "ratio = hit / trials"],
        solution: "trials = 200\nhit = 0\ni を 0 から trials - 1 まで 1 ずつ増やしながら繰り返す:\n    x = 小数乱数()\n    y = 小数乱数()\n    もし x + y <= 1 ならば:\n        hit += 1\nratio = hit / trials",
        hint1: "小数乱数() を2回呼んで x と y を作ります。",
        hint2: "trials = 200\nhit = 0\ni を 0 から trials - 1 まで 1 ずつ増やしながら繰り返す:\n    x = 小数乱数()\n    y = 小数乱数()\n    もし x + y <= 1 ならば:\n        hit += 1\nratio = hit / trials",
        terms: [{ token: "小数乱数()", meaning: "0以上1未満のランダムな小数を返す" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, {}, ["trials", "hit", "ratio"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.trials !== 200) return { pass: false, logs: r1.logs, msg: "trials = 200 にしよう！" };
        if (typeof r1.vars.hit !== "number" || r1.vars.hit < 55 || r1.vars.hit > 145) {
          return { pass: false, logs: r1.logs, msg: `hit=${r1.vars.hit} が極端です（約100回前後になるはず）。x + y <= 1 を確認しよう！` };
        }
        if (Math.abs((r1.vars.ratio || 0) - r1.vars.hit / 200) > 0.001) {
          return { pass: false, logs: r1.logs, msg: "ratio = hit / trials を計算しよう！" };
        }
        return { pass: true, logs: [`hit=${r1.vars.hit}/200, ratio=${r1.vars.ratio}`], msg: "正解！ランダムな点で面積比を求めるモンテカルロ法が書けました！" };
      }
    },
    {
      id: "rev_9_5",
      level: 9,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.4 〜 Lv.9",
      title: "在庫シミュレーション（下限0・推移ログ記録）",
      skillTag: "状態推移モデル＋配列追加",
      purpose: "毎日の入荷数配列 orders と1日の最大出荷数 limit がある。stock = 0 から始め、各日で「stock += order」のあと「stock = max(0, stock - limit)」と0未満にならないよう減らし、その日の終わり在庫を配列 log へ追加しよう。",
      mission: "orders の各日を処理し、最終在庫 stock と日別推移配列 log を求めよう。",
      js: {
        initialEnv: { orders: [5, 1, 4, 2], limit: 3 },
        exportNames: ["stock", "log"],
        quickChips: ["let stock = 0;", "let log = [];", "Math.max(0, stock - limit)", "log.push(stock);"],
        solution: "let stock = 0;\nlet log = [];\nfor (let order of orders) {\n  stock += order;\n  stock = Math.max(0, stock - limit);\n  log.push(stock);\n}",
        hint1: "出荷後にマイナスにならないよう Math.max(0, stock - limit) を使い、log.push(stock) で記録します。",
        hint2: "let stock = 0;\nlet log = [];\nfor (let order of orders) {\n  stock += order;\n  stock = Math.max(0, stock - limit);\n  log.push(stock);\n}",
        terms: [{ token: "Math.max(0, ...)", meaning: "計算結果が 0 未満になったら 0 に揃える下限ガード" }]
      },
      python: {
        initialEnv: { orders: [5, 1, 4, 2], limit: 3 },
        exportNames: ["stock", "log"],
        quickChips: ["stock = 0", "log = []", "max(0, stock - limit)", "log.append(stock)"],
        solution: "stock = 0\nlog = []\nfor order in orders:\n    stock += order\n    stock = max(0, stock - limit)\n    log.append(stock)",
        hint1: "max(0, stock - limit) で下限 0 を守り、log.append(stock) でリストに足します。",
        hint2: "stock = 0\nlog = []\nfor order in orders:\n    stock += order\n    stock = max(0, stock - limit)\n    log.append(stock)",
        terms: [{ token: "max(0, stock - limit)", meaning: "在庫がマイナスにならないモデル化" }]
      },
      dncl: {
        initialEnv: { orders: [5, 1, 4, 2], limit: 3 },
        exportNames: ["stock", "log"],
        quickChips: ["stock = 0", "log = []", "最大(0, stock - limit)", "末尾に追加(log, stock)"],
        solution: "stock = 0\nlog = []\norders の各要素 order について繰り返す:\n    stock += order\n    stock = 最大(0, stock - limit)\n    末尾に追加(log, stock)",
        hint1: "最大(0, stock - limit) で下限 0 にし、末尾に追加(log, stock) で記録します。",
        hint2: "stock = 0\nlog = []\norders の各要素 order について繰り返す:\n    stock += order\n    stock = 最大(0, stock - limit)\n    末尾に追加(log, stock)",
        terms: [{ token: "末尾に追加(log, stock)", meaning: "配列の最後にその日の結果を記録する" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { orders: [5, 1, 4, 2], limit: 3 }, ["stock", "log"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.stock !== 0 || !Array.isArray(r1.vars.log) || r1.vars.log.join(",") !== "2,0,1,0") {
          return { pass: false, logs: r1.logs, msg: `stock=${r1.vars.stock}, log=${engine.formatValue(r1.vars.log)} でした（stock=0, log=[2,0,1,0] のはず）。` };
        }
        const r2 = engine.run(lang, code, { orders: [6, 2], limit: 4 }, ["stock", "log"]);
        if (!r2.ok || r2.vars.stock !== 0 || !Array.isArray(r2.vars.log) || r2.vars.log.join(",") !== "2,0") {
          return { pass: false, logs: r2.logs, msg: "別の入荷データでも動くよう配列と limit を使って書こう！" };
        }
        return { pass: true, logs: [`日別在庫推移: ${r1.vars.log.join(" -> ")}`], msg: "Lv.9 キーボード復習 全5問クリア！シミュレーションの思考法が定着しました！" };
      }
    },

    // ==================== Lv.10 復習（5問：Lv.1〜Lv.9 ＋ Lv.10 2次元配列＆API） ====================
    {
      id: "rev_10_1",
      level: 10,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.5〜Lv.9（下位復習）",
      title: "【下位復習 Lv.5〜9】最大値と最小値の差（範囲）を求める",
      skillTag: "最大値・最小値と演算",
      purpose: "Lv.9までの復習！配列 vals から最大値 maxV と最小値 minV の両方を見つけ、データの広がり（範囲）を表す差 rangeV = maxV - minV を計算しよう。",
      mission: "vals の最大値 maxV と最小値 minV を探し、rangeV = maxV - minV を求めよう。",
      js: {
        initialEnv: { vals: [14, 52, 9, 38, 27] },
        exportNames: ["maxV", "minV", "rangeV"],
        quickChips: ["let maxV = vals[0];", "let minV = vals[0];", "if (v > maxV) maxV = v;", "let rangeV = maxV - minV;"],
        solution: "let maxV = vals[0];\nlet minV = vals[0];\nfor (let v of vals) {\n  if (v > maxV) maxV = v;\n  if (v < minV) minV = v;\n}\nlet rangeV = maxV - minV;",
        hint1: "maxV と minV の両方を vals[0] で初期化してループで更新し、最後に引き算します。",
        hint2: "let maxV = vals[0];\nlet minV = vals[0];\nfor (let v of vals) {\n  if (v > maxV) maxV = v;\n  if (v < minV) minV = v;\n}\nlet rangeV = maxV - minV;",
        terms: [{ token: "maxV - minV", meaning: "データの散らばりを表す基本的な統計指標（範囲・レンジ）" }]
      },
      python: {
        initialEnv: { vals: [14, 52, 9, 38, 27] },
        exportNames: ["maxV", "minV", "rangeV"],
        quickChips: ["maxV = vals[0]", "minV = vals[0]", "if v > maxV:", "rangeV = maxV - minV"],
        solution: "maxV = vals[0]\nminV = vals[0]\nfor v in vals:\n    if v > maxV:\n        maxV = v\n    if v < minV:\n        minV = v\nrangeV = maxV - minV",
        hint1: "maxV と minV を vals[0] で初期化し、ループ後に rangeV = maxV - minV を求めます。",
        hint2: "maxV = vals[0]\nminV = vals[0]\nfor v in vals:\n    if v > maxV:\n        maxV = v\n    if v < minV:\n        minV = v\nrangeV = maxV - minV",
        terms: [{ token: "maxV - minV", meaning: "最大値と最小値の差（レンジ）" }]
      },
      dncl: {
        initialEnv: { vals: [14, 52, 9, 38, 27] },
        exportNames: ["maxV", "minV", "rangeV"],
        quickChips: ["maxV = vals[0]", "minV = vals[0]", "もし v > maxV ならば:", "rangeV = maxV - minV"],
        solution: "maxV = vals[0]\nminV = vals[0]\nvals の各要素 v について繰り返す:\n    もし v > maxV ならば:\n        maxV = v\n    もし v < minV ならば:\n        minV = v\nrangeV = maxV - minV",
        hint1: "vals[0] で最大・最小を初期化してからループします。",
        hint2: "maxV = vals[0]\nminV = vals[0]\nvals の各要素 v について繰り返す:\n    もし v > maxV ならば:\n        maxV = v\n    もし v < minV ならば:\n        minV = v\nrangeV = maxV - minV",
        terms: [{ token: "範囲（レンジ）", meaning: "最大値 - 最小値 でデータの幅を求める" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { vals: [14, 52, 9, 38, 27] }, ["maxV", "minV", "rangeV"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.maxV !== 52 || r1.vars.minV !== 9 || r1.vars.rangeV !== 43) {
          return { pass: false, logs: r1.logs, msg: `maxV=${r1.vars.maxV}, minV=${r1.vars.minV}, rangeV=${r1.vars.rangeV} でした（52, 9, 43 のはず）。` };
        }
        const r2 = engine.run(lang, code, { vals: [-10, 5, -2] }, ["rangeV"]);
        if (!r2.ok || r2.vars.rangeV !== 15) return { pass: false, logs: r2.logs, msg: "負の数が入っても動くよう vals[0] で初期化して計算しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！下位レベルの最大・最小も完璧です！" };
      }
    },
    {
      id: "rev_10_2",
      level: 10,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.4 ＋ Lv.10",
      title: "2次元配列の指定行（grid[1]）だけを合計",
      skillTag: "2次元配列の1行走査",
      purpose: "2次元配列 grid = [[10, 20, 30], [5, 15, 25], [2, 4, 6]] から「インデックス1行目（2段目）」の要素だけを足し合わせた rowSum（45）を求めよう。",
      mission: "grid[1] の要素をループで足し合わせて変数 rowSum（45）に求めよう。",
      js: {
        initialEnv: { grid: [[10, 20, 30], [5, 15, 25], [2, 4, 6]] },
        exportNames: ["rowSum"],
        quickChips: ["let rowSum = 0;", "for (let v of grid[1]) {", "rowSum += v;"],
        solution: "let rowSum = 0;\nfor (let v of grid[1]) {\n  rowSum += v;\n}",
        hint1: "grid[1] 自体が1次元配列 [5, 15, 25] なので、そのまま for (let v of grid[1]) で回せます。",
        hint2: "let rowSum = 0;\nfor (let v of grid[1]) {\n  rowSum += v;\n}",
        terms: [{ token: "grid[1]", meaning: "2次元配列から「1行目まるごと」の配列を取り出す指定" }]
      },
      python: {
        initialEnv: { grid: [[10, 20, 30], [5, 15, 25], [2, 4, 6]] },
        exportNames: ["rowSum"],
        quickChips: ["rowSum = 0", "for v in grid[1]:", "    rowSum += v"],
        solution: "rowSum = 0\nfor v in grid[1]:\n    rowSum += v",
        hint1: "grid[1] をそのまま for ループにかけると [5, 15, 25] の各要素が取り出せます。",
        hint2: "rowSum = 0\nfor v in grid[1]:\n    rowSum += v",
        terms: [{ token: "grid[1]", meaning: "2次元リストから指定した行リストを取り出す" }]
      },
      dncl: {
        initialEnv: { grid: [[10, 20, 30], [5, 15, 25], [2, 4, 6]] },
        exportNames: ["rowSum"],
        quickChips: ["rowSum = 0", "grid[1] の各要素 v について繰り返す:", "    rowSum += v"],
        solution: "rowSum = 0\ngrid[1] の各要素 v について繰り返す:\n    rowSum += v",
        hint1: "「grid[1] の各要素 v について繰り返す:」で1行分を順番に足します。",
        hint2: "rowSum = 0\ngrid[1] の各要素 v について繰り返す:\n    rowSum += v",
        terms: [{ token: "grid[1]", meaning: "2次元配列の特定の行だけを指定して反復する" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { grid: [[10, 20, 30], [5, 15, 25], [2, 4, 6]] }, ["rowSum"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.rowSum !== 45) return { pass: false, logs: r1.logs, msg: `rowSum=${r1.vars.rowSum} でした（5+15+25 = 45 のはず）。` };
        const r2 = engine.run(lang, code, { grid: [[1, 2], [100, 200, 300], [3, 4]] }, ["rowSum"]);
        if (!r2.ok || r2.vars.rowSum !== 600) return { pass: false, logs: r2.logs, msg: "45 を直書きせず grid[1] をループで足そう！" };
        return { pass: true, logs: r1.logs, msg: "正解！2次元配列の行アクセスがすっきり書けました！" };
      }
    },
    {
      id: "rev_10_3",
      level: 10,
      qNum: 3,
      scopeLabel: "復習範囲：Lv.5 ＋ Lv.10",
      title: "2次元配列から 20 以上の値だけ合計する",
      skillTag: "2重ループ × 条件フィルタ",
      purpose: "2重ループ（Lv.10）と条件集計（Lv.5）の融合！2次元配列 table の全マスのうち、20 以上（>= 20）の値だけを足し合わせた bigSum（105）を求めよう。",
      mission: "table の全要素から 20 以上の値だけを合計した bigSum を求めよう。",
      js: {
        initialEnv: { table: [[10, 25, 15], [30, 5, 50]] },
        exportNames: ["bigSum"],
        quickChips: ["let bigSum = 0;", "for (let row of table) {", "for (let val of row) {", "if (val >= 20) bigSum += val;"],
        solution: "let bigSum = 0;\nfor (let row of table) {\n  for (let val of row) {\n    if (val >= 20) {\n      bigSum += val;\n    }\n  }\n}",
        hint1: "外側の for で row（行）を、内側の for で val（値）を取り出し、val >= 20 なら足します。",
        hint2: "let bigSum = 0;\nfor (let row of table) {\n  for (let val of row) {\n    if (val >= 20) bigSum += val;\n  }\n}",
        terms: [{ token: "2重ループ × if", meaning: "表全体のすべてのマスを調べて条件に合う値だけ集計する" }]
      },
      python: {
        initialEnv: { table: [[10, 25, 15], [30, 5, 50]] },
        exportNames: ["bigSum"],
        quickChips: ["bigSum = 0", "for row in table:", "    for val in row:", "        if val >= 20:", "            bigSum += val"],
        solution: "bigSum = 0\nfor row in table:\n    for val in row:\n        if val >= 20:\n            bigSum += val",
        hint1: "for row in table: の中に for val in row:、さらに if val >= 20: を入れます。",
        hint2: "bigSum = 0\nfor row in table:\n    for val in row:\n        if val >= 20:\n            bigSum += val",
        terms: [{ token: "2重ループ × if", meaning: "表全体のすべてのマスを調べて条件に合う値だけ集計する" }]
      },
      dncl: {
        initialEnv: { table: [[10, 25, 15], [30, 5, 50]] },
        exportNames: ["bigSum"],
        quickChips: ["bigSum = 0", "table の各要素 row について繰り返す:", "    row の各要素 val について繰り返す:", "        もし val >= 20 ならば:"],
        solution: "bigSum = 0\ntable の各要素 row について繰り返す:\n    row の各要素 val について繰り返す:\n        もし val >= 20 ならば:\n            bigSum += val",
        hint1: "行ごとのループの中に列ごとのループと「もし val >= 20 ならば:」を入れます。",
        hint2: "bigSum = 0\ntable の各要素 row について繰り返す:\n    row の各要素 val について繰り返す:\n        もし val >= 20 ならば:\n            bigSum += val",
        terms: [{ token: "2重ループ", meaning: "2次元配列の全要素を漏れなく調べる基本構造" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { table: [[10, 25, 15], [30, 5, 50]] }, ["bigSum"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.bigSum !== 105) return { pass: false, logs: r1.logs, msg: `bigSum=${r1.vars.bigSum} でした（25+30+50 = 105 のはず）。` };
        const r2 = engine.run(lang, code, { table: [[20, 19], [21, 1]] }, ["bigSum"]);
        if (!r2.ok || r2.vars.bigSum !== 41) return { pass: false, logs: r2.logs, msg: "20ちょうどを含む「>= 20」で全行・全列を集計しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！2次元配列の2重ループ＋条件集計が完璧です！" };
      }
    },
    {
      id: "rev_10_4",
      level: 10,
      qNum: 4,
      scopeLabel: "復習範囲：Lv.3 ＋ Lv.6 ＋ Lv.10",
      title: "Web API（/sensors）のJSON取得と判定",
      skillTag: "API取得 × 辞書 × 条件分岐",
      purpose: "外部Web API \"/sensors\" を呼ぶと { room: \"Core\", temp: 24, status: \"NORMAL\" } が返る。APIから data を取得し、data[\"temp\"] >= 30 なら statusMsg = \"HOT\"、そうでなければ data[\"status\"] を入れよう。",
      mission: "fetchApi(\"/sensors\")（DNCLは API取得(\"/sensors\")）で取得したデータから statusMsg を判定しよう。",
      js: {
        initialEnv: {},
        exportNames: ["data", "statusMsg"],
        quickChips: ["let data = fetchApi(\"/sensors\");", "let statusMsg = data.status;", "if (data.temp >= 30) statusMsg = \"HOT\";"],
        solution: "let data = fetchApi(\"/sensors\");\nlet statusMsg = data.status;\nif (data.temp >= 30) {\n  statusMsg = \"HOT\";\n}",
        hint1: "fetchApi(\"/sensors\") の返り値を data に入れ、data.temp >= 30 かどうかを判定します。",
        hint2: "let data = fetchApi(\"/sensors\");\nlet statusMsg = data.status;\nif (data.temp >= 30) {\n  statusMsg = \"HOT\";\n}",
        terms: [{ token: "fetchApi(\"/sensors\")", meaning: "サーバーからJSONオブジェクトを受け取る疑似Web API呼び出し" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["data", "statusMsg"],
        quickChips: ["data = fetchApi(\"/sensors\")", "if data[\"temp\"] >= 30:", "    statusMsg = \"HOT\"", "else:", "    statusMsg = data[\"status\"]"],
        solution: "data = fetchApi(\"/sensors\")\nif data[\"temp\"] >= 30:\n    statusMsg = \"HOT\"\nelse:\n    statusMsg = data[\"status\"]",
        hint1: "Pythonでは data[\"temp\"] と data[\"status\"] でJSONのキーを参照します。",
        hint2: "data = fetchApi(\"/sensors\")\nif data[\"temp\"] >= 30:\n    statusMsg = \"HOT\"\nelse:\n    statusMsg = data[\"status\"]",
        terms: [{ token: "data[\"temp\"]", meaning: "Web APIで受け取ったJSON辞書から項目値を取り出す" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["data", "statusMsg"],
        quickChips: ["data = API取得(\"/sensors\")", "もし data[\"temp\"] >= 30 ならば:", "    statusMsg = \"HOT\"", "そうでなければ:", "    statusMsg = data[\"status\"]"],
        solution: "data = API取得(\"/sensors\")\nもし data[\"temp\"] >= 30 ならば:\n    statusMsg = \"HOT\"\nそうでなければ:\n    statusMsg = data[\"status\"]",
        hint1: "API取得(\"/sensors\") でデータを取得し、data[\"temp\"] を判定します。",
        hint2: "data = API取得(\"/sensors\")\nもし data[\"temp\"] >= 30 ならば:\n    statusMsg = \"HOT\"\nそうでなければ:\n    statusMsg = data[\"status\"]",
        terms: [{ token: "API取得(\"/sensors\")", meaning: "外部サーバーからJSON形式データを取得する関数" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["data", "statusMsg"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!res.vars.data || res.vars.data.room !== "Core") {
          return { pass: false, logs: res.logs, msg: "fetchApi(\"/sensors\") / API取得(\"/sensors\") を使って変数 data に取得しよう！" };
        }
        if (res.vars.statusMsg !== "NORMAL") {
          return { pass: false, logs: res.logs, msg: `statusMsg=${res.vars.statusMsg} でした（temp=24 なので \"NORMAL\" のはず）。` };
        }
        if (!/30/.test(code)) {
          return { pass: false, logs: res.logs, msg: "30 以上で \"HOT\" になる条件判定も忘れずに書こう！" };
        }
        return { pass: true, logs: [`temp=${res.vars.data.temp}, statusMsg=${res.vars.statusMsg}`], msg: "正解！Web API と条件分岐の連携ができました！" };
      }
    },
    {
      id: "rev_10_5",
      level: 10,
      qNum: 5,
      scopeLabel: "復習範囲：Lv.5 ＋ Lv.6 ＋ Lv.10",
      title: "APIのログ配列から \"OK\" ユーザーを抽出",
      skillTag: "API配列データの抽出",
      purpose: "API \"/logs\" を呼ぶと { user, status, gate } の配列が返ってくる。status が \"OK\" の人の user 名だけを順番に配列 okUsers に集めよう。",
      mission: "\"/logs\" API から取得したログ配列を回し、status が \"OK\" の人の user を okUsers に入れよう。",
      js: {
        initialEnv: {},
        exportNames: ["okUsers"],
        quickChips: ["let logs = fetchApi(\"/logs\");", "let okUsers = [];", "if (log.status === \"OK\") {", "okUsers.push(log.user);"],
        solution: "let logs = fetchApi(\"/logs\");\nlet okUsers = [];\nfor (let log of logs) {\n  if (log.status === \"OK\") {\n    okUsers.push(log.user);\n  }\n}",
        hint1: "logs = fetchApi(\"/logs\") をループで回し、log.status === \"OK\" なら okUsers.push(log.user); します。",
        hint2: "let logs = fetchApi(\"/logs\");\nlet okUsers = [];\nfor (let log of logs) {\n  if (log.status === \"OK\") {\n    okUsers.push(log.user);\n  }\n}",
        terms: [{ token: "okUsers.push(log.user)", meaning: "条件に合うAPIデータだけを新しい配列へ抽出する" }]
      },
      python: {
        initialEnv: {},
        exportNames: ["okUsers"],
        quickChips: ["logs = fetchApi(\"/logs\")", "okUsers = []", "if log[\"status\"] == \"OK\":", "okUsers.append(log[\"user\"])"],
        solution: "logs = fetchApi(\"/logs\")\nokUsers = []\nfor log in logs:\n    if log[\"status\"] == \"OK\":\n        okUsers.append(log[\"user\"])",
        hint1: "logs = fetchApi(\"/logs\") を for で回し、log[\"status\"] == \"OK\" なら okUsers.append(log[\"user\"]) します。",
        hint2: "logs = fetchApi(\"/logs\")\nokUsers = []\nfor log in logs:\n    if log[\"status\"] == \"OK\":\n        okUsers.append(log[\"user\"])",
        terms: [{ token: "okUsers.append(log[\"user\"])", meaning: "条件一致要素だけを新しいリストに集める" }]
      },
      dncl: {
        initialEnv: {},
        exportNames: ["okUsers"],
        quickChips: ["logs = API取得(\"/logs\")", "okUsers = []", "もし log[\"status\"] == \"OK\" ならば:", "末尾に追加(okUsers, log[\"user\"])"],
        solution: "logs = API取得(\"/logs\")\nokUsers = []\nlogs の各要素 log について繰り返す:\n    もし log[\"status\"] == \"OK\" ならば:\n        末尾に追加(okUsers, log[\"user\"])",
        hint1: "API取得(\"/logs\") の各要素 log について log[\"status\"] == \"OK\" なら 末尾に追加(okUsers, log[\"user\"]) します。",
        hint2: "logs = API取得(\"/logs\")\nokUsers = []\nlogs の各要素 log について繰り返す:\n    もし log[\"status\"] == \"OK\" ならば:\n        末尾に追加(okUsers, log[\"user\"])",
        terms: [{ token: "末尾に追加(okUsers, log[\"user\"])", meaning: "Web APIデータから条件に合う要素だけを抽出する" }]
      },
      validate(engine, lang, code) {
        const res = engine.run(lang, code, {}, ["okUsers"]);
        if (!res.ok) return { pass: false, logs: res.logs, msg: res.error };
        if (!Array.isArray(res.vars.okUsers) || res.vars.okUsers.join(",") !== "Ken,Ren") {
          return { pass: false, logs: res.logs, msg: `okUsers=${engine.formatValue(res.vars.okUsers)} でした（[\"Ken\", \"Ren\"] のはず）。` };
        }
        return { pass: true, logs: [`抽出ユーザー: ${res.vars.okUsers.join(", ")}`], msg: "Lv.10 キーボード復習 全5問クリア！2次元配列とWeb API連携が完璧です！" };
      }
    },

    // ==================== Lv.11 復習（5問：Lv.1〜Lv.10 ＋ Lv.11 SQLデータベース） ====================
    {
      id: "rev_11_1",
      level: 11,
      qNum: 1,
      scopeLabel: "復習範囲：Lv.1〜Lv.6（下位復習）",
      title: "【下位復習 Lv.1〜6】明細データからまとめ買い合計を出力",
      skillTag: "辞書配列 × 条件集計 × 出力",
      purpose: "Lv.1〜6の総復習！配列 items には { price, count } の商品明細が入っている。2個以上（count >= 2）買った商品だけ「price * count」を total に合計し、画面へ出力しよう。",
      mission: "items から count >= 2 の商品だけ price * count を合計して total を求め、画面に表示しよう。",
      js: {
        initialEnv: { items: [{ price: 300, count: 2 }, { price: 500, count: 1 }, { price: 150, count: 4 }] },
        exportNames: ["total"],
        quickChips: ["let total = 0;", "if (it.count >= 2) {", "total += it.price * it.count;", "console.log(total);"],
        solution: "let total = 0;\nfor (let it of items) {\n  if (it.count >= 2) {\n    total += it.price * it.count;\n  }\n}\nconsole.log(total);",
        hint1: "items を for (let it of items) で回し、it.count >= 2 なら it.price * it.count を足します。",
        hint2: "let total = 0;\nfor (let it of items) {\n  if (it.count >= 2) {\n    total += it.price * it.count;\n  }\n}\nconsole.log(total);",
        terms: [{ token: "辞書配列の小計集計", meaning: "配列・辞書・条件・四則演算を1つにまとめた実務的処理" }]
      },
      python: {
        initialEnv: { items: [{ price: 300, count: 2 }, { price: 500, count: 1 }, { price: 150, count: 4 }] },
        exportNames: ["total"],
        quickChips: ["total = 0", "if it[\"count\"] >= 2:", "total += it[\"price\"] * it[\"count\"]", "print(total)"],
        solution: "total = 0\nfor it in items:\n    if it[\"count\"] >= 2:\n        total += it[\"price\"] * it[\"count\"]\nprint(total)",
        hint1: "it[\"count\"] >= 2 のとき it[\"price\"] * it[\"count\"] を足し込みます。",
        hint2: "total = 0\nfor it in items:\n    if it[\"count\"] >= 2:\n        total += it[\"price\"] * it[\"count\"]\nprint(total)",
        terms: [{ token: "辞書リストの集計", meaning: "実務の注文明細データ処理そのままの基本構造" }]
      },
      dncl: {
        initialEnv: { items: [{ price: 300, count: 2 }, { price: 500, count: 1 }, { price: 150, count: 4 }] },
        exportNames: ["total"],
        quickChips: ["total = 0", "もし it[\"count\"] >= 2 ならば:", "total += it[\"price\"] * it[\"count\"]", "表示する(total)"],
        solution: "total = 0\nitems の各要素 it について繰り返す:\n    もし it[\"count\"] >= 2 ならば:\n        total += it[\"price\"] * it[\"count\"]\n表示する(total)",
        hint1: "it[\"count\"] >= 2 の項目だけ小計を足して最後に表示します。",
        hint2: "total = 0\nitems の各要素 it について繰り返す:\n    もし it[\"count\"] >= 2 ならば:\n        total += it[\"price\"] * it[\"count\"]\n表示する(total)",
        terms: [{ token: "明細データの集計", meaning: "配列と連想配列を組み合わせた集計処理" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { items: [{ price: 300, count: 2 }, { price: 500, count: 1 }, { price: 150, count: 4 }] }, ["total"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.total !== 1200 || r1.logs[0] !== "1200") {
          return { pass: false, logs: r1.logs, msg: `total=${r1.vars.total}, 出力=${r1.logs[0]} でした（600+600 = 1200 のはず）。` };
        }
        const r2 = engine.run(lang, code, { items: [{ price: 100, count: 3 }, { price: 200, count: 1 }] }, ["total"]);
        if (!r2.ok || r2.vars.total !== 300) return { pass: false, logs: r2.logs, msg: "任意の明細データでも動くようループで計算しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！Lv.1〜6の実務的なコーディングがバッチリ身についています！" };
      }
    },
    {
      id: "rev_11_2",
      level: 11,
      qNum: 2,
      scopeLabel: "復習範囲：Lv.7〜Lv.10（下位復習）",
      title: "【下位復習 Lv.7〜10】2次元配列の中の最大値 maxCell を探す",
      skillTag: "2重ループ × 最大値アルゴリズム",
      purpose: "Lv.7の最大値アルゴリズムと Lv.10の2次元配列を合体させよう！2次元配列 matrix の全マスから最大値 maxCell を探し出そう（負の値にも対応させること）。",
      mission: "2次元配列 matrix 全体の最大値を変数 maxCell に求めよう。",
      js: {
        initialEnv: { matrix: [[-4, 12, 7], [29, -1, 18], [5, 33, 21]] },
        exportNames: ["maxCell"],
        quickChips: ["let maxCell = matrix[0][0];", "for (let row of matrix) {", "for (let v of row) {", "if (v > maxCell) maxCell = v;"],
        solution: "let maxCell = matrix[0][0];\nfor (let row of matrix) {\n  for (let v of row) {\n    if (v > maxCell) maxCell = v;\n  }\n}",
        hint1: "2次元配列の左上のマス matrix[0][0] で初期化し、2重ループで全マスと比較します。",
        hint2: "let maxCell = matrix[0][0];\nfor (let row of matrix) {\n  for (let v of row) {\n    if (v > maxCell) {\n      maxCell = v;\n    }\n  }\n}",
        terms: [{ token: "matrix[0][0]", meaning: "2次元配列の最大値も左上先頭要素で初期化するのが安全" }]
      },
      python: {
        initialEnv: { matrix: [[-4, 12, 7], [29, -1, 18], [5, 33, 21]] },
        exportNames: ["maxCell"],
        quickChips: ["maxCell = matrix[0][0]", "for row in matrix:", "    for v in row:", "        if v > maxCell:", "            maxCell = v"],
        solution: "maxCell = matrix[0][0]\nfor row in matrix:\n    for v in row:\n        if v > maxCell:\n            maxCell = v",
        hint1: "maxCell = matrix[0][0] で初期化し、2重ループで最大の v へ更新します。",
        hint2: "maxCell = matrix[0][0]\nfor row in matrix:\n    for v in row:\n        if v > maxCell:\n            maxCell = v",
        terms: [{ token: "matrix[0][0]", meaning: "2次元配列の先頭要素を仮チャンピオンにする" }]
      },
      dncl: {
        initialEnv: { matrix: [[-4, 12, 7], [29, -1, 18], [5, 33, 21]] },
        exportNames: ["maxCell"],
        quickChips: ["maxCell = matrix[0][0]", "matrix の各要素 row について繰り返す:", "    row の各要素 v について繰り返す:", "        もし v > maxCell ならば:"],
        solution: "maxCell = matrix[0][0]\nmatrix の各要素 row について繰り返す:\n    row の各要素 v について繰り返す:\n        もし v > maxCell ならば:\n            maxCell = v",
        hint1: "matrix[0][0] を初期値にし、2重ループですべての v を比較します。",
        hint2: "maxCell = matrix[0][0]\nmatrix の各要素 row について繰り返す:\n    row の各要素 v について繰り返す:\n        もし v > maxCell ならば:\n            maxCell = v",
        terms: [{ token: "2重ループ × 最大値", meaning: "Lv.7 と Lv.10 の重要知識を組み合わせた探索" }]
      },
      validate(engine, lang, code) {
        const r1 = engine.run(lang, code, { matrix: [[-4, 12, 7], [29, -1, 18], [5, 33, 21]] }, ["maxCell"]);
        if (!r1.ok) return { pass: false, logs: r1.logs, msg: r1.error };
        if (r1.vars.maxCell !== 33) return { pass: false, logs: r1.logs, msg: `maxCell=${r1.vars.maxCell} でした（33 のはず）。` };
        const r2 = engine.run(lang, code, { matrix: [[-20, -8], [-15, -3]] }, ["maxCell"]);
        if (!r2.ok || r2.vars.maxCell !== -3) return { pass: false, logs: r2.logs, msg: "負の数だけの表でも動くよう matrix[0][0] で初期化しよう！" };
        return { pass: true, logs: r1.logs, msg: "正解！下位レベルのアルゴリズムと2次元配列が完全に融合しています！" };
      }
    },
    (function () {
      const sqlTables = {
        products: [
          { id: 1, name: "Pen", price: 150, stock: 12 },
          { id: 2, name: "Bag", price: 2400, stock: 5 },
          { id: 3, name: "Note", price: 200, stock: 0 },
          { id: 4, name: "Eraser", price: 100, stock: 8 },
          { id: 5, name: "Ruler", price: 320, stock: 4 }
        ]
      };
      return Object.assign({
        id: "rev_11_3",
        level: 11,
        qNum: 3,
        scopeLabel: "復習範囲：Lv.11（SQL抽出＆並べ替え）",
        title: "SQLで在庫あり＆1000円以下の商品を安い順に取り出す",
        skillTag: "SELECT / WHERE AND / ORDER BY ASC",
        purpose: "ここからはデータベース SQL のキーボード実践！商品表 products から「stock > 0 かつ price <= 1000」の商品を、価格の安い順（ASC）で name, price だけ取り出そう。",
        mission: "SELECT name, price FROM products WHERE stock > 0 AND price <= 1000 ORDER BY price ASC を記述しよう。",
        _sqlTables: sqlTables,
        validate(engine, lang, code) {
          const res = engine.runSql(code, sqlTables);
          if (!res.ok) return { pass: false, logs: [], msg: res.error, table: res };
          if (res.columns.join(",").toLowerCase() !== "name,price") {
            return { pass: false, logs: [], msg: "SELECT name, price と列を指定しよう！", table: res };
          }
          const out = res.rows.map(r => `${r.name}:${r.price}`).join(",");
          if (out !== "Eraser:100,Pen:150,Ruler:320") {
            return { pass: false, logs: [], msg: `抽出結果が [${out || "0件"}] でした（Eraser:100, Pen:150, Ruler:320 になるはず）。WHERE と ORDER BY price ASC を確認しよう！`, table: res };
          }
          return { pass: true, logs: [`抽出結果: ${out}`], msg: "正解！複数条件と並べ替えの SQL をゼロから書けました！", table: res };
        }
      }, makeSqlLangConfig({
        tables: sqlTables,
        quickChips: ["SELECT name, price ", "FROM products ", "WHERE stock > 0 AND price <= 1000 ", "ORDER BY price ASC"],
        solution: "SELECT name, price FROM products WHERE stock > 0 AND price <= 1000 ORDER BY price ASC",
        hint1: "SELECT 列名 FROM 表名 WHERE 条件1 AND 条件2 ORDER BY 列名 ASC の順に書きます。",
        hint2: "SELECT name, price FROM products WHERE stock > 0 AND price <= 1000 ORDER BY price ASC",
        terms: [
          { token: "WHERE ... AND ...", meaning: "2つの条件を両方満たす行だけを抽出する" },
          { token: "ORDER BY price ASC", meaning: "価格の小さい順（昇順）に並べる（ASCは省略可）" }
        ]
      }));
    })(),
    (function () {
      const sqlTables = {
        sales: [
          { id: 1, category: "BOOK", amount: 1200 },
          { id: 2, category: "GAME", amount: 5800 },
          { id: 3, category: "BOOK", amount: 850 },
          { id: 4, category: "MUSIC", amount: 2200 },
          { id: 5, category: "BOOK", amount: 1500 }
        ]
      };
      return Object.assign({
        id: "rev_11_4",
        level: 11,
        qNum: 4,
        scopeLabel: "復習範囲：Lv.11（SQL集計 SUM）",
        title: "SQLの集計関数 SUM で特定カテゴリの売上合計を出す",
        skillTag: "SQL：集計関数 SUM(列)",
        purpose: "本編の COUNT(*) に続いて合計集計 SUM(列名) に挑戦！売上表 sales から category が 'BOOK' のレコードだけを選んで、amount の合計を計算しよう。",
        mission: "SELECT SUM(amount) FROM sales WHERE category = 'BOOK' を入力して実行しよう。",
        _sqlTables: sqlTables,
        validate(engine, lang, code) {
          const res = engine.runSql(code, sqlTables);
          if (!res.ok) return { pass: false, logs: [], msg: res.error, table: res };
          if (!/SUM\s*\(/i.test(code)) {
            return { pass: false, logs: [], msg: "SUM(amount) を使って合計を集計しよう！", table: res };
          }
          const row = res.rows[0] || {};
          const val = Object.values(row)[0];
          if (val !== 3550) {
            return { pass: false, logs: [], msg: `合計が ${val} でした（1200+850+1500 = 3550 のはず）。WHERE category = 'BOOK' を確認しよう！`, table: res };
          }
          return { pass: true, logs: [`BOOK売上合計 = ${val}円`], msg: "正解！SQLの SUM 関数で一発集計できました！", table: res };
        }
      }, makeSqlLangConfig({
        tables: sqlTables,
        quickChips: ["SELECT SUM(amount) ", "FROM sales ", "WHERE category = 'BOOK'"],
        solution: "SELECT SUM(amount) FROM sales WHERE category = 'BOOK'",
        hint1: "SELECT の後に SUM(amount) を書き、WHERE category = 'BOOK' で絞ります。",
        hint2: "SELECT SUM(amount) FROM sales WHERE category = 'BOOK'",
        terms: [
          { token: "SUM(amount)", meaning: "抽出した行の amount 列をすべて足し合わせるSQL集計関数" }
        ]
      }));
    })(),
    (function () {
      const sqlTables = {
        students: [
          { id: 1, name: "Sora" },
          { id: 2, name: "Yui" },
          { id: 3, name: "Haru" },
          { id: 4, name: "Ren" }
        ],
        scores: [
          { student_id: 1, subject: "Info", point: 74 },
          { student_id: 2, subject: "Info", point: 92 },
          { student_id: 3, subject: "Info", point: 85 },
          { student_id: 4, subject: "Info", point: 60 }
        ]
      };
      return Object.assign({
        id: "rev_11_5",
        level: 11,
        qNum: 5,
        scopeLabel: "復習範囲：Lv.11 総合（JOIN＋WHERE＋ORDER BY）",
        title: "2つの表をJOINし、80点以上を高い順に取り出す",
        skillTag: "SQL総合：JOIN × WHERE × ORDER BY DESC",
        purpose: "コード脱出ラボ復習コーナー最終関門！名簿 students(id, name) と成績 scores(student_id, subject, point) を students.id = scores.student_id で結合し、scores.point >= 80 の人の students.name と scores.point を高い順（DESC）で取り出そう！",
        mission: "JOIN・WHERE・ORDER BY DESC をすべて組み合わせた SQL を完成させよう。",
        _sqlTables: sqlTables,
        validate(engine, lang, code) {
          const res = engine.runSql(code, sqlTables);
          if (!res.ok) return { pass: false, logs: [], msg: res.error, table: res };
          if (res.columns.join(",").toLowerCase() !== "students.name,scores.point") {
            return { pass: false, logs: [], msg: "SELECT students.name, scores.point を指定しよう！", table: res };
          }
          const out = res.rows.map(r => `${r["students.name"]}:${r["scores.point"]}`).join(",");
          if (out !== "Yui:92,Haru:85") {
            return { pass: false, logs: [], msg: `結果が [${out || "0件"}] でした（Yui:92, Haru:85 の順になるはず）。ON / WHERE / ORDER BY DESC を確認しよう！`, table: res };
          }
          return { pass: true, logs: [`合格上位: ${out}`], msg: "おめでとう！全11レベル・55問のキーボード復習を完全制覇しました！！", table: res };
        }
      }, makeSqlLangConfig({
        tables: sqlTables,
        quickChips: ["SELECT students.name, scores.point ", "FROM students JOIN scores ", "ON students.id = scores.student_id ", "WHERE scores.point >= 80 ", "ORDER BY scores.point DESC"],
        solution: "SELECT students.name, scores.point FROM students JOIN scores ON students.id = scores.student_id WHERE scores.point >= 80 ORDER BY scores.point DESC",
        hint1: "SELECT → FROM students JOIN scores ON ... → WHERE scores.point >= 80 → ORDER BY scores.point DESC の順です。",
        hint2: "SELECT students.name, scores.point FROM students JOIN scores ON students.id = scores.student_id WHERE scores.point >= 80 ORDER BY scores.point DESC",
        terms: [
          { token: "JOIN × WHERE × ORDER BY DESC", meaning: "複数の表を結合し、条件で絞り込み、降順に並べ替えるSQLの総仕上げ" }
        ]
      }));
    })()
  ];
})();
