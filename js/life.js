// Village life: people walking the roads, neighbors talking, children playing, carolers by the great tree,
// and each villager busy with their own work until you come near. None of it is needed to play; it makes the place feel lived in.
import { ROADS, OLD_ROADS } from './village.js?v=8';

export function buildLife(c) {
  const { THREE, scene, add, box, ball, mat, M, figure, places, OBST, blocked, hero } = c;
  let seed = 977; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
  const COAT = [0x8f3f4a, 0x3f6f8f, 0x4f8a5a, 0x8a6a3a, 0x6a4f8f, 0xb86a2f, 0x2f6a6a, 0x9a4f7a, 0xc9973a], HAT = [0x2f2a4a, 0x6b4a2b, 0x3f5d8f, 0xb5391f, 0x39435a, 0xe8dcc0], all = [];
  const person = (s = 1) => { const f = figure(mat(pick(COAT)), mat(pick(HAT)), false); f.scale.setScalar(s); all.push(f); return f; };
  const stride = (f, ph, k) => { const u = f.userData, sw = Math.sin(ph) * 0.7 * k; u.legs[0].rotation.x = sw; u.legs[1].rotation.x = -sw; u.arms[0].rotation.x = -sw * 0.8; u.arms[1].rotation.x = sw * 0.8; u.body.position.y = Math.abs(Math.sin(ph)) * 0.06 * k; };
  const still = (f) => { const u = f.userData; for (const p of [...u.legs, ...u.arms]) p.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.body.position.y = 0; u.body.rotation.set(0, 0, 0); };
  const turn = (f, want, dt, k = 6) => { let d = want - f.rotation.y; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; f.rotation.y += d * Math.min(1, dt * k); };
  const toHero = (f) => Math.atan2(hero.position.x - f.position.x, hero.position.z - f.position.z), far = (f) => Math.hypot(hero.position.x - f.position.x, hero.position.z - f.position.z);
  const freeNear = (x, z, ok) => { for (let r = 0; r < 4; r += 0.5) for (let a = 0; a < 6.28; a += 0.785) { const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (ok(px, pz)) return [px, pz]; if (r === 0) break; } return null; };

  // ----- people walking the roads -----
  const walkers = [0, 1, 2, 3, 4, 7, 8, 9, 11, 12].map(i => {
    const pts = [...ROADS, ...OLD_ROADS][i], curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], 0, p[1]))), len = curve.getLength(), f = person();
    OBST.push({ x: 0, z: 0, r: 0.42, who: f }); return { f, curve, len, s: 2 + rnd() * (len - 4), dir: rnd() < 0.5 ? 1 : -1, speed: 0.95 + rnd() * 0.5, pause: rnd() * 3, ph: rnd() * 6 };
  });
  walkers.forEach(w => w.f.position.copy(w.curve.getPointAt(w.s / w.len)));
  // ----- neighbors who have stopped to talk -----
  const pairs = [[10.7, 37.3], [-17.0, 17.6], [29.9, 16.3], [45.4, 15.7], [6.6, 30.4], [17.6, 16.4], [-7.5, -3.5]].map(([x, z]) => {
    const at = freeNear(x, z, (px, pz) => !blocked(px - 0.5, pz) && !blocked(px + 0.5, pz) && !blocked(px, pz)); if (!at) return null;
    const a = person(), b = person(); a.position.set(at[0] - 0.5, 0, at[1]); b.position.set(at[0] + 0.5, 0, at[1] + 0.12); a.rotation.y = Math.PI / 2; b.rotation.y = -Math.PI / 2;
    OBST.push({ x: at[0], z: at[1], r: 0.85 }); return { a, b, who: 0, next: 2 + rnd() * 3, seed: rnd() * 9 };
  }).filter(Boolean);
  // ----- carolers singing in the middle of the village, where the three paths meet (Sid asked for them out of the corner) -----
  const notes = [], noteMat = mat(0xffd95a, { emissive: 0xffb62a, emissiveIntensity: 2.2 });
  const singers = [[8.5, 14.5, 0.25], [9.6, 14.9, 0.1], [10.7, 14.9, -0.1], [11.8, 14.5, -0.25]].map(([x, z, turnTo], i) => {
    const f = person(i === 1 ? 0.8 : 1); f.position.set(x, 0, z); f.rotation.y = turnTo; add(f.userData.body, box(0.3, 0.22, 0.04, 0.01), M.cream, 0, 0.78, 0.36, { rot: [-0.5, 0, 0] });
    const mouth = add(f.userData.head, ball(0.04), M.ink, 0, 0.1, 0.25, { cast: false }); OBST.push({ x, z, r: 0.45 }); return { f, mouth };
  });
  for (let i = 0; i < 6; i++) {                              // little gold notes that float up from the singers
    const sp = new THREE.Group(); add(sp, ball(0.075), noteMat, 0, 0, 0, { scale: [1.25, 0.9, 0.6], rot: [0, 0, 0.4], cast: false }); add(sp, box(0.025, 0.3, 0.025, 0.005), noteMat, 0.07, 0.15, 0, { cast: false }); add(sp, box(0.13, 0.05, 0.025, 0.005), noteMat, 0.13, 0.28, 0, { rot: [0, 0, -0.5], cast: false });
    sp.visible = false; sp.userData.live = true; scene.add(sp); notes.push({ sp, life: 0 }); }
  // ----- children: three playing tag, two throwing snowballs -----
  const ring = [[-12.5, 20.6], [-21.5, 20.2], [19.5, 18.2], [34, 22.5], [4.5, 19.8]].map(([x, z]) => freeNear(x, z, (px, pz) => [0, 1, 2, 3, 4, 5, 6, 7].every(k => !blocked(px + Math.cos(k * 0.785) * 2.1, pz + Math.sin(k * 0.785) * 2.1)))).find(Boolean);
  const tag = ring ? { c: ring, kids: [0, 1, 2].map(() => person(0.6)), a: 0, dir: 1, flip: 6 } : null;
  const lane = [[15.6, 10.9], [5.4, 19.6], [22.4, 18.4], [-6.5, 21]].map(([x, z]) => freeNear(x, z, (px, pz) => [-1.7, -0.85, 0, 0.85, 1.7].every(d => !blocked(px + d, pz)))).find(Boolean);
  const toss = lane ? { kids: [person(0.62), person(0.62)], ball: add(scene, ball(0.09), M.white, 0, 0, 0), t: 0, from: 0 } : null;
  if (toss) { toss.kids[0].position.set(lane[0] - 1.7, 0, lane[1]); toss.kids[1].position.set(lane[0] + 1.7, 0, lane[1]); toss.kids[0].rotation.y = Math.PI / 2; toss.kids[1].rotation.y = -Math.PI / 2; toss.ball.userData.live = true; toss.kids.forEach(k => OBST.push({ x: k.position.x, z: k.position.z, r: 0.35 })); }

  // ----- what each villager does while nobody is talking to them -----
  const WORK = { experimentation: 'hammer', resourcefulness: 'hammer', persistence: 'hammer', opportunity: 'look', risk: 'look', ambiguity: 'look', future: 'look', synthesis: 'write', strategic: 'write', inquisitiveness: 'write', implications: 'write',
    systems: 'sweep', customer: 'sweep', social: 'sweep', value: 'sweep', creativity: 'paint', contrarian: 'speak', impact: 'pull' };
  function work(pl, i, t, dt, inside) {
    const f = pl.who, u = f.userData, d = far(f), k = inside ? 0 : Math.max(0, Math.min(1, (d - 4.5) / 2)), a0 = u.arms[0].rotation, a1 = u.arms[1].rotation;
    a0.set(0, 0, 0); a1.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.body.rotation.set(0, 0, 0); if (!k) return;
    if (d > 7.5) turn(f, 0.25 * Math.sin(i * 2.1), dt, 2);
    const kind = WORK[pl.id], s = t + i * 1.7;
    if (kind === 'hammer') { a1.x = (-2.0 + Math.abs(Math.sin(s * 4.2)) * 1.4) * k; a0.x = -0.5 * k; u.body.rotation.x = 0.14 * k; }
    else if (kind === 'look') { a1.x = -2.35 * k; a1.z = -0.55 * k; u.head.rotation.y = Math.sin(s * 0.55) * 0.95 * k; }
    else if (kind === 'write') { a0.x = -1.05 * k; a1.x = (-1.05 + Math.sin(s * 7) * 0.12) * k; a1.z = Math.sin(s * 3) * 0.12 * k; u.head.rotation.x = 0.32 * k; }
    else if (kind === 'sweep') { const sw = Math.sin(s * 2.3); a0.x = (-0.75 + sw * 0.2) * k; a1.x = (-0.75 - sw * 0.2) * k; a0.z = 0.25 * k; a1.z = -0.25 * k; u.body.rotation.y = sw * 0.38 * k; }
    else if (kind === 'paint') { a1.x = (-1.55 + Math.sin(s * 3.1) * 0.4) * k; a1.z = Math.sin(s * 1.7) * 0.3 * k; u.head.rotation.z = Math.sin(s * 0.8) * 0.12 * k; }
    else if (kind === 'speak') { a1.x = (-1.2 + Math.sin(s * 5) * 0.3) * k; a0.x = (-0.5 + Math.sin(s * 3.3) * 0.4) * k; u.head.rotation.y = Math.sin(s * 0.9) * 0.4 * k; }
    else if (kind === 'pull') { const p = Math.sin(s * 2.2); a0.x = a1.x = (-2.5 + p * 0.55) * k; u.body.rotation.x = p * 0.08 * k; }
  }

  function update(dt, t, look, inside) {
    const seen = (f) => f.visible && (f.position.x - look.x) ** 2 + (f.position.z - look.z) ** 2 < 1300;
    places.forEach((pl, i) => { if (seen(pl.who)) work(pl, i, t, dt, inside && far(pl.who) < 6); });
    for (const w of walkers) {
      const f = w.f; if (!seen(f)) continue; const d = far(f);
      if (d < 1.7 && !inside) { still(f); turn(f, toHero(f), dt); f.userData.arms[1].rotation.z = 2.5 + Math.sin(t * 10) * 0.3; continue; }      // stops and waves as you pass
      if (w.pause > 0) { w.pause -= dt; still(f); f.userData.head.rotation.y = Math.sin(t * 0.9 + w.ph) * 0.7; continue; }
      w.s += w.dir * w.speed * dt; if (w.s < 1.6 || w.s > w.len - 1.6) { w.dir = w.s < 1.6 ? 1 : -1; w.s = Math.max(1.6, Math.min(w.len - 1.6, w.s)); w.pause = 2 + Math.random() * 4; } else if (Math.random() < dt * 0.04) w.pause = 1.5 + Math.random() * 3;
      const p = w.curve.getPointAt(w.s / w.len), tg = w.curve.getTangentAt(w.s / w.len); f.position.set(p.x, 0, p.z); turn(f, Math.atan2(tg.x * w.dir, tg.z * w.dir), dt, 5); w.ph += dt * w.speed * 7.5; still(f); stride(f, w.ph, 0.75);
    }
    for (const pr of pairs) {
      if (!seen(pr.a)) continue; if ((pr.next -= dt) <= 0) { pr.who = 1 - pr.who; pr.next = 1.8 + Math.random() * 3; }
      const near = far(pr.a) < 2.4 && !inside;
      [pr.a, pr.b].forEach((f, i) => { still(f); const u = f.userData, s = t + pr.seed + i;
        if (near) { turn(f, toHero(f), dt); if (i === 0) u.arms[1].rotation.z = 2.5 + Math.sin(t * 10) * 0.3; return; }
        turn(f, i ? -Math.PI / 2 : Math.PI / 2, dt, 3);
        if (i === pr.who) { u.arms[1].rotation.x = -1.0 + Math.sin(s * 5.5) * 0.3; u.arms[1].rotation.z = -0.25; u.arms[0].rotation.x = -0.3 + Math.sin(s * 3.1) * 0.25; u.head.rotation.x = Math.sin(s * 6) * 0.07; }
        else { u.head.rotation.x = 0.06 + Math.sin(s * 2.4) * 0.09; u.head.rotation.z = Math.sin(s * 0.7) * 0.08; } });
    }
    if (seen(singers[0].f)) {
      singers.forEach((sg, i) => { const u = sg.f.userData; still(sg.f); u.arms[0].rotation.x = u.arms[1].rotation.x = -1.15; u.arms[0].rotation.z = 0.35; u.arms[1].rotation.z = -0.35; u.body.rotation.z = Math.sin(t * 1.5 + i * 0.6) * 0.07; u.head.rotation.x = -0.18 + Math.sin(t * 3 + i) * 0.06; sg.mouth.scale.set(1, 0.6 + Math.abs(Math.sin(t * 3.3 + i * 1.3)) * 1.3, 0.5); });
      for (const n of notes) { if (n.life <= 0 && Math.random() < dt * 0.9) { const sg = singers[Math.floor(Math.random() * 4)].f; n.sp.position.set(sg.position.x + (Math.random() - 0.5) * 0.4, 1.9, sg.position.z + 0.1); n.life = 2.4; n.drift = (Math.random() - 0.5) * 0.5; n.sp.visible = true; }
        if (n.life > 0) { n.life -= dt; n.sp.position.y += dt * 0.55; n.sp.position.x += n.drift * dt; n.sp.scale.setScalar(Math.min(1, n.life / 0.6, (2.4 - n.life) / 0.3)); n.sp.rotation.z = Math.sin(n.life * 3) * 0.25; if (n.life <= 0) n.sp.visible = false; } }
    }
    if (tag && seen(tag.kids[0])) {
      if ((tag.flip -= dt) <= 0) { tag.dir *= -1; tag.flip = 5 + Math.random() * 6; }
      tag.a += tag.dir * dt * 1.25;
      tag.kids.forEach((f, i) => { const a = tag.a + i * 2.094 + Math.sin(t * 0.7 + i * 2) * 0.35, r = 2.0 + Math.sin(t * 1.1 + i) * 0.25; f.position.set(tag.c[0] + Math.cos(a) * r, 0, tag.c[1] + Math.sin(a) * r);
        turn(f, Math.atan2(-Math.sin(a) * tag.dir, Math.cos(a) * tag.dir), dt, 9); still(f); stride(f, t * 11 + i * 2, 1); if (i === 0) f.userData.arms[0].rotation.x = f.userData.arms[1].rotation.x = -1.4; });
    }
    if (toss && seen(toss.kids[0])) {
      toss.t += dt / 2.5; if (toss.t >= 1) { toss.t = 0; toss.from = 1 - toss.from; }
      const A = toss.kids[toss.from], Bk = toss.kids[1 - toss.from], u = toss.t; still(A); still(Bk);
      if (u < 0.3) { A.userData.arms[1].rotation.x = -3.0 * (u / 0.3); toss.ball.position.set(A.position.x, 0.75, A.position.z); toss.ball.visible = true; }
      else if (u < 0.8) { const v = (u - 0.3) / 0.5; A.userData.arms[1].rotation.x = -3.0 + 2.2 * Math.min(1, v * 3); toss.ball.position.set(A.position.x + (Bk.position.x - A.position.x) * v, 0.75 + Math.sin(v * Math.PI) * 0.9 - v * 0.25, A.position.z); if (v > 0.6) { Bk.userData.body.position.y = -0.1 * (v - 0.6) / 0.4; Bk.userData.body.rotation.x = 0.5 * (v - 0.6) / 0.4; } }
      else { toss.ball.visible = false; const v = (u - 0.8) / 0.2; Bk.userData.body.position.y = -0.1 * (1 - v); Bk.userData.body.rotation.x = 0.5 * (1 - v); Bk.userData.arms[0].rotation.z = -2.6 * Math.sin(v * Math.PI); Bk.userData.arms[1].rotation.z = 2.6 * Math.sin(v * Math.PI); }
    }
  }
  return { update, all, count: { walkers: walkers.length, pairs: pairs.length, singers: singers.length, tag: !!tag, toss: !!toss } };
}
