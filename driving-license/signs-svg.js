/**
 * 日本の道路標識・道路標示・補助標識・信号機 SVG ビジュアル集（全104種）
 * 道路標識、区画線及び道路標示に関する命令（日本式）に準拠
 */
(function () {
  "use strict";

  function renderIconSvg(icon) {
    if (!icon) return "";

    // =========================================================================
    // 1. 信号機（左＝青、中＝黄、右＝赤 ／ 矢印灯は3灯の「下」に独立配置）
    // =========================================================================
    if (icon.startsWith("signal-")) {
      if (icon === "signal-ped-blink") {
        return `<svg width="78" height="114" viewBox="0 0 80 118" role="img" aria-label="歩行者用信号の青点滅">
          <rect x="12" y="8" width="56" height="102" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <rect x="20" y="16" width="40" height="40" rx="5" fill="#334155" />
          <circle cx="40" cy="28" r="4" fill="#475569" />
          <path d="M 40 33 L 40 44 M 35 37 L 45 37 M 37 51 L 40 44 L 43 51" stroke="#475569" stroke-width="2.5" stroke-linecap="round" fill="none" />
          <rect x="20" y="62" width="40" height="40" rx="5" fill="#064e3b" stroke="#22c55e" stroke-width="2" stroke-dasharray="4 3" />
          <circle cx="40" cy="72" r="4" fill="#22c55e" />
          <path d="M 40 77 L 40 87 L 34 96 M 40 87 L 46 96 M 33 82 L 47 80" stroke="#22c55e" stroke-width="3" stroke-linecap="round" fill="none" />
          <text x="40" y="114" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="900">青点滅</text>
        </svg>`;
      }

      const isGreen = icon === "signal-green";
      const isYellow = icon === "signal-yellow" || icon === "signal-blink-yellow";
      const isRed = icon === "signal-red" || icon === "signal-blink-red" || icon === "signal-arrow" || icon === "signal-yellow-arrow";
      const isBlink = icon.includes("blink");
      const hasGreenArrow = icon === "signal-arrow";
      const hasYellowArrow = icon === "signal-yellow-arrow";
      const hasArrowBox = hasGreenArrow || hasYellowArrow;
      const svgH = hasArrowBox ? 106 : 66;

      const blinkRays = isBlink
        ? (() => {
            const cx = isYellow ? 80 : 118;
            const col = isYellow ? "#f59e0b" : "#ef4444";
            return `
              <line x1="${cx}" y1="2" x2="${cx}" y2="9" stroke="${col}" stroke-width="2.5" stroke-linecap="round" />
              <line x1="${cx - 17}" y1="7" x2="${cx - 12}" y2="12" stroke="${col}" stroke-width="2.5" stroke-linecap="round" />
              <line x1="${cx + 17}" y1="7" x2="${cx + 12}" y2="12" stroke="${col}" stroke-width="2.5" stroke-linecap="round" />
              <text x="${cx}" y="63" text-anchor="middle" fill="${col}" font-size="10" font-weight="900">点滅</text>
            `;
          })()
        : "";

      const arrowBox = hasArrowBox
        ? `
          <rect x="97" y="57" width="42" height="42" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <circle cx="118" cy="78" r="15" fill="#0f172a" />
          <line x1="108" y1="78" x2="125" y2="78" stroke="${hasYellowArrow ? "#facc15" : "#22c55e"}" stroke-width="4.5" stroke-linecap="round" />
          <polygon points="122,70 132,78 122,86" fill="${hasYellowArrow ? "#facc15" : "#22c55e"}" />
        `
        : "";

      return `<svg width="166" height="${svgH}" viewBox="0 0 166 ${svgH}" role="img" aria-label="信号機図">
        <rect x="13" y="12" width="140" height="44" rx="22" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <circle cx="42" cy="34" r="14" fill="${isGreen ? "#10b981" : "#334155"}" />
        <circle cx="80" cy="34" r="14" fill="${isYellow ? "#facc15" : "#334155"}" />
        <circle cx="118" cy="34" r="14" fill="${isRed ? "#ef4444" : "#334155"}" />
        ${blinkRays}
        ${arrowBox}
      </svg>`;
    }

    // =========================================================================
    // 2. 規制標識
    // =========================================================================
    if (icon === "sign-stop") {
      return `<svg width="96" height="86" viewBox="0 0 100 90" role="img" aria-label="一時停止標識">
        <polygon points="6,9 94,9 50,85" fill="#dc2626" stroke="#dc2626" stroke-width="3" stroke-linejoin="round" />
        <polygon points="11,12 89,12 50,80" fill="#dc2626" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round" />
        <text x="50" y="34" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">止まれ</text>
        <text x="50" y="48" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="800">STOP</text>
      </svg>`;
    }
    if (icon === "sign-slow") {
      return `<svg width="96" height="86" viewBox="0 0 100 90" role="img" aria-label="徐行標識">
        <polygon points="10,12 90,12 50,82" fill="#ffffff" stroke="#dc2626" stroke-width="8" stroke-linejoin="round" />
        <text x="50" y="38" text-anchor="middle" fill="#1d4ed8" font-size="15" font-weight="900">徐行</text>
      </svg>`;
    }
    if (icon === "sign-priority-ahead") {
      return `<svg width="96" height="86" viewBox="0 0 100 90" role="img" aria-label="前方優先道路標識">
        <polygon points="10,12 90,12 50,82" fill="#ffffff" stroke="#dc2626" stroke-width="8" stroke-linejoin="round" />
        <text x="50" y="31" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="900">前方優先</text>
        <text x="50" y="44" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="900">道路</text>
      </svg>`;
    }
    if (icon === "sign-noentry") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="車両進入禁止標識">
        <circle cx="45" cy="45" r="39" fill="#dc2626" stroke="#ffffff" stroke-width="3" />
        <rect x="17" y="38" width="56" height="14" rx="2" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-novehicle") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="車両通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="9" />
      </svg>`;
    }
    if (icon === "sign-closed") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="8" />
        <line x1="70" y1="20" x2="20" y2="70" stroke="#dc2626" stroke-width="8" />
      </svg>`;
    }
    if (icon === "sign-no-crossing") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="車両横断禁止標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <path d="M 32 67 L 32 44 Q 32 36 40 36 L 58 36" fill="none" stroke="#1d4ed8" stroke-width="6.5" stroke-linecap="round" />
        <polygon points="55,27 69,36 55,45" fill="#1d4ed8" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-uturn") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="転回禁止標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <path d="M 33 65 L 33 38 A 12 12 0 0 1 57 38 L 57 57" fill="none" stroke="#1d4ed8" stroke-width="6.5" stroke-linecap="round" />
        <polygon points="49,54 57,67 65,54" fill="#1d4ed8" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-pass-center" || icon === "sign-no-overtake") {
      const hasSub = icon === "sign-no-overtake";
      return `<svg width="96" height="${hasSub ? 116 : 88}" viewBox="0 0 100 ${hasSub ? 122 : 90}" role="img" aria-label="${hasSub ? "追越し禁止標識" : "追越しのための右側部分はみ出し通行禁止標識"}">
        <circle cx="50" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <line x1="36" y1="68" x2="36" y2="30" stroke="#1d4ed8" stroke-width="5.5" stroke-linecap="round" />
        <polygon points="29,33 36,21 43,33" fill="#1d4ed8" />
        <path d="M 54 68 C 68 62 68 42 54 34 L 54 28" fill="none" stroke="#1d4ed8" stroke-width="5.5" stroke-linecap="round" />
        <polygon points="47,31 54,19 61,31" fill="#1d4ed8" />
        <line x1="24" y1="19" x2="76" y2="71" stroke="#dc2626" stroke-width="7.5" />
        ${hasSub ? `<rect x="14" y="89" width="72" height="27" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
          <text x="50" y="107" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="900">追越し禁止</text>` : ""}
      </svg>`;
    }
    if (icon === "sign-max-speed" || icon === "sign-min-speed") {
      const isMin = icon === "sign-min-speed";
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="${isMin ? "最低速度50標識" : "最高速度40標識"}">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8.5" />
        <text x="45" y="${isMin ? 54 : 56}" text-anchor="middle" fill="#1d4ed8" font-size="32" font-weight="900">${isMin ? "50" : "40"}</text>
        ${isMin ? `<line x1="23" y1="62" x2="67" y2="62" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round" />` : ""}
      </svg>`;
    }
    if (icon === "sign-no-parking" || icon === "sign-no-stopping") {
      const isStop = icon === "sign-no-stopping";
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="${isStop ? "駐停車禁止標識" : "駐車禁止標識"}">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#dc2626" stroke-width="9" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="8" />
        ${isStop ? `<line x1="70" y1="20" x2="20" y2="70" stroke="#dc2626" stroke-width="8" />` : ""}
      </svg>`;
    }
    if (icon === "sign-no-cars") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="二輪の自動車以外の自動車通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <path d="M 27 46 L 31 33 L 59 33 L 63 46 Z" fill="#1d4ed8" />
        <rect x="23" y="45" width="44" height="14" rx="4" fill="#1d4ed8" />
        <circle cx="32" cy="52" r="3" fill="#ffffff" />
        <circle cx="58" cy="52" r="3" fill="#ffffff" />
        <rect x="27" y="59" width="7" height="6" rx="1.5" fill="#1d4ed8" />
        <rect x="56" y="59" width="7" height="6" rx="1.5" fill="#1d4ed8" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-trucks") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="大型貨物自動車等通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <rect x="22" y="32" width="32" height="23" rx="2" fill="#1d4ed8" />
        <path d="M 54 39 L 65 39 L 69 47 L 69 55 L 54 55 Z" fill="#1d4ed8" />
        <circle cx="32" cy="58" r="5" fill="#1d4ed8" />
        <circle cx="60" cy="58" r="5" fill="#1d4ed8" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-motorcycles") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="二輪の自動車・原動機付自転車通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <circle cx="30" cy="55" r="8" fill="none" stroke="#1d4ed8" stroke-width="3.5" />
        <circle cx="60" cy="55" r="8" fill="none" stroke="#1d4ed8" stroke-width="3.5" />
        <path d="M 30 55 L 41 42 L 54 42 L 60 55 M 44 42 L 49 34 L 56 34" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-tandem") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="大型・普通自動二輪車二人乗り通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <circle cx="39" cy="28" r="4.5" fill="#1d4ed8" />
        <circle cx="51" cy="28" r="4.5" fill="#1d4ed8" />
        <path d="M 34 35 L 55 35 L 53 48 L 36 48 Z" fill="#1d4ed8" />
        <circle cx="31" cy="59" r="7" fill="none" stroke="#1d4ed8" stroke-width="3.2" />
        <circle cx="59" cy="59" r="7" fill="none" stroke="#1d4ed8" stroke-width="3.2" />
        <line x1="34" y1="53" x2="56" y2="53" stroke="#1d4ed8" stroke-width="4" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-bikes") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="自転車通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <circle cx="30" cy="56" r="8.5" fill="none" stroke="#1d4ed8" stroke-width="3.2" />
        <circle cx="60" cy="56" r="8.5" fill="none" stroke="#1d4ed8" stroke-width="3.2" />
        <path d="M 30 56 L 42 40 L 54 40 L 60 56 M 42 40 L 45 56 L 54 40 M 52 34 L 58 34" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-ped-cross") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="歩行者横断禁止標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#dc2626" stroke-width="8.5" />
        <circle cx="44" cy="27" r="5.5" fill="#ffffff" />
        <path d="M 44 33 L 44 50 L 35 67 M 44 50 L 53 67 M 34 42 L 54 40" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-no-ped") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="歩行者通行止め標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8.5" />
        <circle cx="44" cy="27" r="5.5" fill="#1d4ed8" />
        <path d="M 44 33 L 44 50 L 35 67 M 44 50 L 53 67 M 34 42 L 54 40" fill="none" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round" />
        <line x1="20" y1="20" x2="70" y2="70" stroke="#dc2626" stroke-width="7.5" />
      </svg>`;
    }
    if (icon === "sign-max-weight") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="重量制限5.5t標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8.5" />
        <text x="45" y="53" text-anchor="middle" fill="#1d4ed8" font-size="22" font-weight="900">5.5t</text>
      </svg>`;
    }
    if (icon === "sign-max-height") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="高さ制限3.3m標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8.5" />
        <polygon points="38,14 52,14 45,24" fill="#1d4ed8" />
        <text x="45" y="53" text-anchor="middle" fill="#1d4ed8" font-size="20" font-weight="900">3.3m</text>
        <polygon points="38,76 52,76 45,66" fill="#1d4ed8" />
      </svg>`;
    }
    if (icon === "sign-max-width") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="最大幅2.2m標識">
        <circle cx="45" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8.5" />
        <polygon points="14,38 14,52 24,45" fill="#1d4ed8" />
        <text x="45" y="52" text-anchor="middle" fill="#1d4ed8" font-size="18" font-weight="900">2.2m</text>
        <polygon points="76,38 76,52 66,45" fill="#1d4ed8" />
      </svg>`;
    }
    if (icon === "sign-tire-chain") {
      return `<svg width="96" height="114" viewBox="0 0 100 120" role="img" aria-label="タイヤチェーン装着車以外通行止め標識">
        <circle cx="50" cy="45" r="38" fill="#ffffff" stroke="#dc2626" stroke-width="8" />
        <circle cx="50" cy="45" r="19" fill="none" stroke="#1d4ed8" stroke-width="7" />
        <circle cx="50" cy="45" r="8" fill="#1d4ed8" />
        <circle cx="50" cy="45" r="19" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="4 4" />
        <rect x="12" y="89" width="76" height="26" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
        <text x="50" y="106" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="900">チェーン規制</text>
      </svg>`;
    }
    if (icon === "sign-pedestrian-only") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="歩行者専用標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <circle cx="38" cy="24" r="5.5" fill="#ffffff" />
        <path d="M 38 30 L 38 49 L 30 67 M 38 49 L 46 67 M 29 40 L 47 36" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="56" cy="36" r="4.2" fill="#ffffff" />
        <path d="M 56 41 L 56 55 L 51 67 M 56 55 L 61 67 M 48 45 L 62 46" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />
      </svg>`;
    }
    if (icon === "sign-bike-ped") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="自転車及び歩行者専用標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <circle cx="30" cy="60" r="7.5" fill="none" stroke="#ffffff" stroke-width="3" />
        <circle cx="48" cy="60" r="7.5" fill="none" stroke="#ffffff" stroke-width="3" />
        <path d="M 30 60 L 38 49 L 48 60 M 38 49 L 45 45 L 48 60" fill="none" stroke="#ffffff" stroke-width="2.8" />
        <circle cx="60" cy="25" r="4.5" fill="#ffffff" />
        <path d="M 60 31 L 60 47 L 54 64 M 60 47 L 66 64 M 53 38 L 67 38" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" />
      </svg>`;
    }
    if (icon === "sign-bike-only") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="自転車専用標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <circle cx="30" cy="54" r="9" fill="none" stroke="#ffffff" stroke-width="3.2" />
        <circle cx="60" cy="54" r="9" fill="none" stroke="#ffffff" stroke-width="3.2" />
        <path d="M 30 54 L 42 38 L 54 38 L 60 54 M 42 38 L 45 54 L 54 38 M 52 32 L 58 32" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`;
    }
    if (icon === "sign-motor-only") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="自動車専用標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <path d="M 27 46 L 31 32 L 59 32 L 63 46 Z" fill="#ffffff" />
        <rect x="23" y="45" width="44" height="14" rx="4" fill="#ffffff" />
        <circle cx="32" cy="52" r="3.2" fill="#1d4ed8" />
        <circle cx="58" cy="52" r="3.2" fill="#1d4ed8" />
        <rect x="27" y="59" width="7" height="6" rx="1.5" fill="#ffffff" />
        <rect x="56" y="59" width="7" height="6" rx="1.5" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-honk") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="警笛鳴らせ標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <path d="M 22 48 L 42 48 L 64 31 L 64 61 L 42 52 L 22 52 Z" fill="#ffffff" />
        <circle cx="25" cy="50" r="6" fill="#ffffff" />
        <path d="M 68 38 Q 74 46 68 54" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
      </svg>`;
    }
    if (icon === "sign-dir-only") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="指定方向外進行禁止標識">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <line x1="48" y1="70" x2="48" y2="28" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" />
        <polygon points="40,30 48,17 56,30" fill="#ffffff" />
        <path d="M 48 52 L 26 52" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" />
        <polygon points="29,44 17,52 29,60" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-left-turn-ok") {
      return `<svg width="90" height="90" viewBox="0 0 92 92" role="img" aria-label="左折可の標示板">
        <rect x="8" y="8" width="76" height="76" rx="6" fill="#ffffff" stroke="#1d4ed8" stroke-width="5" />
        <path d="M 56 72 L 56 44 Q 56 34 46 34 L 30 34" fill="none" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round" />
        <polygon points="34,23 18,34 34,45" fill="#1d4ed8" />
        <text x="46" y="79" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="900">左折可</text>
      </svg>`;
    }
    if (icon === "sign-two-stage" || icon === "sign-small-turn") {
      const isTwo = icon === "sign-two-stage";
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="${isTwo ? "原付二段階右折標識" : "原付小回り右折標識"}">
        <circle cx="45" cy="45" r="38" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        ${isTwo
          ? `<path d="M 27 65 L 27 29 L 61 29" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
             <polygon points="57,21 71,29 57,37" fill="#ffffff" />`
          : `<path d="M 27 66 L 27 50 Q 27 32 45 32 L 60 32" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" />
             <polygon points="57,24 71,32 57,40" fill="#ffffff" />`}
      </svg>`;
    }
    if (icon === "sign-oneway") {
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="一方通行標識">
        <rect x="14" y="10" width="62" height="70" rx="6" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <rect x="38" y="34" width="14" height="36" fill="#ffffff" />
        <polygon points="24,38 45,16 66,38" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-bus-only" || icon === "sign-bus-priority") {
      const isPriority = icon === "sign-bus-priority";
      return `<svg width="96" height="96" viewBox="0 0 100 100" role="img" aria-label="${isPriority ? "路線バス等優先通行帯標識" : "バス専用通行帯標識"}">
        <rect x="8" y="8" width="84" height="84" rx="8" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <rect x="28" y="18" width="44" height="28" rx="4" fill="#ffffff" />
        <rect x="33" y="23" width="34" height="12" rx="2" fill="#1d4ed8" />
        <circle cx="36" cy="41" r="2.5" fill="#1d4ed8" />
        <circle cx="64" cy="41" r="2.5" fill="#1d4ed8" />
        <text x="50" y="65" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">${isPriority ? "バス優先" : "バス専用"}</text>
        <polygon points="40,74 60,74 50,86" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-parallel-park" || icon === "sign-angle-park") {
      const isAngle = icon === "sign-angle-park";
      return `<svg width="96" height="86" viewBox="0 0 100 90" role="img" aria-label="${isAngle ? "斜め駐車標識" : "平行駐車標識"}">
        <rect x="8" y="8" width="84" height="74" rx="7" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <line x1="22" y1="16" x2="22" y2="74" stroke="#ffffff" stroke-width="3" />
        ${isAngle
          ? `<rect x="34" y="24" width="38" height="15" rx="4" fill="#ffffff" transform="rotate(-35 53 31)" />
             <rect x="34" y="52" width="38" height="15" rx="4" fill="#ffffff" transform="rotate(-35 53 59)" />`
          : `<rect x="32" y="20" width="16" height="46" rx="4" fill="#ffffff" />
             <text x="68" y="49" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">平行</text>`}
      </svg>`;
    }
    if (icon === "sign-parking-meter") {
      return `<svg width="96" height="96" viewBox="0 0 100 100" role="img" aria-label="時間制限駐車区間標識">
        <rect x="10" y="8" width="80" height="84" rx="7" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <text x="50" y="45" text-anchor="middle" fill="#ffffff" font-size="32" font-weight="900">P</text>
        <rect x="20" y="54" width="60" height="28" rx="4" fill="#ffffff" />
        <text x="50" y="73" text-anchor="middle" fill="#1d4ed8" font-size="15" font-weight="900">60分</text>
      </svg>`;
    }

    // =========================================================================
    // 3. 指示標識（青地に白：優先道路・横断歩道・安全地帯など）
    // =========================================================================
    if (icon === "sign-priority-road") {
      // 日本の指示標識405「優先道路」：白縁＋青い太枠＋中央白のひし形
      return `<svg width="92" height="92" viewBox="0 0 92 92" role="img" aria-label="優先道路標識（日本式：青と白のひし形）">
        <polygon points="46,4 88,46 46,88 4,46" fill="#ffffff" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />
        <polygon points="46,11 81,46 46,81 11,46" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="2" stroke-linejoin="round" />
        <polygon points="46,24 68,46 46,68 24,46" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-safety-zone") {
      // 日本の指示標識408「安全地帯」：青の長方形に白枠＋白の太い下向きV字（シェブロン）
      return `<svg width="112" height="72" viewBox="0 0 116 74" role="img" aria-label="安全地帯標識（青地に白いV字）">
        <rect x="4" y="6" width="108" height="62" rx="6" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <polyline points="18,22 58,52 98,22" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="butt" stroke-linejoin="miter" />
      </svg>`;
    }
    if (icon === "sign-crosswalk") {
      return `<svg width="88" height="88" viewBox="0 0 90 90" role="img" aria-label="横断歩道標識">
        <polygon points="45,8 82,30 75,82 15,82 8,30" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" />
        <circle cx="44" cy="25" r="5" fill="#ffffff" />
        <path d="M 44 31 L 44 47 L 36 60 M 44 47 L 52 60 M 35 39 L 53 37" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
        <rect x="21" y="64" width="8" height="12" fill="#ffffff" />
        <rect x="34" y="64" width="8" height="12" fill="#ffffff" />
        <rect x="48" y="64" width="8" height="12" fill="#ffffff" />
        <rect x="61" y="64" width="8" height="12" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-bike-cross") {
      return `<svg width="88" height="88" viewBox="0 0 90 90" role="img" aria-label="自転車横断帯標識">
        <polygon points="45,8 82,30 75,82 15,82 8,30" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" />
        <circle cx="31" cy="56" r="8.5" fill="none" stroke="#ffffff" stroke-width="3.2" />
        <circle cx="59" cy="56" r="8.5" fill="none" stroke="#ffffff" stroke-width="3.2" />
        <path d="M 31 56 L 42 40 L 54 40 L 59 56 M 42 40 L 45 56 L 54 40 M 52 34 L 58 34" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`;
    }
    if (icon === "sign-crosswalk-bike") {
      return `<svg width="88" height="88" viewBox="0 0 90 90" role="img" aria-label="横断歩道・自転車横断帯標識">
        <polygon points="45,8 82,30 75,82 15,82 8,30" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" />
        <circle cx="35" cy="26" r="4.5" fill="#ffffff" />
        <path d="M 35 31 L 35 45 L 29 56 M 35 45 L 41 56 M 28 38 L 42 36" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" />
        <circle cx="51" cy="66" r="6" fill="none" stroke="#ffffff" stroke-width="2.6" />
        <circle cx="67" cy="66" r="6" fill="none" stroke="#ffffff" stroke-width="2.6" />
        <path d="M 51 66 L 58 56 L 67 66" fill="none" stroke="#ffffff" stroke-width="2.4" />
        <rect x="20" y="64" width="7" height="10" fill="#ffffff" />
        <rect x="31" y="64" width="7" height="10" fill="#ffffff" />
      </svg>`;
    }
    if (icon === "sign-parking-ok" || icon === "sign-stopping-ok") {
      const isStopOk = icon === "sign-stopping-ok";
      return `<svg width="86" height="86" viewBox="0 0 90 90" role="img" aria-label="${isStopOk ? "停車可標識" : "駐車可標識"}">
        <rect x="10" y="10" width="70" height="70" rx="8" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <text x="45" y="${isStopOk ? 56 : 58}" text-anchor="middle" fill="#ffffff" font-size="${isStopOk ? 36 : 42}" font-weight="900">${isStopOk ? "停" : "P"}</text>
      </svg>`;
    }
    if (icon === "sign-center-line") {
      return `<svg width="96" height="76" viewBox="0 0 100 80" role="img" aria-label="中央線標識">
        <rect x="6" y="8" width="88" height="64" rx="7" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <line x1="50" y1="16" x2="50" y2="44" stroke="#ffffff" stroke-width="7" />
        <text x="50" y="64" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">中央線</text>
      </svg>`;
    }
    if (icon === "sign-stop-line-sign") {
      return `<svg width="96" height="76" viewBox="0 0 100 80" role="img" aria-label="停止線標識">
        <rect x="6" y="8" width="88" height="64" rx="7" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" />
        <line x1="20" y1="28" x2="80" y2="28" stroke="#ffffff" stroke-width="8" />
        <text x="50" y="58" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">停止線</text>
      </svg>`;
    }

    // =========================================================================
    // 4. 警戒標識（黄色のひし形に黒枠・黒図柄）
    // =========================================================================
    if (icon.startsWith("warn-")) {
      let inner = "";
      if (icon === "warn-school") {
        inner = `<circle cx="38" cy="34" r="4.5" fill="#1e293b" />
          <path d="M 38 39 L 38 52 L 33 63 M 38 52 L 43 63 M 32 44 L 44 43" fill="none" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round" />
          <circle cx="54" cy="39" r="4" fill="#1e293b" />
          <path d="M 54 44 L 54 55 L 50 63 M 54 55 L 58 63 M 48 48 L 59 48" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />`;
      } else if (icon === "warn-signal") {
        inner = `<rect x="38" y="23" width="16" height="44" rx="5" fill="#1e293b" />
          <circle cx="46" cy="32" r="4.2" fill="#ef4444" />
          <circle cx="46" cy="45" r="4.2" fill="#facc15" />
          <circle cx="46" cy="58" r="4.2" fill="#22c55e" />`;
      } else if (icon === "warn-railroad") {
        inner = `<rect x="31" y="29" width="30" height="30" rx="5" fill="#1e293b" />
          <rect x="36" y="34" width="20" height="10" rx="2" fill="#facc15" />
          <circle cx="38" cy="52" r="2.6" fill="#facc15" />
          <circle cx="54" cy="52" r="2.6" fill="#facc15" />
          <line x1="33" y1="64" x2="59" y2="64" stroke="#1e293b" stroke-width="3" />`;
      } else if (icon === "warn-slippery") {
        inner = `<rect x="34" y="27" width="24" height="14" rx="4" fill="#1e293b" />
          <path d="M 34 45 C 28 52 40 57 32 64" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" />
          <path d="M 58 45 C 50 52 62 57 52 64" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" />`;
      } else if (icon === "warn-crosswind") {
        inner = `<line x1="28" y1="65" x2="28" y2="27" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
          <polygon points="30,30 66,35 64,44 30,43" fill="#1e293b" />
          <line x1="42" y1="32" x2="42" y2="43" stroke="#facc15" stroke-width="3" />
          <line x1="54" y1="34" x2="54" y2="44" stroke="#facc15" stroke-width="3" />`;
      } else if (icon === "warn-merge") {
        inner = `<line x1="41" y1="67" x2="41" y2="28" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round" />
          <polygon points="34,31 41,20 48,31" fill="#1e293b" />
          <path d="M 60 58 L 43 41" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round" />`;
      } else if (icon === "warn-curve") {
        inner = `<path d="M 36 66 L 36 53 C 36 45 56 45 56 37 L 56 29" fill="none" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round" />
          <polygon points="49,31 56,20 63,31" fill="#1e293b" />`;
      } else if (icon === "warn-crossroad") {
        inner = `<line x1="46" y1="24" x2="46" y2="68" stroke="#1e293b" stroke-width="8" />
          <line x1="24" y1="46" x2="68" y2="46" stroke="#1e293b" stroke-width="8" />`;
      } else if (icon === "warn-t-junction") {
        inner = `<line x1="24" y1="36" x2="68" y2="36" stroke="#1e293b" stroke-width="8" />
          <line x1="46" y1="36" x2="46" y2="68" stroke="#1e293b" stroke-width="8" />`;
      } else if (icon === "warn-y-junction") {
        inner = `<line x1="46" y1="48" x2="46" y2="69" stroke="#1e293b" stroke-width="7.5" />
          <line x1="46" y1="50" x2="30" y2="30" stroke="#1e293b" stroke-width="7.5" />
          <line x1="46" y1="50" x2="62" y2="30" stroke="#1e293b" stroke-width="7.5" />`;
      } else if (icon === "warn-roundabout") {
        inner = `<circle cx="46" cy="46" r="15" fill="none" stroke="#1e293b" stroke-width="5" stroke-dasharray="22 9" />
          <polygon points="45,25 53,31 45,36" fill="#1e293b" />
          <polygon points="56,57 62,49 66,57" fill="#1e293b" />
          <polygon points="27,48 35,44 33,54" fill="#1e293b" />`;
      } else if (icon === "warn-narrow") {
        inner = `<path d="M 33 67 L 33 52 L 39 40 L 39 24" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round" />
          <path d="M 59 67 L 59 52 L 53 40 L 53 24" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round" />`;
      } else if (icon === "warn-lane-decrease") {
        inner = `<line x1="35" y1="67" x2="35" y2="24" stroke="#1e293b" stroke-width="5" />
          <line x1="46" y1="67" x2="46" y2="42" stroke="#1e293b" stroke-width="3" stroke-dasharray="6 4" />
          <path d="M 58 67 L 58 49 L 47 36 L 47 24" fill="none" stroke="#1e293b" stroke-width="5" />`;
      } else if (icon === "warn-two-way") {
        inner = `<line x1="36" y1="64" x2="36" y2="32" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round" />
          <polygon points="29,35 36,24 43,35" fill="#1e293b" />
          <line x1="56" y1="28" x2="56" y2="60" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round" />
          <polygon points="49,57 56,68 63,57" fill="#1e293b" />`;
      } else if (icon === "warn-steep-down") {
        inner = `<polygon points="25,60 67,60 25,38" fill="#1e293b" />
          <text x="53" y="45" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="900">10%</text>`;
      } else if (icon === "warn-roadwork") {
        inner = `<circle cx="48" cy="30" r="4.5" fill="#1e293b" />
          <path d="M 48 35 L 44 48 L 38 61 M 44 48 L 51 61 M 47 39 L 36 47 L 28 57" fill="none" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round" />
          <polygon points="22,61 36,61 31,52" fill="#1e293b" />`;
      } else if (icon === "warn-falling-rocks") {
        inner = `<polygon points="56,24 68,62 52,62 48,40" fill="#1e293b" />
          <circle cx="38" cy="40" r="3.5" fill="#1e293b" />
          <circle cx="42" cy="50" r="4.2" fill="#1e293b" />
          <circle cx="33" cy="57" r="4.8" fill="#1e293b" />`;
      } else if (icon === "warn-bumpy") {
        inner = `<path d="M 22 57 Q 33 38 44 55 Q 55 38 70 57" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round" />`;
      } else if (icon === "warn-animals") {
        inner = `<ellipse cx="47" cy="48" rx="12" ry="6.5" fill="#1e293b" />
          <circle cx="34" cy="37" r="4.5" fill="#1e293b" />
          <path d="M 36 40 L 40 46 M 32 33 L 28 26 M 34 32 L 36 26 M 40 53 L 38 64 M 55 53 L 58 64" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" fill="none" />`;
      } else if (icon === "warn-other-danger") {
        inner = `<rect x="42" y="24" width="8" height="27" rx="3" fill="#1e293b" />
          <circle cx="46" cy="61" r="5" fill="#1e293b" />`;
      }
      return `<svg width="92" height="92" viewBox="0 0 92 92" role="img" aria-label="警戒標識">
        <polygon points="46,5 87,46 46,87 5,46" fill="#facc15" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round" />
        ${inner}
      </svg>`;
    }

    // =========================================================================
    // 5. 補助標識・案内標識
    // =========================================================================
    if (icon === "sub-begin" || icon === "sub-within" || icon === "sub-end") {
      const label = icon === "sub-begin" ? "始まり（ここから）" : (icon === "sub-within" ? "区間内" : "終わり（ここまで）");
      return `<svg width="136" height="58" viewBox="0 0 140 60" role="img" aria-label="補助標識：${label}">
        <rect x="6" y="8" width="128" height="44" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
        ${icon === "sub-begin"
          ? `<line x1="26" y1="30" x2="98" y2="30" stroke="#dc2626" stroke-width="7" stroke-linecap="round" />
             <polygon points="94,18 116,30 94,42" fill="#dc2626" />`
          : icon === "sub-within"
          ? `<line x1="36" y1="30" x2="104" y2="30" stroke="#dc2626" stroke-width="7" />
             <polygon points="40,18 18,30 40,42" fill="#dc2626" />
             <polygon points="100,18 122,30 100,42" fill="#dc2626" />`
          : `<line x1="42" y1="30" x2="114" y2="30" stroke="#dc2626" stroke-width="7" stroke-linecap="round" />
             <polygon points="46,18 24,30 46,42" fill="#dc2626" />`}
      </svg>`;
    }
    if (icon === "sub-day-time") {
      return `<svg width="144" height="68" viewBox="0 0 148 70" role="img" aria-label="補助標識：時間・曜日指定">
        <rect x="6" y="6" width="136" height="58" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
        <text x="74" y="30" text-anchor="middle" fill="#1e293b" font-size="16" font-weight="900">8 − 20</text>
        <text x="74" y="51" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="900">日曜・休日を除く</text>
      </svg>`;
    }
    if (icon === "guide-expressway") {
      return `<svg width="154" height="72" viewBox="0 0 158 74" role="img" aria-label="高速道路の案内標識">
        <rect x="5" y="6" width="148" height="62" rx="7" fill="#15803d" stroke="#ffffff" stroke-width="3" />
        <text x="79" y="32" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">大分IC　2km</text>
        <text x="79" y="53" text-anchor="middle" fill="#dcfce7" font-size="11" font-weight="800">↑ Oita IC</text>
      </svg>`;
    }

    // =========================================================================
    // 6. 道路標示（路面ペイント）
    // =========================================================================
    if (icon.startsWith("mark-")) {
      let paint = "";
      if (icon === "mark-yellow-center") {
        paint = `<line x1="90" y1="6" x2="90" y2="94" stroke="#facc15" stroke-width="5.5" />
          <line x1="16" y1="6" x2="16" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="164" y1="6" x2="164" y2="94" stroke="#ffffff" stroke-width="3" />
          <text x="52" y="55" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="900">↑</text>
          <text x="128" y="55" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="900">↓</text>`;
      } else if (icon === "mark-white-solid-center") {
        paint = `<line x1="90" y1="6" x2="90" y2="94" stroke="#ffffff" stroke-width="5.5" />
          <line x1="14" y1="6" x2="14" y2="94" stroke="#ffffff" stroke-width="2.5" />
          <line x1="166" y1="6" x2="166" y2="94" stroke="#ffffff" stroke-width="2.5" />
          <text x="52" y="54" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="900">↑ 6m以上</text>
          <text x="128" y="54" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="900">↓</text>`;
      } else if (icon === "mark-white-dashed-center") {
        paint = `<line x1="90" y1="6" x2="90" y2="94" stroke="#ffffff" stroke-width="5" stroke-dasharray="14 10" />
          <line x1="18" y1="6" x2="18" y2="94" stroke="#ffffff" stroke-width="2.5" />
          <line x1="162" y1="6" x2="162" y2="94" stroke="#ffffff" stroke-width="2.5" />
          <text x="54" y="54" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="900">↑</text>
          <text x="126" y="54" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="900">↓</text>`;
      } else if (icon === "mark-mixed-center") {
        paint = `<line x1="84" y1="6" x2="84" y2="94" stroke="#facc15" stroke-width="5" />
          <line x1="96" y1="6" x2="96" y2="94" stroke="#ffffff" stroke-width="4.5" stroke-dasharray="13 9" />
          <text x="44" y="55" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">↑ 黄側</text>
          <text x="136" y="55" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">↓ 白破線側</text>`;
      } else if (icon === "mark-yellow-lane") {
        paint = `<line x1="90" y1="6" x2="90" y2="94" stroke="#facc15" stroke-width="5" />
          <line x1="16" y1="6" x2="16" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="164" y1="6" x2="164" y2="94" stroke="#ffffff" stroke-width="3" />
          <text x="52" y="55" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">↑</text>
          <text x="128" y="55" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">↑</text>`;
      } else if (icon === "mark-diamond") {
        paint = `<line x1="20" y1="6" x2="20" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="160" y1="6" x2="160" y2="94" stroke="#ffffff" stroke-width="3" />
          <polygon points="90,14 108,50 90,86 72,50" fill="none" stroke="#ffffff" stroke-width="6" />`;
      } else if (icon === "mark-stop-prohibit") {
        paint = `<rect x="26" y="14" width="128" height="72" fill="none" stroke="#ffffff" stroke-width="4.5" />
          <line x1="34" y1="86" x2="72" y2="14" stroke="#ffffff" stroke-width="4" />
          <line x1="64" y1="86" x2="102" y2="14" stroke="#ffffff" stroke-width="4" />
          <line x1="94" y1="86" x2="132" y2="14" stroke="#ffffff" stroke-width="4" />
          <line x1="124" y1="86" x2="152" y2="34" stroke="#ffffff" stroke-width="4" />`;
      } else if (icon === "mark-zebra") {
        paint = `<line x1="36" y1="84" x2="74" y2="16" stroke="#ffffff" stroke-width="7" />
          <line x1="66" y1="84" x2="104" y2="16" stroke="#ffffff" stroke-width="7" />
          <line x1="96" y1="84" x2="134" y2="16" stroke="#ffffff" stroke-width="7" />
          <line x1="126" y1="84" x2="154" y2="34" stroke="#ffffff" stroke-width="7" />`;
      } else if (icon === "mark-no-enter-orange") {
        paint = `<polygon points="36,14 144,14 156,86 24,86" fill="none" stroke="#f59e0b" stroke-width="5" />
          <line x1="42" y1="84" x2="78" y2="16" stroke="#ffffff" stroke-width="5.5" />
          <line x1="72" y1="84" x2="108" y2="16" stroke="#ffffff" stroke-width="5.5" />
          <line x1="102" y1="84" x2="138" y2="16" stroke="#ffffff" stroke-width="5.5" />`;
      } else if (icon === "mark-giveway-tri") {
        paint = `<line x1="20" y1="6" x2="20" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="160" y1="6" x2="160" y2="94" stroke="#ffffff" stroke-width="3" />
          <polygon points="56,22 124,22 90,80" fill="none" stroke="#ffffff" stroke-width="6" stroke-linejoin="round" />`;
      } else if (icon === "mark-roadside-ped") {
        // 歩行者用路側帯：白実線2本（左側）
        paint = `<line x1="22" y1="6" x2="22" y2="94" stroke="#ffffff" stroke-width="5" />
          <line x1="38" y1="6" x2="38" y2="94" stroke="#ffffff" stroke-width="5" />
          <text x="108" y="55" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="800">車道（白実線2本）</text>`;
      } else if (icon === "mark-roadside-nopark") {
        // 駐停車禁止路側帯（日本式）：外側（左）が白破線、車道側（右）が白実線！
        paint = `<line x1="22" y1="6" x2="22" y2="94" stroke="#ffffff" stroke-width="5" stroke-dasharray="10 8" />
          <line x1="38" y1="6" x2="38" y2="94" stroke="#ffffff" stroke-width="5" />
          <text x="108" y="55" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="800">車道（外破線＋内実線）</text>`;
      } else if (icon === "mark-roadside-normal") {
        paint = `<line x1="34" y1="6" x2="34" y2="94" stroke="#ffffff" stroke-width="5.5" />
          <text x="108" y="55" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="800">車道（白実線1本）</text>`;
      } else if (icon === "mark-stop-line") {
        paint = `<line x1="18" y1="22" x2="162" y2="22" stroke="#ffffff" stroke-width="8" />
          <text x="90" y="68" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="900" letter-spacing="4">止まれ</text>`;
      } else if (icon === "mark-max-speed-road") {
        paint = `<line x1="20" y1="6" x2="20" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="160" y1="6" x2="160" y2="94" stroke="#ffffff" stroke-width="3" />
          <text x="90" y="68" text-anchor="middle" fill="#ffffff" font-size="44" font-weight="900">40</text>`;
      } else if (icon === "mark-slow-road") {
        paint = `<line x1="20" y1="6" x2="20" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="160" y1="6" x2="160" y2="94" stroke="#ffffff" stroke-width="3" />
          <text x="90" y="64" text-anchor="middle" fill="#ffffff" font-size="34" font-weight="900" letter-spacing="6">徐行</text>`;
      } else if (icon === "mark-no-uturn-road") {
        paint = `<line x1="20" y1="6" x2="20" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="160" y1="6" x2="160" y2="94" stroke="#ffffff" stroke-width="3" />
          <text x="90" y="60" text-anchor="middle" fill="#facc15" font-size="22" font-weight="900">転回禁止</text>`;
      } else if (icon === "mark-dir-lane") {
        paint = `<line x1="60" y1="6" x2="60" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="120" y1="6" x2="120" y2="94" stroke="#ffffff" stroke-width="3" />
          <path d="M 38 78 L 38 44 Q 38 36 30 36 L 20 36" fill="none" stroke="#ffffff" stroke-width="4.5" />
          <polygon points="23,29 13,36 23,43" fill="#ffffff" />
          <line x1="90" y1="78" x2="90" y2="28" stroke="#ffffff" stroke-width="5" />
          <polygon points="82,31 90,18 98,31" fill="#ffffff" />
          <path d="M 142 78 L 142 44 Q 142 36 150 36 L 160 36" fill="none" stroke="#ffffff" stroke-width="4.5" />
          <polygon points="157,29 167,36 157,43" fill="#ffffff" />`;
      } else if (icon === "mark-right-turn-guide") {
        paint = `<line x1="10" y1="18" x2="170" y2="18" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="6 5" />
          <line x1="10" y1="82" x2="170" y2="82" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="6 5" />
          <polygon points="90,34 106,50 90,66 74,50" fill="none" stroke="#ffffff" stroke-width="4.5" />
          <path d="M 62 84 Q 72 52 118 46" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="6 4" />
          <polygon points="115,39 127,45 116,53" fill="#facc15" />`;
      } else if (icon === "mark-safety-zone-road") {
        paint = `<rect x="28" y="20" width="124" height="60" rx="6" fill="none" stroke="#facc15" stroke-width="5" />
          <rect x="36" y="28" width="108" height="44" rx="3" fill="none" stroke="#ffffff" stroke-width="4" />
          <text x="90" y="55" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">安全地帯</text>`;
      } else if (icon === "mark-bus-lane-road") {
        paint = `<line x1="20" y1="6" x2="20" y2="94" stroke="#ffffff" stroke-width="3" />
          <line x1="160" y1="6" x2="160" y2="94" stroke="#ffffff" stroke-width="3" />
          <text x="90" y="60" text-anchor="middle" fill="#ffffff" font-size="24" font-weight="900">バス専用</text>`;
      } else if (icon === "mark-crosswalk-road") {
        paint = `<rect x="18" y="24" width="144" height="10" fill="#ffffff" />
          <rect x="18" y="45" width="144" height="10" fill="#ffffff" />
          <rect x="18" y="66" width="144" height="10" fill="#ffffff" />
          <text x="90" y="18" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="900">横断歩道（路面標示）</text>`;
      }
      return `<svg width="180" height="100" viewBox="0 0 180 100" role="img" aria-label="道路標示図">
        <rect x="2" y="2" width="176" height="96" rx="10" fill="#475569" stroke="#1e293b" stroke-width="2" />
        ${paint}
      </svg>`;
    }

    return "";
  }

  window.renderDrivingSignSvg = renderIconSvg;
})();
