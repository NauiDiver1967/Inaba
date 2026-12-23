// 数学検定（2級〜11級）平面図形・立体図形・時計・グラフ・図解 SVG 生成モジュール
(function () {
  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrap(w, h, body, cap) {
    const capHtml = cap ? `<div class="q-diag-cap">${esc(cap)}</div>` : "";
    return `<div class="q-diag-card"><svg viewBox="0 0 ${w} ${h}" class="q-diag-svg" role="img" aria-label="${esc(cap || "図解")}">${body}</svg>${capHtml}</div>`;
  }

  // ===== 1. 時計 =====
  function svgClock(hourVal, minVal, cap) {
    let marks = "";
    for (let i = 1; i <= 12; i++) {
      const ang = (i * 30 - 90) * Math.PI / 180;
      const tx = 100 + 66 * Math.cos(ang);
      const ty = 95 + 66 * Math.sin(ang) + 4;
      marks += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${i}</text>`;
    }
    const hAng = ((hourVal % 12) * 30 + minVal * 0.5 - 90) * Math.PI / 180;
    const mAng = (minVal * 6 - 90) * Math.PI / 180;
    const hx = 100 + 38 * Math.cos(hAng);
    const hy = 95 + 38 * Math.sin(hAng);
    const mx = 100 + 55 * Math.cos(mAng);
    const my = 95 + 55 * Math.sin(mAng);
    return wrap(200, 190, `
      <circle cx="100" cy="95" r="82" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
      ${marks}
      <line x1="100" y1="95" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="100" y1="95" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="95" r="4" fill="#0f172a"/>
    `, cap || "とけいの 図");
  }

  // ===== 2. 立体：直方体・立方体 =====
  function svgBox3D(wTxt, dTxt, hTxt, opts = {}) {
    // 透視図：手前左下 (65,145), 幅115, 高さ75, 奥行(dx=40, dy=-28)
    const x = opts.isCube ? 80 : 65;
    const y = 70;
    const bw = opts.isCube ? 82 : 112;
    const bh = opts.isCube ? 82 : 76;
    const dx = opts.isCube ? 32 : 38;
    const dy = opts.isCube ? -26 : -28;
    let extra = "";
    if (opts.showDiag) {
      extra += `<line x1="${x}" y1="${y + bh}" x2="${x + bw + dx}" y2="${y + dy}" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>`;
    }
    if (opts.showCornerCut) {
      // 上面手前右上角を切り落とす三角錐ハイライト
      const p1 = `${x + bw - 35},${y}`;
      const p2 = `${x + bw + dx * 0.65},${y + dy * 0.65}`;
      const p3 = `${x + bw},${y + 38}`;
      extra += `<polygon points="${p1} ${p2} ${p3}" fill="#fef3c7" fill-opacity="0.85" stroke="#d97706" stroke-width="2"/>`;
    }
    if (opts.showVertices) {
      const pts = [
        [x, y], [x + bw, y], [x + bw, y + bh], [x, y + bh],
        [x + dx, y + dy], [x + bw + dx, y + dy], [x + bw + dx, y + bh + dy], [x + dx, y + bh + dy]
      ];
      extra += pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#2563eb"/>`).join("");
    }
    const labels = `
      ${wTxt ? `<text x="${x + bw / 2}" y="${y + bh + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${esc(wTxt)}</text>` : ""}
      ${dTxt ? `<text x="${x + bw + dx / 2 + 16}" y="${y + bh + dy / 2 + 10}" text-anchor="start" font-size="12" font-weight="700" fill="#1e293b">${esc(dTxt)}</text>` : ""}
      ${hTxt ? `<text x="${x - 8}" y="${y + bh / 2 + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${esc(hTxt)}</text>` : ""}
    `;
    return wrap(270, 185, `
      <polygon points="${x},${y} ${x + dx},${y + dy} ${x + bw + dx},${y + dy} ${x + bw},${y}" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <polygon points="${x + bw},${y} ${x + bw + dx},${y + dy} ${x + bw + dx},${y + bh + dy} ${x + bw},${y + bh}" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
      <rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#f8fafc" fill-opacity="0.72" stroke="#1e293b" stroke-width="2"/>
      <line x1="${x}" y1="${y + bh}" x2="${x + dx}" y2="${y + bh + dy}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
      <line x1="${x + dx}" y1="${y + dy}" x2="${x + dx}" y2="${y + bh + dy}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
      <line x1="${x + dx}" y1="${y + bh + dy}" x2="${x + bw + dx}" y2="${y + bh + dy}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
      ${extra}${labels}
    `, opts.cap || (opts.isCube ? "立方体の 図" : "直方体の 図"));
  }

  // ===== 3. 立体：円錐・円柱・角柱・角錐・球 =====
  function svgCone(rTxt, hTxt, gTxt, opts = {}) {
    let extra = "";
    if (hTxt) {
      extra += `<line x1="130" y1="26" x2="130" y2="138" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>`;
      extra += `<text x="124" y="92" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">${esc(hTxt)}</text>`;
    }
    if (gTxt) {
      extra += `<text x="172" y="80" text-anchor="start" font-size="12" font-weight="700" fill="#2563eb">${esc(gTxt)}</text>`;
    }
    if (rTxt) {
      extra += `<line x1="130" y1="138" x2="188" y2="138" stroke="#0f766e" stroke-width="2"/>`;
      extra += `<text x="159" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">${esc(rTxt)}</text>`;
    }
    if (opts.showString) {
      extra += `<path d="M188,138 Q130,85 88,118 Q125,130 188,138" fill="none" stroke="#d97706" stroke-width="2.3"/>`;
      extra += `<circle cx="188" cy="138" r="3.5" fill="#d97706"/><text x="195" y="143" font-size="12" font-weight="800" fill="#d97706">A</text>`;
    }
    return wrap(260, 178, `
      <ellipse cx="130" cy="138" rx="58" ry="18" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/>
      <line x1="130" y1="26" x2="72" y2="138" stroke="#1e293b" stroke-width="2"/>
      <line x1="130" y1="26" x2="188" y2="138" stroke="#1e293b" stroke-width="2"/>
      ${extra}
    `, opts.cap || "円錐の 図");
  }

  function svgCylinder(rTxt, hTxt, opts = {}) {
    if (opts.inSphere) {
      return wrap(240, 185, `
        <circle cx="120" cy="92" r="72" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <ellipse cx="120" cy="92" rx="72" ry="16" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
        <rect x="78" y="42" width="84" height="100" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>
        <ellipse cx="120" cy="42" rx="42" ry="11" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <ellipse cx="120" cy="142" rx="42" ry="11" fill="#bfdbfe" fill-opacity="0.6" stroke="#2563eb" stroke-width="2"/>
        <line x1="120" y1="92" x2="162" y2="42" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="150" y="64" font-size="11.5" font-weight="700" fill="#dc2626">6</text>
      `, "球に内接する円柱");
    }
    return wrap(260, 180, `
      <ellipse cx="130" cy="138" rx="52" ry="16" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
      <rect x="78" y="44" width="104" height="94" fill="#eff6ff" fill-opacity="0.7" stroke="none"/>
      <line x1="78" y1="44" x2="78" y2="138" stroke="#1e293b" stroke-width="2"/>
      <line x1="182" y1="44" x2="182" y2="138" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="130" cy="44" rx="52" ry="16" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      ${rTxt ? `<line x1="130" y1="44" x2="182" y2="44" stroke="#0f766e" stroke-width="2"/><text x="156" y="39" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">${esc(rTxt)}</text>` : ""}
      ${hTxt ? `<text x="190" y="96" font-size="12" font-weight="700" fill="#2563eb">${esc(hTxt)}</text>` : ""}
    `, opts.cap || "円柱の 図");
  }

  function svgPyramid(mode, label1, label2) {
    if (mode === "tetra" || mode === "oabc") {
      return wrap(250, 180, `
        <polygon points="125,24 58,144 138,158 195,124" fill="#f8fafc" stroke="none"/>
        <line x1="58" y1="144" x2="195" y2="124" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,4"/>
        <polygon points="125,24 58,144 138,158" fill="#eff6ff" fill-opacity="0.65" stroke="#1e293b" stroke-width="2"/>
        <polygon points="125,24 138,158 195,124" fill="#dbeafe" fill-opacity="0.65" stroke="#1e293b" stroke-width="2"/>
        <text x="125" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">${mode === "oabc" ? "C(0,0,4)" : "A"}</text>
        <text x="48" y="152" text-anchor="end" font-size="12" font-weight="800" fill="#1e293b">${mode === "oabc" ? "A(2,0,0)" : "B"}</text>
        <text x="142" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">${mode === "oabc" ? "O" : "C"}</text>
        <text x="200" y="128" text-anchor="start" font-size="12" font-weight="800" fill="#1e293b">${mode === "oabc" ? "B(0,3,0)" : "D"}</text>
        ${label1 ? `<text x="82" y="88" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">${esc(label1)}</text>` : ""}
      `, mode === "oabc" ? "四面体 OABC" : "正四面体");
    }
    return wrap(250, 180, `
      <polygon points="56,144 146,144 186,114 96,114" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="121" y1="24" x2="96" y2="114" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="121" y1="24" x2="56" y2="144" stroke="#1e293b" stroke-width="2"/>
      <line x1="121" y1="24" x2="146" y2="144" stroke="#1e293b" stroke-width="2"/>
      <line x1="121" y1="24" x2="186" y2="114" stroke="#1e293b" stroke-width="2"/>
      <line x1="56" y1="144" x2="146" y2="144" stroke="#1e293b" stroke-width="2"/>
      <line x1="146" y1="144" x2="186" y2="114" stroke="#1e293b" stroke-width="2"/>
      ${label1 ? `<text x="101" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${esc(label1)}</text>` : ""}
      ${label2 ? `<text x="165" y="75" font-size="12" font-weight="700" fill="#2563eb">${esc(label2)}</text>` : ""}
    `, "正四角錐の 図");
  }

  function svgPrism(kind, l1, l2) {
    if (kind === "penta") {
      return wrap(250, 180, `
        <polygon points="125,22 72,44 90,70 160,70 178,44" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <polygon points="90,70 160,70 160,152 90,152" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <polygon points="72,44 90,70 90,152 72,126" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <polygon points="160,70 178,44 178,126 160,152" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <line x1="125" y1="104" x2="72" y2="126" stroke="#64748b" stroke-dasharray="4,3"/>
        <line x1="125" y1="104" x2="178" y2="126" stroke="#64748b" stroke-dasharray="4,3"/>
      `, "五角柱の 図");
    }
    return wrap(250, 175, `
      <polygon points="125,24 68,62 182,62" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <rect x="68" y="62" width="114" height="84" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <line x1="125" y1="24" x2="125" y2="108" stroke="#64748b" stroke-dasharray="4,3"/>
      <line x1="68" y1="146" x2="125" y2="108" stroke="#64748b" stroke-dasharray="4,3"/>
      <line x1="182" y1="146" x2="125" y2="108" stroke="#64748b" stroke-dasharray="4,3"/>
      ${l1 ? `<text x="125" y="49" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">${esc(l1)}</text>` : ""}
      ${l2 ? `<text x="188" y="108" font-size="12" font-weight="700" fill="#2563eb">${esc(l2)}</text>` : ""}
    `, "三角柱の 図");
  }

  function svgSphere(rTxt, opts = {}) {
    let extra = "";
    if (opts.sliceDist) {
      extra += `<ellipse cx="120" cy="60" rx="56" ry="15" fill="#fef3c7" fill-opacity="0.85" stroke="#d97706" stroke-width="2"/>`;
      extra += `<line x1="120" y1="94" x2="120" y2="60" stroke="#dc2626" stroke-width="2"/>`;
      extra += `<line x1="120" y1="94" x2="176" y2="60" stroke="#2563eb" stroke-width="2"/>`;
      extra += `<text x="114" y="81" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">${esc(opts.sliceDist)}</text>`;
      extra += `<text x="155" y="86" font-size="11" font-weight="700" fill="#2563eb">${esc(rTxt)}</text>`;
    } else if (rTxt) {
      extra += `<line x1="120" y1="94" x2="188" y2="94" stroke="#2563eb" stroke-width="2"/>`;
      extra += `<text x="154" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">${esc(rTxt)}</text>`;
    }
    return wrap(240, 185, `
      <defs><radialGradient id="sphGrad" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#bfdbfe"/></radialGradient></defs>
      <circle cx="120" cy="94" r="68" fill="url(#sphGrad)" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="120" cy="94" rx="68" ry="18" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
      <circle cx="120" cy="94" r="3" fill="#0f172a"/>
      ${extra}
    `, opts.cap || "球の 図");
  }

  // ===== 4. 平面：三角形・四角形・多角形・平行線 =====
  function svgTriangle(opts = {}) {
    const type = opts.type || "general";
    if (type === "right") {
      // Right angle at bottom-left (55,140)
      return wrap(260, 175, `
        <polygon points="55,34 55,140 205,140" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        <polyline points="55,126 69,126 69,140" fill="none" stroke="#1e293b" stroke-width="1.8"/>
        ${opts.showAlt ? `<line x1="55" y1="140" x2="108" y2="87" stroke="#dc2626" stroke-width="2"/><text x="90" y="106" font-size="11.5" font-weight="700" fill="#dc2626">H</text>` : ""}
        ${opts.a ? `<text x="48" y="92" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${esc(opts.a)}</text>` : ""}
        ${opts.b ? `<text x="130" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${esc(opts.b)}</text>` : ""}
        ${opts.c ? `<text x="142" y="80" text-anchor="start" font-size="12" font-weight="700" fill="#2563eb">${esc(opts.c)}</text>` : ""}
        ${opts.v ? `<text x="50" y="28" font-size="12" font-weight="800">${esc(opts.v[0])}</text><text x="45" y="152" font-size="12" font-weight="800">${esc(opts.v[1])}</text><text x="210" y="148" font-size="12" font-weight="800">${esc(opts.v[2])}</text>` : ""}
      `, opts.cap || "直角三角形の 図");
    }
    if (type === "eq") {
      return wrap(240, 175, `
        <polygon points="120,26 50,148 190,148" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        ${opts.mid ? `<polygon points="85,87 155,87 120,148" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>` : ""}
        ${opts.ceva ? `<line x1="50" y1="148" x2="170" y2="112" stroke="#2563eb" stroke-width="1.8"/><line x1="120" y1="26" x2="96" y2="148" stroke="#0f766e" stroke-width="1.8"/><text x="120" y="18" text-anchor="middle" font-size="12" font-weight="800">A</text><text x="40" y="156" font-size="12" font-weight="800">B</text><text x="195" y="156" font-size="12" font-weight="800">C</text><text x="94" y="162" font-size="11.5" font-weight="800" fill="#0f766e">D</text><text x="176" y="114" font-size="11.5" font-weight="800" fill="#2563eb">E</text><text x="112" y="112" font-size="11.5" font-weight="800" fill="#dc2626">P</text>` : ""}
        ${opts.side ? `<text x="120" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${esc(opts.side)}</text>` : ""}
        ${opts.ang ? `<text x="120" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">${esc(opts.ang)}</text>` : ""}
      `, opts.cap || "三角形の 図");
    }
    if (type === "deParallel") {
      return wrap(250, 175, `
        <polygon points="120,22 45,148 205,148" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="87" y1="78" x2="157" y2="78" stroke="#2563eb" stroke-width="2.2"/>
        <text x="120" y="16" text-anchor="middle" font-size="12" font-weight="800">A</text>
        <text x="36" y="155" font-size="12" font-weight="800">B</text>
        <text x="209" y="155" font-size="12" font-weight="800">C</text>
        <text x="73" y="79" font-size="12" font-weight="800" fill="#2563eb">${opts.m ? "M" : "D"}</text>
        <text x="163" y="79" font-size="12" font-weight="800" fill="#2563eb">${opts.m ? "N" : "E"}</text>
        ${opts.l1 ? `<text x="92" y="52" text-anchor="end" font-size="11" font-weight="700">${esc(opts.l1)}</text>` : ""}
        ${opts.l2 ? `<text x="58" y="116" text-anchor="end" font-size="11" font-weight="700">${esc(opts.l2)}</text>` : ""}
        ${opts.de ? `<text x="122" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">${esc(opts.de)}</text>` : ""}
        ${opts.bc ? `<text x="125" y="164" text-anchor="middle" font-size="11.5" font-weight="700">${esc(opts.bc)}</text>` : ""}
      `, opts.cap || "平行線と比の 図");
    }
    if (type === "ceva" || type === "menelaus") {
      if (type === "menelaus") {
        return wrap(270, 175, `
          <polygon points="105,26 42,140 165,140" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
          <line x1="165" y1="140" x2="245" y2="140" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="58" y1="74" x2="235" y2="147" stroke="#dc2626" stroke-width="2"/>
          <text x="105" y="18" text-anchor="middle" font-size="12" font-weight="800">A</text>
          <text x="34" y="148" font-size="12" font-weight="800">B</text>
          <text x="165" y="156" text-anchor="middle" font-size="12" font-weight="800">C</text>
          <text x="64" y="78" text-anchor="end" font-size="12" font-weight="800" fill="#dc2626">M</text>
          <text x="90" y="155" font-size="12" font-weight="800" fill="#dc2626">N</text>
          <text x="232" y="132" font-size="12" font-weight="800" fill="#dc2626">P</text>
        `, "メネラウスの定理の 図");
      }
      return wrap(250, 175, `
        <polygon points="120,24 44,146 206,146" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <line x1="120" y1="24" x2="115" y2="146" stroke="#2563eb" stroke-width="1.6"/>
        <line x1="44" y1="146" x2="162" y2="83" stroke="#2563eb" stroke-width="1.6"/>
        <line x1="206" y1="146" x2="86" y2="78" stroke="#2563eb" stroke-width="1.6"/>
        <circle cx="117" cy="105" r="3.5" fill="#dc2626"/>
        <text x="120" y="18" text-anchor="middle" font-size="12" font-weight="800">A</text>
        <text x="35" y="154" font-size="12" font-weight="800">B</text>
        <text x="211" y="154" font-size="12" font-weight="800">C</text>
        <text x="115" y="162" font-size="11.5" font-weight="800" fill="#2563eb">P</text>
        <text x="169" y="83" font-size="11.5" font-weight="800" fill="#2563eb">Q</text>
        <text x="73" y="78" font-size="11.5" font-weight="800" fill="#2563eb">R</text>
      `, "チェバの定理の 図");
    }
    // 一般の三角形（高さ線・角度・辺）
    let extra = "";
    if (opts.height) {
      extra += `<line x1="108" y1="30" x2="108" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/><text x="114" y="96" font-size="12" font-weight="700" fill="#dc2626">${esc(opts.height)}</text>`;
    }
    if (opts.extC) {
      extra += `<line x1="205" y1="142" x2="245" y2="142" stroke="#1e293b" stroke-width="2"/><text x="220" y="132" font-size="12" font-weight="800" fill="#dc2626">?</text>`;
    }
    if (opts.bisector) {
      extra += `<line x1="108" y1="30" x2="132" y2="142" stroke="#2563eb" stroke-width="2"/><text x="132" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">D</text>`;
    }
    return wrap(260, 175, `
      <polygon points="108,30 42,142 205,142" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
      ${extra}
      ${opts.base ? `<text x="124" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${esc(opts.base)}</text>` : ""}
      ${opts.left ? `<text x="66" y="84" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${esc(opts.left)}</text>` : ""}
      ${opts.right ? `<text x="166" y="84" text-anchor="start" font-size="12" font-weight="700" fill="#1e293b">${esc(opts.right)}</text>` : ""}
      ${opts.angA ? `<text x="108" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">${esc(opts.angA)}</text>` : ""}
      ${opts.angB ? `<text x="64" y="134" font-size="11.5" font-weight="700" fill="#2563eb">${esc(opts.angB)}</text>` : ""}
      ${opts.angC ? `<text x="180" y="134" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">${esc(opts.angC)}</text>` : ""}
    `, opts.cap || "三角形の 図");
  }

  function svgRectSquare(opts = {}) {
    if (opts.lShape) {
      return wrap(250, 175, `
        <path d="M55,30 L155,30 L155,70 L205,70 L205,145 L55,145 Z" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="155" y="30" width="50" height="40" fill="none" stroke="#94a3b8" stroke-dasharray="4,3"/>
        <text x="45" y="92" text-anchor="end" font-size="12" font-weight="700">8cm</text>
        <text x="130" y="162" text-anchor="middle" font-size="12" font-weight="700">10cm</text>
        <text x="180" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">4cm</text>
        <text x="212" y="54" font-size="11" font-weight="700" fill="#dc2626">3cm</text>
      `, "L字型の 図形");
    }
    if (opts.circleInSquare) {
      return wrap(220, 175, `
        <rect x="45" y="20" width="130" height="130" fill="#dbeafe" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="110" cy="85" r="65" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <text x="110" y="166" text-anchor="middle" font-size="12" font-weight="700">1辺 10cm</text>
      `, "正方形と内の円");
    }
    if (opts.roadRect) {
      return wrap(250, 175, `
        <rect x="40" y="24" width="170" height="114" fill="#dcfce7" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="40" y="68" width="170" height="22" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
        <rect x="112" y="24" width="22" height="114" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
        <text x="32" y="84" text-anchor="end" font-size="11.5" font-weight="700">${esc(opts.h || "12m")}</text>
        <text x="125" y="155" text-anchor="middle" font-size="11.5" font-weight="700">${esc(opts.w || "18m")}</text>
      `, opts.cap || "道のある長方形の 図");
    }
    if (opts.packedCircles) {
      return wrap(240, 175, `
        <rect x="45" y="20" width="120" height="135" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <circle cx="75" cy="50" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
        <circle cx="135" cy="50" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
        <text x="105" y="169" text-anchor="middle" font-size="11.5" font-weight="700">よこ 20cm（半径 5cm）</text>
      `, "長方形に円をならべる図");
    }
    if (opts.folded) {
      return wrap(250, 170, `
        <rect x="45" y="34" width="160" height="92" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4,3"/>
        <polygon points="45,34 205,34 125,126 45,126" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <polygon points="45,34 205,34 150,80" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      `, "長方形を折り返した図");
    }
    if (opts.pbcEquilateral) {
      return wrap(220, 175, `
        <rect x="45" y="24" width="130" height="130" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <polygon points="45,154 175,154 110,41" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2"/>
        <line x1="45" y1="24" x2="110" y2="41" stroke="#2563eb" stroke-width="2"/>
        <line x1="175" y1="24" x2="110" y2="41" stroke="#2563eb" stroke-width="2"/>
        <text x="36" y="22" font-size="12" font-weight="800">A</text><text x="36" y="160" font-size="12" font-weight="800">B</text>
        <text x="180" y="160" font-size="12" font-weight="800">C</text><text x="180" y="22" font-size="12" font-weight="800">D</text>
        <text x="110" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">P</text>
      `, "正方形と正三角形PBC");
    }
    const w = opts.isSq ? 120 : 160;
    const h = opts.isSq ? 120 : 96;
    const x = (250 - w) / 2;
    const y = (160 - h) / 2;
    let extra = "";
    if (opts.diag) extra += `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y + h}" stroke="#dc2626" stroke-width="2"/>`;
    if (opts.movingP) {
      extra += `<polygon points="${x},${y} ${x},${y + h} ${x + w * 0.65},${y + h}" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>`;
      extra += `<circle cx="${x + w * 0.65}" cy="${y + h}" r="4" fill="#dc2626"/><text x="${x + w * 0.65}" y="${y + h + 15}" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">P</text>`;
    }
    return wrap(250, 172, `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
      ${extra}
      ${opts.w ? `<text x="125" y="${y + h + 17}" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.w)}</text>` : ""}
      ${opts.h ? `<text x="${x - 8}" y="${y + h / 2 + 4}" text-anchor="end" font-size="12" font-weight="700">${esc(opts.h)}</text>` : ""}
    `, opts.cap || (opts.isSq ? "正方形の 図" : "長方形の 図"));
  }

  function svgQuad(kind, opts = {}) {
    if (kind === "trapezoid") {
      return wrap(260, 175, `
        <polygon points="75,32 175,32 215,136 45,136" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        ${opts.diags ? `<line x1="75" y1="32" x2="215" y2="136" stroke="#64748b" stroke-width="1.5"/><line x1="175" y1="32" x2="45" y2="136" stroke="#64748b" stroke-width="1.5"/><line x1="60" y1="84" x2="195" y2="84" stroke="#dc2626" stroke-width="2.2"/><text x="130" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">EF</text>` : `<line x1="88" y1="32" x2="88" y2="136" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/><text x="94" y="88" font-size="12" font-weight="700" fill="#dc2626">${esc(opts.h || "")}</text>`}
        ${opts.top ? `<text x="125" y="24" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.top)}</text>` : ""}
        ${opts.bot ? `<text x="130" y="155" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.bot)}</text>` : ""}
      `, "台形の 図");
    }
    if (kind === "rhombus") {
      return wrap(250, 175, `
        <polygon points="125,22 205,86 125,150 45,86" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="125" y1="22" x2="125" y2="150" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="45" y1="86" x2="205" y2="86" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
        ${opts.d1 ? `<text x="155" y="80" font-size="12" font-weight="700" fill="#dc2626">${esc(opts.d1)}</text>` : ""}
        ${opts.d2 ? `<text x="132" y="55" font-size="12" font-weight="700" fill="#2563eb">${esc(opts.d2)}</text>` : ""}
      `, "ひし形の 図");
    }
    if (kind === "boomerang") {
      return wrap(240, 175, `
        <polygon points="120,22 50,152 120,104 190,152" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        <text x="120" y="16" text-anchor="middle" font-size="12" font-weight="800">A (38°)</text>
        <text x="42" y="162" font-size="12" font-weight="800">B (42°)</text>
        <text x="195" y="162" font-size="12" font-weight="800">C (29°)</text>
        <text x="120" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">∠ADC = ?</text>
      `, "ブーメラン型の四角形");
    }
    if (kind === "star") {
      return wrap(220, 180, `
        <polygon points="110,16 135,152 28,68 192,68 85,152" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      `, "星形五角形（五芒星）");
    }
    // 平行四辺形
    let extra = "";
    if (opts.diags) {
      extra += `<line x1="75" y1="34" x2="180" y2="136" stroke="#2563eb" stroke-width="1.6"/><line x1="215" y1="34" x2="40" y2="136" stroke="#2563eb" stroke-width="1.6"/><circle cx="127" cy="85" r="3" fill="#dc2626"/><text x="127" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">O</text>`;
    }
    if (opts.halfTri) {
      extra += `<polygon points="40,136 180,136 135,34" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="135" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">P</text>`;
    }
    if (opts.ang) {
      extra += `<text x="72" y="128" font-size="12" font-weight="800" fill="#2563eb">${esc(opts.ang)}</text><text x="166" y="128" font-size="12" font-weight="800" fill="#dc2626">?</text>`;
    }
    if (opts.h) {
      extra += `<line x1="92" y1="34" x2="92" y2="136" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/><text x="98" y="88" font-size="12" font-weight="700" fill="#dc2626">${esc(opts.h)}</text>`;
    }
    return wrap(260, 172, `
      <polygon points="75,34 215,34 180,136 40,136" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
      ${extra}
      ${opts.b ? `<text x="110" y="155" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.b)}</text>` : ""}
    `, opts.cap || "平行四辺形の 図");
  }

  function svgParallelAngles(kind) {
    if (kind === "straight180") {
      return wrap(250, 145, `
        <line x1="25" y1="110" x2="225" y2="110" stroke="#1e293b" stroke-width="2.5"/>
        <line x1="125" y1="110" x2="188" y2="38" stroke="#2563eb" stroke-width="2.2"/>
        <text x="155" y="100" font-size="13" font-weight="800" fill="#2563eb">65°</text>
        <text x="86" y="96" font-size="13" font-weight="800" fill="#dc2626">?</text>
      `, "一直線（180°）と角");
    }
    if (kind === "zigzag") {
      return wrap(260, 165, `
        <line x1="25" y1="36" x2="235" y2="36" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="25" y1="132" x2="235" y2="132" stroke="#1e293b" stroke-width="2.2"/>
        <polyline points="85,36 165,82 95,132" fill="none" stroke="#2563eb" stroke-width="2.4"/>
        <text x="112" y="52" font-size="12" font-weight="800" fill="#2563eb">35°</text>
        <text x="132" y="87" text-anchor="end" font-size="12" font-weight="800" fill="#0f766e">82°</text>
        <text x="122" y="125" font-size="12" font-weight="800" fill="#dc2626">x</text>
        <text x="20" y="39" font-size="11" font-weight="700">l</text><text x="20" y="135" font-size="11" font-weight="700">m</text>
      `, "平行線の間の折れ線");
    }
    return wrap(260, 160, `
      <line x1="25" y1="44" x2="235" y2="44" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="25" y1="116" x2="235" y2="116" stroke="#1e293b" stroke-width="2.2"/>
      <polygon points="75,44 195,44 150,116 90,116" fill="none"/>
      <polygon points="155,44 90,116 175,116" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <polygon points="110,44 90,116 175,116" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="2"/>
      <text x="155" y="36" font-size="11.5" font-weight="800">A</text><text x="110" y="36" font-size="11.5" font-weight="800">D</text>
      <text x="84" y="132" font-size="11.5" font-weight="800">B</text><text x="175" y="132" font-size="11.5" font-weight="800">C</text>
    `, "平行線と三角形（等積変形）");
  }

  function svgPolygon(n, opts = {}) {
    const cx = 115, cy = 88, r = 64;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n - Math.PI / 2;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    const pStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    let extra = "";
    if (opts.circumcircle) {
      extra += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
      if (opts.showRadius) {
        extra += `<line x1="${cx}" y1="${cy}" x2="${pts[0][0].toFixed(1)}" y2="${pts[0][1].toFixed(1)}" stroke="#dc2626" stroke-width="1.8"/>`;
        extra += `<line x1="${cx}" y1="${cy}" x2="${pts[1][0].toFixed(1)}" y2="${pts[1][1].toFixed(1)}" stroke="#dc2626" stroke-width="1.8"/>`;
      }
    }
    return wrap(230, 176, `
      ${extra}
      <polygon points="${pStr}" fill="#eff6ff" fill-opacity="0.7" stroke="#1e293b" stroke-width="2"/>
      ${opts.label ? `<text x="115" y="169" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.label)}</text>` : ""}
    `, opts.cap || `正${n}角形の 図`);
  }

  // ===== 5. 円・おうぎ形・円周角・接線・方べき =====
  function svgCircle(mode, opts = {}) {
    if (mode === "sector") {
      // 扇形 (中心(70,130), 半径90)
      return wrap(240, 172, `
        <path d="M70,130 L165,130 A95,95 0 0,0 118,48 Z" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        ${opts.r ? `<text x="118" y="148" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.r)}</text>` : ""}
        ${opts.deg ? `<text x="98" y="114" font-size="12" font-weight="800" fill="#2563eb">${esc(opts.deg)}</text>` : ""}
      `, "おうぎ形の 図");
    }
    if (mode === "semicircle") {
      return wrap(240, 145, `
        <path d="M40,115 A80,80 0 0,1 200,115 Z" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>
        ${opts.tri ? `<polyline points="40,115 95,39 200,115" fill="none" stroke="#2563eb" stroke-width="2"/><text x="32" y="122" font-size="12" font-weight="800">A</text><text x="204" y="122" font-size="12" font-weight="800">B</text><text x="92" y="30" font-size="12" font-weight="800" fill="#2563eb">C</text>` : ""}
        ${opts.d ? `<text x="120" y="134" text-anchor="middle" font-size="12" font-weight="700">${esc(opts.d)}</text>` : ""}
      `, opts.cap || "半円の 図");
    }
    if (mode === "inscribedAngle") {
      return wrap(220, 176, `
        <circle cx="110" cy="88" r="64" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <polyline points="62,130 110,88 158,130" fill="none" stroke="#dc2626" stroke-width="2"/>
        <polyline points="62,130 92,27 158,130" fill="none" stroke="#2563eb" stroke-width="2"/>
        <circle cx="110" cy="88" r="3" fill="#0f172a"/>
        <text x="110" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">110°</text>
        <text x="95" y="49" font-size="11.5" font-weight="800" fill="#2563eb">?</text>
      `, "中心角と円周角");
    }
    if (mode === "cyclicQuad") {
      return wrap(220, 176, `
        <circle cx="110" cy="88" r="64" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <polygon points="75,34 52,116 142,144 170,74" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
        ${opts.diagBD ? `<line x1="52" y1="116" x2="170" y2="74" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>` : ""}
        <text x="68" y="28" font-size="11.5" font-weight="800">A</text><text x="40" y="122" font-size="11.5" font-weight="800">B</text>
        <text x="148" y="158" font-size="11.5" font-weight="800">C</text><text x="176" y="74" font-size="11.5" font-weight="800">D</text>
      `, "円に内接する四角形ABCD");
    }
    if (mode === "tangentChord") {
      return wrap(230, 175, `
        <circle cx="115" cy="76" r="56" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <line x1="40" y1="132" x2="190" y2="132" stroke="#1e293b" stroke-width="2.2"/>
        <polygon points="115,132 162,46 66,50" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
        <text x="115" y="148" text-anchor="middle" font-size="11.5" font-weight="800">A</text><text x="184" y="148" font-size="11.5" font-weight="800">T</text>
        <text x="169" y="45" font-size="11.5" font-weight="800">B</text><text x="54" y="48" font-size="11.5" font-weight="800">C</text>
        <text x="144" y="126" font-size="11" font-weight="800" fill="#dc2626">62°</text>
      `, "接弦定理の 図");
    }
    if (mode === "twoTangents") {
      return wrap(250, 170, `
        <circle cx="90" cy="85" r="52" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <line x1="215" y1="85" x2="112" y2="38" stroke="#2563eb" stroke-width="2"/>
        <line x1="215" y1="85" x2="112" y2="132" stroke="#2563eb" stroke-width="2"/>
        <line x1="90" y1="85" x2="112" y2="38" stroke="#64748b" stroke-dasharray="4,3"/>
        <line x1="90" y1="85" x2="112" y2="132" stroke="#64748b" stroke-dasharray="4,3"/>
        <text x="80" y="88" font-size="12" font-weight="800">O</text>
        <text x="220" y="89" font-size="12" font-weight="800">P (50°)</text>
        <text x="112" y="30" font-size="11.5" font-weight="800">A</text><text x="112" y="147" font-size="11.5" font-weight="800">B</text>
      `, "円と2本の接線");
    }
    if (mode === "twoCircles") {
      return wrap(260, 165, `
        <circle cx="75" cy="90" r="46" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <circle cx="152" cy="105" r="31" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <line x1="55" y1="47" x2="178" y2="85" stroke="#dc2626" stroke-width="2.2"/>
        <text x="68" y="39" font-size="11.5" font-weight="800" fill="#dc2626">A</text>
        <text x="166" y="75" font-size="11.5" font-weight="800" fill="#dc2626">B</text>
      `, "外接する2つの円と共通外接線");
    }
    if (mode === "threeCans") {
      return wrap(260, 156, `
        <path d="M 108,126 L 152,126 A 24,24 0 0,0 172.8,90 L 150.8,52 A 24,24 0 0,0 109.2,52 L 87.2,90 A 24,24 0 0,0 108,126 Z" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="2.6"/>
        <circle cx="108" cy="102" r="22" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <circle cx="152" cy="102" r="22" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <circle cx="130" cy="64" r="22" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <text x="108" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">10cm</text>
      `, "3本の円柱の缶を ひもで1周 結ぶ図");
    }
    if (mode === "powerIn") {
      return wrap(220, 172, `
        <circle cx="110" cy="86" r="64" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <line x1="56" y1="54" x2="164" y2="118" stroke="#2563eb" stroke-width="2"/>
        <line x1="64" y1="126" x2="152" y2="42" stroke="#0f766e" stroke-width="2"/>
        <circle cx="102" cy="84" r="3.5" fill="#dc2626"/>
        <text x="104" y="74" font-size="11.5" font-weight="800" fill="#dc2626">P</text>
        <text x="48" y="50" font-size="11" font-weight="800">A</text><text x="168" y="124" font-size="11" font-weight="800">B</text>
        <text x="54" y="136" font-size="11" font-weight="800">C</text><text x="156" y="40" font-size="11" font-weight="800">D</text>
      `, "方べきの定理（2弦の交点）");
    }
    if (mode === "powerOut") {
      return wrap(250, 170, `
        <circle cx="155" cy="88" r="52" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <line x1="30" y1="114" x2="132" y2="38" stroke="#dc2626" stroke-width="2"/>
        <line x1="30" y1="114" x2="206" y2="96" stroke="#2563eb" stroke-width="2"/>
        <text x="20" y="120" font-size="12" font-weight="800">P</text><text x="128" y="31" font-size="12" font-weight="800" fill="#dc2626">T</text>
        <text x="98" y="102" font-size="11.5" font-weight="800" fill="#2563eb">A</text><text x="208" y="99" font-size="11.5" font-weight="800" fill="#2563eb">B</text>
      `, "方べきの定理（接線と割線）");
    }
    // 通常円（半径/直径）
    return wrap(220, 170, `
      <circle cx="110" cy="85" r="60" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
      <circle cx="110" cy="85" r="3" fill="#0f172a"/>
      ${opts.chord ? `<line x1="65" y1="45" x2="155" y2="45" stroke="#2563eb" stroke-width="2.4"/><line x1="110" y1="85" x2="110" y2="45" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="110" y1="85" x2="155" y2="45" stroke="#0f766e" stroke-width="1.8"/><text x="115" y="68" font-size="11" font-weight="700" fill="#dc2626">3cm</text><text x="142" y="72" font-size="11" font-weight="700" fill="#0f766e">5cm</text>` : opts.diam ? `<line x1="50" y1="85" x2="170" y2="85" stroke="#2563eb" stroke-width="2.2"/><text x="110" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">${esc(opts.diam)}</text>` : `<line x1="110" y1="85" x2="170" y2="85" stroke="#2563eb" stroke-width="2.2"/><text x="140" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">${esc(opts.r || "")}</text>`}
    `, opts.cap || "円の 図");
  }

  // ===== 6. 座標・グラフ・統計図 =====
  function svgCoord(mode, cap) {
    const axes = `
      <line x1="20" y1="90" x2="220" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="110" y1="12" x2="110" y2="168" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="215" y="102" font-size="10.5" fill="#64748b">x</text>
      <text x="115" y="20" font-size="10.5" fill="#64748b">y</text>
      <text x="98" y="102" font-size="10.5" fill="#64748b">O</text>
    `;
    if (mode === "parabolaLine") {
      return wrap(240, 178, `${axes}
        <path d="M52,22 Q110,162 168,22" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <line x1="45" y1="120" x2="195" y2="30" stroke="#dc2626" stroke-width="2"/>
      `, cap || "放物線と直線のグラフ");
    }
    if (mode === "twoParabola") {
      return wrap(240, 178, `${axes}
        <path d="M52,22 Q110,158 168,22" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <path d="M52,158 Q110,22 168,158" fill="none" stroke="#0f766e" stroke-width="2.2"/>
      `, cap || "2つの放物線のグラフ");
    }
    if (mode === "twoLines") {
      return wrap(240, 178, `${axes}
        <polygon points="75,90 110,36 165,90" fill="#fef3c7" stroke="none"/>
        <line x1="55" y1="122" x2="132" y2="14" stroke="#2563eb" stroke-width="2"/>
        <line x1="90" y1="16" x2="190" y2="112" stroke="#dc2626" stroke-width="2"/>
      `, cap || "2直線とx軸が囲む図");
    }
    return wrap(240, 178, `${axes}
      <circle cx="110" cy="90" r="48" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="65" y1="130" x2="185" y2="35" stroke="#dc2626" stroke-width="2"/>
    `, cap || "円と直線の座標図");
  }

  function svgChart(mode) {
    if (mode === "boxplot") {
      return wrap(270, 120, `
        <line x1="25" y1="90" x2="245" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="45" y1="45" x2="90" y2="45" stroke="#1e293b" stroke-width="2"/>
        <line x1="45" y1="34" x2="45" y2="56" stroke="#1e293b" stroke-width="2"/>
        <rect x="90" y="28" width="85" height="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <line x1="130" y1="28" x2="130" y2="62" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="175" y1="45" x2="225" y2="45" stroke="#1e293b" stroke-width="2"/>
        <line x1="225" y1="34" x2="225" y2="56" stroke="#1e293b" stroke-width="2"/>
        <text x="45" y="76" text-anchor="middle" font-size="10" font-weight="700">最小</text>
        <text x="90" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">Q1</text>
        <text x="130" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">中央値</text>
        <text x="175" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">Q3</text>
        <text x="225" y="76" text-anchor="middle" font-size="10" font-weight="700">最大</text>
      `, "箱ひげ図の仕組み");
    }
    if (mode === "tiles") {
      return wrap(240, 125, `
        <polygon points="35,95 95,95 35,35" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
        <polygon points="95,35 95,95 35,35" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <text x="65" y="114" text-anchor="middle" font-size="11.5" font-weight="700">2まいで 四角が 1つ</text>
        <polygon points="150,95 200,95 150,45" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
        <polygon points="165,45 215,95 215,45" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      `, "いろいたの 図");
    }
    if (mode === "bar") {
      return wrap(240, 150, `
        <line x1="40" y1="20" x2="40" y2="120" stroke="#1e293b" stroke-width="2"/>
        <line x1="40" y1="120" x2="215" y2="120" stroke="#1e293b" stroke-width="2"/>
        <rect x="65" y="34" width="28" height="86" fill="#60a5fa" stroke="#2563eb"/>
        <rect x="115" y="68" width="28" height="52" fill="#93c5fd" stroke="#2563eb"/>
        <rect x="165" y="50" width="28" height="70" fill="#93c5fd" stroke="#2563eb"/>
        <text x="34" y="36" text-anchor="end" font-size="10.5" font-weight="700">7めもり</text>
        <text x="34" y="122" text-anchor="end" font-size="10.5" font-weight="700">0</text>
      `, "ぼうグラフの イメージ");
    }
    // マッチ棒
    return wrap(260, 110, `
      <rect x="30" y="30" width="42" height="42" fill="none" stroke="#d97706" stroke-width="3"/>
      <rect x="72" y="30" width="42" height="42" fill="none" stroke="#d97706" stroke-width="3"/>
      <rect x="114" y="30" width="42" height="42" fill="none" stroke="#d97706" stroke-width="3"/>
      <text x="185" y="56" font-size="13" font-weight="800" fill="#334155">・・・（n個）</text>
    `, "マッチ棒の 正方形");
  }

  // ===== 7. 問題IDと図形のマッピング =====
  const BUILDERS = {
    // 11級
    s11_35: () => svgClock(3, 0, "このとけいは なんじ？"),
    s11_36: () => svgClock(8, 30, "このとけいは なんじ なんふん？"),
    s11_39: () => svgBox3D("", "", "", { isCube: true, cap: "サイコロの かたち" }),
    s11_40: () => svgTriangle({ cap: "まっすぐな 3ぼんの せん" }),
    s11_42: () => svgClock(12, 30, "ながいはりが 12 から 6 まで うごく図"),
    s11_50: () => svgChart("tiles"),
    // 10級
    s10_41: () => svgRectSquare({ isSq: true, cap: "4つの かどが 直角で 4へんが おなじ" }),
    s10_42: () => svgTriangle({ cap: "この三角形の ちょう点と へん" }),
    s10_43: () => svgBox3D("", "", "", { showVertices: true, cap: "このはこ（直方体）の 図" }),
    s10_44: () => svgTriangle({ type: "right", cap: "直角が 1つある 三角形" }),
    // 9級
    s9_33: () => svgCircle("radius", { r: "6cm", cap: "半径 6cm の 円" }),
    s9_34: () => svgCircle("diam", { diam: "18cm", cap: "直径 18cm の 円" }),
    s9_35: () => svgTriangle({ type: "eq", side: "5cm", cap: "3へんが すべて 5cm" }),
    s9_36: () => svgTriangle({ left: "5cm", right: "5cm", base: "7cm", cap: "二等辺三角形の 図" }),
    s9_37: () => svgTriangle({ type: "eq", ang: "?", cap: "正三角形の 角" }),
    s9_38: () => svgSphere("", { cap: "どこから 見ても 円に 見える 立体" }),
    s9_39: () => svgRectSquare({ packedCircles: true }),
    s9_40: () => svgChart("bar"),
    s9_41: () => svgTriangle({ type: "eq", cap: "二等辺三角形の 図" }),
    // 8級
    s8_32: () => svgParallelAngles("straight180"),
    s8_33: () => svgTriangle({ angA: "?", angB: "48°", angC: "72°", cap: "三角形の 3つの角" }),
    s8_34: () => svgQuad("parallelogram", { cap: "向かい合う 2組の辺が 平行" }),
    s8_35: () => svgQuad("rhombus", { cap: "4つの 辺の長さが 等しい 四角形" }),
    s8_36: () => svgQuad("parallelogram", { ang: "110°", cap: "平行四辺形の 角" }),
    s8_37: () => svgRectSquare({ w: "12cm", h: "7cm", cap: "長方形の 面積" }),
    s8_38: () => svgRectSquare({ isSq: true, w: "まわり 36cm", cap: "正方形の 図" }),
    s8_41: () => svgRectSquare({ lShape: true }),
    s8_43: () => svgBox3D("", "", "", { cap: "直方体の 面の 位置関係" }),
    s8_44: () => svgBox3D("", "", "", { cap: "直方体の 1つの面と 垂直な辺" }),
    // 7級
    s7_29: () => svgTriangle({ base: "10cm", height: "7cm", cap: "底辺 10cm、高さ 7cm の 三角形" }),
    s7_30: () => svgQuad("parallelogram", { b: "9cm", h: "6cm", cap: "底辺 9cm、高さ 6cm の 平行四辺形" }),
    s7_31: () => svgQuad("trapezoid", { top: "5cm", bot: "9cm", h: "4cm" }),
    s7_32: () => svgQuad("rhombus", { d1: "10cm", d2: "8cm" }),
    s7_33: () => svgTriangle({ base: "12cm", height: "?", cap: "面積 48cm² の 三角形" }),
    s7_34: () => svgPolygon(5, { cap: "五角形の 内角の和" }),
    s7_35: () => svgPolygon(6, { cap: "正六角形の 1つの内角" }),
    s7_36: () => svgCircle("diam", { diam: "10cm", cap: "直径 10cm の 円" }),
    s7_37: () => svgCircle("radius", { r: "5cm", cap: "半径 5cm の 円" }),
    s7_38: () => svgCircle("diam", { diam: "?", cap: "円周 18.84cm の 円" }),
    s7_39: () => svgBox3D("5cm", "4cm", "6cm", { cap: "直方体の 体積" }),
    s7_40: () => svgBox3D("5cm", "", "", { isCube: true, cap: "1辺 5cm の 立方体" }),
    s7_41: () => svgBox3D("10cm", "10cm", "?", { cap: "1L の 水が はいる 直方体" }),
    s7_42: () => svgPrism("penta"),
    s7_49: () => svgPolygon(6, { circumcircle: true, showRadius: true, label: "正六角形の1辺 6cm", cap: "円に内接する 正六角形" }),
    // 6級
    s6_23: () => svgRectSquare({ isSq: true, diag: true, cap: "正方形の 対称の軸" }),
    s6_24: () => svgQuad("parallelogram", { diags: true, cap: "平行四辺形の 対称性" }),
    s6_25: () => svgTriangle({ base: "6cm → 2倍", height: "4cm", cap: "2倍に拡大する 三角形" }),
    s6_27: () => svgCircle("radius", { r: "4cm", cap: "半径 4cm の 円" }),
    s6_28: () => svgCircle("semicircle", { d: "直径 20cm", cap: "直径 20cm の 半円" }),
    s6_29: () => svgRectSquare({ circleInSquare: true }),
    s6_30: () => svgPrism("tri", "底面積 18cm²", "高さ 7cm"),
    s6_31: () => svgCylinder("半径 3cm", "高さ 10cm", { cap: "円柱の 体積" }),
    s6_32: () => svgQuad("rhombus", { d1: "8cm", d2: "6cm", cap: "底面の ひし形（高さ 5cm の四角柱）" }),
    // 5級
    s5_1_43: () => svgCircle("sector", { r: "6cm", deg: "120°" }),
    s5_1_44: () => svgCircle("sector", { r: "6cm", deg: "120°" }),
    s5_1_45: () => svgSphere("4cm", { cap: "半径 4cm の 球" }),
    s5_1_46: () => svgCone("3cm", "5cm", "", { cap: "半径 3cm・高さ 5cm の円錐" }),
    s5_1_47: () => svgPyramid("square", "", ""),
    s5_2_26: () => svgRectSquare({ movingP: true, w: "BC = 10cm", h: "AB = 6cm", cap: "長方形ABCDの 辺BC上を動く点P" }),
    s5_2_37: () => svgCircle("sector", { r: "8cm", deg: "?" }),
    s5_2_38: () => svgCone("3cm", "", "母線 9cm", { cap: "母線 9cm・底面の半径 3cm の円錐" }),
    s5_2_39: () => svgCone("3cm", "", "母線 9cm", { cap: "上の円錐（母線 9cm・半径 3cm）" }),
    s5_2_40: () => svgBox3D("6cm", "", "", { isCube: true, showCornerCut: true, cap: "角を切り落とした三角錐" }),
    s5_2_43: () => svgRectSquare({ w: "5cm", h: "軸 4cm", cap: "縦の辺を軸に回転する長方形" }),
    s5_2_44: () => svgBox3D("", "", "", { cap: "直方体の ねじれの位置" }),
    s5_2_45: () => svgChart("match"),
    s5_2_50: () => svgCircle("threeCans"),
    // 4級
    s4_1_37: () => svgPolygon(10, { cap: "十角形の 内角の和" }),
    s4_1_38: () => svgPolygon(12, { cap: "正十二角形の 外角" }),
    s4_1_41: () => svgTriangle({ extC: true, angA: "42°", angB: "68°", cap: "三角形の 外角" }),
    s4_1_42: () => svgTriangle({ angA: "36°", cap: "二等辺三角形の 底角" }),
    s4_1_44: () => svgQuad("parallelogram", { diags: true, cap: "平行四辺形ABCD と 対角線の交点O" }),
    s4_1_50: () => svgParallelAngles("equalArea"),
    s4_2_06: () => svgCylinder("r / 2r", "h / (1/2)h", { cap: "円柱A と 円柱B の比較イメージ" }),
    s4_2_21: () => svgCoord("twoLines", "2直線と x軸で囲まれる三角形"),
    s4_2_28: () => svgRectSquare({ movingP: true, w: "BC = 6cm", h: "AB = 4cm", cap: "周上を動く点Pと △APD" }),
    s4_2_31: () => svgParallelAngles("zigzag"),
    s4_2_32: () => svgQuad("boomerang"),
    s4_2_33: () => svgQuad("star"),
    s4_2_34: () => svgQuad("parallelogram", { diags: true, cap: "平行四辺形ABCD の対角線" }),
    s4_2_35: () => svgRectSquare({ folded: true }),
    s4_2_36: () => svgTriangle({ angA: "70°", cap: "角の二等分線の交点 I" }),
    s4_2_38: () => svgQuad("parallelogram", { halfTri: true, cap: "平行四辺形ABCD と △PBC" }),
    s4_2_39: () => svgQuad("trapezoid", { diags: true, cap: "台形ABCD と 対角線の交点O" }),
    s4_2_40: () => svgTriangle({ type: "eq", ceva: true, cap: "正三角形ABC（BD = CE）" }),
    s4_2_41: () => svgChart("boxplot"),
    s4_2_43: () => svgChart("boxplot"),
    s4_2_50: () => svgTriangle({ type: "eq", mid: true, cap: "各辺の中点を結ぶ正三角形" }),
    // 3級
    s3_1_43: () => svgTriangle({ type: "deParallel", m: true, bc: "14cm", cap: "中点連結定理" }),
    s3_1_44: () => svgTriangle({ type: "deParallel", l1: "4cm", l2: "6cm", de: "6cm", bc: "?", cap: "DE // BC の相似な三角形" }),
    s3_1_45: () => svgCircle("inscribedAngle"),
    s3_1_46: () => svgCircle("semicircle", { tri: true, cap: "直径ABと円周角 ∠ACB" }),
    s3_1_47: () => svgTriangle({ type: "right", a: "5cm", b: "12cm", c: "?", cap: "直角三角形の斜辺" }),
    s3_1_48: () => svgTriangle({ type: "right", a: "4cm", b: "?", c: "8cm", cap: "直角三角形の残りの1辺" }),
    s3_1_49: () => svgRectSquare({ isSq: true, diag: true, w: "6cm", cap: "正方形の対角線" }),
    s3_2_06: () => svgRectSquare({ roadRect: true, w: "1辺 r", h: "幅 a", cap: "正方形の土地のまわりの道" }),
    s3_2_11: () => svgRectSquare({ roadRect: true, w: "18m", h: "12m", cap: "縦横に道をつけた長方形の土地" }),
    s3_2_17: () => svgTriangle({ type: "right", c: "17cm", cap: "斜辺 17cm の直角三角形" }),
    s3_2_19: () => svgTriangle({ type: "right", v: ["A", "B", "C"], a: "12cm", b: "16cm", cap: "点P, Qが動く直角三角形ABC" }),
    s3_2_22: () => svgCoord("parabolaLine", "放物線 y=1/2 x² と 直線 y=x+4"),
    s3_2_24: () => svgCoord("twoParabola", "2つの放物線"),
    s3_2_31: () => svgQuad("parallelogram", { diags: true, cap: "平行四辺形ABCDの辺CDの中点M" }),
    s3_2_32: () => svgQuad("trapezoid", { top: "4cm", bot: "10cm", diags: true }),
    s3_2_34: () => svgCircle("cyclicQuad"),
    s3_2_35: () => svgCircle("tangentChord"),
    s3_2_36: () => svgCircle("twoTangents"),
    s3_2_37: () => svgTriangle({ type: "eq", side: "8cm", cap: "1辺 8cm の正三角形" }),
    s3_2_38: () => svgBox3D("4cm", "", "", { isCube: true, showDiag: true, cap: "立方体の対角線" }),
    s3_2_39: () => svgCone("5cm", "?", "母線 13cm", { cap: "底面半径 5cm・母線 13cm の円錐" }),
    s3_2_40: () => svgCircle("chord", { chord: true, cap: "中心からの距離 3cm と 弦AB" }),
    s3_2_42: () => svgPyramid("square", "6cm", "6cm"),
    s3_2_43: () => svgCone("3cm", "", "母線 12cm", { showString: true, cap: "円錐の側面を1周する最短のひも" }),
    s3_2_44: () => svgSphere("10cm", { sliceDist: "6cm", cap: "球の平面による切り口" }),
    s3_2_45: () => svgCircle("twoCircles"),
    s3_2_50: () => svgTriangle({ type: "right", v: ["A", "C", "B"], a: "6cm", b: "8cm", c: "10cm", showAlt: true, cap: "直角三角形ABC と 垂線CH" }),
    // 準2級
    spre2_1_32: () => svgTriangle({ left: "3", right: "5", base: "a = ?", angA: "60°", cap: "余弦定理の △ABC" }),
    spre2_1_34: () => svgTriangle({ left: "6", right: "4", base: "", angA: "120°", cap: "△ABC（C = 120°）" }),
    spre2_1_35: () => svgTriangle({ left: "5", right: "6", base: "7", cap: "3辺 5, 6, 7 の三角形" }),
    spre2_1_38: () => svgPolygon(8, { circumcircle: true, showRadius: true, label: "半径 10 の円に内接する正八角形", cap: "円に内接する正八角形" }),
    spre2_2_13: () => svgCircle("cyclicQuad", { diagBD: true }),
    spre2_2_14: () => svgCircle("cyclicQuad", { diagBD: true }),
    spre2_2_15: () => svgTriangle({ left: "5", right: "6", base: "7", cap: "3辺 5, 7, 6 の△ABC と内接円" }),
    spre2_2_17: () => svgTriangle({ type: "ceva" }),
    spre2_2_18: () => svgTriangle({ type: "menelaus" }),
    spre2_2_19: () => svgCircle("powerIn"),
    spre2_2_20: () => svgCircle("powerOut"),
    spre2_2_21: () => svgPyramid("tetra", "6"),
    spre2_2_22: () => svgTriangle({ left: "6", right: "4", angA: "60°", bisector: true, cap: "∠A の二等分線 AD" }),
    spre2_2_25: () => svgCircle("twoCircles"),
    spre2_2_28: () => svgBox3D("4", "3", "12", { showDiag: true, cap: "3辺 3, 4, 12 の直方体と対角線" }),
    spre2_2_50: () => svgRectSquare({ pbcEquilateral: true }),
    // 2級
    s2_1_10: () => svgCoord("circleLine", "x軸に接する円"),
    s2_1_33: () => svgCoord("parabolaLine", "放物線 y=x² と 直線 y=2x+3"),
    s2_1_38: () => svgCoord("twoParabola", "2つの放物線で囲まれた面積"),
    s2_2_04: () => svgCoord("circleLine", "円外からの2接線と極線AB"),
    s2_2_05: () => svgCoord("circleLine", "円 x²+y²=4 と 直線 y=x+k"),
    s2_2_18: () => svgCylinder("", "", { inSphere: true }),
    s2_2_42: () => svgPyramid("oabc", "")
  };

  window.getSukenDiagramSvg = function (item) {
    if (!item || !item.id) return "";
    const fn = BUILDERS[item.id];
    return typeof fn === "function" ? fn() : "";
  };
})();
