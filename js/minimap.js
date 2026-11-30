// A small map in the corner that shows where you are. Click it (or press M) for the whole village with every place named.
import { SITES, ROADS, OLD_ROADS, RIVER, POND } from './village.js?v=8';
const B = { x0: -33, x1: 60, z0: -27, z1: 51 }, COL = { 'Curiosity': '#d9482b', 'Connections': '#5f86bd', 'Creating Value': '#d9a23a' };

export function makeMap({ places, hero, santa, hunt, names, visited = () => false, found = () => [], marks = [] }) {
  const el = (tag, id, parent) => { const e = document.createElement(tag); if (id) e.id = id; parent.append(e); return e; };
  const small = el('button', 'map', document.body); small.title = 'Open the village map (M)'; small.setAttribute('aria-label', 'Open the village map');
  const big = el('div', 'bigmap', document.body); big.hidden = true; const sheet = el('div', '', big); sheet.className = 'sheet';
  const head = el('b', '', sheet); head.textContent = 'The EM Village';
  const layers = [{ cv: el('canvas', '', small), labels: false }, { cv: el('canvas', '', sheet), labels: true }];
  const key = el('div', '', sheet); key.className = 'key';
  key.innerHTML = '<i style="background:#d9482b"></i>Curiosity <i style="background:#5f86bd"></i>Connections <i style="background:#d9a23a"></i>Creating Value <i class="you"></i>You <span>Click anywhere to close</span>';
  const line = (k, poly, color, w) => { k.strokeStyle = color; k.lineWidth = w; k.lineCap = k.lineJoin = 'round'; k.beginPath(); poly.forEach((p, i) => i ? k.lineTo(p[0], p[1]) : k.moveTo(p[0], p[1])); k.stroke(); };
  function paint(L, px) {                                    // the part that never changes is drawn once and kept
    const W = Math.round((B.x1 - B.x0) * px), H = Math.round((B.z1 - B.z0) * px), dpr = Math.min(2, devicePixelRatio || 1);
    L.px = px; L.dpr = dpr; L.cv.width = W * dpr; L.cv.height = H * dpr; L.cv.style.width = W + 'px'; L.cv.style.height = H + 'px';
    const base = L.base = document.createElement('canvas'); base.width = W * dpr; base.height = H * dpr; const k = base.getContext('2d');
    k.setTransform(dpr * px, 0, 0, dpr * px, -B.x0 * dpr * px, -B.z0 * dpr * px); k.fillStyle = '#eef3fb'; k.fillRect(B.x0, B.z0, B.x1 - B.x0, B.z1 - B.z0);
    line(k, RIVER, '#8fb4e2', 2.4); k.fillStyle = '#8fb4e2'; k.beginPath(); k.ellipse(POND.x, POND.z, POND.rx, POND.rz, 0, 0, 7); k.fill();
    [...ROADS, ...OLD_ROADS].forEach(r => line(k, r, '#b7c5df', L.labels ? 0.9 : 1.2));
    for (const pl of places) {
      const x = pl.group.position.x, z = pl.group.position.z, s = L.labels ? 1.5 : 2.0; k.fillStyle = COL[SITES[pl.id].district]; k.strokeStyle = '#1f3a6e'; k.lineWidth = 0.28;
      k.beginPath(); k.moveTo(x - s, z + s * 0.7); k.lineTo(x - s, z - s * 0.3); k.lineTo(x, z - s * 1.2); k.lineTo(x + s, z - s * 0.3); k.lineTo(x + s, z + s * 0.7); k.closePath(); k.fill(); k.stroke();
      if (L.labels) { k.font = `600 ${11.5 / px}px "Helvetica Neue", Arial, sans-serif`; k.textAlign = 'center'; k.textBaseline = 'top'; k.lineWidth = 3 / px; k.strokeStyle = 'rgba(255,255,255,.9)'; k.fillStyle = '#1f3a6e'; k.strokeText(names[pl.id], x, z + s * 0.9); k.fillText(names[pl.id], x, z + s * 0.9); }
    }
  }
  function draw(L) {
    const k = L.cv.getContext('2d'), s = L.dpr * L.px; k.setTransform(1, 0, 0, 1, 0, 0); k.drawImage(L.base, 0, 0); k.setTransform(s, 0, 0, s, -B.x0 * s, -B.z0 * s);
    for (const pl of places) if (visited(pl.id)) { const x = pl.group.position.x, z = pl.group.position.z, r = L.labels ? 2.3 : 3.0; k.strokeStyle = '#d9a23a'; k.lineWidth = L.labels ? 0.5 : 0.8; k.beginPath(); k.arc(x, z - 0.3, r, 0, 7); k.stroke(); k.fillStyle = '#d9a23a'; k.beginPath(); k.arc(x + r * 0.7, z - 0.3 - r * 0.7, L.labels ? 0.7 : 1.0, 0, 7); k.fill(); }   // a gold ring for each place you have visited
    for (const f of found()) { k.fillStyle = '#2f6a6a'; k.beginPath(); k.arc(f.at[0], f.at[1], L.labels ? 0.6 : 0.8, 0, 7); k.fill(); if (L.labels) { k.font = `600 ${9.5 / L.px}px "Helvetica Neue", Arial, sans-serif`; k.textAlign = 'center'; k.textBaseline = 'top'; k.fillStyle = '#2f6a6a'; k.fillText(f.name.replace(' engineering', ''), f.at[0], f.at[1] + 0.9); } }
    for (const mk of marks) { if (mk.show && !mk.show()) continue; const q = mk.obj.position, r = L.labels ? 1.0 : 1.5; k.fillStyle = mk.color; k.strokeStyle = '#fff'; k.lineWidth = 0.35; k.beginPath(); k.moveTo(q.x, q.z - r); k.lineTo(q.x + r, q.z); k.lineTo(q.x, q.z + r); k.lineTo(q.x - r, q.z); k.closePath(); k.fill(); k.stroke();   // things you can ride are always shown
      if (L.labels) { k.font = `700 ${10.5 / L.px}px "Helvetica Neue", Arial, sans-serif`; k.textAlign = 'center'; k.textBaseline = 'bottom'; k.fillStyle = mk.color; k.fillText(mk.name, q.x, q.z - r - 0.3); } }
    if (hunt.found && santa.visible) { k.fillStyle = '#c62f2a'; k.strokeStyle = '#fff'; k.lineWidth = 0.4; k.beginPath(); k.arc(santa.position.x, santa.position.z, L.labels ? 1.1 : 1.5, 0, 7); k.fill(); k.stroke(); }
    const r = L.labels ? 1.0 : 1.7, pulse = 1 + 0.18 * Math.sin(performance.now() / 260);
    k.fillStyle = 'rgba(31,58,110,.22)'; k.beginPath(); k.arc(hero.position.x, hero.position.z, r * 2.1 * pulse, 0, 7); k.fill();
    k.fillStyle = '#1f3a6e'; k.strokeStyle = '#fff'; k.lineWidth = 0.5; k.beginPath(); k.arc(hero.position.x, hero.position.z, r, 0, 7); k.fill(); k.stroke();
  }
  const size = () => { paint(layers[0], innerWidth < 700 ? 1.15 : 1.75); paint(layers[1], Math.max(2, Math.min((innerWidth - 60) / (B.x1 - B.x0), (innerHeight - 150) / (B.z1 - B.z0)))); draw(layers[0]); };
  size(); addEventListener('resize', size);
  const toggle = (on) => { big.hidden = !on; if (on) draw(layers[1]); };
  small.addEventListener('click', e => { e.stopPropagation(); toggle(true); }); big.addEventListener('click', () => toggle(false));
  addEventListener('keydown', e => { if (/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return; if (e.key === 'm' || e.key === 'M') toggle(big.hidden); if (e.key === 'Escape') toggle(false); });
  let n = 0;
  return { update() { if (n++ % 6) return; draw(layers[0]); if (!big.hidden) draw(layers[1]); }, open: () => toggle(true), isOpen: () => !big.hidden };
}
