/**
 * 数学・方程式用 オフライン手書き文字認識エンジン
 * 対応文字：0-9, -, +, /, x
 * 特徴：
 *  - 横長キャンバスでの複数文字自動セグメンテーション（例: "-12", "+4", "3/2", "-3x"）
 *  - 日本の手書きスタイル（開いた4・カギ付き7・まっすぐ1・十字+・筆記体x等）を含む多原型テンプレート
 *  - 双方向Chamfer距離場 ＋ 8x8x4方向勾配 ＋ 8x8密度 ＋ 幾何構造特徴のハイブリッド認識
 *  - ユーザーごとの筆跡クセ自動学習（localStorage保存）
 */
(function () {
  "use strict";

  const PERSONAL_KEY = "math_equations_hw_personal_v1";
  const MAX_PERSONAL = 6;
  const TRAJ_PTS = 16;
  const NORM_SIZE = 48;
  const NORM_INNER = 38;
  const GRID_DIR = 8;
  const GRID_DEN = 8;

  const normCanvas = document.createElement("canvas");
  normCanvas.width = NORM_SIZE;
  normCanvas.height = NORM_SIZE;
  const normCtx = normCanvas.getContext("2d", { willReadFrequently: true });

  const tplCanvas = document.createElement("canvas");
  tplCanvas.width = 80;
  tplCanvas.height = 80;
  const tplCtx = tplCanvas.getContext("2d", { willReadFrequently: true });

  const ALL_CHARS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "-", "+", "/", "x"];

  // 日本語環境の手書きスタイルを網羅した多原型ストローク定義（0..100座標）
  const PROTO_STROKES = {
    "0": [
      [[[50, 10], [28, 18], [18, 42], [20, 72], [35, 90], [55, 92], [75, 80], [82, 52], [76, 24], [58, 11], [48, 10]]],
      [[[52, 10], [72, 20], [80, 50], [72, 82], [50, 92], [28, 82], [20, 50], [28, 20], [52, 10]]],
      [[[50, 12], [34, 24], [30, 52], [36, 82], [50, 90], [66, 82], [70, 52], [66, 24], [50, 12]]]
    ],
    "1": [
      [[[50, 10], [50, 50], [50, 92]]],
      [[[56, 10], [50, 50], [44, 92]]],
      [[[36, 24], [52, 10], [52, 92]]],
      [[[36, 24], [52, 10], [52, 90]], [[32, 90], [72, 90]]]
    ],
    "2": [
      [[[22, 30], [34, 14], [56, 12], [74, 22], [74, 40], [54, 62], [22, 90], [80, 90]]],
      [[[24, 26], [42, 12], [64, 14], [76, 28], [68, 48], [44, 70], [20, 90], [82, 90]]],
      [[[24, 34], [36, 16], [60, 14], [74, 28], [62, 54], [34, 78], [22, 88], [40, 82], [80, 90]]]
    ],
    "3": [
      [[[24, 22], [44, 12], [68, 16], [76, 30], [64, 46], [42, 50], [68, 56], [78, 72], [66, 88], [42, 92], [22, 82]]],
      [[[24, 16], [74, 16], [46, 48], [68, 54], [78, 72], [64, 90], [38, 92], [22, 82]]],
      [[[28, 24], [50, 12], [72, 22], [66, 42], [46, 48], [72, 60], [72, 82], [48, 92], [24, 80]]]
    ],
    "4": [
      // 日本式（上が開いた4・2画）
      [[[30, 12], [22, 62], [84, 62]], [[64, 12], [62, 92]]],
      // 閉じた4（2画）
      [[[62, 12], [20, 64], [84, 64]], [[64, 12], [64, 92]]],
      // 閉じた4（斜め左＋横、縦）
      [[[58, 12], [18, 62], [82, 62]], [[58, 34], [58, 92]]],
      // 1画の4
      [[[28, 12], [22, 60], [82, 60]], [[66, 20], [64, 92]]]
    ],
    "5": [
      // 2画の5（縦→丸、最後に上の横棒）
      [[[30, 16], [26, 48], [52, 42], [74, 52], [78, 72], [62, 88], [38, 92], [20, 82]], [[30, 16], [76, 16]]],
      // 1画の5（右→左→下→丸）
      [[[76, 14], [30, 14], [26, 48], [52, 44], [74, 54], [76, 74], [60, 90], [36, 92], [20, 82]]],
      // 少し角ばった5
      [[[28, 18], [28, 50], [56, 46], [76, 62], [66, 86], [38, 92], [22, 84]], [[28, 18], [78, 16]]]
    ],
    "6": [
      [[[66, 12], [42, 22], [24, 48], [20, 74], [36, 90], [60, 90], [76, 74], [70, 54], [48, 48], [24, 60]]],
      [[[58, 10], [34, 34], [22, 66], [34, 88], [58, 92], [76, 76], [72, 54], [50, 48], [26, 58]]]
    ],
    "7": [
      // カギ付き7（日本式・1画）
      [[[22, 32], [22, 14], [78, 14], [62, 50], [44, 92]]],
      // シンプル7（1画）
      [[[22, 16], [78, 16], [60, 52], [42, 92]]],
      // カギ付き7（2画）
      [[[22, 16], [22, 32]], [[22, 16], [78, 16], [44, 92]]],
      // 横棒つき7
      [[[22, 16], [78, 16], [42, 92]], [[38, 52], [72, 52]]]
    ],
    "8": [
      [[[52, 12], [30, 20], [26, 36], [44, 48], [68, 60], [76, 76], [58, 92], [32, 88], [22, 72], [36, 56], [64, 42], [72, 24], [52, 12]]],
      [[[50, 48], [30, 38], [28, 20], [50, 12], [72, 20], [70, 38], [50, 48], [26, 62], [26, 82], [50, 92], [74, 82], [74, 62], [50, 48]]],
      [[[50, 12], [28, 22], [30, 40], [50, 48], [72, 40], [72, 22], [50, 12]], [[50, 48], [26, 60], [26, 82], [50, 92], [74, 82], [74, 60], [50, 48]]]
    ],
    "9": [
      [[[74, 34], [64, 14], [42, 12], [24, 26], [26, 46], [46, 54], [70, 44], [74, 34], [66, 66], [56, 92]]],
      [[[70, 28], [56, 12], [34, 16], [24, 34], [36, 50], [60, 48], [72, 32], [68, 64], [52, 88], [32, 92]]],
      [[[68, 30], [50, 12], [28, 22], [28, 44], [52, 50], [72, 36], [72, 92]]]
    ],
    "-": [
      [[[12, 50], [50, 50], [88, 50]]],
      [[[14, 54], [50, 50], [86, 46]]]
    ],
    "+": [
      [[[14, 50], [86, 50]], [[50, 14], [50, 86]]],
      [[[50, 14], [50, 86]], [[14, 50], [86, 50]]]
    ],
    "/": [
      [[[78, 12], [50, 50], [22, 88]]],
      [[[72, 10], [48, 50], [26, 90]]]
    ],
    "x": [
      // クロス x（左上→右下、右上→左下）
      [[[20, 20], [50, 50], [80, 80]], [[80, 20], [50, 50], [20, 80]]],
      // クロス x（右上→左下、左上→右下）
      [[[80, 20], [50, 50], [20, 80]], [[20, 20], [50, 50], [80, 80]]],
      // 数学の手書き筆記体 x（左の ) と 右の (）
      [[[20, 26], [36, 20], [48, 46], [44, 72], [22, 82]], [[80, 24], [62, 26], [50, 50], [58, 78], [80, 82]]],
      // 筆記体 x（右の ( を先に書く順）
      [[[80, 24], [62, 26], [50, 50], [58, 78], [80, 82]], [[20, 26], [36, 20], [48, 46], [44, 72], [22, 82]]],
      // 1画のリボン筆記体 x
      [[[20, 24], [48, 52], [20, 82], [50, 52], [80, 24], [52, 52], [80, 82]]]
    ]
  };

  function normalizeVec(vec) {
    let sumSq = 0;
    for (let i = 0; i < vec.length; i++) sumSq += vec[i] * vec[i];
    const norm = Math.sqrt(sumSq) || 1;
    for (let i = 0; i < vec.length; i++) vec[i] /= norm;
  }

  function dotVec(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  }

  function buildDistanceField(bin) {
    const N = NORM_SIZE;
    const dist = new Float32Array(N * N);
    const INF = 99;
    for (let i = 0; i < N * N; i++) dist[i] = bin[i] > 0.25 ? 0 : INF;

    for (let y = 0; y < N; y++) {
      const row = y * N;
      for (let x = 0; x < N; x++) {
        const idx = row + x;
        let d = dist[idx];
        if (d === 0) continue;
        if (x > 0) d = Math.min(d, dist[idx - 1] + 1);
        if (y > 0) d = Math.min(d, dist[idx - N] + 1);
        if (x > 0 && y > 0) d = Math.min(d, dist[idx - N - 1] + 1.4);
        if (x + 1 < N && y > 0) d = Math.min(d, dist[idx - N + 1] + 1.4);
        dist[idx] = d;
      }
    }
    for (let y = N - 1; y >= 0; y--) {
      const row = y * N;
      for (let x = N - 1; x >= 0; x--) {
        const idx = row + x;
        let d = dist[idx];
        if (x + 1 < N) d = Math.min(d, dist[idx + 1] + 1);
        if (y + 1 < N) d = Math.min(d, dist[idx + N] + 1);
        if (x + 1 < N && y + 1 < N) d = Math.min(d, dist[idx + N + 1] + 1.4);
        if (x > 0 && y + 1 < N) d = Math.min(d, dist[idx + N - 1] + 1.4);
        dist[idx] = d;
      }
    }
    const field = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) {
      const d = dist[i];
      if (d <= 0.1) field[i] = 1.0;
      else if (d <= 7.5) field[i] = Math.exp(-(d * d) / 13.0);
      else field[i] = 0;
    }
    return field;
  }

  function extractRasterFeatures(bin) {
    const N = NORM_SIZE;
    const dir = new Float32Array(GRID_DIR * GRID_DIR * 4);
    const den = new Float32Array(GRID_DEN * GRID_DEN);
    const dirCellSize = N / GRID_DIR;
    const denCellSize = N / GRID_DEN;

    for (let y = 1; y < N - 1; y++) {
      const gy = Math.min(GRID_DIR - 1, Math.floor(y / dirCellSize));
      const dyCell = Math.min(GRID_DEN - 1, Math.floor(y / denCellSize));
      for (let x = 1; x < N - 1; x++) {
        const idx = y * N + x;
        const val = bin[idx];
        if (val > 0.25) {
          const dxCell = Math.min(GRID_DEN - 1, Math.floor(x / denCellSize));
          den[dyCell * GRID_DEN + dxCell] += val;
        }
        const gxGrad =
          (bin[idx - N + 1] + 2 * bin[idx + 1] + bin[idx + N + 1]) -
          (bin[idx - N - 1] + 2 * bin[idx - 1] + bin[idx + N - 1]);
        const gyGrad =
          (bin[idx + N - 1] + 2 * bin[idx + N] + bin[idx + N + 1]) -
          (bin[idx - N - 1] + 2 * bin[idx - N] + bin[idx - N + 1]);
        const mag = Math.hypot(gxGrad, gyGrad);
        if (mag > 0.35) {
          let angle = Math.atan2(gxGrad, -gyGrad);
          if (angle < 0) angle += Math.PI;
          const gx = Math.min(GRID_DIR - 1, Math.floor(x / dirCellSize));
          const base = (gy * GRID_DIR + gx) * 4;
          const fBin = (angle / Math.PI) * 4;
          const b0 = Math.floor(fBin) % 4;
          const b1 = (b0 + 1) % 4;
          const frac = fBin - Math.floor(fBin);
          dir[base + b0] += mag * (1 - frac);
          dir[base + b1] += mag * frac;
        }
      }
    }
    normalizeVec(dir);
    normalizeVec(den);
    return { dir, den };
  }

  function strokeMetrics(st) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    let pathLen = 0;
    for (let i = 0; i < st.length; i++) {
      const p = st[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      if (i > 0) pathLen += Math.hypot(p.x - st[i - 1].x, p.y - st[i - 1].y);
    }
    const first = st[0];
    const last = st[st.length - 1];
    const direct = Math.hypot(last.x - first.x, last.y - first.y);
    const dx = last.x - first.x;
    const dy = last.y - first.y;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    return {
      minX, maxX, minY, maxY,
      w: Math.max(1, maxX - minX),
      h: Math.max(1, maxY - minY),
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
      pathLen,
      direct,
      straightness: pathLen > 1 ? direct / pathLen : 1,
      dx, dy, angleDeg
    };
  }

  function segmentsIntersect(a1, a2, b1, b2) {
    const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const d1 = cross(b1, b2, a1);
    const d2 = cross(b1, b2, a2);
    const d3 = cross(a1, a2, b1);
    const d4 = cross(a1, a2, b2);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  }

  function strokesCross(s1, s2) {
    for (let i = 1; i < s1.length; i++) {
      for (let j = 1; j < s2.length; j++) {
        if (segmentsIntersect(s1[i - 1], s1[i], s2[j - 1], s2[j])) return true;
      }
    }
    return false;
  }

  function resampleStrokeNorm(st, minX, minY, span, count) {
    const pts = [];
    if (!st || st.length === 0) return pts;
    const norm = st.map(p => ({ x: (p.x - minX) / span, y: (p.y - minY) / span }));
    if (norm.length === 1) {
      for (let i = 0; i < count; i++) pts.push({ x: norm[0].x, y: norm[0].y });
      return pts;
    }
    const cum = [0];
    for (let i = 1; i < norm.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(norm[i].x - norm[i - 1].x, norm[i].y - norm[i - 1].y));
    }
    const total = cum[cum.length - 1];
    if (total < 1e-6) {
      for (let i = 0; i < count; i++) pts.push({ x: norm[0].x, y: norm[0].y });
      return pts;
    }
    for (let k = 0; k < count; k++) {
      const target = (k / (count - 1)) * total;
      let idx = 1;
      while (idx < cum.length - 1 && cum[idx] < target) idx++;
      const seg = Math.max(1e-6, cum[idx] - cum[idx - 1]);
      const t = Math.max(0, Math.min(1, (target - cum[idx - 1]) / seg));
      pts.push({
        x: norm[idx - 1].x + (norm[idx].x - norm[idx - 1].x) * t,
        y: norm[idx - 1].y + (norm[idx].y - norm[idx - 1].y) * t
      });
    }
    return pts;
  }

  function trajectorySimilarity(trajA, trajB) {
    if (!trajA || !trajB || trajA.length === 0 || trajA.length !== trajB.length) return -1;
    const n = trajA.length;
    const strokeDist = (s1, s2) => {
      let sum = 0;
      const len = Math.min(s1.length, s2.length);
      for (let i = 0; i < len; i++) {
        sum += Math.hypot(s1[i].x - s2[i].x, s1[i].y - s2[i].y);
      }
      return sum / Math.max(1, len);
    };
    let forward = 0;
    for (let i = 0; i < n; i++) forward += strokeDist(trajA[i], trajB[i]);
    forward /= n;
    let bestDist = forward;
    // 2画文字（4, 5, +, x 等）は筆順が逆になっても一致できるようチェック
    if (n === 2) {
      const swapped = (strokeDist(trajA[0], trajB[1]) + strokeDist(trajA[1], trajB[0])) / 2;
      if (swapped < bestDist) bestDist = swapped;
    }
    return Math.exp(-bestDist * 3.6);
  }

  // ストローク集合から正規化特徴＋幾何特徴＋軌道特徴を抽出
  function encodeStrokes(strokes) {
    if (!Array.isArray(strokes) || strokes.length === 0) return null;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    let ptCount = 0;
    for (const st of strokes) {
      for (const p of st) {
        ptCount++;
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
    }
    if (ptCount < 2) return null;

    const rawW = Math.max(6, maxX - minX);
    const rawH = Math.max(6, maxY - minY);
    const aspect = rawW / rawH;
    const maxDim = Math.max(rawW, rawH);

    // 縦長(1)や横長(-)の形状が潰れないようにアスペクト比を維持しつつ正規化
    const scale = NORM_INNER / maxDim;
    const drawW = rawW * scale;
    const drawH = rawH * scale;
    const offX = (NORM_SIZE - drawW) / 2;
    const offY = (NORM_SIZE - drawH) / 2;

    normCtx.clearRect(0, 0, NORM_SIZE, NORM_SIZE);
    normCtx.strokeStyle = "#000000";
    normCtx.lineWidth = 3.4;
    normCtx.lineCap = "round";
    normCtx.lineJoin = "round";

    const strokeDir = new Float32Array(GRID_DIR * GRID_DIR * 4);
    const cellSize = NORM_SIZE / GRID_DIR;

    for (const st of strokes) {
      if (st.length === 0) continue;
      normCtx.beginPath();
      const x0 = offX + (st[0].x - minX) * scale;
      const y0 = offY + (st[0].y - minY) * scale;
      normCtx.moveTo(x0, y0);
      if (st.length === 1) {
        normCtx.lineTo(x0 + 0.5, y0 + 0.5);
      } else {
        for (let i = 1; i < st.length; i++) {
          const px = offX + (st[i].x - minX) * scale;
          const py = offY + (st[i].y - minY) * scale;
          normCtx.lineTo(px, py);

          const prevX = offX + (st[i - 1].x - minX) * scale;
          const prevY = offY + (st[i - 1].y - minY) * scale;
          const dx = px - prevX;
          const dy = py - prevY;
          const segLen = Math.hypot(dx, dy);
          if (segLen > 0.25) {
            let angle = Math.atan2(dy, dx);
            if (angle < 0) angle += Math.PI;
            const midX = Math.max(0, Math.min(NORM_SIZE - 0.1, (px + prevX) / 2));
            const midY = Math.max(0, Math.min(NORM_SIZE - 0.1, (py + prevY) / 2));
            const gx = Math.floor(midX / cellSize);
            const gy = Math.floor(midY / cellSize);
            const base = (gy * GRID_DIR + gx) * 4;
            const fBin = (angle / Math.PI) * 4;
            const b0 = Math.floor(fBin) % 4;
            const b1 = (b0 + 1) % 4;
            const frac = fBin - Math.floor(fBin);
            strokeDir[base + b0] += segLen * (1 - frac);
            strokeDir[base + b1] += segLen * frac;
          }
        }
      }
      normCtx.stroke();
    }

    const img = normCtx.getImageData(0, 0, NORM_SIZE, NORM_SIZE).data;
    const bin = new Float32Array(NORM_SIZE * NORM_SIZE);
    const activeIdx = [];
    for (let i = 0; i < NORM_SIZE * NORM_SIZE; i++) {
      const v = img[i * 4 + 3] / 255;
      bin[i] = v;
      if (v > 0.25) activeIdx.push(i);
    }

    const field = buildDistanceField(bin);
    const raster = extractRasterFeatures(bin);
    normalizeVec(strokeDir);
    const dir = new Float32Array(raster.dir.length);
    for (let i = 0; i < dir.length; i++) {
      dir[i] = 0.5 * raster.dir[i] + 0.5 * strokeDir[i];
    }
    normalizeVec(dir);

    // 幾何構造解析（記号と1/7/0等の高精度判別用）
    const sMetrics = strokes.map(strokeMetrics);
    let geo = {
      isMinus: false,
      isOne: false,
      isSlash: false,
      isPlus: false,
      isCrossX: false,
      isClosedLoop: false
    };

    if (strokes.length === 1) {
      const m = sMetrics[0];
      const absDeg = Math.abs(m.angleDeg);
      const horizDeg = Math.min(absDeg, 180 - absDeg);
      const vertDeg = Math.abs(absDeg - 90);
      if (m.straightness > 0.84 && horizDeg < 22 && aspect > 2.0) {
        geo.isMinus = true;
      } else if (m.straightness > 0.85 && vertDeg < 20 && aspect < 0.45) {
        geo.isOne = true;
      } else if (m.straightness > 0.88 && horizDeg >= 25 && horizDeg <= 72) {
        // 右上→左下 または 左下→右上 のスラッシュ
        if ((m.dx < 0 && m.dy > 0) || (m.dx > 0 && m.dy < 0)) {
          geo.isSlash = true;
        }
      }
      // 閉じた輪（0の判別用）
      const st = strokes[0];
      const endDist = Math.hypot(st[st.length - 1].x - st[0].x, st[st.length - 1].y - st[0].y);
      if (endDist < maxDim * 0.34 && m.pathLen > maxDim * 2.3 && aspect > 0.4 && aspect < 1.55) {
        geo.isClosedLoop = true;
      }
    } else if (strokes.length === 2) {
      const m0 = sMetrics[0];
      const m1 = sMetrics[1];
      const cross = strokesCross(strokes[0], strokes[1]);
      if (cross && m0.straightness > 0.78 && m1.straightness > 0.78) {
        const h0 = Math.min(Math.abs(m0.angleDeg), 180 - Math.abs(m0.angleDeg));
        const h1 = Math.min(Math.abs(m1.angleDeg), 180 - Math.abs(m1.angleDeg));
        const v0 = Math.abs(Math.abs(m0.angleDeg) - 90);
        const v1 = Math.abs(Math.abs(m1.angleDeg) - 90);
        // 1本が水平・1本が垂直 → ＋
        if ((h0 < 24 && v1 < 24) || (h1 < 24 && v0 < 24)) {
          // 交点が両ストロークの中央付近にあるか確認（4との区別！）
          const hStroke = h0 < 24 ? m0 : m1;
          const vStroke = h0 < 24 ? m1 : m0;
          const vRelX = (vStroke.cx - hStroke.minX) / Math.max(1, hStroke.w);
          const hRelY = (hStroke.cy - vStroke.minY) / Math.max(1, vStroke.h);
          if (vRelX > 0.25 && vRelX < 0.75 && hRelY > 0.25 && hRelY < 0.75) {
            geo.isPlus = true;
          }
        }
        // 2本とも斜め（逆傾き）→ x
        if (h0 >= 22 && h0 <= 74 && h1 >= 22 && h1 <= 74) {
          const s0Sign = Math.sign(m0.dx * m0.dy);
          const s1Sign = Math.sign(m1.dx * m1.dy);
          if (s0Sign !== 0 && s1Sign !== 0 && s0Sign !== s1Sign) {
            geo.isCrossX = true;
          }
        }
      }
    }

    const traj = strokes.map(st => resampleStrokeNorm(st, minX, minY, maxDim, TRAJ_PTS));

    return {
      bin,
      activeIdx: new Uint16Array(activeIdx),
      field,
      dir,
      den: raster.den,
      strokeCount: strokes.length,
      aspect,
      geo,
      traj
    };
  }

  // フォント由来の補助テンプレートも1つずつ追加
  function encodeFontChar(ch) {
    tplCtx.clearRect(0, 0, 80, 80);
    tplCtx.fillStyle = "#000000";
    tplCtx.textAlign = "center";
    tplCtx.textBaseline = "middle";
    tplCtx.font = '600 58px "UD デジタル 教科書体 N-R", "Segoe UI", "Yu Gothic", sans-serif';
    tplCtx.fillText(ch, 40, 42);

    const img = tplCtx.getImageData(0, 0, 80, 80).data;
    let minX = 80, maxX = -1, minY = 80, maxY = -1;
    for (let y = 0; y < 80; y++) {
      for (let x = 0; x < 80; x++) {
        if (img[(y * 80 + x) * 4 + 3] > 40) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX) return null;
    const bw = Math.max(1, maxX - minX + 1);
    const bh = Math.max(1, maxY - minY + 1);
    const scale = NORM_INNER / Math.max(bw, bh);
    const drawW = bw * scale;
    const drawH = bh * scale;
    normCtx.clearRect(0, 0, NORM_SIZE, NORM_SIZE);
    normCtx.drawImage(tplCanvas, minX, minY, bw, bh, (NORM_SIZE - drawW) / 2, (NORM_SIZE - drawH) / 2, drawW, drawH);

    const normData = normCtx.getImageData(0, 0, NORM_SIZE, NORM_SIZE).data;
    const bin = new Float32Array(NORM_SIZE * NORM_SIZE);
    const activeIdx = [];
    for (let i = 0; i < NORM_SIZE * NORM_SIZE; i++) {
      const v = normData[i * 4 + 3] / 255;
      bin[i] = v;
      if (v > 0.25) activeIdx.push(i);
    }
    const field = buildDistanceField(bin);
    const raster = extractRasterFeatures(bin);
    return {
      bin,
      activeIdx: new Uint16Array(activeIdx),
      field,
      dir: raster.dir,
      den: raster.den,
      strokeCount: 1,
      aspect: bw / bh,
      geo: {}
    };
  }

  // 原型バンクを構築
  const protoBank = new Map();
  const personalRaw = new Map();
  const personalEnc = new Map();

  function initPrototypes() {
    if (protoBank.size > 0) return;
    for (const ch of ALL_CHARS) {
      const list = [];
      const defs = PROTO_STROKES[ch] || [];
      for (const strokeGroup of defs) {
        const ptsGroup = strokeGroup.map(st => st.map(([x, y]) => ({ x, y })));
        const enc = encodeStrokes(ptsGroup);
        if (enc) list.push(enc);
      }
      if (ch !== "-" && ch !== "1") {
        const fontEnc = encodeFontChar(ch);
        if (fontEnc) list.push(fontEnc);
      }
      protoBank.set(ch, list);
    }
    loadPersonal();
  }

  function compressStrokes(strokes) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const st of strokes) {
      for (const p of st) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
    }
    const span = Math.max(10, maxX - minX, maxY - minY);
    return strokes.map(st => {
      const maxPts = 12;
      const out = [];
      if (st.length <= maxPts) {
        for (const p of st) {
          out.push([Math.round(((p.x - minX) / span) * 100), Math.round(((p.y - minY) / span) * 100)]);
        }
      } else {
        for (let k = 0; k < maxPts; k++) {
          const idx = Math.min(st.length - 1, Math.round((k / (maxPts - 1)) * (st.length - 1)));
          const p = st[idx];
          out.push([Math.round(((p.x - minX) / span) * 100), Math.round(((p.y - minY) / span) * 100)]);
        }
      }
      return out;
    });
  }

  function rebuildPersonalFor(ch) {
    const rawList = personalRaw.get(ch) || [];
    const encList = [];
    for (const packed of rawList) {
      const pts = packed.map(st => st.map(([x, y]) => ({ x, y })));
      const enc = encodeStrokes(pts);
      if (enc) encList.push(enc);
    }
    if (encList.length > 0) personalEnc.set(ch, encList);
    else personalEnc.delete(ch);
  }

  function savePersonal() {
    try {
      const obj = {};
      personalRaw.forEach((list, ch) => {
        if (list.length > 0) obj[ch] = list;
      });
      localStorage.setItem(PERSONAL_KEY, JSON.stringify(obj));
    } catch (_) {}
  }

  function loadPersonal() {
    personalRaw.clear();
    personalEnc.clear();
    try {
      const raw = localStorage.getItem(PERSONAL_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      Object.entries(parsed).forEach(([ch, list]) => {
        if (ALL_CHARS.includes(ch) && Array.isArray(list)) {
          personalRaw.set(ch, list.slice(-MAX_PERSONAL));
          rebuildPersonalFor(ch);
        }
      });
    } catch (_) {}
  }

  function learnChar(ch, strokes) {
    if (!ALL_CHARS.includes(ch) || !Array.isArray(strokes) || strokes.length === 0) return 0;
    const packed = compressStrokes(strokes);
    const list = personalRaw.get(ch) || [];
    list.push(packed);
    while (list.length > MAX_PERSONAL) list.shift();
    personalRaw.set(ch, list);
    rebuildPersonalFor(ch);
    savePersonal();
    return list.length;
  }

  function clearPersonalChar(ch) {
    personalRaw.delete(ch);
    personalEnc.delete(ch);
    savePersonal();
  }

  function clearPersonal() {
    personalRaw.clear();
    personalEnc.clear();
    try { localStorage.removeItem(PERSONAL_KEY); } catch (_) {}
  }

  function getLearnedCount() {
    return personalEnc.size;
  }

  function getLearnedDigitCount() {
    let c = 0;
    for (let d = 0; d <= 9; d++) {
      if (personalEnc.has(String(d))) c++;
    }
    return c;
  }

  function getPersonalSamples(ch) {
    return (personalRaw.get(ch) || []).slice();
  }

  function getPersonalSummary() {
    const out = {};
    ALL_CHARS.forEach(ch => {
      out[ch] = (personalRaw.get(ch) || []).length;
    });
    return out;
  }

  function personalPairScore(user, pRef) {
    const raster = pairScore(user, pRef);
    const trajSim = trajectorySimilarity(user.traj, pRef.traj);
    if (trajSim >= 0) {
      return 0.56 * raster + 0.44 * trajSim;
    }
    return raster * 0.92;
  }

  function pairScore(user, ref) {
    let u2t = 0;
    for (let i = 0; i < user.activeIdx.length; i++) u2t += ref.field[user.activeIdx[i]];
    u2t /= Math.max(1, user.activeIdx.length);

    let t2u = 0;
    for (let i = 0; i < ref.activeIdx.length; i++) t2u += user.field[ref.activeIdx[i]];
    t2u /= Math.max(1, ref.activeIdx.length);

    const chamfer = (u2t + t2u) > 0 ? (2 * u2t * t2u) / (u2t + t2u) : 0;
    const dirScore = dotVec(user.dir, ref.dir);
    const denScore = dotVec(user.den, ref.den);

    const aspectDiff = Math.abs(Math.log(Math.max(0.15, user.aspect) / Math.max(0.15, ref.aspect)));
    const aspectPenalty = Math.max(0, (aspectDiff - 0.55) * 0.16);

    return 0.54 * chamfer + 0.34 * dirScore + 0.12 * denScore - aspectPenalty;
  }

  // 単一文字グループの認識
  function recognizeChar(strokes, allowedList) {
    initPrototypes();
    const user = encodeStrokes(strokes);
    if (!user || user.activeIdx.length < 4) return [];

    const allowed = Array.isArray(allowedList) && allowedList.length > 0 ? allowedList : ALL_CHARS;
    const g = user.geo;
    const results = [];

    for (const ch of allowed) {
      const refs = protoBank.get(ch) || [];
      let best = -1;
      for (const ref of refs) {
        const sc = pairScore(user, ref);
        if (sc > best) best = sc;
      }
      let learned = false;
      let strongPersonal = false;
      const pRefs = personalEnc.get(ch);
      if (pRefs && pRefs.length > 0) {
        let bestPersonalRaw = -1;
        for (const pRef of pRefs) {
          const rawSc = personalPairScore(user, pRef);
          if (rawSc > bestPersonalRaw) bestPersonalRaw = rawSc;
        }
        // 本人の筆跡クセは軌道＋形状一致度に応じて強力に優先
        const bonus = bestPersonalRaw >= 0.72 ? 0.16 : 0.10;
        if (bestPersonalRaw + bonus > best) {
          best = bestPersonalRaw + bonus;
          learned = true;
          if (bestPersonalRaw >= 0.70) strongPersonal = true;
        }
      }

      // 幾何構造の明確な特徴による精度強化ボーナス（強い本人筆跡ヒット時は過剰ペナルティを抑制）
      if (g.isMinus) {
        if (ch === "-") best += 0.32;
        else if (!strongPersonal) best -= 0.12;
      } else if (ch === "-" && user.aspect < 1.55 && !strongPersonal) {
        best -= 0.22;
      }

      if (g.isOne) {
        if (ch === "1") best += 0.26;
        else if (ch !== "/" && !strongPersonal) best -= 0.08;
      }

      if (g.isSlash) {
        if (ch === "/") best += 0.24;
        else if (ch === "1" && user.aspect > 0.55 && !strongPersonal) best -= 0.10;
      }

      if (g.isPlus) {
        if (ch === "+") best += 0.30;
        else if ((ch === "4" || ch === "x") && !strongPersonal) best -= 0.12;
      } else if (ch === "+" && user.strokeCount === 1 && !strongPersonal) {
        best -= 0.25;
      }

      if (g.isCrossX) {
        if (ch === "x") best += 0.28;
        else if ((ch === "+" || ch === "4") && !strongPersonal) best -= 0.10;
      }

      if (g.isClosedLoop) {
        if (ch === "0") best += 0.12;
      }

      results.push({ char: ch, score: best, learned });
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 4);
  }

  function minPointDist(s1, s2) {
    let best = Infinity;
    for (let i = 0; i < s1.length; i += Math.max(1, Math.floor(s1.length / 18))) {
      for (let j = 0; j < s2.length; j += Math.max(1, Math.floor(s2.length / 18))) {
        const d = Math.hypot(s1[i].x - s2[j].x, s1[i].y - s2[j].y);
        if (d < best) best = d;
      }
    }
    return best;
  }

  // 横長キャンバス上のストローク列を左から右へ文字単位に自動分割（クラスタリング）
  function segmentStrokes(strokes) {
    const valid = (strokes || []).filter(st => Array.isArray(st) && st.length > 0);
    if (valid.length === 0) return [];
    if (valid.length === 1) return [valid];

    const infos = valid.map((st, idx) => {
      const m = strokeMetrics(st);
      const isFlat = m.w / Math.max(1, m.h) > 2.2 && m.h < 34;
      return { idx, st, m, isFlat };
    });

    // 非フラットなストロークから基準文字高さを推定
    const tallHeights = infos.filter(o => !o.isFlat && o.m.h >= 24).map(o => o.m.h).sort((a, b) => a - b);
    const refH = tallHeights.length > 0
      ? Math.max(44, Math.min(135, tallHeights[Math.floor(tallHeights.length / 2)]))
      : 78;

    const parent = valid.map((_, i) => i);
    const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    const union = (a, b) => {
      const ra = find(a), rb = find(b);
      if (ra !== rb) parent[rb] = ra;
    };

    for (let i = 0; i < infos.length; i++) {
      for (let j = i + 1; j < infos.length; j++) {
        const A = infos[i];
        const B = infos[j];
        const overlapX = Math.min(A.m.maxX, B.m.maxX) - Math.max(A.m.minX, B.m.minX);
        const minW = Math.max(1, Math.min(A.m.w, B.m.w));
        const combW = Math.max(A.m.maxX, B.m.maxX) - Math.min(A.m.minX, B.m.minX);
        const combH = Math.max(A.m.maxY, B.m.maxY) - Math.min(A.m.minY, B.m.minY);
        const maxAllowedW = Math.max(refH, combH) * 1.28;
        if (combW > maxAllowedW) continue;

        const cross = strokesCross(A.st, B.st);
        const dist = cross ? 0 : minPointDist(A.st, B.st);

        // 実際に交差していれば同一文字（+, x, 4, 横棒7など）
        if (cross) {
          union(i, j);
          continue;
        }

        // フラットな横棒（マイナスや5の上棒）の慎重判定
        if (A.isFlat !== B.isFlat) {
          const flat = A.isFlat ? A : B;
          const other = A.isFlat ? B : A;
          // 5の上の横棒・7の上の横棒・＋の横棒は、もう一方のストロークと大きくX重なりがあるか上端が近接
          const overlapRatio = overlapX / Math.max(1, Math.min(flat.m.w, other.m.w));
          const nearTop = Math.abs(flat.m.cy - other.m.minY) < refH * 0.34;
          const insideMid = flat.m.cy > other.m.minY && flat.m.cy < other.m.maxY && overlapX > flat.m.w * 0.25;
          if ((overlapRatio > 0.32 && (nearTop || insideMid)) || (dist < refH * 0.16 && overlapX > -4)) {
            union(i, j);
          }
          continue;
        }

        // どちらも通常ストローク（4, 5, 7, x, 筆記体xの)(, 8の2画など）
        if (overlapX > 0 && overlapX / minW >= 0.28) {
          union(i, j);
        } else if (dist < refH * 0.18 && overlapX > -refH * 0.12 && combW < refH * 1.18) {
          union(i, j);
        }
      }
    }

    const groupsMap = new Map();
    infos.forEach((info, i) => {
      const root = find(i);
      if (!groupsMap.has(root)) groupsMap.set(root, []);
      groupsMap.get(root).push(info);
    });

    const groups = Array.from(groupsMap.values()).map(items => {
      let minX = Infinity, maxX = -Infinity;
      items.forEach(it => {
        if (it.m.minX < minX) minX = it.m.minX;
        if (it.m.maxX > maxX) maxX = it.m.maxX;
      });
      return {
        cx: (minX + maxX) / 2,
        minX,
        maxX,
        strokes: items.map(it => it.st)
      };
    });

    groups.sort((a, b) => a.cx - b.cx);
    return groups.map(g => g.strokes);
  }

  // 式・数値全体を一括認識（各文字ごとの候補配列＋ストローク群を返す）
  function recognizeExpression(strokes, options = {}) {
    initPrototypes();
    const groups = segmentStrokes(strokes);
    if (groups.length === 0) {
      return { text: "", segments: [] };
    }
    const baseAllowed = options.allowedChars || ALL_CHARS;
    const segments = groups.map((gStrokes, idx) => {
      // 先頭以外は + / - の誤爆を少し抑えることもできるが、式入力（例 2x-3）もあるので baseAllowed を尊重
      let allowed = baseAllowed;
      if (options.signOnlyFirst && idx > 0) {
        allowed = baseAllowed.filter(c => c !== "+" && c !== "-");
        if (allowed.length === 0) allowed = baseAllowed;
      }
      const candidates = recognizeChar(gStrokes, allowed);
      return {
        strokes: gStrokes,
        candidates,
        selected: candidates[0] ? candidates[0].char : ""
      };
    });

    return {
      text: segments.map(s => s.selected).join(""),
      segments
    };
  }

  window.MathHandwriting = {
    ALL_CHARS,
    initPrototypes,
    segmentStrokes,
    recognizeChar,
    recognizeExpression,
    learnChar,
    clearPersonalChar,
    clearPersonal,
    getLearnedCount,
    getLearnedDigitCount,
    getPersonalSamples,
    getPersonalSummary
  };
})();
