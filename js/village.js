// The map of the whole village: where each of the 18 places stands, which neighbor it shares a landmark with,
// the roads, the river and its bridges. Positions are in game units (x east, z south).
// district decides the roof color: Curiosity red, Connections blue, Creating Value gold.
export const SITES = {
  experimentation: { district: 'Curiosity', pair: 'sleigh' },
  contrarian:      { district: 'Curiosity', pair: 'sleigh', glb: 'hall', at: [-4.5, 4.5], coat: 0x7a3f8f, hat: 0x2f2a4a },
  inquisitiveness: { district: 'Curiosity', pair: 'pond', glb: 'retreat', at: [23, -7], coat: 0x3f8f7a, hat: 0x6b4a2b },
  ambiguity:       { district: 'Curiosity', pair: 'pond', glb: 'lighthouse', at: [37, -9], coat: 0xe2b23c, hat: 0x39435a },
  opportunity:     { district: 'Curiosity', pair: 'pines', glb: 'lookout', at: [-3, -15], coat: 0x4f9a52, hat: 0x7a5127 },
  future:          { district: 'Curiosity', pair: 'pines', glb: 'observatory', at: [11, -18], coat: 0x34406e, hat: 0xd39a34 },
  systems:         { district: 'Connections', pair: 'bridge' },
  implications:    { district: 'Connections', pair: 'bridge', glb: 'bridgehouse', at: [32.5, 11.5], who: [3.0, 2.5], coat: 0x4f7fb5, hat: 0x6f4722 },
  synthesis:       { district: 'Connections', pair: 'park', glb: 'library', at: [-12, 13], coat: 0x7b5a3a, hat: 0x3f5d8f },
  creativity:      { district: 'Connections', pair: 'park', glb: 'studio', at: [-25, 11], coat: 0xd8559a, hat: 0x3f6480 },
  strategic:       { district: 'Connections', pair: 'orchard', glb: 'maproom', at: [41, 16], coat: 0x2f5b8f, hat: 0xb5391f },
  risk:            { district: 'Connections', pair: 'orchard', glb: 'watchpost', at: [52, 12.5], coat: 0x5a6478, hat: 0xc24a30 },
  resourcefulness: { district: 'Creating Value', pair: 'quarry' },
  persistence:     { district: 'Creating Value', pair: 'quarry', glb: 'stoneworks', at: [-3, 27], coat: 0x8a8f9c, hat: 0x7a5127 },
  value:           { district: 'Creating Value', pair: 'market', glb: 'market', at: [19, 36], coat: 0x3f8a4a, hat: 0xc9973a },
  customer:        { district: 'Creating Value', pair: 'market', glb: 'inn', at: [5, 40], coat: 0xb8402f, hat: 0xe8dcc0 },
  impact:          { district: 'Creating Value', pair: 'tree', glb: 'belltower', at: [37, 29], coat: 0xc98f2c, hat: 0x3f5d8f },
  social:          { district: 'Creating Value', pair: 'tree', glb: 'commons', at: [48, 34], coat: 0x3f6aa8, hat: 0xd8742a }
};
// the river runs from the frozen pond in the north down past the mill wheel and out of the village to the south
export const POND = { x: 30, z: -2.6, rx: 3.6, rz: 2.3 };
export const RIVER = [[30, -1.2], [28.8, 3], [27.9, 8], [27.6, 14.5], [27.6, 22], [27.5, 30], [27.4, 33], [26.6, 40], [27, 52]];
export const BRIDGES = [[27.6, 14.5], [27.4, 33]];
export const ROADS = [
  [[21.3, 13.3], [24.6, 14.5], [27.6, 14.5], [32.5, 14.4], [37, 17.6], [41, 19.2], [47, 17.2], [52, 15.2]],                      // east over the bridge to the map room and the watch post
  [[17, 13.6], [19, 6], [21, -1], [23, -4.4], [26.5, -6.9], [33, -6.6], [37, -6.7]],                                              // north-east to the retreat and the lighthouse
  [[4, 13.8], [0.5, 13.2], [-2.6, 11.4], [-4.5, 8.4], [-8.6, 5], [-9, -2], [-6.5, -9], [-3, -12.5], [4, -13.4], [11, -14.9], [15.5, -8], [21, -1]],   // the hall, then up into the Heights and round by the observatory
  [[-0.6, 14.2], [-6, 15.4], [-12, 15.9], [-18.5, 18.6], [-23, 16.5], [-25, 13.7]],                                               // west to the library, the park and the studio
  [[13.5, 24.3], [15.4, 31], [14, 37], [19, 39.3]], [[14, 37], [12, 41], [5, 42.8]], [[10.25, 25.6], [5, 28.6], [-3, 29.7]],       // south to the market and the inn; west to the stoneworks
  [[15.4, 31], [21, 32.6], [27.4, 33], [33, 32.2], [37, 31.7]], [[33, 32.2], [40, 36.4], [48, 37.8]], [[41, 19.2], [39.4, 25], [37, 31.7]]   // over the south bridge to the bell tower and the commons
];

