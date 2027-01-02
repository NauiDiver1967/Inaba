/**
 * 対戦相手40名（各レベル男女5名・4x高解像度透過PNG）＆
 * 個性豊かなしゃべり方をする4名のアシスタントキャラクター管理
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  // ============================================================
  // 1. 各レベル 男女別5名ずつ（計40名）の対戦相手ロスター
  // ============================================================
  MJ.OPPONENT_ROSTER = {
    beginner: [
      { id: "beg_m1", name: "けんた", gender: "male", img: "assets/opponents/beg_m1.png" },
      { id: "beg_m2", name: "ゆうき", gender: "male", img: "assets/opponents/beg_m2.png" },
      { id: "beg_m3", name: "そうた", gender: "male", img: "assets/opponents/beg_m3.png" },
      { id: "beg_m4", name: "はるき", gender: "male", img: "assets/opponents/beg_m4.png" },
      { id: "beg_m5", name: "りく", gender: "male", img: "assets/opponents/beg_m5.png" },
      { id: "beg_f1", name: "ゆい", gender: "female", img: "assets/opponents/beg_f1.png" },
      { id: "beg_f2", name: "あおい", gender: "female", img: "assets/opponents/beg_f2.png" },
      { id: "beg_f3", name: "ひな", gender: "female", img: "assets/opponents/beg_f3.png" },
      { id: "beg_f4", name: "さくら", gender: "female", img: "assets/opponents/beg_f4.png" },
      { id: "beg_f5", name: "ここな", gender: "female", img: "assets/opponents/beg_f5.png" }
    ],
    friend: [
      { id: "fri_m1", name: "カズキ", gender: "male", img: "assets/opponents/fri_m1.png" },
      { id: "fri_m2", name: "りょう", gender: "male", img: "assets/opponents/fri_m2.png" },
      { id: "fri_m3", name: "たくみ", gender: "male", img: "assets/opponents/fri_m3.png" },
      { id: "fri_m4", name: "だいき", gender: "male", img: "assets/opponents/fri_m4.png" },
      { id: "fri_m5", name: "しょうた", gender: "male", img: "assets/opponents/fri_m5.png" },
      { id: "fri_f1", name: "みほ", gender: "female", img: "assets/opponents/fri_f1.png" },
      { id: "fri_f2", name: "レイ", gender: "female", img: "assets/opponents/fri_f2.png" },
      { id: "fri_f3", name: "ななみ", gender: "female", img: "assets/opponents/fri_f3.png" },
      { id: "fri_f4", name: "かえで", gender: "female", img: "assets/opponents/fri_f4.png" },
      { id: "fri_f5", name: "ちひろ", gender: "female", img: "assets/opponents/fri_f5.png" }
    ],
    veteran: [
      { id: "vet_m1", name: "佐藤 健一", gender: "male", img: "assets/opponents/vet_m1.png" },
      { id: "vet_m2", name: "渡辺 剛", gender: "male", img: "assets/opponents/vet_m2.png" },
      { id: "vet_m3", name: "高橋 誠", gender: "male", img: "assets/opponents/vet_m3.png" },
      { id: "vet_m4", name: "中村 浩二", gender: "male", img: "assets/opponents/vet_m4.png" },
      { id: "vet_m5", name: "小林 隆", gender: "male", img: "assets/opponents/vet_m5.png" },
      { id: "vet_f1", name: "メイ", gender: "female", img: "assets/opponents/vet_f1.png" },
      { id: "vet_f2", name: "鈴木 涼子", gender: "female", img: "assets/opponents/vet_f2.png" },
      { id: "vet_f3", name: "山本 沙織", gender: "female", img: "assets/opponents/vet_f3.png" },
      { id: "vet_f4", name: "伊藤 美咲", gender: "female", img: "assets/opponents/vet_f4.png" },
      { id: "vet_f5", name: "加藤 玲子", gender: "female", img: "assets/opponents/vet_f5.png" }
    ],
    pro: [
      { id: "pro_m1", name: "鳳凰 誠", gender: "male", img: "assets/opponents/pro_m1.png" },
      { id: "pro_m2", name: "玄人 源三", gender: "male", img: "assets/opponents/pro_m2.png" },
      { id: "pro_m3", name: "龍崎 蓮", gender: "male", img: "assets/opponents/pro_m3.png" },
      { id: "pro_m4", name: "氷室 雅也", gender: "male", img: "assets/opponents/pro_m4.png" },
      { id: "pro_m5", name: "神崎 慶", gender: "male", img: "assets/opponents/pro_m5.png" },
      { id: "pro_f1", name: "雀聖 玲奈", gender: "female", img: "assets/opponents/pro_f1.png" },
      { id: "pro_f2", name: "白鳥 冴子", gender: "female", img: "assets/opponents/pro_f2.png" },
      { id: "pro_f3", name: "九条 凛", gender: "female", img: "assets/opponents/pro_f3.png" },
      { id: "pro_f4", name: "紫苑 麗華", gender: "female", img: "assets/opponents/pro_f4.png" },
      { id: "pro_f5", name: "天宮 翠", gender: "female", img: "assets/opponents/pro_f5.png" }
    ],
    janki: [
      {
        id: "janki_yamachan",
        name: "AI雀鬼やまちゃん",
        gender: "male",
        img: "assets/opponents/janki_yamachan_calm.png",
        oniImg: "assets/opponents/janki_yamachan_oni.png",
        isJanki: true
      }
    ]
  };

  MJ.getOpponentById = function (charId) {
    const levels = Object.keys(MJ.OPPONENT_ROSTER);
    for (let i = 0; i < levels.length; i++) {
      const arr = MJ.OPPONENT_ROSTER[levels[i]];
      for (let j = 0; j < arr.length; j++) {
        if (arr[j].id === charId) return arr[j];
      }
    }
    return MJ.OPPONENT_ROSTER.friend[0];
  };

  MJ.pickRandomOpponent = function (levelId, excludeIds) {
    const pool = MJ.OPPONENT_ROSTER[levelId] || MJ.OPPONENT_ROSTER.friend;
    const ex = new Set(excludeIds || []);
    const avail = pool.filter(function (c) { return !ex.has(c.id); });
    const list = avail.length > 0 ? avail : pool;
    let idx = 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      idx = buf[0] % list.length;
    } else {
      idx = Math.floor(Math.random() * list.length);
    }
    return list[idx];
  };

  MJ.renderStickFigureSvg = function (levelId, seatPos, charSpec) {
    const pos = seatPos || "top";
    const lv = levelId || "friend";
    const c = charSpec || (MJ.OPPONENT_ROSTER[lv] && MJ.OPPONENT_ROSTER[lv][0]) || MJ.OPPONENT_ROSTER.friend[0];
    const isPro = lv === "pro";
    const isJanki = lv === "janki" || Boolean(c && c.isJanki);

    if (isJanki) {
      const oniSrc = (c && c.oniImg) || "assets/opponents/janki_yamachan_oni.png";
      return (
        `<div class="opp-sprite-stage opp-pos-${pos} is-janki-boss">` +
        `<div class="opp-chair-back" aria-hidden="true"></div>` +
        `<div class="opp-janki-rays" aria-hidden="true"></div>` +
        `<div class="opp-janki-aura" aria-hidden="true"></div>` +
        `<div class="opp-sprite-body">` +
        `<img class="opp-sprite-img opp-sprite-img-calm" src="${c.img}" alt="${c.name}" draggable="false">` +
        `<img class="opp-sprite-img opp-sprite-img-oni" src="${oniSrc}" alt="${c.name}（鬼覚醒）" draggable="false">` +
        `<span class="opp-eye-glint opp-eye-glint-l" aria-hidden="true"></span>` +
        `<span class="opp-eye-glint opp-eye-glint-r" aria-hidden="true"></span>` +
        `</div>` +
        `<div class="opp-fx opp-fx-think" aria-hidden="true"><span></span><span></span><span></span></div>` +
        `<div class="opp-fx opp-fx-shock" aria-hidden="true">💧</div>` +
        `<div class="opp-fx opp-fx-win" aria-hidden="true">👹</div>` +
        `</div>`
      );
    }

    return (
      `<div class="opp-sprite-stage opp-pos-${pos}${isPro ? " is-pro-aura" : ""}">` +
      `<div class="opp-chair-back" aria-hidden="true"></div>` +
      (isPro ? `<div class="opp-pro-glow" aria-hidden="true"></div>` : "") +
      `<div class="opp-sprite-body">` +
      `<img class="opp-sprite-img" src="${c.img}" alt="${c.name}" draggable="false">` +
      `</div>` +
      `<div class="opp-fx opp-fx-think" aria-hidden="true"><span></span><span></span><span></span></div>` +
      `<div class="opp-fx opp-fx-shock" aria-hidden="true">💧</div>` +
      `<div class="opp-fx opp-fx-win" aria-hidden="true">✨</div>` +
      `</div>`
    );
  };

  MJ.setJankiAwaken = function (containerEl, active, durationMs) {
    if (!containerEl) return;
    const stage = containerEl.querySelector(".opp-sprite-stage.is-janki-boss");
    if (!stage) return;
    if (stage._oniTimer) {
      clearTimeout(stage._oniTimer);
      stage._oniTimer = null;
    }
    if (!active) {
      stage.classList.remove("is-oni-awakened", "is-oni-glint", "is-oni-shaking");
      return;
    }
    // 眼光フラッシュ＆気迫シェイクを再トリガーしつつ鬼顔へモーフィング
    stage.classList.remove("is-oni-glint", "is-oni-shaking");
    void stage.offsetWidth;
    stage.classList.add("is-oni-awakened", "is-oni-glint", "is-oni-shaking");
    setTimeout(function () {
      stage.classList.remove("is-oni-shaking");
    }, 560);
    if (durationMs && durationMs > 0) {
      stage._oniTimer = setTimeout(function () {
        stage.classList.remove("is-oni-awakened", "is-oni-glint", "is-oni-shaking");
        stage._oniTimer = null;
      }, durationMs);
    }
  };

  MJ.setStickFigurePose = function (containerEl, pose, durationMs) {
    if (!containerEl) return;
    const poses = ["sf-idle", "sf-thinking", "sf-draw", "sf-discard", "sf-call", "sf-shock", "sf-win"];
    poses.forEach(function (c) { containerEl.classList.remove(c); });
    containerEl.classList.add(pose || "sf-idle");
    if (containerEl._poseTimer) {
      clearTimeout(containerEl._poseTimer);
      containerEl._poseTimer = null;
    }
    if (durationMs && durationMs > 0) {
      containerEl._poseTimer = setTimeout(function () {
        poses.forEach(function (c) { containerEl.classList.remove(c); });
        containerEl.classList.add("sf-idle");
      }, durationMs);
    }
  };

  // ============================================================
  // 2. 4人の個性派アニメ・アシスタント（しゃべり方で差別化）
  // ============================================================
  const ASSISTANT_STORAGE_KEY = "mj_pc_assistant_v4";

  MJ.ASSISTANT_BODIES = {
    f_blazer: {
      id: "f_blazer",
      defaultName: "ナビちゃん",
      role: "丁寧・優等生コーチ",
      fullImg: "assets/assistant/full_f_blazer.png",
      exprs: {
        happy: "assets/assistant/full_f_blazer_happy.png",
        warn: "assets/assistant/full_f_blazer_warn.png",
        think: "assets/assistant/full_f_blazer_think.png"
      }
    },
    f_knit: {
      id: "f_knit",
      defaultName: "ほのか",
      role: "おっとり優しいお姉さん",
      fullImg: "assets/assistant/full_f_knit.png",
      exprs: {
        happy: "assets/assistant/full_f_knit_happy.png",
        warn: "assets/assistant/full_f_knit_think.png",
        think: "assets/assistant/full_f_knit_think.png"
      }
    },
    m_casual: {
      id: "m_casual",
      defaultName: "ハルト",
      role: "熱血フレンドリー兄貴系",
      fullImg: "assets/assistant/full_m_casual.png",
      exprs: {
        happy: "assets/assistant/full_m_casual_happy.png",
        warn: "assets/assistant/full_m_casual_warn.png",
        think: "assets/assistant/full_m_casual_think.png"
      }
    },
    m_suit: {
      id: "m_suit",
      defaultName: "レイジ",
      role: "理論派・クール参謀",
      fullImg: "assets/assistant/full_m_suit.png",
      exprs: {}
    }
  };

  const DEFAULT_PROFILE = {
    bodyId: "f_blazer",
    name: "ナビちゃん"
  };

  let profile = loadProfile();

  function loadProfile() {
    try {
      const raw = localStorage.getItem(ASSISTANT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && MJ.ASSISTANT_BODIES[parsed.bodyId]) {
          return Object.assign({}, DEFAULT_PROFILE, parsed);
        }
      }
    } catch (_) {}
    return Object.assign({}, DEFAULT_PROFILE);
  }

  function saveProfile(next) {
    const bodyId = next && MJ.ASSISTANT_BODIES[next.bodyId] ? next.bodyId : "f_blazer";
    const defName = MJ.ASSISTANT_BODIES[bodyId].defaultName;
    profile = {
      bodyId,
      name: (next && next.name ? String(next.name).trim() : "") || defName
    };
    try {
      localStorage.setItem(ASSISTANT_STORAGE_KEY, JSON.stringify(profile));
    } catch (_) {}
    return profile;
  }

  MJ.renderAssistantSvg = function (customProfile) {
    const p = Object.assign({}, DEFAULT_PROFILE, customProfile || profile);
    const body = MJ.ASSISTANT_BODIES[p.bodyId] || MJ.ASSISTANT_BODIES.f_blazer;
    const exprs = body.exprs || {};
    const flags =
      (exprs.happy ? " has-expr-happy" : "") +
      (exprs.warn ? " has-expr-warn" : "") +
      (exprs.think ? " has-expr-think" : "");

    return (
      `<div class="asst-stage-figure${flags}">` +
      `<div class="asst-body-anim">` +
      `<img class="asst-full-img asst-expr-calm" src="${body.fullImg}" alt="${p.name}" draggable="false">` +
      (exprs.happy ? `<img class="asst-full-img asst-expr-happy" src="${exprs.happy}" alt="" aria-hidden="true" draggable="false">` : "") +
      (exprs.warn ? `<img class="asst-full-img asst-expr-warn" src="${exprs.warn}" alt="" aria-hidden="true" draggable="false">` : "") +
      (exprs.think ? `<img class="asst-full-img asst-expr-think" src="${exprs.think}" alt="" aria-hidden="true" draggable="false">` : "") +
      `</div>` +
      `<div class="asst-fx-badge asst-fx-sparkle" aria-hidden="true">✨</div>` +
      `<div class="asst-fx-badge asst-fx-warn" aria-hidden="true"><span class="asst-fx-flip">💦</span></div>` +
      `<div class="asst-fx-badge asst-fx-think" aria-hidden="true"><span class="asst-fx-flip">💭</span></div>` +
      `</div>`
    );
  };

  MJ.AssistantAvatar = {
    getProfile: function () {
      return Object.assign({}, profile);
    },
    saveProfile: saveProfile,
    resetToDefault: function () {
      return saveProfile(Object.assign({}, DEFAULT_PROFILE));
    },
    renderInto: function (containerEl, mood, customProfile) {
      if (!containerEl) return;
      containerEl.innerHTML = MJ.renderAssistantSvg(customProfile || profile);
      MJ.AssistantAvatar.setMood(containerEl, mood || "calm");
    },
    setMood: function (containerEl, mood) {
      if (!containerEl) return;
      const moods = ["mood-calm", "mood-think", "mood-push", "mood-warn", "mood-riichi", "mood-celebrate"];
      moods.forEach(function (m) { containerEl.classList.remove(m); });
      containerEl.classList.add("mood-" + (mood || "calm"));
    }
  };
})();
