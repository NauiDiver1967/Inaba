/**
 * 英語・語形変化用 オフライン小文字アルファベット（a〜z）手書き認識エンジン
 * 特徴：
 *  - 1文字1マス入力に最適化（i の点・t の横棒・m/n/u/v/w の区別を高精度化）
 *  - 日本の中高生がよく書く手書き原型（1画a・丸いg・フックt・2画y・筆記体x等）＋フォント併用
 *  - 双方向Chamfer距離場 ＋ 8x8x4方向勾配 ＋ 8x8密度 ＋ 16点軌道マッチング ＋ 幾何特徴
 *  - ユーザーごとのアルファベット書き癖自動学習（localStorage保存・最大5件/文字）
 */
(function () {
  "use strict";

  const PERSONAL_KEY = "english_wordforms_hw_personal_v1";
  const MAX_PERSONAL = 5;
  const TRAJ_PTS = 16;
  const NORM_SIZE = 48;
  const NORM_INNER = 38;
  const GRID_DIR = 8;
  const GRID_DEN = 8;

  const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

  const normCanvas = document.createElement("canvas");
  normCanvas.width = NORM_SIZE;
  normCanvas.height = NORM_SIZE;
  const normCtx = normCanvas.getContext("2d", { willReadFrequently: true });

  const tplCanvas = document.createElement("canvas");
  tplCanvas.width = 80;
  tplCanvas.height = 80;
  const tplCtx = tplCanvas.getContext("2d", { willReadFrequently: true });

  // a〜z の手書き多原型ストローク定義（0..100座標）
  const PROTO_STROKES = {
    a: [
      // 一般的な手書き1画 a（左に丸を描いて右を下に引く）
      [[[72, 34], [52, 22], [28, 30], [20, 56], [30, 80], [54, 82], [72, 62], [74, 24], [76, 84]]],
      // 2画の手書き a（丸＋右の縦棒）
      [[[70, 36], [48, 24], [24, 38], [22, 68], [46, 82], [70, 68], [70, 36]], [[72, 24], [74, 84]]],
      // 活字風 a
      [[[26, 30], [50, 20], [72, 32], [72, 82]], [[72, 50], [42, 48], [22, 62], [28, 80], [54, 82], [72, 70]]]
    ],
    b: [
      [[[26, 10], [26, 86], [28, 52], [48, 38], [74, 46], [78, 66], [66, 84], [42, 86], [26, 74]]],
      [[[26, 10], [26, 86]], [[28, 48], [52, 38], [76, 52], [72, 78], [46, 86], [26, 74]]]
    ],
    c: [
      [[[76, 34], [54, 22], [30, 30], [20, 54], [30, 78], [54, 86], [78, 74]]],
      [[[74, 28], [46, 22], [24, 42], [24, 70], [48, 86], [76, 78]]]
    ],
    d: [
      [[[74, 46], [54, 36], [28, 44], [22, 68], [34, 84], [58, 84], [74, 68], [74, 10], [74, 86]]],
      [[[72, 46], [48, 38], [24, 52], [26, 78], [50, 86], [72, 72]], [[74, 10], [74, 86]]]
    ],
    e: [
      [[[24, 56], [78, 54], [76, 36], [54, 24], [30, 32], [22, 56], [32, 80], [58, 86], [78, 76]]],
      [[[26, 54], [74, 50], [66, 28], [42, 26], [24, 48], [28, 76], [54, 86], [78, 78]]]
    ],
    f: [
      [[[74, 16], [56, 10], [44, 24], [44, 88]], [[24, 44], [72, 44]]],
      [[[70, 14], [52, 12], [46, 30], [46, 88]], [[26, 48], [68, 46]]]
    ],
    g: [
      [[[72, 32], [48, 22], [26, 34], [26, 56], [48, 66], [72, 52], [72, 24], [72, 80], [56, 94], [32, 90]]],
      [[[70, 32], [46, 24], [26, 40], [32, 62], [58, 62], [72, 44]], [[72, 26], [72, 82], [54, 94], [30, 88]]]
    ],
    h: [
      [[[26, 10], [26, 86], [28, 52], [48, 38], [70, 44], [74, 62], [74, 86]]],
      [[[26, 10], [26, 86]], [[26, 52], [48, 38], [72, 46], [74, 86]]]
    ],
    i: [
      [[[50, 38], [50, 86]], [[50, 16], [52, 20]]],
      [[[50, 16], [52, 20]], [[50, 38], [50, 86]]],
      [[[50, 38], [50, 84], [60, 86]], [[50, 16], [52, 20]]]
    ],
    j: [
      [[[56, 34], [56, 78], [46, 92], [30, 88]], [[56, 14], [58, 18]]],
      [[[56, 14], [58, 18]], [[56, 34], [56, 78], [44, 92], [28, 86]]]
    ],
    k: [
      [[[26, 10], [26, 86]], [[72, 34], [30, 60], [76, 86]]],
      [[[26, 10], [26, 86]], [[70, 34], [30, 58]], [[44, 52], [76, 86]]]
    ],
    l: [
      [[[50, 10], [50, 50], [50, 90]]],
      [[[52, 10], [48, 52], [48, 88]]],
      [[[48, 10], [48, 80], [58, 88]]]
    ],
    m: [
      [[[14, 34], [14, 84], [16, 48], [32, 34], [48, 44], [50, 84], [52, 48], [68, 34], [84, 44], [86, 84]]],
      [[[14, 34], [14, 84]], [[16, 46], [34, 34], [50, 46], [50, 84], [52, 46], [70, 34], [86, 46], [86, 84]]]
    ],
    n: [
      [[[24, 32], [24, 84], [26, 48], [48, 32], [72, 42], [76, 62], [76, 84]]],
      [[[24, 32], [24, 84]], [[26, 46], [50, 32], [74, 44], [76, 84]]]
    ],
    o: [
      [[[50, 22], [26, 32], [20, 56], [30, 80], [54, 86], [76, 74], [80, 50], [70, 28], [50, 22]]],
      [[[50, 22], [74, 32], [80, 56], [70, 80], [48, 86], [24, 74], [20, 50], [30, 28], [50, 22]]]
    ],
    p: [
      [[[26, 26], [26, 94]], [[28, 36], [52, 26], [76, 38], [76, 62], [52, 72], [28, 62]]],
      [[[26, 94], [26, 26], [52, 26], [76, 38], [76, 60], [52, 70], [26, 62]]]
    ],
    q: [
      [[[72, 34], [48, 24], [26, 38], [26, 62], [48, 72], [72, 58], [72, 26], [72, 94]]],
      [[[72, 34], [48, 24], [26, 40], [28, 64], [52, 72], [72, 56]], [[72, 26], [72, 94], [84, 82]]]
    ],
    r: [
      [[[32, 30], [32, 86], [34, 52], [48, 34], [68, 32], [76, 38]]],
      [[[32, 30], [32, 86]], [[34, 50], [50, 32], [74, 34]]]
    ],
    s: [
      [[[74, 32], [54, 22], [30, 28], [26, 44], [48, 54], [74, 62], [74, 78], [52, 86], [26, 80]]],
      [[[72, 28], [46, 22], [26, 36], [42, 52], [72, 64], [66, 82], [38, 86], [22, 76]]]
    ],
    t: [
      [[[48, 14], [48, 76], [58, 86], [74, 82]], [[24, 38], [74, 38]]],
      [[[48, 14], [48, 86]], [[24, 38], [74, 38]]]
    ],
    u: [
      [[[24, 28], [24, 68], [38, 84], [60, 82], [74, 62], [74, 28], [76, 86]]],
      [[[24, 28], [26, 70], [46, 84], [72, 70], [74, 28]]]
    ],
    v: [
      [[[20, 28], [50, 86], [80, 28]]],
      [[[22, 30], [48, 84], [78, 30]]]
    ],
    w: [
      [[[12, 28], [28, 84], [50, 42], [70, 84], [88, 28]]],
      [[[14, 30], [30, 82], [50, 50], [70, 82], [86, 30]]]
    ],
    x: [
      [[[22, 26], [78, 84]], [[78, 26], [22, 84]]],
      [[[78, 26], [22, 84]], [[22, 26], [78, 84]]],
      [[[22, 30], [38, 26], [48, 52], [40, 78], [22, 84]], [[78, 28], [62, 30], [50, 54], [60, 80], [78, 84]]]
    ],
    y: [
      [[[22, 28], [48, 66]], [[78, 28], [34, 94]]],
      [[[24, 28], [28, 58], [48, 68], [72, 54], [74, 28], [68, 78], [50, 94], [28, 88]]],
      [[[22, 28], [50, 68], [78, 28]], [[50, 68], [34, 94]]]
    ],
    z: [
      [[[22, 30], [78, 30], [22, 84], [80, 84]]],
      [[[22, 30], [78, 30], [22, 84], [80, 84]], [[36, 56], [66, 56]]]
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
    return {
      minX, maxX, minY, maxY,
      w: Math.max(1, maxX - minX),
      h: Math.max(1, maxY - minY),
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
      pathLen,
      direct,
      straightness: pathLen > 1 ? direct / pathLen : 1,
      dx: last.x - first.x,
      dy: last.y - first.y
    };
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
    if (n === 2) {
      const swapped = (strokeDist(trajA[0], trajB[1]) + strokeDist(trajA[1], trajB[0])) / 2;
      if (swapped < bestDist) bestDist = swapped;
    }
    return Math.exp(-bestDist * 3.6);
  }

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

    const scale = NORM_INNER / maxDim;
    const drawW = rawW * scale;
    const drawH = rawH * scale;
    const offX = (NORM_SIZE - drawW) / 2;
    const offY = (NORM_SIZE - drawH) / 2;

    normCtx.clearRect(0, 0, NORM_SIZE, NORM_SIZE);
    normCtx.strokeStyle = "#000000";
    normCtx.lineWidth = 3.3;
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
        normCtx.lineTo(x0 + 1.0, y0 + 1.0);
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

    // 幾何構造特徴（i/j の上の点、l の縦棒など）
    const sMetrics = strokes.map(strokeMetrics);
    const geo = { hasTopDot: false, isVerticalBar: false, isWideWave: false };
    if (strokes.length === 1) {
      const m = sMetrics[0];
      if (m.straightness > 0.86 && aspect < 0.38) geo.isVerticalBar = true;
      if (aspect > 1.05 && m.pathLen > maxDim * 2.1) geo.isWideWave = true;
    } else if (strokes.length === 2) {
      const m0 = sMetrics[0];
      const m1 = sMetrics[1];
      const dot = m0.pathLen < m1.pathLen ? m0 : m1;
      const body = m0.pathLen < m1.pathLen ? m1 : m0;
      if (dot.pathLen < maxDim * 0.32 && dot.cy < body.minY + body.h * 0.12) {
        geo.hasTopDot = true;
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

  function encodeFontChar(ch) {
    tplCtx.clearRect(0, 0, 80, 80);
    tplCtx.fillStyle = "#000000";
    tplCtx.textAlign = "center";
    tplCtx.textBaseline = "middle";
    tplCtx.font = '600 54px "UD デジタル 教科書体 N-R", "Comic Sans MS", "Segoe UI", sans-serif';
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
      geo: {},
      traj: []
    };
  }

  const protoBank = new Map();
  const personalRaw = new Map();
  const personalEnc = new Map();

  function initPrototypes() {
    if (protoBank.size > 0) return;
    for (const ch of ALPHABET) {
      const list = [];
      const defs = PROTO_STROKES[ch] || [];
      for (const strokeGroup of defs) {
        const ptsGroup = strokeGroup.map(st => st.map(([x, y]) => ({ x, y })));
        const enc = encodeStrokes(ptsGroup);
        if (enc) list.push(enc);
      }
      const fontEnc = encodeFontChar(ch);
      if (fontEnc) list.push(fontEnc);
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
        if (ALPHABET.includes(ch) && Array.isArray(list)) {
          personalRaw.set(ch, list.slice(-MAX_PERSONAL));
          rebuildPersonalFor(ch);
        }
      });
    } catch (_) {}
  }

  function learnChar(ch, strokes) {
    const c = String(ch || "").toLowerCase();
    if (!ALPHABET.includes(c) || !Array.isArray(strokes) || strokes.length === 0) return 0;
    const packed = compressStrokes(strokes);
    const list = personalRaw.get(c) || [];
    list.push(packed);
    while (list.length > MAX_PERSONAL) list.shift();
    personalRaw.set(c, list);
    rebuildPersonalFor(c);
    savePersonal();
    return list.length;
  }

  function clearPersonalChar(ch) {
    const c = String(ch || "").toLowerCase();
    personalRaw.delete(c);
    personalEnc.delete(c);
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

  function getPersonalSamples(ch) {
    return (personalRaw.get(String(ch || "").toLowerCase()) || []).slice();
  }

  function getPersonalSummary() {
    const out = {};
    ALPHABET.forEach(ch => {
      out[ch] = (personalRaw.get(ch) || []).length;
    });
    return out;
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

  function personalPairScore(user, pRef) {
    const raster = pairScore(user, pRef);
    const trajSim = trajectorySimilarity(user.traj, pRef.traj);
    if (trajSim >= 0) return 0.56 * raster + 0.44 * trajSim;
    return raster * 0.92;
  }

  function recognizeLetter(strokes, topK = 4) {
    initPrototypes();
    const user = encodeStrokes(strokes);
    if (!user || user.activeIdx.length < 4) return [];

    const g = user.geo;
    const results = [];

    for (const ch of ALPHABET) {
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
        const bonus = bestPersonalRaw >= 0.72 ? 0.16 : 0.10;
        if (bestPersonalRaw + bonus > best) {
          best = bestPersonalRaw + bonus;
          learned = true;
          if (bestPersonalRaw >= 0.70) strongPersonal = true;
        }
      }

      // 明確な幾何特徴による高精度化
      if (g.hasTopDot) {
        if (ch === "i" || ch === "j") best += 0.24;
        else if (!strongPersonal) best -= 0.10;
      }
      if (g.isVerticalBar) {
        if (ch === "l") best += 0.22;
        else if (ch === "i") best += 0.08;
        else if (!strongPersonal) best -= 0.08;
      }
      if (g.isWideWave) {
        if (ch === "m" || ch === "w") best += 0.08;
      }

      results.push({ char: ch, score: best, learned });
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, topK);
  }

  // ===== 横長キャンバス用：連続筆記ストロークの1文字自動分割＆単語認識 =====
  function ccw(ax, ay, bx, by, cx, cy) {
    return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  }
  function segsIntersect(a1, a2, b1, b2) {
    return (
      ccw(a1.x, a1.y, b1.x, b1.y, b2.x, b2.y) !== ccw(a2.x, a2.y, b1.x, b1.y, b2.x, b2.y) &&
      ccw(a1.x, a1.y, a2.x, a2.y, b1.x, b1.y) !== ccw(a1.x, a1.y, a2.x, a2.y, b2.x, b2.y)
    );
  }
  function strokePairTouch(stA, stB, tol) {
    const stepA = Math.max(1, Math.floor(stA.length / 22));
    const stepB = Math.max(1, Math.floor(stB.length / 22));
    const ptsA = [];
    const ptsB = [];
    for (let i = 0; i < stA.length; i += stepA) ptsA.push(stA[i]);
    if (ptsA[ptsA.length - 1] !== stA[stA.length - 1]) ptsA.push(stA[stA.length - 1]);
    for (let i = 0; i < stB.length; i += stepB) ptsB.push(stB[i]);
    if (ptsB[ptsB.length - 1] !== stB[stB.length - 1]) ptsB.push(stB[stB.length - 1]);

    const tol2 = tol * tol;
    for (let i = 0; i < ptsA.length; i++) {
      for (let j = 0; j < ptsB.length; j++) {
        const dx = ptsA[i].x - ptsB[j].x;
        const dy = ptsA[i].y - ptsB[j].y;
        if (dx * dx + dy * dy <= tol2) return true;
      }
    }
    for (let i = 1; i < ptsA.length; i++) {
      for (let j = 1; j < ptsB.length; j++) {
        if (segsIntersect(ptsA[i - 1], ptsA[i], ptsB[j - 1], ptsB[j])) return true;
      }
    }
    return false;
  }

  function segmentWordStrokes(strokes) {
    if (!strokes || strokes.length === 0) return [];
    const items = [];
    strokes.forEach((st, idx) => {
      if (!st || st.length === 0) return;
      const m = strokeMetrics(st);
      items.push({
        idx,
        stroke: st,
        minX: m.minX,
        maxX: m.maxX,
        minY: m.minY,
        maxY: m.maxY,
        w: m.w,
        h: m.h,
        cx: m.cx,
        cy: m.cy,
        pathLen: m.pathLen
      });
    });
    if (items.length === 0) return [];

    // 代表的な文字高さ（ドットを除いた大きめストロークの70パーセンタイル）
    const heights = items.map(it => Math.max(it.h, it.w * 0.7)).sort((a, b) => a - b);
    const nonTiny = heights.filter(h => h >= 18);
    const refArr = nonTiny.length > 0 ? nonTiny : heights;
    const charH = Math.max(36, Math.min(180, refArr[Math.floor(refArr.length * 0.7)] || 72));

    // ドット（i/jの点）と横棒（t/fのクロスバー）を分類
    items.forEach(it => {
      it.isDot = Math.max(it.w, it.h) < charH * 0.27 && it.pathLen < charH * 0.56;
      it.isCrossbar = !it.isDot && it.w > it.h * 1.45 && it.h < charH * 0.34 && it.w < charH * 1.15;
    });

    const primary = items.filter(it => !it.isDot && !it.isCrossbar);
    const crossbars = items.filter(it => it.isCrossbar);
    const dots = items.filter(it => it.isDot);

    // Stage A: 主ストロークのクラスタリング（Union-Find）
    const parent = primary.map((_, i) => i);
    const find = x => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const unite = (a, b) => {
      const ra = find(a);
      const rb = find(b);
      if (ra !== rb) parent[rb] = ra;
    };

    for (let i = 0; i < primary.length; i++) {
      for (let j = i + 1; j < primary.length; j++) {
        const A = primary[i];
        const B = primary[j];
        const ovX = Math.min(A.maxX, B.maxX) - Math.max(A.minX, B.minX);
        const minW = Math.max(8, Math.min(A.w, B.w));
        const mergedW = Math.max(A.maxX, B.maxX) - Math.min(A.minX, B.minX);
        if (mergedW > charH * 1.18) continue;

        // 1) 横方向の重なりが大きい（x, 2画a/b/d/g/p/q/y/u 等）
        if (ovX / minW >= 0.44) {
          unite(i, j);
          continue;
        }
        // 2) 連続して書かれ、実際に交差・接触している2画文字（k, h, n, r, b, d, p, x 等）
        if (
          Math.abs(A.idx - B.idx) <= 2 &&
          mergedW <= charH * 0.96 &&
          ovX >= -charH * 0.08 &&
          (Math.min(A.w, B.w) < charH * 0.36 || ovX / minW >= 0.24) &&
          strokePairTouch(A.stroke, B.stroke, charH * 0.09)
        ) {
          unite(i, j);
        }
      }
    }

    const clusterMap = new Map();
    primary.forEach((it, i) => {
      const r = find(i);
      if (!clusterMap.has(r)) clusterMap.set(r, []);
      clusterMap.get(r).push(it);
    });
    const clusters = Array.from(clusterMap.values()).map(list => buildCluster(list));

    function buildCluster(list) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const it of list) {
        if (it.minX < minX) minX = it.minX;
        if (it.maxX > maxX) maxX = it.maxX;
        if (it.minY < minY) minY = it.minY;
        if (it.maxY > maxY) maxY = it.maxY;
      }
      return {
        items: list,
        minX,
        maxX,
        minY,
        maxY,
        w: maxX - minX,
        h: maxY - minY,
        cx: (minX + maxX) / 2,
        cy: (minY + maxY) / 2
      };
    }

    // Stage B1: 横棒（t / f）を最も適合する1つのクラスタへ結合
    crossbars.forEach(bar => {
      let bestIdx = -1;
      let bestScore = Infinity;
      clusters.forEach((cl, ci) => {
        const touches = cl.items.some(it => strokePairTouch(bar.stroke, it.stroke, charH * 0.14));
        const dx = Math.abs(bar.cx - cl.cx);
        const insideX = bar.cx >= cl.minX - charH * 0.28 && bar.cx <= cl.maxX + charH * 0.28;
        const yNear = bar.cy >= cl.minY - charH * 0.12 && bar.cy <= cl.maxY + charH * 0.1;
        if (!touches && !(insideX && yNear && dx <= charH * 0.48)) return;
        const tallBonus = cl.h >= charH * 0.52 ? -30 : 0;
        const touchBonus = touches ? -50 : 0;
        const sc = dx + tallBonus + touchBonus;
        if (sc < bestScore) {
          bestScore = sc;
          bestIdx = ci;
        }
      });
      if (bestIdx >= 0) {
        clusters[bestIdx] = buildCluster(clusters[bestIdx].items.concat([bar]));
      } else {
        clusters.push(buildCluster([bar]));
      }
    });

    // Stage B2: ドット（i / j）を真下付近の最も適合する縦軸クラスタへ結合
    dots.forEach(dot => {
      let bestIdx = -1;
      let bestScore = Infinity;
      clusters.forEach((cl, ci) => {
        const dx = Math.abs(dot.cx - cl.cx);
        const above = dot.cy <= cl.minY + cl.h * 0.28;
        const gapY = cl.minY - dot.cy;
        if (!above || dx > charH * 0.56 || gapY > charH * 0.85) return;
        const narrowBonus = cl.w < charH * 0.5 ? -28 : 10;
        const sc = dx + Math.max(0, gapY) * 0.35 + narrowBonus;
        if (sc < bestScore) {
          bestScore = sc;
          bestIdx = ci;
        }
      });
      if (bestIdx >= 0) {
        clusters[bestIdx] = buildCluster(clusters[bestIdx].items.concat([dot]));
      } else {
        clusters.push(buildCluster([dot]));
      }
    });

    // Stage C: 左から右へ並べ替え
    clusters.sort((a, b) => (a.minX + a.w * 0.35) - (b.minX + b.w * 0.35));

    return clusters.map(cl => {
      const sortedItems = cl.items.slice().sort((a, b) => a.idx - b.idx);
      return {
        strokes: sortedItems.map(it => it.stroke),
        strokeIndices: sortedItems.map(it => it.idx),
        bbox: { minX: cl.minX, maxX: cl.maxX, minY: cl.minY, maxY: cl.maxY, w: cl.w, h: cl.h, cx: cl.cx, cy: cl.cy }
      };
    });
  }

  function recognizeWord(strokes, topK = 4) {
    initPrototypes();
    const groups = segmentWordStrokes(strokes);
    return groups.map(g => {
      const candidates = recognizeLetter(g.strokes, topK);
      return {
        strokes: g.strokes,
        strokeIndices: g.strokeIndices,
        bbox: g.bbox,
        candidates,
        char: candidates[0] ? candidates[0].char : ""
      };
    });
  }

  window.EnglishHandwriting = {
    ALPHABET,
    initPrototypes,
    recognizeLetter,
    segmentWordStrokes,
    recognizeWord,
    learnChar,
    clearPersonalChar,
    clearPersonal,
    getLearnedCount,
    getPersonalSamples,
    getPersonalSummary
  };
})();
