// The inside of Tam's forge: the hearth, the anvil, a scale with Tam's two bars on it,
// and seven things around the room that the player may or may not be able to turn into iron.
import { HABITS } from './content.js?v=25';
import { makeShell, plaque } from './roomkit.js?v=8';

export function buildForgeRoom(ctx) {
  const { THREE, add, box, cyl, ball, mat, M, C } = ctx, P = HABITS.resourcefulness.play;
  const X0 = -1.9, X1 = 3.3, Z0 = -1.5, Z1 = 1.5, H = 2.6;
  const { g, beam } = makeShell(ctx, { X0, X1, Z0, Z1, H, wall: 0xcfc8bb, floorA: 0x8c95a8, floorB: 0x7e889c, flags: true, posts: [X0 + 0.07, 0.6, X1 - 0.07], seed: 19 });
  const wood = mat(C.wood), iron = mat(0x4a5266, { roughness: 0.45, metalness: 0.7, envMapIntensity: 0.9 }), rust = mat(0x7a5a48, { roughness: 0.8, metalness: 0.3 }), stone = M.stone, dark = M.ink;
  const fmt = (n) => Number.isInteger(n) ? String(n) : `${Math.floor(n) || ''}½`;

  // ---------- hearth, hood and chimney, with the bellows beside it ----------
  const HX = 2.35, HZ = -1.0;
  add(g, box(1.5, 0.85, 0.9, 0.06), stone, HX, 0.47, HZ); add(g, box(1.6, 0.1, 1.0, 0.03), M.stoneDark, HX, 0.92, HZ);
  add(g, box(1.0, 0.06, 0.6, 0.02), dark, HX, 0.98, HZ + 0.02, { cast: false });
  const coal = mat(0xff7a2a, { emissive: 0xff5a1a, emissiveIntensity: 2.2, roughness: 1 }); add(g, box(0.8, 0.1, 0.44, 0.04), coal, HX, 1.03, HZ + 0.02, { cast: false });
  const flames = [-0.22, 0, 0.22].map((dx, i) => add(g, ball(0.11), mat(0xffb03a, { emissive: 0xff8a1a, emissiveIntensity: 3, roughness: 1 }), HX + dx, 1.2, HZ + 0.02, { scale: [1, 1.9, 1], cast: false }));
  add(g, new THREE.CylinderGeometry(0.42, 0.95, 0.7, 4), M.stoneDark, HX, 2.05, HZ - 0.1, { rot: [0, Math.PI / 4, 0] }); add(g, box(0.5, 1.2, 0.5, 0.04), stone, HX, 2.9, HZ - 0.1);
  for (const s of [-1, 1]) add(g, box(0.12, 0.7, 0.12, 0.02), M.stoneDark, HX + s * 0.62, 1.35, HZ + 0.3);
  const fire = new THREE.PointLight(0xff8a3a, 3, 7, 2); fire.position.set(HX - 0.2, 1.5, HZ + 0.7); g.add(fire);
  add(g, box(0.5, 0.06, 0.36, 0.02), beam, 1.3, 0.98, HZ, { rot: [0, 0, 0.2] }); add(g, box(0.44, 0.2, 0.3, 0.06), mat(0xd8742a), 1.3, 0.84, HZ); add(g, box(0.5, 0.06, 0.36, 0.02), beam, 1.3, 0.7, HZ); add(g, box(0.1, 0.66, 0.3, 0.02), wood, 1.3, 0.36, HZ);

  // ---------- the anvil on its stump ----------
  const AX = 1.05, AZ = -0.1, ATOP = 1.02;
  add(g, cyl(0.3, 0.34, 0.5, 16), wood, AX, 0.3, AZ); add(g, new THREE.TorusGeometry(0.33, 0.02, 6, 20), dark, AX, 0.4, AZ, { rot: [Math.PI / 2, 0, 0], cast: false });
  add(g, box(0.34, 0.14, 0.24, 0.02), iron, AX, 0.62, AZ); add(g, box(0.2, 0.16, 0.18, 0.02), iron, AX, 0.77, AZ); add(g, box(0.66, 0.16, 0.26, 0.03), iron, AX, 0.93, AZ);
  add(g, new THREE.ConeGeometry(0.11, 0.34, 12), iron, AX - 0.48, 0.94, AZ, { rot: [0, 0, Math.PI / 2] });

  // ---------- the scale: a table with a wide pan, and Tam's two bars already on it ----------
  const TX = -0.45, TZ = -0.95, TT = 0.8;
  add(g, box(1.5, 0.08, 0.7, 0.02), wood, TX, TT - 0.04, TZ); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.09, TT - 0.08, 0.09, 0.02), beam, TX + sx * 0.66, (TT - 0.08) / 2 + 0.05, TZ + sz * 0.27);
  add(g, box(1.2, 0.04, 0.52, 0.015), mat(0xc9973a, { roughness: 0.35, metalness: 0.6, envMapIntensity: 1 }), TX, TT + 0.03, TZ);
  add(g, box(0.06, 0.7, 0.06, 0.015), dark, TX + 0.68, TT + 0.35, TZ - 0.2); add(g, cyl(0.16, 0.16, 0.04, 20), mat(0xfbf7ee), TX + 0.68, TT + 0.72, TZ - 0.17, { rot: [Math.PI / 2, 0, 0], cast: false });
  const needle = add(g, box(0.02, 0.13, 0.02, 0.004), M.red, TX + 0.68, TT + 0.72, TZ - 0.14, { cast: false });
  plaque(ctx, g, 'Scale', TX, TT - 0.14, TZ + 0.36, 0.44); plaque(ctx, g, 'Anvil', AX, 0.2, AZ + 0.36, 0.44);
  const bars = [0, 1].map(i => add(g, box(0.5, 0.07, 0.11, 0.012), iron, TX - 0.3, TT + 0.085 + i * 0.07, TZ - 0.1 + i * 0.03, { rot: [0, 0.2 - i * 0.35, 0] }));

  // ---------- the seven things. Each has a home in the room, and the four good ones have a small copy for the scale ----------
  const things = {};
  function thing(id, x, y, z, mark, build, token) {
    const home = new THREE.Group(); home.position.set(x, y, z); g.add(home); const ironPart = new THREE.Group(); home.add(ironPart); build(home, ironPart);
    let tok = null; if (token) { tok = new THREE.Group(); g.add(tok); token(tok); tok.visible = false; }
    things[id] = { home, ironPart, tok, mark: new THREE.Vector3(x + mark[0], mark[1], z + mark[2]), shake: 0 };
  }
  const shoe = (parent, x, y, z, rot, r = 0.085) => add(parent, new THREE.TorusGeometry(r, 0.02, 6, 14, Math.PI * 1.35), rust, x, y, z, { rot });
  thing('shoes', -1.45, 0.05, 0.75, [0, 0.95, 0], (h, i) => {
    add(h, cyl(0.24, 0.2, 0.34, 16), wood, 0, 0.17, 0); add(h, new THREE.TorusGeometry(0.242, 0.016, 6, 20), dark, 0, 0.3, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    for (let k = 0; k < 6; k++) shoe(i, Math.cos(k * 1.1) * 0.1, 0.36 + k * 0.012, Math.sin(k * 1.1) * 0.1, [Math.PI / 2 + Math.sin(k) * 0.4, 0, k * 1.3]);
  }, (t) => { for (let k = 0; k < 4; k++) shoe(t, TX + 0.05 + (k % 2) * 0.13, TT + 0.07 + k * 0.014, TZ + 0.1 + (k > 1 ? 0.1 : 0), [Math.PI / 2, 0, k * 1.7], 0.07); });
  thing('plow', -1.68, 0.05, -0.35, [0.2, 1.25, 0], (h, i) => {
    add(i, box(0.06, 0.72, 0.5, 0.02), rust, 0.02, 0.4, 0, { rot: [0.25, 0, 0.3] }); add(i, box(0.065, 0.74, 0.012, 0.004), dark, 0.02, 0.4, 0.02, { rot: [0.45, 0, 0.3], cast: false });   // the crack
    add(h, cyl(0.035, 0.035, 0.9, 8), wood, 0.05, 0.75, -0.3, { rot: [0.5, 0, 0.25] });
  }, (t) => add(t, box(0.3, 0.035, 0.22, 0.01), rust, TX + 0.36, TT + 0.07, TZ - 0.12, { rot: [0, 0.5, 0] }));
  thing('hammer', AX + 0.05, ATOP, AZ, [0, ATOP + 0.55, 0], (h, i) => { add(i, box(0.22, 0.11, 0.11, 0.015), iron, 0.12, 0.06, 0); add(i, cyl(0.022, 0.026, 0.5, 8), wood, -0.12, 0.06, 0, { rot: [0, 0, Math.PI / 2] }); });
  thing('hoops', 2.75, 0.05, 0.85, [0, 0.9, 0], (h, i) => {
    for (let k = 0; k < 5; k++) add(h, box(0.09, 0.62, 0.03, 0.012), k % 2 ? wood : beam, -0.2 + k * 0.1, 0.05 + k * 0.012, 0.02 * k, { rot: [Math.PI / 2 - 0.05, 0, -0.5 + k * 0.25] });
    add(i, new THREE.TorusGeometry(0.27, 0.016, 6, 22), rust, 0, 0.13, 0.05, { rot: [Math.PI / 2 - 0.25, 0, 0] }); add(i, new THREE.TorusGeometry(0.24, 0.016, 6, 22), rust, 0.1, 0.17, -0.02, { rot: [Math.PI / 2 + 0.2, 0.2, 0] });
  }, (t) => add(t, new THREE.TorusGeometry(0.15, 0.014, 6, 18), rust, TX + 0.36, TT + 0.07, TZ + 0.08, { rot: [Math.PI / 2, 0, 0] }));
  thing('hinges', 2.78, 0.05, -0.02, [-0.1, 2.05, 0.1], (h, i) => {
    h.rotation.y = 1.05;                                       // the old door leans in the corner with its hinges toward you
    for (let k = 0; k < 3; k++) add(h, box(0.06, 1.7, 0.26, 0.012), k % 2 ? wood : beam, 0, 0.85, -0.27 + k * 0.27, { rot: [0, 0, 0.06] });
    for (const y of [0.45, 1.3]) { add(i, box(0.03, 0.08, 0.6, 0.01), iron, -0.06, y, 0, { rot: [0, 0, 0.06] }); add(i, cyl(0.03, 0.03, 0.14, 8), iron, -0.06, y, -0.36); }
  });
  thing('nails', -1.15, 1.36, Z0 + 0.16, [0, 1.85, 0.1], (h, i) => {
    add(h, box(0.9, 0.05, 0.26, 0.012), wood, 0, -0.03, 0); add(h, box(0.3, 0.14, 0.2, 0.015), beam, 0, 0.07, 0);
    for (let k = 0; k < 7; k++) add(i, cyl(0.008, 0.008, 0.13, 5), rust, -0.1 + k * 0.033, 0.16, (k % 3) * 0.03 - 0.03, { rot: [0.4 + k, 0, 1.2 + k * 0.4], cast: false });
    add(h, cyl(0.07, 0.06, 0.16, 12), mat(0x5f7fb5), 0.3, 0.08, 0); add(h, cyl(0.06, 0.05, 0.12, 12), mat(0xc24a30), -0.3, 0.06, 0);
  }, (t) => { for (let k = 0; k < 6; k++) add(t, cyl(0.008, 0.008, 0.12, 5), rust, TX + 0.1 + (k % 3) * 0.03, TT + 0.06 + k * 0.004, TZ - 0.14 + k * 0.012, { rot: [Math.PI / 2, 0, k * 0.9], cast: false }); });
  thing('beam', -1.15, 0.05, 1.12, [0, 0.75, 0], (h, i) => { add(i, box(1.25, 0.2, 0.2, 0.03), mat(0x8a6238, { roughness: 0.9 }), 0, 0.1, 0, { rot: [0, 0.06, 0] }); });
  // tools on the back wall and a water trough, so the room reads as a working forge
  add(g, box(1.0, 0.06, 0.08, 0.015), wood, 0.9, 1.9, Z0 + 0.06); for (let k = 0; k < 4; k++) { const L = 0.45 + (k % 2) * 0.2; add(g, cyl(0.016, 0.016, L, 6), dark, 0.55 + k * 0.23, 1.87 - L / 2, Z0 + 0.1, { cast: false }); add(g, k % 2 ? box(0.13, 0.08, 0.06, 0.01) : new THREE.TorusGeometry(0.05, 0.014, 6, 12), dark, 0.55 + k * 0.23, 1.85 - L, Z0 + 0.1, { cast: false }); }

  // the pointer that shows which thing a button in the panel is about
  const arrow = add(g, new THREE.ConeGeometry(0.1, 0.24, 4), mat(0xffd95a, { emissive: 0xffc23a, emissiveIntensity: 2.5 }), 0, 0, 0, { rot: [Math.PI, 0, 0], cast: false }); arrow.visible = false;

  // ---------- the runner that gets made ----------
  const hot = mat(0xff8a3a, { emissive: 0xff5a1a, emissiveIntensity: 2.5, roughness: 0.6, metalness: 0.3 }), COLD = new THREE.Color(0x4a5266), HOT = new THREE.Color(0xff8a3a);
  const runner = new THREE.Group(); runner.position.set(AX - 0.1, ATOP + 0.03, AZ); g.add(runner); runner.visible = false;
  const halves = [-1, 1].map(s => { const h = new THREE.Group(); runner.add(h); add(h, box(0.62, 0.05, 0.1, 0.012), hot, s * 0.31, 0, 0); return h; });
  add(halves[1], new THREE.TorusGeometry(0.16, 0.026, 6, 14, Math.PI * 0.6), hot, 0.62, 0.16, 0, { rot: [0, 0, -Math.PI / 2] });
  const sparks = [];

  const st = { on: new Set(), running: false, k: 0, seconds: 2.6, resolve: null, plan: null, result: null, point: null, t: 0, cool: 0 };
  const total = () => P.have + P.items.filter(i => st.on.has(i.id)).reduce((n, i) => n + i.bars, 0);
  function dress() {
    const used = st.result && st.result.made;
    P.items.forEach(it => { const th = things[it.id]; if (!th.tok) return; const on = st.on.has(it.id); th.ironPart.visible = !on; th.tok.visible = on && !used && !(st.running && st.k > 0.3); });
    bars.forEach(b => b.visible = !used && !(st.running && st.k > 0.3) && !(st.result && st.result.thin));
  }
  const bench = {
    reset() { st.on = new Set(); st.running = false; st.result = null; runner.visible = false; dress(); },
    set(s) { if (s.on) st.on = new Set(s.on); st.running = false; if (!(st.result && st.result.made)) { st.result = null; runner.visible = false; } dress(); },
    run(s, seconds = 2.6) {
      bench.set(s.thin ? { on: [] } : s); const t = s.thin ? P.have : total();
      st.plan = { thin: !!s.thin, made: !s.thin && t >= P.need, total: t }; st.seconds = seconds; st.running = true; st.k = 0; st.cool = 0;
      return new Promise(r => { st.resolve = r; });
    },
    stop() { st.running = false; if (st.resolve) { const r = st.resolve; st.resolve = null; r(st.plan || { made: false }); } bench.reset(); },
    point(id) { st.point = id; }, refuse(id) { if (things[id]) things[id].shake = 1; },
    status() {
      const t = total(), r = st.result;
      return { k: t / P.need, ends: ['0 bars', `${P.need} bars`], rows: [
        { text: `On the scale: ${fmt(t)} of ${P.need} bars`, dim: t < P.need },
        { text: `Fire: ${st.running ? 'roaring' : 'ready'}` },
        { text: `Runner: ${st.running ? 'on the anvil' : !r ? 'not made yet' : r.made ? 'made, hot and whole' : r.thin ? 'too thin, it snapped' : 'too short'}`, dim: !st.running && !(r && r.made) }] };
    }
  };
  function update(dt) {
    st.t += dt; const t = st.t;
    if (st.running) {
      st.k = Math.min(1, st.k + dt / st.seconds); dress();
      if (st.k > 0.4) { runner.visible = true; const p = st.plan, len = p.thin ? 1 : Math.max(0.35, Math.min(1, p.total / P.need)); runner.scale.set(len, p.thin ? 0.5 : 1, p.thin ? 0.5 : 1); halves.forEach(h => h.rotation.set(0, 0, 0)); }
      if (st.k > 0.4 && Math.random() < dt * 26) { const m = new THREE.Mesh(ball(0.022), new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffb03a, emissiveIntensity: 4 })); m.position.set(AX + (Math.random() - 0.5) * 0.4, ATOP + 0.08, AZ); m.userData = { v: new THREE.Vector3((Math.random() - 0.5) * 2.4, 1.6 + Math.random() * 1.6, (Math.random() - 0.2) * 2), a: 0.6 }; g.add(m); sparks.push(m); }
      if (st.k >= 1) { st.running = false; st.result = st.plan; dress(); const r = st.resolve; st.resolve = null; r && r(st.plan); }
    }
    const striking = st.running && st.k > 0.4, hm = things.hammer.ironPart;                 // the hammer rises and falls on the hot iron
    hm.position.y = striking ? 0.12 + Math.abs(Math.sin(t * 9)) * 0.3 : 0; hm.rotation.z = striking ? -0.5 * Math.abs(Math.sin(t * 9)) : 0;
    if (st.result && st.result.thin) { st.cool = Math.min(1, st.cool + dt * 1.6); halves[0].rotation.z = st.cool * 0.5; halves[1].rotation.z = -st.cool * 0.5; halves[0].position.y = halves[1].position.y = -st.cool * 0.0; }
    else if (st.result) st.cool = Math.min(1, st.cool + dt * 0.25);
    hot.color.copy(HOT).lerp(COLD, st.running ? 0 : st.cool * 0.85); hot.emissiveIntensity = 2.5 * (1 - (st.running ? 0 : st.cool * 0.9));
    const roar = st.running ? 1 : 0;
    flames.forEach((f, i) => { f.scale.set(1 + roar * 0.3, 1.9 + Math.sin(t * 9 + i * 2) * 0.35 + roar * 1.1, 1 + roar * 0.3); f.position.y = 1.2 + roar * 0.1; });
    fire.intensity += ((3 + roar * 4 + Math.sin(t * 11) * 0.4) - fire.intensity) * Math.min(1, dt * 8); coal.emissiveIntensity = 2.2 + roar * 1.6 + Math.sin(t * 6) * 0.3;
    needle.rotation.z = -Math.min(1.2, total() / P.need) * 2.2 + 1.1;
    for (const id in things) { const th = things[id]; th.shake = Math.max(0, th.shake - dt * 2.5); th.home.rotation.z = Math.sin(th.shake * 22) * 0.06 * th.shake; }
    const pt = st.point && things[st.point]; arrow.visible = !!pt && !st.running;
    if (pt) { const onScale = st.on.has(st.point) && pt.tok; arrow.position.set(onScale ? TX + 0.2 : pt.mark.x, (onScale ? TT + 0.5 : pt.mark.y) + Math.sin(t * 5) * 0.06, onScale ? TZ : pt.mark.z); arrow.rotation.y = t * 2; }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.userData.v.y -= dt * 9; s.position.addScaledVector(s.userData.v, dt); s.userData.a -= dt; if (s.userData.a <= 0 || s.position.y < 0.05) { g.remove(s); s.material.dispose(); sparks.splice(i, 1); } }
  }
  dress();
  const blocked = (x, z) => x < X0 + 0.32 || x > X1 - 0.32 || z < -1.2 || z > 2.4
    || (z < -0.25 && x < 0.55)                                   // the scale table
    || (z < -0.2 && x > 0.9)                                     // bellows and hearth
    || Math.hypot(x - AX, z - AZ) < 0.62 || Math.hypot(x + 1.45, z - 0.75) < 0.48 || Math.hypot(x - 2.75, z - 0.85) < 0.5 || (x > 2.2 && z < 0.5)
    || (x < -0.4 && z > 0.85 && z < 1.4) || (x < -1.35 && z < 0.1)
    || (z > Z1 - 0.2 && Math.abs(x) > 0.5);
  return { group: g, bench, update, blocked, nightK: () => 0.3,
    spots: { enter: [0, 1.0], bench: [0.35, 0.95], host: [-0.85, 0.2] }, center: [(X0 + X1) / 2, 0], width: X1 - X0,
    atDoor: (x, z) => z > Z1 + 0.25 };
}
