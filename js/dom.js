export const $ = (sel, root = document) => root.querySelector(sel);

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'value' || k === 'checked') continue;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat().filter((c) => c != null && c !== false));
  // Set after children exist, so a <select> can match its options.
  if (props?.value != null) el.value = props.value;
  if (props?.checked) el.checked = true;
  return el;
}

// Follow a pointer gesture until release.
export function drag(event, onMove, onUp) {
  const x = event.clientX;
  const y = event.clientY;
  const id = event.pointerId;
  const move = (e) => { if (e.pointerId === id) onMove(e.clientX - x, e.clientY - y, e); };
  const up = (e) => {
    if (e.pointerId !== id) return;
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', up);
    removeEventListener('pointercancel', up);
    onUp?.(e.clientX - x, e.clientY - y, e);
  };
  addEventListener('pointermove', move);
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
}

// `choices` are buttons beside the message: [[label, what it does]].
export function toast(message, choices = []) {
  const el = $('#toast');
  el.textContent = message;
  const hide = () => { el.hidden = true; };
  el.append(...choices.map(([label, fn]) => h('button', { class: 'pill', onclick: () => { hide(); fn(); } }, label)));
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(hide, choices.length ? 15000 : 4500);
}

export function modal(title, ...content) {
  const dialog = $('#modal');
  const close = () => dialog.close();
  dialog.replaceChildren(
    h('div', { class: 'modal-head' }, h('h2', {}, title), h('button', { class: 'btn', onclick: close }, 'Close')),
    h('div', { class: 'modal-body' }, ...content)
  );
  if (!dialog.open) dialog.showModal();
  return close;
}

export function slider(label, { id, min, max, step, value, format = (v) => v.toFixed(2), onstart, oninput, onend }) {
  const out = h('output', {}, format(value));
  const input = h('input', {
    type: 'range', id, min, max, step, value,
    oninput: (e) => {
      onstart?.();
      const v = Number(e.target.value);
      out.textContent = format(v);
      oninput(v);
    },
    onchange: () => onend?.()
  });
  return h('label', { class: 'slider' }, h('span', {}, label), input, out);
}

// A small popup list next to `anchor`. Items are {label, run, on, icon} or a ready-made node.
export function menu(anchor, items, { keep = false } = {}) {
  closeMenu();
  const el = h('div', { class: 'menu', role: 'menu' }, ...items.filter(Boolean).map((item) => (item instanceof Node ? item
    : h('button', {
      role: 'menuitem', class: item.on ? 'on' : '', 'data-item': item.id,
      onclick: () => { if (!keep) closeMenu(); item.run(); }
    }, item.label, item.on && h('b', {}, '✓')))));
  // Inside an open dialog, the menu has to live in the dialog to be on top.
  (anchor.closest('dialog') || document.body).append(el);
  const a = anchor.getBoundingClientRect();
  const m = el.getBoundingClientRect();
  el.style.left = `${Math.max(6, Math.min(a.left, innerWidth - m.width - 6))}px`;
  el.style.top = `${a.bottom + m.height + 8 > innerHeight ? Math.max(6, a.top - m.height - 4) : a.bottom + 4}px`;
  const outside = (e) => { if (!el.contains(e.target)) closeMenu(); };
  const escape = (e) => { if (e.key === 'Escape') { e.preventDefault(); closeMenu(); } };
  setTimeout(() => addEventListener('pointerdown', outside, true));
  addEventListener('keydown', escape, true);
  openMenu = () => {
    el.remove();
    removeEventListener('pointerdown', outside, true);
    removeEventListener('keydown', escape, true);
  };
}

let openMenu = null;
export function closeMenu() {
  openMenu?.();
  openMenu = null;
}

// A rotary control for a 0..1 value: drag up or down, or use the arrow keys.
export function knob(label, value, { id, format, onstart, oninput, onend }) {
  let v = value;
  const out = h('output', {}, format(v));
  const dial = h('div', {
    class: 'dial', id, role: 'slider', tabindex: 0, 'aria-label': label,
    'aria-valuemin': 0, 'aria-valuemax': 100
  }, h('i'));
  const show = () => {
    dial.style.setProperty('--v', v);
    dial.setAttribute('aria-valuenow', Math.round(v * 100));
    dial.setAttribute('aria-valuetext', format(v));
    out.textContent = format(v);
  };
  const set = (next) => {
    v = Math.min(1, Math.max(0, next));
    show();
    oninput(v);
  };
  dial.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dial.focus({ preventScroll: true });
    const from = v;
    onstart?.();
    drag(e, (dx, dy) => set(from + (dx - dy) / 160), () => onend?.());
  });
  dial.addEventListener('keydown', (e) => {
    const step = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[e.key];
    if (!step) return;
    e.preventDefault();
    onstart?.();
    set(v + step);
    onend?.();
  });
  show();
  return h('div', { class: 'knob' }, dial, h('span', {}, label), out);
}
