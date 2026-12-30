// Chess rules and a computer opponent that plays like a casual club player: sensible, but it overlooks things.
// Squares are 0x88: rank * 16 + file, a1 = 0. White pieces are positive: 1 pawn, 2 knight, 3 bishop, 4 rook, 5 queen, 6 king.
const DIR = { 2: [-33, -31, -18, -14, 14, 18, 31, 33], 3: [-17, -15, 15, 17], 4: [-16, -1, 1, 16], 5: [-17, -16, -15, -1, 1, 15, 16, 17], 6: [-17, -16, -15, -1, 1, 15, 16, 17] };
const LET = ' pnbrqk';
export const name = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1);
export const fromFen = f => {
  const [rows, t, c, e, h = 0] = f.split(' '), b = new Int8Array(128);
  rows.split('/').forEach((r, i) => { let x = 0; for (const ch of r) { if (+ch) x += +ch; else { const p = LET.indexOf(ch.toLowerCase()); b[(7 - i) * 16 + x++] = ch === ch.toLowerCase() ? -p : p; } } });
  return { b, t: t === 'w' ? 1 : -1, c: (c.includes('K') ? 1 : 0) | (c.includes('Q') ? 2 : 0) | (c.includes('k') ? 4 : 0) | (c.includes('q') ? 8 : 0), e: e === '-' ? -1 : 'abcdefgh'.indexOf(e[0]) + (e[1] - 1) * 16, h: +h, k: { 1: b.indexOf(6), [-1]: b.indexOf(-6) } };
};
export const start = () => fromFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0');
export const toFen = g => { let s = ''; for (let r = 7; r >= 0; r--) { let n = 0; for (let f = 0; f < 8; f++) { const p = g.b[r * 16 + f]; if (!p) n++; else { if (n) s += n; n = 0; const l = LET[Math.abs(p)]; s += p > 0 ? l.toUpperCase() : l; } } if (n) s += n; if (r) s += '/'; } return `${s} ${g.t > 0 ? 'w' : 'b'} ${['K', 'Q', 'k', 'q'].filter((_, i) => g.c >> i & 1).join('') || '-'} ${g.e < 0 ? '-' : name(g.e)} ${g.h} 1`; };

