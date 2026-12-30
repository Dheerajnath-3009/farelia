// All drawings: butterflies, frangipani, activity pictures and small interface icons.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- butterflies ---------- */
// Wing outlines, right side, wing root near 0,0. Points are joined by a smooth curve.
const FORE = {
  broad: [[2,-3],[18,-30],[42,-55],[68,-67],[84,-64],[86,-50],[80,-34],[74,-18],[64,-3],[40,3],[14,4]],
  hook: [[2,-3],[18,-31],[42,-56],[66,-69],[82,-68],[82,-55],[73,-41],[71,-26],[66,-8],[42,2],[14,4]],
  long: [[2,-3],[20,-34],[46,-62],[72,-77],[88,-76],[86,-60],[78,-42],[68,-24],[56,-7],[34,1],[12,3]],
};
const HIND = {
  round: [[2,-2],[26,-5],[52,-1],[68,11],[71,27],[64,43],[50,54],[34,55],[20,43],[9,24],[2,8]],
  scallop: [[2,-2],[26,-5],[52,0],[64,10],[62,20],[66,30],[57,37],[56,48],[44,49],[36,57],[21,43],[9,24],[2,8]],
  tail: [[2,-2],[24,-5],[48,0],[60,14],[60,29],[54,43],[53,60],[57,78],[50,82],[44,66],[39,53],[26,49],[15,33],[7,18],[2,8]],
};
// One look per category. c: light, base, deep. e: edge. s: edge spots. v: veins. b: body.
const SPECIES = {
  blue: {f:'broad',h:'round',c:['#d6f0ff','#4aa6ff','#1557c9'],e:'#0c1c3f',k:.86,s:'#f3f9ff',v:'#0f3a86',b:'#1b2036'},
  art: {f:'hook',h:'scallop',c:['#ffd39a','#f58a55','#d6512f'],e:'#3a1d1a',k:.85,s:'#fff2dc',v:'#6b2a1d',b:'#4a2a20',patch:'#fff2dc'},
  book: {f:'hook',h:'round',c:['#efdcff','#a779dc','#6d3fae'],e:'#2a1840',k:.84,s:'#f7e9ff',v:'#43246d',b:'#352344',eye:'#ffb45e'},
  move: {f:'long',h:'tail',c:['#fff3ad','#ffd84a','#f4b21f'],e:'#2b2318',k:.86,s:'#ffe98a',v:'#6a4d10',b:'#33291a',bars:1,eye:'#ef6a45',eye2:'#4f8fd8'},
  mind: {f:'long',h:'scallop',c:['#dcffe0','#6fd3a0','#2a9a73'],e:'#12362f',k:.8,s:'#d9ffe6',v:'#1c5b48',b:'#1f3a30'},
  out: {f:'broad',h:'scallop',c:['#fdffe9','#d3e38c','#90b03f'],e:'#33401a',k:.87,s:'#fbffe0',v:'#55702a',b:'#3a4423',patch:'#f58a55'},
  watch: {f:'broad',h:'round',c:['#ffd9cb','#e2644f','#a92c36'],e:'#300f17',k:.85,s:'#ffe6c4',v:'#6a1a24',b:'#3b1a1e',eye:'#ffd95e'},
  food: {f:'hook',h:'round',c:['#fff1d2','#dea661','#a0642c'],e:'#3c2514',k:.86,s:'#fff4d8',v:'#70451e',b:'#422b1a',eye:'#fff1d2'},
  play: {f:'long',h:'round',c:['#ffffff','#e4e7ee','#99a2b8'],e:'#20242e',k:.85,s:'#ffffff',v:'#4a5164',b:'#262a35',bars:1},
  music: {f:'hook',h:'tail',c:['#ffe5ee','#f092b3','#bf4b7e'],e:'#3b1229',k:.85,s:'#ffeaf2',v:'#7a2450',b:'#43203a',eye:'#ffd95e'},
  word: {f:'broad',h:'tail',c:['#e0fffb','#62c9c3','#1f8289'],e:'#0d3236',k:.84,s:'#e4fffb',v:'#155559',b:'#17393c'},
  rest: {f:'long',h:'tail',c:['#fcfff2','#d9efc6','#a5cf9c'],e:'#567351',k:.89,s:'#fffbe0',v:'#7ea177',b:'#e9e2c8',eye:'#f2b8c6'},
};
export const SPECIES_IDS = Object.keys(SPECIES).filter(k => k !== 'blue');

