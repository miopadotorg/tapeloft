// How someone likes songs to be split. Kept apart so that importing can look without loading the splitter.
const KEY = 'tapeloft.split';
const DEFAULTS = { method: null, parts: '4', auto: false, tidy: false, notes: false };
export function splitPrefs() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { ...DEFAULTS }; }
}
export function setSplitPrefs(change) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...splitPrefs(), ...change })); } catch { /* storage is off: this visit only */ }
}
