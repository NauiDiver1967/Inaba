// Gemini API連携モジュール（10問の代名詞問題をリアルタイム生成）

(function () {
  const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

  // 設定に応じた利用可能な代名詞一覧と格一覧を返す
  function getAllowedPronouns(includeReflexive) {
    const allowedCases = includeReflexive
      ? ["subject", "possessive", "object", "possessivePronoun", "reflexive"]
      : ["subject", "possessive", "object", "possessivePronoun"];

    const wordMap = new Map();
    for (const row of window.PRONOUN_ROWS) {
      for (const caseKey of allowedCases) {
        const word = row.forms[caseKey];
        if (word) {
          wordMap.set(word.toLowerCase(), word);
        }
      }
    }
    return { allowedCases, wordMap };
  }

  // ランダムな話題シードを生成し、毎回の出題バリエーションを広げる
  function pickTopicHint() {
    const topics = [
      "学校生活、部活動、友達との会話",
      "旅行、空港、ホテル、観光",
      "料理、買い物、カフェ、レストラン",
      "音楽、映画、読書、アート",
      "スポーツ、健康、アウトドア",
      "家族、ペット、休日の過ごし方",
      "仕事、オフィス、チームプロジェクト",
      "季節のイベント、天気、自然"
    ];
    return topics[Math.floor(Math.random() * topics.length)];
  }

  // AIが返した空欄表記のゆらぎを ___ に正規化する
  function normalizeBlank(sentence) {
    if (typeof sentence !== "string") return "";
    // 2個以上の連続アンダースコア、または ( ___ ) などを統一
    let normalized = sentence.replace(/\(\s*_{2,}\s*\)/g, "___");
    normalized = normalized.replace(/_{2,}/g, "___");
    return normalized.trim();
  }

  // 生成結果を検証・正規化する
  function sanitizeQuestions(rawList, includeReflexive) {
    if (!Array.isArray(rawList)) return [];
    const { allowedCases, wordMap } = getAllowedPronouns(includeReflexive);
    const validQuestions = [];

    for (const item of rawList) {
      if (!item || typeof item !== "object") continue;
      const sentence = normalizeBlank(item.sentence);
      const translation = typeof item.translation === "string" ? item.translation.trim() : "";
      const rawAnswer = typeof item.answer === "string" ? item.answer.trim().toLowerCase() : "";
      const caseType = typeof item.caseType === "string" ? item.caseType.trim() : "";
      const explanation = typeof item.explanation === "string" ? item.explanation.trim() : "";
      const rawLevel = typeof item.level === "string" ? item.level.trim() : "";
      const level =
        rawLevel === "jhs1" || rawLevel === "jhs23" || rawLevel === "high"
          ? rawLevel
          : rawLevel === "standard"
          ? "jhs23"
          : "jhs1";

      // 空欄がちょうど1つ存在することを確認
      const blankMatches = sentence.match(/___/g);
      if (!blankMatches || blankMatches.length !== 1) continue;

      // 日本語訳と有効な代名詞が存在することを確認
      if (!translation || !wordMap.has(rawAnswer)) continue;
      if (!allowedCases.includes(caseType)) continue;

      const canonicalAnswer = wordMap.get(rawAnswer);

      // answer が指定された caseType のいずれかの行に実際に存在するか検証
      const matchesCase = window.PRONOUN_ROWS.some((row) => {
        const form = row.forms[caseType];
        return form && form.toLowerCase() === canonicalAnswer.toLowerCase();
      });
      if (!matchesCase) continue;

      validQuestions.push({
        sentence,
        translation,
        answer: canonicalAnswer,
        caseType,
        level,
        explanation: explanation || `${window.CASE_LABEL_MAP[caseType]}の「${canonicalAnswer}」が入ります。`,
        source: "gemini"
      });
    }

    return validQuestions;
  }

  // Gemini APIを呼び出して10問を生成する
  async function generatePronounQuestions({ apiKey, model, difficulty, includeReflexive }) {
    const trimmedKey = (apiKey || "").trim();
    if (!trimmedKey) {
      throw new Error("Gemini APIキーが設定されていません。設定画面からAPIキーを入力してください。");
    }

    const { allowedCases, wordMap } = getAllowedPronouns(includeReflexive);
    const allowedWordsList = Array.from(new Set(wordMap.values())).join(", ");

    const difficultyInstruction =
      difficulty === "jhs1"
        ? "中学1年レベルの短くやさしい単文のみ（4〜8語程度）。使ってよい文法はbe動詞・現在形の一般動詞（3単現のs含む）・簡単な命令文・Let'sのみ。過去形・助動詞(should/may等)・不定詞・動名詞(be good at ~ing等)・第4/5文型(show/give/tell+人+物, keep O C)・後置修飾・接続詞(when/if/because等)は絶対に使わないでください。"
        : difficulty === "jhs23"
        ? "中学2〜3年レベルの標準的な英文（過去形・過去進行形・未来表現・接続詞when/if/because・不定詞・動名詞・助動詞・第4文型・受動態・基本の再帰代名詞など）。高校レベルの仮定法・分詞構文・Although・対比のwhile・二重所有格は使わないでください。"
        : difficulty === "high"
        ? "高校標準レベルの自然な英文（仮定法・分詞構文・形式目的語make it・動名詞の意味上の主語・Although/whereas/while対比・二重所有格・強意用法の再帰代名詞など）。難解すぎる専門用語は避けてください。"
        : "中学1年レベル・中学2〜3年レベル・高校レベルをそれぞれの学習範囲を守ってバランスよく混ぜてください。";

    const caseInstruction = includeReflexive
      ? "主格(subject)・所有格(possessive)・目的格(object)・所有代名詞(possessivePronoun)・再帰代名詞(reflexive)から偏りなく出題してください。"
      : "主格(subject)・所有格(possessive)・目的格(object)・所有代名詞(possessivePronoun)の4種類から偏りなく2〜3問ずつ出題してください。再帰代名詞(myself等)は出題しないでください。";

    const prompt = [
      "あなたは日本の英語学習者向けの熟練英語教師です。",
      "代名詞の穴埋め練習問題をちょうど10問作成してください。",
      "",
      "【厳守ルール】",
      "1. 各問題の sentence には空欄をちょうど1つだけ `___`（アンダースコア3つ）として含めてください。",
      `2. 正解の answer は必ず次の単語リストの中から1つだけ選んでください: ${allowedWordsList}`,
      `3. ${caseInstruction}`,
      "4. 10問の中で、1人称・2人称・3人称（単数/複数）がバランスよく混ざるようにしてください。",
      "5. translation（日本語訳）には、空欄に入る代名詞の人称・数・性別が曖昧にならないよう、必ず「私は」「あなたに」「彼の」「彼女のもの」「それの」「私たちを」「彼らの」などを明確に含めてください。",
      "6. 空欄に他の代名詞を入れても文脈上成立してしまう曖昧な文は避けてください。",
      `7. 難易度: ${difficultyInstruction}`,
      `8. 今回のテーマ参考（多様性を出すため）: ${pickTopicHint()}`,
      "9. explanation には、なぜその格・代名詞になるのかを日本語で1〜2文でわかりやすく解説してください。"
    ].join("\n");

    const requestBody = {
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.9,
        responseMimeType: "application/json",
        responseSchema: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              sentence: { type: "STRING" },
              translation: { type: "STRING" },
              answer: { type: "STRING" },
              caseType: {
                type: "STRING",
                enum: allowedCases
              },
              level: {
                type: "STRING",
                enum: ["jhs1", "jhs23", "high"]
              },
              explanation: { type: "STRING" }
            },
            required: ["sentence", "translation", "answer", "caseType", "level", "explanation"]
          }
        }
      }
    };

    const url = `${API_BASE}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(trimmedKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      let rawError = `HTTP ${response.status} ${response.statusText}`;
      try {
        const errJson = await response.json();
        if (errJson?.error?.message) {
          rawError = `${rawError}: ${errJson.error.message}`;
        }
      } catch (_) {
        // JSON解析に失敗した場合はステータス文字列をそのまま使う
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

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (parseErr) {
      const err = new Error("Gemini APIの応答をJSONとして解析できませんでした。");
      err.rawError = parseErr.message;
      throw err;
    }

    const sanitized = sanitizeQuestions(parsed, includeReflexive);
    if (sanitized.length === 0) {
      const err = new Error("Gemini APIが生成した問題が形式チェックを通過できませんでした。");
      err.rawError = rawText.slice(0, 300);
      throw err;
    }

    return sanitized.slice(0, 10);
  }

  // APIキーとモデルの疎通確認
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

  window.GeminiQuizService = {
    generatePronounQuestions,
    testGeminiConnection
  };
})();
