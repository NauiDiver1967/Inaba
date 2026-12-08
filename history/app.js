/**
 * 歴史タイムライン学習ソフト メインロジック
 */
(function () {
  'use strict';

  // アプリケーション状態
  const state = {
    category: 'japan',       // 'japan' | 'world'
    level: 'basic',          // 'basic' | 'advanced'
    questionCount: '10',     // '10' | 'all'
    barScaleMode: 'weighted',// 'weighted' | 'equal'
    showHints: false,        // 時代バーに残り問題数を表示するか

    activeEraId: null,       // 現在拡大表示している時代ID
    selectedEventId: null,   // クリック操作で選択中の出来事ID
    lastPlacedEventId: null, // 直前に正解して配置された出来事ID（アニメーション用）

    allLevelEvents: [],      // 現在の分野・難易度に属する全出来事（eraId付与済み）
    remainingBlockIds: [],   // まだ配置されていない問題ブロックのID配列（表示順）
    solvedEventIds: new Set(),  // 正解して年表に組み込まれた出来事ID
    missedEventIds: new Set(),  // 1度でも間違えた出来事ID（初回正解率計算用）

    totalQuestions: 0,
    correctCount: 0,
    missCount: 0,
    streak: 0,
    isCompleted: false
  };

  // Pointer Events によるドラッグ状態
  const drag = {
    pointerId: null,
    eventId: null,
    sourceEl: null,
    startX: 0,
    startY: 0,
    active: false,
    hoveredEraId: null,
    hoveredSlotEl: null,
    eraHoverTimer: null,
    pendingEraId: null,
    autoScrollRaf: null,
    lastClientX: 0,
    lastClientY: 0
  };

  // DOM 要素参照
  const dom = {
    categoryBtns: document.querySelectorAll('[data-category]'),
    levelBtns: document.querySelectorAll('[data-level]'),
    countBtns: document.querySelectorAll('[data-count]'),
    hintToggleBtn: document.getElementById('hint-toggle-btn'),
    resetBtn: document.getElementById('reset-btn'),
    barScaleBtn: document.getElementById('bar-scale-btn'),

    progressText: document.getElementById('progress-text'),
    accuracyText: document.getElementById('accuracy-text'),
    progressFill: document.getElementById('progress-fill'),
    scoreCorrect: document.getElementById('score-correct'),
    scoreMiss: document.getElementById('score-miss'),
    scoreStreak: document.getElementById('score-streak'),

    categoryDesc: document.getElementById('category-desc'),
    eraBarChart: document.getElementById('era-bar-chart'),

    zoomSection: document.getElementById('zoom-section'),
    zoomEmptyState: document.getElementById('zoom-empty-state'),
    zoomContent: document.getElementById('zoom-content'),
    zoomEraDot: document.getElementById('zoom-era-dot'),
    zoomEraName: document.getElementById('zoom-era-name'),
    zoomEraPeriod: document.getElementById('zoom-era-period'),
    zoomEraRemaining: document.getElementById('zoom-era-remaining'),
    zoomEraSummary: document.getElementById('zoom-era-summary'),
    zoomTimelineWrapper: document.getElementById('zoom-timeline-wrapper'),
    zoomEventsContainer: document.getElementById('zoom-events-container'),
    prevEraBtn: document.getElementById('prev-era-btn'),
    nextEraBtn: document.getElementById('next-era-btn'),

    feedbackBanner: document.getElementById('feedback-banner'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackDetail: document.getElementById('feedback-detail'),
    feedbackCloseBtn: document.getElementById('feedback-close-btn'),

    selectedIndicator: document.getElementById('selected-indicator'),
    clearSelectionBtn: document.getElementById('clear-selection-btn'),
    shuffleBtn: document.getElementById('shuffle-btn'),
    eventBlocksTray: document.getElementById('event-blocks-tray'),

    dragGhost: document.getElementById('drag-ghost'),

    completeModal: document.getElementById('complete-modal'),
    completeMessage: document.getElementById('complete-message'),
    modalTotal: document.getElementById('modal-total'),
    modalAccuracy: document.getElementById('modal-accuracy'),
    modalMisses: document.getElementById('modal-misses'),
    modalReviewBtn: document.getElementById('modal-review-btn'),
    modalReplayBtn: document.getElementById('modal-replay-btn')
  };

  /* ========================================================================
     ユーティリティ関数
     ======================================================================== */

  function getCurrentDataset() {
    return window.HISTORY_DATA[state.category];
  }

  function getEraById(eraId) {
    return getCurrentDataset().eras.find((era) => era.id === eraId) || null;
  }

  function getEventById(eventId) {
    return state.allLevelEvents.find((ev) => ev.id === eventId) || null;
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /**
   * 現在の分野・難易度に該当する指定時代の出来事一覧（時系列昇順）
   */
  function getEraFilteredEvents(era) {
    return era.events
      .filter((ev) => state.level === 'advanced' || ev.level === 'basic')
      .map((ev) => Object.assign({}, ev, { eraId: era.id, eraName: era.name }))
      .sort((a, b) => a.sortYear - b.sortYear);
  }

  /**
   * 拡大年表に表示すべき出来事一覧
   * 重要: 下のブロックトレイにある未解答の出来事はここから削除して表示する
   */
  function getVisibleEventsForEra(eraId) {
    const remainingSet = new Set(state.remainingBlockIds);
    return state.allLevelEvents
      .filter((ev) => ev.eraId === eraId && !remainingSet.has(ev.id))
      .sort((a, b) => a.sortYear - b.sortYear);
  }

  /**
   * 指定時代に属する未解答ブロック数を返す
   */
  function getRemainingCountForEra(eraId) {
    const remainingSet = new Set(state.remainingBlockIds);
    return state.allLevelEvents.filter(
      (ev) => ev.eraId === eraId && remainingSet.has(ev.id)
    ).length;
  }

  /* ========================================================================
     ゲームの初期化・問題生成
     ======================================================================== */

  function initGame() {
    const dataset = getCurrentDataset();
    state.allLevelEvents = [];
    state.solvedEventIds = new Set();
    state.missedEventIds = new Set();
    state.selectedEventId = null;
    state.lastPlacedEventId = null;
    state.activeEraId = null;
    state.correctCount = 0;
    state.missCount = 0;
    state.streak = 0;
    state.isCompleted = false;

    hideFeedback();
    dom.completeModal.classList.add('hidden');

    // 各時代から「基準出来事（年表に最初から表示）」と「問題ブロック候補」を分離
    const candidatePoolsByEra = [];

    dataset.eras.forEach((era) => {
      const filtered = getEraFilteredEvents(era);
      state.allLevelEvents.push(...filtered);

      if (filtered.length <= 1) {
        return;
      }

      // 基準出来事（isAnchor）を確保。最低1〜2個は年表に残して「間」を作れるようにする
      const anchorIds = new Set();
      filtered.forEach((ev) => {
        if (ev.isAnchor) {
          anchorIds.add(ev.id);
        }
      });

      const minAnchors = filtered.length >= 3 ? 2 : 1;
      if (anchorIds.size < minAnchors) {
        anchorIds.add(filtered[0].id);
        if (minAnchors >= 2) {
          anchorIds.add(filtered[filtered.length - 1].id);
        }
      }

      // 念のため全件アンカーにならないよう調整
      if (anchorIds.size === filtered.length && filtered.length >= 2) {
        anchorIds.delete(filtered[Math.floor(filtered.length / 2)].id);
      }

      const eraCandidates = filtered.filter((ev) => !anchorIds.has(ev.id));
      if (eraCandidates.length > 0) {
        candidatePoolsByEra.push(shuffleArray(eraCandidates));
      }
    });

    // 出題数に応じて問題ブロックを選出（10問モードでは時代が偏らないようラウンドロビン抽出）
    let selectedQuestions = [];
    if (state.questionCount === 'all') {
      candidatePoolsByEra.forEach((pool) => {
        selectedQuestions.push(...pool);
      });
    } else {
      const targetCount = parseInt(state.questionCount, 10) || 10;
      const shuffledPools = shuffleArray(candidatePoolsByEra).map((p) => p.slice());
      let added = true;
      while (selectedQuestions.length < targetCount && added) {
        added = false;
        for (let i = 0; i < shuffledPools.length; i++) {
          if (selectedQuestions.length >= targetCount) break;
          if (shuffledPools[i].length > 0) {
            selectedQuestions.push(shuffledPools[i].shift());
            added = true;
          }
        }
      }
    }

    selectedQuestions = shuffleArray(selectedQuestions);
    state.remainingBlockIds = selectedQuestions.map((ev) => ev.id);
    state.totalQuestions = state.remainingBlockIds.length;

    renderAll();
  }

  /* ========================================================================
     描画ロジック
     ======================================================================== */

  function renderAll() {
    renderHeaderControls();
    renderStatusBar();
    renderEraBarChart();
    renderZoomArea(false);
    renderEventTray();
  }

  function renderHeaderControls() {
    dom.categoryBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.category);
    });
    dom.levelBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === state.level);
    });
    dom.countBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.count === state.questionCount);
    });

    dom.hintToggleBtn.textContent = state.showHints ? '💡 ヒント: ON' : '💡 ヒント: OFF';
    dom.hintToggleBtn.classList.toggle('active-hint', state.showHints);

    dom.barScaleBtn.textContent =
      state.barScaleMode === 'weighted' ? '幅: バランス表示' : '幅: 均等表示';

    dom.categoryDesc.textContent = getCurrentDataset().description;
  }

  function renderStatusBar() {
    const solved = state.correctCount;
    const total = state.totalQuestions;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

    dom.progressText.textContent = `進捗: ${solved} / ${total} 問`;
    dom.progressFill.style.width = `${pct}%`;

    // 初回正解率（ミスなしで正解した問題数 / 正解済み問題数）
    if (solved > 0) {
      let firstTryCorrect = 0;
      state.solvedEventIds.forEach((id) => {
        if (!state.missedEventIds.has(id)) {
          firstTryCorrect++;
        }
      });
      const acc = Math.round((firstTryCorrect / solved) * 100);
      dom.accuracyText.textContent = `初回正解率: ${acc}%`;
    } else {
      dom.accuracyText.textContent = '初回正解率: --%';
    }

    dom.scoreCorrect.textContent = String(state.correctCount);
    dom.scoreMiss.textContent = String(state.missCount);
    dom.scoreStreak.textContent = String(state.streak);
  }

  function renderEraBarChart() {
    const dataset = getCurrentDataset();
    dom.eraBarChart.innerHTML = '';

    dataset.eras.forEach((era) => {
      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'era-segment';
      seg.dataset.eraId = era.id;
      seg.setAttribute('role', 'tab');
      seg.setAttribute('aria-selected', state.activeEraId === era.id ? 'true' : 'false');
      seg.style.backgroundColor = era.color;
      seg.style.flex =
        state.barScaleMode === 'weighted' ? `${era.barWeight} 1 0px` : '1 1 0px';

      if (state.activeEraId === era.id) {
        seg.classList.add('active');
      }
      if (drag.active && drag.hoveredEraId === era.id) {
        seg.classList.add('drag-over');
      }

      const nameEl = document.createElement('span');
      nameEl.className = 'era-segment-name';
      nameEl.textContent = era.shortName || era.name;

      const periodEl = document.createElement('span');
      periodEl.className = 'era-segment-period';
      periodEl.textContent = era.periodText;

      seg.appendChild(nameEl);
      seg.appendChild(periodEl);

      // ヒントON時は各時代の残り問題数をバッジ表示
      if (state.showHints) {
        const remaining = getRemainingCountForEra(era.id);
        const badge = document.createElement('span');
        badge.className = 'era-hint-badge' + (remaining === 0 ? ' done' : '');
        badge.textContent = remaining === 0 ? '✓' : String(remaining);
        badge.title =
          remaining === 0
            ? 'この時代の問題は完了しています'
            : `この時代に残り ${remaining} 問あります`;
        seg.appendChild(badge);
      }

      seg.addEventListener('click', () => {
        expandEra(era.id, true);
      });

      dom.eraBarChart.appendChild(seg);
    });
  }

  /**
   * 指定した時代を拡大表示する
   */
  function expandEra(eraId, animate) {
    if (!eraId) return;
    const changed = state.activeEraId !== eraId;
    state.activeEraId = eraId;

    // 時代バーのアクティブ状態を更新
    const segments = dom.eraBarChart.querySelectorAll('.era-segment');
    segments.forEach((seg) => {
      const isTarget = seg.dataset.eraId === eraId;
      seg.classList.toggle('active', isTarget);
      seg.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    renderZoomArea(animate && changed);
  }

  function renderZoomArea(withPopAnimation) {
    if (!state.activeEraId) {
      dom.zoomSection.classList.remove('has-era');
      dom.zoomSection.style.borderColor = '';
      dom.zoomSection.style.backgroundColor = '';
      dom.zoomEmptyState.classList.remove('hidden');
      dom.zoomContent.classList.add('hidden');
      return;
    }

    const dataset = getCurrentDataset();
    const eraIndex = dataset.eras.findIndex((e) => e.id === state.activeEraId);
    const era = dataset.eras[eraIndex];
    if (!era) return;

    dom.zoomEmptyState.classList.add('hidden');
    dom.zoomContent.classList.remove('hidden');
    dom.zoomSection.classList.add('has-era');
    dom.zoomSection.style.borderColor = era.color;
    dom.zoomSection.style.backgroundColor = era.bgColor;

    if (withPopAnimation) {
      dom.zoomSection.classList.remove('zoom-pop');
      // リフローを強制してアニメーションを再発火
      void dom.zoomSection.offsetWidth;
      dom.zoomSection.classList.add('zoom-pop');
    }

    dom.zoomEraDot.style.backgroundColor = era.color;
    dom.zoomEraName.textContent = `${era.name}${era.name.includes('時代') || state.category === 'world' ? '' : '時代'}`;
    dom.zoomEraPeriod.textContent = era.periodText;
    dom.zoomEraSummary.textContent = era.summary;

    const remainingInEra = getRemainingCountForEra(era.id);
    if (state.showHints) {
      dom.zoomEraRemaining.classList.remove('hidden');
      dom.zoomEraRemaining.textContent =
        remainingInEra > 0 ? `この時代の残り: ${remainingInEra}問` : 'この時代は完了！';
    } else {
      dom.zoomEraRemaining.classList.add('hidden');
    }

    dom.prevEraBtn.disabled = eraIndex <= 0;
    dom.nextEraBtn.disabled = eraIndex >= dataset.eras.length - 1;

    // 拡大年表（スロットと出来事カードを交互に配置）
    const visibleEvents = getVisibleEventsForEra(era.id);
    const container = dom.zoomEventsContainer;
    container.innerHTML = '';

    // ブロック選択中またはドラッグ中ならスロットを強調状態に
    const isInteractiveReady = Boolean(state.selectedEventId || drag.active);
    dom.zoomTimelineWrapper.classList.toggle('slots-ready', isInteractiveReady);

    // 最初のスロット（index 0: 先頭の出来事より前）
    container.appendChild(createDropSlot(era.id, 0, visibleEvents.length === 0 ? 'ここに入れる' : 'これより前'));

    visibleEvents.forEach((ev, idx) => {
      const card = document.createElement('div');
      card.className = 'timeline-event-card';
      card.dataset.eventId = ev.id;
      if (state.solvedEventIds.has(ev.id)) {
        card.classList.add('solved-card');
      }
      if (state.lastPlacedEventId === ev.id) {
        card.classList.add('just-placed');
      }

      const meta = document.createElement('div');
      meta.className = 'timeline-event-meta';

      const yearSpan = document.createElement('span');
      yearSpan.className = 'timeline-event-year';
      yearSpan.textContent = ev.yearText;
      if (!state.solvedEventIds.has(ev.id)) {
        yearSpan.style.backgroundColor = era.color;
      }
      meta.appendChild(yearSpan);

      if (state.solvedEventIds.has(ev.id)) {
        const badge = document.createElement('span');
        badge.className = 'timeline-event-badge';
        badge.textContent = '✓ 正解';
        meta.appendChild(badge);
      }

      const titleEl = document.createElement('div');
      titleEl.className = 'timeline-event-title';
      titleEl.textContent = ev.title;

      const hintLink = document.createElement('div');
      hintLink.className = 'timeline-event-hint-link';
      hintLink.textContent = 'クリックで解説を見る';

      card.appendChild(meta);
      card.appendChild(titleEl);
      card.appendChild(hintLink);

      card.addEventListener('click', () => {
        showFeedback(
          'info',
          `📖 ${ev.title}（${ev.yearText}）`,
          ev.detail
        );
      });

      container.appendChild(card);

      // 次のスロット（出来事と出来事の間、または最後尾）
      const slotLabel = idx === visibleEvents.length - 1 ? 'これより後' : 'この間';
      container.appendChild(createDropSlot(era.id, idx + 1, slotLabel));
    });
  }

  function createDropSlot(eraId, slotIndex, labelText) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'drop-slot';
    slot.dataset.eraId = eraId;
    slot.dataset.slotIndex = String(slotIndex);
    slot.title = 'ここに出来事ブロックをドロップまたはクリックして配置';

    const plus = document.createElement('span');
    plus.className = 'drop-slot-plus';
    plus.textContent = '＋';

    const label = document.createElement('span');
    label.className = 'drop-slot-label';
    label.textContent = labelText;

    slot.appendChild(plus);
    slot.appendChild(label);

    slot.addEventListener('click', () => {
      if (!state.selectedEventId) {
        showFeedback(
          'info',
          '先に下の出来事ブロックを選んでください',
          '下の「出来事ブロック」をドラッグしてここに落とすか、クリックで選択してから「＋」を押してください。'
        );
        return;
      }
      attemptPlacement(state.selectedEventId, eraId, slotIndex, slot);
    });

    return slot;
  }

  function renderEventTray() {
    dom.eventBlocksTray.innerHTML = '';

    // 選択中インジケーターの更新
    if (state.selectedEventId) {
      const selectedEv = getEventById(state.selectedEventId);
      if (selectedEv) {
        dom.selectedIndicator.textContent = `選択中: ${selectedEv.title}`;
        dom.selectedIndicator.classList.remove('hidden');
        dom.clearSelectionBtn.classList.remove('hidden');
      }
    } else {
      dom.selectedIndicator.classList.add('hidden');
      dom.clearSelectionBtn.classList.add('hidden');
    }

    if (state.remainingBlockIds.length === 0) {
      const msg = document.createElement('div');
      msg.className = 'tray-complete-msg';
      msg.textContent = '🎉 すべての出来事ブロックを正しい位置に配置しました！上の時代バーをクリックして完成した年表を復習できます。';
      dom.eventBlocksTray.appendChild(msg);
      return;
    }

    state.remainingBlockIds.forEach((eventId) => {
      const ev = getEventById(eventId);
      if (!ev) return;

      const block = document.createElement('div');
      block.className = 'event-block';
      block.dataset.eventId = ev.id;
      block.setAttribute('role', 'button');
      block.setAttribute('tabindex', '0');

      if (state.selectedEventId === ev.id) {
        block.classList.add('selected');
      }

      const grip = document.createElement('span');
      grip.className = 'event-block-grip';
      grip.setAttribute('aria-hidden', 'true');
      grip.textContent = '⋮⋮';

      const text = document.createElement('span');
      text.className = 'event-block-text';
      text.textContent = ev.title;

      block.appendChild(grip);
      block.appendChild(text);

      // Pointer Events でドラッグ＆クリック両対応
      block.addEventListener('pointerdown', (e) => handleBlockPointerDown(e, ev.id, block));

      // キーボード操作での選択にも対応
      block.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleBlockSelection(ev.id);
        }
      });

      dom.eventBlocksTray.appendChild(block);
    });
  }

  /* ========================================================================
     クリック選択モード
     ======================================================================== */

  function toggleBlockSelection(eventId) {
    if (state.selectedEventId === eventId) {
      state.selectedEventId = null;
    } else {
      state.selectedEventId = eventId;
    }
    renderEventTray();
    dom.zoomTimelineWrapper.classList.toggle(
      'slots-ready',
      Boolean(state.selectedEventId || drag.active)
    );
  }

  /* ========================================================================
     Pointer Events によるドラッグ＆ドロップ + ホバー自動拡大
     ======================================================================== */

  function handleBlockPointerDown(e, eventId, blockEl) {
    // 右クリック等は無視
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    drag.pointerId = e.pointerId;
    drag.eventId = eventId;
    drag.sourceEl = blockEl;
    drag.startX = e.clientX;
    drag.startY = e.clientY;
    drag.lastClientX = e.clientX;
    drag.lastClientY = e.clientY;
    drag.active = false;
    drag.hoveredEraId = null;
    drag.hoveredSlotEl = null;

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: false });
    window.addEventListener('pointerup', handleGlobalPointerUp);
    window.addEventListener('pointercancel', handleGlobalPointerCancel);
  }

  function startActualDrag(e) {
    drag.active = true;
    const ev = getEventById(drag.eventId);
    if (!ev) return;

    document.body.classList.add('is-dragging');
    if (drag.sourceEl) {
      drag.sourceEl.classList.add('dragging-source');
    }

    dom.dragGhost.textContent = ev.title;
    dom.dragGhost.classList.remove('hidden');
    updateGhostPosition(e.clientX, e.clientY);

    dom.zoomTimelineWrapper.classList.add('slots-ready');
    startAutoScrollLoop();
  }

  function updateGhostPosition(clientX, clientY) {
    dom.dragGhost.style.left = `${clientX}px`;
    dom.dragGhost.style.top = `${clientY}px`;
  }

  function handleGlobalPointerMove(e) {
    if (e.pointerId !== drag.pointerId) return;

    drag.lastClientX = e.clientX;
    drag.lastClientY = e.clientY;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const dist = Math.hypot(dx, dy);

    if (!drag.active) {
      if (dist < 6) return;
      startActualDrag(e);
    }

    e.preventDefault();
    updateGhostPosition(e.clientX, e.clientY);
    detectHoverTargets(e.clientX, e.clientY);
  }

  /**
   * ドラッグ中のカーソル位置にある時代バー / ドロップ用スロットを検出
   */
  function detectHoverTargets(clientX, clientY) {
    const elements = document.elementsFromPoint(clientX, clientY);
    const eraEl = elements.find((el) => el.classList && el.classList.contains('era-segment'));
    const slotEl = elements.find((el) => el.classList && el.classList.contains('drop-slot'));

    // 1. 時代バーへのホバー判定（重ねたらその時代を拡大表示！）
    const newEraId = eraEl ? eraEl.dataset.eraId : null;
    if (newEraId !== drag.hoveredEraId) {
      // 以前の drag-over を解除
      dom.eraBarChart.querySelectorAll('.era-segment.drag-over').forEach((el) => {
        el.classList.remove('drag-over');
      });
      if (drag.eraHoverTimer) {
        clearTimeout(drag.eraHoverTimer);
        drag.eraHoverTimer = null;
      }

      drag.hoveredEraId = newEraId;
      if (eraEl && newEraId) {
        eraEl.classList.add('drag-over');
        // 素早く通過しただけのチラつきを防ぐためごく短いディレイ(90ms)で拡大
        drag.pendingEraId = newEraId;
        drag.eraHoverTimer = setTimeout(() => {
          if (drag.active && drag.hoveredEraId === newEraId) {
            expandEra(newEraId, true);
          }
        }, 90);
      }
    }

    // 2. 拡大エリア内のドロップ用スロットへのホバー判定
    if (slotEl !== drag.hoveredSlotEl) {
      if (drag.hoveredSlotEl) {
        drag.hoveredSlotEl.classList.remove('slot-active');
      }
      drag.hoveredSlotEl = slotEl || null;
      if (drag.hoveredSlotEl) {
        drag.hoveredSlotEl.classList.add('slot-active');
      }
    }
  }

  /**
   * ドラッグ中のカーソルが画面上下端や拡大年表の左右端に近いと自動スクロール
   */
  function startAutoScrollLoop() {
    if (drag.autoScrollRaf) return;
    const step = () => {
      if (!drag.active) {
        drag.autoScrollRaf = null;
        return;
      }
      let scrolled = false;

      // ページ全体の縦方向オートスクロール（小さい画面でのドラッグ支援）
      const vEdge = 56;
      if (drag.lastClientY < vEdge) {
        window.scrollBy(0, -10);
        scrolled = true;
      } else if (drag.lastClientY > window.innerHeight - vEdge) {
        window.scrollBy(0, 10);
        scrolled = true;
      }

      // 拡大年表内の横方向オートスクロール
      const wrap = dom.zoomTimelineWrapper;
      if (wrap && !dom.zoomContent.classList.contains('hidden')) {
        const rect = wrap.getBoundingClientRect();
        if (drag.lastClientY >= rect.top && drag.lastClientY <= rect.bottom) {
          const edgeZone = 60;
          if (drag.lastClientX < rect.left + edgeZone) {
            wrap.scrollLeft -= 8;
            scrolled = true;
          } else if (drag.lastClientX > rect.right - edgeZone) {
            wrap.scrollLeft += 8;
            scrolled = true;
          }
        }
      }

      if (scrolled) {
        detectHoverTargets(drag.lastClientX, drag.lastClientY);
      }

      drag.autoScrollRaf = requestAnimationFrame(step);
    };
    drag.autoScrollRaf = requestAnimationFrame(step);
  }

  function handleGlobalPointerUp(e) {
    if (e.pointerId !== drag.pointerId) return;

    const wasDragging = drag.active;
    const eventId = drag.eventId;
    const droppedSlot = drag.hoveredSlotEl;
    const droppedEraId = drag.hoveredEraId;

    cleanupDragState();

    if (!wasDragging) {
      // ほとんど動かさずに離した → クリック選択として扱う
      toggleBlockSelection(eventId);
      return;
    }

    if (droppedSlot) {
      // 拡大年表の「間（スロット）」にドロップされた → 正誤判定！
      const targetEraId = droppedSlot.dataset.eraId;
      const slotIndex = parseInt(droppedSlot.dataset.slotIndex, 10);
      attemptPlacement(eventId, targetEraId, slotIndex, droppedSlot);
    } else if (droppedEraId) {
      // 時代バーの上で離した場合：その時代を拡大し、選択状態にしてそのまま配置しやすくする
      expandEra(droppedEraId, true);
      state.selectedEventId = eventId;
      renderEventTray();
      dom.zoomTimelineWrapper.classList.add('slots-ready');
      const era = getEraById(droppedEraId);
      const ev = getEventById(eventId);
      showFeedback(
        'info',
        `🔍 ${era ? era.name : ''}を拡大しました`,
        `「${ev ? ev.title : ''}」をそのまま下の年表の「＋」へドラッグ、または「＋」をクリックして配置してください。`
      );
    }
  }

  function handleGlobalPointerCancel(e) {
    if (e.pointerId !== drag.pointerId) return;
    cleanupDragState();
  }

  function cleanupDragState() {
    window.removeEventListener('pointermove', handleGlobalPointerMove);
    window.removeEventListener('pointerup', handleGlobalPointerUp);
    window.removeEventListener('pointercancel', handleGlobalPointerCancel);

    if (drag.eraHoverTimer) {
      clearTimeout(drag.eraHoverTimer);
      drag.eraHoverTimer = null;
    }
    if (drag.autoScrollRaf) {
      cancelAnimationFrame(drag.autoScrollRaf);
      drag.autoScrollRaf = null;
    }

    document.body.classList.remove('is-dragging');
    dom.dragGhost.classList.add('hidden');

    if (drag.sourceEl) {
      drag.sourceEl.classList.remove('dragging-source');
    }
    dom.eraBarChart.querySelectorAll('.era-segment.drag-over').forEach((el) => {
      el.classList.remove('drag-over');
    });
    if (drag.hoveredSlotEl) {
      drag.hoveredSlotEl.classList.remove('slot-active');
    }

    drag.pointerId = null;
    drag.eventId = null;
    drag.sourceEl = null;
    drag.active = false;
    drag.hoveredEraId = null;
    drag.hoveredSlotEl = null;

    dom.zoomTimelineWrapper.classList.toggle('slots-ready', Boolean(state.selectedEventId));
  }

  /* ========================================================================
     正誤判定ロジック
     ======================================================================== */

  function attemptPlacement(eventId, targetEraId, slotIndex, slotEl) {
    const targetEvent = getEventById(eventId);
    if (!targetEvent) return;

    const dataset = getCurrentDataset();
    const targetEraIdx = dataset.eras.findIndex((e) => e.id === targetEraId);
    const correctEraIdx = dataset.eras.findIndex((e) => e.id === targetEvent.eraId);

    // 1. 時代が正しいかチェック
    if (targetEvent.eraId !== targetEraId) {
      state.missCount++;
      state.streak = 0;
      state.missedEventIds.add(eventId);
      triggerSlotWrongEffect(slotEl);

      const directionHint =
        correctEraIdx < targetEraIdx
          ? 'もっと前（左側・古い時代）の出来事です。'
          : 'もっと後（右側・新しい時代）の出来事です。';

      showFeedback(
        'error',
        `✕ 時代が違います！「${targetEvent.title}」`,
        `選んだ時代とは別の時代です。ヒント：${directionHint}`
      );
      renderStatusBar();
      return;
    }

    // 2. 時代は正解。拡大表示されている出来事の「間」が正しいかチェック
    const visibleEvents = getVisibleEventsForEra(targetEraId);
    const prevEvent = slotIndex > 0 ? visibleEvents[slotIndex - 1] : null;
    const nextEvent = slotIndex < visibleEvents.length ? visibleEvents[slotIndex] : null;

    const afterPrevOk = !prevEvent || prevEvent.sortYear <= targetEvent.sortYear;
    const beforeNextOk = !nextEvent || targetEvent.sortYear <= nextEvent.sortYear;

    if (afterPrevOk && beforeNextOk) {
      // 正解！
      state.remainingBlockIds = state.remainingBlockIds.filter((id) => id !== eventId);
      state.solvedEventIds.add(eventId);
      state.lastPlacedEventId = eventId;
      state.selectedEventId = null;
      state.correctCount++;
      state.streak++;

      showFeedback(
        'success',
        `⭕ 正解！ ${targetEvent.title}（${targetEvent.yearText}）`,
        targetEvent.detail
      );

      renderStatusBar();
      renderEraBarChart();
      renderZoomArea(false);
      renderEventTray();

      // 正解したカードが画面内に見えるようスクロール調整
      const placedCard = dom.zoomEventsContainer.querySelector(
        `[data-event-id="${eventId}"]`
      );
      if (placedCard && typeof placedCard.scrollIntoView === 'function') {
        placedCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }

      // 全問クリア判定
      if (state.remainingBlockIds.length === 0 && !state.isCompleted) {
        state.isCompleted = true;
        setTimeout(showCompleteModal, 600);
      }
    } else {
      // 時代は合っているが、前後関係（位置）が違う
      state.missCount++;
      state.streak = 0;
      state.missedEventIds.add(eventId);
      triggerSlotWrongEffect(slotEl);

      let positionHint = '';
      if (!afterPrevOk && prevEvent) {
        positionHint = `「${prevEvent.title}（${prevEvent.yearText}）」よりも前（左側）の出来事です。`;
      } else if (!beforeNextOk && nextEvent) {
        positionHint = `「${nextEvent.title}（${nextEvent.yearText}）」よりも後（右側）の出来事です。`;
      }

      showFeedback(
        'error',
        `△ 時代は正解ですが、位置が違います！`,
        `「${targetEvent.title}」はこの時代で合っています。ヒント：${positionHint}`
      );
      renderStatusBar();
    }
  }

  function triggerSlotWrongEffect(slotEl) {
    if (!slotEl) return;
    slotEl.classList.remove('slot-wrong');
    void slotEl.offsetWidth;
    slotEl.classList.add('slot-wrong');
    setTimeout(() => {
      slotEl.classList.remove('slot-wrong');
    }, 420);
  }

  /* ========================================================================
     フィードバック・モーダル表示
     ======================================================================== */

  function showFeedback(type, title, detail) {
    dom.feedbackBanner.className = `feedback-banner ${type}`;
    dom.feedbackIcon.textContent =
      type === 'success' ? '🎉' : type === 'error' ? '💡' : '📘';
    dom.feedbackTitle.textContent = title;
    dom.feedbackDetail.textContent = detail;
    dom.feedbackBanner.classList.remove('hidden');
  }

  function hideFeedback() {
    dom.feedbackBanner.classList.add('hidden');
  }

  function showCompleteModal() {
    const dataset = getCurrentDataset();
    const levelLabel = state.level === 'basic' ? '小・中学生レベル' : '高校レベル';

    let firstTryCorrect = 0;
    state.solvedEventIds.forEach((id) => {
      if (!state.missedEventIds.has(id)) {
        firstTryCorrect++;
      }
    });
    const accuracy =
      state.totalQuestions > 0
        ? Math.round((firstTryCorrect / state.totalQuestions) * 100)
        : 100;

    dom.completeMessage.textContent = `${dataset.label}（${levelLabel}）の全${state.totalQuestions}問を正しい位置に並べることができました！`;
    dom.modalTotal.textContent = `${state.totalQuestions}問`;
    dom.modalAccuracy.textContent = `${accuracy}%`;
    dom.modalMisses.textContent = `${state.missCount}回`;
    dom.completeModal.classList.remove('hidden');
  }

  /* ========================================================================
     イベントリスナーの登録
     ======================================================================== */

  function bindEvents() {
    // 分野切替
    dom.categoryBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.category === btn.dataset.category) return;
        state.category = btn.dataset.category;
        initGame();
      });
    });

    // 難易度切替
    dom.levelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.level === btn.dataset.level) return;
        state.level = btn.dataset.level;
        initGame();
      });
    });

    // 出題数切替
    dom.countBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.questionCount === btn.dataset.count) return;
        state.questionCount = btn.dataset.count;
        initGame();
      });
    });

    // ヒント表示切替
    dom.hintToggleBtn.addEventListener('click', () => {
      state.showHints = !state.showHints;
      renderHeaderControls();
      renderEraBarChart();
      renderZoomArea(false);
    });

    // 棒グラフの幅モード切替
    dom.barScaleBtn.addEventListener('click', () => {
      state.barScaleMode = state.barScaleMode === 'weighted' ? 'equal' : 'weighted';
      renderHeaderControls();
      renderEraBarChart();
    });

    // リセット
    dom.resetBtn.addEventListener('click', () => {
      initGame();
    });

    // 前の時代 / 次の時代ボタン
    dom.prevEraBtn.addEventListener('click', () => {
      const eras = getCurrentDataset().eras;
      const idx = eras.findIndex((e) => e.id === state.activeEraId);
      if (idx > 0) expandEra(eras[idx - 1].id, true);
    });

    dom.nextEraBtn.addEventListener('click', () => {
      const eras = getCurrentDataset().eras;
      const idx = eras.findIndex((e) => e.id === state.activeEraId);
      if (idx >= 0 && idx < eras.length - 1) expandEra(eras[idx + 1].id, true);
    });

    // フィードバックを閉じる
    dom.feedbackCloseBtn.addEventListener('click', hideFeedback);

    // 選択解除
    dom.clearSelectionBtn.addEventListener('click', () => {
      state.selectedEventId = null;
      renderEventTray();
      dom.zoomTimelineWrapper.classList.remove('slots-ready');
    });

    // トレイの並び替え
    dom.shuffleBtn.addEventListener('click', () => {
      state.remainingBlockIds = shuffleArray(state.remainingBlockIds);
      renderEventTray();
    });

    // クリアモーダルのボタン
    dom.modalReviewBtn.addEventListener('click', () => {
      dom.completeModal.classList.add('hidden');
    });

    dom.modalReplayBtn.addEventListener('click', () => {
      initGame();
    });
  }

  // 起動（URLパラメータで分野・難易度を受け取る）
  const launchParams = new URLSearchParams(window.location.search);
  const paramCat = launchParams.get('category');
  if (paramCat === 'japan' || paramCat === 'world') {
    state.category = paramCat;
  }
  const paramLvl = launchParams.get('level');
  if (paramLvl === 'basic' || paramLvl === 'advanced') {
    state.level = paramLvl;
  }

  bindEvents();
  initGame();
})();
