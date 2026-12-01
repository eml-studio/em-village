// A building visit in the 3D room: three beats in a side panel while the room shows what happens.
// Choose a move, do it in the room, then say it in your own words.
// Choose and Say are the same in every building. The middle beat is the building's own small activity (DO below).
// The room hands over a "bench": reset(), set(settings), run(settings, seconds), stop() and status().
// status() gives { k, ends: [left, right], rows: [{ text, dim }] } for the strip at the top of the panel.
import { HABITS, millOutcome } from './content.js?v=25';
import { ICONS, askVillager, warmVillager } from './visit.js?v=3';   // v=3: a browser may still hold an older file without these exports
export { ICONS };

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const list = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export function openVisit3D({ habitId, root, bench, onClose, onBeat = () => {} }) {
  const h = HABITS[habitId], P = h.play;
  let alive = true; warmVillager();
  root.innerHTML = ''; root.hidden = false; root.scrollTop = 0;

  const head = el('div', 'v-head');
  const left = el('div'); left.append(el('div', 'v-habit', h.name), el('div', 'v-move', h.move));
  const leave = el('button', 'v-go v-alt v-small', 'Leave');
  head.append(left, leave);
  const steps = el('div', 'v-steps'), stepEls = ['Choose', 'Do', 'Say'].map(s => { const e = el('span', 'v-step', s); steps.append(e); return e; });
  // the strip: a bar and a few lines that say what the room is doing right now
  const strip = el('div', 'v-night'), bar = el('div', 'v-bar'), fillEl = el('div', 'v-fill'); bar.append(fillEl);
  const endL = el('span'), endR = el('span'), ends = el('div', 'v-ends'); ends.append(endL, endR);
  const rows = el('div'); strip.append(ends, bar, rows);
  const panel = el('div', 'v-panel');
  root.append(head, steps, strip, panel);
  function tick() {
    const s = bench.status(); fillEl.style.width = `${Math.max(0, Math.min(1, s.k)) * 100}%`; endL.textContent = s.ends[0]; endR.textContent = s.ends[1];
    while (rows.children.length < s.rows.length) rows.append(el('div', 'v-lamp'));
    while (rows.children.length > s.rows.length) rows.lastChild.remove();
    s.rows.forEach((r, i) => { const e = rows.children[i]; if (e.textContent !== r.text) e.textContent = r.text; e.classList.toggle('out', !!r.dim); });
  }
  const timer = setInterval(tick, 100); tick();

  function close(completed) { if (!alive) return; alive = false; clearInterval(timer); bench.stop(); root.hidden = true; root.innerHTML = ''; onClose({ completed }); }
  leave.addEventListener('click', () => close(false));
  function setStep(i) { stepEls.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('done', k < i); }); }
  function fill(...nodes) { panel.innerHTML = ''; panel.append(...nodes); root.scrollTop = 0; }
  const speak = (text) => { const d = el('div'); d.append(el('div', 'v-speaker', h.villager), el('p', 'v-say', text)); return d; };
  // the closing question of the Do beat: pick the right answer, then go on to talk
  function finalQuestion(ask, answers, lock) {
    ask.append(el('p', 'v-say', P.question));
    const row = el('div', 'v-row'), msg = el('div');
    answers.forEach(a => {
      const b = el('button', 'v-opt', a.text);
      b.addEventListener('click', () => {
        if (a.id !== P.answer) { b.classList.add('wrong'); msg.className = 'v-hint'; msg.textContent = P.wrong; return; }
        b.classList.add('right'); row.querySelectorAll('button').forEach(x => x.disabled = true); lock();
        msg.className = 'v-result'; msg.textContent = P.solved;
        const go = el('button', 'v-go', 'Talk with ' + h.villager); go.addEventListener('click', beatSay); ask.append(go); go.scrollIntoView({ block: 'nearest' }); go.focus();
      });
      row.append(b);
    });
    ask.append(row, msg); ask.scrollIntoView({ block: 'nearest' });
  }
  // rows of two-way switches, used by the lamp bench and the mill
  function switches(parts, sel, isBusy) {
    const box = el('div', 'v-toggles'), all = [];
    parts.forEach(k => {
      const row = el('div', 'v-tog'); row.append(el('span', 'v-tog-label', k.label));
      const off = el('button', sel[k.id] ? null : 'sel', k.off), on = el('button', sel[k.id] ? 'sel' : null, k.on); all.push(off, on);
      const set = (v) => { if (isBusy()) return; sel[k.id] = v; off.classList.toggle('sel', !v); on.classList.toggle('sel', v); bench.set(sel); };
      off.addEventListener('click', () => set(false)); on.addEventListener('click', () => set(true));
      off.setAttribute('aria-label', `${k.label}: ${k.off}`); on.setAttribute('aria-label', `${k.label}: ${k.on}`);
      row.append(off, on); box.append(row);
    });
    return { box, all };
  }
  function notebook(emptyText) {
    const book = el('div', 'v-notebook'); book.append(el('h4', null, 'Notebook'));
    const ol = el('ol'), empty = el('div', 'empty', emptyText); book.append(empty, ol);
    return { book, add(cls, text) { empty.hidden = true; const li = el('li', cls, text); ol.append(li); book.scrollTop = book.scrollHeight; } };
  }

  // ---------- beat 1: choose ----------
  function beatChoose() {
    setStep(0); onBeat('choose'); bench.reset();
    const out = el('div', 'v-stack'), btns = [];
    h.choose.options.forEach(o => {
      const b = el('button', 'v-opt', o.text); btns.push(b);
      b.addEventListener('click', async () => {
        btns.forEach(x => x.disabled = true); out.innerHTML = '';
        if (o.demo) await bench.run({ ...o.demo }, 2.2);          // a wrong move plays out in the room before the words explain it
        if (!alive) return;
        b.classList.add(o.right ? 'right' : 'wrong');
        const r = el('div', 'v-result'); r.append(el('b', null, o.result), document.createTextNode(o.why)); out.append(r);
        if (o.right) { const go = el('button', 'v-go', DO[h.kind].start); go.addEventListener('click', beatDo); out.append(go); go.focus(); }
        else btns.forEach(x => { if (!x.classList.contains('wrong')) x.disabled = false; });
      });
    });
    const opts = el('div', 'v-stack'); opts.append(...btns);
    fill(speak(h.choose.problem), opts, out);
  }

  // ---------- beat 2: do (one small activity for each kind of building) ----------
  const DO = {
    // Wren's lamps: change one condition and compare it with the old lamp
    lamps: { start: 'Set up the test', build() {
      const sel = { wick: false, oil: false, glass: false }; bench.set(sel);
      const clean = {}; let muddy = 0, busy = false;
      const sw = switches(P.conditions, sel, () => busy), run = el('button', 'v-go', 'Run the night');
      const nb = notebook(`No tests yet. The old lamp lasts ${P.baseHours} hours.`), hint = el('div', 'v-hint'); hint.hidden = true; const ask = el('div', 'v-stack');
      run.addEventListener('click', async () => {
        if (busy) return; busy = true; run.disabled = true; sw.all.forEach(b => b.disabled = true);
        const hours = await bench.run({ ...sel }); if (!alive) return;
        const changed = P.conditions.filter(k => sel[k.id]), lasted = hours >= P.nightHours ? 'lit until dawn' : `${hours} hours`;
        if (changed.length === 0) nb.add('empty', `Same as the old lamp: ${lasted}. ${P.noteNone}`);
        else if (changed.length === 1) {
          const k = changed[0], gain = hours - P.baseHours; clean[k.id] = true;
          nb.add('clean', `Only ${k.on.toLowerCase()}: ${lasted}. ${gain > 0 ? `That is ${gain} more than the old lamp.` : 'No better than the old lamp.'}`);
        } else { muddy++; nb.add('muddy', `${changed.map(k => k.on.toLowerCase()).join(' + ')}: ${lasted}. ${changed.length} ${P.noteMany}`); }
        hint.hidden = !(muddy >= 1 && Object.keys(clean).length < P.conditions.length); hint.textContent = P.hint;
        busy = false; run.disabled = false; sw.all.forEach(b => b.disabled = false);
        if (Object.keys(clean).length === P.conditions.length && !ask.childNodes.length) {
          hint.hidden = true; finalQuestion(ask, P.conditions.map(k => ({ id: k.id, text: k.on })), () => { run.disabled = true; sw.all.forEach(x => x.disabled = true); });
        }
      });
      fill(el('p', 'v-say', P.intro), sw.box, run, hint, nb.book, ask);
    } },

    // Odo's mill: move one part and see which parts down the line move with it
    mill: { start: 'Walk the mill', build() {
      const sel = { ...P.start }; bench.set(sel);
      let last = { ...sel }, lastOut = millOutcome(sel), busy = false, runs = 0; const tried = {};
      const sw = switches(P.parts, sel, () => busy), run = el('button', 'v-go', 'Run the mill');
      const nb = notebook(`Today: the wheel is ${lastOut.wheel}, the stones are ${lastOut.stones}, the flour is ${lastOut.flour}.`);
      const hint = el('div', 'v-hint'); hint.hidden = true; const ask = el('div', 'v-stack');
      run.addEventListener('click', async () => {
        if (busy) return; busy = true; run.disabled = true; sw.all.forEach(b => b.disabled = true);
        const now = await bench.run({ ...sel }); if (!alive) return; runs++;
        const moved = P.parts.filter(k => sel[k.id] !== last[k.id]);
        const after = [['wheel', 'the wheel'], ['stones', 'the stones'], ['flour', 'the flour']].filter(([k]) => now[k] !== lastOut[k]).map(x => x[1]);
        const state = `Flour: ${now.flour}.`;
        if (moved.length === 0) nb.add('empty', `${P.noteNone} ${state}`);
        else if (moved.length === 1) {
          const k = moved[0]; tried[k.id] = true;
          nb.add('clean', `You changed ${k.name} to ${(sel[k.id] ? k.on : k.off).toLowerCase()}. ${after.length ? cap(list(after)) + ' changed after it.' : 'Nothing after it changed.'} ${state}`);
        } else nb.add('muddy', `${moved.length} ${P.noteMany} ${state}`);
        last = { ...sel }; lastOut = now;
        const all = Object.keys(tried).length === P.parts.length;
        hint.hidden = all || runs < 2; hint.textContent = P.hint;
        busy = false; run.disabled = false; sw.all.forEach(b => b.disabled = false);
        if (all && !ask.childNodes.length) finalQuestion(ask, P.answers, () => { run.disabled = true; sw.all.forEach(x => x.disabled = true); bench.run({ ...P.final }, 2.2); });
      });
      fill(el('p', 'v-say', P.intro), sw.box, run, hint, nb.book, ask);
    } },

    // Tam's forge: find what is already here that could do the job
    forge: { start: 'Look around the forge', build() {
      const on = new Set(); bench.set({ on: [] }); let busy = false, made = false;
      const total = () => P.have + P.items.filter(i => on.has(i.id)).reduce((n, i) => n + i.bars, 0);
      const say = (n) => (Number.isInteger(n) ? String(n) : `${Math.floor(n) || ''}½`) + (n <= 1 ? ' bar' : ' bars');
      const items = el('div', 'v-items'), btns = [], note = el('div', 'v-hint'); note.textContent = `Tam has ${say(P.have)} on the scale. The runner needs ${say(P.need)}.`;
      P.items.forEach(it => {
        const b = el('button', 'v-item'); b.append(el('span', null, it.label), el('small', null, it.bars ? say(it.bars) : 'no iron')); btns.push(b);
        const point = (v) => bench.point && bench.point(v ? it.id : null);
        b.addEventListener('mouseenter', () => point(true)); b.addEventListener('mouseleave', () => point(false)); b.addEventListener('focus', () => point(true)); b.addEventListener('blur', () => point(false));
        b.addEventListener('click', () => {
          if (busy || made) return;
          if (!it.ok) { b.classList.add('no'); note.textContent = it.note; bench.refuse && bench.refuse(it.id); return; }
          if (on.has(it.id)) { on.delete(it.id); b.classList.remove('sel'); note.textContent = `Back where it was. On the scale: ${say(total())} of ${P.need}.`; }
          else { on.add(it.id); b.classList.add('sel'); note.textContent = `${it.note} On the scale: ${say(total())} of ${P.need}.`; }
          bench.set({ on: [...on] });
        });
        items.append(b);
      });
      const run = el('button', 'v-go', 'Forge the runner'), ask = el('div', 'v-stack');
      run.addEventListener('click', async () => {
        if (busy || made) return; busy = true; run.disabled = true; btns.forEach(b => b.disabled = true);
        const r = await bench.run({ on: [...on] }); if (!alive) return;
        busy = false;
        if (!r.made) { note.textContent = `${P.short} You have ${say(total())} of ${P.need}.`; run.disabled = false; btns.forEach(b => b.disabled = false); return; }
        made = true; note.textContent = 'The runner is made, hot and whole.';
        finalQuestion(ask, P.answers, () => {});
      });
      fill(el('p', 'v-say', P.intro), items, note, run, ask);
    } }
  };
  function beatDo() { setStep(1); onBeat('do'); DO[h.kind].build(); }

  // ---------- beat 3: say ----------
  function beatSay() {
    setStep(2); onBeat('say'); if (P.final) bench.set({ ...P.final });
    const ta = el('textarea'); ta.maxLength = 400; ta.placeholder = h.say.placeholder; ta.setAttribute('aria-label', 'Your answer');
    const count = el('div', 'v-count', '0 / 400'); ta.addEventListener('input', () => { count.textContent = `${ta.value.length} / 400`; send.disabled = ta.value.trim().length < 8; });
    const send = el('button', 'v-go', 'Tell ' + h.villager); send.disabled = true; const skip = el('button', 'v-go v-alt', 'Skip');
    const row = el('div', 'v-row'); row.append(send, skip); const out = el('div', 'v-stack');

    function finish(text) {
      setStep(3); ta.disabled = true; row.remove(); out.innerHTML = '';
      const r = el('div', 'v-reply'); r.append(el('div', 'v-speaker', h.villager), document.createTextNode(text));
      const k = el('div', 'v-keepsake'); k.innerHTML = ICONS[h.keepsake.icon]; k.append(el('span', null, `${h.villager} gives you a keepsake: ${h.keepsake.label.toLowerCase()}.`));
      const go = el('button', 'v-go', 'Step back outside'); go.addEventListener('click', () => close(true));
      out.append(r, k, go); go.scrollIntoView({ block: 'nearest' }); go.focus();
    }
    send.addEventListener('click', async () => {
      send.disabled = true; skip.disabled = true; ta.disabled = true; out.innerHTML = ''; out.append(el('div', 'v-thinking', `${h.villager} is thinking it over...`));
      const reply = await askVillager(habitId, ta.value.trim()); if (!alive) return;
      finish(reply || h.say.fallback);
    });
    skip.addEventListener('click', () => finish(h.say.skipped));
    fill(speak(h.say.question), ta, count, row, out); ta.focus();
  }

  beatChoose();
  return { close };
}
