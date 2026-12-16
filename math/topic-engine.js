/**
 * 数学ステップアップ演習 共通エンジン
 * 分数 [[a|b]]・下付き _{...}・上付き ^{...}・ベクトル \vec{a} のHTML変換と
 * レベル別出題・復習リスト・シミュレーター切替を一元管理する。
 */
(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMathHtml(rawText) {
    let s = escapeHtml(rawText || "");
    s = s.replace(/\\vec\{([^}]+)\}/g, '<span class="vec">$1</span>');
    s = s.replace(/_{([^}]+)}/g, "<sub>$1</sub>");
    s = s.replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>");
    s = s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, top, bot) => {
      return `<span class="frac"><span class="frac-top">${top}</span><span class="frac-bot">${bot}</span></span>`;
    });
    s = s.replace(/【([^】]+)】/g, '<strong class="emph">【$1】</strong>');
    return s;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  window.MathFormat = { formatMathHtml, escapeHtml };

  window.initMathTopicApp = function (cfg) {
    const STORAGE_KEY = cfg.storageKey;
    const GUIDES = cfg.guides || {};
    const ALL_QUESTIONS = cfg.questions || [];

    let saved = loadSavedState();
    let currentLevel = "1";
    let simMode = cfg.defaultSimMode || "";

    let quizQueue = [];
    let quizIdx = 0;
    let answeredCount = 0;
    let correctCount = 0;
    let streak = 0;
    let hasAnswered = false;
    let currentChoices = [];

    const el = {
      levelTabs: document.getElementById("levelTabs"),
      wrongTabCount: document.getElementById("wrongTabCount"),
      countSelect: document.getElementById("countSelect"),
      customCount: document.getElementById("customCount"),
      btnRestart: document.getElementById("btnRestart"),
      statCorrect: document.getElementById("statCorrect"),
      statAnswered: document.getElementById("statAnswered"),
      statStreak: document.getElementById("statStreak"),
      statSolvedTotal: document.getElementById("statSolvedTotal"),
      storyTitle: document.getElementById("storyTitle"),
      storyCatch: document.getElementById("storyCatch"),
      storyText: document.getElementById("storyText"),
      storyFlow: document.getElementById("storyFlow"),
      storyKeywords: document.getElementById("storyKeywords"),
      simTitle: document.getElementById("simTitle"),
      simSvgWrap: document.getElementById("simSvgWrap"),
      simControls: document.getElementById("simControls"),
      simModeBtns: document.querySelectorAll(".sim-mode-btn"),
      quizBody: document.getElementById("quizBody"),
      emptyBox: document.getElementById("emptyBox"),
      resultBox: document.getElementById("resultBox"),
      qLevelBadge: document.getElementById("qLevelBadge"),
      qTopicBadge: document.getElementById("qTopicBadge"),
      qRuleBadge: document.getElementById("qRuleBadge"),
      qProgressText: document.getElementById("qProgressText"),
      progressFill: document.getElementById("progressFill"),
      qText: document.getElementById("qText"),
      qDiagram: document.getElementById("qDiagram"),
      choicesList: document.getElementById("choicesList"),
      btnHint: document.getElementById("btnHint"),
      btnNext: document.getElementById("btnNext"),
      hintBox: document.getElementById("hintBox"),
      expBox: document.getElementById("expBox"),
      expHead: document.getElementById("expHead"),
      expText: document.getElementById("expText"),
      resultScore: document.getElementById("resultScore"),
      resultMsg: document.getElementById("resultMsg"),
      btnRetrySet: document.getElementById("btnRetrySet"),
      btnNextLevel: document.getElementById("btnNextLevel")
    };

    function loadSavedState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          return {
            solvedIds: Array.isArray(p.solvedIds) ? p.solvedIds : [],
            wrongIds: Array.isArray(p.wrongIds) ? p.wrongIds : []
          };
        }
      } catch (e) { /* ignore */ }
      return { solvedIds: [], wrongIds: [] };
    }

    function persistState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch (e) { /* ignore */ }
    }

    function runSim() {
      el.simModeBtns.forEach(btn => btn.classList.toggle("active", btn.dataset.sim === simMode));
      if (typeof cfg.renderSimulator === "function") {
        cfg.renderSimulator(simMode, {
          simTitle: el.simTitle,
          simSvgWrap: el.simSvgWrap,
          simControls: el.simControls,
          rerender: runSim,
          fmt: formatMathHtml
        });
      }
    }

    el.simModeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        simMode = btn.dataset.sim;
        runSim();
      });
    });

    function renderStoryGuide() {
      const g = GUIDES[currentLevel] || GUIDES[parseInt(currentLevel, 10)] || GUIDES[1];
      el.storyTitle.innerHTML = `📖 ${formatMathHtml(g.badge)} のポイント解説＆シミュレーター`;
      el.storyCatch.innerHTML = formatMathHtml(g.catchcopy);
      el.storyText.innerHTML = formatMathHtml(g.story);
      el.storyFlow.innerHTML = g.flow
        .map((item, idx) => `${idx > 0 ? '<span class="flow-arrow">→</span>' : ""}<span class="flow-step">${formatMathHtml(item)}</span>`)
        .join("");
      el.storyKeywords.innerHTML = g.keywords
        .map(k => `<div class="kw-pill">🔑 ${formatMathHtml(k)}</div>`)
        .join("");

      if (currentLevel !== "wrong" && g.simMode) simMode = g.simMode;
      runSim();
    }

    function updateStatsUi() {
      el.statCorrect.textContent = String(correctCount);
      el.statAnswered.textContent = String(answeredCount);
      el.statStreak.textContent = String(streak);
      el.statSolvedTotal.textContent = String(saved.solvedIds.length);
      el.wrongTabCount.textContent = `ミス ${saved.wrongIds.length}問`;
    }

    function getTargetCount(totalAvailable) {
      const sel = el.countSelect.value;
      if (sel === "all") return totalAvailable;
      if (sel === "custom") {
        const val = parseInt(el.customCount.value, 10);
        return Number.isFinite(val) && val > 0 ? Math.min(val, totalAvailable) : totalAvailable;
      }
      return Math.min(parseInt(sel, 10), totalAvailable);
    }

    function getNextLevelTab() {
      if (!el.levelTabs || currentLevel === "wrong") return null;
      const tabs = Array.from(el.levelTabs.querySelectorAll(".level-tab:not(.review-tab)"));
      const idx = tabs.findIndex(t => String(t.dataset.level) === String(currentLevel));
      return (idx >= 0 && idx + 1 < tabs.length) ? tabs[idx + 1] : null;
    }

    function buildQuizSession() {
      let pool = [];
      if (currentLevel === "wrong") {
        pool = ALL_QUESTIONS.filter(q => saved.wrongIds.includes(q.id));
      } else {
        pool = ALL_QUESTIONS.filter(q => String(q.level) === String(currentLevel));
      }

      const shuffled = shuffleArray(pool);
      quizQueue = shuffled.slice(0, getTargetCount(shuffled.length));
      quizIdx = 0;
      answeredCount = 0;
      correctCount = 0;
      streak = 0;
      hasAnswered = false;

      updateStatsUi();
      renderStoryGuide();

      if (quizQueue.length === 0) {
        el.quizBody.style.display = "none";
        el.resultBox.style.display = "none";
        el.emptyBox.style.display = "block";
      } else {
        el.emptyBox.style.display = "none";
        el.resultBox.style.display = "none";
        el.quizBody.style.display = "block";
        renderQuestion();
      }
    }

    function renderQuestion() {
      const q = quizQueue[quizIdx];
      hasAnswered = false;

      el.qLevelBadge.textContent = `Level ${String(q.level).toUpperCase()}`;
      el.qLevelBadge.className = parseInt(q.level, 10) >= 4 ? "badge adv" : "badge";
      el.qTopicBadge.textContent = q.topic;
      el.qRuleBadge.innerHTML = formatMathHtml(q.ruleTag);
      el.qProgressText.textContent = `${quizIdx + 1} / ${quizQueue.length}`;
      el.progressFill.style.width = `${Math.round((quizIdx / quizQueue.length) * 100)}%`;

      el.qText.innerHTML = formatMathHtml(q.question);

      const svgHtml = typeof cfg.renderDiagramSvg === "function" ? cfg.renderDiagramSvg(q.diagram) : "";
      if (svgHtml) {
        el.qDiagram.innerHTML = svgHtml;
        el.qDiagram.style.display = "flex";
      } else {
        el.qDiagram.innerHTML = "";
        el.qDiagram.style.display = "none";
      }

      const labels = ["A", "B", "C", "D"];
      currentChoices = shuffleArray(q.choices);
      el.choicesList.innerHTML = "";
      currentChoices.forEach((choiceText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML = `<span class="choice-key">${labels[idx] || idx + 1}</span><span>${formatMathHtml(choiceText)}</span>`;
        btn.addEventListener("click", () => handleAnswer(choiceText, btn));
        el.choicesList.appendChild(btn);
      });

      el.hintBox.style.display = "none";
      el.hintBox.innerHTML = `💡 ヒント：${formatMathHtml(q.hint)}`;
      el.expBox.style.display = "none";
      el.expBox.className = "exp-box";
      el.btnNext.style.display = "none";
    }

    function handleAnswer(selectedText, clickedBtn) {
      if (hasAnswered) return;
      hasAnswered = true;

      const q = quizQueue[quizIdx];
      const isCorrect = selectedText === q.answer;
      answeredCount += 1;

      if (isCorrect) {
        correctCount += 1;
        streak += 1;
        if (!saved.solvedIds.includes(q.id)) saved.solvedIds.push(q.id);
        saved.wrongIds = saved.wrongIds.filter(id => id !== q.id);
      } else {
        streak = 0;
        if (!saved.wrongIds.includes(q.id)) saved.wrongIds.push(q.id);
      }
      persistState();
      updateStatsUi();

      el.choicesList.querySelectorAll(".choice-btn").forEach((b, i) => {
        b.disabled = true;
        if (currentChoices[i] === q.answer) b.classList.add("correct");
        else if (b === clickedBtn && !isCorrect) b.classList.add("wrong");
      });

      el.expBox.className = `exp-box ${isCorrect ? "is-correct" : "is-wrong"}`;
      el.expHead.textContent = isCorrect ? "⭕ 正解！" : "❌ 惜しい！解説を確認しよう";
      el.expText.innerHTML = formatMathHtml(q.exp);
      el.expBox.style.display = "block";
      el.btnNext.textContent = quizIdx + 1 < quizQueue.length ? "次の問題へ → (Enter)" : "結果を見る → (Enter)";
      el.btnNext.style.display = "inline-flex";
    }

    function showResult() {
      el.quizBody.style.display = "none";
      el.resultBox.style.display = "flex";
      el.progressFill.style.width = "100%";

      const total = quizQueue.length;
      const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      el.resultScore.textContent = `${correctCount} / ${total} 問正解（${pct}%）`;

      if (pct === 100) {
        el.resultMsg.textContent = "全問正解！このレベルの内容をしっかりマスターしました！";
        const lvTitle = (cfg.levels && cfg.levels[currentLevel] && cfg.levels[currentLevel].title) || `Level ${currentLevel}`;
        const mText = `${cfg.title || "学習単元"}（${lvTitle}）を全問正解でクリアしました！`;
        if (window.INABA_BACKUP) {
          window.INABA_BACKUP.notifyMilestone(mText);
        } else {
          try {
            const rawMeta = localStorage.getItem("inaba_backup_meta_v1");
            const meta = rawMeta ? JSON.parse(rawMeta) : {};
            meta.pendingMilestone = { reason: mText, at: Date.now() };
            localStorage.setItem("inaba_backup_meta_v1", JSON.stringify(meta));
          } catch (_) { /* ignore */ }
        }
      } else if (pct >= 70) {
        el.resultMsg.textContent = "よくできました！間違えた問題は「復習リスト」で定着させましょう。";
      } else {
        el.resultMsg.textContent = "上の「ポイント解説＆シミュレーター」で図やイメージを確認してからもう一度挑戦してみよう！";
      }

      el.btnNextLevel.style.display = getNextLevelTab() ? "inline-flex" : "none";
    }

    el.levelTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".level-tab");
      if (!tab) return;
      el.levelTabs.querySelectorAll(".level-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentLevel = tab.dataset.level;
      buildQuizSession();
    });

    el.countSelect.addEventListener("change", () => {
      el.customCount.style.display = el.countSelect.value === "custom" ? "inline-block" : "none";
      buildQuizSession();
    });

    el.customCount.addEventListener("change", buildQuizSession);
    el.btnRestart.addEventListener("click", buildQuizSession);
    el.btnRetrySet.addEventListener("click", buildQuizSession);

    el.btnNextLevel.addEventListener("click", () => {
      const targetTab = getNextLevelTab();
      if (targetTab) targetTab.click();
    });

    el.btnHint.addEventListener("click", () => { el.hintBox.style.display = "block"; });

    el.btnNext.addEventListener("click", () => {
      if (quizIdx + 1 < quizQueue.length) {
        quizIdx += 1;
        renderQuestion();
      } else {
        showResult();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (el.quizBody.style.display === "none") return;

      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "A": 0, "b": 1, "B": 1, "c": 2, "C": 2, "d": 3, "D": 3 };
      if (!hasAnswered && Object.prototype.hasOwnProperty.call(keyMap, e.key)) {
        const btn = el.choicesList.querySelectorAll(".choice-btn")[keyMap[e.key]];
        if (btn) btn.click();
      } else if (e.key === "h" || e.key === "H") {
        el.hintBox.style.display = "block";
      } else if (hasAnswered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        el.btnNext.click();
      }
    });

    // URLパラメータ（ポータルからのレベル・問題数引き継ぎ）
    const urlParams = new URLSearchParams(window.location.search);
    const pCount = urlParams.get("count");
    if (pCount && el.countSelect) {
      const hasOpt = Array.from(el.countSelect.options).some(o => o.value === pCount);
      if (hasOpt) {
        el.countSelect.value = pCount;
        if (el.customCount) el.customCount.style.display = "none";
      } else {
        const n = parseInt(pCount, 10);
        if (n > 0 && el.customCount) {
          el.countSelect.value = "custom";
          el.customCount.value = String(n);
          el.customCount.style.display = "inline-block";
        }
      }
    }
    const pLevel = urlParams.get("level");
    const initTab = pLevel && el.levelTabs
      ? (el.levelTabs.querySelector(`[data-level="${pLevel}"]`) || el.levelTabs.querySelector(`[data-level^="${pLevel}"]`))
      : null;
    if (initTab) {
      initTab.click();
    } else {
      buildQuizSession();
    }
  };
})();
