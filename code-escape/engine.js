/**
 * コード脱出ラボ 共通実行エンジン（JavaScript 安全サンドボックス ＋ Python 軽量インタプリタ）
 * - 外部サーバーや重いWASMなしで即座に動作し、初心者にも分かりやすい日本語エラーを返す
 */
(function () {
  "use strict";

  const MAX_STEPS = 2500;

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

  // ===== JavaScript 安全実行エンジン =====
  function injectJsLoopGuard(code) {
    // 無限ループでブラウザが固まらないよう、for / while ループ先頭にステップ上限チェックを挿入する
    let guardDeclared = "let __steps = 0; const __tick = () => { if (++__steps > " + MAX_STEPS + ") throw new Error('無限ループ検知：ループが" + MAX_STEPS + "回を超えました。終了条件を見直しましょう。'); };\n";
    const guarded = String(code || "")
      .replace(/\b(for|while)\s*\(([^)]*)\)\s*\{/g, "$1 ($2) { __tick(); ");
    return guardDeclared + guarded;
  }

  function runJavaScript(code, initialEnv, exportNames) {
    const logs = [];
    const env = Object.assign({}, initialEnv || {});
    const fakeConsole = {
      log: (...args) => {
        logs.push(args.map(a => (typeof a === "string" ? a : formatValue(a))).join(" "));
      }
    };

    const keys = Object.keys(env).filter(k => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k));
    const vals = keys.map(k => env[k]);
    const exportsList = Array.isArray(exportNames) ? exportNames : [];

    // 最終的に参照したい変数・関数を取り出す返却オブジェクト文を末尾に付与
    const returnProps = exportsList.map(name => {
      const safe = name.replace(/[^A-Za-z0-9_$]/g, "");
      return `"${safe}": (typeof ${safe} !== "undefined" ? ${safe} : undefined)`;
    }).join(", ");

    const wrapped = `"use strict";\n` +
      injectJsLoopGuard(code) +
      `\nreturn { ${returnProps} };`;

    try {
      const fn = new Function("console", ...keys, wrapped);
      const exported = fn(fakeConsole, ...vals) || {};
      return { ok: true, logs, vars: exported, error: "" };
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
      return { ok: false, logs, vars: {}, error: msg };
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

  function runPython(code, initialEnv, exportNames) {
    const logs = [];
    const globalScope = Object.assign({}, initialEnv || {});
    const stepState = { steps: 0 };

    function tick() {
      stepState.steps++;
      if (stepState.steps > MAX_STEPS) {
        throw new Error(`無限ループ検知：処理が${MAX_STEPS}ステップを超えました。forやwhileの条件を見直しましょう。`);
      }
    }

    // 組み込み関数群
    const builtins = {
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
        if (st.kind === "if") {
          let matched = false;
          for (const br of st.branches) {
            if (isPyTruthy(evalExpr(br.cond, scopes))) {
              const sig = execBlock(br.body, scopes);
              if (sig) return sig;
              matched = true;
              break;
            }
          }
          if (!matched && st.elseBody) {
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
            return { type: "return", value: expr ? evalExpr(expr, scopes) : null };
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
          } else {
            evalExpr(txt, scopes);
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
      return { ok: true, logs, vars: exported, error: "" };
    } catch (err) {
      return { ok: false, logs, vars: {}, error: err && err.message ? err.message : String(err) };
    }
  }

  window.CODE_ESCAPE_ENGINE = {
    run(lang, code, initialEnv, exportNames) {
      if (lang === "python") return runPython(code, initialEnv, exportNames);
      return runJavaScript(code, initialEnv, exportNames);
    },
    formatValue
  };
})();