const mean = p => [0, 1].map(i => p.reduce((t, q) => t + q[i], 0) / p.length);
const R = v => Math.round(v * 10) / 10;
const curve = p => {
  const n = p.length;
  let d = `M${p[0].map(R)}`;
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
    d += `C${R(b[0] + (c[0] - a[0]) / 6)} ${R(b[1] + (c[1] - a[1]) / 6)} ${R(c[0] - (e[0] - b[0]) / 6)} ${R(c[1] - (e[1] - b[1]) / 6)} ${c.map(R).join(' ')}`;
  }
  return d + 'Z';
};
const wingArt = (id, pts, o, fore) => {
  const far = q => Math.hypot(...q), m = mean(pts);
  const inset = k => pts.map(q => far(q) > 32 ? [m[0] + (q[0] - m[0]) * k, m[1] + (q[1] - m[1]) * k] : [q[0] * .97, q[1] * .97]);
  const d = curve(pts), out = pts.filter(q => far(q) > 46), cell = fore ? [34, -25] : [27, 17];
  const mid = out.slice(1).map((q, i) => [(q[0] + out[i][0]) / 2, (q[1] + out[i][1]) / 2]);
  const veins = out.concat(mid.filter((q, i) => i % 2)).map(q => `M${cell}Q${R((cell[0] + q[0]) / 2 + (fore ? -3 : 3))} ${R((cell[1] + q[1]) / 2 - 3)} ${q.map(R).join(' ')}`).join('');
  const cellP = fore ? `M4-3Q14-20 ${cell}Q24-8 4-3` : `M4 2Q18 1 ${cell}Q14 18 4 2`;
  let hair = '';
  for (let i = 0; i < 34; i++) {
    const t = fore ? -1.18 + i * .036 : -.05 + i * .037, l = 26 + ((i * 37) % 40);
    hair += `M${R(Math.cos(t) * 12)} ${R(Math.sin(t) * 12)}L${R(Math.cos(t) * l)} ${R(Math.sin(t) * l)}`;
  }
  const spots = mid.map((q, i) => `<ellipse cx="${R(m[0] + (q[0] - m[0]) * .93)}" cy="${R(m[1] + (q[1] - m[1]) * .93)}" rx="${1.7 + (i % 2) * .6}" ry="1.6"/>`).join('');
  const bars = o.bars && fore ? `<path d="M20-40Q24-20 21 2M33-54Q38-28 36 2M48-68Q53-46 51-28M63-76Q67-60 66-46" fill="none" stroke="${o.e}" stroke-width="5" stroke-linecap="round"/>`
    : o.bars ? `<path d="M14-6Q22 14 26 44" fill="none" stroke="${o.e}" stroke-width="4"/>` : '';
  const patch = o.patch && fore ? `<path d="M54-54L66-44L62-38L49-49Z" fill="${o.patch}"/><circle cx="72" cy="-56" r="2.6" fill="${o.patch}"/>` : '';
  const ey = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r + 2}" fill="${o.e}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="${o.e}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .24}" fill="#fff"/>`;
  const eye = o.eye && !fore ? (o.bars ? ey(36, 45, 3.6, o.eye) : ey(47, 32, 5, o.eye)) + (o.eye2 ? ey(48, 34, 2.6, o.eye2) : '') : o.eye && !o.bars ? ey(60, -30, 3.6, o.eye) : '';
  const shade = fore ? 'M0 6C26 8 54 2 72-14L70 6Z' : 'M0 0C24-4 52-1 70 12L60 4C40-4 18-2 0 4Z';
  return `<clipPath id="c${id}"><path d="${d}"/></clipPath><g id="${id}"><path d="${d}" fill="${o.e}"/><path d="${curve(inset(o.k))}" fill="url(#g${id.split('-')[0]})"/><g clip-path="url(#c${id})"><path d="${hair}" stroke="#fff" stroke-width=".8" opacity=".32"/>${bars}<path d="${veins}${cellP}" fill="none" stroke="${o.v}" stroke-width="1.05" opacity=".75"/>${patch}<g fill="${o.s}">${spots}</g>${eye}<path d="${shade}" fill="#000" opacity=".16"/></g><path d="${d}" fill="none" stroke="${o.e}" stroke-width="1.4" stroke-linejoin="round"/></g>`;
};
const bodyArt = (n, o) => `<g id="${n}-b"><path d="M-1.5-15C-5-28-13-38-22-44M1.5-15C5-28 13-38 22-44" stroke="${o.b}" stroke-width="1.3" fill="none" stroke-linecap="round"/><ellipse cx="-22.6" cy="-44.6" rx="2.6" ry="1.7" transform="rotate(38 -22.6 -44.6)" fill="${o.b}"/><ellipse cx="22.6" cy="-44.6" rx="2.6" ry="1.7" transform="rotate(-38 22.6 -44.6)" fill="${o.b}"/><path d="M0 5C6 9 5 27 0 37C-5 27-6 9 0 5Z" fill="${o.b}"/><path d="M-3.8 14Q0 16 3.8 14M-3.8 20Q0 22 3.8 20M-3 26Q0 28 3 26" stroke="${o.c[1]}" stroke-width="1" fill="none" opacity=".7"/><ellipse cy="-2" rx="5.6" ry="10" fill="${o.b}"/><path d="M-3.4-8L-1-1M3.4-8L1-1M-4-1L-1 5M4-1L1 5M0-10V-3" stroke="${o.c[0]}" stroke-width=".9" opacity=".65" stroke-linecap="round"/><circle cy="-13.5" r="4" fill="${o.b}"/><circle cx="-2.8" cy="-14.6" r="1.3" fill="#fff" opacity=".55"/><circle cx="2.8" cy="-14.6" r="1.3" fill="#fff" opacity=".55"/></g>`;

const wings = n => `<g class="w"><use href="#${n}-h"/><use href="#${n}-f"/></g>`;
const known = n => SPECIES[n] ? n : 'art';
export const figure = n => (n = known(n), `${wings(n)}<g transform="scale(-1 1)">${wings(n)}</g><use href="#${n}-b"/>`);
export const perched = n => `<circle class="halo" r="48" fill="url(#halo)"/><circle r="28" fill="transparent"/><g transform="scale(.43)">${figure(n)}</g>`;
export const butterfly = (n, cls = '') => `<svg class="fly ${cls}" viewBox="-94 -84 188 172" aria-hidden="true">${figure(n)}</svg>`;

// Beat the wings from wherever they are now, then slow down and settle, with no jump at either end.
const runs = new WeakMap();
export const flutter = (g, ms = 1300, beat = 200) => {
  if (calm() || !g) return;
  const ws = $$('.w', g), from = ws.map(w => new DOMMatrix(getComputedStyle(w).transform).a);
  ws.forEach(w => runs.get(w)?.cancel());
  const settle = 1300, total = ms + settle, n = Math.max(2, Math.round(ms / beat / 2) * 2);
  const rest = g.classList.contains('rest') && document.body.classList.contains('late') ? .42 : 1;
  ws.forEach((w, i) => {
    const f = [{ transform: `scaleX(${from[i]})`, offset: 0 }];
    for (let j = 1; j <= n; j++) f.push({ transform: `scaleX(${j % 2 ? .25 : 1})`, offset: j / n * ms / total });
    f.push({ transform: 'scaleX(.5)', offset: (ms + settle * .26) / total }, { transform: 'scaleX(.94)', offset: (ms + settle * .58) / total }, { transform: `scaleX(${rest})`, offset: 1 });
    f.forEach(q => q.easing = 'ease-in-out');
    w.style.animation = 'none';
    const a = w.animate(f, { duration: total });
    runs.set(w, a);
    a.onfinish = () => { w.style.animation = ''; };
  });
};

/* ---------- shared definitions, injected once ---------- */
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<radialGradient id="pet" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="48"><stop offset=".08" stop-color="#f7a915"/><stop offset=".38" stop-color="#ffd23f"/><stop offset=".72" stop-color="#fffdf4"/><stop offset="1" stop-color="#fff"/></radialGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#ffe89a" stop-opacity=".75"/><stop offset="1" stop-color="#ffe89a" stop-opacity="0"/></radialGradient>
<g id="petal"><path d="M0 2C-17-6-23-35-7-46C9-52 22-32 16-14C13-6 6 0 0 2Z" fill="url(#pet)" stroke="#d9b45c" stroke-opacity=".55" stroke-width=".9"/><path d="M16-14C13-6 6 0 0 2C5-9 11-20 12-37C18-29 19-21 16-14Z" fill="#c9a24a" opacity=".34"/></g>
<g id="flower"><use href="#petal"/><use href="#petal" transform="rotate(72)"/><use href="#petal" transform="rotate(144)"/><use href="#petal" transform="rotate(216)"/><use href="#petal" transform="rotate(288)"/></g>
<g id="lf"><path d="M0 0C24-30 82-38 128-6C88 20 32 24 0 0Z" style="fill:var(--leaf)"/><path d="M0 0C38 0 84 0 128-6C88 20 32 24 0 0Z" style="fill:var(--leaf2)"/><path d="M4 0C40 0 84 0 120-5M30 0L46-17M52 0L70-20M76-1L92-18M34 1L48 13M58 1L74 13" fill="none" style="stroke:var(--vein)" stroke-width="1.3" stroke-linecap="round" opacity=".7"/></g>
<g id="bud"><path d="M0 0C-7-9-7-27 2-36C9-26 9-9 0 0Z" fill="#fff6d8"/><path d="M0 0C5-10 5-24 2-36C9-26 9-9 0 0Z" fill="#f1cf7a"/></g>
${Object.entries(SPECIES).map(([n, o]) => `<radialGradient id="g${n}" gradientUnits="userSpaceOnUse" cx="6" cy="0" r="92"><stop offset=".05" stop-color="${o.c[2]}"/><stop offset=".3" stop-color="${o.c[1]}"/><stop offset=".56" stop-color="${o.c[0]}"/><stop offset=".74" stop-color="${o.c[1]}"/><stop offset="1" stop-color="${o.c[2]}"/></radialGradient>${wingArt(n + '-h', HIND[o.h], o, 0)}${wingArt(n + '-f', FORE[o.f], o, 1)}${bodyArt(n, o)}`).join('')}
</defs></svg>`;

