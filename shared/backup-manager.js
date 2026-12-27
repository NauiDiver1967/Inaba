/**
 * 学習・ゲームデータ 端末保存（バックアップ＆復元）＆節目自動リマインダー共通モジュール
 * - すべてのlocalStorage進捗データ（栽培ゲーム含む）をJSONファイルとして端末に保存・復元可能
 * - セキュリティ保護のため Gemini APIキー等はバックアップに含めない
 * - 前回保存から7日経過、または収穫・単元クリアなどの節目に画面端へ控えめに通知を表示
 */
(function () {
  const META_KEY = "inaba_backup_meta_v1";
  const DB_NAME = "inaba_backup_fs_v1";
  const STORE_NAME = "handles";
  const HANDLE_KEY = "backupFile_SuoLearningPage";
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
  const DISMISS_COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const RECENT_SAVE_GRACE_MS = 10 * 60 * 1000;

  const SENSITIVE_KEYS = new Set([
    "english_edu_shared_api_key_v1",
    "inaba_shared_gemini_api_key_v1",
    "inaba_ai_model_v1",
    // 名簿・座席など個人情報を含むデータは端末内ローカル専用とし、進捗バックアップに含めない
    "inaba_shared_roster_v1",
    "random_picker_classroom_v1",
    "sekigae_app_v1"
  ]);

  const EMBEDDED_API_KEY_SETTINGS = new Set([
    "pronoun_trainer_settings_v1",
    "be_verb_step1_settings_v1"
  ]);

  function isSensitiveKey(key) {
    if (!key) return true;
    if (SENSITIVE_KEYS.has(key)) return true;
    return /api.?key|gemini.?key|roster/i.test(key);
  }

  function readMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (_) { /* ignore */ }
    return {};
  }

  function writeMeta(patch) {
    try {
      const next = { ...readMeta(), ...patch };
      localStorage.setItem(META_KEY, JSON.stringify(next));
      return next;
    } catch (_) {
      return {};
    }
  }

  function formatDateJp(ms) {
    if (!ms || !Number.isFinite(ms)) return "未保存";
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return "未保存";
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${y}/${m}/${day} ${hh}:${mm}`;
  }

  // IndexedDB に保存先ファイルハンドルを記憶し、2回目以降は自動で同じファイルへ上書き保存する
  function openHandleDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB error"));
    });
  }

  async function getSavedFileHandle() {
    try {
      const db = await openHandleDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(HANDLE_KEY);
        req.onsuccess = () => { db.close(); resolve(req.result || null); };
        req.onerror = () => { db.close(); resolve(null); };
      });
    } catch (_) {
      return null;
    }
  }

  async function setSavedFileHandle(handle) {
    try {
      const db = await openHandleDb();
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(handle, HANDLE_KEY);
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); resolve(); };
      });
    } catch (_) { /* ignore */ }
  }

  async function clearSavedFileHandle() {
    try {
      const db = await openHandleDb();
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(HANDLE_KEY);
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); resolve(); };
      });
    } catch (_) { /* ignore */ }
  }

  /**
   * 現在の端末（ブラウザ）に保存されている全進捗データを収集する（APIキーは自動除外）
   */
  function collectExportPayload() {
    const data = {};
    const keys = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === META_KEY || isSensitiveKey(k)) continue;
        let val = localStorage.getItem(k);
        if (val === null) continue;

        if (EMBEDDED_API_KEY_SETTINGS.has(k)) {
          try {
            const obj = JSON.parse(val);
            if (obj && typeof obj === "object" && "apiKey" in obj) {
              val = JSON.stringify({ ...obj, apiKey: "" });
            }
          } catch (_) { /* そのまま保持 */ }
        }
        data[k] = val;
        keys.push(k);
      }
    } catch (_) { /* ignore */ }

    // サマリー作成（復元確認時に分かりやすく表示するため）
    const summary = {
      keyCount: keys.length,
      farmActiveCrop: "",
      farmZukanCount: 0,
      farmCropCount: 0,
      farmHistoryCount: 0
    };
    try {
      if (data.farm_sim_active_v1) {
        const act = JSON.parse(data.farm_sim_active_v1);
        if (act && act.cropId) {
          summary.farmActiveCrop = `${act.cropName || act.cropId} (Week ${act.week || 1})`;
        }
      }
      if (data.farm_sim_zukan_v1) {
        const zuk = JSON.parse(data.farm_sim_zukan_v1);
        if (zuk && Array.isArray(zuk.unlockedEndings)) {
          summary.farmZukanCount = zuk.unlockedEndings.length;
        }
        if (zuk && zuk.cropRecords && typeof zuk.cropRecords === "object") {
          summary.farmCropCount = Object.keys(zuk.cropRecords).length;
        }
        if (zuk && Array.isArray(zuk.history)) {
          summary.farmHistoryCount = zuk.history.length;
        }
      }
    } catch (_) { /* ignore */ }

    return {
      app: "inaba-learning-portal",
      version: 1,
      exportedAt: new Date().toISOString(),
      summary,
      data
    };
  }

  function getProgressSummary() {
    let count = 0;
    let farmActive = false;
    let farmZukan = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === META_KEY || isSensitiveKey(k)) continue;
        count++;
        if (k === "farm_sim_active_v1") farmActive = true;
        if (k === "farm_sim_zukan_v1") {
          try {
            const z = JSON.parse(localStorage.getItem(k) || "{}");
            farmZukan = Array.isArray(z.unlockedEndings) ? z.unlockedEndings.length : 0;
          } catch (_) { /* ignore */ }
        }
      }
    } catch (_) { /* ignore */ }
    return { count, farmActive, farmZukan };
  }

  function finishSaveSuccess(toastMessage, savedFileName) {
    const now = Date.now();
    const patch = {
      lastBackupAt: now,
      pendingMilestone: null,
      lastRemindDismissedAt: 0
    };
    if (savedFileName !== undefined) {
      patch.savedFileName = savedFileName;
    }
    writeMeta(patch);
    updateStatusLabels();
    hideReminderBanner();
    showToast(toastMessage);
  }

  function fallbackDownloadFile(jsonStr, fileName) {
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function writeTextToHandle(handle, text) {
    const writable = await handle.createWritable();
    await writable.write(text);
    await writable.close();
  }

  async function exportToFile(options = {}) {
    const payload = collectExportPayload();
    if (payload.summary.keyCount === 0) {
      alert("現在保存されているゲームや学習の進捗データはまだありません。\n少しプレイ・学習してから保存してください。");
      return false;
    }

    const jsonStr = JSON.stringify(payload, null, 2);
    const fileName = `${options.filePrefix || "SuoLearningPage"}.json`;

    // File System Access API（Chrome / Edge 等）対応時は同じファイルへ直接上書き保存
    if (typeof window.showSaveFilePicker === "function") {
      try {
        if (!options.forcePicker) {
          const savedHandle = await getSavedFileHandle();
          if (savedHandle) {
            try {
              let perm = await savedHandle.queryPermission({ mode: "readwrite" });
              if (perm !== "granted") {
                perm = await savedHandle.requestPermission({ mode: "readwrite" });
              }
              if (perm === "granted") {
                await writeTextToHandle(savedHandle, jsonStr);
                finishSaveSuccess(`✅ 「${savedHandle.name}」へ自動で上書き保存しました！`, savedHandle.name);
                return true;
              }
            } catch (handleErr) {
              if (handleErr && handleErr.name === "AbortError") return false;
              // 保存先ファイルが移動・削除された場合はハンドルをリセットして選び直す
              await clearSavedFileHandle();
            }
          }
        }

        const handle = await window.showSaveFilePicker({
          suggestedName: fileName,
          id: "inaba_backup",
          types: [{
            description: "バックアップJSONファイル",
            accept: { "application/json": [".json"] }
          }]
        });
        await writeTextToHandle(handle, jsonStr);
        await setSavedFileHandle(handle);
        finishSaveSuccess(`✅ 「${handle.name}」に保存しました！（次回からこのファイルを自動上書きします）`, handle.name);
        return true;
      } catch (err) {
        if (err && err.name === "AbortError") {
          return false;
        }
        // file:// 直接起動等で SecurityError / NotSupportedError の場合は標準ダウンロードへフォールバック
      }
    }

    fallbackDownloadFile(jsonStr, fileName);
    finishSaveSuccess("✅ 進捗データを端末に保存しました！（ダウンロードフォルダをご確認ください）", "");
    return true;
  }

  function importFromFile(file, options = {}) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || parsed.app !== "inaba-learning-portal" || !parsed.data || typeof parsed.data !== "object") {
          alert("⚠️ 選択されたファイルは正しいバックアップファイルではありません。");
          return;
        }

        const keys = Object.keys(parsed.data).filter(k => !isSensitiveKey(k) && k !== META_KEY);
        const exportedLabel = parsed.exportedAt ? formatDateJp(Date.parse(parsed.exportedAt)) : "不明";
        const s = parsed.summary || {};
        const detailLines = [
          `・保存日時：${exportedLabel}`,
          `・記録データ件数：${keys.length} 項目`
        ];
        if (s.farmActiveCrop) detailLines.push(`・栽培中の作物：${s.farmActiveCrop}`);
        if (typeof s.farmZukanCount === "number" && s.farmZukanCount > 0) {
          detailLines.push(`・栽培ゲーム結末図鑑：${s.farmZukanCount} 種類解放済み`);
        }
        if (typeof s.farmCropCount === "number" && s.farmCropCount > 0) {
          detailLines.push(`・作物別の収穫/枯死記録：${s.farmCropCount} 作物（履歴 ${s.farmHistoryCount || 0} 件）`);
        }

        const ok = confirm(
          `以下のバックアップデータを復元しますか？\n\n${detailLines.join("\n")}\n\n※現在のブラウザ上の同じ項目は上書きされます（APIキーは保護されます）。`
        );
        if (!ok) return;

        keys.forEach((k) => {
          let valueToWrite = String(parsed.data[k]);
          if (EMBEDDED_API_KEY_SETTINGS.has(k)) {
            try {
              const incoming = JSON.parse(valueToWrite);
              const existingRaw = localStorage.getItem(k);
              const existing = existingRaw ? JSON.parse(existingRaw) : {};
              if (incoming && typeof incoming === "object" && existing && existing.apiKey) {
                valueToWrite = JSON.stringify({ ...incoming, apiKey: existing.apiKey });
              }
            } catch (_) { /* ignore */ }
          }
          localStorage.setItem(k, valueToWrite);
        });

        writeMeta({
          lastBackupAt: Date.now(),
          pendingMilestone: null
        });
        updateStatusLabels();
        hideReminderBanner();

        if (typeof options.onRestore === "function") {
          options.onRestore(parsed);
          showToast("📂 データを復元しました！");
        } else {
          alert("✅ データの復元が完了しました！画面を再読み込みして反映します。");
          window.location.reload();
        }
      } catch (err) {
        alert(`⚠️ 復元に失敗しました：${err.message}`);
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  function triggerImportPicker(options = {}) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.style.display = "none";
    input.addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importFromFile(f, options);
      input.remove();
    });
    document.body.appendChild(input);
    input.click();
  }

  function injectStyles() {
    if (document.getElementById("inabaBackupStyles")) return;
    const style = document.createElement("style");
    style.id = "inabaBackupStyles";
    style.textContent = `
      .inaba-backup-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .inaba-btn-save, .inaba-btn-restore {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-family: inherit;
        font-size: 0.82rem;
        font-weight: 800;
        padding: 7px 13px;
        border-radius: 999px;
        cursor: pointer;
        transition: transform 0.12s ease, filter 0.12s ease, box-shadow 0.12s ease;
        white-space: nowrap;
      }
      .inaba-btn-save {
        border: 1.5px solid #0284c7;
        background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
        color: #ffffff;
        box-shadow: 0 3px 10px rgba(2, 132, 199, 0.22);
      }
      .inaba-btn-save:hover {
        filter: brightness(1.07);
        transform: translateY(-1px);
      }
      .inaba-btn-restore {
        border: 1.5px solid #059669;
        background: #ecfdf5;
        color: #065f46;
      }
      .inaba-btn-restore:hover {
        background: #d1fae5;
        transform: translateY(-1px);
      }
      .inaba-backup-meta {
        font-size: 0.76rem;
        font-weight: 700;
        color: #475569;
      }
      .inaba-reminder-toast {
        position: fixed;
        right: 16px;
        bottom: 16px;
        z-index: 9999;
        max-width: 340px;
        width: calc(100vw - 32px);
        background: #ffffff;
        border: 2px solid #0284c7;
        border-radius: 14px;
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.22);
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        animation: inabaSlideUp 0.25s ease-out;
      }
      @keyframes inabaSlideUp {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .inaba-reminder-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
      }
      .inaba-reminder-title {
        font-size: 0.85rem;
        font-weight: 800;
        color: #0f172a;
        line-height: 1.45;
      }
      .inaba-reminder-sub {
        font-size: 0.76rem;
        color: #475569;
        line-height: 1.45;
      }
      .inaba-reminder-btns {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .inaba-btn-later {
        appearance: none;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        color: #475569;
        font-family: inherit;
        font-size: 0.78rem;
        font-weight: 700;
        padding: 6px 11px;
        border-radius: 999px;
        cursor: pointer;
      }
      .inaba-btn-later:hover {
        background: #e2e8f0;
      }
      .inaba-mini-feedback {
        position: fixed;
        right: 16px;
        bottom: 16px;
        z-index: 10000;
        background: #0f172a;
        color: #ffffff;
        font-size: 0.84rem;
        font-weight: 700;
        padding: 10px 16px;
        border-radius: 12px;
        box-shadow: 0 10px 26px rgba(15, 23, 42, 0.3);
      }
    `;
    document.head.appendChild(style);
  }

  let registeredImportOptions = {};
  let registeredMetaEls = [];

  function updateStatusLabels() {
    const meta = readMeta();
    let label = "まだファイル保存していません";
    if (meta.lastBackupAt) {
      label = meta.savedFileName
        ? `最終ファイル保存：${formatDateJp(meta.lastBackupAt)}（自動上書き先：${meta.savedFileName}）`
        : `最終ファイル保存：${formatDateJp(meta.lastBackupAt)}`;
    }
    registeredMetaEls.forEach((el) => {
      if (el) el.textContent = label;
    });
  }

  function showToast(message) {
    injectStyles();
    const existing = document.getElementById("inabaBackupToast");
    if (existing) existing.remove();
    const div = document.createElement("div");
    div.id = "inabaBackupToast";
    div.className = "inaba-mini-feedback";
    div.textContent = message;
    document.body.appendChild(div);
    setTimeout(() => {
      if (div.parentNode) div.remove();
    }, 3600);
  }

  function hideReminderBanner() {
    const b = document.getElementById("inabaReminderBanner");
    if (b) b.remove();
  }

  function showReminderBanner(titleText, subText, options = {}) {
    injectStyles();
    hideReminderBanner();
    const banner = document.createElement("aside");
    banner.id = "inabaReminderBanner";
    banner.className = "inaba-reminder-toast";
    banner.setAttribute("role", "status");
    banner.innerHTML = `
      <div class="inaba-reminder-head">
        <div class="inaba-reminder-title"></div>
      </div>
      <div class="inaba-reminder-sub"></div>
      <div class="inaba-reminder-btns">
        <button type="button" class="inaba-btn-save" data-rem-save="1">💾 今すぐデータを保存</button>
        <button type="button" class="inaba-btn-later" data-rem-later="1">あとで</button>
      </div>
    `;
    banner.querySelector(".inaba-reminder-title").textContent = titleText;
    banner.querySelector(".inaba-reminder-sub").textContent = subText;

    banner.querySelector("[data-rem-save]").addEventListener("click", () => {
      exportToFile(options);
    });
    banner.querySelector("[data-rem-later]").addEventListener("click", () => {
      writeMeta({
        lastRemindDismissedAt: Date.now(),
        pendingMilestone: null
      });
      hideReminderBanner();
    });

    document.body.appendChild(banner);
  }

  /**
   * 節目イベント通知（収穫・図鑑解放・単元クリア・合格など）
   */
  function notifyMilestone(reasonText, options = {}) {
    const meta = readMeta();
    const now = Date.now();
    // 直近10分以内に保存したばかりなら連続通知を控える
    if (meta.lastBackupAt && now - meta.lastBackupAt < RECENT_SAVE_GRACE_MS && !options.force) {
      return;
    }
    writeMeta({
      pendingMilestone: { reason: reasonText, at: now }
    });
    showReminderBanner(
      `🎉 ${reasonText}`,
      "データ消失を防ぐため、そろそろ進捗を端末に保存しませんか？",
      { ...registeredImportOptions, ...options }
    );
  }

  /**
   * ページ読み込み時の自動リマインド判定（7日経過 or 未消化の節目通知）
   */
  function checkAutoReminder(options = {}) {
    const prog = getProgressSummary();
    if (prog.count === 0) return;

    const meta = readMeta();
    const now = Date.now();

    // データ初記録日時がなければ初回記録として保存
    if (!meta.firstDataAt) {
      writeMeta({ firstDataAt: now });
    }

    // 1. 保留中の節目通知があれば優先表示（24時間以内）
    if (meta.pendingMilestone && meta.pendingMilestone.reason) {
      const ageMs = now - (meta.pendingMilestone.at || 0);
      if (ageMs < DISMISS_COOLDOWN_MS) {
        showReminderBanner(
          `🎉 ${meta.pendingMilestone.reason}`,
          "大切な記録が消えないよう、そろそろ進捗を保存しませんか？",
          { ...registeredImportOptions, ...options }
        );
        return;
      }
    }

    // 2. 前回バックアップから7日経過チェック
    const baseTime = meta.lastBackupAt || meta.firstDataAt || now;
    const elapsedDays = Math.floor((now - baseTime) / (24 * 60 * 60 * 1000));
    const dismissedRecently = meta.lastRemindDismissedAt && (now - meta.lastRemindDismissedAt < DISMISS_COOLDOWN_MS);

    if (now - baseTime >= SEVEN_DAYS_MS && !dismissedRecently) {
      const msg = meta.lastBackupAt
        ? `前回のバックアップから ${elapsedDays}日 経ちました。`
        : `データの記録開始から ${elapsedDays}日 経ちました（まだバックアップがありません）。`;
      showReminderBanner(
        "💾 そろそろ進捗を保存しませんか？",
        `${msg} 栽培データや学習記録をファイル保存しておくと安心です。`,
        { ...registeredImportOptions, ...options }
      );
    }
  }

  /**
   * 任意のコンテナに「💾 データを保存」「📂 データを復元」ボタンを配置する
   */
  function mountButtons(target, options = {}) {
    injectStyles();
    const container = typeof target === "string" ? document.querySelector(target) : target;
    if (!container) return;

    if (options.onRestore) {
      registeredImportOptions = options;
    }

    const wrap = document.createElement("div");
    wrap.className = "inaba-backup-actions";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "inaba-btn-save";
    saveBtn.textContent = options.saveLabel || "💾 データを保存";
    saveBtn.addEventListener("click", () => exportToFile(options));

    const restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
    restoreBtn.className = "inaba-btn-restore";
    restoreBtn.textContent = options.restoreLabel || "📂 データを復元";
    restoreBtn.addEventListener("click", () => triggerImportPicker(options));

    wrap.appendChild(saveBtn);
    wrap.appendChild(restoreBtn);

    if (options.showStatus !== false) {
      const statusSpan = document.createElement("span");
      statusSpan.className = "inaba-backup-meta";
      registeredMetaEls.push(statusSpan);
      wrap.appendChild(statusSpan);
    }

    container.appendChild(wrap);
    updateStatusLabels();
  }

  function bindDataAttributes(options = {}) {
    injectStyles();
    if (options.onRestore) registeredImportOptions = options;

    document.querySelectorAll("[data-backup-export]").forEach((btn) => {
      if (btn.dataset.backupBound) return;
      btn.dataset.backupBound = "1";
      btn.addEventListener("click", () => exportToFile(options));
    });
    document.querySelectorAll("[data-backup-import]").forEach((btn) => {
      if (btn.dataset.backupBound) return;
      btn.dataset.backupBound = "1";
      btn.addEventListener("click", () => triggerImportPicker(options));
    });
    document.querySelectorAll("[data-backup-status]").forEach((el) => {
      if (!registeredMetaEls.includes(el)) registeredMetaEls.push(el);
    });
    updateStatusLabels();
  }

  window.INABA_BACKUP = {
    exportToFile,
    chooseSaveLocation: (options = {}) => exportToFile({ ...options, forcePicker: true }),
    triggerImportPicker,
    importFromFile,
    notifyMilestone,
    checkAutoReminder,
    mountButtons,
    bindDataAttributes,
    getProgressSummary,
    readMeta
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bindDataAttributes();
      checkAutoReminder();
    });
  } else {
    bindDataAttributes();
    checkAutoReminder();
  }
})();
