// Be動詞トレーニング（Level 1〜3）メインロジック

(function () {
  const LETTERS = ["A", "B", "C"];
  const SETTINGS_KEY = "be_verb_step1_settings_v1";
  const SHARED_KEY_STORAGE = "english_edu_shared_api_key_v1";
  const PRONOUN_SETTINGS_KEY = "pronoun_trainer_settings_v1";

  const AI_BANK_KEYS = {
    1: "be_verb_l1_ai_bank_v1",
    2: "be_verb_l2_ai_bank_v1",
    3: "be_verb_l3_ai_bank_v1"
  };

  const DEFAULT_SETTINGS = {
    level: 1, // 1 | 2 | 3
    sourceMode: "local", // "local" | "gemini"
    apiKey: "",
    model: "gemini-3.8-flash",
    customModel: "",
    questionCount: 10,
    l1Difficulty: "mixed", // "mixed" | "basic" | "standard"
    autoSaveAiQuestions: true
  };

  // Level 1 用：場所・時間・熟語や「好き・住む・知っている」など間違えやすい文のID群
  const L1_TRICKY_IDS = new Set([
    6, 8, 9, 11, 12, 17, 19, 20, 22, 23, 25, 31, 32, 33, 35, 36, 44, 46, 47,
    54, 57, 59, 68, 70, 72, 75, 81, 87, 88, 89, 94, 98, 99
  ]);

  const state = {
    settings: loadSettings(),
    sessionLevel: 1,
    items: [], // Level 1: round { choices, correctIndex, source }, Level 2/3: question object
    currentIndex: 0,
    answered: false,
    isReviewSession: false,
    lastSavedAiCount: 0,
    history: []
  };

  const el = {
    mainStage: document.querySelector(".main-stage"),
    modeBadge: document.getElementById("modeBadge"),
    questionCounter: document.getElementById("questionCounter"),
    scoreCounter: document.getElementById("scoreCounter"),
    progressBar: document.getElementById("progressBar"),
    restartBtn: document.getElementById("restartBtn"),
    openSettingsBtn: document.getElementById("openSettingsBtn"),
    levelTabs: document.querySelectorAll(".level-tab"),

    level1View: document.getElementById("level1View"),
    choicesGrid: document.getElementById("choicesGrid"),
    feedbackBar: document.getElementById("feedbackBar"),
    feedbackBadge: document.getElementById("feedbackBadge"),
    feedbackSummary: document.getElementById("feedbackSummary"),
    nextBtnL1: document.getElementById("nextBtnL1"),

    fillView: document.getElementById("fillView"),
    fillLevelBadge: document.getElementById("fillLevelBadge"),
    fillSourceBadge: document.getElementById("fillSourceBadge"),
    legendTenseChip: document.getElementById("legendTenseChip"),
    fillSpeakBtn: document.getElementById("fillSpeakBtn"),
    fillSentenceDisplay: document.getElementById("fillSentenceDisplay"),
    fillTranslationDisplay: document.getElementById("fillTranslationDisplay"),
    fillFeedbackBox: document.getElementById("fillFeedbackBox"),
    fillFeedbackBadge: document.getElementById("fillFeedbackBadge"),
    fillFeedbackDetail: document.getElementById("fillFeedbackDetail"),
    fillExplanationText: document.getElementById("fillExplanationText"),
    nextBtnFill: document.getElementById("nextBtnFill"),

    beButtonsFooter: document.getElementById("beButtonsFooter"),
    beBoardTitle: document.getElementById("beBoardTitle"),
    beBoardHint: document.getElementById("beBoardHint"),
    beButtonsContainer: document.getElementById("beButtonsContainer"),

    loadingView: document.getElementById("loadingView"),
    loadingSubtext: document.getElementById("loadingSubtext"),
    errorView: document.getElementById("errorView"),
    errorMessageText: document.getElementById("errorMessageText"),
    errorRawText: document.getElementById("errorRawText"),
    retryAiBtn: document.getElementById("retryAiBtn"),
    fallbackLocalBtn: document.getElementById("fallbackLocalBtn"),
    openSettingsFromErrorBtn: document.getElementById("openSettingsFromErrorBtn"),

    resultView: document.getElementById("resultView"),
    resultLabel: document.getElementById("resultLabel"),
    accuracyRate: document.getElementById("accuracyRate"),
    resultFraction: document.getElementById("resultFraction"),
    resultSavedNotice: document.getElementById("resultSavedNotice"),
    resultComment: document.getElementById("resultComment"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    retryWrongBtn: document.getElementById("retryWrongBtn"),
    reviewList: document.getElementById("reviewList"),

    settingsModal: document.getElementById("settingsModal"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    settingsForm: document.getElementById("settingsForm"),
    levelSelect: document.getElementById("levelSelect"),
    questionCountSelect: document.getElementById("questionCountSelect"),
    geminiSettingsGroup: document.getElementById("geminiSettingsGroup"),
    apiKeyInput: document.getElementById("apiKeyInput"),
    modelSelect: document.getElementById("modelSelect"),
    customModelGroup: document.getElementById("customModelGroup"),
    customModelInput: document.getElementById("customModelInput"),
    l1DifficultyGroup: document.getElementById("l1DifficultyGroup"),
    l1DifficultySelect: document.getElementById("l1DifficultySelect"),
    autoSaveAiCheck: document.getElementById("autoSaveAiCheck"),
    poolManageTitle: document.getElementById("poolManageTitle"),
    poolCountText: document.getElementById("poolCountText"),
    copyJsBtn: document.getElementById("copyJsBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    importJsonBtn: document.getElementById("importJsonBtn"),
    importJsonInput: document.getElementById("importJsonInput"),
    clearSavedBankBtn: document.getElementById("clearSavedBankBtn"),
    poolActionStatus: document.getElementById("poolActionStatus"),
    testApiBtn: document.getElementById("testApiBtn"),
    testApiStatus: document.getElementById("testApiStatus")
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      // 旧設定の difficulty を l1Difficulty へ引き継ぐ
      if (parsed.difficulty && !parsed.l1Difficulty) {
        parsed.l1Difficulty = parsed.difficulty;
      }
      const merged = { ...DEFAULT_SETTINGS, ...parsed };
      if (!merged.apiKey) {
        merged.apiKey = loadSharedApiKey();
      }
      return merged;
    } catch (_) {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function loadSharedApiKey() {
    try {
      const shared = localStorage.getItem(SHARED_KEY_STORAGE);
      if (shared) return shared;
      const pRaw = localStorage.getItem(PRONOUN_SETTINGS_KEY);
      if (pRaw) {
        const pObj = JSON.parse(pRaw);
        if (pObj && typeof pObj.apiKey === "string") return pObj.apiKey;
      }
    } catch (_) {
      // 無視
    }
    return "";
  }

  function saveSettings(newSettings) {
    state.settings = { ...DEFAULT_SETTINGS, ...newSettings };
    state.settings.level = [1, 2, 3].includes(Number(state.settings.level))
      ? Number(state.settings.level)
      : 1;
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
      if (state.settings.apiKey) {
        localStorage.setItem(SHARED_KEY_STORAGE, state.settings.apiKey);
      }
    } catch (_) {
      // localStorageが使えない環境でも継続する
    }
  }

  function getActiveModel() {
    if (state.settings.model === "custom") {
      return (state.settings.customModel || "").trim() || "gemini-3.8-flash";
    }
    return state.settings.model || "gemini-3.8-flash";
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // レベルごとの内蔵問題データを取得
  function getBuiltinForLevel(level) {
    if (level === 1) return window.BE_VERB_L1_SENTENCES || [];
    if (level === 2) return window.BE_VERB_L2_QUESTIONS || [];
    return window.BE_VERB_L3_QUESTIONS || [];
  }

  // レベルごとの保存済みAI問題の妥当性検証
  function isValidItemForLevel(level, item) {
    if (!item || typeof item !== "object") return false;
    if (level === 1) {
      return (
        (item.type === "be" || item.type === "general") &&
        typeof item.ja === "string" &&
        item.ja.trim() !== "" &&
        typeof item.en === "string" &&
        item.en.trim() !== ""
      );
    }
    if (level === 2) {
      return (
        typeof item.sentence === "string" &&
        item.sentence.includes("___") &&
        typeof item.subject === "string" &&
        typeof item.translation === "string" &&
        ["am", "is", "are"].includes((item.answer || "").toLowerCase())
      );
    }
    return (
      typeof item.sentence === "string" &&
      item.sentence.includes("___") &&
      typeof item.subject === "string" &&
      Array.isArray(item.tenseWords) &&
      item.tenseWords.length > 0 &&
      typeof item.translation === "string" &&
      ["am", "is", "are", "was", "were", "be"].includes((item.answer || "").toLowerCase())
    );
  }

  function loadSavedAiBank(level) {
    try {
      const raw = localStorage.getItem(AI_BANK_KEYS[level]);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item) => isValidItemForLevel(level, item));
    } catch (_) {
      return [];
    }
  }

  function saveAiBank(level, list) {
    try {
      localStorage.setItem(AI_BANK_KEYS[level], JSON.stringify(list));
    } catch (_) {
      // 無視
    }
  }

  function getDedupKey(level, item) {
    return level === 1 ? item.ja.trim().toLowerCase() : item.sentence.trim().toLowerCase();
  }

  // AI生成問題を既存プールへ重複なしで追記し、追加件数を返す
  function appendQuestionsToSavedBank(level, newItems) {
    const existingBank = loadSavedAiBank(level);
    const builtin = getBuiltinForLevel(level);
    const seen = new Set([...builtin, ...existingBank].map((it) => getDedupKey(level, it)));

    let added = 0;
    for (const item of newItems) {
      if (!isValidItemForLevel(level, item)) continue;
      const key = getDedupKey(level, item);
      if (seen.has(key)) continue;

      seen.add(key);
      if (level === 1) {
        existingBank.push({
          type: item.type,
          ja: item.ja.trim(),
          en: item.en.trim(),
          verbNote: typeof item.verbNote === "string" ? item.verbNote.trim() : "",
          savedAt: new Date().toISOString()
        });
      } else if (level === 2) {
        existingBank.push({
          sentence: item.sentence.trim(),
          subject: item.subject.trim(),
          translation: item.translation.trim(),
          answer: item.answer.trim().toLowerCase(),
          explanation: typeof item.explanation === "string" ? item.explanation.trim() : "",
          savedAt: new Date().toISOString()
        });
      } else {
        existingBank.push({
          sentence: item.sentence.trim(),
          subject: item.subject.trim(),
          tenseWords: item.tenseWords.map((w) => String(w).trim()).filter(Boolean),
          tenseType: item.tenseType || "present",
          translation: item.translation.trim(),
          answer: item.answer.trim().toLowerCase(),
          explanation: typeof item.explanation === "string" ? item.explanation.trim() : "",
          savedAt: new Date().toISOString()
        });
      }
      added += 1;
    }

    if (added > 0) {
      saveAiBank(level, existingBank);
    }
    return added;
  }

  // Level 1 用：3択ラウンド生成
  function buildLevel1RoundsFromPool(sourcePool, fallbackPool, count) {
    const allBe = sourcePool.filter((q) => q.type === "be");
    const allGen = sourcePool.filter((q) => q.type === "general");

    let bePool = shuffleArray(allBe);
    let genPool = shuffleArray(allGen);

    if (bePool.length < count) {
      const used = new Set(bePool.map((q) => q.ja));
      bePool = bePool.concat(
        shuffleArray(fallbackPool.filter((q) => q.type === "be" && !used.has(q.ja)))
      );
    }
    if (genPool.length < count * 2) {
      const used = new Set(genPool.map((q) => q.ja));
      genPool = genPool.concat(
        shuffleArray(fallbackPool.filter((q) => q.type === "general" && !used.has(q.ja)))
      );
    }

    const rounds = [];
    for (let i = 0; i < count; i++) {
      const beItem = bePool[i % bePool.length];
      const gen1 = genPool[(i * 2) % genPool.length];
      const gen2 = genPool[(i * 2 + 1) % genPool.length];
      const choices = shuffleArray([beItem, gen1, gen2]);
      const correctIndex = choices.findIndex((c) => c.ja === beItem.ja);
      rounds.push({
        choices,
        correctIndex,
        source: beItem.source || "local"
      });
    }
    return rounds;
  }

  function pickLocalLevel1Rounds(count) {
    const builtin = getBuiltinForLevel(1).map((q) => ({ ...q, source: "local" }));
    const saved = loadSavedAiBank(1).map((q) => ({ ...q, source: "saved-ai" }));
    const combined = [...builtin, ...saved];

    const diff = state.settings.l1Difficulty || "mixed";
    const filtered = combined.filter((item) => {
      if (!item.id) return true; // AI保存問題は常に候補に含める
      if (diff === "basic") return !L1_TRICKY_IDS.has(item.id);
      if (diff === "standard") return L1_TRICKY_IDS.has(item.id);
      return true;
    });

    return buildLevel1RoundsFromPool(filtered, combined, count);
  }

  // Level 2 / 3 用：問題セット抽出
  function pickLocalFillQuestions(level, count) {
    const builtin = getBuiltinForLevel(level).map((q) => ({ ...q, source: "local" }));
    const saved = loadSavedAiBank(level).map((q) => ({ ...q, source: "saved-ai" }));
    return shuffleArray([...builtin, ...saved]).slice(0, count);
  }

  // 画面表示切り替え
  function showView(viewName) {
    el.level1View.classList.toggle("hidden", viewName !== "level1");
    el.fillView.classList.toggle("hidden", viewName !== "fill");
    el.loadingView.classList.toggle("hidden", viewName !== "loading");
    el.errorView.classList.toggle("hidden", viewName !== "error");
    el.resultView.classList.toggle("hidden", viewName !== "result");

    el.beButtonsFooter.classList.toggle("hidden", viewName !== "fill");

    if (el.mainStage) {
      el.mainStage.scrollTop = 0;
    }
  }

  function updateLevelTabsAndBadge() {
    const lvl = state.sessionLevel;
    el.levelTabs.forEach((tab) => {
      tab.classList.toggle("is-active", Number(tab.dataset.level) === lvl);
    });

    const isGemini = state.settings.sourceMode === "gemini" && !state.isReviewSession;
    const modeLabel = state.isReviewSession
      ? "復習モード"
      : isGemini
      ? `Gemini AI (${getActiveModel()})`
      : "内蔵問題";

    el.modeBadge.textContent = `Level ${lvl}・${modeLabel}`;
    el.modeBadge.className = `mode-badge ${isGemini ? "mode-gemini" : ""}`;
  }

  function updateProgressUI() {
    const total = state.items.length || state.settings.questionCount || 10;
    const currentDisplay = Math.min(state.currentIndex + 1, total);
    const correctCount = state.history.filter((h) => h.isCorrect).length;
    const prefix = state.isReviewSession ? "復習" : "第";

    el.questionCounter.textContent = `${prefix} ${currentDisplay} / ${total} 問`;
    el.scoreCounter.textContent = `正解 ${correctCount}`;

    const ratio = state.answered
      ? ((state.currentIndex + 1) / total) * 100
      : ((state.currentIndex + 0.35) / total) * 100;
    el.progressBar.style.width = `${Math.min(100, Math.max(5, ratio))}%`;
  }

  // 英文の音声読み上げ
  function speakEnglish(text) {
    if (!text || !window.speechSynthesis) {
      alert("このブラウザは音声読み上げ機能に対応していません。");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }

  // 空欄の位置に応じた大文字・小文字の整形
  function formatWordForSentence(sentence, word) {
    if (!word) return "";
    const idx = sentence.indexOf("___");
    if (idx === -1) return word;
    const prefix = sentence.slice(0, idx);
    const isSentenceStart = idx === 0 || /[.!?]\s+$/.test(prefix);
    return isSentenceStart ? word.charAt(0).toUpperCase() + word.slice(1) : word.toLowerCase();
  }

  function buildCompletedSentence(sentence, word) {
    return sentence.replace("___", formatWordForSentence(sentence, word));
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // 既存のハイライト範囲と重ならない位置で語句を検索する
  function findNonOverlappingSpan(sentence, phrase, occupiedSpans) {
    if (!phrase) return null;
    const escaped = escapeRegExp(phrase.trim());
    const regex = new RegExp(`(?<![A-Za-z0-9'])${escaped}(?![A-Za-z0-9'])`, "gi");
    let match;
    while ((match = regex.exec(sentence)) !== null) {
      const start = match.index;
      const end = start + match[0].length;
      const overlaps = occupiedSpans.some((sp) => start < sp.end && end > sp.start);
      if (!overlaps) {
        return { start, end, text: match[0] };
      }
    }
    return null;
  }

  // 主語（青）と時制の目印（橙）を強調表示した英文DOMを構築
  function renderHighlightedSentence(containerEl, question, level) {
    const sentence = question.sentence;
    const spans = [];

    const blankIdx = sentence.indexOf("___");
    if (blankIdx !== -1) {
      spans.push({ kind: "blank", start: blankIdx, end: blankIdx + 3, text: "___" });
    }

    const subjSpan = findNonOverlappingSpan(sentence, question.subject, spans);
    if (subjSpan) {
      spans.push({ kind: "subject", ...subjSpan });
    }

    if (level === 3 && Array.isArray(question.tenseWords)) {
      for (const tw of question.tenseWords) {
        const tSpan = findNonOverlappingSpan(sentence, tw, spans);
        if (tSpan) {
          spans.push({ kind: "tense", ...tSpan });
        }
      }
    }

    spans.sort((a, b) => a.start - b.start);

    containerEl.innerHTML = "";
    let cursor = 0;
    for (const sp of spans) {
      if (sp.start > cursor) {
        containerEl.appendChild(document.createTextNode(sentence.slice(cursor, sp.start)));
      }
      if (sp.kind === "blank") {
        const slot = document.createElement("span");
        slot.id = "fillBlankSlot";
        slot.className = "blank-slot";
        slot.textContent = "（　　）";
        containerEl.appendChild(slot);
      } else if (sp.kind === "subject") {
        const mark = document.createElement("mark");
        mark.className = "highlight-subject";
        mark.textContent = sp.text;
        containerEl.appendChild(mark);
      } else if (sp.kind === "tense") {
        const mark = document.createElement("mark");
        mark.className = "highlight-tense";
        mark.textContent = sp.text;
        containerEl.appendChild(mark);
      }
      cursor = sp.end;
    }
    if (cursor < sentence.length) {
      containerEl.appendChild(document.createTextNode(sentence.slice(cursor)));
    }
  }

  // ==========================================
  // Level 1（3択見分け）描画・判定
  // ==========================================
  function renderCurrentLevel1() {
    const round = state.items[state.currentIndex];
    if (!round) return;

    state.answered = false;
    showView("level1");
    updateLevelTabsAndBadge();
    updateProgressUI();

    el.feedbackBar.classList.add("hidden");
    el.feedbackBar.classList.remove("is-correct", "is-wrong");
    el.choicesGrid.innerHTML = "";

    round.choices.forEach((item, idx) => {
      const letter = LETTERS[idx];
      const card = document.createElement("article");
      card.className = "choice-card is-clickable";

      const body = document.createElement("div");
      body.className = "choice-body";

      const topRow = document.createElement("div");
      topRow.className = "choice-top-row";

      const letterSpan = document.createElement("span");
      letterSpan.className = "choice-letter";
      letterSpan.textContent = letter;

      const typeBadge = document.createElement("span");
      typeBadge.className = `verb-type-badge hidden ${
        item.type === "be" ? "verb-type-be" : "verb-type-general"
      }`;
      typeBadge.textContent = item.type === "be" ? "Be動詞" : "一般動詞";

      topRow.appendChild(letterSpan);
      topRow.appendChild(typeBadge);

      const jaP = document.createElement("p");
      jaP.className = "choice-ja";
      jaP.textContent = item.ja;

      const detailDiv = document.createElement("div");
      detailDiv.className = "choice-answer-detail hidden";

      const enRow = document.createElement("div");
      enRow.className = "choice-en-row";

      const enP = document.createElement("p");
      enP.className = "choice-en";
      enP.textContent = item.en;

      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "btn btn-ghost btn-xs";
      speakBtn.textContent = "🔊";
      speakBtn.title = "英文を読み上げる";
      speakBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        speakEnglish(item.en);
      });

      enRow.appendChild(enP);
      enRow.appendChild(speakBtn);

      const noteP = document.createElement("p");
      noteP.className = "choice-note";
      noteP.textContent = item.verbNote;

      detailDiv.appendChild(enRow);
      detailDiv.appendChild(noteP);

      body.appendChild(topRow);
      body.appendChild(jaP);
      body.appendChild(detailDiv);

      const pickBtn = document.createElement("button");
      pickBtn.type = "button";
      pickBtn.className = "choice-pick-btn";
      pickBtn.textContent = `${letter} を選ぶ`;
      pickBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        handleLevel1Pick(idx);
      });

      card.addEventListener("click", () => {
        if (!state.answered) handleLevel1Pick(idx);
      });

      card.appendChild(body);
      card.appendChild(pickBtn);
      el.choicesGrid.appendChild(card);
    });
  }

  function handleLevel1Pick(chosenIdx) {
    if (state.answered) return;
    const round = state.items[state.currentIndex];
    if (!round) return;

    state.answered = true;
    const isCorrect = chosenIdx === round.correctIndex;
    state.history.push({ level: 1, item: round, chosenIndex: chosenIdx, isCorrect });

    const cards = el.choicesGrid.querySelectorAll(".choice-card");
    cards.forEach((card, idx) => {
      card.classList.remove("is-clickable");
      const pickBtn = card.querySelector(".choice-pick-btn");
      const typeBadge = card.querySelector(".verb-type-badge");
      const detailDiv = card.querySelector(".choice-answer-detail");

      if (typeBadge) typeBadge.classList.remove("hidden");
      if (detailDiv) detailDiv.classList.remove("hidden");
      if (pickBtn) pickBtn.disabled = true;

      if (idx === round.correctIndex) {
        card.classList.add("is-correct-be");
        if (pickBtn) {
          pickBtn.classList.add("btn-correct");
          pickBtn.textContent = `${LETTERS[idx]}：正解（Be動詞）`;
        }
      } else if (idx === chosenIdx) {
        card.classList.add("is-wrong-picked");
        if (pickBtn) {
          pickBtn.classList.add("btn-wrong");
          pickBtn.textContent = `${LETTERS[idx]}：一般動詞`;
        }
      } else {
        card.classList.add("is-other-general");
        if (pickBtn) {
          pickBtn.classList.add("btn-neutral");
          pickBtn.textContent = `${LETTERS[idx]}：一般動詞`;
        }
      }
    });

    const correctItem = round.choices[round.correctIndex];
    const correctLetter = LETTERS[round.correctIndex];
    el.feedbackBar.classList.remove("hidden", "is-correct", "is-wrong");
    el.feedbackBar.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      el.feedbackBadge.textContent = "正解！";
      el.feedbackSummary.textContent = `${correctLetter}「${correctItem.ja}」は Be動詞（${correctItem.en}）を使います。`;
    } else {
      el.feedbackBadge.textContent = "不正解";
      el.feedbackSummary.textContent = `${LETTERS[chosenIdx]}は一般動詞です。正解は ${correctLetter}「${correctItem.ja}」です。`;
    }

    const isLast = state.currentIndex >= state.items.length - 1;
    el.nextBtnL1.textContent = isLast ? "結果を見る（正答率） →" : "次の問題へ →";
    updateProgressUI();
  }

  // ==========================================
  // Level 2 / 3（Be動詞穴埋め）描画・判定
  // ==========================================
  function renderBeChoiceButtons(level) {
    el.beButtonsContainer.innerHTML = "";

    const groups =
      level === 2
        ? [{ label: "現在形のBe動詞（3種類）", words: ["am", "is", "are"] }]
        : [
            { label: "現在", words: ["am", "is", "are"] },
            { label: "過去", words: ["was", "were"] },
            { label: "未来（willの後ろ＝原形）", words: ["be"] }
          ];

    for (const grp of groups) {
      const groupDiv = document.createElement("div");
      groupDiv.className = "be-group";

      const labelSpan = document.createElement("span");
      labelSpan.className = "be-group-label";
      labelSpan.textContent = grp.label;
      groupDiv.appendChild(labelSpan);

      const rowDiv = document.createElement("div");
      rowDiv.className = "be-group-row";

      for (const word of grp.words) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "be-choice-btn";
        btn.textContent = word;
        btn.dataset.word = word;
        btn.addEventListener("click", () => handleFillAnswer(word, btn));
        rowDiv.appendChild(btn);
      }

      groupDiv.appendChild(rowDiv);
      el.beButtonsContainer.appendChild(groupDiv);
    }
  }

  function renderCurrentFillQuestion() {
    const q = state.items[state.currentIndex];
    if (!q) return;

    const lvl = state.sessionLevel;
    state.answered = false;
    showView("fill");
    updateLevelTabsAndBadge();
    updateProgressUI();

    el.fillLevelBadge.textContent =
      lvl === 2 ? "Level 2：現在形" : "Level 3：現在・過去・未来";
    el.fillSourceBadge.textContent =
      q.source === "gemini"
        ? "AI生成問題"
        : q.source === "saved-ai"
        ? "内蔵問題 (AI保存)"
        : "内蔵問題";

    el.legendTenseChip.classList.toggle("hidden", lvl !== 3);
    el.beBoardTitle.textContent =
      lvl === 2
        ? "3種類のBe動詞から当てはまるものを押してください"
        : "現在・過去・未来（原形）から当てはまるBe動詞を押してください";
    el.beBoardHint.textContent =
      lvl === 2
        ? "青色の「主語」を意識して選びましょう"
        : "青色の「主語」と橙色の「時制の目印」を見て選びましょう";

    renderHighlightedSentence(el.fillSentenceDisplay, q, lvl);
    el.fillTranslationDisplay.textContent = q.translation;

    el.fillFeedbackBox.classList.add("hidden");
    el.fillFeedbackBox.classList.remove("is-correct", "is-wrong");

    renderBeChoiceButtons(lvl);
  }

  function handleFillAnswer(selectedWord, clickedBtn) {
    if (state.answered) return;
    const q = state.items[state.currentIndex];
    if (!q) return;

    state.answered = true;
    const isCorrect = selectedWord.toLowerCase() === q.answer.toLowerCase();

    state.history.push({
      level: state.sessionLevel,
      item: q,
      userAnswer: selectedWord,
      isCorrect
    });

    const slot = document.getElementById("fillBlankSlot");
    if (slot) {
      slot.textContent = formatWordForSentence(q.sentence, q.answer);
      slot.classList.add(isCorrect ? "answered-correct" : "answered-wrong");
    }

    const buttons = el.beButtonsContainer.querySelectorAll(".be-choice-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      btn.classList.add("is-dimmed");
      if ((btn.dataset.word || "").toLowerCase() === q.answer.toLowerCase()) {
        btn.classList.add("is-correct-choice");
      }
    });

    if (!isCorrect) {
      clickedBtn.classList.add("is-wrong-choice");
    }

    el.fillFeedbackBox.classList.remove("hidden", "is-correct", "is-wrong");
    el.fillFeedbackBox.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      el.fillFeedbackBadge.textContent = "正解！";
      el.fillFeedbackDetail.textContent = `正解は「${formatWordForSentence(q.sentence, q.answer)}」です。`;
    } else {
      el.fillFeedbackBadge.textContent = "不正解";
      el.fillFeedbackDetail.textContent = `あなたの解答: ${selectedWord} ／ 正解: ${formatWordForSentence(q.sentence, q.answer)}`;
    }

    el.fillExplanationText.textContent = q.explanation;

    const isLast = state.currentIndex >= state.items.length - 1;
    el.nextBtnFill.textContent = isLast ? "結果を見る（正答率） →" : "次の問題へ →";
    updateProgressUI();
  }

  function renderCurrentItem() {
    if (state.sessionLevel === 1) {
      renderCurrentLevel1();
    } else {
      renderCurrentFillQuestion();
    }
  }

  function goToNext() {
    if (!state.answered) return;
    if (state.currentIndex < state.items.length - 1) {
      state.currentIndex += 1;
      renderCurrentItem();
    } else {
      renderResultScreen();
    }
  }

  // ==========================================
  // 結果画面（全レベル共通）
  // ==========================================
  function renderResultScreen() {
    showView("result");
    el.progressBar.style.width = "100%";

    const total = state.history.length || 1;
    const correctCount = state.history.filter((h) => h.isCorrect).length;
    const rate = Math.round((correctCount / total) * 100);

    el.resultLabel.textContent = `Level ${state.sessionLevel} トレーニング完了！`;
    el.accuracyRate.textContent = `${rate}%`;
    el.resultFraction.textContent = `${total}問中 ${correctCount}問 正解`;

    if (state.lastSavedAiCount > 0 && !state.isReviewSession) {
      const lvl = state.sessionLevel;
      const totalPool = getBuiltinForLevel(lvl).length + loadSavedAiBank(lvl).length;
      const unitLabel = lvl === 1 ? "文" : "問";
      el.resultSavedNotice.textContent = `＋今回のAI問題 ${state.lastSavedAiCount}${unitLabel}を Level ${lvl} プールに追加しました（計${totalPool}${unitLabel}）`;
      el.resultSavedNotice.classList.remove("hidden");
    } else {
      el.resultSavedNotice.classList.add("hidden");
    }

    if (rate === 100) {
      el.resultComment.textContent = "パーフェクト！しっかり理解できています。次のレベルにも挑戦してみましょう！";
    } else if (rate >= 80) {
      el.resultComment.textContent = "素晴らしい正答率です！間違えた箇所を確認して完璧にしましょう。";
    } else if (rate >= 60) {
      el.resultComment.textContent = "あと一歩！主語や時制の目印を意識してもう一度練習してみましょう。";
    } else {
      el.resultComment.textContent = "繰り返すことで確実に身につきます。下の振り返りを見て再挑戦しましょう！";
    }

    const wrongEntries = state.history.filter((h) => !h.isCorrect);
    el.retryWrongBtn.classList.toggle("hidden", wrongEntries.length === 0);

    el.reviewList.innerHTML = "";
    state.history.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = `review-item ${entry.isCorrect ? "review-correct" : "review-wrong"}`;

      const top = document.createElement("div");
      top.className = "review-item-top";

      const numSpan = document.createElement("span");
      const statusSpan = document.createElement("span");
      statusSpan.className = entry.isCorrect ? "review-status-ok" : "review-status-ng";
      statusSpan.textContent = entry.isCorrect ? "○ 正解" : "× 不正解";

      const mainP = document.createElement("p");
      const subP = document.createElement("p");
      const metaDiv = document.createElement("div");
      metaDiv.className = "review-meta";

      if (entry.level === 1) {
        const round = entry.item;
        const correctItem = round.choices[round.correctIndex];
        const chosenItem = round.choices[entry.chosenIndex];

        numSpan.textContent = `Q${idx + 1}（正解：${LETTERS[round.correctIndex]}）`;
        mainP.className = "review-ja";
        mainP.textContent = correctItem.ja;
        subP.className = "review-en";
        subP.textContent = correctItem.en;
        metaDiv.textContent = entry.isCorrect
          ? `解説: ${correctItem.verbNote}`
          : `選んだ文: ${LETTERS[entry.chosenIndex]}「${chosenItem.ja}」（${chosenItem.en} → ${chosenItem.verbNote}）`;
      } else {
        const q = entry.item;
        numSpan.textContent = `Q${idx + 1}（主語: ${q.subject}）`;
        mainP.className = "review-en";
        mainP.textContent = buildCompletedSentence(q.sentence, q.answer);
        subP.className = "review-ja";
        subP.textContent = q.translation;
        metaDiv.textContent = entry.isCorrect
          ? `解説: ${q.explanation}`
          : `あなたの解答: ${entry.userAnswer} ／ 正解: ${q.answer} ｜ ${q.explanation}`;
      }

      top.appendChild(numSpan);
      top.appendChild(statusSpan);
      li.appendChild(top);
      li.appendChild(mainP);
      li.appendChild(subP);
      li.appendChild(metaDiv);
      el.reviewList.appendChild(li);
    });
  }

  // ==========================================
  // セッション開始（内蔵 / Gemini AI）
  // ==========================================
  async function startNewSession(forceLocal = false) {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    const lvl = state.settings.level || 1;
    state.sessionLevel = lvl;
    state.isReviewSession = false;
    state.currentIndex = 0;
    state.answered = false;
    state.lastSavedAiCount = 0;
    state.history = [];

    updateLevelTabsAndBadge();

    const useGemini = !forceLocal && state.settings.sourceMode === "gemini";
    const count = state.settings.questionCount || 10;

    if (!useGemini) {
      state.items =
        lvl === 1 ? pickLocalLevel1Rounds(count) : pickLocalFillQuestions(lvl, count);
      renderCurrentItem();
      return;
    }

    // Gemini AI で問題生成
    showView("loading");
    const activeModel = getActiveModel();
    el.loadingSubtext.textContent = `Level ${lvl} の問題をモデル「${activeModel}」で作成しています...`;

    try {
      if (lvl === 1) {
        const aiSentences = await window.BeVerbGeminiService.generateLevel1Sentences({
          apiKey: state.settings.apiKey,
          model: activeModel,
          beCount: Math.min(10, count)
        });

        if (state.settings.autoSaveAiQuestions) {
          state.lastSavedAiCount = appendQuestionsToSavedBank(1, aiSentences);
        }

        const taggedAi = aiSentences.map((s) => ({ ...s, source: "gemini" }));
        const fallbackLocal = getBuiltinForLevel(1).map((s) => ({ ...s, source: "local" }));
        state.items = buildLevel1RoundsFromPool(taggedAi, fallbackLocal, Math.min(10, count));
      } else if (lvl === 2) {
        let generated = await window.BeVerbGeminiService.generateLevel2Questions({
          apiKey: state.settings.apiKey,
          model: activeModel
        });

        if (state.settings.autoSaveAiQuestions) {
          state.lastSavedAiCount = appendQuestionsToSavedBank(2, generated);
        }

        let items = generated.map((q) => ({ ...q, source: "gemini" }));
        if (items.length < 10) {
          const used = new Set(items.map((q) => q.sentence));
          const fill = pickLocalFillQuestions(2, 10).filter((q) => !used.has(q.sentence));
          items = items.concat(fill).slice(0, 10);
        }
        state.items = items;
      } else {
        let generated = await window.BeVerbGeminiService.generateLevel3Questions({
          apiKey: state.settings.apiKey,
          model: activeModel
        });

        if (state.settings.autoSaveAiQuestions) {
          state.lastSavedAiCount = appendQuestionsToSavedBank(3, generated);
        }

        let items = generated.map((q) => ({ ...q, source: "gemini" }));
        if (items.length < 10) {
          const used = new Set(items.map((q) => q.sentence));
          const fill = pickLocalFillQuestions(3, 10).filter((q) => !used.has(q.sentence));
          items = items.concat(fill).slice(0, 10);
        }
        state.items = items;
      }

      renderCurrentItem();
    } catch (err) {
      showView("error");
      el.errorMessageText.textContent = err.message || "AIでの問題生成に失敗しました。";
      if (err.rawError) {
        el.errorRawText.textContent = err.rawError;
        el.errorRawText.classList.remove("hidden");
      } else {
        el.errorRawText.classList.add("hidden");
      }
    }
  }

  function startWrongReviewSession() {
    const wrongItems = state.history
      .filter((h) => !h.isCorrect)
      .map((h) => h.item);

    if (wrongItems.length === 0) return;

    state.isReviewSession = true;
    state.items = wrongItems;
    state.currentIndex = 0;
    state.answered = false;
    state.history = [];
    renderCurrentItem();
  }

  // ==========================================
  // 設定・プール管理モーダル
  // ==========================================
  function updatePoolManageUI(statusMsg = "", isError = false) {
    const targetLevel = Number(el.levelSelect.value) || state.settings.level || 1;
    const builtinCount = getBuiltinForLevel(targetLevel).length;
    const savedCount = loadSavedAiBank(targetLevel).length;
    const unit = targetLevel === 1 ? "文" : "問";

    el.poolManageTitle.textContent = `Level ${targetLevel} 問題プール管理`;
    el.poolCountText.textContent = `元の問題 ${builtinCount}${unit} ＋ AI追加 ${savedCount}${unit}`;

    const hasSaved = savedCount > 0;
    el.copyJsBtn.disabled = !hasSaved;
    el.exportJsonBtn.disabled = !hasSaved;
    el.clearSavedBankBtn.disabled = !hasSaved;

    el.poolActionStatus.textContent = statusMsg;
    el.poolActionStatus.classList.toggle("is-error", isError);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // フォールバックへ
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function syncSettingsFormVisibility() {
    const selectedSource =
      el.settingsForm.querySelector('input[name="sourceMode"]:checked')?.value || "local";
    el.geminiSettingsGroup.classList.toggle("hidden", selectedSource !== "gemini");
    el.customModelGroup.style.display = el.modelSelect.value === "custom" ? "flex" : "none";
    el.l1DifficultyGroup.classList.toggle("hidden", Number(el.levelSelect.value) !== 1);
  }

  function openSettingsModal() {
    const s = state.settings;
    el.levelSelect.value = String(s.level || 1);
    el.questionCountSelect.value = String(s.questionCount || 10);

    const radio = el.settingsForm.querySelector(`input[name="sourceMode"][value="${s.sourceMode}"]`);
    if (radio) radio.checked = true;

    el.apiKeyInput.value = s.apiKey || "";
    el.modelSelect.value = s.model || "gemini-3.8-flash";
    el.customModelInput.value = s.customModel || "";
    el.l1DifficultySelect.value = s.l1Difficulty || "mixed";
    el.autoSaveAiCheck.checked = s.autoSaveAiQuestions !== false;
    el.testApiStatus.textContent = "";
    el.testApiStatus.className = "test-status";

    updatePoolManageUI();
    syncSettingsFormVisibility();
    el.settingsModal.classList.remove("hidden");
  }

  function closeSettingsModal() {
    el.settingsModal.classList.add("hidden");
  }

  function bindEvents() {
    // ヘッダーレベルタブ切り替え
    el.levelTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const nextLevel = Number(tab.dataset.level) || 1;
        saveSettings({ ...state.settings, level: nextLevel });
        startNewSession(false);
      });
    });

    el.nextBtnL1.addEventListener("click", goToNext);
    el.nextBtnFill.addEventListener("click", goToNext);

    el.fillSpeakBtn.addEventListener("click", () => {
      const q = state.items[state.currentIndex];
      if (!q) return;
      const text = state.answered
        ? buildCompletedSentence(q.sentence, q.answer)
        : q.sentence.replace("___", "blank");
      speakEnglish(text);
    });

    el.restartBtn.addEventListener("click", () => startNewSession(false));
    el.playAgainBtn.addEventListener("click", () => startNewSession(false));
    el.retryWrongBtn.addEventListener("click", startWrongReviewSession);

    el.retryAiBtn.addEventListener("click", () => startNewSession(false));
    el.fallbackLocalBtn.addEventListener("click", () => startNewSession(true));
    el.openSettingsFromErrorBtn.addEventListener("click", openSettingsModal);

    el.openSettingsBtn.addEventListener("click", openSettingsModal);
    el.closeSettingsBtn.addEventListener("click", closeSettingsModal);
    el.settingsModal.addEventListener("click", (e) => {
      if (e.target === el.settingsModal) closeSettingsModal();
    });

    el.settingsForm.querySelectorAll('input[name="sourceMode"]').forEach((r) => {
      r.addEventListener("change", syncSettingsFormVisibility);
    });
    el.modelSelect.addEventListener("change", syncSettingsFormVisibility);
    el.levelSelect.addEventListener("change", () => {
      syncSettingsFormVisibility();
      updatePoolManageUI();
    });

    el.testApiBtn.addEventListener("click", async () => {
      const apiKey = el.apiKeyInput.value.trim();
      const model =
        el.modelSelect.value === "custom"
          ? el.customModelInput.value.trim() || "gemini-3.8-flash"
          : el.modelSelect.value;

      el.testApiBtn.disabled = true;
      el.testApiStatus.textContent = "接続テスト中...";
      el.testApiStatus.className = "test-status";

      try {
        await window.BeVerbGeminiService.testGeminiConnection(apiKey, model);
        el.testApiStatus.textContent = `接続成功 (${model})`;
        el.testApiStatus.className = "test-status ok";
      } catch (err) {
        el.testApiStatus.textContent = err.rawError ? `${err.message} (${err.rawError})` : err.message;
        el.testApiStatus.className = "test-status ng";
      } finally {
        el.testApiBtn.disabled = false;
      }
    });

    // プール管理ボタン
    el.copyJsBtn.addEventListener("click", async () => {
      const lvl = Number(el.levelSelect.value) || 1;
      const saved = loadSavedAiBank(lvl);
      if (saved.length === 0) return;

      const entries = saved.map((q) => "  " + JSON.stringify(q, null, 2).replace(/\n/g, "\n  "));
      const snippet = `  // --- AI生成で追加した Level ${lvl} 問題 (${saved.length}件) ---\n${entries.join(",\n")}`;
      const ok = await copyTextToClipboard(snippet);
      if (ok) {
        updatePoolManageUI(`Level ${lvl} の ${saved.length}件を questions.js 形式でコピーしました。`);
      } else {
        updatePoolManageUI("コピーに失敗しました。「JSON書き出し」をお試しください。", true);
      }
    });

    el.exportJsonBtn.addEventListener("click", () => {
      const lvl = Number(el.levelSelect.value) || 1;
      const saved = loadSavedAiBank(lvl);
      if (saved.length === 0) return;

      const blob = new Blob([JSON.stringify(saved, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `be-verb-level${lvl}-questions.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      updatePoolManageUI(`Level ${lvl} の ${saved.length}件をJSON保存しました。`);
    });

    el.importJsonBtn.addEventListener("click", () => {
      el.importJsonInput.value = "";
      el.importJsonInput.click();
    });

    el.importJsonInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const lvl = Number(el.levelSelect.value) || 1;

      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!Array.isArray(parsed)) throw new Error("配列形式のJSONファイルではありません。");
        const added = appendQuestionsToSavedBank(lvl, parsed);
        updatePoolManageUI(`Level ${lvl} に ${added}件の新しい問題を追加しました。`);
      } catch (err) {
        updatePoolManageUI(`読み込みに失敗しました: ${err.message}`, true);
      }
    });

    el.clearSavedBankBtn.addEventListener("click", () => {
      const lvl = Number(el.levelSelect.value) || 1;
      const saved = loadSavedAiBank(lvl);
      if (saved.length === 0) return;
      if (!window.confirm(`Level ${lvl} でAI追加された ${saved.length}件を削除しますか？（元の問題は残ります）`)) {
        return;
      }
      saveAiBank(lvl, []);
      updatePoolManageUI(`Level ${lvl} のAI追加分を削除しました。`);
    });

    el.settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const sourceMode =
        el.settingsForm.querySelector('input[name="sourceMode"]:checked')?.value || "local";

      saveSettings({
        level: Number(el.levelSelect.value) || 1,
        questionCount: Number(el.questionCountSelect.value) || 10,
        sourceMode,
        apiKey: el.apiKeyInput.value.trim(),
        model: el.modelSelect.value,
        customModel: el.customModelInput.value.trim(),
        l1Difficulty: el.l1DifficultySelect.value,
        autoSaveAiQuestions: el.autoSaveAiCheck.checked
      });

      closeSettingsModal();
      startNewSession(false);
    });

    // キーボードショートカット
    document.addEventListener("keydown", (e) => {
      if (!el.settingsModal.classList.contains("hidden")) {
        if (e.key === "Escape") closeSettingsModal();
        return;
      }

      if (!el.level1View.classList.contains("hidden")) {
        if (!state.answered) {
          const keyMap = { "1": 0, a: 0, A: 0, "2": 1, b: 1, B: 1, "3": 2, c: 2, C: 2 };
          if (Object.prototype.hasOwnProperty.call(keyMap, e.key)) {
            e.preventDefault();
            handleLevel1Pick(keyMap[e.key]);
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          goToNext();
        }
        return;
      }

      if (!el.fillView.classList.contains("hidden") && state.answered && e.key === "Enter") {
        e.preventDefault();
        goToNext();
      }
    });
  }

  // トップページからの起動パラメータ（URLクエリ・window.nameのAPIキー）を反映
  function applyLaunchParams() {
    const params = new URLSearchParams(window.location.search);
    let updated = false;
    const next = { ...state.settings };

    const lvl = Number(params.get("level"));
    if ([1, 2, 3].includes(lvl)) {
      next.level = lvl;
      updated = true;
    }

    const source = params.get("source");
    if (source === "local" || source === "gemini") {
      next.sourceMode = source;
      updated = true;
    }

    const countParam = Number(params.get("count"));
    if ([5, 10, 20].includes(countParam)) {
      next.questionCount = countParam;
      updated = true;
    }

    const diffParam = params.get("difficulty");
    if (diffParam === "mixed" || diffParam === "basic" || diffParam === "standard") {
      next.l1Difficulty = diffParam;
      updated = true;
    }

    try {
      if (window.name && window.name.startsWith("{")) {
        const transfer = JSON.parse(window.name);
        if (transfer) {
          const key = transfer.__sharedApiKey || transfer.__beVerbApiKey || transfer.__pronounApiKey;
          if (typeof key === "string" && key.trim()) {
            next.apiKey = key.trim();
            updated = true;
          }
        }
        window.name = "";
      }
    } catch (_) {
      window.name = "";
    }

    if (updated) {
      saveSettings(next);
    }
  }

  // 初期化
  applyLaunchParams();
  bindEvents();
  startNewSession(false);
})();
