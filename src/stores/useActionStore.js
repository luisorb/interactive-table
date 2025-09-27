import { create } from "zustand";

const ACTIONS_KEY = "mi_tabla_actions_log_v1";

const saved = (() => {
  try {
    const s = localStorage.getItem(ACTIONS_KEY);
    return s ? JSON.parse(s) : [];
  } catch (e) {
    return [];
  }
})();

export const useActionStore = create((set, get) => ({
  activeAction: null,
  actionsLog: saved,
  setActiveAction: (action) => set({ activeAction: action }),
  clearActiveAction: () => set({ activeAction: null }),
  pushActionLog: (entry) => {
    const ts = new Date().toISOString();
    const newLog = [{ ...entry, ts }, ...get().actionsLog].slice(0, 50);
    try {
      localStorage.setItem(ACTIONS_KEY, JSON.stringify(newLog));
    } catch (e) {}
    set({ actionsLog: newLog });
  },
  resetLog: () => {
    try {
      localStorage.removeItem(ACTIONS_KEY);
    } catch (e) {}
    set({ actionsLog: [] });
  },
}));
