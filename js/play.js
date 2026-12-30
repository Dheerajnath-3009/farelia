// Finding something to do: "I'm bored", the surprise deck, and Discover.
import { $, $$, calm, ui, pic, flower, sprig, butterfly, hills, flutter } from './art.js';
import * as D from './data.js';
import * as M from './store.js';
import { h, buzz, toast, sheet, closeSheet, go, tile, heart, meta, top, empty, chips, refresh, on, need, enterAct, returning } from './shell.js';
import { ideaRow } from './pages.js';

/* skipping again and again earns one remark, once per visit */
let skips = 0, said = false, sayNow = false;
const skipped = () => { if (++skips >= 5 && !said) { said = true; sayNow = true; } };
const remark = () => sayNow ? `<p class="say" role="status">You’re thinking about this a little too much.</p>` : '';

/* start or keep an idea from Discover */
on['idea-start'] = el => { const a = M.addIdea(D.idea(el.dataset.id)); M.begin(a); skips = 0; buzz([10, 40, 14]); closeSheet(); enterAct(a); };
on['idea-save'] = el => {
  const i = D.idea(el.dataset.id);
  if (M.owned(i)) return toast('Already in your things.');
  const a = M.addIdea(i);
  buzz(); closeSheet(); refresh(); toast('Added to your things.', 'Undo', () => { M.removeAct(M.act(a.id)); refresh(); });
};
on['idea-open'] = el => {
  const i = D.idea(el.dataset.id), own = M.S.acts.find(a => a.from === i.id && a.status !== 'archived');
  if (own) return go('a/' + own.id);
  sheet(i.title, `<div class="big-tile">${tile(i)}</div><p>${h(i.desc)}</p>${i.author ? `<p class="soft">${h(i.author)}</p>` : ''}<p class="soft">${meta(i)}</p>${need(i)}<div class="row two"><button class="btn quiet" data-do="idea-save" data-id="${i.id}">Save for later</button><button class="btn" data-do="idea-start" data-id="${i.id}">Start</button></div><button class="text" style="justify-content:center" data-do="idea-hide" data-id="${i.id}">Not interested</button>`);
};
on['idea-hide'] = el => { const id = el.dataset.id; M.S.hidden.push(id); M.save(); closeSheet(); refresh(); toast('You will not see that one again.', 'Undo', () => { M.S.hidden = M.S.hidden.filter(x => x !== id); M.save(); refresh(); }); };

