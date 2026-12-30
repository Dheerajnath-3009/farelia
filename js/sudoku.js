// Makes sudokus on the phone. Every one has exactly one solution, which is checked each time a number is taken away.
const UNITS = Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9, Math.floor(i / 27) * 3 + Math.floor(i % 9 / 3)]);
export const PEERS = UNITS.map((u, i) => UNITS.map((v, j) => j).filter(j => j !== i && UNITS[j].some((x, k) => x === u[k])));
const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const free = (g, i) => { let m = 1022; for (const p of PEERS[i]) m &= ~(1 << g[p]); return m; };
const bits = m => { let n = 0; while (m) { m &= m - 1; n++; } return n; };
// Counts solutions, stopping at max.
// A search that has gone on too long throws, and the caller starts again: a few unlucky starts would take minutes.
let steps = 0;
export const count = (g, max = 2, rnd = null, keep = null, top = true) => {
  if (top) steps = 0;
  if (++steps > 3000) throw new Error('too long');
  let at = -1, best = 10, opts = 0;
  for (let i = 0; i < 81; i++) if (!g[i]) { const m = free(g, i), n = bits(m); if (n < best) { best = n; at = i; opts = m; if (n < 2) break; } }
  if (at < 0) { keep?.push([...g]); return 1; }
  let ds = []; for (let d = 1; d < 10; d++) if (opts >> d & 1) ds.push(d);
  if (rnd) ds = shuffle(ds, rnd);
  let n = 0;
  for (const d of ds) { g[at] = d; n += count(g, max - n, rnd, keep, false); g[at] = 0; if (n >= max) break; }
  return n;
};
// Can it be finished by spotting singles alone, without guessing?
const MATES = UNITS.map((u, i) => [0, 1, 2].map(k => PEERS[i].filter(j => UNITS[j][k] === u[k])));
export const gentle = p => {
  const g = [...p]; let go = true;
  while (go) {
    go = false;
    const m = g.map((v, i) => v ? 0 : free(g, i));
    for (let i = 0; i < 81; i++) if (!g[i]) {
      let one = bits(m[i]) === 1 ? m[i] : 0;
      for (const l of MATES[i]) { if (one) break; let rest = m[i]; for (const j of l) rest &= ~m[j]; if (bits(rest) === 1) one = rest; }
      if (one) { g[i] = Math.log2(one); m[i] = 0; for (const j of PEERS[i]) m[j] &= ~one; go = true; }
    }
  }
  return g.every(Boolean);
};
export const LEVELS = { easy: 42, medium: 34, hard: 28 };
export const create = (level = 'medium', rnd = Math.random) => {
  const full = [];
  while (!full.length) try { count(Array(81).fill(0), 1, rnd, full); } catch {}
  const sol = full[0], g = [...sol]; let left = 81;
  for (const i of shuffle(Array.from({ length: 41 }, (_, i) => i), rnd)) {
    const pair = [...new Set([i, 80 - i])];
    if (left - pair.length < LEVELS[level]) continue;
    pair.forEach(j => g[j] = 0);
    let one = 0; try { one = count([...g]); } catch {}
    if (one === 1 && (level === 'hard' || gentle(g))) left -= pair.length; else pair.forEach(j => g[j] = sol[j]);
  }
  return { p: g.join(''), s: sol.join('') };
};
