// Inline SVG icon set (24px grid, 1.75 stroke) — consistent line style across the site.
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.7L16 9.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
  panel: '<path d="M4 18 6.5 6h11L20 18H4Z"/><path d="M5.3 12h13.4M10 6l-1 12M14 6l1 12M12 18v3M8 21h8"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3M10.5 9l-2 3h4l-2 3"/>',
  grid: '<path d="M12 3v4M8 7h8l-2 14h-4L8 7ZM6 11h12M7 15h10"/>',
  bolt: '<path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z"/>',
  tree: '<path d="m12 3-6 9h3l-4 6h14l-4-6h3l-6-9ZM12 18v3"/>',
  school: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11.2V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.8M21 9v6"/>',
  metro: '<path d="M4 18 8 6l4 8 4-8 4 12"/><path d="M2 21h20"/>',
  bag: '<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  terrace: '<path d="M3 21h18M5 21V10M19 21V10M3 10h18M12 3 3 8h18l-9-5ZM9 14h6M9 17h6"/>',
  spa: '<path d="M12 20c-4.5 0-8-3-8-7 3 0 6 1.2 8 4 2-2.8 5-4 8-4 0 4-3.5 7-8 7Z"/><path d="M12 17c-1.6-2.4-2-5.6 0-10 2 4.4 1.6 7.6 0 10Z"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 3a14 14 0 0 1 0 18M3 12h18M5.5 5.5c3.5 2.5 9.5 2.5 13 0M5.5 18.5c3.5-2.5 9.5-2.5 13 0"/>',
  lake: '<path d="M3 15c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 19c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/><path d="M8 11a4 4 0 0 1 8 0"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h3l2.4 12.2a1 1 0 0 0 1 .8h9a1 1 0 0 0 1-.8L20.5 7H6.3"/>',
  home: '<path d="m3 11 9-7 9 7"/><path d="M5 9.5V20h14V9.5M10 20v-6h4v6"/>',
  building: '<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h5a1 1 0 0 1 1 1v11M8 7h2M8 11h2M8 15h2M2 21h20"/>',
  ruler: '<path d="m3 17 14-14 4 4L7 21l-4-4Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  play: '<path d="M7 4.5v15l13-7.5-13-7.5Z"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8.2-8.2M16 7l2.5 2.5M14 9l2 2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5M3.5 16h17v3h-3v-1.5h-11V19h-3v-3Z"/><path d="M5 11h14"/><circle cx="8" cy="13.5" r=".6"/><circle cx="16" cy="13.5" r=".6"/>',
  ev: '<path d="M5 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14M3 20h14M15 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V9l-3-3"/><path d="m10.5 7-2 3.5h3l-2 3.5"/>',
  wallet: '<path d="M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7Zm0 0 12-3v3"/><circle cx="16" cy="13.5" r="1.2"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
  heat: '<path d="M6 21V5a2 2 0 0 1 4 0v16M14 21V5a2 2 0 0 1 4 0v16M4 21h16M6 9h4M14 9h4"/>',
  elevator: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="m9 9 2-2 2 2M9 15l2 2 2-2M16 7v10"/>',
  paw: '<circle cx="7" cy="10" r="1.6"/><circle cx="17" cy="10" r="1.6"/><circle cx="10" cy="6" r="1.6"/><circle cx="14" cy="6" r="1.6"/><path d="M12 12c-2.5 0-5 3-5 5.2 0 1.5 1.3 2 2.5 2 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c1.2 0 2.5-.5 2.5-2C17 15 14.5 12 12 12Z"/>',
  bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16 9.5 8h5l3.5 8M9.5 8 12 16l2.5-8M8 5h3"/>',
  wall: '<path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19"/>',
  telegram: '<path d="M21 4 3 11l6 2.2L19 7l-7.8 7.6.2 5.4 3.2-3.8L19 20l2-16Z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/>',
  facebook: '<path d="M14.5 8H17V4.5h-2.5A4 4 0 0 0 10.5 8.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a1 1 0 0 1 .5-1Z"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3V9Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
  floor: '<path d="M3 20h18M5 20V8h5v12M10 13h9v7M14 4h5v9"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.3.6 3.5 2.8 3.5 6"/>',
  handshake: '<path d="m11 7-2-2-6 6 2 2M13 7l2-2 6 6-2 2"/><path d="m5 13 5 5a1.4 1.4 0 0 0 2-2l1 1a1.4 1.4 0 0 0 2-2l.5.5a1.4 1.4 0 0 0 2-2L13 9l-2 2a1.5 1.5 0 0 1-2-2l2-2"/>'
};

export function icon(name, cls = '') {
  const p = P[name];
  if (!p) throw new Error('Unknown icon: ' + name);
  return `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
}

// Brand motif: forest triangles + lake semicircle (from the logo geometry)
export function motif(cls = '', variant = 'color') {
  const c = variant === 'light'
    ? ['rgba(255,255,255,.14)', 'rgba(255,255,255,.1)', 'rgba(255,255,255,.18)', 'rgba(255,255,255,.08)', 'rgba(255,255,255,.12)', 'rgba(255,255,255,.06)', 'rgba(255,255,255,.1)']
    : variant === 'mono'
      ? ['#dbe3f3', '#c6d2ec', '#eef2fa', '#dbe3f3', '#c6d2ec', '#eef2fa', '#dbe3f3']
      : ['#027132', '#009540', '#63B22E', '#193F91', '#4079BC', '#34A8E0', '#86D0F4'];
  return `<svg class="${cls}" viewBox="0 0 33 62" aria-hidden="true" focusable="false"><path d="M0 40.718h33.006L16.502 0 0 40.718Z" fill="${c[0]}"/><path d="M0 40.718h22.141L11.136 13.237 0 40.718Z" fill="${c[1]}"/><path d="M16.699 40.719h16.309L24.839 20.564 16.699 40.719Z" fill="${c[2]}"/><path d="M0 45.496c0 9.102 7.388 16.48 16.502 16.48 9.113 0 16.502-7.378 16.502-16.48H0Z" fill="${c[3]}"/><path d="M6.314 45.496c0 7.36 5.975 13.327 13.345 13.327 7.369 0 13.344-5.967 13.344-13.327H6.314Z" fill="${c[4]}"/><path d="M0 45.496c0 6.107 4.958 11.056 11.07 11.056 6.114 0 11.071-4.951 11.071-11.056H0Z" fill="${c[5]}"/><path d="M16.502 45.496c0 4.551 3.694 8.24 8.25 8.24 4.558 0 8.252-3.689 8.252-8.24H16.502Z" fill="${c[6]}"/></svg>`;
}
