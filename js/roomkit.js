// Pieces every room shares: the open-front shell (floor, three walls, snow on top, a low sill with a gap for the door)
// and small brass name plates. Rooms are built in the building's own coordinates: x right, y up, z toward the camera.
export function makeShell(ctx, o) {
  const { THREE, add, box, mat, M, C } = ctx;
  const { X0, X1, Z0, Z1, H } = o, CX = (X0 + X1) / 2, WID = X1 - X0, DEP = Z1 - Z0;
  const g = new THREE.Group(), wall = mat(o.wall ?? 0xf2e7d3), beam = mat(C.woodDark), fa = mat(o.floorA ?? 0xb07d48), fb = mat(o.floorB ?? 0xa5713e);
  let seed = o.seed ?? 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  if (o.flags) {                                                          // stone flags instead of planks
    const n = Math.round(WID / 0.65), m = Math.round(DEP / 0.6);
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) add(g, box(WID / n - 0.03, 0.1, DEP / m - 0.03, 0.02), (i + j) % 2 ? fa : fb, X0 + WID / n * (i + 0.5), 0, Z0 + DEP / m * (j + 0.5), { cast: false });
  } else { const n = Math.round(WID / 0.58); for (let i = 0; i < n; i++) { const w = WID / n; add(g, box(w - 0.02, 0.1, DEP, 0.01), i % 2 ? fa : fb, X0 + w * (i + 0.5), 0, 0, { cast: false }); } }
  add(g, box(WID + 0.5, 0.16, DEP + 0.5, 0.04), M.stoneDark, CX, -0.07, -0.02, { cast: false });
  add(g, box(WID + 0.3, H, 0.15, 0.03), wall, CX, H / 2, Z0 - 0.075);
  for (const x of [X0 - 0.075, X1 + 0.075]) add(g, box(0.15, H, DEP + 0.15, 0.03), wall, x, H / 2, -0.075);
  add(g, box(WID + 0.42, 0.14, 0.34, 0.06), M.white, CX, H + 0.05, Z0 - 0.075, { cast: false });
  for (const x of [X0 - 0.075, X1 + 0.075]) add(g, box(0.34, 0.14, DEP + 0.3, 0.06), M.white, x, H + 0.05, -0.05, { cast: false });
  for (const x of o.posts ?? [X0 + 0.07, X1 - 0.07]) add(g, box(0.14, H, 0.07, 0.02), beam, x, H / 2, Z0 + 0.035, { cast: false });
  add(g, box(WID, 0.14, 0.08, 0.02), beam, CX, H - 0.2, Z0 + 0.04, { cast: false });
  for (const x of [X0 + 0.035, X1 - 0.035]) { add(g, box(0.07, 0.14, DEP, 0.02), beam, x, H - 0.2, 0, { cast: false }); add(g, box(0.07, H, 0.14, 0.02), beam, x, H / 2, Z1 - 0.07, { cast: false }); }
  for (let x = X0; x < X1 - 0.01; x += 0.4) {
    if (Math.abs(x + 0.2) < 0.65) continue;
    add(g, box(0.38, 0.2 + rnd() * 0.06, 0.26, 0.06), rnd() < 0.5 ? M.stone : M.stoneDark, x + 0.2, 0.12, Z1 + 0.06);
  }
  add(g, box(1.1, 0.03, 0.5, 0.01), mat(0x6f87b3), 0, 0.065, Z1 - 0.2, { cast: false });
  return { g, rnd, beam, wall, CX, WID, DEP };
}

export function plaque(ctx, parent, text, x, y, z, w = 0.7) {
  const { THREE } = ctx, c = document.createElement('canvas'); c.width = 512; c.height = 132; const k = c.getContext('2d');
  k.fillStyle = '#c9973a'; k.fillRect(0, 0, 512, 132); k.strokeStyle = '#7a5127'; k.lineWidth = 8; k.strokeRect(8, 8, 496, 116);
  k.fillStyle = '#2a2014'; let px = 78; k.font = `700 ${px}px Georgia, serif`; while (k.measureText(text).width > 460) { px -= 4; k.font = `700 ${px}px Georgia, serif`; }
  k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(text, 256, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.257), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, envMapIntensity: 0.3 })); m.position.set(x, y, z); parent.add(m); return m;
}

// A water wheel that faces the camera: two rims, spokes and paddles. Turn it with wheel.rotation.z.
export function waterWheel(ctx, R = 1.4, wide = 0.5) {
  const { THREE, add, box, cyl, mat, M, C } = ctx, w = new THREE.Group(), wood = mat(C.wood), dark = mat(C.woodDark);
  for (const s of [-1, 1]) {
    add(w, new THREE.TorusGeometry(R, 0.07, 8, 40), wood, 0, 0, s * wide / 2);
    add(w, new THREE.TorusGeometry(R * 0.55, 0.045, 8, 32), dark, 0, 0, s * wide / 2);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; add(w, box(R * 0.98, 0.09, 0.06, 0.02), wood, Math.cos(a) * R * 0.5, Math.sin(a) * R * 0.5, s * wide / 2, { rot: [0, 0, a] }); }
  }
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; add(w, box(0.34, 0.05, wide + 0.06, 0.015), dark, Math.cos(a) * (R - 0.1), Math.sin(a) * (R - 0.1), 0, { rot: [0, 0, a + 0.35] }); }
  add(w, cyl(0.16, 0.16, wide + 0.3, 14), dark, 0, 0, 0, { rot: [Math.PI / 2, 0, 0] }); add(w, cyl(0.08, 0.08, wide + 0.6, 10), M.ink, 0, 0, 0, { rot: [Math.PI / 2, 0, 0] });
  const snow = new THREE.Group(); w.add(snow); w.userData.snow = snow;                                    // snow caught on the top while the wheel stands still
  for (let i = 0; i < 5; i++) { const a = 0.5 + i * 0.5; add(snow, new THREE.SphereGeometry(0.16, 10, 8), M.white, Math.cos(a) * (R + 0.06), Math.sin(a) * (R + 0.06), 0, { scale: [1.6, 0.5, 1.8], rot: [0, 0, a - Math.PI / 2], cast: false }); }
  return w;
}
