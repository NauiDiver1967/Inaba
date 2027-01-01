/**
 * 👥 友達対戦（P2Pマルチプレイ）通信・ルーム管理モジュール
 * - PeerJS（WebRTC DataChannel）で同じWi-Fi／インターネット越しの友達と2〜4人対戦
 * - サーバー起動不要・GitHub Pages／iPad同士でそのまま動作（LAN内は自動で直接P2P接続）
 * - ホスト権威型アーキテクチャ：山・配牌・判定はホストが管理し、各ゲストへは自分の手牌＋公開情報のみ送信
 * - 空いた席は自動でAI（初心者〜プロ）が補完、途中切断時もAIが引き継いで対局続行
 * - テスト用 ?mp_sim=1 時は同一JSONプロトコルで BroadcastChannel 通信に自動切替
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  const PEER_PREFIX = "inaba-mj-room-v1-";
  const NAME_STORAGE_KEY = "mj_mp_player_name_v1";
  const PEER_CDN_URLS = [
    "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js",
    "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js"
  ];

  const ICE_SERVERS = [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" }
  ];

  const isSimMode = (function () {
    try {
      return new URLSearchParams(window.location.search || "").get("mp_sim") === "1";
    } catch (_) {
      return false;
    }
  })();

  let peerScriptPromise = null;

  function ensurePeerJsLoaded() {
    if (isSimMode) return Promise.resolve(true);
    if (typeof window.Peer === "function") return Promise.resolve(true);
    if (peerScriptPromise) return peerScriptPromise;

    peerScriptPromise = new Promise(function (resolve, reject) {
      let idx = 0;
      function tryNext() {
        if (typeof window.Peer === "function") {
          resolve(true);
          return;
        }
        if (idx >= PEER_CDN_URLS.length) {
          peerScriptPromise = null;
          reject(new Error("通信ライブラリ（PeerJS）を読み込めませんでした。インターネット接続を確認してください。"));
          return;
        }
        const url = PEER_CDN_URLS[idx++];
        const s = document.createElement("script");
        s.src = url;
        s.async = true;
        s.onload = function () {
          if (typeof window.Peer === "function") resolve(true);
          else tryNext();
        };
        s.onerror = function () {
          tryNext();
        };
        document.head.appendChild(s);
      }
      tryNext();
    });
    return peerScriptPromise;
  }

  // ========================================================================
  // 内部状態
  // ========================================================================
  let role = "offline"; // "offline" | "host" | "guest"
  let roomCode = "";
  let mySeat = 0;
  let myName = "プレイヤー";
  let peer = null;
  let hostConn = null; // guest -> host connection
  let guestConns = {}; // seatIdx (1..3) -> conn wrapper
  let simChannel = null;
  let simClientId = "sim_" + Math.random().toString(36).slice(2, 9);

  let lobby = {
    roomCode: "",
    gameType: "tonpu",
    allowAssistant: true,
    aiFillLevel: "friend",
    inGame: false,
    seats: [] // [{ seat, isHuman, isHost, name, aiLevel, charSpec, connected }]
  };

  function el(id) { return document.getElementById(id); }

  function sanitizeCode(raw) {
    return String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  }

  function generateRoomCode() {
    const n = 1000 + Math.floor(Math.random() * 9000);
    return String(n);
  }

  function loadSavedName() {
    try {
      const s = localStorage.getItem(NAME_STORAGE_KEY);
      if (s && s.trim()) return s.trim().slice(0, 10);
    } catch (_) {}
    return "";
  }

  function savePlayerName(name) {
    try {
      if (name && name.trim()) localStorage.setItem(NAME_STORAGE_KEY, name.trim().slice(0, 10));
    } catch (_) {}
  }

  function setStatusText(msg, tone) {
    const box = el("mpStatusMsg");
    if (!box) return;
    box.textContent = msg || "";
    box.className = "mp-status-msg" + (tone ? " is-" + tone : "");
  }

  // ========================================================================
  // ロビー席管理（ホスト側）
  // ========================================================================
  function initHostLobby(code, hostName, gameType, allowAssistant, aiFillLevel) {
    const usedIds = [];
    const seats = [];
    const hostChar = MJ.pickRandomOpponent ? MJ.pickRandomOpponent("friend", usedIds) : null;
    if (hostChar) usedIds.push(hostChar.id);

    seats.push({
      seat: 0,
      isHuman: true,
      isHost: true,
      name: hostName || "ホスト",
      aiLevel: null,
      charSpec: hostChar,
      connected: true
    });

    for (let s = 1; s <= 3; s++) {
      const aiChar = MJ.pickRandomOpponent ? MJ.pickRandomOpponent(aiFillLevel, usedIds) : null;
      if (aiChar) usedIds.push(aiChar.id);
      seats.push({
        seat: s,
        isHuman: false,
        isHost: false,
        name: aiChar ? aiChar.name : ("AI-" + s),
        aiLevel: aiFillLevel,
        charSpec: aiChar,
        connected: false
      });
    }

    lobby = {
      roomCode: code,
      gameType: gameType || "tonpu",
      allowAssistant: Boolean(allowAssistant),
      aiFillLevel: aiFillLevel || "friend",
      inGame: false,
      seats: seats
    };
  }

  function refreshAiFillSeats() {
    if (role !== "host") return;
    const usedIds = lobby.seats
      .filter(function (s) { return s.charSpec && s.isHuman; })
      .map(function (s) { return s.charSpec.id; });
    for (let i = 1; i <= 3; i++) {
      if (!lobby.seats[i].isHuman) {
        const c = MJ.pickRandomOpponent ? MJ.pickRandomOpponent(lobby.aiFillLevel, usedIds) : null;
        if (c) usedIds.push(c.id);
        lobby.seats[i].aiLevel = lobby.aiFillLevel;
        lobby.seats[i].charSpec = c;
        lobby.seats[i].name = c ? c.name : ("AI-" + i);
      }
    }
    broadcastLobbyState();
    renderLobbyUI();
  }

  function allocateSeatForGuest(connWrap, guestName) {
    if (lobby.inGame) {
      connWrap.send({ type: "join_error", message: "このルームはすでに対局中です。" });
      return -1;
    }
    let freeSeat = -1;
    for (let s = 1; s <= 3; s++) {
      if (!lobby.seats[s].isHuman) {
        freeSeat = s;
        break;
      }
    }
    if (freeSeat < 0) {
      connWrap.send({ type: "join_error", message: "ルームが満員（4名）です。" });
      return -1;
    }

    const usedIds = lobby.seats.filter(function (x) { return x.charSpec; }).map(function (x) { return x.charSpec.id; });
    const gChar = MJ.pickRandomOpponent ? MJ.pickRandomOpponent("friend", usedIds) : null;
    const cleanName = String(guestName || "").trim().slice(0, 10) || ("友達" + freeSeat);

    lobby.seats[freeSeat] = {
      seat: freeSeat,
      isHuman: true,
      isHost: false,
      name: cleanName,
      aiLevel: null,
      charSpec: gChar,
      connected: true
    };
    guestConns[freeSeat] = connWrap;

    connWrap.send({
      type: "join_ok",
      seat: freeSeat,
      lobby: lobby
    });
    broadcastLobbyState();
    renderLobbyUI();
    setStatusText("🎉 " + cleanName + " さんが入室しました！", "ok");
    if (MJ.Sound) MJ.Sound.playSelect();
    return freeSeat;
  }

  function handleGuestDisconnect(seatIdx) {
    if (role !== "host" || seatIdx < 1 || seatIdx > 3) return;
    const prevName = lobby.seats[seatIdx] ? lobby.seats[seatIdx].name : ("席" + seatIdx);
    delete guestConns[seatIdx];

    if (lobby.inGame) {
      // 対局中切断 → AIがシームレスに引き継ぐ！
      if (lobby.seats[seatIdx]) {
        lobby.seats[seatIdx].isHuman = false;
        lobby.seats[seatIdx].connected = false;
        lobby.seats[seatIdx].aiLevel = lobby.aiFillLevel || "friend";
      }
      if (MJ.GameMP && MJ.GameMP.onHostGuestDisconnected) {
        MJ.GameMP.onHostGuestDisconnected(seatIdx, prevName, lobby.aiFillLevel || "friend");
      }
      broadcastLobbyState();
      return;
    }

    // ロビー待機中の離脱 → 空き席（AI補完）に戻す
    const usedIds = lobby.seats.filter(function (x, i) { return i !== seatIdx && x.charSpec; }).map(function (x) { return x.charSpec.id; });
    const aiChar = MJ.pickRandomOpponent ? MJ.pickRandomOpponent(lobby.aiFillLevel, usedIds) : null;
    lobby.seats[seatIdx] = {
      seat: seatIdx,
      isHuman: false,
      isHost: false,
      name: aiChar ? aiChar.name : ("AI-" + seatIdx),
      aiLevel: lobby.aiFillLevel,
      charSpec: aiChar,
      connected: false
    };
    broadcastLobbyState();
    renderLobbyUI();
    setStatusText(prevName + " さんが退室しました。", "info");
  }

  function broadcastLobbyState() {
    if (role !== "host") return;
    sendToAllGuests({ type: "lobby_state", lobby: lobby });
  }

  function sendToGuest(seatIdx, msg) {
    const c = guestConns[seatIdx];
    if (c && c.isOpen()) {
      try { c.send(msg); } catch (_) {}
    }
  }

  function sendToAllGuests(msg) {
    for (let s = 1; s <= 3; s++) {
      sendToGuest(s, msg);
    }
  }

  function sendGuestAction(msg) {
    if (role !== "guest" || !hostConn || !hostConn.isOpen()) return;
    try { hostConn.send(msg); } catch (_) {}
  }

  // ========================================================================
  // 接続確立：ホスト作成 ＆ ゲスト参加（PeerJS / ?mp_sim=1 BroadcastChannel）
  // ========================================================================
  function teardownConnections() {
    if (simChannel) {
      try {
        if (role === "guest" && mySeat > 0) {
          simChannel.postMessage({ _from: simClientId, _to: "host", type: "_sim_bye", seat: mySeat });
        } else if (role === "host") {
          simChannel.postMessage({ _from: "host", _to: "all", type: "_sim_host_close" });
        }
        simChannel.close();
      } catch (_) {}
      simChannel = null;
    }
    Object.keys(guestConns).forEach(function (k) {
      try { guestConns[k].close(); } catch (_) {}
    });
    guestConns = {};
    if (hostConn) {
      try { hostConn.close(); } catch (_) {}
      hostConn = null;
    }
    if (peer) {
      try { peer.destroy(); } catch (_) {}
      peer = null;
    }
  }

  function createHostRoom(opts) {
    teardownConnections();
    const code = sanitizeCode(opts.roomCode) || generateRoomCode();
    const hostName = String(opts.name || "").trim().slice(0, 10) || "ホスト";
    savePlayerName(hostName);

    role = "host";
    roomCode = code;
    mySeat = 0;
    myName = hostName;
    initHostLobby(code, hostName, opts.gameType, opts.allowAssistant, opts.aiFillLevel);
    renderLobbyUI();
    setStatusText("ルームを開設中…（合言葉：" + code + "）", "info");

    if (isSimMode) {
      openSimHost(code);
      return;
    }

    ensurePeerJsLoaded().then(function () {
      const peerId = PEER_PREFIX + code;
      peer = new window.Peer(peerId, {
        debug: 1,
        config: { iceServers: ICE_SERVERS }
      });

      peer.on("open", function () {
        setStatusText("✅ ルーム準備完了！合言葉「" + code + "」を友達に伝えてください。", "ok");
        renderLobbyUI();
      });

      peer.on("connection", function (conn) {
        let assignedSeat = -1;
        const wrap = {
          send: function (data) { if (conn.open) conn.send(data); },
          isOpen: function () { return Boolean(conn && conn.open); },
          close: function () { try { conn.close(); } catch (_) {} }
        };

        conn.on("data", function (msg) {
          if (!msg || typeof msg !== "object") return;
          if (msg.type === "join") {
            assignedSeat = allocateSeatForGuest(wrap, msg.name);
            return;
          }
          if (assignedSeat >= 1 && assignedSeat <= 3) {
            handleGuestMessageOnHost(assignedSeat, msg);
          }
        });

        conn.on("close", function () {
          if (assignedSeat >= 1) handleGuestDisconnect(assignedSeat);
        });
        conn.on("error", function () {
          if (assignedSeat >= 1) handleGuestDisconnect(assignedSeat);
        });
      });

      peer.on("error", function (err) {
        const msg = err && err.type === "unavailable-id"
          ? "合言葉「" + code + "」は現在使用中です。別の合言葉で作成してください。"
          : "通信エラー：" + (err && err.message ? err.message : "接続に失敗しました");
        setStatusText("⚠ " + msg, "err");
      });
    }).catch(function (err) {
      role = "offline";
      renderLobbyUI();
      setStatusText("⚠ " + (err && err.message ? err.message : "通信準備に失敗しました"), "err");
    });
  }

  function joinRoomAsGuest(opts) {
    teardownConnections();
    const code = sanitizeCode(opts.roomCode);
    if (!code) {
      setStatusText("⚠ 友達から教えてもらった合言葉（ルームID）を入力してください。", "err");
      return;
    }
    const guestName = String(opts.name || "").trim().slice(0, 10) || "ゲスト";
    savePlayerName(guestName);

    role = "guest";
    roomCode = code;
    mySeat = -1;
    myName = guestName;
    lobby = { roomCode: code, gameType: "tonpu", allowAssistant: true, aiFillLevel: "friend", inGame: false, seats: [] };
    renderLobbyUI();
    setStatusText("🔄 ルーム「" + code + "」に接続中…", "info");

    if (isSimMode) {
      openSimGuest(code, guestName);
      return;
    }

    ensurePeerJsLoaded().then(function () {
      peer = new window.Peer(undefined, {
        debug: 1,
        config: { iceServers: ICE_SERVERS }
      });

      peer.on("open", function () {
        const conn = peer.connect(PEER_PREFIX + code, { reliable: true });
        hostConn = {
          send: function (data) { if (conn.open) conn.send(data); },
          isOpen: function () { return Boolean(conn && conn.open); },
          close: function () { try { conn.close(); } catch (_) {} }
        };

        conn.on("open", function () {
          conn.send({ type: "join", name: guestName });
        });

        conn.on("data", function (msg) {
          handleHostMessageOnGuest(msg);
        });

        conn.on("close", function () {
          onHostClosedForGuest();
        });
        conn.on("error", function () {
          setStatusText("⚠ ホストとの接続が切れました。", "err");
        });
      });

      peer.on("error", function (err) {
        const msg = err && err.type === "peer-unavailable"
          ? "合言葉「" + code + "」のルームが見つかりません。ホストがルーム作成済みか確認してください。"
          : "接続エラー：" + (err && err.message ? err.message : "接続に失敗しました");
        role = "offline";
        renderLobbyUI();
        setStatusText("⚠ " + msg, "err");
      });
    }).catch(function (err) {
      role = "offline";
      renderLobbyUI();
      setStatusText("⚠ " + (err && err.message ? err.message : "通信準備に失敗しました"), "err");
    });
  }

  // ---------------- BroadcastChannel シミュレーション（?mp_sim=1 自動QA用） ----------------
  function openSimHost(code) {
    simChannel = new BroadcastChannel("inaba-mj-sim-" + code);
    const clientSeats = {};
    simChannel.onmessage = function (ev) {
      const m = ev.data;
      if (!m || m._to !== "host") return;
      if (m.type === "join") {
        const cid = m._from;
        const wrap = {
          send: function (data) {
            if (!simChannel) return;
            simChannel.postMessage(Object.assign({ _from: "host", _to: cid }, data));
          },
          isOpen: function () { return Boolean(simChannel); },
          close: function () {}
        };
        const seat = allocateSeatForGuest(wrap, m.name);
        if (seat >= 1) clientSeats[cid] = seat;
        return;
      }
      if (m.type === "_sim_bye") {
        const seat = clientSeats[m._from] || m.seat;
        if (seat >= 1) {
          delete clientSeats[m._from];
          handleGuestDisconnect(seat);
        }
        return;
      }
      const seat = clientSeats[m._from];
      if (seat >= 1) handleGuestMessageOnHost(seat, m);
    };
    setStatusText("✅ [ローカルテスト] ルーム「" + code + "」準備完了！", "ok");
    renderLobbyUI();
  }

  function openSimGuest(code, guestName) {
    simChannel = new BroadcastChannel("inaba-mj-sim-" + code);
    hostConn = {
      send: function (data) {
        if (!simChannel) return;
        simChannel.postMessage(Object.assign({ _from: simClientId, _to: "host" }, data));
      },
      isOpen: function () { return Boolean(simChannel); },
      close: function () {}
    };
    simChannel.onmessage = function (ev) {
      const m = ev.data;
      if (!m || (m._to !== simClientId && m._to !== "all")) return;
      if (m.type === "_sim_host_close") {
        onHostClosedForGuest();
        return;
      }
      handleHostMessageOnGuest(m);
    };
    hostConn.send({ type: "join", name: guestName });
  }

  // ========================================================================
  // メッセージハンドラ（ホスト／ゲスト）
  // ========================================================================
  function handleGuestMessageOnHost(seatIdx, msg) {
    if (!msg || typeof msg !== "object") return;
    if (MJ.GameMP && MJ.GameMP.onHostReceiveGuestAction) {
      MJ.GameMP.onHostReceiveGuestAction(seatIdx, msg);
    }
  }

  function handleHostMessageOnGuest(msg) {
    if (!msg || typeof msg !== "object") return;
    if (msg.type === "join_error") {
      role = "offline";
      teardownConnections();
      renderLobbyUI();
      setStatusText("⚠ " + (msg.message || "入室できませんでした"), "err");
      return;
    }
    if (msg.type === "join_ok") {
      mySeat = msg.seat;
      lobby = msg.lobby || lobby;
      setStatusText("✅ ルーム「" + roomCode + "」に入室しました！ホストの開始を待っています…", "ok");
      renderLobbyUI();
      if (MJ.Sound) MJ.Sound.playSelect();
      return;
    }
    if (msg.type === "lobby_state") {
      lobby = msg.lobby || lobby;
      renderLobbyUI();
      return;
    }
    if (msg.type === "state_sync") {
      lobby.inGame = true;
      closeLobbyModal();
      if (el("setupModal")) el("setupModal").classList.remove("is-open");
      if (MJ.GameMP && MJ.GameMP.onGuestStateSync) {
        MJ.GameMP.onGuestStateSync(msg.snap);
      }
      return;
    }
    if (msg.type === "fx") {
      if (MJ.GameMP && MJ.GameMP.onGuestFx) {
        MJ.GameMP.onGuestFx(msg);
      }
      return;
    }
    if (msg.type === "round_result") {
      if (MJ.GameMP && MJ.GameMP.onGuestRoundResult) {
        MJ.GameMP.onGuestRoundResult(msg.payload);
      }
      return;
    }
    if (msg.type === "match_end_lobby") {
      lobby.inGame = false;
      if (el("resultModal")) el("resultModal").classList.remove("is-open");
      openLobbyModal();
      renderLobbyUI();
      setStatusText("対局が終了しました。ロビーに戻りました。", "info");
      return;
    }
  }

  function onHostClosedForGuest() {
    if (role !== "guest") return;
    role = "offline";
    mySeat = 0;
    lobby.inGame = false;
    teardownConnections();
    if (MJ.GameMP && MJ.GameMP.onGuestDisconnectedFromHost) {
      MJ.GameMP.onGuestDisconnectedFromHost();
    }
    openLobbyModal();
    renderLobbyUI();
    setStatusText("⚠ ホストがルームを閉じました。新しいルームを作るか参加してください。", "err");
  }

  function leaveRoom() {
    teardownConnections();
    role = "offline";
    roomCode = "";
    mySeat = 0;
    lobby.inGame = false;
    lobby.seats = [];
    if (MJ.GameMP && MJ.GameMP.onLeaveMultiplayer) {
      MJ.GameMP.onLeaveMultiplayer();
    }
    renderLobbyUI();
    setStatusText("ルームから退室しました。", "info");
  }

  function startMultiplayerMatchFromHost() {
    if (role !== "host") return;
    lobby.inGame = true;
    broadcastLobbyState();
    closeLobbyModal();
    if (el("setupModal")) el("setupModal").classList.remove("is-open");
    if (MJ.GameMP && MJ.GameMP.startHostMatch) {
      MJ.GameMP.startHostMatch(lobby);
    }
  }

  // ========================================================================
  // ロビーモーダルUI制御
  // ========================================================================
  function openLobbyModal(prefillCode) {
    const modal = el("mpModal");
    if (!modal) return;
    const saved = loadSavedName();
    if (el("mpPlayerName") && !el("mpPlayerName").value && saved) {
      el("mpPlayerName").value = saved;
    }
    if (prefillCode && role === "offline") {
      if (el("mpJoinCodeInput")) el("mpJoinCodeInput").value = sanitizeCode(prefillCode);
      switchMpModeTab("join");
    }
    renderLobbyUI();
    modal.classList.add("is-open");
  }

  function closeLobbyModal() {
    const modal = el("mpModal");
    if (modal) modal.classList.remove("is-open");
  }

  function switchMpModeTab(tab) {
    const isJoin = tab === "join";
    if (el("mpCreatePane")) el("mpCreatePane").style.display = isJoin ? "none" : "block";
    if (el("mpJoinPane")) el("mpJoinPane").style.display = isJoin ? "block" : "none";
    document.querySelectorAll("#mpModeTabs .dojo-tab-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.tab === tab);
    });
  }

  function renderLobbyUI() {
    const entryArea = el("mpEntryArea");
    const roomArea = el("mpRoomArea");
    const inRoom = role === "host" || role === "guest";

    if (entryArea) entryArea.style.display = inRoom ? "none" : "block";
    if (roomArea) roomArea.style.display = inRoom ? "block" : "none";

    // HUDのマルチプレイバッジも更新
    const hudPill = el("hudMpPill");
    if (hudPill) {
      if (inRoom) {
        hudPill.style.display = "inline-flex";
        hudPill.textContent = "👥 友達対戦：" + roomCode + (lobby.allowAssistant ? "" : "（ガチ卓）");
      } else {
        hudPill.style.display = "none";
      }
    }

    if (!inRoom) return;

    if (el("mpRoomCodeBadge")) el("mpRoomCodeBadge").textContent = roomCode;
    const gLabel = lobby.gameType === "hanchan" ? "半荘戦（8局）" : lobby.gameType === "ikkyoku" ? "一局戦（1局）" : "東風戦（4局）";
    const ruleTag = gLabel +
      "　｜　" + (lobby.allowAssistant ? "✨ アシスタント許可（練習卓）" : "🔒 アシスタント禁止（ガチ卓）");
    if (el("mpRoomRuleSummary")) el("mpRoomRuleSummary").textContent = ruleTag;

    // 4席リスト描画
    const grid = el("mpSeatGrid");
    if (grid) {
      grid.innerHTML = "";
      const seatLabels = ["東家（ホスト）", "南家", "西家", "北家"];
      for (let i = 0; i < 4; i++) {
        const s = lobby.seats[i] || { seat: i, isHuman: false, name: "空き席（AI）", aiLevel: lobby.aiFillLevel || "friend" };
        const isMe = (role === "host" && i === 0) || (role === "guest" && i === mySeat);
        const card = document.createElement("div");
        card.className = "mp-seat-card" + (s.isHuman ? " is-human" : " is-ai") + (isMe ? " is-me" : "");

        const badgeTxt = s.isHost
          ? "👑 ホスト"
          : s.isHuman
            ? (isMe ? "👤 あなた" : "👤 友達")
            : ("🤖 " + (MJ.AI_LEVELS && MJ.AI_LEVELS[s.aiLevel] ? MJ.AI_LEVELS[s.aiLevel].label : "AI補完"));

        card.innerHTML =
          `<div class="mp-seat-top">` +
            `<span class="mp-seat-pos">${seatLabels[i]}</span>` +
            `<span class="mp-seat-badge">${badgeTxt}</span>` +
          `</div>` +
          `<div class="mp-seat-name">${escapeHtml(s.name || "—")}</div>` +
          `<div class="mp-seat-sub">${s.isHuman ? "参加済み" : "友達が来なければAIが自動で参加"}</div>`;
        grid.appendChild(card);
      }
    }

    const hostControls = el("mpHostControls");
    const guestWait = el("mpGuestWaitNote");
    if (hostControls) hostControls.style.display = role === "host" ? "flex" : "none";
    if (guestWait) guestWait.style.display = role === "guest" ? "block" : "none";

    const humanCount = lobby.seats.filter(function (s) { return s && s.isHuman; }).length;
    const startBtn = el("btnMpStartMatch");
    if (startBtn) {
      startBtn.textContent = "🀄 対局スタート！（人間 " + humanCount + "人 ＋ AI " + (4 - humanCount) + "人）";
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyInviteLink() {
    if (!roomCode) return;
    let urlText = "合言葉：" + roomCode;
    if (location.protocol === "https:" || location.protocol === "http:") {
      const base = location.origin + location.pathname;
      urlText = base + "?room=" + encodeURIComponent(roomCode);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(urlText).then(function () {
        setStatusText("📋 招待リンク／合言葉をコピーしました！（" + roomCode + "）", "ok");
      }).catch(function () {
        setStatusText("合言葉「" + roomCode + "」を友達に伝えてください！", "info");
      });
    } else {
      setStatusText("合言葉「" + roomCode + "」を友達に伝えてください！", "info");
    }
  }

  function checkUrlRoomInvite() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const r = sanitizeCode(params.get("room") || "");
      if (r) {
        if (el("mpJoinCodeInput")) el("mpJoinCodeInput").value = r;
        switchMpModeTab("join");
        const gate = el("passGateOverlay");
        if (!gate || !gate.classList.contains("is-open")) {
          openLobbyModal(r);
        }
      }
    } catch (_) {}
  }

  function bindEvents() {
    ["btnOpenMpSetup", "hudMpPill"].forEach(function (id) {
      const b = el(id);
      if (b) b.addEventListener("click", function () { openLobbyModal(); });
    });
    if (el("btnCloseMp")) el("btnCloseMp").addEventListener("click", closeLobbyModal);

    document.querySelectorAll("#mpModeTabs .dojo-tab-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchMpModeTab(b.dataset.tab); });
    });

    if (el("btnMpCreateRoom")) {
      el("btnMpCreateRoom").addEventListener("click", function () {
        createHostRoom({
          name: el("mpPlayerName") ? el("mpPlayerName").value : "ホスト",
          roomCode: el("mpCustomCodeInput") ? el("mpCustomCodeInput").value : "",
          gameType: el("mpGameType") ? el("mpGameType").value : "tonpu",
          allowAssistant: el("mpAllowAssistant") ? el("mpAllowAssistant").value === "allow" : true,
          aiFillLevel: el("mpAiFillLevel") ? el("mpAiFillLevel").value : "friend"
        });
      });
    }

    if (el("btnMpJoinRoom")) {
      el("btnMpJoinRoom").addEventListener("click", function () {
        joinRoomAsGuest({
          name: el("mpPlayerName") ? el("mpPlayerName").value : "ゲスト",
          roomCode: el("mpJoinCodeInput") ? el("mpJoinCodeInput").value : ""
        });
      });
    }

    if (el("mpJoinCodeInput")) {
      el("mpJoinCodeInput").addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          if (el("btnMpJoinRoom")) el("btnMpJoinRoom").click();
        }
      });
    }

    if (el("btnMpCopyInvite")) el("btnMpCopyInvite").addEventListener("click", copyInviteLink);
    if (el("btnMpStartMatch")) el("btnMpStartMatch").addEventListener("click", startMultiplayerMatchFromHost);
    if (el("btnMpLeaveRoom")) el("btnMpLeaveRoom").addEventListener("click", leaveRoom);

    if (el("mpHostAiLevelLive")) {
      el("mpHostAiLevelLive").addEventListener("change", function (e) {
        if (role !== "host") return;
        lobby.aiFillLevel = e.target.value;
        refreshAiFillSeats();
      });
    }

    const saved = loadSavedName();
    if (el("mpPlayerName") && saved) el("mpPlayerName").value = saved;
    checkUrlRoomInvite();
  }

  window.addEventListener("DOMContentLoaded", bindEvents);

  MJ.MP = {
    getRole: function () { return role; },
    getRoomCode: function () { return roomCode; },
    getMySeat: function () { return mySeat; },
    getLobby: function () { return lobby; },
    isMultiplayer: function () { return role === "host" || role === "guest"; },
    isHost: function () { return role === "host"; },
    isGuest: function () { return role === "guest"; },
    openLobby: openLobbyModal,
    closeLobby: closeLobbyModal,
    createHostRoom: createHostRoom,
    joinRoomAsGuest: joinRoomAsGuest,
    startHostMatch: startMultiplayerMatchFromHost,
    leaveRoom: leaveRoom,
    sendToGuest: sendToGuest,
    sendToAllGuests: sendToAllGuests,
    sendGuestAction: sendGuestAction,
    setInGame: function (flag) {
      lobby.inGame = Boolean(flag);
      if (role === "host") broadcastLobbyState();
    }
  };
})();
