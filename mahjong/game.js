/**
 * 一人称リアル麻雀 PC — メインゲームコントローラ＆UIバインディング
 * - 完全公正な山（crypto乱数シャッフル）
 * - 牌の山シングルクリックでツモ／手牌1クリック選択→同じ牌再クリックで打牌
 * - 4段階思考AI（初心者・大学の友達・10年経験者・プロ）＋動きのある棒人間
 * - ON/OFF可能な写真デフォルメ上半身アニメーション・アシスタント
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  const WIND_CHARS = ["東", "南", "西", "北"];

  // ========================================================================
  // 🔑 パスワード専用アクセスゲート（09210520 認証者のみプレイ可能・端末記憶）
  // ========================================================================
  const FREE_PASS_KEY = "mj_inaba_freepass_v1";
  const DORA_DISPLAY_KEY = "mj_dora_display_v1";
  const RULE_STORAGE_KEY = "mj_rule_config_v1";
  const JANKI_RECORD_KEY = "mj_janki_record_v1";

  function loadJankiRecord() {
    try {
      const raw = localStorage.getItem(JANKI_RECORD_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p.wins === "number" && typeof p.games === "number") return p;
      }
    } catch (_) {}
    return { wins: 0, games: 0 };
  }

  function saveJankiRecord(rec) {
    try { localStorage.setItem(JANKI_RECORD_KEY, JSON.stringify(rec)); } catch (_) {}
  }

  function renderJankiRecordUI() {
    const valEl = el("jankiRecordVal");
    if (!valEl) return;
    const rec = loadJankiRecord();
    valEl.textContent = rec.wins + "勝（対戦 " + rec.games + "回）";
  }

  function isJankiPlayer(pl) {
    return Boolean(pl && pl.aiLevel === "janki");
  }

  const JANKI_DAMA_RON_LINES = [
    "……逃がしませんよ。その牌、ずっと待っていたんです……ロンだ！！",
    "ふふ……気づきませんでしたか？もう、とっくに詰んでいましたよ……ロン！！",
    "甘いですねぇ……その一打、命取りですよ。……ロンだ！！"
  ];
  const JANKI_RON_LINES = [
    "逃がしませんよ……その牌で、終わりです。ロンだ！！",
    "覚悟はいいですか？……その首、いただきますよ。ロン！！"
  ];

  function pickJankiLine(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function awakenJanki(seatIdx, active, durationMs) {
    if (seatIdx <= 0) return;
    if (MJ.setJankiAwaken) {
      MJ.setJankiAwaken(el("sfHolder" + seatIdx), active, durationMs || 0);
    }
  }

  let jankiCutinTimer = null;
  let jankiCutinOnDone = null;
  function dismissJankiCutin(runCallback) {
    const ov = el("jankiCutinOverlay");
    if (jankiCutinTimer) {
      clearTimeout(jankiCutinTimer);
      jankiCutinTimer = null;
    }
    if (ov) ov.classList.remove("is-visible");
    const cb = jankiCutinOnDone;
    jankiCutinOnDone = null;
    if (runCallback && typeof cb === "function") cb();
  }
  function showJankiCutin(kicker, quote, durationMs, onDone) {
    const ov = el("jankiCutinOverlay");
    const shell = document.querySelector(".app-shell");
    if (!ov) {
      if (typeof onDone === "function") onDone();
      return;
    }
    dismissJankiCutin(false);
    jankiCutinOnDone = typeof onDone === "function" ? onDone : null;
    if (el("jankiCutinKicker")) el("jankiCutinKicker").textContent = kicker;
    if (el("jankiCutinQuote")) el("jankiCutinQuote").textContent = "「" + quote + "」";
    ov.classList.add("is-visible");
    if (shell) {
      shell.classList.remove("is-janki-quake");
      void shell.offsetWidth;
      shell.classList.add("is-janki-quake");
      setTimeout(function () { shell.classList.remove("is-janki-quake"); }, 520);
    }
    playSoundSynced("playJankiRoar");
    jankiCutinTimer = setTimeout(function () {
      dismissJankiCutin(true);
    }, durationMs || 2600);
  }
  const FREE_PASS_HASH = "5524a1ee"; // salted FNV-1a

  function hashFreePass(raw) {
    const s = "mj_inaba_fp::" + String(raw || "").trim();
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return ("00000000" + h.toString(16)).slice(-8);
  }

  function verifyFreePass(raw) {
    return hashFreePass(raw) === FREE_PASS_HASH;
  }

  function isFreePassUnlocked() {
    try {
      return localStorage.getItem(FREE_PASS_KEY) === FREE_PASS_HASH;
    } catch (_) {
      return false;
    }
  }

  function setFreePassUnlocked(unlocked) {
    try {
      if (unlocked) localStorage.setItem(FREE_PASS_KEY, FREE_PASS_HASH);
      else localStorage.removeItem(FREE_PASS_KEY);
    } catch (_) {}
  }

  function checkUrlFreePass() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const code = params.get("pass") || params.get("key") || "";
      if (code && verifyFreePass(code)) {
        setFreePassUnlocked(true);
        if (window.history && window.history.replaceState && (location.protocol === "https:" || location.protocol === "http:")) {
          params.delete("pass");
          params.delete("key");
          const q = params.toString();
          window.history.replaceState({}, "", location.pathname + (q ? "?" + q : "") + location.hash);
        }
      }
    } catch (_) {}
  }

  function getStudentBlockReason() {
    return isFreePassUnlocked() ? null : "password_required";
  }

  function syncYakumanSetupUI() {
    const chk = el("setupYakumanMode");
    const sel = el("setupYakumanTarget");
    const box = el("yakumanPracticeBox");
    const desc = el("setupYakumanDesc");
    if (!chk || !sel || !box || !desc) return;
    chk.disabled = false;
    const on = chk.checked;
    sel.disabled = !on;
    box.classList.toggle("is-enabled", on);
    if (!on) {
      desc.textContent = "ONにすると配牌とツモが「いんちき仕様」になり、選んだ役満が非常にそろいやすくなります！役満の形や鳴き可否を楽しく覚えるための練習モードです（※OFFの通常対局は完全公正のままです）。";
    } else if (sel.value === "random") {
      desc.textContent = "🎲 毎局ランダムに9種類の役満（国士無双・大三元・四暗刻・小四喜・大四喜・字一色・緑一色・清老頭・九蓮宝燈）が出題されます！アシスタントの役解説を見ながら覚えられます。";
    } else if (MJ.YAKUMAN_PRESETS && MJ.YAKUMAN_PRESETS[sel.value]) {
      const yp = MJ.YAKUMAN_PRESETS[sel.value];
      desc.textContent = "👑 【" + yp.name + "】" + yp.summary + "（配牌＆ツモで揃いやすくサポートします！）";
    }
  }

  function syncAccessModeUI() {
    const unlocked = isFreePassUnlocked();
    const gate = el("passGateOverlay");
    const startBtn = el("btnStartGame");
    if (gate) {
      gate.classList.toggle("is-open", !unlocked);
    }
    if (startBtn) {
      startBtn.disabled = !unlocked;
      startBtn.textContent = "🀄 対局スタート！";
    }
    syncYakumanSetupUI();
  }

  const state = {
    mpMode: "offline", // "offline" | "host" | "guest"
    allowAssistant: true,
    rules: MJ.getDefaultRules ? MJ.getDefaultRules("general") : { gameType: "tonpu", startPoints: 25000, returnPoints: 30000, redDora: true, ippatsuUra: true, kuitan: true, atozuke: true, kuikae: false, tobi: true, agariYame: true, abortiveDraws: true, doubleRon: true, kiriageMangan: false, pao: true },
    gameType: "tonpu", // "tonpu" | "hanchan" | "ikkyoku"
    doraDisplayMode: "actual", // "actual" | "indicator"
    assistantEnabled: true,
    yakumanPractice: false,
    yakumanChoice: "random",
    yakumanTarget: null,
    yakumanSuit: 0,
    yakumanNeededTypes: [],
    yakumanQueue: [],
    practiceDrawCount: 0,
    matchStarted: false,
    matchOver: false,
    roundWind: 27, // 27=東, 28=南
    roundIndex: 0, // 0..3 (東1〜東4 / 南1〜南4)
    dealerIdx: 0,
    honba: 0,
    riichiSticks: 0,
    wall: [],
    deadWall: [],
    rinshanTiles: [],
    doraIndicators: [],
    uraIndicators: [],
    kanCount: 0,
    kanPlayers: new Set(),
    firstTurnUninterrupted: true,
    turn: 0,
    phase: "idle", // "idle"|"dealing"|"player_draw"|"player_discard"|"remote_draw"|"remote_discard"|"ai_turn"|"call_prompt"|"waiting_calls"|"round_end"
    dealSorted: true,
    dealNewCount: 0,
    rihaiAnimating: false,
    selectedTileId: null,
    riichiSelecting: false,
    latestDiscard: null, // { playerIdx, tileId }
    pendingPlayerCall: null, // { options, tile, fromIdx, otherDecisions }
    pendingCalls: null, // マルチプレイ対応の複数人間同時鳴き管理
    waitingCallNames: [],
    evidenceHighlights: [], // 自画面限定：アシスタントが指す根拠牌フラッシュ一覧
    lastAdvice: null,
    roundToken: 0,
    players: []
  };

  let activeTimers = [];
  let selectCommentTimer = null;

  function clearSelectCommentTimer() {
    if (selectCommentTimer) {
      clearTimeout(selectCommentTimer);
      selectCommentTimer = null;
    }
  }

  function schedule(fn, ms) {
    const token = state.roundToken;
    const id = setTimeout(function () {
      activeTimers = activeTimers.filter(function (x) { return x !== id; });
      if (state.roundToken !== token) return;
      fn();
    }, ms);
    activeTimers.push(id);
    return id;
  }

  function clearAllTimers() {
    clearSelectCommentTimer();
    dismissJankiCutin(false);
    for (let i = 0; i < activeTimers.length; i++) {
      clearTimeout(activeTimers[i]);
    }
    activeTimers = [];
  }

  function el(id) {
    return document.getElementById(id);
  }

  function randBetween(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  // ========================================================================
  // 発声カットイン＆棒人間吹き出し
  // ========================================================================
  let bannerTimer = null;
  function broadcastFx(payload) {
    if (state.mpMode === "host" && MJ.MP && MJ.MP.sendToAllGuests) {
      MJ.MP.sendToAllGuests(Object.assign({ type: "fx" }, payload));
    }
  }

  function showCallBanner(text, ms, fromNet) {
    const b = el("callBanner");
    b.textContent = text;
    b.classList.add("is-show");
    if (bannerTimer) clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () {
      b.classList.remove("is-show");
    }, ms || 950);
    if (!fromNet) broadcastFx({ kind: "banner", text: text, ms: ms || 950 });
  }

  function showOppSpeech(seatIdx, text, ms, fromNet, isRage) {
    if (!fromNet) broadcastFx({ kind: "speech", absSeat: seatIdx, text: text, ms: ms || 1300, isRage: Boolean(isRage) });
    if (seatIdx === 0) return;
    const sp = el("oppSpeech" + seatIdx);
    if (!sp) return;
    const pl = state.players && state.players[seatIdx];
    const janki = isJankiPlayer(pl);
    sp.textContent = text;
    sp.classList.toggle("is-janki-rage", Boolean(janki && isRage));
    sp.classList.remove("is-visible");
    void sp.offsetWidth;
    sp.classList.add("is-visible");
    if (janki && !isRage && !fromNet) {
      playSoundSynced("playJankiVoice");
    }
    if (sp._timer) clearTimeout(sp._timer);
    sp._timer = setTimeout(function () {
      sp.classList.remove("is-visible", "is-janki-rage");
    }, ms || (janki ? 3800 : 1300));
  }

  function setStickPose(seatIdx, pose, ms, fromNet) {
    if (!fromNet) broadcastFx({ kind: "pose", absSeat: seatIdx, pose: pose, ms: ms || 0 });
    if (seatIdx === 0) return;
    MJ.setStickFigurePose(el("sfHolder" + seatIdx), pose, ms);
  }

  function playSoundSynced(method) {
    if (MJ.Sound && typeof MJ.Sound[method] === "function") MJ.Sound[method]();
    broadcastFx({ kind: "sound", sound: method });
  }

  // ========================================================================
  // 対局・局の初期化（完全公正シャッフル）
  // ========================================================================
  const setupChars = [null, null, null, null];
  const lastNonJankiLevel = [null, "veteran", "pro", "friend"];
  const SEAT_POS_MAP = { 1: "right", 2: "top", 3: "left" };

  function createPlayersFromSetup() {
    const levels = [
      null,
      el("setupLevel1").value,
      el("setupLevel2").value,
      el("setupLevel3").value
    ];
    // 👹 AI雀鬼やまちゃんは唯一無二のため、複数席に重複しないよう安全保証
    let jankiSeen = false;
    for (let p = 1; p <= 3; p++) {
      if (levels[p] === "janki") {
        if (jankiSeen) {
          const altLv = lastNonJankiLevel[p] && lastNonJankiLevel[p] !== "janki" ? lastNonJankiLevel[p] : "pro";
          levels[p] = altLv;
          if (el("setupLevel" + p)) el("setupLevel" + p).value = altLv;
          setupChars[p] = null;
        } else {
          jankiSeen = true;
        }
      }
    }
    const usedIds = [];
    for (let p = 1; p <= 3; p++) {
      if (!setupChars[p] || usedIds.indexOf(setupChars[p].id) >= 0) {
        setupChars[p] = MJ.pickRandomOpponent(levels[p], usedIds);
      }
      usedIds.push(setupChars[p].id);
    }

    const names = [
      "あなた",
      (el("setupName1").value || "").trim() || setupChars[1].name,
      (el("setupName2").value || "").trim() || setupChars[2].name,
      (el("setupName3").value || "").trim() || setupChars[3].name
    ];

    const startPts = (state.rules && state.rules.startPoints) || 25000;
    state.players = [0, 1, 2, 3].map(function (idx) {
      return {
        idx,
        name: names[idx],
        isHuman: idx === 0,
        aiLevel: levels[idx],
        charSpec: setupChars[idx],
        score: startPts,
        seatWind: 27 + idx,
        isDealer: idx === 0,
        hand: [],
        melds: [],
        discards: [],
        lastDrawn: null,
        isRiichi: false,
        isDoubleRiichi: false,
        ippatsuEligible: false,
        tempFuriten: false,
        riichiFuriten: false,
        justDrewRinshan: false,
        kuikaeForbiddenTypes: new Set(),
        pao: null,
        safeTypes: new Set()
      };
    });

    // 対戦相手3名のキャラを描画（男女別・各レベル10人ロスターから選出）
    renderOpponentVisualHeaders();
  }

  function renderOpponentVisualHeaders() {
    for (let p = 1; p <= 3; p++) {
      const pl = state.players[p];
      if (!pl) continue;
      const holder = el("sfHolder" + p);
      const lvKey = pl.aiLevel || "friend";
      const spec = pl.charSpec || (MJ.pickRandomOpponent ? MJ.pickRandomOpponent(lvKey, []) : null);
      if (holder && spec) {
        holder.innerHTML = MJ.renderStickFigureSvg(lvKey, SEAT_POS_MAP[p], spec);
        MJ.setStickFigurePose(holder, "sf-idle");
      }
      if (el("oppName" + p)) el("oppName" + p).textContent = pl.name;
      if (el("oppLevel" + p)) {
        el("oppLevel" + p).textContent = pl.isHuman
          ? (pl.isHost ? "👑 ホスト" : "👤 友達")
          : (MJ.AI_LEVELS[lvKey] ? MJ.AI_LEVELS[lvKey].badge : "AI");
      }
    }
  }

  function startNewMatch() {
    if (!isFreePassUnlocked()) {
      syncAccessModeUI();
      return;
    }
    if (MJ.MP && MJ.MP.isMultiplayer && MJ.MP.isMultiplayer()) {
      MJ.MP.leaveRoom();
    }
    clearAllTimers();
    state.mpMode = "offline";
    state.allowAssistant = true;
    state.roundToken++;
    state.rules = readRulesFromSetupUI();
    saveRulesToStorage(state.rules);
    state.gameType = state.rules.gameType || el("setupGameType").value;
    state.yakumanPractice = Boolean(el("setupYakumanMode") && el("setupYakumanMode").checked);
    state.yakumanChoice = el("setupYakumanTarget") ? el("setupYakumanTarget").value : "random";
    state.yakumanQueue = [];
    state.yakumanTarget = null;
    state.yakumanNeededTypes = [];
    syncAssistantPolicy();
    setAssistantEnabled(el("setupAssistantEnabled").checked);
    createPlayersFromSetup();

    state.matchStarted = true;
    state.matchOver = false;
    state.roundWind = 27;
    state.roundIndex = 0;
    state.dealerIdx = 0;
    state.honba = 0;
    state.riichiSticks = 0;

    el("setupModal").classList.remove("is-open");
    el("resultModal").classList.remove("is-open");
    startRound();
  }

  function startMultiplayerHostMatch(lobbyData) {
    clearAllTimers();
    state.mpMode = "host";
    state.allowAssistant = Boolean(lobbyData.allowAssistant);
    state.roundToken++;
    const baseRules = readRulesFromSetupUI();
    state.rules = Object.assign({}, baseRules, lobbyData.rules || {}, { gameType: lobbyData.gameType || baseRules.gameType || "tonpu" });
    state.gameType = state.rules.gameType;
    state.yakumanPractice = false;
    state.yakumanChoice = "random";
    state.yakumanQueue = [];
    state.yakumanTarget = null;
    state.yakumanNeededTypes = [];

    const startPts = state.rules.startPoints || 25000;
    state.players = [0, 1, 2, 3].map(function (idx) {
      const s = lobbyData.seats[idx] || {};
      return {
        idx: idx,
        name: s.name || (idx === 0 ? "ホスト" : "プレイヤー" + idx),
        isHuman: Boolean(s.isHuman),
        isHost: Boolean(s.isHost),
        aiLevel: s.isHuman ? null : (s.aiLevel || lobbyData.aiFillLevel || "friend"),
        charSpec: s.charSpec || (MJ.pickRandomOpponent ? MJ.pickRandomOpponent(s.aiLevel || "friend", []) : null),
        score: startPts,
        seatWind: 27 + idx,
        isDealer: idx === 0,
        hand: [],
        melds: [],
        discards: [],
        lastDrawn: null,
        isRiichi: false,
        isDoubleRiichi: false,
        ippatsuEligible: false,
        tempFuriten: false,
        riichiFuriten: false,
        justDrewRinshan: false,
        kuikaeForbiddenTypes: new Set(),
        pao: null,
        safeTypes: new Set()
      };
    });

    renderOpponentVisualHeaders();
    syncAssistantPolicy();
    if (!state.allowAssistant) {
      setAssistantEnabled(false);
    }

    state.matchStarted = true;
    state.matchOver = false;
    state.roundWind = 27;
    state.roundIndex = 0;
    state.dealerIdx = 0;
    state.honba = 0;
    state.riichiSticks = 0;

    el("setupModal").classList.remove("is-open");
    el("resultModal").classList.remove("is-open");
    startRound();
  }

  // ========================================================================
  // 🎲 いんちき！役満練習モード専用：配牌＆有効山ビルド（※通常モードでは一切呼ばない）
  // ========================================================================
  function pickPracticeYakumanId() {
    if (state.yakumanChoice && state.yakumanChoice !== "random" && MJ.YAKUMAN_PRESETS[state.yakumanChoice]) {
      return state.yakumanChoice;
    }
    if (!state.yakumanQueue || state.yakumanQueue.length === 0) {
      state.yakumanQueue = MJ.shuffleFair(MJ.YAKUMAN_ORDER.slice());
    }
    return state.yakumanQueue.shift();
  }

  function buildYakumanPracticeTemplate(yId) {
    const suit = randBetween(0, 2);
    const b = suit * 9;
    const otherSuit = ((suit + 1) % 3) * 9;
    const thirdSuit = ((suit + 2) % 3) * 9;

    // 各役満「3〜4向聴（種牌7〜8枚＋不要牌5〜6枚）」からスタートし、10巡以上ツモって育てる手応えある難易度
    if (yId === "kokushi") {
      const yao = MJ.shuffleFair([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33]);
      const start = yao.slice(0, 7).concat([2, 4, 11, 14, 21, 24]); // 7種の么九牌＋不要牌6枚
      const needed = [yao[7], yao[8], yao[9], yao[10], yao[11], yao[12], yao[0], yao[1]];
      return { suit: 0, start, needed };
    }
    if (yId === "daisangen") {
      const start = [31, 31, 32, 33, 33, 5, 5, 11, 11, 0, 16, 20, 29]; // 三元5枚＋2対子＋不要4枚
      const needed = [31, 32, 32, 33, 5, 11, 31, 33];
      return { suit: 0, start, needed };
    }
    if (yId === "suuankou") {
      const start = [1, 1, 15, 15, 21, 21, 7, 7, 12, 12, 0, 25, 29]; // 5対子（暗刻0組）＋不要3枚
      const needed = [1, 15, 21, 7, 12, 1, 15, 21];
      return { suit: 0, start, needed };
    }
    if (yId === "shousuushii") {
      const start = [27, 27, 28, 28, 29, 30, 5, 5, 0, 12, 16, 21, 25]; // 風牌6枚＋6萬対子＋不要5枚
      const needed = [27, 28, 29, 29, 30, 5, 29, 30];
      return { suit: 0, start, needed };
    }
    if (yId === "daisuushii") {
      const start = [27, 27, 28, 28, 29, 30, 22, 22, 0, 4, 11, 15, 33]; // 風牌6枚＋5索対子＋不要5枚
      const needed = [27, 28, 29, 29, 30, 30, 27, 28];
      return { suit: 0, start, needed };
    }
    if (yId === "tsuuiisou") {
      const start = [27, 27, 28, 31, 31, 32, 33, 33, 1, 4, 12, 15, 22]; // 字牌8枚＋不要数牌5枚
      const needed = [27, 28, 28, 31, 32, 32, 33, 28];
      return { suit: 0, start, needed };
    }
    if (yId === "ryuuiisou") {
      const start = [19, 20, 21, 23, 23, 25, 32, 32, 0, 4, 11, 15, 27]; // 緑牌8枚＋不要牌5枚
      const needed = [19, 20, 21, 23, 25, 25, 32, 23];
      return { suit: 2, start, needed };
    }
    if (yId === "chinroutou") {
      const start = [0, 0, 8, 9, 9, 17, 18, 18, 3, 5, 12, 21, 28]; // 1・9牌8枚＋不要牌5枚
      const needed = [0, 8, 8, 9, 17, 17, 18, 9];
      return { suit: 0, start, needed };
    }
    // chuuren（九蓮宝燈）
    const start = [b, b, b + 1, b + 3, b + 4, b + 6, b + 8, b + 8, otherSuit + 2, otherSuit + 5, thirdSuit + 3, thirdSuit + 7, 29];
    const needed = [b, b + 2, b + 5, b + 7, b + 8, b + 4, b + 2, b + 5];
    return { suit, start, needed };
  }

  function dealYakumanPracticeRound(deck) {
    const yId = pickPracticeYakumanId();
    const tpl = buildYakumanPracticeTemplate(yId);
    state.yakumanTarget = yId;
    state.yakumanSuit = tpl.suit;
    state.yakumanNeededTypes = tpl.needed.slice();
    state.practiceDrawCount = 0;

    function pullType(pool, type) {
      const idx = pool.findIndex(function (t) { return t.type === type; });
      if (idx >= 0) return pool.splice(idx, 1)[0];
      return null;
    }

    // 1. プレイヤー0の13枚を最優先で山から抽出
    const p0Hand = [];
    for (let i = 0; i < tpl.start.length; i++) {
      const t = pullType(deck, tpl.start[i]);
      if (t) p0Hand.push(t);
    }
    while (p0Hand.length < 13 && deck.length > 0) p0Hand.push(deck.shift());

    // 2. 役満完成に必要な仕上げ牌を「王牌・他家に埋もれないよう」ライブ山用に確保
    const reservedForWall = [];
    for (let i = 0; i < tpl.needed.length; i++) {
      const t = pullType(deck, tpl.needed[i]);
      if (t) reservedForWall.push(t);
    }

    // 3. 残りの山から王牌14枚・他家3名の手牌（各13枚）を配牌
    const deadWall = deck.splice(0, 14);
    const oppHands = [null, deck.splice(0, 13), deck.splice(0, 13), deck.splice(0, 13)];

    // 4. 確保しておいた仕上げ牌をライブ山に戻してシャッフル（ツモ時に段階的に引き寄せ）
    const liveWall = MJ.shuffleFair(deck.concat(reservedForWall));
    return { deadWall, hands: [p0Hand, oppHands[1], oppHands[2], oppHands[3]], liveWall };
  }

  function maybeBoostPracticeDraw(pl) {
    if (!state.yakumanPractice || !state.yakumanTarget || state.wall.length === 0) return;
    state.practiceDrawCount = (state.practiceDrawCount || 0) + 1;
    const dc = state.practiceDrawCount;

    // すでにテンパイしている場合：10巡未満での早期ツモ和了を抑え、10巡目以降に引き寄せる
    const curSh = MJ.calcShanten(MJ.countsFromTiles(pl.hand), pl.melds.length);
    if (curSh === 0) {
      const waits = MJ.getWinningWaits(pl.hand, pl.melds.length);
      if (waits.length > 0) {
        if (dc < 10) {
          // 10巡未満で山先頭がたまたま和了牌なら中盤以降へ回す
          if (waits.indexOf(state.wall[0].type) >= 0 && state.wall.length > 8) {
            const delayTile = state.wall.shift();
            state.wall.splice(Math.min(12, state.wall.length), 0, delayTile);
          }
          return;
        }
        const winChance = dc <= 11 ? 0.45 : dc <= 13 ? 0.72 : 1.0;
        if (Math.random() < winChance) {
          const wIdx = state.wall.findIndex(function (t) { return waits.indexOf(t.type) >= 0; });
          if (wIdx > 0) {
            const picked = state.wall.splice(wIdx, 1)[0];
            state.wall.unshift(picked);
          }
        }
        return;
      }
    }

    // テンパイ前：10巡以上かけてじっくり手を作るペース配分で必要牌を引き寄せ
    const pullChance = dc <= 4 ? 0.46 : dc <= 8 ? 0.56 : dc <= 11 ? 0.78 : 1.0;
    if (state.yakumanNeededTypes && state.yakumanNeededTypes.length > 0 && Math.random() < pullChance) {
      for (let i = 0; i < state.yakumanNeededTypes.length; i++) {
        const wantType = state.yakumanNeededTypes[i];
        const wIdx = state.wall.findIndex(function (t) { return t.type === wantType; });
        if (wIdx >= 0) {
          state.yakumanNeededTypes.splice(i, 1);
          if (wIdx > 0) {
            const picked = state.wall.splice(wIdx, 1)[0];
            state.wall.unshift(picked);
          }
          return;
        }
      }
    }
  }

  function startRound() {
    clearAllTimers();
    state.roundToken++;
    state.selectedTileId = null;
    state.riichiSelecting = false;
    state.latestDiscard = null;
    state.pendingPlayerCall = null;
    state.pendingCalls = null;
    state.waitingCallNames = [];
    clearEvidenceHighlights();
    state.kanCount = 0;
    state.kanPlayers = new Set();
    state.firstTurnUninterrupted = true;

    // 136枚の完全ランダムな山を生成（通常モードは配牌操作一切なし・赤ドラ設定を反映）
    const deck = MJ.shuffleFair(MJ.createDeck(state.rules ? state.rules.redDora : true));
    let deadWall;
    let dealtHands;
    let liveWall;

    if (state.yakumanPractice) {
      const dealt = dealYakumanPracticeRound(deck);
      deadWall = dealt.deadWall;
      dealtHands = dealt.hands;
      liveWall = dealt.liveWall;
    } else {
      state.yakumanTarget = null;
      state.yakumanNeededTypes = [];
      deadWall = deck.splice(0, 14);
      dealtHands = [
        deck.splice(0, 13),
        deck.splice(0, 13),
        deck.splice(0, 13),
        deck.splice(0, 13)
      ];
      liveWall = deck;
    }

    state.deadWall = deadWall;
    state.doraIndicators = [deadWall[0]];
    state.uraIndicators = [deadWall[5]];
    state.rinshanTiles = [deadWall[10], deadWall[11], deadWall[12], deadWall[13]];

    // 配牌前は全員0枚からスタートし、親は 4→4→4→2（14枚・チョンチョン）、子は 4→4→4→1（13枚）で順番に配って確認後に理牌！
    const dealQueues = dealtHands.map(function (h) {
      return state.yakumanPractice ? MJ.shuffleFair(h.slice()) : h.slice();
    });
    // 親の14枚目（チョンチョン2枚目）をライブ山先頭から配牌キューへ追加（残山69枚）
    if (liveWall.length > 0) {
      dealQueues[state.dealerIdx].push(liveWall.shift());
    }

    for (let p = 0; p < 4; p++) {
      const pl = state.players[p];
      pl.seatWind = 27 + ((p - state.dealerIdx + 4) % 4);
      pl.isDealer = p === state.dealerIdx;
      pl.hand = [];
      pl.melds = [];
      pl.discards = [];
      pl.lastDrawn = null;
      pl.isRiichi = false;
      pl.isDoubleRiichi = false;
      pl.ippatsuEligible = false;
      pl.tempFuriten = false;
      pl.riichiFuriten = false;
      pl.justDrewRinshan = false;
      pl.kuikaeForbiddenTypes = new Set();
      if (p > 0 && isJankiPlayer(pl)) {
        awakenJanki(p, false);
        if (state.roundIndex === 0 && state.roundWind === 27 && state.honba === 0) {
          schedule(function () {
            showOppSpeech(p, "ふふ、お手柔らかに頼みますよ。楽しく打ちましょうね。", 4400);
          }, 1900);
        }
      }
      pl.pao = null;
      pl.justMelded = false;
      pl.safeTypes = new Set();
      setStickPose(p, "sf-idle");
    }

    // 親の14枚目を配った残り69枚がライブ山
    state.wall = liveWall;
    state.turn = state.dealerIdx;
    state.phase = "dealing";
    state.dealSorted = false;
    state.dealNewCount = 0;
    state.rihaiAnimating = false;

    function runDealStep(stepIdx) {
      if (stepIdx < 4) {
        for (let p = 0; p < 4; p++) {
          const take = stepIdx < 3 ? 4 : (p === state.dealerIdx ? 2 : 1);
          const chunk = dealQueues[p].splice(0, take);
          state.players[p].hand = state.players[p].hand.concat(chunk);
        }
        state.dealSorted = false;
        state.dealNewCount = stepIdx < 3 ? 4 : (state.dealerIdx === 0 ? 2 : 1);
        state.dealStepIdx = stepIdx;
        state.rihaiAnimating = false;
        playSoundSynced("playDraw");
        renderAll();
        const nextDelay = stepIdx < 2 ? 580 : stepIdx === 2 ? 540 : 640;
        schedule(function () {
          runDealStep(stepIdx + 1);
        }, nextDelay);
        return;
      }

      // すべて配牌完了（親14枚・子13枚） → 左から萬子・筒子・索子・字牌の順に理牌（自動並べ替え）！
      for (let p = 0; p < 4; p++) {
        state.players[p].hand = MJ.sortHand(state.players[p].hand);
      }
      state.dealSorted = true;
      state.dealNewCount = 0;
      state.rihaiAnimating = true;
      playSoundSynced("playSelect");
      renderAll();

      schedule(function () {
        state.rihaiAnimating = false;
        // 親はすでに14枚持っているため、ツモを挟まずそのまま親の第1打へ！
        const dIdx = state.dealerIdx;
        state.turn = dIdx;
        if (dIdx === 0) {
          state.phase = "player_discard";
          state.selectedTileId = null;
          state.riichiSelecting = false;
          renderAll();
        } else if (state.players[dIdx].isHuman) {
          state.phase = "remote_discard";
          setStickPose(dIdx, "sf-thinking");
          renderAll();
        } else {
          state.phase = "ai_turn";
          setStickPose(dIdx, "sf-thinking");
          renderAll();
          const lv = MJ.AI_LEVELS[state.players[dIdx].aiLevel];
          schedule(function () {
            executeAiTurn(dIdx);
          }, randBetween(lv.thinkMs[0], lv.thinkMs[1]));
        }
      }, 560);
    }

    runDealStep(0);
  }

  // ========================================================================
  // ターン進行：ツモ → 打牌 → 鳴き／ロン判定
  // ========================================================================
  function beginDrawPhase(playerIdx) {
    clearSelectCommentTimer();
    clearEvidenceHighlights();
    state.turn = playerIdx;
    state.selectedTileId = null;
    state.riichiSelecting = false;
    state.pendingPlayerCall = null;
    state.pendingCalls = null;
    state.waitingCallNames = [];

    if (state.wall.length === 0) {
      handleExhaustiveDraw();
      return;
    }

    if (playerIdx === 0) {
      // プレイヤーは自動でツモ！
      state.phase = "player_draw";
      renderAll();
      schedule(function () {
        if (state.phase === "player_draw" && state.turn === 0) {
          performDraw(0, false);
        }
      }, 220);
    } else if (state.players[playerIdx].isHuman) {
      // リモート友達プレイヤーの自動ツモ
      state.phase = "remote_draw";
      setStickPose(playerIdx, "sf-thinking");
      renderAll();
      schedule(function () {
        if (state.phase === "remote_draw" && state.turn === playerIdx) {
          performDraw(playerIdx, false);
        }
      }, 220);
    } else {
      state.phase = "ai_turn";
      setStickPose(playerIdx, "sf-thinking");
      renderAll();
      const lv = MJ.AI_LEVELS[state.players[playerIdx].aiLevel];
      schedule(function () {
        performDraw(playerIdx, false);
      }, randBetween(Math.floor(lv.thinkMs[0] * 0.6), Math.floor(lv.thinkMs[1] * 0.65)));
    }
  }

  function performDraw(playerIdx, isRinshan) {
    const pl = state.players[playerIdx];
    if (playerIdx === 0 && !isRinshan && state.yakumanPractice) {
      maybeBoostPracticeDraw(pl);
    }
    const drawn = isRinshan ? state.rinshanTiles.shift() : state.wall.shift();
    if (!drawn) {
      handleExhaustiveDraw();
      return;
    }

    pl.tempFuriten = false;
    pl.justDrewRinshan = Boolean(isRinshan);
    pl.lastDrawn = drawn;
    pl.hand.push(drawn);
    playSoundSynced("playDraw");

    if (playerIdx === 0) {
      state.phase = "player_discard";
      state.selectedTileId = null;
      state.riichiSelecting = false;
      renderAll();
    } else if (pl.isHuman) {
      state.phase = "remote_discard";
      setStickPose(playerIdx, "sf-draw", 420);
      renderAll();
    } else {
      setStickPose(playerIdx, "sf-draw", 420);
      renderAll();
      const lv = MJ.AI_LEVELS[pl.aiLevel];
      schedule(function () {
        setStickPose(playerIdx, "sf-thinking");
        schedule(function () {
          executeAiTurn(playerIdx);
        }, randBetween(lv.thinkMs[0], lv.thinkMs[1]));
      }, 240);
    }
  }

  function executeAiTurn(playerIdx) {
    const pl = state.players[playerIdx];
    const decision = MJ.chooseAiAction(pl, playerIdx, state);

    if (decision.action === "tsumo") {
      setStickPose(playerIdx, "sf-win");
      if (isJankiPlayer(pl)) {
        showOppSpeech(playerIdx, "あらら、引いちゃいましたよ。ツモです！", 3800);
        showCallBanner("ツモ！", 1200);
      } else {
        showOppSpeech(playerIdx, "ツモ！", 2000);
        showCallBanner("ツモ！", 1200);
      }
      playSoundSynced("playWin");
      schedule(function () {
        handleWin(playerIdx, playerIdx, pl.lastDrawn || pl.hand[pl.hand.length - 1], true, decision.result);
      }, 850);
      return;
    }

    if (decision.action === "kyushu") {
      showOppSpeech(playerIdx, "九種九牌！", 1800);
      showCallBanner("九種九牌！", 1100);
      playSoundSynced("playCall");
      schedule(function () {
        handleAbortiveDraw("🌊 途中流局（九種九牌）", pl.name + " が第1ツモで么九牌9種以上を宣言しました。");
      }, 750);
      return;
    }

    if (decision.action === "ankan") {
      performSelfKan(playerIdx, decision.kanOpt);
      return;
    }

    if (decision.action === "riichi") {
      performDiscard(playerIdx, decision.tile, true);
      return;
    }

    performDiscard(playerIdx, decision.tile, false);
  }

  function performSelfKan(playerIdx, kanOpt) {
    const pl = state.players[playerIdx];
    if (state.kanCount >= 4 || state.rinshanTiles.length === 0) return;
    state.firstTurnUninterrupted = false;
    clearAllIppatsu();

    if (kanOpt.kind === "ankan") {
      const removed = [];
      pl.hand = pl.hand.filter(function (t) {
        if (t.type === kanOpt.type && removed.length < 4) {
          removed.push(t);
          return false;
        }
        return true;
      });
      pl.melds.push({ kind: "ankan", baseType: kanOpt.type, tiles: removed, fromIdx: playerIdx });
    } else if (kanOpt.kind === "kakan") {
      const idx = pl.hand.findIndex(function (t) { return t.type === kanOpt.type; });
      if (idx < 0) return;
      const added = pl.hand.splice(idx, 1)[0];
      const meld = pl.melds[kanOpt.meldIdx];
      meld.kind = "kakan";
      meld.tiles.push(added);

      // 槍槓（チャンカン）判定：加槓した牌で他家がロン和了できるかチェック（マルチプレイ複数人間対応）
      const aiChankan = [];
      const humanChankan = {};
      for (let off = 1; off <= 3; off++) {
        const oppIdx = (playerIdx + off) % 4;
        const opp = state.players[oppIdx];
        const testHand = opp.hand.concat([added]);
        if (MJ.calcShanten(MJ.countsFromTiles(testHand), opp.melds.length) === -1) {
          const chankanRes = MJ.evaluateWin({
            handTiles: testHand,
            melds: opp.melds,
            winTile: added,
            isTsumo: false,
            isRiichi: opp.isRiichi,
            isDoubleRiichi: opp.isDoubleRiichi,
            isIppatsu: opp.ippatsuEligible,
            isHaitei: false,
            isRinshan: false,
            isChankan: true,
            seatWind: opp.seatWind,
            roundWind: state.roundWind,
            doraIndicators: state.doraIndicators,
            uraIndicators: state.uraIndicators,
            isDealer: opp.isDealer,
            rules: state.rules
          });
          if (chankanRes) {
            if (opp.isHuman) {
              humanChankan[oppIdx] = { ron: chankanRes, pon: null, kan: null, chi: [] };
            } else {
              aiChankan.push({ playerIdx: oppIdx, step: off, decision: { action: "ron", result: chankanRes } });
            }
          }
        }
      }
      if (Object.keys(humanChankan).length > 0) {
        state.pendingCalls = {
          fromIdx: playerIdx,
          tile: added,
          discardEntry: null,
          isChankan: true,
          chankanKanPlayer: playerIdx,
          aiDecisions: aiChankan,
          humanPending: humanChankan,
          humanChoices: {}
        };
        if (humanChankan[0]) {
          state.phase = "call_prompt";
          state.pendingPlayerCall = { options: humanChankan[0], tile: added, fromIdx: playerIdx, discardEntry: null };
        } else {
          state.phase = "waiting_calls";
          state.pendingPlayerCall = null;
        }
        renderAll();
        return;
      }
      if (aiChankan.length > 0) {
        const w = aiChankan[0];
        setStickPose(w.playerIdx, "sf-win");
        showOppSpeech(w.playerIdx, "ロン（槍槓）！", 2000);
        showCallBanner("槍槓ロン！", 1200);
        playSoundSynced("playWin");
        schedule(function () {
          handleWin(w.playerIdx, playerIdx, added, false, w.decision.result);
        }, 850);
        return;
      }
    }

    finishSelfKanDraw(playerIdx);
  }

  function finishSelfKanDraw(playerIdx) {
    const pl = state.players[playerIdx];
    state.kanCount++;
    if (!state.kanPlayers) state.kanPlayers = new Set();
    state.kanPlayers.add(playerIdx);
    if (state.doraIndicators.length < 5) {
      state.doraIndicators.push(state.deadWall[state.kanCount]);
      state.uraIndicators.push(state.deadWall[5 + state.kanCount]);
    }
    if (state.wall.length > 0) state.wall.pop(); // 王牌14枚維持

    playSoundSynced("playCall");
    showCallBanner("カン！", 850);
    if (playerIdx !== 0) {
      setStickPose(playerIdx, "sf-call", 600);
      showOppSpeech(playerIdx, "カン！", 1200);
    }
    pl.hand = MJ.sortHand(pl.hand);
    renderAll();

    // 途中流局：四槓散了（2名以上による合計4回目のカン）
    if (state.rules && state.rules.abortiveDraws && state.kanCount >= 4 && state.kanPlayers.size >= 2) {
      schedule(function () {
        handleAbortiveDraw("🌊 途中流局（四槓散了）", "2名以上のプレイヤーによる4回目のカンが行われたため流局となります。");
      }, 650);
      return;
    }

    schedule(function () {
      performDraw(playerIdx, true);
    }, 520);
  }

  function clearAllIppatsu() {
    for (let i = 0; i < 4; i++) state.players[i].ippatsuEligible = false;
  }

  function performDiscard(playerIdx, tile, declareRiichi) {
    clearSelectCommentTimer();
    clearEvidenceHighlights();
    const pl = state.players[playerIdx];
    const tileIdx = pl.hand.findIndex(function (t) { return t.id === tile.id; });
    if (tileIdx < 0) return;
    const isTsumogiri = Boolean(pl.lastDrawn && pl.lastDrawn.id === tile.id);
    const wasAfterMeld = Boolean(pl.justMelded);
    pl.justMelded = false;
    pl.kuikaeForbiddenTypes = new Set();
    pl.hand.splice(tileIdx, 1);
    pl.lastDrawn = null;
    pl.justDrewRinshan = false;
    pl.hand = MJ.sortHand(pl.hand);

    let jankiRiichiCutinPending = null;
    if (declareRiichi && !pl.isRiichi && pl.score >= 1000) {
      pl.isRiichi = true;
      pl.isDoubleRiichi = state.firstTurnUninterrupted && pl.discards.length === 0;
      pl.ippatsuEligible = true;
      pl.score -= 1000;
      state.riichiSticks++;
      pl.safeTypes = new Set(pl.discards.map(function (d) { return d.tile.type; }));
      if (isJankiPlayer(pl)) {
        const rLine = "……もう逃げられませんよ。覚悟はいいですか？ リーチだ！！";
        awakenJanki(playerIdx, true, 0);
        setStickPose(playerIdx, "sf-call", 700);
        showOppSpeech(playerIdx, rLine, 4800, false, true);
        jankiRiichiCutinPending = {
          kicker: pl.isDoubleRiichi ? "👹 雀鬼覚醒 — ダブルリーチ！！" : "👹 雀鬼覚醒 — リーチ！！",
          quote: rLine
        };
      } else {
        playSoundSynced("playRiichi");
        showCallBanner(pl.isDoubleRiichi ? "ダブルリーチ！" : "リーチ！", 1050);
        if (playerIdx !== 0) {
          setStickPose(playerIdx, "sf-call", 700);
          showOppSpeech(playerIdx, "リーチ！", 1600);
        }
      }
      // リーチ発生で他家が少し緊張ポーズ（AI雀鬼やまちゃんは余裕の一言）
      for (let o = 1; o <= 3; o++) {
        if (o === playerIdx) continue;
        if (playerIdx === 0 && isJankiPlayer(state.players[o]) && !state.players[o].isRiichi) {
          showOppSpeech(o, "ほう、いい目をしてますね……さて、どうかわそうかな。", 4000);
        } else {
          setStickPose(o, "sf-shock", 650);
        }
      }
    } else {
      // リーチ後の次巡打牌で一発権利消滅
      if (pl.isRiichi && pl.ippatsuEligible) {
        pl.ippatsuEligible = false;
      }
      playSoundSynced("playDiscard");
      if (playerIdx !== 0) {
        setStickPose(playerIdx, "sf-discard", 420);
      }
    }

    const discardEntry = {
      tile,
      isRiichiTile: Boolean(declareRiichi),
      calledAway: false,
      isTsumogiri: isTsumogiri,
      afterMeld: wasAfterMeld
    };
    pl.discards.push(discardEntry);
    state.latestDiscard = { playerIdx, tileId: tile.id };

    // リーチ中の全プレイヤーに対してこの牌を現物（safeTypes）登録＆見逃しフリテン更新
    for (let p = 0; p < 4; p++) {
      const other = state.players[p];
      if (other.isRiichi) {
        other.safeTypes.add(tile.type);
      }
    }

    state.selectedTileId = null;
    state.riichiSelecting = false;
    renderAll();

    // AI雀鬼やまちゃんのリーチ時は鬼カットインをしっかり見せてから次へ進む（クリックでスキップ可）
    if (jankiRiichiCutinPending) {
      const tok = state.roundToken;
      showJankiCutin(jankiRiichiCutinPending.kicker, jankiRiichiCutinPending.quote, 2600, function () {
        if (tok !== state.roundToken || state.phase === "round_end") return;
        evaluateCallsAfterDiscard(playerIdx, tile, discardEntry);
      });
      return;
    }

    // 他家のロン・ポン・カン・チー確認
    evaluateCallsAfterDiscard(playerIdx, tile, discardEntry);
  }

  function evaluateCallsAfterDiscard(fromIdx, tile, discardEntry) {
    const aiDecisions = [];
    const humanPending = {};

    for (let step = 1; step <= 3; step++) {
      const pIdx = (fromIdx + step) % 4;
      const pl = state.players[pIdx];
      const opts = MJ.getCallOptions(pl, pIdx, tile, fromIdx, state);
      const hasAny = Boolean(opts.ron || opts.pon || opts.kan || (opts.chi && opts.chi.length > 0));
      if (!hasAny) continue;

      if (pl.isHuman) {
        humanPending[pIdx] = opts;
      } else {
        const dec = MJ.chooseAiCall(pl, pIdx, opts, tile, state);
        if (dec.action !== "pass") {
          aiDecisions.push({ playerIdx: pIdx, step: step, decision: dec });
        }
      }
    }

    // 1人以上の人間プレイヤーに鳴き／ロン候補がある場合は全員の応答を待機
    const pendingKeys = Object.keys(humanPending);
    if (pendingKeys.length > 0) {
      state.pendingCalls = {
        fromIdx: fromIdx,
        tile: tile,
        discardEntry: discardEntry,
        isChankan: false,
        aiDecisions: aiDecisions,
        humanPending: humanPending,
        humanChoices: {}
      };
      if (humanPending[0]) {
        state.phase = "call_prompt";
        state.pendingPlayerCall = {
          options: humanPending[0],
          tile: tile,
          fromIdx: fromIdx,
          discardEntry: discardEntry
        };
      } else {
        state.phase = "waiting_calls";
        state.pendingPlayerCall = null;
      }
      renderAll();
      return;
    }

    resolveCallDecisions(fromIdx, tile, discardEntry, [], aiDecisions, false, null);
  }

  function resolvePlayerCall(choice) {
    if (state.mpMode === "guest") {
      // ゲストはホストへ選択を送信（手牌・牌配列の代わりにアクション種別＋チーのbaseTypeのみ送信）
      state.pendingPlayerCall = null;
      state.phase = "ai_turn";
      const payload = { type: "action_call", action: choice.action };
      if (choice.action === "chi" && choice.chiOpt) {
        payload.chiBaseType = choice.chiOpt.baseType;
        payload.chiTileIds = choice.chiOpt.tiles.map(function (t) { return t.id; });
      }
      if (MJ.MP) MJ.MP.sendGuestAction(payload);
      renderAll();
      return;
    }
    submitHumanCallChoice(0, choice);
  }

  function submitHumanCallChoice(seatIdx, choice) {
    const pc = state.pendingCalls;
    if (!pc || !pc.humanPending || !pc.humanPending[seatIdx]) return;
    const opts = pc.humanPending[seatIdx];

    // ロンを見逃した場合はフリテン記録
    if (opts.ron && choice.action !== "ron") {
      state.players[seatIdx].tempFuriten = true;
      if (state.players[seatIdx].isRiichi) state.players[seatIdx].riichiFuriten = true;
    }

    if (choice.action !== "pass") {
      pc.humanChoices[seatIdx] = {
        playerIdx: seatIdx,
        step: (seatIdx - pc.fromIdx + 4) % 4,
        decision: choice
      };
    }
    delete pc.humanPending[seatIdx];
    if (seatIdx === 0) state.pendingPlayerCall = null;

    if (Object.keys(pc.humanPending).length === 0) {
      const finished = pc;
      state.pendingCalls = null;
      state.pendingPlayerCall = null;
      const humanDecList = Object.keys(finished.humanChoices).map(function (k) { return finished.humanChoices[k]; });
      resolveCallDecisions(
        finished.fromIdx,
        finished.tile,
        finished.discardEntry,
        humanDecList,
        finished.aiDecisions,
        finished.isChankan,
        finished.chankanKanPlayer
      );
      return;
    }

    if (!pc.humanPending[0]) {
      state.phase = "waiting_calls";
    }
    renderAll();
  }

  function resolveCallDecisions(fromIdx, tile, discardEntry, humanDecList, aiDecisions, isChankan, chankanKanPlayer) {
    const all = (aiDecisions || []).concat(humanDecList || []);

    // 優先順位：1) ロン（ダブロン・トリロンあり／頭ハネのみ） 2) ポン／大明槓 3) チー
    const rons = all.filter(function (x) { return x.decision.action === "ron"; });
    if (rons.length > 0) {
      rons.sort(function (a, b) { return a.step - b.step; });
      if (rons.length >= 2 && state.rules && state.rules.doubleRon !== false) {
        rons.forEach(function (entry) {
          setStickPose(entry.playerIdx, "sf-win");
          showOppSpeech(entry.playerIdx, "ロン！", 2000);
        });
        setStickPose(fromIdx, "sf-shock", 1400);
        showCallBanner(rons.length >= 3 ? "トリロン！！" : "ダブロン！！", 1300);
        playSoundSynced("playWin");
        schedule(function () {
          handleMultiRon(rons, fromIdx, tile);
        }, 900);
        return;
      }
      const winEntry = rons[0];
      const wIdx = winEntry.playerIdx;
      const winnerPl = state.players[wIdx];
      const loserPl = state.players[fromIdx];
      setStickPose(wIdx, "sf-win");
      setStickPose(fromIdx, "sf-shock", 1200);
      let winDelayMs = 850;
      if (isJankiPlayer(winnerPl)) {
        const isDamaRon = !winnerPl.isRiichi;
        if (isDamaRon) {
          // 黙ロンのみ：鬼表情へ覚醒＋恐怖セリフ＋全画面カットイン（終了またはクリック後に和了画面へ）
          const ronLine = pickJankiLine(JANKI_DAMA_RON_LINES);
          const tok = state.roundToken;
          awakenJanki(wIdx, true, 6400);
          showOppSpeech(wIdx, ronLine, 4800, false, true);
          showJankiCutin("👹 闇聴一閃 — ロン！！", ronLine, 2800, function () {
            if (tok !== state.roundToken || state.phase === "round_end") return;
            handleWin(wIdx, fromIdx, tile, false, winEntry.decision.result);
          });
          return;
        } else {
          // リーチ後ロンは通常演出＋穏やかなセリフ
          showOppSpeech(wIdx, "おっと、いただきましたよ。ロンです！", 3800);
          showCallBanner(isChankan ? "槍槓ロン！" : "ロン！", 1200);
          playSoundSynced("playWin");
        }
      } else {
        showOppSpeech(wIdx, isChankan ? "ロン（槍槓）！" : "ロン！", 2000);
        showCallBanner(isChankan ? "槍槓ロン！" : "ロン！", 1200);
        playSoundSynced("playWin");
      }
      if (wIdx === 0 && isJankiPlayer(loserPl)) {
        showOppSpeech(fromIdx, "いやぁ、お見事！一本取られましたなぁ！", 4000);
      }
      schedule(function () {
        handleWin(wIdx, fromIdx, tile, false, winEntry.decision.result);
      }, winDelayMs);
      return;
    }

    if (isChankan) {
      // 槍槓ロンなし → 通常の加槓嶺上ツモへ続行
      finishSelfKanDraw(chankanKanPlayer);
      return;
    }

    // 途中流局①：四家立直（4人全員がリーチ宣言しロンなし）
    if (state.rules && state.rules.abortiveDraws && state.players.every(function (p) { return p.isRiichi; })) {
      schedule(function () {
        handleAbortiveDraw("🌊 途中流局（四家立直）", "4人全員がリーチを宣言したため途中流局となります。");
      }, 450);
      return;
    }

    const ponKans = all.filter(function (x) { return x.decision.action === "pon" || x.decision.action === "kan"; });
    if (ponKans.length > 0) {
      executeOpenMeld(ponKans[0].playerIdx, fromIdx, tile, discardEntry, ponKans[0].decision);
      return;
    }

    const chis = all.filter(function (x) { return x.decision.action === "chi"; });
    if (chis.length > 0) {
      executeOpenMeld(chis[0].playerIdx, fromIdx, tile, discardEntry, chis[0].decision);
      return;
    }

    // 途中流局②：四風連打（第1巡に鳴きなしで4人全員が同じ風牌を捨てた）
    if (state.rules && state.rules.abortiveDraws && state.firstTurnUninterrupted &&
        state.players.every(function (p) { return p.discards.length === 1; })) {
      const firstType = state.players[0].discards[0].tile.type;
      if (firstType >= 27 && firstType <= 30 &&
          state.players.every(function (p) { return p.discards[0].tile.type === firstType; })) {
        schedule(function () {
          handleAbortiveDraw("🌊 途中流局（四風連打）", "第1巡に4人全員が同じ風牌「" + MJ.tileName(firstType) + "」を捨てたため流局となります。");
        }, 450);
        return;
      }
    }

    // 誰も鳴かない → 次のプレイヤーのツモ番へ
    const nextIdx = (fromIdx + 1) % 4;
    schedule(function () {
      beginDrawPhase(nextIdx);
    }, 180);
  }

  function executeOpenMeld(callerIdx, fromIdx, tile, discardEntry, decision) {
    const pl = state.players[callerIdx];
    discardEntry.calledAway = true;
    state.firstTurnUninterrupted = false;
    clearAllIppatsu();
    pl.tempFuriten = false;

    let usedTiles = [];
    let meldKind = decision.action;
    let baseType = tile.type;

    if (decision.action === "pon") {
      usedTiles = decision.tiles;
      meldKind = "pon";
    } else if (decision.action === "kan") {
      usedTiles = decision.tiles;
      meldKind = "daiminkan";
    } else if (decision.action === "chi") {
      usedTiles = decision.chiOpt.tiles;
      meldKind = "chi";
      baseType = decision.chiOpt.baseType;
    }

    const usedIds = new Set(usedTiles.map(function (t) { return t.id; }));
    pl.hand = pl.hand.filter(function (t) { return !usedIds.has(t.id); });
    const meldTiles = MJ.sortHand(usedTiles.concat([tile]));
    pl.melds.push({
      kind: meldKind,
      baseType,
      tiles: meldTiles,
      calledTileId: tile.id,
      fromIdx
    });
    pl.justMelded = true;

    // 責任払い（パオ）の確定チェック：大三元の3つ目／大四喜の4つ目を鳴かせた相手を記録
    if (meldKind === "pon" || meldKind === "daiminkan") {
      if (baseType >= 31 && baseType <= 33) {
        const dragonMelds = pl.melds.filter(function (m) {
          return (m.kind === "pon" || m.kind === "daiminkan" || m.kind === "kakan" || m.kind === "ankan") && m.baseType >= 31 && m.baseType <= 33;
        }).length;
        if (dragonMelds === 3 && !pl.pao) {
          pl.pao = { yaku: "大三元", fromIdx: fromIdx };
        }
      } else if (baseType >= 27 && baseType <= 30) {
        const windMelds = pl.melds.filter(function (m) {
          return (m.kind === "pon" || m.kind === "daiminkan" || m.kind === "kakan" || m.kind === "ankan") && m.baseType >= 27 && m.baseType <= 30;
        }).length;
        if (windMelds === 4 && !pl.pao) {
          pl.pao = { yaku: "大四喜", fromIdx: fromIdx };
        }
      }
    }

    // 喰い替え禁止ルール時：直後の打牌で禁止される牌種をセット（他に切れる牌がある場合）
    if (state.rules && !state.rules.kuikae && (meldKind === "pon" || meldKind === "chi") && MJ.getKuikaeForbiddenTypes) {
      const forb = MJ.getKuikaeForbiddenTypes(meldKind, tile.type, baseType);
      const hasOther = pl.hand.some(function (t) { return !forb.has(t.type); });
      pl.kuikaeForbiddenTypes = hasOther ? forb : new Set();
    } else {
      pl.kuikaeForbiddenTypes = new Set();
    }

    const label = meldKind === "pon" ? "ポン！" : meldKind === "chi" ? "チー！" : "カン！";
    playSoundSynced("playCall");
    showCallBanner(label, 850);
    if (callerIdx !== 0) {
      setStickPose(callerIdx, "sf-call", 650);
      if (isJankiPlayer(caller)) {
        showOppSpeech(callerIdx, "おっと、そいつはいただこうかな。" + label, 3600);
      } else {
        showOppSpeech(callerIdx, label, 1300);
      }
    }

    state.turn = callerIdx;

    if (meldKind === "daiminkan") {
      state.kanCount++;
      if (!state.kanPlayers) state.kanPlayers = new Set();
      state.kanPlayers.add(callerIdx);
      if (state.doraIndicators.length < 5) {
        state.doraIndicators.push(state.deadWall[state.kanCount]);
        state.uraIndicators.push(state.deadWall[5 + state.kanCount]);
      }
      if (state.wall.length > 0) state.wall.pop();
      renderAll();
      if (state.rules && state.rules.abortiveDraws && state.kanCount >= 4 && state.kanPlayers.size >= 2) {
        schedule(function () {
          handleAbortiveDraw("🌊 途中流局（四槓散了）", "2名以上のプレイヤーによる4回目のカンが行われたため流局となります。");
        }, 650);
        return;
      }
      schedule(function () {
        performDraw(callerIdx, true);
      }, 480);
      return;
    }

    // ポン・チー後はそのまま打牌フェーズへ
    if (callerIdx === 0) {
      state.phase = "player_discard";
      state.selectedTileId = null;
      state.riichiSelecting = false;
      renderAll();
    } else if (pl.isHuman) {
      state.phase = "remote_discard";
      renderAll();
    } else {
      state.phase = "ai_turn";
      renderAll();
      const lv = MJ.AI_LEVELS[pl.aiLevel];
      schedule(function () {
        executeAiTurn(callerIdx);
      }, randBetween(lv.thinkMs[0], lv.thinkMs[1]));
    }
  }

  // ========================================================================
  // 和了・流局・終局処理
  // ========================================================================
  function handleWin(winnerIdx, loserIdx, winTile, isTsumo, res) {
    clearAllTimers();
    state.phase = "round_end";

    const winner = state.players[winnerIdx];
    const deltas = [0, 0, 0, 0];
    const riichiBonus = state.riichiSticks * 1000;
    const honbaBonus = state.honba * 300;

    // 責任払い（パオ）判定：大三元・大四喜を確定させた他家への責任払い
    const paoActive =
      state.rules &&
      state.rules.pao !== false &&
      winner.pao &&
      res.isYakuman &&
      res.yaku.some(function (y) { return y.name === winner.pao.yaku; }) &&
      winner.pao.fromIdx !== winnerIdx;
    const paoIdx = paoActive ? winner.pao.fromIdx : -1;

    if (paoActive) {
      if (isTsumo) {
        // パオ成立時のツモ和了：責任払い者が全額負担
        const pay = res.totalPoints + honbaBonus;
        deltas[paoIdx] -= pay;
        deltas[winnerIdx] += pay;
      } else if (loserIdx === paoIdx) {
        const pay = res.totalPoints + honbaBonus;
        deltas[loserIdx] -= pay;
        deltas[winnerIdx] += pay;
      } else {
        // 他家からのロン：放銃者と責任払い者で折半（本場は放銃者負担）
        const half = Math.ceil((res.totalPoints / 2) / 100) * 100;
        const otherHalf = res.totalPoints - half;
        deltas[paoIdx] -= half;
        deltas[loserIdx] -= (otherHalf + honbaBonus);
        deltas[winnerIdx] += (res.totalPoints + honbaBonus);
      }
    } else if (isTsumo) {
      for (let p = 0; p < 4; p++) {
        if (p === winnerIdx) continue;
        const pay = winner.isDealer
          ? res.nonDealerPay + state.honba * 100
          : (state.players[p].isDealer ? res.dealerPay : res.nonDealerPay) + state.honba * 100;
        deltas[p] -= pay;
        deltas[winnerIdx] += pay;
      }
    } else {
      const pay = res.totalPoints + honbaBonus;
      deltas[loserIdx] -= pay;
      deltas[winnerIdx] += pay;
    }
    deltas[winnerIdx] += riichiBonus;

    for (let p = 0; p < 4; p++) state.players[p].score += deltas[p];
    state.riichiSticks = 0;

    const dealerContinues = winnerIdx === state.dealerIdx;
    const nextPlan = computeNextRoundPlan(dealerContinues, false);

    // モーダル表示
    el("resultTitle").textContent = (isTsumo ? "🀄 ツモ和了！" : "🀄 ロン和了！") + " — " + winner.name;
    el("resultSub").textContent =
      formatRoundName() +
      (isTsumo ? " / 自摸和了" : " / 放銃：" + state.players[loserIdx].name) +
      (paoActive ? " / ⚖ 責任払い（パオ：" + state.players[paoIdx].name + "）" : "") +
      (riichiBonus > 0 ? "（供託 +" + riichiBonus + "点）" : "");

    const handRow = el("resultHandRow");
    handRow.innerHTML = "";
    const closedList = isTsumo
      ? winner.hand.filter(function (t) { return t.id !== winTile.id; })
      : winner.hand.slice();
    MJ.sortHand(closedList).forEach(function (t) {
      handRow.appendChild(MJ.createTileEl(t));
    });
    const winEl = MJ.createTileEl(winTile, { className: "result-win-sep" });
    handRow.appendChild(winEl);
    winner.melds.forEach(function (m) {
      const grp = document.createElement("div");
      grp.className = "meld-group";
      grp.style.marginLeft = "10px";
      m.tiles.forEach(function (t) { grp.appendChild(MJ.createTileEl(t)); });
      handRow.appendChild(grp);
    });

    const yakuList = el("resultYakuList");
    yakuList.innerHTML = res.yaku.map(function (y) {
      return `<div class="yaku-row"><span>${escapeHtml(y.name)}</span><span class="yaku-han">${y.han}翻</span></div>`;
    }).join("");

    const limText = res.limitLabel ? res.limitLabel + " " : "";
    const fuHanText = res.isYakuman ? "役満" : (res.han + "翻 " + res.fu + "符");
    const reviewTip = MJ.buildRoundReviewTip ? MJ.buildRoundReviewTip(state, winnerIdx, loserIdx, isTsumo, res) : "";
    el("resultPointsBanner").innerHTML =
      `<div style="font-size:13px;color:#fde68a;font-weight:800;">${limText}${fuHanText}</div>` +
      `<div class="result-points-big">+${deltas[winnerIdx].toLocaleString()} 点</div>` +
      (reviewTip ? `<div class="result-review-tip">📝 振り返り：${escapeHtml(reviewTip)}</div>` : "");

    renderScoreTable(deltas);
    applyNextButtonLabel(nextPlan);
    state._nextPlan = nextPlan;
    renderAll();
    el("resultModal").classList.add("is-open");

    if (state.mpMode === "host" && MJ.MP) {
      MJ.MP.sendToAllGuests({
        type: "round_result",
        payload: {
          kind: "win",
          title: el("resultTitle").textContent,
          sub: el("resultSub").textContent,
          closedTiles: MJ.sortHand(closedList),
          winTile: winTile,
          melds: winner.melds,
          yaku: res.yaku,
          pointsHtml: el("resultPointsBanner").innerHTML,
          scoreRows: buildScoreRowsData(deltas),
          matchOver: Boolean(nextPlan.matchOver)
        }
      });
    }
  }

  function buildScoreRowsData(deltas) {
    return state.players.map(function (p, i) {
      return {
        idx: p.idx,
        wind: WIND_CHARS[p.seatWind - 27],
        name: p.name,
        score: p.score,
        delta: deltas[i],
        isHuman: p.isHuman,
        aiLevel: p.aiLevel
      };
    });
  }

  function handleExhaustiveDraw() {
    clearAllTimers();
    state.phase = "round_end";

    const tenpaiFlags = state.players.map(function (p) {
      return MJ.calcShanten(MJ.countsFromTiles(p.hand), p.melds.length) === 0;
    });
    const tenpaiCount = tenpaiFlags.filter(Boolean).length;
    const deltas = [0, 0, 0, 0];

    // 流し満貫チェック（自分の捨て牌がすべて1・9・字牌かつ他家に1枚も鳴かれていない）
    const nagashiWinners = [];
    for (let p = 0; p < 4; p++) {
      const pl = state.players[p];
      if (pl.discards.length > 0 && pl.discards.every(function (d) { return MJ.isYaochu(d.tile.type) && !d.calledAway; })) {
        nagashiWinners.push(p);
      }
    }

    if (nagashiWinners.length > 0) {
      nagashiWinners.forEach(function (wIdx) {
        const w = state.players[wIdx];
        for (let p = 0; p < 4; p++) {
          if (p === wIdx) continue;
          const pay = w.isDealer || state.players[p].isDealer ? 4000 : 2000;
          deltas[p] -= pay;
          deltas[wIdx] += pay;
        }
      });
      for (let p = 0; p < 4; p++) state.players[p].score += deltas[p];

      const dealerContinues = tenpaiFlags[state.dealerIdx] || nagashiWinners.indexOf(state.dealerIdx) >= 0;
      const nextPlan = computeNextRoundPlan(dealerContinues, true);
      const firstWinner = state.players[nagashiWinners[0]];
      const namesStr = nagashiWinners.map(function (i) { return state.players[i].name; }).join("・");

      MJ.Sound.playWin();
      el("resultTitle").textContent = "🌊 流し満貫達成！！ — " + namesStr;
      el("resultSub").textContent = formatRoundName() + " — 捨て牌がすべて1・9・字牌（鳴かれなし）で流局！";

      const handRow = el("resultHandRow");
      handRow.innerHTML = "";
      firstWinner.discards.forEach(function (d) {
        handRow.appendChild(MJ.createTileEl(d.tile));
      });
      el("resultYakuList").innerHTML = `<div class="yaku-row"><span>流し満貫（特殊役）</span><span class="yaku-han">満貫</span></div>`;
      el("resultPointsBanner").innerHTML =
        `<div style="font-size:13px;color:#fde68a;font-weight:800;">満貫ツモ扱い</div>` +
        `<div class="result-points-big">+${deltas[nagashiWinners[0]].toLocaleString()} 点</div>`;

      renderScoreTable(deltas);
      applyNextButtonLabel(nextPlan);
      state._nextPlan = nextPlan;
      renderAll();
      el("resultModal").classList.add("is-open");
      if (state.mpMode === "host" && MJ.MP) {
        MJ.MP.sendToAllGuests({
          type: "round_result",
          payload: {
            kind: "nagashi",
            title: el("resultTitle").textContent,
            sub: el("resultSub").textContent,
            discardTiles: firstWinner.discards.map(function (d) { return d.tile; }),
            yakuHtml: el("resultYakuList").innerHTML,
            pointsHtml: el("resultPointsBanner").innerHTML,
            scoreRows: buildScoreRowsData(deltas),
            matchOver: Boolean(nextPlan.matchOver)
          }
        });
      }
      return;
    }

    if (tenpaiCount > 0 && tenpaiCount < 4) {
      const gain = Math.round(3000 / tenpaiCount);
      const loss = Math.round(3000 / (4 - tenpaiCount));
      for (let p = 0; p < 4; p++) {
        deltas[p] = tenpaiFlags[p] ? gain : -loss;
        state.players[p].score += deltas[p];
      }
    }

    const dealerContinues = tenpaiFlags[state.dealerIdx];
    const nextPlan = computeNextRoundPlan(dealerContinues, true);

    el("resultTitle").textContent = "🌊 流局（荒牌平局）";
    el("resultSub").textContent = formatRoundName() + " — テンパイ：" + tenpaiCount + "名";
    el("resultHandRow").innerHTML = state.players.map(function (p, i) {
      const tag = tenpaiFlags[i]
        ? `<span style="color:#34d399;font-weight:900;">テンパイ</span>`
        : `<span style="color:#94a3b8;">ノーテン</span>`;
      return `<div style="padding:4px 10px;border-radius:8px;background:rgba(15,23,42,0.75);font-size:12.5px;">${escapeHtml(p.name)}：${tag}</div>`;
    }).join("");
    el("resultYakuList").innerHTML = "";
    el("resultPointsBanner").innerHTML =
      `<div style="font-size:14px;font-weight:800;color:#cbd5e1;">${dealerContinues ? "親テンパイのため連荘（次局 " + (state.honba + 1) + "本場）" : "親流れ（次の親へ移ります）"}</div>` +
      `<div class="result-review-tip">📝 振り返り：${tenpaiFlags[0] ? "流局時にしっかりテンパイをキープできました！" : "終盤はアガリだけでなく「安全牌でオリる」か「形式テンパイを取る」かの判断も大切です。"}</div>`;

    renderScoreTable(deltas);
    applyNextButtonLabel(nextPlan);
    state._nextPlan = nextPlan;
    renderAll();
    el("resultModal").classList.add("is-open");

    if (state.mpMode === "host" && MJ.MP) {
      MJ.MP.sendToAllGuests({
        type: "round_result",
        payload: {
          kind: "draw",
          title: el("resultTitle").textContent,
          sub: el("resultSub").textContent,
          handRowHtml: el("resultHandRow").innerHTML,
          pointsHtml: el("resultPointsBanner").innerHTML,
          scoreRows: buildScoreRowsData(deltas),
          matchOver: Boolean(nextPlan.matchOver)
        }
      });
    }
  }

  function handleMultiRon(rons, loserIdx, winTile) {
    clearAllTimers();
    state.phase = "round_end";

    const deltas = [0, 0, 0, 0];
    const riichiBonus = state.riichiSticks * 1000;
    const honbaBonus = state.honba * 300;
    let dealerContinues = false;

    rons.forEach(function (entry, idx) {
      const wIdx = entry.playerIdx;
      const res = entry.decision.result;
      if (wIdx === state.dealerIdx) dealerContinues = true;
      const pay = res.totalPoints + (idx === 0 ? honbaBonus : 0);
      deltas[loserIdx] -= pay;
      deltas[wIdx] += pay + (idx === 0 ? riichiBonus : 0);
    });

    for (let p = 0; p < 4; p++) state.players[p].score += deltas[p];
    state.riichiSticks = 0;

    const nextPlan = computeNextRoundPlan(dealerContinues, false);
    const label = rons.length >= 3 ? "🀄 トリロン和了！！" : "🀄 ダブロン和了！！";
    const names = rons.map(function (r) { return state.players[r.playerIdx].name; }).join("・");

    el("resultTitle").textContent = label + " — " + names;
    el("resultSub").textContent =
      formatRoundName() + " / 放銃：" + state.players[loserIdx].name +
      (riichiBonus > 0 ? "（供託・本場は頭ハネ優先：" + state.players[rons[0].playerIdx].name + "）" : "");

    const handRow = el("resultHandRow");
    handRow.innerHTML = "";
    const firstW = state.players[rons[0].playerIdx];
    MJ.sortHand(firstW.hand.slice()).forEach(function (t) { handRow.appendChild(MJ.createTileEl(t)); });
    handRow.appendChild(MJ.createTileEl(winTile, { className: "result-win-sep" }));

    el("resultYakuList").innerHTML = rons.map(function (entry) {
      const w = state.players[entry.playerIdx];
      const r = entry.decision.result;
      const yStr = r.yaku.map(function (y) { return y.name; }).join("・");
      return `<div class="yaku-row" style="grid-column:1 / -1;"><span><strong>${escapeHtml(w.name)}</strong>：${escapeHtml(yStr)}</span><span class="yaku-han">+${deltas[entry.playerIdx].toLocaleString()}点</span></div>`;
    }).join("");

    el("resultPointsBanner").innerHTML =
      `<div style="font-size:13px;color:#fde68a;font-weight:800;">${rons.length}人同時ロン成立！</div>` +
      `<div class="result-points-big">放銃 ${deltas[loserIdx].toLocaleString()} 点</div>`;

    renderScoreTable(deltas);
    applyNextButtonLabel(nextPlan);
    state._nextPlan = nextPlan;
    renderAll();
    el("resultModal").classList.add("is-open");

    if (state.mpMode === "host" && MJ.MP) {
      MJ.MP.sendToAllGuests({
        type: "round_result",
        payload: {
          kind: "draw",
          title: el("resultTitle").textContent,
          sub: el("resultSub").textContent,
          handRowHtml: el("resultHandRow").innerHTML,
          pointsHtml: el("resultPointsBanner").innerHTML,
          scoreRows: buildScoreRowsData(deltas),
          matchOver: Boolean(nextPlan.matchOver)
        }
      });
    }
  }

  function handleAbortiveDraw(title, reason) {
    clearAllTimers();
    state.phase = "round_end";
    const deltas = [0, 0, 0, 0];
    const nextPlan = {
      matchOver: state.gameType === "ikkyoku",
      roundWind: state.roundWind,
      roundIndex: state.roundIndex,
      dealerIdx: state.dealerIdx,
      honba: state.honba + 1
    };

    el("resultTitle").textContent = title;
    el("resultSub").textContent = formatRoundName() + " — " + reason;
    el("resultHandRow").innerHTML = `<div style="padding:8px 14px;border-radius:10px;background:rgba(15,23,42,0.8);font-size:13px;color:#bae6fd;font-weight:800;">${escapeHtml(reason)}</div>`;
    el("resultYakuList").innerHTML = "";
    el("resultPointsBanner").innerHTML =
      `<div style="font-size:14px;font-weight:800;color:#fde68a;">途中流局のため親はそのまま連荘（次局 ${state.honba + 1}本場・供託持ち越し）</div>`;

    renderScoreTable(deltas);
    applyNextButtonLabel(nextPlan);
    state._nextPlan = nextPlan;
    renderAll();
    el("resultModal").classList.add("is-open");

    if (state.mpMode === "host" && MJ.MP) {
      MJ.MP.sendToAllGuests({
        type: "round_result",
        payload: {
          kind: "draw",
          title: el("resultTitle").textContent,
          sub: el("resultSub").textContent,
          handRowHtml: el("resultHandRow").innerHTML,
          pointsHtml: el("resultPointsBanner").innerHTML,
          scoreRows: buildScoreRowsData(deltas),
          matchOver: Boolean(nextPlan.matchOver)
        }
      });
    }
  }

  function computeNextRoundPlan(dealerContinues, isDraw) {
    if (state.gameType === "ikkyoku") return { matchOver: true };
    const allowTobi = !state.rules || state.rules.tobi !== false;
    const bust = allowTobi && state.players.some(function (p) { return p.score < 0; });
    if (bust) return { matchOver: true };

    const maxWind = state.gameType === "hanchan" ? 28 : 27;
    const isAllLast = state.roundWind >= maxWind && state.roundIndex >= 3;

    if (dealerContinues) {
      // オーラスの上がりやめ・テンパイやめ（親が単独トップでルールONなら終了）
      const allowAgariYame = !state.rules || state.rules.agariYame !== false;
      if (isAllLast && allowAgariYame) {
        const dealerScore = state.players[state.dealerIdx].score;
        const isSoleTop = state.players.every(function (p, i) { return i === state.dealerIdx || dealerScore > p.score; });
        if (isSoleTop) return { matchOver: true, agariYame: true };
      }
      return {
        matchOver: false,
        roundWind: state.roundWind,
        roundIndex: state.roundIndex,
        dealerIdx: state.dealerIdx,
        honba: state.honba + 1
      };
    }

    const nextRoundIndex = state.roundIndex + 1;
    if (nextRoundIndex >= 4) {
      if (state.roundWind >= maxWind) {
        return { matchOver: true };
      }
      return {
        matchOver: false,
        roundWind: state.roundWind + 1,
        roundIndex: 0,
        dealerIdx: (state.dealerIdx + 1) % 4,
        honba: isDraw ? state.honba + 1 : 0
      };
    }

    return {
      matchOver: false,
      roundWind: state.roundWind,
      roundIndex: nextRoundIndex,
      dealerIdx: (state.dealerIdx + 1) % 4,
      honba: isDraw ? state.honba + 1 : 0
    };
  }

  function applyNextButtonLabel(plan) {
    const btn = el("btnNextRound");
    btn.disabled = false;
    btn.textContent = plan.matchOver ? "🏆 最終順位を見る" : "次の局へ進む →";
  }

  function proceedNextRound() {
    if (state.mpMode === "guest") {
      if (state.matchOver) {
        el("resultModal").classList.remove("is-open");
        if (MJ.MP) MJ.MP.openLobby();
      }
      return;
    }
    const plan = state._nextPlan;
    if (!plan) {
      el("resultModal").classList.remove("is-open");
      return;
    }
    if (plan.matchOver && !state.matchOver) {
      showFinalRanking();
      return;
    }
    if (state.matchOver) {
      el("resultModal").classList.remove("is-open");
      if (state.mpMode === "host" && MJ.MP) {
        MJ.MP.setInGame(false);
        MJ.MP.sendToAllGuests({ type: "match_end_lobby" });
        MJ.MP.openLobby();
        return;
      }
      syncAccessModeUI();
      el("setupModal").classList.add("is-open");
      return;
    }

    state.roundWind = plan.roundWind;
    state.roundIndex = plan.roundIndex;
    state.dealerIdx = plan.dealerIdx;
    state.honba = plan.honba;
    el("resultModal").classList.remove("is-open");
    startRound();
  }

  function showFinalRanking() {
    state.matchOver = true;
    const sorted = state.players.slice().sort(function (a, b) { return b.score - a.score; });
    const myRank = sorted.findIndex(function (p) { return p.idx === 0; }) + 1;
    const medals = ["🥇 1位", "🥈 2位", "🥉 3位", "4位"];

    el("resultTitle").textContent = "🏆 終局 — 最終順位";
    el("resultSub").textContent = "あなたの最終成績：" + myRank + "位（" + state.players[0].score.toLocaleString() + "点）";
    el("resultHandRow").innerHTML = "";
    el("resultYakuList").innerHTML = "";
    // 👹 AI雀鬼やまちゃんとの対局結果を記録＆特別バナー表示
    const jankiInMatch = state.players.filter(function (p) { return isJankiPlayer(p); });
    let jankiResultBanner = "";
    if (jankiInMatch.length > 0 && state.mpMode === "offline") {
      const topJankiScore = Math.max.apply(null, jankiInMatch.map(function (p) { return p.score; }));
      const beatJanki = state.players[0].score > topJankiScore;
      const rec = loadJankiRecord();
      rec.games += 1;
      if (beatJanki) rec.wins += 1;
      saveJankiRecord(rec);
      renderJankiRecordUI();
    if (el("jankiCutinOverlay")) {
      el("jankiCutinOverlay").addEventListener("click", function () {
        dismissJankiCutin(true);
      });
    }
      jankiResultBanner = beatJanki
        ? `<div style="margin-top:6px;padding:6px 10px;border-radius:8px;background:rgba(217,119,6,0.28);border:1px solid #fde047;color:#fef08a;font-size:12.5px;font-weight:900;">🏆 伝説の『AI雀鬼やまちゃん』を撃破！！（通算 ${rec.wins}勝 / ${rec.games}戦）</div>`
        : `<div style="margin-top:6px;padding:6px 10px;border-radius:8px;background:rgba(153,27,27,0.38);border:1px solid #f87171;color:#fecaca;font-size:12px;font-weight:800;">👹 AI雀鬼やまちゃんに一歩及ばず…！（通算 ${rec.wins}勝 / ${rec.games}戦）リベンジに挑戦しよう！</div>`;
    }

    el("resultPointsBanner").innerHTML =
      `<div style="font-size:13px;color:#fde68a;font-weight:800;">対局お疲れさまでした！</div>` +
      `<div class="result-points-big">${medals[myRank - 1]} — ${state.players[0].score.toLocaleString()} 点</div>` +
      jankiResultBanner;

    const retPts = (state.rules && state.rules.returnPoints) || 30000;
    el("resultScoreBody").innerHTML = sorted.map(function (p, rank) {
      const diff = p.score - retPts;
      const cls = diff >= 0 ? "score-delta-pos" : "score-delta-neg";
      const lv = p.isHuman ? (p.isHost ? "ホスト" : "プレイヤー") : MJ.AI_LEVELS[p.aiLevel].badge;
      return (
        `<tr>` +
        `<td><strong>${medals[rank]}</strong> ${escapeHtml(p.name)} <span style="font-size:11px;color:#94a3b8;">(${lv})</span></td>` +
        `<td><strong>${p.score.toLocaleString()}</strong> 点</td>` +
        `<td class="${cls}">${diff >= 0 ? "+" : ""}${diff.toLocaleString()} <small style="opacity:0.7;">(${retPts / 1000}千返)</small></td>` +
        `</tr>`
      );
    }).join("");

    el("btnNextRound").disabled = false;
    el("btnNextRound").textContent = state.mpMode === "host" ? "👥 ルームロビーに戻る" : "⚙ 新しい対局を設定する";
    el("resultModal").classList.add("is-open");

    if (state.mpMode === "host" && MJ.MP) {
      for (let gSeat = 1; gSeat <= 3; gSeat++) {
        const gRank = sorted.findIndex(function (p) { return p.idx === gSeat; }) + 1;
        const gPl = state.players[gSeat];
        MJ.MP.sendToGuest(gSeat, {
          type: "round_result",
          payload: {
            kind: "final",
            title: "🏆 終局 — 最終順位",
            sub: "あなたの最終成績：" + gRank + "位（" + gPl.score.toLocaleString() + "点）",
            pointsHtml:
              `<div style="font-size:13px;color:#fde68a;font-weight:800;">対局お疲れさまでした！</div>` +
              `<div class="result-points-big">${medals[gRank - 1]} — ${gPl.score.toLocaleString()} 点</div>`,
            scoreBodyHtml: el("resultScoreBody").innerHTML,
            matchOver: true
          }
        });
      }
    }
  }

  function renderScoreTable(deltas) {
    el("resultScoreBody").innerHTML = state.players.map(function (p, i) {
      const d = deltas[i];
      const cls = d > 0 ? "score-delta-pos" : d < 0 ? "score-delta-neg" : "";
      const dStr = d > 0 ? "+" + d.toLocaleString() : d < 0 ? d.toLocaleString() : "±0";
      return (
        `<tr>` +
        `<td><strong>${WIND_CHARS[p.seatWind - 27]}</strong> ${escapeHtml(p.name)}</td>` +
        `<td>${p.score.toLocaleString()} 点</td>` +
        `<td class="${cls}">${dStr}</td>` +
        `</tr>`
      );
    }).join("");
  }

  // ========================================================================
  // プレイヤー操作：山クリックツモ／手牌1クリック選択→再クリック打牌
  // ========================================================================
  function onClickDrawWall() {
    // 自動ツモ仕様のため手動クリック不要
  }

  function onClickPlayerTile(tile) {
    if (state.phase !== "player_discard" || state.turn !== 0) return;
    const pl = state.players[0];

    // リーチ中はツモ牌のみ切れる
    if (pl.isRiichi) {
      const allowed = pl.lastDrawn || pl.hand[pl.hand.length - 1];
      if (tile.id !== allowed.id) return;
    }

    // 喰い替え禁止ルール時：鳴き直後の禁止牌は選べない
    if (pl.kuikaeForbiddenTypes && pl.kuikaeForbiddenTypes.has(tile.type) && !(state.rules && state.rules.kuikae)) {
      return;
    }

    // リーチ宣言モード中はテンパイ維持牌のみ選択可
    if (state.riichiSelecting) {
      const validIds = MJ.getRiichiDiscardIds(pl);
      if (validIds.indexOf(tile.id) < 0) return;
    }

    // すでに選択中の同じ牌を再クリック → 打牌確定！
    if (state.selectedTileId === tile.id) {
      clearSelectCommentTimer();
      clearEvidenceHighlights();
      if (state.mpMode === "guest") {
        const declRiichi = state.riichiSelecting;
        state.selectedTileId = null;
        state.riichiSelecting = false;
        state.phase = "ai_turn";
        if (MJ.MP) {
          MJ.MP.sendGuestAction({ type: "action_discard", tileId: tile.id, declareRiichi: declRiichi });
        }
        renderAll();
        return;
      }
      performDiscard(0, tile, state.riichiSelecting);
      return;
    }

    // 1回目のシングルクリック → 選択状態にし、1秒後にアシスタントがその牌を評価して発言！
    state.selectedTileId = tile.id;
    clearEvidenceHighlights();
    MJ.Sound.playSelect();
    renderPlayerHand();

    clearSelectCommentTimer();
    const tokenAtClick = state.roundToken;
    selectCommentTimer = setTimeout(function () {
      selectCommentTimer = null;
      if (state.roundToken !== tokenAtClick) return;
      if (!state.assistantEnabled) return;
      if (state.phase !== "player_discard" || state.turn !== 0) return;
      if (state.selectedTileId !== tile.id) return;
      showSelectedTileComment(tile);
    }, 1000);
  }

  // 自画面限定（他プレイヤーへは一切送信しない）：アシスタントが言及した河・副露の根拠牌をフラッシュ強調
  function clearEvidenceHighlights() {
    state.evidenceHighlights = [];
    document.querySelectorAll(".is-evidence-flash-danger, .is-evidence-flash-safe").forEach(function (node) {
      node.classList.remove("is-evidence-flash-danger", "is-evidence-flash-safe");
    });
  }

  function applyEvidenceHighlights(list) {
    clearEvidenceHighlights();
    if (!Array.isArray(list) || list.length === 0) return;
    state.evidenceHighlights = list.slice();
    list.forEach(function (item) {
      if (!item || typeof item.playerIdx !== "number") return;
      const rootId = (item.zone === "meld" ? "melds" : "river") + item.playerIdx;
      const container = el(rootId);
      if (!container) return;
      const target = container.querySelector('.mj-tile[data-tile-id="' + item.tileId + '"]');
      if (target) {
        target.classList.add(item.mode === "safe" ? "is-evidence-flash-safe" : "is-evidence-flash-danger");
      }
    });
  }

  function showSelectedTileComment(tile) {
    const react = MJ.evaluateSelectedTileForAssistant(state, 0, tile);
    if (!react) return;

    const avatarWrap = el("asstAvatarWrap");
    MJ.AssistantAvatar.setMood(avatarWrap, react.mood);
    el("asstHeadline").textContent = react.headline;
    if (react.planTag) el("asstPlanPill").textContent = react.planTag;
    el("asstMessage").textContent = react.message;
    renderYakuBubble(react.yakuInfo, react.mood === "warn", react.mood === "warn" ? [] : (state.lastAdvice && state.lastAdvice.subYaku ? state.lastAdvice.subYaku : []));

    // 根拠牌がある場合は自分の画面だけフラッシュ強調！
    if (react.evidenceTiles && react.evidenceTiles.length > 0) {
      applyEvidenceHighlights(react.evidenceTiles);
    } else {
      clearEvidenceHighlights();
    }

    const bubble = el("asstSpeechBubble");
    if (bubble) {
      bubble.style.borderColor =
        react.mood === "warn" ? "#ef4444" :
        react.mood === "riichi" ? "#e11d48" :
        react.mood === "push" ? "#10b981" :
        "#2563eb";
      bubble.classList.remove("is-reacting");
      void bubble.offsetWidth;
      bubble.classList.add("is-reacting");
    }
  }

  // ========================================================================
  // 画面レンダリング全体
  // ========================================================================
  function formatRoundName() {
    return WIND_CHARS[state.roundWind - 27] + (state.roundIndex + 1) + "局";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAll() {
    if (!state.players || state.players.length < 4) return;
    updateAssistantAnalysis();
    renderHudAndCompass();
    renderWalls();
    renderOpponentsAndRivers();
    renderPlayerHand();
    renderActionBar();
    renderAssistantPanel();
    if (state.mpMode === "host") {
      broadcastStateToGuests();
    }
  }

  function renderHudAndCompass() {
    const rName = formatRoundName();
    el("hudRoundPill").textContent = rName;
    el("hudHonbaPill").textContent = "本場: " + state.honba + "　供託: " + (state.riichiSticks * 1000) + "点";
    el("hudWallNum").textContent = String(state.wall.length);
    el("compassRound").textContent = rName;
    el("compassHonba").textContent = state.honba + "本場";
    el("compassSticks").textContent = "供託 " + state.riichiSticks;
    el("compassRem").textContent = "残 " + state.wall.length;

    const doraBox = el("hudDoraTiles");
    const doraLabel = el("hudDoraLabel");
    const isIndicator = state.doraDisplayMode === "indicator";
    if (doraLabel) doraLabel.textContent = isIndicator ? "ドラ表示" : "ドラ";
    doraBox.innerHTML = "";
    state.doraIndicators.forEach(function (t) {
      const actualType = MJ.nextDoraType(t.type);
      const showTile = isIndicator ? t : { id: -1, type: actualType, isRed: false };
      const tileEl = MJ.createTileEl(showTile);
      tileEl.title = isIndicator
        ? "ドラ表示牌：" + MJ.tileName(t.type, t.isRed) + "（ドラ：" + MJ.tileName(actualType) + "）※クリックで切替"
        : "ドラ：" + MJ.tileName(actualType) + "（ドラ表示牌：" + MJ.tileName(t.type, t.isRed) + "）※クリックで切替";
      doraBox.appendChild(tileEl);
    });

    const pracPill = el("hudPracticePill");
    if (pracPill) {
      if (state.yakumanPractice && state.yakumanTarget && MJ.YAKUMAN_PRESETS[state.yakumanTarget]) {
        pracPill.style.display = "inline-flex";
        pracPill.textContent = "🎲 役満練習：" + MJ.YAKUMAN_PRESETS[state.yakumanTarget].shortName;
      } else {
        pracPill.style.display = "none";
      }
    }

    for (let p = 0; p < 4; p++) {
      const pl = state.players[p];
      const wCh = WIND_CHARS[pl.seatWind - 27];
      const wt = el("windTag" + p);
      if (wt) {
        wt.textContent = wCh;
        wt.classList.toggle("is-dealer", pl.isDealer);
      }
      const cSc = el("cScore" + p);
      if (cSc) {
        cSc.textContent = wCh + " " + pl.score.toLocaleString() + "点";
        cSc.classList.toggle("is-turn", state.turn === p);
      }
      const led = el("led" + p);
      if (led) led.classList.toggle("is-turn", state.turn === p);
      const rSt = el("rStick" + p);
      if (rSt) rSt.classList.toggle("is-active", pl.isRiichi);

      if (p === 0) {
        const myDispName = state.mpMode !== "offline" && pl.name ? pl.name : "プレイヤー";
        el("playerNameLabel").textContent = myDispName + "（" + wCh + "家）";
        el("playerScore0").textContent = pl.score.toLocaleString();
        const myRank = 1 + state.players.filter(function (x) { return x.score > pl.score; }).length;
        el("playerRankBadge").textContent = myRank + "位";
        el("playerStatusBar").classList.toggle("is-riichi", pl.isRiichi);
      } else {
        el("oppScore" + p).textContent = pl.score.toLocaleString() + "点";
        const seatEl = el("oppSeat" + p);
        const oppActive = state.turn === p && (state.phase === "ai_turn" || state.phase === "remote_draw" || state.phase === "remote_discard");
        seatEl.classList.toggle("is-turn", oppActive);
        seatEl.classList.toggle("is-riichi", pl.isRiichi);
        seatEl.classList.toggle("is-janki", isJankiPlayer(pl));
        if (isJankiPlayer(pl) && pl.isRiichi) {
          awakenJanki(p, true, 0);
        }
      }
    }

    // プレイヤー手前のヒント表示
    const hint = el("turnHintPill");
    hint.classList.remove("is-highlight");
    if (state.phase === "dealing") {
      const cnt = state.players[0] ? state.players[0].hand.length : 0;
      const targetCnt = state.players[0] && state.players[0].isDealer ? 14 : 13;
      hint.textContent = state.dealSorted
        ? "✨ 理牌完了！（左から 萬子 → 筒子 → 索子 → 字牌）"
        : "🀄 配牌中…（" + cnt + " / " + targetCnt + "枚）配られた牌を確認中";
      hint.classList.add("is-highlight");
    } else if (state.phase === "player_draw") {
      hint.textContent = "🀄 自動ツモ中…";
      hint.classList.add("is-highlight");
    } else if (state.phase === "player_discard") {
      if (state.riichiSelecting) {
        hint.textContent = "🔥 リーチ宣言：切る牌をクリック選択 → 同じ牌を再クリックでリーチ！";
        hint.classList.add("is-highlight");
      } else {
        hint.textContent = "🀄 あなたの打牌：シングルクリックで選択 → 同じ牌を再クリックで打牌";
        hint.classList.add("is-highlight");
      }
    } else if (state.phase === "call_prompt") {
      hint.textContent = "⚡ 鳴き／ロンが可能です！ボタンを選んでください";
      hint.classList.add("is-highlight");
    } else if (state.phase === "waiting_calls" || (state.waitingCallNames && state.waitingCallNames.length > 0)) {
      const who = state.pendingCalls && state.pendingCalls.humanPending
        ? Object.keys(state.pendingCalls.humanPending).map(function (k) { return state.players[Number(k)].name; }).join("・")
        : (state.waitingCallNames || []).join("・");
      hint.textContent = "⚡ " + (who || "他家") + " の鳴き／ロン判断を待っています…";
    } else if (state.phase === "ai_turn" || state.phase === "remote_draw" || state.phase === "remote_discard") {
      const curPl = state.players[state.turn];
      hint.textContent = (curPl && curPl.isHuman ? "👤 " : "") + (curPl ? curPl.name : "相手") + " が思考中…";
    } else {
      hint.textContent = "局終了";
    }
  }

  function renderWalls() {
    // 牌山は卓上に表示せず、上部HUDの「残り○枚」で表示
  }

  function renderOpponentsAndRivers() {
    for (let p = 0; p < 4; p++) {
      const pl = state.players[p];

      // 他家の垂直起立手牌は2点透視SVGで一括描画（renderStandingOpponentHands3D）
      if (p > 0) {
        const hEl = el("oppHand" + p);
        if (hEl) hEl.innerHTML = "";
      }

      // 副露
      const mEl = el("melds" + p);
      mEl.innerHTML = "";
      pl.melds.forEach(function (m) {
        const grp = document.createElement("div");
        grp.className = "meld-group";
        m.tiles.forEach(function (t, idx) {
          const faceDown = m.kind === "ankan" && (idx === 0 || idx === 3);
          const rotated = !faceDown && m.calledTileId === t.id && m.kind !== "ankan";
          grp.appendChild(MJ.createTileEl(t, { faceDown, rotated }));
        });
        mEl.appendChild(grp);
      });

      // 捨て牌の河
      const rEl = el("river" + p);
      rEl.innerHTML = "";
      pl.discards.forEach(function (d) {
        const tileEl = MJ.createTileEl(d.tile, { rotated: d.isRiichiTile });
        if (d.calledAway) tileEl.classList.add("is-called-away");
        if (d.isTsumogiri) tileEl.classList.add("is-tsumogiri");
        tileEl.title = MJ.tileName(d.tile.type, d.tile.isRed) + (d.isTsumogiri ? "（ツモ切り）" : "（手出し）");
        if (state.latestDiscard && state.latestDiscard.playerIdx === p && state.latestDiscard.tileId === d.tile.id) {
          tileEl.classList.add("is-latest-discard");
        }
        rEl.appendChild(tileEl);
      });
    }
    if (state.evidenceHighlights && state.evidenceHighlights.length > 0) {
      applyEvidenceHighlights(state.evidenceHighlights);
    }
    renderStandingOpponentHands3D();
  }

  // ---------------- 2点透視（縦線90度垂直）他家3D起立手牌SVGレンダラ ----------------
  function renderStandingOpponentHands3D() {
    const svg = el("oppHands3dSvg");
    const stage = document.querySelector(".parlor-stage");
    const cTL = el("feltCornerTL");
    const cTR = el("feltCornerTR");
    const cBL = el("feltCornerBL");
    const cBR = el("feltCornerBR");
    if (!svg || !stage || !cTL || !cTR || !cBL || !cBR) return;

    const st = stage.getBoundingClientRect();
    if (st.width < 100 || st.height < 100) return;

    const rTL = cTL.getBoundingClientRect();
    const rTR = cTR.getBoundingClientRect();
    const rBL = cBL.getBoundingClientRect();
    const rBR = cBR.getBoundingClientRect();

    const xTL = rTL.left - st.left, yTL = rTL.top - st.top;
    const xTR = rTR.left - st.left, yTR = rTR.top - st.top;
    const xBL = rBL.left - st.left, yBL = rBL.top - st.top;
    const xBR = rBR.left - st.left, yBR = rBR.top - st.top;

    const wT = xTR - xTL;
    const wB = xBR - xBL;
    const yT = (yTL + yTR) * 0.5;
    const yB = (yBL + yBR) * 0.5;
    const cx = (xTL + xTR + xBL + xBR) * 0.25;
    if (wT < 60 || wB < 100 || yB - yT < 60) return;

    const k = Math.max(1.12, wB / wT);
    const H_BASE = Math.max(44, Math.min(68, wB * 0.044));

    // フェルト上の正規化座標 (u:0..1, v:0..1) → 画面座標 (x, y) と奥行きスケール
    function proj(u, v) {
      const denom = k - (k - 1) * v;
      const ty = v / denom;
      const sy = yT + (yB - yT) * ty;
      const halfW = (wT * 0.5) + ((wB - wT) * 0.5) * ty;
      const sx = cx + (2 * u - 1) * halfW;
      const scale = halfW / (wB * 0.5);
      return { x: sx, y: sy, s: scale };
    }
    // 縦線（高さ方向）は常に画面に対して90度垂直（Δx = 0）！
    function lift(pt, hMul) {
      return { x: pt.x, y: pt.y - H_BASE * pt.s * (hMul || 1) };
    }
    function poly(pts, fill, stroke, sw) {
      const pStr = pts.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
      return '<polygon points="' + pStr + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 0.9) + '" stroke-linejoin="round"' : '') + '/>';
    }
    // 任意の透視四角形の4隅を滑らかな二次ベジェ曲線で角丸化（各頂点ごとの半径指定に対応）
    function rpoly(pts, radii, fill, stroke, sw) {
      const n = pts.length;
      let d = "";
      for (let i = 0; i < n; i++) {
        const prev = pts[(i + n - 1) % n];
        const curr = pts[i];
        const next = pts[(i + 1) % n];
        const rWanted = Array.isArray(radii) ? (radii[i] || 0) : (radii || 0);
        const v1x = prev.x - curr.x, v1y = prev.y - curr.y;
        const v2x = next.x - curr.x, v2y = next.y - curr.y;
        const l1 = Math.hypot(v1x, v1y) || 1;
        const l2 = Math.hypot(v2x, v2y) || 1;
        const r = Math.min(rWanted, l1 * 0.42, l2 * 0.42);
        if (r <= 0.15) {
          d += (i === 0 ? "M" : "L") + curr.x.toFixed(1) + "," + curr.y.toFixed(1);
        } else {
          const ax = curr.x + (v1x / l1) * r, ay = curr.y + (v1y / l1) * r;
          const bx = curr.x + (v2x / l2) * r, by = curr.y + (v2y / l2) * r;
          d += (i === 0 ? "M" : "L") + ax.toFixed(1) + "," + ay.toFixed(1) +
               "Q" + curr.x.toFixed(1) + "," + curr.y.toFixed(1) + " " + bx.toFixed(1) + "," + by.toFixed(1);
        }
      }
      d += "Z";
      return '<path d="' + d + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 0.85) + '" stroke-linejoin="round"' : '') + '/>';
    }

    const parts = [];
    parts.push(
      '<defs>' +
        '<linearGradient id="obtGBackV" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#30cf6f"/>' +
          '<stop offset="22%" stop-color="#22ad58"/>' +
          '<stop offset="72%" stop-color="#157f3d"/>' +
          '<stop offset="100%" stop-color="#0d572a"/>' +
        '</linearGradient>' +
        '<linearGradient id="obtGBackSide" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#2cc669"/>' +
          '<stop offset="25%" stop-color="#1ea050"/>' +
          '<stop offset="75%" stop-color="#137539"/>' +
          '<stop offset="100%" stop-color="#0b4c24"/>' +
        '</linearGradient>' +
        '<linearGradient id="obtIvoryTop" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#ffffff"/>' +
          '<stop offset="55%" stop-color="#f8f2e2"/>' +
          '<stop offset="100%" stop-color="#e8dcc2"/>' +
        '</linearGradient>' +
        '<linearGradient id="obtIvorySide" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#f7f0de"/>' +
          '<stop offset="55%" stop-color="#e6dac0"/>' +
          '<stop offset="100%" stop-color="#c9ba99"/>' +
        '</linearGradient>' +
        '<linearGradient id="obtGreenTop" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#2ec96b"/>' +
          '<stop offset="100%" stop-color="#178541"/>' +
        '</linearGradient>' +
      '</defs>'
    );

    // 1. 対面（seat 2：奥の中央、角丸仕上げ・緑背面が卓中央向き・上側に白い厚み・縦線90度垂直）
    const nTop = state.players && state.players[2] ? state.players[2].hand.length : 0;
    if (nTop > 0) {
      const du = 0.0362;
      const gu = 0.0022;
      const totalU = nTop * du + (nTop - 1) * gu;
      const uStart = 0.5 - totalU * 0.5;
      const vBack = 0.016;
      const vFront = 0.056;
      const vSplit = vBack + (vFront - vBack) * 0.68;

      const shTL = proj(uStart - 0.004, vBack + 0.012);
      const shTR = proj(uStart + totalU + 0.004, vBack + 0.012);
      const shBR = proj(uStart + totalU + 0.008, vFront + 0.022);
      const shBL = proj(uStart - 0.008, vFront + 0.022);
      parts.push(rpoly([shTL, shTR, shBR, shBL], 4, "rgba(0,0,0,0.36)"));

      const mid = Math.floor(nTop / 2);
      const order = [];
      for (let i = 0; i < mid; i++) order.push(i);
      for (let i = nTop - 1; i >= mid; i--) order.push(i);

      order.forEach(function (i) {
        const u0 = uStart + i * (du + gu);
        const u1 = u0 + du;
        const pTL = proj(u0, vBack),  pTR = proj(u1, vBack);
        const pML = proj(u0, vSplit), pMR = proj(u1, vSplit);
        const pBL = proj(u0, vFront), pBR = proj(u1, vFront);
        const tTL = lift(pTL, 0.96), tTR = lift(pTR, 0.96);
        const tML = lift(pML, 0.96), tMR = lift(pMR, 0.96);
        const tBL = lift(pBL, 0.96), tBR = lift(pBR, 0.96);

        const rTop = 4.2 * pBL.s;
        const rBack = 5.2 * pBL.s;

        if (i < mid) {
          parts.push(rpoly([tTR, tMR, pMR, pTR], [rTop * 0.7, 0, 0, rTop * 0.7], "url(#obtIvorySide)", "rgba(0,0,0,0.16)", 0.55));
          parts.push(rpoly([tMR, tBR, pBR, pMR], [0, rTop * 0.7, rTop * 0.7, 0], "#116934", "rgba(0,0,0,0.16)", 0.55));
        } else if (i > mid) {
          parts.push(rpoly([tTL, tML, pML, pTL], [rTop * 0.7, 0, 0, rTop * 0.7], "url(#obtIvorySide)", "rgba(0,0,0,0.16)", 0.55));
          parts.push(rpoly([tML, tBL, pBL, pML], [0, rTop * 0.7, rTop * 0.7, 0], "#116934", "rgba(0,0,0,0.16)", 0.55));
        }
        // 緑色の背面（4隅すべて角丸）＋上縁の艶ハイライト
        parts.push(rpoly([tBL, tBR, pBR, pBL], [rBack, rBack, rBack * 0.85, rBack * 0.85], "url(#obtGBackV)", "rgba(8,52,25,0.68)", 0.85));
        // 上側の白い厚み（天面：白＋緑背面縁を一体角丸化）
        parts.push(rpoly([tTL, tTR, tMR, tML], [rTop, rTop, 0, 0], "url(#obtIvoryTop)"));
        parts.push(rpoly([tML, tMR, tBR, tBL], [0, 0, rTop, rTop], "url(#obtGreenTop)"));
        parts.push(rpoly([tTL, tTR, tBR, tBL], rTop, "none", "rgba(255,255,255,0.52)", 0.75));
      });
    }

    // 2. 上家（seat 3：左席、角丸仕上げ・ハの字配置・縦線90度垂直）
    const nLeft = state.players && state.players[3] ? state.players[3].hand.length : 0;
    if (nLeft > 0) {
      const dv = 0.0435;
      const gv = 0.0026;
      const totalV = nLeft * dv + (nLeft - 1) * gv;
      const vStart = 0.46 - totalV * 0.5;
      const uOuter = 0.036;
      const uInner = 0.068;
      const uSplit = uOuter + (uInner - uOuter) * 0.66;

      const shTL = proj(uOuter + 0.006, vStart);
      const shTR = proj(uInner + 0.018, vStart);
      const shBR = proj(uInner + 0.022, vStart + totalV + 0.014);
      const shBL = proj(uOuter + 0.006, vStart + totalV + 0.014);
      parts.push(rpoly([shTL, shTR, shBR, shBL], 5, "rgba(0,0,0,0.38)"));

      for (let i = 0; i < nLeft; i++) {
        const v0 = vStart + i * (dv + gv);
        const v1 = v0 + dv;
        const pTL = proj(uOuter, v0), pTM = proj(uSplit, v0), pTR = proj(uInner, v0);
        const pBL = proj(uOuter, v1), pBM = proj(uSplit, v1), pBR = proj(uInner, v1);
        const tTL = lift(pTL), tTM = lift(pTM), tTR = lift(pTR);
        const tBL = lift(pBL), tBM = lift(pBM), tBR = lift(pBR);

        const rTop = 4.6 * pBR.s;
        const rVert = 5.4 * pBR.s;

        // 卓中央向きの緑背面（4隅角丸・縦辺は90度垂直）
        parts.push(rpoly([tTR, tBR, pBR, pTR], [rVert, rVert, rVert * 0.85, rVert * 0.85], "url(#obtGBackSide)", "rgba(8,52,25,0.68)", 0.85));
        // 手前側の側面（外側白＋内側緑を一体角丸化・縦辺は90度垂直）
        parts.push(rpoly([tBL, tBM, pBM, pBL], [rVert * 0.9, 0, 0, rVert * 0.85], "url(#obtIvorySide)"));
        parts.push(rpoly([tBM, tBR, pBR, pBM], [0, rVert * 0.9, rVert * 0.85, 0], "#13753a"));
        parts.push(rpoly([tBL, tBR, pBR, pBL], [rVert * 0.9, rVert * 0.9, rVert * 0.85, rVert * 0.85], "none", "rgba(95,84,65,0.52)", 0.75));
        // 上側の白い厚み（天面：左側白＋右側緑背面縁を一体角丸化）
        parts.push(rpoly([tTL, tTM, tBM, tBL], [rTop, 0, 0, rTop], "url(#obtIvoryTop)"));
        parts.push(rpoly([tTM, tTR, tBR, tBM], [0, rTop, rTop, 0], "url(#obtGreenTop)"));
        parts.push(rpoly([tTL, tTR, tBR, tBL], rTop, "none", "rgba(255,255,255,0.55)", 0.75));
      }
    }

    // 3. 下家（seat 1：右席、角丸仕上げ・ハの字配置・縦線90度垂直）
    const nRight = state.players && state.players[1] ? state.players[1].hand.length : 0;
    if (nRight > 0) {
      const dv = 0.0435;
      const gv = 0.0026;
      const totalV = nRight * dv + (nRight - 1) * gv;
      const vStart = 0.46 - totalV * 0.5;
      const uInner = 0.932;
      const uOuter = 0.964;
      const uSplit = uInner + (uOuter - uInner) * 0.34;

      const shTL = proj(uInner - 0.018, vStart);
      const shTR = proj(uOuter - 0.006, vStart);
      const shBR = proj(uOuter - 0.006, vStart + totalV + 0.014);
      const shBL = proj(uInner - 0.022, vStart + totalV + 0.014);
      parts.push(rpoly([shTL, shTR, shBR, shBL], 5, "rgba(0,0,0,0.38)"));

      for (let i = 0; i < nRight; i++) {
        const v0 = vStart + i * (dv + gv);
        const v1 = v0 + dv;
        const pTL = proj(uInner, v0), pTM = proj(uSplit, v0), pTR = proj(uOuter, v0);
        const pBL = proj(uInner, v1), pBM = proj(uSplit, v1), pBR = proj(uOuter, v1);
        const tTL = lift(pTL), tTM = lift(pTM), tTR = lift(pTR);
        const tBL = lift(pBL), tBM = lift(pBM), tBR = lift(pBR);

        const rTop = 4.6 * pBL.s;
        const rVert = 5.4 * pBL.s;

        // 卓中央向きの緑背面（4隅角丸・縦辺は90度垂直）
        parts.push(rpoly([tTL, tBL, pBL, pTL], [rVert, rVert, rVert * 0.85, rVert * 0.85], "url(#obtGBackSide)", "rgba(8,52,25,0.68)", 0.85));
        // 手前側の側面（内側緑＋外側白を一体角丸化・縦辺は90度垂直）
        parts.push(rpoly([tBL, tBM, pBM, pBL], [rVert * 0.9, 0, 0, rVert * 0.85], "#13753a"));
        parts.push(rpoly([tBM, tBR, pBR, pBM], [0, rVert * 0.9, rVert * 0.85, 0], "url(#obtIvorySide)"));
        parts.push(rpoly([tBL, tBR, pBR, pBL], [rVert * 0.9, rVert * 0.9, rVert * 0.85, rVert * 0.85], "none", "rgba(95,84,65,0.52)", 0.75));
        // 上側の白い厚み（天面：左側緑背面縁＋右側白を一体角丸化）
        parts.push(rpoly([tTL, tTM, tBM, tBL], [rTop, 0, 0, rTop], "url(#obtGreenTop)"));
        parts.push(rpoly([tTM, tTR, tBR, tBM], [0, rTop, rTop, 0], "url(#obtIvoryTop)"));
        parts.push(rpoly([tTL, tTR, tBR, tBL], rTop, "none", "rgba(255,255,255,0.55)", 0.75));
      }
    }

    svg.setAttribute("viewBox", "0 0 " + st.width.toFixed(1) + " " + st.height.toFixed(1));
    svg.innerHTML = parts.join("");
  }

  window.addEventListener("resize", function () {
    requestAnimationFrame(renderStandingOpponentHands3D);
  });
  window.addEventListener("orientationchange", function () {
    setTimeout(renderStandingOpponentHands3D, 180);
  });

  function renderPlayerHand() {
    const pl = state.players[0];
    const box = el("playerHandTiles");
    box.innerHTML = "";

    const drawnId = pl.lastDrawn ? pl.lastDrawn.id : null;
    const ordered = state.phase === "dealing" && !state.dealSorted
      ? pl.hand.slice()
      : drawnId !== null
        ? MJ.sortHand(pl.hand.filter(function (t) { return t.id !== drawnId; })).concat([pl.lastDrawn])
        : MJ.sortHand(pl.hand);

    const riichiCands = state.riichiSelecting ? new Set(MJ.getRiichiDiscardIds(pl)) : null;
    const recId =
      state.assistantEnabled &&
      state.phase === "player_discard" &&
      state.lastAdvice &&
      state.lastAdvice.recommendedTile
        ? state.lastAdvice.recommendedTile.id
        : null;

    const dealStartIdx = state.phase === "dealing" && !state.dealSorted
      ? Math.max(0, ordered.length - (state.dealNewCount || 0))
      : ordered.length;

    ordered.forEach(function (tile, idx) {
      const tileEl = MJ.createTileEl(tile, { button: true });
      if (state.phase === "dealing" && !state.dealSorted && idx >= dealStartIdx) {
        tileEl.classList.add("is-deal-new");
        tileEl.style.animationDelay = ((idx - dealStartIdx) * 45) + "ms";
      } else if (state.rihaiAnimating) {
        tileEl.classList.add("is-rihai-sort");
        tileEl.style.animationDelay = (idx * 20) + "ms";
      }
      if (drawnId !== null && tile.id === drawnId) {
        tileEl.classList.add("is-just-drawn");
      }
      if (state.selectedTileId === tile.id) {
        tileEl.classList.add("is-selected");
      }
      if (recId !== null && tile.id === recId && !state.riichiSelecting) {
        tileEl.classList.add("is-recommended");
      }

      if (state.phase === "player_discard" && state.turn === 0) {
        if (pl.isRiichi && drawnId !== null && tile.id !== drawnId) {
          tileEl.classList.add("is-disabled");
        } else if (pl.kuikaeForbiddenTypes && pl.kuikaeForbiddenTypes.has(tile.type) && !(state.rules && state.rules.kuikae)) {
          tileEl.classList.add("is-disabled");
          tileEl.title = MJ.tileName(tile.type, tile.isRed) + "（喰い替え禁止）";
        } else if (riichiCands) {
          if (riichiCands.has(tile.id)) tileEl.classList.add("is-riichi-cand");
          else tileEl.classList.add("is-disabled");
        }
      }

      tileEl.addEventListener("click", function () {
        onClickPlayerTile(tile);
      });
      box.appendChild(tileEl);
    });
  }

  function renderActionBar() {
    const bar = el("actionBar");
    const chiPicker = el("chiPicker");
    chiPicker.classList.remove("is-visible");
    chiPicker.innerHTML = "";

    // chiPicker以外の既存ボタンを削除
    Array.from(bar.children).forEach(function (ch) {
      if (ch.id !== "chiPicker") ch.remove();
    });

    const pl = state.players[0];

    // 1. 自分の打牌フェーズ（ツモ和了・リーチ・暗槓/加槓）
    if (state.phase === "player_discard" && state.turn === 0) {
      // ツモ和了チェック
      if (MJ.calcShanten(MJ.countsFromTiles(pl.hand), pl.melds.length) === -1) {
        const winTile = pl.lastDrawn || pl.hand[pl.hand.length - 1];
        const res = MJ.evaluateWin({
          handTiles: pl.hand,
          melds: pl.melds,
          winTile,
          isTsumo: true,
          isRiichi: pl.isRiichi,
          isDoubleRiichi: pl.isDoubleRiichi,
          isIppatsu: pl.ippatsuEligible,
          isHaitei: state.wall.length === 0,
          isRinshan: pl.justDrewRinshan,
          isTenhou: state.firstTurnUninterrupted && pl.isDealer && pl.discards.length === 0,
          isChiihou: state.firstTurnUninterrupted && !pl.isDealer && pl.discards.length === 0,
          seatWind: pl.seatWind,
          roundWind: state.roundWind,
          doraIndicators: state.doraIndicators,
          uraIndicators: state.uraIndicators,
          isDealer: pl.isDealer,
          rules: state.rules
        });
        if (res) {
          addActionBtn("🀄 ツモ和了！", "act-win", function () {
            if (state.mpMode === "guest") {
              state.phase = "ai_turn";
              if (MJ.MP) MJ.MP.sendGuestAction({ type: "action_tsumo" });
              renderAll();
              return;
            }
            showCallBanner("ツモ！", 1100);
            playSoundSynced("playWin");
            schedule(function () {
              handleWin(0, 0, winTile, true, res);
            }, 650);
          });
        }
      }

      // リーチボタン
      const riichiIds = MJ.getRiichiDiscardIds(pl);
      if (riichiIds.length > 0 && state.wall.length >= 4) {
        if (state.riichiSelecting) {
          addActionBtn("リーチ取消", "act-pass", function () {
            state.riichiSelecting = false;
            state.selectedTileId = null;
            renderAll();
          });
        } else {
          addActionBtn("🔥 リーチ", "act-riichi", function () {
            state.riichiSelecting = true;
            state.selectedTileId = null;
            renderAll();
          });
        }
      }

      // 九種九牌（途中流局あり＆第1ツモ時14枚で么九牌9種以上）
      if (state.rules && state.rules.abortiveDraws && state.firstTurnUninterrupted && pl.discards.length === 0 &&
          MJ.canDeclareKyushuKyuhai && MJ.canDeclareKyushuKyuhai(pl.hand) && !state.riichiSelecting) {
        addActionBtn("🌊 九種九牌（流局）", "act-pass", function () {
          if (state.mpMode === "guest") {
            state.phase = "ai_turn";
            if (MJ.MP) MJ.MP.sendGuestAction({ type: "action_kyushu" });
            renderAll();
            return;
          }
          showCallBanner("九種九牌！", 1100);
          playSoundSynced("playCall");
          schedule(function () {
            handleAbortiveDraw("🌊 途中流局（九種九牌）", pl.name + " が第1ツモで么九牌9種以上を宣言しました。");
          }, 650);
        });
      }

      // 暗槓・加槓ボタン
      const selfKans = MJ.getSelfKanOptions(pl);
      if (selfKans.length > 0 && state.kanCount < 4 && state.wall.length >= 1 && !state.riichiSelecting) {
        addActionBtn("カン（" + MJ.tileName(selfKans[0].type) + "）", "act-call", function () {
          if (state.mpMode === "guest") {
            state.phase = "ai_turn";
            if (MJ.MP) {
              MJ.MP.sendGuestAction({
                type: "action_self_kan",
                kind: selfKans[0].kind,
                tileType: selfKans[0].type,
                meldIdx: selfKans[0].meldIdx
              });
            }
            renderAll();
            return;
          }
          performSelfKan(0, selfKans[0]);
        });
      }
      return;
    }

    // 2. 他家打牌に対する鳴き・ロン応答
    if (state.phase === "call_prompt" && state.pendingPlayerCall) {
      const opts = state.pendingPlayerCall.options;
      if (opts.ron) {
        addActionBtn("🀄 ロン！", "act-win", function () {
          resolvePlayerCall({ action: "ron", result: opts.ron });
        });
      }
      if (opts.pon) {
        addActionBtn("ポン", "act-call", function () {
          resolvePlayerCall({ action: "pon", tiles: opts.pon });
        });
      }
      if (opts.kan) {
        addActionBtn("カン", "act-call", function () {
          resolvePlayerCall({ action: "kan", tiles: opts.kan });
        });
      }
      if (opts.chi && opts.chi.length > 0) {
        addActionBtn("チー", "act-call", function () {
          if (opts.chi.length === 1) {
            resolvePlayerCall({ action: "chi", chiOpt: opts.chi[0] });
          } else {
            openChiPicker(opts.chi);
          }
        });
      }
      addActionBtn("パス", "act-pass", function () {
        resolvePlayerCall({ action: "pass" });
      });
    }
  }

  function addActionBtn(label, cls, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "act-btn " + cls;
    btn.textContent = label;
    btn.addEventListener("click", onClick);
    el("actionBar").insertBefore(btn, el("chiPicker"));
  }

  function openChiPicker(chiList) {
    const picker = el("chiPicker");
    picker.innerHTML = `<span style="font-size:12px;font-weight:800;color:#7dd3fc;">使う牌を選択：</span>`;
    chiList.forEach(function (opt) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chi-choice-btn";
      opt.tiles.forEach(function (t) { btn.appendChild(MJ.createTileEl(t)); });
      btn.addEventListener("click", function () {
        resolvePlayerCall({ action: "chi", chiOpt: opt });
      });
      picker.appendChild(btn);
    });
    picker.classList.add("is-visible");
  }

  // ========================================================================
  // アシスタント機能（リアルタイム解析・UI描画・ON/OFF切替・ガチ卓ロック）
  // ========================================================================
  function isAssistantLockedOff() {
    return state.mpMode !== "offline" && !state.allowAssistant;
  }

  function syncAssistantPolicy() {
    const locked = isAssistantLockedOff();
    const btn = el("btnToggleAssistant");
    if (btn) {
      btn.disabled = locked;
      if (locked) {
        btn.classList.remove("is-active");
        btn.textContent = "🔒 アシスタント禁止";
      }
    }
    if (locked) {
      state.assistantEnabled = false;
      if (el("assistantPanel")) el("assistantPanel").classList.add("is-hidden");
    }
  }

  function setAssistantEnabled(enabled) {
    if (isAssistantLockedOff()) {
      syncAssistantPolicy();
      return;
    }
    state.assistantEnabled = Boolean(enabled);
    if (!state.assistantEnabled) clearEvidenceHighlights();
    el("assistantPanel").classList.toggle("is-hidden", !state.assistantEnabled);
    const btn = el("btnToggleAssistant");
    btn.disabled = false;
    btn.classList.toggle("is-active", state.assistantEnabled);
    btn.textContent = state.assistantEnabled ? "✨ アシスタント ON" : "✨ アシスタント OFF";
    el("setupAssistantEnabled").checked = state.assistantEnabled;
    if (state.matchStarted) {
      renderPlayerHand();
      renderAssistantPanel();
    }
  }

  function updateAssistantAnalysis() {
    if (!state.players[0]) return;
    if (state.phase === "round_end" || state.phase === "idle") return;
    if (state.phase === "dealing") {
      const cnt = state.players[0].hand.length;
      const targetCnt = state.players[0].isDealer ? 14 : 13;
      state.lastAdvice = {
        mood: state.dealSorted ? "push" : "calm",
        shanten: 8,
        ukeire: 0,
        waits: [],
        recommendedTile: null,
        topCandidates: [],
        planTag: state.dealSorted ? "✨ 理牌完了（萬子→筒子→索子→字牌）" : "🀄 配牌中（" + cnt + " / " + targetCnt + "枚）",
        planText: "",
        yakuInfo: null,
        headline: state.dealSorted ? "✨ きれいに並べ替えました！" : "🀄 配牌を確認中…（" + cnt + "枚）",
        message: state.dealSorted
          ? "左から萬子・筒子・索子・字牌の順に理牌しました！まもなく対局が始まります。"
          : (state.players[0].isDealer
              ? "親なので 4→4→4→2（計14枚）で配っています。牌を確認しながら待ちましょう！"
              : "子なので 4→4→4→1（計13枚）で配っています。牌を確認しながら待ちましょう！")
      };
      return;
    }
    state.lastAdvice = MJ.analyzeForAssistant(state, 0);
  }

  function renderYakuBubble(yakuInfo, isDanger, subYakuList) {
    const box = el("asstYakuBubble");
    if (!box) return;
    if (!yakuInfo || !yakuInfo.name) {
      box.classList.remove("is-visible", "is-danger-yaku", "is-updated");
      return;
    }
    const prevName = el("asstYakuName").textContent;
    el("asstYakuName").textContent = yakuInfo.name;
    el("asstYakuTag").textContent = yakuInfo.tag || "役解説";
    el("asstYakuDesc").textContent = yakuInfo.desc || "";
    box.classList.toggle("is-danger-yaku", Boolean(isDanger));
    box.classList.add("is-visible");
    if (prevName !== yakuInfo.name) {
      box.classList.remove("is-updated");
      void box.offsetWidth;
      box.classList.add("is-updated");
    }

    // 補助役（場合によっては狙える役）のワンクリック解説チップ
    const subBar = el("asstSubYakuBar");
    if (subBar) {
      const subs = Array.isArray(subYakuList) ? subYakuList.filter(function (s) { return s && MJ.YAKU_GUIDE[s.key]; }) : [];
      if (subs.length === 0 || isDanger) {
        subBar.style.display = "none";
        subBar.innerHTML = "";
      } else {
        subBar.style.display = "flex";
        subBar.innerHTML = "";
        const lbl = document.createElement("span");
        lbl.className = "asst-subyaku-lbl";
        lbl.textContent = "他候補:";
        subBar.appendChild(lbl);

        const primaryInfo = yakuInfo;
        const primaryBtn = document.createElement("button");
        primaryBtn.type = "button";
        primaryBtn.className = "asst-subyaku-chip is-active";
        primaryBtn.textContent = primaryInfo.name.replace(/（.*）/, "");
        primaryBtn.addEventListener("click", function () {
          el("asstYakuName").textContent = primaryInfo.name;
          el("asstYakuTag").textContent = primaryInfo.tag || "役解説";
          el("asstYakuDesc").textContent = primaryInfo.desc || "";
          subBar.querySelectorAll(".asst-subyaku-chip").forEach(function (b) { b.classList.remove("is-active"); });
          primaryBtn.classList.add("is-active");
        });
        subBar.appendChild(primaryBtn);

        subs.forEach(function (item) {
          const info = MJ.YAKU_GUIDE[item.key];
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "asst-subyaku-chip";
          chip.textContent = item.label.replace(/（[^）]*）/, "");
          chip.title = item.label + " の役解説を表示";
          chip.addEventListener("click", function () {
            el("asstYakuName").textContent = info.name;
            el("asstYakuTag").textContent = info.tag || "役解説";
            el("asstYakuDesc").textContent = info.desc || "";
            subBar.querySelectorAll(".asst-subyaku-chip").forEach(function (b) { b.classList.remove("is-active"); });
            chip.classList.add("is-active");
          });
          subBar.appendChild(chip);
        });
      }
    }
  }

  function renderAssistantPanel() {
    const prof = MJ.AssistantAvatar.getProfile();
    el("asstNameLabel").textContent = prof.name || "ナビちゃん";
    const avatarWrap = el("asstAvatarWrap");
    if (!avatarWrap.querySelector(".asst-stage-figure")) {
      MJ.AssistantAvatar.renderInto(avatarWrap, "calm", prof);
    }

    const adv = state.lastAdvice;
    if (!adv) {
      renderYakuBubble(null, false);
      return;
    }

    MJ.AssistantAvatar.setMood(avatarWrap, adv.mood);
    el("asstHeadline").textContent = adv.headline;
    el("asstPlanPill").textContent = adv.planTag || "🎯 手牌に合わせて狙い役を診断中";
    el("asstMessage").textContent = adv.message;
    renderYakuBubble(adv.yakuInfo, adv.mood === "warn", adv.subYaku || []);

    const bubble = el("asstSpeechBubble");
    if (bubble) {
      bubble.style.borderColor =
        adv.mood === "warn" ? "#f59e0b" :
        adv.mood === "riichi" || adv.mood === "celebrate" ? "#e11d48" :
        "#2563eb";
    }

    const shLabel =
      adv.shanten < 0 ? "和了形！" :
      adv.shanten === 0 ? "テンパイ" :
      adv.shanten === 1 ? "1向聴" :
      adv.shanten + "向聴";
    el("asstShantenBadge").textContent =
      adv.shanten < 0 ? "和了可！" : shLabel + "・残" + adv.ukeire + "枚";

    // 推奨打牌ミニカード
    const recBox = el("asstRecBox");
    const recSlot = el("asstRecTileSlot");
    if (adv.recommendedTile && state.phase === "player_discard") {
      recBox.classList.add("is-visible");
      recSlot.innerHTML = "";
      recSlot.appendChild(MJ.createTileEl(adv.recommendedTile));
      el("asstRecName").textContent = "打 " + MJ.tileName(adv.recommendedTile.type, adv.recommendedTile.isRed);
      el("asstRecSub").textContent = adv.shanten === 0 ? "聴牌・残" + adv.ukeire + "枚" : "有効" + adv.ukeire + "枚";
      recBox.onclick = function () {
        if (state.phase === "player_discard" && state.turn === 0) {
          state.selectedTileId = adv.recommendedTile.id;
          MJ.Sound.playSelect();
          renderPlayerHand();
        }
      };
    } else {
      recBox.classList.remove("is-visible");
      recBox.onclick = null;
    }

    // 上位候補チップ（2位・3位を比較表示、クリックで手牌選択）
    const candBox = el("asstCandList");
    candBox.innerHTML = "";
    if (adv.topCandidates && adv.topCandidates.length > 1 && state.phase === "player_discard") {
      adv.topCandidates.slice(1, 3).forEach(function (c, i) {
        const chip = document.createElement("div");
        chip.className = "asst-cand-chip";
        const dCls = c.danger <= 15 ? "danger-safe" : c.danger <= 45 ? "danger-mid" : "danger-high";
        const dTxt = c.riichiCount > 0 ? `<span class="danger-pill ${dCls}">危${c.danger}%</span>` : "";
        chip.innerHTML = `<span>${i + 2}. ${MJ.tileName(c.tile.type, c.tile.isRed)} (${c.ukeire}枚)</span>${dTxt}`;
        chip.addEventListener("click", function () {
          if (state.phase === "player_discard" && state.turn === 0) {
            state.selectedTileId = c.tile.id;
            MJ.Sound.playSelect();
            renderPlayerHand();
          }
        });
        candBox.appendChild(chip);
      });
    }
  }

  // ========================================================================
  // アシスタント選択モーダル（4キャラクター＆しゃべり方切替）
  // ========================================================================
  let studioDraft = null;

  function isAnyDefaultPersonaName(name) {
    const trimmed = String(name || "").trim();
    if (!trimmed) return true;
    return Object.keys(MJ.ASSISTANT_BODIES).some(function (k) {
      return MJ.ASSISTANT_BODIES[k].defaultName === trimmed;
    });
  }

  function openPhotoStudio() {
    studioDraft = MJ.AssistantAvatar.getProfile();
    syncStudioFields();
    el("photoModal").classList.add("is-open");
  }

  function syncStudioFields() {
    const bodyId = studioDraft.bodyId || "f_blazer";
    const defName = (MJ.ASSISTANT_BODIES[bodyId] && MJ.ASSISTANT_BODIES[bodyId].defaultName) || "ナビちゃん";
    el("studioNameInput").value = studioDraft.name || defName;

    document.querySelectorAll("#studioPersonaGrid .persona-card").forEach(function (card) {
      card.classList.toggle("is-active", card.dataset.body === bodyId);
    });
  }

  // ========================================================================
  // ルールプリセット ＆ 詳細設定（折りたたみUI・localStorage保存）
  // ========================================================================
  function loadSavedRules() {
    const def = MJ.getDefaultRules ? MJ.getDefaultRules("general") : state.rules;
    try {
      const raw = localStorage.getItem(RULE_STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return Object.assign({}, def, parsed);
    } catch (_) {
      return def;
    }
  }

  function saveRulesToStorage(r) {
    try {
      localStorage.setItem(RULE_STORAGE_KEY, JSON.stringify(r));
    } catch (_) {}
  }

  function formatRuleShortSummary(r) {
    const pts = (r.startPoints || 25000).toLocaleString() + "点持ち・" + (r.returnPoints || 30000).toLocaleString() + "点返し";
    const tags = [
      pts,
      r.redDora ? "赤あり" : "赤なし",
      r.ippatsuUra ? "一発裏あり" : "一発裏なし",
      r.kuitan ? "喰いタンあり" : "喰いタンなし",
      r.doubleRon ? "ダブロンあり" : "頭ハネ",
      r.tobi ? "トビあり" : "トビなし"
    ];
    if (r.kiriageMangan) tags.push("切り上げ満貫");
    if (!r.atozuke) tags.push("完全先付け");
    if (r.kuikae) tags.push("喰い替えあり");
    if (!r.abortiveDraws) tags.push("途中流局なし");
    if (!r.pao) tags.push("パオなし");
    return tags.join(" ／ ");
  }

  function syncRulesSetupUI(r) {
    if (!r) return;
    const presetId = MJ.detectRulePreset ? MJ.detectRulePreset(r) : (r.preset || "general");
    if (el("setupRulePreset")) el("setupRulePreset").value = presetId;
    if (el("setupGameType")) el("setupGameType").value = r.gameType || "tonpu";
    if (el("rulePointsPair")) {
      el("rulePointsPair").value = (r.startPoints || 25000) + "_" + (r.returnPoints || 30000);
    }
    const boolMap = {
      ruleRedDora: "redDora",
      ruleIppatsuUra: "ippatsuUra",
      ruleKuitan: "kuitan",
      ruleAtozuke: "atozuke",
      ruleKuikae: "kuikae",
      ruleTobi: "tobi",
      ruleAgariYame: "agariYame",
      ruleAbortiveDraws: "abortiveDraws",
      ruleDoubleRon: "doubleRon",
      ruleKiriageMangan: "kiriageMangan",
      rulePao: "pao"
    };
    Object.keys(boolMap).forEach(function (id) {
      const node = el(id);
      if (node) node.value = r[boolMap[id]] ? "on" : "off";
    });
    if (el("setupRuleSummary")) {
      el("setupRuleSummary").textContent = formatRuleShortSummary(r);
    }
  }

  function readRulesFromSetupUI() {
    const base = Object.assign({}, state.rules || (MJ.getDefaultRules ? MJ.getDefaultRules("general") : {}));
    if (el("setupGameType")) base.gameType = el("setupGameType").value || "tonpu";
    if (el("rulePointsPair")) {
      const parts = String(el("rulePointsPair").value || "25000_30000").split("_");
      base.startPoints = parseInt(parts[0], 10) || 25000;
      base.returnPoints = parseInt(parts[1], 10) || 30000;
    }
    const boolMap = {
      ruleRedDora: "redDora",
      ruleIppatsuUra: "ippatsuUra",
      ruleKuitan: "kuitan",
      ruleAtozuke: "atozuke",
      ruleKuikae: "kuikae",
      ruleTobi: "tobi",
      ruleAgariYame: "agariYame",
      ruleAbortiveDraws: "abortiveDraws",
      ruleDoubleRon: "doubleRon",
      ruleKiriageMangan: "kiriageMangan",
      rulePao: "pao"
    };
    Object.keys(boolMap).forEach(function (id) {
      const node = el(id);
      if (node) base[boolMap[id]] = node.value === "on";
    });
    base.preset = MJ.detectRulePreset ? MJ.detectRulePreset(base) : "custom";
    return base;
  }

  function bindRuleConfigEvents() {
    state.rules = loadSavedRules();
    syncRulesSetupUI(state.rules);

    if (el("setupRulePreset")) {
      el("setupRulePreset").addEventListener("change", function (e) {
        const val = e.target.value;
        if (val === "custom") {
          const det = el("setupRuleDetails");
          if (det) det.open = true;
          return;
        }
        if (MJ.RULE_PRESETS && MJ.RULE_PRESETS[val]) {
          const next = Object.assign({}, MJ.RULE_PRESETS[val].rules);
          state.rules = next;
          saveRulesToStorage(next);
          syncRulesSetupUI(next);
        }
      });
    }

    const detailIds = [
      "setupGameType", "rulePointsPair", "ruleRedDora", "ruleIppatsuUra",
      "ruleKuitan", "ruleAtozuke", "ruleKuikae", "ruleTobi",
      "ruleAgariYame", "ruleAbortiveDraws", "ruleDoubleRon", "ruleKiriageMangan", "rulePao"
    ];
    detailIds.forEach(function (id) {
      const node = el(id);
      if (!node) return;
      node.addEventListener("change", function () {
        state.rules = readRulesFromSetupUI();
        saveRulesToStorage(state.rules);
        syncRulesSetupUI(state.rules);
      });
    });
  }

  // ========================================================================
  // セットアップ画面＆イベント配線（各レベル男女5人ずつ＝計40人からランダム選出）
  // ========================================================================
  function pickAndRenderSetupSeat(seatNum, forceReroll) {
    const lvId = el("setupLevel" + seatNum).value;
    const info = MJ.AI_LEVELS[lvId];
    el("setupDesc" + seatNum).textContent = info.desc;

    const excludeIds = [];
    for (let k = 1; k <= 3; k++) {
      if (k !== seatNum && setupChars[k]) excludeIds.push(setupChars[k].id);
    }
    if (forceReroll && setupChars[seatNum]) {
      excludeIds.push(setupChars[seatNum].id);
    }

    const picked = MJ.pickRandomOpponent(lvId, excludeIds);
    setupChars[seatNum] = picked;
    el("setupName" + seatNum).value = picked.name;

    const gEl = el("setupGender" + seatNum);
    if (gEl) {
      gEl.textContent = picked.gender === "female" ? "♀ 女性" : "♂ 男性";
      gEl.classList.toggle("is-female", picked.gender === "female");
    }
    const thumb = el("setupThumb" + seatNum);
    if (thumb) {
      thumb.innerHTML = MJ.renderStickFigureSvg(lvId, "top", picked);
    }
    if (lvId !== "janki") {
      lastNonJankiLevel[seatNum] = lvId;
    }
    if (!state.matchStarted) {
      el("sfHolder" + seatNum).innerHTML = MJ.renderStickFigureSvg(lvId, SEAT_POS_MAP[seatNum], picked);
      el("oppName" + seatNum).textContent = picked.name;
      el("oppLevel" + seatNum).textContent = info.badge;
      const seatEl = el("oppSeat" + seatNum);
      if (seatEl) seatEl.classList.toggle("is-janki", lvId === "janki");
    }
  }

  function enforceUniqueJankiSeat(preferredSeat) {
    const lv = el("setupLevel" + preferredSeat).value;
    if (lv !== "janki") return;
    // 他の席にすでにAI雀鬼やまちゃんがいれば別キャラ（元の強さ or プロ）へ自動入れ替え
    const swapLv = (lastNonJankiLevel[preferredSeat] && lastNonJankiLevel[preferredSeat] !== "janki")
      ? lastNonJankiLevel[preferredSeat]
      : "pro";
    for (let k = 1; k <= 3; k++) {
      if (k === preferredSeat) continue;
      if (el("setupLevel" + k).value === "janki") {
        const nextLv = swapLv !== "janki" ? swapLv : (lastNonJankiLevel[k] || "pro");
        el("setupLevel" + k).value = nextLv;
        pickAndRenderSetupSeat(k, true);
      }
    }
  }

  function updateSetupLevelUI(seatNum, autoRename) {
    if (autoRename || !setupChars[seatNum]) {
      pickAndRenderSetupSeat(seatNum, true);
    } else {
      el("setupDesc" + seatNum).textContent = MJ.AI_LEVELS[el("setupLevel" + seatNum).value].desc;
    }
  }

  function bindEvents() {
    // 上部HUD
    el("btnToggleAssistant").addEventListener("click", function () {
      setAssistantEnabled(!state.assistantEnabled);
    });
    el("btnOpenPhotoStudio").addEventListener("click", openPhotoStudio);
    el("btnPanelPhoto").addEventListener("click", openPhotoStudio);
    el("btnSetupPhotoStudio").addEventListener("click", openPhotoStudio);

    // ドラ表示方法（ドラ牌／ドラ表示牌）の保存・切替
    function setDoraDisplayMode(mode) {
      state.doraDisplayMode = mode === "indicator" ? "indicator" : "actual";
      try { localStorage.setItem(DORA_DISPLAY_KEY, state.doraDisplayMode); } catch (_) {}
      if (el("setupDoraDisplay")) el("setupDoraDisplay").value = state.doraDisplayMode;
      if (el("hudDoraLabel")) el("hudDoraLabel").textContent = state.doraDisplayMode === "indicator" ? "ドラ表示" : "ドラ";
      if (state.matchStarted) renderHudAndCompass();
    }
    try {
      const savedDora = localStorage.getItem(DORA_DISPLAY_KEY);
      if (savedDora === "indicator" || savedDora === "actual") state.doraDisplayMode = savedDora;
    } catch (_) {}
    setDoraDisplayMode(state.doraDisplayMode);

    if (el("setupDoraDisplay")) {
      el("setupDoraDisplay").addEventListener("change", function (e) {
        setDoraDisplayMode(e.target.value);
      });
    }
    if (el("hudDoraBox")) {
      el("hudDoraBox").addEventListener("click", function () {
        setDoraDisplayMode(state.doraDisplayMode === "actual" ? "indicator" : "actual");
      });
    }

    el("btnToggleSound").addEventListener("click", function () {
      const next = !MJ.Sound.isEnabled();
      MJ.Sound.setEnabled(next);
      el("btnToggleSound").textContent = next ? "🔊 音 ON" : "🔇 音 OFF";
    });

    el("btnOpenSetup").addEventListener("click", function () {
      syncAccessModeUI();
      el("setupModal").classList.add("is-open");
    });
    el("btnCloseSetup").addEventListener("click", function () {
      if (state.matchStarted) el("setupModal").classList.remove("is-open");
    });

    // レベル変更・ランダム選出・プリセット
    [1, 2, 3].forEach(function (n) {
      pickAndRenderSetupSeat(n, false);
      el("setupLevel" + n).addEventListener("change", function () {
        enforceUniqueJankiSeat(n);
        pickAndRenderSetupSeat(n, true);
      });
      el("btnReroll" + n).addEventListener("click", function () {
        pickAndRenderSetupSeat(n, true);
      });
    });

    document.querySelectorAll(".preset-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const p = btn.dataset.preset;
        const map =
          p === "janki_boss" ? ["veteran", "janki", "pro"] :
          p === "mix" ? ["beginner", "veteran", "pro"] :
          [p, p, p];
        [1, 2, 3].forEach(function (n, i) {
          el("setupLevel" + n).value = map[i];
          updateSetupLevelUI(n, true);
        });
      });
    });
    renderJankiRecordUI();
    if (el("jankiCutinOverlay")) {
      el("jankiCutinOverlay").addEventListener("click", function () {
        dismissJankiCutin(true);
      });
    }

    // 🔑 パスワード専用アクセスゲート＆役満練習モードUIイベント配線
    function tryUnlockFromGate() {
      const inp = el("gatePassInput");
      const msg = el("gatePassMsg");
      if (!inp) return;
      if (verifyFreePass(inp.value)) {
        setFreePassUnlocked(true);
        inp.value = "";
        if (msg) msg.textContent = "";
        syncAccessModeUI();
      } else {
        if (msg) msg.textContent = "パスワードが違います";
        inp.focus();
        inp.select();
      }
    }

    if (el("btnGateUnlock")) {
      el("btnGateUnlock").addEventListener("click", tryUnlockFromGate);
      el("gatePassInput").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          tryUnlockFromGate();
        }
      });
    }
    if (el("btnLockFreePass")) {
      el("btnLockFreePass").addEventListener("click", function () {
        setFreePassUnlocked(false);
        syncAccessModeUI();
      });
    }

    if (el("setupYakumanMode")) {
      el("setupYakumanMode").addEventListener("change", syncYakumanSetupUI);
      el("setupYakumanTarget").addEventListener("change", syncYakumanSetupUI);
    }

    checkUrlFreePass();
    syncAccessModeUI();
    bindRuleConfigEvents();

    el("btnStartGame").addEventListener("click", startNewMatch);
    el("btnNextRound").addEventListener("click", proceedNextRound);

    // アシスタント選択（4キャラ＆しゃべり方切替）イベント
    document.querySelectorAll("#studioPersonaGrid .persona-card").forEach(function (card) {
      card.addEventListener("click", function () {
        const nextBody = card.dataset.body;
        if (!MJ.ASSISTANT_BODIES[nextBody]) return;
        const prevName = el("studioNameInput").value;
        studioDraft.bodyId = nextBody;
        if (isAnyDefaultPersonaName(prevName)) {
          studioDraft.name = MJ.ASSISTANT_BODIES[nextBody].defaultName;
        }
        syncStudioFields();
      });
    });

    el("studioNameInput").addEventListener("input", function (e) {
      studioDraft.name = e.target.value;
    });

    el("btnResetAvatar").addEventListener("click", function () {
      studioDraft = MJ.AssistantAvatar.resetToDefault();
      syncStudioFields();
    });

    function closePhoto() {
      el("photoModal").classList.remove("is-open");
    }
    el("btnClosePhoto").addEventListener("click", closePhoto);
    el("btnCancelPhoto").addEventListener("click", closePhoto);
    function renderIdlePersonaGreeting(prof) {
      const persona = MJ.ASSISTANT_PERSONAS && MJ.ASSISTANT_PERSONAS[prof.bodyId];
      if (!persona) return;
      el("asstHeadline").textContent = persona.role;
      el("asstMessage").textContent = persona.sample.replace(/^「|」$/g, "");
      renderYakuBubble(MJ.YAKU_GUIDE ? MJ.YAKU_GUIDE.tanyao : null, false);
    }

    el("btnSavePhoto").addEventListener("click", function () {
      const defName = (MJ.ASSISTANT_BODIES[studioDraft.bodyId] && MJ.ASSISTANT_BODIES[studioDraft.bodyId].defaultName) || "ナビちゃん";
      studioDraft.name = (el("studioNameInput").value || "").trim() || defName;
      const saved = MJ.AssistantAvatar.saveProfile(studioDraft);
      MJ.AssistantAvatar.renderInto(el("asstAvatarWrap"), state.lastAdvice ? state.lastAdvice.mood : "calm", saved);
      el("asstNameLabel").textContent = saved.name;
      if (state.matchStarted) {
        clearSelectCommentTimer();
        updateAssistantAnalysis();
        renderAssistantPanel();
      } else {
        renderIdlePersonaGreeting(saved);
      }
      closePhoto();
    });
  }

  // ========================================================================
  // 👥 マルチプレイ（ホスト権威スナップショット送信 ＆ ゲスト受信／アクション処理）
  // ========================================================================
  function buildGuestSnapshot(guestSeat) {
    function rel(absSeat) {
      return (absSeat - guestSeat + 4) % 4;
    }

    const rotatedPlayers = [0, 1, 2, 3].map(function (r) {
      const absIdx = (guestSeat + r) % 4;
      const pl = state.players[absIdx];
      const base = {
        idx: r,
        absIdx: absIdx,
        name: pl.name,
        isHuman: pl.isHuman,
        isHost: Boolean(pl.isHost),
        aiLevel: pl.aiLevel,
        charSpec: pl.charSpec,
        score: pl.score,
        seatWind: pl.seatWind,
        isDealer: pl.isDealer,
        handCount: pl.hand.length,
        melds: pl.melds,
        discards: pl.discards,
        isRiichi: pl.isRiichi,
        isDoubleRiichi: pl.isDoubleRiichi,
        ippatsuEligible: pl.ippatsuEligible,
        tempFuriten: pl.tempFuriten,
        riichiFuriten: pl.riichiFuriten,
        justDrewRinshan: pl.justDrewRinshan,
        safeTypes: Array.from(pl.safeTypes || [])
      };
      if (r === 0) {
        // 本人（ゲスト）の手牌のみ送信（他家の手牌は一切送らない公正設計）
        base.hand = pl.hand;
        base.lastDrawn = pl.lastDrawn;
        base.kuikaeForbiddenTypes = Array.from(pl.kuikaeForbiddenTypes || []);
      }
      return base;
    });

    let guestPhase = "ai_turn";
    let guestPendingCall = null;
    let waitingNames = [];

    if (state.phase === "dealing") {
      guestPhase = "dealing";
    } else if (state.phase === "round_end") {
      guestPhase = "round_end";
    } else if (state.pendingCalls && state.pendingCalls.humanPending) {
      const hp = state.pendingCalls.humanPending;
      if (hp[guestSeat]) {
        guestPhase = "call_prompt";
        guestPendingCall = {
          options: hp[guestSeat],
          tile: state.pendingCalls.tile,
          fromIdx: rel(state.pendingCalls.fromIdx)
        };
      } else {
        guestPhase = "waiting_calls";
        waitingNames = Object.keys(hp).map(function (k) {
          return state.players[Number(k)] ? state.players[Number(k)].name : "";
        }).filter(Boolean);
      }
    } else if (state.phase === "remote_draw" && state.turn === guestSeat) {
      guestPhase = "player_draw";
    } else if (state.phase === "remote_discard" && state.turn === guestSeat) {
      guestPhase = "player_discard";
    }

    const dealStepIdx = state.dealStepIdx || 0;
    const guestDealNewCount = state.phase === "dealing" && !state.dealSorted
      ? (dealStepIdx < 3 ? 4 : (guestSeat === state.dealerIdx ? 2 : 1))
      : 0;

    return {
      rules: state.rules,
      gameType: state.gameType,
      allowAssistant: state.allowAssistant,
      roundWind: state.roundWind,
      roundIndex: state.roundIndex,
      dealerIdx: rel(state.dealerIdx),
      honba: state.honba,
      riichiSticks: state.riichiSticks,
      wallCount: state.wall.length,
      kanCount: state.kanCount,
      doraIndicators: state.doraIndicators,
      firstTurnUninterrupted: state.firstTurnUninterrupted,
      turn: rel(state.turn),
      phase: guestPhase,
      dealSorted: state.dealSorted,
      dealNewCount: guestDealNewCount,
      rihaiAnimating: state.rihaiAnimating,
      latestDiscard: state.latestDiscard
        ? { playerIdx: rel(state.latestDiscard.playerIdx), tileId: state.latestDiscard.tileId }
        : null,
      pendingPlayerCall: guestPendingCall,
      waitingCallNames: waitingNames,
      players: rotatedPlayers
    };
  }

  function broadcastStateToGuests() {
    if (state.mpMode !== "host" || !MJ.MP || !state.players || state.players.length < 4) return;
    for (let s = 1; s <= 3; s++) {
      if (state.players[s] && state.players[s].isHuman) {
        MJ.MP.sendToGuest(s, { type: "state_sync", snap: buildGuestSnapshot(s) });
      }
    }
  }

  function onHostReceiveGuestAction(seatIdx, msg) {
    if (state.mpMode !== "host" || !state.players[seatIdx] || !state.players[seatIdx].isHuman) return;
    const pl = state.players[seatIdx];

    if (msg.type === "action_discard") {
      if (state.phase !== "remote_discard" || state.turn !== seatIdx) return;
      const tile = pl.hand.find(function (t) { return t.id === msg.tileId; });
      if (!tile) return;
      if (pl.isRiichi) {
        const allowed = pl.lastDrawn || pl.hand[pl.hand.length - 1];
        if (!allowed || tile.id !== allowed.id) return;
      }
      if (pl.kuikaeForbiddenTypes && pl.kuikaeForbiddenTypes.has(tile.type) && !(state.rules && state.rules.kuikae)) {
        return;
      }
      let declRiichi = Boolean(msg.declareRiichi);
      if (declRiichi) {
        const validIds = MJ.getRiichiDiscardIds(pl);
        if (validIds.indexOf(tile.id) < 0 || state.wall.length < 4) declRiichi = false;
      }
      performDiscard(seatIdx, tile, declRiichi);
      return;
    }

    if (msg.type === "action_tsumo") {
      if (state.phase !== "remote_discard" || state.turn !== seatIdx) return;
      if (MJ.calcShanten(MJ.countsFromTiles(pl.hand), pl.melds.length) !== -1) return;
      const winTile = pl.lastDrawn || pl.hand[pl.hand.length - 1];
      const res = MJ.evaluateWin({
        handTiles: pl.hand,
        melds: pl.melds,
        winTile: winTile,
        isTsumo: true,
        isRiichi: pl.isRiichi,
        isDoubleRiichi: pl.isDoubleRiichi,
        isIppatsu: pl.ippatsuEligible,
        isHaitei: state.wall.length === 0,
        isRinshan: pl.justDrewRinshan,
        isTenhou: state.firstTurnUninterrupted && pl.isDealer && pl.discards.length === 0,
        isChiihou: state.firstTurnUninterrupted && !pl.isDealer && pl.discards.length === 0,
        seatWind: pl.seatWind,
        roundWind: state.roundWind,
        doraIndicators: state.doraIndicators,
        uraIndicators: state.uraIndicators,
        isDealer: pl.isDealer,
        rules: state.rules
      });
      if (!res) return;
      setStickPose(seatIdx, "sf-win");
      showOppSpeech(seatIdx, "ツモ！", 2000);
      showCallBanner("ツモ！", 1100);
      playSoundSynced("playWin");
      schedule(function () {
        handleWin(seatIdx, seatIdx, winTile, true, res);
      }, 750);
      return;
    }

    if (msg.type === "action_kyushu") {
      if (state.phase !== "remote_discard" || state.turn !== seatIdx) return;
      if (!(state.rules && state.rules.abortiveDraws && state.firstTurnUninterrupted && pl.discards.length === 0)) return;
      if (!MJ.canDeclareKyushuKyuhai || !MJ.canDeclareKyushuKyuhai(pl.hand)) return;
      showOppSpeech(seatIdx, "九種九牌！", 1800);
      showCallBanner("九種九牌！", 1100);
      playSoundSynced("playCall");
      schedule(function () {
        handleAbortiveDraw("🌊 途中流局（九種九牌）", pl.name + " が第1ツモで么九牌9種以上を宣言しました。");
      }, 650);
      return;
    }

    if (msg.type === "action_self_kan") {
      if (state.phase !== "remote_discard" || state.turn !== seatIdx) return;
      if (state.kanCount >= 4 || state.wall.length < 1) return;
      const kans = MJ.getSelfKanOptions(pl);
      const found = kans.find(function (k) {
        return k.kind === msg.kind && k.type === msg.tileType && (k.kind === "ankan" || k.meldIdx === msg.meldIdx);
      });
      if (found) performSelfKan(seatIdx, found);
      return;
    }

    if (msg.type === "action_call") {
      if (!state.pendingCalls || !state.pendingCalls.humanPending || !state.pendingCalls.humanPending[seatIdx]) return;
      const opts = state.pendingCalls.humanPending[seatIdx];
      let safeChoice = { action: "pass" };
      if (msg.action === "ron" && opts.ron) {
        safeChoice = { action: "ron", result: opts.ron };
      } else if (msg.action === "pon" && opts.pon) {
        safeChoice = { action: "pon", tiles: opts.pon };
      } else if (msg.action === "kan" && opts.kan) {
        safeChoice = { action: "kan", tiles: opts.kan };
      } else if (msg.action === "chi" && opts.chi && opts.chi.length > 0) {
        const matched = opts.chi.find(function (c) { return c.baseType === msg.chiBaseType; }) || opts.chi[0];
        safeChoice = { action: "chi", chiOpt: matched };
      }
      submitHumanCallChoice(seatIdx, safeChoice);
    }
  }

  function onHostGuestDisconnected(seatIdx, prevName, fillLevel) {
    if (state.mpMode !== "host" || !state.players[seatIdx]) return;
    const pl = state.players[seatIdx];
    pl.isHuman = false;
    pl.aiLevel = fillLevel || "friend";
    renderOpponentVisualHeaders();
    showCallBanner(prevName + " 切断 → AI代行", 1500);

    // 鳴き応答待ち中ならAIで即決定
    if (state.pendingCalls && state.pendingCalls.humanPending && state.pendingCalls.humanPending[seatIdx]) {
      const opts = state.pendingCalls.humanPending[seatIdx];
      const dec = MJ.chooseAiCall(pl, seatIdx, opts, state.pendingCalls.tile, state);
      submitHumanCallChoice(seatIdx, dec);
      return;
    }

    // 自分のターン中ならAIに即引き継ぎ
    if (state.turn === seatIdx) {
      if (state.phase === "remote_draw") {
        state.phase = "ai_turn";
        performDraw(seatIdx, false);
      } else if (state.phase === "remote_discard") {
        state.phase = "ai_turn";
        renderAll();
        schedule(function () {
          executeAiTurn(seatIdx);
        }, 450);
      }
    } else {
      renderAll();
    }
  }

  let lastGuestRosterSig = "";

  function onGuestStateSync(snap) {
    clearSelectCommentTimer();
    state.mpMode = "guest";
    state.matchStarted = true;
    state.matchOver = false;
    state.yakumanPractice = false;
    if (snap.rules) state.rules = snap.rules;
    state.gameType = snap.gameType || "tonpu";
    state.allowAssistant = Boolean(snap.allowAssistant);
    state.roundWind = snap.roundWind;
    state.roundIndex = snap.roundIndex;
    state.dealerIdx = snap.dealerIdx;
    state.honba = snap.honba;
    state.riichiSticks = snap.riichiSticks;
    state.wall = new Array(Math.max(0, snap.wallCount || 0));
    state.kanCount = snap.kanCount || 0;
    state.doraIndicators = snap.doraIndicators || [];
    state.uraIndicators = [];
    state.firstTurnUninterrupted = Boolean(snap.firstTurnUninterrupted);
    state.turn = snap.turn;
    state.phase = snap.phase;
    state.dealSorted = Boolean(snap.dealSorted);
    state.dealNewCount = snap.dealNewCount || 0;
    state.rihaiAnimating = Boolean(snap.rihaiAnimating);
    state.latestDiscard = snap.latestDiscard || null;
    state.pendingPlayerCall = snap.pendingPlayerCall || null;
    state.pendingCalls = null;
    state.waitingCallNames = snap.waitingCallNames || [];
    if (state.phase !== "player_discard") {
      state.selectedTileId = null;
      state.riichiSelecting = false;
      clearEvidenceHighlights();
    }

    state.players = snap.players.map(function (sp, idx) {
      const handArr = idx === 0
        ? (sp.hand || [])
        : new Array(Math.max(0, sp.handCount || 0)).fill(null);
      return {
        idx: idx,
        name: sp.name,
        isHuman: sp.isHuman,
        isHost: sp.isHost,
        aiLevel: sp.aiLevel,
        charSpec: sp.charSpec,
        score: sp.score,
        seatWind: sp.seatWind,
        isDealer: sp.isDealer,
        hand: handArr,
        melds: sp.melds || [],
        discards: sp.discards || [],
        lastDrawn: idx === 0 ? (sp.lastDrawn || null) : null,
        isRiichi: sp.isRiichi,
        isDoubleRiichi: sp.isDoubleRiichi,
        ippatsuEligible: sp.ippatsuEligible,
        tempFuriten: sp.tempFuriten,
        riichiFuriten: sp.riichiFuriten,
        justDrewRinshan: sp.justDrewRinshan,
        kuikaeForbiddenTypes: new Set(idx === 0 ? (sp.kuikaeForbiddenTypes || []) : []),
        safeTypes: new Set(sp.safeTypes || [])
      };
    });

    const sig = state.players.map(function (p) { return p.name + ":" + p.isHuman + ":" + (p.charSpec ? p.charSpec.id : ""); }).join("|");
    if (sig !== lastGuestRosterSig) {
      lastGuestRosterSig = sig;
      renderOpponentVisualHeaders();
    }

    syncAssistantPolicy();
    if (state.allowAssistant && !isAssistantLockedOff()) {
      const btn = el("btnToggleAssistant");
      if (btn && btn.disabled) setAssistantEnabled(state.assistantEnabled);
    }
    if (state.phase !== "round_end") {
      el("resultModal").classList.remove("is-open");
    }
    renderAll();
  }

  function onGuestFx(msg) {
    if (state.mpMode !== "guest") return;
    const mySeat = MJ.MP ? MJ.MP.getMySeat() : 0;
    const relSeat = typeof msg.absSeat === "number" ? (msg.absSeat - mySeat + 4) % 4 : 0;
    if (msg.kind === "banner") {
      showCallBanner(msg.text, msg.ms, true);
    } else if (msg.kind === "speech") {
      showOppSpeech(relSeat, msg.text, msg.ms, true, Boolean(msg.isRage));
    } else if (msg.kind === "pose") {
      setStickPose(relSeat, msg.pose, msg.ms, true);
    } else if (msg.kind === "sound" && MJ.Sound && typeof MJ.Sound[msg.sound] === "function") {
      MJ.Sound[msg.sound]();
    }
  }

  function onGuestRoundResult(payload) {
    if (!payload) return;
    state.phase = "round_end";
    state.matchOver = payload.kind === "final";

    el("resultTitle").textContent = payload.title || "";
    el("resultSub").textContent = payload.sub || "";
    const handRow = el("resultHandRow");
    handRow.innerHTML = "";

    if (payload.kind === "win") {
      (payload.closedTiles || []).forEach(function (t) { handRow.appendChild(MJ.createTileEl(t)); });
      if (payload.winTile) handRow.appendChild(MJ.createTileEl(payload.winTile, { className: "result-win-sep" }));
      (payload.melds || []).forEach(function (m) {
        const grp = document.createElement("div");
        grp.className = "meld-group";
        grp.style.marginLeft = "10px";
        m.tiles.forEach(function (t) { grp.appendChild(MJ.createTileEl(t)); });
        handRow.appendChild(grp);
      });
      el("resultYakuList").innerHTML = (payload.yaku || []).map(function (y) {
        return `<div class="yaku-row"><span>${escapeHtml(y.name)}</span><span class="yaku-han">${y.han}翻</span></div>`;
      }).join("");
    } else if (payload.kind === "nagashi") {
      (payload.discardTiles || []).forEach(function (t) { handRow.appendChild(MJ.createTileEl(t)); });
      el("resultYakuList").innerHTML = payload.yakuHtml || "";
    } else if (payload.kind === "draw") {
      handRow.innerHTML = payload.handRowHtml || "";
      el("resultYakuList").innerHTML = "";
    } else {
      el("resultYakuList").innerHTML = "";
    }

    el("resultPointsBanner").innerHTML = payload.pointsHtml || "";

    if (payload.scoreBodyHtml) {
      el("resultScoreBody").innerHTML = payload.scoreBodyHtml;
    } else if (payload.scoreRows) {
      el("resultScoreBody").innerHTML = payload.scoreRows.map(function (r) {
        const d = r.delta;
        const cls = d > 0 ? "score-delta-pos" : d < 0 ? "score-delta-neg" : "";
        const dStr = d > 0 ? "+" + d.toLocaleString() : d < 0 ? d.toLocaleString() : "±0";
        return `<tr><td><strong>${escapeHtml(r.wind)}</strong> ${escapeHtml(r.name)}</td><td>${r.score.toLocaleString()} 点</td><td class="${cls}">${dStr}</td></tr>`;
      }).join("");
    }

    const btn = el("btnNextRound");
    if (payload.kind === "final") {
      btn.disabled = false;
      btn.textContent = "👥 ルームロビーに戻る";
    } else {
      btn.disabled = true;
      btn.textContent = "⏳ ホストが次の局へ進むのを待っています…";
    }
    el("resultModal").classList.add("is-open");
  }

  function onLeaveOrDisconnect() {
    clearAllTimers();
    state.mpMode = "offline";
    state.allowAssistant = true;
    state.pendingCalls = null;
    state.pendingPlayerCall = null;
    lastGuestRosterSig = "";
    syncAssistantPolicy();
    setAssistantEnabled(el("setupAssistantEnabled") ? el("setupAssistantEnabled").checked : true);
  }

  MJ.GameMP = {
    startHostMatch: startMultiplayerHostMatch,
    onHostReceiveGuestAction: onHostReceiveGuestAction,
    onHostGuestDisconnected: onHostGuestDisconnected,
    onGuestStateSync: onGuestStateSync,
    onGuestFx: onGuestFx,
    onGuestRoundResult: onGuestRoundResult,
    onGuestDisconnectedFromHost: onLeaveOrDisconnect,
    onLeaveMultiplayer: onLeaveOrDisconnect,
    _getStateForTest: function () { return state; }
  };

  // 初期化（開始前でも各レベル男女ロスターからランダム選出した3名が着席）
  window.addEventListener("DOMContentLoaded", function () {
    bindEvents();
    const prof = MJ.AssistantAvatar.getProfile();
    el("asstNameLabel").textContent = prof.name;
    MJ.AssistantAvatar.renderInto(el("asstAvatarWrap"), "calm", prof);
    const persona = MJ.ASSISTANT_PERSONAS && MJ.ASSISTANT_PERSONAS[prof.bodyId];
    if (persona) {
      el("asstHeadline").textContent = persona.role;
      el("asstMessage").textContent = persona.sample.replace(/^「|」$/g, "");
      renderYakuBubble(MJ.YAKU_GUIDE ? MJ.YAKU_GUIDE.tanyao : null, false);
    }

    // iPad Safari等の初回タップで効果音WebAudioを確実に有効化
    function unlockAudioOnce() {
      if (MJ.Sound && MJ.Sound.unlock) MJ.Sound.unlock();
    }
    window.addEventListener("touchstart", unlockAudioOnce, { once: true, passive: true });
    window.addEventListener("pointerdown", unlockAudioOnce, { once: true, passive: true });

    // Web公開時（http/https）のみPWA Service Workerを登録（file:/// ではスキップ）
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  });
})();
