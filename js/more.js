// The garden, collections, settings and the About page.
import { $, $$, calm, ui, pic, hills, butterfly, perched, gardenScene, aboutScene, flutter, sprig, PICS } from './art.js';
import * as D from './data.js';
import * as M from './store.js';
import { h, buzz, toast, sheet, closeSheet, ask, go, swap, tile, card, top, empty, chips, refresh, on, isApple, installed } from './shell.js';
import { categoryForm } from './pages.js';

const S = () => M.S;

/* ---------- garden ---------- */
const SPOTS = [[94, 262, -18, .92], [326, 232, 24, .92], [42, 262, -40, .72], [232, 340, 12, .76], [338, 166, 30, .74], [160, 322, -8, .78]];
const HOMES = [[236, 172, -14, 1.38], [142, 196, 16, 1.38]];
let offset = 0, homeAt = 0, hatching = false;
const monthOf = o => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() - o, 1); };
const inMonth = (t, d) => { const x = new Date(t); return x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth(); };
const oldest = () => { const f = S().fins[0]; if (!f) return 0; const a = new Date(f.at), n = new Date(); return Math.max(0, (n.getFullYear() - a.getFullYear()) * 12 + n.getMonth() - a.getMonth()); };
const place = (e, x, y, r, s) => { e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`; };
const words = n => ['nothing', 'one thing', 'two things', 'three things', 'four things', 'five things', 'six things'][n] || `${n} things`;
// Two weeks without finishing anything: the garden says something kind instead of nothing.
const quietSpell = () => Date.now() - (S().fins.at(-1)?.at || S().born) >= 14 * M.DAY;
const lookBack = (fins, d) => {
  const out = [], sess = S().sess.filter(x => inMonth(x.at, d)), time = sess.reduce((t, x) => t + x.ms, 0), count = {};
  [...fins, ...sess].forEach(x => { count[x.c] = (count[x.c] || 0) + 1; });
  const fav = Object.entries(count).sort((a, b) => b[1] - a[1])[0], month = d.toLocaleDateString('en-GB', { month: 'long' });
  if (offset === 0) {
    const wk = Date.now() - 7 * M.DAY, wf = fins.filter(f => f.at > wk).length || S().fins.filter(f => f.at > wk).length, wt = S().sess.filter(x => x.at > wk).reduce((t, x) => t + x.ms, 0);
    if (wf || wt) out.push(`In the last week you ${[wf && `finished ${words(wf)}`, wt >= 6e4 && `spent ${M.span(wt)} on your things`].filter(Boolean).join(' and ') || 'made a start'}.`);
  }
  if (fins.length || time >= 6e4) out.push(`${month} ${offset ? 'had' : 'has had'} ${fins.length ? `${words(fins.length)} finished` : 'some time well spent'}${time >= 6e4 ? `, with ${M.span(time)} on the timer` : ''}${fav ? `, mostly ${M.cat(fav[0]).name.toLowerCase()}` : ''}.`);
  const reading = S().acts.filter(a => a.cat === 'book' && a.status === 'doing' && a.mode !== 'none' && a.cur);
  if (!offset && reading.length) out.push(`You are at ${M.progressText(reading[0])} in ${reading[0].title}.`);
  return out;
};
export const garden = () => {
  const d = monthOf(offset), fins = S().fins.filter(f => inMonth(f.at, d)), month = d.toLocaleDateString('en-GB', { month: 'long' }), old = oldest(), prose = lookBack(fins, d);
  const started = S().acts.filter(a => a.begun && a.status !== 'archived').sort((a, b) => b.begun - a.begun).slice(0, 5);
  const year = d.getFullYear() === new Date().getFullYear() ? '' : ' ' + d.getFullYear();
  return {
    tab: 'garden', enter() { offset = 0; },
    html: `<div class="scene">${gardenScene()}<header><h1>${month} garden</h1><p>${fins.length ? 'A few lovely things you did.' : offset ? 'A quiet month.' : 'Fresh leaves, ready for the first visitor.'}</p></header></div>
<div class="cap"><div id="cap" aria-live="polite"></div><div id="pic"></div></div>
${old ? `<div class="months"><button class="icon" data-do="month" data-n="1" ${offset >= old ? 'disabled' : ''} aria-label="Earlier month">${ui('back')}</button><b>${month}${year}</b><button class="icon" data-do="month" data-n="-1" ${offset ? '' : 'disabled'} aria-label="Later month">${ui('next')}</button></div>` : ''}
${prose.length ? `<section class="block"><h2 style="margin-bottom:8px">Looking back</h2><div class="prose">${prose.map(p => `<p>${h(p)}</p>`).join('')}</div></section>` : ''}
${fins.length ? `<section class="block"><details open><summary>Everything from ${month}</summary><ul class="lines">${[...fins].reverse().map(f => `<li><span>${M.act(f.act) ? `<a href="#/a/${f.act}" data-go="a/${f.act}">${h(f.t)}</a>` : h(f.t)}</span><span>${M.nice(f.at)}</span></li>`).join('')}</ul></details></section>` : ''}
${started.length ? `<section class="block"><details><summary>Recently started</summary><ul class="lines">${started.map(a => `<li><span><a href="#/a/${a.id}" data-go="a/${a.id}">${h(a.title)}</a></span><span>${M.nice(a.begun)}</span></li>`).join('')}</ul></details></section>` : ''}`,
    after(r) { plant(r, fins); },
  };
};
const NS = 'http://www.w3.org/2000/svg';
const say = (t, s, line, fly, link) => {
  const c = $('#cap'); if (!c) return;
  c.className = line ? 'line' : ''; $('#pic').innerHTML = fly ? butterfly(fly) : '';
  c.innerHTML = `<b>${h(t)}</b>${s ? `<span>${h(s)}</span>` : ''}${link || ''}`;
};
const plant = (r, fins) => {
  const box = $('#bfs', r), fresh = sessionStorage.hatch && fins.length && !offset && !hatching;
  const make = (cls, label, html, fn) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'bf ' + cls); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', label); g.innerHTML = html;
    const f = () => { if (cls === 'rest') flutter(g, 1300, 260); fn(); };
    g.onclick = f; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
    box.append(g); return g;
  };
  const line = f => `${M.cat(f.c).name}, ${M.nice(f.at).toLowerCase()}`;
  const add = (f, i) => { const g = make('rest', f.t, perched(f.fly), () => say(f.t, line(f).replace(/today|yesterday/, x => x), 0, f.fly)); g.dataset.i = i % 6; return g; };
  const blue = make('blue', 'The blue butterfly', perched('blue'), () => { homeAt = 1 - homeAt; flutter(blue, 1500, 170); place(blue, ...HOMES[homeAt]); });
  place(blue, ...HOMES[homeAt]);
  // Each finish has its own spot, so the seventh takes the place of the first.
  const n = fins.length, old = fresh ? n - 1 : n;
  for (let i = Math.max(0, old - 6); i < old; i++) place(add(fins[i], i), ...SPOTS[i % 6]);
  $('#chr', r).style.display = offset ? 'none' : '';
  if (fresh) {
    delete sessionStorage.hatch; hatching = true;
    const f = fins[n - 1], chr = $('#chr', r);
    scrollTo(0, 0); say('Something is hatching', '');
    chr.classList.add('quiver');
    setTimeout(() => {
      hatching = false;
      if (!box.isConnected) return;
      chr.classList.remove('quiver'); chr.style.transition = 'opacity .7s'; chr.style.opacity = 0;
      const leaving = $$('.rest', box).find(g => g.dataset.i === String((n - 1) % 6));
      if (leaving) { leaving.style.opacity = 0; setTimeout(() => leaving.remove(), 800); }
      const g = add(f, n - 1);
      place(g, 262, 400, 0, .2); flutter(g, 1500, 170); g.getBoundingClientRect(); place(g, ...SPOTS[(n - 1) % 6]); buzz(16);
      setTimeout(() => { say(f.t, '', 0, f.fly, `<span class="next">Just hatched. <button class="text" data-do="unfinish">Undo</button></span><span class="next"><button class="text" data-do="bored">Find something else</button></span>`); chr.style.opacity = 1; $('.cap')?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }, calm() ? 0 : 1900);
    }, calm() ? 0 : 1700);
  } else if (!offset && quietSpell()) say('Slow down, you’re doing fine\nYou can’t be everything you wanna be before your time', '', 1);
  else if (fins.length) say('Tap a butterfly', 'Each one remembers something you finished.');
  else if (offset) say('No butterflies this month', 'Every garden has quiet ones.');
  else say('A butterfly hatches here', 'whenever you finish something.', 0, '', `<span><button class="text" style="padding:0;color:var(--ink);text-decoration:underline;text-underline-offset:3px" data-do="bored">Find something to do</button></span>`);
};
on.month = el => { offset = Math.max(0, offset + +el.dataset.n); refresh(); };

/* ---------- collections ---------- */
const COLORS = ['#f58a55', '#f4bf2a', '#9dbb45', '#46b98a', '#5ab0ff', '#a779dc', '#e283a6', '#cf9350'];
const itemsOf = c => c.items.map(M.act).filter(Boolean);
export const collectionForm = (c, done) => sheet(c ? 'Edit collection' : 'New collection', `<form id="kf" style="display:grid;gap:16px" novalidate><label class="field"><span>Name</span><input name="name" maxlength="60" placeholder="Things to do this weekend" value="${h(c?.name || '')}" autocomplete="off"></label><label class="field"><span>Description</span><input name="desc" maxlength="300" placeholder="Optional" value="${h(c?.desc || '')}"></label>
<div class="field"><span>Colour</span><div class="pics">${COLORS.map((x, i) => `<label><input type="radio" name="color" value="${x}" aria-label="Colour ${i + 1}" ${(c ? c.color === x : i === S().cols.length % COLORS.length) ? 'checked' : ''}><span style="background:${x}"></span></label>`).join('')}</div></div>
<div class="field"><span>Picture</span><div class="pics">${Object.keys(PICS).map((k, i) => `<label><input type="radio" name="pic" value="${k}" aria-label="${k}" ${(c ? c.pic === k : k === 'heart') ? 'checked' : ''}><span>${pic(k)}</span></label>`).join('')}</div></div><button class="btn wide">${c ? 'Save' : 'Create'}</button></form>`, d => {
  const f = $('#kf', d).elements;
  if (!c) f.name.focus();
  $('#kf', d).onsubmit = e => {
    e.preventDefault();
    const name = f.name.value.trim();
    if (!name) { f.name.placeholder = 'Give it a name first'; return f.name.focus(); }
    const out = { name, desc: f.desc.value.trim(), color: $('[name=color]:checked', d)?.value || COLORS[0], pic: $('[name=pic]:checked', d).value };
    let x = c;
    if (c) Object.assign(c, out); else { x = { id: M.uid(), items: [], ...out }; S().cols.push(x); }
    M.save(); closeSheet(); buzz(); done ? done(x) : c ? refresh() : go('c/' + x.id);
  };
});
on['new-col'] = () => collectionForm(null);
export const collections = () => ({
  html: `${top('Collections', `<button class="icon" data-do="new-col" aria-label="New collection">${ui('plus')}</button>`, 'Little scrapbooks for things that belong together.')}<section class="block" style="margin-top:4px">${S().cols.length ? `<div class="albums">${S().cols.map(c => `<a class="album" style="--c:${c.color}" href="#/c/${c.id}" data-go="c/${c.id}"><span class="tile">${pic(c.pic)}</span><b>${h(c.name)}</b><small>${itemsOf(c).length === 1 ? '1 thing' : itemsOf(c).length + ' things'}</small></a>`).join('')}</div>`
    : empty(sprig(), 'No scrapbooks yet', 'Group things any way you like: weekend plans, books to read, things to try with friends.', `<button class="btn" data-do="new-col">Make one</button>`)}</section>`,
});
let arranging = false;
export const collection = id => {
  const c = S().cols.find(x => x.id === id);
  if (!c) return { html: top('') + empty(pic('leaf'), 'This one is gone', 'It may have been deleted.', `<a class="btn" href="#/collections" data-go="collections">Collections</a>`) };
  const l = itemsOf(c);
  return {
    enter() { arranging = false; },
    html: `<div class="hero" style="--c:${c.color}"><header class="top-bar"><button class="icon" data-do="back" aria-label="Back">${ui('back')}</button><span class="grow"></span><button class="icon" data-do="col-menu" data-id="${c.id}" aria-label="More">${ui('more')}</button></header><div class="art" style="height:130px">${pic(c.pic)}</div>${hills()}</div><div class="title"><h1 style="overflow-wrap:anywhere">${h(c.name)}</h1>${c.desc ? `<p>${h(c.desc)}</p>` : ''}</div>
<section class="block" style="margin-top:0">${l.length ? `<div class="row" style="margin-bottom:18px"><button class="btn small" data-do="col-add" data-id="${c.id}">${ui('plus')} Add things</button>${l.length > 1 ? `<button class="btn small quiet" data-do="arrange">${arranging ? 'Done' : 'Arrange'}</button>` : ''}</div>${arranging ? `<ul class="lines arrange">${l.map((a, i) => `<li><b>${h(a.title)}</b><button class="icon" data-do="col-move" data-c="${c.id}" data-id="${a.id}" data-n="-1" ${i ? '' : 'disabled style="opacity:.25"'} aria-label="Move ${h(a.title)} up">${ui('up')}</button><button class="icon" data-do="col-move" data-c="${c.id}" data-id="${a.id}" data-n="1" ${i < l.length - 1 ? '' : 'disabled style="opacity:.25"'} aria-label="Move ${h(a.title)} down">${ui('down')}</button><button class="icon soft" data-do="col-drop" data-c="${c.id}" data-id="${a.id}" aria-label="Take ${h(a.title)} out">${ui('x')}</button></li>`).join('')}</ul>` : `<div class="scraps">${l.map(a => card(a)).join('')}</div>`}`
      : empty(pic(c.pic), 'A blank page', 'Choose a few things to keep here.', `<button class="btn" data-do="col-add" data-id="${c.id}">Add things</button>`)}</section>`,
  };
};
const colOf = el => S().cols.find(x => x.id === (el.dataset.c || el.dataset.id));
on.arrange = () => { arranging = !arranging; refresh(); };
on['col-move'] = el => { const c = colOf(el), l = itemsOf(c).map(a => a.id), i = l.indexOf(el.dataset.id), j = i + +el.dataset.n; [l[i], l[j]] = [l[j], l[i]]; c.items = l; M.save(); buzz(8); refresh(); };
on['col-drop'] = el => { const c = colOf(el), before = M.snapshot(); c.items = c.items.filter(i => i !== el.dataset.id); M.save(); refresh(); toast('Taken out of this collection.', 'Undo', () => { M.restore(before); refresh(); }); };
on['col-add'] = el => {
  const c = colOf(el), l = M.alive();
  if (!l.length) return on.add();
  sheet('Add things', `<div class="menu">${l.map(a => `<label class="step"><input type="checkbox" value="${a.id}" ${c.items.includes(a.id) ? 'checked' : ''}><span>${h(a.title)}</span></label>`).join('')}</div><button class="btn wide" data-close>Done</button>`, d => d.addEventListener('change', e => { const id = e.target.value; c.items = e.target.checked ? [...c.items, id] : c.items.filter(i => i !== id); M.save(); refresh(); }));
};
on['col-menu'] = el => {
  const c = colOf(el);
  sheet(c.name, `<div class="menu"><button data-k="edit">${ui('edit')} Rename or change</button><button class="bad" data-k="del">${ui('trash')} Delete collection</button></div>`, d => $$('[data-k]', d).forEach(b => b.onclick = () => {
    if (b.dataset.k === 'edit') return collectionForm(c);
    const before = M.snapshot();
    closeSheet(); S().cols = S().cols.filter(x => x !== c); M.save(); on.back(); toast('Collection deleted. Your things are still here.', 'Undo', () => { M.restore(before); refresh(); });
  }));
};

/* ---------- settings ---------- */
export const settings = () => {
  const s = S(), me = s.me;
  return {
    html: `${top('Settings')}
<div class="panel" style="margin-top:0"><label class="field"><span>Your name</span><input data-set="name" maxlength="30" placeholder="Optional" autocomplete="given-name" value="${h(me.name)}"></label></div>
<div class="panel"><h3>Look and feel</h3><div class="field"><span>Theme</span>${chips('theme', [['auto', 'Dark in the evening'], ['light', 'Light'], ['dark', 'Dark']], s.set.theme)}</div>${navigator.vibrate ? `<label class="switch"><span>Small vibrations</span><input type="checkbox" data-set="buzz" ${s.set.buzz ? 'checked' : ''}></label>` : ''}</div>
<div class="panel"><h3>Suggestions</h3><label class="switch"><span>Mix in new ideas when I’m bored</span><input type="checkbox" data-set="ideas" ${s.set.ideas ? 'checked' : ''}></label><div class="field"><span>Usual free time</span>${chips('time', [[0, 'Any'], ...D.DURATIONS.slice(0, 5)], me.time)}</div>
<details><summary>What I like</summary><div class="in">${chips('interests', D.INTERESTS.map(([n]) => [n, n]), me.interests, 'checkbox')}<div class="field"><span>What I enjoy</span>${chips('kinds', D.KINDS.map(([n]) => [n, n]), me.kinds, 'checkbox')}</div></div></details>
${s.hidden.length ? `<button class="text" style="padding:0;justify-self:start" data-do="unhide">Bring back ${s.hidden.length} hidden idea${s.hidden.length > 1 ? 's' : ''}</button>` : ''}</div>
<div class="panel"><h3>Adding things</h3><div class="field"><span>Usual length for new things</span>${chips('mins', [[0, 'Not set'], ...D.DURATIONS], s.set.mins)}</div><div class="field"><span>Your own categories</span><div class="row">${s.cats.map(c => `<button class="btn small quiet" data-do="cat-edit" data-id="${c.id}">${h(c.name)}</button>`).join('')}<button class="btn small quiet" data-do="cat-new">${ui('plus')} New</button></div></div></div>
<div class="panel"><h3>Your data</h3><p class="soft">Everything is stored only on this phone. If the phone is lost or its browser data is cleared, a backup file is the only way to get it back.</p><div class="row two"><button class="btn small" data-do="export">Save a backup</button><button class="btn small quiet" data-do="import">Restore one</button></div>${s.set.backup ? `<small class="soft">Last backup: ${M.nice(s.set.backup).toLowerCase()}</small>` : ''}</div>
<div class="panel"><div class="menu">${installed() ? '' : `<button data-do="install">${ui('home')} Put Farelia on the home screen</button>`}<a href="#/about" data-go="about">${ui('bfly')} About Farelia</a><button class="bad" data-do="wipe">${ui('trash')} Clear everything</button></div></div>`,
    after(r) {
      r.onchange = e => {
        const t = e.target, k = t.name, s = S(), me = s.me;
        if (t.dataset.set === 'name') me.name = t.value.trim();
        else if (t.dataset.set) { s.set[t.dataset.set] = t.checked; buzz(); }
        else if (k === 'theme') { s.set.theme = t.value; dispatchEvent(new Event('theme')); }
        else if (k === 'time') me.time = +t.value;
        else if (k === 'mins') s.set.mins = +t.value;
        else if (k === 'interests' || k === 'kinds') me[k] = $$(`[name=${k}]:checked`, r).map(x => x.value);
        else return;
        M.save();
      };
    },
  };
};
on.unhide = () => { S().hidden = []; M.save(); refresh(); toast('They are back in Discover.'); };
on['cat-new'] = () => categoryForm(null);
on['cat-edit'] = el => categoryForm(S().cats.find(c => c.id === el.dataset.id));
on.export = async () => {
  const d = new Date(), z = n => String(n).padStart(2, '0'), file = new File([M.exportData()], `farelia-backup-${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.json`, { type: 'application/json' });
  if (isApple && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); refresh(); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = file.name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 6e4); refresh(); toast('Backup saved to your downloads.');
};
on.import = () => {
  const i = document.createElement('input');
  i.type = 'file'; i.accept = '.json,application/json,text/plain';
  i.onchange = async () => {
    const text = await i.files[0].text(), run = () => {
      const before = M.snapshot();
      try { M.importData(text); dispatchEvent(new Event('theme')); toast('Welcome back. Everything is in place.'); swap('home'); refresh(); } catch { M.restore(before); toast('That file is not a Farelia backup.'); }
    };
    S().acts.length ? ask('Replace what is here?', 'Restoring a backup replaces everything currently in Farelia on this phone.', 'Replace', run) : run();
  };
  i.click();
};
on.wipe = () => ask('Clear everything?', 'All your things, collections and gardens will be deleted from this phone. This cannot be undone.', 'Clear everything', () => { M.wipe(); dispatchEvent(new Event('theme')); swap('home'); refresh(); toast('All cleared.'); });

/* ---------- about ---------- */
export const about = () => ({
  html: `<section id="about"><div class="about-top"><button class="icon" data-do="back" aria-label="Back">${ui('back')}</button>${aboutScene()}<h1>About Farelia</h1></div><div class="txt">
<p class="lead">Farelia was made by Dheerajnath, with too little sleep and an unreasonable number of butterflies.</p>
<p>It was scientifically tested on one person, who got bored during the test. We consider this a success.</p>
<p>There are no streaks, no guilt and no notifications. If you ignore this app for a month, it will not send you a sad owl.</p>
<p>Side effects may include finishing a book, owning too many paintbrushes, and saying “just one more” about something that isn’t a reel.</p>
<p>No butterflies were harmed. One is a little dramatic.</p></div><div id="air"></div></section><div id="veil" role="dialog" aria-modal="true" aria-label="A hidden message" hidden><p id="msg"></p></div>`,
  after: flock,
});
const unfold = s => { const b = Uint8Array.from(atob(s), c => c.charCodeAt(0)); return new TextDecoder().decode(b.map((x, i) => x ^ (37 + i * 7 % 61)).reverse()); };
const NOTE = 'C1VBWy8hKyQyRlxBRCZqPT06TxBOXyFsKigARVtdMihuOz0GSF9aL2k/I35GQF9JJTggPBZEXlsfIiggOEBcS18vPW8zM0gORlVjOTQzPl0QQ1dlID87QQdBXC0uOjAxSX4=';
let airTimer;
const flock = r => {
  clearInterval(airTimer);
  const page = $('#about', r), air = $('#air', r), veil = $('#veil', r), msg = $('#msg', r);
  const smalls = ['book', 'move', 'art', 'mind'].map(k => { const b = document.createElement('button'); b.innerHTML = butterfly(k); b.setAttribute('aria-label', 'A small butterfly'); b.onclick = () => flit(b); air.append(b); return b; });
  const big = document.createElement('button');
  big.id = 'big'; big.innerHTML = butterfly('blue'); big.setAttribute('aria-label', 'The blue butterfly'); air.append(big);
  const seat = () => {
    const W = page.clientWidth, ps = $$('.txt p', page);
    smalls.forEach((b, i) => { const p = ps[i]; b.dataset.y = p.offsetTop + p.offsetHeight + 5; b.style.top = b.dataset.y + 'px'; b.style.left = (i % 2 ? 28 : W - 84) + 'px'; b.style.rotate = (i % 2 ? 18 : -20) + 'deg'; });
    big.style.left = W * .565 + 'px'; big.style.top = W * .1 + 'px'; big.style.rotate = '-14deg';
  };
  const flit = b => { flutter(b, 1900, 190); b.style.left = 24 + Math.random() * (page.clientWidth - 92) + 'px'; b.style.top = +b.dataset.y + Math.random() * 4 - 2 + 'px'; };
  let turn = 0, taps = 0, last = 0, home = null;
  if (!calm()) airTimer = setInterval(() => { if (!page.isConnected) return clearInterval(airTimer); if (veil.hidden && !document.hidden) flit(smalls[turn++ % 4]); }, 6000);
  const settle = () => { if (page.isConnected && veil.hidden) seat(); };
  seat(); document.fonts?.ready.then(settle); addEventListener('resize', settle);
  big.onclick = () => {
    if (home !== null) return close();
    const t = Date.now(); taps = t - last < 700 ? taps + 1 : 1; last = t; buzz(6);
    if (taps >= 5) { taps = 0; return reveal(); }
    const a = 5 * taps;
    if (!calm()) big.animate([{ transform: 'none' }, { transform: `rotate(${a}deg) scale(${1 + taps * .03})` }, { transform: `rotate(${-a}deg)` }, { transform: 'none' }], { duration: 220, iterations: 2, easing: 'ease-in-out' });
  };
  const reveal = () => {
    const p = big.getBoundingClientRect(), L = big.offsetWidth / 2, T = big.offsetHeight / 2, x0 = p.left + p.width / 2 - L, y0 = p.top + p.height / 2 - T;
    home = big.style.cssText; veil.hidden = false; msg.textContent = unfold(NOTE); big.classList.add('up'); flutter(big, 2100, 170);
    big.style.transition = 'none'; big.style.left = x0 + 'px'; big.style.top = y0 + 'px';
    const x = innerWidth / 2 - L - x0, y = innerHeight * .36 - T - y0, end = `translate(${x}px,${y}px) rotate(14deg) scale(2.7)`;
    // translate sits inside the resting -14 degree tilt, so undo that tilt while in the air
    big.style.rotate = '0deg';
    big.animate([{ transform: 'rotate(-14deg)' }, { transform: `translate(${-x0 * .75}px,${y * .3}px) rotate(-40deg) scale(1.3)`, offset: .35 }, { transform: `translate(${x * .4 + 60}px,${y * .85 + 50}px) rotate(20deg) scale(1.9)`, offset: .7 }, { transform: end.replace('14deg', '0deg') }], { duration: calm() ? 1 : 2400, easing: 'ease-in-out', fill: 'forwards' }).onfinish = () => msg.classList.add('on');
  };
  const close = () => {
    if (home === null || !msg.classList.contains('on')) return;
    msg.classList.remove('on');
    const now = getComputedStyle(big).transform, back = home;
    veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calm() ? 1 : 1100, fill: 'forwards' }).onfinish = e => { veil.hidden = true; e.target.cancel(); };
    big.getAnimations().forEach(a => a.cancel()); flutter(big, 1400, 180);
    big.animate([{ transform: now }, { transform: 'rotate(-14deg)' }], { duration: calm() ? 1 : 1700, easing: 'cubic-bezier(.45,.05,.3,1)' }).onfinish = () => { big.classList.remove('up'); big.style.transition = 'none'; big.style.cssText = back; requestAnimationFrame(() => big.style.transition = ''); home = null; };
  };
  veil.onclick = close;
  page.onkeydown = e => { if (e.key === 'Escape') close(); };
};
