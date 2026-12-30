// The jigsaw: pictures drawn by the app or one of your own photos, cut into pieces on the phone.
import { $, $$, calm, ui, DEFS, PICS, SPECIES_IDS, figure } from './art.js';
import { SCREENS, NEXT, state, keep, drop, fin, whenLeaving } from './do.js';
import { h, buzz, toast, sheet, closeSheet, here, refresh, on } from './shell.js';
import { save, PHOTO } from './store.js';

/* ---------- pictures, 400 by 500 ---------- */
const DAY = { sky1: '#ffedaa', sky2: '#dfeebf', far: '#c3dba0', mid: '#9cc583', leaf: '#4c8f58', leaf2: '#33734a', vein: '#8fc284', stem: '#d9775c', stem2: '#b85a45', sheet: '#fffaf0', line: '#dfe5c8' };
const NIGHT = { sky1: '#0b2540', sky2: '#2b5a6e', far: '#1d4b52', mid: '#1f5a4a', leaf: '#2f7a58', leaf2: '#1f5c42', vein: '#58a37c', stem: '#b8604c', stem2: '#8a4538', sheet: '#0d2b24', line: '#23493d' };
const rand = n => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const at = (x, y, s, r, inner) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const fly = (n, x, y, s, r) => at(x, y, s, r, figure(SPECIES_IDS[n % SPECIES_IDS.length]));
const flower = (x, y, s, r = 0) => at(x, y, s, r, '<use href="#flower"/>'), leaf = (x, y, s, r) => at(x, y, s, r, '<use href="#lf"/>');
const bg = '<rect width="400" height="500" fill="url(#sky)"/>';
const daisy = (x, y, s, c, m = '#ffd23f') => at(x, y, s, (x * 7) % 60, `<g fill="${c}">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cy="-12" rx="5" ry="10" transform="rotate(${a})"/>`).join('')}</g><circle r="6.5" fill="${m}"/>`);
const SCENES = {
  branch: ['On the branch', () => `${bg}<circle cx="70" cy="80" r="46" fill="#fff6cf"/><path d="M0 330C70 270 130 300 190 285C260 268 320 215 400 240V500H0Z" fill="${DAY.far}"/><path d="M0 420C60 370 150 405 220 392C290 380 340 340 400 350V500H0Z" fill="${DAY.mid}"/>
