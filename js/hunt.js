// The hunt for Santa, kept free of any drawing code so it can be tested by itself (tools/test_hunt.mjs).
// Santa's hiding place is not fixed at the start. It is narrowed as clues are handed out, and it is never a building
// the player has already visited, so every clue stays true. Four clues, so he cannot be found before the fourth stop:
//   1 the district (roof color)   2 one landmark in that district where he is NOT   3 the landmark he IS near   4 the building itself
export const newHunt = () => ({ v: 2, visits: [], district: null, not: null, pair: null, santa: null, found: false, clues: 0 });
const pick = (list, rnd) => list[Math.min(list.length - 1, Math.floor(rnd() * list.length))];

// The player walks into a building (or starts a visit there). True when Santa is found.
export function enter(h, id, sites) {
  if (h.found) return false;
  if (h.santa) { if (h.santa !== id) return false; h.found = true; return true; }
  if (h.clues >= 3 && sites[id].pair === h.pair && !h.visits.includes(id)) { h.santa = id; h.found = true; return true; }
  return false;
}
// A visit is finished. Returns the next clue: { kind: 'district' | 'notpair' | 'pair' | 'place', value }, or null when there is nothing new to say.
export function finish(h, id, sites, rnd = Math.random) {
  if (h.found || h.visits.includes(id)) return null;
  if (enter(h, id, sites)) return { kind: 'found', value: id };
  h.visits.push(id);
  const ids = Object.keys(sites), left = (p) => ids.filter(k => sites[k].pair === p && !h.visits.includes(k)), pairsIn = (d) => [...new Set(ids.filter(k => sites[k].district === d).map(k => sites[k].pair))];
  if (h.clues === 0) { h.district = pick([...new Set(ids.map(k => sites[k].district))], rnd); h.clues = 1; return { kind: 'district', value: h.district }; }
  if (h.clues === 1) {                                      // rule out the landmark that has been walked past the most, so the ones left stay open
    const ps = pairsIn(h.district), few = Math.min(...ps.map(p => left(p).length)); h.not = pick(ps.filter(p => left(p).length === few), rnd); h.clues = 2; return { kind: 'notpair', value: h.not };
  }
  if (h.clues === 2) {
    const ps = pairsIn(h.district).filter(p => p !== h.not && left(p).length), most = Math.max(...ps.map(p => left(p).length)); h.pair = pick(ps.filter(p => left(p).length === most), rnd);
    if (left(h.pair).length === 1) h.santa = left(h.pair)[0];   // only one building by that landmark is unvisited, so that is where he is
    h.clues = 3; return { kind: 'pair', value: h.pair };
  }
  if (h.clues === 3) { if (!h.santa) h.santa = pick(left(h.pair), rnd); h.clues = 4; return { kind: 'place', value: h.santa }; }
  return null;
}