/* ---------- scenes ---------- */
export const flower = (cls = '') => `<svg class="flower ${cls}" viewBox="-52 -52 104 104" aria-hidden="true"><use href="#flower"/></svg>`;
export const sprig = (cls = '') => `<svg class="sprig ${cls}" viewBox="0 0 200 130" aria-hidden="true"><path d="M8 118Q60 96 112 66" fill="none" style="stroke:var(--stem)" stroke-width="7" stroke-linecap="round"/><use href="#lf" transform="translate(104 70) rotate(-24) scale(.66)"/><use href="#lf" transform="translate(98 72) rotate(38) scale(.6)"/><use href="#lf" transform="translate(66 92) rotate(-112) scale(.55)"/><use href="#bud" transform="translate(60 96) rotate(-24) scale(.9)"/><use href="#flower" transform="translate(110 66) rotate(8) scale(.86)"/></svg>`;
const star = (x, y, s) => `<path d="M0-7Q.8-.8 7 0Q.8 .8 0 7Q-.8 .8-7 0Q-.8-.8 0-7Z" fill="#fff3bf" transform="translate(${x} ${y}) scale(${s})"/>`;
const heavens = `<g class="day-only"><circle cx="64" cy="196" r="60" fill="#fff6cf" opacity=".75"/></g><g class="night-only">${star(26, 208, .9)}${star(150, 34, .7)}${star(196, 150, .8)}${star(96, 206, .55)}${star(300, 34, .8)}${star(238, 40, .5)}</g>`;