<path d="M410 440C330 410 292 380 244 350C190 318 130 310 70 250M262 358C276 300 282 220 300 120" fill="none" stroke="${DAY.stem2}" stroke-width="17" stroke-linecap="round"/><path d="M410 436C330 406 292 376 244 346C190 314 130 306 70 247M258 356C272 300 278 220 296 120" fill="none" stroke="${DAY.stem}" stroke-width="11" stroke-linecap="round"/>
${[[300, 130, .95, -62], [304, 134, .85, 18], [292, 134, .95, 190], [296, 120, .7, -110], [70, 250, .9, -100], [66, 252, .9, 165], [80, 262, .9, 80], [216, 336, .9, 70], [330, 404, .8, -30], [180, 316, .8, 110]].map(l => leaf(...l)).join('')}
${[[74, 244, 1.15, -14], [300, 126, 1.2, 20], [150, 306, .85, 40], [244, 352, .95, 10], [356, 420, 1, 55], [128, 226, .7, 30], [342, 190, .72, 80]].map(f => flower(...f)).join('')}
${fly(0, 190, 150, .95, -18)}${fly(2, 110, 408, .62, 24)}${fly(4, 338, 300, .55, -30)}${fly(1, 220, 440, .5, 12)}${fly(5, 44, 150, .4, 34)}`],
  meadow: ['The meadow', () => { const r = rand(7), cs = ['#fffdf4', '#ea7a5d', '#f3a6bd', '#ffd23f', '#a779dc', '#5ab0ff']; let s = ''; for (let i = 0; i < 120; i++) { const y = 250 + i / 120 * 262, k = .5 + (y - 250) / 260 * 1.15, c = cs[Math.floor(r() * 6)], x = r() * 400; s += `<path d="M${x} ${y}q${r() * 10 - 5} ${20 * k} 0 ${46 * k}" stroke="${r() > .5 ? DAY.leaf : DAY.leaf2}" stroke-width="${2 * k}" fill="none"/>${daisy(x, y, k, c, c === '#ffd23f' ? '#b85a45' : '#ffd23f')}`; }
    return `${bg}<circle cx="308" cy="92" r="42" fill="#ffd95e"/><g fill="#fffdf4"><path d="M30 96q4-24 30-20q12-24 38-10q26-6 28 18q22 2 18 22H34q-14-2-4-10z"/><path d="M200 60q3-15 20-13q8-15 25-6q17-4 18 12q14 1 12 14h-72q-9-1-3-7z"/></g><path d="M0 210L70 120L120 180L190 96L270 190L330 140L400 206V300H0Z" fill="#9db7c9"/><path d="M190 96L212 122L196 130L182 120L168 124Z M70 120L86 141L70 146L58 138Z M330 140L345 153L331 158L316 152Z" fill="#fffdf4"/><path d="M0 236Q100 190 210 226T400 210V500H0Z" fill="${DAY.far}"/><path d="M0 270Q130 236 240 264T400 250V500H0Z" fill="${DAY.mid}"/><path d="M0 330Q160 290 400 330V500H0Z" fill="#7fb36f"/>${s}${fly(0, 120, 290, .7, -16)}${fly(3, 292, 236, .45, 22)}${fly(4, 312, 400, .6, 14)}${fly(2, 60, 200, .34, -30)}`; }],
  balloons: ['Up in the air', () => { const ball = (x, y, s, a, b, c) => at(x, y, s, 0, `<path d="M-22 58L-12 92M22 58L12 92M0 64V92" stroke="#7c4a26" stroke-width="1.6"/><path d="M0-70C48-70 66-34 60-4C54 26 28 46 16 62H-16C-28 46-54 26-60-4C-66-34-48-70 0-70Z" fill="${a}"/><path d="M0-70C26-70 36-34 33-4C30 26 14 46 8 62H-8C-14 46-30 26-33-4C-36-34-26-70 0-70Z" fill="${b}"/><path d="M0-70C9-70 13-34 12-4C11 26 5 46 3 62H-3C-5 46-11 26-12-4C-13-34-9-70 0-70Z" fill="${a}"/><path d="M-60-8Q0 14 60-8L58 6Q0 28-58 6Z" fill="${c}"/><path d="M-13 90H13L10 110H-10Z" fill="#b0723f"/><path d="M-13 90H13L12 96H-12Z" fill="#7c4a26"/>`);
    const r = rand(3); let t = ''; for (let i = 0; i < 26; i++) { const x = r() * 400, y = 372 + r() * 34; t += `<path d="M${x} ${y}l9 24h-18z" fill="${r() > .5 ? DAY.leaf : DAY.leaf2}"/>`; }
    return `<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#8fc6ea"/><stop offset=".5" stop-color="#fbd9b4"/><stop offset="1" stop-color="#f9b9a0"/></linearGradient></defs><rect width="400" height="500" fill="url(#dusk)"/><circle cx="330" cy="286" r="34" fill="#ffd95e"/><g fill="#fffdf4" opacity=".9"><path d="M10 70q4-20 26-17q10-20 32-8q22-5 24 15q18 2 15 18H14q-12-1-4-8z"/><path d="M280 40q3-15 20-13q8-15 25-6q17-4 18 12q14 1 12 14h-72q-9-1-3-7z"/><path d="M200 230q3-13 17-11q7-13 21-5q15-3 16 10q12 1 10 12h-61q-8-1-3-6z"/></g>
