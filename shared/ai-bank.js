/**
 * 全5教科共通 Gemini AI 問題保存バンク＆共有APIキー管理
 */
(function () {
  const SHARED_KEY_STORAGE = "english_edu_shared_api_key_v1";
  const BANK_PREFIX = "inaba_ai_bank_v1_";
  const MODEL_STORAGE_KEY = "inaba_ai_model_v1";

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (_) {
      return false;
    }
  }

  function getSharedApiKey() {
    try {
      const k = localStorage.getItem(SHARED_KEY_STORAGE);
      if (k && k.trim()) return k.trim();
    } catch (_) { /* ignore */ }
    const p = readJson("pronoun_trainer_settings_v1", {});
    const b = readJson("be_verb_step1_settings_v1", {});
    return (p.apiKey || b.apiKey || "").trim();
  }

  function setSharedApiKey(apiKey) {
    const trimmed = (apiKey || "").trim();
    try {
      if (trimmed) {
        localStorage.setItem(SHARED_KEY_STORAGE, trimmed);
        window.name = JSON.stringify({ __sharedApiKey: trimmed });
      } else {
        localStorage.removeItem(SHARED_KEY_STORAGE);
      }
    } catch (_) { /* ignore */ }
  }

  function clearSharedApiKey() {
    try {
      localStorage.removeItem(SHARED_KEY_STORAGE);
    } catch (_) { /* ignore */ }
    ["pronoun_trainer_settings_v1", "be_verb_step1_settings_v1"].forEach(k => {
      const saved = readJson(k, null);
      if (saved && typeof saved === "object" && "apiKey" in saved) {
        writeJson(k, { ...saved, apiKey: "" });
      }
    });
    try {
      if (window.name && window.name.startsWith("{")) window.name = "";
    } catch (_) { /* ignore */ }
  }

  function bankKey(subjectId, unitId) {
    return `${BANK_PREFIX}${subjectId}_${unitId}`;
  }

  function isValidQuestion(q) {
    if (!q || typeof q !== "object") return false;
    if (typeof q.question !== "string" || !q.question.trim()) return false;
    if (!Array.isArray(q.choices) || q.choices.length < 3 || q.choices.length > 4) return false;
    const uniq = new Set(q.choices.map(c => String(c).trim()).filter(Boolean));
    if (uniq.size !== q.choices.length) return false;
    if (typeof q.answer !== "string" || !q.choices.includes(q.answer)) return false;
    return true;
  }

  function getUnitBank(subjectId, unitId) {
    const arr = readJson(bankKey(subjectId, unitId), []);
    return Array.isArray(arr) ? arr.filter(isValidQuestion) : [];
  }

  function saveUnitBank(subjectId, unitId, list) {
    writeJson(bankKey(subjectId, unitId), list);
  }

  function appendUnitBank(subjectId, unitId, newItems) {
    const existing = getUnitBank(subjectId, unitId);
    const seen = new Set(existing.map(q => q.question.trim().toLowerCase()));
    let added = 0;
    const merged = existing.slice();
    for (const item of newItems) {
      if (!isValidQuestion(item)) continue;
      const key = item.question.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push({
        id: item.id || `ai_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        level: String(item.level || "all"),
        topic: String(item.topic || "AI生成問題"),
        question: item.question.trim(),
        choices: item.choices.map(c => String(c).trim()),
        answer: String(item.answer).trim(),
        hint: String(item.hint || "問題文のキーワードに注目して考えてみましょう。"),
        exp: String(item.exp || `正解は「${item.answer}」です。`),
        savedAt: item.savedAt || new Date().toISOString()
      });
      added++;
    }
    saveUnitBank(subjectId, unitId, merged);
    return { added, total: merged.length };
  }

  function clearUnitBank(subjectId, unitId) {
    try {
      localStorage.removeItem(bankKey(subjectId, unitId));
    } catch (_) { /* ignore */ }
  }

  function getSubjectSummary(subjectId) {
    const cat = window.INABA_CATALOG && window.INABA_CATALOG[subjectId];
    if (!cat) return { total: 0, byUnit: {} };
    let total = 0;
    const byUnit = {};
    cat.units.forEach(u => {
      const cnt = getUnitBank(subjectId, u.id).length;
      byUnit[u.id] = cnt;
      total += cnt;
    });
    return { total, byUnit };
  }

  function exportSubjectBundle(subjectId) {
    const cat = window.INABA_CATALOG && window.INABA_CATALOG[subjectId];
    const units = {};
    if (cat) {
      cat.units.forEach(u => {
        const list = getUnitBank(subjectId, u.id);
        if (list.length > 0) units[u.id] = list;
      });
    }
    return {
      version: 1,
      subject: subjectId,
      exportedAt: new Date().toISOString(),
      units
    };
  }

  function importSubjectBundle(subjectId, data) {
    if (!data || typeof data !== "object") throw new Error("JSONの形式が正しくありません。");
    let totalAdded = 0;
    if (Array.isArray(data)) {
      throw new Error("教科単位のJSONファイル（units を含む形式）を選択してください。");
    }
    const unitsObj = data.units && typeof data.units === "object" ? data.units : null;
    if (!unitsObj) throw new Error("units データが見つかりません。");
    Object.keys(unitsObj).forEach(unitId => {
      if (Array.isArray(unitsObj[unitId])) {
        const res = appendUnitBank(subjectId, unitId, unitsObj[unitId]);
        totalAdded += res.added;
      }
    });
    return totalAdded;
  }

  function getPreferredModel() {
    try {
      return localStorage.getItem(MODEL_STORAGE_KEY) || "gemini-2.5-flash";
    } catch (_) {
      return "gemini-2.5-flash";
    }
  }

  function setPreferredModel(model) {
    try {
      localStorage.setItem(MODEL_STORAGE_KEY, model || "gemini-2.5-flash");
    } catch (_) { /* ignore */ }
  }

  window.INABA_AI_BANK = {
    getSharedApiKey,
    setSharedApiKey,
    clearSharedApiKey,
    getUnitBank,
    saveUnitBank,
    appendUnitBank,
    clearUnitBank,
    getSubjectSummary,
    exportSubjectBundle,
    importSubjectBundle,
    getPreferredModel,
    setPreferredModel,
    isValidQuestion
  };
})();