// Grouped so the opening can bring in the parts around the first flower one after another.
export const homeScene = () => `<svg viewBox="0 0 390 330" aria-hidden="true"><g class="s-sky"><rect width="390" height="330" fill="url(#sky)"/>${heavens}</g>
<g class="s-hills"><path d="M0 236C70 184 130 214 190 198C260 180 320 140 390 160V330H0Z" style="fill:var(--far)"/>
<path d="M0 290C60 250 150 280 220 266C290 252 340 226 390 234V330H0Z" style="fill:var(--mid)"/></g>
<g class="s-branch"><path d="M396 286C360 262 330 236 296 208" fill="none" style="stroke:var(--stem2)" stroke-width="14" stroke-linecap="round"/><path d="M396 282C360 258 330 232 296 205" fill="none" style="stroke:var(--stem)" stroke-width="9" stroke-linecap="round"/></g>
<g class="s-leaves"><use href="#lf" transform="translate(300 208) rotate(-104) scale(.72)"/><use href="#lf" transform="translate(296 212) rotate(172) scale(.72)"/><use href="#lf" transform="translate(304 212) rotate(-38) scale(.74)"/><use href="#lf" transform="translate(302 216) rotate(98) scale(.62)"/><use href="#lf" transform="translate(352 250) rotate(74) scale(.5)"/></g>
<g class="s-buds"><path d="M352 250L366 206" fill="none" style="stroke:var(--stem)" stroke-width="5" stroke-linecap="round"/><use href="#bud" transform="translate(366 210) rotate(10) scale(.95)"/></g>
<g class="s-flower"><use href="#flower" transform="translate(298 210) rotate(-10) scale(1.04)"/></g><g class="s-small"><use href="#flower" transform="translate(356 262) rotate(24) scale(.6)"/></g>
<g class="bf blue" id="homefly" data-do="homefly">${perched('blue')}</g></svg>`;

export const gardenScene = () => `<svg viewBox="0 0 390 470" role="group" aria-label="A frangipani branch with butterflies resting on it">
<rect width="390" height="470" fill="url(#sky)"/><g class="night-only">${star(210, 66, .8)}${star(262, 128, .55)}${star(352, 44, .8)}${star(28, 178, .6)}</g>
<path d="M0 330C70 270 130 300 190 285C260 268 320 215 390 240V470H0Z" style="fill:var(--far)"/>
<path d="M0 400C60 350 150 385 220 372C290 360 340 320 390 330V470H0Z" style="fill:var(--mid)"/>
<path d="M392 432C330 410 292 380 244 352C196 326 150 322 92 280" fill="none" style="stroke:var(--stem2)" stroke-width="17" stroke-linecap="round"/>
<path d="M392 428C330 406 292 376 244 348C196 322 150 318 92 277" fill="none" style="stroke:var(--stem)" stroke-width="11" stroke-linecap="round"/>
<path d="M262 358C276 310 282 270 306 226" fill="none" style="stroke:var(--stem)" stroke-width="10" stroke-linecap="round"/>
<use href="#lf" transform="translate(300 236) rotate(-62) scale(.86)"/><use href="#lf" transform="translate(304 240) rotate(18) scale(.78)"/><use href="#lf" transform="translate(298 244) rotate(-128) scale(.9 -.9)"/>
<use href="#lf" transform="translate(98 284) rotate(-108) scale(.82)"/><use href="#lf" transform="translate(94 286) rotate(168) scale(.86)"/><use href="#lf" transform="translate(100 290) rotate(96) scale(.9)"/><use href="#lf" transform="translate(216 340) rotate(70) scale(.8)"/><use href="#lf" transform="translate(318 402) rotate(-22) scale(.7)"/>
<path d="M100 280L128 236M302 232L290 188" fill="none" style="stroke:var(--stem)" stroke-width="5" stroke-linecap="round"/>
<use href="#bud" transform="translate(128 238) rotate(24)"/><use href="#bud" transform="translate(290 190) rotate(-14) scale(.9)"/>
<use href="#flower" transform="translate(96 284) rotate(-14) scale(1.06)"/><use href="#flower" transform="translate(312 246) rotate(20) scale(.98)"/><use href="#flower" transform="translate(156 330) rotate(40) scale(.72)"/>
<g transform="translate(262 372)"><g id="chr"><path d="M0 0V10" stroke="#8a6a3a" stroke-width="2"/><path d="M0 8C12 12 13 34 0 50C-13 34-12 12 0 8Z" fill="#a9cf6a"/><path d="M0 8C12 12 13 34 0 50C5 36 6 20 0 8Z" fill="#7fae4c"/><path d="M-9 19Q0 24 9 19" stroke="#ffd95e" stroke-width="2.4" fill="none"/></g></g>
<g id="bfs"></g></svg>`;

export const aboutScene = () => `<svg viewBox="0 0 390 230" aria-hidden="true"><rect width="390" height="230" fill="url(#sky)"/><path d="M0 178Q110 128 220 168T390 140V230H0Z" style="fill:var(--far)"/><path d="M0 212Q120 172 240 204T390 186V230H0Z" style="fill:var(--mid)"/><path d="M396 96Q350 118 306 142" fill="none" style="stroke:var(--stem)" stroke-width="10" stroke-linecap="round"/><use href="#lf" transform="translate(312 140) rotate(150) scale(.8)"/><use href="#lf" transform="translate(308 140) rotate(66) scale(.66)"/><use href="#lf" transform="translate(330 128) rotate(-70) scale(.74)"/><use href="#flower" transform="translate(304 144) rotate(12) scale(1.02)"/></svg>`;

// Rolling hills used behind page headers.
export const hills = () => `<svg class="hills" viewBox="0 0 390 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30Q90-6 200 22T390 10V60H0Z" style="fill:var(--far)" opacity=".7"/><path d="M0 48Q110 16 230 42T390 30V60H0Z" style="fill:var(--sheet)"/></svg>`;

