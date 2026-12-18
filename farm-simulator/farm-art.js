/**
 * 週間ファーム！作物別・ランク別（枯死〜最上級SS）デフォルメSVGイラスト生成モジュール
 * - 8作物 × 9結末（枯死3種・C・B・A・S2種・SS）すべてを統一デザインの可愛いデフォルメイラストで描画
 * - SVGのdefs IDは呼び出しごとに一意化し、図鑑一覧で複数同時表示しても崩れないようにする
 */
(function () {
  let svgSeq = 0;

  window.FARM_RANK_META = {
    legend_giant:     { tier: 6, shortLabel: "SS 最上級",   chip: "SS",   color: "#b45309", bg: "#fef3c7", border: "#f59e0b", isDead: false },
    abundant_feast:   { tier: 5, shortLabel: "S 大豊作",    chip: "S豊",  color: "#be123c", bg: "#ffe4e6", border: "#fb7185", isDead: false },
    sweet_gourmet:    { tier: 5, shortLabel: "S 極甘",      chip: "S甘",  color: "#9a3412", bg: "#ffedd5", border: "#fb923c", isDead: false },
    standard_harvest: { tier: 4, shortLabel: "A 良質",      chip: "A",    color: "#15803d", bg: "#dcfce7", border: "#4ade80", isDead: false },
    tsuruboke:        { tier: 3, shortLabel: "B つるぼけ",  chip: "B",    color: "#4d7c0f", bg: "#ecfccb", border: "#a3e635", isDead: false },
    disease_spot:     { tier: 2, shortLabel: "C 病害キズ",  chip: "C",    color: "#b45309", bg: "#fef9c3", border: "#facc15", isDead: false },
    root_rot:         { tier: 1, shortLabel: "枯死(根腐)",  chip: "腐",   color: "#1e3a8a", bg: "#dbeafe", border: "#93c5fd", isDead: true },
    ferti_burn:       { tier: 1, shortLabel: "枯死(肥焼)",  chip: "焼",   color: "#991b1b", bg: "#fee2e2", border: "#fca5a5", isDead: true },
    ph_dry_death:     { tier: 1, shortLabel: "枯死(乾燥)",  chip: "枯",   color: "#57534e", bg: "#f5f5f4", border: "#a8a29e", isDead: true }
  };

  function getFaceSvg(mood, cx, cy, scale) {
    const s = scale || 1;
    const tx = `translate(${cx}, ${cy}) scale(${s})`;
    if (mood === "ss") {
      // 最上級：キラキラ満面の笑顔
      return `<g transform="${tx}">
        <ellipse cx="-14" cy="4" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.85"/>
        <ellipse cx="14" cy="4" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.85"/>
        <path d="M-13 -3 Q-9 -9 -5 -3" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M5 -3 Q9 -9 13 -3" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M-7 3 Q0 12 7 3 Z" fill="#ef4444" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      </g>`;
    }
    if (mood === "sweet") {
      // 極甘：うっとり笑顔＋ほっぺ
      return `<g transform="${tx}">
        <ellipse cx="-14" cy="4" rx="5" ry="3" fill="#f9a8d4" opacity="0.9"/>
        <ellipse cx="14" cy="4" rx="5" ry="3" fill="#f9a8d4" opacity="0.9"/>
        <path d="M-12 -3 Q-8 -7 -4 -3" stroke="#1e293b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M4 -3 Q8 -7 12 -3" stroke="#1e293b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M-5 3 Q0 8 5 3" stroke="#1e293b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M1 5 Q4 10 6 5" fill="#fb7185" stroke="#1e293b" stroke-width="1.4"/>
      </g>`;
    }
    if (mood === "happy") {
      // 豊作・標準A：ぱっちり黒目＋にっこり
      return `<g transform="${tx}">
        <ellipse cx="-13" cy="4" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.7"/>
        <ellipse cx="13" cy="4" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.7"/>
        <circle cx="-8.5" cy="-3" r="3.4" fill="#1e293b"/>
        <circle cx="8.5" cy="-3" r="3.4" fill="#1e293b"/>
        <circle cx="-9.7" cy="-4.3" r="1.2" fill="#ffffff"/>
        <circle cx="7.3" cy="-4.3" r="1.2" fill="#ffffff"/>
        <path d="M-5 3 Q0 8 5 3" stroke="#1e293b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>`;
    }
    if (mood === "tsuruboke") {
      // Bつるぼけ：困り眉の苦笑い
      return `<g transform="${tx}">
        <path d="M-12 -8 L-5 -6 M12 -8 L5 -6" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="-8" cy="-2" r="2.7" fill="#1e293b"/>
        <circle cx="8" cy="-2" r="2.7" fill="#1e293b"/>
        <path d="M-5 5 Q0 2 5 5" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>`;
    }
    if (mood === "sick") {
      // C病気：＞＜顔
      return `<g transform="${tx}">
        <path d="M-12 -6 L-6 -2 L-12 2" stroke="#1e293b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 -6 L6 -2 L12 2" stroke="#1e293b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-5 6 Q0 2 5 6" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>`;
    }
    // dead（枯死）：×目＋しょんぼり
    return `<g transform="${tx}">
      <path d="M-11 -6 L-5 0 M-5 -6 L-11 0" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M5 -6 L11 0 M11 -6 L5 0" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-5 7 Q0 3 5 7" stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function getCrownSvg(cx, cy, scale) {
    const s = scale || 1;
    return `<g transform="translate(${cx}, ${cy}) scale(${s})">
      <path d="M-18 8 L-21 -10 L-9 -1 L0 -15 L9 -1 L21 -10 L18 8 Z" fill="#facc15" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="-18" y="8" width="36" height="5" rx="2" fill="#eab308" stroke="#b45309" stroke-width="1.8"/>
      <circle cx="-11" cy="2" r="2.5" fill="#ef4444"/>
      <circle cx="0" cy="-1" r="3" fill="#38bdf8"/>
      <circle cx="11" cy="2" r="2.5" fill="#22c55e"/>
    </g>`;
  }

  function getBandaidSvg(cx, cy, rot) {
    return `<g transform="translate(${cx}, ${cy}) rotate(${rot || -20})">
      <rect x="-11" y="-4.5" width="22" height="9" rx="4" fill="#fed7aa" stroke="#c2410c" stroke-width="1.3"/>
      <rect x="-4" y="-4.5" width="8" height="9" fill="#fff7ed" stroke="#fdba74" stroke-width="0.9"/>
      <circle cx="-7.5" cy="0" r="0.9" fill="#c2410c"/>
      <circle cx="7.5" cy="0" r="0.9" fill="#c2410c"/>
    </g>`;
  }

  function getHoneyDropSvg(cx, cy) {
    return `<g transform="translate(${cx}, ${cy})">
      <path d="M0 -11 C6 -3 8 2 8 6 A8 8 0 1 1 -8 6 C-8 2 -6 -3 0 -11 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      <ellipse cx="-2.5" cy="4" rx="2" ry="3.5" fill="#fef3c7" opacity="0.8"/>
    </g>`;
  }

  // 単体作物イラスト描画（座標中心 (0, 0), 基準半径 約42px）
  function drawCropBody(cropId, mood, tierState, uid) {
    // tierState: "ss" | "abundant" | "sweet" | "normal" | "tsuruboke" | "sick" | "rot" | "burn" | "dry"
    const isDead = tierState === "rot" || tierState === "burn" || tierState === "dry";
    const isSick = tierState === "sick";
    const faceScale = isDead ? 0.8 : 1;

    // 枯死時のくすんだ色調調整
    function tone(normalCol, sickCol, rotCol, burnCol, dryCol) {
      if (tierState === "rot") return rotCol || "#64748b";
      if (tierState === "burn") return burnCol || "#78350f";
      if (tierState === "dry") return dryCol || "#a8a29e";
      if (isSick) return sickCol || normalCol;
      return normalCol;
    }

    if (cropId === "tomato") {
      const bodyCol = tone("#ef4444", "#dc2626", "#7c2d12", "#991b1b", "#b45309");
      const strokeCol = tone("#991b1b", "#7f1d1d", "#451a03", "#450a0a", "#78350f");
      const calyxCol = tone("#16a34a", "#65a30d", "#3f3f46", "#713f12", "#a16207");
      const squash = isDead ? "scale(0.95, 0.72) translate(0, 14)" : "";
      return `<g transform="${squash}">
        <ellipse cx="0" cy="4" rx="40" ry="36" fill="${bodyCol}" stroke="${strokeCol}" stroke-width="2.8"/>
        <ellipse cx="-14" cy="-10" rx="9" ry="5.5" transform="rotate(-25 -14 -10)" fill="#ffffff" opacity="${isDead ? 0.15 : 0.45}"/>
        <path d="M0 -34 L-8 -21 L-22 -24 L-11 -14 L-15 -3 L0 -12 L15 -3 L11 -14 L22 -24 L8 -21 Z" fill="${calyxCol}" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M0 -34 Q3 -45 8 -46" stroke="${calyxCol}" stroke-width="4" fill="none" stroke-linecap="round"/>
        ${isSick ? getBandaidSvg(18, -6, 22) : ""}
        ${getFaceSvg(mood, 0, 9, faceScale)}
      </g>`;
    }

    if (cropId === "strawberry") {
      const bodyCol = tone("#f43f5e", "#e11d48", "#881337", "#7f1d1d", "#9f1239");
      const strokeCol = tone("#9f1239", "#881337", "#4c0519", "#450a0a", "#78350f");
      const leafCol = tone("#22c55e", "#84cc16", "#4b5563", "#854d0e", "#a16207");
      const squash = isDead ? "scale(0.92, 0.75) translate(0, 14)" : "";
      return `<g transform="${squash}">
        <path d="M0 -28 C28 -28 40 -6 32 16 C24 36 8 44 0 44 C-8 44 -24 36 -32 16 C-40 -6 -28 -28 0 -28 Z" fill="${bodyCol}" stroke="${strokeCol}" stroke-width="2.8"/>
        <circle cx="-18" cy="-8" r="1.7" fill="#fef08a" opacity="0.85"/><circle cx="18" cy="-8" r="1.7" fill="#fef08a" opacity="0.85"/>
        <circle cx="-22" cy="12" r="1.7" fill="#fef08a" opacity="0.85"/><circle cx="22" cy="12" r="1.7" fill="#fef08a" opacity="0.85"/>
        <circle cx="-11" cy="27" r="1.7" fill="#fef08a" opacity="0.85"/><circle cx="11" cy="27" r="1.7" fill="#fef08a" opacity="0.85"/>
        <ellipse cx="-16" cy="-14" rx="7" ry="4" transform="rotate(-25 -16 -14)" fill="#ffffff" opacity="${isDead ? 0.15 : 0.4}"/>
        <path d="M-24 -25 Q-10 -34 0 -24 Q10 -34 24 -25 Q12 -18 0 -22 Q-12 -18 -24 -25 Z" fill="${leafCol}" stroke="#14532d" stroke-width="1.6"/>
        <path d="M0 -27 L0 -38" stroke="${leafCol}" stroke-width="4" stroke-linecap="round"/>
        ${isSick ? getBandaidSvg(16, 18, -18) : ""}
        ${getFaceSvg(mood, 0, 5, faceScale)}
      </g>`;
    }

    if (cropId === "potato") {
      const bodyCol = tone("#eab308", "#ca8a04", "#57534e", "#78350f", "#a8a29e");
      const strokeCol = tone("#854d0e", "#713f12", "#292524", "#451a03", "#57534e");
      const squash = isDead ? "scale(0.96, 0.74) translate(0, 14)" : "";
      const scabSpots = isSick ? `
        <circle cx="-20" cy="-12" r="6" fill="#78350f" opacity="0.72"/>
        <circle cx="18" cy="15" r="7" fill="#78350f" opacity="0.72"/>
        <circle cx="20" cy="-15" r="4.5" fill="#92400e" opacity="0.72"/>
        ${getBandaidSvg(-18, 16, 15)}
      ` : "";
      return `<g transform="${squash}">
        <path d="M-36 -4 C-38 -24 -16 -34 4 -32 C26 -30 40 -16 38 4 C36 26 18 34 -4 32 C-26 30 -34 16 -36 -4 Z" fill="${bodyCol}" stroke="${strokeCol}" stroke-width="2.8"/>
        <ellipse cx="-14" cy="-16" rx="8" ry="4" transform="rotate(-15 -14 -16)" fill="#fef9c3" opacity="${isDead ? 0.12 : 0.45}"/>
        <circle cx="20" cy="-14" r="2" fill="${strokeCol}" opacity="0.5"/>
        <circle cx="-22" cy="10" r="2" fill="${strokeCol}" opacity="0.5"/>
        ${scabSpots}
        ${getFaceSvg(mood, 0, 2, faceScale)}
      </g>`;
    }

    if (cropId === "spinach") {
      const leafMain = tone("#16a34a", "#65a30d", "#3f4a3c", "#78350f", "#a16207");
      const leafSub = tone("#22c55e", "#84cc16", "#52525b", "#92400e", "#ca8a04");
      const rootCol = tone("#e11d48", "#be123c", "#4c0519", "#7f1d1d", "#78350f");
      const wilt = isDead ? "scale(0.95, 0.65) translate(0, 20)" : "";
      return `<g transform="${wilt}">
        <path d="M-8 38 L0 45 L8 38 L5 26 L-5 26 Z" fill="${rootCol}" stroke="#881337" stroke-width="1.6"/>
        <path d="M-4 28 Q-38 8 -34 -18 Q-26 -36 -8 -16 Q-2 0 -2 28 Z" fill="${leafMain}" stroke="#14532d" stroke-width="2"/>
        <path d="M4 28 Q38 8 34 -18 Q26 -36 8 -16 Q2 0 2 28 Z" fill="${leafMain}" stroke="#14532d" stroke-width="2"/>
        <path d="M0 30 Q-22 -4 -14 -34 Q0 -44 14 -34 Q22 -4 0 30 Z" fill="${leafSub}" stroke="#14532d" stroke-width="2.2"/>
        <line x1="0" y1="26" x2="0" y2="-28" stroke="#bbf7d0" stroke-width="1.8" opacity="0.65"/>
        ${isSick ? getBandaidSvg(12, -16, 25) : ""}
        ${getFaceSvg(mood, 0, -4, 0.88)}
      </g>`;
    }

    if (cropId === "watermelon") {
      const bodyCol = tone("#16a34a", "#65a30d", "#374151", "#713f12", "#854d0e");
      const stripeCol = tone("#052e16", "#365314", "#111827", "#422006", "#451a03");
      const squash = isDead ? "scale(0.96, 0.72) translate(0, 14)" : "";
      return `<g transform="${squash}">
        <path d="M0 -37 Q2 -48 12 -46 Q18 -44 15 -38" stroke="#15803d" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <circle cx="0" cy="2" r="39" fill="${bodyCol}" stroke="${stripeCol}" stroke-width="2.8"/>
        <path d="M-24 -27 Q-16 0 -24 30" stroke="${stripeCol}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M24 -27 Q16 0 24 30" stroke="${stripeCol}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M-8 -36 Q-4 -20 -8 -12 M8 -36 Q4 -20 8 -12" stroke="${stripeCol}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-14" cy="-14" rx="8" ry="4.5" transform="rotate(-28 -14 -14)" fill="#ffffff" opacity="${isDead ? 0.12 : 0.35}"/>
        ${isSick ? getBandaidSvg(18, -14, 24) : ""}
        ${getFaceSvg(mood, 0, 5, faceScale)}
      </g>`;
    }

    if (cropId === "blueberry") {
      const berryCol = tone("#4f46e5", "#6366f1", "#334155", "#4338ca", "#52525b");
      const berryDark = tone("#312e81", "#3730a3", "#1e293b", "#1e1b4b", "#27272a");
      const squash = isDead ? "scale(0.94, 0.72) translate(0, 14)" : "";
      return `<g transform="${squash}">
        <circle cx="-22" cy="-6" r="17" fill="${berryDark}" stroke="#1e1b4b" stroke-width="2"/>
        <circle cx="22" cy="-6" r="17" fill="${berryDark}" stroke="#1e1b4b" stroke-width="2"/>
        <circle cx="0" cy="4" r="29" fill="${berryCol}" stroke="#1e1b4b" stroke-width="2.6"/>
        <path d="M-11 -24 L-6 -31 L0 -25 L6 -31 L11 -24 Z" fill="#6366f1" stroke="#1e1b4b" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="-11" cy="-9" rx="6.5" ry="3.8" transform="rotate(-25 -11 -9)" fill="#e0e7ff" opacity="${isDead ? 0.15 : 0.5}"/>
        ${isSick ? getBandaidSvg(16, -8, 18) : ""}
        ${getFaceSvg(mood, 0, 7, 0.88)}
      </g>`;
    }

    if (cropId === "melon") {
      const bodyCol = tone("#bef264", "#a3e635", "#6b7280", "#a16207", "#a8a29e");
      const netCol = tone("#f7fee7", "#ecfccb", "#9ca3af", "#fde68a", "#d6d3d1");
      const strokeCol = tone("#4d7c0f", "#3f6212", "#374151", "#713f12", "#57534e");
      const squash = isDead ? "scale(0.95, 0.73) translate(0, 14)" : "";
      return `<g transform="${squash}">
        <path d="M0 -36 L0 -46 M-13 -46 L13 -46" stroke="#3f6212" stroke-width="4" stroke-linecap="round"/>
        <circle cx="0" cy="2" r="39" fill="${bodyCol}" stroke="${strokeCol}" stroke-width="2.8"/>
        <path d="M-34 -12 Q0 -26 34 -12 M-37 8 Q0 -6 37 8 M-30 24 Q0 12 30 24" stroke="${netCol}" stroke-width="2" fill="none" opacity="${isSick ? 0.45 : 0.92}"/>
        <path d="M-18 -32 Q-10 2 -18 35 M0 -36 L0 39 M18 -32 Q10 2 18 35" stroke="${netCol}" stroke-width="2" fill="none" opacity="${isSick ? 0.45 : 0.92}"/>
        <ellipse cx="-14" cy="-14" rx="8" ry="4.5" transform="rotate(-25 -14 -14)" fill="#ffffff" opacity="${isDead ? 0.15 : 0.45}"/>
        ${isSick ? `<path d="M12 -22 L20 -12 L14 -5" stroke="#713f12" stroke-width="2.5" fill="none"/>` + getBandaidSvg(18, -12, 22) : ""}
        ${getFaceSvg(mood, 0, 5, faceScale)}
      </g>`;
    }

    // grape（大粒ぶどう）
    const gCol = tone("#9333ea", "#a855f7", "#475569", "#7c2d12", "#78716c");
    const gStroke = tone("#581c87", "#6b21a8", "#1e293b", "#451a03", "#44403c");
    const wiltGrape = isDead ? "scale(0.92, 0.78) translate(0, 10)" : "";
    return `<g transform="${wiltGrape}">
      <path d="M0 -34 L0 -46 M-10 -42 Q0 -48 12 -42" stroke="#65a30d" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <path d="M-2 -38 Q-20 -44 -24 -32 Q-12 -28 -2 -34 Z" fill="${tone("#22c55e", "#84cc16", "#52525b", "#854d0e", "#a16207")}" stroke="#14532d" stroke-width="1.4"/>
      <circle cx="-21" cy="-16" r="12" fill="${gCol}" stroke="${gStroke}" stroke-width="1.8"/>
      <circle cx="0" cy="-18" r="12.5" fill="${gCol}" stroke="${gStroke}" stroke-width="1.8"/>
      <circle cx="21" cy="-16" r="12" fill="${gCol}" stroke="${gStroke}" stroke-width="1.8"/>
      <circle cx="-13" cy="2" r="12.5" fill="${gCol}" stroke="${gStroke}" stroke-width="1.8"/>
      <circle cx="13" cy="2" r="12.5" fill="${gCol}" stroke="${gStroke}" stroke-width="1.8"/>
      <circle cx="0" cy="19" r="12.5" fill="${gCol}" stroke="${gStroke}" stroke-width="1.8"/>
      <circle cx="0" cy="2" r="15" fill="${gCol}" stroke="${gStroke}" stroke-width="2"/>
      <ellipse cx="-6" cy="-5" rx="4.5" ry="2.6" transform="rotate(-25 -6 -5)" fill="#f3e8ff" opacity="${isDead ? 0.15 : 0.6}"/>
      ${isSick ? getBandaidSvg(16, -14, 18) : ""}
      ${getFaceSvg(mood, 0, 5, 0.78)}
    </g>`;
  }

  /**
   * 作物IDと結末IDを受け取り、デフォルメされたSVG文字列を返す
   */
  window.buildCropRankSvg = function (cropId, endingId, options = {}) {
    const uid = ++svgSeq;
    const widthAttr = options.size ? `width="${options.size}" height="${options.size}"` : "";
    const meta = window.FARM_RANK_META[endingId] || window.FARM_RANK_META.standard_harvest;

    let bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="45%" r="60%"><stop offset="0%" stop-color="#f0fdf4"/><stop offset="100%" stop-color="#bbf7d0"/></radialGradient>`;
    let decorBack = "";
    let decorFront = "";
    let mainGroup = "";

    if (endingId === "legend_giant") {
      // SS 最上級：金虹オーラ・王冠・大サイズ・キラキラ
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="65%" stop-color="#fde047"/><stop offset="100%" stop-color="#f59e0b"/></radialGradient>`;
      decorBack = `
        <g opacity="0.5">
          <polygon points="90,90 25,10 55,10" fill="#ffffff"/>
          <polygon points="90,90 125,10 155,10" fill="#ffffff"/>
          <polygon points="90,90 172,58 172,88" fill="#ffffff"/>
          <polygon points="90,90 8,58 8,88" fill="#ffffff"/>
        </g>
        <ellipse cx="90" cy="146" rx="58" ry="12" fill="#d97706" opacity="0.28"/>
      `;
      mainGroup = `
        <g transform="translate(90, 102) scale(1.16)">
          ${drawCropBody(cropId, "ss", "ss", uid)}
        </g>
        ${getCrownSvg(90, 35, 1.05)}
      `;
      decorFront = `
        <text x="20" y="42" font-size="18">✨</text>
        <text x="142" y="44" font-size="18">✨</text>
        <text x="18" y="142" font-size="15">⭐</text>
        <text x="145" y="140" font-size="15">⭐</text>
      `;
    } else if (endingId === "abundant_feast") {
      // S 大豊作：3つ仲良く山盛り＋花びら
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient>`;
      decorBack = `<ellipse cx="90" cy="145" rx="64" ry="14" fill="#fb7185" opacity="0.26"/>`;
      mainGroup = `
        <g transform="translate(46, 108) scale(0.62) rotate(-10)">
          ${drawCropBody(cropId, "happy", "abundant", uid)}
        </g>
        <g transform="translate(134, 108) scale(0.62) rotate(10)">
          ${drawCropBody(cropId, "happy", "abundant", uid)}
        </g>
        <g transform="translate(90, 96) scale(0.95)">
          ${drawCropBody(cropId, "ss", "abundant", uid)}
        </g>
      `;
      decorFront = `
        <text x="18" y="38" font-size="16">🎉</text>
        <text x="144" y="38" font-size="16">🎵</text>
      `;
    } else if (endingId === "sweet_gourmet") {
      // S 極甘グルメ：ツヤツヤ蜜しずく＋ハート
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#fff7ed"/><stop offset="100%" stop-color="#fed7aa"/></radialGradient>`;
      decorBack = `<ellipse cx="90" cy="145" rx="54" ry="11" fill="#ea580c" opacity="0.22"/>`;
      mainGroup = `
        <g transform="translate(90, 98) scale(1.06)">
          ${drawCropBody(cropId, "sweet", "sweet", uid)}
        </g>
        ${getHoneyDropSvg(138, 52)}
        ${getHoneyDropSvg(42, 62)}
      `;
      decorFront = `<text x="136" y="138" font-size="16">💖</text><text x="22" y="36" font-size="15">✨</text>`;
    } else if (endingId === "standard_harvest") {
      // A 良質：元気な定番デフォルメ＋カゴ風台座
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#f0fdf4"/><stop offset="100%" stop-color="#bbf7d0"/></radialGradient>`;
      decorBack = `
        <ellipse cx="90" cy="144" rx="52" ry="12" fill="#d97706" opacity="0.22"/>
        <path d="M40 132 L140 132 L130 152 L50 152 Z" fill="#d97706" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
      `;
      mainGroup = `
        <g transform="translate(90, 94) scale(0.98)">
          ${drawCropBody(cropId, "happy", "normal", uid)}
        </g>
      `;
    } else if (endingId === "tsuruboke") {
      // B つるぼけ：大きな葉っぱジャングルの中に実がちょこんと小さい！
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#f7fee7"/><stop offset="100%" stop-color="#d9f99d"/></radialGradient>`;
      decorBack = `
        <g>
          <path d="M90 148 Q50 100 35 45" stroke="#15803d" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path d="M90 148 Q125 95 148 40" stroke="#15803d" stroke-width="6" fill="none" stroke-linecap="round"/>
          <ellipse cx="45" cy="60" rx="28" ry="15" transform="rotate(-30 45 60)" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
          <ellipse cx="136" cy="58" rx="28" ry="15" transform="rotate(28 136 58)" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
          <ellipse cx="88" cy="40" rx="30" ry="16" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
          <ellipse cx="52" cy="110" rx="24" ry="12" transform="rotate(-15 52 110)" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
          <ellipse cx="128" cy="112" rx="24" ry="12" transform="rotate(15 128 112)" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
        </g>
      `;
      mainGroup = `
        <g transform="translate(90, 120) scale(0.55)">
          ${drawCropBody(cropId, "tsuruboke", "tsuruboke", uid)}
        </g>
      `;
      decorFront = `<text x="136" y="34" font-size="16">🌿</text><text x="20" y="34" font-size="14">💦</text>`;
    } else if (endingId === "disease_spot") {
      // C 病気・キズ：ばんそうこう・汗・不揃い
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#fefce8"/><stop offset="100%" stop-color="#fef08a"/></radialGradient>`;
      decorBack = `<ellipse cx="90" cy="144" rx="48" ry="10" fill="#ca8a04" opacity="0.22"/>`;
      mainGroup = `
        <g transform="translate(90, 98) scale(0.92) rotate(-5)">
          ${drawCropBody(cropId, "sick", "sick", uid)}
        </g>
      `;
      decorFront = `<text x="138" y="45" font-size="17">💦</text><text x="20" y="45" font-size="15">🩹</text>`;
    } else if (endingId === "root_rot") {
      // 枯死：根腐れ（水たまり＋泥＋しおれ）
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#eff6ff"/><stop offset="100%" stop-color="#bfdbfe"/></radialGradient>`;
      decorBack = `
        <ellipse cx="90" cy="144" rx="68" ry="16" fill="#60a5fa" opacity="0.65" stroke="#2563eb" stroke-width="1.5"/>
        <ellipse cx="90" cy="142" rx="46" ry="9" fill="#475569" opacity="0.55"/>
      `;
      mainGroup = `
        <g transform="translate(90, 108) scale(0.86) rotate(8)">
          ${drawCropBody(cropId, "dead", "rot", uid)}
        </g>
      `;
      decorFront = `<text x="140" y="46" font-size="17">💧</text><text x="20" y="46" font-size="15">💀${""}</text>`;
    } else if (endingId === "ferti_burn") {
      // 枯死：肥料焼け（白い塩類＋焦げ）
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#fef2f2"/><stop offset="100%" stop-color="#fecaca"/></radialGradient>`;
      decorBack = `
        <ellipse cx="90" cy="144" rx="64" ry="14" fill="#78350f" opacity="0.72"/>
        <circle cx="52" cy="144" r="3" fill="#ffffff"/><circle cx="72" cy="148" r="2.5" fill="#ffffff"/>
        <circle cx="110" cy="143" r="3.2" fill="#ffffff"/><circle cx="128" cy="147" r="2.5" fill="#ffffff"/>
      `;
      mainGroup = `
        <g transform="translate(90, 106) scale(0.86) rotate(-7)">
          ${drawCropBody(cropId, "dead", "burn", uid)}
        </g>
      `;
      decorFront = `<text x="138" y="45" font-size="17">🔥</text><text x="20" y="46" font-size="15">⚡</text>`;
    } else {
      // 枯死：ph_dry_death（ひび割れ乾いた土＋枯れ）
      bgGrad = `<radialGradient id="bg_${uid}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="#f5f5f4"/><stop offset="100%" stop-color="#d6d3d1"/></radialGradient>`;
      decorBack = `
        <ellipse cx="90" cy="144" rx="64" ry="14" fill="#a8a29e"/>
        <path d="M52 142 L68 146 L62 152 M116 140 L108 148 L124 150" stroke="#57534e" stroke-width="1.8" fill="none"/>
      `;
      mainGroup = `
        <g transform="translate(90, 108) scale(0.85) rotate(10)">
          ${drawCropBody(cropId, "dead", "dry", uid)}
        </g>
      `;
      decorFront = `<text x="138" y="46" font-size="17">🥀</text><text x="20" y="46" font-size="15">🏜️</text>`;
    }

    return `
      <svg viewBox="0 0 180 180" ${widthAttr} role="img" aria-label="${cropId} (${meta.shortLabel})">
        <defs>${bgGrad}</defs>
        <rect x="4" y="4" width="172" height="172" rx="26" fill="url(#bg_${uid})" stroke="${meta.border}" stroke-width="3"/>
        ${decorBack}
        ${mainGroup}
        ${decorFront}
      </svg>
    `;
  };
})();
