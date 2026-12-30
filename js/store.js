// Everything the person adds lives here, in this browser's own storage. Nothing is sent anywhere.
import { CATS, IDEAS, idea, INTERESTS, MOODS, STATUS } from './data.js';
import { PICS, SPECIES_IDS } from './art.js';

const KEY = 'farelia.v1', COVER = 'farelia.cover.';
export const PHOTO = 'farelia.jigsaw'; // a photo chosen for the jigsaw. Too big for ordinary saves, and left out of backups
export const DAY = 864e5;
const REST = 4 * DAY; // how long something skipped stays away, unless nothing else fits
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const str = (v, n = 400) => typeof v === 'string' ? v.slice(0, n) : '';
const num = (v, d = 0) => Number.isFinite(+v) && v !== null && v !== '' ? Math.max(0, +v) : d;
const arr = v => Array.isArray(v) ? v : [];
const safeId = v => /^[\w-]{1,40}$/.test(v) ? v : uid();
const oneOf = (v, list, d) => list.includes(v) ? v : d;
export const safeUrl = u => {
  u = str(u, 2000).trim();
  if (!u) return '';
  if (!/^[a-z][a-z\d+.-]*:/i.test(u)) u = 'https://' + u;
  try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href : ''; } catch { return ''; }
};

const cleanAct = a => ({
  id: safeId(a.id), title: str(a.title, 120) || 'Untitled', desc: str(a.desc, 1000), cat: safeId(a.cat || 'rest'), pic: oneOf(a.pic, Object.keys(PICS), 'spark'),
  mins: num(a.mins), level: str(a.level, 20), tags: arr(a.tags).map(t => str(t, 30)).filter(Boolean).slice(0, 12), links: arr(a.links).map(l => safeUrl(l)).filter(Boolean).slice(0, 20),
  notes: str(a.notes, 20000), goal: str(a.goal, 4000), author: str(a.author, 120), moods: str(a.moods, 6), again: !!a.again, fav: !!a.fav, from: str(a.from, 40),
  status: oneOf(a.status, Object.keys(STATUS), 'todo'), was: oneOf(a.was, Object.keys(STATUS), 'todo'),
  mode: oneOf(a.mode, ['none', 'percent', 'count', 'steps'], 'none'), cur: num(a.cur), total: num(a.total), unit: str(a.unit, 20),
  steps: arr(a.steps).map(s => ({ t: str(s?.t, 200), d: !!s?.d })).filter(s => s.t).slice(0, 60),
  made: num(a.made, Date.now()), begun: num(a.begun), touched: num(a.touched), shown: num(a.shown), hasCover: !!a.hasCover,
});
// Half-finished games and where each list of ideas had got to. Every game checks its own before using it.
const cleanPlay = p => Object.fromEntries(Object.entries(p && typeof p === 'object' ? p : {}).filter(([k, v]) => /^[a-z\d]{1,20}$/.test(k) && v && typeof v === 'object' && JSON.stringify(v).length < 2e4));
const clean = d => {
  d = d && typeof d === 'object' ? d : {};
  const p = d.me || {}, s = d.set || {};
  return {
    v: 1, born: num(d.born, Date.now()), ready: !!d.ready,
    me: { name: str(p.name, 30), interests: arr(p.interests).filter(i => INTERESTS.some(([n]) => n === i)), kinds: arr(p.kinds).map(k => str(k, 20)), time: num(p.time) },
    set: { theme: oneOf(s.theme, ['auto', 'light', 'dark'], 'auto'), buzz: s.buzz !== false, mins: num(s.mins), ideas: s.ideas !== false, view: oneOf(s.view, ['grid', 'list'], 'grid'), sort: oneOf(s.sort, ['new', 'recent', 'name', 'short'], 'new'), backup: num(s.backup), noInstall: !!s.noInstall, noTaste: !!s.noTaste },
    acts: arr(d.acts).map(cleanAct),
    cols: arr(d.cols).map(c => ({ id: safeId(c.id), name: str(c.name, 60) || 'Collection', desc: str(c.desc, 300), pic: oneOf(c.pic, Object.keys(PICS), 'heart'), color: /^#[\da-f]{6}$/i.test(c.color) ? c.color : '#f58a55', items: arr(c.items).filter(i => /^[\w-]{1,40}$/.test(i)) })),
    cats: arr(d.cats).map(c => ({ id: safeId(c.id), name: str(c.name, 30) || 'Category', pic: oneOf(c.pic, Object.keys(PICS), 'spark'), fly: oneOf(c.fly, SPECIES_IDS, 'art'), color: /^#[\da-f]{6}$/i.test(c.color) ? c.color : '#f58a55', moods: str(c.moods, 6) })),
    fins: arr(d.fins).map(f => ({ id: safeId(f.id), act: safeId(f.act), t: str(f.t, 120), c: safeId(f.c || 'rest'), fly: oneOf(f.fly, SPECIES_IDS, 'rest'), at: num(f.at, Date.now()) })).sort((a, b) => a.at - b.at),
    sess: arr(d.sess).map(x => ({ act: safeId(x.act), t: str(x.t, 120), c: safeId(x.c || 'rest'), at: num(x.at), ms: num(x.ms) })),
    hidden: arr(d.hidden).map(h => str(h, 40)),
    rests: Object.fromEntries(Object.entries(d.rests && typeof d.rests === 'object' ? d.rests : {}).filter(([k, t]) => /^(i:)?[\w-]{1,40}$/.test(k) && Number.isFinite(t) && Date.now() - t < REST)),
    timer: d.timer && d.timer.act ? { act: safeId(d.timer.act), acc: num(d.timer.acc), on: num(d.timer.on) } : null,
    left: num(d.left), greeted: str(d.greeted, 12), joke: str(d.joke, 12), play: cleanPlay(d.play),
  };
};

let raw = null; // what this copy of the app last read or wrote
const read = () => { try { return JSON.parse(raw = localStorage.getItem(KEY)); } catch { return null; } };
export let S = clean(read());
let onFull = () => {};
export const whenFull = f => { onFull = f; };
export const save = () => { try { const j = JSON.stringify(S); localStorage.setItem(KEY, j); raw = j; return true; } catch { onFull(); return false; } };
export const snapshot = () => JSON.stringify(S);
export const restore = j => { S = clean(JSON.parse(j)); save(); };
// Another open copy of the app may have written since; pick its changes up.
export const reload = () => { if (localStorage.getItem(KEY) === raw) return false; S = clean(read()); return true; };

/* covers are kept apart so that ordinary saves stay small */
export const cover = a => a.hasCover ? localStorage.getItem(COVER + a.id) || '' : '';
export const setCover = (a, data) => {
  try { if (data) localStorage.setItem(COVER + a.id, data); else localStorage.removeItem(COVER + a.id); } catch { onFull(); return false; }
  a.hasCover = !!data; return save();
};
const coverKeys = () => Object.keys(localStorage).filter(k => k.startsWith(COVER));
coverKeys().forEach(k => { if (!S.acts.some(a => COVER + a.id === k)) localStorage.removeItem(k); });

export const exportData = () => {
  S.set.backup = Date.now(); save();
  return JSON.stringify({ app: 'farelia', at: new Date().toISOString(), data: S, covers: Object.fromEntries(coverKeys().map(k => [k.slice(COVER.length), localStorage.getItem(k)])) });
};
export const importData = text => {
  const j = JSON.parse(text);
  if (j?.app !== 'farelia' || !j.data) throw new Error('not a backup');
  coverKeys().forEach(k => localStorage.removeItem(k));
  localStorage.removeItem(PHOTO);
  S = clean(j.data); S.ready = true;
  const covers = j.covers || {};
  S.acts.forEach(a => {
    const c = covers[a.id];
    a.hasCover = false;
    if (typeof c === 'string' && /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(c)) { try { localStorage.setItem(COVER + a.id, c); a.hasCover = true; } catch { onFull(); } }
  });
  save();
};
export const wipe = () => { coverKeys().forEach(k => localStorage.removeItem(k)); localStorage.removeItem(KEY); localStorage.removeItem(PHOTO); S = clean(null); };

/* ---------- lookups ---------- */
export const cats = () => [...CATS, ...S.cats];
export const cat = id => cats().find(c => c.id === id) || CATS[CATS.length - 1];
export const act = id => S.acts.find(a => a.id === id);
export const alive = () => S.acts.filter(a => a.status !== 'archived');
export const progress = a => a.mode === 'percent' ? Math.min(100, a.cur) : a.mode === 'count' ? (a.total ? Math.min(100, a.cur / a.total * 100) : 0) : a.mode === 'steps' ? (a.steps.length ? a.steps.filter(s => s.d).length / a.steps.length * 100 : 0) : 0;
export const progressText = a => a.mode === 'percent' ? `${Math.round(a.cur)}%` : a.mode === 'count' ? `${a.cur}${a.total ? ' of ' + a.total : ''}${a.unit ? ' ' + a.unit : ''}` : a.mode === 'steps' ? `${a.steps.filter(s => s.d).length} of ${a.steps.length} steps` : '';
export const spent = a => S.sess.filter(x => x.act === a.id).reduce((t, x) => t + x.ms, 0);
export const lastSeen = a => Math.max(a.touched, a.begun, a.made);

/* ---------- changes ---------- */
export const addAct = f => {
  const c = cat(f.cat);
  const a = cleanAct({ pic: c.pic, moods: '', mins: S.set.mins, ...f, steps: arr(f.steps).map(s => typeof s === 'string' ? { t: s } : s), id: uid(), made: Date.now(), status: 'todo' });
  S.acts.unshift(a); save(); return a;
};
export const addIdea = i => S.acts.find(a => a.from === i.id && a.status !== 'archived') || addAct({ ...i, id: undefined, from: i.id });
export const owned = i => S.acts.some(a => a.from === i.id && a.status !== 'archived');
export const letRest = key => { S.rests[key] = Date.now(); save(); };
export const begin = a => { delete S.rests[a.id]; a.status = 'doing'; a.begun = a.touched = Date.now(); save(); };
export const finish = a => {
  if (S.timer?.act === a.id) stopTimer();
  S.fins.push({ id: uid(), act: a.id, t: a.title, c: a.cat, fly: cat(a.cat).fly, at: Date.now() });
  a.touched = Date.now();
  if (a.again) { a.status = 'todo'; if (a.mode !== 'none') { a.cur = 0; a.steps.forEach(s => s.d = false); } } else a.status = 'done';
  save();
};
export const redo = a => { a.status = 'doing'; a.begun = a.touched = Date.now(); if (progress(a) >= 100) { a.cur = 0; a.steps.forEach(s => s.d = false); } save(); };
export const removeAct = a => { S.acts = S.acts.filter(x => x !== a); S.cols.forEach(c => c.items = c.items.filter(i => i !== a.id)); if (S.timer?.act === a.id) S.timer = null; save(); };

/* ---------- timer ---------- */
export const elapsed = () => S.timer ? S.timer.acc + (S.timer.on ? Date.now() - S.timer.on : 0) : 0;
export const startTimer = a => { if (S.timer && S.timer.act !== a.id) stopTimer(); S.timer = { act: a.id, acc: 0, on: Date.now() }; if (a.status !== 'doing') begin(a); save(); };
export const pauseTimer = () => { S.timer.acc = elapsed(); S.timer.on = 0; save(); };
export const resumeTimer = () => { S.timer.on = Date.now(); save(); };
export const stopTimer = ms => {
  const t = S.timer, a = t && act(t.act), n = ms ?? elapsed();
  S.timer = null;
  if (a && n >= 1000) { S.sess.push({ act: a.id, t: a.title, c: a.cat, at: Date.now(), ms: n }); a.touched = Date.now(); }
  save(); return n;
};

/* ---------- words ---------- */
export const mins = m => !m ? '' : m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : m === 60 ? '1 hour' : `${m / 60} hours`;
export const span = ms => { const m = Math.round(ms / 6e4); return m < 1 ? 'under a minute' : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };
export const clock = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), z = n => String(n).padStart(2, '0'); return `${h ? h + ':' : ''}${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`; };
export const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
export const nice = t => {
  if (dayKey(t) === dayKey()) return 'Today';
  if (dayKey(t) === dayKey(Date.now() - DAY)) return 'Yesterday';
  const d = new Date(t);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) });
};

/* ---------- choosing something to do ---------- */
export const myCats = () => new Set(S.me.interests.map(i => INTERESTS.find(([n]) => n === i)?.[1]).filter(Boolean));
const kindMoods = () => ({ Relaxing: 'R', Entertaining: 'E', Creative: 'C', Educational: 'L', Intellectual: 'LH', Adventurous: 'H', Productive: 'P' });
export const moodsOf = x => x.moods || cat(x.cat).moods || '';

// How much more often something comes up in the deck because of what the person likes. Never zero, so it stays a surprise.
export const taste = x => { const k = S.me.kinds.map(k => kindMoods()[k]).join(''); return (myCats().has(x.cat) ? 3 : 1) * ([...moodsOf(x)].some(m => k.includes(m)) ? 1.5 : 1); };
export const resting = key => Date.now() - (S.rests[key] || 0) < REST;

// Returns up to n choices, best first. Own things come first; new ideas fill the gaps.
export const recommend = ({ mood = '', time = 0, skip = new Set(), n = 3 } = {}) => {
  const now = Date.now(), likes = myCats(), kinds = S.me.kinds.map(k => kindMoods()[k]).join('');
  const moodName = MOODS.find(m => m.id === mood)?.short;
  const rate = (x, own) => {
    const fits = !time || !x.mins || x.mins <= time, bits = own && (x.mode !== 'none' || x.status === 'doing');
    if (!fits && !bits) return null;
    if (mood && !moodsOf(x).includes(mood)) return null;
    if (skip.has(own ? x.id : 'i:' + x.id)) return null;
    let s = Math.random() * 2.5;
    if (time && x.mins && fits) s += 2.5 * Math.min(1, x.mins / time) + .5; // an hour deserves more than a five-minute idea
    if (!fits) s -= .5;
    if (!time && S.me.time && x.mins && x.mins <= S.me.time) s += .6;
    if (likes.has(x.cat)) s += 1;
    if ([...moodsOf(x)].some(m => kinds.includes(m))) s += .7;
    let why;
    if (own) {
      if (x.fav) s += 1.2;
      if (x.status === 'doing') s += 1;
      if (now - x.shown < 6 * 36e5) s -= 2.5; else if (now - x.shown < 2 * DAY) s -= .8;
      const last = S.fins.filter(f => f.act === x.id).at(-1)?.at || 0;
      if (now - last < DAY) s -= 3; else if (last && now - last < 4 * DAY) s -= 1;
      why = [!fits && `You can do a bit of it in ${mins(time)}.`, x.status === 'doing' && 'You have already started this one.', x.fav && 'It is one of your favourites.', x.status === 'paused' && 'You set this aside earlier.',
        last && now - last > 7 * DAY && 'You have not done this in a while.', time && x.mins && fits && `It fits into ${mins(time)}.`, moodName && `You asked for ${moodName}.`, now - x.made > 7 * DAY ? 'It has been waiting in your collection.' : 'You added this recently.'];
    } else {
      why = [likes.has(x.cat) && `A new idea, because you like ${cat(x.cat).name.toLowerCase()}.`, moodName && `A new idea if you want ${moodName}.`, 'A new idea from Discover.'];
    }
    return { x, own, s, why, tired: resting(own ? x.id : 'i:' + x.id) };
  };
  const mine = S.acts.filter(a => ['todo', 'doing', 'paused'].includes(a.status)).map(a => rate(a, true)).filter(Boolean).sort((a, b) => b.s - a.s);
  const news = S.set.ideas ? IDEAS.filter(i => !owned(i) && !S.hidden.includes(i.id)).map(i => rate(i, false)).filter(Boolean).sort((a, b) => b.s - a.s) : [];
  const out = [];
  const take = (list, strict) => { for (const r of list) { if (out.length >= n) break; if (out.includes(r) || (strict && out.some(o => o.x.cat === r.x.cat))) continue; out.push(r); } };
  for (const t of [false, true]) { const m = mine.filter(r => r.tired === t), w = news.filter(r => r.tired === t); take(m, true); take(m, false); take(w, true); take(w, false); }
  // Give each card its own reason where there is more than one to choose from.
  const used = new Set();
  return out.map(r => { const l = r.why.filter(Boolean), why = l.find(w => !used.has(w)) || l[0]; used.add(why); return { ...r, why }; });
};
export const markShown = list => { const t = Date.now(); list.forEach(r => { if (r.own) r.x.shown = t; }); save(); };
export { idea };
