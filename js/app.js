// Start-up: draws the shared shapes, picks the theme, and shows the right screen.
import { $, $$, DEFS, ui, butterfly, calm } from './art.js';
import * as M from './store.js';
import { h, here, go, landing, on, growAll, closeSheet, toast, hush, isApple } from './shell.js';
import * as P from './pages.js';
import * as Y from './play.js';
import * as X from './more.js';
import { doing } from './do.js';
import './games.js';
import './jigsaw.js';
import './how.js';

$('#defs').innerHTML = DEFS;
const app = $('#app'), nav = $('#nav');

/* theme */
const dark = matchMedia('(prefers-color-scheme:dark)');
const theme = () => {
  const n = new Date().getHours(), t = M.S.set.theme, night = t === 'dark' || (t === 'auto' && (dark.matches || n >= 19 || n < 6));
  document.body.classList.toggle('night', night);
  document.body.classList.toggle('late', P.late());
  tint();
};
const tint = () => {
  const s = getComputedStyle(document.body), r = here().split('/')[0], sky = ['home', 'things', 'discover', 'garden', 'about', 'bored'].includes(r) && M.S.ready && !document.body.classList.contains('intro');
  $('meta[name=theme-color]').content = s.getPropertyValue(sky || !M.S.ready ? '--sky1' : '--sheet').trim();
  document.documentElement.style.setProperty('--bg', s.getPropertyValue('--sheet'));
};
dark.addEventListener('change', theme);
addEventListener('theme', theme);

/* screens */
const ROUTES = { home: P.home, things: P.things, favourites: P.favourites, a: P.activity, bored: Y.bored, surprise: Y.surprise, do: doing, discover: Y.discover, garden: X.garden, collections: X.collections, c: X.collection, settings: X.settings, about: X.about };
const TABS = [['home', 'Home', 'home'], ['things', 'My things', 'things'], ['bored', 'I’m bored', ''], ['discover', 'Discover', 'compass'], ['garden', 'Garden', 'garden']];
const drawNav = tab => {
  const t = M.S.timer, a = t && M.act(t.act), at = here();
  nav.innerHTML = `${a && at !== 'a/' + a.id ? `<div id="mini"><a href="#/a/${a.id}" data-go="a/${a.id}">${h(a.title)}</a><b data-clock>${M.clock(M.elapsed())}</b><button class="icon" data-do="${t.on ? 't-pause' : 't-resume'}" aria-label="${t.on ? 'Pause' : 'Resume'} timer">${ui(t.on ? 'pause' : 'play')}</button></div>` : ''}<nav class="nav-in" aria-label="Main">${TABS.map(([id, n, i]) => `<a href="#/${id}" data-go="${id}" ${tab === id ? 'aria-current="page"' : ''} class="${i ? '' : 'mid'}">${i ? ui(i) : `<i>${butterfly('blue')}</i>`}<span>${n}</span></a>`).join('')}</nav>`;
};
let opening = false, playing = false, waiting = false;
const render = (arriving, fresh = arriving) => {
  P.stopOpening();
  const [name, id, sub] = here().split('/'), ready = M.S.ready, view = ready ? (ROUTES[name] || P.home) : P.hello;
  if (arriving && ready) view(id, sub).enter?.();
  const v = view(id, sub), y = arriving ? landing() : scrollY;
  const rows = $$('.scroller,.chips.one', app).map(e => e.scrollLeft);
  const intro = opening && ready && (name === 'home' || view === P.home) && !calm();
  opening = false;
  if (intro) document.body.classList.add('intro');
  app.classList.toggle('enter', fresh && !intro);
  app.classList.toggle('bare', !!v.bare);
  app.onchange = null;
  app.innerHTML = v.html;
  nav.hidden = !!v.bare;
  if (!v.bare) drawNav(v.tab);
  v.after?.(app, fresh);
  if (!arriving) $$('.scroller,.chips.one', app).forEach((e, i) => { e.scrollLeft = rows[i] || 0; });
  growAll(app);
  scrollTo(0, y);
  if (intro) { playing = true; P.playOpening(() => { playing = false; if (waiting) { waiting = false; render(false); } }); }
  if (fresh) { tint(); clearTimeout(settled); settled = setTimeout(() => app.classList.remove('enter'), 1100); }
};
let settled;
addEventListener('hashchange', () => { closeSheet(); render(true); });
addEventListener('refresh', () => { if (playing) waiting = true; else render(false); });
addEventListener('opening', () => { opening = true; });
addEventListener('entered', () => render(false, true));

document.addEventListener('click', e => {
  const l = e.target.closest('[data-go]');
  if (l) { e.preventDefault(); closeSheet(); hush(); return go(l.dataset.go); }
  const b = e.target.closest('[data-do]');
  if (b && !b.disabled) { if (b.tagName === 'A') e.preventDefault(); on[b.dataset.do]?.(b, e); }
});
document.addEventListener('keydown', e => { const b = e.target; if ((e.key === 'Enter' || e.key === ' ') && b.getAttribute?.('role') === 'button' && b.dataset.do) { e.preventDefault(); on[b.dataset.do]?.(b); } });

/* once a second: running clocks. now and then: one slow flight on the home screen */
setInterval(() => { if (!document.hidden && M.S.timer?.on) $$('[data-clock]').forEach(c => { c.textContent = M.clock(M.elapsed()); }); }, 1000);
setInterval(() => { if (!document.hidden && !calm() && here() === 'home' && M.S.ready && !$('dialog')) P.hopHome(); }, 13000);
setInterval(theme, 6e4);

/* An app, not a page. iPhones ignore the no-zoom setting, so pinching is stopped here as well.
   Holding a finger on something opens no browser menu, except on text you type and links you saved. */
['gesturestart', 'gesturechange', 'gestureend'].forEach(n => document.addEventListener(n, e => e.preventDefault(), { passive: false }));
if (isApple) document.addEventListener('touchmove', e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', e => { if (matchMedia('(pointer:coarse)').matches && !e.target.closest('input,textarea,select,.linkrow a')) e.preventDefault(); });

/* leaving and coming back */
const leave = () => { if (M.S.ready) { M.S.left = Date.now(); M.save(); } };
const arrive = () => { theme(); if (M.S.ready) P.noticeReturn(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); else { if (M.reload()) render(false); arrive(); navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {}); } });
addEventListener('pagehide', leave);
M.whenFull(() => toast('This phone’s storage for Farelia is full. Removing a few book covers will help.'));

history.scrollRestoration = 'manual';
// Only a newly opened app gets the opening. A session that was already open, one brought back from recent apps
// or one reloading for an update still has this mark.
const reopened = sessionStorage.opened;
sessionStorage.opened = '1';
playing = true; arrive(); playing = waiting = false; // anything to say on return is ready before the first drawing
opening = !reopened;
render(true);

/* works offline; a new version waits for a tap */
if ('serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('Farelia has a new version.', 'Refresh', () => location.reload()); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
