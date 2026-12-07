// 英文法トレーニング トップページ制御ロジック

(function () {
  const PRONOUN_SETTINGS_KEY = "pronoun_trainer_settings_v1";
  const PRONOUN_AI_BANK_KEY = "pronoun_trainer_ai_bank_v1";
  const BE_SETTINGS_KEY = "be_verb_step1_settings_v1";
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
    pronounLocalSummary: document.getElementById("pronounLocalSummary"),
    topGeminiBox: document.getElementById("topGeminiBox"),
    topApiKeyInput: document.getElementById("topApiKeyInput"),
    topReflexiveCheck: document.getElementById("topReflexiveCheck"),
    topLabelsCheck: document.getElementById("topLabelsCheck"),
    topStrictCheck: document.getElementById("topStrictCheck"),

    beLocalSummary: document.getElementById("beLocalSummary"),
    topBeGeminiBox: document.getElementById("topBeGeminiBox"),
    topBeApiKeyInput: document.getElementById("topBeApiKeyInput"),
    topBeDifficultyGroup: document.getElementById("topBeDifficultyGroup"),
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

  // 前回選択した単元と各単元の設定をUIへ反映
  function restoreSelections() {
    const lastUnit = localStorage.getItem(TOP_UNIT_KEY);
    if (lastUnit === "pronoun" || lastUnit === "beVerb") {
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

    const pDiff = ["mixed", "basic", "standard"].includes(pSettings.difficulty)
      ? pSettings.difficulty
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
        ? `元の49問＋AI保存${savedCount}問から10問出題`
        : "収録49問からランダムに10問出題";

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

    syncPanels();
  }

  // 選択された単元・レベル・出題元に応じてパネルとサマリーを切り替え
  function syncPanels() {
    const unit = document.querySelector('input[name="studyUnit"]:checked')?.value || "pronoun";
    el.pronounOptionsPanel.classList.toggle("hidden", unit !== "pronoun");
    el.beVerbOptionsPanel.classList.toggle("hidden", unit !== "beVerb");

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

    el.launchBtn.textContent =
      unit === "pronoun"
        ? "▶ 代名詞トレーニングをスタート"
        : `▶ Be動詞 Level ${bLevel} をスタート`;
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

      if (apiKey) {
        try {
          localStorage.setItem(SHARED_KEY_STORAGE, apiKey);
          window.name = JSON.stringify({ __pronounApiKey: apiKey, __sharedApiKey: apiKey });
        } catch (_) {
          // 無視
        }
      }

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

    if (apiKey) {
      try {
        localStorage.setItem(SHARED_KEY_STORAGE, apiKey);
        window.name = JSON.stringify({ __beVerbApiKey: apiKey, __sharedApiKey: apiKey });
      } catch (_) {
        // 無視
      }
    }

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

    // 代名詞とBe動詞のAPIキー入力欄をリアルタイム同期
    el.topApiKeyInput.addEventListener("input", () => {
      el.topBeApiKeyInput.value = el.topApiKeyInput.value;
    });
    el.topBeApiKeyInput.addEventListener("input", () => {
      el.topApiKeyInput.value = el.topBeApiKeyInput.value;
    });

    el.launchBtn.addEventListener("click", launchSelectedUnit);
  }

  restoreSelections();
  bindEvents();
})();
