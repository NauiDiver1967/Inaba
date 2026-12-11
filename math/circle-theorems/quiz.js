/**
 * 円の定理ビジュアル解説 - 練習問題モジュール（4カテゴリ・全60問＋自動SVG図解）
 */
(function () {
  const STORAGE_KEY = "math_circle_theorems_quiz_v1";

  const CATEGORIES = {
    inscribed: {
      id: "inscribed",
      label: "1. 円周角の定理",
      badge: "円周角の定理（15問）"
    },
    cyclic: {
      id: "cyclic",
      label: "2. 内接する四角形・外角",
      badge: "内接四角形・外角（15問）"
    },
    tangent: {
      id: "tangent",
      label: "3. 接弦定理",
      badge: "接弦定理（15問）"
    },
    mixed: {
      id: "mixed",
      label: "★ 3定理ミックス総合",
      badge: "3定理ミックス（15問）"
    }
  };

  // =========================================================================
  // 練習問題データ（全60問：各カテゴリ15問）
  // =========================================================================
  const QUESTIONS = [
    // -----------------------------------------------------------------------
    // 1. 円周角の定理 (15問)
    // -----------------------------------------------------------------------
    {
      id: "ins_01",
      cat: "inscribed",
      title: "中心角から円周角を求める",
      question: "点 O は円の中心です。同じ弧 AB に対する中心角 ∠AOB = 100° のとき、円周角 ∠APB（x）の大きさは何度ですか？",
      choices: ["50°", "100°", "200°", "40°"],
      answer: "50°",
      hint: "同じ弧に対する円周角は、中心角の「半分（÷2）」になります！",
      exp: "円周角の定理より、∠APB ＝ 1/2 ∠AOB ＝ 100° ÷ 2 ＝ 50° です。",
      svg: {
        pts: { A: 140, B: 40, P: -95 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "O", p1: "A", p2: "B", label: "100°", color: "#2563eb", r: 24 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "ins_02",
      cat: "inscribed",
      title: "円周角から中心角を求める",
      question: "点 O は円の中心です。円周角 ∠APB = 38° のとき、同じ弧 AB に対する中心角 ∠AOB（x）は何度ですか？",
      choices: ["76°", "19°", "142°", "68°"],
      answer: "76°",
      hint: "中心角は、同じ弧に対する円周角の「2倍」になります！",
      exp: "円周角の定理より、∠AOB ＝ 2 × ∠APB ＝ 2 × 38° ＝ 76° です。",
      svg: {
        pts: { A: 135, B: 45, P: -75 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "P", p1: "A", p2: "B", label: "38°", color: "#2563eb", r: 26 },
          { v: "O", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "ins_03",
      cat: "inscribed",
      title: "同じ弧に対する円周角の移動",
      question: "同じ弧 AB に対する2つの円周角 ∠APB と ∠AQB があります。∠APB = 42° のとき、∠AQB（x）は何度ですか？",
      choices: ["42°", "84°", "21°", "48°"],
      answer: "42°",
      hint: "同じ弧 AB から出ている円周角は、頂点 P を円周上のどこに動かしても等しくなります！",
      exp: "同じ弧に対する円周角はすべて等しいため、x ＝ ∠APB ＝ 42° です。",
      svg: {
        pts: { A: 145, B: 35, P: -115, Q: -50 },
        showO: false,
        segs: [["A", "P"], ["B", "P"], ["A", "Q"], ["B", "Q"]],
        angles: [
          { v: "P", p1: "A", p2: "B", label: "42°", color: "#2563eb", r: 24 },
          { v: "Q", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "ins_04",
      cat: "inscribed",
      title: "半円の弧に対する円周角",
      question: "線分 AB は円の直径（O は中心）です。∠PAB = 32° のとき、∠PBA（x）は何度ですか？",
      choices: ["58°", "32°", "90°", "64°"],
      answer: "58°",
      hint: "直径 AB に対する円周角 ∠APB は必ず 90° になります！三角形の内角の和は 180° です。",
      exp: "AB が直径なので ∠APB ＝ 90°。よって x ＝ 180° − (90° ＋ 32°) ＝ 58° です。",
      svg: {
        pts: { A: 180, B: 0, P: -65 },
        showO: true,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        rightAngle: { v: "P", p1: "A", p2: "B" },
        angles: [
          { v: "A", p1: "P", p2: "B", label: "32°", color: "#2563eb", r: 28 },
          { v: "B", p1: "A", p2: "P", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "ins_05",
      cat: "inscribed",
      title: "180°より大きい中心角と円周角",
      question: "点 O は円の中心です。大きい方の弧（優弧 AB）に対する中心角が 220° のとき、円周角 ∠APB（x）は何度ですか？",
      choices: ["110°", "70°", "140°", "55°"],
      answer: "110°",
      hint: "円周角が 90° より大きくても、対応する「同じ側の中心角（220°）」のちょうど半分になります！",
      exp: "x が見込んでいる弧の中心角が 220° なので、x ＝ 220° ÷ 2 ＝ 110° です。",
      svg: {
        pts: { A: 155, B: 25, P: -90 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "O", p1: "A", p2: "B", label: "220°", color: "#2563eb", r: 22, reflex: true },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "ins_06",
      cat: "inscribed",
      title: "360°から中心角を引いて求める",
      question: "点 O は円の中心です。上側の中心角 ∠AOB = 130° のとき、点 P（下側）での円周角 x は何度ですか？",
      choices: ["115°", "65°", "130°", "50°"],
      answer: "115°",
      hint: "x は「上側の大きい弧」を見込んでいます。まず反対側の中心角 360° − 130° を計算しよう！",
      exp: "x に対応する中心角は 360° − 130° ＝ 230°。よって円周角 x ＝ 230° ÷ 2 ＝ 115° です。",
      svg: {
        pts: { A: 160, B: 20, P: 90 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "O", p1: "A", p2: "B", label: "130°", color: "#2563eb", r: 22 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "ins_07",
      cat: "inscribed",
      title: "二等辺三角形（半径＝半径）との組み合わせ",
      question: "点 O は円の中心です。∠OAB = 28° のとき、円周角 ∠APB（x）の大きさは何度ですか？",
      choices: ["62°", "56°", "28°", "124°"],
      answer: "62°",
      hint: "OA = OB（どちらも半径）なので △OAB は二等辺三角形！∠OBA も 28° になります。",
      exp: "OA ＝ OB より ∠OBA ＝ 28°。よって中心角 ∠AOB ＝ 180° − 28°×2 ＝ 124°。円周角 x ＝ 124° ÷ 2 ＝ 62° です。",
      svg: {
        pts: { A: 140, B: 40, P: -90 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"], ["A", "P"], ["B", "P"]],
        sameMarks: [["O", "A"], ["O", "B"]],
        angles: [
          { v: "A", p1: "O", p2: "B", label: "28°", color: "#2563eb", r: 28 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "ins_08",
      cat: "inscribed",
      title: "ブーメラン型（凹四角形）の円周角",
      question: "点 O は円の中心です。∠OAP = 25°、∠OBP = 30° のとき、∠APB（x）の大きさは何度ですか？",
      choices: ["55°", "110°", "65°", "50°"],
      answer: "55°",
      hint: "補助線 OP を引くと、OA = OP = OB なので2つの二等辺三角形ができます！",
      exp: "OA ＝ OP より ∠OPA ＝ 25°、OB ＝ OP より ∠OPB ＝ 30°。よって x ＝ 25° ＋ 30° ＝ 55° です。",
      svg: {
        pts: { A: 145, B: 35, P: -80 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "O", p2: "P", label: "25°", color: "#2563eb", r: 26 },
          { v: "B", p1: "O", p2: "P", label: "30°", color: "#059669", r: 26 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "ins_09",
      cat: "inscribed",
      title: "交わる弦と三角形の外角",
      question: "2つの弦 AC と BD が交わっています。∠ABD = 36°、∠BAC = 44° のとき、交点の角 ∠AED（x）は何度ですか？",
      choices: ["80°", "100°", "44°", "36°"],
      answer: "80°",
      hint: "∠ABD と同じ弧を見込む角は ∠ACD = 36°！また、交点 E における △ABE の外角を考えても求まります。",
      exp: "△ABE の外角として、x ＝ ∠ABD ＋ ∠BAC ＝ 36° ＋ 44° ＝ 80° です。",
      svg: {
        pts: { A: -135, B: 140, C: 40, D: -45 },
        showO: false,
        segs: [["A", "C"], ["B", "D"], ["A", "B"]],
        angles: [
          { v: "B", p1: "A", p2: "D", label: "36°", color: "#2563eb", r: 26 },
          { v: "A", p1: "B", p2: "C", label: "44°", color: "#059669", r: 26 }
        ],
        centerNote: "交点Eの角度 ∠AED = x"
      }
    },
    {
      id: "ins_10",
      cat: "inscribed",
      title: "弧の長さの比と円周角",
      question: "同じ円の中で、弧 AB の長さは 弧 CD の長さの 2倍 です。弧 CD に対する円周角が 23° のとき、弧 AB に対する円周角 x は何度ですか？",
      choices: ["46°", "23°", "11.5°", "69°"],
      answer: "46°",
      hint: "円周角の大きさは、そのもとになる「弧の長さ」に比例します！",
      exp: "弧の長さが 2倍 なら円周角も 2倍 になります。よって x ＝ 23° × 2 ＝ 46° です。",
      svg: {
        pts: { A: 150, B: 60, P: -110, C: -25, D: 20, Q: 175 },
        showO: false,
        segs: [["A", "P"], ["B", "P"], ["C", "Q"], ["D", "Q"]],
        angles: [
          { v: "Q", p1: "C", p2: "D", label: "23°", color: "#2563eb", r: 28 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "ins_11",
      cat: "inscribed",
      title: "同じ弧を見抜く円周角",
      question: "AB は円の直径です。∠PAB = 35° のとき、同じ弧 PB に対する円周角 ∠PQB（x）は何度ですか？",
      choices: ["35°", "55°", "70°", "90°"],
      answer: "35°",
      hint: "図をよく見ると、∠PAB と ∠PQB はどちらも同じ「弧 PB」に対する円周角です！",
      exp: "同じ弧 PB に対する円周角どうしなので、x ＝ ∠PAB ＝ 35° です。",
      svg: {
        pts: { A: 180, B: 0, P: -70, Q: -135 },
        showO: true,
        segs: [["A", "B"], ["A", "P"], ["P", "B"], ["P", "Q"], ["Q", "B"]],
        angles: [
          { v: "A", p1: "P", p2: "B", label: "35°", color: "#2563eb", r: 28 },
          { v: "Q", p1: "P", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "ins_12",
      cat: "inscribed",
      title: "中心角と円周角（直線が直径）",
      question: "点 O は円の中心、AC は直径です。∠BOC = 70° のとき、∠BAC（x）は何度ですか？",
      choices: ["35°", "70°", "55°", "110°"],
      answer: "35°",
      hint: "弧 BC に対する中心角が ∠BOC = 70°、円周角が ∠BAC です！",
      exp: "同じ弧 BC に対する円周角と中心角の関係より、x ＝ 70° ÷ 2 ＝ 35° です。",
      svg: {
        pts: { A: 180, C: 0, B: -70 },
        showO: true,
        segs: [["A", "C"], ["O", "B"], ["A", "B"]],
        angles: [
          { v: "O", p1: "B", p2: "C", label: "70°", color: "#2563eb", r: 24 },
          { v: "A", p1: "B", p2: "C", label: "x", color: "#dc2626", r: 30, target: true }
        ]
      }
    },
    {
      id: "ins_13",
      cat: "inscribed",
      title: "円周の等分点と円周角",
      question: "円周を 5等分 する点 A, B, C, D, E があります。このとき、円周角 ∠ACE（x）の大きさは何度ですか？",
      choices: ["36°", "72°", "108°", "54°"],
      answer: "36°",
      hint: "円周を5等分するので、1つの弧（弧 AE）に対する中心角は 360° ÷ 5 ＝ 72° です！",
      exp: "弧 AE に対する中心角は 360° ÷ 5 ＝ 72°。よってその円周角 x ＝ 72° ÷ 2 ＝ 36° です。",
      svg: {
        pts: { A: -90, B: -18, C: 54, D: 126, E: 198 },
        showO: true,
        segs: [["A", "C"], ["E", "C"], ["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "A"]],
        angles: [
          { v: "C", p1: "A", p2: "E", label: "x", color: "#dc2626", r: 28, target: true }
        ]
      }
    },
    {
      id: "ins_14",
      cat: "inscribed",
      title: "交わる弦の向かいの角",
      question: "円周上の点 A, B, C, D について、∠ADB = 28°、∠DBC = 37° です。対角線の交点 E でできる ∠BEC（x）は何度ですか？",
      choices: ["115°", "65°", "74°", "56°"],
      answer: "115°",
      hint: "まず同じ弧 AB に対する円周角から ∠ACB = ∠ADB = 28°！次に △EBC の内角の和を使おう。",
      exp: "∠ACB ＝ ∠ADB ＝ 28°。△EBC の内角の和より x ＝ 180° − (37° ＋ 28°) ＝ 115° です。",
      svg: {
        pts: { A: -140, B: 145, C: 40, D: -40 },
        showO: false,
        segs: [["A", "C"], ["B", "D"], ["A", "D"], ["B", "C"]],
        angles: [
          { v: "D", p1: "A", p2: "B", label: "28°", color: "#2563eb", r: 28 },
          { v: "B", p1: "D", p2: "C", label: "37°", color: "#059669", r: 28 }
        ],
        centerNote: "交点Eの角 ∠BEC = x"
      }
    },
    {
      id: "ins_15",
      cat: "inscribed",
      title: "直径＋直角三角形の複合",
      question: "AB は円の直径（中心 O）で、∠ABD = 24°、∠CBD = 34° です。このとき ∠CAB（x）は何度ですか？",
      choices: ["32°", "58°", "24°", "34°"],
      answer: "32°",
      hint: "まず ∠ABC ＝ 24° ＋ 34° ＝ 58°。そして AB は直径なので ∠ACB ＝ 90° です！",
      exp: "直径 AB に対する円周角より ∠ACB ＝ 90°。∠ABC ＝ 24° ＋ 34° ＝ 58° なので、x ＝ 180° − (90° ＋ 58°) ＝ 32° です。",
      svg: {
        pts: { A: 180, B: 0, C: -64, D: -115 },
        showO: true,
        segs: [["A", "B"], ["A", "C"], ["B", "C"], ["B", "D"]],
        rightAngle: { v: "C", p1: "A", p2: "B" },
        angles: [
          { v: "B", p1: "A", p2: "D", label: "24°", color: "#2563eb", r: 34 },
          { v: "B", p1: "D", p2: "C", label: "34°", color: "#059669", r: 24 },
          { v: "A", p1: "C", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 2. 内接する四角形・外角 (15問)
    // -----------------------------------------------------------------------
    {
      id: "cyc_01",
      cat: "cyclic",
      title: "内接四角形の対角の和",
      question: "四角形 ABCD は円に内接しています。∠A = 75° のとき、向かい合う角 ∠C（x）は何度ですか？",
      choices: ["105°", "75°", "150°", "95°"],
      answer: "105°",
      hint: "円に内接する四角形の「向かい合う角（対角）の和」はつねに 180° です！",
      exp: "内接四角形の対角の和は 180° なので、x ＝ 180° − 75° ＝ 105° です。",
      svg: {
        pts: { A: -130, B: 155, C: 50, D: -30 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "A", p1: "B", p2: "D", label: "75°", color: "#2563eb", r: 24 },
          { v: "C", p1: "B", p2: "D", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "cyc_02",
      cat: "cyclic",
      title: "内接四角形の外角の性質",
      question: "四角形 ABCD は円に内接しており、辺 BC を C の方へ延長した線上に点 E があります。∠A = 82° のとき、外角 ∠DCE（x）は何度ですか？",
      choices: ["82°", "98°", "164°", "41°"],
      answer: "82°",
      hint: "内接四角形の「外角」は、となり合う内角の向かい側（内対角）と等しくなります！",
      exp: "内接四角形の外角は内対角に等しいので、x ＝ ∠A ＝ 82° です。",
      svg: {
        pts: { A: -125, B: 155, C: 45, D: -35 },
        extend: { from: "B", through: "C", len: 70, label: "E" },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "A", p1: "B", p2: "D", label: "82°", color: "#2563eb", r: 24 },
          { v: "C", p1: "D", p2: "E", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "cyc_03",
      cat: "cyclic",
      title: "外角から内角を求める",
      question: "円に内接する四角形 ABCD で、辺 CD を延長した先の点 E との外角 ∠ADE = 112° です。このとき ∠B（x）は何度ですか？",
      choices: ["112°", "68°", "56°", "122°"],
      answer: "112°",
      hint: "∠ADE は ∠D の外角です。その内対角は向かいの ∠B になります！",
      exp: "内接四角形の外角＝内対角より、x ＝ ∠ADE ＝ 112° です。",
      svg: {
        pts: { A: -125, B: 150, C: 55, D: -20 },
        extend: { from: "C", through: "D", len: 70, label: "E" },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "D", p1: "A", p2: "E", label: "112°", color: "#2563eb", r: 22 },
          { v: "B", p1: "A", p2: "C", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "cyc_04",
      cat: "cyclic",
      title: "中心角と内接四角形のセット",
      question: "点 O は円の中心で、四角形 ABCD は円に内接しています。中心角 ∠BOD = 140° のとき、∠C（x）は何度ですか？",
      choices: ["110°", "70°", "40°", "140°"],
      answer: "110°",
      hint: "まず中心角 ∠BOD = 140° から円周角 ∠A を求め、次に対角の和 180° を使おう！",
      exp: "円周角 ∠A ＝ 140° ÷ 2 ＝ 70°。内接四角形の対角の和は 180° なので、x ＝ 180° − 70° ＝ 110° です。",
      svg: {
        pts: { A: -105, B: 155, C: 65, D: -15 },
        showO: true,
        segs: [["O", "B"], ["O", "D"], ["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "O", p1: "B", p2: "D", label: "140°", color: "#2563eb", r: 22 },
          { v: "C", p1: "B", p2: "D", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "cyc_05",
      cat: "cyclic",
      title: "対角線が入った内接四角形",
      question: "円に内接する四角形 ABCD に対角線 BD があります。∠ABD = 35°、∠ADB = 45° のとき、∠C（x）は何度ですか？",
      choices: ["80°", "100°", "90°", "70°"],
      answer: "80°",
      hint: "まず △ABD の内角の和から ∠A を出せば、向かい合う ∠C（x）がすぐ求まります！",
      exp: "∠A ＝ 180° − (35° ＋ 45°) ＝ 100°。よって対角の和より x ＝ 180° − 100° ＝ 80° です。",
      svg: {
        pts: { A: -115, B: 160, C: 55, D: -25 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["B", "D"]],
        angles: [
          { v: "B", p1: "A", p2: "D", label: "35°", color: "#2563eb", r: 28 },
          { v: "D", p1: "A", p2: "B", label: "45°", color: "#059669", r: 28 },
          { v: "C", p1: "B", p2: "D", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "cyc_06",
      cat: "cyclic",
      title: "直径を1辺にもつ内接四角形",
      question: "AB は円の直径で、四角形 ABCD は円に内接しています。∠ABC = 68° のとき、∠ADC（x）は何度ですか？",
      choices: ["112°", "68°", "90°", "136°"],
      answer: "112°",
      hint: "内接四角形 ABCD で、∠B と ∠D は向かい合う角（対角）です！",
      exp: "対角の和＝180°より、x ＝ 180° − 68° ＝ 112° です。",
      svg: {
        pts: { A: 180, B: 0, C: -50, D: -130 },
        showO: true,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "B", p1: "A", p2: "C", label: "68°", color: "#2563eb", r: 24 },
          { v: "D", p1: "A", p2: "C", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "cyc_07",
      cat: "cyclic",
      title: "直径＋内接四角形＋対角線",
      question: "AB は円の直径で、四角形 ABCD が内接しています。∠ADC = 122° のとき、∠BAC（x）は何度ですか？",
      choices: ["32°", "58°", "64°", "29°"],
      answer: "32°",
      hint: "①対角の和から ∠B を求める → ②直径 AB より ∠ACB = 90°！",
      exp: "∠B ＝ 180° − 122° ＝ 58°。また直径より ∠ACB ＝ 90° なので、x ＝ 180° − (90° ＋ 58°) ＝ 32° です。",
      svg: {
        pts: { A: 180, B: 0, C: 58, D: 128 },
        showO: true,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"]],
        rightAngle: { v: "C", p1: "A", p2: "B" },
        angles: [
          { v: "D", p1: "A", p2: "C", label: "122°", color: "#2563eb", r: 22 },
          { v: "A", p1: "B", p2: "C", label: "x", color: "#dc2626", r: 28, target: true }
        ]
      }
    },
    {
      id: "cyc_08",
      cat: "cyclic",
      title: "二等辺三角形と内接四角形",
      question: "円に内接する四角形 ABCD で、AD = CD（二等辺三角形）、∠B = 106° です。このとき ∠DAC（x）は何度ですか？",
      choices: ["53°", "74°", "37°", "26.5°"],
      answer: "53°",
      hint: "まず ∠D = 180° - 106° = 74°。△DAC は DA = DC の二等辺三角形です！",
      exp: "∠D ＝ 180° − 106° ＝ 74°。DA ＝ DC の底角なので、x ＝ (180° − 74°) ÷ 2 ＝ 53° です。",
      svg: {
        pts: { A: -135, B: 150, C: 45, D: -45 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"]],
        sameMarks: [["A", "D"], ["C", "D"]],
        angles: [
          { v: "B", p1: "A", p2: "C", label: "106°", color: "#2563eb", r: 22 },
          { v: "A", p1: "D", p2: "C", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "cyc_09",
      cat: "cyclic",
      title: "平行線（等脚台形）と内接四角形",
      question: "円に内接する四角形 ABCD で、AD // BC（平行）かつ ∠A = 115° です。このとき ∠C（x）は何度ですか？",
      choices: ["65°", "115°", "57.5°", "75°"],
      answer: "65°",
      hint: "内接四角形の向かい合う角 ∠A と ∠C の和は 180° です！",
      exp: "対角の和＝180°より、x ＝ 180° − 115° ＝ 65° です。",
      svg: {
        pts: { A: -135, B: 150, C: 30, D: -45 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "A", p1: "B", p2: "D", label: "115°", color: "#2563eb", r: 22 },
          { v: "C", p1: "B", p2: "D", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "cyc_10",
      cat: "cyclic",
      title: "2つの三角形にまたがる外角",
      question: "円に内接する四角形 ABCD で、辺 AB を B の方へ延長した点を E とします。∠CBE = 78°、∠DAC = 40° のとき、∠DCA（x）は何度ですか？",
      choices: ["62°", "78°", "38°", "102°"],
      answer: "62°",
      hint: "外角 ∠CBE = 78° から内対角 ∠D が 78° だとわかります！あとは △ACD の内角の和！",
      exp: "外角＝内対角より ∠D ＝ 78°。△ACD で x ＝ 180° − (78° ＋ 40°) ＝ 62° です。",
      svg: {
        pts: { A: -135, B: 155, C: 45, D: -35 },
        extend: { from: "A", through: "B", len: 68, label: "E" },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"]],
        angles: [
          { v: "B", p1: "C", p2: "E", label: "78°", color: "#2563eb", r: 24 },
          { v: "A", p1: "D", p2: "C", label: "40°", color: "#059669", r: 26 },
          { v: "C", p1: "A", p2: "D", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "cyc_11",
      cat: "cyclic",
      title: "外角と三角形の内角の和",
      question: "円に内接する四角形 ABCD で、辺 BC を C の方へ延長した点を E とします。外角 ∠DCE = 78°、∠BDC = 36° のとき、∠DBC（x）は何度ですか？",
      choices: ["42°", "78°", "102°", "36°"],
      answer: "42°",
      hint: "一直線は 180° なので、まず内角 ∠BCD = 180° − 78° = 102°！次に △BCD の内角の和を使おう。",
      exp: "∠BCD ＝ 180° − 78° ＝ 102°。△BCD で x ＝ 180° − (102° ＋ 36°) ＝ 42° です。",
      svg: {
        pts: { A: -125, B: 155, C: 45, D: -35 },
        extend: { from: "B", through: "C", len: 70, label: "E" },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["B", "D"]],
        angles: [
          { v: "C", p1: "D", p2: "E", label: "78°", color: "#2563eb", r: 22 },
          { v: "D", p1: "B", p2: "C", label: "36°", color: "#059669", r: 28 },
          { v: "B", p1: "D", p2: "C", label: "x", color: "#dc2626", r: 28, target: true }
        ]
      }
    },
    {
      id: "cyc_12",
      cat: "cyclic",
      title: "対角の和を使う文字式パズル",
      question: "円に内接する四角形 ABCD があり、∠A ＋ ∠B = 150°、∠B ＋ ∠C = 170° です。このとき ∠D の大きさは何度ですか？",
      choices: ["110°", "70°", "80°", "100°"],
      answer: "110°",
      hint: "円に内接するので ∠A + ∠C = 180° です！与えられた2つの式をすべて足してみよう。",
      exp: "(∠A＋∠B)＋(∠B＋∠C) ＝ 320°。∠A＋∠C ＝ 180° なので 2∠B ＝ 140° → ∠B ＝ 70°。よって ∠D ＝ 180° − 70° ＝ 110° です。",
      svg: {
        pts: { A: -135, B: 150, C: 50, D: -35 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "D", p1: "A", p2: "C", label: "∠D=x", color: "#dc2626", r: 24, target: true }
        ],
        centerNote: "∠A+∠B=150°, ∠B+∠C=170°"
      }
    },
    {
      id: "cyc_13",
      cat: "cyclic",
      title: "中心角と外角の連動",
      question: "点 O は円の中心です。中心角 ∠AOC = 136°、四角形 ABCD が円に内接し、辺 AB を B の方へ延長した点を E とします。外角 ∠CBE（x）は何度ですか？",
      choices: ["68°", "112°", "136°", "44°"],
      answer: "68°",
      hint: "①中心角 ∠AOC = 136° から円周角 ∠D を求める → ②外角 ∠CBE は内対角 ∠D と等しい！",
      exp: "円周角 ∠D ＝ 136° ÷ 2 ＝ 68°。内接四角形の外角＝内対角より、x ＝ ∠D ＝ 68° です。",
      svg: {
        pts: { A: -145, B: 145, C: 40, D: -45 },
        extend: { from: "A", through: "B", len: 64, label: "E" },
        showO: true,
        segs: [["O", "A"], ["O", "C"], ["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "O", p1: "A", p2: "C", label: "136°", color: "#2563eb", r: 22 },
          { v: "B", p1: "C", p2: "E", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "cyc_14",
      cat: "cyclic",
      title: "円に内接する五角形",
      question: "五角形 ABCDE は円に内接しており、対角線 AD が引かれています。∠B = 105°、∠ADE = 35° のとき、∠CDE（x）は何度ですか？",
      choices: ["110°", "75°", "140°", "70°"],
      answer: "110°",
      hint: "まず四角形 ABCD に注目すると、対角の和から ∠ADC がわかります！あとは 35° を足すだけ。",
      exp: "四角形 ABCD は円に内接するので ∠ADC ＝ 180° − 105° ＝ 75°。よって x ＝ ∠ADC ＋ ∠ADE ＝ 75° ＋ 35° ＝ 110° です。",
      svg: {
        pts: { A: -135, B: 160, C: 95, D: 20, E: -55 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "A"], ["A", "D"]],
        angles: [
          { v: "B", p1: "A", p2: "C", label: "105°", color: "#2563eb", r: 22 },
          { v: "D", p1: "A", p2: "E", label: "35°", color: "#059669", r: 28 },
          { v: "D", p1: "C", p2: "E", label: "x", color: "#dc2626", r: 19, target: true }
        ]
      }
    },
    {
      id: "cyc_15",
      cat: "cyclic",
      title: "2か所の外角をつなぐ問題",
      question: "円に内接する四角形 ABCD で、辺 DA を A 側に延長して E、辺 BC を C 側に延長して F とします。∠EAB = 96° のとき、∠DCF（x）は何度ですか？",
      choices: ["84°", "96°", "104°", "74°"],
      answer: "84°",
      hint: "外角 ∠EAB = 96° なので内対角 ∠BCD = 96°！∠DCF は ∠BCD のとなりの外角です。",
      exp: "外角＝内対角より ∠BCD ＝ 96°。一直線 BF 上で x ＝ 180° − 96° ＝ 84° です。",
      svg: {
        pts: { A: -135, B: 150, C: 50, D: -30 },
        extend: { from: "D", through: "A", len: 60, label: "E" },
        extend2: { from: "B", through: "C", len: 60, label: "F" },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "A", p1: "E", p2: "B", label: "96°", color: "#2563eb", r: 22 },
          { v: "C", p1: "D", p2: "F", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 3. 接弦定理 (15問)
    // -----------------------------------------------------------------------
    {
      id: "tan_01",
      cat: "tangent",
      title: "接弦定理の基本①",
      question: "直線 CD は点 A で円に接しています。∠DAB = 54° のとき、円周角 ∠APB（x）の大きさは何度ですか？",
      choices: ["54°", "36°", "108°", "126°"],
      answer: "54°",
      hint: "接弦定理：接線と弦のつくる角は、その角の中にある弧に対する円周角と等しい！",
      exp: "接弦定理より、x ＝ ∠DAB ＝ 54° です。",
      svg: {
        pts: { A: 90, B: -20, P: -135 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "54°", color: "#2563eb", r: 24 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "tan_02",
      cat: "tangent",
      title: "接弦定理の基本②（円周角→接弦）",
      question: "直線 CD は点 A で円に接しています。∠APB = 63° のとき、接線と弦 AB のつくる角 ∠DAB（x）は何度ですか？",
      choices: ["63°", "27°", "126°", "117°"],
      answer: "63°",
      hint: "弧 AB に対する円周角 ∠APB と、接線 AD・弦 AB がつくる角が等しくなります！",
      exp: "接弦定理より、x ＝ ∠APB ＝ 63° です。",
      svg: {
        pts: { A: 90, B: -25, P: -130 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "P", p1: "A", p2: "B", label: "63°", color: "#2563eb", r: 24 },
          { v: "A", p1: "B", p2: "T_R", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "tan_03",
      cat: "tangent",
      title: "接弦定理＋三角形の内角の和",
      question: "直線 CD は点 A で円に接しています。∠DAB = 64°、∠BAP = 50° のとき、∠ABP（x）は何度ですか？",
      choices: ["66°", "64°", "50°", "114°"],
      answer: "66°",
      hint: "接弦定理より ∠APB = ∠DAB = 64°！次に △ABP の内角の和（または左側の角 ∠CAP）を使おう。",
      exp: "接弦定理より ∠APB ＝ 64°。△ABP で x ＝ 180° − (64° ＋ 50°) ＝ 66° です（∠CAP ＝ 180° − 64° − 50° ＝ 66° ＝ x でも一致）。",
      svg: {
        pts: { A: 90, B: -25, P: -135 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "64°", color: "#2563eb", r: 22 },
          { v: "A", p1: "P", p2: "B", label: "50°", color: "#059669", r: 26 },
          { v: "B", p1: "A", p2: "P", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "tan_04",
      cat: "tangent",
      title: "直径と接線の垂直関係（90°）",
      question: "AB は円の直径（O は中心）で、直線 CD は点 A における接線です。∠DAE = 38°（E は円周上の点）のとき、∠EAB（x）は何度ですか？",
      choices: ["52°", "38°", "90°", "76°"],
      answer: "52°",
      hint: "接点 A を通る半径（直径 AB）と接線 CD は必ず垂直（90°）に交わります！",
      exp: "直径 AB ⊥ 接線 CD より ∠DAB ＝ 90°。よって x ＝ 90° − 38° ＝ 52° です。",
      svg: {
        pts: { A: 90, B: -90, E: -15 },
        tangentAt: "A",
        showO: true,
        segs: [["A", "B"], ["A", "E"], ["B", "E"]],
        rightAngle: { v: "A", p1: "B", p2: "T_R" },
        angles: [
          { v: "A", p1: "E", p2: "T_R", label: "38°", color: "#2563eb", r: 28 },
          { v: "A", p1: "B", p2: "E", label: "x", color: "#dc2626", r: 30, target: true }
        ]
      }
    },
    {
      id: "tan_05",
      cat: "tangent",
      title: "中心角から接弦を求める",
      question: "O は円の中心、直線 CD は点 A における接線です。中心角 ∠AOB = 116° のとき、∠DAB（x）は何度ですか？",
      choices: ["58°", "116°", "32°", "64°"],
      answer: "58°",
      hint: "まず中心角 ∠AOB = 116° から円周角（または △OAB と 90°−∠OAB）を求めよう！",
      exp: "円周角は 116° ÷ 2 ＝ 58°。接弦定理より x ＝ 58° です（△OAB より ∠OAB＝32°、90°−32°＝58° でも同じ）。",
      svg: {
        pts: { A: 90, B: -20 },
        tangentAt: "A",
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"]],
        angles: [
          { v: "O", p1: "A", p2: "B", label: "116°", color: "#2563eb", r: 22 },
          { v: "A", p1: "B", p2: "T_R", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "tan_06",
      cat: "tangent",
      title: "接弦から中心角を求める",
      question: "O は円の中心、直線 CD は点 A における接線です。∠DAB = 47° のとき、中心角 ∠AOB（x）は何度ですか？",
      choices: ["94°", "47°", "133°", "86°"],
      answer: "94°",
      hint: "接弦定理より ∠DAB = 円周角 = 47°！中心角はその 2倍 です。",
      exp: "接弦定理より弧 AB に対する円周角は 47°。よって中心角 x ＝ 47° × 2 ＝ 94° です。",
      svg: {
        pts: { A: 90, B: -10 },
        tangentAt: "A",
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "47°", color: "#2563eb", r: 24 },
          { v: "O", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "tan_07",
      cat: "tangent",
      title: "二等辺三角形(PA=PB)と接弦定理",
      question: "直線 CD は点 A で円に接しており、PA = PB です。∠DAB = 70° のとき、∠PAB（x）は何度ですか？",
      choices: ["55°", "70°", "40°", "110°"],
      answer: "55°",
      hint: "接弦定理より ∠APB = 70°。さらに PA = PB より △PAB は二等辺三角形です！",
      exp: "∠APB ＝ ∠DAB ＝ 70°。PA ＝ PB の底角なので x ＝ (180° − 70°) ÷ 2 ＝ 55° です。",
      svg: {
        pts: { A: 90, B: -30, P: -140 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        sameMarks: [["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "70°", color: "#2563eb", r: 24 },
          { v: "A", p1: "P", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "tan_08",
      cat: "tangent",
      title: "二等辺三角形(AB=AP)と左側の接弦",
      question: "直線 CD は点 A で円に接しており、AB = AP です。左側の角 ∠CAP = 52° のとき、頂角 ∠BAP（x）は何度ですか？",
      choices: ["76°", "52°", "64°", "104°"],
      answer: "76°",
      hint: "接弦定理より ∠ABP = ∠CAP = 52°！そして AB = AP より ∠APB も 52° になります。",
      exp: "接弦定理より ∠ABP ＝ 52°。AB ＝ AP より ∠APB ＝ 52° なので、x ＝ 180° − 52°×2 ＝ 76° です。",
      svg: {
        pts: { A: 90, B: -25, P: -145 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        sameMarks: [["A", "B"], ["A", "P"]],
        angles: [
          { v: "A", p1: "T_L", p2: "P", label: "52°", color: "#2563eb", r: 24 },
          { v: "A", p1: "P", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "tan_09",
      cat: "tangent",
      title: "円外の点からの2本の接線①",
      question: "円外の点 T から円に2本の接線 TA, TB を引き、接点を A, B とします。∠ATB = 48° のとき、円周角 ∠APB（x）は何度ですか？",
      choices: ["66°", "48°", "132°", "24°"],
      answer: "66°",
      hint: "2本の接線の長さは等しいので TA = TB（二等辺三角形）！まず底角 ∠TAB を出して接弦定理へ！",
      exp: "TA ＝ TB より ∠TAB ＝ (180° − 48°) ÷ 2 ＝ 66°。接弦定理より x ＝ ∠APB ＝ ∠TAB ＝ 66° です。",
      svg: {
        pts: { A: 145, B: 35, P: -90 },
        twoTangentsFrom: ["A", "B"],
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "T_ext", p1: "A", p2: "B", label: "48°", color: "#2563eb", r: 22 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "tan_10",
      cat: "tangent",
      title: "円外の点からの2本の接線②",
      question: "円外の点 T から2本の接線 TA, TB を引きました。円周角 ∠APB = 58° のとき、∠ATB（x）は何度ですか？",
      choices: ["64°", "58°", "116°", "122°"],
      answer: "64°",
      hint: "接弦定理より ∠TAB = ∠TBA = ∠APB = 58° になります！あとは △TAB の内角の和！",
      exp: "接弦定理より ∠TAB ＝ ∠TBA ＝ 58°。よって △TAB の内角の和より x ＝ 180° − 58°×2 ＝ 64° です。",
      svg: {
        pts: { A: 145, B: 35, P: -90 },
        twoTangentsFrom: ["A", "B"],
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "P", p1: "A", p2: "B", label: "58°", color: "#2563eb", r: 24 },
          { v: "T_ext", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "tan_11",
      cat: "tangent",
      title: "接弦定理で内角を2つ埋める",
      question: "直線 CD は点 A で円に接しています。∠DAB = 50°、∠ABP = 62° のとき、∠PAB（x）は何度ですか？",
      choices: ["68°", "50°", "62°", "112°"],
      answer: "68°",
      hint: "接弦定理より ∠APB = ∠DAB = 50° が決まるので、△ABP の残り1つの角が求まります！",
      exp: "接弦定理より ∠APB ＝ 50°。△ABP の内角の和より x ＝ 180° − (50° ＋ 62°) ＝ 68° です。",
      svg: {
        pts: { A: 90, B: -20, P: -130 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "50°", color: "#2563eb", r: 24 },
          { v: "B", p1: "A", p2: "P", label: "62°", color: "#059669", r: 24 },
          { v: "A", p1: "P", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "tan_12",
      cat: "tangent",
      title: "接線と平行な弦",
      question: "直線 CD は点 A で円に接しており、弦 PB と接線 CD は平行（PB // CD）です。∠DAB = 65° のとき、∠PAB（x）は何度ですか？",
      choices: ["50°", "65°", "130°", "57.5°"],
      answer: "50°",
      hint: "①接弦定理より ∠APB = 65° ②平行線の錯角より ∠PBA = ∠DAB = 65°！",
      exp: "接弦定理より ∠APB ＝ 65°、平行線の錯角より ∠PBA ＝ 65°。よって x ＝ 180° − (65° ＋ 65°) ＝ 50° です。",
      svg: {
        pts: { A: 90, B: -30, P: -150 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "65°", color: "#2563eb", r: 24 },
          { v: "A", p1: "P", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "tan_13",
      cat: "tangent",
      title: "半径と弦の角から接弦を求める",
      question: "O は円の中心、直線 CD は点 A における接線です。∠OAB = 22° のとき、∠DAB（x）は何度ですか？",
      choices: ["68°", "22°", "44°", "112°"],
      answer: "68°",
      hint: "半径 OA と接線 CD は垂直（∠OAD = 90°）です！",
      exp: "OA ⊥ CD より ∠OAD ＝ 90°。よって x ＝ 90° − 22° ＝ 68° です。",
      svg: {
        pts: { A: 90, B: -15 },
        tangentAt: "A",
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"]],
        rightAngle: { v: "A", p1: "O", p2: "T_R" },
        angles: [
          { v: "A", p1: "O", p2: "B", label: "22°", color: "#2563eb", r: 30 },
          { v: "A", p1: "B", p2: "T_R", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "tan_14",
      cat: "tangent",
      title: "鈍角（90°超）の接弦定理",
      question: "直線 CD は点 A で円に接しています。鈍角の接弦 ∠DAB = 108° のとき、同じ側にある弧を見込む円周角 ∠APB（x）は何度ですか？",
      choices: ["108°", "72°", "54°", "126°"],
      answer: "108°",
      hint: "接弦定理は 90° より大きい鈍角のときもそのまま「等しく」なります！",
      exp: "鈍角でも接弦定理が成り立つため、x ＝ ∠DAB ＝ 108° です。",
      svg: {
        pts: { A: 90, B: 155, P: 15 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "108°", color: "#2563eb", r: 20 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "tan_15",
      cat: "tangent",
      title: "接線と直径がつくる直角三角形",
      question: "BC は円の直径（O は中心）、直線 CD は点 A における接線です。∠EAD = 34°（図の ∠CAD = 34°）のとき、∠ACB（x）は何度ですか？",
      choices: ["56°", "34°", "68°", "90°"],
      answer: "56°",
      hint: "①接弦定理より ∠ABC = 34° ②直径 BC に対する円周角より ∠BAC = 90°！",
      exp: "接弦定理より ∠ABC ＝ 34°。また BC は直径なので ∠BAC ＝ 90°。よって x ＝ 180° − (90° ＋ 34°) ＝ 56° です。",
      svg: {
        pts: { A: 90, B: 180, C: 0 },
        tangentAt: "A",
        showO: true,
        segs: [["B", "C"], ["A", "B"], ["A", "C"]],
        rightAngle: { v: "A", p1: "B", p2: "C" },
        angles: [
          { v: "A", p1: "C", p2: "T_R", label: "34°", color: "#2563eb", r: 26 },
          { v: "C", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 4. ★ 3定理ミックス総合 (15問)
    // -----------------------------------------------------------------------
    {
      id: "mix_01",
      cat: "mixed",
      title: "円周角＋内接四角形",
      question: "点 O は円の中心で、四角形 ABCD は円に内接しています。中心角 ∠AOC = 120° のとき、∠ABC（x）は何度ですか？",
      choices: ["120°", "60°", "150°", "90°"],
      answer: "120°",
      hint: "まず中心角 ∠AOC = 120° から円周角 ∠D を求め、次に向かい合う角 ∠B（x）を出そう！",
      exp: "円周角 ∠D ＝ 120° ÷ 2 ＝ 60°。内接四角形の対角の和より x ＝ 180° − 60° ＝ 120° です。",
      svg: {
        pts: { A: 150, B: 90, C: 30, D: -90 },
        showO: true,
        segs: [["O", "A"], ["O", "C"], ["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "O", p1: "A", p2: "C", label: "120°", color: "#2563eb", r: 22 },
          { v: "B", p1: "A", p2: "C", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "mix_02",
      cat: "mixed",
      title: "接弦定理＋内接四角形",
      question: "直線 TD は点 A における接線で、四角形 ACBP は円に内接しています。∠DAB = 64° のとき、∠ACB（x）は何度ですか？",
      choices: ["116°", "64°", "128°", "52°"],
      answer: "116°",
      hint: "接弦定理より ∠APB = ∠DAB = 64°。そして四角形 ACBP の対角の和が 180° です！",
      exp: "接弦定理より ∠APB ＝ 64°。内接四角形 ACBP の対角の和は 180° なので、x ＝ 180° − 64° ＝ 116° です。",
      svg: {
        pts: { A: 90, C: 35, B: -20, P: -130 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"], ["A", "C"], ["B", "C"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "64°", color: "#2563eb", r: 24 },
          { v: "C", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 20, target: true }
        ]
      }
    },
    {
      id: "mix_03",
      cat: "mixed",
      title: "接弦定理＋円周角（中心角）",
      question: "点 O は円の中心、直線 TD は点 A における接線です。∠DAB = 55° のとき、中心角 ∠AOB（x）は何度ですか？",
      choices: ["110°", "55°", "125°", "70°"],
      answer: "110°",
      hint: "接弦定理で円周角 ∠APB = 55° がわかる → 中心角はその 2倍！",
      exp: "接弦定理より ∠APB ＝ 55°。円周角の定理より x ＝ ∠AOB ＝ 55° × 2 ＝ 110° です。",
      svg: {
        pts: { A: 90, B: -20, P: -130 },
        tangentAt: "A",
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "55°", color: "#2563eb", r: 24 },
          { v: "O", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "mix_04",
      cat: "mixed",
      title: "内接四角形の外角＋接弦定理",
      question: "四角形 ACBP は円に内接し、辺 BC を C の方へ延長した点 E との外角 ∠ACE = 68° です。点 A における接線と弦 AB のつくる角 ∠DAB（x）は何度ですか？",
      choices: ["68°", "112°", "34°", "136°"],
      answer: "68°",
      hint: "外角 ∠ACE = 68° と等しいのは内対角 ∠APB！さらに接弦定理で ∠DAB = ∠APB です！",
      exp: "内接四角形の外角より ∠APB ＝ ∠ACE ＝ 68°。接弦定理より x ＝ ∠DAB ＝ ∠APB ＝ 68° です。",
      svg: {
        pts: { A: 90, C: 35, B: -20, P: -130 },
        extend: { from: "B", through: "C", len: 62, label: "E" },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["A", "P"], ["B", "P"], ["A", "C"], ["B", "C"]],
        angles: [
          { v: "C", p1: "A", p2: "E", label: "68°", color: "#2563eb", r: 22 },
          { v: "A", p1: "B", p2: "T_R", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "mix_05",
      cat: "mixed",
      title: "直径＋接弦定理＋内接四角形",
      question: "PB は円の直径（O は中心）、四角形 ACBP は円に内接し、直線 TD は点 A における接線です。∠DAB = 34° のとき、∠ACB（x）は何度ですか？",
      choices: ["146°", "56°", "124°", "34°"],
      answer: "146°",
      hint: "接弦定理より ∠APB = ∠DAB = 34°。そして四角形 ACBP は円に内接しているので ∠ACB = 180° − ∠APB！",
      exp: "接弦定理より ∠APB ＝ 34°。内接四角形の対角の和は 180° なので、x ＝ 180° − 34° ＝ 146° です。",
      svg: {
        pts: { P: -160, B: 20, A: 90, C: 55 },
        tangentAt: "A",
        showO: true,
        segs: [["P", "B"], ["P", "A"], ["A", "C"], ["C", "B"], ["A", "B"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "34°", color: "#2563eb", r: 24 },
          { v: "C", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 18, target: true }
        ]
      }
    },
    {
      id: "mix_06",
      cat: "mixed",
      title: "中心角から内接四角形の角へ",
      question: "点 O は円の中心で、四角形 ACBP は円に内接しています。中心角 ∠AOB = 110° のとき、∠ACB（x）は何度ですか？",
      choices: ["125°", "55°", "110°", "70°"],
      answer: "125°",
      hint: "①円周角 ∠APB = 110° ÷ 2 = 55° ②内接四角形の対角の和から ∠ACB を求めよう！",
      exp: "円周角 ∠APB ＝ 110° ÷ 2 ＝ 55°。内接四角形の対角の和より x ＝ 180° − 55° ＝ 125° です。",
      svg: {
        pts: { A: 90, C: 35, B: -20, P: -130 },
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "P"], ["B", "P"], ["A", "C"], ["B", "C"]],
        angles: [
          { v: "O", p1: "A", p2: "B", label: "110°", color: "#2563eb", r: 22 },
          { v: "C", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 20, target: true }
        ]
      }
    },
    {
      id: "mix_07",
      cat: "mixed",
      title: "2本の接線＋内接四角形",
      question: "点 T から引いた2本の接線 TA, TB について ∠ATB = 50° です。また点 C が下側の弧 AB 上にあるとき、∠ACB（x）は何度ですか？",
      choices: ["115°", "65°", "130°", "50°"],
      answer: "115°",
      hint: "TA = TB より ∠TAB = 65° → 接弦定理で ∠APB = 65° → 内接四角形 ACBP の対角は 180° − 65°！",
      exp: "∠TAB ＝ (180° − 50°) ÷ 2 ＝ 65°。接弦定理より ∠APB ＝ 65°、内接四角形より x ＝ 180° − 65° ＝ 115° です。",
      svg: {
        pts: { A: 145, B: 35, P: -90, C: 90 },
        twoTangentsFrom: ["A", "B"],
        showO: false,
        segs: [["A", "P"], ["B", "P"], ["A", "C"], ["B", "C"]],
        angles: [
          { v: "T_ext", p1: "A", p2: "B", label: "50°", color: "#2563eb", r: 22 },
          { v: "C", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 20, target: true }
        ]
      }
    },
    {
      id: "mix_08",
      cat: "mixed",
      title: "半径二等辺＋接弦＋円周角",
      question: "O は円の中心、直線 TD は点 A における接線です。∠OAB = 32° のとき、円周角 ∠APB（x）は何度ですか？",
      choices: ["58°", "32°", "64°", "116°"],
      answer: "58°",
      hint: "① OA = OB より ∠AOB = 180° - 32°×2 = 116°（または OA⊥TD より ∠DAB = 90° - 32° = 58°）！",
      exp: "∠DAB ＝ 90° − 32° ＝ 58°、接弦定理より x ＝ ∠APB ＝ 58° です（中心角 116° ÷ 2 ＝ 58° でも一致！）。",
      svg: {
        pts: { A: 90, B: -20, P: -130 },
        tangentAt: "A",
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"], ["A", "P"], ["B", "P"]],
        angles: [
          { v: "A", p1: "O", p2: "B", label: "32°", color: "#2563eb", r: 28 },
          { v: "P", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 24, target: true }
        ]
      }
    },
    {
      id: "mix_09",
      cat: "mixed",
      title: "同じ弧の移動＋内接四角形",
      question: "円に内接する四角形 ABCD に対角線 BD があります。∠ABD = 38°、∠DBC = 42° のとき、∠ADC（x）は何度ですか？",
      choices: ["100°", "80°", "76°", "84°"],
      answer: "100°",
      hint: "まず ∠ABC ＝ 38° ＋ 42° ＝ 80°！そして四角形 ABCD の向かい合う角 ∠D は？",
      exp: "∠ABC ＝ 38° ＋ 42° ＝ 80°。内接四角形の対角の和は 180° なので、x ＝ 180° − 80° ＝ 100° です。",
      svg: {
        pts: { A: -135, B: 145, C: 40, D: -40 },
        showO: false,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["B", "D"]],
        angles: [
          { v: "B", p1: "A", p2: "D", label: "38°", color: "#2563eb", r: 30 },
          { v: "B", p1: "D", p2: "C", label: "42°", color: "#059669", r: 24 },
          { v: "D", p1: "A", p2: "C", label: "x", color: "#dc2626", r: 22, target: true }
        ]
      }
    },
    {
      id: "mix_10",
      cat: "mixed",
      title: "直径＋接弦＋内接四角形",
      question: "BC は円の直径（O は中心）、直線 TD は点 A における接線です。∠CAD = 36° のとき、四角形 BAEC の ∠AEC（x）は何度ですか？",
      choices: ["144°", "54°", "126°", "36°"],
      answer: "144°",
      hint: "接弦定理より ∠ABC = ∠CAD = 36°。次に円に内接する四角形 BAEC の対角の和を使おう！",
      exp: "接弦定理より ∠ABC ＝ 36°。内接四角形 BAEC で向かい合う角は ∠ABC と ∠AEC なので、x ＝ 180° − 36° ＝ 144° です。",
      svg: {
        pts: { B: 180, A: 90, E: 45, C: 0 },
        tangentAt: "A",
        showO: true,
        segs: [["B", "C"], ["B", "A"], ["A", "C"], ["A", "E"], ["E", "C"], ["B", "E"]],
        angles: [
          { v: "A", p1: "C", p2: "T_R", label: "36°", color: "#2563eb", r: 26 },
          { v: "E", p1: "A", p2: "C", label: "x", color: "#dc2626", r: 18, target: true }
        ]
      }
    },
    {
      id: "mix_11",
      cat: "mixed",
      title: "弧の比と内接四角形",
      question: "円周上に A, B, C, D があり、弧の長さの比が 弧AB : 弧BC : 弧CD : 弧DA = 2 : 3 : 4 : 3 です。このとき内接四角形 ABCD の ∠A（x）は何度ですか？",
      choices: ["105°", "75°", "90°", "120°"],
      answer: "105°",
      hint: "円周全体の比の合計は 2+3+4+3 = 12！∠A が見込む弧 BCD の割合は (3+4)/12 です。",
      exp: "弧 BCD に対する中心角 ＝ 360° × 7/12 ＝ 210°。よって円周角 ∠A ＝ 210° ÷ 2 ＝ 105° です。",
      svg: {
        pts: { A: -150, B: 150, C: 60, D: -60 },
        showO: true,
        segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]],
        angles: [
          { v: "A", p1: "B", p2: "D", label: "x", color: "#dc2626", r: 22, target: true }
        ],
        centerNote: "弧の比 AB:BC:CD:DA = 2:3:4:3"
      }
    },
    {
      id: "mix_12",
      cat: "mixed",
      title: "正三角形と内接四角形・接弦",
      question: "△ABP は円に内接する正三角形で、直線 TD は点 A における接線です。∠DAB = 60° のとき、下側の弧上の点 C を使った ∠ACB（x）は何度ですか？",
      choices: ["120°", "60°", "90°", "150°"],
      answer: "120°",
      hint: "正三角形より ∠APB = 60°（接弦定理からも 60°）。四角形 ACBP は円に内接しています！",
      exp: "内接四角形 ACBP の対角の和は 180° なので、x ＝ 180° − 60° ＝ 120° です。",
      svg: {
        pts: { A: 90, C: 30, B: -30, P: -150 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["B", "P"], ["P", "A"], ["A", "C"], ["C", "B"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "60°", color: "#2563eb", r: 24 },
          { v: "C", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 20, target: true }
        ]
      }
    },
    {
      id: "mix_13",
      cat: "mixed",
      title: "平行線＋接弦＋内接四角形",
      question: "直線 TD は点 A における接線で、弦 BP // 接線 TD です。∠DAB = 58° のとき、∠AEB（x）は何度ですか？",
      choices: ["122°", "58°", "64°", "116°"],
      answer: "122°",
      hint: "接弦定理より ∠APB = ∠DAB = 58°。さらに四角形 AEBP は円に内接しています！",
      exp: "接弦定理より ∠APB ＝ 58°。内接四角形 AEBP の対角の和は 180° なので、x ＝ 180° − 58° ＝ 122° です。",
      svg: {
        pts: { A: 90, E: 30, B: -30, P: -150 },
        tangentAt: "A",
        showO: false,
        segs: [["A", "B"], ["B", "P"], ["P", "A"], ["A", "E"], ["E", "B"]],
        angles: [
          { v: "A", p1: "B", p2: "T_R", label: "58°", color: "#2563eb", r: 24 },
          { v: "E", p1: "A", p2: "B", label: "x", color: "#dc2626", r: 20, target: true }
        ]
      }
    },
    {
      id: "mix_14",
      cat: "mixed",
      title: "直径＋接弦定理",
      question: "AB は円の直径（O は中心）、直線 PQ は点 T における接線です。∠BTP = 32° のとき、∠TBA（x）は何度ですか？",
      choices: ["58°", "32°", "64°", "90°"],
      answer: "58°",
      hint: "①接弦定理より ∠TAB = 32° ②直径 AB に対する円周角より ∠ATB = 90°！",
      exp: "接弦定理より ∠TAB ＝ 32°。直径 AB より ∠ATB ＝ 90° なので、x ＝ 180° − (90° ＋ 32°) ＝ 58° です。",
      svg: {
        pts: { A: 180, B: 0, T: 90 },
        tangentAt: "T",
        showO: true,
        segs: [["A", "B"], ["A", "T"], ["B", "T"]],
        rightAngle: { v: "T", p1: "A", p2: "B" },
        angles: [
          { v: "T", p1: "B", p2: "T_R", label: "32°", color: "#2563eb", r: 26 },
          { v: "B", p1: "A", p2: "T", label: "x", color: "#dc2626", r: 26, target: true }
        ]
      }
    },
    {
      id: "mix_15",
      cat: "mixed",
      title: "3定理フル活用（総仕上げ）",
      question: "点 O は円の中心、直線 TD は点 A における接線、四角形 ACBP は円に内接しています。中心角 ∠AOB = 104° のとき、∠APB ＋ ∠DAB ＋ ∠ACB の合計は何度ですか？",
      choices: ["232°", "180°", "208°", "284°"],
      answer: "232°",
      hint: "3つを順番に出そう！①円周角 ∠APB = 104°÷2 ②接弦定理 ∠DAB = ∠APB ③内接四角形 ∠ACB = 180° − ∠APB",
      exp: "∠APB ＝ 52°、接弦定理より ∠DAB ＝ 52°、内接四角形より ∠ACB ＝ 180° − 52° ＝ 128°。合計 ＝ 52° ＋ 52° ＋ 128° ＝ 232° です！",
      svg: {
        pts: { A: 90, C: 35, B: -20, P: -130 },
        tangentAt: "A",
        showO: true,
        segs: [["O", "A"], ["O", "B"], ["A", "B"], ["A", "P"], ["B", "P"], ["A", "C"], ["B", "C"]],
        angles: [
          { v: "O", p1: "A", p2: "B", label: "104°", color: "#2563eb", r: 22 },
          { v: "P", p1: "A", p2: "B", label: "P", color: "#059669", r: 20 },
          { v: "A", p1: "B", p2: "T_R", label: "接弦", color: "#d97706", r: 22 },
          { v: "C", p1: "A", p2: "B", label: "C", color: "#dc2626", r: 18 }
        ]
      }
    }
  ];

  // =========================================================================
  // SVG幾何図形ビルダー
  // =========================================================================
  function renderCircleQuizSvg(spec) {
    const cx = 195, cy = 145, r = 92;
    const coords = { O: { x: cx, y: cy } };

    for (const [k, deg] of Object.entries(spec.pts || {})) {
      const rad = (deg * Math.PI) / 180;
      coords[k] = {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad),
        deg
      };
    }

    const extraLines = [];
    const extraLabels = [];

    // 延長線（内接四角形の外角用）
    function handleExtend(ext) {
      if (!ext) return;
      const p1 = coords[ext.from];
      const p2 = coords[ext.through];
      if (!p1 || !p2) return;
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const ex = p2.x + (dx / len) * ext.len;
      const ey = p2.y + (dy / len) * ext.len;
      coords[ext.label] = { x: ex, y: ey, isExt: true };
      extraLines.push({ x1: p2.x, y1: p2.y, x2: ex, y2: ey, dashed: false, color: "#334155" });
      extraLabels.push({ x: ex + (dx / len) * 14, y: ey + (dy / len) * 14, text: ext.label });
    }
    handleExtend(spec.extend);
    handleExtend(spec.extend2);

    // 接線（単一接点）
    if (spec.tangentAt && coords[spec.tangentAt]) {
      const tp = coords[spec.tangentAt];
      const rad = ((tp.deg) * Math.PI) / 180;
      // 円に接する方向（下端90°なら左が(-1,0), 右が(1,0)となるように設定）
      const tx = Math.sin(rad);
      const ty = -Math.cos(rad);
      const halfLen = 128;
      // 90°のとき sin=1, -cos=0 → T_R は右(+x), T_L は左(-x)
      coords.T_R = { x: tp.x + tx * halfLen, y: tp.y + ty * halfLen };
      coords.T_L = { x: tp.x - tx * halfLen, y: tp.y - ty * halfLen };
      extraLines.push({
        x1: coords.T_L.x, y1: coords.T_L.y,
        x2: coords.T_R.x, y2: coords.T_R.y,
        dashed: false, color: "#0f172a", width: 2.2
      });
      const leftLabel = spec.tangentAt === "T" ? "Q" : "C";
      const rightLabel = spec.tangentAt === "T" ? "P" : "D";
      extraLabels.push({ x: coords.T_L.x - 10, y: coords.T_L.y + 4, text: leftLabel });
      extraLabels.push({ x: coords.T_R.x + 10, y: coords.T_R.y + 4, text: rightLabel });
    }

    // 2本の接線の交点 T_ext
    if (spec.twoTangentsFrom && spec.twoTangentsFrom.length === 2) {
      const pA = coords[spec.twoTangentsFrom[0]];
      const pB = coords[spec.twoTangentsFrom[1]];
      const a1 = (pA.deg * Math.PI) / 180;
      const a2 = (pB.deg * Math.PI) / 180;
      const mid = (a1 + a2) / 2;
      const halfDiff = Math.abs(a2 - a1) / 2;
      const dist = r / Math.max(0.25, Math.cos(halfDiff));
      coords.T_ext = {
        x: cx + dist * Math.cos(mid),
        y: cy + dist * Math.sin(mid)
      };
      extraLines.push({ x1: coords.T_ext.x, y1: coords.T_ext.y, x2: pA.x, y2: pA.y, color: "#0f172a", width: 2.1 });
      extraLines.push({ x1: coords.T_ext.x, y1: coords.T_ext.y, x2: pB.x, y2: pB.y, color: "#0f172a", width: 2.1 });
      extraLabels.push({
        x: coords.T_ext.x + Math.cos(mid) * 15,
        y: coords.T_ext.y + Math.sin(mid) * 15 + 4,
        text: "T"
      });
    }

    // 線分描画
    let segSvg = "";
    (spec.segs || []).forEach(([k1, k2]) => {
      const p1 = coords[k1], p2 = coords[k2];
      if (!p1 || !p2) return;
      const isRadius = k1 === "O" || k2 === "O";
      segSvg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${isRadius ? "#475569" : "#1e293b"}" stroke-width="${isRadius ? 1.8 : 2}" ${isRadius ? 'stroke-dasharray="4,3"' : ""}/>`;
    });
    extraLines.forEach(l => {
      segSvg += `<line x1="${l.x1.toFixed(1)}" y1="${l.y1.toFixed(1)}" x2="${l.x2.toFixed(1)}" y2="${l.y2.toFixed(1)}" stroke="${l.color || "#334155"}" stroke-width="${l.width || 1.8}"/>`;
    });

    // 等辺マーク（二等辺三角形）
    (spec.sameMarks || []).forEach(([k1, k2]) => {
      const p1 = coords[k1], p2 = coords[k2];
      if (!p1 || !p2) return;
      const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 6, ny = (dx / len) * 6;
      segSvg += `<line x1="${(mx - nx).toFixed(1)}" y1="${(my - ny).toFixed(1)}" x2="${(mx + nx).toFixed(1)}" y2="${(my + ny).toFixed(1)}" stroke="#059669" stroke-width="2.2"/>`;
    });

    // 直角記号
    let rightSvg = "";
    if (spec.rightAngle) {
      const { v, p1, p2 } = spec.rightAngle;
      const pv = coords[v], c1 = coords[p1], c2 = coords[p2];
      if (pv && c1 && c2) {
        const d1 = Math.hypot(c1.x - pv.x, c1.y - pv.y) || 1;
        const d2 = Math.hypot(c2.x - pv.x, c2.y - pv.y) || 1;
        const s = 11;
        const u1x = ((c1.x - pv.x) / d1) * s, u1y = ((c1.y - pv.y) / d1) * s;
        const u2x = ((c2.x - pv.x) / d2) * s, u2y = ((c2.y - pv.y) / d2) * s;
        rightSvg = `<polyline points="${(pv.x + u1x).toFixed(1)},${(pv.y + u1y).toFixed(1)} ${(pv.x + u1x + u2x).toFixed(1)},${(pv.y + u1y + u2y).toFixed(1)} ${(pv.x + u2x).toFixed(1)},${(pv.y + u2y).toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="1.6"/>`;
      }
    }

    // 角度の扇形＆数値ラベル
    let angleSvg = "";
    (spec.angles || []).forEach(ang => {
      const pv = coords[ang.v], p1 = coords[ang.p1], p2 = coords[ang.p2];
      if (!pv || !p1 || !p2) return;
      const a1 = Math.atan2(p1.y - pv.y, p1.x - pv.x);
      const a2 = Math.atan2(p2.y - pv.y, p2.x - pv.x);
      let diff = a2 - a1;
      while (diff <= -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      if (ang.reflex) {
        diff = diff > 0 ? diff - Math.PI * 2 : diff + Math.PI * 2;
      }

      const ar = ang.r || 22;
      const steps = 20;
      let pathD = `M ${pv.x.toFixed(1)} ${pv.y.toFixed(1)} `;
      for (let i = 0; i <= steps; i++) {
        const theta = a1 + (diff * i) / steps;
        const ax = pv.x + ar * Math.cos(theta);
        const ay = pv.y + ar * Math.sin(theta);
        pathD += `L ${ax.toFixed(1)} ${ay.toFixed(1)} `;
      }
      pathD += "Z";

      let arcD = "";
      for (let i = 0; i <= steps; i++) {
        const theta = a1 + (diff * i) / steps;
        const ax = pv.x + ar * Math.cos(theta);
        const ay = pv.y + ar * Math.sin(theta);
        arcD += `${i === 0 ? "M" : "L"} ${ax.toFixed(1)} ${ay.toFixed(1)} `;
      }

      const col = ang.color || "#2563eb";
      angleSvg += `<path d="${pathD}" fill="${col}" fill-opacity="0.18"/>`;
      angleSvg += `<path d="${arcD}" fill="none" stroke="${col}" stroke-width="2"/>`;

      if (ang.label) {
        const midA = a1 + diff / 2;
        const lr = ar + 15;
        const lx = pv.x + lr * Math.cos(midA);
        const ly = pv.y + lr * Math.sin(midA) + 4;
        angleSvg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="${ang.target ? 14 : 12.5}" font-weight="900" fill="${col}" style="paint-order:stroke; stroke:#ffffff; stroke-width:4px;">${ang.label}</text>`;
      }
    });

    // 頂点ドット・ラベル
    let ptsSvg = "";
    if (spec.showO) {
      ptsSvg += `<circle cx="${cx}" cy="${cy}" r="3.8" fill="#0f172a"/>`;
      ptsSvg += `<text x="${cx - 11}" y="${cy + 14}" font-size="12" font-weight="900" fill="#334155" style="paint-order:stroke; stroke:#ffffff; stroke-width:3px;">O</text>`;
    }

    for (const [k, deg] of Object.entries(spec.pts || {})) {
      const p = coords[k];
      const rad = (deg * Math.PI) / 180;
      const lx = cx + (r + 15) * Math.cos(rad);
      const ly = cy + (r + 15) * Math.sin(rad) + 4;
      ptsSvg += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#2563eb" stroke="#ffffff" stroke-width="1.3"/>`;
      ptsSvg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a" style="paint-order:stroke; stroke:#ffffff; stroke-width:3px;">${k}</text>`;
    }

    extraLabels.forEach(lb => {
      ptsSvg += `<text x="${lb.x.toFixed(1)}" y="${lb.y.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a" style="paint-order:stroke; stroke:#ffffff; stroke-width:3px;">${lb.text}</text>`;
    });

    const noteSvg = spec.centerNote
      ? `<rect x="75" y="256" width="240" height="24" rx="6" fill="#fffbeb" stroke="#fcd34d"/><text x="195" y="272" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${spec.centerNote}</text>`
      : "";

    return `
      <svg viewBox="0 0 390 290" width="370" height="275" role="img" aria-label="円の定理問題図">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(241,245,249,0.45)" stroke="#64748b" stroke-width="2"/>
        ${angleSvg}
        ${segSvg}
        ${rightSvg}
        ${ptsSvg}
        ${noteSvg}
      </svg>
    `;
  }

  // =========================================================================
  // クイズ制御
  // =========================================================================
  let saved = loadSaved();
  let currentCat = "inscribed";
  let queue = [];
  let qIdx = 0;
  let answered = 0;
  let correct = 0;
  let streak = 0;
  let hasAnswered = false;
  let shuffledChoices = [];

  const el = {
    quizSection: document.getElementById("quizSection"),
    catTabs: document.getElementById("quizCatTabs"),
    wrongCountText: document.getElementById("quizWrongCount"),
    countSelect: document.getElementById("quizCountSelect"),
    customCount: document.getElementById("quizCustomCount"),
    restartBtn: document.getElementById("quizRestartBtn"),
    statCorrect: document.getElementById("quizStatCorrect"),
    statAnswered: document.getElementById("quizStatAnswered"),
    statStreak: document.getElementById("quizStatStreak"),
    statSolved: document.getElementById("quizStatSolved"),
    bodyWrap: document.getElementById("quizBodyWrap"),
    emptyWrap: document.getElementById("quizEmptyWrap"),
    resultWrap: document.getElementById("quizResultWrap"),
    catBadge: document.getElementById("quizCatBadge"),
    titleBadge: document.getElementById("quizTitleBadge"),
    progressText: document.getElementById("quizProgressText"),
    progressFill: document.getElementById("quizProgressFill"),
    questionText: document.getElementById("quizQuestionText"),
    diagramWrap: document.getElementById("quizDiagramWrap"),
    choicesWrap: document.getElementById("quizChoicesWrap"),
    hintBtn: document.getElementById("quizHintBtn"),
    nextBtn: document.getElementById("quizNextBtn"),
    hintBox: document.getElementById("quizHintBox"),
    expBox: document.getElementById("quizExpBox"),
    expHead: document.getElementById("quizExpHead"),
    expText: document.getElementById("quizExpText"),
    resultScore: document.getElementById("quizResultScore"),
    resultMsg: document.getElementById("quizResultMsg"),
    retryBtn: document.getElementById("quizRetryBtn"),
    backAnimBtns: document.querySelectorAll(".js-back-to-anim")
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          solvedIds: Array.isArray(p.solvedIds) ? p.solvedIds : [],
          wrongIds: Array.isArray(p.wrongIds) ? p.wrongIds : []
        };
      }
    } catch (e) { /* ignore */ }
    return { solvedIds: [], wrongIds: [] };
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (e) { /* ignore */ }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function updateStats() {
    el.statCorrect.textContent = String(correct);
    el.statAnswered.textContent = String(answered);
    el.statStreak.textContent = String(streak);
    el.statSolved.textContent = String(saved.solvedIds.length);
    el.wrongCountText.textContent = `ミス ${saved.wrongIds.length}問`;
  }

  function getLimit(avail) {
    const val = el.countSelect.value;
    if (val === "all") return avail;
    if (val === "custom") {
      const n = parseInt(el.customCount.value, 10);
      return Number.isFinite(n) && n > 0 ? Math.min(n, avail) : avail;
    }
    return Math.min(parseInt(val, 10), avail);
  }

  function startSession() {
    let pool = [];
    if (currentCat === "wrong") {
      pool = QUESTIONS.filter(q => saved.wrongIds.includes(q.id));
    } else {
      pool = QUESTIONS.filter(q => q.cat === currentCat);
    }

    const picked = shuffle(pool);
    queue = picked.slice(0, getLimit(picked.length));
    qIdx = 0;
    answered = 0;
    correct = 0;
    streak = 0;
    hasAnswered = false;

    updateStats();

    if (queue.length === 0) {
      el.bodyWrap.style.display = "none";
      el.resultWrap.style.display = "none";
      el.emptyWrap.style.display = "block";
    } else {
      el.emptyWrap.style.display = "none";
      el.resultWrap.style.display = "none";
      el.bodyWrap.style.display = "block";
      renderQuestion();
    }
  }

  function renderQuestion() {
    const q = queue[qIdx];
    hasAnswered = false;

    const catInfo = CATEGORIES[q.cat];
    el.catBadge.textContent = catInfo ? catInfo.label : q.cat;
    el.titleBadge.textContent = q.title;
    el.progressText.textContent = `${qIdx + 1} / ${queue.length}`;
    el.progressFill.style.width = `${Math.round((qIdx / queue.length) * 100)}%`;

    el.questionText.textContent = q.question;
    el.diagramWrap.innerHTML = renderCircleQuizSvg(q.svg);

    shuffledChoices = shuffle(q.choices);
    el.choicesWrap.innerHTML = "";
    const labels = ["A", "B", "C", "D"];
    shuffledChoices.forEach((choiceText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-choice-btn";
      const labelChar = labels[idx] || String(idx + 1);
      btn.innerHTML = `<span class="quiz-choice-key">${labelChar}</span><span>${choiceText}</span>`;
      btn.addEventListener("click", () => handleAnswer(choiceText, btn));
      el.choicesWrap.appendChild(btn);
    });

    el.hintBox.style.display = "none";
    el.hintBox.textContent = `💡 ヒント：${q.hint}`;
    el.expBox.style.display = "none";
    el.expBox.className = "quiz-exp-box";
    el.nextBtn.style.display = "none";
  }

  function handleAnswer(selected, btn) {
    if (hasAnswered) return;
    hasAnswered = true;

    const q = queue[qIdx];
    const ok = selected === q.answer;
    answered += 1;

    if (ok) {
      correct += 1;
      streak += 1;
      if (!saved.solvedIds.includes(q.id)) saved.solvedIds.push(q.id);
      saved.wrongIds = saved.wrongIds.filter(id => id !== q.id);
    } else {
      streak = 0;
      if (!saved.wrongIds.includes(q.id)) saved.wrongIds.push(q.id);
    }
    persistSaved();
    updateStats();

    el.choicesWrap.querySelectorAll(".quiz-choice-btn").forEach((b, i) => {
      b.disabled = true;
      if (shuffledChoices[i] === q.answer) b.classList.add("correct");
      else if (b === btn && !ok) b.classList.add("wrong");
    });

    el.expBox.className = `quiz-exp-box ${ok ? "is-correct" : "is-wrong"}`;
    el.expHead.textContent = ok ? "⭕ 正解！" : `❌ 惜しい！（正解：${q.answer}）`;
    el.expText.textContent = q.exp;
    el.expBox.style.display = "block";
    el.nextBtn.textContent = qIdx + 1 < queue.length ? "次の問題へ →" : "結果を見る →";
    el.nextBtn.style.display = "inline-flex";
  }

  function showResult() {
    el.bodyWrap.style.display = "none";
    el.resultWrap.style.display = "flex";
    el.progressFill.style.width = "100%";

    const total = queue.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    el.resultScore.textContent = `${correct} / ${total} 問正解（${pct}%）`;
    if (pct === 100) {
      el.resultMsg.textContent = "パーフェクト！円の定理がしっかり身についています！";
    } else if (pct >= 70) {
      el.resultMsg.textContent = "よくできました！間違えた問題は「復習リスト」やアニメーション解説で確認できます。";
    } else {
      el.resultMsg.textContent = "「アニメーション解説に戻る」で図の動きを確認してからもう一度挑戦するとバッチリ解けます！";
    }
  }

  function selectCategory(catId) {
    currentCat = CATEGORIES[catId] || catId === "wrong" ? catId : "mixed";
    el.catTabs.querySelectorAll(".quiz-cat-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.cat === currentCat);
    });
    startSession();
  }

  // イベント設定
  if (el.catTabs) {
    el.catTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".quiz-cat-btn");
      if (!btn) return;
      selectCategory(btn.dataset.cat);
    });
    el.countSelect.addEventListener("change", () => {
      el.customCount.style.display = el.countSelect.value === "custom" ? "inline-block" : "none";
      startSession();
    });
    el.customCount.addEventListener("change", startSession);
    el.restartBtn.addEventListener("click", startSession);
    el.retryBtn.addEventListener("click", startSession);
    el.hintBtn.addEventListener("click", () => { el.hintBox.style.display = "block"; });
    el.nextBtn.addEventListener("click", () => {
      if (qIdx + 1 < queue.length) {
        qIdx += 1;
        renderQuestion();
      } else {
        showResult();
      }
    });
  }

  // app.js から呼び出す公開 API
  window.CircleQuiz = {
    open(theoremName) {
      const urlParams = new URLSearchParams(window.location.search);
      const pCount = urlParams.get("count");
      if (pCount && el.countSelect) {
        const hasOpt = Array.from(el.countSelect.options).some(o => o.value === pCount);
        if (hasOpt) {
          el.countSelect.value = pCount;
          if (el.customCount) el.customCount.style.display = "none";
        } else {
          const n = parseInt(pCount, 10);
          if (n > 0 && el.customCount) {
            el.countSelect.value = "custom";
            el.customCount.value = String(n);
            el.customCount.style.display = "inline-block";
          }
        }
      }
      const mapped = theoremName === "unified" ? "mixed" : (CATEGORIES[theoremName] ? theoremName : "inscribed");
      selectCategory(mapped);
    },
    getQuestions: () => QUESTIONS
  };
})();
