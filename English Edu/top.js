// 英文法トレーニング トップページ制御ロジック

(function () {
  const PRONOUN_SETTINGS_KEY = "pronoun_trainer_settings_v1";
  const PRONOUN_AI_BANK_KEY = "pronoun_trainer_ai_bank_v1";
  const BE_SETTINGS_KEY = "be_verb_step1_settings_v1";
  const GV_SETTINGS_KEY = "english_edu_gv_top_settings_v1";
  const PP_SETTINGS_KEY = "english_edu_pp_top_settings_v1";
  const PG_SETTINGS_KEY = "english_edu_pg_top_settings_v1";
  const PV_SETTINGS_KEY = "english_edu_pv_top_settings_v1";
  const SHARED_KEY_STORAGE = "english_edu_shared_api_key_v1";
  const TOP_UNIT_KEY = "english_edu_last_unit_v1";

  const BE_AI_BANK_KEYS = {
    1: "be_verb_l1_ai_bank_v1",
    2: "be_verb_l2_ai_bank_v1",
    3: "be_verb_l3_ai_bank_v1"
  };

  const el = {
    pronounOptionsPanel: document.getElementById("pronounOptionsPanel"),
    beVerbOptionsPanel: document.getElementById("beVerbOptionsPanel"),
    generalVerbOptionsPanel: document.getElementById("generalVerbOptionsPanel"),
    presentPerfectOptionsPanel: document.getElementById("presentPerfectOptionsPanel"),
    progressiveOptionsPanel: document.getElementById("progressiveOptionsPanel"),
    passiveOptionsPanel: document.getElementById("passiveOptionsPanel"),
    pronounLocalSummary: document.getElementById("pronounLocalSummary"),
    topGeminiBox: document.getElementById("topGeminiBox"),
    topApiKeyInput: document.getElementById("topApiKeyInput"),
    deletePronounApiKeyBtn: document.getElementById("deletePronounApiKeyBtn"),
    pronounApiKeyStatus: document.getElementById("pronounApiKeyStatus"),
    topReflexiveCheck: document.getElementById("topReflexiveCheck"),
    topLabelsCheck: document.getElementById("topLabelsCheck"),
    topStrictCheck: document.getElementById("topStrictCheck"),

    beLocalSummary: document.getElementById("beLocalSummary"),
    topBeGeminiBox: document.getElementById("topBeGeminiBox"),
    topBeApiKeyInput: document.getElementById("topBeApiKeyInput"),
    deleteBeApiKeyBtn: document.getElementById("deleteBeApiKeyBtn"),
    beApiKeyStatus: document.getElementById("beApiKeyStatus"),
    topBeDifficultyGroup: document.getElementById("topBeDifficultyGroup"),
    gvReorderLevelGroup: document.getElementById("gvReorderLevelGroup"),
    gvThirdLevelGroup: document.getElementById("gvThirdLevelGroup"),
    gvTenseLevelGroup: document.getElementById("gvTenseLevelGroup"),
    deviceKeyBanner: document.getElementById("deviceKeyBanner"),
    deviceKeyBannerText: document.getElementById("deviceKeyBannerText"),
    deleteDeviceApiKeyBtn: document.getElementById("deleteDeviceApiKeyBtn"),
    launchBtn: document.getElementById("launchBtn")
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // localStorageが使えない環境ではスキップ
    }
  }

  function getSharedApiKey(pSettings, bSettings) {
    try {
      const shared = localStorage.getItem(SHARED_KEY_STORAGE);
      if (shared) return shared;
    } catch (_) {
      // 無視
    }
    return pSettings.apiKey || bSettings.apiKey || "";
  }

  function hasStoredApiKey() {
    try {
      if ((localStorage.getItem(SHARED_KEY_STORAGE) || "").trim()) return true;
    } catch (_) {
      // 無視
    }
    const pSettings = readJson(PRONOUN_SETTINGS_KEY, {});
    const bSettings = readJson(BE_SETTINGS_KEY, {});
    return Boolean((pSettings.apiKey || "").trim() || (bSettings.apiKey || "").trim());
  }

  function persistSharedApiKey(apiKey, transferField) {
    try {
      if (apiKey) {
        localStorage.setItem(SHARED_KEY_STORAGE, apiKey);
        window.name = JSON.stringify({ [transferField]: apiKey, __sharedApiKey: apiKey });
      } else {
        localStorage.removeItem(SHARED_KEY_STORAGE);
        if (window.name && window.name.startsWith("{")) {
          window.name = "";
        }
      }
    } catch (_) {
      // 無視
    }
  }

  // このデバイスに保存されたAPIキーをすべて削除
  function clearStoredApiKey() {
    try {
      localStorage.removeItem(SHARED_KEY_STORAGE);
    } catch (_) {
      // 無視
    }

    [PRONOUN_SETTINGS_KEY, BE_SETTINGS_KEY].forEach((settingsKey) => {
      const saved = readJson(settingsKey, null);
      if (saved && typeof saved === "object" && "apiKey" in saved) {
        writeJson(settingsKey, { ...saved, apiKey: "" });
      }
    });

    try {
      if (window.name && window.name.startsWith("{")) {
        const transfer = JSON.parse(window.name);
        if (transfer && ("__sharedApiKey" in transfer || "__pronounApiKey" in transfer || "__beVerbApiKey" in transfer)) {
          window.name = "";
        }
      }
    } catch (_) {
      window.name = "";
    }

    el.topApiKeyInput.value = "";
    el.topBeApiKeyInput.value = "";
    syncApiKeyStatus("cleared");
  }

  function syncApiKeyStatus(mode = "normal") {
    const hasSaved = hasStoredApiKey();
    const hasInput = Boolean(el.topApiKeyInput.value.trim() || el.topBeApiKeyInput.value.trim());
    const canDelete = hasSaved || hasInput;

    el.deletePronounApiKeyBtn.disabled = !canDelete;
    el.deleteBeApiKeyBtn.disabled = !canDelete;

    let statusText = "未設定（APIキーはこのデバイスに保存されていません）";
    if (mode === "cleared") {
      statusText = "✅ このデバイスからAPIキーを削除しました。";
    } else if (hasSaved) {
      statusText = "🔑 このデバイスのブラウザにAPIキーが保存されています。";
    } else if (hasInput) {
      statusText = "📝 未保存のAPIキーが入力されています（スタート時に保存されます）。";
    }

    [el.pronounApiKeyStatus, el.beApiKeyStatus].forEach((statusEl) => {
      statusEl.textContent = statusText;
      statusEl.classList.toggle("is-cleared", mode === "cleared");
    });

    if (mode === "cleared") {
      el.deviceKeyBanner.classList.remove("hidden");
      el.deviceKeyBanner.classList.add("is-cleared");
      el.deviceKeyBannerText.textContent = "✅ このデバイスから Gemini API キーを削除しました。";
      el.deleteDeviceApiKeyBtn.classList.add("hidden");
    } else if (hasSaved) {
      el.deviceKeyBanner.classList.remove("hidden", "is-cleared");
      el.deviceKeyBannerText.textContent = "🔑 このデバイスに Gemini API キーが保存されています（共有端末では使用後に削除できます）。";
      el.deleteDeviceApiKeyBtn.classList.remove("hidden");
    } else {
      el.deviceKeyBanner.classList.add("hidden");
      el.deviceKeyBanner.classList.remove("is-cleared");
    }
  }

  // 前回選択した単元と各単元の設定をUIへ反映
  function restoreSelections() {
    let lastUnit = null;
    try {
      lastUnit = localStorage.getItem(TOP_UNIT_KEY);
    } catch (_) {
      lastUnit = null;
    }
    if (
      lastUnit === "pronoun" ||
      lastUnit === "beVerb" ||
      lastUnit === "generalVerb" ||
      lastUnit === "presentPerfect" ||
      lastUnit === "progressive" ||
      lastUnit === "passive"
    ) {
      const unitRadio = document.querySelector(`input[name="studyUnit"][value="${lastUnit}"]`);
      if (unitRadio) unitRadio.checked = true;
    }

    const pSettings = readJson(PRONOUN_SETTINGS_KEY, {});
    const bSettings = readJson(BE_SETTINGS_KEY, {});
    const sharedKey = getSharedApiKey(pSettings, bSettings);

    // 代名詞の復元
    const pSource = pSettings.sourceMode === "gemini" ? "gemini" : "local";
    const pSourceRadio = document.querySelector(`input[name="pronounSource"][value="${pSource}"]`);
    if (pSourceRadio) pSourceRadio.checked = true;

    const rawDiff = pSettings.difficulty;
    const pDiff =
      rawDiff === "basic"
        ? "jhs1"
        : rawDiff === "standard"
        ? "jhs23"
        : ["mixed", "jhs1", "jhs23", "high"].includes(rawDiff)
        ? rawDiff
        : "mixed";
    const pDiffRadio = document.querySelector(`input[name="pronounDifficulty"][value="${pDiff}"]`);
    if (pDiffRadio) pDiffRadio.checked = true;

    el.topApiKeyInput.value = sharedKey;
    el.topReflexiveCheck.checked = Boolean(pSettings.includeReflexive);
    el.topLabelsCheck.checked = pSettings.showPronounLabels !== false;
    el.topStrictCheck.checked = pSettings.strictCase === "strict";

    const aiBank = readJson(PRONOUN_AI_BANK_KEY, []);
    const savedCount = Array.isArray(aiBank) ? aiBank.length : 0;
    el.pronounLocalSummary.textContent =
      savedCount > 0
        ? `元の70問＋AI保存${savedCount}問から10問出題`
        : "収録70問からランダムに10問出題";

    // Be動詞の復元
    const bLevel = [1, 2, 3].includes(Number(bSettings.level)) ? String(bSettings.level) : "1";
    const bLevelRadio = document.querySelector(`input[name="beLevel"][value="${bLevel}"]`);
    if (bLevelRadio) bLevelRadio.checked = true;

    const bSource = bSettings.sourceMode === "gemini" ? "gemini" : "local";
    const bSourceRadio = document.querySelector(`input[name="beSource"][value="${bSource}"]`);
    if (bSourceRadio) bSourceRadio.checked = true;

    el.topBeApiKeyInput.value = sharedKey;

    const bDiffVal = bSettings.l1Difficulty || bSettings.difficulty;
    const bDiff = ["mixed", "basic", "standard"].includes(bDiffVal) ? bDiffVal : "mixed";
    const bDiffRadio = document.querySelector(`input[name="beDifficulty"][value="${bDiff}"]`);
    if (bDiffRadio) bDiffRadio.checked = true;

    const bCount = [5, 10, 20].includes(Number(bSettings.questionCount))
      ? String(bSettings.questionCount)
      : "10";
    const bCountRadio = document.querySelector(`input[name="beCount"][value="${bCount}"]`);
    if (bCountRadio) bCountRadio.checked = true;

    // 一般動詞の復元
    const gvSettings = readJson(GV_SETTINGS_KEY, {});
    const gvStep = ["reorder", "thirdPerson", "tense"].includes(gvSettings.step)
      ? gvSettings.step
      : "reorder";
    const gvStepRadio = document.querySelector(`input[name="gvStep"][value="${gvStep}"]`);
    if (gvStepRadio) gvStepRadio.checked = true;

    const gvReorderLv = ["1", "2", "3", "4"].includes(String(gvSettings.reorderLevel))
      ? String(gvSettings.reorderLevel)
      : "1";
    const gvReorderRadio = document.querySelector(`input[name="gvReorderLevel"][value="${gvReorderLv}"]`);
    if (gvReorderRadio) gvReorderRadio.checked = true;

    const gvThirdLv = ["1", "2", "3", "4", "5"].includes(String(gvSettings.thirdLevel))
      ? String(gvSettings.thirdLevel)
      : "1";
    const gvThirdRadio = document.querySelector(`input[name="gvThirdLevel"][value="${gvThirdLv}"]`);
    if (gvThirdRadio) gvThirdRadio.checked = true;

    const gvTenseLv = ["1", "2", "3", "4", "5"].includes(String(gvSettings.tenseLevel))
      ? String(gvSettings.tenseLevel)
      : "1";
    const gvTenseRadio = document.querySelector(`input[name="gvTenseLevel"][value="${gvTenseLv}"]`);
    if (gvTenseRadio) gvTenseRadio.checked = true;

    const gvCnt = ["5", "10", "15", "all"].includes(String(gvSettings.count))
      ? String(gvSettings.count)
      : "10";
    const gvCountRadio = document.querySelector(`input[name="gvCount"][value="${gvCnt}"]`);
    if (gvCountRadio) gvCountRadio.checked = true;

    // 現在完了形の復元
    const ppSettings = readJson(PP_SETTINGS_KEY, {});
    const ppLv = ["1", "2", "3", "4", "5"].includes(String(ppSettings.level))
      ? String(ppSettings.level)
      : "1";
    const ppLevelRadio = document.querySelector(`input[name="ppLevel"][value="${ppLv}"]`);
    if (ppLevelRadio) ppLevelRadio.checked = true;

    const ppCnt = ["5", "10", "15", "all"].includes(String(ppSettings.count))
      ? String(ppSettings.count)
      : "10";
    const ppCountRadio = document.querySelector(`input[name="ppCount"][value="${ppCnt}"]`);
    if (ppCountRadio) ppCountRadio.checked = true;

    // 進行形の復元
    const pgSettings = readJson(PG_SETTINGS_KEY, {});
    const pgLv = ["1", "2", "3", "4", "5"].includes(String(pgSettings.level))
      ? String(pgSettings.level)
      : "1";
    const pgLevelRadio = document.querySelector(`input[name="pgLevel"][value="${pgLv}"]`);
    if (pgLevelRadio) pgLevelRadio.checked = true;

    const pgCnt = ["5", "10", "15", "all"].includes(String(pgSettings.count))
      ? String(pgSettings.count)
      : "10";
    const pgCountRadio = document.querySelector(`input[name="pgCount"][value="${pgCnt}"]`);
    if (pgCountRadio) pgCountRadio.checked = true;

    // 受動態の復元
    const pvSettings = readJson(PV_SETTINGS_KEY, {});
    const pvLv = ["1", "2", "3", "4", "5"].includes(String(pvSettings.level))
      ? String(pvSettings.level)
      : "1";
    const pvLevelRadio = document.querySelector(`input[name="pvLevel"][value="${pvLv}"]`);
    if (pvLevelRadio) pvLevelRadio.checked = true;

    const pvCnt = ["5", "10", "15", "all"].includes(String(pvSettings.count))
      ? String(pvSettings.count)
      : "10";
    const pvCountRadio = document.querySelector(`input[name="pvCount"][value="${pvCnt}"]`);
    if (pvCountRadio) pvCountRadio.checked = true;

    syncPanels();
    syncApiKeyStatus("normal");
  }

  // 選択された単元・レベル・出題元に応じてパネルとサマリーを切り替え
  function syncPanels() {
    const unit = document.querySelector('input[name="studyUnit"]:checked')?.value || "pronoun";
    el.pronounOptionsPanel.classList.toggle("hidden", unit !== "pronoun");
    el.beVerbOptionsPanel.classList.toggle("hidden", unit !== "beVerb");
    el.generalVerbOptionsPanel.classList.toggle("hidden", unit !== "generalVerb");
    el.presentPerfectOptionsPanel.classList.toggle("hidden", unit !== "presentPerfect");
    el.progressiveOptionsPanel.classList.toggle("hidden", unit !== "progressive");
    el.passiveOptionsPanel.classList.toggle("hidden", unit !== "passive");

    const pSource = document.querySelector('input[name="pronounSource"]:checked')?.value || "local";
    el.topGeminiBox.classList.toggle("hidden", pSource !== "gemini");

    const bLevel = Number(document.querySelector('input[name="beLevel"]:checked')?.value || "1");
    const bSource = document.querySelector('input[name="beSource"]:checked')?.value || "local";
    el.topBeGeminiBox.classList.toggle("hidden", bSource !== "gemini");
    el.topBeDifficultyGroup.classList.toggle("hidden", bLevel !== 1);

    const beSaved = readJson(BE_AI_BANK_KEYS[bLevel], []);
    const beSavedCount = Array.isArray(beSaved) ? beSaved.length : 0;
    const baseCount = bLevel === 1 ? 100 : 50;
    const unitWord = bLevel === 1 ? "文" : "問";
    el.beLocalSummary.textContent =
      beSavedCount > 0
        ? `元の${baseCount}${unitWord}＋AI保存${beSavedCount}${unitWord}から出題`
        : `収録${baseCount}${unitWord}からランダムに出題`;

    const gvStep = document.querySelector('input[name="gvStep"]:checked')?.value || "reorder";
    el.gvReorderLevelGroup.classList.toggle("hidden", gvStep !== "reorder");
    el.gvThirdLevelGroup.classList.toggle("hidden", gvStep !== "thirdPerson");
    el.gvTenseLevelGroup.classList.toggle("hidden", gvStep !== "tense");
    const gvReorderLv = document.querySelector('input[name="gvReorderLevel"]:checked')?.value || "1";
    const gvThirdLv = document.querySelector('input[name="gvThirdLevel"]:checked')?.value || "1";
    const gvTenseLv = document.querySelector('input[name="gvTenseLevel"]:checked')?.value || "1";

    const ppLv = document.querySelector('input[name="ppLevel"]:checked')?.value || "1";
    const pgLv = document.querySelector('input[name="pgLevel"]:checked')?.value || "1";
    const pvLv = document.querySelector('input[name="pvLevel"]:checked')?.value || "1";

    if (unit === "pronoun") {
      el.launchBtn.textContent = "▶ 代名詞トレーニングをスタート";
    } else if (unit === "generalVerb") {
      el.launchBtn.textContent =
        gvStep === "thirdPerson"
          ? `▶ 一般動詞（3単現 Level ${gvThirdLv}）をスタート`
          : gvStep === "tense"
          ? `▶ 一般動詞（時制 Level ${gvTenseLv}）をスタート`
          : `▶ 一般動詞（並べ替え Level ${gvReorderLv}）をスタート`;
    } else if (unit === "presentPerfect") {
      el.launchBtn.textContent = `▶ 現在完了形 Level ${ppLv} をスタート`;
    } else if (unit === "progressive") {
      el.launchBtn.textContent = `▶ 進行形 Level ${pgLv} をスタート`;
    } else if (unit === "passive") {
      el.launchBtn.textContent = `▶ 受動態 Level ${pvLv} をスタート`;
    } else {
      el.launchBtn.textContent = `▶ Be動詞 Level ${bLevel} をスタート`;
    }
  }

  // 選択した単元ページへ設定を引き継いで遷移
  function launchSelectedUnit() {
    const unit = document.querySelector('input[name="studyUnit"]:checked')?.value || "pronoun";
    try {
      localStorage.setItem(TOP_UNIT_KEY, unit);
    } catch (_) {
      // 無視
    }

    if (unit === "pronoun") {
      const source = document.querySelector('input[name="pronounSource"]:checked')?.value || "local";
      const difficulty =
        document.querySelector('input[name="pronounDifficulty"]:checked')?.value || "mixed";
      const strict = el.topStrictCheck.checked ? "strict" : "word";
      const reflexive = el.topReflexiveCheck.checked;
      const labels = el.topLabelsCheck.checked;
      const apiKey = el.topApiKeyInput.value.trim();

      const currentP = readJson(PRONOUN_SETTINGS_KEY, {});
      writeJson(PRONOUN_SETTINGS_KEY, {
        ...currentP,
        sourceMode: source,
        difficulty,
        strictCase: strict,
        includeReflexive: reflexive,
        showPronounLabels: labels,
        apiKey
      });

      persistSharedApiKey(apiKey, "__pronounApiKey");

      const params = new URLSearchParams({
        autostart: "1",
        source,
        difficulty,
        strict,
        reflexive: reflexive ? "1" : "0",
        labels: labels ? "1" : "0"
      });
      window.location.href = `./代名詞/index.html?${params.toString()}`;
      return;
    }

    if (unit === "generalVerb") {
      const gvStep = document.querySelector('input[name="gvStep"]:checked')?.value || "reorder";
      const gvReorderLv = document.querySelector('input[name="gvReorderLevel"]:checked')?.value || "1";
      const gvThirdLv = document.querySelector('input[name="gvThirdLevel"]:checked')?.value || "1";
      const gvTenseLv = document.querySelector('input[name="gvTenseLevel"]:checked')?.value || "1";
      const gvCount = document.querySelector('input[name="gvCount"]:checked')?.value || "10";

      writeJson(GV_SETTINGS_KEY, {
        step: gvStep,
        reorderLevel: gvReorderLv,
        thirdLevel: gvThirdLv,
        tenseLevel: gvTenseLv,
        count: gvCount
      });

      const targetLevel =
        gvStep === "thirdPerson"
          ? gvThirdLv
          : gvStep === "tense"
          ? gvTenseLv
          : gvReorderLv;
      const targetPage =
        gvStep === "thirdPerson"
          ? "./一般動詞/third-person.html"
          : gvStep === "tense"
          ? "./一般動詞/tense.html"
          : "./一般動詞/reorder.html";
      const params = new URLSearchParams({
        level: targetLevel,
        count: gvCount
      });
      window.location.href = `${targetPage}?${params.toString()}`;
      return;
    }

    if (unit === "presentPerfect") {
      const ppLevel = document.querySelector('input[name="ppLevel"]:checked')?.value || "1";
      const ppCount = document.querySelector('input[name="ppCount"]:checked')?.value || "10";
      writeJson(PP_SETTINGS_KEY, {
        level: ppLevel,
        count: ppCount
      });
      const params = new URLSearchParams({
        level: ppLevel,
        count: ppCount
      });
      window.location.href = `./現在完了形/index.html?${params.toString()}`;
      return;
    }

    if (unit === "progressive") {
      const pgLevel = document.querySelector('input[name="pgLevel"]:checked')?.value || "1";
      const pgCount = document.querySelector('input[name="pgCount"]:checked')?.value || "10";
      writeJson(PG_SETTINGS_KEY, {
        level: pgLevel,
        count: pgCount
      });
      const params = new URLSearchParams({
        level: pgLevel,
        count: pgCount
      });
      window.location.href = `./進行形/index.html?${params.toString()}`;
      return;
    }

    if (unit === "passive") {
      const pvLevel = document.querySelector('input[name="pvLevel"]:checked')?.value || "1";
      const pvCount = document.querySelector('input[name="pvCount"]:checked')?.value || "10";
      writeJson(PV_SETTINGS_KEY, {
        level: pvLevel,
        count: pvCount
      });
      const params = new URLSearchParams({
        level: pvLevel,
        count: pvCount
      });
      window.location.href = `./受動態/index.html?${params.toString()}`;
      return;
    }

    // Be動詞
    const level = document.querySelector('input[name="beLevel"]:checked')?.value || "1";
    const source = document.querySelector('input[name="beSource"]:checked')?.value || "local";
    const difficulty =
      document.querySelector('input[name="beDifficulty"]:checked')?.value || "mixed";
    const count = document.querySelector('input[name="beCount"]:checked')?.value || "10";
    const apiKey = el.topBeApiKeyInput.value.trim();

    const currentB = readJson(BE_SETTINGS_KEY, {});
    writeJson(BE_SETTINGS_KEY, {
      ...currentB,
      level: Number(level),
      sourceMode: source,
      l1Difficulty: difficulty,
      questionCount: Number(count),
      apiKey
    });

    persistSharedApiKey(apiKey, "__beVerbApiKey");

    const params = new URLSearchParams({
      level,
      source,
      count,
      difficulty
    });
    window.location.href = `./Be動詞/index.html?${params.toString()}`;
  }

  function bindEvents() {
    document.querySelectorAll('input[name="studyUnit"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });
    document.querySelectorAll('input[name="pronounSource"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });
    document.querySelectorAll('input[name="beLevel"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });
    document.querySelectorAll('input[name="beSource"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });
    document.querySelectorAll('input[name="gvStep"], input[name="gvReorderLevel"], input[name="gvThirdLevel"], input[name="gvTenseLevel"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });
    document.querySelectorAll('input[name="ppLevel"], input[name="pgLevel"], input[name="pvLevel"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });

    // 代名詞とBe動詞のAPIキー入力欄をリアルタイム同期し、状態表示を更新
    el.topApiKeyInput.addEventListener("input", () => {
      el.topBeApiKeyInput.value = el.topApiKeyInput.value;
      syncApiKeyStatus("normal");
    });
    el.topBeApiKeyInput.addEventListener("input", () => {
      el.topApiKeyInput.value = el.topBeApiKeyInput.value;
      syncApiKeyStatus("normal");
    });

    [el.deletePronounApiKeyBtn, el.deleteBeApiKeyBtn, el.deleteDeviceApiKeyBtn].forEach((btn) => {
      btn.addEventListener("click", clearStoredApiKey);
    });

    el.launchBtn.addEventListener("click", launchSelectedUnit);
  }

  restoreSelections();
  bindEvents();
})();