<path d="M0 350L60 270L110 330L170 250L240 336L300 290L400 360V420H0Z" fill="#a779dc" opacity=".55"/><path d="M0 390Q90 330 200 366T400 350V500H0Z" fill="${DAY.leaf}" opacity=".75"/><path d="M0 400Q120 372 400 398V500H0Z" fill="${DAY.mid}"/>${t}<path d="M0 452Q90 420 210 432T400 424V500H0Z" fill="#5ab0ff"/><path d="M20 470h60M130 456h70M250 474h80M300 446h50M90 488h70" stroke="#d6ecff" stroke-width="4" stroke-linecap="round"/>${at(286, 448, .62, 0, `<g transform="translate(-32 -40)">${PICS.boat}</g>`)}
${ball(132, 128, 1.15, '#ea7a5d', '#ffd23f', '#fffdf4')}${ball(292, 160, .72, '#5ab0ff', '#fffdf4', '#f3a6bd')}${ball(54, 288, .46, '#5aa267', '#ffd23f', '#ea7a5d')}${ball(228, 316, .36, '#a779dc', '#f3a6bd', '#ffd23f')}${fly(0, 220, 60, .36, 20)}`; }],
  quilt: ['The quilt', () => { const items = ['cup', 'bloom', 'book', 'moon', 'guitar', 'waffle', 'brush', 'plane', 'star', 'pot', 'fish', 'heart', 'camera', 'leaf', 'chess', 'boat', 'music', 'sun', 'paw', 'bike'], cs = ['#ffd9c7', '#ffefb8', '#cfe6c1', '#cfe2f7', '#e4d5f5', '#f9d3df']; return items.map((k, i) => { const x = i % 4 * 100, y = Math.floor(i / 4) * 100, c = cs[(i * 5 + Math.floor(i / 4)) % 6]; return `<rect x="${x}" y="${y}" width="100" height="100" fill="${c}"/>${i % 2 ? `<g fill="#fffaf0" opacity=".7">${[14, 50, 86].flatMap(a => [14, 50, 86].map(b => `<circle cx="${x + a}" cy="${y + b}" r="3.5"/>`)).join('')}</g>` : `<path d="M${x} ${y + 50}L${x + 50} ${y}M${x} ${y + 100}L${x + 100} ${y}M${x + 50} ${y + 100}L${x + 100} ${y + 50}" stroke="#fffaf0" stroke-width="5" opacity=".6"/>`}<rect x="${x + 5}" y="${y + 5}" width="90" height="90" rx="6" fill="none" stroke="#b85a45" stroke-width="1.6" stroke-dasharray="6 5" opacity=".65"/><g transform="translate(${x + 17} ${y + 17}) scale(1.03)">${PICS[k]}</g>`; }).join(''); }],
  night: ['The night garden', () => { const r = rand(12); let s = ''; for (let i = 0; i < 60; i++) s += `<circle cx="${(r() * 400).toFixed(0)}" cy="${(r() * 260).toFixed(0)}" r="${(r() * 1.7 + .6).toFixed(1)}" fill="#fff3bf"/>`;
    const lamp = (x, y, c) => `<path d="M${x} ${y - 60}V${y}" stroke="#58a37c" stroke-width="2"/><circle cx="${x}" cy="${y + 20}" r="40" fill="url(#halo)"/><path d="M${x - 9} ${y}h18l8 20l-8 22h-18l-8-22z" fill="${c}"/><path d="M${x - 17} ${y + 20}h34" stroke="#fff3bf" stroke-width="2"/>`;
    return `${bg}${s}<circle cx="96" cy="92" r="44" fill="#fff3bf"/><circle cx="84" cy="80" r="8" fill="#eadb9a"/><circle cx="108" cy="102" r="11" fill="#eadb9a"/><circle cx="112" cy="74" r="5" fill="#eadb9a"/><path d="M0 300L80 220L150 290L230 200L310 290L400 230V400H0Z" fill="#17404f"/><path d="M0 330Q120 280 240 320T400 300V500H0Z" fill="${NIGHT.far}"/><path d="M0 400Q140 350 400 390V500H0Z" fill="${NIGHT.mid}"/>
