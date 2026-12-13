/* ==========================================================================
   YourTPO LocalStorage Persistence Adapter
   (Preserves state across page refreshes until Supabase backend is wired)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.storage = (function () {
  const PREFIX = 'yourtpo_v1_';

  function load(key, fallback) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      if (raw === null) return fallback;
      const parsed = JSON.parse(raw);
      if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
      if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fallback;
      }
      return parsed;
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota or private-mode restrictions gracefully
    }
  }

  function clearAll() {
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => window.localStorage.removeItem(k));
    } catch (e) {
      // Ignore
    }
  }

  return { load, save, clearAll };
})();
