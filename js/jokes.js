import { $, $$, flutter, figure } from './art.js';
/* What the butterfly does when it is tapped too much. Each joke starts and ends with it resting on its flower. */
const NS = 'http://www.w3.org/2000/svg';
const wait = ms => new Promise(r => setTimeout(r, ms));
const soft = u => u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2, late = u => 1 - (1 - u) ** 2.4, drop = u => u * u * (1.6 - .6 * u), even = u => u;
const css = p => `translate(${p.x}px,${p.y}px) rotate(${p.r}deg) scale(${p.s})`;

const stage = (fly, home) => {
  const make = (html, before) => { const g = document.createElementNS(NS, 'g'); g.innerHTML = html; g.style.pointerEvents = 'none'; before ? fly.before(g) : fly.parentNode?.append(g); return g; };
  const ws = () => $$('.w', fly);
  let pose, moves = [], folds = [], beating = 0;
  const m = new DOMMatrix(getComputedStyle(fly).transform);
  pose = { x: m.e, y: m.f, r: Math.atan2(m.b, m.a) * 180 / Math.PI, s: Math.hypot(m.a, m.b) };
  const T = {
    make, fly, home, wait, get pose() { return pose; },
    // f(u) gives the pose at each moment, so every path is one continuous curve.
    run: async (f, ms) => {
      const N = Math.max(8, Math.round(ms / 45)), k = [];
      for (let i = 0; i <= N; i++) k.push({ transform: css({ ...pose, ...f(i / N) }) });
      const end = { ...pose, ...f(1) }, a = fly.animate(k, { duration: ms, fill: 'forwards' });
      moves.push(a); pose = end; await a.finished.catch(() => {});
    },
    to: (p, ms, ease = soft, bend = [0, 0]) => { const a = { ...pose }, b = { ...pose, ...p }; return T.run(u => { const t = ease(u), q = Math.sin(Math.PI * t); return { x: a.x + (b.x - a.x) * t + bend[0] * q, y: a.y + (b.y - a.y) * t + bend[1] * q, r: a.r + (b.r - a.r) * t, s: a.s + (b.s - a.s) * t }; }, ms); },
    wobble: (deg, times, ms) => { const r = pose.r; return T.run(u => ({ r: r + Math.sin(u * Math.PI * 2 * times) * deg * Math.sin(Math.PI * u) }), ms); },
    wings: (v, ms = 400) => Promise.all(ws().map(w => { const from = new DOMMatrix(getComputedStyle(w).transform).a; w.style.animation = 'none'; const a = w.animate([{ transform: `scaleX(${from})` }, { transform: `scaleX(${v})` }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' }); folds.push(a); return a.finished.catch(() => {}); })),
    beat: (ms, speed = 150) => { flutter(fly, ms, speed); beating = Date.now() + ms + 1350; folds.forEach(a => a.cancel()); folds = []; },
    // Let a last flutter settle by itself; cutting it short would make the wings jump.
    end: async () => { if (beating > Date.now()) await wait(beating - Date.now()); else await T.wings(1, 500); fly.style.transform = css(home); moves.forEach(a => a.cancel()); folds.forEach(a => a.cancel()); ws().forEach(w => w.style.animation = ''); },
  };
  return T;
};
const fade = (e, to, ms) => { const a = e.animate([{ opacity: getComputedStyle(e).opacity }, { opacity: to }], { duration: ms, easing: 'ease-in-out' }); e.style.opacity = to; return a.finished.catch(() => {}); };
const begin = T => T.to({ ...T.home, r: T.home.r }, 420);

/* small pieces */
const sadRain = (T, x, y) => {
  const dim = T.make('<rect width="390" height="330" fill="#28465e"/>', true), c = T.make(`<g transform="translate(${x} ${y})"><g class="rain">${[-30, -18, -6, 6, 18, 30].map((d, i) => `<path d="M${d} 20v8" stroke="#4a9be0" stroke-width="3" stroke-linecap="round" data-i="${i}"/>`).join('')}</g><path d="M-34 18C-52 18-52-6-34-7C-32-24-8-28 0-14C10-24 32-18 30-4C48-4 48 18 32 18Z" fill="#aebfcd"/><path d="M-34 18C-46 18-50 8-44 1C-38 10-20 11-6 8C10 13 30 12 42 4C44 12 40 18 32 18Z" fill="#8ea3b5"/></g>`);
  dim.style.opacity = 0; c.style.opacity = 0;
  $$('.rain path', c).forEach((p, i) => p.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .75 }, { transform: 'translateY(46px)', opacity: 0 }], { duration: 760, delay: (i * 293) % 760 - 760, iterations: Infinity }));
  c.animate([{ transform: 'translateX(26px)' }, { transform: 'none' }], { duration: 1200, easing: 'cubic-bezier(.2,.7,.2,1)' });
  fade(dim, .22, 1000); fade(c, 1, 900);
  return async () => { fade(dim, 0, 1100); await fade(c, 0, 900); dim.remove(); c.remove(); };
};
// One suspicious eye, drawn on the head and carried along with the butterfly.
const eye = T => {
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = '<g class="lid"><circle r="6.4" fill="#fff" stroke="#1b2036" stroke-width="1.4"/><circle class="pupil" r="2.7" fill="#1b2036"/></g>';
  g.setAttribute('transform', 'translate(0 -7)'); T.fly.append(g);
  const lid = $('.lid', g), pup = $('.pupil', g);
  lid.style.transform = 'scaleY(0)';
  const go = (e, t, ms) => { const a = e.animate([{ transform: getComputedStyle(e).transform }, { transform: t }], { duration: ms, easing: 'ease-in-out' }); e.style.transform = t; return a.finished.catch(() => {}); };
  return { open: () => go(lid, 'scaleY(1)', 260), half: () => go(lid, 'scaleY(.35)', 260), shut: () => go(lid, 'scaleY(0)', 200), look: x => go(pup, `translateX(${x}px)`, 330), gone: () => g.remove() };
};
const steam = (T, side) => {
  const { x, y } = T.pose, g = T.make('<circle r="5"/><circle cx="6" cy="-4" r="4"/><circle cx="-5" cy="-3" r="3.4"/>');
  g.setAttribute('fill', '#fff');
  g.animate([{ transform: `translate(${x + side * 14}px,${y - 20}px) scale(.3)`, opacity: 0 }, { opacity: .95, offset: .25 }, { transform: `translate(${x + side * 52}px,${y - 62}px) scale(1.7)`, opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => g.remove();
};
const home = async (T, ms = 1700, bend = [-40, -60]) => { T.beat(ms, 160); await T.to({ ...T.home, r: T.home.r + 360 * Math.round((T.pose.r - T.home.r) / 360) }, ms, late, bend); };
// Tumble like a falling leaf and come to rest on its back in the grass.
const fall = async (T, x, y, ms) => { const a = { ...T.pose }; T.wings(.62, 500); await T.run(u => { const t = drop(u); return { x: a.x + (x - a.x) * soft(u) + Math.sin(u * Math.PI * 3) * 16 * (1 - u), y: a.y + (y - a.y) * t, r: a.r + (-184 - a.r) * soft(u) + Math.sin(u * Math.PI * 4) * 9 * (1 - u), s: a.s + (1.32 - a.s) * u }; }, ms); await T.run(u => ({ y: y - Math.sin(u * Math.PI) * 6 * (1 - u * .4) }), 300); };

/* A. Faints, gets rained on, checks whether anyone is sorry. */
const drama = async T => {
  await begin(T); T.wings(1, 200);
  await T.wobble(17, 3, 1200);
  await T.to({ y: T.home.y - 14, r: T.home.r - 20 }, 380, late);
  await fall(T, 196, 236, 1350);
  await T.wobble(7, 3, 600);
  const dry = sadRain(T, 192, 166);
  await wait(3100);
  const e = eye(T);
  await e.open(); await wait(350); await e.look(3); await wait(450); await e.look(-3); await wait(550); await e.look(0); await e.half(); await wait(700); await e.shut(); e.gone();
  dry(); await T.wobble(13, 4, 750);
  await home(T); 
};
/* B. Turns red, lets off steam, turns its back. Further taps are refused. */
const grumpy = async (T, taps) => {
  await begin(T);
  const red = document.createElementNS(NS, 'g');
  red.innerHTML = `<g transform="scale(.43)">${figure('watch')}</g>`; red.style.opacity = 0; T.fly.append(red);
  const brow = document.createElementNS(NS, 'g');
  brow.innerHTML = '<circle cx="-4.6" cy="-8" r="4" fill="#fff" stroke="#300f17" stroke-width="1"/><circle cx="4.6" cy="-8" r="4" fill="#fff" stroke="#300f17" stroke-width="1"/><circle cx="-3.7" cy="-7" r="1.7" fill="#300f17"/><circle cx="3.7" cy="-7" r="1.7" fill="#300f17"/><path d="M-10-14.5L-1.5-9.5M10-14.5L1.5-9.5" stroke="#300f17" stroke-width="2.6" stroke-linecap="round"/>';
  brow.style.opacity = 0; T.fly.append(brow);
  $$('.w', red).forEach(w => w.style.animation = 'none');
  T.wings(1, 300); fade(red, 1, 900); fade(brow, 1, 500);
  await T.to({ s: T.home.s * 1.2, r: 0 }, 800, late);
  for (let i = 0; i < 3; i++) { steam(T, -1); steam(T, 1); const s = T.pose.s; T.wings(.72, 200).then(() => T.wings(1, 260)); await T.run(u => ({ s: s + Math.sin(u * Math.PI) * .12 }), 560); }
  await wait(250); fade(brow, 0, 450);
  await T.to({ r: 172, s: T.home.s * 1.06, y: T.home.y + 6 }, 900); await T.wings(.5, 500);
  // Sulking. A tap gets a small shake of the head and one puff.
  let calmAt = Date.now() + 4200, busy = false;
  taps.fn = () => { if (busy) return; busy = true; calmAt = Math.max(calmAt, Date.now() + 1900); steam(T, -1); steam(T, 1); T.wobble(9, 2, 520).then(() => busy = false); };
  while (Date.now() < calmAt || busy) await wait(120);
  taps.fn = null;
  T.wings(.9, 900); fade(red, 0, 1500);
  await T.to({ ...T.home, r: T.home.r + 360 }, 1700); red.remove(); brow.remove();
  await T.wings(.6, 260); await T.wings(1, 320);
};
/* C. Leaves in a huff, puts up a sign, peeks in, comes back. */
const storm = async T => {
  await begin(T);
  for (let i = 0; i < 2; i++) { T.wings(.45, 170).then(() => T.wings(1, 170)); await T.run(u => ({ y: T.home.y - Math.sin(u * Math.PI) * 11 }), 340); }
  await T.to({ r: 38 }, 320); T.beat(1100, 110);
  await T.to({ x: 470, y: 20, r: 62 }, 1050, drop, [-34, -34]);
  await wait(450);
  const sign = T.make('<g transform="translate(290 152)"><path d="M0 60V-8" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/><rect x="-46" y="-34" width="92" height="42" rx="8" fill="#fffaf0" stroke="#8a5a34" stroke-width="3.5"/><text text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="600" font-size="14" fill="#1d3d2c"><tspan x="0" y="-16">back in</tspan><tspan x="0" y="0">5 minutes</tspan></text></g>', true);
  sign.style.transformOrigin = '290px 210px';
  sign.animate([{ transform: 'scale(.2) rotate(-14deg)', opacity: 0 }, { transform: 'scale(1.05) rotate(4deg)', opacity: 1, offset: .55 }, { transform: 'scale(1) rotate(-2deg)', offset: .8 }, { transform: 'none' }], { duration: 900, easing: 'ease-in-out' });
  await wait(2600);
  await T.to({ x: -74, y: 226, r: 74, s: T.home.s }, 1);
  const e = eye(T); T.wings(.7, 300); await T.to({ x: 6, r: 62 }, 1000, late); await e.open(); await e.look(2); await wait(700); await e.look(-3); await wait(450); await e.shut(); e.gone();
  await T.to({ x: -74, r: 74 }, 650); await wait(900);
  sign.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.6)' }], { duration: 700, delay: 500, easing: 'ease-in', fill: 'forwards' }).onfinish = () => sign.remove();
  await home(T, 2100, [-10, -24]);
};
/* D. Dies, haunts briefly, starts over. */
const ghost = async T => {
  await begin(T); T.wings(1, 200);
  await T.wobble(15, 3, 1000);
  await fall(T, 196, 236, 1250); T.wings(.3, 700);
  const dry = sadRain(T, 192, 166);
  await wait(1000);
  const g = T.make(`<g transform="scale(.43)" style="filter:grayscale(1) brightness(1.7)">${figure('blue')}</g><ellipse class="ring" cy="-34" rx="13" ry="4.5" fill="none" stroke="#ffd23f" stroke-width="3"/>`), N = 50, k = [];
  for (let i = 0; i <= N; i++) { const u = i / N, t = soft(u); k.push({ transform: `translate(${196 + 74 * t + Math.sin(u * Math.PI * 3.2) * 18}px,${232 - 250 * t}px) rotate(${Math.sin(u * Math.PI * 3.2 + 1) * 9}deg) scale(${1.15 + .1 * u})`, opacity: u < .18 ? u / .18 * .82 : u > .72 ? (1 - u) / .28 * .82 : .82 }); }
  g.style.opacity = 0; g.classList.add('blue'); g.animate(k, { duration: 4600 }).onfinish = () => g.remove();
  await wait(1500); await fade(T.fly, 0, 1200);
  await wait(1600); dry(); await wait(700);
  const c = T.make('<g transform="translate(222 214)"><g class="shell"><path d="M0 0V8" stroke="#8a6a3a" stroke-width="2"/><path d="M0 6C12 10 13 32 0 48C-13 32-12 10 0 6Z" fill="#a9cf6a"/><path d="M0 6C12 10 13 32 0 48C5 34 6 18 0 6Z" fill="#7fae4c"/><path d="M-9 17Q0 22 9 17" stroke="#ffd95e" stroke-width="2.4" fill="none"/></g></g>');
  c.style.opacity = 0; await fade(c, 1, 700);
  await $('.shell', c).animate([0, 7, -8, 9, -9, 8, -5, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 1500, easing: 'ease-in-out' }).finished.catch(() => {});
  await T.to({ x: 222, y: 240, r: T.home.r, s: .25 }, 1); fade(T.fly, 1, 350); fade(c, 0, 700).then(() => c.remove());
  await home(T, 1800, [-46, -40]);
};
const JOKES = { drama, grumpy, storm, ghost };
export const NAMES = Object.keys(JOKES);

// Plays one at random, never the same one twice in a row. taps.fn hears any tapping that goes on meanwhile.
export const pickJoke = last => { const l = NAMES.filter(n => n !== last); return l[Math.floor(Math.random() * l.length)]; };
export const playJoke = async (name, fly, [x, y, r, s], taps) => {
  const T = stage(fly, { x, y, r, s });
  try { await JOKES[name](T, taps); } finally { taps.fn = null; await T.end(); }
};