<path d="M-10 170Q120 236 210 180T410 130" fill="none" stroke="#58a37c" stroke-width="3"/>${lamp(60, 236, '#ea7a5d')}${lamp(150, 250, '#ffd23f')}${lamp(250, 216, '#f3a6bd')}${lamp(344, 200, '#a779dc')}
${[[40, 470, 1, -80], [60, 480, 1, -40], [360, 470, 1, 230], [340, 480, 1, 200], [200, 490, .9, -70], [214, 492, .9, -120], [130, 500, .8, -60], [280, 500, .8, 250]].map(l => leaf(...l)).join('')}${[[70, 420, 1.05, 0], [146, 452, .8, 30], [210, 412, 1.1, 60], [290, 446, .85, 15], [344, 408, 1.05, 50], [30, 478, .7, 20], [384, 480, .7, 0], [240, 482, .7, 40]].map(f => flower(...f)).join('')}${fly(0, 214, 340, .75, 12)}${fly(4, 100, 350, .45, -24)}${fly(1, 320, 330, .5, 28)}${fly(5, 296, 76, .4, -18)}`; }],
};
const svgOf = id => { const v = id === 'night' ? NIGHT : DAY; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="1000" height="1250">${DEFS.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}${SCENES[id][1]()}</svg>`.replace(/var\(--(\w+)\)/g, (_, n) => v[n] || '#999'); };
const made = {}, link = id => made[id] ||= 'data:image/svg+xml,' + encodeURIComponent(svgOf(id));
const photo = () => localStorage.getItem(PHOTO) || '';
const source = id => id === 'own' ? photo() : SCENES[id] ? link(id) : '';
let drawn = { src: '' };
const picture = async id => {
  const src = source(id); if (drawn.src === src) return drawn.c;
  const im = new Image(); im.src = src; await im.decode();
  const c = document.createElement('canvas'); c.width = 1000; c.height = 1250; c.getContext('2d').drawImage(im, 0, 0, 1000, 1250);
  drawn = { src, c }; return c;
};

/* ---------- cutting ---------- */
const CUTS = { 12: [3, 4], 20: [4, 5], 35: [5, 7] };
const SIDE = [[.25, .02, .44, .05, .41, -.07], [.38, -.16, .4, -.24, .5, -.24], [.6, -.24, .62, -.16, .59, -.07], [.56, .05, .75, .02, 1, 0]];
// sign of the bump on the right and bottom of every piece, always the same for one seed
const bumps = (C, R, seed) => { const r = rand(seed), v = [], u = []; for (let i = 0; i < C * R; i++) { v.push(r() < .5 ? 1 : -1); u.push(r() < .5 ? 1 : -1); } return { v, u }; };
const outline = (x, C, i, R, B, w, t) => { // piece i drawn on context x, with its corner at 0,0
  const c = i % C, r = Math.floor(i / C), s = Math.min(w, t);
  const edge = (ax, ay, bx, by, k) => { if (!k) return x.lineTo(bx, by); const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy), nx = -dy / l * s * k, ny = dx / l * s * k; SIDE.forEach(q => { const p = []; for (let j = 0; j < 6; j += 2) p.push(ax + dx * q[j] + nx * q[j + 1], ay + dy * q[j] + ny * q[j + 1]); x.bezierCurveTo(...p); }); };
  x.beginPath(); x.moveTo(0, 0);
  edge(0, 0, w, 0, r ? -B.u[i - C] : 0); edge(w, 0, w, t, c < C - 1 ? B.v[i] : 0); edge(w, t, 0, t, r < R - 1 ? B.u[i] : 0); edge(0, t, 0, 0, c ? -B.v[i - 1] : 0); x.closePath();
};

