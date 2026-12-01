// The inside of Odo's mill. Everything that drives the flour is in view, in a line from right to left:
// water gate and flume, water wheel (outside the right wall), belt, big gear, small gear, millstones, chute, sack.
import { HABITS, millOutcome } from './content.js?v=25';
import { makeShell, plaque, waterWheel } from './roomkit.js?v=8';

export function buildMillRoom(ctx) {
  const { THREE, add, box, cyl, ball, mat, M, C } = ctx, P = HABITS.systems.play;
  const X0 = -1.9, X1 = 2.4, Z0 = -1.5, Z1 = 1.5, H = 2.6, RIGHT = 4.85;
  const { g, rnd, beam } = makeShell(ctx, { X0, X1, Z0, Z1, H, wall: 0xf0ead9, floorA: 0xb98a55, floorB: 0xad7d49, posts: [X0 + 0.07, -0.2, X1 - 0.07], seed: 11 });
  const wood = mat(C.wood), iron = M.ink, cream = mat(0xe9dcc0), grain = mat(0xd9a441, { roughness: 0.7 }), water = mat(0x9fd0f5, { roughness: 0.15, transparent: true, opacity: 0.8 });
  const stoneOld = 0x77808f, stoneNew = 0xb9c6dc;

  // window, and sacks of flour stacked in the corner
  const WX = -0.95, WY = 1.75;
  add(g, box(1.1, 0.9, 0.08, 0.02), beam, WX, WY, Z0 + 0.04, { cast: false });
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.74), new THREE.MeshBasicMaterial({ color: 0xbcd6f5 })); pane.position.set(WX, WY, Z0 + 0.085); g.add(pane);
  add(g, box(0.05, 0.74, 0.04, 0.01), beam, WX, WY, Z0 + 0.1, { cast: false }); add(g, box(0.94, 0.05, 0.04, 0.01), beam, WX, WY, Z0 + 0.1, { cast: false });
  add(g, box(1.26, 0.07, 0.2, 0.02), wood, WX, WY - 0.48, Z0 + 0.1); add(g, ball(0.1), M.white, WX, WY - 0.32, Z0 + 0.1, { scale: [4.4, 0.3, 0.3], cast: false });
  function sack(x, y, z, r = 0.24, turn = 0) {
    const s = new THREE.Group(); s.position.set(x, y, z); s.rotation.y = turn; g.add(s);
    add(s, ball(r), cream, 0, r * 0.9, 0, { scale: [1, 1.25, 0.85] }); add(s, cyl(r * 0.3, r * 0.42, r * 0.3, 10), cream, 0, r * 2.15, 0); add(s, new THREE.TorusGeometry(r * 0.33, 0.02, 6, 14), wood, 0, r * 2.02, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    return s;
  }
  sack(-1.55, 0.05, -1.15); sack(-1.1, 0.05, -1.2, 0.22, 0.4); sack(-1.6, 0.05, -0.65, 0.22, -0.3); sack(-1.33, 0.52, -1.18, 0.2, 0.8);
  add(g, box(0.62, 0.5, 0.5, 0.03), wood, 1.95, 0.3, 0.95); add(g, box(0.54, 0.05, 0.42, 0.01), grain, 1.95, 0.56, 0.95, { cast: false });   // a bin of grain
  add(g, cyl(0.26, 0.24, 0.66, 16), wood, -1.5, 0.38, 1.0); for (const y of [0.2, 0.56]) add(g, new THREE.TorusGeometry(0.262, 0.018, 6, 20), iron, -1.5, y, 1.0, { rot: [Math.PI / 2, 0, 0], cast: false });

  // ---------- outside the right wall: stream, wheel, flume and gate ----------
  const WHX = 3.65, WHY = 1.25, WHZ = -0.5, R = 1.05;
  add(g, box(RIGHT - X1 + 0.4, 0.14, 2.3, 0.04), M.white, (X1 + RIGHT) / 2 + 0.2, -0.05, WHZ, { cast: false });
  add(g, box(RIGHT - X1 + 0.3, 0.06, 0.62, 0.02), water, (X1 + RIGHT) / 2 + 0.2, 0.05, WHZ, { cast: false });
  for (let x = X1 + 0.3; x < RIGHT + 0.3; x += 0.4) for (const s of [-1, 1]) add(g, box(0.38, 0.2 + rnd() * 0.08, 0.2, 0.06), rnd() < 0.5 ? M.stone : M.stoneDark, x, 0.1, WHZ + s * 0.42);
  const wheel = waterWheel(ctx, R, 0.42); wheel.position.set(WHX, WHY, WHZ); wheel.userData.snow.visible = false; g.add(wheel);
  for (const s of [-1, 1]) add(g, box(0.12, WHY, 0.12, 0.02), beam, WHX + s * 0.22, WHY / 2, WHZ + 0.36, { rot: [0, 0, s * 0.16] });   // legs under the axle
  const FY = WHY + R + 0.42;                                                                 // the flume runs in from the right, above the wheel
  add(g, box(1.45, 0.06, 0.5, 0.012), wood, WHX + 0.72, FY, WHZ); for (const s of [-1, 1]) add(g, box(1.45, 0.24, 0.05, 0.012), wood, WHX + 0.72, FY + 0.12, WHZ + s * 0.25);
  add(g, box(1.4, 0.04, 0.42, 0.01), water, WHX + 0.74, FY + 0.06, WHZ, { cast: false });
  for (const s of [-1, 1]) add(g, box(0.1, FY, 0.1, 0.02), beam, WHX + 1.25, FY / 2, WHZ + s * 0.3);
  const GX = WHX + 0.5; for (const s of [-1, 1]) add(g, box(0.08, 0.8, 0.08, 0.02), beam, GX, FY + 0.4, WHZ + s * 0.3); add(g, box(0.08, 0.08, 0.7, 0.02), beam, GX, FY + 0.82, WHZ);
  const gate = add(g, box(0.06, 0.5, 0.46, 0.012), mat(0xb8402f), GX, FY + 0.3, WHZ);       // the red gate board: up is wide open
  const fall = add(g, box(0.08, 0.5, 0.36, 0.02), water, WHX + 0.02, FY - 0.2, WHZ, { cast: false });   // water dropping onto the wheel
  plaque(ctx, g, 'Water gate', GX + 0.1, FY + 1.0, WHZ + 0.31, 0.74); plaque(ctx, g, 'Wheel', WHX, 0.34, WHZ + 0.66, 0.5);

  // ---------- the belt through the wall, the big gear and the small gear ----------
  const GRX = 1.6, GRY = 0.75, GRZ = -0.75, GR = 0.5, BZ = -0.02;
  add(g, box(0.1, 0.5, 0.4, 0.02), M.ink, X1 + 0.075, 1.0, BZ, { cast: false });           // the slot the belt passes through
  const pulA = new THREE.Group(), pulB = new THREE.Group(); pulA.position.set(WHX, WHY, BZ); pulB.position.set(GRX, GRY, BZ); g.add(pulA, pulB);
  for (const p of [pulA, pulB]) { add(p, cyl(0.2, 0.2, 0.1, 18), wood, 0, 0, 0, { rot: [Math.PI / 2, 0, 0] }); add(p, box(0.36, 0.05, 0.11, 0.01), beam, 0, 0, 0); add(p, box(0.05, 0.36, 0.11, 0.01), beam, 0, 0, 0); }
  add(g, cyl(0.05, 0.05, 0.6, 8), iron, WHX, WHY, (WHZ + BZ) / 2 + 0.1, { rot: [Math.PI / 2, 0, 0] }); add(g, cyl(0.05, 0.05, 0.9, 8), iron, GRX, GRY, (GRZ + BZ) / 2, { rot: [Math.PI / 2, 0, 0] });
  const belt = mat(0x5a3d22, { roughness: 0.9 }), bdx = WHX - GRX, bdy = WHY - GRY, bl = Math.hypot(bdx, bdy), ba = Math.atan2(bdy, bdx);
  for (const s of [-1, 1]) add(g, box(bl, 0.03, 0.08, 0.01), belt, (WHX + GRX) / 2 - Math.sin(ba) * 0.2 * s, (WHY + GRY) / 2 + Math.cos(ba) * 0.2 * s, BZ, { rot: [0, 0, ba], cast: false });
  add(g, box(0.16, GRY, 0.16, 0.02), beam, GRX, GRY / 2, BZ + 0.14);                        // a post that carries the gear's axle
  const gear = new THREE.Group(); gear.position.set(GRX, GRY, GRZ); g.add(gear);
  add(gear, new THREE.TorusGeometry(GR - 0.04, 0.06, 8, 30), wood); for (let i = 0; i < 4; i++) add(gear, box(GR * 1.9, 0.08, 0.06, 0.02), wood, 0, 0, 0, { rot: [0, 0, i * Math.PI / 4] });
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; add(gear, cyl(0.03, 0.03, 0.16, 6), beam, Math.cos(a) * GR, Math.sin(a) * GR, 0.07, { rot: [Math.PI / 2, 0, 0], cast: false }); }
  const SX = GRX - GR - 0.13, SZ = GRZ + 0.1;                                                 // the upright spindle that carries the top stone
  add(g, cyl(0.04, 0.04, 1.6, 8), iron, SX, 0.85, SZ);
  const pinion = new THREE.Group(); pinion.position.set(SX, GRY, SZ); g.add(pinion);
  for (const y of [-0.16, 0.16]) add(pinion, cyl(0.15, 0.15, 0.04, 14), wood, 0, y, 0); for (let i = 0; i < 6; i++) add(pinion, cyl(0.025, 0.025, 0.3, 6), beam, Math.cos(i * 1.047) * 0.11, 0, Math.sin(i * 1.047) * 0.11, { cast: false });

  // ---------- the stone table, the two millstones, the hopper, the chute and the sack ----------
  const TY = 1.32;
  add(g, box(1.2, 0.08, 1.0, 0.02), wood, SX, TY, SZ - 0.05); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.1, TY, 0.1, 0.02), beam, SX + sx * 0.52, TY / 2, SZ - 0.05 + sz * 0.42);
  add(g, box(1.2, 0.14, 0.05, 0.015), beam, SX, TY - 0.1, SZ + 0.43);
  const bedMat = mat(stoneOld, { roughness: 0.95 }), runMat = mat(stoneOld, { roughness: 0.95, emissive: 0xff5a1a, emissiveIntensity: 0 });
  add(g, cyl(0.42, 0.44, 0.16, 28), bedMat, SX, TY + 0.12, SZ);
  const runner = new THREE.Group(); runner.position.set(SX, TY + 0.3, SZ); g.add(runner);
  add(runner, cyl(0.4, 0.4, 0.18, 28), runMat); for (let i = 0; i < 6; i++) add(runner, box(0.36, 0.02, 0.03, 0.005), M.ink, Math.cos(i * 1.047) * 0.2, 0.092, Math.sin(i * 1.047) * 0.2, { rot: [0, -i * 1.047, 0], cast: false });
  add(runner, cyl(0.08, 0.08, 0.2, 10), M.ink, 0, 0.005, 0, { cast: false });
  for (const s of [-1, 1]) add(g, box(0.07, 1.1, 0.07, 0.015), beam, SX + s * 0.5, TY + 0.55, SZ - 0.38); add(g, box(1.1, 0.07, 0.07, 0.015), beam, SX, TY + 1.08, SZ - 0.38);
  const hop = add(g, new THREE.ConeGeometry(0.34, 0.42, 4), wood, SX, TY + 0.92, SZ - 0.08, { rot: [Math.PI, Math.PI / 4, 0] }); add(g, box(0.4, 0.03, 0.4, 0.005), grain, SX, TY + 1.12, SZ - 0.08, { cast: false });
  const pour = add(g, cyl(0.03, 0.03, 0.3, 8), grain, SX, TY + 0.55, SZ - 0.04, { cast: false });   // grain dropping into the eye of the stone
  const CH0 = [SX - 0.42, TY + 0.1], CH1 = [-0.1, 0.78], cl = Math.hypot(CH1[0] - CH0[0], CH1[1] - CH0[1]), ca = Math.atan2(CH1[1] - CH0[1], CH1[0] - CH0[0]);
  add(g, box(cl, 0.04, 0.26, 0.01), wood, (CH0[0] + CH1[0]) / 2, (CH0[1] + CH1[1]) / 2, SZ, { rot: [0, 0, ca] }); for (const s of [-1, 1]) add(g, box(cl, 0.1, 0.03, 0.01), wood, (CH0[0] + CH1[0]) / 2, (CH0[1] + CH1[1]) / 2 + 0.04, SZ + s * 0.13, { rot: [0, 0, ca] });
  add(g, box(0.07, 0.72, 0.07, 0.015), beam, CH1[0] + 0.2, 0.4, SZ - 0.18);
  const flourMat = mat(0xf6efe0, { roughness: 1 });
  const stream = add(g, cyl(0.035, 0.05, 0.5, 8), flourMat, CH1[0] - 0.04, 0.55, SZ, { cast: false });
  const bag = new THREE.Group(); bag.position.set(CH1[0] - 0.06, 0.05, SZ); g.add(bag);
  add(bag, cyl(0.27, 0.22, 0.42, 16, 1), cream, 0, 0.21, 0); add(bag, new THREE.TorusGeometry(0.27, 0.025, 6, 18), cream, 0, 0.42, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
  const heap = add(bag, ball(0.24), flourMat, 0, 0.36, 0, { scale: [1, 0.35, 1], cast: false });
  const spare = add(g, cyl(0.4, 0.4, 0.16, 28), mat(stoneNew, { roughness: 0.95 }), 0.1, 0.42, Z0 + 0.2, { rot: [Math.PI / 2 - 0.22, 0, 0] });   // the other stone leans on the back wall
  plaque(ctx, g, 'Millstones', SX, TY - 0.1, SZ + 0.46, 0.66); plaque(ctx, g, 'Gears', GRX + 0.2, 0.2, BZ + 0.23, 0.44); plaque(ctx, g, 'Flour', bag.position.x, 0.14, SZ + 0.3, 0.44);
  const glow = new THREE.PointLight(0xff7a3a, 0, 3.5, 2); glow.position.set(SX, TY + 0.7, SZ + 0.4); g.add(glow);
  const lampL = new THREE.PointLight(0xffd9a0, 1.6, 7, 2); lampL.position.set(0.2, 2.2, 0.4); g.add(lampL);

  // ---------- how the mill behaves ----------
  const FLOUR = [0xf6efe0, 0xecdfc4, 0x9a6a3a, 0x3a2a1e].map(c => new THREE.Color(c));
  const st = { set: { ...P.start }, running: false, k: 0, seconds: 2.6, resolve: null, shown: true, spin: 2.6, a: 0, t: 0, heat: 2, flour: 2 };
  const puffs = [];
  function dress() {
    const s = st.set;
    gate.position.y = FY + (s.gate ? 0.52 : 0.3); fall.scale.set(s.gate ? 1.6 : 0.8, 1, s.gate ? 1 : 0.5);
    pour.scale.set(s.feed ? 1 : 0.45, 1, s.feed ? 1 : 0.45);
    runMat.color.set(s.stones ? stoneNew : stoneOld); bedMat.color.set(s.stones ? stoneNew : stoneOld); spare.material.color.set(s.stones ? stoneOld : stoneNew);
  }
  const same = (a, b) => P.parts.every(p => !!a[p.id] === !!b[p.id]);
  const bench = {
    reset() { st.set = { ...P.start }; st.running = false; st.k = 0; st.shown = true; dress(); },
    set(s) { const next = { ...st.set, ...s }; if (!same(next, st.set)) st.shown = false; st.set = next; st.running = false; st.k = 0; dress(); },
    run(s, seconds = 2.6) { bench.set(s); st.seconds = seconds; st.running = true; st.k = 0; return new Promise(r => { st.resolve = r; }); },
    stop() { st.running = false; if (st.resolve) { const r = st.resolve; st.resolve = null; r(millOutcome(st.set)); } bench.reset(); },
    status() {
      const o = millOutcome(st.set), wait = 'run the mill to see', soon = (at) => st.running ? (st.k < at ? '...' : null) : (st.shown ? null : wait);
      return { k: st.running ? st.k : st.shown ? 1 : 0, ends: ['Grain', 'Flour'], rows: [
        { text: `Water gate: ${st.set.gate ? 'wide open' : 'half open'}` },
        { text: `Wheel: ${o.wheel}` },
        { text: `Millstones: ${soon(0.4) ?? o.stones}`, dim: !soon(0.4) && o.heat >= 2 },
        { text: `Flour: ${soon(0.75) ?? o.flour}`, dim: !soon(0.75) && !o.good }] };
    }
  };
  dress();
  function update(dt) {
    st.t += dt; const o = millOutcome(st.set);
    if (st.running) { st.k = Math.min(1, st.k + dt / st.seconds); if (st.k >= 1) { st.running = false; st.shown = true; const r = st.resolve; st.resolve = null; r && r(o); } }
    st.spin += ((st.set.gate ? 2.6 : 1.0) - st.spin) * Math.min(1, dt * 2.5); st.a += st.spin * dt;
    wheel.rotation.z = -st.a; pulA.rotation.z = -st.a; pulB.rotation.z = -st.a; gear.rotation.z = -st.a; pinion.rotation.y = st.a * 3.2; runner.rotation.y = st.a * 3.2;
    const known = st.shown || (st.running && st.k > 0.4);
    if (known) { st.heat += (o.heat - st.heat) * Math.min(1, dt * 3); }
    runMat.emissiveIntensity = Math.max(0, st.heat - 1) * 0.5; glow.intensity = Math.max(0, st.heat - 1) * 1.6 + Math.sin(st.t * 9) * 0.1 * Math.max(0, st.heat - 1);
    if (st.shown || (st.running && st.k > 0.75)) flourMat.color.lerp(FLOUR[o.heat], Math.min(1, dt * 4));
    stream.visible = st.running && st.k > 0.3; pour.visible = st.running || st.shown; heap.scale.y = 0.35 + (st.running ? st.k * 0.25 : st.shown ? 0.25 : 0);
    if (st.heat > 1.6 && Math.random() < dt * 6) { const m = new THREE.Mesh(ball(0.06), new THREE.MeshStandardMaterial({ color: st.heat > 2.5 ? 0x4a3a30 : 0x8f8478, transparent: true, opacity: 0.6, roughness: 1 })); m.position.set(SX + (Math.random() - 0.5) * 0.5, TY + 0.45, SZ + 0.2); m.userData.a = 1; g.add(m); puffs.push(m); }
    for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.position.y += dt * 0.6; p.scale.multiplyScalar(1 + dt * 1.2); p.userData.a -= dt * 0.9; p.material.opacity = Math.max(0, p.userData.a) * 0.55; if (p.userData.a <= 0) { g.remove(p); p.material.dispose(); puffs.splice(i, 1); } }
  }
  const blocked = (x, z) => x < X0 + 0.32 || x > X1 - 0.32 || z < -1.2 || z > 2.4
    || (z < 0.35 && x > -0.75)                                   // the sack, the stones and the gears
    || (z < -0.25 && x < -0.75)                                  // the stacked sacks
    || Math.hypot(x - 1.95, z - 0.95) < 0.55 || Math.hypot(x + 1.5, z - 1.0) < 0.5
    || (z > Z1 - 0.2 && Math.abs(x) > 0.5);
  return { group: g, bench, update, blocked, nightK: () => 0,
    spots: { enter: [0, 1.0], bench: [0.8, 1.0], host: [-1.0, 0.45] }, center: [(X0 + RIGHT) / 2, 0], width: RIGHT - X0,
    atDoor: (x, z) => z > Z1 + 0.25 };
}
