// Sudoku, chess and crosswords. Each keeps its half-finished game in the store and checks it before using it.
import { $, $$, calm, ui } from './art.js';
import * as C from './chess.js';
import * as Q from './sudoku.js';
import * as X from './crossword.js';
import { SCREENS, NEXT, state, keep, drop, fin, whenLeaving } from './do.js';
import { h, buzz, toast, sheet, closeSheet, here, refresh, on, ask } from './shell.js';
import { save } from './store.js';

const fresh = `<button class="text" data-do="do-next">New</button>`;
const hop = (el, ms = 420) => { if (el && !calm()) el.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.06)', offset: .6 }, { transform: 'none' }], { duration: ms, easing: 'ease-out' }); };
// A soft wave across the finished grid.
const wave = els => { if (!calm()) els.forEach((e, i) => e.animate([{ transform: 'none' }, { transform: 'translateY(-5px) scale(1.05)' }, { transform: 'none' }], { duration: 620, delay: i * 9, easing: 'ease-in-out' })); buzz([12, 60, 20]); };

/* ---------- sudoku ---------- */
let sel = -1, noting = false;
const goodSudoku = s => s && [s.p, s.s, s.g].every(x => typeof x === 'string' && /^\d{81}$/.test(x)) && !s.s.includes('0') && Array.isArray(s.n) && s.n.length === 81 && s.n.every(n => Number.isInteger(n) && n >= 0 && n < 1024) && [...s.p].every((c, i) => c === '0' || (c === s.s[i] && c === s.g[i])) && Array.isArray(s.u);
const levels = again => `<p class="soft">Every one has exactly one answer and can be solved without guessing${again ? '. The one you have now will go' : ''}.</p><div class="menu">${[['easy', 'Easy', 'Plenty of numbers to start from'], ['medium', 'Medium', 'A proper sit-down'], ['hard', 'Hard', 'Fewer numbers, more staring']].map(([k, t, d]) => `<button data-do="su-new" data-v="${k}"><span><b>${t}</b><br><small class="soft">${d}</small></span></button>`).join('')}</div>`;
on['su-new'] = el => { const z = Q.create(el.dataset.v); keep('sudoku', { p: z.p, s: z.s, g: z.p, n: Array(81).fill(0), u: [], lv: el.dataset.v }); sel = -1; noting = false; closeSheet(); buzz(); refresh(); };
NEXT.sudoku = () => { const s = state('sudoku'); if (goodSudoku(s) && s.g === s.s) { drop('sudoku'); return refresh(); } sheet('A new sudoku', levels(true)); };
SCREENS.sudoku = () => {
  const s = state('sudoku');
  if (!goodSudoku(s)) return { title: 'Sudoku', html: `<div class="slip"><h2>How tricky?</h2>${levels()}</div>` };
  return {
    title: 'Sudoku', right: s.g === s.s ? '' : fresh, cls: 'game',
    html: `<div class="su" id="su" role="grid" aria-label="Sudoku">${[...s.g].map((c, i) => `<button data-do="su-cell" data-i="${i}"></button>`).join('')}</div><div id="su-foot"></div>`,
    after() { paintSu(); $('#su-foot').innerHTML = s.g === s.s ? fin('Solved') : `<div class="keys nine">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-do="su-put" data-n="${n}">${n}</button>`).join('')}</div><div class="tools4"><button data-do="su-undo">${ui('back')}<span>Undo</span></button><button data-do="su-rub">${ui('x')}<span>Erase</span></button><button data-do="su-note" id="su-note" aria-pressed="${noting}">${ui('edit')}<span>Notes</span></button><button data-do="su-hint">${ui('bulb')}<span>Hint</span></button></div>`; paintSu(); },
  };
};
const paintSu = () => {
  const s = state('sudoku'), v = sel >= 0 ? s.g[sel] : '0', cells = $$('#su button');
  cells.forEach((b, i) => {
    const c = s.g[i], clash = c !== '0' && Q.PEERS[i].some(j => s.g[j] === c);
    b.className = [s.p[i] !== '0' && 'given', i === sel && 'on', sel >= 0 && i !== sel && Q.PEERS[sel].includes(i) && 'near', v !== '0' && c === v && i !== sel && 'same', clash && 'clash'].filter(Boolean).join(' ');
    const want = c !== '0' ? c : s.n[i] ? `<i>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<u>${s.n[i] >> n & 1 ? n : ''}</u>`).join('')}</i>` : '';
    if (b.dataset.w !== want) { b.innerHTML = want; b.dataset.w = want; }
    b.setAttribute('aria-label', `Row ${Math.floor(i / 9) + 1}, column ${i % 9 + 1}, ${c === '0' ? 'empty' : c}${clash ? ', clashes' : ''}`);
  });
  $$('.keys.nine button').forEach((b, i) => { b.classList.toggle('used', [...s.g].filter(c => c === String(i + 1)).length >= 9); });
  const n = $('#su-note'); if (n) n.setAttribute('aria-pressed', noting);
};
on['su-cell'] = el => { sel = +el.dataset.i; paintSu(); };
on['su-note'] = () => { noting = !noting; buzz(6); paintSu(); };
const mark = s => { s.u.push([s.g, [...s.n]]); if (s.u.length > 40) s.u.shift(); };
const setSu = (i, d) => {
  const s = state('sudoku'); mark(s);
  s.g = s.g.slice(0, i) + d + s.g.slice(i + 1); s.n[i] = 0;
  if (d !== '0') Q.PEERS[i].forEach(j => { s.n[j] &= ~(1 << d); });
  save(); buzz(6); paintSu(); hop($$('#su button')[i], 260);
  if (s.g === s.s) { sel = -1; refresh(); wave($$('#su button')); }
};
on['su-put'] = el => {
  const s = state('sudoku'), n = +el.dataset.n;
  if (sel < 0) return toast('Tap a square first.');
  if (s.p[sel] !== '0') return;
  if (noting) { if (s.g[sel] !== '0') return; mark(s); s.n[sel] ^= 1 << n; save(); buzz(5); return paintSu(); }
  setSu(sel, s.g[sel] === String(n) ? '0' : String(n));
};
on['su-rub'] = () => { const s = state('sudoku'); if (sel >= 0 && s.p[sel] === '0' && (s.g[sel] !== '0' || s.n[sel])) setSu(sel, '0'); };
on['su-undo'] = () => { const s = state('sudoku'), u = s.u.pop(); if (!u || !/^\d{81}$/.test(u[0]) || !Array.isArray(u[1])) return; [s.g, s.n] = u; save(); buzz(6); paintSu(); };
on['su-hint'] = () => {
  const s = state('sudoku'), wrong = [...s.g].findIndex((c, i) => c !== '0' && c !== s.s[i]);
  if (wrong >= 0) { sel = wrong; paintSu(); hop($$('#su button')[wrong]); return toast('This one is not right.'); }
  if (sel < 0 || s.g[sel] !== '0') { let best = 10; for (let i = 0; i < 81; i++) if (s.g[i] === '0') { const n = 9 - new Set(Q.PEERS[i].map(j => s.g[j]).filter(c => c !== '0')).size; if (n < best) { best = n; sel = i; } } }
  setSu(sel, s.s[sel]);
};