/* ---------- I'm bored ---------- */
let q = { step: 0, mood: '', time: 0 }, list = [], seen = new Set(), pickTimers = [];
const stopPicking = () => { pickTimers.forEach(clearTimeout); pickTimers = []; };
const keyOf = r => r.own ? r.x.id : 'i:' + r.x.id;
const draw = () => {
  list = M.recommend({ ...q, skip: seen });
  if (!list.length && seen.size) { seen = new Set(); list = M.recommend({ ...q, skip: seen }); }
  M.markShown(list);
};
// Coming back from one of the three: the same three are still here, brought up to date.
let resumed = false;
const enterBored = () => {
  stopPicking(); resumed = returning() && q.step === 2 && list.length > 0;
  if (!resumed) { q = { step: 0, mood: '', time: 0 }; seen = new Set(); list = []; return; }
  list = list.map(r => {
    const a = r.own ? M.act(r.x.id) : M.S.acts.find(a => a.from === r.x.id && a.status !== 'archived');
    if (a) return ['todo', 'doing', 'paused'].includes(a.status) ? { ...r, own: true, x: a } : null;
    return r.own || M.S.hidden.includes(r.x.id) ? null : r;
  }).filter(Boolean);
  if (list.length < 3) { const more = M.recommend({ ...q, skip: new Set([...seen, ...list.map(keyOf)]), n: 3 - list.length }); list.push(...more); M.markShown(more); }
};
const pickCard = r => `<article class="pick" data-key="${h(keyOf(r))}">${tile(r.x)}<div><h3>${h(r.x.title)}</h3><small class="soft">${meta(r.x)}</small>${r.x.desc ? `<p class="clip" style="-webkit-line-clamp:2">${h(r.x.desc)}</p>` : ''}${need(r.x)}</div><p class="why">${h(r.why)}</p><div class="row"><button class="btn small" data-do="pick-start" data-key="${h(keyOf(r))}">${r.own && r.x.status !== 'todo' ? 'Carry on' : 'Start'}</button><button class="btn small quiet" data-do="pick-skip" data-key="${h(keyOf(r))}">Skip</button>${r.own ? heart(r.x) : `<button class="icon" data-do="idea-save" data-id="${r.x.id}" aria-label="Save for later">${ui(M.owned(r.x) ? 'check' : 'plus')}</button>`}</div></article>`;
const perchOn = el => { const b = $('#picker'); if (b && el) b.style.transform = `translate(${el.offsetLeft + el.offsetWidth - 66}px,${el.offsetTop - 26}px) rotate(12deg)`; };
// The butterfly looks at each card, then settles on the best match.
const choose = (tour = true) => {
  stopPicking();
  const cards = $$('.pick'), b = $('#picker');
  if (!cards.length || !b) return;
  cards.forEach(c => c.classList.remove('chosen'));
  const best = cards[0], stops = !tour || calm() || cards.length < 2 ? [best] : [cards[1], cards[2] || cards[0], best].filter((c, i, l) => c !== l[i - 1]);
  stops.forEach((c, i) => pickTimers.push(setTimeout(() => { flutter(b, 850, 140); perchOn(c); }, 350 + i * 1050)));
  pickTimers.push(setTimeout(() => { best.classList.add('chosen'); buzz(10); }, 350 + (stops.length - 1) * 1050 + 850));
};
export const bored = () => {
  const head = `<header class="top-bar"><button class="icon" data-do="bored-back" aria-label="Back">${ui('back')}</button><span class="grow"></span>${q.step < 2 ? `<button class="text" data-do="bored-skip">Skip</button>` : ''}</header>`;
  if (q.step === 0) return { bare: true, html: `<div class="flow">${head}<div class="title"><h1>What are you in the mood for?</h1></div><div class="moods">${D.MOODS.map(m => `<button class="mood" data-do="mood" data-v="${m.id}">${pic(m.pic)}${m.name}</button>`).join('')}<button class="mood any" data-do="mood" data-v="">${pic('spark')}Surprise me</button></div></div>`, enter: enterBored };
  if (q.step === 1) return { bare: true, html: `<div class="flow">${head}<div class="title"><h1>How long have you got?</h1></div><div class="times">${D.TIMES.map(([v, t]) => `<button class="time ${v && v === M.S.me.time ? 'usual' : ''}" data-do="time" data-v="${v}">${t}</button>`).join('')}</div>${sprig()}</div>`, enter: enterBored };
  const say = remark(); sayNow = false;
  const note = [q.mood && D.MOODS.find(m => m.id === q.mood).short.replace(/^./, c => c.toUpperCase()), q.time && `up to ${M.mins(q.time)}`].filter(Boolean).join(', ');
  return {
    bare: true, enter: enterBored,
    html: `<div class="flow">${head}${say || `<div class="title" style="padding-bottom:6px"><h1>${list.length > 1 ? 'How about one of these?' : list.length ? 'How about this?' : 'Nothing fits just now'}</h1>${note ? `<p>${h(note)}</p>` : ''}</div>`}
${list.length ? `<div class="picks">${list.map(pickCard).join('')}<div id="picker">${butterfly('blue')}</div></div><div class="foot"><button class="btn quiet" data-do="bored-more">${ui('shuffle')} Show me others</button><button class="text" data-do="bored-again">Change mood</button></div>`
      : empty(pic('cup'), 'Try a different mood or more time', 'Or add something new to choose from.', `<div class="row"><button class="btn" data-do="bored-again">Change mood</button><button class="btn quiet" data-do="add">Add something</button></div>`)}</div>`,
    after(r, fresh) { const b = $('#picker', r); if (!b) return; if (fresh && !resumed) { b.style.transform = `translate(${r.clientWidth * .4}px,-90px)`; choose(); } else { b.style.transition = 'none'; const c = $('.chosen', r) || $('.pick', r); c.classList.add('chosen'); perchOn(c); requestAnimationFrame(() => b.style.transition = ''); resumed = false; } },
  };
};
const step = n => { q.step = n; scrollTo(0, 0); dispatchEvent(new Event('entered')); };
on.mood = el => { q.mood = el.dataset.v; buzz(); step(1); };
on.time = el => { q.time = +el.dataset.v; buzz(); draw(); step(2); };
on['bored-skip'] = () => { if (q.step === 1) { q.time = 0; draw(); } else q.mood = ''; step(q.step + 1); };
on['bored-back'] = () => { stopPicking(); q.step ? step(q.step - 1) : on.back(); };
on['bored-again'] = () => step(0);
on['bored-more'] = () => { list.forEach(r => seen.add(keyOf(r))); skipped(); draw(); step(2); };
on['pick-start'] = el => {
  const r = list.find(x => keyOf(x) === el.dataset.key), a = r.own ? M.act(r.x.id) : M.addIdea(r.x);
  M.begin(a); skips = 0; buzz([10, 40, 14]); stopPicking();
  const c = el.closest('.pick'), b = $('#picker');
  if (calm()) return enterAct(a);
  flutter(b, 900, 140); perchOn(c); $$('.pick').forEach(x => { x.classList.toggle('chosen', x === c); if (x !== c) x.style.opacity = .25; });
  setTimeout(() => enterAct(a), 650);
};
on['pick-skip'] = el => {
  const key = el.dataset.key, c = el.closest('.pick'), i = list.findIndex(r => keyOf(r) === key);
  if (i < 0) return;
  stopPicking(); seen.add(key); M.letRest(key); skipped(); buzz(8); c.classList.add('gone');
  const r = list[i]; if (r.own) toast('Skipped for a few days.'); else toast('Skipped for a few days.', 'Not interested', () => on['idea-hide']({ dataset: { id: r.x.id } }));
  const next = M.recommend({ ...q, skip: new Set([...seen, ...list.map(keyOf)]), n: 1 })[0];
  setTimeout(() => {
    const at = list.indexOf(r); if (at < 0) return;
    list.splice(at, 1, ...(next ? [next] : []));
    if (next) M.markShown([next]);
    if (sayNow || !list.length || !c.isConnected) { refresh(); return scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }
    if (next) { c.insertAdjacentHTML('afterend', pickCard(next)); c.nextElementSibling.animate([{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'none' }], { duration: calm() ? 1 : 500, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
    c.remove(); choose(false);
  }, calm() ? 0 : 340);
};

/* ---------- surprise deck ---------- */
let from = 'any', deckCat = '', drawn = null, lastDrawn = [], dealing = false;
const FROM = [['any', 'Anything'], ['mine', 'My things'], ['fav', 'Favourites'], ['new', 'Never started'], ['old', 'Not lately'], ['cat', 'A category']];
const ready = a => ['todo', 'doing', 'paused'].includes(a.status);
const fresh = () => D.IDEAS.filter(i => !M.owned(i) && !M.S.hidden.includes(i.id));
// Everything is in the deck: the person's own things and every built-in idea. The other choices narrow it to their own.
const pool = () => {
  const own = M.S.acts.filter(ready).map(x => ({ own: true, x })), all = [...own, ...fresh().map(x => ({ own: false, x }))];
  if (from === 'any') return all;
  if (from === 'cat') return all.filter(r => !deckCat || r.x.cat === deckCat);
  return own.filter(({ x: a }) => from === 'mine' || (from === 'fav' && a.fav) || (from === 'new' && !a.begun && !M.S.fins.some(f => f.act === a.id)) || (from === 'old' && Date.now() - Math.max(a.begun, a.touched, a.made) > 7 * M.DAY));
};
// Own things and what the person likes come up more often. Things just seen or skipped wait their turn.
const pickFrom = p => {
  let l = p; for (const keep of [r => !M.resting(keyOf(r)), r => !lastDrawn.includes(keyOf(r))]) { const f = l.filter(keep); if (f.length) l = f; }
  const w = l.map(r => from === 'any' || from === 'cat' ? M.taste(r.x) * (r.own ? 4 : 1) : 1); let n = Math.random() * w.reduce((a, b) => a + b, 0);
  return l[w.findIndex(v => (n -= v) < 0)] || l[0];
};
// The card that is face up. An idea that has been kept since then is one of the person's own things now.
const faceUp = () => {
  if (!drawn) return null;
  if (!drawn.startsWith('i:')) { const a = M.act(drawn); return a ? { own: true, x: a } : null; }
  const i = D.idea(drawn.slice(2)), a = M.S.acts.find(a => a.from === i?.id && a.status !== 'archived');
  return a ? { own: true, x: a } : i && !M.S.hidden.includes(i.id) ? { own: false, x: i } : null;
};
const tasteLine = () => M.S.me.interests.length || M.S.me.kinds.length || M.S.set.noTaste ? '' : `<div class="taste" id="taste"><button data-do="taste">Want these to feel more like you? <u>Pick what you like.</u></button><button class="icon" data-do="no-taste" aria-label="Close">${ui('x')}</button></div>`;
on['no-taste'] = () => { M.S.set.noTaste = true; M.save(); $('#taste')?.remove(); };
on.taste = () => sheet('What do you like?', `<p class="soft">These will come up more often. Everything else still can.</p>${chips('likes', D.INTERESTS.map(([n]) => [n, n]), M.S.me.interests, 'checkbox')}<button class="btn wide" data-close>Done</button>`, d => {
  d.onchange = () => { const l = $$('[name=likes]:checked', d).map(x => x.value); M.S.me.interests = l; M.save(); const t = $('#taste'); if (t) t.hidden = l.length > 0; };
});
// Five cards, spread as wide as the screen allows with every corner still on it.
let fan = [];
const spread = () => { const w = Math.min(520, document.documentElement.clientWidth) / 2, x = Math.min(104, w - 120); fan = [[-12, -x, 14], [-6, -x * .52, 4], [0, 0, 0], [6, x * .52, 4], [12, x, 14]]; return Math.min(84, w - 110); };
// Makes the picture, then the words, smaller until the whole name is on the card.
const fitFace = () => {
  const f = $('#face'); if (!f?.firstChild) return;
  const t = $('.tile', f), n = $('h3', f), over = () => [...f.children].reduce((s, e) => s + e.offsetHeight + 10, -10) > f.clientHeight - 28;
  t.style.cssText = `--c:${t.style.getPropertyValue('--c')}`; n.style.fontSize = '';
  for (let s = 104; over() && s >= 56; s -= 8) t.style.width = t.style.height = s + 'px';
  for (let z = 18; over() && z >= 12; z--) n.style.fontSize = z + 'px';
};
export const surprise = () => {
  spread();
  const p = pool(), say = remark(), d = faceUp(); sayNow = false;
  const used = M.cats().filter(c => M.S.acts.some(a => a.cat === c.id && ready(a)) || fresh().some(i => i.cat === c.id));
  return {
    enter() { drawn = null; dealing = false; },
    html: `${top('Surprise me', '', p.length ? 'Tap the cards and one will turn over.' : '')}${say}<div class="pad" style="display:grid;gap:10px;margin-top:${say ? 14 : 0}px"><div class="chips one" id="from">${chips('from', FROM, from).replace('<div class="chips">', '').replace(/<\/div>$/, '')}</div>${from === 'cat' ? `<div class="chips one" id="dc">${used.map(c => `<label class="chip"><input type="radio" name="dc" value="${c.id}" ${deckCat === c.id ? 'checked' : ''}><span>${pic(c.pic)}${h(c.name)}</span></label>`).join('')}</div>` : ''}</div>
${p.length || d ? `<div class="deck" id="deck" ${d ? '' : 'data-do="deal" role="button" tabindex="0" aria-label="Pick a card"'}>${fan.map(([r, x, y], i) => `<div class="dcard" style="--r:0deg;--x:0px;--y:0px;z-index:${3 - Math.abs(i - 2)};transform:translate(${x}px,${y}px) rotate(${r}deg)${i === 2 && d ? ' rotateY(180deg) scale(1.06)' : ''}"><div class="face b">${flower()}</div>${i === 2 ? `<div class="face f" id="face">${d ? faceOf(d.x) : ''}</div>` : ''}</div>`).join('')}</div>
<div class="pad" id="after" style="margin-top:14px;display:grid;gap:4px;justify-items:center">${d ? afterDeal(d) : `<button class="btn" data-do="deal">${ui('shuffle')} Shuffle</button>`}</div>${tasteLine()}`
      : empty(pic('dice'), 'No cards here', from === 'fav' ? 'Tap the heart on things you like and they will turn up here.' : from === 'old' ? 'You have looked at everything recently.' : 'Add a few things and the deck will fill up.', from === 'any' ? `<button class="btn" data-do="add">Add something</button>` : `<button class="btn quiet" data-do="deck-any">Pick from anything</button>`)}`,
    after(r) {
      fitFace(); document.fonts.ready.then(fitFace);
      $('#from', r).onchange = e => { from = e.target.value; drawn = null; if (from === 'cat' && !deckCat) deckCat = used[0]?.id || ''; refresh(); };
      const dc = $('#dc', r); if (dc) dc.onchange = e => { deckCat = e.target.value; drawn = null; refresh(); };
    },
  };
};
const faceOf = a => `${tile(a)}<h3>${h(a.title)}</h3><small class="soft">${meta(a)}</small>${need(a)}`;
const afterDeal = ({ own, x: a }) => `<div class="row" style="justify-content:center"><button class="btn" data-do="deck-start">${own && a.status !== 'todo' ? 'Carry on' : 'Start'}</button><button class="btn quiet" data-do="again">${ui('shuffle')} Pick again</button>${own ? heart(a) : `<button class="icon heart" data-do="deck-keep" aria-pressed="false" aria-label="Add to favourites">${ui('heart')}</button>`}</div>${own ? `<a class="text" href="#/a/${a.id}" data-go="a/${a.id}">See details</a>` : `<button class="text" data-do="idea-open" data-id="${a.id}">See details</button>`}`;
on['deck-any'] = () => { from = 'any'; refresh(); };
// Only starting a card or tapping its heart puts it in the person's things.
on['deck-keep'] = () => { const r = faceUp(); if (!r) return; const a = r.own ? r.x : M.addIdea(r.x); a.fav = true; M.save(); buzz(); drawn = a.id; $('#after').innerHTML = afterDeal({ own: true, x: a }); $('#after .heart').classList.add('pop'); toast('Added to your things and favourites.'); };
on['deck-start'] = () => { const r = faceUp(); if (!r) return; const a = r.own ? r.x : M.addIdea(r.x); M.begin(a); skips = 0; buzz([10, 40, 14]); enterAct(a); };
on.again = () => { skipped(); const told = sayNow; drawn = null; refresh(); if (told) scrollTo({ top: 0, behavior: 'smooth' }); else on.deal(); };
on.deal = async () => {
  if (dealing) return;
  const p = pool();
  if (!p.length) return;
  const r = pickFrom(p), a = r.x;
  lastDrawn = [keyOf(r), ...lastDrawn].slice(0, Math.min(12, p.length - 1));
  dealing = true; buzz([8, 60, 8, 60, 8]);
  $('#after').innerHTML = '<p class="soft" style="min-height:50px">Shuffling</p>';
  const cs = $$('.dcard'), rest = i => `translate(${fan[i][1]}px,${fan[i][2]}px) rotate(${fan[i][0]}deg)`;
  $('#face').innerHTML = faceOf(a); fitFace();
  const side = spread();
  if (!calm()) {
    await Promise.all(cs.map((c, i) => c.animate([{ transform: rest(i) }, { transform: 'translate(0,0) rotate(0deg)', offset: .22 }, { transform: `translate(${i % 2 ? side : -side}px,${i * 3 - 6}px) rotate(${i % 2 ? 7 : -7}deg)`, offset: .42 }, { transform: 'translate(0,0) rotate(0deg)', offset: .6 }, { transform: `translate(${(i % 2 ? -side : side) * .76}px,${i * 2}px) rotate(${i % 2 ? -5 : 5}deg)`, offset: .78 }, { transform: rest(i) }].map(k => ({ ...k, easing: 'ease-in-out' })), { duration: 1900 }).finished.catch(() => {})));
    if (!cs[2].isConnected) { dealing = false; return; }
    const flip = 'translate(0px,0px) rotate(0deg) rotateY(180deg) scale(1.06)';
    await cs[2].animate([{ transform: 'translate(0px,0px) rotate(0deg) rotateY(0deg) scale(1)' }, { transform: 'translate(0px,-16px) rotate(0deg) rotateY(90deg) scale(1.1)', offset: .5 }, { transform: flip }], { duration: 950, easing: 'cubic-bezier(.4,.05,.3,1)' }).finished.catch(() => {});
    if (!cs[2].isConnected) { dealing = false; return; }
    cs[2].style.transform = flip;
  } else cs[2].style.transform = 'rotateY(180deg)';
  dealing = false; drawn = keyOf(r); M.markShown([r]); buzz(18);
  const deck = $('#deck'); ['data-do', 'role', 'tabindex', 'aria-label'].forEach(k => deck.removeAttribute(k));
  $('#after').innerHTML = afterDeal(r);
};

/* ---------- Discover: a few at a time, never an endless feed ---------- */
let f = { topic: '', q: '', time: 0 }, page = 0;
const N = 5, hue = { books: '#a779dc', art: '#f58a55', watch: '#dd5f4e', skills: '#48b3ae', out: '#9dbb45', games: '#8c97b2', music: '#e283a6', science: '#46b98a', cook: '#cf9350', photo: '#f4bf2a', make: '#f58a55', lab: '#5ab0ff', odd: '#a779dc', self: '#8dbf86' };
const HERE = [['sudoku', 'Sudoku', 'puzzle'], ['chess', 'Chess', 'chess'], ['crossword', 'Crossword', 'pen'], ['jigsaw', 'Jigsaw', 'boat'], ['riddle', 'Riddles', 'spark'], ['countries', 'Every letter', 'plane'], ['new-words', 'Languages', 'talk'], ['twister', 'Tongue twisters', 'talk'], ['fun-maths', 'Maths', 'sum'], ['coding', 'Coding', 'code'], ['poem', 'A poem', 'book']];
const order = i => { let x = 7; for (const c of i.id + Math.floor(Date.now() / M.DAY)) x = (x * 31 + c.charCodeAt(0)) % 9973; return x; };
const matches = () => {
  const s = f.q.trim().toLowerCase(), likes = M.myCats();
  return D.IDEAS.filter(i => !M.S.hidden.includes(i.id) && (!f.topic || i.topic === f.topic) && (!f.time || (i.mins && i.mins <= f.time)) && (!s || `${i.title} ${i.desc} ${i.author || ''} ${M.cat(i.cat).name}`.toLowerCase().includes(s)) && (f.topic || s || !M.owned(i)))
    .sort((a, b) => (likes.has(b.cat) - likes.has(a.cat)) * 4000 + order(a) - order(b));
};
const ideas = () => {
  const m = matches(), from = m.length ? (page * N) % m.length : 0, few = m.slice(from, from + N);
  return m.length ? `<div class="ideas">${few.map(ideaRow).join('')}</div>${m.length > N ? `<div class="foot"><button class="btn quiet" data-do="other-ideas">${ui('shuffle')} Show me others</button></div>` : ''}`
    : empty(pic('star'), 'Nothing here right now', 'Try another word, a longer time or a different topic.', `<button class="btn quiet" data-do="clear-ideas">Start over</button>`);
};
export const discover = () => {
  const t = D.TOPICS.find(x => x[0] === f.topic);
  return {
    tab: 'discover', html: `<div class="tab-top"><h1>Discover</h1><p>A few ideas at a time. Keep the ones you like.</p>${flower()}${hills()}</div>
<section class="block" style="margin-top:14px"><div class="find">${ui('search')}<input id="dq" type="search" placeholder="Search ideas" aria-label="Search ideas" value="${h(f.q)}" autocomplete="off" enterkeyhint="search"></div><div class="chips one" id="dt" style="margin-top:12px">${[[0, 'Any time'], [5, '5 min'], [15, 'Up to 15 min'], [30, 'Up to 30 min'], [60, 'Up to 1 hour']].map(([v, w]) => `<label class="chip"><input type="radio" name="dt" value="${v}" ${f.time === v ? 'checked' : ''}><span>${w}</span></label>`).join('')}</div></section>
${t || f.q ? '' : `<section class="block" style="margin-top:22px"><h2 style="margin-bottom:12px">Right here in Farelia</h2><div class="scroller here">${HERE.map(([id, n, p], i) => `<button data-do="idea-start" data-id="${id}" style="--c:${['#5ab0ff', '#8dbf86', '#f58a55', '#f4bf2a', '#48b3ae', '#a779dc', '#dd5f4e'][i % 7]}">${pic(p)}<b>${n}</b></button>`).join('')}</div></section>`}
<section class="block" style="margin-top:20px"><div class="head"><h2>${t ? t[1] : f.q ? 'Found' : 'Picked for today'}</h2>${t ? `<button class="more" data-do="clear-ideas">All topics</button>` : ''}</div><div id="ideas">${ideas()}</div></section>
<section class="block"><h2 style="margin-bottom:12px">Look by topic</h2><div class="topics">${D.TOPICS.filter(x => x[0] !== f.topic).map(([id, n, p]) => `<button class="topic" style="--c:${hue[id]}" data-do="topic" data-v="${id}">${pic(p)}${n}</button>`).join('')}</div></section>`,
    after(r) {
      $('#dq', r).oninput = e => { f.q = e.target.value; page = 0; $('#ideas').innerHTML = ideas(); };
      $('#dt', r).onchange = e => { f.time = +e.target.value; page = 0; $('#ideas').innerHTML = ideas(); };
    },
  };
};
on.topic = el => { f.topic = el.dataset.v; f.q = ''; page = 0; refresh(); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); };
on['clear-ideas'] = () => { f = { topic: '', q: '', time: 0 }; page = 0; refresh(); };
on['other-ideas'] = () => { page++; const b = $('#ideas'); b.innerHTML = ideas(); b.classList.add('enter'); $$('.idea', b).forEach((e, i) => { if (!calm()) e.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: i * 60, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }); }); };
