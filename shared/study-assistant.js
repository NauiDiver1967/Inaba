/**
 * ✨ Inaba 共通学習アシスタント部品（ナビちゃん・ほのか・ハルト・レイジ）
 * - 英語・理科・国語・数学・社会・運転免許など全学習ページで共通利用可能
 * - つまずいた時の「💡 ヒント出し」／正解時の「✨ お祝いリアクション」／不正解時の「💦 励ましフォロー」
 * - キャラクター選択＆ON/OFF（折りたたみ）設定は全教科ページ間で localStorage 共有
 * - 既存の学習ページに <script src=".../shared/study-assistant.js" defer></script> を1行追加するだけで自動連動
 *   ＋ window.StudyAssistant API による明示的なカスタム連携にも対応
 */
(function () {
  "use strict";
  if (window.__INABA_STUDY_ASSISTANT_LOADED__) return;
  window.__INABA_STUDY_ASSISTANT_LOADED__ = true;

  const STORAGE_KEY = "inaba_study_assistant_v1";
  const MJ_AVATAR_KEY = "mj_assistant_avatar_v1";

  // 自身のスクリプトURLから shared/assistant/ への相対パスを自動解決（どの階層・file:/// でも動作）
  const BASE_DIR = (function () {
    try {
      const cur = document.currentScript;
      if (cur && cur.src) {
        return cur.src.replace(/[^\/?#]+(\?.*)?(#.*)?$/, "");
      }
      const scripts = document.querySelectorAll('script[src*="study-assistant.js"]');
      if (scripts.length > 0 && scripts[scripts.length - 1].src) {
        return scripts[scripts.length - 1].src.replace(/[^\/?#]+(\?.*)?(#.*)?$/, "");
      }
    } catch (_) {}
    return "./";
  })();

  const IS_ENGLISH_PAGE = (function () {
    try {
      const p = decodeURIComponent(location.pathname || "");
      return /English(\s|%20)Edu/i.test(p);
    } catch (_) {
      return /English/i.test(location.pathname || "");
    }
  })();

  // ========================================================================
  // 4人のアシスタントキャラクター ＆ 学習コーチ口調定義
  // ========================================================================
  const PERSONAS = {
    f_blazer: {
      id: "f_blazer",
      defaultName: "ナビちゃん",
      role: "丁寧・優等生コーチ",
      img: "assistant/full_f_blazer.png",
      sample: "「わからない時はいつでもヒントボタンを押してくださいね！一緒に頑張りましょう！」",
      greet: function (subj) { return subj + "のトレーニングですね！つまずいたら下の「💡ヒント」を押してくださいね♪"; },
      enGreetExtra: "英文や単語・熟語をなぞって選択すると、一般的な和訳もすぐにお伝えしますよ♪",
      transHead: "📖 和訳をお届けします！",
      transLoading: "少しお待ちくださいね、自然な和訳を調べています…",
      transOfflineNote: "オフラインのため語句ごとの和訳を表示しています（ネット接続時は全文を自然訳します）。",
      transNotFound: "辞書にない単語のようです。スペルを確認するか、ネット接続時にもう一度選択してみてくださいね。",
      correctHead: ["✨ 大正解です！", "🎉 お見事です！", "🌟 すばらしい！"],
      correctMsg: [
        "しっかり理解できていますよ！この調子で次も行きましょうね！",
        "バッチリ正解です！すごくいいペースですよ！",
        "お見事です！ポイントをしっかり押さえられていますね！"
      ],
      streakHead: function (n) { return "🔥 " + n + "問連続正解！すごいです！"; },
      streakMsg: function (n) { return n + "問連続で正解なんて素晴らしい集中力ですね！この勢いで全問制覇を目指しましょう！"; },
      wrongHead: ["💦 惜しいです！", "📘 ここで覚えましょう！"],
      wrongMsg: [
        "大丈夫ですよ！間違えたところこそ一番伸びるポイントです。解説をサッと確認しましょうね。",
        "おしいです！今確認しておけば、次に出たときは必ず正解できますよ！"
      ],
      hintHead: "💡 ヒントをお届けします！",
      hintPrefix: "ここがポイントですよ：",
      hintFallback: "問題文のキーワードや選択肢の違いに注目して、消去法で絞ってみましょうね！",
      finishHigh: function (p) { return "🎉 正答率 " + p + "%！本当に素晴らしい結果です！自信を持ってくださいね！"; },
      finishMid: function (p) { return "✨ 正答率 " + p + "%！よく頑張りました！間違えた問題だけ復習すると完璧になりますよ！"; },
      finishLow: function (p) { return "🌱 正答率 " + p + "%！お疲れさまでした！解説を見ながらもう一度チャレンジしてみましょうね！"; }
    },
    f_knit: {
      id: "f_knit",
      defaultName: "ほのか",
      role: "おっとり優しいお姉さん",
      img: "assistant/full_f_knit.png",
      sample: "「焦らなくて大丈夫よ♪ 迷ったらいつでもヒントを聞いてね♪」",
      greet: function (subj) { return subj + "のお勉強ね♪ 自分のペースでゆっくり進めていきましょうね♪"; },
      enGreetExtra: "英文や単語・熟語を選択すると、和訳もそっと教えてあげるわね♪",
      transHead: "📖 和訳はこちらよ♪",
      transLoading: "ちょっと待ってね、自然な和訳を調べているわよ…",
      transOfflineNote: "オフラインなので語句ごとの和訳よ♪（ネット接続時は全文を自然訳するわね）",
      transNotFound: "辞書に見当たらない言葉みたいね。ネットに繋がっているときにもう一度選んでみてね♪",
      correctHead: ["✨ 素敵！大正解よ♪", "🎉 やったわね♪", "🌸 よくできたわ♪"],
      correctMsg: [
        "きれいに解けたわね♪ どんどん身についてきているわよ♪",
        "大正解よ♪ その調子で楽しく続けていきましょうね♪",
        "まあ、お見事♪ とってもよく理解できているわよ♪"
      ],
      streakHead: function (n) { return "✨ " + n + "問連続正解よ♪ すごいわ！"; },
      streakMsg: function (n) { return "あら、" + n + "問連続で正解ね♪ とっても乗ってきているわよ♪"; },
      wrongHead: ["💦 あら、惜しかったわね", "🌷 大丈夫、次で覚えられるわよ♪"],
      wrongMsg: [
        "気にしなくて大丈夫よ♪ ここで解説を読んでおけばしっかり頭に残るわよ♪",
        "ちょっと難しかったわね♪ ゆっくり解説を見て、次につなげましょうね♪"
      ],
      hintHead: "💡 そっとヒントよ♪",
      hintPrefix: "注目ポイントはここよ♪ ",
      hintFallback: "焦らず問題文をもう一度読んで、大事な言葉に印をつけるイメージで考えてみてね♪",
      finishHigh: function (p) { return "🎉 正答率 " + p + "%なんて素敵すぎるわ♪ しっかりマスターできたわね♪"; },
      finishMid: function (p) { return "🌸 正答率 " + p + "%、よく頑張ったわね♪ 復習するとさらに安心よ♪"; },
      finishLow: function (p) { return "☕ 正答率 " + p + "%、お疲れさま♪ 少しずつ慣れていけば大丈夫よ♪"; }
    },
    m_casual: {
      id: "m_casual",
      defaultName: "ハルト",
      role: "熱血フレンドリー兄貴系",
      img: "assistant/full_m_casual.png",
      sample: "「よしっ、気合入れていくぜ！詰まったら遠慮なくヒント押せよ！」",
      greet: function (subj) { return "おう！" + subj + "の特訓だな！詰まったら下の「💡ヒント」押せよ、すぐ助けるぜ！"; },
      enGreetExtra: "英文や単語・熟語を選択すりゃ、すぐ和訳を出してやるぜ！",
      transHead: "📖 和訳だぜ！",
      transLoading: "ちょっと待ってろ、バッチリな和訳を調べてるぜ…",
      transOfflineNote: "オフラインだから語句ごとの和訳だぜ！（ネット接続時は全文を自然訳するぜ）",
      transNotFound: "辞書に載ってない単語みたいだな。ネット接続中にもう一回選択してみてくれ！",
      correctHead: ["🔥 よっしゃあ！正解だぜ！", "⚡ ナイス一撃！", "🎉 バッチリ決まったな！"],
      correctMsg: [
        "いいキレだな！その調子でガンガン解いていこうぜ！",
        "ナイス正解！もう完全にコツをつかんだな！",
        "完璧だぜ！次の問題もサクッと倒そうぜ！"
      ],
      streakHead: function (n) { return "🔥 " + n + "連勝中！！止まらねえな！"; },
      streakMsg: function (n) { return n + "問連続正解とかヤバすぎるぜ！全問正解いっちまおうぜ！！"; },
      wrongHead: ["💦 おっと惜しいぜ！", "💪 ここからが本番だぜ！"],
      wrongMsg: [
        "ドンマイ！今のミスで弱点が1個見つかったってことだ！解説チェックして次リベンジだぜ！",
        "惜しかったな！ここで覚えちまえば本番じゃ絶対落とさねえぜ！"
      ],
      hintHead: "💡 攻略ヒントだぜ！",
      hintPrefix: "ここを見ろ！ ",
      hintFallback: "迷ったらまず明らかに違う選択肢を消していけ！キーワードに注目だぜ！",
      finishHigh: function (p) { return "🏆 正答率 " + p + "%！！最強じゃねえか！よくやり切ったぜ！！"; },
      finishMid: function (p) { return "🔥 正答率 " + p + "%！いい勝負だったぜ！ミス問だけ復習すれば無敵だ！"; },
      finishLow: function (p) { return "💪 正答率 " + p + "%！ナイスチャレンジだ！もう1周すれば絶対スコア伸びるぜ！"; }
    },
    m_suit: {
      id: "m_suit",
      defaultName: "レイジ",
      role: "理論派・クール参謀",
      img: "assistant/full_m_suit.png",
      sample: "「要点さえ押さえれば難しくない。詰まったらヒントを活用してくれ。」",
      greet: function (subj) { return subj + "の演習を開始しよう。判断に迷ったら「💡ヒント」で要点を整理するといい。"; },
      enGreetExtra: "英文・単語・熟語を選択すれば、一般的な和訳を即座に表示しよう。",
      transHead: "📖 一般的な和訳だ。",
      transLoading: "和訳を解析中だ。少し待ってくれ…",
      transOfflineNote: "オフライン環境のため語句単位の訳を表示している（オンライン時は全文訳に対応）。",
      transNotFound: "ローカル辞書に該当語が見当たらない。オンライン環境で再度選択してみてくれ。",
      correctHead: ["✨ 正解だ。的確な判断だ。", "✔ 完璧だ。", "🎯 理論通りだ。"],
      correctMsg: [
        "正確に要点を見抜いている。この精度を維持しよう。",
        "良い解答だ。知識が確実に定着しているな。",
        "見事だ。次の問題へ進もう。"
      ],
      streakHead: function (n) { return "⚡ " + n + "問連続正解。素晴らしい精度だ。"; },
      streakMsg: function (n) { return n + "連勝か。完全に理解が仕上がってきているな。"; },
      wrongHead: ["💦 惜しいな。原因を確認しよう。", "📘 ここで修正しておけば問題ない。"],
      wrongMsg: [
        "誤答は最も価値あるデータだ。解説の根拠を1つだけ押さえて次へ進もう。",
        "わずかな見落としだ。正しい根拠を確認すれば次は確実に解ける。"
      ],
      hintHead: "💡 解答の糸口を示す。",
      hintPrefix: "着眼点はここだ： ",
      hintFallback: "問題文の条件語と例外表現を切り分けて整理すれば、正解は絞り込める。",
      finishHigh: function (p) { return "🏆 正答率 " + p + "%。非常に高い完成度だ。見事な結果だ。"; },
      finishMid: function (p) { return "✔ 正答率 " + p + "%。十分な水準だ。誤答だけ再確認しておこう。"; },
      finishLow: function (p) { return "📊 正答率 " + p + "%。弱点が可視化されたな。解説を踏まえて再挑戦しよう。"; }
    }
  };

  const PERSONA_ORDER = ["f_blazer", "f_knit", "m_casual", "m_suit"];

  // ========================================================================
  // プロフィール・設定保存（麻雀側で選んだキャラがあれば初期引き継ぎ）
  // ========================================================================
  function loadProfile() {
    let bodyId = "f_blazer";
    let name = "";
    let collapsed = window.innerWidth <= 720;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && PERSONAS[p.bodyId]) bodyId = p.bodyId;
        if (p && typeof p.name === "string") name = p.name.trim().slice(0, 12);
        if (p && typeof p.collapsed === "boolean") collapsed = p.collapsed;
      } else {
        // 初回は麻雀ページで選択済みのキャラ設定があれば自動引き継ぎ！
        const mjRaw = localStorage.getItem(MJ_AVATAR_KEY);
        if (mjRaw) {
          const mp = JSON.parse(mjRaw);
          if (mp && PERSONAS[mp.bodyId]) {
            bodyId = mp.bodyId;
            if (typeof mp.name === "string" && mp.name.trim()) name = mp.name.trim().slice(0, 12);
          }
        }
      }
    } catch (_) {}
    const defName = PERSONAS[bodyId].defaultName;
    return { bodyId: bodyId, name: name || defName, collapsed: collapsed };
  }

  let profile = loadProfile();

  function saveProfile() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (_) {}
  }

  function getPersona() {
    return PERSONAS[profile.bodyId] || PERSONAS.f_blazer;
  }

  function pickRand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function detectSubjectLabel() {
    const t = (document.title || "").replace(/｜.*$/, "").trim();
    const p = decodeURIComponent(location.pathname || "");
    if (p.indexOf("driving-license") >= 0) return "運転免許 学科";
    if (p.indexOf("English") >= 0) return t || "英語";
    if (p.indexOf("science") >= 0) return t || "理科";
    if (p.indexOf("Japanese") >= 0) return t || "国語";
    if (p.indexOf("math") >= 0) return t || "数学";
    if (p.indexOf("Geography") >= 0) return t || "地理";
    if (p.indexOf("history") >= 0) return t || "歴史";
    if (p.indexOf("social") >= 0) return t || "公民";
    return t || "学習";
  }

  // ========================================================================
  // スタイル＆DOM生成（ページ既存CSSと衝突しない isa- 名前空間）
  // ========================================================================
  function injectStyles() {
    if (document.getElementById("isaStyles")) return;
    const style = document.createElement("style");
    style.id = "isaStyles";
    style.textContent = `
      .isa-root {
        position: fixed;
        right: max(12px, env(safe-area-inset-right));
        bottom: max(12px, env(safe-area-inset-bottom));
        z-index: 9500;
        font-family: "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
        pointer-events: none;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
      }
      .isa-root.is-top-dock {
        top: max(68px, env(safe-area-inset-top));
        bottom: auto;
      }
      .isa-root.is-top-dock .isa-expanded {
        flex-direction: column-reverse;
      }
      .isa-root.is-top-dock .isa-bubble::after {
        bottom: auto;
        top: -10px;
        border-width: 0 8px 10px 8px;
        border-color: transparent transparent inherit transparent;
        border-bottom-color: inherit;
      }
      .isa-root.is-dragging .isa-avatar-box { cursor: grabbing; }
      .isa-root * { box-sizing: border-box; }
      .isa-dock {
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
      }
      .isa-root.is-collapsed .isa-expanded { display: none; }
      .isa-root:not(.is-collapsed) .isa-mini-fab { display: none; }

      .isa-expanded {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
      }

      /* 吹き出し */
      .isa-bubble {
        position: relative;
        width: 276px;
        max-width: calc(100vw - 24px);
        padding: 9px 12px;
        border-radius: 15px;
        background: rgba(255, 253, 248, 0.98);
        color: #1e293b;
        border: 2.5px solid #2563eb;
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.24), 0 0 0 1px rgba(255, 255, 255, 0.8);
        transition: border-color 0.2s ease, opacity 0.2s ease, transform 0.2s ease;
      }
      .isa-bubble.is-hidden { display: none; }
      .isa-bubble.is-pop { animation: isaBubblePop 0.3s cubic-bezier(0.22, 1, 0.36, 1); }
      .isa-bubble::after {
        content: "";
        position: absolute;
        bottom: -10px;
        right: 36px;
        border-width: 10px 8px 0 8px;
        border-style: solid;
        border-color: inherit;
        border-left-color: transparent;
        border-right-color: transparent;
      }
      .isa-bubble-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 3px;
      }
      .isa-head {
        font-size: 12.5px;
        font-weight: 900;
        color: #1d4ed8;
        line-height: 1.3;
      }
      .isa-bubble[data-mood="celebrate"] { border-color: #10b981; }
      .isa-bubble[data-mood="celebrate"] .isa-head { color: #047857; }
      .isa-bubble[data-mood="warn"] { border-color: #ef4444; }
      .isa-bubble[data-mood="warn"] .isa-head { color: #be123c; }
      .isa-bubble[data-mood="think"] { border-color: #f59e0b; }
      .isa-bubble[data-mood="think"] .isa-head { color: #b45309; }

      .isa-bub-close {
        border: none;
        background: rgba(148, 163, 184, 0.18);
        color: #475569;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        font-size: 11px;
        font-weight: 900;
        cursor: pointer;
        flex-shrink: 0;
        line-height: 1;
        padding: 0;
      }
      .isa-bub-close:hover { background: rgba(148, 163, 184, 0.35); }
      .isa-msg {
        font-size: 11.8px;
        line-height: 1.5;
        color: #334155;
        font-weight: 600;
        word-break: break-word;
      }

      /* 英語選択和訳カード */
      .isa-tr-box {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .isa-tr-src-row {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 6px;
        padding: 4px 7px;
        border-radius: 8px;
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.18);
      }
      .isa-tr-src {
        font-size: 11.4px;
        font-weight: 800;
        color: #1e3a8a;
        line-height: 1.38;
        word-break: break-word;
      }
      .isa-tr-speak {
        border: 1px solid rgba(37, 99, 235, 0.32);
        background: #ffffff;
        color: #1d4ed8;
        border-radius: 999px;
        padding: 2px 7px;
        font-size: 10.5px;
        font-weight: 800;
        cursor: pointer;
        flex-shrink: 0;
        font-family: inherit;
        line-height: 1.3;
      }
      .isa-tr-speak:hover { background: #eff6ff; }
      .isa-tr-ja {
        font-size: 12.6px;
        font-weight: 800;
        color: #0f172a;
        line-height: 1.5;
        padding: 2px 2px 0;
      }
      .isa-tr-meta {
        font-size: 10.5px;
        color: #64748b;
        font-weight: 700;
        line-height: 1.4;
        border-top: 1px dashed rgba(148, 163, 184, 0.45);
        padding-top: 4px;
      }

      /* キャラ本体＋エフェクト */
      .isa-char-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .isa-avatar-box {
        position: relative;
        width: 108px;
        height: 120px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        cursor: pointer;
        filter: drop-shadow(0 8px 14px rgba(15, 23, 42, 0.32));
      }
      .isa-body-anim {
        width: 100%;
        height: 100%;
        transform-origin: center bottom;
        animation: isaBreathe 3.2s ease-in-out infinite;
      }
      .isa-avatar-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        object-position: center bottom;
        display: block;
        user-select: none;
        -webkit-user-drag: none;
      }
      .isa-fx {
        position: absolute;
        font-size: 20px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
      }
      .isa-fx-sparkle { top: 3%; left: 4%; }
      .isa-fx-warn { top: 24%; left: 4%; }
      .isa-fx-think { top: 3%; left: 4%; }
      .isa-fx-flip { display: inline-block; transform: scaleX(-1); }

      .isa-avatar-box.mood-celebrate .isa-body-anim { animation: isaJump 0.65s ease-in-out infinite; }
      .isa-avatar-box.mood-celebrate .isa-fx-sparkle { opacity: 1; animation: isaFloat 0.6s ease-in-out infinite; }
      .isa-avatar-box.mood-warn .isa-body-anim { animation: isaWarnSway 1.2s ease-in-out infinite; }
      .isa-avatar-box.mood-warn .isa-fx-warn { opacity: 1; animation: isaFloat 0.9s ease-in-out infinite; }
      .isa-avatar-box.mood-think .isa-body-anim { animation: isaTilt 1.9s ease-in-out infinite; }
      .isa-avatar-box.mood-think .isa-fx-think { opacity: 1; animation: isaFloat 1.1s ease-in-out infinite; }

      /* 下部コントロールピル */
      .isa-ctrl-bar {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        margin-top: -6px;
        padding: 4px 6px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.92);
        border: 1.5px solid rgba(56, 189, 248, 0.6);
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.35);
      }
      .isa-ctrl-btn {
        border: none;
        border-radius: 999px;
        padding: 4px 9px;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        font-family: inherit;
        white-space: nowrap;
        transition: filter 0.14s ease, transform 0.1s ease;
      }
      .isa-ctrl-btn:hover { filter: brightness(1.12); }
      .isa-btn-hint {
        background: linear-gradient(135deg, #f59e0b, #d97706);
        color: #1e1b08;
      }
      .isa-btn-char {
        background: rgba(56, 189, 248, 0.22);
        color: #e0f2fe;
      }
      .isa-btn-min {
        background: rgba(148, 163, 184, 0.22);
        color: #cbd5e1;
        padding: 4px 7px;
      }

      /* 折りたたみ時ミニボタン */
      .isa-mini-fab {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 13px 6px 7px;
        border-radius: 999px;
        border: 2px solid #38bdf8;
        background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 58, 138, 0.92));
        color: #f8fafc;
        font-size: 12px;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.38);
        font-family: inherit;
      }
      .isa-mini-fab:hover { filter: brightness(1.1); transform: translateY(-1px); }
      .isa-mini-thumb {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        object-fit: cover;
        object-position: center top;
        background: #1e293b;
        border: 1.5px solid #fde68a;
      }

      /* キャラ選択モーダル */
      .isa-modal-bg {
        position: fixed;
        inset: 0;
        z-index: 9900;
        background: rgba(4, 10, 22, 0.72);
        backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
        pointer-events: auto;
      }
      .isa-modal-bg.is-open { display: flex; }
      .isa-modal-card {
        width: 100%;
        max-width: 720px;
        max-height: 90vh;
        overflow-y: auto;
        border-radius: 18px;
        background: linear-gradient(180deg, #132038 0%, #0b1222 100%);
        border: 1.5px solid rgba(250, 204, 21, 0.42);
        color: #f8fafc;
        padding: 18px 20px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      }
      .isa-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-bottom: 10px;
        margin-bottom: 12px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.22);
      }
      .isa-modal-title { font-size: 16.5px; font-weight: 900; color: #fef08a; }
      .isa-modal-sub { font-size: 11.5px; color: #94a3b8; margin-top: 2px; }
      .isa-modal-x {
        width: 32px; height: 32px; border-radius: 8px;
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(30, 41, 59, 0.9); color: #e2e8f0;
        font-size: 16px; cursor: pointer;
      }
      .isa-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
        margin-bottom: 12px;
      }
      .isa-pcard {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 11px;
        border-radius: 13px;
        border: 2px solid rgba(148, 163, 184, 0.26);
        background: rgba(15, 23, 42, 0.9);
        color: #f8fafc;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
      }
      .isa-pcard:hover { border-color: #7dd3fc; }
      .isa-pcard.is-active {
        border-color: #facc15;
        background: linear-gradient(135deg, rgba(30, 58, 138, 0.55), rgba(15, 23, 42, 0.95));
      }
      .isa-pcard-img {
        width: 68px; height: 82px; object-fit: contain; object-position: center bottom;
        border-radius: 10px; background: rgba(56, 189, 248, 0.14); flex-shrink: 0;
      }
      .isa-pcard-name { font-size: 14px; font-weight: 900; color: #fef08a; }
      .isa-pcard-role {
        display: inline-block; margin-left: 5px; padding: 1px 7px; border-radius: 999px;
        background: rgba(56, 189, 248, 0.2); color: #bae6fd; font-size: 10px; font-weight: 800;
      }
      .isa-pcard-sample {
        margin-top: 5px; padding: 6px 8px; border-radius: 8px;
        background: rgba(255, 253, 247, 0.94); color: #1e293b;
        font-size: 11px; line-height: 1.42; font-weight: 700;
      }
      .isa-name-bar {
        display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
        padding: 9px 12px; border-radius: 11px;
        background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148, 163, 184, 0.24);
        margin-bottom: 12px;
      }
      .isa-name-bar label { font-size: 12px; font-weight: 800; color: #cbd5e1; }
      .isa-name-input {
        padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(148, 163, 184, 0.38);
        background: #0b1220; color: #f8fafc; font-size: 13px; font-weight: 700; width: 180px;
      }
      .isa-modal-foot { display: flex; justify-content: flex-end; gap: 8px; }
      .isa-btn-ok {
        padding: 8px 18px; border-radius: 10px; border: none;
        background: linear-gradient(135deg, #d97706, #f59e0b); color: #1e1b08;
        font-size: 13px; font-weight: 900; cursor: pointer; font-family: inherit;
      }
      .isa-btn-cancel {
        padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(30, 41, 59, 0.9); color: #e2e8f0;
        font-size: 12.5px; font-weight: 800; cursor: pointer; font-family: inherit;
      }

      @keyframes isaBubblePop {
        0% { transform: scale(0.92) translateY(5px); opacity: 0.7; }
        60% { transform: scale(1.02) translateY(-2px); opacity: 1; }
        100% { transform: scale(1) translateY(0); opacity: 1; }
      }
      @keyframes isaBreathe { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.025); } }
      @keyframes isaJump { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
      @keyframes isaWarnSway { 0%, 100% { transform: translateX(-2px); } 50% { transform: translateX(2px); } }
      @keyframes isaTilt { 0%, 100% { transform: rotate(-2.5deg); } 50% { transform: rotate(1deg) translateY(-2px); } }
      @keyframes isaFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

      @media (max-width: 720px) {
        .isa-avatar-box { width: 82px; height: 92px; }
        .isa-bubble { width: 248px; }
        .isa-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  let ui = {};
  let streakCount = 0;
  let explicitHintProvider = null;
  let explicitHintText = "";
  let draftBodyId = profile.bodyId;

  function buildUI() {
    if (document.getElementById("isaRoot")) return;
    injectStyles();

    const root = document.createElement("div");
    root.id = "isaRoot";
    const hasBottomBoard = Boolean(document.querySelector(".pronoun-board-footer"));
    root.className = "isa-root" + (profile.collapsed ? " is-collapsed" : "") + (hasBottomBoard ? " is-top-dock" : "");
    root.setAttribute("aria-label", "学習アシスタント");

    root.innerHTML =
      `<div class="isa-dock">` +
        `<div class="isa-expanded">` +
          `<div class="isa-bubble" id="isaBubble" data-mood="calm">` +
            `<div class="isa-bubble-top">` +
              `<span class="isa-head" id="isaHead">✨ 学習アシスタント</span>` +
              `<button type="button" class="isa-bub-close" id="isaBubClose" title="吹き出しを閉じる">✕</button>` +
            `</div>` +
            `<div class="isa-msg" id="isaMsg"></div>` +
          `</div>` +
          `<div class="isa-char-stage">` +
            `<div class="isa-avatar-box mood-calm" id="isaAvatarBox" title="クリックでヒント／セリフ表示">` +
              `<div class="isa-body-anim"><img class="isa-avatar-img" id="isaAvatarImg" alt="学習アシスタント" draggable="false"></div>` +
              `<span class="isa-fx isa-fx-sparkle" aria-hidden="true">✨</span>` +
              `<span class="isa-fx isa-fx-warn" aria-hidden="true"><span class="isa-fx-flip">💦</span></span>` +
              `<span class="isa-fx isa-fx-think" aria-hidden="true"><span class="isa-fx-flip">💭</span></span>` +
            `</div>` +
            `<div class="isa-ctrl-bar">` +
              `<button type="button" class="isa-ctrl-btn isa-btn-hint" id="isaBtnHint">💡 ヒント</button>` +
              `<button type="button" class="isa-ctrl-btn isa-btn-char" id="isaBtnChar">💬 ナビちゃん</button>` +
              `<button type="button" class="isa-ctrl-btn isa-btn-min" id="isaBtnMin" title="小さくたたむ">−</button>` +
            `</div>` +
          `</div>` +
        `</div>` +
        `<button type="button" class="isa-mini-fab" id="isaMiniFab" title="学習アシスタントを開く">` +
          `<img class="isa-mini-thumb" id="isaMiniThumb" alt="">` +
          `<span id="isaMiniLabel">✨ ナビちゃん</span>` +
        `</button>` +
      `</div>` +
      `<div class="isa-modal-bg" id="isaModalBg" role="dialog" aria-modal="true" aria-label="アシスタント選択">` +
        `<div class="isa-modal-card">` +
          `<div class="isa-modal-head">` +
            `<div>` +
              `<div class="isa-modal-title">💬 学習アシスタント選択（全教科共通）</div>` +
              `<div class="isa-modal-sub">選んだキャラクターと口調は、英語・理科・国語・数学・運転免許など全ページで引き継がれます！</div>` +
            `</div>` +
            `<button type="button" class="isa-modal-x" id="isaModalX" aria-label="閉じる">✕</button>` +
          `</div>` +
          `<div class="isa-grid" id="isaPersonaGrid"></div>` +
          `<div class="isa-name-bar">` +
            `<label for="isaNameInput">表示名：</label>` +
            `<input type="text" class="isa-name-input" id="isaNameInput" maxlength="12">` +
          `</div>` +
          `<div class="isa-modal-foot">` +
            `<button type="button" class="isa-btn-cancel" id="isaBtnCancel">キャンセル</button>` +
            `<button type="button" class="isa-btn-ok" id="isaBtnSave">✨ このキャラに決定</button>` +
          `</div>` +
        `</div>` +
      `</div>`;

    document.body.appendChild(root);

    ui = {
      root: root,
      bubble: document.getElementById("isaBubble"),
      head: document.getElementById("isaHead"),
      msg: document.getElementById("isaMsg"),
      bubClose: document.getElementById("isaBubClose"),
      avatarBox: document.getElementById("isaAvatarBox"),
      avatarImg: document.getElementById("isaAvatarImg"),
      btnHint: document.getElementById("isaBtnHint"),
      btnChar: document.getElementById("isaBtnChar"),
      btnMin: document.getElementById("isaBtnMin"),
      miniFab: document.getElementById("isaMiniFab"),
      miniThumb: document.getElementById("isaMiniThumb"),
      miniLabel: document.getElementById("isaMiniLabel"),
      modalBg: document.getElementById("isaModalBg"),
      modalX: document.getElementById("isaModalX"),
      personaGrid: document.getElementById("isaPersonaGrid"),
      nameInput: document.getElementById("isaNameInput"),
      btnCancel: document.getElementById("isaBtnCancel"),
      btnSave: document.getElementById("isaBtnSave")
    };

    // ドラッグ移動（マウス・iPadタッチ両対応：ボタンと重なった時に好きな場所へ移動可能）
    let dragMoved = false;
    let dragStart = null;
    ui.avatarBox.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      const rect = root.getBoundingClientRect();
      dragMoved = false;
      dragStart = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top };
      try { ui.avatarBox.setPointerCapture(e.pointerId); } catch (_) {}
    });
    ui.avatarBox.addEventListener("pointermove", function (e) {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (!dragMoved && Math.hypot(dx, dy) > 6) {
        dragMoved = true;
        root.classList.add("is-dragging");
      }
      if (dragMoved) {
        const w = root.offsetWidth || 120;
        const h = root.offsetHeight || 140;
        const nx = Math.max(6, Math.min(window.innerWidth - w - 6, dragStart.left + dx));
        const ny = Math.max(6, Math.min(window.innerHeight - h - 6, dragStart.top + dy));
        root.style.left = nx + "px";
        root.style.top = ny + "px";
        root.style.right = "auto";
        root.style.bottom = "auto";
      }
    });
    function endDrag(e) {
      if (!dragStart) return;
      dragStart = null;
      root.classList.remove("is-dragging");
      try { ui.avatarBox.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    ui.avatarBox.addEventListener("pointerup", endDrag);
    ui.avatarBox.addEventListener("pointercancel", endDrag);

    // イベント配線
    ui.bubClose.addEventListener("click", function () {
      ui.bubble.classList.add("is-hidden");
      lastSelectedKey = "";
    });
    ui.avatarBox.addEventListener("click", function () {
      if (dragMoved) {
        dragMoved = false;
        return;
      }
      if (ui.bubble.classList.contains("is-hidden")) {
        ui.bubble.classList.remove("is-hidden");
        triggerBubblePop();
      } else {
        requestHint();
      }
    });
    ui.btnHint.addEventListener("click", requestHint);
    ui.btnChar.addEventListener("click", openCharModal);
    ui.btnMin.addEventListener("click", function () {
      profile.collapsed = true;
      saveProfile();
      ui.root.classList.add("is-collapsed");
    });
    ui.miniFab.addEventListener("click", function () {
      profile.collapsed = false;
      saveProfile();
      ui.root.classList.remove("is-collapsed");
      ui.bubble.classList.remove("is-hidden");
      triggerBubblePop();
    });
    ui.modalX.addEventListener("click", closeCharModal);
    ui.btnCancel.addEventListener("click", closeCharModal);
    ui.btnSave.addEventListener("click", saveCharModal);

    renderCharacterVisuals();
    const p = getPersona();
    const initMsg = p.greet(detectSubjectLabel()) + (IS_ENGLISH_PAGE && p.enGreetExtra ? (" " + p.enGreetExtra) : "");
    say("calm", "✨ " + profile.name + "（学習コーチ）", initMsg, true);
  }

  function renderCharacterVisuals() {
    const p = getPersona();
    const imgUrl = BASE_DIR + p.img;
    if (ui.avatarImg) ui.avatarImg.src = imgUrl;
    if (ui.miniThumb) ui.miniThumb.src = imgUrl;
    if (ui.btnChar) ui.btnChar.textContent = "💬 " + profile.name;
    if (ui.miniLabel) ui.miniLabel.textContent = "✨ " + profile.name;
  }

  function setMood(mood) {
    if (!ui.avatarBox) return;
    ["mood-calm", "mood-celebrate", "mood-warn", "mood-think"].forEach(function (m) {
      ui.avatarBox.classList.remove(m);
    });
    ui.avatarBox.classList.add("mood-" + (mood || "calm"));
    if (ui.bubble) ui.bubble.dataset.mood = mood || "calm";
  }

  function triggerBubblePop() {
    if (!ui.bubble) return;
    ui.bubble.classList.remove("is-pop");
    void ui.bubble.offsetWidth;
    ui.bubble.classList.add("is-pop");
  }

  function say(mood, headline, text, quiet) {
    if (!ui.bubble) return;
    setMood(mood || "calm");
    ui.head.textContent = headline || profile.name;
    ui.msg.textContent = text || "";
    ui.bubble.classList.remove("is-hidden");
    if (!quiet) triggerBubblePop();
  }

  // ========================================================================
  // キャラ選択モーダル
  // ========================================================================
  function isDefaultName(nm) {
    const s = String(nm || "").trim();
    if (!s) return true;
    return PERSONA_ORDER.some(function (k) { return PERSONAS[k].defaultName === s; });
  }

  function renderPersonaModal() {
    if (!ui.personaGrid) return;
    ui.personaGrid.innerHTML = "";
    PERSONA_ORDER.forEach(function (id) {
      const p = PERSONAS[id];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "isa-pcard" + (draftBodyId === id ? " is-active" : "");
      card.innerHTML =
        `<img class="isa-pcard-img" src="${BASE_DIR + p.img}" alt="${p.defaultName}" draggable="false">` +
        `<div>` +
          `<div><span class="isa-pcard-name">${p.defaultName}</span><span class="isa-pcard-role">${p.role}</span></div>` +
          `<div class="isa-pcard-sample">${p.sample}</div>` +
        `</div>`;
      card.addEventListener("click", function () {
        const prev = ui.nameInput.value;
        draftBodyId = id;
        if (isDefaultName(prev)) ui.nameInput.value = p.defaultName;
        renderPersonaModal();
      });
      ui.personaGrid.appendChild(card);
    });
  }

  function openCharModal() {
    draftBodyId = profile.bodyId;
    if (ui.nameInput) ui.nameInput.value = profile.name;
    renderPersonaModal();
    if (ui.modalBg) ui.modalBg.classList.add("is-open");
  }

  function closeCharModal() {
    if (ui.modalBg) ui.modalBg.classList.remove("is-open");
  }

  function saveCharModal() {
    profile.bodyId = PERSONAS[draftBodyId] ? draftBodyId : "f_blazer";
    const typed = (ui.nameInput ? ui.nameInput.value : "").trim().slice(0, 12);
    profile.name = typed || PERSONAS[profile.bodyId].defaultName;
    saveProfile();
    renderCharacterVisuals();
    closeCharModal();
    const p = getPersona();
    const greetText = p.greet(detectSubjectLabel()) + (IS_ENGLISH_PAGE && p.enGreetExtra ? (" " + p.enGreetExtra) : "");
    say("celebrate", "✨ " + profile.name + " に交代しました！", greetText);
  }

  // ========================================================================
  // ヒント取得ロジック（明示ヒント → ページ内蔵ヒント欄 → 教科別スマートヒント）
  // ========================================================================
  function cleanText(raw, maxLen) {
    const s = String(raw || "").replace(/\s+/g, " ").trim();
    if (!maxLen || s.length <= maxLen) return s;
    return s.slice(0, maxLen - 1) + "…";
  }

  function isVisibleEl(node) {
    if (!node) return false;
    if (node.classList.contains("hidden")) return false;
    const cs = window.getComputedStyle(node);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
    return true;
  }

  function findPageHint() {
    // 1. ページ側から明示登録されたヒント
    if (typeof explicitHintProvider === "function") {
      try {
        const res = explicitHintProvider();
        if (res && String(res).trim()) return cleanText(res, 150);
      } catch (_) {}
    }
    if (explicitHintText) return cleanText(explicitHintText, 150);

    // 2. ページ内の #hintBox 等からテキストを抽出（隠れていればヒントボタンも自動展開！）
    const hintSelectors = ["#hintBox", ".hint-box", "#qHint", "[data-role='hint']"];
    for (let i = 0; i < hintSelectors.length; i++) {
      const box = document.querySelector(hintSelectors[i]);
      if (box) {
        const txt = cleanText(box.textContent, 150);
        if (txt && txt.length >= 2) {
          // ページ側のヒント表示も開いてあげる
          if (!isVisibleEl(box)) {
            const btn = document.querySelector("#hintToggleBtn, #btnHint");
            if (btn && isVisibleEl(btn)) {
              suppressHintClickOnce = true;
              btn.click();
            } else {
              box.classList.remove("hidden");
              box.style.display = "block";
            }
          }
          return txt.replace(/^💡\s*ヒント[：:]?\s*/, "");
        }
      }
    }

    // 3. ページ内の出典・カテゴリ・日本語訳などから汎用スマートヒントを生成
    const trans = document.getElementById("translationDisplay");
    if (trans && isVisibleEl(trans) && cleanText(trans.textContent)) {
      return "日本語訳「" + cleanText(trans.textContent, 50) + "」を見て、空欄が主語・目的語・所有のどれに当たるか考えてみましょう！";
    }
    const origin = document.getElementById("originText");
    if (origin && isVisibleEl(origin) && cleanText(origin.textContent)) {
      return cleanText(origin.textContent, 60) + " に由来する言葉です。漢字1文字ずつの意味から連想してみましょう！";
    }
    const qCat = document.getElementById("qCatPill");
    if (qCat && isVisibleEl(qCat) && cleanText(qCat.textContent)) {
      return "分野は「" + cleanText(qCat.textContent, 30) + "」です。「必ず・常に・すべて」など強い言い切りや例外規定のひっかけに注意して読み直しましょう！";
    }
    const topicBadge = document.getElementById("topicBadge") || document.getElementById("qTopicBadge");
    if (topicBadge && isVisibleEl(topicBadge) && cleanText(topicBadge.textContent)) {
      return "テーマは「" + cleanText(topicBadge.textContent, 30) + "」です。基本ルールや公式を思い出して選択肢を比べてみましょう！";
    }
    return "";
  }

  let suppressHintClickOnce = false;

  function requestHint() {
    const p = getPersona();
    const h = findPageHint();
    const msg = h ? (p.hintPrefix + h) : p.hintFallback;
    say("think", p.hintHead, msg);
  }

  // ========================================================================
  // 公開API（各ページからの明示呼び出し用）
  // ========================================================================
  function onQuestion(info) {
    const d = info || {};
    explicitHintText = d.hint ? String(d.hint) : "";
    setMood("calm");
  }

  function onCorrect(info) {
    const d = info || {};
    const p = getPersona();
    streakCount = typeof d.streak === "number" ? d.streak : (streakCount + 1);
    const head = streakCount >= 3 ? p.streakHead(streakCount) : pickRand(p.correctHead);
    let body = streakCount >= 3 ? p.streakMsg(streakCount) : pickRand(p.correctMsg);
    if (d.detail) body = cleanText(d.detail, 75) + " " + body;
    say("celebrate", head, body);
  }

  function onWrong(info) {
    const d = info || {};
    const p = getPersona();
    streakCount = 0;
    const head = pickRand(p.wrongHead);
    let body = pickRand(p.wrongMsg);
    if (d.detail) body = cleanText(d.detail, 85) + " " + body;
    say("warn", head, body);
  }

  function onFinish(info) {
    const d = info || {};
    const p = getPersona();
    const pct = typeof d.pct === "number" ? d.pct : 0;
    const mood = pct >= 70 ? "celebrate" : "calm";
    const msg = pct >= 85 ? p.finishHigh(pct) : pct >= 60 ? p.finishMid(pct) : p.finishLow(pct);
    say(mood, "🏁 セット完了！", msg);
  }

  // ========================================================================
  // 自動DOMオブザーバー（全教科ページの正解・不正解・ヒント・完了を自動検出）
  // ========================================================================
  let lastFeedbackKey = "";
  let lastFinishVisible = false;
  let observeTimer = null;

  function inspectPageState() {
    if (!ui.root) return;

    // 1. フィードバック欄（正解／不正解）を横断検出
    const fbCandidates = [
      document.getElementById("feedbackPanel"),
      document.getElementById("feedbackBox"),
      document.getElementById("expBox"),
      document.getElementById("answerFeedback"),
      document.getElementById("feedback"),
      document.querySelector(".feedback-panel"),
      document.querySelector(".feedback-box"),
      document.querySelector(".exp-box")
    ].filter(Boolean);

    let activeFb = null;
    for (let i = 0; i < fbCandidates.length; i++) {
      const node = fbCandidates[i];
      if (isVisibleEl(node) && cleanText(node.textContent).length >= 2) {
        activeFb = node;
        break;
      }
    }

    if (activeFb) {
      const cls = activeFb.className || "";
      const txt = cleanText(activeFb.textContent, 160);
      const isOk =
        /\b(ok|is-ok|correct|is-correct)\b/.test(cls) ||
        /(^|[\s])(⭕|○|正解|ピンポン|Correct)/i.test(txt.slice(0, 28));
      const isNg =
        !isOk && (
          /\b(ng|is-ng|wrong|is-wrong|incorrect)\b/.test(cls) ||
          /(^|[\s])(❌|×|不正解|惜しい|残念|タイムアップ|Incorrect)/i.test(txt.slice(0, 28))
        );

      const sig = (isOk ? "OK:" : isNg ? "NG:" : "") + txt.slice(0, 50);
      if ((isOk || isNg) && sig !== lastFeedbackKey) {
        lastFeedbackKey = sig;
        // 解説の短い要点があれば添える（長すぎないよう制限）
        const expNode =
          activeFb.querySelector("#feedbackExp, #expText, #explanationText, #fbExp, #feedbackStory, .explanation-text") ||
          null;
        const expShort = expNode ? cleanText(expNode.textContent, 68) : "";
        if (isOk) {
          onCorrect({ detail: "" });
        } else {
          onWrong({ detail: expShort });
        }
      }
    } else {
      // フィードバック欄が閉じたら次の問題へ進んだと判定
      if (lastFeedbackKey !== "") {
        lastFeedbackKey = "";
        setMood("calm");
      }
    }

    // 2. 完了・結果サマリー画面の検出
    const finNode =
      document.getElementById("summaryArea") ||
      document.getElementById("resultBox") ||
      document.getElementById("resultView") ||
      document.getElementById("completePanel");
    const finVis = Boolean(finNode && isVisibleEl(finNode) && cleanText(finNode.textContent).length > 5);
    if (finVis && !lastFinishVisible) {
      lastFinishVisible = true;
      const m = cleanText(finNode.textContent).match(/(\d{1,3})\s*%/);
      if (m) {
        onFinish({ pct: Math.min(100, parseInt(m[1], 10)) });
      }
    } else if (!finVis) {
      lastFinishVisible = false;
    }
  }

  function startAutoObserver() {
    if (!document.body || typeof MutationObserver !== "function") return;

    // ページ側のヒントボタンクリックにも自動連動
    document.addEventListener("click", function (ev) {
      const btn = ev.target && ev.target.closest ? ev.target.closest("#hintToggleBtn, #btnHint") : null;
      if (!btn) return;
      if (suppressHintClickOnce) {
        suppressHintClickOnce = false;
        return;
      }
      setTimeout(function () {
        const box = document.querySelector("#hintBox, .hint-box");
        if (box && isVisibleEl(box)) {
          const p = getPersona();
          const txt = cleanText(box.textContent, 140).replace(/^💡\s*ヒント[：:]?\s*/, "");
          if (txt) say("think", p.hintHead, p.hintPrefix + txt);
        }
      }, 40);
    }, true);

    const obs = new MutationObserver(function (mutations) {
      let relevant = false;
      for (let i = 0; i < mutations.length; i++) {
        const tgt = mutations[i].target;
        if (tgt && tgt.closest && tgt.closest("#isaRoot")) continue;
        relevant = true;
        break;
      }
      if (!relevant) return;
      if (observeTimer) clearTimeout(observeTimer);
      observeTimer = setTimeout(inspectPageState, 70);
    });

    obs.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style"]
    });
  }

  // ========================================================================
  // 英語学習ページ専用：選択した英文・単語・熟語の和訳アシスタント機能
  // ========================================================================
  let dictLoadPromise = null;
  const transCache = new Map();
  let transReqSeq = 0;
  let lastSelectedKey = "";
  let mouseSelTimer = null;
  let touchSelTimer = null;

  function ensureEnJaDictLoaded() {
    if (window.INABA_EN_JA_DICT) return Promise.resolve(window.INABA_EN_JA_DICT);
    if (dictLoadPromise) return dictLoadPromise;
    dictLoadPromise = new Promise(function (resolve) {
      const s = document.createElement("script");
      s.src = BASE_DIR + "en-ja-dict.js";
      s.async = true;
      s.onload = function () { resolve(window.INABA_EN_JA_DICT || null); };
      s.onerror = function () { resolve(null); };
      (document.head || document.documentElement).appendChild(s);
    });
    return dictLoadPromise;
  }

  function speakEnglish(text) {
    try {
      if (!("speechSynthesis" in window) || !text) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function showTranslationCard(opts) {
    if (!ui.bubble || !ui.msg) return;
    if (ui.root && ui.root.classList.contains("is-collapsed")) {
      ui.root.classList.remove("is-collapsed");
    }
    setMood(opts.mood || "think");
    ui.head.textContent = opts.headline || getPersona().transHead;
    ui.msg.textContent = "";

    const box = document.createElement("div");
    box.className = "isa-tr-box";

    const srcRow = document.createElement("div");
    srcRow.className = "isa-tr-src-row";
    const srcSpan = document.createElement("span");
    srcSpan.className = "isa-tr-src";
    srcSpan.textContent = cleanText(opts.src, 110);
    srcRow.appendChild(srcSpan);

    if ("speechSynthesis" in window && opts.src) {
      const spBtn = document.createElement("button");
      spBtn.type = "button";
      spBtn.className = "isa-tr-speak";
      spBtn.textContent = "🔊 発音";
      spBtn.title = "選択した英語を読み上げる";
      spBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        speakEnglish(opts.src);
      });
      srcRow.appendChild(spBtn);
    }
    box.appendChild(srcRow);

    const jaDiv = document.createElement("div");
    jaDiv.className = "isa-tr-ja";
    jaDiv.textContent = opts.ja || "";
    box.appendChild(jaDiv);

    if (opts.meta) {
      const metaDiv = document.createElement("div");
      metaDiv.className = "isa-tr-meta";
      metaDiv.textContent = opts.meta;
      box.appendChild(metaDiv);
    }

    ui.msg.appendChild(box);
    ui.bubble.classList.remove("is-hidden");
    if (!opts.quiet) triggerBubblePop();
  }

  function normalizeEnChunk(raw) {
    return String(raw || "")
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripOuterPunct(s) {
    return s
      .replace(/^[("'「『\[【,.;:!?—–\-]+/, "")
      .replace(/[)"'」』\]】,.;:!?—–\-]+$/, "")
      .trim();
  }

  function isTranslatableEnglish(raw) {
    const cleaned = normalizeEnChunk(raw);
    if (cleaned.length < 2 || cleaned.length > 300) return false;
    const enChars = (cleaned.match(/[A-Za-z]/g) || []).length;
    if (enChars < 2) return false;
    const jaChars = (cleaned.match(/[\u3040-\u30ff\u4e00-\u9faf]/g) || []).length;
    const nonSpace = cleaned.replace(/\s+/g, "").length || 1;
    if (jaChars / nonSpace >= 0.35) return false;
    return true;
  }

  function candidateLemmas(word) {
    const w = word.toLowerCase();
    const out = [];
    function push(c) {
      if (c && c.length >= 2 && c !== w && out.indexOf(c) === -1) out.push(c);
    }
    const dict = window.INABA_EN_JA_DICT;
    if (dict && dict.irregular && dict.irregular[w]) {
      push(dict.irregular[w]);
    }
    if (w === "am" || w === "is" || w === "are" || w === "was" || w === "were" || w === "been" || w === "being") {
      push("be");
    }
    if (w.endsWith("'s") && w.length > 3) push(w.slice(0, -2));
    if (w.endsWith("ies") && w.length > 4) push(w.slice(0, -3) + "y");
    if (w.endsWith("ves") && w.length > 4) {
      push(w.slice(0, -3) + "f");
      push(w.slice(0, -3) + "fe");
    }
    if (w.endsWith("es") && w.length > 3) {
      push(w.slice(0, -2));
      push(w.slice(0, -1));
    }
    if (w.endsWith("s") && !w.endsWith("ss") && w.length > 2) push(w.slice(0, -1));
    if (w.endsWith("ied") && w.length > 4) push(w.slice(0, -3) + "y");
    if (w.endsWith("ed") && w.length > 3) {
      push(w.slice(0, -2));
      push(w.slice(0, -1));
      if (w.length > 4 && w[w.length - 3] === w[w.length - 4]) push(w.slice(0, -3));
    }
    if (w.endsWith("ying") && w.length > 5) push(w.slice(0, -4) + "ie");
    if (w.endsWith("ing") && w.length > 4) {
      push(w.slice(0, -3));
      push(w.slice(0, -3) + "e");
      if (w.length > 5 && w[w.length - 4] === w[w.length - 5]) push(w.slice(0, -4));
    }
    if (w.endsWith("ier") && w.length > 4) push(w.slice(0, -3) + "y");
    if (w.endsWith("iest") && w.length > 5) push(w.slice(0, -4) + "y");
    if (w.endsWith("er") && w.length > 3) {
      push(w.slice(0, -2));
      push(w.slice(0, -1));
      if (w.length > 4 && w[w.length - 3] === w[w.length - 4]) push(w.slice(0, -3));
    }
    if (w.endsWith("est") && w.length > 4) {
      push(w.slice(0, -3));
      push(w.slice(0, -2));
      if (w.length > 5 && w[w.length - 4] === w[w.length - 5]) push(w.slice(0, -4));
    }
    if (w.endsWith("ily") && w.length > 4) push(w.slice(0, -3) + "y");
    if (w.endsWith("ly") && w.length > 4) {
      push(w.slice(0, -2));
      push(w.slice(0, -2) + "e");
    }
    return out;
  }

  function lookupLocalWord(rawWord) {
    const dict = window.INABA_EN_JA_DICT;
    if (!dict || !dict.words) return null;
    const w = stripOuterPunct(rawWord).toLowerCase();
    if (!w) return null;

    if (dict.words[w]) {
      return { ja: dict.words[w], base: null, kind: "単語" };
    }
    if (w.endsWith("'s") && w.length > 3) {
      const stem = w.slice(0, -2);
      if (dict.words[stem]) {
        return { ja: dict.words[stem] + "の", base: stem, kind: "単語" };
      }
    }
    const lemmas = candidateLemmas(w);
    for (let i = 0; i < lemmas.length; i++) {
      const lm = lemmas[i];
      if (dict.words[lm]) {
        return { ja: dict.words[lm], base: lm, kind: "単語" };
      }
    }
    return null;
  }

  function lookupLocalIdiom(rawPhrase) {
    const dict = window.INABA_EN_JA_DICT;
    if (!dict || !dict.idioms) return null;
    const norm = stripOuterPunct(rawPhrase).toLowerCase().replace(/\s+/g, " ");
    if (!norm || norm.indexOf(" ") < 0) return null;

    if (dict.idioms[norm]) {
      return { ja: dict.idioms[norm], base: null, kind: "熟語・表現" };
    }
    // 先頭動詞の活用を原形に戻して熟語照合（例: was interested in → be interested in, took care of → take care of）
    const parts = norm.split(" ");
    const first = parts[0];
    const rest = parts.slice(1).join(" ");
    const firstLemmas = candidateLemmas(first);
    for (let i = 0; i < firstLemmas.length; i++) {
      const probe = firstLemmas[i] + " " + rest;
      if (dict.idioms[probe]) {
        return { ja: dict.idioms[probe], base: probe, kind: "熟語・表現" };
      }
    }
    // 主語や be動詞が前に付いた場合（例: "is good at" → "be good at" は上で解決済み、他 "really good at" 等）
    if (parts.length >= 3) {
      const tail = parts.slice(1).join(" ");
      if (dict.idioms[tail]) {
        return { ja: dict.idioms[tail], base: tail, kind: "熟語・表現" };
      }
    }
    return null;
  }

  function extractIdiomsInSentence(sentence) {
    const dict = window.INABA_EN_JA_DICT;
    if (!dict || !dict.idioms) return [];
    const tokens = normalizeEnChunk(sentence)
      .toLowerCase()
      .replace(/[^a-z'\s-]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    const found = [];
    const seen = {};
    for (let i = 0; i < tokens.length; i++) {
      for (let len = Math.min(4, tokens.length - i); len >= 2; len--) {
        const sub = tokens.slice(i, i + len).join(" ");
        const hit = lookupLocalIdiom(sub);
        if (hit) {
          const key = hit.base || sub;
          if (!seen[key]) {
            seen[key] = true;
            found.push({ en: key, ja: hit.ja });
          }
          i += len - 1;
          break;
        }
      }
    }
    return found.slice(0, 3);
  }

  function buildOfflineGloss(sentence) {
    const dict = window.INABA_EN_JA_DICT;
    if (!dict) return "";
    const tokens = normalizeEnChunk(sentence)
      .replace(/[^A-Za-z'\-\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    if (!tokens.length) return "";

    const STOP_SHORT = { a: 1, an: 1, the: 1 };
    const pieces = [];
    const used = {};

    for (let i = 0; i < tokens.length; i++) {
      // まず熟語（2〜4語）を優先
      let matchedIdiom = false;
      for (let len = Math.min(4, tokens.length - i); len >= 2; len--) {
        const sub = tokens.slice(i, i + len).join(" ");
        const idHit = lookupLocalIdiom(sub);
        if (idHit) {
          const key = (idHit.base || sub).toLowerCase();
          if (!used[key]) {
            used[key] = true;
            pieces.push(sub + "（" + idHit.ja + "）");
          }
          i += len - 1;
          matchedIdiom = true;
          break;
        }
      }
      if (matchedIdiom) continue;

      const tk = tokens[i];
      const low = tk.toLowerCase();
      if (tokens.length > 3 && STOP_SHORT[low]) continue;
      if (used[low]) continue;
      const wHit = lookupLocalWord(tk);
      if (wHit) {
        used[low] = true;
        const shortJa = wHit.ja.split("・")[0];
        pieces.push(tk + "（" + shortJa + "）");
      }
      if (pieces.length >= 10) break;
    }
    return pieces.join(" ／ ");
  }

  function fetchWithTimeout(url, ms) {
    if (typeof fetch !== "function") return Promise.reject(new Error("no fetch"));
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, ms || 4200) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  function fetchOnlineTranslation(text) {
    // 1. Google Translate 公開エンドポイント（自然な日本語訳・CORS対応）
    const gUrl = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ja&dt=t&q=" + encodeURIComponent(text);
    return fetchWithTimeout(gUrl, 4200)
      .then(function (data) {
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const joined = data[0].map(function (seg) { return Array.isArray(seg) ? (seg[0] || "") : ""; }).join("").trim();
          if (joined && /[\u3040-\u30ff\u4e00-\u9faf]/.test(joined)) return joined;
        }
        throw new Error("empty gtx");
      })
      .catch(function () {
        // 2. フォールバック：MyMemory 無料翻訳API
        const mUrl = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=en|ja";
        return fetchWithTimeout(mUrl, 4200).then(function (data) {
          const tr = data && data.responseData && data.responseData.translatedText;
          if (tr && typeof tr === "string" && /[\u3040-\u30ff\u4e00-\u9faf]/.test(tr)) {
            return tr.trim();
          }
          throw new Error("empty mymemory");
        });
      });
  }

  function translateSelectionText(rawText) {
    const cleaned = normalizeEnChunk(rawText);
    if (!isTranslatableEnglish(cleaned)) return;

    const mySeq = ++transReqSeq;
    const p = getPersona();

    ensureEnJaDictLoaded().then(function () {
      if (mySeq !== transReqSeq) return;

      const stripped = stripOuterPunct(cleaned);
      const isSingleWord = stripped.length > 0 && stripped.indexOf(" ") < 0;

      // Tier 1A: 熟語・慣用表現の即座オフライン和訳
      if (!isSingleWord) {
        const idiomHit = lookupLocalIdiom(stripped);
        if (idiomHit) {
          const meta = idiomHit.base ? ("熟語・表現（基本形：" + idiomHit.base + "）") : "熟語・表現の一般的な和訳";
          showTranslationCard({
            mood: "calm",
            headline: "📖 熟語・表現の和訳",
            src: stripped,
            ja: idiomHit.ja,
            meta: meta
          });
          return;
        }
      }

      // Tier 1B: 単語の即座オフライン和訳（活用・複数形・比較級の原形還元つき）
      if (isSingleWord) {
        const wordHit = lookupLocalWord(stripped);
        if (wordHit) {
          const meta = wordHit.base ? ("単語の和訳（原形：" + wordHit.base + "）") : "単語の一般的な和訳";
          showTranslationCard({
            mood: "calm",
            headline: "📖 単語の和訳",
            src: stripped,
            ja: wordHit.ja,
            meta: meta
          });
          return;
        }
      }

      // Tier 2: キャッシュ確認 → オンライン全文／未収録語和訳
      const cacheKey = cleaned.toLowerCase();
      if (transCache.has(cacheKey)) {
        const cached = transCache.get(cacheKey);
        showTranslationCard({
          mood: "calm",
          headline: p.transHead,
          src: cleaned,
          ja: cached.ja,
          meta: cached.meta
        });
        return;
      }

      const embeddedIdioms = !isSingleWord ? extractIdiomsInSentence(cleaned) : [];
      const idiomNote = embeddedIdioms.length
        ? ("含まれる熟語：" + embeddedIdioms.map(function (it) { return it.en + "（" + it.ja + "）"; }).join(" ／ "))
        : "";

      showTranslationCard({
        mood: "think",
        headline: "🔄 和訳を調べています…",
        src: cleaned,
        ja: p.transLoading,
        meta: idiomNote
      });

      fetchOnlineTranslation(cleaned)
        .then(function (jaText) {
          if (mySeq !== transReqSeq) return;
          transCache.set(cacheKey, { ja: jaText, meta: idiomNote });
          showTranslationCard({
            mood: "calm",
            headline: p.transHead,
            src: cleaned,
            ja: jaText,
            meta: idiomNote
          });
        })
        .catch(function () {
          if (mySeq !== transReqSeq) return;
          // Tier 3: オフライン語句訳フォールバック
          const gloss = buildOfflineGloss(cleaned);
          if (gloss) {
            showTranslationCard({
              mood: "calm",
              headline: "📖 語句ごとの和訳",
              src: cleaned,
              ja: gloss,
              meta: p.transOfflineNote
            });
          } else {
            showTranslationCard({
              mood: "think",
              headline: "📖 和訳が見つかりません",
              src: cleaned,
              ja: p.transNotFound,
              meta: ""
            });
          }
        });
    });
  }

  function handleCurrentSelection() {
    if (!IS_ENGLISH_PAGE) return;
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed) {
      lastSelectedKey = "";
      return;
    }
    const anchor = sel.anchorNode;
    const focus = sel.focusNode;
    const anchorEl = anchor ? (anchor.nodeType === 1 ? anchor : anchor.parentElement) : null;
    const focusEl = focus ? (focus.nodeType === 1 ? focus : focus.parentElement) : null;
    if (anchorEl && anchorEl.closest && anchorEl.closest("#isaRoot")) return;
    if (focusEl && focusEl.closest && focusEl.closest("#isaRoot")) return;
    if (anchorEl && /^(INPUT|TEXTAREA|SELECT)$/i.test(anchorEl.tagName)) return;

    const text = normalizeEnChunk(sel.toString());
    if (!text) {
      lastSelectedKey = "";
      return;
    }
    if (!isTranslatableEnglish(text)) return;
    if (text === lastSelectedKey) return;
    lastSelectedKey = text;
    translateSelectionText(text);
  }

  function setupEnglishSelectionTranslator() {
    if (!IS_ENGLISH_PAGE) return;
    ensureEnJaDictLoaded();

    document.addEventListener("mouseup", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("#isaRoot")) return;
      if (mouseSelTimer) clearTimeout(mouseSelTimer);
      mouseSelTimer = setTimeout(handleCurrentSelection, 40);
    });

    document.addEventListener("keyup", function (ev) {
      if (ev.shiftKey || ev.key === "Shift" || (ev.key && ev.key.indexOf("Arrow") === 0)) {
        if (mouseSelTimer) clearTimeout(mouseSelTimer);
        mouseSelTimer = setTimeout(handleCurrentSelection, 120);
      }
    });

    // iPad / タッチ端末でのテキスト選択ハンドル操作にも対応（mouseup の即時タイマーはキャンセルしない）
    document.addEventListener("selectionchange", function () {
      if (touchSelTimer) clearTimeout(touchSelTimer);
      touchSelTimer = setTimeout(handleCurrentSelection, 380);
    });
  }

  // ========================================================================
  // 初期化＆公開API
  // ========================================================================
  window.StudyAssistant = {
    say: say,
    onQuestion: onQuestion,
    onCorrect: onCorrect,
    onWrong: onWrong,
    onHint: function (txt) {
      const p = getPersona();
      say("think", p.hintHead, p.hintPrefix + cleanText(txt, 150));
    },
    onFinish: onFinish,
    setHintProvider: function (fn) { explicitHintProvider = fn; },
    openCharacterModal: openCharModal,
    translateSelection: translateSelectionText,
    getProfile: function () { return Object.assign({}, profile); }
  };

  function boot() {
    buildUI();
    startAutoObserver();
    setupEnglishSelectionTranslator();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
