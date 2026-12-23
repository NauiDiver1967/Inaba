/**
 * 全教科共通 英語UI準拠ポータルコントローラー
 * Japanese/index.html, social/index.html, math/index.html, science/index.html から利用する。
 */
(function () {
  window.initSubjectPortal = function (subjectId) {
    const catalog = window.INABA_CATALOG && window.INABA_CATALOG[subjectId];
    const bank = window.INABA_AI_BANK;
    if (!catalog || !bank) return;

    const SEL_KEY = `inaba_portal_sel_${subjectId}_v1`;
    const el = {
      unitGrid: document.getElementById("unitGrid"),
      optionsPanelTitle: document.getElementById("optionsPanelTitle"),
      levelsWrap: document.getElementById("levelsWrap"),
      countsWrap: document.getElementById("countsWrap"),
      sourceLocalDesc: document.getElementById("sourceLocalDesc"),
      sourceSavedDesc: document.getElementById("sourceSavedDesc"),
      sourceSavedRadio: document.getElementById("sourceSavedRadio"),
      geminiBox: document.getElementById("geminiBox"),
      apiKeyInput: document.getElementById("apiKeyInput"),
      deleteApiKeyBtn: document.getElementById("deleteApiKeyBtn"),
      apiKeyStatus: document.getElementById("apiKeyStatus"),
      deviceKeyBanner: document.getElementById("deviceKeyBanner"),
      deviceKeyBannerText: document.getElementById("deviceKeyBannerText"),
      deleteDeviceApiKeyBtn: document.getElementById("deleteDeviceApiKeyBtn"),
      bankSummaryText: document.getElementById("bankSummaryText"),
      exportBankBtn: document.getElementById("exportBankBtn"),
      importBankBtn: document.getElementById("importBankBtn"),
      importBankInput: document.getElementById("importBankInput"),
      clearUnitBankBtn: document.getElementById("clearUnitBankBtn"),
      launchBtn: document.getElementById("launchBtn"),
      directLinks: document.getElementById("directLinks")
    };

    let savedSel = {};
    try {
      savedSel = JSON.parse(localStorage.getItem(SEL_KEY) || "{}") || {};
    } catch (_) {
      savedSel = {};
    }

    let selectedUnitId = (savedSel.unitId && catalog.units.some(u => u.id === savedSel.unitId))
      ? savedSel.unitId
      : catalog.units[0].id;
    let selectedSource = ["local", "saved", "gemini"].includes(savedSel.source) ? savedSel.source : "local";
    let unitLevels = savedSel.unitLevels || {};
    let unitParts = savedSel.unitParts || {};
    let unitCounts = savedSel.unitCounts || {};

    // 単元ごとの下位項目（例：漢字検定の級の下に並ぶ「手書き・読み・部首・類義語対義語・四字熟語」）用コンテナ
    const levelsSubGroup = el.levelsWrap ? el.levelsWrap.closest(".sub-group") : null;
    const partsSubGroup = document.createElement("div");
    partsSubGroup.className = "sub-group hidden";
    partsSubGroup.innerHTML = '<span class="sub-label">対策項目（分野）を選ぶ</span><div class="choice-row choice-row-3"></div>';
    if (levelsSubGroup && levelsSubGroup.parentNode) {
      levelsSubGroup.after(partsSubGroup);
    }
    const partsLabelEl = partsSubGroup.querySelector(".sub-label");
    const partsWrapEl = partsSubGroup.querySelector(".choice-row");

    function persistSel() {
      try {
        localStorage.setItem(SEL_KEY, JSON.stringify({
          unitId: selectedUnitId,
          source: selectedSource,
          unitLevels,
          unitParts,
          unitCounts
        }));
      } catch (_) { /* ignore */ }
    }

    function esc(s) {
      return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function getUnit(id) {
      return catalog.units.find(u => u.id === id) || catalog.units[0];
    }

    function syncApiKeyUi(mode = "normal") {
      const stored = bank.getSharedApiKey();
      const inputVal = el.apiKeyInput.value.trim();
      const canDel = Boolean(stored || inputVal);
      el.deleteApiKeyBtn.disabled = !canDel;

      let statusText = "未設定（APIキーはこのデバイスに保存されていません）";
      if (mode === "cleared") {
        statusText = "✅ このデバイスからAPIキーを削除しました。";
      } else if (stored) {
        statusText = "🔑 全教科共通のAPIキーがブラウザに保存されています（共有端末では使用後に削除できます）。";
      } else if (inputVal) {
        statusText = "📝 未保存のAPIキーが入力されています（スタート時に保存されます）。";
      }
      el.apiKeyStatus.textContent = statusText;
      el.apiKeyStatus.classList.toggle("is-cleared", mode === "cleared");

      if (mode === "cleared") {
        el.deviceKeyBanner.classList.remove("hidden");
        el.deviceKeyBanner.classList.add("is-cleared");
        el.deviceKeyBannerText.textContent = "✅ このデバイスから Gemini API キーを削除しました。";
        el.deleteDeviceApiKeyBtn.classList.add("hidden");
      } else if (stored) {
        el.deviceKeyBanner.classList.remove("hidden", "is-cleared");
        el.deviceKeyBannerText.textContent = "🔑 このデバイスに Gemini API キーが保存されています（全教科で共用可能）。";
        el.deleteDeviceApiKeyBtn.classList.remove("hidden");
      } else {
        el.deviceKeyBanner.classList.add("hidden");
        el.deviceKeyBanner.classList.remove("is-cleared");
      }
    }

    function renderUnits() {
      const summary = bank.getSubjectSummary(subjectId);
      el.unitGrid.innerHTML = catalog.units.map(u => {
        const aiCnt = summary.byUnit[u.id] || 0;
        const tagClass = u.tagStyle === "green" ? "unit-tag unit-tag-green" : "unit-tag";
        const aiBadge = (!u.hideSource && aiCnt > 0) ? `<span class="unit-tag unit-tag-green">AI保存 ${aiCnt}問</span>` : "";
        return `
          <label class="unit-card">
            <input type="radio" name="studyUnit" value="${esc(u.id)}" ${u.id === selectedUnitId ? "checked" : ""} />
            <div class="unit-card-body">
              <div class="unit-card-head">
                <span class="unit-icon">${u.icon}</span>
                <strong>${esc(u.name)}</strong>
                <span class="${tagClass}">${esc(u.tag)}</span>
                ${aiBadge}
              </div>
              <p class="unit-desc">${esc(u.desc)}</p>
            </div>
          </label>
        `;
      }).join("");

      el.unitGrid.querySelectorAll('input[name="studyUnit"]').forEach(r => {
        r.addEventListener("change", () => {
          selectedUnitId = r.value;
          persistSel();
          renderOptionsPanel();
        });
      });

      el.directLinks.innerHTML = "<span>各単元のページを直接開く：</span>" +
        catalog.units.map((u, i) => `${i > 0 ? "<span>／</span>" : ""}<a href="${esc(u.href)}">${esc(u.name)}</a>`).join("");
    }

    function renderOptionsPanel() {
      const unit = getUnit(selectedUnitId);
      const savedCnt = bank.getUnitBank(subjectId, unit.id).length;
      const summary = bank.getSubjectSummary(subjectId);
      const hideSource = Boolean(unit.hideSource);
      const hideCount = Boolean(unit.hideCount);

      const sourceGroup = el.geminiBox ? el.geminiBox.closest(".sub-group") : null;
      const countGroup = el.countsWrap ? el.countsWrap.closest(".sub-group") : null;
      const bankBar = el.bankSummaryText ? el.bankSummaryText.closest(".bank-bar") : null;

      if (sourceGroup) sourceGroup.classList.toggle("hidden", hideSource);
      if (countGroup) countGroup.classList.toggle("hidden", hideCount);
      if (bankBar) bankBar.classList.toggle("hidden", hideSource);

      if (hideSource && hideCount) {
        el.optionsPanelTitle.textContent = `2. 「${unit.name}」のモードを選ぶ`;
      } else if (hideCount) {
        el.optionsPanelTitle.textContent = `2. 「${unit.name}」のレベル・出題形式を選ぶ`;
      } else if (hideSource) {
        el.optionsPanelTitle.textContent = `2. 「${unit.name}」のレベル・問題数を選ぶ`;
      } else {
        el.optionsPanelTitle.textContent = `2. 「${unit.name}」のレベル・出題形式・問題数を選ぶ`;
      }

      // レベル描画
      const levels = unit.levels || [{ value: "1", label: "標準", desc: "全問対象" }];
      const curLv = unitLevels[unit.id] && levels.some(l => l.value === unitLevels[unit.id])
        ? unitLevels[unit.id]
        : levels[0].value;
      unitLevels[unit.id] = curLv;

      el.levelsWrap.className = `choice-row ${levels.length <= 3 ? "choice-row-3" : "choice-row-3"}`;
      el.levelsWrap.innerHTML = levels.map(lv => `
        <label class="option-card">
          <input type="radio" name="unitLevel" value="${esc(lv.value)}" ${lv.value === curLv ? "checked" : ""} />
          <div>
            <strong>${esc(lv.label)}</strong>
            <small>${esc(lv.desc)}</small>
          </div>
        </label>
      `).join("");
      el.levelsWrap.querySelectorAll('input[name="unitLevel"]').forEach(r => {
        r.addEventListener("change", () => {
          unitLevels[unit.id] = r.value;
          persistSel();
          if (Array.isArray(unit.parts) && unit.parts.length > 0) {
            renderPartsSubGroup(unit);
          }
        });
      });

      renderPartsSubGroup(unit);

      // 出題元
      el.sourceLocalDesc.textContent = unit.nativeAi
        ? "収録問題（＋本アプリ内保存分）で演習"
        : "収録された解説・シミュレーター・問題で演習";
      el.sourceSavedDesc.textContent = savedCnt > 0
        ? `この単元に保存されたAI問題 ${savedCnt}問 から出題`
        : "まだAI問題が保存されていません（先にGemini AIで出題すると自動保存されます）";

      if (selectedSource === "saved" && savedCnt === 0) {
        selectedSource = "local";
      }
      el.sourceSavedRadio.disabled = savedCnt === 0 || hideSource;
      document.querySelectorAll('input[name="questionSource"]').forEach(r => {
        if (r !== el.sourceSavedRadio) r.disabled = hideSource;
      });
      const srcRadio = document.querySelector(`input[name="questionSource"][value="${selectedSource}"]`);
      if (srcRadio) srcRadio.checked = true;
      el.geminiBox.classList.toggle("hidden", hideSource || selectedSource !== "gemini");

      // 問題数
      const counts = unit.counts || ["10", "15", "20", "all"];
      const curCnt = unitCounts[unit.id] && counts.includes(unitCounts[unit.id]) ? unitCounts[unit.id] : counts[0];
      unitCounts[unit.id] = curCnt;
      const cntLabels = {
        "5": ["5問", "サクッと短時間"],
        "10": ["10問（標準）", "バランスよく演習"],
        "15": ["15問", "しっかり演習"],
        "20": ["20問", "じっくり定着"],
        "30": ["30問", "総復習向け"],
        "all": ["全問（すべて）", "収録問題を全問出題"]
      };
      el.countsWrap.className = `choice-row choice-row-${Math.min(4, counts.length)}`;
      el.countsWrap.innerHTML = counts.map(c => {
        const [lbl, sub] = cntLabels[c] || [`${c}問`, "指定数で演習"];
        return `
          <label class="option-card">
            <input type="radio" name="unitCount" value="${esc(c)}" ${c === curCnt ? "checked" : ""} />
            <div>
              <strong>${esc(lbl)}</strong>
              <small>${esc(sub)}</small>
            </div>
          </label>
        `;
      }).join("");
      el.countsWrap.querySelectorAll('input[name="unitCount"]').forEach(r => {
        r.addEventListener("change", () => {
          unitCounts[unit.id] = r.value;
          persistSel();
        });
      });

      // バンク管理表示
      el.bankSummaryText.innerHTML = `💾 <strong>${esc(catalog.subjectName)}のAI保存問題：計 ${summary.total}問</strong>（現在の単元「${esc(unit.name)}」：${savedCnt}問）`;
      el.clearUnitBankBtn.disabled = savedCnt === 0;
    }

    function syncLaunchButtonLabel(unit, visibleParts) {
      if (!el.launchBtn) return;
      const curLv = unitLevels[unit.id] || (unit.levels && unit.levels[0].value) || "";
      const lvObj = (unit.levels || []).find(l => l.value === curLv);
      const lvLabel = lvObj ? lvObj.label : curLv;
      const pts = Array.isArray(visibleParts)
        ? visibleParts
        : (Array.isArray(unit.parts)
            ? unit.parts.filter(p => !Array.isArray(p.grades) || p.grades.includes(curLv))
            : []);
      if (pts.length > 0) {
        const curPt = unitParts[unit.id] || pts[0].value;
        const ptObj = pts.find(p => p.value === curPt) || pts[0];
        el.launchBtn.textContent = `▶ 【${lvLabel}】${ptObj.label} をスタートする`;
      } else if (Array.isArray(unit.parts) && unit.parts.length > 0) {
        el.launchBtn.textContent = `▶ 【${lvLabel}】をスタートする`;
      } else {
        el.launchBtn.textContent = "▶ この設定でスタートする";
      }
    }

    function renderPartsSubGroup(unit) {
      const curLv = unitLevels[unit.id] || (unit.levels && unit.levels[0].value) || "";
      const visibleParts = Array.isArray(unit.parts)
        ? unit.parts.filter(p => !Array.isArray(p.grades) || p.grades.includes(curLv))
        : [];
      const hasParts = visibleParts.length > 0;
      partsSubGroup.classList.toggle("hidden", !hasParts);
      if (!hasParts) {
        syncLaunchButtonLabel(unit, []);
        return;
      }
      const lvObj = (unit.levels || []).find(l => l.value === curLv);
      if (typeof unit.partsLabel === "string") {
        partsLabelEl.textContent = lvObj ? unit.partsLabel.replace(/\{grade\}/g, lvObj.label) : unit.partsLabel;
      } else {
        partsLabelEl.textContent = lvObj
          ? `【${lvObj.label}】の対策項目（手書き・読み・部首・類義語/対義語・四字熟語）を選ぶ`
          : "対策項目（分野）を選ぶ";
      }

      const curPt = (unitParts[unit.id] && visibleParts.some(p => p.value === unitParts[unit.id]))
        ? unitParts[unit.id]
        : visibleParts[0].value;
      unitParts[unit.id] = curPt;

      partsWrapEl.innerHTML = visibleParts.map(pt => `
        <label class="option-card">
          <input type="radio" name="unitPart" value="${esc(pt.value)}" ${pt.value === curPt ? "checked" : ""} />
          <div>
            <strong>${esc(pt.label)}</strong>
            <small>${esc(pt.desc)}</small>
          </div>
        </label>
      `).join("");
      partsWrapEl.querySelectorAll('input[name="unitPart"]').forEach(r => {
        r.addEventListener("change", () => {
          unitParts[unit.id] = r.value;
          persistSel();
          syncLaunchButtonLabel(unit, visibleParts);
        });
      });
      syncLaunchButtonLabel(unit, visibleParts);
    }

    document.querySelectorAll('input[name="questionSource"]').forEach(r => {
      r.addEventListener("change", () => {
        selectedSource = r.value;
        el.geminiBox.classList.toggle("hidden", selectedSource !== "gemini");
        persistSel();
      });
    });

    el.apiKeyInput.value = bank.getSharedApiKey();
    el.apiKeyInput.addEventListener("input", () => syncApiKeyUi("normal"));

    const handleDeleteKey = () => {
      bank.clearSharedApiKey();
      el.apiKeyInput.value = "";
      syncApiKeyUi("cleared");
    };
    el.deleteApiKeyBtn.addEventListener("click", handleDeleteKey);
    el.deleteDeviceApiKeyBtn.addEventListener("click", handleDeleteKey);

    el.exportBankBtn.addEventListener("click", () => {
      const bundle = bank.exportSubjectBundle(subjectId);
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `ai-questions-${subjectId}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    el.importBankBtn.addEventListener("click", () => {
      el.importBankInput.value = "";
      el.importBankInput.click();
    });

    el.importBankInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const added = bank.importSubjectBundle(subjectId, JSON.parse(text));
        alert(`✅ ${added}問のAI問題を読み込み・保存しました！`);
        renderUnits();
        renderOptionsPanel();
      } catch (err) {
        alert(`読み込みに失敗しました：${err.message}`);
      }
    });

    el.clearUnitBankBtn.addEventListener("click", () => {
      const unit = getUnit(selectedUnitId);
      if (confirm(`「${unit.name}」に保存されているAI問題をすべて削除しますか？`)) {
        bank.clearUnitBank(subjectId, unit.id);
        if (selectedSource === "saved") selectedSource = "local";
        renderUnits();
        renderOptionsPanel();
      }
    });

    el.launchBtn.addEventListener("click", () => {
      const unit = getUnit(selectedUnitId);
      const lv = unitLevels[unit.id] || (unit.levels && unit.levels[0].value) || "1";
      const cnt = unitCounts[unit.id] || "10";
      const typedKey = el.apiKeyInput.value.trim();
      if (typedKey) bank.setSharedApiKey(typedKey);
      persistSel();

      if (!unit.hideSource && (selectedSource === "gemini" || selectedSource === "saved")) {
        if (selectedSource === "gemini" && !bank.getSharedApiKey()) {
          alert("Gemini AI で問題を作成するには API キーを入力してください（保存済み問題や内蔵問題はキー不要です）。");
          el.geminiBox.classList.remove("hidden");
          el.apiKeyInput.focus();
          return;
        }
        const params = new URLSearchParams({
          subject: subjectId,
          unit: unit.id,
          level: lv,
          count: cnt === "all" ? "10" : cnt,
          mode: selectedSource === "gemini" ? "ai" : "saved"
        });
        window.location.href = `../shared/ai-quiz.html?${params.toString()}`;
        return;
      }

      // 内蔵モード：既存の単元ページへ設定を引き継いで遷移
      const params = new URLSearchParams();
      if (Array.isArray(unit.parts) && unit.parts.length > 0) {
        const visibleParts = unit.parts.filter(p => !Array.isArray(p.grades) || p.grades.includes(lv));
        if (visibleParts.length > 0) {
          const curPt = (unitParts[unit.id] && visibleParts.some(p => p.value === unitParts[unit.id]))
            ? unitParts[unit.id]
            : visibleParts[0].value;
          const ptObj = visibleParts.find(p => p.value === curPt);
          if (ptObj && ptObj.href) {
            params.set("grade", lv);
            if (!unit.hideCount) params.set("count", cnt);
            const sep = ptObj.href.includes("?") ? "&" : "?";
            window.location.href = `${ptObj.href}${sep}${params.toString()}`;
            return;
          }
          params.set(unit.paramNameLevel || "level", lv);
          params.set("part", curPt);
          if (!unit.hideCount) params.set("count", cnt);
          const sep = unit.href.includes("?") ? "&" : "?";
          window.location.href = `${unit.href}${sep}${params.toString()}`;
          return;
        }
      }
      params.set(unit.paramNameLevel || "level", lv);
      if (!unit.hideCount) {
        params.set("count", cnt);
      }
      if (unit.id === "mapQuiz" && lv === "hard18") {
        params.set("mode", "capital");
        params.set("diff", "1");
      }
      const sep = unit.href.includes("?") ? "&" : "?";
      window.location.href = `${unit.href}${sep}${params.toString()}`;
    });

    renderUnits();
    renderOptionsPanel();
    syncApiKeyUi("normal");
    if (window.INABA_BACKUP) {
      const navRight = document.querySelector(".top-nav-row > span:last-child");
      if (navRight) {
        window.INABA_BACKUP.mountButtons(navRight, { showStatus: false });
      }
    }
  };
})();