/* ---------- chess ---------- */
const SHAPE = {
  1: 'M22.5 9a5 5 0 0 0-3.6 8.5c-3 1.6-4.9 4.4-4.9 7.5 0 2 .8 3.7 2 5-3 1.7-5.5 4.6-5.5 8.5h24c0-3.9-2.5-6.8-5.5-8.5 1.2-1.3 2-3 2-5 0-3.1-1.9-5.9-4.9-7.5A5 5 0 0 0 22.5 9z',
  2: 'M14 38.5h20.5C35 28 34.5 14.5 22.5 10.5L20 7l-2 4.5-3 2C13 16.5 9.5 21.5 8.5 24.5c-.5 2 1.5 4.5 4 3.5l3-2.5c2.5 0 4.5-.7 6-2.5-.3 5-7 7-7.5 15.5z',
  3: 'M22.5 6a2.8 2.8 0 0 0-1.7 5C16 14.5 13 18.5 13 23c0 3 1.4 5.3 3.5 7L15 34h15l-1.5-4c2.1-1.7 3.5-4 3.5-7 0-4.5-3-8.5-7.8-12a2.8 2.8 0 0 0-1.7-5zM11 35.5h23v4H11z',
  4: 'M11 9h5v3.5h4V9h5v3.5h4V9h5v8l-3.5 3v11l3 3v5h-22v-5l3-3V20L11 17z',
  5: 'M9 38.5h27v-3.7l-2.5-3.3L38 15.5l-7 8.5-1.5-13.5-7 12-7-12L14 24l-7-8.5 4.5 16L9 34.8z',
  6: 'M21 5h3v3h3v3h-3v3.5c1.5 1 2.3 2.5 2.5 4 3-3 10.5-2.5 11 3.5.3 4-3 7-6 9.5v7h-18v-7c-3-2.5-6.3-5.5-6-9.5.5-6 8-6.5 11-3.5.2-1.5 1-3 2.5-4V11h-3V8h3z',
};
const DETAIL = { 2: '<circle class="d" cx="16.5" cy="17" r="1.3"/>', 3: '<path class="l" d="M22.5 17v7M19 20.5h7"/>', 4: '<path class="l" d="M14.5 20h16M14.5 31h16"/>', 5: '<path class="l" d="M12 31.5h21"/><g class="b"><circle cx="7" cy="14" r="2.2"/><circle cx="15.5" cy="9" r="2.2"/><circle cx="29.5" cy="9" r="2.2"/><circle cx="38" cy="14" r="2.2"/><circle cx="22.5" cy="20" r="2.2"/></g>', 6: '<path class="l" d="M13.5 31.5h18"/>' };
export const man = p => { const k = Math.abs(p); return `<svg class="man ${p > 0 ? 'w' : 'k'}" viewBox="0 0 45 45" aria-hidden="true"><path d="${SHAPE[k]}"/>${DETAIL[k] || ''}</svg>`; };
const NAME = ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'];
let G = null, past = [], from = -1, busy = false, turnTimer;
const uci = m => C.name(m.f) + C.name(m.t) + (m.p ? ' pnbrqk'[m.p] : '');
// Replays the saved moves, keeping only legal ones.
const load = s => {
  G = C.start(); past = [];
  const ok = [];
  for (const u of s.m) { if (C.over(G, past)) break; const m = C.moves(G).find(x => uci(x) === u); if (!m) break; past.push(C.key(G)); C.make(G, m); ok.push(u); }
  s.m = ok;
};
const goodChess = s => s && (s.me === 1 || s.me === -1) && Array.isArray(s.m) && s.m.length < 900 && s.m.every(u => typeof u === 'string');
const HARD = { easy: ['Easy', 'It gives pieces away. Good for learning.'], medium: ['Medium', 'It sees the obvious, and still slips up.'], hard: ['Hard', 'It plays like a casual club player.'] };
const known = v => typeof v === 'string' && Object.hasOwn(HARD, v) ? v : '';
const levelNow = () => known(state('chess')?.lv) || 'hard'; // games begun before there were levels were hard ones
const levelPick = lv => `<div class="chips" id="chl">${Object.entries(HARD).map(([k, [t]]) => `<label class="chip"><input type="radio" name="chl" value="${k}" ${lv === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div><p class="soft" id="chd" style="margin:10px 0 14px">${HARD[lv][1]}</p>`;
document.addEventListener('change', e => {
  if (e.target.name !== 'chl') return;
  const v = e.target.value, s = state('chess'); $('#chd').textContent = HARD[v][1]; keep('chesslevel', { v });
  if (e.target.closest('[data-now]') && goodChess(s)) { s.lv = v; save(); const n = $('#ch-lv'); if (n) n.textContent = HARD[v][0]; }
});
on['ch-level'] = () => sheet('How hard?', `<div data-now>${levelPick(levelNow())}</div><p class="soft">It changes from the computer’s next move.</p><button class="btn wide" data-close>Done</button>`);
const side = () => `${levelPick(known(state('chesslevel')?.v) || 'medium')}<div class="menu">${[[1, 'White', 'You go first'], [-1, 'Black', 'It goes first'], [0, 'Either', 'Let chance decide']].map(([v, t, d]) => `<button data-do="ch-new" data-v="${v}">${v ? man(6 * v) : man(5)}<span><b>${t}</b><br><small class="soft">${d}</small></span></button>`).join('')}</div>`;
on['ch-new'] = el => { keep('chess', { me: +el.dataset.v || (Math.random() < .5 ? 1 : -1), m: [], lv: known($('[name=chl]:checked')?.value) || 'medium' }); G = null; from = -1; closeSheet(); buzz(); refresh(); };
NEXT.chess = () => { const s = state('chess'); if (goodChess(s) && G && (C.over(G, past) || !s.m.length)) { drop('chess'); G = null; return refresh(); } sheet('A new game', `<p>The game on the board will go.</p>${side()}`); };
const verdict = s => ({ mate: G.t === s.me ? ['Checkmate', 'The computer got this one. Another, or done?'] : ['Checkmate', 'You won. Another, or done?'], stalemate: ['Stalemate', 'No legal moves left, so it is a draw. Another, or done?'], fifty: ['A draw', 'Fifty moves each without a capture or a pawn move. Another, or done?'], bare: ['A draw', 'Nobody has enough pieces left to win. Another, or done?'], repeat: ['A draw', 'The same position came up three times. Another, or done?'] })[C.over(G, past)];
SCREENS.chess = () => {
  const s = state('chess');
  if (!goodChess(s)) return { title: 'Chess', html: `<div class="slip"><h2>How hard, and which side?</h2>${side()}</div>` };
  load(s);
  const over = verdict(s);
  return {
    title: 'Chess', right: over ? '' : fresh, cls: 'game',
    html: `<p class="turn" id="turn" role="status"></p><div class="ch" id="ch" role="grid" aria-label="Chess board">${Array.from({ length: 64 }, (_, i) => { const r = s.me > 0 ? 7 - (i >> 3) : i >> 3, f = s.me > 0 ? i & 7 : 7 - (i & 7), q = r * 16 + f; return `<button data-do="ch-tap" data-q="${q}" class="${(r + f) & 1 ? 'l' : 'd'}">${i % 8 === 0 ? `<small>${r + 1}</small>` : ''}${i > 55 ? `<small class="f">${'abcdefgh'[f]}</small>` : ''}<span></span></button>`; }).join('')}</div><div id="ch-foot">${over ? fin(...over) : `<div class="tools4 three"><button data-do="ch-level">${ui('filter')}<span id="ch-lv">${HARD[levelNow()][0]}</span></button><button data-do="ch-undo">${ui('back')}<span>Take back</span></button><button data-do="ch-idea">${ui('bulb')}<span>Suggest a move</span></button></div>`}</div>`,
    after() { busy = false; from = -1; paintCh(); if (!over) draggable($('#ch')); whenLeaving(() => clearTimeout(turnTimer)); reply(); },
  };
};
const cell = q => $(`#ch [data-q="${q}"]`);
const paintCh = (hint = null) => {
  const s = state('chess'), last = s.m.at(-1), l = from >= 0 ? C.moves(G).filter(m => m.f === from) : [], bad = C.checked(G) ? G.k[G.t] : -1, over = C.over(G, past);
  $$('#ch button').forEach(b => {
    const q = +b.dataset.q, p = G.b[q], n = C.name(q), sp = $('span', b), want = p ? man(p) : '';
    if (sp.dataset.p !== String(p)) { sp.innerHTML = want; sp.dataset.p = p; }
    b.classList.toggle('mine', p * s.me > 0); b.classList.toggle('on', q === from); b.classList.toggle('last', !!last && (last.slice(0, 2) === n || last.slice(2, 4) === n)); b.classList.toggle('bad', q === bad);
    b.classList.toggle('to', l.some(m => m.t === q)); b.classList.toggle('take', l.some(m => m.t === q) && !!p); b.classList.toggle('hint', !!hint && (hint.f === q || hint.t === q));
    b.setAttribute('aria-label', `${n}${p ? `, ${p > 0 ? 'white' : 'black'} ${NAME[Math.abs(p)]}` : ''}`);
  });
  const t = $('#turn'); if (t) t.textContent = over ? '' : G.t === s.me ? (C.checked(G) ? 'You are in check' : 'Your move') : 'The computer is thinking';
};
const play = (m, then, held) => { // held: where a carried piece was let go
  const s = state('chess'), a = cell(m.f), b = cell(m.t), slide = () => {
    const sp = $('span', cell(m.t)); if (calm() || !a) return;
    const p = a.getBoundingClientRect(), r = b.getBoundingClientRect();
    cell(m.t).style.zIndex = 3; sp.animate([{ transform: held || `translate(${p.left - r.left}px,${p.top - r.top}px)` }, { transform: 'none' }], { duration: held ? 180 : 300, easing: 'cubic-bezier(.35,.1,.25,1)' }).finished.catch(() => {}).then(() => { b.style.zIndex = ''; });
  };
  past.push(C.key(G)); C.make(G, m); s.m.push(uci(m)); save(); from = -1; paintCh(); slide(); buzz(G.b[m.t] ? 8 : 6);
  if (C.over(G, past)) { busy = true; turnTimer = setTimeout(() => { if (here().startsWith('do/chess')) { refresh(); $('.fin')?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); } }, 900); } else then?.();
};
const reply = () => {
  const s = state('chess');
  if (G.t === s.me || C.over(G, past)) return;
  busy = true; clearTimeout(turnTimer);
  turnTimer = setTimeout(() => { const m = C.think(G, past, s.m, Math.random, C.LEVELS[levelNow()]); busy = false; play(m); }, 650 + Math.random() * 900);
};
let dropped = 0;
const moveTo = (q, held) => {
  const s = state('chess'), l = C.moves(G).filter(m => m.f === from && m.t === q);
  if (l.length > 1) { sheet('Turn it into', `<div class="row two promo">${l.map((m, i) => `<button data-i="${i}" aria-label="${NAME[m.p]}">${man(m.p * s.me)}</button>`).join('')}</div>`, d => $$('[data-i]', d).forEach(b => b.onclick = () => { closeSheet(); play(l[+b.dataset.i], reply); })); return false; }
  if (l.length) play(l[0], reply, held);
  return !!l.length;
};
on['ch-tap'] = el => {
  const s = state('chess'), q = +el.dataset.q;
  if (busy || G.t !== s.me || performance.now() - dropped < 350) return; // the tap a browser sends after a drag
  if (C.moves(G).some(m => m.f === from && m.t === q)) return moveTo(q);
  from = q !== from && G.b[q] * s.me > 0 ? q : -1; if (from >= 0) buzz(5); paintCh();
};
// Pick a piece up and carry it. The square under the finger lights up, and that is where it lands.
const draggable = board => {
  let d = null;
  const under = e => { const r = board.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * 8), y = Math.floor((e.clientY - r.top) / r.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? null : board.children[y * 8 + x]; };
  const over = c => { if (d.over === c) return; d.over?.classList.remove('over'); d.over = c; c?.classList.add('over'); };
  const place = e => { d.x = e.clientX - d.r.left - d.r.width / 2; d.y = e.clientY - d.r.top - d.r.height / 2 - d.up; d.sp.style.transform = `translate(${d.x}px,${d.y}px) scale(${d.k})`; };
  board.onpointerdown = e => {
    const s = state('chess'), c = e.target.closest('button'), q = c && +c.dataset.q;
    if (d || busy || e.button || !c || G.t !== s.me || !(G.b[q] * s.me > 0)) return;
    const touch = e.pointerType !== 'mouse';
    d = { id: e.pointerId, q, c, sp: $('span', c), r: c.getBoundingClientRect(), sx: e.clientX, sy: e.clientY, up: touch ? c.offsetHeight * .7 : 0, k: touch ? 1.45 : 1.15, on: false, over: null };
  };
  board.onpointermove = e => {
    if (!d || e.pointerId !== d.id) return;
    if (!d.on) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 7) return;
      d.on = true; from = d.q; paintCh(); buzz(5); try { board.setPointerCapture(d.id); } catch {}
      d.c.classList.add('held'); d.sp.style.transition = calm() ? 'none' : 'transform .09s ease-out';
    }
    const c = under(e); over(c && c !== d.c && C.moves(G).some(m => m.f === d.q && m.t === +c.dataset.q) ? c : null); place(e);
  };
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  whenLeaving(() => { window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); });
  function up(e) {
    if (!d || e.pointerId !== d.id) return;
    const g = d, c = g.over; if (g.on) over(null); d = null;
    if (!g.on) return;
    dropped = performance.now(); g.sp.style.transition = ''; g.sp.style.transform = ''; g.c.classList.remove('held');
    if (c && e.type === 'pointerup') { const r = c.getBoundingClientRect(); if (moveTo(+c.dataset.q, `translate(${g.r.left + g.x - r.left}px,${g.r.top + g.y - r.top}px) scale(${g.k})`)) return; }
    // Not a move, or a pawn still choosing what to become: it glides back.
    else { from = -1; paintCh(); }
    if (!calm()) { g.c.style.zIndex = 4; g.sp.animate([{ transform: `translate(${g.x}px,${g.y}px) scale(${g.k})` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.35,.1,.25,1)' }).finished.catch(() => {}).then(() => { g.c.style.zIndex = ''; }); }
  }
};
on['ch-undo'] = () => {
  const s = state('chess'); if (!s.m.length) return;
  clearTimeout(turnTimer);
  const mine = G.t === s.me; if (mine && s.m.length < 2) return;
  s.m.splice(mine ? -2 : -1); save(); load(s); busy = false; from = -1; paintCh(); buzz(6); reply();
};
on['ch-idea'] = () => { const s = state('chess'); if (busy || G.t !== s.me) return; from = -1; paintCh(C.think(G, past, s.m, Math.random, { slip: 0, blur: 4 })); };

/* ---------- crossword ---------- */
let L = null, at = 0, dir = 0, marks = new Set();
const goodCross = s => s && s.f && typeof s.f === 'object' && X.lay(s.put);
const newCross = () => { const was = state('crossword'), used = Array.isArray(was?.used) ? was.used.filter(w => typeof w === 'string').slice(-90) : [], put = X.build(Math.random, used); keep('crossword', { put, f: {}, used: [...used, ...put.map(p => p.w)] }); at = -1; marks.clear(); };
const full = s => [...L.cells.keys()].every(k => s.f[k]), right = s => [...L.cells].every(([k, c]) => s.f[k] === c);
NEXT.crossword = () => { const s = state('crossword'), go = () => { newCross(); refresh(); scrollTo(0, 0); }; if (goodCross(s) && Object.keys(s.f).length && !(L && right(s))) return ask('A new crossword?', 'The one you have started will go.', 'New one', go, ''); go(); };
const word = (k = at, d = dir) => L.words.find(w => w.d === d && w.at.includes(k));
SCREENS.crossword = () => {
  let s = state('crossword');
  if (!goodCross(s)) { newCross(); s = state('crossword'); }
  L = X.lay(s.put); const done = right(s);
  if (!L.cells.has(at)) { const w = L.words[0]; dir = w.d; at = w.at.find(k => !s.f[k]) ?? w.at[0]; }
  if (!word()) dir = 1 - dir;
  const clues = d => `<h3>${d ? 'Down' : 'Across'}</h3><ul>${L.words.filter(w => w.d === d).map(w => `<li><button data-do="cw-go" data-d="${d}" data-k="${w.at[0]}"><b>${w.n}</b><span>${h(w.clue)} <small class="soft">(${w.w.length})</small></span></button></li>`).join('')}</ul>`;
  return {
    title: 'Crossword', right: done ? '' : fresh, cls: 'game',
    html: `<div class="cw" id="cw" style="--n:${L.W};--m:${L.H}" role="grid" aria-label="Crossword">${[...L.cells.keys()].map(k => `<button data-do="cw-cell" data-k="${k}" style="grid-area:${Math.floor(k / L.W) + 1}/${k % L.W + 1}">${L.num.has(k) ? `<small>${L.num.get(k)}</small>` : ''}<span></span></button>`).join('')}</div>
${done ? fin('All filled in') : `<div class="cw-pad"><div class="clue"><button class="icon" data-do="cw-step" data-n="-1" aria-label="Previous clue">${ui('back')}</button><p id="clue" role="status"></p><button class="icon" data-do="cw-step" data-n="1" aria-label="Next clue">${ui('next')}</button></div><div class="abc">${['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((r, i) => `<div>${[...r].map(c => `<button data-do="cw-key" data-c="${c}">${c}</button>`).join('')}${i === 2 ? `<button class="wide" data-do="cw-key" data-c="" aria-label="Delete">${ui('x')}</button>` : ''}</div>`).join('')}</div></div><div class="tools4 three"><button data-do="cw-check">${ui('check')}<span>Check</span></button><button data-do="cw-show" data-v="1">${ui('bulb')}<span>Show a letter</span></button><button data-do="cw-show">${ui('list')}<span>Show the word</span></button></div><!--how--><section class="clues">${clues(0)}${clues(1)}</section>`}`,
    after() { paintCw(); },
  };
};
const paintCw = () => {
  const s = state('crossword'), w = word(), done = right(s);
  $$('#cw button').forEach(b => { const k = +b.dataset.k, sp = $('span', b); sp.textContent = s.f[k] || ''; b.className = [!done && k === at && 'on', !done && w.at.includes(k) && 'near', marks.has(k) && 'clash'].filter(Boolean).join(' '); b.setAttribute('aria-label', `${L.num.get(k) || ''} ${s.f[k] || 'empty'}`); });
  const c = $('#clue'); if (c) c.innerHTML = `<b>${w.n} ${w.d ? 'down' : 'across'}</b> ${h(w.clue)} <small class="soft">(${w.w.length})</small>`;
  $$('.clues button').forEach(b => { const x = L.words.find(y => y.d === +b.dataset.d && y.at[0] === +b.dataset.k); b.classList.toggle('on', x === w); b.classList.toggle('got', x.at.every(k => s.f[k])); });
};
on['cw-cell'] = el => { const k = +el.dataset.k; if (k === at && word(k, 1 - dir)) dir = 1 - dir; else { at = k; if (!word()) dir = 1 - dir; } paintCw(); };
on['cw-go'] = el => { const s = state('crossword'); dir = +el.dataset.d; const w = word(+el.dataset.k); at = w.at.find(k => !s.f[k]) ?? w.at[0]; paintCw(); $('#cw').scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); };
on['cw-step'] = el => { const s = state('crossword'), i = L.words.indexOf(word()), w = L.words[(i + +el.dataset.n + L.words.length) % L.words.length]; dir = w.d; at = w.at.find(k => !s.f[k]) ?? w.at[0]; paintCw(); };
const settle = () => { const s = state('crossword'); save(); if (right(s)) { marks.clear(); refresh(); wave($$('#cw button')); $('.fin')?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); } else { paintCw(); if (full(s) && !marks.size) toast('Every square is full, but something is not right yet.'); } };
const type = c => {
  const s = state('crossword'), w = word(), i = w.at.indexOf(at);
  if (c) { s.f[at] = c; marks.delete(at); hop($(`#cw [data-k="${at}"] span`), 220); at = w.at.slice(i + 1).find(k => !s.f[k]) ?? w.at[Math.min(i + 1, w.at.length - 1)]; }
  else { if (!s.f[at] && i) at = w.at[i - 1]; delete s.f[at]; marks.delete(at); }
  buzz(5); settle();
};
on['cw-key'] = el => type(el.dataset.c);
on['cw-check'] = () => { const s = state('crossword'); marks = new Set([...L.cells].filter(([k, c]) => s.f[k] && s.f[k] !== c).map(([k]) => k)); paintCw(); toast(marks.size ? 'The marked ones are not right.' : Object.keys(s.f).length ? 'All good so far.' : 'Nothing to check yet.'); };
on['cw-show'] = el => { const s = state('crossword'); (el.dataset.v ? [at] : word().at).forEach(k => { s.f[k] = L.cells.get(k); marks.delete(k); }); if (el.dataset.v) { const w = word(); at = w.at.find(k => !s.f[k]) ?? at; } buzz(6); settle(); };

/* a real keyboard works too */
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || $('dialog') || $('.fin')) return;
  const g = here().split('/').slice(0, 2).join('/'), arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], wipe = e.key === 'Backspace' || e.key === 'Delete';
  if (g === 'do/sudoku' && $('.keys')) {
    if (/^[1-9]$/.test(e.key)) on['su-put']({ dataset: { n: e.key } }); else if (wipe) on['su-rub'](); else if (arrow) { const x = sel < 0 ? 0 : (sel % 9 + arrow[0] + 9) % 9, y = sel < 0 ? 0 : (Math.floor(sel / 9) + arrow[1] + 9) % 9; sel = y * 9 + x; paintSu(); } else return;
    e.preventDefault();
  }
  if (g === 'do/crossword' && $('.abc')) {
    if (/^[a-z]$/i.test(e.key)) type(e.key.toUpperCase()); else if (wipe) type(''); else if (arrow) { const x = at % L.W + arrow[0], y = Math.floor(at / L.W) + arrow[1], k = y * L.W + x; if (x >= 0 && x < L.W && L.cells.has(k)) { at = k; if (word(k, arrow[1] ? 1 : 0)) dir = arrow[1] ? 1 : 0; else dir = 1 - (arrow[1] ? 1 : 0); paintCw(); } } else return;
    e.preventDefault();
  }
});
