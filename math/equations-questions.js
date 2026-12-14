// 方程式と不等式（基礎スモールステップ＆手書き演習）ガイド＋全170問データ（Lv1〜Lv7 各20問・Lv8 30問）
window.EQUATIONS_GUIDES = {
  1: {
    badge: "Level 1｜等式の性質（超きほん・1ステップ）",
    catchcopy: "イコール「＝」は左右がつり合う天秤！反対側へ移す（移項）と符号が裏返る",
    story: "方程式は「x ＝ □」の形にして x の正体を突き止めるパズルです。最初は 1ステップだけで解ける超基礎から始めましょう。左辺にある ＋ や − の数を右辺へ移す（移項）と符号が逆になり、ax ＝ b は両辺を a で割る、分数は両辺に同じ数を掛けるだけで解けます。",
    flow: ["天秤の左右はいつも等しい", "＋a を移項すると −a", "ax ＝ b は両辺を a で割る", "[[x|a]] ＝ b は両辺に a を掛ける"],
    keywords: [
      "移項のルール：＋ ⇔ − が反対側へ移ると逆転！",
      "x ＋ 5 ＝ 12 → x ＝ 12 − 5 ＝ 7",
      "3x ＝ 18 → 両辺を 3 で割って x ＝ 6",
      "[[x|4]] ＝ 5 → 両辺に 4 を掛けて x ＝ 20"
    ],
    simMode: "balance"
  },
  2: {
    badge: "Level 2｜移項して計算（ax ＋ b ＝ c 型）",
    catchcopy: "合言葉は「① 移項 → ② 右辺を計算 → ③ 係数で割る」の3ステップ！",
    story: "3x − 4 ＝ 11 のように、かけ算とたし算・ひき算が混ざった基本方程式です。いきなり答えを出そうとせず、「数字の項を右辺へ移項する」→「右辺を1つの数にまとめる」→「x の前の数（係数）で割る」の順で必ず解けます。",
    flow: ["数字の項を右辺へ移項", "右辺を計算して ax ＝ □ にする", "両辺を係数 a で割る", "元の式に代入して検算！"],
    keywords: [
      "3x − 4 ＝ 11 → 3x ＝ 11 ＋ 4 → 3x ＝ 15 → x ＝ 5",
      "負の係数 −2x ＝ 8 は両辺を −2 で割る → x ＝ −4",
      "0 ÷ a ＝ 0（x ＝ 0 も立派な正解！）",
      "符号（＋・−）のつけ忘れに要注意"
    ],
    simMode: "balance"
  },
  3: {
    badge: "Level 3｜両辺に x がある方程式（ax ＋ b ＝ cx ＋ d 型）",
    catchcopy: "「文字（x）は左辺へ、数字は右辺へ」お引っ越しして整理しよう！",
    story: "左辺にも右辺にも x があるときは、部屋を片づけるように「x のついた項はすべて左辺」「数字だけの項はすべて右辺」に移項します。＝ をまたいだ項だけ符号を変え、動かしていない項の符号はそのままにするのがミスを防ぐコツです。",
    flow: ["x の項を左辺へ移項してまとめる", "数字の項を右辺へ移項してまとめる", "ax ＝ b の形にする", "両辺を a で割って解く"],
    keywords: [
      "5x − 8 ＝ 2x ＋ 7 → (5−2)x ＝ 7 ＋ 8 → 3x ＝ 15",
      "動かさない項（5x や ＋7）の符号は変えない！",
      "−x ＝ 6 になったら両辺に −1 を掛けて x ＝ −6",
      "3x − 5x ＝ −2x の正負計算をていねいに"
    ],
    simMode: "balance"
  },
  4: {
    badge: "Level 4｜カッコのある方程式（分配法則 → 移項）",
    catchcopy: "まずはカッコをはずして Level 3 の形にする！カッコの前の「−」に要注意",
    story: "カッコがある方程式は、最初に分配法則 a(x ＋ b) ＝ ax ＋ ab でカッコをはずせば、いつもの移項パターンに早変わりします。特に「−(2x − 5)」のようにカッコの前にマイナスがあるときは、中の後ろの項の符号も反転することを忘れずに！",
    flow: ["分配法則でカッコをはずす", "カッコの前の − は両方符号反転", "文字は左・数字は右へ移項", "係数で割って解を求める"],
    keywords: [
      "4(x − 2) ＝ 4x − 8（後ろの −2 にも 4 を掛ける！）",
      "−(3x − 5) ＝ −3x ＋ 5（− × − ＝ ＋！）",
      "両辺にカッコがあるときは両方とも先に展開",
      "展開後に同類項をまとめてから移項するとスッキリ"
    ],
    simMode: "transform"
  },
  5: {
    badge: "Level 5｜小数・分数・比例式の方程式",
    catchcopy: "小数・分数は「両辺に同じ数を掛けて」すべて整数にしてから解く！",
    story: "小数や分数が混ざった方程式はそのまま計算するとミスが増えます。小数は両辺を 10倍・100倍、分数は分母の最小公倍数を両辺に掛けて整数の方程式に直しましょう。整数だけの項にも忘れずに掛けるのが最大のポイントです。比例式 a : b ＝ c : d は「外項の積 ＝ 内項の積」で方程式に直せます。",
    flow: ["小数×10(100) / 分数×最小公倍数", "整数の項にも忘れずに掛ける！", "比例式は 外×外 ＝ 内×内", "あとは移項して係数で割る（分数解もOK）"],
    keywords: [
      "0.2x ＋ 3 ＝ 0.5x − 0.6 → ×10 で 2x ＋ 30 ＝ 5x − 6",
      "[[x − 1|3]] ＝ [[x ＋ 2|4]] → ×12 で 4(x − 1) ＝ 3(x ＋ 2)",
      "a : b ＝ c : d ⇔ ad ＝ bc",
      "割り切れないときは既約分数（例：[[5|3]]）で答える"
    ],
    simMode: "transform"
  },
  6: {
    badge: "Level 6｜不等式の基礎（移項＆負の数で向き逆転！）",
    catchcopy: "基本は方程式とそっくり！ただ1つ「負の数を掛ける・割ると不等号の向きが逆転」だけ厳守！",
    story: "1次不等式は「x ＞ □」「x ≦ □」のように x の範囲を求める問題です。移項のルール（＋ ⇔ −）と正の数での割り算は方程式とまったく同じ！たった1つの違いは、両辺を負の数（マイナス）で掛けたり割ったりした瞬間だけ、不等号の向き（＞ ⇔ ＜、≧ ⇔ ≦）がクルッと反転することです。",
    flow: ["数字の項を右辺へ移項（向きそのまま）", "右辺を計算して ax ＞ b の形に", "正の数で割る → 向きそのまま", "負の数で割る → 不等号が逆転！"],
    keywords: [
      "x ＋ 4 ＞ 10 → 移項して x ＞ 6（移項では向きは変わらない）",
      "3x ≦ 15 → 正の 3 で割って x ≦ 5（向きそのまま）",
      "−2x ＞ 8 → 負の −2 で割ると向き逆転！ x ＜ −4",
      "＜・＞は数直線で白丸 ○、≦・≧は黒丸 ●（その数を含む）"
    ],
    simMode: "inequality"
  },
  7: {
    badge: "Level 7｜不等式の発展問題（両辺にx・カッコ・分数・連立・整数解）",
    catchcopy: "両辺の移項・展開・分母払いに加え、連立不等式と「最大・最小の整数」まで完全攻略！",
    story: "高校数学Ⅰのテストでも最頻出の発展パターンです。カッコ・小数・分数は方程式と同じく先に展開・整数化してから移項し、最後に負の係数で割るときだけ向きを逆転させます。連立不等式は2本を別々に解いて数直線で共通部分をとり、整数解の問題は境界の分数（例：13/3 ＝ 4.33...）を小数イメージで捉えるのがコツです。",
    flow: ["展開・整数化 → 文字は左・数字は右", "負の係数で割るときだけ向き逆転", "連立不等式は2つの共通範囲をとる", "整数解は境界の大小を数直線で確認"],
    keywords: [
      "2x − 5 ＞ 5x ＋ 7 → −3x ＞ 12 → 向き逆転で x ＜ −4",
      "連立：x ＞ 2 かつ x ≦ 5 → 共通範囲は 2 ＜ x ≦ 5",
      "x ＜ [[13|3]]（＝4.33…）を満たす最大の整数は 4",
      "x ≧ [[7|2]]（＝3.5）を満たす最小の整数は 4"
    ],
    simMode: "inequality"
  },
  8: {
    badge: "Level 8｜方程式・不等式の文章題（立式 → 整理 → 解答）",
    catchcopy: "「等しい」なら方程式（＝）、「〜以下・〜以上・より安い」なら不等式（≦・≧・＜）で立式！",
    story: "文章題は ①求める数量を x とおく → ②等式（＝）か不等式（≦・≧・＜・＞）を立てる → ③移項して解く の3ステップで攻略できます。不等式の文章題では「1000円以下」→ ≦1000、「80点以上」→ ≧80、「団体券のほうが安い」→ 団体 ＜ 通常 と日本語を不等号に翻訳し、最後に整数条件（最大・最小）を確認しましょう。",
    flow: ["求める数を x とおく", "「等しい」は＝ / 「以下・以上」は≦・≧", "移項・整理して x の値や範囲を求める", "最大・最小の整数や単位を確認"],
    keywords: [
      "代金・過不足・速さ・割合の方程式（＝で結ぶ）",
      "「〜円以下・以内」は ≦、「〜以上」は ≧、「〜より安い・未満」は ＜",
      "最大何個（x ≦ 6.4）→ 切り捨てて 6個",
      "最小何人（x ＞ 12.5）→ 切り上げて 13人"
    ],
    simMode: "inequality"
  }
};