// ---------- small helpers for placing things on this map ----------
const segDist = (ax, az, bx, bz, x, z) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
const polyDist = (poly, x, z) => { let d = 1e9; for (let i = 0; i < poly.length - 1; i++) d = Math.min(d, segDist(poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1], x, z)); return d; };
export const riverDist = (x, z) => polyDist(RIVER, x, z);
export const roadDist = (x, z) => Math.min(...ROADS.map(r => polyDist(r, x, z)));
export const inPond = (x, z, grow = 0) => ((x - POND.x) / (POND.rx + grow)) ** 2 + ((z - POND.z) / (POND.rz + grow)) ** 2 < 1;
export const onBridge = (x, z) => BRIDGES.some(b => Math.abs(x - b[0]) < 2.3 && Math.abs(z - b[1]) < 0.8);
// places kept open for the landmarks each pair of neighbors shares
export const OPEN = [[-18.9, 14.4, 4.2], [46.9, 11.4, 4.2], [3.6, 32.6, 3.6], [10.6, 37.2, 3.6], [40, 42.5, 5.2]];
export const openGround = (x, z, r = 0) => riverDist(x, z) > 2.3 + r && roadDist(x, z) > 1.15 + r * 0.55 && !inPond(x, z, 0.9 + r) && !OPEN.some(o => Math.hypot(x - o[0], z - o[1]) < o[2] + r * 0.5);
// the three paths of the first corner (laid in 3d-test.html), listed here too so the map and the walkers know them
export const OLD_ROADS = [[[-0.67, 14.2], [4, 13.8], [7, 11], [8.7, 8.3], [9.1, 7.4]], [[7, 11], [10.7, 12], [15, 13.2], [18.3, 13.6], [20.5, 13.3], [21.3, 13.25]], [[15, 13.2], [14.8, 16.7], [14, 20], [13.6, 22.2], [13.5, 24.3], [12.3, 25.75], [10.25, 25.5]]];
// ---------- sights to find around the village. Each is named for what it is, not for a field of study (Sid's call). ----------
export const FIELDS = [
  { id: 'aerospace', name: 'Air taxi', line: 'an electric air taxi on its landing strip', at: [-17, -8], r: 1.6 },
  { id: 'mechanical', name: 'Roadster', line: 'a little roadster you can drive', at: [22.5, 16.8], r: 1.2 },
  { id: 'civil', name: 'Truss bridge', line: 'a timber truss bridge and a surveyor’s tripod', at: [27.6, 24], r: 0 },
  { id: 'electrical', name: 'Wind generator', line: 'a wind generator feeding the village lamps', at: [35, 2.5], r: 1.2 },
  { id: 'chemical', name: 'Candle works', line: 'the candle works, with its vats and pipes', at: [-22, 24], r: 1.6 },
  { id: 'environmental', name: 'Greenhouse', line: 'a greenhouse growing food through the winter', at: [21, 26], r: 1.5 },
  { id: 'biomedical', name: 'Clinic tent', line: 'the clinic tent and its herb garden', at: [45.5, 25.5], r: 1.5 },
  { id: 'computer', name: 'Signal tower', line: 'a signal tower that sends messages with its arms', at: [54, 24], r: 1.0 },
  { id: 'marine', name: 'Ice-fishing hut', line: 'an ice-fishing hut out on the frozen pond', at: [30.3, -2.6], r: 0.9 },
  { id: 'materials', name: 'Glass kiln', line: 'a glassmaker’s kiln', at: [-9, 36], r: 1.4 },
  { id: 'arts', name: 'Ice sculptures', line: 'three ice sculptures', at: [-17, 3], r: 1.5 },
  { id: 'teaching', name: 'Outdoor classroom', line: 'an outdoor classroom with a blackboard', at: [-22, 31], r: 1.5 },
  { id: 'farming', name: 'Barn', line: 'a red barn, sheep and beehives', at: [54.5, 43], r: 2.0 },
  { id: 'food', name: 'Bakery', line: 'the bakery, where the hot chocolate is on the house', at: [31.5, 41.5], r: 1.45 },
  { id: 'news', name: 'Notice board', line: 'the village notice board', at: [16.4, 15.0], r: 0.8 },
  { id: 'theater', name: 'Puppet stage', line: 'a puppet stage', at: [-14, 9.3], r: 1.2 }
];
FIELDS.forEach(f => { if (f.r) OPEN.push([f.at[0], f.at[1], f.r + 1.6]); });
OPEN.push([-17, -8, 6]);                                    // the airstrip needs room
export const TOUR = [[-17, -8], [-9, -14], [4, -20], [24, -12], [40, -9], [52, 8], [50, 30], [38, 42], [18, 42], [0, 36], [-14, 26], [-26, 12], [-24, -2]];   // the biplane's loop over the village