// Is square s attacked by side t?
export const hit = (g, s, t) => {
  const b = g.b;
  for (const d of [15, 17]) { const q = s - d * t; if (!(q & 0x88) && b[q] === t) return true; }
  for (const d of DIR[2]) { const q = s + d; if (!(q & 0x88) && b[q] === 2 * t) return true; }
  for (const d of DIR[6]) {
    let q = s + d, n = 1;
    const straight = d === 1 || d === -1 || d === 16 || d === -16;
    while (!(q & 0x88)) { const p = b[q] * t; if (p) { if (p > 0 && (p === 5 || (p === 6 && n === 1) || p === (straight ? 4 : 3))) return true; break; } if (b[q]) break; q += d; n++; }
  }
  return false;
};
const RIGHTS = { 4: 12, 0: 13, 7: 14, 116: 3, 112: 7, 119: 11 }; // what is left after a king or rook square is touched
export const make = (g, m) => {
  const b = g.b, p = b[m.f], u = { m, cap: b[m.t], c: g.c, e: g.e, h: g.h };
  b[m.f] = 0; b[m.t] = m.p ? m.p * g.t : p;
  if (m.s === 'e') { const q = m.t - 16 * g.t; u.cap = b[q]; b[q] = 0; }
  if (m.s === 'c') { const right = m.t > m.f; b[right ? m.t + 1 : m.t - 2] = 0; b[right ? m.t - 1 : m.t + 1] = 4 * g.t; }
  if (p === 6 * g.t) g.k[g.t] = m.t;
  g.c &= (RIGHTS[m.f] ?? 15) & (RIGHTS[m.t] ?? 15);
  g.e = p === g.t && Math.abs(m.t - m.f) === 32 ? (m.t + m.f) / 2 : -1;
  g.h = p === g.t || u.cap ? 0 : g.h + 1;
  g.t = -g.t;
  return u;
};
export const undo = (g, u) => {
  const m = u.m, b = g.b; g.t = -g.t;
  const p = m.p ? g.t : b[m.t];
  b[m.f] = p; b[m.t] = u.cap;
  if (m.s === 'e') { b[m.t] = 0; b[m.t - 16 * g.t] = u.cap; }
  if (m.s === 'c') { const right = m.t > m.f; b[right ? m.t + 1 : m.t - 2] = 4 * g.t; b[right ? m.t - 1 : m.t + 1] = 0; }
  if (p === 6 * g.t) g.k[g.t] = m.f;
  g.c = u.c; g.e = u.e; g.h = u.h;
};
const pseudo = (g, caps) => {
  const b = g.b, t = g.t, out = [];
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) { s += 7; continue; }
    const p = b[s] * t;
    if (p <= 0) continue;
    if (p === 1) {
      const add = (to, sp) => { const r = to >> 4; if (r === 0 || r === 7) for (const q of caps ? [5] : [5, 4, 3, 2]) out.push({ f: s, t: to, p: q }); else out.push(sp ? { f: s, t: to, s: sp } : { f: s, t: to }); };
      const one = s + 16 * t, last = (one >> 4) === 0 || (one >> 4) === 7;
      if (!b[one] && (!caps || last)) { add(one); if (!caps && (s >> 4) === (t > 0 ? 1 : 6) && !b[one + 16 * t]) out.push({ f: s, t: one + 16 * t }); }
      for (const d of [15, 17]) { const q = s + d * t; if (q & 0x88) continue; if (b[q] * t < 0) add(q); else if (q === g.e && q >= 0) add(q, 'e'); }
      continue;
    }
    for (const d of DIR[p]) { let q = s + d; while (!(q & 0x88)) { if (b[q] * t > 0) break; if (b[q] || !caps) out.push({ f: s, t: q }); if (b[q] || p === 2 || p === 6) break; q += d; } }
    if (p === 6 && !caps) {
      const home = t > 0 ? 4 : 116, bit = t > 0 ? 1 : 4;
      if (s === home && !hit(g, s, -t)) {
        if (g.c & bit && b[s + 3] === 4 * t && !b[s + 1] && !b[s + 2] && !hit(g, s + 1, -t)) out.push({ f: s, t: s + 2, s: 'c' });
        if (g.c & bit * 2 && b[s - 4] === 4 * t && !b[s - 1] && !b[s - 2] && !b[s - 3] && !hit(g, s - 1, -t)) out.push({ f: s, t: s - 2, s: 'c' });
      }
    }
  }
  return out;
};
export const moves = g => pseudo(g).filter(m => { const u = make(g, m), ok = !hit(g, g.k[-g.t], g.t); undo(g, u); return ok; });
export const checked = g => hit(g, g.k[g.t], -g.t);

// '' while the game goes on. past is the list of earlier positions, for threefold repetition.
export const key = g => toFen(g).split(' ').slice(0, 4).join(' ');
export const over = (g, past = []) => {
  if (!moves(g).length) return checked(g) ? 'mate' : 'stalemate';
  if (g.h >= 100) return 'fifty';
  const men = []; for (let s = 0; s < 120; s++) if (!(s & 0x88) && g.b[s]) men.push([Math.abs(g.b[s]), ((s >> 4) + s) & 1]);
  const rest = men.filter(([p]) => p !== 6);
  if (!rest.length || (rest.length === 1 && rest[0][0] < 4 && rest[0][0] > 1) || (rest.every(([p]) => p === 3) && rest.every(([, c]) => c === rest[0][1]))) return 'bare';
  const k = key(g);
  return past.filter(x => x === k).length >= 3 ? 'repeat' : '';
};