// A vine that grows along with progress.
const LEAVES = [[34, 25, -50], [76, 20, 40], [118, 25, -46], [160, 20, 44], [202, 25, -50], [244, 20, 40]];
const VINE = 'M6 26C40 10 60 10 92 22S150 34 182 22S240 10 278 22';
export const vine = p => `<svg class="vine" viewBox="0 0 300 48" style="--p:${p}" aria-hidden="true"><path class="track" d="${VINE}" pathLength="100"/><path class="grow" d="${VINE}" pathLength="100"/>${LEAVES.map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.17)"><use class="vl ${p >= (i + 1) * 14 ? 'on' : ''}" data-at="${(i + 1) * 14}" href="#lf"/></g>`).join('')}<g transform="translate(280 23) scale(.36)"><use class="vl vf ${p >= 100 ? 'on' : ''}" data-at="100" href="#flower"/></g></svg>`;
export const growVine = (el, p) => { if (!el) return; el.style.setProperty('--p', p); $$('.vl', el).forEach(l => l.classList.toggle('on', p >= +l.dataset.at)); };

/* ---------- activity pictures, 64 by 64 ---------- */
const y = '#ffd23f', c = '#ea7a5d', cd = '#b85a45', g = '#5aa267', gd = '#33734a', w = '#fffdf4', b = '#5ab0ff', bd = '#1557c9', p = '#a779dc', o = '#b0723f', od = '#7c4a26', k = '#22352c', cr = '#ffe9a8';
const line = (d, col = k, sw = 2.4) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const PICS = {
  book: `<path d="M32 17C24 10 13 10 6 13V50C14 47 24 48 32 54Z" fill="${w}"/><path d="M32 17C40 10 51 10 58 13V50C50 47 40 48 32 54Z" fill="${cr}"/>${line('M32 17V54M6 13V50C14 47 24 48 32 54C40 48 50 47 58 50V13')}${line('M12 21Q19 20 26 24M12 29Q19 28 26 32M38 24Q45 20 52 21', gd, 2)}<path d="M44 10V32L48.5 28L53 32V11Z" fill="${c}"/>`,
  wand: `<path d="M12 56L40 24L44 28L17 60Z" fill="${od}"/><path d="M34 31L40 24L44 28L38 35Z" fill="${y}"/><path d="M48 6Q49 15 58 16Q49 17 48 26Q47 17 38 16Q47 15 48 6Z" fill="${y}"/><path d="M24 8Q24.6 13 30 14Q24.6 15 24 20Q23.4 15 18 14Q23.4 13 24 8Z" fill="${w}"/><circle cx="55" cy="36" r="2.6" fill="${c}"/><circle cx="14" cy="28" r="2.2" fill="${b}"/>`,
  brush: `<path d="M8 40C8 24 22 12 38 14C52 16 60 28 56 36C52 43 44 36 40 42C37 48 44 54 34 56C20 58 8 52 8 40Z" fill="${w}" stroke="${k}" stroke-width="2.4"/><circle cx="20" cy="34" r="4.5" fill="${c}"/><circle cx="29" cy="24" r="4.5" fill="${y}"/><circle cx="42" cy="25" r="4.5" fill="${b}"/><circle cx="22" cy="46" r="4.5" fill="${g}"/><path d="M57 6L38 36L34 40L36 33L53 4Z" fill="${o}"/>`,
  fish: `<path d="M44 32L58 20Q55 32 58 44Z" fill="${c}"/><path d="M6 33C14 16 36 14 47 32C36 50 14 49 6 33Z" fill="${y}" stroke="${k}" stroke-width="2.4"/><path d="M24 20Q30 32 24 45" stroke="${c}" stroke-width="5" fill="none"/><path d="M35 23Q39 32 35 42" stroke="${c}" stroke-width="4" fill="none"/><circle cx="15" cy="30" r="2.6" fill="${k}"/><circle cx="10" cy="14" r="2.5" fill="none" stroke="${b}" stroke-width="2"/><circle cx="17" cy="8" r="1.8" fill="none" stroke="${b}" stroke-width="2"/>`,
  paw: `<path d="M32 30C42 30 52 42 50 50C48 58 39 54 32 54S16 58 14 50C12 42 22 30 32 30Z" fill="${o}"/><ellipse cx="11" cy="30" rx="6" ry="8" fill="${o}" transform="rotate(-24 11 30)"/><ellipse cx="24" cy="17" rx="6.5" ry="9" fill="${o}" transform="rotate(-8 24 17)"/><ellipse cx="40" cy="17" rx="6.5" ry="9" fill="${o}" transform="rotate(8 40 17)"/><ellipse cx="53" cy="30" rx="6" ry="8" fill="${o}" transform="rotate(24 53 30)"/><path d="M23 45Q27 38 34 38" fill="none" stroke="${cr}" stroke-width="3.4" stroke-linecap="round"/>`,
  bloom: `<path d="M32 60V34" stroke="${gd}" stroke-width="4" stroke-linecap="round"/><path d="M32 54C22 54 16 48 14 42C24 41 31 46 32 54ZM32 50C41 50 47 45 50 38C40 38 33 42 32 50Z" fill="${g}"/><use href="#flower" transform="translate(32 24) scale(.46)"/>`,
  paddle: `<path d="M12 12C22 2 40 8 44 20C47 30 42 37 36 40L20 24Z" fill="${c}"/><path d="M8 26C6 20 8 15 12 12L41 38C36 43 28 45 20 40C14 37 10 32 8 26Z" fill="${c}" stroke="${cd}" stroke-width="1.5"/><path d="M34 40L40 34L58 52Q59 58 53 58Z" fill="${o}"/>${line('M29 43L43 30', cd, 3)}<circle cx="52" cy="16" r="6" fill="${w}" stroke="${k}" stroke-width="2"/>`,
  shuttle: `<path d="M26 40L8 14L18 16L22 8L30 15L38 8L42 16L52 14L38 40Z" fill="${w}" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/>${line('M29 38L22 14M35 38L40 14M32 38V18M17 26Q32 31 45 26', g, 1.8)}<path d="M25 39H39Q41 54 32 56Q23 54 25 39Z" fill="${c}"/>${line('M25 44Q32 47 39 44', w, 2.2)}`,
  chess: `<path d="M18 54H48V59H16V54Z" fill="${k}"/><path d="M20 53C20 42 30 38 30 30L20 34L14 29L24 14L26 7L33 12C44 14 49 26 46 53Z" fill="${w}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>${line('M37 17C42 24 43 36 41 50', o, 2.6)}<circle cx="27" cy="20" r="2" fill="${k}"/>`,
  hill: `<circle cx="48" cy="15" r="7" fill="${y}"/><path d="M2 54L24 16L38 38L44 30L62 54Z" fill="${g}"/><path d="M24 16L16 30L22 28L26 33L33 30Z" fill="${w}"/><path d="M24 54L44 30L62 54Z" fill="${gd}"/>`,
  walk: `<path d="M4 56C16 44 28 50 30 40C32 32 20 32 24 24" fill="none" stroke="${cr}" stroke-width="8" stroke-linecap="round"/><path d="M48 58V36" stroke="${o}" stroke-width="5" stroke-linecap="round"/><path d="M48 8C62 10 62 40 48 42C34 40 34 10 48 8Z" fill="${g}"/><path d="M48 8C62 10 62 40 48 42C54 32 54 16 48 8Z" fill="${gd}"/><path d="M20 10A10 10 0 1 0 28 22A9 9 0 0 1 20 10Z" fill="${y}"/>`,
  plane: `<path d="M4 34L58 8L42 54L28 40Z" fill="${w}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/><path d="M58 8L28 40L27 54L34 46" fill="${b}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>${line('M6 52Q12 46 18 48', c, 2.6)}`,
  dance: `<circle cx="33" cy="10" r="5.5" fill="${o}"/><path d="M28 17H38L40 32H26Z" fill="${c}"/><path d="M26 31H40C44 40 54 46 56 52C42 60 22 60 8 52C10 46 22 40 26 31Z" fill="${p}"/><path d="M10 48Q32 58 54 48" stroke="${y}" stroke-width="3" fill="none"/>${line('M29 19L16 24L14 10M37 19L48 26L54 14', o, 3.6)}<path d="M14 3V11M54 7V15" stroke="${y}" stroke-width="3.6" stroke-linecap="round"/>`,
  music: `<path d="M22 14L52 8V42" fill="none" stroke="${k}" stroke-width="4" stroke-linejoin="round"/><path d="M22 14V48" stroke="${k}" stroke-width="4"/><path d="M22 15L52 9V18L22 24Z" fill="${c}"/><ellipse cx="16" cy="49" rx="8" ry="6" fill="${k}"/><ellipse cx="46" cy="43" rx="8" ry="6" fill="${k}"/>`,
  guitar: `<path d="M38 22L54 6L59 11L43 27Z" fill="${od}"/><path d="M34 22C40 22 44 28 42 33C40 38 41 40 38 46C32 58 14 60 8 50C3 40 10 32 18 30C24 29 26 22 34 22Z" fill="${o}"/><circle cx="26" cy="40" r="6" fill="${k}"/>${line('M20 46L50 14', cr, 1.6)}${line('M15 44L22 51', k, 3)}`,
  film: `<path d="M8 26H56V54Q56 57 53 57H11Q8 57 8 54Z" fill="${k}"/><path d="M7 16L53 6L55 16L9 26Z" fill="${w}"/><path d="M14 14.5L22 23L30 21.3L22 13ZM32 10.7L40 19L48 17.3L40 9Z" fill="${c}"/><path d="M26 34L42 42L26 50Z" fill="${y}"/>`,
  tv: `<path d="M22 4L32 15L43 5" fill="none" stroke="${k}" stroke-width="3" stroke-linecap="round"/><rect x="5" y="14" width="54" height="38" rx="9" fill="${c}"/><rect x="11" y="20" width="33" height="26" rx="6" fill="${w}"/><path d="M27 41C16 34 18 26 23 26Q26 26 27.5 29Q29 26 32 26C37 26 39 34 27 41Z" fill="${b}"/><circle cx="51.5" cy="26" r="3" fill="${y}"/><circle cx="51.5" cy="36" r="3" fill="${y}"/>${line('M18 53L15 59M46 53L49 59', k, 3)}`,
  clip: `<path d="M12 8L40 40M52 8L24 40" stroke="${k}" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="48" r="8" fill="none" stroke="${c}" stroke-width="5"/><circle cx="46" cy="48" r="8" fill="none" stroke="${c}" stroke-width="5"/><circle cx="32" cy="31" r="2.5" fill="${y}"/>`,
  camera: `<path d="M22 14H42L46 20H54Q59 20 59 25V48Q59 53 54 53H10Q5 53 5 48V25Q5 20 10 20H18Z" fill="${k}"/><path d="M5 28H59V38H5Z" fill="${c}"/><circle cx="32" cy="35" r="13" fill="${w}"/><circle cx="32" cy="35" r="9" fill="${b}"/><circle cx="29" cy="32" r="3" fill="${w}"/><circle cx="51" cy="25" r="2" fill="${y}"/>`,
  waffle: `<rect x="8" y="12" width="48" height="44" rx="12" fill="${o}"/><rect x="11" y="13" width="42" height="39" rx="10" fill="#efb75c"/>${line('M25 15V50M39 15V50M13 26H51M13 39H51', o, 3.2)}<path d="M20 14Q32 6 45 14Q46 22 42 23Q39 24 38 31Q36 35 34 31Q33 24 29 25Q20 24 20 14Z" fill="${od}"/><rect x="28" y="7" width="11" height="9" rx="2.5" fill="${w}" transform="rotate(12 33 11)"/>`,
  pot: `<path d="M20 6Q16 11 20 16M32 4Q28 9 32 14M44 6Q40 11 44 16" fill="none" stroke="${w}" stroke-width="3" stroke-linecap="round"/><path d="M9 26H55V44Q55 57 42 57H22Q9 57 9 44Z" fill="${c}"/><path d="M6 21H58V28H6Z" fill="${cd}" stroke="${cd}" stroke-width="2" stroke-linejoin="round"/><path d="M32 36C24 36 22 43 32 50C42 43 40 36 32 36Z" fill="${y}"/>`,
  cup: `<path d="M24 5Q19 11 24 17M36 5Q31 11 36 17" fill="none" stroke="${g}" stroke-width="3" stroke-linecap="round"/><path d="M46 28H51Q58 28 58 35T50 43H46" fill="none" stroke="${c}" stroke-width="5"/><path d="M9 23H49V40Q49 54 35 54H23Q9 54 9 40Z" fill="${w}" stroke="${k}" stroke-width="2.4"/><path d="M11 30H47V24H11Z" fill="${o}"/><path d="M4 58H54" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  moon: `<path d="M40 8A24 24 0 1 0 56 42A20 20 0 0 1 40 8Z" fill="${y}"/><path d="M28 30Q31 33 34 30M22 42Q29 47 34 42" fill="none" stroke="${o}" stroke-width="2.4" stroke-linecap="round"/><path d="M46 14H54L46 23H54M55 26H60L55 32H60" fill="none" stroke="${p}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  sum: `<rect x="6" y="8" width="52" height="42" rx="6" fill="${gd}" stroke="${o}" stroke-width="4"/><path d="M27 18Q22 16 21.5 23L20 36Q19 42 14 40" fill="none" stroke="${w}" stroke-width="3" stroke-linecap="round"/>${line('M32 25L42 36M42 25L32 36', y, 3)}${line('M48 22V38M53 18Q47 14 46 20', w, 2.4)}${line('M20 54L16 60M44 54L48 60', o, 4)}`,
  code: `<rect x="5" y="10" width="54" height="38" rx="6" fill="${k}"/>${line('M22 21L13 29L22 37M42 21L51 29L42 37', y, 3.6)}${line('M35 18L29 40', c, 3.6)}<path d="M2 50H62L58 56H6Z" fill="${o}"/>`,
  star: `<path d="M10 46L38 22L46 32L16 52Z" fill="${p}"/><path d="M36 20L42 15L53 29L46 34Z" fill="${k}"/><path d="M26 44L18 60M30 42L38 60" stroke="${od}" stroke-width="4" stroke-linecap="round"/><path d="M18 6Q19 15 28 16Q19 17 18 26Q17 17 8 16Q17 15 18 6Z" fill="${y}"/><circle cx="55" cy="10" r="3" fill="${y}"/><circle cx="50" cy="48" r="2.5" fill="${w}"/>`,
  flask: `<path d="M25 6H39V24L55 50Q58 58 50 58H14Q6 58 9 50L25 24Z" fill="${w}" stroke="${k}" stroke-width="2.4"/><path d="M19 38H45L52 50Q54 55 49 55H15Q10 55 12 50Z" fill="${b}"/><circle cx="26" cy="46" r="3.5" fill="${w}"/><circle cx="37" cy="49" r="2.5" fill="${w}"/><circle cx="33" cy="32" r="2.5" fill="${b}"/>${line('M22 6H42', k, 4)}`,
  puzzle: `<path d="M8 20H22C18 10 34 10 30 20H44V34C54 30 54 46 44 42V56H30C34 46 18 46 22 56H8V42C18 46 18 30 8 34Z" fill="${b}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="54" cy="12" r="4" fill="${y}"/>`,
  talk: `<path d="M6 10H40Q46 10 46 16V32Q46 38 40 38H22L11 47V38Q6 38 6 32V16Q6 10 6 10Z" fill="${w}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 24Q59 24 59 30V44Q59 50 54 50V58L44 50H30Q25 50 25 44" fill="${y}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>${line('M15 20H37M15 28H30', g, 3)}`,
  pen: `<path d="M8 8H46V58H8Z" fill="${w}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>${line('M15 20H38M15 29H34M15 38H26', b, 2.4)}<path d="M56 18L62 24L38 50L29 53L32 44Z" fill="${c}"/><path d="M32 44L38 50L29 53Z" fill="${cr}"/>`,
  bike: `<circle cx="15" cy="42" r="12" fill="none" stroke="${k}" stroke-width="3.4"/><circle cx="49" cy="42" r="12" fill="none" stroke="${k}" stroke-width="3.4"/><path d="M15 42L25 24H42L31 42ZM25 24L31 42M42 24L49 42M42 24L40 16H47M21 20H29" fill="none" stroke="${c}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>`,
  leaf: `<path d="M10 54C6 28 24 8 56 8C58 40 38 58 14 50Z" fill="${g}"/><path d="M10 54C18 40 34 22 56 8C58 40 38 58 14 50Z" fill="${gd}"/>${line('M7 59C16 42 30 28 46 18M22 38V26M30 31V19M24 37L38 40M33 28L46 30', '#a9d68f', 2.2)}`,
  heart: `<path d="M32 56C4 38 6 12 21 12Q29 12 32 21Q35 12 43 12C58 12 60 38 32 56Z" fill="${c}"/><path d="M16 24Q17 18 23 18" fill="none" stroke="${w}" stroke-width="3.4" stroke-linecap="round"/>`,
  spark: `<path d="M28 6Q31 29 54 32Q31 35 28 58Q25 35 2 32Q25 29 28 6Z" fill="${y}"/><path d="M52 6Q53 13 60 14Q53 15 52 22Q51 15 44 14Q51 13 52 6Z" fill="${c}"/><path d="M50 44Q51 50 57 51Q51 52 50 58Q49 52 43 51Q49 50 50 44Z" fill="${b}"/>`,
  sun: `<circle cx="32" cy="32" r="13" fill="${y}"/>${line('M32 5V12M32 52V59M5 32H12M52 32H59M13 13L18 18M46 46L51 51M51 13L46 18M18 46L13 51', c, 4)}`,
  boat: `<path d="M6 40H58L48 54H16Z" fill="${c}"/><path d="M32 40V6L52 32H32Z" fill="${w}" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 34V14L12 34Z" fill="${y}"/>${line('M4 60Q11 55 18 60T32 60T46 60T60 60', b, 3)}`,
  dice: `<rect x="6" y="20" width="36" height="36" rx="8" fill="${w}" stroke="${k}" stroke-width="2.4" transform="rotate(-8 24 38)"/><circle cx="16" cy="31" r="3" fill="${k}"/><circle cx="24" cy="38" r="3" fill="${k}"/><circle cx="32" cy="45" r="3" fill="${k}"/><rect x="36" y="6" width="22" height="22" rx="5" fill="${c}" transform="rotate(14 47 17)"/><circle cx="43" cy="13" r="2" fill="${w}"/><circle cx="51" cy="21" r="2" fill="${w}"/>`,
};
export const pic = (id, cls = '') => `<svg class="pic ${cls}" viewBox="0 0 64 64" aria-hidden="true">${PICS[id] || PICS.spark}</svg>`;

