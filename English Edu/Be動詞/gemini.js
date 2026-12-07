// Be動詞アプリ用 Gemini API連携モジュール（Level 1 / Level 2 / Level 3 問題生成）

(function () {
  const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

  function pickTopicHint() {
    const topics = [
      "学校生活、クラスメート、部活動",
      "家族、ペット、家の様子",
      "天気、季節、公園や街の風景",
      "趣味、音楽、スポーツ、読書",
      "旅行、買い物、レストラン、休日の予定",
      "体調、感情、将来の夢"
    ];
    return topics[Math.floor(Math.random() * topics.length)];
  }

  function normalizeBlank(sentence) {
    if (typeof sentence !== "string") return "";
    let normalized = sentence.replace(/\(\s*_{2,}\s*\)/g, "___");
    normalized = normalized.replace(/_{2,}/g, "___");
    return normalized.trim();
  }

  // 英文内に指定語句が（大文字小文字を許容しつつ）実在するか確認し、英文内の正確な表記を返す
  function resolveExactSubstring(sentence, target) {
    if (typeof sentence !== "string" || typeof target !== "string") return null;
    const trimmed = target.trim();
    if (!trimmed) return null;
    if (sentence.includes(trimmed)) return trimmed;

    const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = sentence.match(new RegExp(`\\b${escaped}\\b`, "i"));
    return m ? m[0] : null;
  }

  async function callGeminiJson({ apiKey, model, prompt, responseSchema }) {
    const trimmedKey = (apiKey || "").trim();
    if (!trimmedKey) {
      throw new Error("Gemini APIキーが設定されていません。設定画面からAPIキーを入力してください。");
    }

    const url = `${API_BASE}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(trimmedKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.9,
          responseMimeType: "application/json",
          responseSchema
        }
      })
    });

    if (!response.ok) {
      let rawError = `HTTP ${response.status} ${response.statusText}`;
      try {
        const errJson = await response.json();
        if (errJson?.error?.message) {
          rawError = `${rawError}: ${errJson.error.message}`;
        }
      } catch (_) {
        // 無視
      }
      const err = new Error(`Gemini APIリクエストが失敗しました（${model}）。`);
      err.rawError = rawError;
      throw err;
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      const err = new Error("Gemini APIから問題テキストが返却されませんでした。");
      err.rawError = JSON.stringify(data);
      throw err;
    }

    try {
      return { parsed: JSON.parse(rawText), rawText };
    } catch (parseErr) {
      const err = new Error("Gemini APIの応答をJSONとして解析できませんでした。");
      err.rawError = parseErr.message;
      throw err;
    }
  }

  // Level 1：3択見分け用の日本文データ（Be動詞文 + 一般動詞文）を生成
  async function generateLevel1Sentences({ apiKey, model, beCount = 10 }) {
    const safeBeCount = Math.min(10, Math.max(5, Number(beCount) || 10));
    const safeGenCount = safeBeCount * 2;

    const prompt = [
      "あなたは日本の英語初級者向けの熟練英語教師です。",
      `Level 1（Be動詞と一般動詞の見分け）練習用の日本文・英訳データを、Be動詞の文 ${safeBeCount}個、一般動詞の文 ${safeGenCount}個（合計 ${safeBeCount + safeGenCount}個）作成してください。`,
      "",
      "【厳守ルール】",
      "1. すべて現在形のシンプルで自然な文にし、進行形（〜している）は使わないでください。",
      "2. Be動詞の文（type: 'be'）は、身分・職業・形容詞（状態）・場所・天気・時刻など、英訳で確実に am/is/are を使う文にしてください。",
      "3. 一般動詞の文（type: 'general'）は、動作（play, eat, study, go 等）や like/have/live/know/want など、英訳で確実に一般動詞を使う文にしてください。",
      "4. ja（日本文）、en（英訳）、verbNote（なぜBe動詞または一般動詞なのかを日本語で1文解説）を必ず含めてください。",
      `5. 話題の参考: ${pickTopicHint()}`
    ].join("\n");

    const responseSchema = {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: { type: "STRING", enum: ["be", "general"] },
          ja: { type: "STRING" },
          en: { type: "STRING" },
          verbNote: { type: "STRING" }
        },
        required: ["type", "ja", "en", "verbNote"]
      }
    };

    const { parsed, rawText } = await callGeminiJson({ apiKey, model, prompt, responseSchema });
    if (!Array.isArray(parsed)) {
      const err = new Error("Level 1 の生成データが配列形式ではありませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }

    const valid = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      if (item.type !== "be" && item.type !== "general") continue;
      const ja = typeof item.ja === "string" ? item.ja.trim() : "";
      const en = typeof item.en === "string" ? item.en.trim() : "";
      const verbNote = typeof item.verbNote === "string" ? item.verbNote.trim() : "";
      if (!ja || !en || !verbNote) continue;
      valid.push({ type: item.type, ja, en, verbNote });
    }

    if (valid.length === 0) {
      const err = new Error("Level 1 の問題形式チェックを通過したデータがありませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }
    return valid;
  }

  // Level 2：現在形のBe動詞穴埋め（am / is / are）を10問生成
  async function generateLevel2Questions({ apiKey, model }) {
    const prompt = [
      "あなたは日本の英語初級者向けの熟練英語教師です。",
      "Level 2（現在形のBe動詞 am / is / are の穴埋め問題）を10問作成してください。",
      "",
      "【厳守ルール】",
      "1. sentence には空欄をちょうど1つだけ `___`（アンダースコア3つ）として含めてください。",
      "2. answer は必ず 'am', 'is', 'are' のいずれか1つにしてください（10問の中で偏りなく混ぜること）。",
      "3. subject には、その文の主語となる部分（例: 'I', 'My sister', 'Those books', 'Tom and Yuki'）を、sentence 内の表記と完全に一致する文字列で指定してください。",
      "4. 肯定文だけでなく、疑問文（例: '___ your father a teacher?'）や否定文（'___ not'）も少し混ぜてください。",
      "5. translation には自然な日本語訳、explanation には「主語が○○なので〜を使う」という解説を日本語で書いてください。",
      `6. 話題の参考: ${pickTopicHint()}`
    ].join("\n");

    const responseSchema = {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          sentence: { type: "STRING" },
          subject: { type: "STRING" },
          translation: { type: "STRING" },
          answer: { type: "STRING", enum: ["am", "is", "are"] },
          explanation: { type: "STRING" }
        },
        required: ["sentence", "subject", "translation", "answer", "explanation"]
      }
    };

    const { parsed, rawText } = await callGeminiJson({ apiKey, model, prompt, responseSchema });
    if (!Array.isArray(parsed)) {
      const err = new Error("Level 2 の生成データが配列形式ではありませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }

    const valid = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const sentence = normalizeBlank(item.sentence);
      const blanks = sentence.match(/___/g);
      if (!blanks || blanks.length !== 1) continue;

      const answer = typeof item.answer === "string" ? item.answer.trim().toLowerCase() : "";
      if (!["am", "is", "are"].includes(answer)) continue;

      const resolvedSubject = resolveExactSubstring(sentence, item.subject);
      if (!resolvedSubject) continue;

      const translation = typeof item.translation === "string" ? item.translation.trim() : "";
      const explanation = typeof item.explanation === "string" ? item.explanation.trim() : "";
      if (!translation) continue;

      valid.push({
        sentence,
        subject: resolvedSubject,
        translation,
        answer,
        explanation: explanation || `主語「${resolvedSubject}」の現在形なので「${answer}」を使います。`
      });
    }

    if (valid.length === 0) {
      const err = new Error("Level 2 の問題形式チェックを通過した問題がありませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }
    return valid.slice(0, 10);
  }

  // Level 3：現在・過去・未来（原形）のBe動詞穴埋めを10問生成
  async function generateLevel3Questions({ apiKey, model }) {
    const prompt = [
      "あなたは日本の英語学習者向けの熟練英語教師です。",
      "Level 3（現在・過去・未来のBe動詞 am / is / are / was / were / be の穴埋め問題）を10問作成してください。",
      "",
      "【厳守ルール】",
      "1. sentence には空欄をちょうど1つだけ `___`（アンダースコア3つ）として含めてください。",
      "2. 10問の中に、現在形（am/is/are）3〜4問、過去形（was/were）3〜4問、未来形（will + be）3問をバランスよく含めてください。",
      "3. 未来形（tenseType: 'future', answer: 'be'）の文は必ず助動詞 will / Will を含み、その直後のBe動詞を空欄 `___` にしてください（例: 'She will ___ busy tomorrow.'）。",
      "4. すべての文に、主語（subject）と時制を表す目印（tenseWords配列、例: ['yesterday'], ['now'], ['will', 'tomorrow']）を必ず含め、いずれも sentence 内の表記と完全に一致する文字列にしてください。",
      "5. translation には自然な日本語訳、explanation には「時制の目印と主語」に触れた日本語解説を書いてください。",
      `6. 話題の参考: ${pickTopicHint()}`
    ].join("\n");

    const responseSchema = {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          sentence: { type: "STRING" },
          subject: { type: "STRING" },
          tenseWords: {
            type: "ARRAY",
            items: { type: "STRING" }
          },
          tenseType: { type: "STRING", enum: ["present", "past", "future"] },
          translation: { type: "STRING" },
          answer: { type: "STRING", enum: ["am", "is", "are", "was", "were", "be"] },
          explanation: { type: "STRING" }
        },
        required: ["sentence", "subject", "tenseWords", "tenseType", "translation", "answer", "explanation"]
      }
    };

    const { parsed, rawText } = await callGeminiJson({ apiKey, model, prompt, responseSchema });
    if (!Array.isArray(parsed)) {
      const err = new Error("Level 3 の生成データが配列形式ではありませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }

    const valid = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const sentence = normalizeBlank(item.sentence);
      const blanks = sentence.match(/___/g);
      if (!blanks || blanks.length !== 1) continue;

      const answer = typeof item.answer === "string" ? item.answer.trim().toLowerCase() : "";
      if (!["am", "is", "are", "was", "were", "be"].includes(answer)) continue;

      const tenseType = ["present", "past", "future"].includes(item.tenseType)
        ? item.tenseType
        : answer === "be"
        ? "future"
        : answer === "was" || answer === "were"
        ? "past"
        : "present";

      if (answer === "be" && !/\bwill\b/i.test(sentence)) continue;

      const resolvedSubject = resolveExactSubstring(sentence, item.subject);
      if (!resolvedSubject) continue;

      const rawTenseList = Array.isArray(item.tenseWords) ? item.tenseWords : [];
      const resolvedTenseWords = rawTenseList
        .map((tw) => resolveExactSubstring(sentence, tw))
        .filter((tw) => Boolean(tw) && tw.toLowerCase() !== resolvedSubject.toLowerCase());

      if (resolvedTenseWords.length === 0) continue;

      const translation = typeof item.translation === "string" ? item.translation.trim() : "";
      const explanation = typeof item.explanation === "string" ? item.explanation.trim() : "";
      if (!translation) continue;

      valid.push({
        sentence,
        subject: resolvedSubject,
        tenseWords: Array.from(new Set(resolvedTenseWords)),
        tenseType,
        translation,
        answer,
        explanation: explanation || `主語「${resolvedSubject}」と時制の目印から「${answer}」を選びます。`
      });
    }

    if (valid.length === 0) {
      const err = new Error("Level 3 の問題形式チェックを通過した問題がありませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }
    return valid.slice(0, 10);
  }

  async function testGeminiConnection(apiKey, model) {
    const trimmedKey = (apiKey || "").trim();
    if (!trimmedKey) {
      throw new Error("APIキーを入力してください。");
    }

    const url = `${API_BASE}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(trimmedKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Reply with OK." }] }]
      })
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status} ${response.statusText}`;
      try {
        const errJson = await response.json();
        if (errJson?.error?.message) {
          detail = `${detail}: ${errJson.error.message}`;
        }
      } catch (_) {
        // 無視
      }
      const err = new Error("接続テストに失敗しました。");
      err.rawError = detail;
      throw err;
    }

    return true;
  }

  window.BeVerbGeminiService = {
    generateLevel1Sentences,
    generateLevel2Questions,
    generateLevel3Questions,
    testGeminiConnection
  };
})();