/* ---------- the opponent ---------- */
const VAL = [0, 100, 310, 325, 500, 900, 0];
const centre = s => { const f = s & 7, r = s >> 4; return 7 - (Math.abs(f * 2 - 7) + Math.abs(r * 2 - 7)) / 2; }; // 0 corner, 6 middle
const evaluate = g => {
  let v = 0, heavy = 0, mine = [0, 0];
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) { s += 7; continue; }
    const q = g.b[s]; if (!q) continue;
    const t = q > 0 ? 1 : -1, p = q * t, r = t > 0 ? s >> 4 : 7 - (s >> 4), f = s & 7; let x = VAL[p];
    if (p > 1 && p < 6) heavy += VAL[p];
    if (p < 6) mine[t > 0 ? 0 : 1] += x;
    if (p === 1) x += r * r * 1.6 + (f > 1 && f < 6 ? r * 5 : 0);
    else if (p === 2) x += centre(s) * 7 - (r ? 0 : 14); else if (p === 3) x += centre(s) * 4 - (r ? 0 : 14); else if (p === 4) x += r === 6 ? 18 : f > 2 && f < 5 ? 6 : 0; else if (p === 5) x += centre(s) * 1.5;
    v += t * x;
  }
  for (const t of [1, -1]) { const s = g.k[t], r = t > 0 ? s >> 4 : 7 - (s >> 4), f = s & 7; v += t * (heavy > 2600 ? (f > 5 || f < 3 ? 26 : 0) - r * 22 : centre(s) * 7); }
  // With a won ending, push the lone king to the edge and walk up to it.
  for (const t of [1, -1]) if (mine[t > 0 ? 1 : 0] === 0 && mine[t > 0 ? 0 : 1] > 400) { const a = g.k[t], z = g.k[-t]; v += t * ((6 - centre(z)) * 32 + (14 - Math.abs((a & 7) - (z & 7)) - Math.abs((a >> 4) - (z >> 4))) * 14); }
  return v * g.t;
};
const order = (g, l) => l.map(m => [m, (g.b[m.t] ? VAL[Math.abs(g.b[m.t])] * 10 - VAL[Math.abs(g.b[m.f])] + 1e4 : 0) + (m.p ? 9e3 : 0)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
const quiet = (g, a, b, n) => {
  const v = evaluate(g);
  if (v >= b || n <= 0) return v;
  if (v > a) a = v;
  for (const m of order(g, pseudo(g, true))) { const u = make(g, m); if (hit(g, g.k[-g.t], g.t)) { undo(g, u); continue; } const x = -quiet(g, -b, -a, n - 1); undo(g, u); if (x >= b) return x; if (x > a) a = x; }
  return a;
};
const search = (g, d, a, b, ply) => {
  if (d <= 0) return quiet(g, a, b, 5);
  let any = false;
  for (const m of order(g, pseudo(g))) { const u = make(g, m); if (hit(g, g.k[-g.t], g.t)) { undo(g, u); continue; } any = true; const x = -search(g, d - 1, -b, -a, ply + 1); undo(g, u); if (x >= b) return x; if (x > a) a = x; }
  return any ? a : checked(g) ? -9e4 + ply : 0;
};
const FIRST = { w: ['e2e4', 'e2e4', 'd2d4', 'd2d4', 'g1f3', 'c2c4'], e2e4: ['e7e5', 'e7e5', 'c7c5', 'e7e6', 'c7c6', 'd7d5'], d2d4: ['d7d5', 'd7d5', 'g8f6', 'e7e6'], '*': ['e7e5', 'd7d5', 'g8f6'] };
// slip: how often it looks at a move without looking at the reply. blur: how loosely it judges.
// In test games medium came out about 200 points below hard, and easy about 450.
export const LEVELS = { easy: { slip: .6, blur: 200 }, medium: { slip: .4, blur: 110 }, hard: { slip: .25, blur: 65 } };
export const think = (g, past = [], played = [], rnd = Math.random, lv = LEVELS.hard) => {
  const l = moves(g), same = s => l.find(m => name(m.f) + name(m.t) === s), pick = a => a[Math.floor(rnd() * a.length)];
  if (l.length < 2) return l[0];
  if (played.length < 2) { const m = same(pick(played.length ? FIRST[played[0]] || FIRST['*'] : FIRST.w)); if (m) return m; }
  const men = g.b.reduce((n, p) => n + (p ? 1 : 0), 0), depth = men <= 7 ? 3 : 1, slips = rnd() < lv.slip && men > 7, bell = () => (rnd() + rnd() + rnd() - 1.5) * 1.15;
  const scored = l.map(m => {
    const u = make(g, m), end = !moves(g).length ? (checked(g) ? 9e4 : 0) : null, again = past.includes(key(g));
    let v = end ?? (slips ? -evaluate(g) : -search(g, depth, -1e6, 1e6, 1));
    if (again && end === null && v > 60) v -= 80;
    undo(g, u);
    return [m, v + (Math.abs(v) > 8e4 ? 0 : bell() * lv.blur * (men <= 7 ? .15 : 1))];
  }).sort((a, b) => b[1] - a[1]);
  return scored[0][0];
};
