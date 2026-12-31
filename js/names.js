// The name others see, kept in this browser.
export function displayName(next) {
  try {
    if (next !== undefined) localStorage.setItem('tapeloft.name', next);
    return localStorage.getItem('tapeloft.name') || '';
  } catch { return next || ''; }
}