/* ---------- interface icons, 24 by 24 ---------- */
const UI = {
  bulb: 'M9.5 18H14.5M10.5 21H13.5M12 3A6 6 0 0 0 8.4 13.8Q9.5 14.8 9.5 15.6H14.5Q14.5 14.8 15.6 13.8A6 6 0 0 0 12 3',
  home: 'M4 11L12 4L20 11V20H14.5V14.5H9.5V20H4Z', things: 'M5 4H10V20H5ZM10 6H15V20H10ZM15.5 7.5L19 6.5L21 19L17.5 20Z',
  compass: 'M12 3A9 9 0 1 0 12 21A9 9 0 0 0 12 3M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5Z', garden: 'M12 21V12M12 17Q7 17 5.5 13Q11 12 12 17M12 15Q17 15 18.5 11Q13 10 12 15M12 10A3.5 3.5 0 1 1 12 3A3.5 3.5 0 0 1 12 10',
  plus: 'M12 5V19M5 12H19', search: 'M10.5 4A6.5 6.5 0 1 0 10.5 17A6.5 6.5 0 0 0 10.5 4M15.5 15.5L20 20', heart: 'M12 20C2 13.5 3 5 8 5Q11 5 12 8.5Q13 5 16 5C21 5 22 13.5 12 20Z',
  gear: 'M4 7H13M17 7H20M4 17H7M11 17H20M15 4.8A2.2 2.2 0 1 0 15 9.2A2.2 2.2 0 0 0 15 4.8M9 14.8A2.2 2.2 0 1 0 9 19.2A2.2 2.2 0 0 0 9 14.8', back: 'M14.5 5L7.5 12L14.5 19', next: 'M9.5 5L16.5 12L9.5 19', more: 'M5.5 12H5.6M12 12H12.1M18.5 12H18.6',
  play: 'M8 5L19 12L8 19Z', pause: 'M8.5 5V19M15.5 5V19', stop: 'M7 7H17V17H7Z', check: 'M5 12.5L10 17.5L19.5 7', x: 'M6 6L18 18M18 6L6 18', filter: 'M4 6H20M7 12H17M10 18H14',
  grid: 'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z', list: 'M4 6H20M4 12H20M4 18H20', trash: 'M5 7H19M9 7V4H15V7M7 7L8 20H16L17 7', edit: 'M4 20L5 15.5L16 4.5L19.5 8L8.5 19Z', box: 'M4 5H20V9H4ZM5.5 9V19H18.5V9M10 13H14',
  link: 'M10 14L14 10M8.5 11.5L6 14A3.5 3.5 0 0 0 11 19L13 16.5M15.5 12.5L18 10A3.5 3.5 0 0 0 13 5L11 7.5', clock: 'M12 3.5A8.5 8.5 0 1 0 12 20.5A8.5 8.5 0 0 0 12 3.5M12 7.5V12L15 14', up: 'M12 19V5M6 11L12 5L18 11', down: 'M12 5V19M6 13L12 19L18 13',
  shuffle: 'M4 7H7C12 7 12 17 17 17H20M17 14L20 17L17 20M4 17H7C8.5 17 9.5 16 10.5 14.5M13.5 9.5C14.5 8 15.5 7 17 7H20M17 4L20 7L17 10', note: 'M5 4H19V14L13 20H5ZM19 14H13V20M8.5 8.5H15.5M8.5 12H12', album: 'M6 6H20V20H6ZM3 17V3H17M9 17L12.5 12L15 15L16.5 13.5L18 17Z', camera: 'M4 8H8L9.5 5.5H14.5L16 8H20V18.5H4ZM12 10A3 3 0 1 0 12 16A3 3 0 0 0 12 10',
  seed: 'M12 20V13M12 13C8 13 6 10 6 6C10 6 12 9 12 13M12 15C15 15 18 13 18 10C14.5 10 12 12 12 15', leaf: 'M5 19C4 10 10 5 19 5C20 14 14 20 7 17M5 19Q9 13 14 10', bfly: 'M12 7V18M12 10C10 4 4 4 4 8C4 12 8 12.5 12 12C16 12.5 20 12 20 8C20 4 14 4 12 10M12 12C8 13 6 15 7 18C9 20 11.5 17 12 14C12.5 17 15 20 17 18C18 15 16 13 12 12',
};
export const ui = n => `<svg class="ui ui-${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="${UI[n]}"/></svg>`;
