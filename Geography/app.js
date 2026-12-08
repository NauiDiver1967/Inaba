// 日本都道府県マスター - メインアプリケーションロジック
(() => {
  "use strict";

  // 都道府県コード -> 都道府県データの高速引き用マップ
  const PREF_BY_CODE = new Map(
    window.PREFECTURES.map((pref) => [pref.code, pref])
  );

  // ==========================================
  // アプリ状態管理
  // ==========================================
  const state = {
    mode: "prefecture", // "prefecture" | "capital"
    diffOnly: false,    // 県庁所在地モード時：県名と異なる18自治体のみ出題
    queue: [],          // 残り出題キュー
    totalCount: 47,     // 今回の出題総数
    solvedCodes: new Set(),
    mistakeCodes: new Set(),
    mistakes: 0,
    currentQuestionMistakes: 0,
    guideFlashTimerId: null,
    guideFlashTargetEl: null,
    hintStep: 0,        // 0: なし, 1: 地方ヒント, 2: 頭文字ヒント（県庁所在地モードのみ）
    soundEnabled: true,
    isCompleted: false,
    timerId: null,
    elapsedSeconds: 0,
    timerStarted: false,
    // 地図ズーム・パン状態
    scale: 1,
    translateX: 0,
    translateY: 0,
    isDragging: false,
    dragMoved: false,
    pointerStartX: 0,
    pointerStartY: 0,
    originTranslateX: 0,
    originTranslateY: 0
  };

  // ==========================================
  // DOM要素の参照
  // ==========================================
  const dom = {
    modePrefBtn: document.getElementById("mode-prefecture"),
    modeCapBtn: document.getElementById("mode-capital"),
    capitalFilterBar: document.getElementById("capital-filter-bar"),
    chkDiffOnly: document.getElementById("chk-diff-only"),
    statProgress: document.getElementById("stat-progress"),
    statTimer: document.getElementById("stat-timer"),
    statMistakes: document.getElementById("stat-mistakes"),
    btnSound: document.getElementById("btn-sound"),
    iconSoundOn: document.getElementById("icon-sound-on"),
    iconSoundOff: document.getElementById("icon-sound-off"),
    btnReset: document.getElementById("btn-reset"),
    mapViewport: document.getElementById("map-viewport"),
    mapContainer: document.getElementById("map-container"),
    mapTooltip: document.getElementById("map-tooltip"),
    btnZoomIn: document.getElementById("btn-zoom-in"),
    btnZoomOut: document.getElementById("btn-zoom-out"),
    btnZoomReset: document.getElementById("btn-zoom-reset"),
    progressBar: document.getElementById("progress-bar"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackText: document.getElementById("feedback-text"),
    hintDisplay: document.getElementById("hint-display"),
    questionCard: document.getElementById("question-card"),
    questionPrompt: document.getElementById("question-prompt"),
    questionWord: document.getElementById("question-word"),
    questionKana: document.getElementById("question-kana"),
    btnHint: document.getElementById("btn-hint"),
    btnSkip: document.getElementById("btn-skip"),
    resultModal: document.getElementById("result-modal"),
    resultRank: document.getElementById("result-rank"),
    resultTitle: document.getElementById("result-title"),
    resultSubtitle: document.getElementById("result-subtitle"),
    resTime: document.getElementById("res-time"),
    resAccuracy: document.getElementById("res-accuracy"),
    resMistakes: document.getElementById("res-mistakes"),
    reviewSection: document.getElementById("review-section"),
    reviewList: document.getElementById("review-list"),
    btnNextLevel: document.getElementById("btn-next-level"),
    btnPlayAgain: document.getElementById("btn-play-again"),
    btnViewMap: document.getElementById("btn-view-map")
  };

  // 都道府県SVGグループ要素のマップ（code -> SVGGElement）
  const prefElements = new Map();

  // ==========================================
  // Web Audio API 効果音エンジン
  // ==========================================
  let audioCtx = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, startTime, duration, type = "sine", volume = 0.14) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function playCorrectSound() {
    if (!state.soundEnabled) return;
    ensureAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    playTone(659.25, now, 0.14, "sine", 0.13);       // E5
    playTone(880.0, now + 0.08, 0.22, "sine", 0.15); // A5
  }

  function playWrongSound() {
    if (!state.soundEnabled) return;
    ensureAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    playTone(220, now, 0.16, "triangle", 0.14);
    playTone(174.61, now + 0.1, 0.22, "triangle", 0.13);
  }

  function playCompleteSound() {
    if (!state.soundEnabled) return;
    ensureAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      playTone(freq, now + idx * 0.1, 0.35, "sine", 0.15);
    });
  }

  // ==========================================
  // ユーティリティ
  // ==========================================
  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  // ==========================================
  // タイマー制御
  // ==========================================
  function startTimerIfNeeded() {
    if (state.timerStarted || state.isCompleted) return;
    state.timerStarted = true;
    state.timerId = window.setInterval(() => {
      state.elapsedSeconds += 1;
      dom.statTimer.textContent = formatTime(state.elapsedSeconds);
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function resetTimer() {
    stopTimer();
    state.elapsedSeconds = 0;
    state.timerStarted = false;
    dom.statTimer.textContent = "00:00";
  }

  // ==========================================
  // 日本地図SVGの初期化
  // ==========================================
  function initMap() {
    dom.mapContainer.innerHTML = window.JAPAN_MAP_SVG;
    const svg = dom.mapContainer.querySelector("svg.geolonia-svg-map");
    if (!svg) return;

    // 境界線のインライン属性を外しCSSスタイルを適用
    const boundary = svg.querySelector(".boundary-line");
    if (boundary) {
      boundary.removeAttribute("stroke");
      boundary.removeAttribute("stroke-width");
    }

    // 全47都道府県グループを初期化
    const groups = svg.querySelectorAll("g.prefecture");
    groups.forEach((g) => {
      const code = Number(g.dataset.code);
      if (!PREF_BY_CODE.has(code)) return;

      // ネタバレ防止のため万一残っている title を削除し、色属性をCSSへ委譲
      g.querySelectorAll("title").forEach((t) => t.remove());
      g.removeAttribute("fill");
      g.removeAttribute("stroke");
      g.removeAttribute("stroke-width");

      // 沖縄は小さな島が多いため、クリックしやすい透明ヒットボックスを先頭に挿入
      if (code === 47) {
        const hitRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        hitRect.setAttribute("x", "-14");
        hitRect.setAttribute("y", "-14");
        hitRect.setAttribute("width", "335");
        hitRect.setAttribute("height", "155");
        hitRect.setAttribute("rx", "14");
        hitRect.setAttribute("class", "okinawa-hitbox");
        g.insertBefore(hitRect, g.firstChild);
      }

      // クリックイベント（ドラッグ移動との誤認を防止）
      g.addEventListener("click", (e) => {
        if (state.dragMoved) return;
        e.stopPropagation();
        handlePrefectureClick(code);
      });

      // 正解済み（反転済み）の都道府県のみホバーで復習ツールチップ表示
      g.addEventListener("mouseenter", (e) => {
        if (state.solvedCodes.has(code)) {
          showTooltip(code, e.clientX, e.clientY);
        }
      });

      g.addEventListener("mousemove", (e) => {
        if (state.solvedCodes.has(code)) {
          moveTooltip(e.clientX, e.clientY);
        }
      });

      g.addEventListener("mouseleave", () => {
        hideTooltip();
      });

      prefElements.set(code, g);
    });
  }

  // ==========================================
  // 復習ツールチップ（正解済みのみ表示）
  // ==========================================
  function showTooltip(code, clientX, clientY) {
    const pref = PREF_BY_CODE.get(code);
    if (!pref) return;
    dom.mapTooltip.innerHTML = `${pref.name}<small>県庁所在地: ${pref.capital}</small>`;
    dom.mapTooltip.classList.remove("hidden");
    moveTooltip(clientX, clientY);
  }

  function moveTooltip(clientX, clientY) {
    dom.mapTooltip.style.left = `${clientX}px`;
    dom.mapTooltip.style.top = `${clientY}px`;
  }

  function hideTooltip() {
    dom.mapTooltip.classList.add("hidden");
  }

  // ==========================================
  // 地図ズーム＆パン制御
  // ==========================================
  function applyMapTransform() {
    dom.mapContainer.style.transform =
      `translate(${state.translateX}px, ${state.translateY}px) scale(${state.scale})`;
  }

  function setZoom(nextScale) {
    const clamped = Math.min(3.4, Math.max(0.85, nextScale));
    state.scale = Math.round(clamped * 100) / 100;
    if (state.scale <= 1) {
      state.translateX = 0;
      state.translateY = 0;
    }
    applyMapTransform();
  }

  function resetZoom() {
    state.scale = 1;
    state.translateX = 0;
    state.translateY = 0;
    applyMapTransform();
  }

  function initMapPanZoom() {
    dom.btnZoomIn.addEventListener("click", () => setZoom(state.scale + 0.35));
    dom.btnZoomOut.addEventListener("click", () => setZoom(state.scale - 0.35));
    dom.btnZoomReset.addEventListener("click", resetZoom);

    // ホイールでの拡大・縮小
    dom.mapViewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.2 : -0.2;
        setZoom(state.scale + delta);
      },
      { passive: false }
    );

    // ドラッグで移動
    dom.mapViewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      state.isDragging = true;
      state.dragMoved = false;
      state.pointerStartX = e.clientX;
      state.pointerStartY = e.clientY;
      state.originTranslateX = state.translateX;
      state.originTranslateY = state.translateY;
      dom.mapViewport.classList.add("dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!state.isDragging) return;
      const dx = e.clientX - state.pointerStartX;
      const dy = e.clientY - state.pointerStartY;
      if (Math.hypot(dx, dy) > 6) {
        state.dragMoved = true;
      }
      if (state.dragMoved) {
        state.translateX = state.originTranslateX + dx;
        state.translateY = state.originTranslateY + dy;
        applyMapTransform();
      }
    });

    window.addEventListener("pointerup", () => {
      if (!state.isDragging) return;
      state.isDragging = false;
      dom.mapViewport.classList.remove("dragging");
      // クリックイベントが直後に発火するので1フレーム後にドラッグフラグを戻す
      window.setTimeout(() => {
        state.dragMoved = false;
      }, 0);
    });
  }

  // ==========================================
  // 正解位置の3回フラッシュ演出制御
  // ==========================================
  function clearGuideFlash() {
    if (state.guideFlashTimerId !== null) {
      window.clearTimeout(state.guideFlashTimerId);
      state.guideFlashTimerId = null;
    }
    if (state.guideFlashTargetEl) {
      state.guideFlashTargetEl.classList.remove("guide-flash");
      state.guideFlashTargetEl = null;
    }
  }

  function triggerGuideFlash(code) {
    const targetEl = prefElements.get(code);
    if (!targetEl) return;

    clearGuideFlash();
    void targetEl.getBoundingClientRect();
    targetEl.classList.add("guide-flash");
    state.guideFlashTargetEl = targetEl;

    // 0.55s × 3回 = 1.65s 経過後にクラスを除去
    state.guideFlashTimerId = window.setTimeout(() => {
      clearGuideFlash();
    }, 1700);
  }

  // ==========================================
  // クイズ開始・リセット
  // ==========================================
  function startGame() {
    resetTimer();
    hideTooltip();
    clearGuideFlash();
    dom.resultModal.classList.add("hidden");

    // 対象都道府県を抽出（通常は全47都道府県、特訓時は18自治体）
    const targetList =
      state.mode === "capital" && state.diffOnly
        ? window.PREFECTURES.filter((p) => p.diffCapital)
        : window.PREFECTURES;

    const targetCodeSet = new Set(targetList.map((p) => p.code));

    state.queue = shuffle(targetList);
    state.totalCount = targetList.length;
    state.solvedCodes.clear();
    state.mistakeCodes.clear();
    state.mistakes = 0;
    state.currentQuestionMistakes = 0;
    state.hintStep = 0;
    state.isCompleted = false;

    // 地図の見た目を初期化
    prefElements.forEach((g, code) => {
      g.classList.remove("solved", "just-solved", "wrong-flash", "guide-flash", "inactive");
      if (!targetCodeSet.has(code)) {
        g.classList.add("inactive");
      }
    });

    // モード表示の切替
    const isCapital = state.mode === "capital";
    dom.modePrefBtn.classList.toggle("active", !isCapital);
    dom.modePrefBtn.setAttribute("aria-selected", String(!isCapital));
    dom.modeCapBtn.classList.toggle("active", isCapital);
    dom.modeCapBtn.setAttribute("aria-selected", String(isCapital));
    dom.capitalFilterBar.classList.toggle("hidden", !isCapital);
    dom.questionCard.classList.toggle("levelup-style", isCapital);

    dom.btnHint.disabled = false;
    dom.btnSkip.disabled = state.queue.length <= 1;

    setFeedback(
      "neutral",
      "📍",
      isCapital
        ? "下に表示された県庁所在地がある都道府県をクリックしてください"
        : "下に表示された都道府県を地図上でクリックしてください"
    );

    updateStatsUI();
    renderCurrentQuestion();
  }

  // ==========================================
  // 出題表示・ステータス更新
  // ==========================================
  function renderCurrentQuestion() {
    state.hintStep = 0;
    state.currentQuestionMistakes = 0;
    clearGuideFlash();
    dom.hintDisplay.classList.add("hidden");
    dom.hintDisplay.textContent = "";

    if (state.queue.length === 0) {
      dom.questionPrompt.textContent = "コンプリート！";
      dom.questionWord.textContent = "全問正解";
      dom.questionKana.textContent = "ぜんもんせいかい";
      dom.btnHint.disabled = true;
      dom.btnSkip.disabled = true;
      return;
    }

    const current = state.queue[0];
    if (state.mode === "prefecture") {
      dom.questionPrompt.textContent = "この都道府県を地図上でクリック";
      dom.questionWord.textContent = current.name;
      dom.questionKana.textContent = current.kana;
    } else {
      dom.questionPrompt.textContent = "この県庁所在地がある都道府県をクリック";
      dom.questionWord.textContent = current.capital;
      dom.questionKana.textContent = current.capitalKana;
    }

    dom.btnSkip.disabled = state.queue.length <= 1;

    // 切替ポップアニメーション
    dom.questionCard.classList.remove("pop");
    void dom.questionCard.offsetWidth;
    dom.questionCard.classList.add("pop");
  }

  function updateStatsUI() {
    const solved = state.solvedCodes.size;
    dom.statProgress.textContent = `${solved} / ${state.totalCount}`;
    dom.statMistakes.textContent = String(state.mistakes);

    const pct = state.totalCount > 0 ? (solved / state.totalCount) * 100 : 0;
    dom.progressBar.style.width = `${pct}%`;
  }

  function setFeedback(type, icon, message) {
    dom.feedbackBox.classList.remove("neutral", "success", "error");
    void dom.feedbackBox.offsetWidth;
    dom.feedbackBox.classList.add(type);
    dom.feedbackIcon.textContent = icon;
    dom.feedbackText.textContent = message;
  }

  // ==========================================
  // 都道府県クリック時の判定
  // ==========================================
  function handlePrefectureClick(clickedCode) {
    if (state.isCompleted || state.queue.length === 0) return;

    startTimerIfNeeded();

    const current = state.queue[0];
    const clickedPref = PREF_BY_CODE.get(clickedCode);
    const clickedEl = prefElements.get(clickedCode);
    if (!clickedPref || !clickedEl) return;

    // 正解！
    if (clickedCode === current.code) {
      state.solvedCodes.add(clickedCode);
      state.queue.shift();
      clearGuideFlash();

      // 都道府県を反転表示にする
      clickedEl.classList.remove("wrong-flash", "guide-flash");
      clickedEl.classList.add("solved", "just-solved");
      window.setTimeout(() => {
        clickedEl.classList.remove("just-solved");
      }, 700);

      playCorrectSound();

      if (state.mode === "prefecture") {
        setFeedback(
          "success",
          "⭕",
          `正解！ ${current.name}（県庁所在地：${current.capital}）`
        );
      } else {
        setFeedback(
          "success",
          "⭕",
          `正解！ ${current.capital} は「${current.name}」です`
        );
      }

      updateStatsUI();

      if (state.queue.length === 0) {
        handleComplete();
      } else {
        renderCurrentQuestion();
      }
      return;
    }

    // すでに正解（反転）済みの都道府県をクリックした場合はミスにせず優しく案内
    if (state.solvedCodes.has(clickedCode)) {
      setFeedback(
        "neutral",
        "ℹ️",
        `そこはすでに正解済みの「${clickedPref.name}（${clickedPref.capital}）」です`
      );
      return;
    }

    // 不正解
    state.mistakes += 1;
    state.currentQuestionMistakes += 1;
    state.mistakeCodes.add(current.code);
    playWrongSound();

    // クリックした都道府県を一瞬赤くフラッシュ
    clickedEl.classList.remove("wrong-flash");
    void clickedEl.getBoundingClientRect();
    clickedEl.classList.add("wrong-flash");
    window.setTimeout(() => {
      clickedEl.classList.remove("wrong-flash");
    }, 600);

    // 同じ問題で2回以上間違えたら、正解の都道府県を地図上で3回フラッシュして案内
    const shouldGuideFlash = state.currentQuestionMistakes >= 2;
    if (shouldGuideFlash) {
      triggerGuideFlash(current.code);
    }

    setFeedback(
      "error",
      "❌",
      shouldGuideFlash
        ? `惜しい！ クリックしたのは「${clickedPref.name}（${clickedPref.capital}）」です（2回間違えたため、正解の場所が3回光ります✨）`
        : `惜しい！ クリックしたのは「${clickedPref.name}（${clickedPref.capital}）」です`
    );

    updateStatsUI();
  }

  // ==========================================
  // ヒント・あと回し機能
  // ==========================================
  function handleHint() {
    if (state.isCompleted || state.queue.length === 0) return;
    startTimerIfNeeded();

    const current = state.queue[0];
    state.hintStep += 1;

    if (state.hintStep === 1 || state.mode === "prefecture") {
      dom.hintDisplay.textContent = `💡 ヒント：${current.region} にあります`;
      dom.hintDisplay.classList.remove("hidden");
    } else {
      // 県庁所在地モードでの2段階目ヒント：都道府県名の先頭文字
      const firstChar = current.name.charAt(0);
      dom.hintDisplay.textContent = `💡 ヒント：${current.region} ／ 「${firstChar}」から始まる都道府県です`;
      dom.hintDisplay.classList.remove("hidden");
    }
  }

  function handleSkip() {
    if (state.isCompleted || state.queue.length <= 1) return;
    startTimerIfNeeded();

    const skipped = state.queue.shift();
    state.queue.push(skipped);

    const label = state.mode === "prefecture" ? skipped.name : skipped.capital;
    setFeedback("neutral", "⏭", `「${label}」をあと回しにしました`);
    renderCurrentQuestion();
  }

  // ==========================================
  // 全問クリア処理
  // ==========================================
  function handleComplete() {
    state.isCompleted = true;
    stopTimer();
    playCompleteSound();
    renderCurrentQuestion();

    const totalClicks = state.totalCount + state.mistakes;
    const accuracy = totalClicks > 0 ? Math.round((state.totalCount / totalClicks) * 100) : 100;

    let rank = "S";
    let subtitle = "完璧な地理マスターです！すべての都道府県を反転制覇しました。";
    if (state.mistakes === 0) {
      rank = "S+";
      subtitle = "ノーミス完全制覇！素晴らしい記憶力です！";
    } else if (state.mistakes <= 3) {
      rank = "S";
    } else if (state.mistakes <= 10) {
      rank = "A";
      subtitle = "とても良い成績です！あと少しでパーフェクト！";
    } else if (state.mistakes <= 20) {
      rank = "B";
      subtitle = "最後までやり切りました！復習リストを確認して再挑戦しよう。";
    } else {
      rank = "C";
      subtitle = "全問クリアお疲れさま！繰り返すうちにすぐ覚えられます。";
    }

    dom.resultRank.textContent = rank;
    dom.resultTitle.textContent =
      state.mode === "capital" && state.diffOnly
        ? "難関18自治体 制覇！"
        : `全${state.totalCount}都道府県 制覇！`;
    dom.resultSubtitle.textContent = subtitle;
    dom.resTime.textContent = formatTime(state.elapsedSeconds);
    dom.resAccuracy.textContent = `${accuracy}%`;
    dom.resMistakes.textContent = `${state.mistakes}回`;

    // 間違えた都道府県の復習リスト
    dom.reviewList.innerHTML = "";
    if (state.mistakeCodes.size > 0) {
      dom.reviewSection.classList.remove("hidden");
      state.mistakeCodes.forEach((code) => {
        const pref = PREF_BY_CODE.get(code);
        if (!pref) return;
        const li = document.createElement("li");
        li.textContent = `${pref.name}（${pref.capital}）`;
        dom.reviewList.appendChild(li);
      });
    } else {
      dom.reviewSection.classList.add("hidden");
    }

    // 次のステップ提案ボタンの文言切替
    if (state.mode === "prefecture") {
      dom.btnNextLevel.textContent = "レベルアップ：県庁所在地に挑戦！";
      dom.btnNextLevel.classList.remove("hidden");
    } else if (!state.diffOnly) {
      dom.btnNextLevel.textContent = "県名と異なる18自治体で集中特訓！";
      dom.btnNextLevel.classList.remove("hidden");
    } else {
      dom.btnNextLevel.textContent = "全47都道府県（県庁所在地）に挑戦！";
      dom.btnNextLevel.classList.remove("hidden");
    }

    // 反転演出を見せてからモーダル表示
    window.setTimeout(() => {
      dom.resultModal.classList.remove("hidden");
    }, 550);
  }

  // ==========================================
  // イベントリスナー登録
  // ==========================================
  function bindEvents() {
    dom.modePrefBtn.addEventListener("click", () => {
      if (state.mode === "prefecture") return;
      state.mode = "prefecture";
      startGame();
    });

    dom.modeCapBtn.addEventListener("click", () => {
      if (state.mode === "capital") return;
      state.mode = "capital";
      startGame();
    });

    dom.chkDiffOnly.addEventListener("change", (e) => {
      state.diffOnly = e.target.checked;
      startGame();
    });

    dom.btnReset.addEventListener("click", () => {
      resetZoom();
      startGame();
    });

    dom.btnSound.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      dom.btnSound.setAttribute("aria-pressed", String(state.soundEnabled));
      dom.iconSoundOn.classList.toggle("hidden", !state.soundEnabled);
      dom.iconSoundOff.classList.toggle("hidden", state.soundEnabled);
    });

    dom.btnHint.addEventListener("click", handleHint);
    dom.btnSkip.addEventListener("click", handleSkip);

    // リザルトモーダルのボタン
    dom.btnNextLevel.addEventListener("click", () => {
      if (state.mode === "prefecture") {
        state.mode = "capital";
        state.diffOnly = false;
        dom.chkDiffOnly.checked = false;
      } else if (!state.diffOnly) {
        state.diffOnly = true;
        dom.chkDiffOnly.checked = true;
      } else {
        state.diffOnly = false;
        dom.chkDiffOnly.checked = false;
      }
      startGame();
    });

    dom.btnPlayAgain.addEventListener("click", () => {
      startGame();
    });

    dom.btnViewMap.addEventListener("click", () => {
      dom.resultModal.classList.add("hidden");
    });

    // モーダル背景クリックで閉じる
    dom.resultModal.addEventListener("click", (e) => {
      if (e.target === dom.resultModal) {
        dom.resultModal.classList.add("hidden");
      }
    });
  }

  // ==========================================
  // 起動
  // ==========================================
  function applyLaunchParams() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
    if (mode === "prefecture" || mode === "capital") {
      state.mode = mode;
    }
    const diff = params.get("diff");
    if (diff === "1") {
      state.diffOnly = true;
      dom.chkDiffOnly.checked = true;
    }
  }

  function init() {
    initMap();
    initMapPanZoom();
    bindEvents();
    applyLaunchParams();
    startGame();
  }

  init();
})();