(function () {
  // ===== ヘルパー関数（ミスゼロでスモールステップ構造を自動生成） =====
  function fmtSignedTerm(n) {
    return n >= 0 ? `＋ ${n}` : `− ${Math.abs(n)}`;
  }
  function fmtSignedAns(n) {
    return n >= 0 ? `+${n}` : `${n}`;
  }
  function fmtCoeffX(a) {
    if (a === 1) return "x";
    if (a === -1) return "−x";
    return `${a}x`;
  }
  function fmtCoeffXAns(a) {
    if (a === 1) return "x";
    if (a === -1) return "-x";
    return `${a}x`;
  }
  function fmtSignedXAns(a) {
    if (a === 1) return "+x";
    if (a === -1) return "-x";
    return a > 0 ? `+${a}x` : `${a}x`;
  }
  function fmtMinusHtml(n) {
    return n < 0 ? `−${Math.abs(n)}` : `${n}`;
  }
  function flipIneq(op) {
    const map = { "＞": "＜", "＜": "＞", "≧": "≦", "≦": "≧" };
    return map[op] || op;
  }

  // Lv.6 パターンA: x + b op c (移項のみ)
  function makeLv6IneqAddSub(id, b, op, c) {
    const moved = -b;
    const ans = c + moved;
    const bStr = fmtSignedTerm(b);
    const cStr = fmtMinusHtml(c);
    const movedHtml = fmtSignedTerm(moved);
    const eq = `x ${bStr} ${op} ${cStr}`;
    return {
      id, level: 6, isInequality: true,
      topic: "不等式の移項（超きほん）",
      ruleTag: `移項で符号反転・不等号 ${op} はそのまま`,
      prompt: "次の1次不等式を移項して解きましょう（移項しても不等号の向きは変わりません）。",
      equation: eq,
      balance: null,
      steps: [
        {
          label: "STEP 1｜移項する",
          instruction: `左辺の「${bStr}」を右辺へ移項したときの項を符号つきで書こう`,
          prefix: `x ${op} ${cStr} `,
          suffix: "",
          placeholder: moved >= 0 ? "例：+5" : "例：-5",
          answer: fmtSignedAns(moved),
          inputMode: "signed",
          hint: `「${bStr}」を右辺へ移項すると「${fmtSignedAns(moved)}」になります（不等号は ${op} のまま）。`
        },
        {
          label: "STEP 2｜右辺を計算して解く",
          instruction: `${cStr} ${movedHtml} を計算して x の範囲を求めよう`,
          prefix: `x ${op} `,
          suffix: "",
          placeholder: "答えの数",
          answer: String(ans),
          inputMode: "number",
          hint: `${cStr} ${movedHtml} ＝ ${fmtMinusHtml(ans)} なので、x ${op} ${fmtMinusHtml(ans)} です。`
        }
      ],
      finalAnswer: String(ans),
      finalRelation: op,
      finalInputMode: "number",
      exp: `① 移項して x ${op} ${cStr} ${movedHtml} → ② 計算して x ${op} ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.6 パターンB: ax + b op c (a > 0, 移項→正の数で割る)
  function makeLv6IneqPosAx(id, a, b, op, ans) {
    const rhs = a * ans;
    const c = rhs + b;
    const moved = -b;
    const bStr = fmtSignedTerm(b);
    const cStr = fmtMinusHtml(c);
    const movedHtml = fmtSignedTerm(moved);
    const eq = `${fmtCoeffX(a)} ${bStr} ${op} ${cStr}`;
    return {
      id, level: 6, isInequality: true,
      topic: "移項して正の数で割る（不等式）",
      ruleTag: `正の ${a} で割る → 向き ${op} のまま`,
      prompt: "移項して整理し、正の係数で割って1次不等式を解きましょう。",
      equation: eq,
      balance: null,
      steps: [
        {
          label: "STEP 1｜数字の項を移項する",
          instruction: `左辺の「${bStr}」を右辺へ移項して符号つきで書こう`,
          prefix: `${fmtCoeffX(a)} ${op} ${cStr} `,
          suffix: "",
          placeholder: moved >= 0 ? "例：+4" : "例：-4",
          answer: fmtSignedAns(moved),
          inputMode: "signed",
          hint: `「${bStr}」を移項すると「${fmtSignedAns(moved)}」になります。`
        },
        {
          label: "STEP 2｜右辺を計算する",
          instruction: `${cStr} ${movedHtml} を計算しよう`,
          prefix: `${fmtCoeffX(a)} ${op} `,
          suffix: "",
          placeholder: "右辺の値",
          answer: String(rhs),
          inputMode: "number",
          hint: `${cStr} ${movedHtml} ＝ ${fmtMinusHtml(rhs)} です。`
        },
        {
          label: "STEP 3｜正の係数で割って解く",
          instruction: `両辺を正の数 ${a} で割ろう（不等号は ${op} のまま！）`,
          prefix: `x ${op} `,
          suffix: "",
          placeholder: "境界の数",
          answer: String(ans),
          inputMode: "number",
          hint: `${fmtMinusHtml(rhs)} ÷ ${a} ＝ ${fmtMinusHtml(ans)} なので、x ${op} ${fmtMinusHtml(ans)} です。`
        }
      ],
      finalAnswer: String(ans),
      finalRelation: op,
      finalInputMode: "number",
      exp: `① ${fmtCoeffX(a)} ${op} ${cStr} ${movedHtml} → ② ${fmtCoeffX(a)} ${op} ${fmtMinusHtml(rhs)} → ③ 正の数 ${a} で割るので向きは変わらず x ${op} ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.6 パターンC: ax + b op c (a < 0, 負の数で割ると不等号逆転！)
  function makeLv6IneqNegAx(id, a, b, op, ans) {
    const rhs = a * ans;
    const c = rhs + b;
    const flipped = flipIneq(op);
    const hasB = b !== 0;
    const bStr = hasB ? ` ${fmtSignedTerm(b)}` : "";
    const cStr = fmtMinusHtml(c);
    const eq = `${fmtCoeffX(a)}${bStr} ${op} ${cStr}`;
    const steps = [];
    if (hasB) {
      steps.push({
        label: "STEP 1｜数字の項を移項して計算",
        instruction: `${fmtSignedTerm(b)} を右辺へ移項して右辺の値を求めよう`,
        prefix: `${fmtCoeffX(a)} ${op} `,
        suffix: "",
        placeholder: "右辺の値",
        answer: String(rhs),
        inputMode: "number",
        hint: `${cStr} ${fmtSignedTerm(-b)} ＝ ${fmtMinusHtml(rhs)} です。`
      });
    }
    const dirChoices = [
      `x ${flipped} □（向きが逆転する）`,
      `x ${op} □（向きはそのまま）`,
      `x ＝ □（等号になる）`,
      `x ${flipped === "＜" ? "≦" : flipped === "＞" ? "≧" : flipped === "≦" ? "＜" : "＞"} □（＝の有無が変わる）`
    ];
    steps.push({
      label: hasB ? "STEP 2｜負の数で割る（不等号の向き！）" : "STEP 1｜負の数で割る（不等号の向き！）",
      instruction: `${fmtCoeffX(a)} ${op} ${fmtMinusHtml(rhs)} の両辺を負の数 ${fmtMinusHtml(a)} で割ると、不等号の向きはどうなる？`,
      inputMode: "choice",
      choices: dirChoices,
      answer: dirChoices[0],
      hint: `負の数（${fmtMinusHtml(a)}）で割ると、不等号の向きが ${op} → ${flipped} に逆転します！`
    });
    steps.push({
      label: hasB ? "STEP 3｜境界の数を求める" : "STEP 2｜境界の数を求める",
      instruction: `${fmtMinusHtml(rhs)} ÷ (${fmtMinusHtml(a)}) を計算して x ${flipped} □ を完成させよう`,
      prefix: `x ${flipped} `,
      suffix: "",
      placeholder: "境界の数",
      answer: String(ans),
      inputMode: "number",
      hint: `${fmtMinusHtml(rhs)} ÷ (${fmtMinusHtml(a)}) ＝ ${fmtMinusHtml(ans)} なので、x ${flipped} ${fmtMinusHtml(ans)} です！`
    });
    return {
      id, level: 6, isInequality: true,
      topic: "負の数で割る（不等号の向き逆転！）",
      ruleTag: `負の ${fmtMinusHtml(a)} で割る → ${op} が ${flipped} に逆転`,
      prompt: "負の係数に注意して、1次不等式を1ステップずつ解きましょう。",
      equation: eq,
      balance: null,
      steps,
      finalAnswer: String(ans),
      finalRelation: flipped,
      finalInputMode: "number",
      exp: `${hasB ? `① 移項して ${fmtCoeffX(a)} ${op} ${fmtMinusHtml(rhs)} → ` : ""}両辺を負の数 ${fmtMinusHtml(a)} で割ると不等号の向きが逆転し、x ${flipped} ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.7 パターンA: 両辺に x がある不等式 ax + b op cx + d
  function makeLv7IneqBothX(id, a, b, op, c, ans) {
    const coeff = a - c;
    const rhs = coeff * ans;
    const d = rhs + b;
    const isNeg = coeff < 0;
    const finalOp = isNeg ? flipIneq(op) : op;
    const movedC = -c;
    const eq = `${fmtCoeffX(a)} ${fmtSignedTerm(b)} ${op} ${fmtCoeffX(c)} ${fmtSignedTerm(d)}`;
    const steps = [
      {
        label: "STEP 1｜x の項を左辺へ移項してまとめる",
        instruction: `${fmtCoeffX(c)} を左辺へ移項し、${fmtCoeffX(a)} ${movedC > 0 ? "＋ " + fmtCoeffX(movedC) : "− " + fmtCoeffX(Math.abs(movedC))} を「数字＋文字」で書こう`,
        prefix: "",
        suffix: ` ${op} ${fmtMinusHtml(d)} ${fmtSignedTerm(-b)}`,
        placeholder: "例：-2x",
        answer: fmtCoeffXAns(coeff),
        inputMode: "term",
        hint: `${a} − (${c}) ＝ ${fmtMinusHtml(coeff)} なので「${fmtCoeffXAns(coeff)}」です！`
      },
      {
        label: "STEP 2｜右辺を計算する",
        instruction: `${fmtMinusHtml(d)} ${fmtSignedTerm(-b)} を計算しよう`,
        prefix: `${fmtCoeffX(coeff)} ${op} `,
        suffix: "",
        placeholder: "右辺の値",
        answer: String(rhs),
        inputMode: "number",
        hint: `${fmtMinusHtml(d)} ${fmtSignedTerm(-b)} ＝ ${fmtMinusHtml(rhs)} です。`
      }
    ];
    if (isNeg) {
      const dirChoices = [
        `x ${finalOp} ${fmtMinusHtml(ans)}（向きが逆転）`,
        `x ${op} ${fmtMinusHtml(ans)}（向きそのまま）`,
        `x ${finalOp} ${fmtMinusHtml(-ans)}（符号ミス）`,
        `x ${op} ${fmtMinusHtml(-ans)}（向きも符号も逆）`
      ];
      steps.push({
        label: "STEP 3｜負の数で割って解を選ぶ（向き逆転！）",
        instruction: `${fmtCoeffX(coeff)} ${op} ${fmtMinusHtml(rhs)} の両辺を ${fmtMinusHtml(coeff)} で割った正しい解を選ぼう`,
        inputMode: "choice",
        choices: dirChoices,
        answer: dirChoices[0],
        hint: `負の数 ${fmtMinusHtml(coeff)} で割るので ${op} → ${finalOp} に逆転、${fmtMinusHtml(rhs)} ÷ (${fmtMinusHtml(coeff)}) ＝ ${fmtMinusHtml(ans)}！`
      });
    } else {
      steps.push({
        label: "STEP 3｜正の係数で割って解く",
        instruction: `両辺を正の ${coeff} で割って x ${finalOp} □ を求めよう`,
        prefix: `x ${finalOp} `,
        suffix: "",
        placeholder: "境界の数",
        answer: String(ans),
        inputMode: "number",
        hint: `${fmtMinusHtml(rhs)} ÷ ${coeff} ＝ ${fmtMinusHtml(ans)} です。`
      });
    }
    return {
      id, level: 7, isInequality: true,
      topic: isNeg ? "両辺に x（負の係数で向き逆転）" : "両辺に x がある不等式",
      ruleTag: isNeg ? `左辺が負 → ${op} が ${finalOp} に逆転` : "文字は左・数字は右へ移項",
      prompt: "両辺に x がある1次不等式を解きましょう。",
      equation: eq,
      balance: null,
      steps,
      finalAnswer: String(ans),
      finalRelation: finalOp,
      finalInputMode: "number",
      exp: `① ${fmtCoeffX(coeff)} ${op} ${fmtMinusHtml(rhs)} → ② 両辺を ${fmtMinusHtml(coeff)} で割って${isNeg ? "（負の数なので向き逆転！）" : ""} x ${finalOp} ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.7 パターンB: カッコのある不等式 a(x + b) op cx + d
  function makeLv7IneqParen(id, a, b, op, c, ans) {
    const ab = a * b;
    const coeff = a - c;
    const rhs = coeff * ans;
    const d = rhs + ab;
    const isNeg = coeff < 0;
    const finalOp = isNeg ? flipIneq(op) : op;
    const eq = `${a === -1 ? "−" : a}(x ${fmtSignedTerm(b)}) ${op} ${fmtCoeffX(c)} ${fmtSignedTerm(d)}`;
    const expandedAns = `${fmtCoeffXAns(a)}${fmtSignedAns(ab)}`;
    const steps = [
      {
        label: "STEP 1｜分配法則でカッコをはずす",
        instruction: `左辺を展開した文字式（例：3x-6）を書いてみよう`,
        prefix: "",
        suffix: ` ${op} ${fmtCoeffX(c)} ${fmtSignedTerm(d)}`,
        placeholder: "例：3x-6",
        answer: expandedAns,
        inputMode: "expr",
        hint: `${fmtMinusHtml(a)}×x ＝ ${fmtCoeffX(a)}、${fmtMinusHtml(a)}×(${fmtMinusHtml(b)}) ＝ ${fmtMinusHtml(ab)} なので「${expandedAns}」！`
      },
      {
        label: "STEP 2｜移項して右辺を整理する",
        instruction: `${fmtCoeffX(c)} を左へ、${fmtSignedTerm(ab)} を右へ移項した右辺を計算しよう`,
        prefix: `${fmtCoeffX(coeff)} ${op} `,
        suffix: "",
        placeholder: "右辺の値",
        answer: String(rhs),
        inputMode: "number",
        hint: `${fmtMinusHtml(d)} ${fmtSignedTerm(-ab)} ＝ ${fmtMinusHtml(rhs)} です。`
      },
      {
        label: isNeg ? "STEP 3｜負の数で割る（向き逆転！）" : "STEP 3｜係数で割って解く",
        instruction: `両辺を ${fmtMinusHtml(coeff)} で割って x ${finalOp} □ を求めよう`,
        prefix: `x ${finalOp} `,
        suffix: "",
        placeholder: "境界の数",
        answer: String(ans),
        inputMode: "number",
        hint: `${fmtMinusHtml(rhs)} ÷ (${fmtMinusHtml(coeff)}) ＝ ${fmtMinusHtml(ans)}${isNeg ? `（負の数で割るので ${op} → ${finalOp} に逆転！）` : ""}`
      }
    ];
    return {
      id, level: 7, isInequality: true,
      topic: "カッコのある不等式",
      ruleTag: isNeg ? `展開 → 負の数で向き逆転（${finalOp}）` : "分配法則で展開 → 移項",
      prompt: "まずカッコをはずしてから1次不等式を解きましょう。",
      equation: eq,
      balance: null,
      steps,
      finalAnswer: String(ans),
      finalRelation: finalOp,
      finalInputMode: "number",
      exp: `① 展開して ${fmtCoeffX(a)} ${fmtSignedTerm(ab)} ${op} ${fmtCoeffX(c)} ${fmtSignedTerm(d)} → ② ${fmtCoeffX(coeff)} ${op} ${fmtMinusHtml(rhs)} → ③ x ${finalOp} ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.1 パターンD: 文字の移項入門（ax = cx + d で a - c = 1 の超基礎）
  function makeLv1MoveX(id, a, c, d) {
    const movedC = -c;
    const eq = `${fmtCoeffX(a)} ＝ ${fmtCoeffX(c)} ${fmtSignedTerm(d)}`;
    const movedHtml = movedC > 0 ? `＋ ${fmtCoeffX(movedC)}` : `− ${fmtCoeffX(Math.abs(movedC))}`;
    return {
      id, level: 1,
      topic: "文字の移項（超きほん）",
      ruleTag: `${fmtCoeffX(c)} を左辺へ移項 → ${fmtSignedXAns(movedC)}`,
      prompt: "右辺の文字の項を左辺へ移項して解きましょう（文字 x も書いてみよう）。",
      equation: eq,
      balance: { left: fmtCoeffX(a), right: `${fmtCoeffX(c)} ${fmtSignedTerm(d)}` },
      steps: [
        {
          label: "STEP 1｜文字の項を左辺へ移項",
          instruction: `右辺の「${fmtCoeffX(c)}」を左辺へ移項したときの項を符号つきで書こう（例：-x / -2x）`,
          prefix: `${fmtCoeffX(a)} `,
          suffix: ` ＝ ${fmtMinusHtml(d)}`,
          placeholder: movedC < 0 ? "例：-x" : "例：+x",
          answer: fmtSignedXAns(movedC),
          inputMode: "signedTerm",
          hint: `「${fmtCoeffX(c)}」が ＝ をこえて左辺へ行くと、符号が逆の「${fmtSignedXAns(movedC)}」になります！`,
          balanceAfter: { left: `${fmtCoeffX(a)} ${movedHtml}`, right: fmtMinusHtml(d) }
        },
        {
          label: "STEP 2｜左辺をまとめる",
          instruction: `${fmtCoeffX(a)} ${movedHtml} を計算した文字（または数字＋文字）を書こう`,
          prefix: "",
          suffix: ` ＝ ${fmtMinusHtml(d)}`,
          placeholder: "例：x",
          answer: fmtCoeffXAns(a - c),
          inputMode: "term",
          hint: `${a} − (${c}) ＝ ${a - c} なので「${fmtCoeffXAns(a - c)}」になります！（1x の 1 は省略）`,
          balanceAfter: { left: fmtCoeffX(a - c), right: fmtMinusHtml(d) }
        }
      ],
      finalAnswer: String(d),
      finalInputMode: "number",
      exp: `① ${fmtCoeffX(c)} を左辺へ移項して ${fmtCoeffX(a)} ${movedHtml} ＝ ${fmtMinusHtml(d)} → ② 左辺をまとめて x ＝ ${fmtMinusHtml(d)} です。`
    };
  }

  // Lv.2 パターンB: ax = cx + d（文字項を左辺へ移項 → 数字＋文字にまとめる → 割る）
  function makeLv2MoveX(id, a, c, ans) {
    const coeff = a - c;
    const d = coeff * ans;
    const movedC = -c;
    const movedHtml = movedC > 0 ? `＋ ${fmtCoeffX(movedC)}` : `− ${fmtCoeffX(Math.abs(movedC))}`;
    const dStr = fmtMinusHtml(d);
    const rightExpr = d >= 0 ? `${fmtCoeffX(c)} ＋ ${d}` : `${fmtCoeffX(c)} − ${Math.abs(d)}`;
    const eq = `${fmtCoeffX(a)} ＝ ${rightExpr}`;
    return {
      id, level: 2,
      topic: "文字の項を移項して計算（ax ＝ cx ＋ d）",
      ruleTag: `${fmtCoeffX(c)} を左へ移項 → ${fmtCoeffX(coeff)} ＝ ${dStr}`,
      prompt: "右辺の文字の項を左辺へ移項し、数字＋文字にまとめて解きましょう。",
      equation: eq,
      balance: { left: fmtCoeffX(a), right: rightExpr },
      steps: [
        {
          label: "STEP 1｜文字の項を左辺へ移項",
          instruction: `右辺の「${fmtCoeffX(c)}」を左辺へ移項しよう（符号・数字・文字を続けて記入）`,
          prefix: `${fmtCoeffX(a)} `,
          suffix: ` ＝ ${dStr}`,
          placeholder: movedC < 0 ? "例：-2x" : "例：+2x",
          answer: fmtSignedXAns(movedC),
          inputMode: "signedTerm",
          hint: `「${fmtCoeffX(c)}」を左辺へ移項すると符号が逆の「${fmtSignedXAns(movedC)}」になります！`,
          balanceAfter: { left: `${fmtCoeffX(a)} ${movedHtml}`, right: dStr }
        },
        {
          label: "STEP 2｜左辺をまとめる",
          instruction: `${fmtCoeffX(a)} ${movedHtml} を計算して「数字＋文字」（例：3x）で書こう`,
          prefix: "",
          suffix: ` ＝ ${dStr}`,
          placeholder: "例：3x",
          answer: fmtCoeffXAns(coeff),
          inputMode: "term",
          hint: `${a} − (${c}) ＝ ${fmtMinusHtml(coeff)} なので「${fmtCoeffXAns(coeff)}」になります！`,
          balanceAfter: { left: fmtCoeffX(coeff), right: dStr }
        },
        {
          label: "STEP 3｜係数で割って解く",
          instruction: `両辺を ${fmtMinusHtml(coeff)} で割って x の値を求めよう`,
          prefix: "x ＝ ",
          suffix: "",
          placeholder: "x の値",
          answer: String(ans),
          inputMode: "number",
          hint: `${dStr} ÷ (${fmtMinusHtml(coeff)}) ＝ ${fmtMinusHtml(ans)} です！`,
          balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
        }
      ],
      finalAnswer: String(ans),
      finalInputMode: "number",
      exp: `① ${fmtCoeffX(a)} ${movedHtml} ＝ ${dStr} → ② ${fmtCoeffX(coeff)} ＝ ${dStr} → ③ 両辺を ${fmtMinusHtml(coeff)} で割って x ＝ ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.1 パターンA: x + b = c (b != 0)
  function makeLv1AddSub(id, b, c) {
    const moved = -b;
    const ans = c + moved;
    const bStr = b > 0 ? `＋ ${b}` : `− ${Math.abs(b)}`;
    const cStr = fmtMinusHtml(c);
    const movedHtml = fmtSignedTerm(moved);
    const eq = `x ${bStr} ＝ ${cStr}`;
    return {
      id, level: 1,
      topic: b > 0 ? "移項のきほん（x ＋ a ＝ b）" : "移項のきほん（x − a ＝ b）",
      ruleTag: b > 0 ? `＋${b} を右辺へ移項 → −${b}` : `−${Math.abs(b)} を右辺へ移項 → ＋${Math.abs(b)}`,
      prompt: "次の方程式を 1ステップずつ解きましょう。",
      equation: eq,
      balance: { left: `x ${bStr}`, right: cStr },
      steps: [
        {
          label: "STEP 1｜移項する",
          instruction: `左辺の「${bStr}」を右辺へ移項したときの項を符号つきで書こう`,
          prefix: `x ＝ ${cStr} `,
          suffix: "",
          placeholder: moved >= 0 ? "例：+5" : "例：-5",
          answer: fmtSignedAns(moved),
          inputMode: "signed",
          hint: `「${bStr}」が ＝ をこえて右辺へ移ると、符号が逆の「${fmtSignedAns(moved)}」になります！`,
          balanceAfter: { left: "x", right: `${cStr} ${movedHtml}` }
        },
        {
          label: "STEP 2｜右辺を計算して解く",
          instruction: `${cStr} ${movedHtml} を計算して x の値を求めよう`,
          prefix: "x ＝ ",
          suffix: "",
          placeholder: "答えを書く",
          answer: String(ans),
          inputMode: "number",
          hint: `${cStr} ${movedHtml} ＝ ${fmtMinusHtml(ans)} です。`,
          balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
        }
      ],
      finalAnswer: String(ans),
      finalInputMode: "number",
      exp: `① ${bStr} を右辺へ移項して x ＝ ${cStr} ${movedHtml} → ② 計算して x ＝ ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.1 パターンB: ax = b
  function makeLv1Mul(id, a, ans) {
    const b = a * ans;
    const eq = `${fmtCoeffX(a)} ＝ ${fmtMinusHtml(b)}`;
    return {
      id, level: 1,
      topic: a > 0 ? "係数で割る（ax ＝ b）" : "負の係数で割る（−ax ＝ b）",
      ruleTag: `両辺を ${fmtMinusHtml(a)} で割る`,
      prompt: "両辺を同じ数で割って x を求めましょう。",
      equation: eq,
      balance: { left: fmtCoeffX(a), right: fmtMinusHtml(b) },
      steps: [
        {
          label: "STEP 1｜両辺を係数で割る",
          instruction: `両辺を ${fmtMinusHtml(a)} で割って x の値を求めよう`,
          prefix: "x ＝ ",
          suffix: "",
          placeholder: "答えを書く",
          answer: String(ans),
          inputMode: "number",
          hint: `${fmtMinusHtml(b)} ÷ (${fmtMinusHtml(a)}) を計算しよう！${a < 0 ? "マイナスで割ると符号が変わるよ。" : ""}`,
          balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
        }
      ],
      finalAnswer: String(ans),
      finalInputMode: "number",
      exp: `両辺を ${fmtMinusHtml(a)} で割ると、x ＝ ${fmtMinusHtml(b)} ÷ (${fmtMinusHtml(a)}) ＝ ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.1 パターンC: x / a = b
  function makeLv1Div(id, a, b) {
    const ans = a * b;
    const eq = `[[x|${a}]] ＝ ${fmtMinusHtml(b)}`;
    return {
      id, level: 1,
      topic: "分母を払う（x / a ＝ b）",
      ruleTag: `両辺に ${a} を掛ける`,
      prompt: "両辺に同じ数を掛けて x を求めましょう。",
      equation: eq,
      balance: { left: `x / ${a}`, right: fmtMinusHtml(b) },
      steps: [
        {
          label: "STEP 1｜両辺に同じ数を掛ける",
          instruction: `分母の ${a} を消すために、両辺に ${a} を掛けて x を求めよう`,
          prefix: "x ＝ ",
          suffix: "",
          placeholder: "答えを書く",
          answer: String(ans),
          inputMode: "number",
          hint: `${fmtMinusHtml(b)} × ${a} を計算しよう！`,
          balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
        }
      ],
      finalAnswer: String(ans),
      finalInputMode: "number",
      exp: `両辺に ${a} を掛けると、x ＝ ${fmtMinusHtml(b)} × ${a} ＝ ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.2: ax + b = c (3ステップ：移項 → 右辺計算 → 係数で割る)
  function makeLv2(id, a, b, ans) {
    const c = a * ans + b;
    const moved = -b;
    const rhs = c + moved; // = a * ans
    const bStr = fmtSignedTerm(b);
    const cStr = fmtMinusHtml(c);
    const movedHtml = fmtSignedTerm(moved);
    const lhsX = fmtCoeffX(a);
    const eq = `${lhsX} ${bStr} ＝ ${cStr}`;
    return {
      id, level: 2,
      topic: a < 0 ? "移項して計算（負の係数）" : (ans === 0 ? "移項して計算（解が 0）" : "移項して計算（ax ＋ b ＝ c）"),
      ruleTag: `${bStr} を移項 → ${fmtMinusHtml(a)} で割る`,
      prompt: "①移項 → ②計算 → ③係数で割る の順に解きましょう。",
      equation: eq,
      balance: { left: `${lhsX} ${bStr}`, right: cStr },
      steps: [
        {
          label: "STEP 1｜移項する",
          instruction: `左辺の「${bStr}」を右辺へ移項しよう（符号つきで記入）`,
          prefix: `${lhsX} ＝ ${cStr} `,
          suffix: "",
          placeholder: moved >= 0 ? "例：+4" : "例：-4",
          answer: fmtSignedAns(moved),
          inputMode: "signed",
          hint: `「${bStr}」を右辺へ移項すると、符号が反転して「${fmtSignedAns(moved)}」になります！`,
          balanceAfter: { left: lhsX, right: `${cStr} ${movedHtml}` }
        },
        {
          label: "STEP 2｜右辺を計算する",
          instruction: `右辺 ${cStr} ${movedHtml} を計算して整理しよう`,
          prefix: `${lhsX} ＝ `,
          suffix: "",
          placeholder: "右辺の値",
          answer: String(rhs),
          inputMode: "number",
          hint: `${cStr} ${movedHtml} ＝ ${fmtMinusHtml(rhs)} です。`,
          balanceAfter: { left: lhsX, right: fmtMinusHtml(rhs) }
        },
        {
          label: "STEP 3｜係数で割って解く",
          instruction: `両辺を ${fmtMinusHtml(a)} で割って x の値を求めよう`,
          prefix: "x ＝ ",
          suffix: "",
          placeholder: "x の値",
          answer: String(ans),
          inputMode: "number",
          hint: `${fmtMinusHtml(rhs)} ÷ (${fmtMinusHtml(a)}) ＝ ${fmtMinusHtml(ans)} です！`,
          balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
        }
      ],
      finalAnswer: String(ans),
      finalInputMode: "number",
      exp: `① ${lhsX} ＝ ${cStr} ${movedHtml} → ② ${lhsX} ＝ ${fmtMinusHtml(rhs)} → ③ 両辺を ${fmtMinusHtml(a)} で割って x ＝ ${fmtMinusHtml(ans)} です。`
    };
  }

  // Lv.3: ax + b = cx + d (数字＋文字・文字移項・数字をバランスよく出題)
  function makeLv3(id, a, b, c, ans, askMoveTerm) {
    const d = (a - c) * ans + b;
    const coeff = a - c;
    const rhs = d - b; // = coeff * ans
    const leftExpr = b === 0 ? fmtCoeffX(a) : `${fmtCoeffX(a)} ${fmtSignedTerm(b)}`;
    const rightExpr = d === 0 ? fmtCoeffX(c) : `${fmtCoeffX(c)} ${fmtSignedTerm(d)}`;
    const eq = `${leftExpr} ＝ ${rightExpr}`;
    const moveC = -c;
    const moveB = -b;
    const moveCStr = moveC >= 0 ? `＋ ${fmtCoeffX(moveC)}` : `− ${fmtCoeffX(Math.abs(moveC))}`;
    const moveBStr = b === 0 ? "" : ` ${fmtSignedTerm(moveB)}`;

    const steps = askMoveTerm
      ? [
          {
            label: "STEP 1｜x の項を左辺へ移項",
            instruction: `右辺の「${fmtCoeffX(c)}」を左辺へ移項した項を書こう（符号・数字・文字）`,
            prefix: `${fmtCoeffX(a)} `,
            suffix: ` ＝ ${fmtMinusHtml(d)}${moveBStr}`,
            placeholder: moveC < 0 ? "例：-2x" : "例：+2x",
            answer: fmtSignedXAns(moveC),
            inputMode: "signedTerm",
            hint: `「${fmtCoeffX(c)}」が左辺へ移項すると「${fmtSignedXAns(moveC)}」になります！`,
            balanceAfter: { left: `${fmtCoeffX(a)} ${moveCStr}`, right: `${fmtMinusHtml(d)}${moveBStr}` }
          },
          {
            label: "STEP 2｜左辺をまとめる（数字＋文字）",
            instruction: `${fmtCoeffX(a)} ${moveCStr} をまとめた形（例：3x や -x）を書こう`,
            prefix: "",
            suffix: ` ＝ ${fmtMinusHtml(rhs)}`,
            placeholder: "例：3x / -x",
            answer: fmtCoeffXAns(coeff),
            inputMode: "term",
            hint: `${a} − (${c}) ＝ ${fmtMinusHtml(coeff)} なので「${fmtCoeffXAns(coeff)}」になります！`,
            balanceAfter: { left: fmtCoeffX(coeff), right: fmtMinusHtml(rhs) }
          }
        ]
      : [
          {
            label: "STEP 1｜x の項を左辺にまとめる",
            instruction: `右辺の「${fmtCoeffX(c)}」を左辺へ移項し、${fmtCoeffX(a)} ${moveCStr} をまとめた「数字＋文字」（例：3x / x / -x）を書こう`,
            prefix: "",
            suffix: ` ＝ ${fmtMinusHtml(d)}${moveBStr}`,
            placeholder: "例：3x / x",
            answer: fmtCoeffXAns(coeff),
            inputMode: "term",
            hint: `${a} − (${c}) ＝ ${fmtMinusHtml(coeff)} なので、左辺は「${fmtCoeffXAns(coeff)}」になります！`,
            balanceAfter: { left: fmtCoeffX(coeff), right: `${fmtMinusHtml(d)}${moveBStr}` }
          },
          {
            label: "STEP 2｜数字の項を右辺にまとめる",
            instruction: b === 0
              ? `右辺の数字 ${fmtMinusHtml(d)} をそのまま確認して書こう`
              : `左辺の「${fmtSignedTerm(b)}」を右辺へ移項して ${fmtMinusHtml(d)}${moveBStr} を計算しよう`,
            prefix: `${fmtCoeffX(coeff)} ＝ `,
            suffix: "",
            placeholder: "右辺の値",
            answer: String(rhs),
            inputMode: "number",
            hint: b === 0 ? `右辺は ${fmtMinusHtml(rhs)} です。` : `${fmtMinusHtml(d)}${moveBStr} ＝ ${fmtMinusHtml(rhs)} です！`,
            balanceAfter: { left: fmtCoeffX(coeff), right: fmtMinusHtml(rhs) }
          }
        ];

    if (coeff !== 1) {
      steps.push({
        label: "STEP 3｜係数で割って解く",
        instruction: coeff === -1
          ? "両辺に −1 を掛けて（符号を反転して）x を求めよう"
          : `両辺を ${fmtMinusHtml(coeff)} で割って x の値を求めよう`,
        prefix: "x ＝ ",
        suffix: "",
        placeholder: "x の値",
        answer: String(ans),
        inputMode: "number",
        hint: `${fmtMinusHtml(rhs)} ÷ (${fmtMinusHtml(coeff)}) ＝ ${fmtMinusHtml(ans)} です！`,
        balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
      });
    } else if (askMoveTerm) {
      // coeff === 1 で STEP 2 が x = rhs の場合はさらに答え x = ans の確認ステップは不要（すでに x = rhs 完成）
      // ただし最終ステップの answer チェックのため、右辺の値を入力させる STEP 3 を追加して統一！
      steps.push({
        label: "STEP 3｜x の値を確認する",
        instruction: `右辺 ${fmtMinusHtml(d)}${moveBStr} の計算結果（x の値）を書こう`,
        prefix: "x ＝ ",
        suffix: "",
        placeholder: "x の値",
        answer: String(ans),
        inputMode: "number",
        hint: `${fmtMinusHtml(d)}${moveBStr} ＝ ${fmtMinusHtml(ans)} です！`,
        balanceAfter: { left: "x", right: fmtMinusHtml(ans) }
      });
    }

    return {
      id, level: 3,
      topic: coeff < 0 ? "両辺に x（係数が負）" : "両辺に x（文字は左・数字は右）",
      ruleTag: `${fmtCoeffX(c)} は左へ、${b === 0 ? "数字は右へ" : fmtSignedTerm(b) + " は右へ"}`,
      prompt: "文字の項を左辺、数字の項を右辺へ移項して解きましょう。",
      equation: eq,
      balance: { left: leftExpr, right: rightExpr },
      steps,
      finalAnswer: String(ans),
      finalInputMode: "number",
      exp: `移項すると ${fmtCoeffX(a)} ${moveCStr} ＝ ${fmtMinusHtml(d)}${moveBStr} → ${fmtCoeffX(coeff)} ＝ ${fmtMinusHtml(rhs)}${coeff !== 1 ? ` → x ＝ ${fmtMinusHtml(ans)}` : ""} です。`
    };
  }

  // ===== 全120問リスト =====
  const Q = [
    // ==================== Level 1 (20問)：等式の性質（超きほん） ====================
    makeLv1AddSub("eq1_01", 5, 12),    // x + 5 = 12 -> 7
    makeLv1AddSub("eq1_02", 8, 15),    // x + 8 = 15 -> 7
    makeLv1AddSub("eq1_03", 9, 4),     // x + 9 = 4 -> -5
    makeLv1AddSub("eq1_04", 12, 5),    // x + 12 = 5 -> -7
    makeLv1AddSub("eq1_05", 6, -4),    // x + 6 = -4 -> -10
    makeLv1AddSub("eq1_06", 7, 7),     // x + 7 = 7 -> 0
    makeLv1AddSub("eq1_07", -4, 9),    // x - 4 = 9 -> 13
    makeLv1AddSub("eq1_08", -7, 11),   // x - 7 = 11 -> 18
    makeLv1AddSub("eq1_09", -6, -2),   // x - 6 = -2 -> 4
    makeLv1AddSub("eq1_10", -5, -12),  // x - 5 = -12 -> -7
    makeLv1MoveX("eq1_11", 2, 1, 6),   // 2x = x + 6 -> 6 (文字 -x, x を書く!)
    makeLv1MoveX("eq1_12", 3, 2, -5),  // 3x = 2x - 5 -> -5 (数字+文字 -2x, 文字 x を書く!)
    makeLv1Mul("eq1_13", 3, 6),        // 3x = 18 -> 6
    makeLv1Mul("eq1_14", 5, 7),        // 5x = 35 -> 7
    makeLv1Mul("eq1_15", 4, -5),       // 4x = -20 -> -5
    makeLv1Mul("eq1_16", -3, -8),      // -3x = 24 -> -8
    makeLv1Div("eq1_17", 3, 5),        // x/3 = 5 -> 15
    makeLv1Div("eq1_18", 4, 6),        // x/4 = 6 -> 24
    makeLv1Div("eq1_19", 5, -3),       // x/5 = -3 -> -15
    makeLv1Div("eq1_20", 2, -9),       // x/2 = -9 -> -18

    // ==================== Level 2 (20問)：移項して計算（ax + b = c） ====================
    makeLv2("eq2_01", 3, -4, 5),       // 3x - 4 = 11 -> 5
    makeLv2("eq2_02", 2, 5, 4),        // 2x + 5 = 13 -> 4
    makeLv2("eq2_03", 4, -7, 6),       // 4x - 7 = 17 -> 6
    makeLv2("eq2_04", 5, 3, 5),        // 5x + 3 = 28 -> 5
    makeLv2("eq2_05", 3, 8, -2),       // 3x + 8 = 2 -> -2
    makeLv2("eq2_06", 2, -9, -1),      // 2x - 9 = -11 -> -1
    makeLv2("eq2_07", 6, -5, 4),       // 6x - 5 = 19 -> 4
    makeLv2("eq2_08", 4, 9, -2),       // 4x + 9 = 1 -> -2
    makeLv2("eq2_09", 7, -6, 3),       // 7x - 6 = 15 -> 3
    makeLv2("eq2_10", 5, -12, 6),      // 5x - 12 = 18 -> 6
    makeLv2("eq2_11", 3, 14, -4),      // 3x + 14 = 2 -> -4
    makeLv2("eq2_12", 8, -3, 3),       // 8x - 3 = 21 -> 3
    makeLv2("eq2_13", -2, 5, -4),      // -2x + 5 = 13 -> -4
    makeLv2("eq2_14", -3, 7, 4),       // -3x + 7 = -5 -> 4
    makeLv2MoveX("eq2_15", 5, 2, 4),   // 5x = 2x + 12 -> 4 (-2x, 3x を書く!)
    makeLv2MoveX("eq2_16", 4, 1, 6),   // 4x = x + 18 -> 6 (-x, 3x を書く!)
    makeLv2MoveX("eq2_17", 2, 5, -3),  // 2x = 5x + 9 -> -3 (-5x, -3x を書く!)
    makeLv2MoveX("eq2_18", 3, -2, 4),  // 3x = -2x + 20 -> 4 (+2x, 5x を書く!)
    makeLv2("eq2_19", 6, 7, -3),       // 6x + 7 = -11 -> -3
    makeLv2("eq2_20", -3, -4, 6),      // -3x - 4 = -22 -> 6

    // ==================== Level 3 (20問)：両辺に x がある方程式 ====================
    makeLv3("eq3_01", 5, -8, 2, 5, false),   // 5x - 8 = 2x + 7 -> 5 (3x)
    makeLv3("eq3_02", 4, 3, 2, 4, true),     // 4x + 3 = 2x + 11 -> 4 (-2x, 2x)
    makeLv3("eq3_03", 6, -5, 3, 6, false),   // 6x - 5 = 3x + 13 -> 6 (3x)
    makeLv3("eq3_04", 7, 2, 4, -3, true),    // 7x + 2 = 4x - 7 -> -3 (-4x, 3x)
    makeLv3("eq3_05", 3, 11, 5, -4, false),  // 3x + 11 = 5x + 19 -> -4 (-2x)
    makeLv3("eq3_06", 2, -7, 5, -2, true),   // 2x - 7 = 5x - 1 -> -2 (-5x, -3x)
    makeLv3("eq3_07", 8, -4, 3, 3, false),   // 8x - 4 = 3x + 11 -> 3 (5x)
    makeLv3("eq3_08", 5, 9, 2, -5, true),    // 5x + 9 = 2x - 6 -> -5 (-2x, 3x)
    makeLv3("eq3_09", 4, -1, 7, 3, false),   // 4x - 1 = 7x - 10 -> 3 (-3x)
    makeLv3("eq3_10", 3, -6, -2, 4, true),   // 3x - 6 = -2x + 14 -> 4 (+2x, 5x)
    makeLv3("eq3_11", 2, 8, -3, -2, false),  // 2x + 8 = -3x - 2 -> -2 (5x)
    makeLv3("eq3_12", 5, -10, -1, 3, true),  // 5x - 10 = -x + 8 -> 3 (+x, 6x)
    makeLv3("eq3_13", 4, 5, 5, -6, false),   // 4x + 5 = 5x + 11 -> -6 (-x)
    makeLv3("eq3_14", 3, -9, 4, -2, true),   // 3x - 9 = 4x - 7 -> -2 (-4x, -x)
    makeLv3("eq3_15", 6, 4, 5, 7, false),    // 6x + 4 = 5x + 11 -> 7 (x)
    makeLv3("eq3_16", 9, -12, 4, 4, true),   // 9x - 12 = 4x + 8 -> 4 (-4x, 5x)
    makeLv3("eq3_17", -2, 13, 3, 2, false),  // -2x + 13 = 3x + 3 -> 2 (-5x)
    makeLv3("eq3_18", -4, 7, -1, -3, true),  // -4x + 7 = -x + 16 -> -3 (+x, -3x)
    makeLv3("eq3_19", 5, -3, 2, 0, false),   // 5x - 3 = 2x - 3 -> 0 (3x)
    makeLv3("eq3_20", 7, 15, 2, -4, true),   // 7x + 15 = 2x - 5 -> -4 (-2x, 5x)

    // ==================== Level 4 (20問)：カッコのある方程式 ====================
    {
      id: "eq4_01", level: 4, topic: "分配法則でカッコをはずす", ruleTag: "a(x − b) ＝ ax − ab",
      prompt: "まずカッコをはずしてから移項して解きましょう。",
      equation: "4(x − 2) ＝ 2x ＋ 6",
      balance: { left: "4(x − 2)", right: "2x ＋ 6" },
      steps: [
        { label: "STEP 1｜カッコをはずす（文字式で記入）", instruction: "4(x − 2) を分配法則で展開した式（例：4x-8）を書こう", prefix: "", suffix: " ＝ 2x ＋ 6", placeholder: "例：4x-8", answer: "4x-8", inputMode: "expr", hint: "4 × x ＝ 4x、4 × (−2) ＝ −8 なので 4x−8 です！", balanceAfter: { left: "4x − 8", right: "2x ＋ 6" } },
        { label: "STEP 2｜移項して左辺をまとめる", instruction: "2x を左辺へ移項してまとめた項（数字＋文字）を書こう", prefix: "", suffix: " ＝ 14", placeholder: "例：2x", answer: "2x", inputMode: "term", hint: "4x − 2x ＝ 2x です！", balanceAfter: { left: "2x", right: "14" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "7", inputMode: "number", hint: "14 ÷ 2 ＝ 7 です。", balanceAfter: { left: "x", right: "7" } }
      ],
      finalAnswer: "7", finalInputMode: "number",
      exp: "4x − 8 ＝ 2x ＋ 6 → 2x ＝ 14 → x ＝ 7 です。"
    },
    {
      id: "eq4_02", level: 4, topic: "分配法則でカッコをはずす", ruleTag: "a(x ＋ b) ＝ ax ＋ ab",
      prompt: "まずカッコをはずしてから移項して解きましょう。",
      equation: "3(x ＋ 4) ＝ x ＋ 20",
      balance: { left: "3(x ＋ 4)", right: "x ＋ 20" },
      steps: [
        { label: "STEP 1｜カッコをはずす（文字式で記入）", instruction: "3(x ＋ 4) を分配法則で展開した式（例：3x+12）を書こう", prefix: "", suffix: " ＝ x ＋ 20", placeholder: "例：3x+12", answer: "3x+12", inputMode: "expr", hint: "3 × x ＝ 3x、3 × 4 ＝ ＋12 なので 3x＋12 です！", balanceAfter: { left: "3x ＋ 12", right: "x ＋ 20" } },
        { label: "STEP 2｜移項して整理する", instruction: "x を左辺へ、＋12 を右辺へ移項して右辺を計算しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "8", inputMode: "number", hint: "20 − 12 ＝ 8 です。", balanceAfter: { left: "2x", right: "8" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "4", inputMode: "number", hint: "8 ÷ 2 ＝ 4 です。", balanceAfter: { left: "x", right: "4" } }
      ],
      finalAnswer: "4", finalInputMode: "number",
      exp: "3x ＋ 12 ＝ x ＋ 20 → 2x ＝ 8 → x ＝ 4 です。"
    },
    {
      id: "eq4_03", level: 4, topic: "分配法則（係数つきx）", ruleTag: "a(bx − c)",
      prompt: "カッコをはずしてから移項して解きましょう。",
      equation: "2(3x − 5) ＝ 4x − 2",
      balance: { left: "2(3x − 5)", right: "4x − 2" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "2(3x − 5) を展開しよう（定数項を符号つきで記入）", prefix: "6x ", suffix: " ＝ 4x − 2", placeholder: "例：-10", answer: "-10", inputMode: "signed", hint: "2 × (−5) ＝ −10 です！", balanceAfter: { left: "6x − 10", right: "4x − 2" } },
        { label: "STEP 2｜移項して整理する", instruction: "4x を左へ、−10 を右へ移項して右辺を計算しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "8", inputMode: "number", hint: "−2 ＋ 10 ＝ 8 です！", balanceAfter: { left: "2x", right: "8" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "4", inputMode: "number", hint: "8 ÷ 2 ＝ 4 です。", balanceAfter: { left: "x", right: "4" } }
      ],
      finalAnswer: "4", finalInputMode: "number",
      exp: "6x − 10 ＝ 4x − 2 → 2x ＝ 8 → x ＝ 4 です。"
    },
    {
      id: "eq4_04", level: 4, topic: "右辺にカッコがある方程式", ruleTag: "右辺も分配法則",
      prompt: "右辺のカッコをはずしてから移項して解きましょう。",
      equation: "5x − 3 ＝ 3(x ＋ 3)",
      balance: { left: "5x − 3", right: "3(x ＋ 3)" },
      steps: [
        { label: "STEP 1｜右辺のカッコをはずす", instruction: "3(x ＋ 3) を展開しよう（定数項を符号つきで記入）", prefix: "5x − 3 ＝ 3x ", suffix: "", placeholder: "例：+9", answer: "+9", inputMode: "signed", hint: "3 × 3 ＝ ＋9 です！", balanceAfter: { left: "5x − 3", right: "3x ＋ 9" } },
        { label: "STEP 2｜移項して整理する", instruction: "3x を左へ、−3 を右へ移項して右辺を計算しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "12", inputMode: "number", hint: "9 ＋ 3 ＝ 12 です。", balanceAfter: { left: "2x", right: "12" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "6", inputMode: "number", hint: "12 ÷ 2 ＝ 6 です。", balanceAfter: { left: "x", right: "6" } }
      ],
      finalAnswer: "6", finalInputMode: "number",
      exp: "5x − 3 ＝ 3x ＋ 9 → 2x ＝ 12 → x ＝ 6 です。"
    },
    {
      id: "eq4_05", level: 4, topic: "分配法則（負の解）", ruleTag: "展開 → 移項",
      prompt: "カッコをはずして解きましょう。",
      equation: "5(x ＋ 2) ＝ 2x − 5",
      balance: { left: "5(x ＋ 2)", right: "2x − 5" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "5(x ＋ 2) を展開しよう", prefix: "5x ", suffix: " ＝ 2x − 5", placeholder: "例：+10", answer: "+10", inputMode: "signed", hint: "5 × 2 ＝ ＋10 です。", balanceAfter: { left: "5x ＋ 10", right: "2x − 5" } },
        { label: "STEP 2｜移項して整理する", instruction: "2x を左へ、＋10 を右へ移項して右辺を計算しよう", prefix: "3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-15", inputMode: "number", hint: "−5 − 10 ＝ −15 です！", balanceAfter: { left: "3x", right: "−15" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-5", inputMode: "number", hint: "−15 ÷ 3 ＝ −5 です。", balanceAfter: { left: "x", right: "−5" } }
      ],
      finalAnswer: "-5", finalInputMode: "number",
      exp: "5x ＋ 10 ＝ 2x − 5 → 3x ＝ −15 → x ＝ −5 です。"
    },
    {
      id: "eq4_06", level: 4, topic: "分配法則（右辺にカッコ・負の解）", ruleTag: "展開 → 移項",
      prompt: "右辺のカッコをはずして解きましょう。",
      equation: "x ＋ 1 ＝ 4(x ＋ 4)",
      balance: { left: "x ＋ 1", right: "4(x ＋ 4)" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "4(x ＋ 4) を展開しよう", prefix: "x ＋ 1 ＝ 4x ", suffix: "", placeholder: "例：+16", answer: "+16", inputMode: "signed", hint: "4 × 4 ＝ ＋16 です。", balanceAfter: { left: "x ＋ 1", right: "4x ＋ 16" } },
        { label: "STEP 2｜移項して整理する", instruction: "4x を左へ、＋1 を右へ移項して右辺を計算しよう", prefix: "−3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "15", inputMode: "number", hint: "16 − 1 ＝ 15 です。", balanceAfter: { left: "−3x", right: "15" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-5", inputMode: "number", hint: "15 ÷ (−3) ＝ −5 です。", balanceAfter: { left: "x", right: "−5" } }
      ],
      finalAnswer: "-5", finalInputMode: "number",
      exp: "x ＋ 1 ＝ 4x ＋ 16 → −3x ＝ 15 → x ＝ −5 です。"
    },
    {
      id: "eq4_07", level: 4, topic: "カッコ＋定数の方程式", ruleTag: "展開して同類項まとめ",
      prompt: "カッコをはずして同類項をまとめてから解きましょう。",
      equation: "3(2x − 1) ＋ 5 ＝ 2x ＋ 10",
      balance: { left: "3(2x − 1) ＋ 5", right: "2x ＋ 10" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "3(2x − 1) を展開しよう（後ろの項を符号つきで記入）", prefix: "6x ", suffix: " ＋ 5 ＝ 2x ＋ 10", placeholder: "例：-3", answer: "-3", inputMode: "signed", hint: "3 × (−1) ＝ −3 です。", balanceAfter: { left: "6x ＋ 2", right: "2x ＋ 10" } },
        { label: "STEP 2｜移項して整理する", instruction: "左辺は 6x ＋ 2。移項して 4x ＝ □ の右辺を計算しよう", prefix: "4x ＝ ", suffix: "", placeholder: "右辺の値", answer: "8", inputMode: "number", hint: "10 − 2 ＝ 8 です。", balanceAfter: { left: "4x", right: "8" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 4 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "2", inputMode: "number", hint: "8 ÷ 4 ＝ 2 です。", balanceAfter: { left: "x", right: "2" } }
      ],
      finalAnswer: "2", finalInputMode: "number",
      exp: "6x − 3 ＋ 5 ＝ 2x ＋ 10 → 6x ＋ 2 ＝ 2x ＋ 10 → 4x ＝ 8 → x ＝ 2 です。"
    },
    {
      id: "eq4_08", level: 4, topic: "カッコの前が負の数①", ruleTag: "−a(x − b) ＝ −ax ＋ ab",
      prompt: "カッコの前のマイナスに気をつけて展開しましょう。",
      equation: "−2(x − 5) ＝ x ＋ 1",
      balance: { left: "−2(x − 5)", right: "x ＋ 1" },
      steps: [
        { label: "STEP 1｜カッコをはずす（文字式で記入）", instruction: "−2(x − 5) を展開した式（例：-2x+10）を書こう", prefix: "", suffix: " ＝ x ＋ 1", placeholder: "例：-2x+10", answer: "-2x+10", inputMode: "expr", hint: "(−2)×x ＝ −2x、(−2)×(−5) ＝ ＋10 になります！", balanceAfter: { left: "−2x ＋ 10", right: "x ＋ 1" } },
        { label: "STEP 2｜移項して左辺をまとめる", instruction: "右辺の x を左辺へ移項してまとめた項（数字＋文字）を書こう", prefix: "", suffix: " ＝ −9", placeholder: "例：-3x", answer: "-3x", inputMode: "term", hint: "−2x − x ＝ −3x です。", balanceAfter: { left: "−3x", right: "−9" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "(−9) ÷ (−3) ＝ 3 です！", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "−2x ＋ 10 ＝ x ＋ 1 → −3x ＝ −9 → x ＝ 3 です。"
    },
    {
      id: "eq4_09", level: 4, topic: "カッコの前にマイナス符号（超頻出！）", ruleTag: "−(a − b) ＝ −a ＋ b",
      prompt: "カッコの前の「−」は、カッコ内の両方の符号を反転させます。",
      equation: "7 − (3x − 5) ＝ x",
      balance: { left: "7 − (3x − 5)", right: "x" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "−(3x − 5) のカッコをはずそう（後ろの項を符号つきで記入）", prefix: "7 − 3x ", suffix: " ＝ x", placeholder: "例：+5", answer: "+5", inputMode: "signed", hint: "−(−5) ＝ ＋5 に反転します！", balanceAfter: { left: "12 − 3x", right: "x" } },
        { label: "STEP 2｜移項して整理する", instruction: "左辺は 12 − 3x。x を左へ、12 を右へ移項しよう", prefix: "−4x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-12", inputMode: "number", hint: "−3x − x ＝ −12 → −4x ＝ −12 です。", balanceAfter: { left: "−4x", right: "−12" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −4 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "(−12) ÷ (−4) ＝ 3 です！", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "7 − 3x ＋ 5 ＝ x → 12 − 3x ＝ x → −4x ＝ −12 → x ＝ 3 です。"
    },
    {
      id: "eq4_10", level: 4, topic: "カッコの前にマイナス符号②", ruleTag: "−(a ＋ b) ＝ −a − b",
      prompt: "符号反転に注意して解きましょう。",
      equation: "10 − (x ＋ 4) ＝ 2x − 6",
      balance: { left: "10 − (x ＋ 4)", right: "2x − 6" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "−(x ＋ 4) のカッコをはずそう（定数項を符号つきで記入）", prefix: "10 − x ", suffix: " ＝ 2x − 6", placeholder: "例：-4", answer: "-4", inputMode: "signed", hint: "−(＋4) ＝ −4 になります！", balanceAfter: { left: "6 − x", right: "2x − 6" } },
        { label: "STEP 2｜移項して整理する", instruction: "左辺は 6 − x。2x を左へ、6 を右へ移項しよう", prefix: "−3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-12", inputMode: "number", hint: "−6 − 6 ＝ −12 です。", balanceAfter: { left: "−3x", right: "−12" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "4", inputMode: "number", hint: "(−12) ÷ (−3) ＝ 4 です。", balanceAfter: { left: "x", right: "4" } }
      ],
      finalAnswer: "4", finalInputMode: "number",
      exp: "10 − x − 4 ＝ 2x − 6 → 6 − x ＝ 2x − 6 → −3x ＝ −12 → x ＝ 4 です。"
    },
    {
      id: "eq4_11", level: 4, topic: "ひき算＋分配法則①", ruleTag: "−3(x − 2) ＝ −3x ＋ 6",
      prompt: "「−3」をカッコ内の両方にかけて展開しましょう。",
      equation: "5x − 3(x − 2) ＝ 14",
      balance: { left: "5x − 3(x − 2)", right: "14" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "−3(x − 2) を展開しよう（後ろの項を符号つきで記入）", prefix: "5x − 3x ", suffix: " ＝ 14", placeholder: "例：+6", answer: "+6", inputMode: "signed", hint: "(−3) × (−2) ＝ ＋6 に注意！", balanceAfter: { left: "2x ＋ 6", right: "14" } },
        { label: "STEP 2｜整理して移項する", instruction: "2x ＋ 6 ＝ 14 から ＋6 を移項して右辺を計算しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "8", inputMode: "number", hint: "14 − 6 ＝ 8 です。", balanceAfter: { left: "2x", right: "8" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "4", inputMode: "number", hint: "8 ÷ 2 ＝ 4 です。", balanceAfter: { left: "x", right: "4" } }
      ],
      finalAnswer: "4", finalInputMode: "number",
      exp: "5x − 3x ＋ 6 ＝ 14 → 2x ＝ 8 → x ＝ 4 です。"
    },
    {
      id: "eq4_12", level: 4, topic: "ひき算＋分配法則②", ruleTag: "−2(2x − 3) ＝ −4x ＋ 6",
      prompt: "符号に気をつけて展開しましょう。",
      equation: "7x − 2(2x − 3) ＝ 0",
      balance: { left: "7x − 2(2x − 3)", right: "0" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "−2(2x − 3) を展開しよう（定数項を符号つきで記入）", prefix: "7x − 4x ", suffix: " ＝ 0", placeholder: "例：+6", answer: "+6", inputMode: "signed", hint: "(−2) × (−3) ＝ ＋6 です！", balanceAfter: { left: "3x ＋ 6", right: "0" } },
        { label: "STEP 2｜移項して整理する", instruction: "3x ＋ 6 ＝ 0 から ＋6 を右辺へ移項しよう", prefix: "3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-6", inputMode: "number", hint: "0 − 6 ＝ −6 です。", balanceAfter: { left: "3x", right: "−6" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-2", inputMode: "number", hint: "(−6) ÷ 3 ＝ −2 です。", balanceAfter: { left: "x", right: "−2" } }
      ],
      finalAnswer: "-2", finalInputMode: "number",
      exp: "7x − 4x ＋ 6 ＝ 0 → 3x ＝ −6 → x ＝ −2 です。"
    },
    {
      id: "eq4_13", level: 4, topic: "ひき算＋分配法則③", ruleTag: "−4(x ＋ 1) ＝ −4x − 4",
      prompt: "カッコをはずして解きましょう。",
      equation: "x − 4(x ＋ 1) ＝ 8",
      balance: { left: "x − 4(x ＋ 1)", right: "8" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "−4(x ＋ 1) を展開しよう（定数項を符号つきで記入）", prefix: "x − 4x ", suffix: " ＝ 8", placeholder: "例：-4", answer: "-4", inputMode: "signed", hint: "(−4) × 1 ＝ −4 です。", balanceAfter: { left: "−3x − 4", right: "8" } },
        { label: "STEP 2｜移項して整理する", instruction: "−3x − 4 ＝ 8 から −4 を右辺へ移項しよう", prefix: "−3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "12", inputMode: "number", hint: "8 ＋ 4 ＝ 12 です。", balanceAfter: { left: "−3x", right: "12" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-4", inputMode: "number", hint: "12 ÷ (−3) ＝ −4 です。", balanceAfter: { left: "x", right: "−4" } }
      ],
      finalAnswer: "-4", finalInputMode: "number",
      exp: "x − 4x − 4 ＝ 8 → −3x ＝ 12 → x ＝ −4 です。"
    },
    {
      id: "eq4_14", level: 4, topic: "ひき算＋分配法則④（右辺にx）", ruleTag: "展開 → 両辺移項",
      prompt: "カッコをはずしてから両辺を移項しましょう。",
      equation: "8 − 2(x − 1) ＝ 3x − 5",
      balance: { left: "8 − 2(x − 1)", right: "3x − 5" },
      steps: [
        { label: "STEP 1｜カッコをはずす", instruction: "−2(x − 1) を展開しよう（定数項を符号つきで記入）", prefix: "8 − 2x ", suffix: " ＝ 3x − 5", placeholder: "例：+2", answer: "+2", inputMode: "signed", hint: "(−2) × (−1) ＝ ＋2 です！", balanceAfter: { left: "10 − 2x", right: "3x − 5" } },
        { label: "STEP 2｜移項して整理する", instruction: "10 − 2x ＝ 3x − 5。移項して −5x ＝ □ の右辺を計算しよう", prefix: "−5x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-15", inputMode: "number", hint: "−5 − 10 ＝ −15 です。", balanceAfter: { left: "−5x", right: "−15" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −5 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "(−15) ÷ (−5) ＝ 3 です。", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "8 − 2x ＋ 2 ＝ 3x − 5 → 10 − 2x ＝ 3x − 5 → −5x ＝ −15 → x ＝ 3 です。"
    },
    {
      id: "eq4_15", level: 4, topic: "両辺にカッコがある方程式①", ruleTag: "両辺とも展開",
      prompt: "両辺のカッコをはずしてから移項しましょう。",
      equation: "3(x ＋ 2) ＝ 2(x − 1) ＋ 11",
      balance: { left: "3(x ＋ 2)", right: "2(x − 1) ＋ 11" },
      steps: [
        { label: "STEP 1｜両辺のカッコをはずす", instruction: "右辺 2(x − 1) ＋ 11 を展開・整理すると 2x ＋ □。□ を求めよう", prefix: "3x ＋ 6 ＝ 2x ＋ ", suffix: "", placeholder: "定数項", answer: "9", inputMode: "number", hint: "2x − 2 ＋ 11 ＝ 2x ＋ 9 です！", balanceAfter: { left: "3x ＋ 6", right: "2x ＋ 9" } },
        { label: "STEP 2｜移項して解く", instruction: "3x − 2x ＝ 9 − 6 を計算して x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "9 − 6 ＝ 3 です。", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "3x ＋ 6 ＝ 2x − 2 ＋ 11 → 3x ＋ 6 ＝ 2x ＋ 9 → x ＝ 3 です。"
    },
    {
      id: "eq4_16", level: 4, topic: "両辺にカッコがある方程式②", ruleTag: "両辺とも展開",
      prompt: "両辺のカッコをはずしてから移項しましょう。",
      equation: "5(x − 1) ＝ 3(x ＋ 3)",
      balance: { left: "5(x − 1)", right: "3(x ＋ 3)" },
      steps: [
        { label: "STEP 1｜カッコをはずす（文字式で記入）", instruction: "5(x − 1) を展開した式（例：5x-5）を書こう", prefix: "", suffix: " ＝ 3x ＋ 9", placeholder: "例：5x-5", answer: "5x-5", inputMode: "expr", hint: "5 × x ＝ 5x、5 × (−1) ＝ −5 です。", balanceAfter: { left: "5x − 5", right: "3x ＋ 9" } },
        { label: "STEP 2｜移項して左辺をまとめる", instruction: "5x − 3x をまとめた項（数字＋文字）を書こう", prefix: "", suffix: " ＝ 14", placeholder: "例：2x", answer: "2x", inputMode: "term", hint: "5x − 3x ＝ 2x です。", balanceAfter: { left: "2x", right: "14" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "7", inputMode: "number", hint: "14 ÷ 2 ＝ 7 です。", balanceAfter: { left: "x", right: "7" } }
      ],
      finalAnswer: "7", finalInputMode: "number",
      exp: "5x − 5 ＝ 3x ＋ 9 → 2x ＝ 14 → x ＝ 7 です。"
    },
    {
      id: "eq4_17", level: 4, topic: "両辺にカッコがある方程式③", ruleTag: "両辺とも展開",
      prompt: "両辺のカッコをはずして解きましょう。",
      equation: "4(x ＋ 3) ＝ 2(x − 1)",
      balance: { left: "4(x ＋ 3)", right: "2(x − 1)" },
      steps: [
        { label: "STEP 1｜両辺を展開", instruction: "4x ＋ 12 ＝ 2x □（右辺の定数項を符号つきで記入）", prefix: "4x ＋ 12 ＝ 2x ", suffix: "", placeholder: "例：-2", answer: "-2", inputMode: "signed", hint: "2 × (−1) ＝ −2 です。", balanceAfter: { left: "4x ＋ 12", right: "2x − 2" } },
        { label: "STEP 2｜移項して整理する", instruction: "2x を左へ、＋12 を右へ移項しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-14", inputMode: "number", hint: "−2 − 12 ＝ −14 です。", balanceAfter: { left: "2x", right: "−14" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-7", inputMode: "number", hint: "(−14) ÷ 2 ＝ −7 です。", balanceAfter: { left: "x", right: "−7" } }
      ],
      finalAnswer: "-7", finalInputMode: "number",
      exp: "4x ＋ 12 ＝ 2x − 2 → 2x ＝ −14 → x ＝ −7 です。"
    },
    {
      id: "eq4_18", level: 4, topic: "2つのカッコがある左辺①", ruleTag: "それぞれ展開して整理",
      prompt: "左辺の 2つのカッコを展開してから整理しましょう。",
      equation: "2(x ＋ 3) ＋ 3(x − 1) ＝ 18",
      balance: { left: "2(x ＋ 3) ＋ 3(x − 1)", right: "18" },
      steps: [
        { label: "STEP 1｜展開して左辺をまとめる（文字式）", instruction: "2x ＋ 6 ＋ 3x − 3 をまとめた式（例：5x+3）を書こう", prefix: "", suffix: " ＝ 18", placeholder: "例：5x+3", answer: "5x+3", inputMode: "expr", hint: "2x＋3x ＝ 5x、6−3 ＝ ＋3 なので 5x＋3 です！", balanceAfter: { left: "5x ＋ 3", right: "18" } },
        { label: "STEP 2｜移項して整理する", instruction: "＋3 を右辺へ移項して計算しよう", prefix: "5x ＝ ", suffix: "", placeholder: "右辺の値", answer: "15", inputMode: "number", hint: "18 − 3 ＝ 15 です。", balanceAfter: { left: "5x", right: "15" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 5 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "15 ÷ 5 ＝ 3 です。", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "2x ＋ 6 ＋ 3x − 3 ＝ 18 → 5x ＋ 3 ＝ 18 → 5x ＝ 15 → x ＝ 3 です。"
    },
    {
      id: "eq4_19", level: 4, topic: "2つのカッコがある左辺②（引き算）", ruleTag: "後半の符号に注意！",
      prompt: "後ろのカッコの前にマイナスがあることに注意して解きましょう。",
      equation: "4(x ＋ 1) − 2(x − 3) ＝ 16",
      balance: { left: "4(x ＋ 1) − 2(x − 3)", right: "16" },
      steps: [
        { label: "STEP 1｜展開して左辺をまとめる", instruction: "4x ＋ 4 − 2x ＋ 6 をまとめると 2x □（定数項を符号つきで記入）", prefix: "2x ", suffix: " ＝ 16", placeholder: "例：+10", answer: "+10", inputMode: "signed", hint: "4 ＋ 6 ＝ ＋10 です（−2 × −3 ＝ ＋6 に注意！）。", balanceAfter: { left: "2x ＋ 10", right: "16" } },
        { label: "STEP 2｜移項して整理する", instruction: "＋10 を右辺へ移項しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "6", inputMode: "number", hint: "16 − 10 ＝ 6 です。", balanceAfter: { left: "2x", right: "6" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "6 ÷ 2 ＝ 3 です。", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "4x ＋ 4 − 2x ＋ 6 ＝ 16 → 2x ＋ 10 ＝ 16 → 2x ＝ 6 → x ＝ 3 です。"
    },
    {
      id: "eq4_20", level: 4, topic: "両辺にマイナスつきカッコ", ruleTag: "符号反転の総仕上げ",
      prompt: "右辺の −3(x − 2) の展開に注意して解きましょう。",
      equation: "2(x − 4) ＝ −3(x − 2) ＋ 1",
      balance: { left: "2(x − 4)", right: "−3(x − 2) ＋ 1" },
      steps: [
        { label: "STEP 1｜右辺を展開・整理する", instruction: "−3(x − 2) ＋ 1 ＝ −3x ＋ 6 ＋ 1 ＝ −3x ＋ □。□ を求めよう", prefix: "2x − 8 ＝ −3x ＋ ", suffix: "", placeholder: "定数項", answer: "7", inputMode: "number", hint: "6 ＋ 1 ＝ 7 です！", balanceAfter: { left: "2x − 8", right: "−3x ＋ 7" } },
        { label: "STEP 2｜移項して整理する", instruction: "−3x を左へ（＋3x）、−8 を右へ（＋8）移項しよう", prefix: "5x ＝ ", suffix: "", placeholder: "右辺の値", answer: "15", inputMode: "number", hint: "7 ＋ 8 ＝ 15 です。", balanceAfter: { left: "5x", right: "15" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 5 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "15 ÷ 5 ＝ 3 です。", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "2x − 8 ＝ −3x ＋ 6 ＋ 1 → 2x − 8 ＝ −3x ＋ 7 → 5x ＝ 15 → x ＝ 3 です。"
    },

    // ==================== Level 5 (20問)：小数・分数・比例式・分数解 ====================
    {
      id: "eq5_01", level: 5, topic: "小数の方程式①（両辺を10倍）", ruleTag: "すべて 10倍して整数へ",
      prompt: "両辺を 10倍して小数点を消してから解きましょう。",
      equation: "0.3x − 0.8 ＝ 0.5x ＋ 0.4",
      balance: { left: "0.3x − 0.8", right: "0.5x ＋ 0.4" },
      steps: [
        { label: "STEP 1｜両辺を 10倍する", instruction: "すべての項を 10倍すると 3x − 8 ＝ 5x ＋ □", prefix: "3x − 8 ＝ 5x ＋ ", suffix: "", placeholder: "10倍した数", answer: "4", inputMode: "number", hint: "0.4 × 10 ＝ 4 です。", balanceAfter: { left: "3x − 8", right: "5x ＋ 4" } },
        { label: "STEP 2｜移項して整理する", instruction: "5x を左へ、−8 を右へ移項しよう", prefix: "−2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "12", inputMode: "number", hint: "4 ＋ 8 ＝ 12 です。", balanceAfter: { left: "−2x", right: "12" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-6", inputMode: "number", hint: "12 ÷ (−2) ＝ −6 です。", balanceAfter: { left: "x", right: "−6" } }
      ],
      finalAnswer: "-6", finalInputMode: "number",
      exp: "両辺×10 で 3x − 8 ＝ 5x ＋ 4 → −2x ＝ 12 → x ＝ −6 です。"
    },
    {
      id: "eq5_02", level: 5, topic: "小数の方程式②（整数が混ざる！）", ruleTag: "整数の項も 10倍忘れず！",
      prompt: "整数「＋3」にも 10倍を忘れずに掛けましょう。",
      equation: "0.2x ＋ 3 ＝ 0.5x − 0.6",
      balance: { left: "0.2x ＋ 3", right: "0.5x − 0.6" },
      steps: [
        { label: "STEP 1｜両辺を 10倍する", instruction: "整数「3」も 10倍すると 2x ＋ □ ＝ 5x − 6", prefix: "2x ＋ ", suffix: " ＝ 5x − 6", placeholder: "3 × 10", answer: "30", inputMode: "number", hint: "3 × 10 ＝ 30 です！ここが一番の落とし穴！", balanceAfter: { left: "2x ＋ 30", right: "5x − 6" } },
        { label: "STEP 2｜移項して整理する", instruction: "5x を左へ、＋30 を右へ移項しよう", prefix: "−3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-36", inputMode: "number", hint: "−6 − 30 ＝ −36 です。", balanceAfter: { left: "−3x", right: "−36" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を −3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "12", inputMode: "number", hint: "(−36) ÷ (−3) ＝ 12 です。", balanceAfter: { left: "x", right: "12" } }
      ],
      finalAnswer: "12", finalInputMode: "number",
      exp: "両辺×10 で 2x ＋ 30 ＝ 5x − 6 → −3x ＝ −36 → x ＝ 12 です。"
    },
    {
      id: "eq5_03", level: 5, topic: "小数の方程式③（基本）", ruleTag: "両辺を 10倍",
      prompt: "両辺を 10倍して整数の方程式に直しましょう。",
      equation: "0.7x − 1.5 ＝ 0.2x ＋ 1",
      balance: { left: "0.7x − 1.5", right: "0.2x ＋ 1" },
      steps: [
        { label: "STEP 1｜両辺を 10倍する", instruction: "右辺の「1」も 10倍すると 7x − 15 ＝ 2x ＋ □", prefix: "7x − 15 ＝ 2x ＋ ", suffix: "", placeholder: "1 × 10", answer: "10", inputMode: "number", hint: "1 × 10 ＝ 10 です！", balanceAfter: { left: "7x − 15", right: "2x ＋ 10" } },
        { label: "STEP 2｜移項して整理する", instruction: "2x を左へ、−15 を右へ移項しよう", prefix: "5x ＝ ", suffix: "", placeholder: "右辺の値", answer: "25", inputMode: "number", hint: "10 ＋ 15 ＝ 25 です。", balanceAfter: { left: "5x", right: "25" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 5 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "5", inputMode: "number", hint: "25 ÷ 5 ＝ 5 です。", balanceAfter: { left: "x", right: "5" } }
      ],
      finalAnswer: "5", finalInputMode: "number",
      exp: "両辺×10 で 7x − 15 ＝ 2x ＋ 10 → 5x ＝ 25 → x ＝ 5 です。"
    },
    {
      id: "eq5_04", level: 5, topic: "小数第2位までの方程式", ruleTag: "両辺を 100倍",
      prompt: "小数第2位まであるので、両辺を 100倍しましょう。",
      equation: "0.05x − 0.12 ＝ 0.02x ＋ 0.09",
      balance: { left: "0.05x − 0.12", right: "0.02x ＋ 0.09" },
      steps: [
        { label: "STEP 1｜両辺を 100倍する", instruction: "両辺を 100倍すると 5x − 12 ＝ 2x ＋ □", prefix: "5x − 12 ＝ 2x ＋ ", suffix: "", placeholder: "0.09 × 100", answer: "9", inputMode: "number", hint: "0.09 × 100 ＝ 9 です。", balanceAfter: { left: "5x − 12", right: "2x ＋ 9" } },
        { label: "STEP 2｜移項して整理する", instruction: "2x を左へ、−12 を右へ移項しよう", prefix: "3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "21", inputMode: "number", hint: "9 ＋ 12 ＝ 21 です。", balanceAfter: { left: "3x", right: "21" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "7", inputMode: "number", hint: "21 ÷ 3 ＝ 7 です。", balanceAfter: { left: "x", right: "7" } }
      ],
      finalAnswer: "7", finalInputMode: "number",
      exp: "両辺×100 で 5x − 12 ＝ 2x ＋ 9 → 3x ＝ 21 → x ＝ 7 です。"
    },
    {
      id: "eq5_05", level: 5, topic: "小数と小数第2位が混ざる方程式", ruleTag: "大きいほうに合わせて 100倍",
      prompt: "0.1 は 100倍すると 10 になることに注意して 100倍しましょう。",
      equation: "0.1x − 0.25 ＝ 0.05x ＋ 0.15",
      balance: { left: "0.1x − 0.25", right: "0.05x ＋ 0.15" },
      steps: [
        { label: "STEP 1｜両辺を 100倍する（数字＋文字）", instruction: "0.1x × 100 の結果を「数字＋文字」（例：10x）で書こう", prefix: "", suffix: " − 25 ＝ 5x ＋ 15", placeholder: "例：10x", answer: "10x", inputMode: "term", hint: "0.1 × 100 ＝ 10 なので 10x です！（1x ではないよ）", balanceAfter: { left: "10x − 25", right: "5x ＋ 15" } },
        { label: "STEP 2｜移項して整理する", instruction: "5x を左へ、−25 を右へ移項しよう", prefix: "5x ＝ ", suffix: "", placeholder: "右辺の値", answer: "40", inputMode: "number", hint: "15 ＋ 25 ＝ 40 です。", balanceAfter: { left: "5x", right: "40" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 5 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "8", inputMode: "number", hint: "40 ÷ 5 ＝ 8 です。", balanceAfter: { left: "x", right: "8" } }
      ],
      finalAnswer: "8", finalInputMode: "number",
      exp: "両辺×100 で 10x − 25 ＝ 5x ＋ 15 → 5x ＝ 40 → x ＝ 8 です。"
    },
    {
      id: "eq5_06", level: 5, topic: "小数とカッコのある方程式", ruleTag: "両辺10倍 → 分配法則",
      prompt: "両辺を 10倍してからカッコをはずしましょう。",
      equation: "0.4(x − 2) ＝ 0.2x ＋ 0.6",
      balance: { left: "0.4(x − 2)", right: "0.2x ＋ 0.6" },
      steps: [
        { label: "STEP 1｜両辺を 10倍して展開", instruction: "4(x − 2) ＝ 2x ＋ 6。左辺を展開すると 4x □ ＝ 2x ＋ 6", prefix: "4x ", suffix: " ＝ 2x ＋ 6", placeholder: "例：-8", answer: "-8", inputMode: "signed", hint: "4 × (−2) ＝ −8（カッコの中まで 10倍しないように注意！）。", balanceAfter: { left: "4x − 8", right: "2x ＋ 6" } },
        { label: "STEP 2｜移項して整理する", instruction: "2x を左へ、−8 を右へ移項しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "14", inputMode: "number", hint: "6 ＋ 8 ＝ 14 です。", balanceAfter: { left: "2x", right: "14" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "7", inputMode: "number", hint: "14 ÷ 2 ＝ 7 です。", balanceAfter: { left: "x", right: "7" } }
      ],
      finalAnswer: "7", finalInputMode: "number",
      exp: "両辺×10 で 4(x − 2) ＝ 2x ＋ 6 → 4x − 8 ＝ 2x ＋ 6 → 2x ＝ 14 → x ＝ 7 です。"
    },
    {
      id: "eq5_07", level: 5, topic: "分数の方程式①（最小公倍数で払う）", ruleTag: "両辺に 6 を掛ける",
      prompt: "分母 2 と 3 の最小公倍数 6 を両辺に掛けましょう。",
      equation: "[[x|2]] − 1 ＝ [[x|3]]",
      balance: { left: "x/2 − 1", right: "x/3" },
      steps: [
        { label: "STEP 1｜両辺に 6 を掛ける", instruction: "整数「−1」にも 6 を掛けて 3x − □ ＝ 2x", prefix: "3x − ", suffix: " ＝ 2x", placeholder: "1 × 6", answer: "6", inputMode: "number", hint: "1 × 6 ＝ 6 です！", balanceAfter: { left: "3x − 6", right: "2x" } },
        { label: "STEP 2｜移項して解く", instruction: "2x を左へ、−6 を右へ移項して x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "6", inputMode: "number", hint: "3x − 2x ＝ 6 → x ＝ 6 です。", balanceAfter: { left: "x", right: "6" } }
      ],
      finalAnswer: "6", finalInputMode: "number",
      exp: "両辺×6 で 3x − 6 ＝ 2x → x ＝ 6 です。"
    },
    {
      id: "eq5_08", level: 5, topic: "分数の方程式②（分子が多項式）", ruleTag: "両辺に 12 を掛ける",
      prompt: "分母 3 と 4 の最小公倍数 12 を両辺に掛けて分子にカッコをつけましょう。",
      equation: "[[x − 1|3]] ＝ [[x ＋ 2|4]]",
      balance: { left: "(x−1)/3", right: "(x+2)/4" },
      steps: [
        { label: "STEP 1｜両辺に 12 を掛ける", instruction: "12 ÷ 3 ＝ 4、12 ÷ 4 ＝ □ なので 4(x − 1) ＝ □(x ＋ 2)", prefix: "4(x − 1) ＝ ", suffix: "(x ＋ 2)", placeholder: "12 ÷ 4", answer: "3", inputMode: "number", hint: "12 ÷ 4 ＝ 3 です！", balanceAfter: { left: "4(x − 1)", right: "3(x ＋ 2)" } },
        { label: "STEP 2｜展開して移項・解く", instruction: "4x − 4 ＝ 3x ＋ 6 を移項して x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "10", inputMode: "number", hint: "4x − 3x ＝ 6 ＋ 4 ＝ 10 です！", balanceAfter: { left: "x", right: "10" } }
      ],
      finalAnswer: "10", finalInputMode: "number",
      exp: "両辺×12 で 4(x − 1) ＝ 3(x ＋ 2) → 4x − 4 ＝ 3x ＋ 6 → x ＝ 10 です。"
    },
    {
      id: "eq5_09", level: 5, topic: "分数の方程式③（整数＋分数）", ruleTag: "両辺に 6 を掛ける",
      prompt: "整数「−2」にも 6 を掛けるのがポイントです。",
      equation: "[[2x − 1|3]] − 2 ＝ [[x|2]]",
      balance: { left: "(2x−1)/3 − 2", right: "x/2" },
      steps: [
        { label: "STEP 1｜両辺に 6 を掛ける", instruction: "2(2x − 1) − □ ＝ 3x（−2 に 6 を掛けた数）", prefix: "2(2x − 1) − ", suffix: " ＝ 3x", placeholder: "2 × 6", answer: "12", inputMode: "number", hint: "2 × 6 ＝ 12 です！", balanceAfter: { left: "4x − 14", right: "3x" } },
        { label: "STEP 2｜展開・移項して解く", instruction: "4x − 2 − 12 ＝ 3x（つまり 4x − 14 ＝ 3x）を解こう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "14", inputMode: "number", hint: "4x − 3x ＝ 14 → x ＝ 14 です！", balanceAfter: { left: "x", right: "14" } }
      ],
      finalAnswer: "14", finalInputMode: "number",
      exp: "両辺×6 で 2(2x − 1) − 12 ＝ 3x → 4x − 14 ＝ 3x → x ＝ 14 です。"
    },
    {
      id: "eq5_10", level: 5, topic: "分数の方程式④（分数の引き算！）", ruleTag: "引き算の分子にカッコ",
      prompt: "両辺に 6 を掛けるとき、後ろの分子 (x − 1) にカッコを忘れずに！",
      equation: "[[x ＋ 3|2]] − [[x − 1|3]] ＝ 2",
      balance: { left: "(x+3)/2 − (x−1)/3", right: "2" },
      steps: [
        { label: "STEP 1｜両辺に 6 を掛ける", instruction: "3(x ＋ 3) − 2(x − 1) ＝ □（右辺 2 × 6）", prefix: "3(x ＋ 3) − 2(x − 1) ＝ ", suffix: "", placeholder: "2 × 6", answer: "12", inputMode: "number", hint: "2 × 6 ＝ 12 です。", balanceAfter: { left: "x ＋ 11", right: "12" } },
        { label: "STEP 2｜展開・整理して解く", instruction: "3x ＋ 9 − 2x ＋ 2 ＝ 12（x ＋ 11 ＝ 12）を解こう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "1", inputMode: "number", hint: "12 − 11 ＝ 1 です！（−2 × −1 ＝ ＋2 に注意！）", balanceAfter: { left: "x", right: "1" } }
      ],
      finalAnswer: "1", finalInputMode: "number",
      exp: "両辺×6 で 3(x ＋ 3) − 2(x − 1) ＝ 12 → x ＋ 11 ＝ 12 → x ＝ 1 です。"
    },
    {
      id: "eq5_11", level: 5, topic: "分数の方程式⑤（分母 4 と 6）", ruleTag: "最小公倍数 12 を掛ける",
      prompt: "分母 4 と 6 の最小公倍数 12 を両辺に掛けましょう。",
      equation: "[[x ＋ 5|4]] ＝ [[x − 1|6]] ＋ 2",
      balance: { left: "(x+5)/4", right: "(x−1)/6 ＋ 2" },
      steps: [
        { label: "STEP 1｜両辺に 12 を掛ける", instruction: "3(x ＋ 5) ＝ 2(x − 1) ＋ □（右辺の 2 × 12）", prefix: "3(x ＋ 5) ＝ 2(x − 1) ＋ ", suffix: "", placeholder: "2 × 12", answer: "24", inputMode: "number", hint: "2 × 12 ＝ 24 です！", balanceAfter: { left: "3x ＋ 15", right: "2x ＋ 22" } },
        { label: "STEP 2｜展開・移項して解く", instruction: "3x ＋ 15 ＝ 2x − 2 ＋ 24（＝ 2x ＋ 22）を解こう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "7", inputMode: "number", hint: "3x − 2x ＝ 22 − 15 ＝ 7 です！", balanceAfter: { left: "x", right: "7" } }
      ],
      finalAnswer: "7", finalInputMode: "number",
      exp: "両辺×12 で 3(x ＋ 5) ＝ 2(x − 1) ＋ 24 → 3x ＋ 15 ＝ 2x ＋ 22 → x ＝ 7 です。"
    },
    {
      id: "eq5_12", level: 5, topic: "分数の方程式⑥（係数が分数）", ruleTag: "両辺に 10 を掛ける",
      prompt: "分母 5 と 2 の最小公倍数 10 を両辺に掛けましょう。",
      equation: "[[2|5]]x − 1 ＝ [[1|2]]x − 3",
      balance: { left: "2x/5 − 1", right: "x/2 − 3" },
      steps: [
        { label: "STEP 1｜両辺に 10 を掛ける", instruction: "4x − 10 ＝ 5x − □（−3 × 10）", prefix: "4x − 10 ＝ 5x − ", suffix: "", placeholder: "3 × 10", answer: "30", inputMode: "number", hint: "3 × 10 ＝ 30 です。", balanceAfter: { left: "4x − 10", right: "5x − 30" } },
        { label: "STEP 2｜移項して整理する", instruction: "5x を左へ、−10 を右へ移項しよう", prefix: "−x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-20", inputMode: "number", hint: "−30 ＋ 10 ＝ −20 です。", balanceAfter: { left: "−x", right: "−20" } },
        { label: "STEP 3｜解を求める", instruction: "両辺に −1 を掛けて x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "20", inputMode: "number", hint: "x ＝ 20 です！", balanceAfter: { left: "x", right: "20" } }
      ],
      finalAnswer: "20", finalInputMode: "number",
      exp: "両辺×10 で 4x − 10 ＝ 5x − 30 → −x ＝ −20 → x ＝ 20 です。"
    },
    {
      id: "eq5_13", level: 5, topic: "分数の方程式⑦（負の解）", ruleTag: "両辺に 15 を掛ける",
      prompt: "分母 3 と 5 の最小公倍数 15 を両辺に掛けましょう。",
      equation: "[[x ＋ 1|3]] ＝ [[x − 3|5]]",
      balance: { left: "(x+1)/3", right: "(x−3)/5" },
      steps: [
        { label: "STEP 1｜両辺に 15 を掛ける", instruction: "5(x ＋ 1) ＝ □(x − 3)（15 ÷ 5）", prefix: "5(x ＋ 1) ＝ ", suffix: "(x − 3)", placeholder: "15 ÷ 5", answer: "3", inputMode: "number", hint: "15 ÷ 5 ＝ 3 です。", balanceAfter: { left: "5x ＋ 5", right: "3x − 9" } },
        { label: "STEP 2｜展開して移項", instruction: "5x ＋ 5 ＝ 3x − 9 を移項して右辺を計算しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-14", inputMode: "number", hint: "−9 − 5 ＝ −14 です。", balanceAfter: { left: "2x", right: "−14" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "-7", inputMode: "number", hint: "(−14) ÷ 2 ＝ −7 です。", balanceAfter: { left: "x", right: "−7" } }
      ],
      finalAnswer: "-7", finalInputMode: "number",
      exp: "両辺×15 で 5(x ＋ 1) ＝ 3(x − 3) → 5x ＋ 5 ＝ 3x − 9 → 2x ＝ −14 → x ＝ −7 です。"
    },
    {
      id: "eq5_14", level: 5, topic: "比例式①（基本）", ruleTag: "外項の積 ＝ 内項の積",
      prompt: "比例式 a : b ＝ c : d は「外側どうしの積 ＝ 内側どうしの積」で解きます。",
      equation: "x : 6 ＝ 5 : 3",
      balance: { left: "x : 6", right: "5 : 3" },
      steps: [
        { label: "STEP 1｜外項の積 ＝ 内項の積", instruction: "3 × x ＝ 6 × 5 を計算しよう", prefix: "3x ＝ ", suffix: "", placeholder: "6 × 5", answer: "30", inputMode: "number", hint: "6 × 5 ＝ 30 です。", balanceAfter: { left: "3x", right: "30" } },
        { label: "STEP 2｜解を求める", instruction: "両辺を 3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "10", inputMode: "number", hint: "30 ÷ 3 ＝ 10 です。", balanceAfter: { left: "x", right: "10" } }
      ],
      finalAnswer: "10", finalInputMode: "number",
      exp: "3x ＝ 6 × 5 ＝ 30 → x ＝ 10 です。"
    },
    {
      id: "eq5_15", level: 5, topic: "比例式②（カッコつき）", ruleTag: "外項の積 ＝ 内項の積",
      prompt: "外側と内側をそれぞれ掛けて方程式を作りましょう。",
      equation: "(x − 2) : 6 ＝ 3 : 2",
      balance: { left: "(x−2) : 6", right: "3 : 2" },
      steps: [
        { label: "STEP 1｜外項の積 ＝ 内項の積", instruction: "2(x − 2) ＝ 6 × 3 を計算しよう", prefix: "2(x − 2) ＝ ", suffix: "", placeholder: "6 × 3", answer: "18", inputMode: "number", hint: "6 × 3 ＝ 18 です。", balanceAfter: { left: "2x − 4", right: "18" } },
        { label: "STEP 2｜展開して移項", instruction: "2x − 4 ＝ 18 の −4 を右辺へ移項しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "22", inputMode: "number", hint: "18 ＋ 4 ＝ 22 です。", balanceAfter: { left: "2x", right: "22" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "11", inputMode: "number", hint: "22 ÷ 2 ＝ 11 です。", balanceAfter: { left: "x", right: "11" } }
      ],
      finalAnswer: "11", finalInputMode: "number",
      exp: "2(x − 2) ＝ 18 → 2x − 4 ＝ 18 → 2x ＝ 22 → x ＝ 11 です。"
    },
    {
      id: "eq5_16", level: 5, topic: "比例式③（両辺に x）", ruleTag: "外項の積 ＝ 内項の積",
      prompt: "外側どうしの積 ＝ 内側どうしの積 で 1次方程式を作りましょう。",
      equation: "(x ＋ 1) : 4 ＝ x : 3",
      balance: { left: "(x+1) : 4", right: "x : 3" },
      steps: [
        { label: "STEP 1｜比例式を方程式に直す", instruction: "3(x ＋ 1) ＝ 4x。左辺を展開すると 3x ＋ □ ＝ 4x", prefix: "3x ＋ ", suffix: " ＝ 4x", placeholder: "3 × 1", answer: "3", inputMode: "number", hint: "3 × 1 ＝ 3 です。", balanceAfter: { left: "3x ＋ 3", right: "4x" } },
        { label: "STEP 2｜移項して解く", instruction: "3x − 4x ＝ −3 → −x ＝ −3 より x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "3", inputMode: "number", hint: "x ＝ 3 です！", balanceAfter: { left: "x", right: "3" } }
      ],
      finalAnswer: "3", finalInputMode: "number",
      exp: "3(x ＋ 1) ＝ 4x → 3x ＋ 3 ＝ 4x → −x ＝ −3 → x ＝ 3 です。"
    },
    {
      id: "eq5_17", level: 5, topic: "比例式④（カッコ＋x）", ruleTag: "外項の積 ＝ 内項の積",
      prompt: "外項の積 ＝ 内項の積 で解きましょう。",
      equation: "5 : (x − 1) ＝ 3 : (x − 3)",
      balance: { left: "5 : (x−1)", right: "3 : (x−3)" },
      steps: [
        { label: "STEP 1｜方程式に直して展開", instruction: "5(x − 3) ＝ 3(x − 1) → 5x − 15 ＝ 3x □", prefix: "5x − 15 ＝ 3x ", suffix: "", placeholder: "例：-3", answer: "-3", inputMode: "signed", hint: "3 × (−1) ＝ −3 です。", balanceAfter: { left: "5x − 15", right: "3x − 3" } },
        { label: "STEP 2｜移項して整理する", instruction: "3x を左へ、−15 を右へ移項しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "12", inputMode: "number", hint: "−3 ＋ 15 ＝ 12 です。", balanceAfter: { left: "2x", right: "12" } },
        { label: "STEP 3｜解を求める", instruction: "両辺を 2 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "x の値", answer: "6", inputMode: "number", hint: "12 ÷ 2 ＝ 6 です。", balanceAfter: { left: "x", right: "6" } }
      ],
      finalAnswer: "6", finalInputMode: "number",
      exp: "5(x − 3) ＝ 3(x − 1) → 5x − 15 ＝ 3x − 3 → 2x ＝ 12 → x ＝ 6 です。"
    },
    {
      id: "eq5_18", level: 5, topic: "答えが分数になる方程式①", ruleTag: "既約分数 a/b で答える",
      prompt: "割り切れないときは分数（例：5/3 のように / を使う）で答えましょう。",
      equation: "3x ＋ 2 ＝ 7",
      balance: { left: "3x ＋ 2", right: "7" },
      steps: [
        { label: "STEP 1｜移項して整理する", instruction: "＋2 を右辺へ移項して計算しよう", prefix: "3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "5", inputMode: "number", hint: "7 − 2 ＝ 5 です。", balanceAfter: { left: "3x", right: "5" } },
        { label: "STEP 2｜分数で解を書く", instruction: "両辺を 3 で割った値を「分子/分母」（例：5/3）で書こう", prefix: "x ＝ ", suffix: "", placeholder: "例：5/3", answer: "5/3", inputMode: "fraction", hint: "5 ÷ 3 ＝ 5/3 です！", balanceAfter: { left: "x", right: "5/3" } }
      ],
      finalAnswer: "5/3", finalInputMode: "fraction",
      exp: "3x ＝ 7 − 2 ＝ 5 → 両辺を 3 で割って x ＝ [[5|3]] です。"
    },
    {
      id: "eq5_19", level: 5, topic: "答えが分数になる方程式②（負の分数）", ruleTag: "負の既約分数 −a/b",
      prompt: "割り切れないときは負の分数（例：-3/2）で答えましょう。",
      equation: "4x ＋ 9 ＝ 3",
      balance: { left: "4x ＋ 9", right: "3" },
      steps: [
        { label: "STEP 1｜移項して整理する", instruction: "＋9 を右辺へ移項して計算しよう", prefix: "4x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-6", inputMode: "number", hint: "3 − 9 ＝ −6 です。", balanceAfter: { left: "4x", right: "−6" } },
        { label: "STEP 2｜約分して分数で答える", instruction: "−6/4 を約分して「-分子/分母」で書こう", prefix: "x ＝ ", suffix: "", placeholder: "例：-3/2", answer: "-3/2", inputMode: "fraction", hint: "分母分子を 2 で約分すると −3/2 です！", balanceAfter: { left: "x", right: "−3/2" } }
      ],
      finalAnswer: "-3/2", finalInputMode: "fraction",
      exp: "4x ＝ −6 → x ＝ −[[6|4]] ＝ −[[3|2]] です。"
    },
    {
      id: "eq5_20", level: 5, topic: "答えが分数になる方程式③（両辺にx）", ruleTag: "移項 → 既約分数",
      prompt: "移項して整理し、答えを分数で求めましょう。",
      equation: "6x − 5 ＝ 2x ＋ 2",
      balance: { left: "6x − 5", right: "2x ＋ 2" },
      steps: [
        { label: "STEP 1｜移項して整理する", instruction: "2x を左へ、−5 を右へ移項しよう", prefix: "4x ＝ ", suffix: "", placeholder: "右辺の値", answer: "7", inputMode: "number", hint: "2 ＋ 5 ＝ 7 です。", balanceAfter: { left: "4x", right: "7" } },
        { label: "STEP 2｜分数で解を書く", instruction: "両辺を 4 で割った値を分数（分子/分母）で書こう", prefix: "x ＝ ", suffix: "", placeholder: "例：7/4", answer: "7/4", inputMode: "fraction", hint: "7 ÷ 4 ＝ 7/4 です。", balanceAfter: { left: "x", right: "7/4" } }
      ],
      finalAnswer: "7/4", finalInputMode: "fraction",
      exp: "6x − 2x ＝ 2 ＋ 5 → 4x ＝ 7 → x ＝ [[7|4]] です。"
    },

    // ==================== Level 6 (20問)：不等式の基礎（移項・正の数・負の数で向き逆転） ====================
    makeLv6IneqAddSub("eq6_01", 4, "＞", 10),
    makeLv6IneqAddSub("eq6_02", -5, "＜", 3),
    makeLv6IneqAddSub("eq6_03", 7, "≧", 2),
    makeLv6IneqAddSub("eq6_04", -6, "≦", -1),
    makeLv6IneqAddSub("eq6_05", 9, "＞", 4),
    makeLv6IneqAddSub("eq6_06", -8, "≧", -5),
    makeLv6IneqPosAx("eq6_07", 2, 3, "＞", 4),
    makeLv6IneqPosAx("eq6_08", 3, -5, "≦", 4),
    makeLv6IneqPosAx("eq6_09", 4, 6, "＜", -2),
    makeLv6IneqPosAx("eq6_10", 5, -7, "≧", 3),
    makeLv6IneqPosAx("eq6_11", 2, 9, "≦", -3),
    makeLv6IneqPosAx("eq6_12", 6, -4, "＞", 2),
    makeLv6IneqNegAx("eq6_13", -2, 0, "＞", -4),
    makeLv6IneqNegAx("eq6_14", -3, 0, "≦", -5),
    makeLv6IneqNegAx("eq6_15", -4, 0, "＜", 3),
    makeLv6IneqNegAx("eq6_16", -1, 0, "≧", -6),
    makeLv6IneqNegAx("eq6_17", -2, 5, "＞", -3),
    makeLv6IneqNegAx("eq6_18", -3, -4, "≦", -4),
    makeLv6IneqNegAx("eq6_19", -5, 8, "≧", 2),
    makeLv6IneqNegAx("eq6_20", -4, -3, "＜", -2),

    // ==================== Level 7 (20問)：不等式の発展問題（両辺にx・カッコ・小数分数・連立・整数解） ====================
    makeLv7IneqBothX("eq7_01", 5, -3, "＞", 2, 4),
    makeLv7IneqBothX("eq7_02", 2, 7, "≦", 5, -3),
    makeLv7IneqBothX("eq7_03", 3, -4, "＜", 7, -2),
    makeLv7IneqBothX("eq7_04", 4, 5, "≧", -2, -2),
    makeLv7IneqBothX("eq7_05", 1, -6, "＞", 4, -5),
    makeLv7IneqParen("eq7_06", 3, -2, "＞", 1, 5),
    makeLv7IneqParen("eq7_07", 2, 4, "≦", 5, -2),
    makeLv7IneqParen("eq7_08", -2, 3, "≧", 1, -4),
    makeLv7IneqParen("eq7_09", 4, -1, "＜", 6, -3),
    makeLv7IneqParen("eq7_10", -3, -2, "＞", -1, -5),
    {
      id: "eq7_11", level: 7, isInequality: true,
      topic: "小数を含む不等式①", ruleTag: "両辺×10 で整数化",
      prompt: "両辺に 10 を掛けて整数にしてから不等式を解きましょう。",
      equation: "0.3x − 1.2 ＞ 0.1x ＋ 0.4",
      balance: null,
      steps: [
        { label: "STEP 1｜両辺を 10倍する", instruction: "両辺×10 で 3x − 12 ＞ x ＋ □。右辺の数字を書こう", prefix: "3x − 12 ＞ x ＋ ", suffix: "", placeholder: "0.4 × 10", answer: "4", inputMode: "number", hint: "0.4 × 10 ＝ 4 です。" },
        { label: "STEP 2｜移項して整理する", instruction: "2x ＞ □ の右辺を計算しよう", prefix: "2x ＞ ", suffix: "", placeholder: "右辺の値", answer: "16", inputMode: "number", hint: "4 ＋ 12 ＝ 16 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 2 で割って解こう", prefix: "x ＞ ", suffix: "", placeholder: "境界の数", answer: "8", inputMode: "number", hint: "16 ÷ 2 ＝ 8 なので x ＞ 8 です。" }
      ],
      finalAnswer: "8", finalRelation: "＞", finalInputMode: "number",
      exp: "両辺×10 で 3x − 12 ＞ x ＋ 4 → 2x ＞ 16 → x ＞ 8 です。"
    },
    {
      id: "eq7_12", level: 7, isInequality: true,
      topic: "小数を含む不等式②（向き逆転）", ruleTag: "×10 → 負の数で向き逆転",
      prompt: "両辺を 10倍してから解き、負の係数に注意して答えましょう。",
      equation: "0.2x ＋ 1.5 ≦ 0.5x − 0.3",
      balance: null,
      steps: [
        { label: "STEP 1｜10倍して移項する", instruction: "2x ＋ 15 ≦ 5x − 3 を移項して −3x ≦ □ を求めよう", prefix: "−3x ≦ ", suffix: "", placeholder: "右辺の値", answer: "-18", inputMode: "number", hint: "−3 − 15 ＝ −18 です。" },
        { label: "STEP 2｜負の −3 で割る（向き逆転！）", instruction: "−3x ≦ −18 の正しい解を選ぼう", inputMode: "choice", choices: ["x ≧ 6", "x ≦ 6", "x ≧ −6", "x ≦ −6"], answer: "x ≧ 6", hint: "負の数 −3 で割るので ≦ → ≧ に逆転！(−18) ÷ (−3) ＝ 6！" }
      ],
      finalAnswer: "6", finalRelation: "≧", finalInputMode: "number",
      exp: "両辺×10 で 2x ＋ 15 ≦ 5x − 3 → −3x ≦ −18 → 向き逆転で x ≧ 6 です。"
    },
    {
      id: "eq7_13", level: 7, isInequality: true,
      topic: "分数を含む不等式①", ruleTag: "両辺×6 で分母を払う",
      prompt: "分母の最小公倍数 6 を両辺に掛けて整数にしてから解きましょう。",
      equation: "[[x ＋ 1|2]] − [[x − 2|3]] ≧ 2",
      balance: null,
      steps: [
        { label: "STEP 1｜両辺に 6 を掛けて展開・整理", instruction: "3(x ＋ 1) − 2(x − 2) ≧ 12 → 3x ＋ 3 − 2x ＋ 4 ≧ 12。左辺の数字の和は？", prefix: "x ＋ ", suffix: " ≧ 12", placeholder: "3 ＋ 4", answer: "7", inputMode: "number", hint: "−2 × (−2) ＝ ＋4 に注意！3 ＋ 4 ＝ 7 です。" },
        { label: "STEP 2｜移項して解く", instruction: "x ＋ 7 ≧ 12 から x の範囲を求めよう", prefix: "x ≧ ", suffix: "", placeholder: "境界の数", answer: "5", inputMode: "number", hint: "12 − 7 ＝ 5 なので x ≧ 5 です。" }
      ],
      finalAnswer: "5", finalRelation: "≧", finalInputMode: "number",
      exp: "両辺×6 で 3(x＋1) − 2(x−2) ≧ 12 → x ＋ 7 ≧ 12 → x ≧ 5 です。"
    },
    {
      id: "eq7_14", level: 7, isInequality: true,
      topic: "分数を含む不等式②（分数解）", ruleTag: "両辺×12 → 既約分数で答える",
      prompt: "分母を払って整理し、答えを分数（分子/分母）で求めましょう。",
      equation: "[[2x − 1|3]] ＜ [[x ＋ 2|4]]",
      balance: null,
      steps: [
        { label: "STEP 1｜両辺×12 で展開・移項", instruction: "4(2x − 1) ＜ 3(x ＋ 2) → 8x − 4 ＜ 3x ＋ 6 を整理して 5x ＜ □", prefix: "5x ＜ ", suffix: "", placeholder: "右辺の値", answer: "10", inputMode: "number", hint: "6 ＋ 4 ＝ 10 です。" },
        { label: "STEP 2｜解を求める", instruction: "両辺を 5 で割って解こう", prefix: "x ＜ ", suffix: "", placeholder: "境界の数", answer: "2", inputMode: "number", hint: "10 ÷ 5 ＝ 2 なので x ＜ 2 です。" }
      ],
      finalAnswer: "2", finalRelation: "＜", finalInputMode: "number",
      exp: "両辺×12 で 4(2x−1) ＜ 3(x＋2) → 8x − 4 ＜ 3x ＋ 6 → 5x ＜ 10 → x ＜ 2 です。"
    },
    {
      id: "eq7_15", level: 7, isInequality: true,
      topic: "連立1次不等式①（基本の共通範囲）", ruleTag: "2本をそれぞれ解いて共通範囲",
      prompt: "次の連立不等式を解きましょう。",
      equation: "2x − 1 ＞ 3 かつ 3x ＋ 2 ≦ 17",
      balance: null,
      steps: [
        { label: "STEP 1｜1つ目の不等式を解く", instruction: "2x − 1 ＞ 3 を解いて x ＞ □ を求めよう", prefix: "x ＞ ", suffix: "", placeholder: "境界の数", answer: "2", inputMode: "number", hint: "2x ＞ 4 → x ＞ 2 です。" },
        { label: "STEP 2｜2つ目の不等式を解く", instruction: "3x ＋ 2 ≦ 17 を解いて x ≦ □ を求めよう", prefix: "x ≦ ", suffix: "", placeholder: "境界の数", answer: "5", inputMode: "number", hint: "3x ≦ 15 → x ≦ 5 です。" },
        { label: "STEP 3｜共通範囲を選ぶ", instruction: "x ＞ 2 と x ≦ 5 の共通範囲を選ぼう", inputMode: "choice", choices: ["2 ＜ x ≦ 5", "2 ≦ x ＜ 5", "x ＞ 5", "x ≦ 2"], answer: "2 ＜ x ≦ 5", hint: "2より大きく（白丸）、5以下（黒丸）なので 2 ＜ x ≦ 5！" }
      ],
      finalAnswer: "2 ＜ x ≦ 5", finalDisplay: "2 ＜ x ≦ 5", finalInputMode: "choice",
      directChoices: ["2 ＜ x ≦ 5", "2 ≦ x ＜ 5", "x ＞ 5", "x ≦ 2"],
      exp: "①より x ＞ 2、②より x ≦ 5。数直線で共通範囲をとると 2 ＜ x ≦ 5 です。"
    },
    {
      id: "eq7_16", level: 7, isInequality: true,
      topic: "連立1次不等式②（負の係数を含む）", ruleTag: "向き逆転＋共通範囲",
      prompt: "次の連立不等式を解きましょう。",
      equation: "−2x ＋ 5 ≦ 7 かつ 4x − 3 ＜ x ＋ 9",
      balance: null,
      steps: [
        { label: "STEP 1｜1つ目の不等式を解く（向き逆転！）", instruction: "−2x ≦ 2 の両辺を −2 で割ると x ≧ □", prefix: "x ≧ ", suffix: "", placeholder: "境界の数", answer: "-1", inputMode: "number", hint: "負の数 −2 で割ると向き逆転！ x ≧ −1 です。" },
        { label: "STEP 2｜2つ目の不等式を解く", instruction: "3x ＜ 12 より x ＜ □ を求めよう", prefix: "x ＜ ", suffix: "", placeholder: "境界の数", answer: "4", inputMode: "number", hint: "12 ÷ 3 ＝ 4 → x ＜ 4 です。" },
        { label: "STEP 3｜共通範囲を選ぶ", instruction: "x ≧ −1 と x ＜ 4 の共通範囲を選ぼう", inputMode: "choice", choices: ["−1 ≦ x ＜ 4", "−1 ＜ x ≦ 4", "x ＜ −1", "x ≧ 4"], answer: "−1 ≦ x ＜ 4", hint: "−1以上（黒丸）かつ 4未満（白丸）なので −1 ≦ x ＜ 4！" }
      ],
      finalAnswer: "−1 ≦ x ＜ 4", finalDisplay: "−1 ≦ x ＜ 4", finalInputMode: "choice",
      directChoices: ["−1 ≦ x ＜ 4", "−1 ＜ x ≦ 4", "x ＜ −1", "x ≧ 4"],
      exp: "①より −2x ≦ 2 → x ≧ −1、②より 3x ＜ 12 → x ＜ 4。共通範囲は −1 ≦ x ＜ 4 です。"
    },
    {
      id: "eq7_17", level: 7, isInequality: true,
      topic: "連立1次不等式③（A ＜ B ＜ C 型）", ruleTag: "左と真ん中・真ん中と右に分ける",
      prompt: "A ＜ B ≦ C の形は「左と真ん中」「真ん中と右」の2本に分けて解きましょう。",
      equation: "−1 ＜ 2x − 3 ≦ 7",
      balance: null,
      steps: [
        { label: "STEP 1｜左の2つ（−1 ＜ 2x − 3）を解く", instruction: "2 ＜ 2x より x ＞ □ を求めよう", prefix: "x ＞ ", suffix: "", placeholder: "境界の数", answer: "1", inputMode: "number", hint: "各辺に ＋3 してもOK！ 2 ＜ 2x ≦ 10 → 2で割って 1 ＜ x！" },
        { label: "STEP 2｜右の2つ（2x − 3 ≦ 7）を解く", instruction: "2x ≦ 10 より x ≦ □ を求めよう", prefix: "x ≦ ", suffix: "", placeholder: "境界の数", answer: "5", inputMode: "number", hint: "10 ÷ 2 ＝ 5 → x ≦ 5 です。" },
        { label: "STEP 3｜連立不等式の解を選ぶ", instruction: "−1 ＜ 2x − 3 ≦ 7 の解を選ぼう", inputMode: "choice", choices: ["1 ＜ x ≦ 5", "1 ≦ x ＜ 5", "−2 ＜ x ≦ 2", "2 ＜ x ≦ 10"], answer: "1 ＜ x ≦ 5", hint: "各辺に 3 を足して 2 ＜ 2x ≦ 10、各辺を 2 で割ると一発で 1 ＜ x ≦ 5！" }
      ],
      finalAnswer: "1 ＜ x ≦ 5", finalDisplay: "1 ＜ x ≦ 5", finalInputMode: "choice",
      directChoices: ["1 ＜ x ≦ 5", "1 ≦ x ＜ 5", "−2 ＜ x ≦ 2", "2 ＜ x ≦ 10"],
      exp: "各辺に 3 を足して 2 ＜ 2x ≦ 10、正の 2 で割って 1 ＜ x ≦ 5 です。"
    },
    {
      id: "eq7_18", level: 7, isInequality: true,
      topic: "不等式を満たす最大の整数", ruleTag: "分数を小数イメージで確認",
      prompt: "次の1次不等式を満たす最大の整数 x を求めましょう。",
      equation: "3x − 4 ＜ 9",
      balance: null,
      steps: [
        { label: "STEP 1｜不等式を解く（分数）", instruction: "3x ＜ 13 の解を分数（分子/分母）で書こう", prefix: "x ＜ ", suffix: "", placeholder: "例：13/3", answer: "13/3", inputMode: "fraction", hint: "9 ＋ 4 ＝ 13 なので x ＜ 13/3 です。" },
        { label: "STEP 2｜最大の整数を求める", instruction: "13/3 ＝ 4.33… より小さい最大の整数 x を書こう", prefix: "最大の整数 x ＝ ", suffix: "", placeholder: "整数", answer: "4", inputMode: "number", hint: "4 ＜ 4.33… ＜ 5 なので、最大の整数は 4 です！" }
      ],
      finalAnswer: "4", finalDisplay: "最大の整数 4", finalInputMode: "number",
      exp: "3x ＜ 13 → x ＜ [[13|3]]（＝4.33…）。これを満たす最大の整数は 4 です。"
    },
    {
      id: "eq7_19", level: 7, isInequality: true,
      topic: "不等式を満たす最小の整数", ruleTag: "≦・≧ と ＜・＞ の境界に注意！",
      prompt: "次の1次不等式を満たす最小の整数 x を求めましょう。",
      equation: "5x − 2 ≧ 16",
      balance: null,
      steps: [
        { label: "STEP 1｜不等式を解く（分数）", instruction: "5x ≧ 18 の解を分数（分子/分母）で書こう", prefix: "x ≧ ", suffix: "", placeholder: "例：18/5", answer: "18/5", inputMode: "fraction", hint: "16 ＋ 2 ＝ 18 なので x ≧ 18/5 です。" },
        { label: "STEP 2｜最小の整数を求める", instruction: "18/5 ＝ 3.6 以上となる最小の整数 x を書こう", prefix: "最小の整数 x ＝ ", suffix: "", placeholder: "整数", answer: "4", inputMode: "number", hint: "3 ＜ 3.6 ＜ 4 なので、3.6以上の最小の整数は 4 です！" }
      ],
      finalAnswer: "4", finalDisplay: "最小の整数 4", finalInputMode: "number",
      exp: "5x ≧ 18 → x ≧ [[18|5]]（＝3.6）。これを満たす最小の整数は 4 です。"
    },
    {
      id: "eq7_20", level: 7, isInequality: true,
      topic: "ちょうど割り切れる境界の整数解（ひっかけ注意！）", ruleTag: "＜ は境界を含まない！",
      prompt: "次の1次不等式を満たす最大の整数 x を求めましょう（＝がつかないことに注意！）。",
      equation: "−2x ＋ 15 ＞ 5",
      balance: null,
      steps: [
        { label: "STEP 1｜負の係数で解く（向き逆転！）", instruction: "−2x ＞ −10 を解くと x ＜ □", prefix: "x ＜ ", suffix: "", placeholder: "境界の数", answer: "5", inputMode: "number", hint: "−2x ＞ −10 → 向き逆転で x ＜ 5 です。" },
        { label: "STEP 2｜最大の整数を求める", instruction: "x ＜ 5（5は含まない！）を満たす最大の整数 x を書こう", prefix: "最大の整数 x ＝ ", suffix: "", placeholder: "整数", answer: "4", inputMode: "number", hint: "5 は含まれないので、最大の整数は 4 です！" }
      ],
      finalAnswer: "4", finalDisplay: "最大の整数 4", finalInputMode: "number",
      exp: "−2x ＞ −10 → x ＜ 5。＜ は 5 を含まないため、最大の整数は 4 です。"
    },

    // ==================== Level 8 (30問)：方程式・不等式の文章題（方程式20問＋不等式10問） ====================
    {
      id: "eq8_01", level: 8, topic: "【方程式】代金とおつり", ruleTag: "代金 ＝ 出した額 − おつり",
      prompt: "1個 120円のりんごを x 個と 150円の箱を 1つ買って 1000円を出したところ、おつりが 130円でした。りんごは何個買いましたか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "問題文の関係を表す正しい方程式を選ぼう", inputMode: "choice", choices: ["120x ＋ 150 ＝ 1000 − 130", "120x − 150 ＝ 1000 ＋ 130", "120(x ＋ 150) ＝ 870", "120x ＋ 130 ＝ 1000 − 150"], answer: "120x ＋ 150 ＝ 1000 − 130", hint: "代金（120x ＋ 150円）は、1000円からおつり 130円を引いた 870円に等しい！" },
        { label: "STEP 2｜移項して整理する", instruction: "120x ＋ 150 ＝ 870 から ＋150 を移項しよう", prefix: "120x ＝ ", suffix: "", placeholder: "右辺の値", answer: "720", inputMode: "number", hint: "870 − 150 ＝ 720 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 120 で割って個数を求めよう", prefix: "x ＝ ", suffix: " 個", placeholder: "個数", answer: "6", inputMode: "number", hint: "720 ÷ 120 ＝ 6個です。" }
      ],
      finalAnswer: "6", finalUnit: "個", finalInputMode: "number",
      exp: "120x ＋ 150 ＝ 870 → 120x ＝ 720 → x ＝ 6個です。"
    },
    {
      id: "eq8_02", level: 8, topic: "【方程式】2種類の買い物", ruleTag: "もう一方は (合計 − x)",
      prompt: "1個 80円のみかんと 1個 130円のりんごを合わせて 10個買い、代金は 1050円でした。りんごの個数を x 個として求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "りんごを x 個、みかんを (10 − x) 個として正しい式を選ぼう", inputMode: "choice", choices: ["130x ＋ 80(10 − x) ＝ 1050", "80x ＋ 130(10 − x) ＝ 1050", "130x ＋ 80x ＝ 1050", "(130 ＋ 80)x ＝ 1050"], answer: "130x ＋ 80(10 − x) ＝ 1050", hint: "りんごは 130x 円、みかんは 80(10 − x) 円で、合計が 1050円！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "130x ＋ 800 − 80x ＝ 1050 を整理しよう", prefix: "50x ＝ ", suffix: "", placeholder: "右辺の値", answer: "250", inputMode: "number", hint: "1050 − 800 ＝ 250 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 50 で割ってりんごの個数を求めよう", prefix: "x ＝ ", suffix: " 個", placeholder: "個数", answer: "5", inputMode: "number", hint: "250 ÷ 50 ＝ 5個です。" }
      ],
      finalAnswer: "5", finalUnit: "個", finalInputMode: "number",
      exp: "130x ＋ 800 − 80x ＝ 1050 → 50x ＝ 250 → x ＝ 5個です。"
    },
    {
      id: "eq8_03", level: 8, topic: "【方程式】過不足の問題①（みかん）", ruleTag: "総数 ＝ 総数",
      prompt: "生徒 x 人にみかんを 4個ずつ配ると 5個あまり、5個ずつ配ると 3個足りません。生徒は何人いますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "みかんの総数を 2通りで表した方程式を選ぼう", inputMode: "choice", choices: ["4x ＋ 5 ＝ 5x − 3", "4x − 5 ＝ 5x ＋ 3", "4x ＋ 5 ＝ 5x ＋ 3", "5x − 5 ＝ 4x ＋ 3"], answer: "4x ＋ 5 ＝ 5x − 3", hint: "「5個あまる」は ＋5、「3個足りない」は −3 でみかんの総数を表します！" },
        { label: "STEP 2｜移項して整理する", instruction: "4x − 5x ＝ −3 − 5 を計算しよう", prefix: "−x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-8", inputMode: "number", hint: "−3 − 5 ＝ −8 です。" },
        { label: "STEP 3｜答えを求める", instruction: "生徒の人数 x を求めよう", prefix: "x ＝ ", suffix: " 人", placeholder: "人数", answer: "8", inputMode: "number", hint: "x ＝ 8人です（みかんは 37個）。" }
      ],
      finalAnswer: "8", finalUnit: "人", finalInputMode: "number",
      exp: "4x ＋ 5 ＝ 5x − 3 → −x ＝ −8 → x ＝ 8人です。"
    },
    {
      id: "eq8_04", level: 8, topic: "【方程式】過不足の問題②（えんぴつ）", ruleTag: "総数 ＝ 総数",
      prompt: "子ども x 人にえんぴつを 3本ずつ配ると 12本あまり、5本ずつ配ると 4本足りません。子どもは何人いますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "えんぴつの総数で等式を作ろう", inputMode: "choice", choices: ["3x ＋ 12 ＝ 5x − 4", "3x − 12 ＝ 5x ＋ 4", "3x ＋ 4 ＝ 5x − 12", "3x ＋ 12 ＝ 5x ＋ 4"], answer: "3x ＋ 12 ＝ 5x − 4", hint: "3本ずつで 12本あまり＝3x＋12、5本ずつで 4本不足＝5x−4！" },
        { label: "STEP 2｜移項して整理する", instruction: "3x − 5x ＝ −4 − 12 を計算しよう", prefix: "−2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-16", inputMode: "number", hint: "−4 − 12 ＝ −16 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を −2 で割って人数を求めよう", prefix: "x ＝ ", suffix: " 人", placeholder: "人数", answer: "8", inputMode: "number", hint: "(−16) ÷ (−2) ＝ 8人です。" }
      ],
      finalAnswer: "8", finalUnit: "人", finalInputMode: "number",
      exp: "3x ＋ 12 ＝ 5x − 4 → −2x ＝ −16 → x ＝ 8人です。"
    },
    {
      id: "eq8_05", level: 8, topic: "【方程式】過不足の問題③（長いす）", ruleTag: "生徒の総数で ＝",
      prompt: "長いす x 脚に 5人ずつ座ると 6人が座れず、6人ずつ座ると最後のいすに 2人だけ座り空のいすはありませんでした。長いすは何脚ですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "6人ずつ座ったいすは (x − 1) 脚。正しい方程式を選ぼう", inputMode: "choice", choices: ["5x ＋ 6 ＝ 6(x − 1) ＋ 2", "5x − 6 ＝ 6x ＋ 2", "5x ＋ 6 ＝ 6x − 2", "5(x ＋ 6) ＝ 6(x − 1) ＋ 2"], answer: "5x ＋ 6 ＝ 6(x − 1) ＋ 2", hint: "6人満席が (x−1) 脚と最後の 2人で 6(x−1) ＋ 2 人！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "5x ＋ 6 ＝ 6x − 4 を移項して −x ＝ □ を計算しよう", prefix: "−x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-10", inputMode: "number", hint: "−4 − 6 ＝ −10 です。" },
        { label: "STEP 3｜答えを求める", instruction: "長いすの数 x を求めよう", prefix: "x ＝ ", suffix: " 脚", placeholder: "脚数", answer: "10", inputMode: "number", hint: "x ＝ 10脚です（生徒 56人）。" }
      ],
      finalAnswer: "10", finalUnit: "脚", finalInputMode: "number",
      exp: "5x ＋ 6 ＝ 6x − 6 ＋ 2 → 5x ＋ 6 ＝ 6x − 4 → −x ＝ −10 → x ＝ 10脚です。"
    },
    {
      id: "eq8_06", level: 8, topic: "【方程式】速さ①（追いつき）", ruleTag: "進んだ道のりが等しい",
      prompt: "弟が分速 60 m で家を出発してから 10分後に、兄が分速 180 m で追いかけました。兄が出発してから x 分後に追いつくとき、x を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "弟は (x ＋ 10) 分間歩いています。正しい方程式を選ぼう", inputMode: "choice", choices: ["60(x ＋ 10) ＝ 180x", "60x ＝ 180(x ＋ 10)", "60x ＋ 10 ＝ 180x", "180x ＋ 60x ＝ 10"], answer: "60(x ＋ 10) ＝ 180x", hint: "弟の道のり 60(x ＋ 10) ＝ 兄の道のり 180x！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "60x ＋ 600 ＝ 180x を移項して −120x ＝ □ を求めよう", prefix: "−120x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-600", inputMode: "number", hint: "60x − 180x ＝ −600 です。" },
        { label: "STEP 3｜答えを求める", instruction: "何分後に追いつくか求めよう", prefix: "x ＝ ", suffix: " 分後", placeholder: "分数", answer: "5", inputMode: "number", hint: "(−600) ÷ (−120) ＝ 5分後です。" }
      ],
      finalAnswer: "5", finalUnit: "分後", finalInputMode: "number",
      exp: "60(x ＋ 10) ＝ 180x → 600 ＝ 120x → x ＝ 5分後です。"
    },
    {
      id: "eq8_07", level: 8, topic: "【方程式】速さ②（池のまわり・出会い）", ruleTag: "道のりの和 ＝ 1周",
      prompt: "1周 1200 m の池を、Aさんは分速 70 m、Bさんは分速 80 m で同時に反対方向へ出発しました。2人が初めて出会うのは x 分後です。x を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "2人が進んだ道のりの合計が 1200 m になる式を選ぼう", inputMode: "choice", choices: ["70x ＋ 80x ＝ 1200", "80x − 70x ＝ 1200", "(80 ＋ 70) ÷ x ＝ 1200", "70x ＝ 80x ＋ 1200"], answer: "70x ＋ 80x ＝ 1200", hint: "反対方向に出会うときは「2人の道のりの和 ＝ 1周」！", },
        { label: "STEP 2｜左辺をまとめる（数字＋文字）", instruction: "70x ＋ 80x をまとめた項（例：150x）を書こう", prefix: "", suffix: " ＝ 1200", placeholder: "例：150x", answer: "150x", inputMode: "term", hint: "70x ＋ 80x ＝ 150x です。" },
        { label: "STEP 3｜答えを求める", instruction: "1200 ÷ 150 を計算しよう", prefix: "x ＝ ", suffix: " 分後", placeholder: "分数", answer: "8", inputMode: "number", hint: "1200 ÷ 150 ＝ 8分後です。" }
      ],
      finalAnswer: "8", finalUnit: "分後", finalInputMode: "number",
      exp: "70x ＋ 80x ＝ 1200 → 150x ＝ 1200 → x ＝ 8分後です。"
    },
    {
      id: "eq8_08", level: 8, topic: "【方程式】速さ③（往復の道のり）", ruleTag: "行き時間 ＋ 帰り時間 ＝ 合計時間",
      prompt: "家から駅まで往復するのに、行きは時速 4 km、帰りは時速 6 km で歩いたところ、合わせて 2.5時間（[[5|2]]時間）かかりました。片道を x km として求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "時間 ＝ 道のり ÷ 速さ で正しい方程式を選ぼう", inputMode: "choice", choices: ["[[x|4]] ＋ [[x|6]] ＝ [[5|2]]", "4x ＋ 6x ＝ [[5|2]]", "[[4|x]] ＋ [[6|x]] ＝ [[5|2]]", "[[x|4]] − [[x|6]] ＝ [[5|2]]"], answer: "[[x|4]] ＋ [[x|6]] ＝ [[5|2]]", hint: "行き [[x|4]] 時間 ＋ 帰り [[x|6]] 時間 ＝ [[5|2]] 時間！" },
        { label: "STEP 2｜両辺に 12 を掛けて整理（数字＋文字）", instruction: "両辺×12 で 3x ＋ 2x ＝ 30。左辺をまとめた項（例：5x）を書こう", prefix: "", suffix: " ＝ 30", placeholder: "例：5x", answer: "5x", inputMode: "term", hint: "3x ＋ 2x ＝ 5x です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 5 で割って片道の距離を求めよう", prefix: "x ＝ ", suffix: " km", placeholder: "距離", answer: "6", inputMode: "number", hint: "30 ÷ 5 ＝ 6 km です。" }
      ],
      finalAnswer: "6", finalUnit: "km", finalInputMode: "number",
      exp: "両辺×12 で 3x ＋ 2x ＝ 30 → 5x ＝ 30 → x ＝ 6 km です。"
    },
    {
      id: "eq8_09", level: 8, topic: "【方程式】年齢の問題", ruleTag: "x 年後は両方 ＋x 歳",
      prompt: "現在、父は 38歳、子は 10歳です。父の年齢が子の年齢のちょうど 3倍になるのは x 年後です。x を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "x 年後の父は (38 ＋ x)歳、子は (10 ＋ x)歳。正しい式を選ぼう", inputMode: "choice", choices: ["38 ＋ x ＝ 3(10 ＋ x)", "3(38 ＋ x) ＝ 10 ＋ x", "38 ＋ x ＝ 3 × 10 ＋ x", "38 − x ＝ 3(10 − x)"], answer: "38 ＋ x ＝ 3(10 ＋ x)", hint: "父の年齢 ＝ 3 × 子の年齢 なので 38 ＋ x ＝ 3(10 ＋ x)！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "38 ＋ x ＝ 30 ＋ 3x → −2x ＝ □ を求めよう", prefix: "−2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-8", inputMode: "number", hint: "30 − 38 ＝ −8 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を −2 で割って x を求めよう", prefix: "x ＝ ", suffix: " 年後", placeholder: "年数", answer: "4", inputMode: "number", hint: "(−8) ÷ (−2) ＝ 4年後です（父42歳、子14歳）。" }
      ],
      finalAnswer: "4", finalUnit: "年後", finalInputMode: "number",
      exp: "38 ＋ x ＝ 30 ＋ 3x → −2x ＝ −8 → x ＝ 4年後です。"
    },
    {
      id: "eq8_10", level: 8, topic: "【方程式】連続する3つの整数", ruleTag: "真ん中を x とすると x−1, x, x＋1",
      prompt: "連続する 3つの整数の和が 57 になります。真ん中の整数を x として、x の値を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "3つの整数 (x − 1), x, (x ＋ 1) の和が 57 になる式を選ぼう", inputMode: "choice", choices: ["(x − 1) ＋ x ＋ (x ＋ 1) ＝ 57", "x ＋ (x ＋ 2) ＋ (x ＋ 4) ＝ 57", "x × 3 ＋ 1 ＝ 57", "(x − 1) × x × (x ＋ 1) ＝ 57"], answer: "(x − 1) ＋ x ＋ (x ＋ 1) ＝ 57", hint: "−1 と ＋1 が打ち消し合って 3x ＝ 57 になります！" },
        { label: "STEP 2｜答えを求める", instruction: "3x ＝ 57 の両辺を 3 で割って真ん中の数 x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "真ん中の数", answer: "19", inputMode: "number", hint: "57 ÷ 3 ＝ 19 です（3整数は 18, 19, 20）。" }
      ],
      finalAnswer: "19", finalUnit: "", finalInputMode: "number",
      exp: "(x − 1) ＋ x ＋ (x ＋ 1) ＝ 57 → 3x ＝ 57 → x ＝ 19 です。"
    },
    {
      id: "eq8_11", level: 8, topic: "【方程式】長方形の周の長さ", ruleTag: "周 ＝ 2 × (縦 ＋ 横)",
      prompt: "横の長さが縦より 4 cm 長い長方形があり、周の長さが 36 cm です。縦の長さを x cm として求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "縦 x cm、横 (x ＋ 4) cm の周の長さが 36 cm になる式を選ぼう", inputMode: "choice", choices: ["2{x ＋ (x ＋ 4)} ＝ 36", "x ＋ (x ＋ 4) ＝ 36", "x(x ＋ 4) ＝ 36", "2(x ＋ 4) ＝ 36"], answer: "2{x ＋ (x ＋ 4)} ＝ 36", hint: "周の長さは縦2本＋横2本なので 2(2x ＋ 4) ＝ 36！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "4x ＋ 8 ＝ 36 から ＋8 を移項しよう", prefix: "4x ＝ ", suffix: "", placeholder: "右辺の値", answer: "28", inputMode: "number", hint: "36 − 8 ＝ 28 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 4 で割って縦の長さを求めよう", prefix: "x ＝ ", suffix: " cm", placeholder: "縦の長さ", answer: "7", inputMode: "number", hint: "28 ÷ 4 ＝ 7 cm です（横は 11 cm）。" }
      ],
      finalAnswer: "7", finalUnit: "cm", finalInputMode: "number",
      exp: "2(2x ＋ 4) ＝ 36 → 4x ＋ 8 ＝ 36 → 4x ＝ 28 → x ＝ 7 cm です。"
    },
    {
      id: "eq8_12", level: 8, topic: "【方程式】ある数の計算（数の問題）", ruleTag: "文章をそのまま数式に翻訳",
      prompt: "ある数 x を 4倍して 5を引いた数は、もとの数 x に 13を足した数と等しくなります。ある数 x を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "文章をそのまま方程式に直したものを選ぼう", inputMode: "choice", choices: ["4x − 5 ＝ x ＋ 13", "4(x − 5) ＝ x ＋ 13", "4x ＋ 5 ＝ x − 13", "x − 5 ＝ 4(x ＋ 13)"], answer: "4x − 5 ＝ x ＋ 13", hint: "「x を 4倍して 5を引く」＝ 4x − 5、「x に 13を足す」＝ x ＋ 13！" },
        { label: "STEP 2｜移項して整理する", instruction: "x を左へ、−5 を右へ移項しよう", prefix: "3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "18", inputMode: "number", hint: "13 ＋ 5 ＝ 18 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 3 で割って x を求めよう", prefix: "x ＝ ", suffix: "", placeholder: "ある数 x", answer: "6", inputMode: "number", hint: "18 ÷ 3 ＝ 6 です。" }
      ],
      finalAnswer: "6", finalUnit: "", finalInputMode: "number",
      exp: "4x − 5 ＝ x ＋ 13 → 3x ＝ 18 → x ＝ 6 です。"
    },
    {
      id: "eq8_13", level: 8, topic: "【方程式】所持金のやりとり", ruleTag: "もらう ＋x、あげる −x",
      prompt: "兄は 2400円、弟は 900円持っています。兄が弟に x 円渡したところ、兄の残金が弟の所持金のちょうど 2倍になりました。渡した金額 x を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "渡した後の兄は (2400 − x)円、弟は (900 ＋ x)円。正しい式を選ぼう", inputMode: "choice", choices: ["2400 − x ＝ 2(900 ＋ x)", "2400 ＋ x ＝ 2(900 − x)", "2(2400 − x) ＝ 900 ＋ x", "2400 − x ＝ 2 × 900 ＋ x"], answer: "2400 − x ＝ 2(900 ＋ x)", hint: "兄の残金 ＝ 2 × 弟の所持金！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "2400 − x ＝ 1800 ＋ 2x → −3x ＝ □ を求めよう", prefix: "−3x ＝ ", suffix: "", placeholder: "右辺の値", answer: "-600", inputMode: "number", hint: "1800 − 2400 ＝ −600 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を −3 で割って金額を求めよう", prefix: "x ＝ ", suffix: " 円", placeholder: "金額", answer: "200", inputMode: "number", hint: "(−600) ÷ (−3) ＝ 200円です（兄2200円、弟1100円）。" }
      ],
      finalAnswer: "200", finalUnit: "円", finalInputMode: "number",
      exp: "2400 − x ＝ 1800 ＋ 2x → −3x ＝ −600 → x ＝ 200円です。"
    },
    {
      id: "eq8_14", level: 8, topic: "【方程式】割合と割引（％引き）", ruleTag: "20％引き ＝ 0.8倍",
      prompt: "定価 x 円のシャツを 20％引きで買ったところ、代金は 1600円でした。定価 x 円を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "20％引きは元の 80％（0.8倍）。正しい式を選ぼう", inputMode: "choice", choices: ["0.8x ＝ 1600", "0.2x ＝ 1600", "1.2x ＝ 1600", "x − 20 ＝ 1600"], answer: "0.8x ＝ 1600", hint: "100％ − 20％ ＝ 80％ ＝ 0.8倍！" },
        { label: "STEP 2｜両辺を 10倍して解く", instruction: "8x ＝ 16000 の両辺を 8 で割って定価を求めよう", prefix: "x ＝ ", suffix: " 円", placeholder: "定価", answer: "2000", inputMode: "number", hint: "16000 ÷ 8 ＝ 2000円です。" }
      ],
      finalAnswer: "2000", finalUnit: "円", finalInputMode: "number",
      exp: "0.8x ＝ 1600 → 8x ＝ 16000 → x ＝ 2000円です。"
    },
    {
      id: "eq8_15", level: 8, topic: "【方程式】原価と定価・利益", ruleTag: "売値 − 原価 ＝ 利益",
      prompt: "原価 x 円の品物に 3割の利益を見込んで定価をつけましたが、売れなかったので定価から 150円引きで売ったところ、利益は 90円でした。原価 x 円を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "定価は 1.3x 円、売値は (1.3x − 150)円。売値 − 原価 ＝ 90 の式を選ぼう", inputMode: "choice", choices: ["(1.3x − 150) − x ＝ 90", "1.3x − 150 ＝ 90", "0.3x ＋ 150 ＝ 90", "1.3x ＋ 90 ＝ x ＋ 150"], answer: "(1.3x − 150) − x ＝ 90", hint: "売値 (1.3x − 150) から原価 x を引いた額が利益 90円！" },
        { label: "STEP 2｜整理して 10倍する", instruction: "0.3x − 150 ＝ 90 → 0.3x ＝ 240 → 3x ＝ □", prefix: "3x ＝ ", suffix: "", placeholder: "240 × 10", answer: "2400", inputMode: "number", hint: "240 × 10 ＝ 2400 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 3 で割って原価を求めよう", prefix: "x ＝ ", suffix: " 円", placeholder: "原価", answer: "800", inputMode: "number", hint: "2400 ÷ 3 ＝ 800円です。" }
      ],
      finalAnswer: "800", finalUnit: "円", finalInputMode: "number",
      exp: "0.3x − 150 ＝ 90 → 0.3x ＝ 240 → 3x ＝ 2400 → x ＝ 800円です。"
    },
    {
      id: "eq8_16", level: 8, topic: "【方程式】平均点の問題", ruleTag: "合計点 ＝ 平均点 × 回数",
      prompt: "これまで 3回の数学テストの平均点が 72点でした。4回目に x 点をとって、4回の平均点をちょうど 75点にするには、4回目に何点とればよいですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "4回の合計点（72×3 ＋ x）が 75×4 に等しい式を選ぼう", inputMode: "choice", choices: ["72 × 3 ＋ x ＝ 75 × 4", "72 ＋ x ＝ 75 × 4", "(72 ＋ x) ÷ 2 ＝ 75", "75 × 3 ＋ x ＝ 72 × 4"], answer: "72 × 3 ＋ x ＝ 75 × 4", hint: "3回までの合計は 72×3＝216点、4回合計の目標は 75×4＝300点！" },
        { label: "STEP 2｜答えを求める", instruction: "216 ＋ x ＝ 300 を移項して x を求めよう", prefix: "x ＝ ", suffix: " 点", placeholder: "点数", answer: "84", inputMode: "number", hint: "300 − 216 ＝ 84点です。" }
      ],
      finalAnswer: "84", finalUnit: "点", finalInputMode: "number",
      exp: "216 ＋ x ＝ 300 → x ＝ 84点です。"
    },
    {
      id: "eq8_17", level: 8, topic: "【方程式】比例式の文章題（配合）", ruleTag: "比が等しい → 外×外＝内×内",
      prompt: "コーヒーと牛乳を 2 : 3 の割合で混ぜてカフェオレを作ります。牛乳が 180 mL のとき、コーヒーを x mL として求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜比例式を立てる", instruction: "コーヒー : 牛乳 ＝ 2 : 3 を表す比例式を選ぼう", inputMode: "choice", choices: ["x : 180 ＝ 2 : 3", "x : 180 ＝ 3 : 2", "180 : x ＝ 2 : 3", "2x ＝ 3 × 180"], answer: "x : 180 ＝ 2 : 3", hint: "コーヒーが前、牛乳が後ろなので x : 180 ＝ 2 : 3！" },
        { label: "STEP 2｜外項の積 ＝ 内項の積", instruction: "3x ＝ 180 × 2 を計算しよう", prefix: "3x ＝ ", suffix: "", placeholder: "180 × 2", answer: "360", inputMode: "number", hint: "180 × 2 ＝ 360 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 3 で割ってコーヒーの量を求めよう", prefix: "x ＝ ", suffix: " mL", placeholder: "mL", answer: "120", inputMode: "number", hint: "360 ÷ 3 ＝ 120 mL です。" }
      ],
      finalAnswer: "120", finalUnit: "mL", finalInputMode: "number",
      exp: "x : 180 ＝ 2 : 3 → 3x ＝ 360 → x ＝ 120 mL です。"
    },
    {
      id: "eq8_18", level: 8, topic: "【方程式】食塩水の問題（水を加える）", ruleTag: "食塩の重さは変わらない",
      prompt: "10％の食塩水 200 g に水を x g 加えて、8％の食塩水を作ります。加える水の量 x g を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "食塩の量（200×0.1＝20 g）は変わらない！正しい式を選ぼう", inputMode: "choice", choices: ["0.08(200 ＋ x) ＝ 20", "0.08x ＝ 20", "0.1(200 ＋ x) ＝ 8", "0.08(200 − x) ＝ 20"], answer: "0.08(200 ＋ x) ＝ 20", hint: "できた食塩水 (200 ＋ x) g の 8％ が食塩 20 g！" },
        { label: "STEP 2｜100倍して展開・移項", instruction: "8(200 ＋ x) ＝ 2000 → 1600 ＋ 8x ＝ 2000 を移項しよう", prefix: "8x ＝ ", suffix: "", placeholder: "右辺の値", answer: "400", inputMode: "number", hint: "2000 − 1600 ＝ 400 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 8 で割って水の量を求めよう", prefix: "x ＝ ", suffix: " g", placeholder: "g", answer: "50", inputMode: "number", hint: "400 ÷ 8 ＝ 50 g です。" }
      ],
      finalAnswer: "50", finalUnit: "g", finalInputMode: "number",
      exp: "0.08(200 ＋ x) ＝ 20 → 8(200 ＋ x) ＝ 2000 → 8x ＝ 400 → x ＝ 50 g です。"
    },
    {
      id: "eq8_19", level: 8, topic: "【方程式】カレンダーの数の和", ruleTag: "1週間後は ＋7",
      prompt: "カレンダーで縦に並んだ 2つの日付の和が 31 になりました。上の日付を x 日として、x を求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "真下の日付は 1週間後なので (x ＋ 7) 日。正しい式を選ぼう", inputMode: "choice", choices: ["x ＋ (x ＋ 7) ＝ 31", "x ＋ (x ＋ 1) ＝ 31", "x ＋ 7x ＝ 31", "2x − 7 ＝ 31"], answer: "x ＋ (x ＋ 7) ＝ 31", hint: "カレンダーで真下は 7日あと（＋7）です！" },
        { label: "STEP 2｜移項して整理する", instruction: "2x ＋ 7 ＝ 31 から ＋7 を移項しよう", prefix: "2x ＝ ", suffix: "", placeholder: "右辺の値", answer: "24", inputMode: "number", hint: "31 − 7 ＝ 24 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 2 で割って上の日付を求めよう", prefix: "x ＝ ", suffix: " 日", placeholder: "日付", answer: "12", inputMode: "number", hint: "24 ÷ 2 ＝ 12日です（下は 19日）。" }
      ],
      finalAnswer: "12", finalUnit: "日", finalInputMode: "number",
      exp: "x ＋ (x ＋ 7) ＝ 31 → 2x ＝ 24 → x ＝ 12日です。"
    },
    {
      id: "eq8_20", level: 8, topic: "【方程式】入場料と人数", ruleTag: "おとな＋子ども＝合計",
      prompt: "美術館の入場料は、おとな 1人 500円、子ども 1人 300円です。合わせて 12人入場し、入場料の合計は 4400円でした。おとなの人数を x 人として求めましょう。",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜方程式を立てる", instruction: "おとな x 人、子ども (12 − x) 人として正しい式を選ぼう", inputMode: "choice", choices: ["500x ＋ 300(12 − x) ＝ 4400", "300x ＋ 500(12 − x) ＝ 4400", "500x ＋ 300x ＝ 4400", "500(x ＋ 12) ＝ 4400"], answer: "500x ＋ 300(12 − x) ＝ 4400", hint: "おとな 500x 円 ＋ 子ども 300(12 − x) 円 ＝ 4400円！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "500x ＋ 3600 − 300x ＝ 4400 → 200x ＝ □ を求めよう", prefix: "200x ＝ ", suffix: "", placeholder: "右辺の値", answer: "800", inputMode: "number", hint: "4400 − 3600 ＝ 800 です。" },
        { label: "STEP 3｜答えを求める", instruction: "両辺を 200 で割っておとなの人数を求めよう", prefix: "x ＝ ", suffix: " 人", placeholder: "人数", answer: "4", inputMode: "number", hint: "800 ÷ 200 ＝ 4人です（子どもは 8人）。" }
      ],
      finalAnswer: "4", finalUnit: "人", finalInputMode: "number",
      exp: "500x ＋ 3600 − 300x ＝ 4400 → 200x ＝ 800 → x ＝ 4人です。"
    },

    // ==================== Level 8 後半 (10問)：不等式の文章題 ====================
    {
      id: "eq8_21", level: 8, isInequality: true,
      topic: "【不等式】予算以内で買える最大個数", ruleTag: "〜円以下 → ≦",
      prompt: "1個 140円のパンを x 個と 180円の牛乳を 1本買って、代金の合計を 1000円以下にします。パンは最大何個買えますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "合計金額が 1000円以下になる正しい不等式を選ぼう", inputMode: "choice", choices: ["140x ＋ 180 ≦ 1000", "140x ＋ 180 ＜ 1000", "140x ＋ 180 ≧ 1000", "140(x ＋ 180) ≦ 1000"], answer: "140x ＋ 180 ≦ 1000", hint: "「以下」はその数を含むので ≦ を使います！" },
        { label: "STEP 2｜移項して整理する", instruction: "140x ≦ 1000 − 180 の右辺を計算しよう", prefix: "140x ≦ ", suffix: "", placeholder: "右辺の値", answer: "820", inputMode: "number", hint: "1000 − 180 ＝ 820 です。" },
        { label: "STEP 3｜最大の整数を求める", instruction: "x ≦ 820/140 ＝ 5.85… を満たす最大の個数を書こう", prefix: "最大 ", suffix: " 個", placeholder: "個数", answer: "5", inputMode: "number", hint: "5.85… 以下の最大の整数は 5個です（6個だと 1020円で予算オーバー！）。" }
      ],
      finalAnswer: "5", finalUnit: "個", finalDisplay: "最大 5個", finalInputMode: "number",
      exp: "140x ＋ 180 ≦ 1000 → 140x ≦ 820 → x ≦ 5.85… より最大 5個です。"
    },
    {
      id: "eq8_22", level: 8, isInequality: true,
      topic: "【不等式】箱代とお菓子（2000円以内）", ruleTag: "〜円以内 → ≦",
      prompt: "1個 160円のケーキを x 個買い、250円の箱に入れてもらいます。合計を 2000円以内にするとき、ケーキは最大何個買えますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "合計が 2000円以内になる不等式を選ぼう", inputMode: "choice", choices: ["160x ＋ 250 ≦ 2000", "160x ＋ 250 ≧ 2000", "160x − 250 ≦ 2000", "250x ＋ 160 ≦ 2000"], answer: "160x ＋ 250 ≦ 2000", hint: "ケーキ 160x 円 ＋ 箱代 250円 ≦ 2000円！" },
        { label: "STEP 2｜移項して整理する", instruction: "160x ≦ 2000 − 250 を計算しよう", prefix: "160x ≦ ", suffix: "", placeholder: "右辺の値", answer: "1750", inputMode: "number", hint: "2000 − 250 ＝ 1750 です。" },
        { label: "STEP 3｜最大の個数を求める", instruction: "1750 ÷ 160 ＝ 10.93… なので最大何個？", prefix: "最大 ", suffix: " 個", placeholder: "個数", answer: "10", inputMode: "number", hint: "10個で 1850円、11個だと 2010円なので最大 10個です。" }
      ],
      finalAnswer: "10", finalUnit: "個", finalDisplay: "最大 10個", finalInputMode: "number",
      exp: "160x ＋ 250 ≦ 2000 → 160x ≦ 1750 → x ≦ 10.93… より最大 10個です。"
    },
    {
      id: "eq8_23", level: 8, isInequality: true,
      topic: "【不等式】おつりを一定額以上残す", ruleTag: "残金 ≧ 目標額",
      prompt: "2000円持って買い物に行き、1冊 230円のノートを x 冊買います。手元に 500円以上残すには、ノートは最大何冊まで買えますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "残金 (2000 − 230x) 円が 500円以上になる不等式を選ぼう", inputMode: "choice", choices: ["2000 − 230x ≧ 500", "2000 − 230x ≦ 500", "230x ＋ 500 ≧ 2000", "2000 − 230x ＞ 500"], answer: "2000 − 230x ≧ 500", hint: "残金 ＝ 2000 − 230x、「500円以上」は ≧ 500！（230x ≦ 1500 と同じです）" },
        { label: "STEP 2｜移項して整理する", instruction: "−230x ≧ −1500 の両辺を負の数で割る前に 230x ≦ □ としよう", prefix: "230x ≦ ", suffix: "", placeholder: "右辺の値", answer: "1500", inputMode: "number", hint: "2000 − 500 ＝ 1500円まで使えます。" },
        { label: "STEP 3｜最大の冊数を求める", instruction: "1500 ÷ 230 ＝ 6.52… を満たす最大の整数を書こう", prefix: "最大 ", suffix: " 冊", placeholder: "冊数", answer: "6", inputMode: "number", hint: "6冊で 1380円（残り620円）、7冊だと 1610円（残り390円）なので最大 6冊です。" }
      ],
      finalAnswer: "6", finalUnit: "冊", finalDisplay: "最大 6冊", finalInputMode: "number",
      exp: "2000 − 230x ≧ 500 → 230x ≦ 1500 → x ≦ 6.52… より最大 6冊です。"
    },
    {
      id: "eq8_24", level: 8, isInequality: true,
      topic: "【不等式】2種類の品物の組み合わせ", ruleTag: "もう一方は (合計 − x)",
      prompt: "1個 180円のりんごを x 個と、1個 110円のみかんを合わせて 15個買い、代金の合計を 2100円以下にします。りんごは最大何個買えますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "りんご x 個、みかん (15 − x) 個として正しい不等式を選ぼう", inputMode: "choice", choices: ["180x ＋ 110(15 − x) ≦ 2100", "110x ＋ 180(15 − x) ≦ 2100", "180x ＋ 110(15 − x) ≧ 2100", "180x ＋ 110x ≦ 2100"], answer: "180x ＋ 110(15 − x) ≦ 2100", hint: "りんご 180x 円 ＋ みかん 110(15 − x) 円 ≦ 2100円！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "180x ＋ 1650 − 110x ≦ 2100 → 70x ≦ □ を求めよう", prefix: "70x ≦ ", suffix: "", placeholder: "右辺の値", answer: "450", inputMode: "number", hint: "2100 − 1650 ＝ 450 です。" },
        { label: "STEP 3｜最大の個数を求める", instruction: "450 ÷ 70 ＝ 6.42… を満たす最大の個数を書こう", prefix: "最大 ", suffix: " 個", placeholder: "個数", answer: "6", inputMode: "number", hint: "6.42… 以下の最大の整数は 6個です。" }
      ],
      finalAnswer: "6", finalUnit: "個", finalDisplay: "最大 6個", finalInputMode: "number",
      exp: "70x ＋ 1650 ≦ 2100 → 70x ≦ 450 → x ≦ 6.42… より最大 6個です。"
    },
    {
      id: "eq8_25", level: 8, isInequality: true,
      topic: "【不等式】テストの平均点を目標以上にする", ruleTag: "合計点 ≧ 目標平均 × 回数",
      prompt: "これまで 3回の英語テストの得点は 74点、81点、79点でした。4回目に x 点をとって、4回の平均点を 80点以上にするには、最低何点とればよいですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "3回の合計は 234点。4回の平均が 80点以上になる式を選ぼう", inputMode: "choice", choices: ["234 ＋ x ≧ 80 × 4", "234 ＋ x ≦ 80 × 4", "234 ＋ x ＞ 80 × 3", "(234 ＋ x) ÷ 3 ≧ 80"], answer: "234 ＋ x ≧ 80 × 4", hint: "4回合計が 80 × 4 ＝ 320点以上になれば平均80点以上！" },
        { label: "STEP 2｜最低点数を求める", instruction: "234 ＋ x ≧ 320 を移項して最小の点数を書こう", prefix: "最低 ", suffix: " 点", placeholder: "点数", answer: "86", inputMode: "number", hint: "320 − 234 ＝ 86点以上です！" }
      ],
      finalAnswer: "86", finalUnit: "点", finalDisplay: "最低 86点", finalInputMode: "number",
      exp: "234 ＋ x ≧ 320 → x ≧ 86 より、最低 86点とれば平均80点以上になります。"
    },
    {
      id: "eq8_26", level: 8, isInequality: true,
      topic: "【不等式】団体割引の方がお得になる人数（超頻出！）", ruleTag: "団体料金 ＜ 通常料金",
      prompt: "ある植物園の入園料は 1人 400円ですが、30人以上の団体になると全員 20％引きになります。30人未満のグループが、30人分の団体券を買ったほうが安くなるのは何人以上のときですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "30人団体券は 400×0.8×30 ＝ 9600円。通常料金 400x 円より安くなる式を選ぼう", inputMode: "choice", choices: ["9600 ＜ 400x", "9600 ＞ 400x", "9600 ≦ 400x", "400x ＋ 9600 ＜ 30"], answer: "9600 ＜ 400x", hint: "「団体券のほうが安い」＝ 団体(9600円) ＜ 通常(400x円)！（＝は入れない！）" },
        { label: "STEP 2｜境界の人数を求める", instruction: "400x ＞ 9600 の両辺を 400 で割ろう", prefix: "x ＞ ", suffix: "", placeholder: "境界の数", answer: "24", inputMode: "number", hint: "9600 ÷ 400 ＝ 24 なので x ＞ 24 です。" },
        { label: "STEP 3｜最小の人数を求める（24は含まない！）", instruction: "x ＞ 24 を満たす最小の人数を書こう", prefix: "", suffix: " 人以上", placeholder: "人数", answer: "25", inputMode: "number", hint: "24人だと同額（9600円）なので、安くなるのは 25人以上です！" }
      ],
      finalAnswer: "25", finalUnit: "人以上", finalDisplay: "25人以上", finalInputMode: "number",
      exp: "400x ＞ 9600 → x ＞ 24。24人は同額なので、安くなるのは 25人以上のときです。"
    },
    {
      id: "eq8_27", level: 8, isInequality: true,
      topic: "【不等式】料金プランの比較（どちらがお得？）", ruleTag: "Bプラン ＜ Aプラン",
      prompt: "レンタル自転車は、Aプランが 1回 350円、Bプランが月額 1200円＋1回 200円です。1か月に x 回利用するとき、Bプランの方が安くなるのは何回以上利用するときですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "Bプラン (1200 ＋ 200x) が Aプラン (350x) より安くなる式を選ぼう", inputMode: "choice", choices: ["1200 ＋ 200x ＜ 350x", "1200 ＋ 200x ＞ 350x", "1200 ＋ 200x ≦ 350x", "1200x ＋ 200 ＜ 350x"], answer: "1200 ＋ 200x ＜ 350x", hint: "B ＜ A なので 1200 ＋ 200x ＜ 350x！" },
        { label: "STEP 2｜整理して境界を求める", instruction: "1200 ＜ 150x より x ＞ □ を求めよう", prefix: "x ＞ ", suffix: "", placeholder: "境界の数", answer: "8", inputMode: "number", hint: "1200 ÷ 150 ＝ 8 なので x ＞ 8 です。" },
        { label: "STEP 3｜最小の回数を求める", instruction: "x ＞ 8 を満たす最小の回数を書こう", prefix: "", suffix: " 回以上", placeholder: "回数", answer: "9", inputMode: "number", hint: "8回は同額（2800円）なので、Bプランが安くなるのは 9回以上です！" }
      ],
      finalAnswer: "9", finalUnit: "回以上", finalDisplay: "9回以上", finalInputMode: "number",
      exp: "1200 ＋ 200x ＜ 350x → 150x ＞ 1200 → x ＞ 8 より、9回以上のときです。"
    },
    {
      id: "eq8_28", level: 8, isInequality: true,
      topic: "【不等式】貯金と目標金額", ruleTag: "現在額 ＋ 毎月×x ≧ 目標額",
      prompt: "現在 2400円貯金があり、これから毎月 700円ずつ貯金して、合計を 10000円以上にしたいです。目標を達成するのは最短で何か月後ですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "x か月後の貯金額が 10000円以上になる不等式を選ぼう", inputMode: "choice", choices: ["2400 ＋ 700x ≧ 10000", "2400 ＋ 700x ≦ 10000", "2400x ＋ 700 ≧ 10000", "700x − 2400 ≧ 10000"], answer: "2400 ＋ 700x ≧ 10000", hint: "現在 2400円 ＋ 700x 円 ≧ 10000円！" },
        { label: "STEP 2｜移項して整理する", instruction: "700x ≧ 10000 − 2400 を計算しよう", prefix: "700x ≧ ", suffix: "", placeholder: "右辺の値", answer: "7600", inputMode: "number", hint: "10000 − 2400 ＝ 7600 です。" },
        { label: "STEP 3｜最小の月数を求める", instruction: "7600 ÷ 700 ＝ 10.85… 以上を満たす最小の月数を書こう", prefix: "最短 ", suffix: " か月後", placeholder: "月数", answer: "11", inputMode: "number", hint: "10か月だと 9400円、11か月で 10100円なので最短 11か月後です。" }
      ],
      finalAnswer: "11", finalUnit: "か月後", finalDisplay: "最短 11か月後", finalInputMode: "number",
      exp: "2400 ＋ 700x ≧ 10000 → 700x ≧ 7600 → x ≧ 10.85… より最短 11か月後です。"
    },
    {
      id: "eq8_29", level: 8, isInequality: true,
      topic: "【不等式】速さと時間（遅刻しないための走る距離）", ruleTag: "歩いた時間 ＋ 走った時間 ≦ 制限時間",
      prompt: "家から 1600 m 離れた駅へ 20分以内に行きたいです。初め分速 60 m で歩き、途中から分速 140 m で走るとき、走る道のりを x m として、最低何 m 走ればよいですか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "歩いた距離 (1600 − x) m、走った距離 x m で合計時間 ≦ 20分の式を選ぼう", inputMode: "choice", choices: ["[[1600 − x|60]] ＋ [[x|140]] ≦ 20", "[[x|60]] ＋ [[1600 − x|140]] ≦ 20", "60(1600 − x) ＋ 140x ≦ 20", "[[1600 − x|60]] ＋ [[x|140]] ≧ 20"], answer: "[[1600 − x|60]] ＋ [[x|140]] ≦ 20", hint: "時間 ＝ 道のり ÷ 速さ なので [[1600−x|60]] ＋ [[x|140]] ≦ 20！" },
        { label: "STEP 2｜両辺×420 で整理する", instruction: "7(1600 − x) ＋ 3x ≦ 8400 → 11200 − 4x ≦ 8400 → 4x ≧ □", prefix: "4x ≧ ", suffix: "", placeholder: "11200 − 8400", answer: "2800", inputMode: "number", hint: "11200 − 8400 ＝ 2800 です。" },
        { label: "STEP 3｜最低走る距離を求める", instruction: "両辺を 4 で割って x の最小値を求めよう", prefix: "最低 ", suffix: " m", placeholder: "距離", answer: "700", inputMode: "number", hint: "2800 ÷ 4 ＝ 700 m 以上走れば20分以内に着きます！" }
      ],
      finalAnswer: "700", finalUnit: "m", finalDisplay: "最低 700 m", finalInputMode: "number",
      exp: "両辺×420 で 7(1600−x) ＋ 3x ≦ 8400 → 4x ≧ 2800 → x ≧ 700 m です。"
    },
    {
      id: "eq8_30", level: 8, isInequality: true,
      topic: "【不等式】長方形の周の長さ（最大整数値）", ruleTag: "2(縦 ＋ 横) ≦ 50",
      prompt: "横が縦より 6 cm 長い長方形の周の長さを 50 cm 以下にします。縦の長さ x cm を整数にするとき、縦は最大何 cm にできますか？",
      equation: null, balance: null,
      steps: [
        { label: "STEP 1｜不等式を立てる", instruction: "縦 x cm、横 (x ＋ 6) cm の周の長さが 50 cm 以下になる式を選ぼう", inputMode: "choice", choices: ["2{x ＋ (x ＋ 6)} ≦ 50", "x ＋ (x ＋ 6) ≦ 50", "2{x ＋ (x ＋ 6)} ≧ 50", "x(x ＋ 6) ≦ 50"], answer: "2{x ＋ (x ＋ 6)} ≦ 50", hint: "周の長さ ＝ 2(2x ＋ 6) ＝ 4x ＋ 12 ≦ 50！" },
        { label: "STEP 2｜展開・移項して整理", instruction: "4x ＋ 12 ≦ 50 から ＋12 を移項しよう", prefix: "4x ≦ ", suffix: "", placeholder: "右辺の値", answer: "38", inputMode: "number", hint: "50 − 12 ＝ 38 です。" },
        { label: "STEP 3｜最大の整数値を求める", instruction: "38 ÷ 4 ＝ 9.5 以下を満たす最大の整数を書こう", prefix: "最大 ", suffix: " cm", placeholder: "cm", answer: "9", inputMode: "number", hint: "9.5 以下の最大の整数は 9 cm です（周は 48 cm）。" }
      ],
      finalAnswer: "9", finalUnit: "cm", finalDisplay: "最大 9 cm", finalInputMode: "number",
      exp: "4x ＋ 12 ≦ 50 → 4x ≦ 38 → x ≦ 9.5 より、最大の整数は 9 cm です。"
    }
  ];

  window.EQUATIONS_QUESTIONS = Q;
})();
