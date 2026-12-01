// The inside of Wren's workshop: one room with the front left open, like a dollhouse, and the lamp bench in it.
// Everything is placed in the building's own coordinates (x right, y up, z toward the camera), so the room
// sits exactly where the building stands outside.
import { HABITS } from './content.js?v=26';

export function buildWorkshopRoom({ THREE, add, box, cyl, ball, mat, M, C }) {
  const P = HABITS.experimentation.play;
  const g = new THREE.Group();
  const X0 = -1.9, X1 = 3.3, Z0 = -1.5, Z1 = 1.5, H = 2.6, CX = (X0 + X1) / 2, WID = X1 - X0, DEP = Z1 - Z0;
  const wall = mat(0xf2e7d3), floorA = mat(0xb07d48), floorB = mat(0xa5713e), beam = mat(C.woodDark), wood = mat(C.wood);
  const brass = mat(0xc9973a, { roughness: 0.35, metalness: 0.6, envMapIntensity: 1 }), iron = M.ink;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---------- shell: floor, three walls, snow on the wall tops ----------
  for (let i = 0; i < 9; i++) { const w = WID / 9; add(g, box(w - 0.02, 0.1, DEP, 0.01), i % 2 ? floorA : floorB, X0 + w * (i + 0.5), 0, 0, { cast: false }); }
  add(g, box(WID + 0.5, 0.16, DEP + 0.5, 0.04), M.stoneDark, CX, -0.07, -0.02, { cast: false });
  add(g, box(WID + 0.3, H, 0.15, 0.03), wall, CX, H / 2, Z0 - 0.075);
  for (const x of [X0 - 0.075, X1 + 0.075]) add(g, box(0.15, H, DEP + 0.15, 0.03), wall, x, H / 2, -0.075);
  add(g, box(WID + 0.42, 0.14, 0.34, 0.06), M.white, CX, H + 0.05, Z0 - 0.075, { cast: false });
  for (const x of [X0 - 0.075, X1 + 0.075]) add(g, box(0.34, 0.14, DEP + 0.3, 0.06), M.white, x, H + 0.05, -0.05, { cast: false });
  for (const x of [X0 + 0.07, -0.55, 1.6, X1 - 0.07]) add(g, box(0.14, H, 0.07, 0.02), beam, x, H / 2, Z0 + 0.035, { cast: false });   // timber posts
  add(g, box(WID, 0.14, 0.08, 0.02), beam, CX, H - 0.2, Z0 + 0.04, { cast: false });
  for (const x of [X0 + 0.035, X1 - 0.035]) { add(g, box(0.07, 0.14, DEP, 0.02), beam, x, H - 0.2, 0, { cast: false }); add(g, box(0.07, H, 0.14, 0.02), beam, x, H / 2, Z1 - 0.07, { cast: false }); }
  for (let x = X0; x < X1 - 0.01; x += 0.4) {                                             // low stone sill at the open front, with a gap for the door
    if (Math.abs(x + 0.2) < 0.65) continue;
    add(g, box(0.38, 0.2 + rnd() * 0.06, 0.26, 0.06), rnd() < 0.5 ? M.stone : M.stoneDark, x + 0.2, 0.12, Z1 + 0.06);
  }
  add(g, box(1.1, 0.03, 0.5, 0.01), mat(0x6f87b3), 0, 0.065, Z1 - 0.2, { cast: false });   // door mat
  add(g, box(2.4, 0.03, 1.25, 0.01), mat(0xb8402f), 0.5, 0.062, 0.45, { cast: false }); add(g, box(2.1, 0.034, 0.95, 0.01), mat(0xe8dcc0), 0.5, 0.062, 0.45, { cast: false }); add(g, box(1.8, 0.038, 0.65, 0.01), mat(0xb8402f), 0.5, 0.062, 0.45, { cast: false });

  // ---------- window over the bench: the sky in it turns from dusk to night to dawn ----------
  const sky = new THREE.MeshBasicMaterial({ color: 0xbcd6f5 }), moonMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0 });
  const WX = 0.5, WY = 1.78;
  add(g, box(1.42, 1.02, 0.08, 0.02), beam, WX, WY, Z0 + 0.04, { cast: false });
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.84), sky); pane.position.set(WX, WY, Z0 + 0.085); g.add(pane);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), moonMat); moon.position.set(WX + 0.34, WY + 0.16, Z0 + 0.09); g.add(moon);
  add(g, box(0.05, 0.84, 0.04, 0.01), beam, WX, WY, Z0 + 0.1, { cast: false }); add(g, box(1.24, 0.05, 0.04, 0.01), beam, WX, WY, Z0 + 0.1, { cast: false });
  add(g, box(1.6, 0.07, 0.2, 0.02), wood, WX, WY - 0.54, Z0 + 0.1); add(g, ball(0.1), M.white, WX, WY - 0.36, Z0 + 0.1, { scale: [5.6, 0.3, 0.3], cast: false });
  for (const s of [-1, 1]) add(g, box(0.34, 0.98, 0.05, 0.02), mat(0x3f5d8f), WX + s * 0.9, WY, Z0 + 0.07, { cast: false });   // open shutters

  // ---------- shelves of jars ----------
  const JAR = [0x3f6aa8, 0xb8402f, 0xe8dcc0, 0x93a8cc, 0xc8923a, 0x5f9a5a].map(c => mat(c, { roughness: 0.5 }));
  function shelf(x, y, w) {
    add(g, box(w, 0.05, 0.24, 0.015), wood, x, y, Z0 + 0.13);
    for (let px = x - w / 2 + 0.08; px < x + w / 2 - 0.08;) {
      const r = 0.05 + rnd() * 0.035, hh = 0.13 + rnd() * 0.15, m = JAR[Math.floor(rnd() * JAR.length)];
      add(g, cyl(r, r * 0.85, hh, 12), m, px + r, y + 0.025 + hh / 2, Z0 + 0.14, { cast: false });
      if (rnd() < 0.5) add(g, cyl(r * 0.45, r * 0.5, 0.06, 10), m, px + r, y + 0.025 + hh + 0.03, Z0 + 0.14, { cast: false });
      px += r * 2 + 0.03 + rnd() * 0.07;
    }
  }
  shelf(-1.2, 1.5, 1.1); shelf(-1.2, 2.0, 1.1); shelf(2.45, 1.35, 1.4); shelf(2.45, 1.85, 1.4);

  // ---------- the bench and the two lamps ----------
  const BX = 0.5, BZ = -0.9, TOP = 0.9;
  add(g, box(2.7, 0.1, 0.8, 0.03), wood, BX, TOP - 0.05, BZ);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.1, TOP - 0.1, 0.1, 0.02), beam, BX + sx * 1.22, (TOP - 0.1) / 2 + 0.05, BZ + sz * 0.3);
  add(g, box(2.5, 0.22, 0.05, 0.015), beam, BX, TOP - 0.2, BZ + 0.37); add(g, box(2.4, 0.05, 0.6, 0.015), beam, BX, 0.32, BZ);
  add(g, box(0.5, 0.3, 0.4, 0.03), wood, BX - 0.7, 0.5, BZ); add(g, cyl(0.16, 0.13, 0.26, 14), JAR[0], BX + 0.5, 0.48, BZ); add(g, cyl(0.12, 0.1, 0.2, 14), JAR[2], BX + 0.9, 0.45, BZ + 0.05);
  function plaque(text, x) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 132; const k = c.getContext('2d');
    k.fillStyle = '#c9973a'; k.fillRect(0, 0, 512, 132); k.strokeStyle = '#7a5127'; k.lineWidth = 8; k.strokeRect(8, 8, 496, 116);
    k.fillStyle = '#2a2014'; k.font = '700 78px Georgia, serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(text, 256, 70);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.18), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, envMapIntensity: 0.3 })); m.position.set(x, TOP - 0.2, BZ + 0.4); g.add(m);
  }
  const OLD_X = BX - 0.62, TEST_X = BX + 0.62; plaque('Old lamp', OLD_X); plaque('Test lamp', TEST_X);
  // the open notebook between the lamps
  for (const s of [-1, 1]) add(g, box(0.2, 0.02, 0.28, 0.008), mat(0xfbf7ee), BX + s * 0.105, TOP + 0.012, BZ + 0.2, { rot: [0, 0, s * 0.08], cast: false });
  add(g, cyl(0.012, 0.012, 0.22, 6), mat(0x3f5d8f), BX + 0.3, TOP + 0.02, BZ + 0.22, { rot: [Math.PI / 2, 0, 0.6], cast: false });

  const OIL = { old: 0xc98d2e, pine: 0x6f9f5c };
  function makeLamp(x) {
    const L = new THREE.Group(); L.position.set(x, TOP, BZ - 0.05); L.scale.setScalar(2.1); g.add(L);
    const oil = mat(OIL.old, { roughness: 0.4 });
    add(L, cyl(0.07, 0.085, 0.02, 20), brass, 0, 0.01, 0); add(L, cyl(0.078, 0.06, 0.07, 20), oil, 0, 0.055, 0); add(L, cyl(0.03, 0.05, 0.03, 16), brass, 0, 0.105, 0);
    add(L, new THREE.TorusGeometry(0.035, 0.008, 6, 14), brass, 0.085, 0.06, 0, { cast: false });
    const wickShort = add(L, cyl(0.008, 0.008, 0.03, 8), M.white, 0, 0.135, 0, { cast: false }), wickLong = add(L, cyl(0.008, 0.008, 0.07, 8), M.white, 0, 0.155, 0, { cast: false });
    const flame = new THREE.Group(); L.add(flame);
    const fm = mat(0xffa63a, { emissive: 0xff9a2e, emissiveIntensity: 2.6, roughness: 1 }), cm = mat(0xfff1b8, { emissive: 0xffe9a0, emissiveIntensity: 3, roughness: 1 });
    add(flame, ball(0.026), fm, 0, 0.05, 0, { scale: [1, 2.1, 1], cast: false }); add(flame, ball(0.013), cm, 0, 0.035, 0, { scale: [1, 1.7, 1], cast: false });
    const cover = new THREE.Group(); L.add(cover);
    const gm = new THREE.MeshStandardMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.3, roughness: 0.08, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.07, 0.22, 24, 1, true), gm); tube.position.y = 0.23; tube.renderOrder = 3; cover.add(tube);
    add(cover, new THREE.TorusGeometry(0.058, 0.007, 6, 24), brass, 0, 0.34, 0, { rot: [Math.PI / 2, 0, 0], cast: false }); add(cover, new THREE.TorusGeometry(0.07, 0.007, 6, 24), brass, 0, 0.12, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    const light = new THREE.PointLight(0xffb060, 0, 5.5, 2); light.position.set(0, 0.24, 0.05); L.add(light);
    return { L, oil, wickShort, wickLong, flame, cover, light, lit: true, pop: 0, ph: x * 3 };
  }
  const oldLamp = makeLamp(OLD_X), testLamp = makeLamp(TEST_X);

  // ---------- the parts table: what is on a lamp is missing from here ----------
  const TX = -1.38, TZ = -1.05, TT = 0.74;
  add(g, box(0.9, 0.07, 0.62, 0.02), wood, TX, TT - 0.035, TZ); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.08, TT - 0.07, 0.08, 0.02), beam, TX + sx * 0.37, (TT - 0.07) / 2 + 0.05, TZ + sz * 0.23);
  const props = {};
  props.wick = new THREE.Group(); props.wick.position.set(TX - 0.27, TT, TZ + 0.05); g.add(props.wick);
  add(props.wick, cyl(0.075, 0.075, 0.02, 14), beam, 0, 0.01, 0); add(props.wick, cyl(0.055, 0.055, 0.1, 14), M.white, 0, 0.07, 0); add(props.wick, cyl(0.075, 0.075, 0.02, 14), beam, 0, 0.13, 0);
  props.oil = new THREE.Group(); props.oil.position.set(TX, TT, TZ + 0.05); g.add(props.oil);
  add(props.oil, cyl(0.07, 0.075, 0.18, 14), mat(OIL.pine, { roughness: 0.3 }), 0, 0.09, 0); add(props.oil, cyl(0.028, 0.045, 0.07, 12), mat(OIL.pine, { roughness: 0.3 }), 0, 0.21, 0); add(props.oil, cyl(0.03, 0.026, 0.04, 10), wood, 0, 0.26, 0);
  props.glass = new THREE.Group(); props.glass.position.set(TX + 0.27, TT, TZ + 0.05); g.add(props.glass);
  { const gm = new THREE.MeshStandardMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.32, roughness: 0.08, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.145, 0.44, 24, 1, true), gm); tube.position.y = 0.22; tube.renderOrder = 3; props.glass.add(tube);
    add(props.glass, new THREE.TorusGeometry(0.12, 0.014, 6, 24), brass, 0, 0.44, 0, { rot: [Math.PI / 2, 0, 0], cast: false }); add(props.glass, new THREE.TorusGeometry(0.145, 0.014, 6, 24), brass, 0, 0.01, 0, { rot: [Math.PI / 2, 0, 0], cast: false }); }

  // ---------- the warm corner: stove, logs, barrel, stool ----------
  add(g, box(0.72, 0.8, 0.6, 0.08), iron, 2.75, 0.5, -1.1); add(g, cyl(0.09, 0.09, 1.75, 12), iron, 2.75, 1.75, -1.2); add(g, box(0.82, 0.06, 0.7, 0.02), iron, 2.75, 0.92, -1.1);
  const ember = M.glow.clone(); ember.emissive.set(0xff8a3a); ember.color.set(0xff8a3a); add(g, box(0.34, 0.26, 0.03, 0.02), ember, 2.75, 0.42, -0.79, { cast: false });
  add(g, ball(0.12), brass, 2.62, 1.04, -1.05, { scale: [1, 0.85, 1] }); add(g, cyl(0.02, 0.03, 0.14, 8), brass, 2.74, 1.08, -1.05, { rot: [0, 0, -1.1] });
  const stove = new THREE.PointLight(0xff9a4a, 2.2, 4.5, 2); stove.position.set(2.75, 0.5, -0.45); g.add(stove);
  for (const [x, y, z] of [[3.0, 0.14, -0.3], [3.0, 0.14, -0.08], [3.0, 0.32, -0.19]]) add(g, cyl(0.1, 0.1, 0.5, 10), M.trunk, x, y, z, { rot: [0, 0, Math.PI / 2] });
  add(g, cyl(0.26, 0.24, 0.7, 16), wood, 2.95, 0.4, 0.95); for (const y of [0.2, 0.6]) add(g, new THREE.TorusGeometry(0.262, 0.018, 6, 20), iron, 2.95, y, 0.95, { rot: [Math.PI / 2, 0, 0], cast: false });
  add(g, cyl(0.2, 0.2, 0.06, 14), wood, 2.2, 0.42, 0.75); for (let i = 0; i < 3; i++) add(g, cyl(0.025, 0.025, 0.36, 6), beam, 2.2 + Math.cos(i * 2.1) * 0.13, 0.22, 0.75 + Math.sin(i * 2.1) * 0.13);
  add(g, box(0.5, 0.4, 0.4, 0.03), wood, -1.55, 0.25, 0.9); add(g, box(0.44, 0.3, 0.34, 0.03), beam, -1.5, 0.6, 0.9, { rot: [0, 0.3, 0] });   // crates

  // ---------- the test itself ----------
  const st = { hour: 0, running: false, ended: false, seconds: 2.6, test: { wick: false, oil: false, glass: false }, oldOut: null, testOut: null, resolve: null, k: 0, t: 0 };
  const puffs = [];
  const hoursFor = (s) => P.baseHours + P.conditions.reduce((n, c) => n + (s[c.id] ? c.gain : 0), 0);
  function dress() {
    const s = st.test;
    testLamp.wickShort.visible = !s.wick; testLamp.wickLong.visible = s.wick; testLamp.flame.position.y = s.wick ? 0.185 : 0.145;
    testLamp.oil.color.set(s.oil ? OIL.pine : OIL.old); testLamp.cover.visible = s.glass;
    props.wick.visible = !s.wick; props.oil.visible = !s.oil; props.glass.visible = !s.glass;
  }
  oldLamp.wickLong.visible = false; oldLamp.cover.visible = false; oldLamp.flame.position.y = 0.145; dress();
  function puff(lamp) { for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(ball(0.05), new THREE.MeshStandardMaterial({ color: 0xc4cee0, transparent: true, opacity: 0.7, roughness: 1 })); m.position.set(lamp.L.position.x + (i - 1) * 0.03, TOP + 0.45 + i * 0.07, lamp.L.position.z); m.userData.a = 1 - i * 0.15; g.add(m); puffs.push(m); } }
  const bench = {
    set(s) { const was = { ...st.test }; Object.assign(st.test, s); st.ended = false; st.running = false; st.hour = 0; st.oldOut = st.testOut = null; dress(); if (P.conditions.some(c => was[c.id] !== st.test[c.id])) testLamp.pop = 1; },
    run(s, seconds = 2.6) { bench.set(s); st.seconds = seconds; st.running = true; return new Promise(r => { st.resolve = r; }); },
    reset() { bench.set({ wick: false, oil: false, glass: false }); },
    stop() { st.running = false; if (st.resolve) { const r = st.resolve; st.resolve = null; r(Math.min(P.nightHours, hoursFor(st.test))); } bench.set({ wick: false, oil: false, glass: false }); },
    status() {
      const idle = !st.running && !st.ended, tH = Math.min(P.nightHours, hoursFor(st.test));
      const word = (out, lit) => idle ? 'ready' : out != null ? `went out at hour ${out}` : lit && st.ended ? 'lit until dawn' : 'burning';
      const o = word(st.oldOut, oldLamp.lit), tt = word(st.testOut, testLamp.lit);
      return { k: st.hour / P.nightHours, ends: ['Dusk', 'Dawn'], rows: [{ text: `Old lamp: ${o}`, dim: o.startsWith('went') }, { text: `Test lamp: ${tt}`, dim: tt.startsWith('went') }],
        hour: st.hour, night: P.nightHours, running: st.running, old: o, test: tt, testHours: tH };
    }
  };
  const DAY = new THREE.Color(0xbcd6f5), NIGHT = new THREE.Color(0x0f1936), DAWN = new THREE.Color(0xf7c9a8);
  function update(dt) {
    st.t += dt; const t = st.t, tH = Math.min(P.nightHours, hoursFor(st.test));
    if (st.running) {
      st.hour = Math.min(P.nightHours, st.hour + dt / st.seconds * P.nightHours);
      if (st.oldOut == null && st.hour >= P.baseHours) { st.oldOut = P.baseHours; puff(oldLamp); }
      if (st.testOut == null && tH < P.nightHours && st.hour >= tH) { st.testOut = tH; puff(testLamp); }
      if (st.hour >= P.nightHours) { st.running = false; st.ended = true; const r = st.resolve; st.resolve = null; r && r(tH); }
    }
    const idle = !st.running && !st.ended;
    oldLamp.lit = idle || st.hour < P.baseHours; testLamp.lit = idle || st.hour < tH || tH >= P.nightHours;
    const want = st.running ? Math.min(1, Math.min(st.hour, P.nightHours - st.hour) / 0.9) : 0; st.k += (want - st.k) * Math.min(1, dt * 5);
    const gust = Math.sin(t * 3.1) * 0.5 + Math.sin(t * 7.3) * 0.3;
    for (const l of [oldLamp, testLamp]) {
      const shield = l === testLamp && st.test.glass ? 0.12 : 1;
      l.flame.visible = l.lit; l.flame.rotation.z = -gust * 0.75 * shield; l.flame.scale.setScalar(1 + Math.sin(t * 11 + l.ph) * 0.09);
      l.light.intensity += ((l.lit ? 2.3 + Math.sin(t * 9 + l.ph) * 0.3 : 0) - l.light.intensity) * Math.min(1, dt * 8);
      l.pop = Math.max(0, l.pop - dt * 3.5); l.L.scale.setScalar(2.1 * (1 + Math.sin(l.pop * Math.PI) * 0.14));
    }
    ember.emissiveIntensity = 1.5 + Math.sin(t * 5) * 0.3; stove.intensity = 2.2 + Math.sin(t * 6.3) * 0.25;
    sky.color.copy(DAY).lerp(NIGHT, st.k); if (st.ended) sky.color.lerp(DAWN, 0.45); moonMat.opacity = st.k;
    for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.position.y += dt * 0.5; p.scale.multiplyScalar(1 + dt * 0.9); p.userData.a -= dt * 0.7; p.material.opacity = Math.max(0, p.userData.a) * 0.6; if (p.userData.a <= 0) { g.remove(p); p.material.dispose(); puffs.splice(i, 1); } }
  }
  // Where the traveler cannot step, in the room's own coordinates.
  const blocked = (x, z) => x < X0 + 0.32 || x > X1 - 0.32 || z < -1.2 || z > 2.4
    || (z < BZ + 0.72 && x > BX - 1.6 && x < BX + 1.6)          // the bench
    || (z < TZ + 0.62 && x < TX + 0.72)                         // the parts table
    || (z < -0.45 && x > 2.2)                                   // the stove and logs
    || Math.hypot(x - 2.95, z - 0.95) < 0.5 || Math.hypot(x - 2.2, z - 0.75) < 0.38 || (x < -1.2 && z > 0.55 && z < 1.25)
    || (z > Z1 - 0.2 && Math.abs(x) > 0.5);                     // the sill; the gap is the door
  return { group: g, bench, update, blocked, nightK: () => st.k,
    spots: { enter: [0, 1.0], bench: [BX, 0.3], wren: [-1.0, 0.32] }, center: [CX, 0], width: WID,
    atDoor: (x, z) => z > Z1 + 0.25 };
}
