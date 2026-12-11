/**
 * 円の定理ビジュアル解説（円周角の定理・内接する四角形と外角・接弦定理）
 * HTML5 Canvas を使ったインタラクティブ幾何アニメーション
 */

(function () {
  const canvas = document.getElementById("theoremCanvas");
  const ctx = canvas.getContext("2d");

  const el = {
    tabBtns: document.querySelectorAll(".tab-btn"),
    showAnglesToggle: document.getElementById("showAnglesToggle"),
    showLabelsToggle: document.getElementById("showLabelsToggle"),
    floatingFormula: document.getElementById("floatingFormula"),
    dragHintText: document.getElementById("dragHintText"),
    stepDots: document.getElementById("stepDots"),
    prevStepBtn: document.getElementById("prevStepBtn"),
    playAnimBtn: document.getElementById("playAnimBtn"),
    nextStepBtn: document.getElementById("nextStepBtn"),
    demoSweepBtn: document.getElementById("demoSweepBtn"),
    theoremHeading: document.getElementById("theoremHeading"),
    theoremSubtitle: document.getElementById("theoremSubtitle"),
    liveMetrics: document.getElementById("liveMetrics"),
    stepBadge: document.getElementById("stepBadge"),
    stepTitle: document.getElementById("stepTitle"),
    stepDescription: document.getElementById("stepDescription"),
    stepMathBox: document.getElementById("stepMathBox"),
    presetButtons: document.getElementById("presetButtons"),
    mainLayout: document.querySelector(".main-layout"),
    quizSection: document.getElementById("quizSection"),
    startPracticeBtn: document.getElementById("startPracticeFromTheoremBtn"),
    backToAnimBtns: document.querySelectorAll(".js-back-to-anim")
  };

  let lastTheorem = "inscribed";

  // カラーパレット
  const COLORS = {
    circle: "#64748b",
    circleFill: "rgba(241, 245, 249, 0.35)",
    primary: "#2563eb",
    primaryFill: "rgba(37, 99, 235, 0.22)",
    danger: "#dc2626",
    dangerFill: "rgba(220, 38, 38, 0.20)",
    success: "#059669",
    successFill: "rgba(5, 150, 105, 0.22)",
    purple: "#7c3aed",
    purpleFill: "rgba(124, 58, 237, 0.22)",
    amber: "#d97706",
    amberFill: "rgba(217, 119, 6, 0.24)",
    guide: "#475569",
    chord: "#1e293b",
    arcHighlight: "#f59e0b"
  };

  // アプリ状態
  const state = {
    theorem: "inscribed", // "inscribed" | "cyclic" | "tangent" | "unified"
    step: 0,
    maxStep: 4,
    stepProgress: 1,
    isPlaying: false,
    playTimer: 0,
    isDemoSweeping: false,
    demoTime: 0,
    showAngles: true,
    showLabels: true,
    draggingKey: null,
    hoverKey: null,

    // 各定理の点（中心Oからの極座標ラジアン）
    points: {
      inscribed: {
        A: degToRad(140),
        B: degToRad(35),
        P: degToRad(-105)
      },
      cyclic: {
        A: degToRad(-130),
        B: degToRad(160),
        C: degToRad(50),
        D: degToRad(-30)
      },
      tangent: {
        A: degToRad(90),
        B: degToRad(-20),
        P: degToRad(-130)
      },
      unified: {
        A: degToRad(90),
        B: degToRad(-20),
        P: degToRad(-125),
        C: degToRad(45)
      }
    }
  };

  // Canvas ジオメトリ基準値
  let view = { w: 640, h: 480, cx: 320, cy: 245, r: 155 };

  // --- 角度・幾何ユーティリティ ---
  function degToRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function radToDeg(rad) {
    return (rad * 180) / Math.PI;
  }

  // 整数ならそのまま、.5 などの小数は小数第1位まで表示する
  function fmtDeg(deg) {
    const r = Math.round(deg * 10) / 10;
    return Number.isInteger(r) ? String(r) : r.toFixed(1);
  }

  function normAngle(rad) {
    const twoPi = Math.PI * 2;
    return ((rad % twoPi) + twoPi) % twoPi;
  }

  function normSigned(rad) {
    let a = normAngle(rad);
    if (a > Math.PI) a -= Math.PI * 2;
    return a;
  }

  function easeInOutCubic(t) {
    const c = Math.max(0, Math.min(1, t));
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function ptOnCircle(angle, radius = view.r) {
    return {
      x: view.cx + radius * Math.cos(angle),
      y: view.cy + radius * Math.sin(angle)
    };
  }

  function vecAngle(from, to) {
    return Math.atan2(to.y - from.y, to.x - from.x);
  }

  function dist(p1, p2) {
    return Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  // 2辺 (vertex->p1, vertex->p2) が作る小さい方の角 (0〜π) の開始角とスイープ角を返す
  function getInnerAngleArc(vertex, p1, p2) {
    const a1 = vecAngle(vertex, p1);
    const a2 = vecAngle(vertex, p2);
    const diff = normSigned(a2 - a1);
    if (diff >= 0) {
      return { start: a1, sweep: diff, angle: diff };
    }
    return { start: a2, sweep: -diff, angle: -diff };
  }

  // 指定した扇形を描く
  function drawSector(vertex, startAngle, sweepAngle, radius, fillColor, strokeColor, labelText = "", labelColor = null, alpha = 1) {
    if (Math.abs(sweepAngle) < 0.002 || alpha <= 0.01) return;
    const start = sweepAngle >= 0 ? startAngle : startAngle + sweepAngle;
    const sweep = Math.abs(sweepAngle);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(vertex.x, vertex.y);
    ctx.arc(vertex.x, vertex.y, radius, start, start + sweep);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(vertex.x, vertex.y, radius, start, start + sweep);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (labelText && state.showAngles) {
      const mid = start + sweep / 2;
      const lr = radius + 16;
      const lx = vertex.x + lr * Math.cos(mid);
      const ly = vertex.y + lr * Math.sin(mid);
      ctx.font = "700 13px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      const w = ctx.measureText(labelText).width + 8;
      ctx.fillRect(lx - w / 2, ly - 10, w, 20);
      ctx.fillStyle = labelColor || strokeColor;
      ctx.fillText(labelText, lx, ly);
    }
    ctx.restore();
  }

  // 2点間の線分を描画（t: 0〜1 で伸縮アニメーション対応）
  function drawSegment(p1, p2, color, width = 2.2, dashed = false, t = 1, alpha = 1) {
    if (t <= 0 || alpha <= 0.01) return;
    const ex = lerp(p1.x, p2.x, t);
    const ey = lerp(p1.y, p2.y, t);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  // 三角形を淡く塗りつぶす
  function fillTriangle(p1, p2, p3, fillColor, alpha = 1) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.restore();
  }

  // 等長線（二等辺三角形のチョンチョン記号）
  function drawTickMark(p1, p2, color, count = 1, alpha = 1) {
    if (alpha <= 0.01) return;
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const ang = vecAngle(p1, p2);
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang);
    const tx = Math.cos(ang);
    const ty = Math.sin(ang);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    for (let i = 0; i < count; i++) {
      const offset = (i - (count - 1) / 2) * 5;
      const bx = mx + tx * offset;
      const by = my + ty * offset;
      ctx.beginPath();
      ctx.moveTo(bx - nx * 5, by - ny * 5);
      ctx.lineTo(bx + nx * 5, by + ny * 5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 直角記号（┐）を描画
  function drawRightAngleMark(vertex, p1, p2, color, size = 14, alpha = 1) {
    if (alpha <= 0.01) return;
    const a1 = vecAngle(vertex, p1);
    const a2 = vecAngle(vertex, p2);
    const u1 = { x: Math.cos(a1) * size, y: Math.sin(a1) * size };
    const u2 = { x: Math.cos(a2) * size, y: Math.sin(a2) * size };

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(vertex.x + u1.x, vertex.y + u1.y);
    ctx.lineTo(vertex.x + u1.x + u2.x, vertex.y + u1.y + u2.y);
    ctx.lineTo(vertex.x + u2.x, vertex.y + u2.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // 頂点とラベルを描画
  function drawPoint(pt, label, isDraggable = true, isHovered = false, color = COLORS.primary, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;

    if (isHovered) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 13, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(37, 99, 235, 0.16)";
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(pt.x, pt.y, isDraggable ? 6.5 : 4.5, 0, Math.PI * 2);
    ctx.fillStyle = isDraggable ? "#ffffff" : color;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = color;
    ctx.stroke();

    if (label && state.showLabels) {
      // 中心から外向きに少し離してラベル表示
      const dir = pt.x === view.cx && pt.y === view.cy
        ? -Math.PI / 2
        : vecAngle({ x: view.cx, y: view.cy }, pt);
      const offset = pt.x === view.cx && pt.y === view.cy ? 16 : 20;
      const lx = pt.x + Math.cos(dir) * offset;
      const ly = pt.y + Math.sin(dir) * offset;
      ctx.font = "800 15px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#0f172a";
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  // 角度ピースが頂点1から頂点2へ移動・回転して重なるアニメーション
  function drawSlidingAnglePiece(fromV, fromStart, sweep, toV, toStart, radius, fillColor, strokeColor, progress) {
    const t = easeInOutCubic(progress);
    const vx = lerp(fromV.x, toV.x, t);
    const vy = lerp(fromV.y, toV.y, t);
    const rotDiff = normSigned(toStart - fromStart);
    const curStart = fromStart + rotDiff * t;
    drawSector({ x: vx, y: vy }, curStart, sweep, radius, fillColor, strokeColor, "", null, 0.9);
  }

  // --- 各定理の幾何計算 ---

  // 1. 円周角の定理の幾何
  function computeInscribedGeometry() {
    const { A: angA, B: angB, P: angP } = state.points.inscribed;
    const O = { x: view.cx, y: view.cy };
    const A = ptOnCircle(angA);
    const B = ptOnCircle(angB);
    const P = ptOnCircle(angP);
    const angQ = normAngle(angP + Math.PI);
    const Q = ptOnCircle(angQ);

    // Pを含まない側の弧ABを特定
    const sweepAB = normAngle(angB - angA);
    const posP = normAngle(angP - angA);
    const arcOnAB = posP > sweepAB;
    const arcStart = arcOnAB ? angA : angB;
    const arcSweep = arcOnAB ? sweepAB : Math.PI * 2 - sweepAB;

    const pArc = getInnerAngleArc(P, A, B);
    const centralDeg = Math.round(radToDeg(arcSweep));
    // 大きい角（中心角）が奇数の場合、半分になる円周角は小数（.5°）で表す
    const inscribedDeg = centralDeg / 2;

    // POを基準とした向き付き角（内/外判定用）
    const pToO = vecAngle(P, O);
    const dirA = normSigned(vecAngle(P, A) - pToO);
    const dirB = normSigned(vecAngle(P, B) - pToO);
    const centerInside = dirA * dirB <= 0;

    let alphaDeg;
    let betaDeg;
    let subtractFlipped = false;
    if (centerInside) {
      alphaDeg = Math.min(Math.floor(inscribedDeg), Math.round(radToDeg(Math.abs(dirA))));
      betaDeg = Math.round((inscribedDeg - alphaDeg) * 10) / 10;
    } else {
      const rawA = radToDeg(Math.abs(dirA));
      const rawB = radToDeg(Math.abs(dirB));
      if (rawA >= rawB) {
        betaDeg = Math.round(rawB);
        alphaDeg = Math.round((betaDeg + inscribedDeg) * 10) / 10;
      } else {
        subtractFlipped = true;
        alphaDeg = Math.round(rawA);
        betaDeg = Math.round((alphaDeg + inscribedDeg) * 10) / 10;
      }
    }

    return {
      O, A, B, P, Q,
      angA, angB, angP, angQ,
      arcStart, arcSweep,
      pArc,
      inscribedDeg,
      centralDeg,
      alphaDeg,
      betaDeg,
      subtractFlipped,
      dirA,
      dirB,
      centerInside
    };
  }

  // 2. 円に内接する四角形と外角の幾何
  function computeCyclicGeometry() {
    const { A: angA, B: angB, C: angC, D: angD } = state.points.cyclic;
    const O = { x: view.cx, y: view.cy };
    const A = ptOnCircle(angA);
    const B = ptOnCircle(angB);
    const C = ptOnCircle(angC);
    const D = ptOnCircle(angD);

    // BCをC側に延長した点E
    const dirBC = vecAngle(B, C);
    const extLen = view.r * 0.95;
    const E = {
      x: C.x + Math.cos(dirBC) * extLen,
      y: C.y + Math.sin(dirBC) * extLen
    };

    const arcA = getInnerAngleArc(A, B, D);
    const arcC = getInnerAngleArc(C, D, B);
    const arcExt = getInnerAngleArc(C, D, E);

    // 中心角（BDで分かれる2つの弧）
    // D->B（時計回り）と B->D（時計回り）のどちら側にAがあるか
    const sweepDB = normAngle(angB - angD);
    const posA = normAngle(angA - angD);
    const aIsOnDB = posA < sweepDB;
    const cStart = aIsOnDB ? angB : angD;
    const cSweep = aIsOnDB ? Math.PI * 2 - sweepDB : sweepDB; // ∠Aに対応する中心角（C側を通る弧）
    const aStart = aIsOnDB ? angD : angB;
    const aSweep = aIsOnDB ? sweepDB : Math.PI * 2 - sweepDB; // ∠Cに対応する中心角（A側を通る弧）

    const centralA = Math.round(radToDeg(cSweep));
    const centralC = 360 - centralA;
    // 中心角が奇数の場合、半分になる内角・外角は小数（.5°）で表す
    const degA = centralA / 2;
    const degC = centralC / 2;
    const degExt = degA;

    return {
      O, A, B, C, D, E,
      angA, angB, angC, angD,
      arcA, arcC, arcExt,
      cStart, cSweep,
      aStart, aSweep,
      centralA, centralC,
      degA, degC, degExt
    };
  }

  // 3. 接弦定理の幾何
  function computeTangentGeometry() {
    const { A: angA, B: angB, P: angP } = state.points.tangent;
    const O = { x: view.cx, y: view.cy };
    const A = ptOnCircle(angA);
    const B = ptOnCircle(angB);
    const P = ptOnCircle(angP);

    // Aにおける接線（+90°方向をT1, -90°方向をT2とする）
    const tanLen = view.r * 1.15;
    const tanAng1 = angA + Math.PI / 2;
    const tanAng2 = angA - Math.PI / 2;
    const T1 = { x: A.x + Math.cos(tanAng1) * tanLen, y: A.y + Math.sin(tanAng1) * tanLen };
    const T2 = { x: A.x + Math.cos(tanAng2) * tanLen, y: A.y + Math.sin(tanAng2) * tanLen };

    // PがA->B（時計回り）の弧上にあるか判定し、反対側の接線を選択
    const sweepAB = normAngle(angB - angA);
    const posP = normAngle(angP - angA);
    const pOnClockwiseAB = posP < sweepAB;

    // Pが時計回りA->B側にあるなら、対応する接弦角は反時計回り側(T2)とABの間
    const targetT = pOnClockwiseAB ? T2 : T1;
    const otherT = pOnClockwiseAB ? T1 : T2;

    const pArc = getInnerAngleArc(P, A, B);
    const batArc = getInnerAngleArc(A, B, targetT);

    // 直径の反対側の点 P'
    const angPPrime = normAngle(angA + Math.PI);
    const PPrime = ptOnCircle(angPPrime);

    // PとP'が弦ABで分けられた同じ弧側にあるか判定（同じ側なら弧上でP→P'へ移動可能）
    const posPPrime = normAngle(angPPrime - angA);
    const pSameSide = (posP < sweepAB) === (posPPrime < sweepAB);
    const arcMoveDelta = pSameSide ? (posPPrime - posP) : 0;

    const degP = Math.round(radToDeg(pArc.angle));
    const degBAT = degP;

    return {
      O, A, B, P, PPrime, T1, T2, targetT, otherT,
      angA, angB, angP, angPPrime,
      pArc, batArc,
      degP, degBAT,
      pOnClockwiseAB,
      pSameSide,
      arcMoveDelta
    };
  }

  // 4. 3定理統合アニメーションの幾何
  function computeUnifiedGeometry() {
    const { A: angA, B: angB, P: angP, C: angC } = state.points.unified;
    const O = { x: view.cx, y: view.cy };
    const A = ptOnCircle(angA);
    const B = ptOnCircle(angB);
    const P = ptOnCircle(angP);
    const C = ptOnCircle(angC);

    // 時計回り順 A -> P -> B -> C の前提で、下側の弧 B -> C -> A の中心角（2θ）
    const sweepAB = normAngle(angB - angA); // 上側弧（P側）
    const centralStart = angB;
    const centralSweep = Math.PI * 2 - sweepAB; // 下側弧（C側）＝ 2θ

    const pArc = getInnerAngleArc(P, A, B);
    const cArc = getInnerAngleArc(C, A, B);

    // 接点Aにおける接線（C→Aの向きに沿った接線方向）と接弦角 ∠BAT
    const tanDir = angA - Math.PI / 2;
    const TanR = {
      x: A.x + Math.cos(tanDir) * view.r * 1.08,
      y: A.y + Math.sin(tanDir) * view.r * 1.08
    };
    const TanL = {
      x: A.x - Math.cos(tanDir) * view.r * 0.95,
      y: A.y - Math.sin(tanDir) * view.r * 0.95
    };
    const tanArc = getInnerAngleArc(A, B, TanR);

    const centralDeg = Math.round(radToDeg(centralSweep));
    // 大きい角（中心角）が奇数の場合、半分になる円周角・外角・接弦角は小数（.5°）で表す
    const thetaDeg = centralDeg / 2;
    const oppDeg = 180 - thetaDeg;

    return {
      O, A, B, P, C, TanR, TanL, tanDir, tanArc,
      angA, angB, angP, angC,
      centralStart, centralSweep,
      otherStart: angA,
      otherSweep: sweepAB,
      pArc, cArc,
      thetaDeg,
      centralDeg,
      oppDeg
    };
  }

  // 統合モード用：点Cの角度から外角/接弦角の幾何（C→Aの極限を含む）を計算
  function getUnifiedSecant(g, angCVal) {
    const diffCA = normAngle(g.angA - angCVal);
    const isAtLimit = diffCA < 0.005 || diffCA > Math.PI * 2 - 0.005;
    const curC = isAtLimit ? g.A : ptOnCircle(angCVal);
    const secDir = isAtLimit ? g.tanDir : vecAngle(g.A, curC);

    const E = {
      x: curC.x + Math.cos(secDir) * view.r * 1.02,
      y: curC.y + Math.sin(secDir) * view.r * 1.02
    };
    const Topp = {
      x: g.A.x - Math.cos(secDir) * view.r * 0.95,
      y: g.A.y - Math.sin(secDir) * view.r * 0.95
    };
    const extArc = getInnerAngleArc(curC, g.B, E);
    const innerCArc = getInnerAngleArc(curC, g.A, g.B);

    return { isAtLimit, curC, secDir, E, Topp, extArc, innerCArc, diffCA };
  }

  // --- 各定理の解説データ生成 ---
  function getTheoremContent() {
    if (state.theorem === "unified") {
      const g = computeUnifiedGeometry();
      const tStr = fmtDeg(g.thetaDeg);
      const cStr = fmtDeg(g.centralDeg);
      const oStr = fmtDeg(g.oppDeg);
      const steps = [
        {
          title: "3つの定理はすべて1つのストーリーでつながる！",
          desc: "円周角の定理、内接する四角形と外角、そして接弦定理は、実はすべて「同じ大きさの角 θ」を生み出す親戚のような定理です。1つの円の上で順番に変形させて確かめましょう！",
          math: `共通の角度 θ = ${tStr}° （中心角 2θ = ${cStr}°）`
        },
        {
          title: "① 円周角の定理：中心角の半分が円周角 (θ)",
          desc: "まず、下の弧 AB に対する中心角 ∠AOB（2θ）と、上側の円周角 ∠APB（θ）を確認します。どんな場所でも円周角は中心角のちょうど半分です。",
          math: `∠AOB = ${cStr}°  →  円周角 ∠APB = ${tStr}°`
        },
        {
          title: "② 内接四角形：反対側の点 C と合わせて 180°",
          desc: "下の弧 AB 上に点 C をとって内接四角形 APBC を作ります。2つの中心角を合わせると 360° なので、向かい合う角（∠P と ∠C）の和は 180° になります。",
          math: `∠P (${tStr}°) + ∠C (${oStr}°) = 180°`
        },
        {
          title: "③ 内接四角形の外角 ＝ 向かいの角 ∠P (θ)",
          desc: "辺 AC を点 C の先へ延長（E）すると一直線は 180° なので、外角 ∠BCE も「180° − ∠C」となり、向かいの内角 ∠P（θ）とピタリと一致します！",
          math: `外角 ∠BCE = 180° − ${oStr}° = ${tStr}° = ∠APB`
        },
        {
          title: "④ 極限の変身！点 C を A へ近づけると…接弦定理！",
          desc: "点 C を円周に沿って点 A にどんどん近づけ、ついに A に重ねます。すると割線 ACE は接点 A での「接線」に、辺 CB は「弦 AB」になり、外角 ∠BCE がそのまま「接弦角 ∠BAT」に変身します！",
          math: `点 C → A のとき：外角 ∠BCE (${tStr}°)  ⇒  接弦角 ∠BAT (${tStr}°)`
        },
        {
          title: "まとめ：3つの定理はぜんぶ同じ角度 θ だった！",
          desc: "「円周角の定理」→「内接四角形の対角と外角」→「点 C を A に重ねた極限としての接弦定理」。すべて 1 本の線でつながっています！「🔄 点を動かすデモ」で連続変化も見てみましょう。",
          math: `円周角 (${tStr}°) ＝ 外角 (${tStr}°) ＝ 接弦角 (${tStr}°)`
        }
      ];

      return {
        heading: "★ 3つの定理のつながり（統合解説）",
        subtitle: "円周角 → 内接四角形の外角 → 点CをAに重ねて接弦定理へ！すべてが連続してつながる様子をアニメーションで解説します。",
        dragHint: "💡 A, B, P, C をドラッグ可能（点Cを点Aにドラッグして重ねることもできます）",
        formula: `中心角 2θ (${cStr}°) → 円周角・外角・接弦角 すべて θ (${tStr}°)`,
        metrics: [
          { label: "円周角 ∠APB (θ)", value: `${tStr}°`, color: COLORS.primary },
          { label: "中心角 ∠AOB (2θ)", value: `${cStr}°`, color: COLORS.danger },
          { label: "内角 ∠C (180°−θ)", value: `${oStr}°`, color: COLORS.purple },
          { label: "外角 / 接弦角", value: `${tStr}°`, color: COLORS.amber }
        ],
        steps,
        presets: [
          { label: "標準 (55°)", apply: () => { state.points.unified = { A: degToRad(90), B: degToRad(-20), P: degToRad(-125), C: degToRad(45) }; } },
          { label: "奇数の中心角 (θ = 55.5°)", apply: () => { state.points.unified = { A: degToRad(91), B: degToRad(-20), P: degToRad(-125), C: degToRad(45) }; } },
          { label: "小さめの角 (35°)", apply: () => { state.points.unified = { A: degToRad(90), B: degToRad(20), P: degToRad(-110), C: degToRad(58) }; } },
          { label: "大きめの角 (75°)", apply: () => { state.points.unified = { A: degToRad(105), B: degToRad(-45), P: degToRad(-140), C: degToRad(40) }; } }
        ]
      };
    }

    if (state.theorem === "inscribed") {
      const g = computeInscribedGeometry();
      const alpha = g.alphaDeg;
      const beta = g.betaDeg;
      const insStr = fmtDeg(g.inscribedDeg);
      const cenStr = fmtDeg(g.centralDeg);
      const aStr = fmtDeg(alpha);
      const bStr = fmtDeg(beta);
      const a2Str = fmtDeg(2 * alpha);
      const b2Str = fmtDeg(2 * beta);
      const diffExpr = g.centerInside
        ? `${aStr}° + ${bStr}°`
        : (g.subtractFlipped ? `${bStr}° − ${aStr}°` : `${aStr}° − ${bStr}°`);

      const steps = [
        {
          title: "1つの弧に対する円周角と中心角",
          desc: "同じ弧 AB に対する円周角（∠APB）は、中心角（∠AOB）のちょうど半分になります。中心角が奇数のときは、半分になる円周角が .5° の小数になります。",
          math: `円周角 ∠APB = ${insStr}° ／ 中心角 ∠AOB = ${cenStr}°`
        },
        {
          title: "補助線：P から中心 O を通る直径を引く",
          desc: "なぜ半分になるのかを証明するために、点 P から円の中心 O を通って反対側（点 Q）までまっすぐ補助線を引きます。",
          math: "直径 PQ によって ∠APB と ∠AOB を2つの三角形に分けて考えます。"
        },
        {
          title: "二等辺三角形 △OAP と外角の性質",
          desc: `OA と OP はどちらも円の半径なので長さは同じです。よって △OAP は二等辺三角形となり、2つの底角（緑）は等しくなります（α = ${aStr}°）。外角の性質より、中心側の角は 2α になります。`,
          math: `∠OPA = ∠OAP = ${aStr}°  →  外角 ∠AOQ = 2 × ${aStr}° = ${a2Str}°`
        },
        {
          title: "もう片方の △OBP でも同じことが起きる",
          desc: `同じく OB = OP（半径）なので △OBP も二等辺三角形です。底角（紫）を β とすると、中心側の外角は 2β になります。`,
          math: `∠OPB = ∠OBP = ${bStr}°  →  外角 ∠BOQ = 2 × ${bStr}° = ${b2Str}°`
        },
        {
          title: "まとめ：中心角はいつも円周角の2倍！",
          desc: g.centerInside
            ? "2つの結果を足し合わせると、中心角は 2α + 2β = 2(α + β) となり、円周角 (α + β) のちょうど2倍になります！点 P を同じ弧の上で動かしても角度は変わりません。"
            : "中心 O が外側にある場合も、引き算でやはり円周角のちょうど2倍になります！",
          math: `∠AOB = 2(${diffExpr}) = 2 × ${insStr}° = ${cenStr}°`
        }
      ];

      return {
        heading: "1. 円周角の定理",
        subtitle: "1つの弧に対する円周角の大きさは、その弧に対する中心角の半分に等しい。",
        dragHint: "💡 円周上の点 A, B, P をドラッグして自由に変形できます",
        formula: `∠AOB (${cenStr}°) = 2 × ∠APB (${insStr}°)`,
        metrics: [
          { label: "円周角 ∠APB", value: `${insStr}°`, color: COLORS.primary },
          { label: "中心角 ∠AOB", value: `${cenStr}°`, color: COLORS.danger }
        ],
        steps,
        presets: [
          { label: "標準 (52.5° / 105°)", apply: () => { state.points.inscribed = { A: degToRad(140), B: degToRad(35), P: degToRad(-105) }; } },
          { label: "直径なら直角 (90°)", apply: () => { state.points.inscribed = { A: degToRad(180), B: degToRad(0), P: degToRad(-115) }; } },
          { label: "中心が外にある形", apply: () => { state.points.inscribed = { A: degToRad(135), B: degToRad(60), P: degToRad(-20) }; } },
          { label: "鈍角 (>90°)", apply: () => { state.points.inscribed = { A: degToRad(170), B: degToRad(10), P: degToRad(115) }; } }
        ]
      };
    }

    if (state.theorem === "cyclic") {
      const g = computeCyclicGeometry();
      const aStr = fmtDeg(g.degA);
      const cStr = fmtDeg(g.degC);
      const extStr = fmtDeg(g.degExt);
      const caStr = fmtDeg(g.centralA);
      const ccStr = fmtDeg(g.centralC);
      const steps = [
        {
          title: "円に内接する四角形と外角",
          desc: "4つの頂点 A, B, C, D がすべて円周上にある四角形では、「向かい合う角の和が 180°」になり、さらに「外角（∠DCE）は向かいの内角（∠A）と等しい」という重要な性質があります。",
          math: `∠A = ${aStr}° ／ ∠C = ${cStr}° ／ 外角 ∠DCE = ${extStr}°`
        },
        {
          title: "中心 O と頂点 B, D を結ぶ",
          desc: "円周角の定理を使うために、中心 O と B, D を半径で結びます。∠A に対する中心角（青）は 2∠A、向かいの ∠C に対する反対側の中心角（赤）は 2∠C です。",
          math: `青の中心角 = 2 × ${aStr}° = ${caStr}° ／ 赤の中心角 = 2 × ${cStr}° = ${ccStr}°`
        },
        {
          title: "中心をぐるっと1周 (360°) → 対角の和は 180°",
          desc: "2つの中心角を合わせると、ちょうど円の中心を1周（360°）します。両辺を 2 で割ると、向かい合う角の合計が 180° になることが分かります！",
          math: `2∠A + 2∠C = 360°  →  ∠A + ∠C = ${aStr}° + ${cStr}° = 180°`
        },
        {
          title: "一直線の角 (180°) と外角 ∠DCE",
          desc: "辺 BC を C の先へ延長すると、一直線 BCE は 180° です。つまり、内角 ∠C とその隣の外角 ∠DCE の合計も 180° になります。",
          math: `∠C + 外角∠DCE = 180°  →  外角∠DCE = 180° − ${cStr}°`
        },
        {
          title: "結論：外角 ∠DCE は向かいの内角 ∠A に等しい！",
          desc: "∠A も 外角∠DCE も、どちらも「180° − ∠C」なので同じ大きさになります！青い角度ピース（∠A）がそのまま外角 ∠DCE に重なる様子を見てみましょう。",
          math: `∠DCE = ∠A = ${aStr}° （対角の和: ${aStr}° + ${cStr}° = 180°）`
        }
      ];

      return {
        heading: "2. 円に内接する四角形と外角",
        subtitle: "対角の和は 180° になり、1つの外角はその隣の内角に向かい合う角（内対角）に等しい。",
        dragHint: "💡 4つの頂点 A, B, C, D をドラッグして四角形を自由に変形できます",
        formula: `∠A + ∠C = 180° ／ 外角 ∠DCE (${extStr}°) = ∠A (${aStr}°)`,
        metrics: [
          { label: "内角 ∠A", value: `${aStr}°`, color: COLORS.primary },
          { label: "向かいの角 ∠C", value: `${cStr}°`, color: COLORS.danger },
          { label: "外角 ∠DCE", value: `${extStr}°`, color: COLORS.success }
        ],
        steps,
        presets: [
          { label: "標準の四角形", apply: () => { state.points.cyclic = { A: degToRad(-130), B: degToRad(160), C: degToRad(50), D: degToRad(-30) }; } },
          { label: "奇数の中心角 (67.5° / 112.5°)", apply: () => { state.points.cyclic = { A: degToRad(-130), B: degToRad(165), C: degToRad(50), D: degToRad(30) }; } },
          { label: "長方形 (すべて90°)", apply: () => { state.points.cyclic = { A: degToRad(-135), B: degToRad(135), C: degToRad(45), D: degToRad(-45) }; } },
          { label: "∠A が鈍角 (約115°)", apply: () => { state.points.cyclic = { A: degToRad(-110), B: degToRad(120), C: degToRad(40), D: degToRad(-70) }; } }
        ]
      };
    }

    // 3. 接弦定理
    const g = computeTangentGeometry();
    const isAcute = g.pSameSide;
    const steps = [
      {
        title: "接線と弦が作る角 ＝ 反対側の円周角",
        desc: "円と接線がつくる角 ∠BAT（オレンジ）は、その角の内部にある弧 AB に対する円周角 ∠APB（青）と常に同じ大きさになります。",
        math: `接弦角 ∠BAT = ${g.degBAT}° ／ 円周角 ∠APB = ${g.degP}°`
      },
      {
        title: isAcute ? "点 P を「AP' が直径になる位置」へ動かす" : "反対側の弧に「AP' が直径になる点 P'」をとる",
        desc: isAcute
          ? "円周角の定理より、同じ弧の上で点 P を動かしても円周角の大きさは変わりません。そこで、AP' が円の中心 O を通る直径になる点 P' まで動かします！"
          : "接点 A から中心 O を通る直径 AP' を引きます。四角形 APBP' は円に内接するので、向かい合う角の和は 180°（∠APB = 180° − ∠AP'B）になります。",
        math: isAcute
          ? `円周角の定理より  ∠APB = ∠AP'B = ${g.degP}°`
          : `内接四角形 APBP' より  ∠APB = 180° − ∠AP'B`
      },
      {
        title: "直径に対する円周角は 90°！",
        desc: "AP' は直径なので、∠ABP' は必ず 90°（直角）になります。したがって三角形 △ABP' の残りの2つの角を足すと 90° になります。",
        math: isAcute
          ? `∠AP'B = 90° − ∠BAP'  （残り2角の和が 90°）`
          : `∠AP'B = 90° − ∠BAP'  →  ∠APB = 180° − (90° − ∠BAP') = 90° + ∠BAP'`
      },
      {
        title: "接線と半径（直径）は垂直 (90°)！",
        desc: "接点 A において、円の接線 AT と直径 AP' は必ず垂直（90°）に交わります。",
        math: isAcute
          ? `∠BAT = 90° − ∠BAP'  （接線と直径の角 90° から引き算）`
          : `∠BAT = 90° + ∠BAP'  （接線と直径の角 90° に ∠BAP' を足す）`
      },
      {
        title: "結論：接弦角 ∠BAT ＝ 円周角 ∠APB！",
        desc: isAcute
          ? "両方とも「90° から同じ角を引いた大きさ」になるため、接弦角 ∠BAT と円周角 ∠APB は必ず等しくなります！"
          : "両方とも「90° に同じ角 ∠BAP' を足した大きさ」になるため、鈍角のときも接弦角 ∠BAT と円周角 ∠APB は等しくなります！",
        math: `∠BAT = ∠APB = ${g.degBAT}°`
      }
    ];

    return {
      heading: "3. 接弦定理",
      subtitle: "円の接線と、接点を通る弦がつくる角は、その角の内部にある弧に対する円周角に等しい。",
      dragHint: "💡 接点 A、点 B、円周上の点 P をドラッグして自由に動かせます",
      formula: `接弦角 ∠BAT (${g.degBAT}°) = 円周角 ∠APB (${g.degP}°)`,
      metrics: [
        { label: "接弦角 ∠BAT", value: `${g.degBAT}°`, color: COLORS.amber },
        { label: "円周角 ∠APB", value: `${g.degP}°`, color: COLORS.primary }
      ],
      steps,
      presets: [
        { label: "標準の鋭角 (約55°)", apply: () => { state.points.tangent = { A: degToRad(90), B: degToRad(-20), P: degToRad(-130) }; } },
        { label: "直径と同じ直角 (90°)", apply: () => { state.points.tangent = { A: degToRad(90), B: degToRad(-90), P: degToRad(-155) }; } },
        { label: "角度が小さい例 (約30°)", apply: () => { state.points.tangent = { A: degToRad(90), B: degToRad(30), P: degToRad(-120) }; } },
        { label: "反対側の鈍角 (>90°)", apply: () => { state.points.tangent = { A: degToRad(90), B: degToRad(-20), P: degToRad(35) }; } }
      ]
    };
  }

  // --- キャンバス描画（各定理のステップ別アニメーション） ---

  function renderInscribed(g) {
    const step = state.step;
    const t = easeInOutCubic(state.stepProgress);

    // 弧ABの強調
    ctx.save();
    ctx.beginPath();
    ctx.arc(g.O.x, g.O.y, view.r, g.arcStart, g.arcStart + g.arcSweep);
    ctx.strokeStyle = COLORS.arcHighlight;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();

    // Step 2: △OAP 塗りつぶし
    if (step >= 2) {
      const a2 = step === 2 ? t : 1;
      fillTriangle(g.O, g.P, g.A, COLORS.successFill, a2 * 0.65);
    }
    // Step 3: △OBP 塗りつぶし
    if (step >= 3) {
      const a3 = step === 3 ? t : 1;
      fillTriangle(g.O, g.P, g.B, COLORS.purpleFill, a3 * 0.65);
    }

    // 中心角の辺 OA, OB と弦 PA, PB
    drawSegment(g.O, g.A, COLORS.danger, 2.2);
    drawSegment(g.O, g.B, COLORS.danger, 2.2);
    drawSegment(g.P, g.A, COLORS.primary, 2.6);
    drawSegment(g.P, g.B, COLORS.primary, 2.6);

    // Step 1以降: 補助線 PQ (直径)
    if (step >= 1) {
      const lenT = step === 1 ? t : 1;
      drawSegment(g.P, g.Q, COLORS.guide, 2, true, lenT);
      if (lenT > 0.85) {
        drawPoint(g.Q, "Q", false, false, COLORS.guide, (lenT - 0.85) / 0.15);
      }
    }

    // 中心角と円周角の基本扇形
    if (step === 0 || step === 1 || step === 4) {
      const fade = step === 4 ? t : 1;
      drawSector(g.O, g.arcStart, g.arcSweep, 36, COLORS.dangerFill, COLORS.danger, `${fmtDeg(g.centralDeg)}°`, COLORS.danger, fade);
      drawSector(g.P, g.pArc.start, g.pArc.sweep, 38, COLORS.primaryFill, COLORS.primary, `${fmtDeg(g.inscribedDeg)}°`, COLORS.primary, fade);
    }

    // Step 2以降: △OAP の底角と外角へのスライド合体
    if (step >= 2) {
      const s2 = step === 2 ? t : 1;
      const alphaRad = Math.abs(g.dirA);
      const alphaDeg = g.alphaDeg;

      // 等辺マーク (OA = OP)
      drawTickMark(g.O, g.A, COLORS.success, 1, s2);
      drawTickMark(g.O, g.P, COLORS.success, 1, s2);

      // PとAの底角
      const arcOPA = getInnerAngleArc(g.P, g.O, g.A);
      const arcOAP = getInnerAngleArc(g.A, g.O, g.P);
      drawSector(g.P, arcOPA.start, arcOPA.sweep, 34, COLORS.successFill, COLORS.success, step === 2 ? `${fmtDeg(alphaDeg)}°` : "", COLORS.success, s2);
      drawSector(g.A, arcOAP.start, arcOAP.sweep, 32, COLORS.successFill, COLORS.success, step === 2 ? `${fmtDeg(alphaDeg)}°` : "", COLORS.success, s2);

      // Oでの外角 ∠AOQ (2α) と、Step2後半のスライドピース
      const arcAOQ = getInnerAngleArc(g.O, g.A, g.Q);
      if (step === 2) {
        const slideT = Math.max(0, (t - 0.35) / 0.65);
        if (slideT > 0) {
          drawSlidingAnglePiece(g.P, arcOPA.start, arcOPA.sweep, g.O, arcAOQ.start, 34, COLORS.successFill, COLORS.success, slideT);
          drawSlidingAnglePiece(g.A, arcOAP.start, arcOAP.sweep, g.O, arcAOQ.start + alphaRad, 34, COLORS.successFill, COLORS.success, slideT);
        }
        if (t > 0.85) {
          drawSector(g.O, arcAOQ.start, arcAOQ.sweep, 36, COLORS.successFill, COLORS.success, `2α (${fmtDeg(2 * alphaDeg)}°)`, COLORS.success, (t - 0.85) / 0.15);
        }
      } else if (step === 3) {
        drawSector(g.O, arcAOQ.start, arcAOQ.sweep, 36, COLORS.successFill, COLORS.success, `2α`, COLORS.success, 0.7);
      }
    }

    // Step 3以降: △OBP の底角と外角へのスライド合体
    if (step >= 3) {
      const s3 = step === 3 ? t : 1;
      const betaRad = Math.abs(g.dirB);
      const betaDeg = g.betaDeg;

      drawTickMark(g.O, g.B, COLORS.purple, 2, s3);
      if (step === 3) drawTickMark(g.O, g.P, COLORS.purple, 2, s3);

      const arcOPB = getInnerAngleArc(g.P, g.O, g.B);
      const arcOBP = getInnerAngleArc(g.B, g.O, g.P);
      drawSector(g.P, arcOPB.start, arcOPB.sweep, 42, COLORS.purpleFill, COLORS.purple, step === 3 ? `${fmtDeg(betaDeg)}°` : "", COLORS.purple, s3);
      drawSector(g.B, arcOBP.start, arcOBP.sweep, 32, COLORS.purpleFill, COLORS.purple, step === 3 ? `${fmtDeg(betaDeg)}°` : "", COLORS.purple, s3);

      const arcBOQ = getInnerAngleArc(g.O, g.B, g.Q);
      if (step === 3) {
        const slideT = Math.max(0, (t - 0.35) / 0.65);
        if (slideT > 0) {
          drawSlidingAnglePiece(g.P, arcOPB.start, arcOPB.sweep, g.O, arcBOQ.start, 40, COLORS.purpleFill, COLORS.purple, slideT);
          drawSlidingAnglePiece(g.B, arcOBP.start, arcOBP.sweep, g.O, arcBOQ.start + betaRad, 40, COLORS.purpleFill, COLORS.purple, slideT);
        }
        if (t > 0.85) {
          drawSector(g.O, arcBOQ.start, arcBOQ.sweep, 42, COLORS.purpleFill, COLORS.purple, `2β (${fmtDeg(2 * betaDeg)}°)`, COLORS.purple, (t - 0.85) / 0.15);
        }
      }
    }

    // 点の描画
    drawPoint(g.O, "O", false, false, COLORS.danger);
    drawPoint(g.A, "A", true, state.hoverKey === "A", COLORS.primary);
    drawPoint(g.B, "B", true, state.hoverKey === "B", COLORS.primary);
    drawPoint(g.P, "P", true, state.hoverKey === "P", COLORS.primary);
  }

  function renderCyclic(g) {
    const step = state.step;
    const t = easeInOutCubic(state.stepProgress);

    // 四角形 ABCD の塗りつぶしと辺
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(g.A.x, g.A.y);
    ctx.lineTo(g.B.x, g.B.y);
    ctx.lineTo(g.C.x, g.C.y);
    ctx.lineTo(g.D.x, g.D.y);
    ctx.closePath();
    ctx.fillStyle = "rgba(37, 99, 235, 0.05)";
    ctx.fill();
    ctx.restore();

    drawSegment(g.A, g.B, COLORS.chord, 2.5);
    drawSegment(g.B, g.C, COLORS.chord, 2.5);
    drawSegment(g.C, g.D, COLORS.chord, 2.5);
    drawSegment(g.D, g.A, COLORS.chord, 2.5);

    // BCの延長線 CE（Step 0 では薄い破線、Step 3以降でくっきり表示）
    if (step === 0) {
      drawSegment(g.C, g.E, COLORS.success, 2, true, 1, 0.7);
    } else if (step >= 3) {
      const extT = step === 3 ? Math.min(1, t * 1.4) : 1;
      drawSegment(g.C, g.E, COLORS.success, 2.8, false, extT);
      if (extT > 0.9) drawPoint(g.E, "E", false, false, COLORS.success);
    }
    if (step === 0) drawPoint(g.E, "E", false, false, COLORS.success, 0.7);

    // Step 1〜2: 中心 O と B, D を結ぶ半径と2つの中心角
    if (step >= 1) {
      const rT = step === 1 ? Math.min(1, t * 1.5) : 1;
      const fadeOut = step >= 3 ? (step === 3 ? 1 - t * 0.75 : 0.2) : 1;
      drawSegment(g.O, g.B, COLORS.guide, 2, true, rT, fadeOut);
      drawSegment(g.O, g.D, COLORS.guide, 2, true, rT, fadeOut);

      // 中心角 2∠A と 2∠C
      const centerAlpha = (step === 1 ? Math.max(0, (t - 0.3) / 0.7) : 1) * fadeOut;
      drawSector(g.O, g.cStart, g.cSweep, 34, COLORS.primaryFill, COLORS.primary, step <= 2 ? `2∠A (${fmtDeg(g.centralA)}°)` : "", COLORS.primary, centerAlpha);
      drawSector(g.O, g.aStart, g.aSweep, 28, COLORS.dangerFill, COLORS.danger, step <= 2 ? `2∠C (${fmtDeg(g.centralC)}°)` : "", COLORS.danger, centerAlpha);
    }

    // 内角 ∠A, ∠C と外角 ∠DCE の表示
    drawSector(g.A, g.arcA.start, g.arcA.sweep, 34, COLORS.primaryFill, COLORS.primary, `${fmtDeg(g.degA)}°`, COLORS.primary);
    drawSector(g.C, g.arcC.start, g.arcC.sweep, 32, COLORS.dangerFill, COLORS.danger, `${fmtDeg(g.degC)}°`, COLORS.danger);

    if (step === 0) {
      drawSector(g.C, g.arcExt.start, g.arcExt.sweep, 34, COLORS.successFill, COLORS.success, `${fmtDeg(g.degExt)}°`, COLORS.success, 0.8);
    } else if (step === 3) {
      // 一直線 BCE = 180° を半円弧で示す
      const straightArc = getInnerAngleArc(g.C, g.B, g.E);
      drawSector(g.C, straightArc.start, Math.PI, 44, "rgba(100, 116, 139, 0.12)", COLORS.guide, "", null, t);
      drawSector(g.C, g.arcExt.start, g.arcExt.sweep, 34, COLORS.successFill, COLORS.success, `${fmtDeg(g.degExt)}°`, COLORS.success, t);
    } else if (step === 4) {
      // ∠A の角度ピースが外角 ∠DCE の位置へスライドして重なる！
      drawSector(g.C, g.arcExt.start, g.arcExt.sweep, 34, COLORS.successFill, COLORS.success, `${fmtDeg(g.degExt)}°`, COLORS.success, 0.35 + 0.65 * t);
      drawSlidingAnglePiece(g.A, g.arcA.start, g.arcA.sweep, g.C, g.arcExt.start, 34, COLORS.primaryFill, COLORS.primary, t);
    }

    drawPoint(g.O, "O", false, false, COLORS.guide);
    drawPoint(g.A, "A", true, state.hoverKey === "A", COLORS.primary);
    drawPoint(g.B, "B", true, state.hoverKey === "B", COLORS.primary);
    drawPoint(g.C, "C", true, state.hoverKey === "C", COLORS.primary);
    drawPoint(g.D, "D", true, state.hoverKey === "D", COLORS.primary);
  }

  function renderTangent(g) {
    const step = state.step;
    const t = easeInOutCubic(state.stepProgress);

    // 接線 T1-A-T2
    drawSegment(g.T1, g.T2, COLORS.amber, 2.8);
    drawPoint(g.T1, "", false, false, COLORS.amber, 0.5);
    drawPoint(g.T2, "", false, false, COLORS.amber, 0.5);
    if (state.showLabels) {
      ctx.save();
      ctx.font = "800 14px 'Segoe UI', sans-serif";
      ctx.fillStyle = COLORS.amber;
      const dirT = vecAngle(g.A, g.targetT);
      ctx.fillText("T", g.targetT.x + Math.cos(dirT) * 14, g.targetT.y + Math.sin(dirT) * 14);
      ctx.restore();
    }

    // 弦 AB
    drawSegment(g.A, g.B, COLORS.chord, 2.8);

    // 接弦角 ∠BAT
    drawSector(g.A, g.batArc.start, g.batArc.sweep, 38, COLORS.amberFill, COLORS.amber, `${g.degBAT}°`, COLORS.amber);

    // Step 0: P の位置でそのまま表示
    if (step === 0) {
      drawSegment(g.P, g.A, COLORS.primary, 2.4);
      drawSegment(g.P, g.B, COLORS.primary, 2.4);
      drawSector(g.P, g.pArc.start, g.pArc.sweep, 38, COLORS.primaryFill, COLORS.primary, `${g.degP}°`, COLORS.primary);
    }

    // Step 1〜4: 直径 AP' を使った証明表示（鋭角はP→P'へ移動、鈍角は反対側弧にP'を補助線で作る）
    if (step >= 1) {
      if (g.pSameSide) {
        // 元の P をゴースト表示
        drawSegment(g.P, g.A, COLORS.primary, 1.8, true, 1, 0.3);
        drawSegment(g.P, g.B, COLORS.primary, 1.8, true, 1, 0.3);
        if (step === 1 || step === 4) {
          drawSector(g.P, g.pArc.start, g.pArc.sweep, 36, COLORS.primaryFill, COLORS.primary, `${g.degP}°`, COLORS.primary, step === 4 ? 1 : 0.45);
        }

        // 同じ弧上を A, B を跨がずに移動
        const moveT = step === 1 ? t : 1;
        const curAngP = g.angP + g.arcMoveDelta * moveT;
        const curP = ptOnCircle(curAngP);
        const curArc = getInnerAngleArc(curP, g.A, g.B);

        drawSegment(curP, g.A, step >= 2 ? COLORS.danger : COLORS.primary, 2.4);
        drawSegment(curP, g.B, COLORS.primary, 2.4);

        if (step < 4) {
          drawSector(curP, curArc.start, curArc.sweep, 36, COLORS.primaryFill, COLORS.primary, `${g.degP}°`, COLORS.primary);
        }

        if (moveT > 0.9) {
          drawPoint(g.PPrime, "P'", false, false, COLORS.danger);
        } else {
          drawPoint(curP, "P", false, false, COLORS.primary);
        }
      } else {
        // 鈍角ケース: Pはそのまま表示し、反対側の弧に直径の端点 P' を伸ばして作る
        drawSegment(g.P, g.A, COLORS.primary, 2.4);
        drawSegment(g.P, g.B, COLORS.primary, 2.4);
        drawSector(g.P, g.pArc.start, g.pArc.sweep, 36, COLORS.primaryFill, COLORS.primary, `${g.degP}°`, COLORS.primary);

        const lineT = step === 1 ? t : 1;
        drawSegment(g.A, g.PPrime, COLORS.danger, 2.2, true, lineT);
        drawSegment(g.B, g.PPrime, COLORS.guide, 2, true, lineT);
        if (lineT > 0.85) {
          drawPoint(g.PPrime, "P'", false, false, COLORS.danger);
        }
      }
    }

    // Step 2以降: 直径 AP' に対する円周角 ∠ABP' = 90°
    if (step >= 2) {
      const s2 = step === 2 ? t : 1;
      fillTriangle(g.A, g.B, g.PPrime, COLORS.primaryFill, 0.35 * s2);
      drawRightAngleMark(g.B, g.A, g.PPrime, COLORS.danger, 14, s2);
    }

    // Step 3以降: 直径 AP' と接線 AT は垂直 90°
    if (step >= 3) {
      const s3 = step === 3 ? t : 1;
      drawRightAngleMark(g.A, g.PPrime, g.targetT, COLORS.success, 16, s3);

      // 共通角 ∠BAP' をハイライト
      const commonArc = getInnerAngleArc(g.A, g.B, g.PPrime);
      drawSector(g.A, commonArc.start, commonArc.sweep, 26, COLORS.purpleFill, COLORS.purple, "", null, s3 * 0.85);
    }

    // Step 4: 接弦角 ∠BAT のピースが円周角 ∠APB へスライドして重なる！
    if (step === 4) {
      drawSlidingAnglePiece(g.A, g.batArc.start, g.batArc.sweep, g.P, g.pArc.start, 38, COLORS.amberFill, COLORS.amber, t);
    }

    drawPoint(g.O, "O", false, false, COLORS.guide);
    drawPoint(g.A, "A", true, state.hoverKey === "A", COLORS.primary);
    drawPoint(g.B, "B", true, state.hoverKey === "B", COLORS.primary);
    drawPoint(g.P, "P", true, state.hoverKey === "P", COLORS.primary);
  }

  function renderUnified(g) {
    const step = state.step;
    const t = easeInOutCubic(state.stepProgress);

    // 共通の土台となる弧 AB (下側・C側)
    ctx.save();
    ctx.beginPath();
    ctx.arc(g.O.x, g.O.y, view.r, g.centralStart, g.centralStart + g.centralSweep);
    ctx.strokeStyle = COLORS.arcHighlight;
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();

    // 弦 AB は常時基準として表示
    drawSegment(g.A, g.B, COLORS.chord, 2.4, step === 1, 1, step === 1 ? 0.45 : 0.85);

    // 接点 A の接線（Step 0 ではくっきり、Step 1〜3 では目標ガイドとして薄く表示）
    if (step === 0) {
      drawSegment(g.TanL, g.TanR, COLORS.amber, 2.6);
      drawSector(g.A, g.tanArc.start, g.tanArc.sweep, 46, COLORS.amberFill, COLORS.amber, `${fmtDeg(g.thetaDeg)}°`, COLORS.amber);
      if (state.showLabels) {
        ctx.save();
        ctx.font = "800 14px 'Segoe UI', sans-serif";
        ctx.fillStyle = COLORS.amber;
        ctx.fillText("T", g.TanR.x + Math.cos(g.tanDir) * 14, g.TanR.y + Math.sin(g.tanDir) * 14);
        ctx.restore();
      }
    } else if (step <= 3) {
      drawSegment(g.TanL, g.TanR, COLORS.amber, 1.8, true, 1, 0.4);
      if (state.showLabels) {
        ctx.save();
        ctx.font = "700 13px 'Segoe UI', sans-serif";
        ctx.fillStyle = "rgba(217, 119, 6, 0.65)";
        ctx.fillText("T", g.TanR.x + Math.cos(g.tanDir) * 14, g.TanR.y + Math.sin(g.tanDir) * 14);
        ctx.restore();
      }
    }

    // 中心角 OA, OB と円周角 PA, PB
    const showCenter = step <= 2 || step === 5;
    const centerAlpha = step === 5 ? 0.75 : 1;
    if (showCenter) {
      drawSegment(g.O, g.A, COLORS.danger, 2, false, 1, centerAlpha);
      drawSegment(g.O, g.B, COLORS.danger, 2, false, 1, centerAlpha);
      drawSector(g.O, g.centralStart, g.centralSweep, 34, COLORS.dangerFill, COLORS.danger, `${fmtDeg(g.centralDeg)}°`, COLORS.danger, centerAlpha);
    }

    drawSegment(g.P, g.A, COLORS.primary, 2.5);
    drawSegment(g.P, g.B, COLORS.primary, 2.5);
    drawSector(g.P, g.pArc.start, g.pArc.sweep, 38, COLORS.primaryFill, COLORS.primary, `${fmtDeg(g.thetaDeg)}°`, COLORS.primary);

    // Step 0: 3定理の全体像（内接四角形の点Cとその内角・外角＋接弦角を同時に表示）
    if (step === 0) {
      const sec0 = getUnifiedSecant(g, g.angC);
      if (!sec0.isAtLimit) {
        drawSegment(g.A, sec0.curC, COLORS.purple, 2.2);
        drawSegment(g.B, sec0.curC, COLORS.purple, 2.2);
        drawSegment(sec0.curC, sec0.E, COLORS.success, 2.2, true);
        drawSector(sec0.curC, g.cArc.start, g.cArc.sweep, 26, COLORS.purpleFill, COLORS.purple, `${fmtDeg(g.oppDeg)}°`, COLORS.purple);
        drawSector(sec0.curC, sec0.extArc.start, sec0.extArc.sweep, 40, COLORS.successFill, COLORS.success, `${fmtDeg(g.thetaDeg)}°`, COLORS.success);
        drawPoint(sec0.E, "E", false, false, COLORS.success, 0.75);
      }
    }

    // Step 2: 点 C が現れて内接四角形 APBC を作る（対角の和 = 180°）
    if (step === 2) {
      const sec2 = getUnifiedSecant(g, g.angC);
      drawSector(g.O, g.otherStart, g.otherSweep, 26, COLORS.purpleFill, COLORS.purple, `${fmtDeg(360 - g.centralDeg)}°`, COLORS.purple, t * 0.8);
      if (!sec2.isAtLimit) {
        drawSegment(g.A, sec2.curC, COLORS.purple, 2.3, false, t);
        drawSegment(g.B, sec2.curC, COLORS.purple, 2.3, false, t);
        if (t > 0.3) {
          const aC = (t - 0.3) / 0.7;
          drawSector(sec2.curC, g.cArc.start, g.cArc.sweep, 32, COLORS.purpleFill, COLORS.purple, `${fmtDeg(g.oppDeg)}°`, COLORS.purple, aC);
        }
      } else {
        // 手動で C が A に重ねられている場合
        drawSector(g.A, g.tanArc.start, g.tanArc.sweep, 44, COLORS.amberFill, COLORS.amber, `${fmtDeg(g.thetaDeg)}°`, COLORS.amber, t);
      }
    }

    // Step 3: 辺 AC を延長して外角 ∠BCE = θ を示し、∠P のピースを移動
    if (step === 3) {
      const sec = getUnifiedSecant(g, g.angC);
      if (!sec.isAtLimit) {
        drawSegment(g.A, sec.curC, COLORS.purple, 2.3);
        drawSegment(g.B, sec.curC, COLORS.purple, 2.3);
        drawSegment(sec.curC, sec.E, COLORS.success, 2.6, false, Math.min(1, t * 1.4));
        drawSector(sec.curC, g.cArc.start, g.cArc.sweep, 26, COLORS.purpleFill, COLORS.purple, `${fmtDeg(g.oppDeg)}°`, COLORS.purple, 0.85);
        drawSector(sec.curC, sec.extArc.start, sec.extArc.sweep, 42, COLORS.successFill, COLORS.success, `${fmtDeg(g.thetaDeg)}°`, COLORS.success, t);
        drawSlidingAnglePiece(g.P, g.pArc.start, g.pArc.sweep, sec.curC, sec.extArc.start, 40, COLORS.primaryFill, COLORS.primary, t);
        if (t > 0.7) drawPoint(sec.E, "E", false, false, COLORS.success, (t - 0.7) / 0.3);
      } else {
        // C が A に重ねられている場合は接弦角へ直接一致
        drawSegment(g.TanL, g.TanR, COLORS.amber, 2.8);
        drawSector(g.A, g.tanArc.start, g.tanArc.sweep, 44, COLORS.amberFill, COLORS.amber, `${fmtDeg(g.thetaDeg)}°`, COLORS.amber, t);
        drawSlidingAnglePiece(g.P, g.pArc.start, g.pArc.sweep, g.A, g.tanArc.start, 42, COLORS.primaryFill, COLORS.primary, t);
      }
    }

    // Step 4〜5: 点 C が A へ移動して接弦定理へ変身（デモ時は現在の g.angC をそのまま使用）
    if (step >= 4) {
      let curAngC;
      let limitRatio;
      const baseDiff = normAngle(g.angA - g.angC);
      const startAngC = baseDiff < 0.05 ? normAngle(g.angA - Math.min(degToRad(40), g.centralSweep * 0.45)) : g.angC;

      if (state.isDemoSweeping) {
        curAngC = g.angC;
        const diff = normAngle(g.angA - curAngC);
        limitRatio = Math.max(0, 1 - diff / degToRad(35));
      } else {
        const moveT = step === 4 ? t : 1;
        const diffCA = normAngle(g.angA - startAngC);
        curAngC = startAngC + diffCA * moveT;
        limitRatio = moveT;
      }

      const sec = getUnifiedSecant(g, curAngC);

      // 目標となる接線ガイドを常に薄く見せておく
      drawSegment(g.TanL, g.TanR, COLORS.amber, 1.8, true, 1, 0.45);

      // 元の C 位置を薄いゴーストで残して移動軌跡を見せる
      if (!state.isDemoSweeping && baseDiff >= 0.05) {
        drawSegment(g.B, g.C, COLORS.purple, 1.5, true, 1, 0.28);
        drawPoint(g.C, "", false, false, COLORS.purple, 0.3);
      }

      // 割線 / 接線の描画
      const lineColor = sec.isAtLimit ? COLORS.amber : COLORS.success;
      if (!sec.isAtLimit) {
        drawSegment(g.A, sec.curC, COLORS.purple, 2.2);
        drawSegment(g.B, sec.curC, COLORS.purple, 2.4);
        drawSector(sec.curC, sec.innerCArc.start, sec.innerCArc.sweep, 24, COLORS.purpleFill, COLORS.purple, `${fmtDeg(g.oppDeg)}°`, COLORS.purple, 0.8);
      }
      drawSegment(sec.curC, sec.E, lineColor, 2.8);
      if (limitRatio > 0.2 || sec.isAtLimit) {
        const leftLen = sec.isAtLimit ? 1 : Math.min(1, (limitRatio - 0.2) / 0.8);
        drawSegment(g.A, sec.Topp, COLORS.amber, 2.6, false, leftLen, 0.9);
      }

      // 外角 → 接弦角への角の描画
      const fillC = sec.isAtLimit ? COLORS.amberFill : COLORS.successFill;
      const strokeC = sec.isAtLimit ? COLORS.amber : COLORS.success;
      drawSector(sec.curC, sec.extArc.start, sec.extArc.sweep, 42, fillC, strokeC, `${fmtDeg(g.thetaDeg)}°`, strokeC);

      if (!sec.isAtLimit) {
        drawPoint(sec.curC, "C", state.isDemoSweeping, state.isDemoSweeping && state.hoverKey === "C", COLORS.purple);
      }
      if (state.showLabels) {
        ctx.save();
        ctx.font = "800 14px 'Segoe UI', sans-serif";
        ctx.fillStyle = strokeC;
        const lbl = sec.isAtLimit ? "T" : "E";
        ctx.fillText(lbl, sec.E.x + Math.cos(sec.secDir) * 14, sec.E.y + Math.sin(sec.secDir) * 14);
        ctx.restore();
      }
    }

    drawPoint(g.O, "O", false, false, COLORS.danger);
    drawPoint(g.A, "A", true, state.hoverKey === "A", COLORS.primary);
    drawPoint(g.B, "B", true, state.hoverKey === "B", COLORS.primary);
    drawPoint(g.P, "P", true, state.hoverKey === "P", COLORS.primary);

    // Step 0, 2, 3 では点Cを最前面に描画（Aと重なっていても掴んで引き剥がせることが分かるように）
    if (step === 0 || step === 2 || step === 3) {
      const cAtA = normAngle(g.angA - g.angC) < 0.005 || normAngle(g.angA - g.angC) > Math.PI * 2 - 0.005;
      drawPoint(g.C, cAtA ? "C=A" : "C", true, state.hoverKey === "C", COLORS.purple);
    }
  }

  // メイン描画関数
  function draw() {
    ctx.clearRect(0, 0, view.w, view.h);

    // ベース円
    ctx.save();
    ctx.beginPath();
    ctx.arc(view.cx, view.cy, view.r, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.circleFill;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = COLORS.circle;
    ctx.stroke();
    ctx.restore();

    if (state.theorem === "inscribed") {
      renderInscribed(computeInscribedGeometry());
    } else if (state.theorem === "cyclic") {
      renderCyclic(computeCyclicGeometry());
    } else if (state.theorem === "tangent") {
      renderTangent(computeTangentGeometry());
    } else {
      renderUnified(computeUnifiedGeometry());
    }
  }

  // --- UI 更新 ---
  function syncUI() {
    const data = getTheoremContent();
    el.theoremHeading.textContent = data.heading;
    el.theoremSubtitle.textContent = data.subtitle;
    el.dragHintText.textContent = data.dragHint;
    el.floatingFormula.textContent = data.formula;

    // リアルタイム数値カード
    el.liveMetrics.innerHTML = data.metrics
      .map((m) => `
        <div class="metric-chip">
          <span class="metric-label">${m.label}</span>
          <span class="metric-value" style="color:${m.color}">${m.value}</span>
        </div>
      `)
      .join("");

    // ステップインジケーター
    const stepLabels = state.theorem === "unified"
      ? ["全体像", "①円周角", "②対角180°", "③外角", "④C→A接弦", "まとめ"]
      : ["全体像", "補助線", "性質①", "性質②", "まとめ"];
    el.stepDots.innerHTML = stepLabels
      .map((lbl, idx) => `
        <button type="button" class="step-dot-btn ${state.step === idx ? "is-active" : ""}" data-step="${idx}">
          ${idx}: ${lbl}
        </button>
      `)
      .join("");

    el.stepDots.querySelectorAll(".step-dot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPlayback();
        goToStep(Number(btn.dataset.step));
      });
    });

    const cur = data.steps[state.step];
    el.stepBadge.textContent = `Step ${state.step} / ${state.maxStep}`;
    el.stepTitle.textContent = cur.title;
    el.stepDescription.textContent = cur.desc;
    el.stepMathBox.textContent = cur.math;

    el.prevStepBtn.disabled = state.step <= 0;
    el.nextStepBtn.disabled = state.step >= state.maxStep;
    el.playAnimBtn.textContent = state.isPlaying ? "⏸ 一時停止" : "▶ 証明をアニメ再生";

    el.demoSweepBtn.classList.toggle("is-running", state.isDemoSweeping);
    el.demoSweepBtn.textContent = state.isDemoSweeping ? "⏹ デモを停止" : "🔄 点を動かすデモ";

    // プリセットボタン
    el.presetButtons.innerHTML = "";
    data.presets.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-btn";
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        stopDemo();
        p.apply();
        syncUI();
      });
      el.presetButtons.appendChild(btn);
    });
  }

  function goToStep(nextStep) {
    state.step = Math.max(0, Math.min(state.maxStep, nextStep));
    state.stepProgress = state.step === 0 ? 1 : 0;
    syncUI();
  }

  function stopPlayback() {
    state.isPlaying = false;
    state.playTimer = 0;
    syncUI();
  }

  function stopDemo() {
    state.isDemoSweeping = false;
    syncUI();
  }

  // --- アニメーションループ ---
  let lastTime = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // ステップ遷移アニメーション
    if (state.stepProgress < 1) {
      state.stepProgress = Math.min(1, state.stepProgress + dt * 0.72);
    }

    // 自動再生
    if (state.isPlaying && state.stepProgress >= 1) {
      state.playTimer += dt;
      if (state.playTimer >= 1.8) {
        state.playTimer = 0;
        if (state.step < state.maxStep) {
          goToStep(state.step + 1);
        } else {
          stopPlayback();
        }
      }
    }

    // 点を動かすデモ（現在の弧・頂点順序を保ったまま往復）
    if (state.isDemoSweeping) {
      state.demoTime += dt;
      if (state.theorem === "inscribed" || state.theorem === "tangent") {
        const pts = state.points[state.theorem];
        const sweepAB = normAngle(pts.B - pts.A);
        const posP = normAngle(pts.P - pts.A);
        const onClockwise = posP < sweepAB;
        const arcSpan = onClockwise ? sweepAB : Math.PI * 2 - sweepAB;
        const midRel = onClockwise ? arcSpan / 2 : sweepAB + arcSpan / 2;
        const amp = Math.max(0.05, arcSpan * 0.35);
        pts.P = normAngle(pts.A + midRel + Math.sin(state.demoTime * 1.4) * amp);
      } else if (state.theorem === "cyclic") {
        const baseA = degToRad(-125);
        const baseC = degToRad(50);
        state.points.cyclic.A = clampOrderedAngle(state.points.cyclic, ["A", "D", "C", "B"], "A", baseA + Math.sin(state.demoTime * 1.2) * 0.45, 18);
        state.points.cyclic.C = clampOrderedAngle(state.points.cyclic, ["A", "D", "C", "B"], "C", baseC + Math.cos(state.demoTime * 1.1) * 0.35, 18);
      } else if (state.theorem === "unified") {
        // CがB〜Aの間の弧を往復し、Aにピッタリ重なって接弦定理になる様子を連続表示
        const pts = state.points.unified;
        const spanBA = normAngle(pts.A - pts.B);
        const startRel = spanBA * 0.35;
        const endRel = spanBA;
        const wave = 0.5 - 0.5 * Math.cos(state.demoTime * 1.15);
        pts.C = normAngle(pts.B + lerp(startRel, endRel, wave));
      }
      syncUI();
    }

    draw();
    requestAnimationFrame(tick);
  }

  // --- ドラッグ＆ポインター操作 ---
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function findHitPoint(pos) {
    const pts = state.points[state.theorem];
    let bestKey = null;
    let bestDist = 20;
    const keys = Object.keys(pts);
    // 統合モードで C が A と重なっているときは C を優先して引き剥がせるようにする
    if (state.theorem === "unified") {
      keys.sort((a, b) => (a === "C" ? 1 : b === "C" ? -1 : 0));
    }
    keys.forEach((key) => {
      if (state.theorem === "unified" && key === "C") {
        if (state.step === 1 || (!state.isDemoSweeping && state.step >= 4)) return;
      }
      const pt = ptOnCircle(pts[key]);
      const d = dist(pos, pt);
      if (d <= bestDist) {
        bestDist = d;
        bestKey = key;
      }
    });
    return bestKey;
  }

  // 頂点順序が入れ替わらないよう角度をクランプ（内接四角形・統合モード共通）
  function clampOrderedAngle(pts, order, key, rawAngle, minMarginDeg = 18) {
    const idx = order.indexOf(key);
    const prevAng = pts[order[(idx + order.length - 1) % order.length]];
    const nextAng = pts[order[(idx + 1) % order.length]];
    const span = normAngle(nextAng - prevAng);
    const margin = degToRad(minMarginDeg);
    if (span <= margin * 2) return pts[key];
    const rel = normAngle(rawAngle - prevAng);
    const clampedRel = Math.max(margin, Math.min(span - margin, rel));
    return normAngle(prevAng + clampedRel);
  }

  // 統合モード用：点Cをドラッグして点Aにピッタリ重ねられる（スナップ付き）クランプ
  function clampUnifiedAngle(key, rawAngle) {
    const pts = state.points.unified;
    if (key === "C") {
      const spanBA = normAngle(pts.A - pts.B);
      const marginB = degToRad(8);
      const snapA = degToRad(6);
      const rel = normAngle(rawAngle - pts.B);
      // 点A付近またはAを少し越えた位置なら点Aにピタッとスナップ
      if (rel >= spanBA - snapA || rel > Math.PI * 2 - degToRad(22)) {
        return pts.A;
      }
      if (spanBA <= marginB + snapA) return pts.C;
      return normAngle(pts.B + Math.max(marginB, Math.min(spanBA - snapA, rel)));
    }

    // CがAに重なっている間にAを動かすときはB〜Pの範囲で動かしてCも一緒に付いていく
    const cWasAtA = normAngle(pts.A - pts.C) < 0.005 || normAngle(pts.A - pts.C) > Math.PI * 2 - 0.005;
    const order = (key === "A" && cWasAtA) ? ["A", "P", "B"] : ["A", "P", "B", "C"];
    const nextAng = clampOrderedAngle(pts, order, key, rawAngle, key === "A" || key === "B" ? 8 : 10);
    if (key === "A" && cWasAtA) {
      pts.C = nextAng;
    }
    return nextAng;
  }

  canvas.addEventListener("pointerdown", (e) => {
    const pos = getCanvasCoords(e);
    const hit = findHitPoint(pos);
    if (hit) {
      stopDemo();
      state.draggingKey = hit;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const pos = getCanvasCoords(e);
    if (state.draggingKey) {
      const rawAng = Math.atan2(pos.y - view.cy, pos.x - view.cx);
      if (state.theorem === "cyclic") {
        state.points.cyclic[state.draggingKey] = clampOrderedAngle(state.points.cyclic, ["A", "D", "C", "B"], state.draggingKey, rawAng, 18);
      } else if (state.theorem === "unified") {
        state.points.unified[state.draggingKey] = clampUnifiedAngle(state.draggingKey, rawAng);
      } else {
        state.points[state.theorem][state.draggingKey] = rawAng;
      }
      syncUI();
      return;
    }

    const hover = findHitPoint(pos);
    if (hover !== state.hoverKey) {
      state.hoverKey = hover;
      canvas.style.cursor = hover ? "grab" : "default";
    }
  });

  const endDrag = () => {
    if (state.draggingKey) {
      state.draggingKey = null;
      canvas.style.cursor = state.hoverKey ? "grab" : "default";
    }
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  // --- リサイズ対応（高DPI対応） ---
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(280, Math.floor(rect.height));

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    view = {
      w,
      h,
      cx: w / 2,
      cy: h / 2,
      r: Math.min(w, h) * 0.32
    };
  }

  // --- イベントバインド ---
  function switchToQuiz(targetTheorem) {
    stopPlayback();
    stopDemo();
    el.tabBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.theorem === "quiz"));
    if (el.mainLayout) el.mainLayout.classList.add("hidden");
    if (el.quizSection) el.quizSection.classList.remove("hidden");
    if (window.CircleQuiz) {
      window.CircleQuiz.open(targetTheorem || lastTheorem);
    }
  }

  function switchToTheorem(theoremName) {
    stopPlayback();
    stopDemo();
    const target = theoremName && theoremName !== "quiz" ? theoremName : lastTheorem;
    lastTheorem = target;
    state.theorem = target;
    state.maxStep = state.theorem === "unified" ? 5 : 4;
    if (el.quizSection) el.quizSection.classList.add("hidden");
    if (el.mainLayout) el.mainLayout.classList.remove("hidden");
    el.tabBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.theorem === target));
    resizeCanvas();
    goToStep(0);
  }

  el.tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.theorem === "quiz") {
        switchToQuiz(lastTheorem);
      } else {
        switchToTheorem(btn.dataset.theorem);
      }
    });
  });

  if (el.startPracticeBtn) {
    el.startPracticeBtn.addEventListener("click", () => {
      switchToQuiz(state.theorem);
    });
  }

  el.backToAnimBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchToTheorem(lastTheorem);
    });
  });

  el.prevStepBtn.addEventListener("click", () => {
    stopPlayback();
    goToStep(state.step - 1);
  });

  el.nextStepBtn.addEventListener("click", () => {
    stopPlayback();
    goToStep(state.step + 1);
  });

  el.playAnimBtn.addEventListener("click", () => {
    stopDemo();
    if (state.isPlaying) {
      stopPlayback();
      return;
    }
    state.isPlaying = true;
    state.playTimer = 0;
    if (state.step >= state.maxStep || state.step === 0) {
      goToStep(1);
    } else {
      state.stepProgress = 0;
      syncUI();
    }
  });

  el.demoSweepBtn.addEventListener("click", () => {
    stopPlayback();
    state.isDemoSweeping = !state.isDemoSweeping;
    if (state.isDemoSweeping) {
      state.demoTime = 0;
      if (state.theorem === "unified") {
        goToStep(5);
      } else if (state.step !== 0 && state.step !== state.maxStep) {
        goToStep(state.maxStep);
      } else {
        syncUI();
      }
    } else {
      syncUI();
    }
  });

  el.showAnglesToggle.addEventListener("change", (e) => {
    state.showAngles = e.target.checked;
  });

  el.showLabelsToggle.addEventListener("change", (e) => {
    state.showLabels = e.target.checked;
  });

  window.addEventListener("resize", resizeCanvas);

  // 初期化
  resizeCanvas();
  syncUI();
  const urlParams = new URLSearchParams(window.location.search);
  const pLevel = urlParams.get("level");
  if (pLevel && ["inscribed", "cyclic", "tangent", "mixed", "unified"].includes(pLevel)) {
    switchToQuiz(pLevel);
  }
  requestAnimationFrame(tick);
})();
