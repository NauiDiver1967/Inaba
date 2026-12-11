/**
 * 英語トレーニング共通：解答後の自動音声読み上げ ON/OFF 設定管理
 */
(function () {
  const STORAGE_KEY = "english_edu_auto_speak_v1";

  function isAutoSpeakEnabled() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "0";
    } catch (_) {
      return true;
    }
  }

  function setAutoSpeakEnabled(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
    } catch (_) { /* ignore */ }
    if (!enabled && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) { /* ignore */ }
    }
  }

  function bindToggleButton(btn, opts = {}) {
    if (!btn) return;
    const onText = opts.onText || "🔊 自動音声：ON";
    const offText = opts.offText || "🔇 自動音声：OFF";

    const sync = () => {
      const on = isAutoSpeakEnabled();
      btn.textContent = on ? onText : offText;
      btn.setAttribute("aria-pressed", String(on));
      btn.classList.toggle("is-muted", !on);
      btn.title = on
        ? "解答後に英文を自動再生します（クリックでOFF）"
        : "解答後の自動音声を停止中（「英文を聞く」ボタンで手動再生できます）";
    };

    btn.addEventListener("click", () => {
      setAutoSpeakEnabled(!isAutoSpeakEnabled());
      sync();
    });

    sync();
    return sync;
  }

  window.INABA_ENGLISH_AUDIO = {
    isAutoSpeakEnabled,
    setAutoSpeakEnabled,
    bindToggleButton
  };
})();
