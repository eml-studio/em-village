// The land between the buildings: roads, the river with its two bridges, the frozen pond, and the landmark each pair of
// neighbors shares (the park, the orchard, the quarry, the market stalls, the pine wood). Everything here stands still.
import { POND, RIVER, BRIDGES, ROADS, riverDist, onBridge, openGround, inPond } from './village.js?v=8';

export function buildLandscape(c) {
  const { THREE, scene, add, box, cyl, ball, mat, M, C, tree, spruce, lamp, OBST, STILL, BLOCKS, spot } = c;
  const V = (x, z) => new THREE.Vector3(x, 0, z), lamps = [];
  let seed = 4321; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const group = (x, z, turn = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = turn; scene.add(g); STILL.push(g); return g; };
  const inBlock = (x, z, m) => BLOCKS.some(b => x > b.x0 - m && x < b.x1 + m && z > b.z0 - m && z < b.z1 + m);

  // ----- roads: the same trodden-snow paths as the first corner, with a lamp every so often -----
  const stoneGeo = new THREE.SphereGeometry(0.13, 9, 6), disc = new THREE.CircleGeometry(0.62, 20);
  ROADS.forEach((pts, ri) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1]))), len = curve.getLength(), n = Math.ceil(len / 0.22);
    for (let i = 0; i <= n; i++) {
      const p = curve.getPoint(i / n), t = curve.getTangent(i / n);
      add(scene, disc, M.path, p.x, 0.012, p.z, { rot: [-Math.PI / 2, 0, 0], cast: false });
      if (i % 3 === 0 && riverDist(p.x, p.z) > 2.2) for (const s of [-1, 1]) add(scene, stoneGeo, M.stone, p.x - t.z * 0.7 * s, 0.02, p.z + t.x * 0.7 * s, { scale: [1.2, 0.5, 0.9] });
    }
    for (let d = 4, k = 0; d < len - 2; d += 8.5, k++) {
      const p = curve.getPointAt(d / len), t = curve.getTangentAt(d / len), s = (k + ri) % 2 ? 1 : -1, x = p.x - t.z * 1.05 * s, z = p.z + t.x * 1.05 * s;
      if (riverDist(x, z) < 2.4 || inBlock(x, z, 0.5) || lamps.some(l => Math.hypot(l.position.x - x, l.position.z - z) < 4)) continue;
      lamps.push(lamp(x, z));
    }
  });

  // ----- the river: pale ice along the banks, dark open water down the middle -----
  const rc = new THREE.CatmullRomCurve3(RIVER.map(p => V(p[0], p[1]))), RN = Math.ceil(rc.getLength() / 0.5);
  const ribbon = (half, y, material) => {
    const pos = [], idx = [];
    for (let i = 0; i <= RN; i++) { const p = rc.getPoint(i / RN), t = rc.getTangent(i / RN), w = half * (1 + 0.12 * Math.sin(i * 0.7)); pos.push(p.x - t.z * w, y, p.z + t.x * w, p.x + t.z * w, y, p.z - t.x * w); if (i < RN) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, material); m.receiveShadow = true; m.userData.keep = true; scene.add(m); return m;
  };
  const ice = mat(0xb4d0ee, { roughness: 0.14, envMapIntensity: 1.3 }), water = mat(0x3f6fae, { roughness: 0.06, envMapIntensity: 1.6 });
  ribbon(1.35, 0.016, ice); ribbon(0.68, 0.024, water);
  for (let i = 0; i <= RN; i += 2) {
    const p = rc.getPoint(i / RN), t = rc.getTangent(i / RN);
    for (const s of [-1, 1]) {
      const x = p.x - t.z * 1.5 * s + (rnd() - 0.5) * 0.3, z = p.z + t.x * 1.5 * s + (rnd() - 0.5) * 0.3; if (onBridge(x, z) || inPond(x, z)) continue;
      if (rnd() < 0.7) add(scene, ball(0.34 + rnd() * 0.22), M.white, x, -0.08, z, { scale: [1.5, 0.5, 1.1], cast: false });
      else add(scene, new THREE.DodecahedronGeometry(0.2 + rnd() * 0.14, 1), M.rock, x, 0.05, z, { scale: [1.1, 0.6, 0.9], rot: [rnd(), rnd() * 3, rnd()] });
    }
  }
  // ----- the frozen pond the river starts from -----
  const pond = add(scene, new THREE.CircleGeometry(1, 48), ice, POND.x, 0.018, POND.z, { rot: [-Math.PI / 2, 0, 0], scale: [POND.rx, POND.rz, 1], cast: false }); pond.userData.keep = true;
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, x = POND.x + Math.cos(a) * (POND.rx + 0.15), z = POND.z + Math.sin(a) * (POND.rz + 0.15); if (riverDist(x, z) < 1.3) continue; add(scene, ball(0.3 + rnd() * 0.2), M.white, x, -0.08, z, { scale: [1.5, 0.5, 1.2], cast: false }); }
  { const g = group(POND.x + 2.2, POND.z - 1.9, 0.5);                                                 // a small jetty, and a pair of skates left on it
    for (let i = 0; i < 6; i++) add(g, box(0.3, 0.06, 1.1, 0.02), i % 2 ? M.wood : M.woodDark, -0.75 + i * 0.3, 0.16, 0);
    for (const [x, z] of [[-0.8, -0.45], [0.8, -0.45], [-0.8, 0.45], [0.8, 0.45]]) add(g, cyl(0.06, 0.07, 0.4, 8), M.woodDark, x, 0.12, z);
    for (const k of [0, 1]) { add(g, box(0.1, 0.1, 0.26, 0.03), M.red, 0.3 + k * 0.18, 0.25, 0.1 + k * 0.08, { rot: [0, 0.4, 0] }); add(g, box(0.02, 0.05, 0.3, 0.005), M.goldShiny, 0.3 + k * 0.18, 0.2, 0.1 + k * 0.08, { rot: [0, 0.4, 0] }); } }

  // ----- two stone bridges -----
  for (const [bx, bz] of BRIDGES) {
    const g = group(bx, bz);
    add(g, box(4.6, 0.16, 2.0, 0.04), M.stone, 0, 0.07, 0); add(g, box(4.4, 0.02, 1.5, 0.005), M.path, 0, 0.158, 0, { cast: false });
    for (const s of [-1, 1]) {
      for (let i = 0; i < 9; i++) { const u = (i - 4) / 4, y = 0.36 + 0.2 * (1 - u * u); add(g, box(0.52, 0.42, 0.3, 0.07), i % 2 ? M.stone : M.stoneDark, u * 2.05, y, s * 0.95, { rot: [0, 0, -u * 0.18] }); add(g, ball(0.16), M.white, u * 2.05, y + 0.22, s * 0.95, { scale: [1.7, 0.4, 1.1], cast: false }); }
      for (const e of [-1, 1]) {
        add(g, box(0.34, 0.9, 0.34, 0.05), M.stoneDark, e * 2.3, 0.45, s * 0.95); const glass = M.glow.clone(); add(g, box(0.2, 0.22, 0.2, 0.03), glass, e * 2.3, 1.03, s * 0.95, { cast: false });
        add(g, new THREE.ConeGeometry(0.2, 0.14, 4), M.ink, e * 2.3, 1.21, s * 0.95, { rot: [0, Math.PI / 4, 0] });
      }
    }
    spot(g, 0, 1.1, 0, 0xffb84d, 7, 4.5);
  }

  // ----- the park between the library and the studio: a frozen fountain, benches and low hedges -----
  { const px = -18.9, pz = 14.4, g = group(px, pz);
    add(g, cyl(1.25, 1.35, 0.42, 26), M.stone, 0, 0.21, 0); add(g, cyl(1.08, 1.08, 0.06, 26), ice, 0, 0.43, 0, { cast: false }); add(g, cyl(0.2, 0.28, 1.1, 14), M.stoneDark, 0, 0.75, 0);
    add(g, cyl(0.6, 0.3, 0.16, 20), M.stone, 0, 1.3, 0); add(g, ball(0.3), M.white, 0, 1.42, 0, { scale: [1.7, 0.5, 1.7], cast: false });
    for (let i = 0; i < 9; i++) { const a = i * 0.7; add(g, new THREE.ConeGeometry(0.035, 0.42, 6), M.glassy, Math.cos(a) * 0.55, 1.05, Math.sin(a) * 0.55, { rot: [Math.PI, 0, 0], cast: false }); }
    OBST.push({ x: px, z: pz, r: 1.6 });
    for (const [bx, bz, turn] of [[0, 2.6, 0], [0, -2.7, Math.PI], [2.8, 0, -Math.PI / 2], [-2.8, 0, Math.PI / 2]]) {
      const b = new THREE.Group(); b.position.set(bx, 0, bz); b.rotation.y = turn + Math.PI; g.add(b);
      add(b, box(1.3, 0.07, 0.42, 0.02), M.wood, 0, 0.45, 0); add(b, box(1.3, 0.4, 0.07, 0.02), M.wood, 0, 0.72, 0.2, { rot: [0.15, 0, 0] }); for (const s of [-1, 1]) add(b, box(0.08, 0.45, 0.4, 0.02), M.ink, s * 0.55, 0.22, 0);
      add(b, ball(0.12), M.white, 0, 0.95, 0.24, { scale: [5, 0.4, 0.6], cast: false }); OBST.push({ x: px + bx, z: pz + bz, r: 0.7 });
    }
    for (const [hx, hz, w, d] of [[-2.2, -2.9, 2.0, 0.5], [2.2, -2.9, 2.0, 0.5], [-3.3, 1.9, 0.5, 1.8], [3.3, 1.9, 0.5, 1.8]]) { add(g, box(w, 0.5, d, 0.12), M.green, hx, 0.25, hz); add(g, box(w * 0.94, 0.14, d * 0.9, 0.06), M.white, hx, 0.54, hz, { cast: false }); OBST.push({ x: px + hx, z: pz + hz, r: 0.9 }); }
    lamps.push(lamp(px - 2.3, pz - 2.2), lamp(px + 2.3, pz - 2.2)); }

  // ----- the apple orchard between the map room and the watch post -----
  { const ox = 46.9, oz = 11.4; let k = 3;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) tree(ox - 1.9 + i * 1.9, oz - 1.9 + j * 1.9, 0.62, k++, true);
    const g = group(ox, oz);
    for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const x = -3.15 + i * 0.9; add(g, box(0.1, 0.6, 0.1, 0.03), M.wood, x, 0.3, s * 3.1); if (i < 7) add(g, box(0.9, 0.07, 0.06, 0.02), M.wood, x + 0.45, 0.42, s * 3.1); }
    add(g, cyl(0.26, 0.2, 0.26, 12), M.wood, 3.6, 0.13, 2.0); for (let i = 0; i < 7; i++) add(g, ball(0.08), M.red, 3.6 + (rnd() - 0.5) * 0.3, 0.3, 2.0 + (rnd() - 0.5) * 0.3, { cast: false });
    for (const s of [-1, 1]) add(g, box(0.05, 1.7, 0.05, 0.01), M.woodDark, -3.7 + s * 0.2, 0.82, 1.2, { rot: [0.22, 0, 0] }); for (let i = 0; i < 5; i++) add(g, box(0.4, 0.04, 0.04, 0.01), M.wood, -3.7, 0.25 + i * 0.32, 1.37 - i * 0.07); }

  // ----- the stone quarry between the forge and the stoneworks -----
  { const qx = 3.6, qz = 32.6, g = group(qx, qz);
    [[0, 0.5, -1.1, 4.4, 1.0, 1.3], [-0.6, 1.4, -1.5, 2.8, 0.85, 0.9], [1.5, 0.35, 0.1, 1.5, 0.7, 1.0], [-1.6, 0.3, 0.0, 1.3, 0.6, 1.1], [0.4, 2.05, -1.7, 1.3, 0.5, 0.6]].forEach(([x, y, z, w, h, d], i) => { add(g, box(w, h, d, 0.06), i % 2 ? M.stone : M.stoneDark, x, y, z, { rot: [0, (i - 2) * 0.05, 0] }); add(g, box(w * 0.92, 0.12, d * 0.9, 0.05), M.white, x, y + h / 2 + 0.04, z, { rot: [0, (i - 2) * 0.05, 0], cast: false }); });
    for (let i = 0; i < 7; i++) add(g, new THREE.DodecahedronGeometry(0.22 + rnd() * 0.2, 1), M.rock, -2.4 + rnd() * 4.8, 0.1, 0.9 + rnd() * 1.1, { scale: [1.1, 0.7, 0.9], rot: [rnd(), rnd() * 3, rnd()] });
    add(g, box(0.9, 0.3, 0.55, 0.03), M.wood, 2.5, 0.42, 1.3); for (const s of [-1, 1]) add(g, cyl(0.24, 0.24, 0.06, 14), M.woodDark, 2.5, 0.24, 1.3 + s * 0.32, { rot: [Math.PI / 2, 0, 0] }); add(g, box(0.5, 0.3, 0.36, 0.04), M.stone, 2.5, 0.7, 1.3);
    OBST.push({ x: qx, z: qz - 1.0, r: 2.3 }, { x: qx - 1.6, z: qz, r: 1.0 }, { x: qx + 1.6, z: qz, r: 1.0 }, { x: qx + 2.5, z: qz + 1.3, r: 0.7 }); }

  // ----- the market stalls and the well, between the market and the inn -----
  { const stall = (x, z, cloth, turn) => { const g = group(x, z, turn);
      add(g, box(1.7, 0.08, 0.8, 0.02), M.wood, 0, 0.8, 0); for (const [sx, sz] of [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]]) add(g, box(0.08, 1.9, 0.08, 0.02), M.woodDark, sx, 0.95, sz);
      for (let i = 0; i < 8; i++) add(g, box(0.235, 0.04, 1.2, 0.01), i % 2 ? M.cream : cloth, -0.82 + i * 0.235, 1.95, 0.05, { rot: [0.22, 0, 0] });
      add(g, ball(0.2), M.white, 0, 2.06, -0.3, { scale: [4, 0.3, 1.4], cast: false });
      for (let i = 0; i < 3; i++) { add(g, box(0.4, 0.14, 0.4, 0.02), M.woodDark, -0.55 + i * 0.55, 0.91, 0); for (let q = 0; q < 6; q++) add(g, ball(0.07), [M.red, M.goldShiny, M.green][i], -0.55 + i * 0.55 + (rnd() - 0.5) * 0.24, 1.02, (rnd() - 0.5) * 0.24, { cast: false }); }
      OBST.push({ x, z, r: 1.1 }); };
    stall(9.4, 35.4, M.red, 0.25); stall(12.0, 36.4, M.green, -0.2);
    const g = group(10.3, 38.7); add(g, cyl(0.62, 0.68, 0.7, 18), M.stone, 0, 0.35, 0); add(g, cyl(0.5, 0.5, 0.04, 18), M.ink, 0, 0.69, 0, { cast: false });
    for (const s of [-1, 1]) add(g, box(0.1, 1.5, 0.1, 0.02), M.woodDark, s * 0.6, 1.05, 0); add(g, box(1.6, 0.08, 0.9, 0.02), M.roof, 0, 1.9, 0.22, { rot: [0.5, 0, 0] }); add(g, box(1.6, 0.08, 0.9, 0.02), M.roof, 0, 1.9, -0.22, { rot: [-0.5, 0, 0] });
    add(g, ball(0.2), M.white, 0, 2.12, 0, { scale: [4, 0.4, 1.6], cast: false }); add(g, cyl(0.05, 0.05, 1.2, 8), M.wood, 0, 1.5, 0, { rot: [0, 0, Math.PI / 2] }); add(g, cyl(0.13, 0.11, 0.2, 10), M.wood, 0.1, 1.05, 0);
    OBST.push({ x: 10.3, z: 38.7, r: 1.0 }); }

  // ----- the pine wood between the lookout and the observatory -----
  [[2.5, -18.5, 1.25, 4], [4.7, -20.0, 0.95, 6], [5.5, -17.3, 0.8, 1], [3.5, -16.3, 0.7, 3], [1.2, -20.8, 1.05, 8], [4.0, -22.6, 1.3, 10], [6.2, -21.6, 0.9, 4], [1.9, -23.4, 0.85, 6], [6.9, -24.0, 1.1, 1]].forEach(p => spruce(p[0], p[1], p[2], p[3], true));

  // ----- trees, snow mounds and rocks over the rest of the land -----
  const corner = (x, z) => x > -2.5 && x < 24.5 && z > 0.5 && z < 29.5;                              // the first corner keeps the trees it already has
  for (let i = 0, made = 0; i < 520 && made < 34; i++) {
    const cx = -29 + rnd() * 85, cz = -23 + rnd() * 70, n = 1 + Math.floor(rnd() * 3), bare = rnd() < 0.28; let any = false;
    for (let k = 0; k < n; k++) {
      const x = cx + (rnd() - 0.5) * 3.6, z = cz + (rnd() - 0.5) * 3.6, s = bare ? 1.0 + rnd() * 0.35 : 0.65 + rnd() * 0.65;
      if (corner(x, z) || inBlock(x, z, 2.2) || x < -30 || x > 57 || z < -24 || z > 48) continue;
      if ((bare ? tree(x, z, s, 2 + Math.floor(rnd() * 9)) : spruce(x, z, s, 1 + Math.floor(rnd() * 18))) !== null) any = true;
    }
    if (any) made++;
  }
  for (let i = 0; i < 300; i++) {
    const x = -30 + rnd() * 88, z = -24 + rnd() * 73; if (corner(x, z) || inBlock(x, z, 1.2) || !openGround(x, z, 0.4)) continue;
    if (rnd() < 0.62) add(scene, ball(0.5 + rnd() * 0.7), M.white, x, -0.1, z, { scale: [1.5, 0.45, 1.1] });
    else for (let k = 0; k < 3; k++) { const rk = add(scene, new THREE.DodecahedronGeometry(0.2 + rnd() * 0.16, 1), M.rock, x + k * 0.36, 0.06, z + (k % 2) * 0.22, { scale: [1.1, 0.65, 0.9], rot: [rnd(), rnd() * 3, rnd()] }); add(scene, ball(0.17), M.white, rk.position.x, 0.2, rk.position.z, { scale: [1.2, 0.35, 1.0], cast: false }); }
  }
  // you cannot wade the river: cross at a bridge
  const inWater = (x, z) => riverDist(x, z) < 1.25 && !onBridge(x, z) && !inPond(x, z);
  return { lamps, inWater };
}
