// The screens where an activity happens: the frame they share, the card decks, a word for every letter, and slow breaths.
// The bigger games add themselves to SCREENS from games.js.
import { $, $$, calm, ui, butterfly, flutter } from './art.js';
import * as M from './store.js';
import { DECKS, COUNTRIES, makeSums, sum } from './decks.js';
import { h, buzz, sheet, closeSheet, back, here, refresh, empty, on } from './shell.js';

export const state = k => M.S.play[k];
export const keep = (k, v) => { M.S.play[k] = v; M.save(); return v; };
export const drop = k => { delete M.S.play[k]; M.save(); };
export const SCREENS = {}; // kind: () => ({ title, right, html, foot, after })
export const HOW = {}; // kind: () => how to play it
const kindNow = () => here().split('/')[1];

export const ends = (again = 'Another') => `<div class="do-end"><button class="btn quiet" data-do="do-next">${ui('shuffle')} ${again}</button><button class="btn" data-do="do-done">I’m done</button></div>`;
// Shown when a game is over, in place of its buttons.
export const fin = (title, text = '') => `<div class="fin">${butterfly('blue')}<h2>${h(title)}</h2><p>${h(text || 'Another, or done?')}</p>${ends()}</div>`;

let quit = []; // things to stop when the screen changes
export const whenLeaving = f => quit.push(f);
const leave = () => { quit.forEach(f => f()); quit = []; };
addEventListener('hashchange', leave, true);

export const doing = kind => {
  leave();
  const deck = DECKS[kind], v = SCREENS[kind]?.() || (deck && deckView(kind, deck));
  if (!v) return { html: `<header class="top-bar"><button class="icon" data-do="do-back" aria-label="Back">${ui('back')}</button></header>` + empty(butterfly('blue'), 'Nothing here', 'That page does not exist.') };
  // Under the game, or above anything long that follows it.
  const how = HOW[kind] && v.right !== '' ? '<button class="text center-text" data-do="how">How to play</button>' : '', html = v.html.includes('<!--how-->') ? v.html.replace('<!--how-->', how) : v.html + how;
  return { bare: true, html: `<div class="do ${v.cls || ''}"><header class="top-bar"><button class="icon" data-do="do-back" aria-label="Back">${ui('back')}</button><h1 class="grow">${h(v.title)}</h1>${v.right || '<span style="width:44px"></span>'}</header>${html}</div>`, after: v.after };
};
on['do-back'] = () => { const id = here().split('/')[2]; back(M.act(id) ? 'a/' + id : 'home'); };
on['do-done'] = () => {
  const a = M.act(here().split('/')[2]);
  if (a && a.status !== 'archived') on.finish({ dataset: { id: a.id } }); else back();
};
export const NEXT = {};
on['do-next'] = () => { const k = kindNow(); buzz(); if (NEXT[k]) return NEXT[k](); if (DECKS[k]) { turn(k); refresh(); arrive(); } };

