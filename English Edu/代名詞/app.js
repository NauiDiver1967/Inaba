// 英文法 代名詞トレーニング メインロジック

(function () {
  const TOTAL_QUESTIONS = 10;
  const SETTINGS_KEY = "pronoun_trainer_settings_v1";
  const SAVED_AI_BANK_KEY = "pronoun_trainer_ai_bank_v1";

  const DEFAULT_SETTINGS = {
    sourceMode: "local", // "local" | "gemini"
    apiKey: "",
    model: "gemini-3.8-flash",
    customModel: "",
    difficulty: "mixed", // "mixed" | "jhs1" | "jhs23" | "high"
    strictCase: "word", // "word" | "strict"
    includeReflexive: false,
    autoSaveAiQuestions: true,
    showPronounLabels: true
  };

  // 旧レベル値（basic/standard）を新レベル値（jhs1/jhs23/high）へ変換する互換ヘルパー
  function normalizeDifficulty(val) {
    if (val === "basic") return "jhs1";
    if (val === "standard") return "jhs23";
    if (val === "jhs1" || val === "jhs23" || val === "high" || val === "mixed") return val;
    return "mixed";
  }

  function normalizeQuestionLevel(val) {
    if (val === "basic") return "jhs1";
    if (val === "standard") return "jhs23";
    if (val === "jhs1" || val === "jhs23" || val === "high") return val;
    return "jhs1";
  }

  function getLevelLabel(level) {
    const norm = normalizeQuestionLevel(level);
    return (window.PRONOUN_LEVEL_LABELS && window.PRONOUN_LEVEL_LABELS[norm]) || "中学1年";
  }

  // アプリケーション状態
  const state = {
    settings: loadSettings(),
    questions: [],
    currentIndex: 0,
    answered: false,
    isReviewSession: false,
    lastSavedAiCount: 0,
    history: [] // { question, userAnswer, userCase, isCorrect }
  };

  // DOM要素参照
  const el = {
    mainStage: document.querySelector(".main-stage"),
    modeBadge: document.getElementById("modeBadge"),
    progressArea: document.getElementById("progressArea"),
    questionCounter: document.getElementById("questionCounter"),
    scoreCounter: document.getElementById("scoreCounter"),
    progressBar: document.getElementById("progressBar"),
    restartTopBtn: document.getElementById("restartTopBtn"),
    goStartTopBtn: document.getElementById("goStartTopBtn"),
    openSettingsBtn: document.getElementById("openSettingsBtn"),

    startView: document.getElementById("startView"),
    startLocalInfo: document.getElementById("startLocalInfo"),
    startGeminiInfo: document.getElementById("startGeminiInfo"),
    startGeminiBox: document.getElementById("startGeminiBox"),
    startApiKeyInput: document.getElementById("startApiKeyInput"),
    startIncludeReflexiveCheck: document.getElementById("startIncludeReflexiveCheck"),
    startShowLabelsCheck: document.getElementById("startShowLabelsCheck"),
    startQuizBtn: document.getElementById("startQuizBtn"),
    openSettingsFromStartBtn: document.getElementById("openSettingsFromStartBtn"),

    quizView: document.getElementById("quizView"),
    loadingView: document.getElementById("loadingView"),
    errorView: document.getElementById("errorView"),
    resultView: document.getElementById("resultView"),

    questionLevelBadge: document.getElementById("questionLevelBadge"),
    questionSourceBadge: document.getElementById("questionSourceBadge"),
    speakBtn: document.getElementById("speakBtn"),
    sentenceDisplay: document.getElementById("sentenceDisplay"),
    translationDisplay: document.getElementById("translationDisplay"),

    feedbackBox: document.getElementById("feedbackBox"),
    feedbackBadge: document.getElementById("feedbackBadge"),
    feedbackDetail: document.getElementById("feedbackDetail"),
    explanationText: document.getElementById("explanationText"),
    nextBtn: document.getElementById("nextBtn"),

    loadingSubtext: document.getElementById("loadingSubtext"),
    errorMessageText: document.getElementById("errorMessageText"),
    errorRawText: document.getElementById("errorRawText"),
    retryAiBtn: document.getElementById("retryAiBtn"),
    fallbackLocalBtn: document.getElementById("fallbackLocalBtn"),
    openSettingsFromErrorBtn: document.getElementById("openSettingsFromErrorBtn"),

    accuracyRate: document.getElementById("accuracyRate"),
    resultFraction: document.getElementById("resultFraction"),
    resultSavedNotice: document.getElementById("resultSavedNotice"),
    resultComment: document.getElementById("resultComment"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    retryWrongBtn: document.getElementById("retryWrongBtn"),
    backToStartFromResultBtn: document.getElementById("backToStartFromResultBtn"),
    reviewList: document.getElementById("reviewList"),

    pronounBoardFooter: document.getElementById("pronounBoardFooter"),
    boardHint: document.getElementById("boardHint"),
    toggleLabelsBtn: document.getElementById("toggleLabelsBtn"),
    pronounTableWrap: document.getElementById("pronounTableWrap"),

    settingsModal: document.getElementById("settingsModal"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    settingsForm: document.getElementById("settingsForm"),
    apiKeyInput: document.getElementById("apiKeyInput"),
    modelSelect: document.getElementById("modelSelect"),
    customModelGroup: document.getElementById("customModelGroup"),
    customModelInput: document.getElementById("customModelInput"),
    geminiSettingsGroup: document.getElementById("geminiSettingsGroup"),
    difficultySelect: document.getElementById("difficultySelect"),
    strictCaseSelect: document.getElementById("strictCaseSelect"),
    showLabelsCheck: document.getElementById("showLabelsCheck"),
    includeReflexiveCheck: document.getElementById("includeReflexiveCheck"),
    autoSaveAiCheck: document.getElementById("autoSaveAiCheck"),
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

  // 設定の読み込み
  function loadSettings() {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (!saved) return { ...DEFAULT_SETTINGS };
      const parsed = JSON.parse(saved);
      if (parsed && parsed.difficulty) {
        parsed.difficulty = normalizeDifficulty(parsed.difficulty);
      }
      return { ...DEFAULT_SETTINGS, ...parsed };
    } catch (_) {
      return { ...DEFAULT_SETTINGS };
    }
  }

  // 設定の保存
  function saveSettings(newSettings) {
    const merged = { ...DEFAULT_SETTINGS, ...newSettings };
    merged.difficulty = normalizeDifficulty(merged.difficulty);
    state.settings = merged;
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch (_) {
      // localStorageが使えない環境でも動作を継続する
    }
  }

  // 実際に使用するGeminiモデルIDを取得
  function getActiveModel() {
    if (state.settings.model === "custom") {
      return (state.settings.customModel || "").trim() || "gemini-3.8-flash";
    }
    return state.settings.model || "gemini-3.8-flash";
  }

  // 配列のシャッフル（Fisher-Yates）
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // AI生成問題プールの読み込み・保存
  function loadSavedAiBank() {
    try {
      const raw = localStorage.getItem(SAVED_AI_BANK_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isValidStoredQuestion);
    } catch (_) {
      return [];
    }
  }

  function saveAiBank(list) {
    try {
      localStorage.setItem(SAVED_AI_BANK_KEY, JSON.stringify(list));
    } catch (_) {
      // localStorageが使えない環境では保存をスキップ
    }
  }

  function isValidStoredQuestion(q) {
    return (
      q &&
      typeof q.sentence === "string" &&
      q.sentence.includes("___") &&
      typeof q.translation === "string" &&
      typeof q.answer === "string" &&
      typeof q.caseType === "string" &&
      Boolean(window.CASE_LABEL_MAP[q.caseType])
    );
  }

  // 新しいAI生成問題を重複チェック付きでプールへ追記し、追加件数を返す
  function appendQuestionsToSavedBank(newQuestions) {
    const existingBank = loadSavedAiBank();
    const seenSentences = new Set(
      [...window.BUILTIN_QUESTIONS, ...existingBank].map((q) => q.sentence.trim().toLowerCase())
    );

    let addedCount = 0;
    for (const q of newQuestions) {
      if (!isValidStoredQuestion(q)) continue;
      const key = q.sentence.trim().toLowerCase();
      if (seenSentences.has(key)) continue;

      seenSentences.add(key);
      existingBank.push({
        sentence: q.sentence.trim(),
        translation: q.translation.trim(),
        answer: q.answer.trim(),
        caseType: q.caseType,
        level: normalizeQuestionLevel(q.level),
        explanation: typeof q.explanation === "string" ? q.explanation.trim() : "",
        savedAt: new Date().toISOString()
      });
      addedCount += 1;
    }

    if (addedCount > 0) {
      saveAiBank(existingBank);
    }
    return addedCount;
  }

  // 内蔵問題（元の問題＋AI保存済み問題）から指定数の問題セットを作成
  function pickLocalQuestions(count, excludeSentences = new Set()) {
    const { difficulty, includeReflexive } = state.settings;
    const savedAiPool = loadSavedAiBank().map((q) => ({ ...q, source: "saved-ai" }));
    const builtinPool = window.BUILTIN_QUESTIONS.map((q) => ({ ...q, source: "local" }));

    const basePool = [...builtinPool, ...savedAiPool].filter((q) => {
      if (!includeReflexive && q.caseType === "reflexive") return false;
      if (excludeSentences.has(q.sentence)) return false;
      return true;
    });

    const diff = normalizeDifficulty(difficulty);
    let primaryPool = basePool;
    if (diff === "jhs1" || diff === "jhs23" || diff === "high") {
      primaryPool = basePool.filter((q) => normalizeQuestionLevel(q.level) === diff);
    }

    const picked = shuffleArray(primaryPool).slice(0, count);

    // 難易度絞り込みで不足した場合は残りのプールから補完
    if (picked.length < count) {
      const used = new Set(picked.map((q) => q.sentence));
      const extra = shuffleArray(basePool.filter((q) => !used.has(q.sentence)));
      picked.push(...extra.slice(0, count - picked.length));
    }

    return picked;
  }

  // 文脈に応じた先頭大文字化（文頭または文末記号の直後なら大文字）
  function formatWordForSentence(sentence, word) {
    if (!word) return "";
    if (word === "I") return "I";

    const idx = sentence.indexOf("___");
    if (idx === -1) return word;

    const prefix = sentence.slice(0, idx);
    const isSentenceStart = idx === 0 || /[.!?]\s+$/.test(prefix);
    if (isSentenceStart) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    }
    return word.toLowerCase();
  }

  // 空欄を埋めた完成英文を返す
  function buildCompletedSentence(sentence, word) {
    const formatted = formatWordForSentence(sentence, word);
    return sentence.replace("___", formatted);
  }

  // 画面表示の切り替え
  function showView(viewName) {
    el.startView.classList.toggle("hidden", viewName !== "start");
    el.quizView.classList.toggle("hidden", viewName !== "quiz");
    el.loadingView.classList.toggle("hidden", viewName !== "loading");
    el.errorView.classList.toggle("hidden", viewName !== "error");
    el.resultView.classList.toggle("hidden", viewName !== "result");

    // スタート画面では進捗バーとやり直し系ボタンを隠す
    const isStart = viewName === "start";
    el.progressArea.style.visibility = isStart ? "hidden" : "visible";
    el.goStartTopBtn.classList.toggle("hidden", isStart);
    el.restartTopBtn.classList.toggle("hidden", isStart);

    // 結果画面・ローディング・エラー・スタート画面中は下部の解答ボタンを非表示にして誤操作を防ぐ
    const showBoard = viewName === "quiz";
    el.pronounBoardFooter.classList.toggle("hidden", !showBoard);

    if (el.mainStage) {
      el.mainStage.scrollTop = 0;
    }
  }

  // スタート画面（難易度・出題元の選択）を表示し、現在の設定を反映する
  function showStartView() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    state.isReviewSession = false;

    const s = state.settings;
    const sourceRadio = el.startView.querySelector(`input[name="startSourceMode"][value="${s.sourceMode}"]`);
    if (sourceRadio) sourceRadio.checked = true;

    const diffRadio = el.startView.querySelector(`input[name="startDifficulty"][value="${normalizeDifficulty(s.difficulty)}"]`);
    if (diffRadio) diffRadio.checked = true;

    el.startApiKeyInput.value = s.apiKey || "";
    el.startIncludeReflexiveCheck.checked = Boolean(s.includeReflexive);
    el.startShowLabelsCheck.checked = s.showPronounLabels !== false;

    const builtinCount = window.BUILTIN_QUESTIONS.length;
    const savedCount = loadSavedAiBank().length;
    el.startLocalInfo.textContent =
      savedCount > 0
        ? `元の${builtinCount}問＋AI保存${savedCount}問から出題`
        : `収録されている${builtinCount}問からランダム出題`;

    const hasKey = Boolean((s.apiKey || "").trim());
    el.startGeminiInfo.textContent = hasKey
      ? `モデル: ${getActiveModel()}（キー設定済み）`
      : `モデル: ${getActiveModel()}（APIキー入力が必要）`;

    syncStartViewVisibility();
    updateHeaderAndBoardMeta();
    showView("start");
  }

  // スタート画面内のGeminiキー入力欄の表示切替
  function syncStartViewVisibility() {
    const selectedSource =
      el.startView.querySelector('input[name="startSourceMode"]:checked')?.value || "local";
    el.startGeminiBox.classList.toggle("hidden", selectedSource !== "gemini");
  }

  // ヘッダーのモード表示とヒント更新
  function updateHeaderAndBoardMeta() {
    const isGemini = state.settings.sourceMode === "gemini" && !state.isReviewSession;
    el.modeBadge.textContent = state.isReviewSession
      ? "復習モード"
      : isGemini
      ? `Gemini AI (${getActiveModel()})`
      : "内蔵問題";
    el.modeBadge.className = `mode-badge ${isGemini ? "mode-gemini" : "mode-local"}`;

    el.boardHint.textContent =
      state.settings.strictCase === "strict"
        ? "厳密判定：単語と格（列）の両方が一致で正解"
        : "語形が一致すれば正解（解説で格を確認できます）";

    syncPronounLabelsVisibility();
  }

  // 下部代名詞表の日本語（人称・格）ラベル表示/非表示を切り替え
  function syncPronounLabelsVisibility() {
    const show = state.settings.showPronounLabels !== false;
    el.pronounTableWrap.classList.toggle("hide-pronoun-labels", !show);
    el.toggleLabelsBtn.textContent = show ? "👁 称・格を隠す" : "👁 称・格を表示";
    el.toggleLabelsBtn.setAttribute("aria-pressed", String(!show));
  }

  // 進捗バーと問題番号を更新
  function updateProgressUI() {
    const total = state.questions.length || TOTAL_QUESTIONS;
    const currentDisplay = Math.min(state.currentIndex + 1, total);
    const correctCount = state.history.filter((h) => h.isCorrect).length;
    const prefix = state.isReviewSession ? "復習" : "第";

    el.questionCounter.textContent = `${prefix} ${currentDisplay} / ${total} 問`;
    el.scoreCounter.textContent = `正解 ${correctCount}`;

    const completedRatio = state.answered
      ? ((state.currentIndex + 1) / total) * 100
      : ((state.currentIndex + 0.35) / total) * 100;
    el.progressBar.style.width = `${Math.min(100, Math.max(5, completedRatio))}%`;
  }

  // 画面下部の代名詞一覧テーブルを描画（左：単数 ／ 右：複数）
  function renderPronounBoard() {
    const columns = window.PRONOUN_COLUMNS.filter(
      (col) => !col.optional || state.settings.includeReflexive
    );

    const pluralIds = new Set(["we", "you_plural", "they"]);
    const singularRows = window.PRONOUN_ROWS.filter((r) => !pluralIds.has(r.id));
    const pluralRows = window.PRONOUN_ROWS.filter((r) => pluralIds.has(r.id));

    const buildGroupPanel = (title, groupClass, rows) => {
      const panel = document.createElement("div");
      panel.className = `pronoun-group-panel ${groupClass}`;

      const heading = document.createElement("div");
      heading.className = "pronoun-group-heading";
      heading.textContent = title;
      panel.appendChild(heading);

      const table = document.createElement("table");
      table.className = "pronoun-table";

      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");

      const cornerTh = document.createElement("th");
      cornerTh.className = "col-row-label";
      cornerTh.textContent = "人称 / 格";
      headRow.appendChild(cornerTh);

      for (const col of columns) {
        const th = document.createElement("th");
        th.innerHTML = `${col.label}<small>${col.sub}</small>`;
        headRow.appendChild(th);
      }
      thead.appendChild(headRow);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");
      for (const row of rows) {
        const tr = document.createElement("tr");

        const rowLabelTd = document.createElement("td");
        rowLabelTd.className = "row-label-cell";
        rowLabelTd.innerHTML = `${row.ja}<small>${row.label}</small>`;
        tr.appendChild(rowLabelTd);

        for (const col of columns) {
          const td = document.createElement("td");
          const word = row.forms[col.key];
          if (!word) {
            td.className = "pronoun-cell-empty";
            td.textContent = "—";
          } else {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pronoun-btn";
            btn.textContent = word;
            btn.dataset.word = word;
            btn.dataset.case = col.key;
            btn.addEventListener("click", () => handleAnswer(word, col.key, btn));
            td.appendChild(btn);
          }
          tr.appendChild(td);
        }

        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      panel.appendChild(table);
      return panel;
    };

    const splitGrid = document.createElement("div");
    splitGrid.className = `pronoun-split-grid${state.settings.includeReflexive ? " has-reflexive" : ""}`;
    splitGrid.appendChild(buildGroupPanel("単数（1人・1つ）", "is-singular", singularRows));
    splitGrid.appendChild(buildGroupPanel("複数（2人以上）", "is-plural", pluralRows));

    el.pronounTableWrap.innerHTML = "";
    el.pronounTableWrap.appendChild(splitGrid);
  }

  // 現在の問題を表示
  function renderCurrentQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.answered = false;
    showView("quiz");
    updateHeaderAndBoardMeta();
    updateProgressUI();

    el.questionLevelBadge.textContent = getLevelLabel(q.level);
    el.questionSourceBadge.textContent =
      q.source === "gemini"
        ? "AI生成問題"
        : q.source === "saved-ai"
        ? "内蔵問題 (AI保存)"
        : "内蔵問題";

    // 英文と空欄スロットを描画
    const parts = q.sentence.split("___");
    el.sentenceDisplay.innerHTML = "";
    el.sentenceDisplay.appendChild(document.createTextNode(parts[0] || ""));

    const slot = document.createElement("span");
    slot.id = "blankSlot";
    slot.className = "blank-slot";
    slot.textContent = "（　　）";
    el.sentenceDisplay.appendChild(slot);

    el.sentenceDisplay.appendChild(document.createTextNode(parts[1] || ""));
    el.translationDisplay.textContent = q.translation;

    // フィードバックを隠す
    el.feedbackBox.classList.add("hidden");
    el.feedbackBox.classList.remove("is-correct", "is-wrong");

    // 下部の代名詞ボタンをリセット
    const buttons = el.pronounTableWrap.querySelectorAll(".pronoun-btn");
    buttons.forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("is-correct-choice", "is-wrong-choice", "is-dimmed");
    });
  }

  // 代名詞ボタン押下時の解答判定処理
  function handleAnswer(selectedWord, selectedCase, clickedBtn) {
    if (state.answered) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.answered = true;

    const wordMatched = selectedWord.toLowerCase() === q.answer.toLowerCase();
    const caseMatched = selectedCase === q.caseType;
    const isStrict = state.settings.strictCase === "strict";
    const isCorrect = isStrict ? wordMatched && caseMatched : wordMatched;

    state.history.push({
      question: q,
      userAnswer: selectedWord,
      userCase: selectedCase,
      isCorrect
    });

    // 空欄スロットの更新
    const slot = document.getElementById("blankSlot");
    if (slot) {
      slot.textContent = formatWordForSentence(q.sentence, q.answer);
      slot.classList.add(isCorrect ? "answered-correct" : "answered-wrong");
    }

    // ボタンのハイライト更新
    const buttons = el.pronounTableWrap.querySelectorAll(".pronoun-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      btn.classList.add("is-dimmed");

      const btnWord = (btn.dataset.word || "").toLowerCase();
      const btnCase = btn.dataset.case;
      if (btnWord === q.answer.toLowerCase() && btnCase === q.caseType) {
        btn.classList.add("is-correct-choice");
      }
    });

    if (isCorrect) {
      clickedBtn.classList.add("is-correct-choice");
    } else {
      clickedBtn.classList.add("is-wrong-choice");
    }

    // フィードバック表示
    const expectedCaseLabel = window.CASE_LABEL_MAP[q.caseType] || q.caseType;
    const selectedCaseLabel = window.CASE_LABEL_MAP[selectedCase] || selectedCase;

    el.feedbackBox.classList.remove("hidden", "is-correct", "is-wrong");
    el.feedbackBox.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (isCorrect) {
      el.feedbackBadge.textContent = "正解！";
      if (!caseMatched) {
        el.feedbackDetail.textContent = `語形は「${q.answer}」で正解です（※文法上は「${expectedCaseLabel}」の位置です）`;
      } else {
        el.feedbackDetail.textContent = `正解は「${q.answer}」（${expectedCaseLabel}）です。`;
      }
    } else if (wordMatched && !caseMatched) {
      el.feedbackBadge.textContent = "惜しい！（格が違います）";
      el.feedbackDetail.textContent = `選んだ「${selectedWord}（${selectedCaseLabel}）」ではなく、「${expectedCaseLabel}」の「${q.answer}」の位置です。`;
    } else {
      el.feedbackBadge.textContent = "不正解";
      el.feedbackDetail.textContent = `あなたの解答: ${selectedWord}（${selectedCaseLabel}） ／ 正解: ${q.answer}（${expectedCaseLabel}）`;
    }

    el.explanationText.textContent = q.explanation;

    const isLast = state.currentIndex >= state.questions.length - 1;
    el.nextBtn.textContent = isLast ? "結果を見る（正答率） →" : "次の問題へ →";

    updateProgressUI();
  }

  // 次の問題、または10問完了後の結果画面へ遷移
  function goToNext() {
    if (!state.answered) return;
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      renderResultScreen();
    }
  }

  // 10問終了時の結果・正答率画面を描画
  function renderResultScreen() {
    showView("result");
    el.progressBar.style.width = "100%";

    const total = state.history.length || 1;
    const correctCount = state.history.filter((item) => item.isCorrect).length;
    const rate = Math.round((correctCount / total) * 100);

    el.accuracyRate.textContent = `${rate}%`;
    el.resultFraction.textContent = `${total}問中 ${correctCount}問 正解`;

    if (state.lastSavedAiCount > 0 && !state.isReviewSession) {
      const totalPool = window.BUILTIN_QUESTIONS.length + loadSavedAiBank().length;
      el.resultSavedNotice.textContent = `＋今回のAI問題 ${state.lastSavedAiCount}問を内蔵問題プールに追加しました（現在 計${totalPool}問）`;
      el.resultSavedNotice.classList.remove("hidden");
    } else {
      el.resultSavedNotice.classList.add("hidden");
    }

    if (rate === 100) {
      el.resultComment.textContent = "パーフェクト！代名詞の使い分けがしっかり身についています。";
    } else if (rate >= 80) {
      el.resultComment.textContent = "素晴らしい正答率です！間違えた箇所を確認して完璧にしましょう。";
    } else if (rate >= 60) {
      el.resultComment.textContent = "あと一歩！主格・所有格・目的格・所有代名詞の役割を見直してみましょう。";
    } else {
      el.resultComment.textContent = "何度も繰り返すことで定着します。下の振り返りを見て再挑戦しましょう！";
    }

    const wrongItems = state.history.filter((item) => !item.isCorrect);
    el.retryWrongBtn.classList.toggle("hidden", wrongItems.length === 0);

    // 全問振り返りリスト生成
    el.reviewList.innerHTML = "";
    state.history.forEach((entry, idx) => {
      const { question, userAnswer, userCase, isCorrect } = entry;
      const li = document.createElement("li");
      li.className = `review-item ${isCorrect ? "review-correct" : "review-wrong"}`;

      const top = document.createElement("div");
      top.className = "review-item-top";

      const numSpan = document.createElement("span");
      numSpan.textContent = `Q${idx + 1}（${window.CASE_LABEL_MAP[question.caseType]}）`;

      const statusSpan = document.createElement("span");
      statusSpan.className = isCorrect ? "review-status-ok" : "review-status-ng";
      statusSpan.textContent = isCorrect ? "○ 正解" : "× 不正解";

      top.appendChild(numSpan);
      top.appendChild(statusSpan);

      const enP = document.createElement("p");
      enP.className = "review-en";
      enP.textContent = buildCompletedSentence(question.sentence, question.answer);

      const jaP = document.createElement("p");
      jaP.className = "review-ja";
      jaP.textContent = question.translation;

      const metaDiv = document.createElement("div");
      metaDiv.className = "review-meta";
      const userCaseLabel = window.CASE_LABEL_MAP[userCase] || userCase;
      metaDiv.textContent = isCorrect
        ? `解説: ${question.explanation}`
        : `あなたの解答: ${userAnswer}（${userCaseLabel}） ／ 正解: ${question.answer} ｜ ${question.explanation}`;

      li.appendChild(top);
      li.appendChild(enP);
      li.appendChild(jaP);
      li.appendChild(metaDiv);
      el.reviewList.appendChild(li);
    });
  }

  // 新しい10問セッションを開始（AIモードならGemini生成、内蔵ならシャッフル）
  async function startNewSession(forceLocal = false) {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    state.isReviewSession = false;
    state.currentIndex = 0;
    state.answered = false;
    state.lastSavedAiCount = 0;
    state.history = [];

    renderPronounBoard();
    updateHeaderAndBoardMeta();

    const useGemini = !forceLocal && state.settings.sourceMode === "gemini";

    if (!useGemini) {
      state.questions = pickLocalQuestions(TOTAL_QUESTIONS);
      renderCurrentQuestion();
      return;
    }

    // Gemini AIで10問生成
    showView("loading");
    const activeModel = getActiveModel();
    el.loadingSubtext.textContent = `モデル「${activeModel}」で英文・日本語訳・解説を10問作成しています...`;

    try {
      let generated = await window.GeminiQuizService.generatePronounQuestions({
        apiKey: state.settings.apiKey,
        model: activeModel,
        difficulty: state.settings.difficulty,
        includeReflexive: state.settings.includeReflexive
      });

      // 設定ONなら、AIが新しく作成した問題を内蔵問題プールへ自動保存する
      if (state.settings.autoSaveAiQuestions) {
        state.lastSavedAiCount = appendQuestionsToSavedBank(generated);
      }

      // 万一10問に満たない場合は内蔵問題で10問まで補完する
      if (generated.length < TOTAL_QUESTIONS) {
        const existingSet = new Set(generated.map((q) => q.sentence));
        const fill = pickLocalQuestions(TOTAL_QUESTIONS - generated.length, existingSet);
        generated = generated.concat(fill);
      }

      state.questions = generated.slice(0, TOTAL_QUESTIONS);
      renderCurrentQuestion();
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

  // 間違えた問題だけの復習セッション開始
  function startWrongReviewSession() {
    const wrongQuestions = state.history
      .filter((item) => !item.isCorrect)
      .map((item) => item.question);

    if (wrongQuestions.length === 0) return;

    state.isReviewSession = true;
    state.questions = wrongQuestions;
    state.currentIndex = 0;
    state.answered = false;
    state.history = [];

    renderPronounBoard();
    renderCurrentQuestion();
  }

  // 英文の音声読み上げ
  function speakCurrentSentence() {
    const q = state.questions[state.currentIndex];
    if (!q || !window.speechSynthesis) {
      alert("このブラウザは音声読み上げ機能に対応していません。");
      return;
    }

    window.speechSynthesis.cancel();
    // 解答前は答えを読み上げないよう空欄を「blank」に置換、解答後は完成文を読み上げる
    const textToSpeak = state.answered
      ? buildCompletedSentence(q.sentence, q.answer)
      : q.sentence.replace("___", "blank");

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }

  // 設定モーダル内のプール件数表示とボタン有効/無効を更新
  function updatePoolManageUI(statusMsg = "", isError = false) {
    const builtinCount = window.BUILTIN_QUESTIONS.length;
    const savedCount = loadSavedAiBank().length;
    el.poolCountText.textContent = `元の問題 ${builtinCount}問 ＋ AI追加 ${savedCount}問`;

    const hasSaved = savedCount > 0;
    el.copyJsBtn.disabled = !hasSaved;
    el.exportJsonBtn.disabled = !hasSaved;
    el.clearSavedBankBtn.disabled = !hasSaved;

    el.poolActionStatus.textContent = statusMsg;
    el.poolActionStatus.classList.toggle("is-error", isError);
  }

  // クリップボードコピー（file://環境向けのフォールバック付き）
  async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // フォールバックへ進む
      }
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  // 設定モーダルを開く
  function openSettingsModal() {
    const s = state.settings;
    const radio = el.settingsForm.querySelector(`input[name="sourceMode"][value="${s.sourceMode}"]`);
    if (radio) radio.checked = true;

    el.apiKeyInput.value = s.apiKey || "";
    el.modelSelect.value = s.model || "gemini-3.8-flash";
    el.customModelInput.value = s.customModel || "";
    el.difficultySelect.value = normalizeDifficulty(s.difficulty);
    el.strictCaseSelect.value = s.strictCase || "word";
    el.showLabelsCheck.checked = s.showPronounLabels !== false;
    el.includeReflexiveCheck.checked = Boolean(s.includeReflexive);
    el.autoSaveAiCheck.checked = s.autoSaveAiQuestions !== false;
    el.testApiStatus.textContent = "";
    el.testApiStatus.className = "test-status";

    updatePoolManageUI();
    syncSettingsFormVisibility();
    el.settingsModal.classList.remove("hidden");
  }

  function closeSettingsModal() {
    el.settingsModal.classList.add("hidden");
    // スタート画面を開いている場合は、詳細設定での変更内容をスタート画面にも反映する
    if (!el.startView.classList.contains("hidden")) {
      showStartView();
    }
  }

  // 設定フォーム内の条件付き表示を切り替え
  function syncSettingsFormVisibility() {
    const selectedSource =
      el.settingsForm.querySelector('input[name="sourceMode"]:checked')?.value || "local";
    el.geminiSettingsGroup.classList.toggle("hidden", selectedSource !== "gemini");
    el.customModelGroup.style.display = el.modelSelect.value === "custom" ? "flex" : "none";
  }

  // イベント登録
  function bindEvents() {
    el.nextBtn.addEventListener("click", goToNext);
    el.speakBtn.addEventListener("click", speakCurrentSentence);
    el.toggleLabelsBtn.addEventListener("click", () => {
      const nextShow = state.settings.showPronounLabels === false;
      saveSettings({ ...state.settings, showPronounLabels: nextShow });
      syncPronounLabelsVisibility();
    });
    el.restartTopBtn.addEventListener("click", () => startNewSession(false));
    el.goStartTopBtn.addEventListener("click", showStartView);
    el.playAgainBtn.addEventListener("click", () => startNewSession(false));
    el.retryWrongBtn.addEventListener("click", startWrongReviewSession);
    el.backToStartFromResultBtn.addEventListener("click", showStartView);

    el.startView.querySelectorAll('input[name="startSourceMode"]').forEach((radio) => {
      radio.addEventListener("change", syncStartViewVisibility);
    });
    el.startQuizBtn.addEventListener("click", () => {
      const sourceMode =
        el.startView.querySelector('input[name="startSourceMode"]:checked')?.value || "local";
      const difficulty =
        el.startView.querySelector('input[name="startDifficulty"]:checked')?.value || "mixed";

      saveSettings({
        ...state.settings,
        sourceMode,
        difficulty,
        apiKey: el.startApiKeyInput.value.trim(),
        includeReflexive: el.startIncludeReflexiveCheck.checked,
        showPronounLabels: el.startShowLabelsCheck.checked
      });
      startNewSession(false);
    });
    el.openSettingsFromStartBtn.addEventListener("click", openSettingsModal);

    el.retryAiBtn.addEventListener("click", () => startNewSession(false));
    el.fallbackLocalBtn.addEventListener("click", () => startNewSession(true));
    el.openSettingsFromErrorBtn.addEventListener("click", openSettingsModal);

    el.openSettingsBtn.addEventListener("click", openSettingsModal);
    el.closeSettingsBtn.addEventListener("click", closeSettingsModal);
    el.settingsModal.addEventListener("click", (e) => {
      if (e.target === el.settingsModal) closeSettingsModal();
    });

    el.settingsForm.querySelectorAll('input[name="sourceMode"]').forEach((radio) => {
      radio.addEventListener("change", syncSettingsFormVisibility);
    });
    el.modelSelect.addEventListener("change", syncSettingsFormVisibility);

    // API接続テスト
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
        await window.GeminiQuizService.testGeminiConnection(apiKey, model);
        el.testApiStatus.textContent = `接続成功 (${model})`;
        el.testApiStatus.className = "test-status ok";
      } catch (err) {
        el.testApiStatus.textContent = err.rawError ? `${err.message} (${err.rawError})` : err.message;
        el.testApiStatus.className = "test-status ng";
      } finally {
        el.testApiBtn.disabled = false;
      }
    });

    // 内蔵問題プール管理ボタン
    el.copyJsBtn.addEventListener("click", async () => {
      const saved = loadSavedAiBank();
      if (saved.length === 0) return;

      const entries = saved.map((q) => {
        const obj = {
          sentence: q.sentence,
          translation: q.translation,
          answer: q.answer,
          caseType: q.caseType,
          level: q.level,
          explanation: q.explanation
        };
        return "  " + JSON.stringify(obj, null, 2).replace(/\n/g, "\n  ");
      });
      const snippet = `  // --- AI生成で追加した問題 (${saved.length}問) ---\n${entries.join(",\n")}`;
      const copied = await copyTextToClipboard(snippet);
      if (copied) {
        updatePoolManageUI(`${saved.length}問をquestions.js貼り付け用形式でコピーしました。`);
      } else {
        updatePoolManageUI("コピーに失敗しました。「JSON書き出し」をお試しください。", true);
      }
    });

    el.exportJsonBtn.addEventListener("click", () => {
      const saved = loadSavedAiBank();
      if (saved.length === 0) return;

      const blob = new Blob([JSON.stringify(saved, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ai-pronoun-questions.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      updatePoolManageUI(`${saved.length}問を ai-pronoun-questions.json として保存しました。`);
    });

    el.importJsonBtn.addEventListener("click", () => {
      el.importJsonInput.value = "";
      el.importJsonInput.click();
    });

    el.importJsonInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!Array.isArray(parsed)) {
          throw new Error("配列形式のJSONファイルではありません。");
        }
        const added = appendQuestionsToSavedBank(parsed);
        updatePoolManageUI(`${added}問の新しい問題を内蔵問題プールに追加しました。`);
      } catch (err) {
        updatePoolManageUI(`読み込みに失敗しました: ${err.message}`, true);
      }
    });

    el.clearSavedBankBtn.addEventListener("click", () => {
      const saved = loadSavedAiBank();
      if (saved.length === 0) return;
      if (!window.confirm(`AIで追加された ${saved.length}問 を削除しますか？（元の${window.BUILTIN_QUESTIONS.length}問は残ります）`)) {
        return;
      }
      saveAiBank([]);
      updatePoolManageUI("AI追加分の問題を削除しました。");
    });

    // 設定を保存して即10問スタート
    el.settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const sourceMode =
        el.settingsForm.querySelector('input[name="sourceMode"]:checked')?.value || "local";

      saveSettings({
        sourceMode,
        apiKey: el.apiKeyInput.value.trim(),
        model: el.modelSelect.value,
        customModel: el.customModelInput.value.trim(),
        difficulty: el.difficultySelect.value,
        strictCase: el.strictCaseSelect.value,
        showPronounLabels: el.showLabelsCheck.checked,
        includeReflexive: el.includeReflexiveCheck.checked,
        autoSaveAiQuestions: el.autoSaveAiCheck.checked
      });

      closeSettingsModal();
      startNewSession(false);
    });

    // 解答後にEnterキーで次の問題へ進めるショートカット
    document.addEventListener("keydown", (e) => {
      if (!el.settingsModal.classList.contains("hidden")) {
        if (e.key === "Escape") closeSettingsModal();
        return;
      }
      if (!el.quizView.classList.contains("hidden") && state.answered && e.key === "Enter") {
        e.preventDefault();
        goToNext();
      }
    });
  }

  // トップページからの起動パラメータ（URLクエリ・一時window.name）を反映する
  function applyLaunchParams() {
    const params = new URLSearchParams(window.location.search);
    let updated = false;
    const nextSettings = { ...state.settings };

    const source = params.get("source");
    if (source === "local" || source === "gemini") {
      nextSettings.sourceMode = source;
      updated = true;
    }

    const difficulty = params.get("difficulty");
    if (["mixed", "jhs1", "jhs23", "high", "basic", "standard"].includes(difficulty)) {
      nextSettings.difficulty = normalizeDifficulty(difficulty);
      updated = true;
    }

    const strict = params.get("strict");
    if (strict === "word" || strict === "strict") {
      nextSettings.strictCase = strict;
      updated = true;
    }

    if (params.has("reflexive")) {
      nextSettings.includeReflexive = params.get("reflexive") === "1";
      updated = true;
    }

    if (params.has("labels")) {
      nextSettings.showPronounLabels = params.get("labels") !== "0";
      updated = true;
    }

    // トップページで入力されたGemini APIキーを同一タブ遷移時のみ安全に受け取る
    try {
      if (window.name && window.name.startsWith("{")) {
        const transfer = JSON.parse(window.name);
        if (transfer && typeof transfer.__pronounApiKey === "string" && transfer.__pronounApiKey.trim()) {
          nextSettings.apiKey = transfer.__pronounApiKey.trim();
          updated = true;
        }
        window.name = "";
      }
    } catch (_) {
      window.name = "";
    }

    if (updated) {
      saveSettings(nextSettings);
    }

    return params.get("autostart") === "1";
  }

  // 初期化：トップページからautostart=1で来た場合は即開始、直接開いた場合は選択画面を表示
  bindEvents();
  const shouldAutoStart = applyLaunchParams();
  if (shouldAutoStart) {
    startNewSession(false);
  } else {
    showStartView();
  }
})();
