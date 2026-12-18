/**
 * コード脱出ラボ 共通実行エンジン（JavaScript 安全サンドボックス ＋ Python 軽量インタプリタ）
 * - 外部サーバーや重いWASMなしで即座に動作し、初心者にも分かりやすい日本語エラーを返す
 */
(function () {
  "use strict";

  const MAX_STEPS = 2500;

  // 疑似Web API（オフライン・テスト用のJSONレスポンス）
  const MOCK_APIS = {
    "/weather": { city: "LabTown", weather: "Rainy", rainChance: 80, temp: 18 },
    "/logs": [
      { user: "Ken", status: "OK", gate: "A" },
      { user: "Mika", status: "ERROR", gate: "B" },
      { user: "Ren", status: "OK", gate: "A" },
      { user: "Goro", status: "ERROR", gate: "C" }
    ],
    "/sensors": { room: "Core", temp: 24, status: "NORMAL" }
  };

  function fetchMockApi(endpoint) {
    const key = String(endpoint || "").trim();
    if (!Object.prototype.hasOwnProperty.call(MOCK_APIS, key)) {
      throw new Error(`APIエラー（404）：エンドポイント「${key}」は存在しません。`);
    }
    return JSON.parse(JSON.stringify(MOCK_APIS[key]));
  }

  function formatValue(val) {
    if (val === null || val === undefined) return "None / null";
    if (Array.isArray(val)) return "[" + val.map(formatValue).join(", ") + "]";
    if (typeof val === "object") {
      try {
        return JSON.stringify(val);
      } catch (_) {
        return String(val);
      }
    }
    if (typeof val === "string") return `"${val}"`;
    return String(val);
  }

  function cloneTraceValue(val) {
    if (val === null || val === undefined || typeof val === "number" || typeof val === "string" || typeof val === "boolean") {
      return val;
    }
    if (typeof val === "function") return "[関数]";
    if (Array.isArray(val)) return val.slice(0, 12).map(cloneTraceValue);
    if (typeof val === "object") {
      try { return JSON.parse(JSON.stringify(val)); } catch (_) { return String(val); }
    }
    return String(val);
  }

  // ===== JavaScript 安全実行エンジン =====
  function injectJsLoopGuard(code) {
    // 無限ループでブラウザが固まらないよう、for / while ループ先頭にステップ上限チェックを挿入する
    let guardDeclared = "let __steps = 0; const __tick = () => { if (++__steps > " + MAX_STEPS + ") throw new Error('無限ループ検知：ループが" + MAX_STEPS + "回を超えました。終了条件を見直しましょう。'); };\n";
    const guarded = String(code || "")
      .replace(/\b(for|while)\s*\(([^)]*)\)\s*\{/g, "$1 ($2) { __tick(); ");
    return guardDeclared + guarded;
  }

  function extractJsVarNames(code, initialEnv, exportNames) {
    const set = new Set();
    Object.keys(initialEnv || {}).forEach(k => {
      if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k)) set.add(k);
    });
    (exportNames || []).forEach(k => {
      if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k)) set.add(k);
    });
    const decls = String(code || "").matchAll(/\b(?:let|const|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)/g);
    for (const m of decls) set.add(m[1]);
    return Array.from(set).filter(k => !k.startsWith("__"));
  }

  function instrumentJsTrace(code, varNames) {
    const buildSnapExpr = (lineNo, labelLit) => {
      const entries = varNames.map(v => `"${v}": (() => { try { return __clone(${v}); } catch (_) { return undefined; } })()`).join(", ");
      return `__snap(${lineNo}, ${labelLit}, { ${entries} });`;
    };
    const lines = String(code || "").replace(/\r\n?/g, "\n").split("\n");
    const out = [];
    for (let idx = 0; idx < lines.length; idx++) {
      const raw = lines[idx];
      const noComment = raw.replace(/\/\/.*$/, "").trim();
      const lineNo = idx + 1;
      const labelLit = JSON.stringify(noComment.slice(0, 48));
      if (!noComment || noComment.startsWith("/*") || noComment.startsWith("*")) {
        out.push(raw);
        continue;
      }
      if (/^return\b/.test(noComment)) {
        out.push(buildSnapExpr(lineNo, labelLit) + "\n" + raw);
        continue;
      }
      if (/^(?:\}\s*)?(?:for|while|if|else\s+if|else)\b.*\{\s*$/.test(noComment)) {
        out.push(raw + "\n" + buildSnapExpr(lineNo, labelLit));
        continue;
      }
      if (/;\s*$/.test(noComment) && !/^(?:for|while)\b/.test(noComment)) {
        out.push(raw + "\n" + buildSnapExpr(lineNo, labelLit));
        continue;
      }
      out.push(raw);
    }
    return out.join("\n");
  }

  function runJavaScript(code, initialEnv, exportNames, captureTrace) {
    const logs = [];
    const trace = [];
    const env = Object.assign({}, initialEnv || {});
    const fakeConsole = {
      log: (...args) => {
        logs.push(args.map(a => (typeof a === "string" ? a : formatValue(a))).join(" "));
      }
    };

    const keys = Object.keys(env).filter(k => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k));
    const vals = keys.map(k => cloneTraceValue(env[k]));
    const exportsList = Array.isArray(exportNames) ? exportNames : [];
    const varNames = captureTrace ? extractJsVarNames(code, env, exportsList) : [];

    // 最終的に参照したい変数・関数を取り出す返却オブジェクト文を末尾に付与
    const returnProps = exportsList.map(name => {
      const safe = name.replace(/[^A-Za-z0-9_$]/g, "");
      return `"${safe}": (typeof ${safe} !== "undefined" ? ${safe} : undefined)`;
    }).join(", ");

    const snapHelper = captureTrace
      ? `const __clone = (v) => (v === null || v === undefined || typeof v !== "object") ? (typeof v === "function" ? "[関数]" : v) : (Array.isArray(v) ? v.slice(0, 12).map(__clone) : JSON.parse(JSON.stringify(v)));\n` +
        `const __snap = (line, text, obj) => { if (__traceList.length >= 120) return; const clean = {}; for (const k in obj) { if (obj[k] !== undefined) clean[k] = obj[k]; } __traceList.push({ step: __traceList.length + 1, line, text, vars: clean }); };\n`
      : "";

    const bodyCode = captureTrace ? instrumentJsTrace(code, varNames) : code;
    const wrapped = `"use strict";\n` +
      snapHelper +
      injectJsLoopGuard(bodyCode) +
      `\nreturn { ${returnProps} };`;

    try {
      const fn = captureTrace
        ? new Function("console", "fetchApi", "__traceList", ...keys, wrapped)
        : new Function("console", "fetchApi", ...keys, wrapped);
      const exported = (captureTrace ? fn(fakeConsole, fetchMockApi, trace, ...vals) : fn(fakeConsole, fetchMockApi, ...vals)) || {};
      return { ok: true, logs, vars: exported, trace, error: "" };
    } catch (err) {
      let msg = err && err.message ? err.message : String(err);
      if (err instanceof SyntaxError) {
        if (/Unexpected token|Unexpected identifier/i.test(msg)) {
          msg = `文法エラー（${msg}）：カッコ { } ( ) の閉じ忘れや、カンマ・セミコロンを確認してみましょう。`;
        } else {
          msg = `文法エラー：${msg}`;
        }
      } else if (/is not defined/i.test(msg)) {
        const m = msg.match(/^(\S+) is not defined/);
        msg = m
          ? `未定義エラー：変数や関数「${m[1]}」が見つかりません。つづり（大文字・小文字）や let / const の宣言を確認しましょう。`
          : `未定義エラー：${msg}`;
      }
      return { ok: false, logs, vars: {}, trace, error: msg };
    }
  }

  // ===== Python 軽量インタプリタ（式トークナイザ・パーサ・文評価） =====
  function tokenizePyExpr(src) {
    const tokens = [];
    let i = 0;
    const len = src.length;
    while (i < len) {
      const ch = src[i];
      if (ch === " " || ch === "\t" || ch === "\r") { i++; continue; }
      if (ch === "#") break;

      // 文字列リテラル
      if (ch === '"' || ch === "'") {
        const q = ch;
        let val = "";
        i++;
        let closed = false;
        while (i < len) {
          const c = src[i];
          if (c === "\\" && i + 1 < len) {
            const nxt = src[i + 1];
            if (nxt === "n") val += "\n";
            else if (nxt === "t") val += "\t";
            else val += nxt;
            i += 2;
            continue;
          }
          if (c === q) { closed = true; i++; break; }
          val += c;
          i++;
        }
        if (!closed) throw new Error("文法エラー：文字列のクォート（\" または '）が閉じられていません。");
        tokens.push({ type: "str", value: val });
        continue;
      }

      // 数値リテラル
      if (/[0-9]/.test(ch)) {
        let numStr = "";
        let hasDot = false;
        while (i < len && (/[0-9]/.test(src[i]) || (!hasDot && src[i] === "."))) {
          if (src[i] === ".") hasDot = true;
          numStr += src[i++];
        }
        tokens.push({ type: "num", value: Number(numStr) });
        continue;
      }

      // 識別子・キーワード
      if (/[A-Za-z_\u3040-\u30FF\u4E00-\u9FFF]/.test(ch)) {
        let id = "";
        while (i < len && /[A-Za-z0-9_\u3040-\u30FF\u4E00-\u9FFF]/.test(src[i])) {
          id += src[i++];
        }
        if (id === "True") tokens.push({ type: "bool", value: true });
        else if (id === "False") tokens.push({ type: "bool", value: false });
        else if (id === "None") tokens.push({ type: "none", value: null });
        else if (id === "and" || id === "or" || id === "not" || id === "in" || id === "is") {
          tokens.push({ type: "kwop", value: id });
        } else {
          tokens.push({ type: "id", value: id });
        }
        continue;
      }

      // 2文字演算子
      const two = src.slice(i, i + 2);
      if (["==", "!=", "<=", ">=", "//", "**"].includes(two)) {
        tokens.push({ type: "op", value: two });
        i += 2;
        continue;
      }

      // 1文字記号・演算子
      if ("+-*/%<>()[]{},:.".includes(ch)) {
        tokens.push({ type: "sym", value: ch });
        i++;
        continue;
      }

      throw new Error(`文法エラー：Pythonで使えない文字「${ch}」があります（全角記号になっていませんか？）。`);
    }
    return tokens;
  }

  function isPyTruthy(v) {
    if (v === null || v === undefined || v === false || v === 0 || v === "") return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return Object.keys(v).length > 0;
    return true;
  }

  function pyValuesEqual(a, b) {
    if (a === b) return true;
    if (Array.isArray(a) && Array.isArray(b)) {
      return a.length === b.length && a.every((x, idx) => pyValuesEqual(x, b[idx]));
    }
    return false;
  }

  function runPython(code, initialEnv, exportNames, captureTrace) {
    const logs = [];
    const trace = [];
    const globalScope = {};
    Object.keys(initialEnv || {}).forEach(k => {
      globalScope[k] = cloneTraceValue(initialEnv[k]);
    });
    const stepState = { steps: 0 };

    function recordPyTrace(lineNo, text, scopes) {
      if (!captureTrace || trace.length >= 120) return;
      const snap = {};
      scopes.forEach(sc => {
        Object.keys(sc).forEach(k => {
          if (k === "random" || typeof sc[k] === "function") return;
          snap[k] = cloneTraceValue(sc[k]);
        });
      });
      trace.push({ step: trace.length + 1, line: lineNo, text: String(text || "").slice(0, 48), vars: snap });
    }

    function tick() {
      stepState.steps++;
      if (stepState.steps > MAX_STEPS) {
        throw new Error(`無限ループ検知：処理が${MAX_STEPS}ステップを超えました。forやwhileの条件を見直しましょう。`);
      }
    }

    const randomModule = {
      randint: (a, b) => {
        const minN = Math.ceil(Number(a));
        const maxN = Math.floor(Number(b));
        return Math.floor(Math.random() * (maxN - minN + 1)) + minN;
      },
      random: () => Math.random(),
      choice: (arr) => {
        if (!Array.isArray(arr) || arr.length === 0) throw new Error("IndexError：choice() のリストが空です。");
        return arr[Math.floor(Math.random() * arr.length)];
      }
    };

    // 組み込み関数群
    const builtins = {
      random: randomModule,
      print: (...args) => {
        logs.push(args.map(a => {
          if (a === true) return "True";
          if (a === false) return "False";
          if (a === null || a === undefined) return "None";
          if (typeof a === "string") return a;
          if (Array.isArray(a)) return "[" + a.map(x => (typeof x === "string" ? `'${x}'` : String(x))).join(", ") + "]";
          if (typeof a === "object") return JSON.stringify(a);
          return String(a);
        }).join(" "));
        return null;
      },
      len: (x) => {
        if (typeof x === "string" || Array.isArray(x)) return x.length;
        if (x && typeof x === "object") return Object.keys(x).length;
        throw new Error("TypeError：len() はリスト・文字列・辞書に対して使います。");
      },
      int: (x) => {
        const n = parseInt(x, 10);
        if (Number.isNaN(n)) throw new Error(`ValueError：「${x}」を整数 int に変換できません。`);
        return n;
      },
      float: (x) => {
        const n = Number(x);
        if (Number.isNaN(n)) throw new Error(`ValueError：「${x}」を小数 float に変換できません。`);
        return n;
      },
      str: (x) => {
        if (x === true) return "True";
        if (x === false) return "False";
        if (x === null || x === undefined) return "None";
        return String(x);
      },
      bool: (x) => isPyTruthy(x),
      sum: (arr) => {
        if (!Array.isArray(arr)) throw new Error("TypeError：sum() にはリストを渡してください。");
        return arr.reduce((acc, v) => acc + Number(v), 0);
      },
      min: (...args) => {
        const target = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
        return Math.min(...target);
      },
      max: (...args) => {
        const target = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
        return Math.max(...target);
      },
      abs: (x) => Math.abs(Number(x)),
      round: (x) => Math.round(Number(x)),
      floor: (x) => Math.floor(Number(x)),
      fetchApi: fetchMockApi,
      range: (...args) => {
        let start = 0, stop = 0, step = 1;
        if (args.length === 1) { stop = Number(args[0]); }
        else if (args.length === 2) { start = Number(args[0]); stop = Number(args[1]); }
        else if (args.length === 3) { start = Number(args[0]); stop = Number(args[1]); step = Number(args[2]); }
        else throw new Error("TypeError：range() の引数は1〜3個です。");
        if (step === 0) throw new Error("ValueError：range() の step に 0 は指定できません。");
        const res = [];
        if (step > 0) {
          for (let k = start; k < stop && res.length < 1000; k += step) res.push(k);
        } else {
          for (let k = start; k > stop && res.length < 1000; k += step) res.push(k);
        }
        return res;
      }
    };

    function resolveVar(name, scopes) {
      for (let s = scopes.length - 1; s >= 0; s--) {
        if (Object.prototype.hasOwnProperty.call(scopes[s], name)) return scopes[s][name];
      }
      if (Object.prototype.hasOwnProperty.call(builtins, name)) return builtins[name];
      throw new Error(`NameError：名前「${name}」が定義されていません。つづりを確認しましょう。`);
    }

    function setVar(name, value, scopes) {
      // 現在最も内側のスコープへ代入（Pythonのローカル変数仕様に合わせる）
      scopes[scopes.length - 1][name] = value;
    }

    function evalExpr(exprStr, scopes) {
      const tokens = tokenizePyExpr(exprStr);
      let pos = 0;

      function peek() { return tokens[pos]; }
      function consume() { return tokens[pos++]; }
      function expectSym(s) {
        const t = consume();
        if (!t || t.type !== "sym" || t.value !== s) {
          throw new Error(`文法エラー：「${s}」が必要です。`);
        }
      }

      function parseOr() {
        let left = parseAnd();
        while (peek() && peek().type === "kwop" && peek().value === "or") {
          consume();
          const right = parseAnd();
          left = isPyTruthy(left) ? left : right;
        }
        return left;
      }

      function parseAnd() {
        let left = parseNot();
        while (peek() && peek().type === "kwop" && peek().value === "and") {
          consume();
          const right = parseNot();
          left = !isPyTruthy(left) ? left : right;
        }
        return left;
      }

      function parseNot() {
        if (peek() && peek().type === "kwop" && peek().value === "not") {
          consume();
          return !isPyTruthy(parseNot());
        }
        return parseCompare();
      }

      function readCmpOp() {
        const t = peek();
        if (!t) return null;
        if (t.type === "op" && ["==", "!=", "<=", ">="].includes(t.value)) { consume(); return t.value; }
        if (t.type === "sym" && ["<", ">"].includes(t.value)) { consume(); return t.value; }
        if (t.type === "kwop" && t.value === "in") { consume(); return "in"; }
        if (t.type === "kwop" && t.value === "not" && tokens[pos + 1] && tokens[pos + 1].type === "kwop" && tokens[pos + 1].value === "in") {
          consume(); consume(); return "not in";
        }
        if (t.type === "kwop" && t.value === "is") {
          consume();
          if (peek() && peek().type === "kwop" && peek().value === "not") { consume(); return "is not"; }
          return "is";
        }
        return null;
      }

      function parseCompare() {
        let left = parseAdd();
        let op = readCmpOp();
        if (!op) return left;
        let allTrue = true;
        while (op) {
          const right = parseAdd();
          let res = false;
          if (op === "==") res = pyValuesEqual(left, right);
          else if (op === "!=") res = !pyValuesEqual(left, right);
          else if (op === "<") res = left < right;
          else if (op === "<=") res = left <= right;
          else if (op === ">") res = left > right;
          else if (op === ">=") res = left >= right;
          else if (op === "in") {
            if (typeof right === "string") res = right.includes(String(left));
            else if (Array.isArray(right)) res = right.some(el => pyValuesEqual(el, left));
            else if (right && typeof right === "object") res = Object.prototype.hasOwnProperty.call(right, String(left));
            else throw new Error("TypeError：in 演算子の右辺はリスト・文字列・辞書にしてください。");
          } else if (op === "not in") {
            if (typeof right === "string") res = !right.includes(String(left));
            else if (Array.isArray(right)) res = !right.some(el => pyValuesEqual(el, left));
            else if (right && typeof right === "object") res = !Object.prototype.hasOwnProperty.call(right, String(left));
            else throw new Error("TypeError：not in の右辺はリスト・文字列・辞書にしてください。");
          } else if (op === "is") res = left === right;
          else if (op === "is not") res = left !== right;

          if (!res) allTrue = false;
          left = right;
          op = readCmpOp();
        }
        return allTrue;
      }

      function parseAdd() {
        let left = parseMul();
        while (peek() && peek().type === "sym" && (peek().value === "+" || peek().value === "-")) {
          const op = consume().value;
          const right = parseMul();
          if (op === "+") {
            if (typeof left === "string" && typeof right === "string") left = left + right;
            else if (typeof left === "number" && typeof right === "number") left = left + right;
            else if (Array.isArray(left) && Array.isArray(right)) left = left.concat(right);
            else {
              throw new Error(`TypeError：型が違うため「+」できません（${typeof left} と ${typeof right}）。int() や str() で型をそろえましょう。`);
            }
          } else {
            if (typeof left !== "number" || typeof right !== "number") {
              throw new Error("TypeError：「-」は数値どうしでのみ使えます。");
            }
            left = left - right;
          }
        }
        return left;
      }

      function parseMul() {
        let left = parseUnary();
        while (peek() && (
          (peek().type === "sym" && ["*", "/", "%"].includes(peek().value)) ||
          (peek().type === "op" && ["//", "**"].includes(peek().value))
        )) {
          const op = consume().value;
          const right = parseUnary();
          if (op === "*") {
            if (typeof left === "string" && typeof right === "number") left = left.repeat(Math.max(0, right));
            else left = Number(left) * Number(right);
          } else if (op === "/") {
            if (Number(right) === 0) throw new Error("ZeroDivisionError：0で割ることはできません。");
            left = Number(left) / Number(right);
          } else if (op === "//") {
            if (Number(right) === 0) throw new Error("ZeroDivisionError：0で割ることはできません。");
            left = Math.floor(Number(left) / Number(right));
          } else if (op === "%") {
            if (Number(right) === 0) throw new Error("ZeroDivisionError：0で割ることはできません。");
            left = Number(left) % Number(right);
          } else if (op === "**") {
            left = Math.pow(Number(left), Number(right));
          }
        }
        return left;
      }

      function parseUnary() {
        if (peek() && peek().type === "sym" && (peek().value === "-" || peek().value === "+")) {
          const op = consume().value;
          const v = parseUnary();
          return op === "-" ? -Number(v) : Number(v);
        }
        return parsePostfix();
      }

      function parsePostfix() {
        let target = parsePrimary();
        while (peek() && peek().type === "sym") {
          if (peek().value === "(") {
            consume();
            const args = [];
            while (peek() && !(peek().type === "sym" && peek().value === ")")) {
              args.push(parseOr());
              if (peek() && peek().type === "sym" && peek().value === ",") consume();
              else break;
            }
            expectSym(")");
            if (typeof target !== "function") {
              throw new Error("TypeError：関数ではないものを () で呼び出そうとしています。");
            }
            target = target(...args);
          } else if (peek().value === "[") {
            consume();
            const idx = parseOr();
            expectSym("]");
            if (Array.isArray(target) || typeof target === "string") {
              const i = idx < 0 ? target.length + idx : idx;
              if (i < 0 || i >= target.length) throw new Error(`IndexError：インデックス ${idx} は範囲外です（長さ ${target.length}）。`);
              target = target[i];
            } else if (target && typeof target === "object") {
              if (!Object.prototype.hasOwnProperty.call(target, idx)) {
                throw new Error(`KeyError：キー「${idx}」が辞書に見つかりません。`);
              }
              target = target[idx];
            } else {
              throw new Error("TypeError：このデータには [ ] でアクセスできません。");
            }
          } else if (peek().value === ".") {
            consume();
            const propTok = consume();
            if (!propTok || propTok.type !== "id") throw new Error("文法エラー：「.」の後にはメソッド名が必要です。");
            const method = propTok.value;
            if (Array.isArray(target)) {
              if (method === "append") target = (item) => { target.push(item); return null; };
              else throw new Error(`AttributeError：リストにメソッド「${method}」はありません。`);
            } else if (typeof target === "string") {
              const s = target;
              if (method === "upper") target = () => s.toUpperCase();
              else if (method === "lower") target = () => s.toLowerCase();
              else if (method === "strip") target = () => s.trim();
              else throw new Error(`AttributeError：文字列にメソッド「${method}」はありません。`);
            } else if (target && typeof target === "object") {
              const obj = target;
              if (method === "get") target = (k, def = null) => (Object.prototype.hasOwnProperty.call(obj, k) ? obj[k] : def);
              else if (Object.prototype.hasOwnProperty.call(obj, method)) target = obj[method];
              else throw new Error(`AttributeError：辞書にメソッド「${method}」はありません。`);
            } else {
              throw new Error(`AttributeError：「${method}」を呼び出せません。`);
            }
          } else {
            break;
          }
        }
        return target;
      }

      function parsePrimary() {
        const t = peek();
        if (!t) throw new Error("文法エラー：式が途中で終わっています。");
        if (t.type === "num" || t.type === "str" || t.type === "bool" || t.type === "none") {
          consume();
          return t.value;
        }
        if (t.type === "id") {
          consume();
          return resolveVar(t.value, scopes);
        }
        if (t.type === "sym" && t.value === "(") {
          consume();
          const v = parseOr();
          expectSym(")");
          return v;
        }
        if (t.type === "sym" && t.value === "[") {
          consume();
          const arr = [];
          while (peek() && !(peek().type === "sym" && peek().value === "]")) {
            arr.push(parseOr());
            if (peek() && peek().type === "sym" && peek().value === ",") consume();
            else break;
          }
          expectSym("]");
          return arr;
        }
        if (t.type === "sym" && t.value === "{") {
          consume();
          const obj = {};
          while (peek() && !(peek().type === "sym" && peek().value === "}")) {
            const key = parseOr();
            expectSym(":");
            const val = parseOr();
            obj[String(key)] = val;
            if (peek() && peek().type === "sym" && peek().value === ",") consume();
            else break;
          }
          expectSym("}");
          return obj;
        }
        throw new Error(`文法エラー：「${t.value}」の使い方が正しくありません。`);
      }

      const result = parseOr();
      if (pos < tokens.length) {
        throw new Error(`文法エラー：「${tokens[pos].value}」のあたりに余分な記述があります。`);
      }
      return result;
    }

    function stripPyComment(line) {
      let inQ = null;
      for (let k = 0; k < line.length; k++) {
        const ch = line[k];
        if (inQ) {
          if (ch === "\\" && k + 1 < line.length) { k++; continue; }
          if (ch === inQ) inQ = null;
        } else {
          if (ch === '"' || ch === "'") inQ = ch;
          else if (ch === "#") return line.slice(0, k);
        }
      }
      return line;
    }

    // 複数行をインデント構造つきのブロックへパースする（括弧内の改行も考慮）
    function parseLines(rawCode) {
      const rawLines = String(rawCode || "").replace(/\r\n?/g, "\n").split("\n");
      const logicalLines = [];
      let buf = "";
      let bufIndent = 0;
      let bufLineNo = 1;
      let depth = 0;

      for (let idx = 0; idx < rawLines.length; idx++) {
        const line = rawLines[idx];
        const stripped = stripPyComment(line);
        if (depth === 0) {
          if (!stripped.trim()) continue;
          const m = line.match(/^([ \t]*)/);
          if (m[1].includes("\t")) throw new Error(`インデントエラー（${idx + 1}行目）：タブではなく半角スペース（2個または4個）を使いましょう。`);
          bufIndent = m[1].length;
          buf = stripped.trim();
          bufLineNo = idx + 1;
        } else {
          buf += " " + stripped.trim();
        }
        // 括弧の開き閉じカウント（文字列外を簡易判定）
        let inQ = null;
        for (let k = 0; k < stripped.length; k++) {
          const ch = stripped[k];
          if (inQ) {
            if (ch === "\\" && k + 1 < stripped.length) { k++; continue; }
            if (ch === inQ) inQ = null;
          } else {
            if (ch === '"' || ch === "'") inQ = ch;
            else if ("([{".includes(ch)) depth++;
            else if (")]}".includes(ch) && depth > 0) depth--;
          }
        }
        if (depth === 0) {
          logicalLines.push({ indent: bufIndent, text: buf, lineNo: bufLineNo });
          buf = "";
        }
      }
      if (depth > 0) throw new Error("文法エラー：カッコ ( [ { が閉じられていません。");
      return logicalLines;
    }

    function parseBlock(lines, startIdx, expectedIndent) {
      const stmts = [];
      let i = startIdx;
      while (i < lines.length) {
        const ln = lines[i];
        if (ln.indent < expectedIndent) break;
        if (ln.indent > expectedIndent) {
          throw new Error(`インデントエラー（${ln.lineNo}行目）：字下げの位置がそろっていません。前の行とインデントを合わせましょう。`);
        }

        const txt = ln.text.trim();
        if (/^(let|const|var)\s+/.test(txt)) {
          throw new Error(`文法エラー（${ln.lineNo}行目）：Pythonでは let / const は不要です。直接「変数名 = 値」と書きます。`);
        }
        if (txt.endsWith(";") && !txt.includes('"') && !txt.includes("'")) {
          throw new Error(`文法エラー（${ln.lineNo}行目）：Pythonでは行末のセミコロン「;」は不要です。`);
        }

        // import random 等
        if (/^import\s+/.test(txt)) {
          const mod = txt.slice(7).trim();
          if (mod !== "random") {
            throw new Error(`ModuleNotFoundError（${ln.lineNo}行目）：この環境で読み込める標準モジュールは「import random」です。`);
          }
          stmts.push({ kind: "import", module: mod, lineNo: ln.lineNo });
          i++;
          continue;
        }

        // if / elif / else
        if (/^if\b/.test(txt)) {
          if (!txt.endsWith(":")) throw new Error(`文法エラー（${ln.lineNo}行目）：if文の最後にはコロン「:」が必要です。`);
          const cond = txt.slice(2, -1).trim();
          i++;
          if (i >= lines.length || lines[i].indent <= expectedIndent) {
            throw new Error(`インデントエラー（${ln.lineNo}行目）：if: の次の行はスペースで字下げして処理を書きます。`);
          }
          const bodyRes = parseBlock(lines, i, lines[i].indent);
          i = bodyRes.nextIdx;
          const branches = [{ cond, body: bodyRes.stmts }];
          let elseBody = null;

          while (i < lines.length && lines[i].indent === expectedIndent) {
            const nxt = lines[i].text.trim();
            if (/^elif\b/.test(nxt)) {
              if (!nxt.endsWith(":")) throw new Error(`文法エラー（${lines[i].lineNo}行目）：elif文の最後にはコロン「:」が必要です。`);
              const eCond = nxt.slice(4, -1).trim();
              const eLine = lines[i].lineNo;
              i++;
              if (i >= lines.length || lines[i].indent <= expectedIndent) {
                throw new Error(`インデントエラー（${eLine}行目）：elif: の次の行を字下げしてください。`);
              }
              const eBody = parseBlock(lines, i, lines[i].indent);
              i = eBody.nextIdx;
              branches.push({ cond: eCond, body: eBody.stmts });
            } else if (/^else\s*:/.test(nxt)) {
              const eLine = lines[i].lineNo;
              i++;
              if (i >= lines.length || lines[i].indent <= expectedIndent) {
                throw new Error(`インデントエラー（${eLine}行目）：else: の次の行を字下げしてください。`);
              }
              const eBody = parseBlock(lines, i, lines[i].indent);
              i = eBody.nextIdx;
              elseBody = eBody.stmts;
              break;
            } else {
              break;
            }
          }
          stmts.push({ kind: "if", branches, elseBody, lineNo: ln.lineNo });
          continue;
        }

        // for var in iterable:
        if (/^for\b/.test(txt)) {
          if (!txt.endsWith(":")) throw new Error(`文法エラー（${ln.lineNo}行目）：for文の最後にはコロン「:」が必要です。`);
          const m = txt.slice(3, -1).trim().match(/^([A-Za-z_][A-Za-z0-9_]*)\s+in\s+(.+)$/);
          if (!m) throw new Error(`文法エラー（${ln.lineNo}行目）：「for 変数 in リスト:」の形で書きます。`);
          i++;
          if (i >= lines.length || lines[i].indent <= expectedIndent) {
            throw new Error(`インデントエラー（${ln.lineNo}行目）：for: の次の行を字下げしてください。`);
          }
          const bodyRes = parseBlock(lines, i, lines[i].indent);
          i = bodyRes.nextIdx;
          stmts.push({ kind: "for", varName: m[1], iterExpr: m[2].trim(), body: bodyRes.stmts, lineNo: ln.lineNo });
          continue;
        }

        // while cond:
        if (/^while\b/.test(txt)) {
          if (!txt.endsWith(":")) throw new Error(`文法エラー（${ln.lineNo}行目）：while文の最後にはコロン「:」が必要です。`);
          const cond = txt.slice(5, -1).trim();
          i++;
          if (i >= lines.length || lines[i].indent <= expectedIndent) {
            throw new Error(`インデントエラー（${ln.lineNo}行目）：while: の次の行を字下げしてください。`);
          }
          const bodyRes = parseBlock(lines, i, lines[i].indent);
          i = bodyRes.nextIdx;
          stmts.push({ kind: "while", cond, body: bodyRes.stmts, lineNo: ln.lineNo });
          continue;
        }

        // def name(params):
        if (/^def\b/.test(txt)) {
          if (!txt.endsWith(":")) throw new Error(`文法エラー（${ln.lineNo}行目）：def文の最後にはコロン「:」が必要です。`);
          const m = txt.slice(3, -1).trim().match(/^([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)$/);
          if (!m) throw new Error(`文法エラー（${ln.lineNo}行目）：「def 関数名(引数):」の形で書きます。`);
          const params = m[2].split(",").map(s => s.trim()).filter(Boolean);
          i++;
          if (i >= lines.length || lines[i].indent <= expectedIndent) {
            throw new Error(`インデントエラー（${ln.lineNo}行目）：def: の次の行を字下げしてください。`);
          }
          const bodyRes = parseBlock(lines, i, lines[i].indent);
          i = bodyRes.nextIdx;
          stmts.push({ kind: "def", name: m[1], params, body: bodyRes.stmts, lineNo: ln.lineNo });
          continue;
        }

        // 単一行文
        stmts.push({ kind: "simple", text: txt, lineNo: ln.lineNo });
        i++;
      }
      return { stmts, nextIdx: i };
    }

    function splitAssignment(txt) {
      // クォート外の =, +=, -=, *= を探す（==, !=, <=, >= は除外）
      let inQ = null;
      let depth = 0;
      for (let i = 0; i < txt.length; i++) {
        const c = txt[i];
        if (inQ) {
          if (c === "\\" && i + 1 < txt.length) { i++; continue; }
          if (c === inQ) inQ = null;
          continue;
        }
        if (c === '"' || c === "'") { inQ = c; continue; }
        if ("([{".includes(c)) { depth++; continue; }
        if (")]}".includes(c) && depth > 0) { depth--; continue; }
        if (depth === 0) {
          const two = txt.slice(i, i + 2);
          if (["+=", "-=", "*="].includes(two)) {
            return { lhs: txt.slice(0, i).trim(), op: two, rhs: txt.slice(i + 2).trim() };
          }
          if (c === "=" && txt[i + 1] !== "=" && !["!", "<", ">"].includes(txt[i - 1])) {
            return { lhs: txt.slice(0, i).trim(), op: "=", rhs: txt.slice(i + 1).trim() };
          }
        }
      }
      return null;
    }

    function execBlock(stmts, scopes) {
      for (const st of stmts) {
        tick();
        if (st.kind === "import") {
          if (st.module === "random") globalScope.random = randomModule;
          recordPyTrace(st.lineNo, `import ${st.module}`, scopes);
        } else if (st.kind === "if") {
          let matched = false;
          for (const br of st.branches) {
            if (isPyTruthy(evalExpr(br.cond, scopes))) {
              recordPyTrace(st.lineNo, `if ${br.cond}:`, scopes);
              const sig = execBlock(br.body, scopes);
              if (sig) return sig;
              matched = true;
              break;
            }
          }
          if (!matched && st.elseBody) {
            recordPyTrace(st.lineNo, "else:", scopes);
            const sig = execBlock(st.elseBody, scopes);
            if (sig) return sig;
          }
        } else if (st.kind === "for") {
          const iterVal = evalExpr(st.iterExpr, scopes);
          const list = typeof iterVal === "string" ? Array.from(iterVal) : Array.isArray(iterVal) ? iterVal : null;
          if (!list) throw new Error(`TypeError（${st.lineNo}行目）：for文の対象がリストやrangeではありません。`);
          for (const item of list) {
            tick();
            setVar(st.varName, item, scopes);
            recordPyTrace(st.lineNo, `for ${st.varName} in ...`, scopes);
            const sig = execBlock(st.body, scopes);
            if (sig) {
              if (sig.type === "break") break;
              if (sig.type === "continue") continue;
              return sig;
            }
          }
        } else if (st.kind === "while") {
          while (isPyTruthy(evalExpr(st.cond, scopes))) {
            tick();
            recordPyTrace(st.lineNo, `while ${st.cond}:`, scopes);
            const sig = execBlock(st.body, scopes);
            if (sig) {
              if (sig.type === "break") break;
              if (sig.type === "continue") continue;
              return sig;
            }
          }
        } else if (st.kind === "def") {
          const fnObj = (...args) => {
            const localScope = {};
            st.params.forEach((p, idx) => {
              localScope[p] = idx < args.length ? args[idx] : undefined;
            });
            const sig = execBlock(st.body, [globalScope, localScope]);
            if (sig && sig.type === "return") return sig.value;
            return null;
          };
          setVar(st.name, fnObj, scopes);
        } else if (st.kind === "simple") {
          const txt = st.text;
          if (txt === "pass") continue;
          if (txt === "break") return { type: "break" };
          if (txt === "continue") return { type: "continue" };
          if (txt === "return" || /^return\s+/.test(txt)) {
            const expr = txt.slice(6).trim();
            const rVal = expr ? evalExpr(expr, scopes) : null;
            recordPyTrace(st.lineNo, txt, scopes);
            return { type: "return", value: rVal };
          }
          const assign = splitAssignment(txt);
          if (assign) {
            const rhsVal = evalExpr(assign.rhs, scopes);
            const mIdx = assign.lhs.match(/^([A-Za-z_][A-Za-z0-9_]*)\[(.+)\]$/);
            if (mIdx) {
              const container = resolveVar(mIdx[1], scopes);
              const key = evalExpr(mIdx[2], scopes);
              if (assign.op === "=") container[key] = rhsVal;
              else if (assign.op === "+=") container[key] = container[key] + rhsVal;
              else if (assign.op === "-=") container[key] = container[key] - rhsVal;
              else if (assign.op === "*=") container[key] = container[key] * rhsVal;
            } else if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(assign.lhs)) {
              if (assign.op === "=") setVar(assign.lhs, rhsVal, scopes);
              else {
                const cur = resolveVar(assign.lhs, scopes);
                if (assign.op === "+=") {
                  if (typeof cur === "string" && typeof rhsVal === "string") setVar(assign.lhs, cur + rhsVal, scopes);
                  else if (typeof cur === "number" && typeof rhsVal === "number") setVar(assign.lhs, cur + rhsVal, scopes);
                  else throw new Error(`TypeError（${st.lineNo}行目）：型が違うため += できません。`);
                }
                else if (assign.op === "-=") setVar(assign.lhs, cur - rhsVal, scopes);
                else if (assign.op === "*=") setVar(assign.lhs, cur * rhsVal, scopes);
              }
            } else {
              throw new Error(`文法エラー（${st.lineNo}行目）：左辺「${assign.lhs}」には代入できません。`);
            }
            recordPyTrace(st.lineNo, txt, scopes);
          } else {
            evalExpr(txt, scopes);
            recordPyTrace(st.lineNo, txt, scopes);
          }
        }
      }
      return null;
    }

    try {
      const lines = parseLines(code);
      if (lines.length === 0) return { ok: false, logs: [], vars: {}, error: "コードが空です。命令を入力して実行してみましょう。" };
      if (lines[0].indent !== 0) {
        throw new Error(`インデントエラー（${lines[0].lineNo}行目）：最初の行は左端にそろえて書きましょう。`);
      }
      const parsed = parseBlock(lines, 0, 0);
      execBlock(parsed.stmts, [globalScope]);

      const exported = {};
      (Array.isArray(exportNames) ? exportNames : []).forEach(name => {
        if (Object.prototype.hasOwnProperty.call(globalScope, name)) {
          exported[name] = globalScope[name];
        }
      });
      return { ok: true, logs, vars: exported, trace, error: "" };
    } catch (err) {
      return { ok: false, logs, vars: {}, trace, error: err && err.message ? err.message : String(err) };
    }
  }

  // ===== 共通テスト用プログラム表記（DNCL風・擬似言語）トランスパイラ＆実行 =====
  function mapOutsideQuotes(line, transformFn) {
    let out = "";
    let buf = "";
    let inQ = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (inQ) {
        buf += c;
        if (c === "\\" && i + 1 < line.length) { buf += line[++i]; continue; }
        if (c === inQ) { out += buf; buf = ""; inQ = null; }
      } else {
        if (c === '"' || c === "'") {
          if (buf) { out += transformFn(buf); buf = ""; }
          buf = c;
          inQ = c;
        } else {
          buf += c;
        }
      }
    }
    if (buf) out += inQ ? buf : transformFn(buf);
    return out;
  }

  function transpileDnclToPython(dnclCode) {
    const rawLines = String(dnclCode || "").replace(/\r\n?/g, "\n").split("\n");
    const outLines = rawLines.map(raw => {
      const indentMatch = raw.match(/^([ \t\u3000]*)/);
      const indent = indentMatch[1].replace(/\u3000/g, "    ");
      const rest = raw.slice(indentMatch[1].length);
      if (!rest.trim() || rest.trim().startsWith("#") || rest.trim().startsWith("//")) {
        return indent + rest.replace(/^\/\//, "#");
      }

      let code = mapOutsideQuotes(rest, seg =>
        seg
          .replace(/←/g, "=")
          .replace(/≦/g, "<=")
          .replace(/≧/g, ">=")
          .replace(/≠/g, "!=")
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/（/g, "(")
          .replace(/）/g, ")")
          .replace(/［/g, "[")
          .replace(/］/g, "]")
          .replace(/：/g, ":")
          .replace(/，/g, ",")
          .replace(/\s+かつ\s+/g, " and ")
          .replace(/\s+または\s+/g, " or ")
          .replace(/\b真\b/g, "True")
          .replace(/\b偽\b/g, "False")
          .replace(/表示する\(/g, "print(")
          .replace(/整数\(/g, "int(")
          .replace(/文字列\(/g, "str(")
          .replace(/要素数\(/g, "len(")
          .replace(/切り捨て\(/g, "floor(")
          .replace(/最大\(/g, "max(")
          .replace(/最小\(/g, "min(")
          .replace(/小数乱数\(/g, "random.random(")
          .replace(/乱数\(/g, "random.randint(")
          .replace(/API取得\(/g, "fetchApi(")
          .replace(/末尾に追加\(\s*([^,]+?)\s*,\s*([^)]+)\)/g, "$1.append($2)")
      ).replace(/\/\/.*$/, "").trim();

      let m;
      if ((m = code.match(/^もし\s+(.+?)\s*ならば\s*:?$/))) {
        return `${indent}if ${m[1].trim()}:`;
      }
      if ((m = code.match(/^そうでなければもし\s+(.+?)\s*ならば\s*:?$/))) {
        return `${indent}elif ${m[1].trim()}:`;
      }
      if (/^そうでなければ\s*:?$/.test(code)) {
        return `${indent}else:`;
      }
      if ((m = code.match(/^([A-Za-z_][A-Za-z0-9_]*)\s+を\s+(.+?)\s+から\s+(.+?)\s+まで\s+(.+?)\s+ずつ増やしながら繰り返す\s*:?$/))) {
        return `${indent}for ${m[1]} in range(${m[2].trim()}, (${m[3].trim()}) + 1, ${m[4].trim()}):`;
      }
      if ((m = code.match(/^([A-Za-z_][A-Za-z0-9_]*)\s+を\s+(.+?)\s+から\s+(.+?)\s+まで繰り返す\s*:?$/))) {
        return `${indent}for ${m[1]} in range(${m[2].trim()}, (${m[3].trim()}) + 1):`;
      }
      if ((m = code.match(/^(.+?)\s+の各要素\s+([A-Za-z_][A-Za-z0-9_]*)\s+について繰り返す\s*:?$/))) {
        return `${indent}for ${m[2]} in ${m[1].trim()}:`;
      }
      if ((m = code.match(/^(.+?)\s+の間繰り返す\s*:?$/))) {
        return `${indent}while ${m[1].trim()}:`;
      }
      if ((m = code.match(/^関数\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*:?$/))) {
        return `${indent}def ${m[1]}(${m[2]}):`;
      }
      if (code === "抜ける") return `${indent}break`;
      if ((m = code.match(/^返す(?:\s+(.+))?$/))) {
        return m[1] ? `${indent}return ${m[1]}` : `${indent}return`;
      }
      return `${indent}${code}`;
    });
    return outLines.join("\n");
  }

  function runDncl(code, initialEnv, exportNames, captureTrace) {
    const pyCode = transpileDnclToPython(code);
    return runPython(pyCode, initialEnv, exportNames, captureTrace);
  }

  // ===== ミニ SQL クエリ実行エンジン（情報Ⅰ・Ⅱ データベース単元用） =====
  function parseSqlLiteral(tok) {
    const t = String(tok || "").trim();
    if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
      return t.slice(1, -1);
    }
    if (/^-?\d+(?:\.\d+)?$/.test(t)) return Number(t);
    return t;
  }

  function runSql(sqlInput, tables) {
    try {
      const cleaned = String(sqlInput || "")
        .replace(/--.*$/gm, "")
        .replace(/\r?\n/g, " ")
        .trim()
        .replace(/;\s*$/, "")
        .replace(/\s+/g, " ");
      if (!cleaned) {
        return { ok: false, columns: [], rows: [], error: "SQL文が空です。SELECT 〜 FROM 〜 の形式で入力しましょう。" };
      }

      const mainM = cleaned.match(/^SELECT\s+(.+?)\s+FROM\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+(JOIN\s+.+?))?(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i);
      if (!mainM) {
        return { ok: false, columns: [], rows: [], error: "SQL構文エラー：「SELECT 列名 FROM テーブル名 [WHERE 条件] [ORDER BY 列名]」の順で書きます。" };
      }

      const selectPart = mainM[1].trim();
      const baseTableName = mainM[2].trim();
      const joinClause = mainM[3] ? mainM[3].trim() : "";
      const whereClause = mainM[4] ? mainM[4].trim() : "";
      const orderClause = mainM[5] ? mainM[5].trim() : "";
      const limitNum = mainM[6] ? parseInt(mainM[6], 10) : null;

      const db = tables || {};
      const findTableKey = (name) => Object.keys(db).find(k => k.toLowerCase() === name.toLowerCase());
      const baseKey = findTableKey(baseTableName);
      if (!baseKey) {
        return { ok: false, columns: [], rows: [], error: `テーブルエラー：「${baseTableName}」という表が見つかりません。` };
      }

      let workingRows = (db[baseKey] || []).map(row => {
        const prefixed = {};
        Object.keys(row).forEach(col => {
          prefixed[col] = row[col];
          prefixed[`${baseKey}.${col}`] = row[col];
        });
        return prefixed;
      });

      // JOIN 処理
      if (joinClause) {
        const jm = joinClause.match(/^(?:INNER\s+)?JOIN\s+([A-Za-z_][A-Za-z0-9_]*)\s+ON\s+([A-Za-z0-9_.]+)\s*=\s*([A-Za-z0-9_.]+)$/i);
        if (!jm) {
          return { ok: false, columns: [], rows: [], error: "JOIN構文エラー：「JOIN 相手表 ON 表1.列 = 表2.列」の形で書きましょう。" };
        }
        const joinKey = findTableKey(jm[1]);
        if (!joinKey) {
          return { ok: false, columns: [], rows: [], error: `テーブルエラー：「${jm[1]}」という表が見つかりません。` };
        }
        const leftKey = jm[2];
        const rightKey = jm[3];
        const joined = [];
        for (const r1 of workingRows) {
          for (const r2 of (db[joinKey] || [])) {
            const p2 = {};
            Object.keys(r2).forEach(c => {
              p2[c] = r2[c];
              p2[`${joinKey}.${c}`] = r2[c];
            });
            const merged = Object.assign({}, r1, p2);
            const lv = Object.prototype.hasOwnProperty.call(r1, leftKey) ? r1[leftKey] : p2[leftKey];
            const rv = Object.prototype.hasOwnProperty.call(p2, rightKey) ? p2[rightKey] : r1[rightKey];
            if (lv !== undefined && rv !== undefined && lv === rv) {
              joined.push(merged);
            }
          }
        }
        workingRows = joined;
      }

      function getColVal(row, colRef) {
        if (Object.prototype.hasOwnProperty.call(row, colRef)) return row[colRef];
        const hit = Object.keys(row).find(k => k.toLowerCase() === colRef.toLowerCase());
        if (hit) return row[hit];
        return undefined;
      }

      // WHERE フィルタリング（OR → AND 評価）
      if (whereClause) {
        const orParts = whereClause.split(/\s+OR\s+/i);
        workingRows = workingRows.filter(row => {
          return orParts.some(orExpr => {
            const andParts = orExpr.split(/\s+AND\s+/i);
            return andParts.every(condStr => {
              const cm = condStr.trim().match(/^([A-Za-z0-9_.]+)\s*(=|!=|<>|<=|>=|<|>)\s*(.+)$/);
              if (!cm) throw new Error(`WHERE条件エラー：「${condStr.trim()}」の形式を確認してください。`);
              const colName = cm[1];
              const op = cm[2];
              const rhs = parseSqlLiteral(cm[3]);
              const lhs = getColVal(row, colName);
              if (lhs === undefined) throw new Error(`列エラー：列名「${colName}」が見つかりません。`);
              if (op === "=") return lhs === rhs;
              if (op === "!=" || op === "<>") return lhs !== rhs;
              if (op === "<") return Number(lhs) < Number(rhs);
              if (op === "<=") return Number(lhs) <= Number(rhs);
              if (op === ">") return Number(lhs) > Number(rhs);
              if (op === ">=") return Number(lhs) >= Number(rhs);
              return false;
            });
          });
        });
      }

      // ORDER BY ソート
      if (orderClause) {
        const om = orderClause.match(/^([A-Za-z0-9_.]+)(?:\s+(ASC|DESC))?$/i);
        if (!om) {
          return { ok: false, columns: [], rows: [], error: "ORDER BY構文エラー：「ORDER BY 列名 [ASC|DESC]」で指定してください。" };
        }
        const sortCol = om[1];
        const desc = (om[2] || "ASC").toUpperCase() === "DESC";
        workingRows.sort((a, b) => {
          const av = getColVal(a, sortCol);
          const bv = getColVal(b, sortCol);
          if (av === undefined || bv === undefined) throw new Error(`ORDER BYエラー：列名「${sortCol}」が見つかりません。`);
          if (av === bv) return 0;
          const cmp = av < bv ? -1 : 1;
          return desc ? -cmp : cmp;
        });
      }

      if (limitNum !== null && Number.isFinite(limitNum)) {
        workingRows = workingRows.slice(0, Math.max(0, limitNum));
      }

      // SELECT 集計または射影
      const aggM = selectPart.match(/^(COUNT|SUM|AVG|MIN|MAX)\(\s*(\*|[A-Za-z0-9_.]+)\s*\)(?:\s+AS\s+([A-Za-z_][A-Za-z0-9_]*))?$/i);
      if (aggM) {
        const fnName = aggM[1].toUpperCase();
        const argCol = aggM[2];
        const alias = aggM[3] || `${fnName}(${argCol})`;
        let val = 0;
        if (fnName === "COUNT") {
          val = workingRows.length;
        } else {
          const nums = workingRows.map(r => Number(getColVal(r, argCol)));
          if (nums.some(Number.isNaN)) return { ok: false, columns: [], rows: [], error: `集計エラー：列「${argCol}」の数値が正しく取得できません。` };
          if (fnName === "SUM") val = nums.reduce((a, b) => a + b, 0);
          else if (fnName === "AVG") val = nums.length ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100 : 0;
          else if (fnName === "MIN") val = nums.length ? Math.min(...nums) : null;
          else if (fnName === "MAX") val = nums.length ? Math.max(...nums) : null;
        }
        return { ok: true, columns: [alias], rows: [{ [alias]: val }], error: "" };
      }

      let cols = [];
      if (selectPart === "*") {
        const sample = workingRows[0] || (db[baseKey] && db[baseKey][0]) || {};
        cols = Object.keys(sample).filter(k => !k.includes("."));
      } else {
        cols = selectPart.split(",").map(s => s.trim()).filter(Boolean);
      }

      const outRows = workingRows.map(r => {
        const obj = {};
        cols.forEach(c => {
          const v = getColVal(r, c);
          if (v === undefined) throw new Error(`列エラー：SELECT に指定された列「${c}」が見つかりません。`);
          obj[c] = v;
        });
        return obj;
      });

      return { ok: true, columns: cols, rows: outRows, error: "" };
    } catch (err) {
      return { ok: false, columns: [], rows: [], error: err && err.message ? err.message : String(err) };
    }
  }

  window.CODE_ESCAPE_ENGINE = {
    run(lang, code, initialEnv, exportNames) {
      if (lang === "python") return runPython(code, initialEnv, exportNames, false);
      if (lang === "dncl") return runDncl(code, initialEnv, exportNames, false);
      return runJavaScript(code, initialEnv, exportNames, false);
    },
    trace(lang, code, initialEnv, exportNames) {
      if (lang === "python") return runPython(code, initialEnv, exportNames, true);
      if (lang === "dncl") return runDncl(code, initialEnv, exportNames, true);
      return runJavaScript(code, initialEnv, exportNames, true);
    },
    runSql,
    transpileDnclToPython,
    formatValue
  };
})();
