const SAVE_KEY = "andaman-expedition-save-v1";

export const SaveSystem = {
  save(data) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); return true; }
    catch (error) { console.warn("Could not save progress", error); return false; }
  },
  load() {
    try {
      const raw=localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) { console.warn("Could not load progress", error); return null; }
  },
  clear() { localStorage.removeItem(SAVE_KEY); }
};