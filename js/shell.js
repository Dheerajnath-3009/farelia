// The parts every screen shares: text safety, sheets, toasts, touch feedback, moving between screens.
import { $, $$, calm, ui, pic, butterfly, vine, growVine } from './art.js';
import { S, cat, cover, progress, progressText, mins } from './store.js';
import { STATUS, needs, playOf } from './data.js';

export const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const buzz = (p = 12) => { if (S.set.buzz) navigator.vibrate?.(p); };

/* ---------- toast ---------- */
let toastTimer;
export const toast = (text, label, fn) => {
  const t = $('#toast');
  clearTimeout(toastTimer);
  t.innerHTML = `<span>${h(text)}</span>${label ? `<button>${h(label)}</button>` : ''}`;
  t.classList.add('on');
  const hide = () => t.classList.remove('on');
  if (label) $('button', t).onclick = () => { hide(); fn(); };
  toastTimer = setTimeout(hide, label ? 7000 : 3800);
};

export const hush = () => $('#toast').classList.remove('on');

/* ---------- bottom sheets ---------- */
let current = null;
export const closeSheet = () => {
  const d = current;
  if (!d) return;
  current = null;
  d.classList.add('out');
  const end = () => { d.close(); d.remove(); };
  calm() ? end() : setTimeout(end, 260);
};
export const sheet = (title, html, setup) => {
  closeSheet();
  const d = document.createElement('dialog');
  d.className = 'sheet';
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="sheet-in"><div class="sheet-top"><h2>${h(title)}</h2><button class="icon" data-close aria-label="Close">${ui('x')}</button></div>${html}</div>`;
  document.body.append(d);
  current = d;
  d.addEventListener('cancel', e => { e.preventDefault(); if (current === d) closeSheet(); });
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) closeSheet(); });
  d.showModal();
  setup?.(d);
  return d;
};
export const ask = (title, text, yes, fn, tone = 'danger') => sheet(title, `<p>${h(text)}</p><div class="row two"><button class="btn quiet" data-close>Cancel</button><button class="btn ${tone}" id="yes">${h(yes)}</button></div>`, d => { $('#yes', d).onclick = () => { closeSheet(); fn(); }; });
// Keep sheets above the on-screen keyboard on iPhone.
const vv = window.visualViewport;
if (vv) {
  const fit = () => document.documentElement.style.setProperty('--kb', Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px');
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
}

/* ---------- moving between screens ---------- */
export const here = () => location.hash.slice(2) || 'home';
let deep = 0;
const spots = {};
let goingBack = true;
export const go = to => { if (to === here()) return scrollTo({ top: 0, behavior: 'smooth' }); spots[here()] = scrollY; goingBack = false; deep++; location.hash = '/' + to; };
// Open a screen with another one behind it, so that Back lands there.
export const through = (mid, to) => { if (here() !== mid) { spots[here()] = scrollY; deep++; history.pushState(null, '', '#/' + mid); } go(to); };
export const swap = to => { goingBack = false; history.replaceState(null, '', '#/' + to); dispatchEvent(new HashChangeEvent('hashchange')); };
export const back = (or = 'home') => { if (deep > 0) { deep--; history.back(); } else swap(or); };
export const returning = () => goingBack; // true while a screen is being drawn because of Back
export const landing = () => { const y = goingBack ? spots[here()] || 0 : 0; goingBack = true; return y; };

/* ---------- small building blocks ---------- */
export const tile = (a, cls = '') => {
  const c = cat(a.cat), img = a.hasCover && cover(a);
  return `<span class="tile ${img ? 'photo' : ''} ${cls}" style="--c:${h(c.color)}">${img ? `<img src="${h(img)}" alt="">` : pic(a.pic)}</span>`;
};
export const heart = a => `<button class="icon heart ${a.fav ? 'on' : ''}" data-do="fav" data-id="${h(a.id)}" aria-pressed="${a.fav}" aria-label="${a.fav ? 'Remove from' : 'Add to'} favourites">${ui('heart')}</button>`;
export const badge = s => `<span class="badge s-${s}">${ui(STATUS[s][1])}${STATUS[s][0]}</span>`;
const lastP = {};
export const vineFor = a => { const p = progress(a), was = lastP[a.id] ?? 0; lastP[a.id] = p; return `<span data-vine="${p}">${vine(was)}</span>`; };
export const growAll = root => requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-vine]', root).forEach(v => growVine(v.firstElementChild, +v.dataset.vine))));
export const meta = a => [cat(a.cat).name, mins(a.mins).replace(/ /g, '\u00a0')].filter(Boolean).map(h).join(' · ');

export const need = x => { const n = needs(x), k = playOf(x); return n ? `<span class="need">${ui('box')}Needs: ${h(n.replace(/^./, c => c.toLowerCase()))}</span>` : k ? `<span class="need in">${ui('play')}You can do it right here</span>` : ''; };
export const enterAct = a => { const k = playOf(a); k ? through('a/' + a.id, `do/${k}/${a.id}`) : go('a/' + a.id); };

export const card = (a, view = 'grid') => `<article class="card ${view}" style="--c:${h(cat(a.cat).color)}">
<a href="#/a/${h(a.id)}" data-go="a/${h(a.id)}">${tile(a)}<span class="card-t"><b>${h(a.title)}</b><small>${meta(a)}</small>${a.desc && view === 'list' ? `<small class="clip">${h(a.desc)}</small>` : ''}${a.mode !== 'none' && progress(a) > 0 ? `<small class="prog"><i style="width:${progress(a)}%"></i></small><small>${h(progressText(a))}</small>${a.status === 'paused' ? badge('paused') : ''}` : a.status !== 'todo' ? badge(a.status) : ''}</span></a>${heart(a)}</article>`;
export const top = (title, right = '', sub = '') => `<header class="top-bar"><button class="icon" data-do="back" aria-label="Back">${ui('back')}</button><span class="grow"></span>${right}</header><div class="title"><h1>${h(title)}</h1>${sub ? `<p>${h(sub)}</p>` : ''}</div>`;
export const empty = (art, title, text, buttons = '') => `<div class="empty">${art}<h2>${h(title)}</h2><p>${h(text)}</p>${buttons}</div>`;
export const chips = (name, list, val, type = 'radio') => `<div class="chips">${list.map(([v, t, p]) => `<label class="chip"><input type="${type}" name="${name}" value="${h(v)}" ${(Array.isArray(val) ? val.includes(v) : String(val) === String(v)) ? 'checked' : ''}><span>${p ? pic(p) : ''}${h(t)}</span></label>`).join('')}</div>`;
export const rest = (sel = 'fly') => butterfly('blue', sel);
export const refresh = () => dispatchEvent(new Event('refresh'));
export const on = {}; // what each data-do button does
export const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const installed = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