/* ---------- the screen ---------- */
const good = s => { if (!s || !(source(s.pic)) || !CUTS[s.n] || !Number.isInteger(s.seed)) return false; const n = s.n; return Array.isArray(s.at) && s.at.length === n && s.at.every(a => a === 0 || a === 1 || (Array.isArray(a) && a.length === 2 && a.every(v => Number.isFinite(v) && v > -2 && v < 3))) && Array.isArray(s.order) && s.order.length === n && new Set(s.order).size === n && s.order.every(i => Number.isInteger(i) && i >= 0 && i < n); };
let page = 0, edges = false, chosen = -1, want = { pic: 'branch', n: 20 };
const begin = () => { const n = want.n, order = [...Array(n).keys()].sort(() => Math.random() - .5); keep('jigsaw', { pic: want.pic, n, seed: Math.floor(Math.random() * 1e9), at: Array(n).fill(0), order }); page = 0; edges = false; chosen = -1; };
const done = s => s.at.every(a => a === 1);
NEXT.jigsaw = () => { const s = state('jigsaw'), go = () => { drop('jigsaw'); closeSheet(); refresh(); scrollTo(0, 0); }; if (!good(s) || done(s) || s.at.every(a => !a)) return go(); sheet('A new jigsaw?', `<p>The one you have started will go.</p><div class="row two"><button class="btn quiet" data-close>Keep it</button><button class="btn" id="jy">New one</button></div>`, d => { $('#jy', d).onclick = go; }); };
const picker = () => {
  if (want.pic === 'own' && !photo()) want.pic = 'branch';
  return { title: 'Jigsaw', html: `<div class="slip"><h2>Pick a picture</h2><div class="jpics">${Object.entries(SCENES).map(([k, [t]]) => `<button data-do="jp" data-v="${k}" aria-pressed="${want.pic === k}"><img src="${h(link(k))}" alt=""><span>${t}</span></button>`).join('')}${photo() ? `<button data-do="jp" data-v="own" aria-pressed="${want.pic === 'own'}"><img src="${h(photo())}" alt=""><span>Your photo</span></button>` : ''}<button data-do="jown"><i>${ui('camera')}</i><span>${photo() ? 'Another photo' : 'A photo of yours'}</span></button></div><h2>How many pieces?</h2><div class="chips" id="jn">${Object.keys(CUTS).map(n => `<label class="chip"><input type="radio" name="jn" value="${n}" ${want.n === +n ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div><button class="btn wide" data-do="jgo">Start</button></div>`, after(r) { $('#jn', r).onchange = e => { want.n = +e.target.value; }; } };
};
on.jp = el => { want.pic = el.dataset.v; buzz(5); $$('.jpics button').forEach(b => b.setAttribute('aria-pressed', b === el)); };
on.jgo = () => { begin(); buzz(); refresh(); scrollTo(0, 0); };
on.jown = () => {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
  i.onchange = async () => {
    try {
      const url = URL.createObjectURL(i.files[0]), im = new Image(); im.src = url; await im.decode();
      const k = Math.min(im.width / 4, im.height / 5), c = document.createElement('canvas'); c.width = 800; c.height = 1000;
      c.getContext('2d').drawImage(im, (im.width - k * 4) / 2, (im.height - k * 5) / 2, k * 4, k * 5, 0, 0, 800, 1000); URL.revokeObjectURL(url);
      try { localStorage.setItem(PHOTO, c.toDataURL('image/jpeg', .8)); } catch { return toast('There is no room left on this phone for that photo.'); }
      want.pic = 'own'; refresh();
    } catch { toast('That picture could not be opened. Try another one.'); }
  };
  i.click();
};
SCREENS.jigsaw = () => {
  const s = state('jigsaw');
  if (!good(s)) return picker();
  const over = done(s);
  return {
    title: 'Jigsaw', right: over ? '' : `<button class="text" data-do="do-next">New</button>`, cls: 'game jig',
    html: `<div class="jf" id="jf"><div class="jb" id="jb"><img src="${h(source(s.pic))}" alt="" class="${over ? 'on' : ''}"></div>${over ? '' : `<div class="jt" id="jt"></div>`}</div>${over ? fin('All together') : `<div class="tools4 three"><button data-do="jpeek" id="jpeek" aria-pressed="false">${ui('search')}<span>Picture</span></button><button data-do="jedge" id="jedge" aria-pressed="${edges}">${ui('grid')}<span>Edges only</span></button><button data-do="jmore">${ui('shuffle')}<span>Other pieces</span></button></div>`}`,
    after(r) { if (!over) table(r, s); },
  };
};
on.jpeek = el => { const i = $('#jb img'), v = i.classList.toggle('peek'); el.setAttribute('aria-pressed', v); };
let settleTray = () => {};
on.jedge = el => { edges = !edges; page = 0; el.setAttribute('aria-pressed', edges); buzz(5); settleTray(); };
on.jmore = () => { page++; buzz(5); settleTray(); };

const table = async (root, s) => {
  const f = $('#jf', root), b = $('#jb', root), tr = $('#jt', root), [C, R] = CUTS[s.n]; let gone = false; whenLeaving(() => { gone = true; settleTray = () => {}; });
  let pic; try { pic = await picture(s.pic); } catch { if (!gone) { drop('jigsaw'); toast('That picture could not be opened.'); refresh(); } return; }
  if (gone || !b.isConnected) return;
  const F = f.getBoundingClientRect(), Bx = b.getBoundingClientRect(), T = tr.getBoundingClientRect(), W = Bx.width, H = Bx.height, ox = Bx.left - F.left, oy = Bx.top - F.top, w = W / C, t = H / R, m = Math.min(w, t) * .27, pw = w + m * 2, ph = t + m * 2, dpr = Math.min(3, devicePixelRatio || 1);
  const cols = s.n > 20 ? 5 : 4, rows = 2, sw = T.width / cols, sh = T.height / rows, small = Math.min(1, sw / pw * .98, sh / ph * .98), B = bumps(C, R, s.seed);
  const isEdge = i => i % C === 0 || i % C === C - 1 || i < C || i >= C * (R - 1);
  const els = s.at.map((_, i) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'), cx = i % C, cy = Math.floor(i / C);
    c.width = Math.ceil(pw * dpr); c.height = Math.ceil(ph * dpr); c.style.cssText = `width:${pw}px;height:${ph}px`; c.dataset.i = i; c.className = 'jp'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `Piece ${i + 1}`);
    x.scale(dpr, dpr); x.translate(m, m); outline(x, C, i, R, B, w, t); x.save(); x.clip(); x.drawImage(pic, -cx * w, -cy * t, W, H); x.restore();
    x.lineWidth = 1; x.strokeStyle = 'rgb(20 40 30/.45)'; x.stroke(); x.save(); x.clip(); x.translate(.9, .9); x.strokeStyle = 'rgb(255 255 255/.5)'; outline(x, C, i, R, B, w, t); x.stroke(); x.restore();
    f.append(c); return c;
  });
  const pos = [], put = (i, x, y, k, slow = true) => { pos[i] = [x, y, k]; els[i].style.transition = slow && !calm() ? '' : 'none'; els[i].style.transform = `translate(${x}px,${y}px) scale(${k})`; };
  const home = i => [ox + i % C * w - m, oy + Math.floor(i / C) * t - m];
  const lay = (first = false) => {
    let l = s.order.filter(i => s.at[i] === 0); const e = l.filter(isEdge); if (edges && e.length) l = e;
    const per = cols * rows, pages = Math.max(1, Math.ceil(l.length / per)); page %= pages;
    const now = l.slice(page * per, page * per + per);
    els.forEach((c, i) => {
      const a = s.at[i], k = now.indexOf(i); c.classList.toggle('in', a === 1); c.classList.toggle('sel', chosen === i); c.classList.toggle('off', a === 0 && k < 0);
      if (a === 1) put(i, ...home(i), 1, !first); else if (a) put(i, ox + a[0] * W - m, oy + a[1] * H - m, 1, !first);
      else { const q = Math.max(0, k); put(i, T.left - F.left + (q % cols + .5) * sw - pw * small / 2, T.top - F.top + (Math.floor(q / cols) + .5) * sh - ph * small / 2, small, !first && k >= 0); }
    });
  };
  settleTray = () => { chosen = -1; lay(); };
  const land = (i, x, y) => { // x, y: where the piece's corner would be, inside the field
    const [hx, hy] = home(i);
    if (Math.hypot(x - hx, y - hy) < Math.min(w, t) * .34) { s.at[i] = 1; chosen = -1; buzz(12); els[i].classList.remove('up'); lay(); if (!calm()) els[i].animate([{ filter: 'brightness(1.35)' }, { filter: 'none' }], { duration: 500 }); }
    else { const fx = (x + m - ox) / W, fy = (y + m - oy) / H; s.at[i] = y + ph / 2 > T.top - F.top - 6 ? 0 : [Math.max(-.12, Math.min(1.05 - 1 / C, fx)), Math.max(-.08, Math.min(1.02 - 1 / R, fy))]; lay(); }
    save();
    if (done(s)) setTimeout(() => { if (gone) return; refresh(); buzz([12, 60, 20]); $('.fin')?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }, calm() ? 0 : 650);
  };
  let d = null;
  f.onpointerdown = e => {
    if (d) return;
    const c = e.target.closest('.jp'), i = c ? +c.dataset.i : -1, r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (i < 0 || s.at[i] === 1) { if (chosen >= 0 && y < T.top - F.top) land(chosen, x - pw / 2, y - ph / 2); return; }
    e.preventDefault(); const q = c.getBoundingClientRect(), px = q.left - r.left, py = q.top - r.top, k = q.width / pw; // where it is now, even if it is still moving
    d = { i, id: e.pointerId, x, y, gx: (x - px) / k, gy: (y - py) / k, moved: false }; try { f.setPointerCapture(e.pointerId); } catch {}
  };
  f.onpointermove = e => {
    if (!d || e.pointerId !== d.id) return;
    const r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (!d.moved) { if (Math.hypot(x - d.x, y - d.y) < 6) return; d.moved = true; chosen = -1; els.forEach(c => c.classList.remove('sel')); els[d.i].classList.add('up'); d.t0 = performance.now(); d.lift = e.pointerType === 'touch' ? Math.min(34, ph * .4) : 0; }
    // The piece grows and lifts above the finger over a moment instead of jumping there.
    const g = calm() ? 1 : Math.min(1, (performance.now() - d.t0) / 200), k0 = s.at[d.i] ? 1 : small, k = k0 + (1 - k0) * g;
    put(d.i, x - d.gx * k, y - d.gy * k - d.lift * g, k, false);
  };
  const end = e => {
    if (!d || e.pointerId !== d.id) return;
    const { i, moved } = d; d = null; els[i].classList.remove('up');
    if (e.type === 'pointercancel') return lay();
    if (moved) return land(i, pos[i][0], pos[i][1]);
    chosen = chosen === i ? -1 : i; buzz(5); lay();
  };
  f.onpointerup = f.onpointercancel = end;
  lay(true);
  // Turned the phone, or the browser's bars moved: cut the pieces again at the new size.
  const ro = new ResizeObserver(() => { const q = b.getBoundingClientRect(), r = f.getBoundingClientRect(); if (!d && !gone && (Math.abs(q.width - W) > 1 || Math.abs(q.left - r.left - ox) > 1)) { ro.disconnect(); refresh(); } });
  ro.observe(f); whenLeaving(() => ro.disconnect());
};
