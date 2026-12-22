// 英文法トレーニング トップページ制御ロジック

(function () {
  const PRONOUN_SETTINGS_KEY = "pronoun_trainer_settings_v1";
  const PRONOUN_AI_BANK_KEY = "pronoun_trainer_ai_bank_v1";
  const BE_SETTINGS_KEY = "be_verb_step1_settings_v1";
  const GV_SETTINGS_KEY = "english_edu_gv_top_settings_v1";
  const PP_SETTINGS_KEY = "english_edu_pp_top_settings_v1";
  const PG_SETTINGS_KEY = "english_edu_pg_top_settings_v1";
  const PV_SETTINGS_KEY = "english_edu_pv_top_settings_v1";
  const PM_SETTINGS_KEY = "english_edu_pm_top_settings_v1";
  const SP_SETTINGS_KEY = "english_edu_sp_top_settings_v1";
  const WF_SETTINGS_KEY = "english_edu_wf_top_settings_v1";
  const EIKEN_SETTINGS_KEY = "english_edu_eiken_top_settings_v1";
  const EXTRA_SOURCE_KEY = "english_edu_extra_source_v1";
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
    postModifierOptionsPanel: document.getElementById("postModifierOptionsPanel"),
    fivePatternsOptionsPanel: document.getElementById("fivePatternsOptionsPanel"),
    wordFormsOptionsPanel: document.getElementById("wordFormsOptionsPanel"),
    eikenOptionsPanel: document.getElementById("eikenOptionsPanel"),
    eikenPartWritingCard: document.getElementById("eikenPartWritingCard"),
    eikenPartWritingRadio: document.getElementById("eikenPartWritingRadio"),
    eikenPartWritingDesc: document.getElementById("eikenPartWritingDesc"),
    eikenVocabCountGroup: document.getElementById("eikenVocabCountGroup"),
    eikenDialogueCountGroup: document.getElementById("eikenDialogueCountGroup"),
    eikenReadingCountGroup: document.getElementById("eikenReadingCountGroup"),
    eikenLexiconInfoGroup: document.getElementById("eikenLexiconInfoGroup"),
    eikenWritingInfoGroup: document.getElementById("eikenWritingInfoGroup"),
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
    englishExtraAiPanel: document.getElementById("englishExtraAiPanel"),
    extraSourceLocalDesc: document.getElementById("extraSourceLocalDesc"),
    extraSourceSavedDesc: document.getElementById("extraSourceSavedDesc"),
    extraSourceSavedRadio: document.getElementById("extraSourceSavedRadio"),
    extraGeminiBox: document.getElementById("extraGeminiBox"),
    extraApiKeyInput: document.getElementById("extraApiKeyInput"),
    deleteExtraApiKeyBtn: document.getElementById("deleteExtraApiKeyBtn"),
    extraApiKeyStatus: document.getElementById("extraApiKeyStatus"),
    extraBankSummary: document.getElementById("extraBankSummary"),
    extraExportBankBtn: document.getElementById("extraExportBankBtn"),
    extraImportBankBtn: document.getElementById("extraImportBankBtn"),
    extraImportBankInput: document.getElementById("extraImportBankInput"),
    extraClearBankBtn: document.getElementById("extraClearBankBtn"),
    deviceKeyBanner: document.getElementById("deviceKeyBanner"),
    deviceKeyBannerText: document.getElementById("deviceKeyBannerText"),
    deleteDeviceApiKeyBtn: document.getElementById("deleteDeviceApiKeyBtn"),
    audioToggleBtn: document.getElementById("audioToggleBtn"),
    launchBtn: document.getElementById("launchBtn"),
    selectedPrintUnitName: document.getElementById("selectedPrintUnitName"),
    selectedPrintDocxBtn: document.getElementById("selectedPrintDocxBtn"),
    selectedAnswerDocxBtn: document.getElementById("selectedAnswerDocxBtn")
  };

  // 各単元の印刷用Wordプリント(.docx)対応表
  const PRINT_DOCX_MAP = {
    pronoun: {
      label: "01. 代名詞（A4・2ページ 類似問題）",
      printHref: "./worksheets/01_pronoun_print.docx",
      printName: "01_代名詞_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/01_pronoun_answer.docx",
      ansName: "01_代名詞_解答解説.docx"
    },
    beVerb: {
      label: "02. Be動詞（A4・2ページ 類似問題）",
      printHref: "./worksheets/02_be_verb_print.docx",
      printName: "02_Be動詞_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/02_be_verb_answer.docx",
      ansName: "02_Be動詞_解答解説.docx"
    },
    generalVerb: {
      label: "03. 一般動詞（A4・2ページ 類似問題）",
      printHref: "./worksheets/03_general_verb_print.docx",
      printName: "03_一般動詞_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/03_general_verb_answer.docx",
      ansName: "03_一般動詞_解答解説.docx"
    },
    presentPerfect: {
      label: "04. 現在完了形（A4・2ページ 類似問題）",
      printHref: "./worksheets/04_present_perfect_print.docx",
      printName: "04_現在完了形_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/04_present_perfect_answer.docx",
      ansName: "04_現在完了形_解答解説.docx"
    },
    progressive: {
      label: "05. 進行形（A4・2ページ 類似問題）",
      printHref: "./worksheets/05_progressive_print.docx",
      printName: "05_進行形_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/05_progressive_answer.docx",
      ansName: "05_進行形_解答解説.docx"
    },
    passive: {
      label: "06. 受動態（A4・2ページ 類似問題）",
      printHref: "./worksheets/06_passive_print.docx",
      printName: "06_受動態_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/06_passive_answer.docx",
      ansName: "06_受動態_解答解説.docx"
    },
    postModifier: {
      label: "07. 後置修飾（A4・2ページ 類似問題）",
      printHref: "./worksheets/07_post_modifier_print.docx",
      printName: "07_後置修飾_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/07_post_modifier_answer.docx",
      ansName: "07_後置修飾_解答解説.docx"
    },
    fivePatterns: {
      label: "08. 5文型（A4・2ページ 類似問題）",
      printHref: "./worksheets/08_five_patterns_print.docx",
      printName: "08_5文型_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/08_five_patterns_answer.docx",
      ansName: "08_5文型_解答解説.docx"
    },
    wordForms: {
      label: "09. 書いて覚える語形変化（A4・2ページ 類似問題）",
      printHref: "./worksheets/09_word_forms_print.docx",
      printName: "09_語形変化_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/09_word_forms_answer.docx",
      ansName: "09_語形変化_解答解説.docx"
    },
    eiken_5: {
      label: "10. 英検5級 総合（A4・2ページ 類似問題）",
      printHref: "./worksheets/10_eiken_5_print.docx",
      printName: "10_英検5級_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/10_eiken_5_answer.docx",
      ansName: "10_英検5級_解答解説.docx"
    },
    eiken_4: {
      label: "11. 英検4級 総合（A4・2ページ 類似問題）",
      printHref: "./worksheets/11_eiken_4_print.docx",
      printName: "11_英検4級_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/11_eiken_4_answer.docx",
      ansName: "11_英検4級_解答解説.docx"
    },
    eiken_3: {
      label: "12. 英検3級 総合（A4・2ページ 類似問題）",
      printHref: "./worksheets/12_eiken_3_print.docx",
      printName: "12_英検3級_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/12_eiken_3_answer.docx",
      ansName: "12_英検3級_解答解説.docx"
    },
    eiken_pre2: {
      label: "13. 英検準2級 総合（A4・2ページ 類似問題）",
      printHref: "./worksheets/13_eiken_pre2_print.docx",
      printName: "13_英検準2級_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/13_eiken_pre2_answer.docx",
      ansName: "13_英検準2級_解答解説.docx"
    },
    eiken_2: {
      label: "14. 英検2級 総合（A4・2ページ 類似問題）",
      printHref: "./worksheets/14_eiken_2_print.docx",
      printName: "14_英検2級_類似問題プリント(A4・2ページ).docx",
      ansHref: "./worksheets/14_eiken_2_answer.docx",
      ansName: "14_英検2級_解答解説.docx"
    }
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
    if (el.extraApiKeyInput) el.extraApiKeyInput.value = "";
    syncApiKeyStatus("cleared");
  }

  function syncApiKeyStatus(mode = "normal") {
    const hasSaved = hasStoredApiKey();
    const hasInput = Boolean(
      el.topApiKeyInput.value.trim() ||
      el.topBeApiKeyInput.value.trim() ||
      (el.extraApiKeyInput && el.extraApiKeyInput.value.trim())
    );
    const canDelete = hasSaved || hasInput;

    el.deletePronounApiKeyBtn.disabled = !canDelete;
    el.deleteBeApiKeyBtn.disabled = !canDelete;
    if (el.deleteExtraApiKeyBtn) el.deleteExtraApiKeyBtn.disabled = !canDelete;

    let statusText = "未設定（APIキーはこのデバイスに保存されていません）";
    if (mode === "cleared") {
      statusText = "✅ このデバイスからAPIキーを削除しました。";
    } else if (hasSaved) {
      statusText = "🔑 このデバイスのブラウザにAPIキーが保存されています。";
    } else if (hasInput) {
      statusText = "📝 未保存のAPIキーが入力されています（スタート時に保存されます）。";
    }

    [el.pronounApiKeyStatus, el.beApiKeyStatus, el.extraApiKeyStatus].filter(Boolean).forEach((statusEl) => {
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
      lastUnit === "passive" ||
      lastUnit === "postModifier" ||
      lastUnit === "fivePatterns" ||
      lastUnit === "wordForms" ||
      lastUnit === "eiken" ||
      lastUnit === "eikenVocab" ||
      lastUnit === "eikenDialogue"
    ) {
      const normalizedUnit = (lastUnit === "eikenVocab" || lastUnit === "eikenDialogue") ? "eiken" : lastUnit;
      const unitRadio = document.querySelector(`input[name="studyUnit"][value="${normalizedUnit}"]`);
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

    // 後置修飾の復元
    const pmSettings = readJson(PM_SETTINGS_KEY, {});
    const pmLv = ["1", "2", "3", "4", "5"].includes(String(pmSettings.level))
      ? String(pmSettings.level)
      : "1";
    const pmLevelRadio = document.querySelector(`input[name="pmLevel"][value="${pmLv}"]`);
    if (pmLevelRadio) pmLevelRadio.checked = true;

    const pmCnt = ["5", "10", "15", "all"].includes(String(pmSettings.count))
      ? String(pmSettings.count)
      : "10";
    const pmCountRadio = document.querySelector(`input[name="pmCount"][value="${pmCnt}"]`);
    if (pmCountRadio) pmCountRadio.checked = true;

    // 5文型の復元
    const spSettings = readJson(SP_SETTINGS_KEY, {});
    const spLv = ["0", "1", "2", "3", "4", "5"].includes(String(spSettings.level))
      ? String(spSettings.level)
      : "0";
    const spLevelRadio = document.querySelector(`input[name="spLevel"][value="${spLv}"]`);
    if (spLevelRadio) spLevelRadio.checked = true;

    const spCnt = ["5", "10", "15", "all"].includes(String(spSettings.count))
      ? String(spSettings.count)
      : "10";
    const spCountRadio = document.querySelector(`input[name="spCount"][value="${spCnt}"]`);
    if (spCountRadio) spCountRadio.checked = true;

    // 語形変化の復元
    const wfSettings = readJson(WF_SETTINGS_KEY, {});
    const wfLv = ["1", "2", "3", "4"].includes(String(wfSettings.level)) ? String(wfSettings.level) : "1";
    const wfLevelRadio = document.querySelector(`input[name="wfLevel"][value="${wfLv}"]`);
    if (wfLevelRadio) wfLevelRadio.checked = true;
    const wfCnt = ["5", "10", "15", "all"].includes(String(wfSettings.count)) ? String(wfSettings.count) : "10";
    const wfCountRadio = document.querySelector(`input[name="wfCount"][value="${wfCnt}"]`);
    if (wfCountRadio) wfCountRadio.checked = true;
    const wfMd = ["wide", "full", "type"].includes(String(wfSettings.mode)) ? String(wfSettings.mode) : "wide";
    const wfModeRadio = document.querySelector(`input[name="wfMode"][value="${wfMd}"]`);
    if (wfModeRadio) wfModeRadio.checked = true;

    // 英検対策の復元（旧単位からの引き継ぎにも対応）
    const eikenSettings = readJson(EIKEN_SETTINGS_KEY, {});
    const ekGrade = ["7", "6", "5", "4", "3", "pre2", "pre2plus", "2"].includes(String(eikenSettings.grade)) ? String(eikenSettings.grade) : "5";
    const ekGradeRadio = document.querySelector(`input[name="eikenGrade"][value="${ekGrade}"]`);
    if (ekGradeRadio) ekGradeRadio.checked = true;
    const ekPart = ["lexicon", "vocab", "dialogue", "reading", "writing"].includes(String(eikenSettings.part)) ? String(eikenSettings.part) : "vocab";
    const safeEkPart = (ekPart === "writing" && !["3", "pre2", "pre2plus", "2"].includes(ekGrade)) ? "vocab" : ekPart;
    const ekPartRadio = document.querySelector(`input[name="eikenPart"][value="${safeEkPart}"]`);
    if (ekPartRadio) ekPartRadio.checked = true;
    const evCnt = ["10", "20", "30", "all"].includes(String(eikenSettings.vocabCount)) ? String(eikenSettings.vocabCount) : "10";
    const evCountRadio = document.querySelector(`input[name="evCount"][value="${evCnt}"]`);
    if (evCountRadio) evCountRadio.checked = true;
    const edCnt = ["5", "10", "20", "all"].includes(String(eikenSettings.dialogueCount)) ? String(eikenSettings.dialogueCount) : "10";
    const edCountRadio = document.querySelector(`input[name="edCount"][value="${edCnt}"]`);
    if (edCountRadio) edCountRadio.checked = true;
    const erCnt = ["5", "10", "15", "all"].includes(String(eikenSettings.readingCount)) ? String(eikenSettings.readingCount) : "10";
    const erCountRadio = document.querySelector(`input[name="erCount"][value="${erCnt}"]`);
    if (erCountRadio) erCountRadio.checked = true;

    if (el.extraApiKeyInput) el.extraApiKeyInput.value = sharedKey;
    let savedExtraSrc = "local";
    try {
      const s = localStorage.getItem(EXTRA_SOURCE_KEY);
      if (["local", "saved", "gemini"].includes(s)) savedExtraSrc = s;
    } catch (_) { /* ignore */ }
    const extraSrcRadio = document.querySelector(`input[name="extraSource"][value="${savedExtraSrc}"]`);
    if (extraSrcRadio) extraSrcRadio.checked = true;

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
    if (el.postModifierOptionsPanel) {
      el.postModifierOptionsPanel.classList.toggle("hidden", unit !== "postModifier");
    }
    if (el.fivePatternsOptionsPanel) {
      el.fivePatternsOptionsPanel.classList.toggle("hidden", unit !== "fivePatterns");
    }
    if (el.wordFormsOptionsPanel) {
      el.wordFormsOptionsPanel.classList.toggle("hidden", unit !== "wordForms");
    }
    if (el.eikenOptionsPanel) {
      el.eikenOptionsPanel.classList.toggle("hidden", unit !== "eiken");
    }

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
    const pmLv = document.querySelector('input[name="pmLevel"]:checked')?.value || "1";
    const spLv = document.querySelector('input[name="spLevel"]:checked')?.value || "0";
    const wfLv = document.querySelector('input[name="wfLevel"]:checked')?.value || "1";
    const ekGrade = document.querySelector('input[name="eikenGrade"]:checked')?.value || "5";
    const canWriteEiken = ["3", "pre2", "pre2plus", "2"].includes(ekGrade);
    if (el.eikenPartWritingRadio) {
      el.eikenPartWritingRadio.disabled = !canWriteEiken;
      if (!canWriteEiken && el.eikenPartWritingRadio.checked) {
        const vocabRadio = document.querySelector('input[name="eikenPart"][value="vocab"]');
        if (vocabRadio) vocabRadio.checked = true;
      }
    }
    if (el.eikenPartWritingCard) {
      el.eikenPartWritingCard.classList.toggle("is-disabled", !canWriteEiken);
    }
    if (el.eikenPartWritingDesc) {
      el.eikenPartWritingDesc.textContent = canWriteEiken
        ? "AI添削＆解答例2パターン付き（各級15問）"
        : "🔒 3級・準2級・準2級＋・2級を選択すると挑戦できます（7級予想・6級予想・5級・4級は英作文未対応）";
    }
    const ekPart = document.querySelector('input[name="eikenPart"]:checked')?.value || "vocab";
    if (el.eikenVocabCountGroup) el.eikenVocabCountGroup.classList.toggle("hidden", ekPart !== "vocab");
    if (el.eikenDialogueCountGroup) el.eikenDialogueCountGroup.classList.toggle("hidden", ekPart !== "dialogue");
    if (el.eikenReadingCountGroup) el.eikenReadingCountGroup.classList.toggle("hidden", ekPart !== "reading");
    if (el.eikenLexiconInfoGroup) el.eikenLexiconInfoGroup.classList.toggle("hidden", ekPart !== "lexicon");
    if (el.eikenWritingInfoGroup) el.eikenWritingInfoGroup.classList.toggle("hidden", ekPart !== "writing");

    const isExtraAiUnit =
      ["generalVerb", "presentPerfect", "progressive", "passive", "postModifier", "fivePatterns", "wordForms"].includes(unit) ||
      (unit === "eiken" && ekPart !== "writing" && ekPart !== "lexicon");
    const resolvedAiUnit = unit === "eiken"
      ? (ekPart === "dialogue" ? "eikenDialogue" : ekPart === "reading" ? "eikenReading" : "eikenVocab")
      : unit;
    if (el.englishExtraAiPanel) {
      el.englishExtraAiPanel.classList.toggle("hidden", !isExtraAiUnit);
    }
    let extraSource = document.querySelector('input[name="extraSource"]:checked')?.value || "local";
    if (isExtraAiUnit && window.INABA_AI_BANK) {
      const savedCnt = window.INABA_AI_BANK.getUnitBank("english", resolvedAiUnit).length;
      const summary = window.INABA_AI_BANK.getSubjectSummary("english");
      el.extraSourceSavedDesc.textContent = savedCnt > 0
        ? `この単元に保存されたAI問題 ${savedCnt}問 から出題`
        : "まだAI問題が保存されていません（Gemini AIで出題すると自動保存されます）";
      if (extraSource === "saved" && savedCnt === 0) {
        extraSource = "local";
        const locR = document.querySelector('input[name="extraSource"][value="local"]');
        if (locR) locR.checked = true;
      }
      el.extraSourceSavedRadio.disabled = savedCnt === 0;
      el.extraGeminiBox.classList.toggle("hidden", extraSource !== "gemini");
      el.extraBankSummary.innerHTML = `💾 <strong>英語AI保存問題（追加単元計）：${summary.total}問</strong>（この単元：${savedCnt}問）`;
      el.extraClearBankBtn.disabled = savedCnt === 0;
    }

    const aiSuffix = extraSource === "gemini" ? "（AI新規生成）" : extraSource === "saved" ? "（保存AI問題）" : "";

    if (unit === "pronoun") {
      el.launchBtn.textContent = "▶ 代名詞トレーニングをスタート";
    } else if (unit === "generalVerb") {
      el.launchBtn.textContent =
        gvStep === "thirdPerson"
          ? `▶ 一般動詞（3単現 Level ${gvThirdLv}）をスタート${aiSuffix}`
          : gvStep === "tense"
          ? `▶ 一般動詞（時制 Level ${gvTenseLv}）をスタート${aiSuffix}`
          : `▶ 一般動詞（並べ替え Level ${gvReorderLv}）をスタート${aiSuffix}`;
    } else if (unit === "presentPerfect") {
      el.launchBtn.textContent = `▶ 現在完了形 Level ${ppLv} をスタート${aiSuffix}`;
    } else if (unit === "progressive") {
      el.launchBtn.textContent = `▶ 進行形 Level ${pgLv} をスタート${aiSuffix}`;
    } else if (unit === "passive") {
      el.launchBtn.textContent = `▶ 受動態 Level ${pvLv} をスタート${aiSuffix}`;
    } else if (unit === "postModifier") {
      el.launchBtn.textContent = `▶ 後置修飾 Level ${pmLv} をスタート${aiSuffix}`;
    } else if (unit === "fivePatterns") {
      el.launchBtn.textContent = `▶ 5文型 Level ${spLv} をスタート${aiSuffix}`;
    } else if (unit === "wordForms") {
      const wfNames = { "1": "複数形", "2": "三単現のs", "3": "〜ing形", "4": "過去分詞" };
      el.launchBtn.textContent = `▶ 書いて覚える語形変化（${wfNames[wfLv] || "Lv." + wfLv}）をスタート${aiSuffix}`;
    } else if (unit === "eiken") {
      const ekNames = { "7": "7級（予想）", "6": "6級（予想）", "5": "5級", "4": "4級", "3": "3級", "pre2": "準2級", "pre2plus": "準2級＋", "2": "2級" };
      if (ekPart === "writing" && canWriteEiken) {
        el.launchBtn.textContent = `▶ 英検 ${ekNames[ekGrade] || ekGrade} 英作文（AI添削・解答例）をスタート`;
      } else if (ekPart === "lexicon") {
        el.launchBtn.textContent = `▶ 英検 ${ekNames[ekGrade] || ekGrade} 単語と表現コーナーを開く`;
      } else {
        const partLabel =
          ekPart === "dialogue" ? "対話文（大問2対策）" :
          ekPart === "reading" ? "長文読解（オリジナル長文対策）" :
          "単語・熟語（大問1対策）";
        el.launchBtn.textContent = `▶ 英検 ${ekNames[ekGrade] || ekGrade} ${partLabel}をスタート${aiSuffix}`;
      }
    } else {
      el.launchBtn.textContent = `▶ Be動詞 Level ${bLevel} をスタート`;
    }

    // 選択中単元に対応するWordプリントダウンロードUIを同期（英検は選択級ごと）
    const printKey = unit === "eiken" ? ((ekGrade === "7" || ekGrade === "6") ? "eiken_5" : ekGrade === "pre2plus" ? "eiken_pre2" : `eiken_${ekGrade}`) : unit;
    const printMeta = PRINT_DOCX_MAP[printKey];
    if (printMeta && el.selectedPrintUnitName && el.selectedPrintDocxBtn && el.selectedAnswerDocxBtn) {
      el.selectedPrintUnitName.textContent =
        unit === "eiken" && (ekGrade === "7" || ekGrade === "6")
          ? `10. 英検5級 総合（英検${ekGrade}級予想の基礎確認用・A4 2ページ）`
          : printMeta.label;
      el.selectedPrintDocxBtn.href = printMeta.printHref;
      el.selectedPrintDocxBtn.setAttribute("download", printMeta.printName);
      el.selectedAnswerDocxBtn.href = printMeta.ansHref;
      el.selectedAnswerDocxBtn.setAttribute("download", printMeta.ansName);
    }
    document.querySelectorAll("#printDownloadGrid .print-card").forEach((card) => {
      card.classList.toggle("is-current", card.dataset.printUnit === printKey);
    });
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

    const selectedEkPart = document.querySelector('input[name="eikenPart"]:checked')?.value || "vocab";
    if (
      unit === "generalVerb" ||
      unit === "presentPerfect" ||
      unit === "progressive" ||
      unit === "passive" ||
      unit === "postModifier" ||
      unit === "fivePatterns" ||
      unit === "wordForms" ||
      (unit === "eiken" && selectedEkPart !== "writing" && selectedEkPart !== "lexicon")
    ) {
      const extraSource = document.querySelector('input[name="extraSource"]:checked')?.value || "local";
      const extraKey = el.extraApiKeyInput ? el.extraApiKeyInput.value.trim() : "";
      if (extraKey) persistSharedApiKey(extraKey, "__sharedApiKey");
      try { localStorage.setItem(EXTRA_SOURCE_KEY, extraSource); } catch (_) { /* ignore */ }

      if (extraSource === "gemini" || extraSource === "saved") {
        const activeKey = extraKey || getSharedApiKey(readJson(PRONOUN_SETTINGS_KEY, {}), readJson(BE_SETTINGS_KEY, {}));
        if (extraSource === "gemini" && !activeKey) {
          alert("Gemini AI で問題を作成するには API キーを入力してください（保存済み問題や内蔵問題はキー不要です）。");
          el.extraGeminiBox.classList.remove("hidden");
          el.extraApiKeyInput.focus();
          return;
        }
        let lv = "1";
        let cnt = "10";
        let aiUnit = unit;
        if (unit === "generalVerb") {
          const gvStep = document.querySelector('input[name="gvStep"]:checked')?.value || "reorder";
          lv = gvStep;
          cnt = document.querySelector('input[name="gvCount"]:checked')?.value || "10";
        } else if (unit === "presentPerfect") {
          lv = document.querySelector('input[name="ppLevel"]:checked')?.value || "1";
          cnt = document.querySelector('input[name="ppCount"]:checked')?.value || "10";
        } else if (unit === "progressive") {
          lv = document.querySelector('input[name="pgLevel"]:checked')?.value || "1";
          cnt = document.querySelector('input[name="pgCount"]:checked')?.value || "10";
        } else if (unit === "passive") {
          lv = document.querySelector('input[name="pvLevel"]:checked')?.value || "1";
          cnt = document.querySelector('input[name="pvCount"]:checked')?.value || "10";
        } else if (unit === "postModifier") {
          lv = document.querySelector('input[name="pmLevel"]:checked')?.value || "1";
          cnt = document.querySelector('input[name="pmCount"]:checked')?.value || "10";
        } else if (unit === "fivePatterns") {
          lv = document.querySelector('input[name="spLevel"]:checked')?.value || "0";
          cnt = document.querySelector('input[name="spCount"]:checked')?.value || "10";
        } else if (unit === "wordForms") {
          lv = document.querySelector('input[name="wfLevel"]:checked')?.value || "1";
          cnt = document.querySelector('input[name="wfCount"]:checked')?.value || "10";
        } else if (unit === "eiken") {
          const ekPart = document.querySelector('input[name="eikenPart"]:checked')?.value || "vocab";
          aiUnit = ekPart === "dialogue" ? "eikenDialogue" : ekPart === "reading" ? "eikenReading" : "eikenVocab";
          lv = document.querySelector('input[name="eikenGrade"]:checked')?.value || "5";
          cnt = ekPart === "dialogue"
            ? (document.querySelector('input[name="edCount"]:checked')?.value || "10")
            : ekPart === "reading"
            ? (document.querySelector('input[name="erCount"]:checked')?.value || "10")
            : (document.querySelector('input[name="evCount"]:checked')?.value || "10");
        }
        const aiParams = new URLSearchParams({
          subject: "english",
          unit: aiUnit,
          level: lv,
          count: cnt === "all" ? "10" : cnt,
          mode: extraSource === "gemini" ? "ai" : "saved"
        });
        window.location.href = `../shared/ai-quiz.html?${aiParams.toString()}`;
        return;
      }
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

    if (unit === "postModifier") {
      const pmLevel = document.querySelector('input[name="pmLevel"]:checked')?.value || "1";
      const pmCount = document.querySelector('input[name="pmCount"]:checked')?.value || "10";
      writeJson(PM_SETTINGS_KEY, {
        level: pmLevel,
        count: pmCount
      });
      const params = new URLSearchParams({
        level: pmLevel,
        count: pmCount
      });
      window.location.href = `./後置修飾/index.html?${params.toString()}`;
      return;
    }

    if (unit === "fivePatterns") {
      const spLevel = document.querySelector('input[name="spLevel"]:checked')?.value || "0";
      const spCount = document.querySelector('input[name="spCount"]:checked')?.value || "10";
      writeJson(SP_SETTINGS_KEY, {
        level: spLevel,
        count: spCount
      });
      const params = new URLSearchParams({
        level: spLevel,
        count: spCount
      });
      window.location.href = `./5文型/index.html?${params.toString()}`;
      return;
    }

    if (unit === "wordForms") {
      const wfLevel = document.querySelector('input[name="wfLevel"]:checked')?.value || "1";
      const wfCount = document.querySelector('input[name="wfCount"]:checked')?.value || "10";
      const wfMode = document.querySelector('input[name="wfMode"]:checked')?.value || "wide";
      writeJson(WF_SETTINGS_KEY, { level: wfLevel, count: wfCount, mode: wfMode });
      const params = new URLSearchParams({ level: wfLevel, count: wfCount, mode: wfMode });
      window.location.href = `./語形変化/index.html?${params.toString()}`;
      return;
    }

    if (unit === "eiken") {
      const ekGrade = document.querySelector('input[name="eikenGrade"]:checked')?.value || "5";
      const rawPart = document.querySelector('input[name="eikenPart"]:checked')?.value || "vocab";
      const canWrite = ["3", "pre2", "pre2plus", "2"].includes(ekGrade);
      const ekPart = (rawPart === "writing" && !canWrite) ? "vocab" : rawPart;
      const evCount = document.querySelector('input[name="evCount"]:checked')?.value || "10";
      const edCount = document.querySelector('input[name="edCount"]:checked')?.value || "10";
      const erCount = document.querySelector('input[name="erCount"]:checked')?.value || "10";
      writeJson(EIKEN_SETTINGS_KEY, {
        grade: ekGrade,
        part: ekPart,
        vocabCount: evCount,
        dialogueCount: edCount,
        readingCount: erCount
      });
      if (ekPart === "writing") {
        const params = new URLSearchParams({ level: ekGrade });
        window.location.href = `./英検作文/index.html?${params.toString()}`;
      } else if (ekPart === "lexicon") {
        const params = new URLSearchParams({ level: ekGrade });
        window.location.href = `./英検単語表現/index.html?${params.toString()}`;
      } else if (ekPart === "dialogue") {
        const params = new URLSearchParams({ level: ekGrade, count: edCount });
        window.location.href = `./英検対話/index.html?${params.toString()}`;
      } else if (ekPart === "reading") {
        const params = new URLSearchParams({ level: ekGrade, count: erCount });
        window.location.href = `./英検長文/index.html?${params.toString()}`;
      } else {
        const params = new URLSearchParams({ level: ekGrade, count: evCount });
        window.location.href = `./英検単語/index.html?${params.toString()}`;
      }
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
    document.querySelectorAll('input[name="ppLevel"], input[name="pgLevel"], input[name="pvLevel"], input[name="pmLevel"], input[name="spLevel"], input[name="wfLevel"], input[name="eikenGrade"], input[name="eikenPart"]').forEach((r) => {
      r.addEventListener("change", syncPanels);
    });
    document.querySelectorAll('input[name="extraSource"]').forEach((r) => {
      r.addEventListener("change", () => {
        try { localStorage.setItem(EXTRA_SOURCE_KEY, r.value); } catch (_) { /* ignore */ }
        syncPanels();
      });
    });

    // 代名詞とBe動詞と追加単元のAPIキー入力欄をリアルタイム同期し、状態表示を更新
    el.topApiKeyInput.addEventListener("input", () => {
      el.topBeApiKeyInput.value = el.topApiKeyInput.value;
      if (el.extraApiKeyInput) el.extraApiKeyInput.value = el.topApiKeyInput.value;
      syncApiKeyStatus("normal");
    });
    el.topBeApiKeyInput.addEventListener("input", () => {
      el.topApiKeyInput.value = el.topBeApiKeyInput.value;
      if (el.extraApiKeyInput) el.extraApiKeyInput.value = el.topBeApiKeyInput.value;
      syncApiKeyStatus("normal");
    });
    if (el.extraApiKeyInput) {
      el.extraApiKeyInput.addEventListener("input", () => {
        el.topApiKeyInput.value = el.extraApiKeyInput.value;
        el.topBeApiKeyInput.value = el.extraApiKeyInput.value;
        syncApiKeyStatus("normal");
      });
    }

    if (el.extraExportBankBtn && window.INABA_AI_BANK) {
      el.extraExportBankBtn.addEventListener("click", () => {
        const bundle = window.INABA_AI_BANK.exportSubjectBundle("english");
        const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "ai-questions-english.json";
        a.click();
        URL.revokeObjectURL(a.href);
      });
      el.extraImportBankBtn.addEventListener("click", () => {
        el.extraImportBankInput.value = "";
        el.extraImportBankInput.click();
      });
      el.extraImportBankInput.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          const added = window.INABA_AI_BANK.importSubjectBundle("english", JSON.parse(text));
          alert(`✅ ${added}問の英語AI問題を読み込み・保存しました！`);
          syncPanels();
        } catch (err) {
          alert(`読み込みに失敗しました：${err.message}`);
        }
      });
      el.extraClearBankBtn.addEventListener("click", () => {
        const unit = document.querySelector('input[name="studyUnit"]:checked')?.value || "";
        if (!unit) return;
        const ekPart = document.querySelector('input[name="eikenPart"]:checked')?.value || "vocab";
        const targetUnit = unit === "eiken"
          ? (ekPart === "dialogue" ? "eikenDialogue" : ekPart === "reading" ? "eikenReading" : "eikenVocab")
          : unit;
        if (confirm("この単元に保存されているAI問題をすべて削除しますか？")) {
          window.INABA_AI_BANK.clearUnitBank("english", targetUnit);
          const locR = document.querySelector('input[name="extraSource"][value="local"]');
          if (locR) locR.checked = true;
          syncPanels();
        }
      });
    }

    [el.deletePronounApiKeyBtn, el.deleteBeApiKeyBtn, el.deleteExtraApiKeyBtn, el.deleteDeviceApiKeyBtn].filter(Boolean).forEach((btn) => {
      btn.addEventListener("click", clearStoredApiKey);
    });

    el.launchBtn.addEventListener("click", launchSelectedUnit);
  }

  restoreSelections();
  bindEvents();
  if (el.audioToggleBtn && window.INABA_ENGLISH_AUDIO) {
    window.INABA_ENGLISH_AUDIO.bindToggleButton(el.audioToggleBtn, {
      onText: "🔊 解答後の自動音声：ON",
      offText: "🔇 解答後の自動音声：OFF"
    });
  }
})();
