/**
 * 麻雀牌データ定義 ＆ リアルSVG牌レンダラー
 * - 34種×4枚＝全136枚（赤ドラ：5m, 5p, 5s 各1枚）
 * - 萬子・筒子・索子・字牌を和風リアルデザインでSVG描画
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  // 牌種ID 0..33
  // 0..8: 1m..9m (萬子)
  // 9..17: 1p..9p (筒子)
  // 18..26: 1s..9s (索子)
  // 27:東, 28:南, 29:西, 30:北, 31:白, 32:發, 33:中
  const KANJI_NUMS = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];
  const HONOR_NAMES = ["東", "南", "西", "北", "白", "發", "中"];
  const HONOR_READINGS = ["トン", "ナン", "シャー", "ペー", "ハク", "ハツ", "チュン"];
  const SUIT_LABELS = ["萬", "筒", "索"];

  MJ.tileName = function (type, isRed) {
    const prefix = isRed ? "赤" : "";
    if (type < 9) return prefix + (type + 1) + "萬";
    if (type < 18) return prefix + (type - 8) + "筒";
    if (type < 27) return prefix + (type - 17) + "索";
    return HONOR_NAMES[type - 27] || "?";
  };

  MJ.tileShort = function (type, isRed) {
    if (type < 9) return (isRed ? "0" : String(type + 1)) + "m";
    if (type < 18) return (isRed ? "0" : String(type - 8)) + "p";
    if (type < 27) return (isRed ? "0" : String(type - 17)) + "s";
    return HONOR_NAMES[type - 27] || "?";
  };

  MJ.tileSuit = function (type) {
    if (type < 9) return 0; // m
    if (type < 18) return 1; // p
    if (type < 27) return 2; // s
    return 3; // z
  };

  MJ.tileNumber = function (type) {
    if (type >= 27) return 0;
    return (type % 9) + 1;
  };

  MJ.isTerminal = function (type) {
    if (type >= 27) return false;
    const n = (type % 9) + 1;
    return n === 1 || n === 9;
  };

  MJ.isHonor = function (type) {
    return type >= 27;
  };

  MJ.isYaochu = function (type) {
    return type >= 27 || type % 9 === 0 || type % 9 === 8;
  };

  MJ.isSimple = function (type) {
    return !MJ.isYaochu(type);
  };

  MJ.nextDoraType = function (indicatorType) {
    if (indicatorType < 9) return (indicatorType + 1) % 9;
    if (indicatorType < 18) return 9 + ((indicatorType - 9 + 1) % 9);
    if (indicatorType < 27) return 18 + ((indicatorType - 18 + 1) % 9);
    if (indicatorType <= 30) return 27 + ((indicatorType - 27 + 1) % 4);
    return 31 + ((indicatorType - 31 + 1) % 3);
  };

  // 全136枚の完全公正な山を生成（Fisher-Yates シャッフル）
  MJ.createDeck = function () {
    const deck = [];
    let uid = 0;
    for (let type = 0; type < 34; type++) {
      for (let copy = 0; copy < 4; copy++) {
        const isRed = copy === 0 && (type === 4 || type === 13 || type === 22);
        deck.push({ id: uid++, type, isRed });
      }
    }
    return deck;
  };

  MJ.shuffleFair = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      let j;
      if (window.crypto && window.crypto.getRandomValues) {
        const buf = new Uint32Array(1);
        window.crypto.getRandomValues(buf);
        j = buf[0] % (i + 1);
      } else {
        j = Math.floor(Math.random() * (i + 1));
      }
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  };

  MJ.sortHand = function (hand) {
    return hand.slice().sort(function (a, b) {
      if (a.type !== b.type) return a.type - b.type;
      if (a.isRed !== b.isRed) return a.isRed ? -1 : 1;
      return a.id - b.id;
    });
  };

  // ---------------- リアルSVG牌アート ----------------
  const svgCache = new Map();

  function pinCircle(cx, cy, r, mainColor, innerColor) {
    return (
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${mainColor}" stroke="#0f172a" stroke-width="0.9"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${(r * 0.68).toFixed(1)}" fill="none" stroke="#fffdf7" stroke-width="1.35" stroke-dasharray="2.4 1.6"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="${innerColor || "#fffdf7"}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${(r * 0.19).toFixed(1)}" fill="${mainColor}"/>`
    );
  }

  function renderPinzu(num, isRed) {
    const B = isRed ? "#c81e1e" : "#153b7e";
    const R = "#c81e1e";
    const G = isRed ? "#c81e1e" : "#146c43";
    if (num === 1) {
      // 1筒：華やかな花車文様
      let petals = "";
      for (let i = 0; i < 8; i++) {
        const ang = (i * 45 * Math.PI) / 180;
        const px = (30 + Math.cos(ang) * 12.2).toFixed(1);
        const py = (41 + Math.sin(ang) * 12.2).toFixed(1);
        petals += `<circle cx="${px}" cy="${py}" r="4.1" fill="${i % 2 === 0 ? "#146c43" : "#153b7e"}" stroke="#fffdf7" stroke-width="0.9"/>`;
      }
      return (
        `<circle cx="30" cy="41" r="19.5" fill="#146c43" stroke="#0f2957" stroke-width="1.3"/>` +
        `<circle cx="30" cy="41" r="16.4" fill="#fffdf7"/>` +
        petals +
        `<circle cx="30" cy="41" r="9.4" fill="#c81e1e" stroke="#fffdf7" stroke-width="1.4"/>` +
        `<circle cx="30" cy="41" r="5.1" fill="none" stroke="#fffdf7" stroke-width="1.2" stroke-dasharray="2.1 1.4"/>` +
        `<circle cx="30" cy="41" r="2.3" fill="#fffdf7"/>`
      );
    }
    const layouts = {
      2: [[30, 24, 9.6, G], [30, 58, 9.6, B]],
      3: [[18, 20, 8.2, B], [30, 41, 8.2, R], [42, 62, 8.2, G]],
      4: [[19, 24, 8.5, B], [41, 24, 8.5, G], [19, 58, 8.5, G], [41, 58, 8.5, B]],
      5: [[18, 20, 7.6, B], [42, 20, 7.6, G], [30, 41, 8.0, R], [18, 62, 7.6, G], [42, 62, 7.6, B]],
      6: [[19, 18, 7.4, G], [41, 18, 7.4, G], [19, 44, 7.4, R], [41, 44, 7.4, R], [19, 63, 7.4, R], [41, 63, 7.4, R]],
      7: [[16, 16, 6.4, G], [30, 21, 6.4, G], [44, 26, 6.4, G], [19, 46, 7.2, R], [41, 46, 7.2, R], [19, 64, 7.2, R], [41, 64, 7.2, R]],
      8: [[19, 16, 6.7, B], [41, 16, 6.7, B], [19, 32.5, 6.7, B], [41, 32.5, 6.7, B], [19, 49.5, 6.7, B], [41, 49.5, 6.7, B], [19, 66, 6.7, B], [41, 66, 6.7, B]],
      9: [
        [15.5, 19, 6.5, G], [30, 19, 6.5, G], [44.5, 19, 6.5, G],
        [15.5, 41, 6.5, R], [30, 41, 6.5, R], [44.5, 41, 6.5, R],
        [15.5, 63, 6.5, B], [30, 63, 6.5, B], [44.5, 63, 6.5, B]
      ]
    };
    return layouts[num].map(function (p) {
      return pinCircle(p[0], p[1], p[2], p[3]);
    }).join("");
  }

  function bambooStick(x, y, h, color, tilt) {
    const w = 6.2;
    const rx = 3;
    const tf = tilt ? ` transform="rotate(${tilt} ${x} ${y + h / 2})"` : "";
    return (
      `<g${tf}>` +
      `<rect x="${(x - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="${rx}" fill="${color}" stroke="#0b2818" stroke-width="0.7"/>` +
      `<line x1="${x.toFixed(1)}" y1="${(y + 3).toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y + h - 3).toFixed(1)}" stroke="#fffdf7" stroke-width="1.25" stroke-linecap="round" opacity="0.82"/>` +
      `<line x1="${(x - w / 2 - 0.6).toFixed(1)}" y1="${(y + h / 2).toFixed(1)}" x2="${(x + w / 2 + 0.6).toFixed(1)}" y2="${(y + h / 2).toFixed(1)}" stroke="#fffdf7" stroke-width="1.4"/>` +
      `</g>`
    );
  }

  function renderSouzu(num, isRed) {
    const G = isRed ? "#c81e1e" : "#157347";
    const R = "#c81e1e";
    const B = isRed ? "#c81e1e" : "#153b7e";
    if (num === 1) {
      // 1索：孔雀（イーソーの鳥）
      return (
        `<g>` +
        `<ellipse cx="30" cy="49" rx="13" ry="16" fill="#157347" stroke="#0d3b26" stroke-width="1.1"/>` +
        `<path d="M21 53 Q30 70 39 53 Q30 62 21 53 Z" fill="#c81e1e"/>` +
        `<path d="M18 46 Q24 38 30 47 Q36 38 42 46 Q36 56 30 52 Q24 56 18 46 Z" fill="#22a06b" stroke="#fffdf7" stroke-width="0.8"/>` +
        `<circle cx="30" cy="27" r="6.8" fill="#157347" stroke="#0d3b26" stroke-width="1"/>` +
        `<path d="M26 22 Q30 14 34 22" fill="none" stroke="#c81e1e" stroke-width="2.1" stroke-linecap="round"/>` +
        `<circle cx="28" cy="26" r="1.4" fill="#fffdf7"/>` +
        `<polygon points="36,26 42,28 36,30" fill="#d97706"/>` +
        `<circle cx="25" cy="56" r="2.1" fill="#facc15"/>` +
        `<circle cx="30" cy="60" r="2.1" fill="#facc15"/>` +
        `<circle cx="35" cy="56" r="2.1" fill="#facc15"/>` +
        `<path d="M26 65 L23 70 M34 65 L37 70" stroke="#b45309" stroke-width="1.8" stroke-linecap="round"/>` +
        `</g>`
      );
    }
    if (num === 2) {
      return bambooStick(30, 14, 24, G) + bambooStick(30, 44, 24, G);
    }
    if (num === 3) {
      return bambooStick(30, 14, 24, G) + bambooStick(19, 44, 24, G) + bambooStick(41, 44, 24, G);
    }
    if (num === 4) {
      return (
        bambooStick(19, 14, 24, G) + bambooStick(41, 14, 24, G) +
        bambooStick(19, 44, 24, G) + bambooStick(41, 44, 24, G)
      );
    }
    if (num === 5) {
      return (
        bambooStick(17, 14, 24, G) + bambooStick(43, 14, 24, G) +
        bambooStick(30, 29, 24, R) +
        bambooStick(17, 44, 24, G) + bambooStick(43, 44, 24, G)
      );
    }
    if (num === 6) {
      return (
        bambooStick(16, 14, 24, G) + bambooStick(30, 14, 24, G) + bambooStick(44, 14, 24, G) +
        bambooStick(16, 44, 24, G) + bambooStick(30, 44, 24, G) + bambooStick(44, 44, 24, G)
      );
    }
    if (num === 7) {
      return (
        bambooStick(30, 11, 18, R) +
        bambooStick(16, 32, 18, G) + bambooStick(30, 32, 18, G) + bambooStick(44, 32, 18, G) +
        bambooStick(16, 53, 18, G) + bambooStick(30, 53, 18, G) + bambooStick(44, 53, 18, G)
      );
    }
    if (num === 8) {
      return (
        bambooStick(15, 13, 25, G) + bambooStick(45, 13, 25, G) +
        bambooStick(24, 15, 22, G, -24) + bambooStick(36, 15, 22, G, 24) +
        bambooStick(15, 44, 25, G) + bambooStick(45, 44, 25, G) +
        bambooStick(24, 45, 22, G, 24) + bambooStick(36, 45, 22, G, -24)
      );
    }
    // 9索
    return (
      bambooStick(16, 12, 18, G) + bambooStick(30, 12, 18, R) + bambooStick(44, 12, 18, B) +
      bambooStick(16, 32, 18, G) + bambooStick(30, 32, 18, R) + bambooStick(44, 32, 18, B) +
      bambooStick(16, 52, 18, G) + bambooStick(30, 52, 18, R) + bambooStick(44, 52, 18, B)
    );
  }

  function renderManzu(num, isRed) {
    const topColor = isRed ? "#c81e1e" : "#111827";
    return (
      `<text x="30" y="34" text-anchor="middle" font-size="25" font-weight="900" fill="${topColor}" font-family="'Yu Mincho','Hiragino Mincho ProN','MS PMincho',serif">${KANJI_NUMS[num - 1]}</text>` +
      `<text x="30" y="65" text-anchor="middle" font-size="26" font-weight="900" fill="#c81e1e" font-family="'Yu Mincho','Hiragino Mincho ProN','MS PMincho',serif">萬</text>`
    );
  }

  function renderHonor(idx) {
    if (idx === 4) {
      // 白（ハク）：日本式麻雀の無地・白一色
      return "";
    }
    const ch = HONOR_NAMES[idx];
    const color = idx === 5 ? "#146c43" : idx === 6 ? "#c81e1e" : "#111827";
    const size = idx <= 3 ? 35 : 36;
    return `<text x="30" y="54" text-anchor="middle" font-size="${size}" font-weight="900" fill="${color}" font-family="'Yu Mincho','Hiragino Mincho ProN','MS PMincho',serif">${ch}</text>`;
  }

  MJ.renderTileSvg = function (type, isRed) {
    const key = type + (isRed ? "_r" : "");
    if (svgCache.has(key)) return svgCache.get(key);

    let art = "";
    if (type < 9) art = renderManzu(type + 1, isRed);
    else if (type < 18) art = renderPinzu(type - 8, isRed);
    else if (type < 27) art = renderSouzu(type - 17, isRed);
    else art = renderHonor(type - 27);

    const redMark = isRed
      ? `<circle cx="49" cy="12" r="3.4" fill="#dc2626" stroke="#fff" stroke-width="0.9"/>`
      : "";

    const svg =
      `<svg class="mj-tile-svg" viewBox="0 0 60 82" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
      `<defs>` +
      `<linearGradient id="tf_${key}" x1="0" y1="0" x2="0.18" y2="1">` +
      `<stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#fbf7ec"/><stop offset="88%" stop-color="#efe6d2"/><stop offset="100%" stop-color="#dfd2b4"/>` +
      `</linearGradient>` +
      `<linearGradient id="tg_${key}" x1="0" y1="0" x2="0.8" y2="0.9">` +
      `<stop offset="0%" stop-color="rgba(255,255,255,0.72)"/><stop offset="35%" stop-color="rgba(255,255,255,0.12)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/>` +
      `</linearGradient>` +
      `</defs>` +
      `<rect x="1" y="1" width="58" height="80" rx="7.5" fill="url(#tf_${key})" stroke="#b8a888" stroke-width="1.5"/>` +
      `<rect x="3.5" y="3.5" width="53" height="75" rx="5.5" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.1"/>` +
      `<rect x="5" y="5" width="50" height="72" rx="4.5" fill="none" stroke="rgba(160,142,110,0.22)" stroke-width="0.8"/>` +
      `<g filter="drop-shadow(0px 0.6px 0.4px rgba(0,0,0,0.18))">${art}</g>` +
      redMark +
      `<path d="M4 10 Q4 4 10 4 L50 4 Q56 4 56 10 L56 26 Q30 34 4 24 Z" fill="url(#tg_${key})" pointer-events="none"/>` +
      `</svg>`;

    svgCache.set(key, svg);
    return svg;
  };

  MJ.createTileEl = function (tile, opts) {
    const o = opts || {};
    const el = document.createElement(o.button ? "button" : "div");
    if (o.button) el.type = "button";
    el.className = "mj-tile" + (o.className ? " " + o.className : "");
    if (o.faceDown) {
      el.classList.add("is-back");
      el.innerHTML = `<span class="mj-tile-back-face"></span>`;
      return el;
    }
    el.dataset.tileId = String(tile.id);
    el.dataset.tileType = String(tile.type);
    el.title = MJ.tileName(tile.type, tile.isRed);
    if (o.rotated) el.classList.add("is-rotated");
    if (tile.isRed) el.classList.add("is-red-dora");
    el.innerHTML = MJ.renderTileSvg(tile.type, tile.isRed);
    return el;
  };
})();
