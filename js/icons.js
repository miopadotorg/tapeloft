// Tapeloft's own line icons, drawn on a 24px grid. `F` marks a filled shape.
const F = 'fill="currentColor" stroke="none"';
const PATHS = {
  logo: '<circle cx="7.5" cy="10" r="4.5"/><circle cx="16.5" cy="10" r="4.5"/><circle cx="7.5" cy="10" r="1"/><circle cx="16.5" cy="10" r="1"/><path d="M7.5 14.5c2 4.5 7 4.5 9 0"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  undo: '<path d="M9 7 4 11l5 4M4.5 11H14a5 5 0 0 1 0 10h-2"/>',
  redo: '<path d="m15 7 5 4-5 4m4.5-4H10a5 5 0 0 0 0 10h2"/>',
  metronome: '<path d="M8 3h8l3 18H5zM12 15l6-9M6.5 16h11"/>',
  play: `<path ${F} d="M7 4.5v15l13-7.5z"/>`,
  pause: `<path ${F} d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>`,
  stop: `<rect ${F} x="6" y="6" width="12" height="12" rx="1.5"/>`,
  record: `<circle ${F} cx="12" cy="12" r="8"/>`,
  loop: '<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>',
  tostart: `<path ${F} d="M5 5h2.5v14H5zM20 5v14L9 12z"/>`,
  volume: '<path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  muted: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9l6 6m0-6-6 6"/>',
  updown: '<path d="m7 9 5-6 5 6M7 15l5 6 5-6"/>',
  save: '<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',
  cloud: '<path d="M7 18a5 5 0 0 1-.5-10 6 6 0 0 1 11.5 1.5A4.3 4.3 0 0 1 17 18M12 21v-8m-3 3 3-3 3 3"/>',
  exit: '<path d="M10 4H5v16h5M20 12H9m4-4-4 4 4 4"/>',
  magnet: '<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4zM6 8h4M14 8h4"/>',
  zoomin: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M10.5 8v5M8 10.5h5"/>',
  zoomout: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10.5h5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  dots: `<g ${F}><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></g>`,
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>',
  drum: '<ellipse cx="12" cy="9" rx="8" ry="3.5"/><path d="M4 9v8c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V9M8 12.3V20m8-7.700V20M5 3l6 5m8-5-6 5"/>',
  piano: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M9 14v5M15 14v5M7.500 5v9h3V5M13.500 5v9h3V5"/>',
  pads: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  wave: '<path d="M3 10v4M7 6v12M11 3v18M15 7v10M19 9v6"/>',
  fx: '<path d="M10 4H8.500C7 4 6.500 5 6.200 6.500L4 20M3.500 10H10M12 10l8 10m0-10-8 10"/>',
  pencil: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
  mixer: '<path d="M4 6h10m4 0h2M4 12h3m4 0h9M4 18h11m4 0h1"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  note: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  addnote: '<path d="M13 18V7l8-2v10M2 7h7M5.500 3.500v7"/><circle cx="10.500" cy="18" r="2.500"/><circle cx="18.500" cy="15.500" r="2.500"/>',
  feather: '<path d="M20 4C12 4 7 9 7 17m0 0c7 0 11-3 13-13M4 21l9-10"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.600 5.600l2.100 2.100m8.600 8.600 2.100 2.100m0-12.800-2.100 2.100m-8.600 8.600-2.100 2.100"/><circle cx="12" cy="12" r="6.500"/>',
  automation: '<path d="M4 17 10 9l4 5 6-8"/><circle cx="10" cy="9" r="1.600"/><circle cx="14" cy="14" r="1.600"/>',
  tune: '<path d="M3 18h4V13h5V8h5V4h4M3 8h2m14 8h2"/>',
  file: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M12 18v-7m-3 3 3-3 3 3"/>',
  sampler: '<path d="M4 5v14M8 8v8M12 10v4M16 9v6M20 11v2"/>',
  tuner: '<path d="M8 3v8a4 4 0 0 0 8 0V3M12 15v6"/>',
  master: '<path d="m12 3 8 5-8 13L4 8zM4 8h16"/>',
  looper: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.800.400-1 .900-1 1.700M12 17h.010"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.300a6.500 6.500 0 0 1 3.500 5.700"/>',
  midi: '<circle cx="12" cy="12" r="9"/><path d="M7 12h.010M8.500 8.500h.010M12 7h.010M15.500 8.500h.010M17 12h.010"/>'
};

export function icon(name, size = 20) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k, v] of Object.entries({
    viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: `icon icon-${name}`
  })) el.setAttribute(k, v);
  el.innerHTML = PATHS[name] || '';
  return el;
}

export const TYPE_ICON = { drum: 'drum', synth: 'piano', audio: 'mic', sampler: 'sampler' };
