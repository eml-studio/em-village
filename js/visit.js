// Inside a building: three beats. Choose a move, do it at the bench, then say it in your own words.
import { HABITS } from './content.js';

export const ICONS = {
  glass: '<svg viewBox="0 0 24 24" fill="none" stroke="#2a3550" stroke-width="1.6" stroke-linejoin="round"><path d="M8 4h8l2 5v8a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V9z" fill="#cfe6ff"/><path d="M12 16c2 0 2.6-1.6 2-3-.5-1.2-1.6-1.6-2-3.2-.4 1.6-1.5 2-2 3.2-.6 1.4 0 3 2 3z" fill="#ffb84a" stroke="#c96a2c"/></svg>',
  cog: '<svg viewBox="0 0 24 24" fill="none" stroke="#2a3550" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.5l1.6 2.6 3-.7.4 3 2.9 1-1.4 2.7 1.4 2.7-2.9 1-.4 3-3-.7L12 21.5l-1.6-2.4-3 .7-.4-3-2.9-1 1.4-2.7-1.4-2.7 2.9-1 .4-3 3 .7z" fill="#c9973a"/><circle cx="12" cy="12" r="3.2" fill="#fbf7ee"/></svg>',
  shoe: '<svg viewBox="0 0 24 24" fill="none" stroke="#2a3550" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 20.5V11a6 6 0 0 1 12 0v9.5h-3.4V11a2.6 2.6 0 0 0-5.2 0v9.5z" fill="#93a8cc"/><path d="M7.7 9.5h.01M9.5 6.6h.01M14.5 6.6h.01M16.3 9.5h.01M7.7 14h.01M16.3 14h.01" stroke-width="2"/></svg>'
};

// The villager's own reply. Local play talks to the Connect service on this machine; with no server the game uses a written reply.
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
const AI_BASE = LOCAL ? 'http://localhost:8790' : null;
const AI_URL = AI_BASE ? AI_BASE + '/api/villager' : null;
// The first call after a quiet spell is slow, so wake the service when the player walks in.
export function warmVillager() { if (AI_BASE) fetch(AI_BASE + '/api/connect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"warm":true}' }).catch(() => {}); }

