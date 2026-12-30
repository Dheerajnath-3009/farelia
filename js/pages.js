// First run, home, library, one activity, and the add and edit form.
import { $, $$, calm, ui, pic, flower, sprig, butterfly, homeScene, hills, flutter, PICS } from './art.js';
import { pickJoke, playJoke } from './jokes.js';
import * as D from './data.js';
import * as M from './store.js';
import { h, buzz, toast, sheet, closeSheet, ask, go, swap, tile, heart, badge, vineFor, meta, card, top, empty, chips, refresh, on, isApple, installed, here, back, need, enterAct } from './shell.js';

const S = () => M.S;
const A = el => M.act(el.dataset.id);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- installing ---------- */
let prompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
addEventListener('appinstalled', () => { prompt = null; toast('Farelia is on your home screen.'); });
export const installHelp = () => {
  if (prompt) { const p = prompt; prompt = null; p.prompt(); return; }
  sheet('Put Farelia on your home screen', isApple
    ? `<ol class="steps"><li>Open this page in Safari.</li><li>Tap the Share button. It may be inside the ••• menu.</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol><p class="soft">After that, open it from the home screen. The home screen app keeps its own collection, separate from Safari.</p>`
    : `<ol class="steps"><li>Open this page in Chrome.</li><li>Tap the ⋮ menu.</li><li>Choose <b>Add to home screen</b> or <b>Install app</b>.</li></ol>`);
};
on.install = installHelp;

/* ---------- first run ---------- */
let step = 0, picked = new Set(), starterPage = 0;
const starters = () => {
  const likes = M.myCats(), all = D.STARTERS.map(D.idea);
  return [...all.filter(i => likes.has(i.cat)), ...all.filter(i => !likes.has(i.cat))];
};
const starterCards = () => {
  const all = starters(), n = 8, from = starterPage * n % all.length;
  return all.slice(from, from + n).map(i => `<label class="pk"><input type="checkbox" value="${i.id}" ${picked.has(i.id) ? 'checked' : ''}><span>${tile(i)}${h(i.title)}</span></label>`).join('');
};
export const hello = () => {
  const me = S().me;
  const pages = [
    () => `<div class="scene">${homeScene()}</div><div class="body"><h1>All the things you meant to do</h1><p>Farelia keeps them in one place: books, hobbies, places, films, things to learn. When you are bored, open it and pick one.</p><p class="soft">No account. Everything stays on this phone.</p><div class="end">${isApple && !installed() ? `<button class="btn wide" data-do="install">Add to home screen first</button><button class="text" data-do="hello-next">Continue in the browser</button>` : `<button class="btn wide" data-do="hello-next">Come in</button>`}<button class="text" data-do="hello-done">Just let me in</button><button class="text" data-do="import">I have a backup</button></div></div>`,
    () => `<div class="body" style="padding-top:calc(36px + env(safe-area-inset-top,0px))"><h1>What do you like?</h1><p class="soft">Farelia uses this to suggest things you will enjoy. Pick as many as you want, or skip it.</p>${chips('i', D.INTERESTS.map(([n]) => [n, n]), me.interests, 'checkbox')}<label class="field"><span>What should Farelia call you?</span><input id="nm" maxlength="30" autocomplete="given-name" placeholder="Optional" value="${h(me.name)}"></label><div class="end"><button class="btn wide" data-do="hello-next">Next</button><button class="text" data-do="hello-skip">Skip</button></div></div>`,
    () => `<div class="body" style="padding-top:calc(36px + env(safe-area-inset-top,0px))"><h1>What do you usually enjoy?</h1>${chips('k', D.KINDS.map(([n]) => [n, n]), me.kinds, 'checkbox')}<h2 style="margin-top:18px">How much free time do you get?</h2>${chips('t', [[5, 'A few minutes'], [15, '10 to 15 minutes'], [30, '30 minutes'], [60, 'Around an hour'], [0, 'No particular limit']], me.time || '')}<div class="end"><button class="btn wide" data-do="hello-next">Next</button><button class="text" data-do="hello-skip">Skip</button></div></div>`,
    () => `<div class="body" style="padding-top:calc(36px + env(safe-area-inset-top,0px))"><h1>Pick a few to start with</h1><p class="soft">Anything that sounds nice. You can add your own too.</p><div class="pickgrid" id="starters">${starterCards()}</div><button class="text center" data-do="more-starters">${ui('shuffle')} Show me others</button><form class="row" id="own" style="flex-wrap:nowrap"><input name="t" maxlength="120" placeholder="Add your own" aria-label="Add your own activity" enterkeyhint="done"><button class="btn quiet" aria-label="Add">${ui('plus')}</button></form><div class="end"><button class="btn wide" data-do="hello-done" id="hd"></button></div></div>`,
  ];
  return {
    bare: true, html: `<div class="hello">${pages[step]()}</div>`, after(r) {
      if (step === 0) restFly(r);
      if (step === 1) r.onchange = () => { const me = S().me; me.interests = $$('[name=i]:checked', r).map(x => x.value); me.name = $('#nm', r).value.trim(); M.save(); };
      if (step === 2) r.onchange = () => { const me = S().me; me.kinds = $$('[name=k]:checked', r).map(x => x.value); const t = $('[name=t]:checked', r); if (t) me.time = +t.value; M.save(); };
      if (step === 3) {
        const label = () => { const n = picked.size + S().acts.length; $('#hd').textContent = n ? `Start with ${plural(n, 'thing')}` : 'Start with nothing yet'; };
        label();
        $('#starters').onchange = e => { e.target.checked ? picked.add(e.target.value) : picked.delete(e.target.value); buzz(); label(); };
        $('#own').onsubmit = e => { e.preventDefault(); const f = e.target.t, t = f.value.trim(); if (!t) return f.focus(); quickAdd(t); f.value = ''; label(); };
      }
    },
  };
};
on['hello-next'] = () => { step++; scrollTo(0, 0); dispatchEvent(new Event('entered')); };
on['hello-skip'] = on['hello-next'];
on['more-starters'] = () => { starterPage++; $('#starters').innerHTML = starterCards(); };
on['hello-done'] = () => {
  [...picked].reverse().forEach(id => M.addIdea(D.idea(id)));
  S().ready = true; M.save(); step = 0; picked = new Set();
  navigator.storage?.persist?.();
  dispatchEvent(new Event('opening')); swap('home');
};