/* ---------- decks: nothing comes round again until everything has been seen ---------- */
const turn = k => {
  const n = DECKS[k].list.length, was = state(k);
  let left = (Array.isArray(was?.left) ? was.left : []).filter(i => Number.isInteger(i) && i >= 0 && i < n);
  if (!left.length) left = [...Array(n).keys()].filter(i => n < 2 || i !== was?.n);
  const at = left.splice(Math.floor(Math.random() * left.length), 1)[0];
  return keep(k, { n: at, left, open: 0 });
};
const arrive = () => { scrollTo(0, 0); const c = $('.slip'); if (c && !calm()) c.animate([{ opacity: 0, transform: 'translateY(26px) rotate(1.5deg)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
const said = (r, i) => `<li><small>${h(r[0])}</small><b lang="${i}" dir="auto">${h(r[1])}</b><span>${h(r[2])}</span></li>`;
const circles = () => `<svg class="rounds" viewBox="0 0 250 100" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<circle cx="${25 + i % 5 * 50}" cy="${26 + Math.floor(i / 5) * 48}" r="19"/>`).join('')}</svg>`;
const plot = c => {
  let d = '', pen = false;
  for (let i = 0; i <= 300; i++) { const x = -c.w + 2 * c.w * i / 300, y = 100 - c.fn(x) / c.h * 88; if (y < -40 || y > 240) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${(i).toFixed(0)} ${y.toFixed(1)}`; pen = true; }
  return `<svg class="plot" viewBox="0 0 300 200" role="img" aria-label="The curve"><path class="axis" d="M0 100H300M150 0V200"/><path class="line" d="${d}"/></svg>`;
};
const reveal = (o, steps) => `<div class="slip-foot">${o < steps.length ? `<button class="btn quiet" data-do="reveal">${steps[o]}</button>` : ''}</div>`;
const FACE = {
  topic: (x, d) => `<small class="lead">${h(d.l)}</small><h2 class="say-big">${h(x.t)}</h2>${d.art ? circles() : ''}${x.d ? `<p>${h(x.d)}</p>` : ''}`,
  riddle: (x, d, o) => `<p class="ask">${h(x.t)}</p>${o > 0 ? `<p class="hint"><b>Hint</b> ${h(x.hint)}</p>` : ''}${o > 1 ? `<p class="ans">${h(x.ans)}</p>` : ''}${reveal(o, ['Give me a hint', 'Show the answer'])}`,
  code: (x, d, o) => `<p class="ask">${h(x.t)}</p>${o > 0 ? `<p class="hint"><b>Hint</b> ${h(x.hint)}</p>` : ''}${o > 1 ? `<small class="lead">One way to do it, in Python</small><pre tabindex="0"><code>${h(x.code)}</code></pre>` : ''}${reveal(o, ['Give me a hint', 'Show an answer'])}`,
  curve: (x, d, o) => `<small class="lead">${h(d.l)}</small><h2 class="say-big">${h(x.t)}</h2>${o > 0 ? `<p class="hint"><b>Hint</b> ${h(x.hint)}</p>` : ''}${o > 1 ? `${plot(x)}<p>${h(x.ans)}</p>` : ''}${reveal(o, ['Give me a hint', 'Show the curve'])}`,
  twist: x => `<p class="twist">${h(x.t)}</p><p class="soft">Once slowly, once properly, then as fast as you dare.</p>`,
  word: x => `<h2 class="say-big">${h(x.t)}</h2><small class="lead">${h(x.say)}</small><p class="ask">${h(x.d)}</p><p class="soft">“${h(x.eg)}”</p>`,
  tell: x => `<h2>${h(x.t)}</h2><p>${h(x.d)}</p>`,
  poem: x => `<h2>${h(x.t)}</h2><small class="lead">${h(x.by)}</small><div class="poem">${x.text.split('\n').map(l => `<span>${h(l) || '&nbsp;'}</span>`).join('')}</div>`,
  guide: x => `<h2>${h(x.t)}</h2><ol class="how">${x.steps.map(s => `<li>${h(s)}</li>`).join('')}</ol>${x.d ? `<p class="soft">${h(x.d)}</p>` : ''}`,
  lang: x => `<h2>${h(x.name)}</h2><small class="lead" lang="${x.id}">${h(x.own)}</small><ul class="phrases">${x.rows.map(r => said(r, x.id)).join('')}</ul><p class="soft">${/[A-Z]{2}/.test(x.rows.map(r => r[2]).join()) ? 'Say the parts in capitals a little stronger. ' : ''}These are close guesses for English readers, not perfect ones.${x.note ? ' ' + h(x.note) : ''}</p>`,
  thanks: (x, d, o, n) => `<h2>Thank you, three ways</h2><ul class="phrases">${[0, 3, 7].map(k => d.list[(n + k) % d.list.length]).map(l => said([l.name, ...l.rows[1].slice(1)], l.id)).join('')}</ul><p class="soft">Say each one out loud until it feels natural.</p>`,
};
const deckView = (k, d) => {
  let s = state(k);
  if (!s || !d.list[s.n]) s = turn(k);
  const x = d.list[s.n], one = d.list.length < 2;
  return {
    title: d.h, html: `<article class="slip f-${d.how}">${FACE[d.how](x, d, s.open | 0, s.n)}</article>${d.how === 'lang' ? `<button class="text center-text" data-do="langs">${ui('list')} Choose a language</button>` : ''}
${one ? `<div class="do-end"><button class="btn wide" data-do="do-done">I’m done</button></div>` : ends()}`,
  };
};
on.reveal = () => {
  const s = state(kindNow()); if (!s) return;
  s.open = (s.open | 0) + 1; M.save(); buzz(8); refresh();
  const n = $$('.slip>.hint,.slip>.ans,.slip>pre,.slip>.plot').pop();
  if (n) { if (!calm()) n.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' }); n.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }
};
on.langs = () => sheet('Choose a language', `<div class="menu">${DECKS.langs.list.map((l, i) => `<button data-n="${i}"><b>${h(l.name)}</b><span class="soft" lang="${l.id}">${h(l.own)}</span></button>`).join('')}</div>`, d => $$('[data-n]', d).forEach(b => b.onclick = () => {
  const s = state('langs'), n = +b.dataset.n;
  keep('langs', { n, left: (s?.left || []).filter(i => i !== n), open: 0 }); closeSheet(); refresh(); arrive();
}));

/* ---------- ten sums ---------- */
const goodSums = s => Array.isArray(s?.list) && s.list.length === 10 && s.list.every(t => typeof t === 'string' && /^\d{1,3}(²| [+−×÷] \d{1,3}|% of \d{1,3})$/.test(t)) && Array.isArray(s.open);
NEXT.sums = () => { keep('sums', { list: makeSums().map(x => x.t), open: [] }); refresh(); arrive(); };
SCREENS.sums = () => {
  let s = state('sums');
  if (!goodSums(s)) s = keep('sums', { list: makeSums().map(x => x.t), open: [] });
  return { title: 'Ten sums', html: `<article class="slip"><p class="soft">Work each one out in your head, then tap it to check.</p><ol class="sums">${s.list.map((t, i) => `<li><button data-do="sum" data-i="${i}" aria-label="${h(t)}. ${s.open.includes(i) ? sum(t) : 'Show the answer'}"><span>${h(t)}</span><b>${s.open.includes(i) ? sum(t) : '='}</b></button></li>`).join('')}</ol></article>${ends('Ten more')}` };
};
on.sum = el => { const s = state('sums'), i = +el.dataset.i; if (!s.open.includes(i)) { s.open.push(i); M.save(); buzz(6); } $('b', el).textContent = sum(s.list[i]); el.setAttribute('aria-label', `${s.list[i]}. ${sum(s.list[i])}`); };

/* ---------- a word for every letter ---------- */
const SETS = { countries: 'Countries', animals: 'Animals', food: 'Food', films: 'Films and shows' };
const AZ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const lettersFor = set => AZ.filter(l => set !== 'countries' || l !== 'X');
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/^\s*the\s+/, '').replace(/[^a-z]/g, '');
const near = (a, b) => { // one slip of the finger apart
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (a[i] === b[i] && i < a.length) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
};
export const country = (said, letter) => {
  const s = plain(said), first = letter.toLowerCase(), all = COUNTRIES.flatMap(c => c.map(n => [c, n]));
  const m = all.find(([, n]) => plain(n) === s) || all.find(([, n]) => plain(n)[0] === s[0] && near(plain(n), s));
  return m && (plain(m[1])[0] === first || (s[0] === first && plain(m[1])[0] === first)) ? (m[0].length > 1 && m[1] !== m[0][0] ? m[1] : m[0][0]) : null;
};
const newLetters = set => keep('letters', { set, at: 0, got: {}, shown: [] });
const goodLetters = s => s && SETS[s.set] && Number.isInteger(s.at) && s.at >= 0 && s.at <= 26 && s.got && typeof s.got === 'object' && Array.isArray(s.shown);
NEXT.letters = () => { const s = state('letters'), k = Object.keys(SETS); newLetters(s?.at >= lettersFor(s?.set).length ? k[(k.indexOf(s.set) + 1) % k.length] : s?.set || 'countries'); refresh(); scrollTo(0, 0); };
SCREENS.letters = () => {
  let s = state('letters');
  if (!goodLetters(s)) s = newLetters('countries');
  const L = lettersFor(s.set), l = L[s.at], done = Object.keys(s.got).filter(x => L.includes(x));
  const list = done.length ? `<ul class="named">${L.filter(x => s.got[x]).map(x => `<li class="${s.shown.includes(x) ? 'shown' : ''}"><b>${x}</b> ${h(String(s.got[x]).slice(0, 60))}</li>`).join('')}</ul>` : '';
  const skipped = L.slice(0, s.at).filter(x => !s.got[x]);
  return {
    title: 'Every letter',
    html: `<div class="chips one" id="sets">${Object.entries(SETS).map(([v, t]) => `<label class="chip"><input type="radio" name="set" value="${v}" ${s.set === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
${l ? `<article class="slip letter"><span class="big-letter">${l}</span><form id="lf"><input id="li" maxlength="60" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="next" aria-label="${SETS[s.set]} starting with ${l}" placeholder="${s.set === 'films' ? 'A film or show' : s.set === 'food' ? 'Something to eat or drink' : s.set === 'animals' ? 'An animal' : 'A country'} with ${l}"><button class="btn" aria-label="Next">${ui('next')}</button></form><p id="lm" role="status" class="soft">${s.set === 'countries' ? 'X is left out. Nobody has one.' : 'Your rules. If you can argue for it, it counts.'}</p><div class="row" style="justify-content:center"><button class="text" data-do="l-skip">Skip</button>${s.set === 'countries' ? `<button class="text" data-do="l-show">Show me one</button>` : ''}</div></article>`
    : fin(skipped.length ? 'That is the alphabet' : 'Every single letter', skipped.length ? `${done.length ? `You left out ${skipped.join(', ')}. ` : ''}Another round, or done?` : 'Another, or done?') + (skipped.length ? `<button class="text center-text" data-do="l-back">Go back to the ones I skipped</button>` : '')}
${list}`,
    after(r) {
      $('#sets', r).onchange = e => { const go = () => { newLetters(e.target.value); refresh(); }; go(); };
      const f = $('#lf', r); if (!f) return;
      f.onsubmit = e => {
        e.preventDefault();
        const v = $('#li').value.trim(), m = $('#lm'), no = t => { m.textContent = t; m.className = 'told'; const i = $('#li'); if (!calm()) i.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 320, easing: 'ease-in-out' }); i.focus(); };
        if (!v) return no('Type one, or skip it.');
        if (s.set === 'countries') { const c = country(v, l); if (!c) return no(plain(v)[0] === l.toLowerCase() ? 'I do not know that one. Check the spelling, or skip it.' : `It has to start with ${l}.`); s.got[l] = c; }
        else { if (plain(v)[0] !== l.toLowerCase()) return no(`It has to start with ${l}.`); s.got[l] = v; }
        forward(s, true);
      };
    },
  };
};
const forward = (s, typing) => { const L = lettersFor(s.set); do s.at++; while (s.at < L.length && s.got[L[s.at]]); M.save(); buzz(8); refresh(); const i = $('#li'); if (i && typing) i.focus({ preventScroll: true }); const b = $('.big-letter'); if (b && !calm()) b.animate([{ opacity: 0, transform: 'translateY(18px) rotate(-6deg)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
on['l-skip'] = () => forward(state('letters'), document.activeElement?.id === 'li');
on['l-show'] = () => { const s = state('letters'), l = lettersFor(s.set)[s.at], c = COUNTRIES.filter(x => x[0][0] === l); s.got[l] = c[Math.floor(Math.random() * c.length)][0]; s.shown.push(l); forward(s); };
on['l-back'] = () => { const s = state('letters'), L = lettersFor(s.set); s.at = L.findIndex(x => !s.got[x]); M.save(); refresh(); scrollTo(0, 0); };

/* ---------- ten slow breaths ---------- */
let breath = 0;
NEXT.breathe = () => { breath = 0; refresh(); };
SCREENS.breathe = () => ({
  title: 'Ten slow breaths', cls: 'calm-do',
  html: breath > 10 ? fin('That was ten', 'Again, or done?') : `<div class="breath"><i id="lung"></i>${butterfly('blue')}</div><p class="center say-big" id="bt" role="status">${breath ? '' : 'Get comfortable'}</p><p class="center soft" id="bn">&nbsp;</p><div class="do-end">${breath ? `<button class="btn wide quiet" data-do="do-done">I’m done</button>` : `<button class="btn wide" data-do="breathe">Begin</button>`}</div>`,
  after(r) {
    if (breath < 1 || breath > 10) return;
    let t, off = false; const lung = $('#lung', r), say = s => { const b = $('#bt'); if (b) b.textContent = s; };
    whenLeaving(() => { off = true; clearTimeout(t); });
    const part = (a, b, ms) => { if (!calm()) lung.animate([{ transform: `scale(${a})` }, { transform: `scale(${b})` }], { duration: ms, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' }); };
    const run = () => {
      if (off) return;
      if (breath > 10) return refresh();
      $('#bn').textContent = `${breath} of 10`; say('Breathe in'); part(.55, 1, 4000);
      t = setTimeout(() => { say('And out'); part(1, .55, 6000); t = setTimeout(() => { if (!off) { breath++; run(); } }, 6000); }, 4000);
    };
    run();
  },
});
on.breathe = () => { breath = 1; buzz(); refresh(); };
addEventListener('hashchange', () => { breath = 0; }, true);