export async function askVillager(habit, answer) {
  if (!AI_URL) return null;
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ habit, answer }), signal: ctl.signal });
    if (!r.ok) return null;
    const j = await r.json();
    return typeof j.reply === 'string' && j.reply.trim() ? j.reply.trim() : null;
  } catch { return null; } finally { clearTimeout(timer); }
}

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export function openVisit(habitId, { sfx }, onClose) {
  const h = HABITS[habitId], root = document.getElementById('visit');
  root.innerHTML = ''; root.hidden = false; root.scrollTop = 0;
  let alive = true;
  warmVillager();

  const room = el('div', 'room');
  const head = el('div', 'room-head');
  const left = el('div'); left.append(el('div', 'room-habit', h.name), el('div', 'room-move', h.move));
  const right = el('div', 'row');
  const steps = el('div', 'steps'); const stepEls = ['Choose', 'Do', 'Say'].map(s => { const e = el('span', 'step', s); steps.append(e); return e; });
  const leave = el('button', 'go alt', 'Leave'); leave.style.padding = '5px 14px'; leave.style.fontSize = '14px';
  right.append(steps, leave); head.append(left, right);
  const body = el('div', 'room-body');
  const benchWrap = el('div', 'bench-wrap'); const canvas = el('canvas'); canvas.id = 'bench'; canvas.width = 1120; canvas.height = 840; benchWrap.append(canvas);
  const panel = el('div', 'panel');
  body.append(benchWrap, panel); room.append(head, body); root.append(room);

  function close(completed) { if (!alive) return; alive = false; onClose({ completed }); }
  leave.addEventListener('click', () => close(false));
  function setStep(i) { stepEls.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('done', k < i); }); }
  function fill(...nodes) { panel.innerHTML = ''; panel.append(...nodes); root.scrollTop = 0; }
  const wren = (text) => { const d = el('div'); d.append(el('div', 'speaker', h.villager), el('p', 'say', text)); return d; };

  // ---------- the bench (canvas) ----------
  const P = h.play, c = canvas.getContext('2d');
  const bench = { t: 0, hour: 0, running: false, old: { out: null }, test: { wick: false, oil: false, glass: false, out: null }, marks: 0, puffs: [] };
  const hoursFor = (s) => P.baseHours + P.conditions.reduce((n, k) => n + (s[k.id] ? k.gain : 0), 0);

  function runNight(settings, seconds = 2.6) {
    return new Promise(resolve => {
      Object.assign(bench.test, settings, { out: null }); bench.old.out = null; bench.hour = 0; bench.running = true;
      const oldH = P.baseHours, testH = Math.min(P.nightHours, hoursFor(settings)), t0 = performance.now();
      (function tick() {
        if (!alive) return resolve(testH);
        bench.hour = Math.min(P.nightHours, (performance.now() - t0) / 1000 / seconds * P.nightHours);
        if (bench.old.out == null && bench.hour >= oldH) { bench.old.out = oldH; bench.puffs.push({ x: 300, y: 380, a: 1 }); }
        if (bench.test.out == null && testH < P.nightHours && bench.hour >= testH) { bench.test.out = testH; bench.puffs.push({ x: 820, y: 380, a: 1 }); }
        if (bench.hour >= P.nightHours) { bench.running = false; bench.ended = true; return resolve(testH); }
        setTimeout(tick, 16);   // a timer, so the night still ends if the tab is in the background
      })();
    });
  }

  function lamp(x, y, s, lit, label, note) {
    const gust = Math.sin(bench.t * 3.1) * 0.5 + Math.sin(bench.t * 7.3) * 0.3;
    c.save(); c.translate(x, y); c.scale(1.7, 1.7); c.translate(-x, -y);
    c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = '#1b2438';
    if (lit) {                                         // pool of light
      const R = 170 + Math.sin(bench.t * 9) * 6, g = c.createRadialGradient(x, y - 120, 8, x, y - 110, R);
      g.addColorStop(0, 'rgba(255,205,96,.55)'); g.addColorStop(1, 'rgba(255,205,96,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y - 110, R, 0, 7); c.fill();
    }
    c.fillStyle = s.oil ? '#7fa36a' : '#c98d2e';       // oil bowl
    c.beginPath(); c.roundRect(x - 62, y - 66, 124, 66, 18); c.fill(); c.stroke();
    c.fillStyle = '#b07a2a'; c.beginPath(); c.roundRect(x - 26, y - 88, 52, 24, 6); c.fill(); c.stroke();
    const wick = s.wick ? 34 : 18;                     // wick
    c.strokeStyle = '#f4f1e8'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y - 88); c.lineTo(x, y - 88 - wick); c.stroke(); c.strokeStyle = '#1b2438'; c.lineWidth = 3;
    if (lit) {                                         // flame leans in the wind unless the glass is on
      const lean = (s.glass ? 0.12 : 1) * gust * 26, top = y - 88 - wick - 78 - Math.sin(bench.t * 11) * 6, base = y - 88 - wick + 4;
      c.fillStyle = '#ffb23e'; c.beginPath(); c.moveTo(x - 20, base); c.quadraticCurveTo(x - 26 + lean * 0.4, base - 44, x + lean, top); c.quadraticCurveTo(x + 26 + lean * 0.4, base - 44, x + 20, base); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#fff1b8'; c.beginPath(); c.ellipse(x + lean * 0.25, base - 20, 8, 20, 0, 0, 7); c.fill();
    }
    if (s.glass) {                                     // glass cover
      c.fillStyle = 'rgba(190,225,255,.22)'; c.strokeStyle = 'rgba(210,235,255,.95)'; c.beginPath(); c.roundRect(x - 50, y - 250, 100, 166, 34); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 34, y - 220); c.lineTo(x - 34, y - 130); c.stroke(); c.strokeStyle = '#1b2438'; c.lineWidth = 4;
    }
    c.restore();
    c.textAlign = 'center'; c.fillStyle = '#f4ead2'; c.font = '700 40px Georgia, serif'; c.fillText(label, x, y + 100);
    c.font = '34px "Helvetica Neue", Arial, sans-serif'; c.fillStyle = lit ? '#ffd76a' : '#b9c6e0'; c.fillText(note, x, y + 150);
  }

  function drawBench() {
    if (!alive) return;
    bench.t += 0.016;
    const Wc = canvas.width, Hc = canvas.height, night = bench.hour / P.nightHours;
    const sky = c.createLinearGradient(0, 0, 0, Hc); sky.addColorStop(0, '#16223f'); sky.addColorStop(1, '#2c3e63'); c.fillStyle = sky; c.fillRect(0, 0, Wc, Hc);
    if (bench.ended && !bench.running) { c.fillStyle = 'rgba(255,190,120,.16)'; c.fillRect(0, 0, Wc, Hc); }
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc((i * 197) % Wc, 130 + (i * 89) % 250, 1.6 + (i % 3), 0, 7); c.fill(); }
    // wind
    c.strokeStyle = 'rgba(220,232,255,.28)'; c.lineWidth = 3; c.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const x = ((bench.t * (220 + i * 30) + i * 180) % (Wc + 300)) - 150, y = 150 + i * 42; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 50, y - 10, x + 110, y); c.stroke(); }
    // night bar: dusk to dawn
    const bx = 120, bw = Wc - 240, by = 62;
    c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.roundRect(bx, by, bw, 18, 9); c.fill();
    c.fillStyle = '#ffd76a'; c.beginPath(); c.roundRect(bx, by, Math.max(18, bw * night), 18, 9); c.fill();
    c.fillStyle = '#dfe8fa'; c.font = '32px "Helvetica Neue", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('Dusk', bx, by - 14); c.textAlign = 'right'; c.fillText('Dawn', bx + bw, by - 14);
    c.textAlign = 'center'; for (let i = 1; i < P.nightHours; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(bx + bw * i / P.nightHours - 1, by, 2, 18); }
    // bench top
    c.fillStyle = '#6b4a2b'; c.fillRect(0, 600, Wc, 240); c.fillStyle = '#815c36'; c.fillRect(0, 600, Wc, 26); c.strokeStyle = '#1b2438'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 600); c.lineTo(Wc, 600); c.stroke();
    const idle = !bench.running && !bench.ended;
    const oldLit = idle || bench.hour < P.baseHours, tH = Math.min(P.nightHours, hoursFor(bench.test)), testLit = idle || bench.hour < tH || tH >= P.nightHours;
    const note = (out, lit) => idle ? 'ready' : (out != null ? `went out at hour ${out}` : (lit && bench.ended ? 'lit until dawn' : 'burning'));
    lamp(300, 610, { wick: false, oil: false, glass: false }, oldLit, 'Old lamp', note(bench.old.out, oldLit));
    lamp(820, 610, bench.test, testLit, 'Test lamp', note(bench.test.out, testLit));
    bench.puffs.forEach(p => { p.y -= 1.6; p.a -= 0.012; c.fillStyle = `rgba(200,210,230,${Math.max(0, p.a) * 0.6})`; c.beginPath(); c.arc(p.x + Math.sin(p.y / 14) * 8, p.y, 16 + (1 - p.a) * 26, 0, 7); c.fill(); });
    bench.puffs = bench.puffs.filter(p => p.a > 0);
    for (let i = 0; i < bench.marks; i++) {             // "which one did it?"
      const yy = 330 - ((bench.t * 40 + i * 50) % 150); c.fillStyle = `rgba(255,255,255,${0.9 - ((bench.t * 40 + i * 50) % 150) / 170})`; c.font = '700 54px Georgia, serif'; c.fillText('?', 730 + i * 90, yy - 110);
    }
    requestAnimationFrame(drawBench);
  }
  drawBench();

  // ---------- beat 1: choose ----------
  function beatChoose() {
    setStep(0); bench.ended = false; bench.marks = 0; Object.assign(bench.test, { wick: false, oil: false, glass: false, out: null }); bench.old.out = null; bench.hour = 0;
    const out = el('div'); const btns = [];
    h.choose.options.forEach(o => {
      const b = el('button', 'opt', o.text); btns.push(b);
      b.addEventListener('click', async () => {
        btns.forEach(x => x.disabled = true); out.innerHTML = ''; bench.marks = 0; sfx.blip();
        if (o.id === 'all') { await runNight({ wick: true, oil: true, glass: true }, 2); bench.marks = 3; }
        else if (o.id === 'ask') await runNight({ wick: false, oil: true, glass: false }, 2);
        if (!alive) return;
        b.classList.add(o.right ? 'right' : 'wrong'); o.right ? sfx.good() : sfx.bad();
        const r = el('div', 'result'); r.append(el('b', null, o.result), document.createTextNode(o.why)); out.append(r);
        if (o.right) { const go = el('button', 'go', 'Set up the test'); go.addEventListener('click', beatDo); out.append(go); go.focus(); }
        else btns.forEach(x => { if (!x.classList.contains('wrong')) x.disabled = false; });
      });
    });
    const opts = el('div'); opts.style.display = 'grid'; opts.style.gap = '8px'; opts.append(...btns);
    out.style.display = 'grid'; out.style.gap = '10px';
    fill(wren(h.choose.problem), opts, out);
  }

  // ---------- beat 2: do ----------
  function beatDo() {
    setStep(1); bench.ended = false; bench.marks = 0; bench.hour = 0; bench.old.out = null;
    const sel = { wick: false, oil: false, glass: false }; Object.assign(bench.test, sel, { out: null });
    const clean = {}; let muddy = 0, runs = 0, busy = false;
    const toggles = el('div', 'toggles'), allBtns = [];
    P.conditions.forEach(k => {
      const row = el('div', 'tog'); row.append(el('span', 'tog-label', k.label));
      const off = el('button', 'sel', k.off), on = el('button', null, k.on); allBtns.push(off, on);
      const set = (v) => { if (busy) return; sel[k.id] = v; off.classList.toggle('sel', !v); on.classList.toggle('sel', v); bench.ended = false; bench.hour = 0; bench.old.out = null; Object.assign(bench.test, sel, { out: null }); sfx.blip(); };
      off.addEventListener('click', () => set(false)); on.addEventListener('click', () => set(true));
      off.setAttribute('aria-label', `${k.label}: ${k.off}`); on.setAttribute('aria-label', `${k.label}: ${k.on}`);
      row.append(off, on); toggles.append(row);
    });
    const run = el('button', 'go', 'Run the night');
    const book = el('div', 'notebook'); book.append(el('h4', null, 'Notebook')); const list = el('ol'); const empty = el('div', 'empty', 'No tests yet. The old lamp lasts 2 hours.'); book.append(empty, list);
    const hint = el('div', 'hint'); hint.hidden = true; const ask = el('div'); ask.style.display = 'grid'; ask.style.gap = '8px';

    run.addEventListener('click', async () => {
      if (busy) return; busy = true; run.disabled = true; allBtns.forEach(b => b.disabled = true);
      const hours = await runNight({ ...sel }); if (!alive) return;
      runs++; empty.hidden = true;
      const changed = P.conditions.filter(k => sel[k.id]), li = el('li');
      const lasted = hours >= P.nightHours ? 'lit until dawn' : `${hours} hours`;
      if (changed.length === 0) { li.className = 'empty'; li.textContent = `Same as the old lamp: ${lasted}. ${P.noteNone}`; }
      else if (changed.length === 1) {
        const k = changed[0], gain = hours - P.baseHours; clean[k.id] = true; li.className = 'clean';
        li.textContent = `Only ${k.on.toLowerCase()}: ${lasted}. ${gain > 0 ? `That is ${gain} more than the old lamp.` : 'No better than the old lamp.'}`; sfx.good();
      } else { muddy++; li.className = 'muddy'; li.textContent = `${changed.map(k => k.on.toLowerCase()).join(' + ')}: ${lasted}. ${changed.length} ${P.noteMany}`; sfx.bad(); }
      list.append(li); book.scrollTop = book.scrollHeight;
      hint.hidden = !(muddy >= 1 && Object.keys(clean).length < P.conditions.length); hint.textContent = P.hint;
      busy = false; run.disabled = false; allBtns.forEach(b => b.disabled = false);
      if (Object.keys(clean).length === P.conditions.length && !ask.childNodes.length) {
        hint.hidden = true; ask.append(el('p', 'say', P.question));
        const row = el('div', 'row'), msg = el('div');
        P.conditions.forEach(k => {
          const b = el('button', 'opt', k.on);
          b.addEventListener('click', () => {
            if (k.id !== P.answer) { b.classList.add('wrong'); msg.className = 'hint'; msg.textContent = P.wrong; sfx.bad(); return; }
            b.classList.add('right'); sfx.good(); row.querySelectorAll('button').forEach(x => x.disabled = true); run.disabled = true; allBtns.forEach(x => x.disabled = true);
            msg.className = 'result'; msg.textContent = P.solved;
            const go = el('button', 'go', 'Talk with ' + h.villager); go.addEventListener('click', beatSay); ask.append(go); go.scrollIntoView({ block: 'nearest' }); go.focus();
          });
          row.append(b);
        });
        ask.append(row, msg); ask.scrollIntoView({ block: 'nearest' });
      }
    });
    const top = el('p', 'say', P.intro);
    fill(top, toggles, run, hint, book, ask);
  }

  // ---------- beat 3: say ----------
  function beatSay() {
    setStep(2); bench.ended = false; bench.hour = 0; bench.old.out = null; Object.assign(bench.test, { wick: true, oil: false, glass: true, out: null });
    const ta = el('textarea'); ta.maxLength = 400; ta.placeholder = h.say.placeholder; ta.setAttribute('aria-label', 'Your answer');
    const count = el('div', 'count', '0 / 400'); ta.addEventListener('input', () => { count.textContent = `${ta.value.length} / 400`; send.disabled = ta.value.trim().length < 8; });
    const send = el('button', 'go', 'Tell ' + h.villager); send.disabled = true; const skip = el('button', 'go alt', 'Skip');
    const row = el('div', 'row'); row.append(send, skip); const out = el('div'); out.style.display = 'grid'; out.style.gap = '10px';

    function finish(text) {
      setStep(3); ta.disabled = true; row.remove(); out.innerHTML = '';
      const r = el('div', 'reply'); r.append(el('div', 'speaker', h.villager), document.createTextNode(text));
      const k = el('div', 'keepsake'); k.innerHTML = ICONS[h.keepsake.icon]; k.append(el('span', null, `${h.villager} gives you a keepsake: ${h.keepsake.label.toLowerCase()}.`));
      const go = el('button', 'go', 'Step back outside'); go.addEventListener('click', () => close(true));
      out.append(r, k, go); sfx.good(); go.scrollIntoView({ block: 'nearest' }); go.focus();
    }
    send.addEventListener('click', async () => {
      send.disabled = true; skip.disabled = true; ta.disabled = true; out.innerHTML = ''; out.append(el('div', 'thinking', `${h.villager} is thinking it over...`));
      const reply = await askVillager(habitId, ta.value.trim()); if (!alive) return;
      finish(reply || h.say.fallback);
    });
    skip.addEventListener('click', () => finish(h.say.skipped));
    fill(wren(h.say.question), ta, count, row, out); ta.focus();
  }

  beatChoose();
}