/* ---------- home ---------- */
const PERCH = [[288, 146, -12, 1.5], [352, 206, 16, 1.2]];
let perch = 0;
const place = (e, x, y, r, s) => { if (e) e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`; };
const restFly = r => place($('#homefly', r), ...PERCH[perch]);
let joking = null, airborne = 0, taps = 0, lastTap = 0;
const nags = { fn: null };
export const hopHome = () => { const f = $('#homefly'); if (!f || joking === f) return; airborne = Date.now() + 1800; perch = 1 - perch; flutter(f, 1500, 170); restFly(document); };
// A tap sends it to the other flower. Four quick ones are too many, and it makes a scene.
on.homefly = async f => {
  if (joking === f) return nags.fn?.();
  const t = Date.now();
  taps = t - lastTap < 800 ? taps + 1 : 1; lastTap = t; buzz(6);
  if (taps < 4 || calm()) { if (t > airborne || calm()) hopHome(); return; }
  taps = 0; perch = 0; joking = f; nags.fn = null;
  S().joke = pickJoke(S().joke); M.save();
  await playJoke(S().joke, f, PERCH[0], nags);
  if (joking === f) joking = null;
};

/* The opening: one flower, the butterfly flies in and lands on it, then everything else arrives around them.
   It is the same butterfly that stays on the home screen, so nothing jumps when the flight ends. */
let endOpening = null;
export const stopOpening = () => endOpening?.();
export const playOpening = done => {
  const fly = $('#homefly'), [ex, ey, er, es] = PERCH[perch = 0], body = document.body.classList;
  const P0 = [-70, 560], P1 = [60, 250], P2 = [190, -60], N = 40, frames = [];
  const bez = (t, i) => (1 - t) ** 3 * P0[i] + 3 * (1 - t) ** 2 * t * P1[i] + 3 * (1 - t) * t * t * P2[i] + t ** 3 * [ex, ey][i];
  for (let k = 0; k <= N; k++) {
    const u = k / N, t = 1 - (1 - u) ** 2.2, bob = Math.sin(u * Math.PI * 5) * 9 * (1 - u); // quick at first, gentle at the end
    frames.push({ transform: `translate(${bez(t, 0)}px,${bez(t, 1) + bob}px) rotate(${er + 44 * (1 - t) ** 1.4}deg) scale(${es * (.62 + .38 * t)})` });
  }
  place(fly, ex, ey, er, es);
  const flight = fly.animate(frames, { duration: 2300, delay: 250, fill: 'backwards' });
  let landed = false, timer;
  const land = () => {
    if (landed) return;
    landed = true; buzz(10);
    body.replace('intro', 'bloom'); dispatchEvent(new Event('theme')); // the status bar takes on the sky's colour
    $('.s-flower').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-1.5deg)' }, { transform: 'rotate(0deg)' }], { duration: 1500, easing: 'ease-in-out' });
    timer = setTimeout(finish, 2100);
  };
  const finish = () => { if (!endOpening) return; endOpening = null; clearTimeout(timer); landed = true; flight.cancel(); removeEventListener('pointerdown', skip); body.remove('intro', 'bloom'); done(); };
  const skip = () => flight.finish(); // a tap brings the screen up straight away
  endOpening = finish;
  flight.onfinish = land;
  addEventListener('pointerdown', skip);
  setTimeout(() => flutter(fly, 2000, 170), 250);
};
export const late = () => { const n = new Date().getHours(); return n >= 22 || n < 5; };
const greeting = () => {
  const n = new Date().getHours(), who = S().me.name ? `, ${S().me.name}` : '';
  return n < 5 ? `Still awake${who}?` : n < 12 ? `Good morning${who}` : n < 17 ? `Good afternoon${who}` : n < 22 ? `Good evening${who}` : `Hello, night owl`;
};
// Set when she comes back after leaving something halfway.
let wander = null;
export const noticeReturn = () => {
  const s = S(), gone = Date.now() - s.left;
  if (s.left && gone > 20 * 6e4 && s.greeted !== M.dayKey()) {
    const a = s.acts.filter(x => x.status === 'doing' && x.touched <= s.left + 6e4).sort((p, q) => q.touched - p.touched)[0];
    if (a) { wander = a.id; s.greeted = M.dayKey(); M.save(); if (here() === 'home') refresh(); }
  }
};
let ideaShift = 0;
const daySeed = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / M.DAY);
const freshIdeas = f => D.IDEAS.filter(i => !M.owned(i) && !S().hidden.includes(i.id) && f(i));
export const home = () => {
  const s = S(), live = M.alive(), doing = live.filter(a => a.status === 'doing').sort((a, b) => b.touched - a.touched), likes = M.myCats(), aside = live.filter(a => a.status === 'paused').sort((a, b) => b.touched - a.touched);
  const mine = [...live.filter(a => a.fav), ...live.filter(a => !a.fav)].filter(a => a.status === 'todo' || a.status === 'done').slice(0, 8);
  const small = freshIdeas(i => i.mins && i.mins <= 15), today = small[(daySeed() * 7 + ideaShift) % (small.length || 1)];
  const liked = freshIdeas(i => likes.has(i.cat) && i !== today), pool = liked.length ? liked : freshIdeas(i => i !== today), like = pool[(daySeed() * 5) % (pool.length || 1)];
  const w = wander && M.act(wander);
  return {
    tab: 'home', html: `
<div class="scene">${homeScene()}<header><h1>${h(greeting())}</h1><p>${doing.length ? 'Something is waiting for you.' : live.length ? 'What would you like to do?' : 'Your collection starts here.'}</p></header><a class="icon" href="#/settings" data-go="settings" aria-label="Settings">${ui('gear')}</a></div>
<button class="bored" data-do="bored"><b>I’m bored. Give me something to do.</b><span>Three ideas, a few seconds.</span>${flower()}</button>
${w && w.status === 'doing' ? `<div class="wander">${butterfly('blue', 'breathe')}<div><b>There you are. Wandered off again?</b><a href="#/a/${w.id}" data-go="a/${w.id}">Back to ${h(w.title)}</a></div></div>` : ''}
${doing.length ? `<section class="block"><div class="head"><h2>Carry on</h2>${doing.length > 2 ? `<a class="more" href="#/things" data-do="see-doing">All ${doing.length}</a>` : ''}</div>${doing.slice(0, 2).map(a => `<a class="ticket" style="--c:${h(M.cat(a.cat).color)}" href="#/a/${a.id}" data-go="a/${a.id}">${tile(a)}<span class="grow"><b>${h(a.title)}</b>${a.mode !== 'none' ? `${vineFor(a)}<small>${h(M.progressText(a))}</small>` : `<small>Started ${M.nice(a.begun).toLowerCase()}</small>`}</span></a>`).join('')}</section>` : ''}
${aside.length ? `<button class="aside" ${aside.length > 1 ? 'data-do="see-paused"' : `data-go="a/${aside[0].id}"`}>${ui('pause')}<span><b>Paused</b> ${aside.length > 1 ? `${aside.length} things` : h(aside[0].title)}</span>${ui('next')}</button>` : ''}
${mine.length ? `<section class="block"><div class="head"><h2>Your little collection</h2><a class="more" href="#/things" data-go="things">See all</a></div><div class="scroller">${mine.map(a => card(a)).join('')}</div></section>`
    : !live.length ? empty(sprig(), 'Nothing here yet', 'Add one thing you have been meaning to do, or borrow an idea.', `<div class="row"><button class="btn" data-do="add">Add something</button><a class="btn quiet" href="#/discover" data-go="discover">Discover</a></div>`) : ''}
<section class="block"><div class="petals">
<a class="petal" style="--c:#f4bf2a" href="#/surprise" data-go="surprise"><i>${pic('dice')}</i>Surprise me</a><a class="petal" style="--c:#ea7a5d" href="#/favourites" data-go="favourites"><i>${pic('heart')}</i>Favourites</a><a class="petal" style="--c:#a779dc" href="#/collections" data-go="collections"><i>${pic('camera')}</i>Collections</a><a class="petal" style="--c:#6fb878" href="#/garden" data-go="garden"><i>${pic('bloom')}</i>Looking back</a></div></section>
${today ? `<section class="block"><div class="note"><small class="soft">A small idea for today</small><h2>${h(today.title)}</h2><p>${h(today.desc)}</p><div class="row"><button class="btn small" data-do="idea-start" data-id="${today.id}">Do it now</button><button class="btn small quiet" data-do="idea-save" data-id="${today.id}">Save</button><button class="text" data-do="another-idea">Another</button></div></div></section>` : ''}
${like ? `<section class="block"><div class="head"><h2>Something you might enjoy</h2></div><button class="postcard" data-do="idea-open" data-id="${like.id}"><span><small class="soft">${meta(like)}</small><h3>${h(like.title)}</h3><p>${h(like.desc)}</p></span><span class="stamp">${tile(like)}</span></button></section>` : ''}
${!installed() && !s.set.noInstall ? `<section class="block"><div class="panel" style="margin:0"><h3>Keep Farelia on your home screen</h3><p class="soft">It opens like any other app and works without internet.</p><div class="row"><button class="btn small" data-do="install">Show me how</button><button class="text" data-do="no-install">Not now</button></div></div></section>` : ''}`,
    after: restFly,
  };
};
on['another-idea'] = () => { ideaShift++; refresh(); };
on['no-install'] = () => { S().set.noInstall = true; M.save(); refresh(); };
on['see-paused'] = () => { Object.assign(filter, blank(), { status: 'paused' }); go('things'); };
on['see-doing'] = () => { filter.status = 'doing'; go('things'); };

/* ---------- library ---------- */
const blank = () => ({ q: '', status: 'all', cat: '', time: 0, tag: '' });
export const filter = blank();
let heard = false;
export const chillCheck = t => { if (/\bchill/i.test(t)) { toast('“Chill” is badly overworked and has asked to go lie down.'); return true; } return false; };
const recent = a => M.lastSeen(a);
const SORTS = [['new', 'Newest'], ['recent', 'Recently used'], ['name', 'Name'], ['short', 'Shortest']];
const sorted = l => { const by = { new: (a, b) => b.made - a.made, recent: (a, b) => recent(b) - recent(a), name: (a, b) => a.title.localeCompare(b.title), short: (a, b) => (a.mins || 1e9) - (b.mins || 1e9) }[S().set.sort]; return [...l].sort(by); };
const found = favs => {
  const q = filter.q.trim().toLowerCase();
  return sorted(S().acts.filter(a => (!favs || a.fav) && (filter.status === 'all' ? a.status !== 'archived' : a.status === filter.status) && (!filter.cat || a.cat === filter.cat) && (!filter.time || (a.mins && a.mins <= filter.time)) && (!filter.tag || a.tags.includes(filter.tag))
    && (!q || [a.title, a.desc, a.notes, a.author, M.cat(a.cat).name, ...a.tags].join(' ').toLowerCase().includes(q))));
};
const narrowed = () => filter.cat || filter.time || filter.tag;
const results = favs => {
  const list = found(favs), q = filter.q.trim(), v = S().set.view;
  if (list.length) return `<div class="cards ${v}">${list.map(a => card(a, v)).join('')}</div>`;
  if (q) {
    const more = D.IDEAS.filter(i => !M.owned(i) && (i.title + ' ' + i.desc).toLowerCase().includes(q.toLowerCase())).slice(0, 3);
    return empty(pic('star'), 'Nothing by that name', more.length ? 'But Discover has something similar.' : 'You could add it.', `${favs ? '' : `<button class="btn" data-do="add-query">Add “${h(q.slice(0, 40))}”</button>`}`) + (more.length ? `<div class="ideas">${more.map(ideaRow).join('')}</div>` : '');
  }
  if (narrowed() || filter.status !== 'all') return empty(pic('leaf'), 'Nothing matches right now', 'Try a wider choice.', `<button class="btn quiet" data-do="clear-filter">Show everything</button>`);
  return favs ? empty(pic('heart'), 'No favourites yet', 'Tap the heart on anything you especially like and it will wait for you here.', `<a class="btn" href="#/things" data-go="things">Go to my things</a>`)
    : empty(sprig(), 'An empty branch', 'Add a book, a hobby, a place, a film. Anything you have been meaning to do.', `<div class="row"><button class="btn" data-do="add">Add something</button><a class="btn quiet" href="#/discover" data-go="discover">Discover</a></div>`);
};
export const ideaRow = i => { const own = M.owned(i); return `<div class="idea" style="--c:${h(M.cat(i.cat).color)}">${tile(i)}<button class="open" data-do="idea-open" data-id="${i.id}"><b>${h(i.title)}</b><small class="clip">${h(i.desc)}</small><small>${meta(i)}</small></button><button class="add ${own ? 'on' : ''}" data-do="idea-save" data-id="${i.id}" aria-label="${own ? 'Saved' : 'Save'}: ${h(i.title)}">${ui(own ? 'check' : 'plus')}</button></div>`; };
const tools = favs => `<div class="tools"><div class="find">${ui('search')}<input id="q" type="search" placeholder="Search" aria-label="Search" value="${h(filter.q)}" autocomplete="off" enterkeyhint="search"></div><button class="icon ${narrowed() ? 'dot' : ''}" data-do="filters" aria-label="Filter and sort">${ui('filter')}</button><button class="icon" data-do="view" aria-label="${S().set.view === 'grid' ? 'Show as a list' : 'Show as a grid'}">${ui(S().set.view === 'grid' ? 'list' : 'grid')}</button></div>`;
const bindSearch = favs => r => {
  const q = $('#q', r);
  if (!q) return;
  q.oninput = () => { filter.q = q.value; $('#found').innerHTML = results(favs); if (!heard) heard = chillCheck(q.value); };
};
export const things = () => ({
  tab: 'things', html: `<div class="tab-top"><h1>My things</h1><p>${S().acts.length ? `${plural(M.alive().length, 'thing')} you would like to do.` : 'Everything you would like to do.'}</p>${flower()}${hills()}</div>
<form class="quick" id="qa"><input name="t" maxlength="120" placeholder="Add something you want to do" aria-label="Add something you want to do" autocomplete="off" enterkeyhint="done"><button class="btn" aria-label="Add">${ui('plus')}</button></form>
<section class="block" style="margin-top:20px">${S().acts.length ? `${tools()}<div class="chips one" id="st" style="margin-bottom:14px">${[['all', 'All'], ...Object.entries(D.STATUS).map(([k, [n]]) => [k, n])].map(([v, t]) => `<label class="chip"><input type="radio" name="st" value="${v}" ${filter.status === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>` : ''}<div id="found">${results()}</div></section>`,
  after(r) {
    bindSearch(false)(r);
    $('#st', r)?.addEventListener('change', e => { filter.status = e.target.value; $('#found').innerHTML = results(); });
    $('#qa', r).onsubmit = e => { e.preventDefault(); const t = e.target.t.value.trim(); if (!t) return e.target.t.focus(); const a = quickAdd(t); refresh(); if (!chillCheck(t)) toast('Added to your things.', 'Add details', () => editForm(a)); };
  },
});
export const favourites = () => ({
  html: `${top('Favourites', '', 'The ones you like best.')}<section class="block" style="margin-top:0">${S().acts.some(a => a.fav) ? tools(true) : ''}<div id="found">${results(true)}</div></section>`, after: bindSearch(true),
  enter() { Object.assign(filter, blank()); },
});
on['add-query'] = () => { const a = quickAdd(filter.q.trim()); filter.q = ''; go('a/' + a.id); };
on['clear-filter'] = () => { Object.assign(filter, blank()); refresh(); };
on.view = () => { S().set.view = S().set.view === 'grid' ? 'list' : 'grid'; M.save(); refresh(); };
on.filters = () => {
  const used = M.cats().filter(c => S().acts.some(a => a.cat === c.id)), tags = [...new Set(S().acts.flatMap(a => a.tags))].slice(0, 20);
  sheet('Filter and sort', `<div class="field"><span>Sort by</span>${chips('sort', SORTS, S().set.sort)}</div><div class="field"><span>Category</span>${chips('cat', [['', 'All'], ...used.map(c => [c.id, c.name, c.pic])], filter.cat)}</div><div class="field"><span>Time</span>${chips('time', [[0, 'Any'], ...D.DURATIONS.map(([v, t]) => [v, v === 5 ? t : 'Up to ' + t])], filter.time)}</div>${tags.length ? `<div class="field"><span>Tag</span>${chips('tag', [['', 'All'], ...tags.map(t => [t, t])], filter.tag)}</div>` : ''}<button class="btn wide" id="show">Show</button>`, d => {
    $('#show', d).onclick = () => { const v = n => $(`[name=${n}]:checked`, d)?.value || ''; S().set.sort = v('sort') || 'new'; Object.assign(filter, { cat: v('cat'), time: +v('time'), tag: v('tag') }); M.save(); closeSheet(); refresh(); };
  });
};

/* ---------- adding and editing ---------- */
const REPEATS = new Set(['move', 'play', 'rest', 'music']);
const quickAdd = t => {
  const g = D.guess(t) || { cat: 'rest', pic: 'spark' }, a = M.addAct({ title: t, ...g, again: REPEATS.has(g.cat) && !/^learn/i.test(t) });
  buzz(); return a;
};
export const editForm = (a, title = '') => {
  const n = a || { title, desc: '', cat: '', pic: '', mins: S().set.mins, level: '', tags: [], links: [], notes: '', mode: 'none', cur: 0, total: 0, unit: '', steps: [], again: false, author: '' };
  sheet(a ? 'Edit' : 'Add something', `<form id="ed" style="display:grid;gap:16px" novalidate>
<label class="field"><span ${a ? '' : 'hidden'}>Name</span><input name="title" maxlength="120" required placeholder="What would you like to do?" autocomplete="off" enterkeyhint="done" value="${h(n.title)}"></label>
<p id="hint" class="soft" ${a ? 'hidden' : ''}>Only a name is needed.</p>
<details ${a ? 'open' : ''}><summary>${a ? 'Details' : 'More details'}</summary><div class="in">
<div class="field"><span>Category</span>${chips('cat', M.cats().map(c => [c.id, c.name, c.pic]), n.cat)}<button type="button" class="text" style="justify-self:start;padding:0" id="nc">${ui('plus')} New category</button></div>
<label class="field"><span>Description</span><textarea name="desc" maxlength="1000" rows="2">${h(n.desc)}</textarea></label>
<div class="field"><span>How long does it take?</span>${chips('mins', [[0, 'Not sure'], ...D.DURATIONS], D.DURATIONS.some(([v]) => v === n.mins) ? n.mins : n.mins ? 'x' : 0)}<input name="own" type="number" inputmode="numeric" min="1" max="6000" placeholder="Or type the minutes" aria-label="Minutes" value="${n.mins && !D.DURATIONS.some(([v]) => v === n.mins) ? n.mins : ''}"></div>
<div class="field"><span>Keep track of</span>${chips('mode', [['none', 'Nothing'], ['percent', 'Percent'], ['count', 'Pages or count'], ['steps', 'Steps']], n.mode)}<div class="row" id="cnt" ${n.mode === 'count' ? '' : 'hidden'} style="flex-wrap:nowrap"><input name="total" type="number" inputmode="numeric" min="1" placeholder="How many?" aria-label="How many in total" value="${n.total || ''}"><input name="unit" maxlength="20" placeholder="pages" aria-label="Of what" value="${h(n.unit)}"></div></div>
<label class="field" id="au" ${n.cat === 'book' ? '' : 'hidden'}><span>Author</span><input name="author" maxlength="120" value="${h(n.author)}"></label>
<label class="switch"><span>I can do this again and again</span><input type="checkbox" name="again" ${n.again ? 'checked' : ''}></label>
<div class="field"><span>Difficulty</span>${chips('level', [['', 'Any'], ...D.LEVELS.map(l => [l, l])], n.level)}</div>
<label class="field"><span>Tags</span><input name="tags" placeholder="Separate with commas" autocapitalize="off" value="${h(n.tags.join(', '))}"></label>
<label class="field"><span>Link</span><input name="link" type="url" inputmode="url" autocapitalize="off" placeholder="A useful page or video" value="${h(n.links[0] || '')}"></label><p id="bad" class="soft" hidden>That link does not look right. Check it or leave it empty.</p>
<label class="field"><span>Notes</span><textarea name="notes" rows="3">${h(n.notes)}</textarea></label>
<div class="field"><span>Picture</span><div class="pics">${Object.keys(PICS).map(k => `<label><input type="radio" name="pic" value="${k}" aria-label="${k}" ${n.pic === k ? 'checked' : ''}><span>${pic(k)}</span></label>`).join('')}</div></div>
</div></details>
<button class="btn wide">${a ? 'Save' : 'Add it'}</button></form>`, d => {
    const f = $('#ed', d), v = k => f.elements[k]?.value ?? '';
    let own = !!a, ownPic = !!a, ownAgain = !!a;
    const set = (k, x) => { const e = $(`[name=${k}][value="${x}"]`, f); if (e) e.checked = true; };
    f.title.oninput = () => {
      const g = D.guess(f.title.value);
      if (g && !own) { set('cat', g.cat); $('#au', f).hidden = g.cat !== 'book'; $('#hint', d).textContent = `Goes under ${M.cat(g.cat).name}.`; if (!ownAgain) f.again.checked = REPEATS.has(g.cat); }
      if (g && !ownPic) set('pic', g.pic);
    };
    f.onchange = e => {
      if (e.target.name === 'cat') { own = true; $('#au', f).hidden = e.target.value !== 'book'; if (!ownPic) set('pic', M.cat(e.target.value).pic); }
      if (e.target.name === 'pic') ownPic = true;
      if (e.target.name === 'again') ownAgain = true;
      if (e.target.name === 'mode') $('#cnt', f).hidden = e.target.value !== 'count';
      if (e.target.name === 'mins') f.own.value = '';
      if (e.target.name === 'own' && e.target.value) $$('[name=mins]', f).forEach(x => x.checked = false);
    };
    $('#nc', d).onclick = () => { const keep = v('title'); categoryForm(null, () => editForm(a, keep)); };
    f.onsubmit = e => {
      e.preventDefault();
      const t = v('title').trim();
      if (!t) { f.title.placeholder = 'Give it a name first'; return f.title.focus(); }
      const raw = v('link').trim(), link = M.safeUrl(raw);
      if (raw && !link) { $('#bad', d).hidden = false; return f.link.focus(); }
      const cat = v('cat') || 'rest', mode = v('mode') || 'none';
      const out = { title: t, desc: v('desc').trim(), cat, pic: v('pic') || (v('cat') ? M.cat(cat).pic : 'spark'), mins: Math.min(6000, Math.round(+v('own') || +v('mins') || 0)), level: v('level'), tags: [...new Set(v('tags').split(',').map(x => x.trim()).filter(Boolean))].slice(0, 12), notes: v('notes'), author: v('author').trim(), again: f.again.checked, mode, total: Math.max(0, Math.round(+v('total') || 0)), unit: v('unit').trim() || (mode === 'count' ? 'pages' : ''), links: [link, ...n.links.slice(1)].filter(Boolean) };
      if (a) { if (mode !== a.mode) out.cur = 0; Object.assign(a, out); M.save(); closeSheet(); refresh(); toast('Saved.'); }
      else { const b = M.addAct(out); closeSheet(); buzz(); if (!chillCheck(t)) toast('Added to your things.', 'Open', () => go('a/' + b.id)); refresh(); }
    };
    if (!a) { f.title.focus(); if (title) f.title.oninput(); }
  });
};
on.add = () => editForm(null);
export const categoryForm = (c, done) => sheet(c ? 'Edit category' : 'New category', `<form id="cf" style="display:grid;gap:16px" novalidate><label class="field"><span>Name</span><input name="name" maxlength="30" value="${h(c?.name || '')}" autocomplete="off"></label>
<div class="field"><span>Its butterfly</span><div class="pics">${D.CATS.map((x, i) => `<label><input type="radio" name="fly" value="${x.fly}" data-c="${x.color}" aria-label="${h(x.name)} butterfly" ${(c ? c.fly === x.fly : !i) ? 'checked' : ''}><span style="--c:${x.color}">${butterfly(x.fly)}</span></label>`).join('')}</div></div>
<div class="field"><span>Picture</span><div class="pics">${Object.keys(PICS).map((k, i) => `<label><input type="radio" name="pic" value="${k}" aria-label="${k}" ${(c ? c.pic === k : !i) ? 'checked' : ''}><span>${pic(k)}</span></label>`).join('')}</div></div>
<div class="field"><span>Good for</span>${chips('m', D.MOODS.map(m => [m.id, m.name.replace(/^I want (to|a) /, '').replace(/^./, x => x.toUpperCase())]), [...(c?.moods || 'E')], 'checkbox')}</div>
<button class="btn wide">Save</button>${c ? `<button type="button" class="text" id="dc" style="justify-content:center">Delete this category</button>` : ''}</form>`, d => {
  const f = $('#cf', d);
  if (!c) f.name.focus?.();
  f.onsubmit = e => {
    e.preventDefault();
    const name = f.elements.name.value.trim();
    if (!name) return f.elements.name.focus();
    const fly = $('[name=fly]:checked', f), out = { name, fly: fly.value, color: fly.dataset.c, pic: $('[name=pic]:checked', f).value, moods: $$('[name=m]:checked', f).map(x => x.value).join('') };
    if (c) Object.assign(c, out); else S().cats.push({ id: M.uid(), ...out });
    M.save(); closeSheet(); refresh(); done?.();
  };
  if (c) $('#dc', d).onclick = () => ask('Delete this category?', 'The activities in it stay. They move to Rest.', 'Delete', () => { S().acts.forEach(a => { if (a.cat === c.id) a.cat = 'rest'; }); S().cats = S().cats.filter(x => x !== c); M.save(); refresh(); });
});

/* ---------- one activity ---------- */
const opened = new Set(); // tucked-away parts that have been opened, by activity id
const has = (a, k) => opened.has(a.id + k);
const tracker = a => {
  const p = M.progress(a), t = M.progressText(a);
  const inner = a.mode === 'percent' ? `<input type="range" min="0" max="100" step="5" value="${a.cur}" data-in="cur" data-id="${a.id}" aria-label="Progress in percent">`
    : a.mode === 'count' ? `<div class="stepper"><button class="btn quiet" data-do="bump" data-n="-1" data-id="${a.id}" aria-label="One less">−</button><input type="number" inputmode="numeric" min="0" value="${a.cur}" data-in="cur" data-id="${a.id}" aria-label="${h(a.unit || 'Count')} so far"><button class="btn quiet" data-do="bump" data-n="1" data-id="${a.id}" aria-label="One more">+</button></div>${a.unit === 'pages' ? `<div class="row two"><button class="btn small quiet" data-do="bump" data-n="10" data-id="${a.id}">+10 pages</button><button class="btn small quiet" data-do="bump" data-n="25" data-id="${a.id}">+25 pages</button></div>` : ''}`
      : `<div>${a.steps.map((s, i) => `<div class="row" style="flex-wrap:nowrap;gap:0"><label class="step grow"><input type="checkbox" data-in="step" data-i="${i}" data-id="${a.id}" ${s.d ? 'checked' : ''}><span>${h(s.t)}</span></label><button class="icon soft" data-do="step-del" data-i="${i}" data-id="${a.id}" aria-label="Remove step ${h(s.t)}">${ui('x')}</button></div>`).join('')}</div><form class="row" data-form="step" data-id="${a.id}" style="flex-wrap:nowrap"><input name="t" maxlength="200" placeholder="Add a step" aria-label="Add a step" enterkeyhint="done"><button class="btn quiet" aria-label="Add step">${ui('plus')}</button></form>`;
  return `<div class="panel"><h3>${a.cat === 'book' ? 'Reading' : 'So far'}<small class="soft">${h(t)}</small></h3>${vineFor(a)}${inner}${p >= 100 && a.status !== 'done' ? `<p class="center">That is all of it.</p>` : ''}</div>`;
};
const timerPanel = a => {
  const t = M.S.timer, mine = t?.act === a.id;
  return `<div class="panel timer"><div class="ring ${mine && t.on ? 'run' : ''}"><b data-clock>${M.clock(mine ? M.elapsed() : 0)}</b>${butterfly('blue', mine && t.on ? 'breathe' : '')}</div><div class="row" style="justify-content:center;margin-top:12px">${!mine ? `<button class="btn" data-do="t-start" data-id="${a.id}">${ui('play')} Start</button>` : `<button class="btn" data-do="${t.on ? 't-pause' : 't-resume'}">${ui(t.on ? 'pause' : 'play')} ${t.on ? 'Pause' : 'Resume'}</button><button class="btn quiet" data-do="t-stop">${ui('stop')} Stop</button>`}</div></div>`;
};
const area = (a, k, title, ph) => `<div class="panel"><h3>${title}</h3><textarea data-in="${k}" data-id="${a.id}" placeholder="${ph}" aria-label="${title}">${h(a[k])}</textarea></div>`;
export const activity = id => {
  const a = M.act(id);
  if (!a) return { html: top('') + empty(pic('leaf'), 'This one is gone', 'It may have been deleted.', `<a class="btn" href="#/things" data-go="things">My things</a>`) };
  const c = M.cat(a.cat), sess = S().sess.filter(x => x.act === a.id).reverse(), cols = S().cols.filter(x => x.items.includes(a.id)), done = S().fins.filter(f => f.act === a.id);
  const goal = a.cat === 'book' || a.cat === 'watch' ? null : ['mind', 'word'].includes(a.cat) ? ['What I want to get out of it', 'For example: enough to read a menu'] : ['art', 'music', 'food'].includes(a.cat) ? ['Ideas', 'Colours, references, half-thoughts'] : null;
  const show = { timer: M.S.timer?.act === a.id || has(a, 'timer'), notes: a.notes || has(a, 'notes'), goal: goal && (a.goal || has(a, 'goal')), links: a.links.length || has(a, 'links') };
  const extra = [!show.timer && a.status !== 'archived' && ['timer', 'clock', 'Timer'], !show.notes && ['notes', 'note', 'Notes'], goal && !show.goal && ['goal', a.cat === 'mind' || a.cat === 'word' ? 'compass' : 'edit', a.cat === 'mind' || a.cat === 'word' ? 'Goal' : 'Ideas'], !show.links && ['links', 'link', 'Link'], a.mode === 'none' && ['mode', 'leaf', 'Progress'], !cols.length && ['cols', 'album', 'Collection'], a.cat === 'book' && !a.hasCover && ['cover', 'camera', 'Cover']].filter(Boolean);
  const main = {
    todo: `<button class="btn wide" data-do="begin" data-id="${a.id}">Start</button><button class="text" data-do="finish" data-id="${a.id}">I already did this</button>`,
    doing: D.playOf(a) ? `<button class="btn wide" data-do="play" data-id="${a.id}">Carry on</button><div class="row" style="justify-content:center"><button class="text" data-do="finish" data-id="${a.id}">I finished it</button><button class="text" data-do="set-aside" data-id="${a.id}">Set aside for now</button></div>` : `<button class="btn wide" data-do="finish" data-id="${a.id}">I finished it</button><button class="text" data-do="set-aside" data-id="${a.id}">Set aside for now</button>`,
    paused: `<button class="btn wide" data-do="begin" data-id="${a.id}">Carry on</button>`,
    done: `<button class="btn wide" data-do="redo" data-id="${a.id}">Do it again</button>`,
    archived: `<button class="btn wide" data-do="unarchive" data-id="${a.id}">Bring it back</button>`,
  }[a.status];
  return {
    html: `<div style="--c:${h(c.color)}"><div class="hero"><header class="top-bar"><button class="icon" data-do="back" aria-label="Back">${ui('back')}</button><span class="grow"></span>${heart(a)}<button class="icon" data-do="act-menu" data-id="${a.id}" aria-label="More">${ui('more')}</button></header><div class="art">${a.hasCover ? `<img src="${h(M.cover(a))}" alt="Cover of ${h(a.title)}">` : pic(a.pic)}</div>${hills()}</div>
<div class="title" style="padding-bottom:0"><h1 style="overflow-wrap:anywhere">${h(a.title)}</h1>${a.author ? `<p>${h(a.author)}</p>` : ''}<div class="facts">${badge(a.status)}<span>${h(c.name)}</span>${a.mins ? `<span>${M.mins(a.mins)}</span>` : ''}${a.level ? `<span>${h(a.level)}</span>` : ''}</div>${a.desc ? `<p style="color:var(--ink);margin-top:14px;white-space:pre-line;overflow-wrap:anywhere">${h(a.desc)}</p>` : ''}${need(a) ? `<div style="margin-top:14px">${need(a)}</div>` : ''}${a.tags.length ? `<div class="tags">${a.tags.map(t => `<span>${h(t)}</span>`).join('')}</div>` : ''}</div></div>
<div class="pad" style="margin-top:20px;display:grid;justify-items:center;gap:4px">${main}</div>
${show.timer ? timerPanel(a) : ''}${a.mode !== 'none' ? tracker(a) : ''}
${show.goal ? area(a, 'goal', ...goal) : ''}${show.notes ? area(a, 'notes', 'Notes', 'Anything you want to remember') : ''}
${show.links ? `<div class="panel"><h3>Links</h3>${a.links.map((l, i) => `<div class="linkrow"><a href="${h(l)}" target="_blank" rel="noopener noreferrer">${h(l.replace(/^https?:\/\/(www\.)?/, ''))}</a><button class="icon soft" data-do="link-del" data-i="${i}" data-id="${a.id}" aria-label="Remove link">${ui('x')}</button></div>`).join('')}<form class="row" data-form="link" data-id="${a.id}" style="flex-wrap:nowrap"><input name="t" type="text" inputmode="url" autocapitalize="off" autocorrect="off" placeholder="Paste a link" aria-label="Paste a link" enterkeyhint="done"><button class="btn quiet" aria-label="Add link">${ui('plus')}</button></form></div>` : ''}
${cols.length ? `<div class="panel"><h3>In your collections</h3><div class="row">${cols.map(x => `<a class="btn small quiet" href="#/c/${x.id}" data-go="c/${x.id}">${h(x.name)}</a>`).join('')}<button class="text" data-do="pick-cols" data-id="${a.id}">Change</button></div></div>` : ''}
${sess.length || done.length ? `<div class="panel"><details ${has(a, 'past') ? 'open' : ''}><summary>${sess.length ? `${M.span(M.spent(a))} so far` : `Finished ${done.length === 1 ? 'once' : plural(done.length, 'time')}`}</summary><ul class="lines">${[...sess.map(x => [x.at, M.span(x.ms)]), ...done.map(f => [f.at, 'Finished'])].sort((p, q) => q[0] - p[0]).slice(0, 30).map(([t, w]) => `<li><span>${M.nice(t)}</span><span>${w}</span></li>`).join('')}</ul></details></div>` : ''}
${extra.length ? `<section class="block"><p class="lab" style="margin-bottom:10px">Add if you want</p><div class="row" style="gap:8px">${extra.map(([k, i, t]) => `<button class="btn small quiet" data-do="tuck" data-k="${k}" data-id="${a.id}">${ui(i)} ${t}</button>`).join('')}</div></section>` : ''}`,
  };
};
on.tuck = el => {
  const a = A(el), k = el.dataset.k;
  if (k === 'cols') return on['pick-cols'](el);
  if (k === 'cover') return pickCover(a);
  if (k === 'mode') return sheet('Keep track of', `<div class="menu"><button data-m="percent">${ui('leaf')} A percentage</button><button data-m="count">${ui('note')} Pages, lessons or any count</button><button data-m="steps">${ui('check')} A few steps</button></div>`, d => $$('[data-m]', d).forEach(b => b.onclick = () => {
    if (b.dataset.m === 'count') { closeSheet(); return countForm(a); }
    a.mode = b.dataset.m; a.cur = 0; M.save(); closeSheet(); refresh();
  }));
  opened.add(a.id + k); refresh();
  ({ notes: () => $(`[data-in=notes]`)?.focus(), goal: () => $(`[data-in=goal]`)?.focus(), links: () => $('[data-form=link] input')?.focus() })[k]?.();
};
const countForm = a => sheet('Pages or count', `<form id="cn" style="display:grid;gap:16px"><label class="field"><span>How many in total?</span><input name="n" type="number" inputmode="numeric" min="1" placeholder="300"></label><label class="field"><span>Of what?</span><input name="u" maxlength="20" placeholder="pages"></label><button class="btn wide">Save</button></form>`, d => {
  $('#cn', d).onsubmit = e => { e.preventDefault(); const f = e.target; a.mode = 'count'; a.cur = 0; a.total = Math.max(0, Math.round(+f.n.value || 0)); a.unit = f.u.value.trim() || 'pages'; M.save(); closeSheet(); refresh(); }; $('[name=n]', d).focus();
});
const pickCover = a => {
  const i = document.createElement('input');
  i.type = 'file'; i.accept = 'image/*';
  i.onchange = async () => {
    try {
      const url = URL.createObjectURL(i.files[0]), im = new Image();
      im.src = url; await im.decode();
      const k = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      if (M.setCover(a, c.toDataURL('image/jpeg', .8))) refresh();
    } catch { toast('That picture could not be opened. Try another one.'); }
  };
  i.click();
};
on.back = () => back();
on.bored = () => go('bored');
on.fav = el => {
  const a = A(el);
  a.fav = !a.fav; M.save(); buzz();
  $$(`[data-do=fav][data-id="${a.id}"]`).forEach(b => { b.classList.toggle('on', a.fav); b.setAttribute('aria-pressed', a.fav); b.setAttribute('aria-label', a.fav ? 'Remove from favourites' : 'Add to favourites'); b.classList.remove('pop'); void b.offsetWidth; if (a.fav) b.classList.add('pop'); });
};
on.play = el => { buzz(); enterAct(A(el)); };
on.begin = el => { M.begin(A(el)); buzz([10, 40, 14]); if (D.playOf(A(el))) return enterAct(A(el)); refresh(); toast('Have fun.', 'Start a timer', () => { const a = A(el); if (a) { M.startTimer(a); refresh(); } }); };
on.redo = el => { M.redo(A(el)); buzz(); if (D.playOf(A(el))) return enterAct(A(el)); refresh(); };
on['set-aside'] = el => { const a = A(el); if (M.S.timer?.act === a.id) M.stopTimer(); a.status = 'paused'; a.touched = Date.now(); M.save(); refresh(); toast('Set aside. It will be here when you want it.'); };
on.unarchive = el => { const a = A(el); a.status = a.was === 'archived' ? 'todo' : a.was; M.save(); refresh(); toast('It is back in your things.'); };
let beforeFinish = null;
on.finish = el => {
  const a = A(el);
  beforeFinish = M.snapshot();
  M.finish(a); buzz([12, 60, 12, 60, 20]);
  sessionStorage.hatch = '1';
  go('garden');
};
// Offered under the new butterfly, in case the button was pressed by mistake.
on.unfinish = () => { if (!beforeFinish) return; M.restore(beforeFinish); beforeFinish = null; back(); toast('Undone. It is back as it was.'); };
on.bump = el => { const a = A(el); a.cur = Math.max(0, a.cur + +el.dataset.n); if (a.total) a.cur = Math.min(a.total, a.cur); stir(a); };
const stir = a => { a.touched = Date.now(); if (a.status === 'todo' || a.status === 'paused') { a.status = 'doing'; a.begun = a.begun || Date.now(); } M.save(); buzz(8); refresh(); };
on['step-del'] = el => { const a = A(el); a.steps.splice(+el.dataset.i, 1); M.save(); refresh(); };
on['link-del'] = el => { const a = A(el); opened.add(a.id + 'links'); a.links.splice(+el.dataset.i, 1); M.save(); refresh(); };
document.addEventListener('input', e => { const k = e.target.dataset?.in; if (k === 'notes' || k === 'goal') { const a = A(e.target); if (a) { a[k] = e.target.value; opened.add(a.id + k); M.save(); } } });
document.addEventListener('change', e => {
  const k = e.target.dataset?.in, a = k && A(e.target);
  if (!a) return;
  if (k === 'cur') { a.cur = Math.max(0, Math.round(+e.target.value || 0)); if (a.mode === 'percent') a.cur = Math.min(100, a.cur); else if (a.total) a.cur = Math.min(a.total, a.cur); stir(a); }
  if (k === 'step') { a.steps[+e.target.dataset.i].d = e.target.checked; stir(a); }
});
document.addEventListener('submit', e => {
  const k = e.target.dataset?.form;
  if (!k) return;
  e.preventDefault();
  const a = A(e.target), t = e.target.t.value.trim();
  if (!t) return e.target.t.focus();
  if (k === 'step') a.steps.push({ t, d: false });
  if (k === 'link') { const l = M.safeUrl(t); if (!l) return toast('That link does not look right.'); a.links.push(l); }
  M.save(); refresh(); $(`[data-form=${k}] input`)?.focus();
});

/* timer */
on['t-start'] = el => { opened.add(el.dataset.id + 'timer'); M.startTimer(A(el)); buzz(); refresh(); };
on['t-pause'] = () => { M.pauseTimer(); buzz(); refresh(); };
on['t-resume'] = () => { M.resumeTimer(); buzz(); refresh(); };
on['t-stop'] = () => {
  const t = M.S.timer, ms = M.elapsed(), done = n => { closeSheet(); opened.delete(t.act + 'timer'); M.stopTimer(n); refresh(); toast(n >= 1000 ? `Saved ${M.span(n)}.` : 'Timer stopped.'); };
  if (ms < 3 * 36e5) return done(ms);
  sheet('That is a long one', `<p>The timer ran for ${M.span(ms)}. How long was it really?</p><div class="row">${[[30, '30 min'], [60, '1 hour'], [120, '2 hours'], [0, 'As long as it says']].map(([m, w]) => `<button class="btn quiet" data-m="${m}">${w}</button>`).join('')}</div>`, d => $$('[data-m]', d).forEach(b => b.onclick = () => done(+b.dataset.m * 6e4 || ms)));
};

/* menus */
on['act-menu'] = el => {
  const a = A(el);
  sheet(a.title, `<div class="menu"><button data-k="edit">${ui('edit')} Edit</button><button data-k="cols">${ui('album')} Add to a collection</button>${a.status !== 'done' && a.status !== 'archived' ? `<button data-k="done">${ui('check')} Mark as finished</button>` : ''}${a.cat === 'book' ? `<button data-k="cover">${ui('camera')} ${a.hasCover ? 'Change' : 'Add'} the cover</button>` : ''}${a.hasCover ? `<button data-k="nocover">${ui('x')} Remove the cover</button>` : ''}${a.status !== 'archived' ? `<button data-k="archive">${ui('box')} Archive</button>` : ''}<button class="bad" data-k="delete">${ui('trash')} Delete</button></div>`, d => $$('[data-k]', d).forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'edit') return editForm(a);
    if (k === 'cols') return on['pick-cols'](el);
    if (k === 'cover') { pickCover(a); return closeSheet(); }
    closeSheet();
    if (k === 'done') return on.finish(el);
    if (k === 'nocover') { M.setCover(a, ''); return refresh(); }
    const before = M.snapshot(), undo = () => { M.restore(before); refresh(); };
    if (k === 'archive') { if (M.S.timer?.act === a.id) M.stopTimer(); a.was = a.status; a.status = 'archived'; M.save(); on.back(); toast('Archived. Find it under My things.', 'Undo', undo); }
    if (k === 'delete') { M.removeAct(a); on.back(); toast('Deleted.', 'Undo', undo); }
  }));
};
on['pick-cols'] = el => {
  const a = A(el), s = S();
  if (!s.cols.length) return import('./more.js').then(m => m.collectionForm(null, c => { c.items.push(a.id); M.save(); refresh(); toast(`Added to ${c.name}.`); }));
  sheet('Collections', `<div class="menu">${s.cols.map(c => `<label class="step"><input type="checkbox" value="${c.id}" ${c.items.includes(a.id) ? 'checked' : ''}><span>${h(c.name)}</span></label>`).join('')}</div><div class="row two"><button class="btn quiet" id="nw">New one</button><button class="btn" data-close>Done</button></div>`, d => {
    d.addEventListener('change', e => { const c = s.cols.find(x => x.id === e.target.value); c.items = e.target.checked ? [...c.items, a.id] : c.items.filter(i => i !== a.id); M.save(); refresh(); });
    $('#nw', d).onclick = () => import('./more.js').then(m => m.collectionForm(null, c => { c.items.push(a.id); M.save(); refresh(); toast(`Added to ${c.name}.`); }));
  });
};
