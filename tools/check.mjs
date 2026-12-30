// Walks through the whole app in a phone-sized browser and fails on any problem. Needs Playwright.
// Usage: node tools/check.mjs [folder for screenshots]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url).pathname, shots = process.argv[2], only = process.argv[3]; // name one part to run just that
if (shots) await mkdir(shots, { recursive: true });
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const server = createServer(async (q, r) => {
  const p = new URL(q.url, 'http://x').pathname.replace(/^\/farelia\//, '') || 'index.html';
  try { const b = await readFile(root + p); r.writeHead(200, { 'content-type': types[p.split('.').pop()] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}/farelia/`;
const b = await chromium.launch(), errors = [];
const DAY = 864e5, key = 'farelia.v1';
const open = async (at, opt = {}, seed) => {
  const c = await b.newContext({ ...devices['iPhone 13'], screen: opt.viewport || devices['iPhone 13'].screen, defaultBrowserType: undefined, userAgent: undefined, serviceWorkers: 'block', acceptDownloads: true, ...opt }), p = await c.newPage(); p.setDefaultTimeout(5000);
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await p.clock.install({ time: new Date(at) });
  if (seed) await p.addInitScript(([k, s]) => { if (!localStorage[k]) localStorage[k] = JSON.stringify(s); }, [key, seed]);
  await p.goto(base); await p.clock.resume();
  return p;
};
const shot = async (p, n, full) => {
  const wide = await p.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth) - screen.width);
  assert.ok(wide <= 0, `${n} scrolls sideways by ${wide}`);
  if (shots) await p.screenshot({ path: `${shots}/${n}.png`, fullPage: !!full, scale: 'css' });
};
const data = p => p.evaluate(k => JSON.parse(localStorage[k]), key);
const wait = (p, ms) => p.waitForTimeout(ms);
const nav = (p, h) => p.evaluate(x => { location.hash = '/' + x; }, h);
let done = 0; const ok = t => { done++; console.log('ok  ' + t); };

/* sample data */
const mk = (id, title, cat, pic, x = {}) => ({ id, title, cat, pic, made: Date.parse('2026-11-01'), ...x }), now = Date.parse('2026-12-29T23:30:00');
const names = [['Paint a flower', 'art'], ['Read a novel', 'book'], ['Play table tennis', 'move'], ['Learn a chess opening', 'mind'], ['Evening walk', 'out'], ['Make waffles', 'food'], ['Practise garba', 'music'], ['Watch a film', 'watch']];
const seed = { v: 1, ready: true, born: now - 60 * DAY, me: { name: 'Asha' }, left: now - 5 * 36e5, acts: [mk('n1', 'Malgudi Days', 'book', 'book', { status: 'doing', mode: 'count', cur: 120, total: 300, unit: 'pages', begun: now - 3 * DAY, touched: now - DAY, author: 'R. K. Narayan' }), mk('n2', 'Paint a koi', 'art', 'fish', { fav: true, mins: 60 }), mk('n3', 'Go to the mountains', 'out', 'hill', { status: 'paused' })], fins: [...names.map(([t, c], i) => ({ id: 'f' + i, act: 'x' + i, t, c, fly: c, at: now - (9 - i) * DAY })), { id: 'g', act: 'y', t: 'Sketch a leaf', c: 'art', fly: 'art', at: now - 40 * DAY }] };
const firstRun = async () => {
/* first run */
let p = await open('2026-12-29T16:00:00');
await wait(p, 900); await shot(p, '01-welcome');
await p.click('text=Come in'); await p.click('text="Art"'); await p.click('text="Maths"'); await p.fill('#nm', 'Asha'); await wait(p, 700); await shot(p, '02-interests');
await p.click('text="Next"'); await p.click('text="Relaxing"'); await p.click('text="30 minutes"'); await wait(p, 700); await shot(p, '03-enjoy');
await p.click('text="Next"'); await wait(p, 700);
for (const t of await p.$$('.pk')) if ((await p.$$('.pk input:checked')).length < 4) await t.click();
await p.fill('#own input', 'Read Emma'); await p.press('#own input', 'Enter'); await shot(p, '04-starters');
assert.match(await p.textContent('#hd'), /5 things/); await p.click('#hd'); await wait(p, 5500); await shot(p, '05-home', 1);
let d = await data(p); assert.equal(d.acts.length, 5); assert.deepEqual(d.me.interests, ['Art', 'Maths']); assert.equal(d.acts.find(a => a.title === 'Read Emma').cat, 'book'); ok('first run');

/* add, edit, track */
await p.click('nav >> text=My things'); await p.fill('#qa input', 'Learn some <b>Telugu</b>'); await p.press('#qa input', 'Enter');
await p.click('#toast button'); await wait(p, 500); await shot(p, '06-edit');
await p.fill('[name=desc]', 'Ten minutes at a time'); await p.click('#ed >> text="Steps"'); await p.fill('[name=tags]', 'evening, words'); await p.fill('[name=link]', 'javascript:alert(1)'); await p.click('#ed .btn.wide');
assert.ok(await p.isVisible('#bad')); await p.fill('[name=link]', 'example.com/telugu'); await p.click('#ed .btn.wide'); await wait(p, 600); await shot(p, '07-things', 1);
d = await data(p); const tel = d.acts.find(a => /Telugu/.test(a.title)); assert.equal(tel.links[0], 'https://example.com/telugu'); assert.deepEqual(tel.tags, ['evening', 'words']);
await p.click('.card >> text=Telugu'); await wait(p, 400);
for (const s of ['Hello', 'Thank you']) { await p.fill('[data-form=step] input', s); await p.press('[data-form=step] input', 'Enter'); }
await p.click('text="Start"'); await p.click('.step >> text=Hello'); await p.click('text="Notes"'); await p.fill('[data-in=notes]', 'ela unnavu'); await p.click('text="Timer"'); await p.click('.timer >> text=Start');
await p.clock.fastForward(25 * 6e4); await wait(p, 1500); await shot(p, '08-activity', 1);
await nav(p, 'home'); await wait(p, 900); assert.ok(await p.isVisible('#mini')); await shot(p, '09-home-timer');
await p.click('#mini a'); await p.click('text="Stop"'); await wait(p, 300);
d = await data(p); assert.ok(d.sess[0].ms > 24 * 6e4); assert.equal(d.acts.find(a => a.id === tel.id).notes, 'ela unnavu'); ok('add, edit, steps, notes, timer');

/* finish and hatch, then undo */
await p.click('text="I finished it"'); await wait(p, 900); await shot(p, '10-hatching'); await wait(p, 4200); await shot(p, '11-garden', 1);
assert.match(await p.textContent('#cap'), /Just hatched/); assert.equal((await p.$$('#bfs .rest')).length, 1); assert.equal((await data(p)).fins.length, 1);
await p.click('text="Undo"'); await wait(p, 500); assert.equal((await data(p)).fins.length, 0); assert.match(p.url(), /#\/a\//); ok('finish hatches one butterfly, undo works');

/* delete, undo, archive, restore */
await nav(p, 'a/' + tel.id); await p.click('[data-do=act-menu]'); await wait(p, 500); await shot(p, '12-menu'); await p.click('text="Delete"'); await wait(p, 300); assert.equal((await data(p)).acts.length, 5);
await p.click('#toast button'); assert.equal((await data(p)).acts.length, 6);
await nav(p, 'a/' + tel.id); await p.click('[data-do=act-menu]'); await p.click('text="Archive"'); await wait(p, 300); assert.equal((await data(p)).acts.find(a => a.id === tel.id).status, 'archived');
await nav(p, 'a/' + tel.id); await p.click('text="Bring it back"'); assert.equal((await data(p)).acts.find(a => a.id === tel.id).status, 'doing'); ok('delete, undo, archive, bring back');

await p.context().close();
};
const bored = async () => {
const p = await open('2026-12-29T16:00:00', {}, { ...seed, acts: [...seed.acts, ...[['Paint a flower','art','bloom'],['Take a nap','rest','moon'],['Watch a film','watch','film'],['Read a poem','book','book']].map(([t, c, k], i) => mk('m' + i, t, c, k, { mins: 20 }))] });
/* I'm bored, with five skips */
await nav(p, 'home'); await p.click('.bored'); await wait(p, 700); await shot(p, '13-mood'); await p.click('.mood >> text=relax'); await wait(p, 600); await shot(p, '14-time'); await p.click('.time >> text="30 min"');
await wait(p, 4200); await shot(p, '15-ideas', 1); assert.equal((await p.$$('.pick')).length, 3); assert.equal((await p.$$('.pick.chosen')).length, 1);
for (let i = 0; i < 5; i++) { assert.equal((await p.$$('.say')).length, 0); await p.click('.pick >> nth=0 >> text="Skip"'); await wait(p, 600); }
await wait(p, 600); await shot(p, '16-five-skips'); assert.match(await p.textContent('.say'), /thinking about this a little too much/);
await p.click('.pick >> nth=1 >> [data-do=pick-start]'); await wait(p, 1500); assert.match(p.url(), /#\/a\//); ok('I’m bored: three ideas, one pick, remark after five skips');

/* surprise deck */
await nav(p, 'surprise'); await wait(p, 700); await shot(p, '17-deck'); await p.click('#from >> text="My things"'); await wait(p, 200); await p.click('#deck'); await wait(p, 3400); await shot(p, '18-deck-open'); await p.click('text="Pick again"'); await wait(p, 3400); await p.click('text="See details"'); await wait(p, 400); assert.match(p.url(), /#\/a\//); ok('surprise deck');

await p.context().close();
};
const roundOne = async () => {
/* Back keeps the three ideas */
const keys = p => p.$$eval('.pick', l => l.map(c => c.dataset.key)), titles = p => p.$$eval('.pick h3', l => l.map(c => c.textContent)), ask = async p => { await nav(p, 'home'); await p.click('.bored'); await wait(p, 300); await p.click('.mood >> text="Surprise me"'); await wait(p, 200); await p.click('.time >> text="30 min"'); await wait(p, 500); };
const p = await open('2026-12-29T16:00:00', {}, { ...seed, acts: [] });
await ask(p); const three = await titles(p); assert.equal(three.length, 3); await p.click('.pick >> nth=1 >> [data-do=pick-start]'); await wait(p, 1400); assert.match(p.url(), /#\/(a|do)\//);
while (!p.url().endsWith('#/bored')) { await p.goBack(); await wait(p, 400); } assert.deepEqual(await titles(p), three); assert.equal(await p.textContent('.pick >> nth=1 >> [data-do=pick-start]'), 'Carry on'); await wait(p, 1200); await shot(p, 'r1-back');
await ask(p); assert.equal((await p.$$('.pick')).length, 3); // starting again asks again
/* a skip lasts, and an idea can be turned down for good */
const k = (await keys(p)).findIndex(x => x.startsWith('i:')), key = (await keys(p))[k]; await p.click(`.pick >> nth=${k} >> text="Skip"`); await wait(p, 600); await shot(p, 'r1-skip'); assert.ok((await data(p)).rests[key]); assert.equal((await p.$$('.pick')).length, 3);
await p.reload(); await wait(p, 400); const later = d => p.evaluate(async ([key, d]) => { const M = await import(new URL('js/store.js', location.href)), t = Date.now; Date.now = () => t() + d * M.DAY; let n = 0; for (let i = 0; i < 60; i++) if (M.recommend({ n: 40 }).some(r => 'i:' + r.x.id === key)) n++; Date.now = t; return n; }, [key, d]);
assert.equal(await later(1), 0, 'still resting'); assert.ok(await later(5) > 0, 'comes back');
await ask(p); const i2 = (await keys(p)).findIndex(x => x.startsWith('i:')), id = (await keys(p))[i2].slice(2); await p.click(`.pick >> nth=${i2} >> text="Skip"`); await p.click('#toast button'); await wait(p, 700); assert.deepEqual((await data(p)).hidden, [id]); assert.equal((await p.$$('.pick')).length, 3); await p.click('#toast button'); await wait(p, 200); assert.deepEqual((await data(p)).hidden, []);
/* everything skipped: they come round again rather than leaving nothing */
assert.equal(await p.evaluate(async () => { const M = await import(new URL('js/store.js', location.href)); const D = await import(new URL('js/data.js', location.href)); D.IDEAS.forEach(i => M.letRest('i:' + i.id)); return M.recommend({ mood: 'R', time: 5 }).length; }), 3);
await p.context().close();
/* paused things are on Home and labelled */
const z = await open('2026-12-29T16:00:00', {}, { ...seed, acts: [...seed.acts.filter(a => a.status !== 'paused'), mk('z1', 'Knit a scarf', 'art', 'bloom', { status: 'paused', mode: 'percent', cur: 20 })] });
await nav(z, 'home'); await wait(z, 500); assert.match(await z.textContent('.aside'), /Paused Knit a scarf/); await z.locator('.aside').scrollIntoViewIfNeeded(); await shot(z, 'r1-home'); await z.click('.aside'); await wait(z, 400); assert.match(z.url(), /a\/z1/);
await z.evaluate(async () => { const M = await import(new URL('js/store.js', location.href)); M.act('n1').status = 'paused'; M.save(); }); await nav(z, 'home'); await z.click('.aside'); await wait(z, 400); assert.equal((await z.$$('.card')).length, 2); assert.equal((await z.$$('.card .s-paused')).length, 2); await shot(z, 'r1-paused');
/* how to play */
for (const g of ['sudoku', 'chess', 'crossword', 'jigsaw']) { await nav(z, 'do/' + g); await wait(z, 400); await shot(z, 'r1-start-' + g, 1); await z.click('text="How to play"'); await wait(z, 500); await shot(z, 'r1-how-' + g); await z.click('text="Got it"'); await wait(z, 350); assert.equal(await z.locator('dialog').count(), 0); }
await nav(z, 'do/riddles'); assert.equal(await z.locator('text="How to play"').count(), 0);
await z.context().close(); ok('Back keeps the ideas, skips last, paused is visible, how to play');
};
const roundTwo = async () => {
/* straight in, and there is still a full deck */
const p = await open('2026-12-29T16:00:00', { reducedMotion: 'reduce' }), D = await import('../js/data.js'), title = () => p.textContent('#face h3');
await wait(p, 400); await shot(p, 'r2-welcome'); await p.click('text="Come in"'); await wait(p, 200); await shot(p, 'r2-likes'); await p.reload(); await wait(p, 300); await p.click('text="Just let me in"'); await wait(p, 600);
let d = await data(p); assert.ok(d.ready); assert.equal(d.acts.length, 0); await shot(p, 'r2-home');
const seen = new Set(), deal = async () => { await p.waitForSelector('text="Pick again"'); seen.add(await title()); }, more = async () => { await p.click('text="Pick again"'); await wait(p, 40); if (await p.$('#deck[data-do]')) await p.click('#deck'); await p.waitForSelector('text="Pick again"'); }; // after the remark the deck waits for a tap
await nav(p, 'surprise'); await wait(p, 300); await shot(p, 'r2-deck'); await p.click('#deck'); await deal(); for (let i = 0; i < 12; i++) { await more(); await deal(); }
assert.ok(seen.size >= 12, 'no quick repeats'); assert.equal((await data(p)).acts.length, 0, 'looking adds nothing'); await shot(p, 'r2-card', 1);
/* details, the heart and the filter */
const t = await title(); await p.click('text="See details"'); await wait(p, 300); assert.equal(await p.textContent('dialog h2'), t); await p.click('dialog [data-close]'); await wait(p, 300);
await p.click('[data-do=deck-keep]'); d = await data(p); assert.equal(d.acts.length, 1); assert.equal(d.acts[0].title, t); assert.ok(d.acts[0].fav); assert.ok(await p.isVisible('#after .heart.on')); await p.click('#after .heart'); assert.equal((await data(p)).acts[0].fav, false);
await p.click('#from >> text="My things"'); await wait(p, 100); await p.click('#deck'); await deal(); assert.equal(await title(), t); await p.click('#from >> text="Favourites"'); assert.ok(await p.isVisible('text="No cards here"')); await p.click('text="Pick from anything"');
/* not interested leaves the deck */
await p.click('#deck'); await p.waitForSelector('text="Pick again"'); while (!await p.$('[data-do=idea-open]')) await more(); await p.click('text="See details"'); await p.click('text="Not interested"'); await wait(p, 400); assert.ok(await p.isVisible('#deck[data-do]')); assert.equal((await data(p)).hidden.length, 1);
/* the line opens the choices and goes away once some are picked */
assert.ok(await p.isVisible('#taste')); await p.click('[data-do=taste]'); await wait(p, 300); await shot(p, 'r2-taste'); await p.click('dialog >> text="Art"'); await p.click('dialog >> text="Done"'); await wait(p, 300); assert.ok(!await p.isVisible('#taste')); assert.deepEqual((await data(p)).me.interests, ['Art']); await nav(p, 'home'); await nav(p, 'surprise'); assert.equal(await p.locator('#taste').count(), 0);
/* liked things come up more, others still do */
const art = D.IDEAS.filter(i => i.cat === 'art').length / D.IDEAS.length; let n = 0; const cat = Object.fromEntries(D.IDEAS.map(i => [i.title, i.cat])); await p.click('#deck'); await p.waitForSelector('text="Pick again"'); for (let i = 0; i < 80; i++) { await more(); if (cat[await title()] === 'art') n++; } assert.ok(n / 80 > art * 1.2 && n < 80, `art ${n} of 80, share ${art}`);
/* start puts it in, finish offers something else */
await p.click('[data-do=deck-start]'); await wait(p, 300); d = await data(p); assert.ok(d.acts.some(a => a.status === 'doing')); await nav(p, 'a/' + d.acts.find(a => a.status === 'doing').id); await p.click('text="I finished it"'); await p.waitForSelector('text="Find something else"'); await wait(p, 200); await shot(p, 'r2-hatched'); assert.ok(await p.isVisible('text="Undo"')); await p.click('text="Find something else"'); await wait(p, 200); assert.equal((await p.$$('.mood')).length > 3, true);
await p.context().close();
/* closing the line keeps it closed */
const q = await open('2026-12-29T22:00:00', { reducedMotion: 'reduce', viewport: { width: 320, height: 568 } }, { ...seed, acts: [] }); await nav(q, 'surprise'); await wait(q, 200); await shot(q, 'r2-dark', 1); await q.click('[data-do=no-taste]'); await q.reload(); await wait(q, 300); assert.equal(await q.locator('#taste').count(), 0); await q.context().close(); ok('straight in, everything in the deck, the line, find something else');
};
const collecting = async () => {
const p = await open('2026-12-29T16:00:00', {}, { ...seed, acts: [...seed.acts, ...[['Paint a flower','art','bloom'],['Take a nap','rest','moon'],['Watch a film','watch','film'],['Read a poem','book','book']].map(([t, c, k], i) => mk('m' + i, t, c, k, { mins: 20 }))].map(a => ({ ...a, fav: false })) });
/* discover, favourites, collections */
await nav(p, 'discover'); await wait(p, 900); await shot(p, '19-discover', 1); const n0 = (await data(p)).acts.length; await p.click('.idea .add:not(.on)'); assert.equal((await data(p)).acts.length, n0 + 1);
await p.click('.topic >> text=Cooking'); await wait(p, 600); await p.click('.idea .open >> nth=0'); await wait(p, 500); await shot(p, '20-idea'); await p.click('text="Not interested"'); assert.equal((await data(p)).hidden.length, 1);
await nav(p, 'things'); await p.click('.heart >> nth=0'); await nav(p, 'favourites'); await wait(p, 700); assert.equal((await p.$$('.card')).length, 1); await shot(p, '21-favourites');
await nav(p, 'collections'); await wait(p, 600); await shot(p, '22-no-collections'); await p.click('text="Make one"'); await p.fill('#kf [name=name]', 'This weekend'); await p.click('text="Create"'); await wait(p, 500); await p.click('text="Add things"'); await wait(p, 400);
for (let i = 0; i < 3; i++) await p.click(`dialog .step >> nth=${i}`); await p.click('dialog >> text="Done"'); await wait(p, 700); await shot(p, '23-collection'); const c0 = (await data(p)).cols[0].items; await p.click('text="Arrange"'); await p.click('[aria-label$=down] >> nth=0'); const c1 = (await data(p)).cols[0].items; assert.equal(c1[1], c0[0]); await nav(p, 'collections'); await wait(p, 600); await shot(p, '24-collections'); ok('discover, favourites, collections');

/* backup and restore */
await nav(p, 'settings'); await wait(p, 700); await shot(p, '25-settings', 1); const [dl] = await Promise.all([p.waitForEvent('download'), p.click('text="Save a backup"')]), file = await dl.path(), kept = (await data(p)).acts.length;
await p.click('text="Clear everything"'); await p.click('dialog >> #yes'); await wait(p, 600); assert.ok(await p.isVisible('text=Come in'));
let [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('text="I have a backup"')]); await fc.setFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"nope":1}') }); await wait(p, 300); assert.match(await p.textContent('#toast'), /not a Farelia backup/);
[fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('text="I have a backup"')]); await fc.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: await readFile(file) }); await wait(p, 600); assert.equal((await data(p)).acts.length, kept); ok('backup, clear, restore');

/* about, five taps */
await nav(p, 'about'); await wait(p, 900); await shot(p, '26-about', 1);
for (let i = 0; i < 4; i++) await p.click('#big', { force: true }); await wait(p, 900); assert.ok(await p.isHidden('#veil'));
for (let i = 0; i < 5; i++) await p.evaluate(() => document.querySelector('#big').click()); await wait(p, 4200); assert.ok((await p.textContent('#msg')).length > 80); await shot(p, '27-message');
await p.click('#veil', { position: { x: 20, y: 20 } }); await wait(p, 2200); assert.ok(await p.isHidden('#veil')); ok('about page and its secret');
await p.context().close();
};
const gardens = async () => {
/* a fuller garden, late at night, earlier months, coming back, two quiet weeks */
let p = await open(now, {}, seed); await wait(p, 1200); assert.ok(await p.isVisible('text=Wandered off again?')); await shot(p, '30-night-home', 1);
await nav(p, 'garden'); await wait(p, 1200); assert.equal((await p.$$('#bfs .rest')).length, 6); await shot(p, '31-night-garden', 1); await p.click('[aria-label="Earlier month"]'); await wait(p, 400); assert.match(await p.textContent('h1'), /November/); assert.equal((await p.$$('#bfs .rest')).length, 1);
await nav(p, 'a/n1'); await wait(p, 1600); await shot(p, '32-night-book', 1); await p.click('text="+25 pages"'); assert.equal((await data(p)).acts[0].cur, 145);
for (const [n, r] of [['33-night-things', 'things'], ['34-night-bored', 'bored'], ['35-night-settings', 'settings'], ['36-night-discover', 'discover'], ['37-night-about', 'about']]) { await nav(p, r); await wait(p, 900); await shot(p, n); }
await p.context().close();
const quiet = { ...seed, fins: seed.fins.slice(0, 1).map(f => ({ ...f, at: now - 15 * DAY })) };
p = await open('2026-12-29T15:00:00', {}, quiet); await nav(p, 'garden'); await wait(p, 900); assert.match(await p.textContent('#cap'), /Slow down, you’re doing fine\s+You can’t be everything you wanna be before your time/); await shot(p, '38-quiet'); await p.context().close();
p = await open('2026-12-29T15:00:00', {}, { v: 1, ready: true, born: Date.parse('2026-12-28') }); await wait(p, 900); await shot(p, '39-empty-home', 1); await nav(p, 'garden'); await wait(p, 900); assert.match(await p.textContent('#cap'), /hatches here/); await shot(p, '40-new-garden'); await nav(p, 'things'); await wait(p, 900); await shot(p, '41-empty-things');
await p.fill('#qa input', 'chill'); await p.press('#qa input', 'Enter'); assert.match(await p.textContent('#toast'), /overworked/); await p.context().close(); ok('garden, night, return, quiet weeks, empty states');
};
/* things saved from ideas that have since left Discover still open and work */
const retired = async () => {
const old = ['bollywood', 'potter', 'trip', 'telugu', 'tt', 'waffles'].map((from, i) => mk('o' + i, 'Saved ' + from, ['watch', 'book', 'out', 'word', 'move', 'food'][i], ['film', 'wand', 'hill', 'talk', 'paddle', 'waffle'][i], { from, mins: 30, ...(i === 2 ? { mode: 'steps', steps: [{ t: 'Pick a place', d: true }] } : {}) }));
const p = await open('2026-12-30T16:00:00', {}, { ...seed, acts: old, left: 0 });
await nav(p, 'things'); await wait(p, 900); assert.equal((await p.$$('.card')).length, 6);
for (const a of old) { await nav(p, 'a/' + a.id); await wait(p, 300); assert.equal(await p.textContent('h1'), a.title); assert.ok(await p.$('.hero .pic')); }
await p.click('text="Start"'); await p.click('text="I finished it"'); await wait(p, 5000); assert.match(await p.textContent('#cap'), /Saved waffles/); await p.context().close(); ok('things from retired ideas still work');
};
/* every mood and time has two full rounds of ideas, even with nothing added yet */
const variety = async () => {
const p = await open('2026-12-30T16:00:00', {}, { v: 1, ready: true, born: now });
const thin = await p.evaluate(async () => {
  const M = await import(new URL('js/store.js', location.href)), D = await import(new URL('js/data.js', location.href)), out = [];
  for (const m of [...D.MOODS.map(x => x.id), '']) for (const [t] of D.TIMES) {
    const skip = new Set(); let n = 0;
    for (let r = 0; r < 2; r++) for (const c of M.recommend({ mood: m, time: t, skip })) { skip.add('i:' + c.x.id); if (!t || c.x.mins <= t) n++; }
    const all = D.IDEAS.filter(i => (!m || i.moods.includes(m)) && (!t || i.mins <= t)).length;
    if (skip.size < 6 || n < 6 || all < 8) out.push([m, t, skip.size, all]);
  }
  return out;
});
assert.deepEqual(thin, []);
await nav(p, 'bored'); await p.click('.mood >> text=relax'); await p.click('.time >> text="5 min"'); await wait(p, 900);
const names = () => p.$$eval('.pick h3', l => l.map(e => e.textContent)), one = await names(); await p.click('text="Show me others"'); await wait(p, 600); const two = await names();
assert.equal(new Set([...one, ...two]).size, 6); await shot(p, 'relax-5', 1); await p.context().close(); ok('at least two rounds of ideas for every mood and time');
};
/* four quick taps on the home butterfly: each scene plays, ends where it began, and none comes twice in a row */
const scene = async (name, night) => {
const p = await open(`2026-12-29T${night ? '23' : '15'}:00:00`, {}, { ...seed, left: 0 });
await p.waitForFunction(() => !/intro|bloom/.test(document.body.className));
// with random fixed, choose what came last so that this scene is the one picked
await p.evaluate(async ([n]) => { const M = await import(new URL('js/store.js', location.href)), J = await import(new URL('js/jokes.js', location.href)); const last = J.NAMES.find(l => l !== n); M.S.joke = last; const k = J.NAMES.filter(x => x !== last).indexOf(n); Math.random = () => (k + .5) / 3; }, [name]);
const tap = () => p.evaluate(() => document.querySelector('#homefly').dispatchEvent(new MouseEvent('click', { bubbles: true }))), kids = () => p.evaluate(() => [document.querySelector('#homefly').childElementCount, document.querySelector('.scene svg').childElementCount].join());
const before = await kids(); await tap(); await tap(); await tap(); await wait(p, 100); assert.equal(await kids(), before);
await tap(); assert.equal((await data(p)).joke, name); let most = 0;
for (let i = 0; i < 6; i++) { await wait(p, 1500); if (await kids() !== before) most++; if (i === 3) await tap(); if (shots) await p.screenshot({ path: `${shots}/scene-${name}-${i}.png`, scale: 'css' }); }
assert.ok(most > 1); await p.waitForFunction(b => [document.querySelector('#homefly').childElementCount, document.querySelector('.scene svg').childElementCount].join() === b, before, { timeout: 12000 });
const where = () => p.evaluate(() => { const x = new DOMMatrix(getComputedStyle(document.querySelector('#homefly')).transform); return [x.e, x.f].map(Math.round).join(); }), seats = ['288,146', '352,206'];
for (let i = 0; i < 12 && !seats.includes(await where()); i++) await wait(p, 300);
await wait(p, 2200); const m = await where(); assert.ok(seats.includes(m), m);
// and an ordinary tap works again
let moved = false; for (let i = 0; i < 2 && !moved; i++) { await tap(); await wait(p, 2300); moved = await where() !== m; } assert.ok(moved); await p.context().close();
};
const jokes = async () => { await Promise.all([scene('drama'), scene('grumpy', 1), scene('storm'), scene('ghost', 1)]);
const p = await open('2026-12-29T15:00:00', {}, seed); const runs = await p.evaluate(async () => { const J = await import(new URL('js/jokes.js', location.href)); const seen = new Set(); let last = '', twice = 0; for (let i = 0; i < 400; i++) { const n = J.pickJoke(last); if (n === last) twice++; last = n; seen.add(n); } return [seen.size, twice]; }); assert.deepEqual(runs, [4, 0]); await p.context().close(); ok('too many taps: four scenes, random, never the same twice in a row'); };
/* the opening plays when the app is newly opened, and at no other time */
const opening = async () => {
const p = await open('2026-12-29T16:00:00', {}, { ...seed, left: now - DAY }), cls = () => p.evaluate(() => document.body.className);
assert.match(await cls(), /intro/); if (shots) for (let i = 0; i < 9; i++) { await p.screenshot({ path: `${shots}/open-${i}.png`, scale: 'css' }); await wait(p, 330); }
await p.waitForFunction(() => !/intro|bloom/.test(document.body.className)); assert.ok(await p.isVisible('text=Wandered off again?')); await shot(p, 'open-end');
await p.click('nav >> text=My things'); await wait(p, 200); await p.click('nav >> text=Home'); await wait(p, 100); assert.doesNotMatch(await cls(), /intro|bloom/);
await p.evaluate(() => { for (const v of [true, false]) { Object.defineProperty(document, 'hidden', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); } }); await wait(p, 100); assert.doesNotMatch(await cls(), /intro|bloom/);
await p.reload(); await wait(p, 100); assert.doesNotMatch(await cls(), /intro|bloom/);
const q = await p.context().newPage(); await q.goto(base); assert.match(await q.evaluate(() => document.body.className), /intro/); await q.mouse.click(200, 300); await q.waitForFunction(() => !/intro/.test(document.body.className), null, { timeout: 700 }); await p.context().close(); ok('opening plays on a fresh start only, and a tap skips it');
};
const small = async () => {
/* small phone, reduced motion */
const p = await open('2026-12-29T09:00:00', { viewport: { width: 320, height: 568 }, reducedMotion: 'reduce' }, seed);
for (const r of ['home', 'things', 'bored', 'surprise', 'discover', 'garden', 'settings', 'about', 'a/n1', 'do/crossword', 'do/langs', 'do/letters', 'do/coding']) { await nav(p, r); await wait(p, 250); await shot(p, 'small-' + r.replace('/', '-')); }
await nav(p, 'surprise'); await p.click('#deck'); await wait(p, 200); assert.ok(await p.isVisible('text="Pick again"')); await p.context().close(); ok('small screen, reduced motion');
};
const appLike = async () => {
/* real touches: no selecting, no zooming, while typing, scrolling, sliding and dragging still work */
const p = await open('2026-12-29T16:00:00', { hasTouch: true, isMobile: true }, { ...seed, acts: [...seed.acts, mk('pc', 'Knit a scarf', 'art', 'bloom', { status: 'doing', mode: 'percent', cur: 20, links: ['https://example.com/a'] })] }), cdp = await p.context().newCDPSession(p);
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
const drag = async (a, b, n = 8, hold = 0) => { await touch('touchStart', [a]); await wait(p, hold); for (let i = 1; i <= n; i++) { await touch('touchMove', [[a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]]); await wait(p, 16); } await touch('touchEnd', []); await wait(p, 350); };
const scale = () => p.evaluate(() => visualViewport.scale), picked = () => p.evaluate(() => String(getSelection()));
const pinch = async () => { await touch('touchStart', [[180, 300], [210, 330]]); for (let i = 1; i < 9; i++) { await touch('touchMove', [[180 - i * 14, 300 - i * 14], [210 + i * 14, 330 + i * 14]]); await wait(p, 16); } await touch('touchEnd', []); await wait(p, 250); };
for (const r of ['home', 'things', 'discover', 'garden', 'settings', 'about', 'a/n1', 'a/pc', 'bored', 'do/coding', 'do/langs', 'do/crossword', 'do/chess', 'do/letters']) {
  await nav(p, r); await wait(p, 250); await pinch(); assert.equal(await scale(), 1, 'pinch zooms ' + r);
  await p.touchscreen.tap(195, 40); await p.touchscreen.tap(195, 40); await wait(p, 120); assert.equal(await scale(), 1, 'double tap zooms ' + r);
  await nav(p, r); await wait(p, 200);
  const e = await p.evaluate(() => { const l = [...document.querySelectorAll('#app :is(p,h1,h2,h3,small,b,span,code,li)')].filter(x => x.textContent.trim() && getComputedStyle(x).userSelect !== 'none'); const t = [...document.querySelectorAll('input:not([type=radio],[type=checkbox],[type=range]),textarea,select')].filter(x => parseFloat(getComputedStyle(x).fontSize) < 16 || getComputedStyle(x).userSelect !== 'text'); return [l.length, t.length]; }); assert.deepEqual(e, [0, 0], r);
}
await nav(p, 'about'); await wait(p, 300); const q = await (await p.$('#app p')).boundingBox(); await touch('touchStart', [[q.x + 40, q.y + 12]]); await wait(p, 900); await touch('touchEnd', []); assert.equal(await picked(), '');
await nav(p, 'home'); await wait(p, 300); await drag([200, 520], [200, 200]); assert.ok(await p.evaluate(() => scrollY) > 150, 'page scrolls');
await nav(p, 'things'); await wait(p, 300); const st = await (await p.$('#st')).boundingBox(); await drag([300, st.y + 20], [60, st.y + 20]); assert.ok(await p.evaluate(() => document.querySelector('#st').scrollLeft) > 60, 'rows slide');
await nav(p, 'a/pc'); await wait(p, 300); await p.$eval('[data-in=cur]', e => e.scrollIntoView({ block: 'center' })); const sl = await (await p.$('[data-in=cur]')).boundingBox(); await drag([sl.x + sl.width * .22, sl.y + 22], [sl.x + sl.width * .8, sl.y + 22]); assert.ok((await data(p)).acts.find(a => a.id === 'pc').cur > 60, 'slider moves');
await nav(p, 'things'); await wait(p, 200); await p.fill('#qa input', 'Read a letter'); await p.press('#qa input', 'Control+a'); assert.equal(await p.$eval('#qa input', e => e.value.slice(e.selectionStart, e.selectionEnd)), 'Read a letter'); await p.press('#qa input', 'Control+c'); await p.press('#qa input', 'End'); await p.press('#qa input', 'Control+v'); assert.equal(await p.inputValue('#qa input'), 'Read a letterRead a letter');
await nav(p, 'home'); await wait(p, 300); const f = await (await p.$('#homefly')).boundingBox(); for (let i = 0; i < 4; i++) { await p.touchscreen.tap(f.x + f.width / 2, f.y + f.height / 2); await wait(p, 60); } await wait(p, 200); assert.ok((await data(p)).joke, 'four taps still count');
await nav(p, 'do/jigsaw'); await wait(p, 500); await p.click('#jn >> text="12"'); await p.click('text="Start"'); await wait(p, 700);
const pc = await p.evaluate(() => { const c = document.querySelector('.jp:not(.off)'), r = c.getBoundingClientRect(), b = document.querySelector('#jb').getBoundingClientRect(); return { i: +c.dataset.i, a: [r.left + r.width / 2, r.top + r.height / 2], b: [b.left + b.width / 2, b.top + b.height / 2] }; }); await drag(pc.a, pc.b, 20); assert.notEqual((await data(p)).play.jigsaw.at[pc.i], 0, 'piece moved by touch');
await nav(p, 'do/chess'); await p.click('text="White"'); await wait(p, 500);
const sq = async q => { const r = await p.locator(`#ch [data-q="${q}"]`).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }; await drag(await sq(20), await sq(52), 12); assert.equal((await data(p)).play.chess.m[0], 'e2e4', 'chess piece moved by touch');
const stopped = await p.evaluate(() => ['gesturestart', 'gesturechange', 'contextmenu'].map(n => !document.querySelector('#app').dispatchEvent(new Event(n, { bubbles: true, cancelable: true })))); assert.deepEqual(stopped, [true, true, true]);
await p.context().close(); ok('nothing selects or zooms; typing, scrolling, sliding and dragging work');
};
const cards = async () => {
/* the surprise cards stay on the screen, and the whole name is on the one that turns over */
const D = await import('../js/data.js'), all = D.IDEAS.map(i => ({ ...i, id: 'x', from: i.id })), long = [...all].sort((a, b) => b.title.length - a.title.length).slice(0, process.env.ALL ? 999 : 8);
long.push(mk('x', 'Learn every word of that very long song from the film we watched twice last summer, then sing it to the whole family on Sun', 'music', 'music', { mins: 30 }), mk('x', 'Supercalifragilisticexpialidocious', 'word', 'talk'));
await Promise.all([320, 360, 390, 430].map(async w => {
  const p = await open('2026-12-29T09:00:00', { viewport: { width: w, height: 740 }, reducedMotion: 'reduce' }, { ...seed, acts: [long[0]] });
  for (const a of long) {
    await nav(p, 'home'); await p.evaluate(async a => { const M = await import(new URL('js/store.js', location.href)); const d = JSON.parse(M.snapshot()); d.acts = [{ made: 1, ...a }]; M.restore(JSON.stringify(d)); }, a);
    await nav(p, 'surprise'); await p.click('#from >> text="My things"'); await p.waitForSelector('#deck[data-do]');
    const box = await p.evaluate(() => [...document.querySelectorAll('.dcard')].map(c => { const r = c.getBoundingClientRect(); return [r.left, innerWidth - r.right]; }));
    box.forEach(([l, r], i) => { assert.ok(l >= 4 && r >= 4, `card ${i} is off the screen at ${w}: ${l} ${r}`); assert.ok(Math.abs(l - box[4 - i][1]) < 2, 'lopsided'); });
    await p.click('#deck'); await p.waitForSelector('text="Pick again"');
    const bad = await p.evaluate(() => { const f = document.querySelector('#face'), r = f.getBoundingClientRect(), n = f.querySelector('h3'); return [...f.children].some(e => { const q = e.getBoundingClientRect(); return q.top < r.top + 8 || q.bottom > r.bottom - 8 || q.left < r.left + 4 || q.right > r.right - 4; }) || n.scrollHeight > n.clientHeight + 4 || n.scrollWidth > n.clientWidth; });
    assert.ok(!bad, `${a.title} does not fit at ${w}`);
    if (a === long.at(-2) || a === long[0]) await shot(p, `card-${w}-${a === long[0] ? 'idea' : 'long'}`);
  }
  await p.context().close();
})); ok('surprise cards fit, whole names show');
};
const doing = async () => {
/* games: finish each one, leave half way, come back */
const p = await open('2026-12-29T16:00:00', {}, { ...seed, acts: [] }), play = async () => (await data(p)).play, again = async () => { await p.reload(); await wait(p, 500); };
await nav(p, 'discover'); await wait(p, 400); await p.click('.here >> text="Sudoku"'); await p.click('text="Easy"'); await wait(p, 200);
let s = (await play()).sudoku, i = [...s.p].indexOf('0'); await p.click(`#su [data-i="${i}"]`); await p.click(`.keys >> text="${s.s[i]}"`);
await again(); assert.equal(await p.textContent(`#su [data-i="${i}"]`), s.s[i]); await shot(p, 'do-sudoku');
await p.click('[aria-label=Back]'); await wait(p, 300); assert.match(p.url(), /#\/a\//); assert.ok(await p.isVisible('text="Carry on"')); await p.click('text="Carry on"');
await p.click('text="Undo"'); await p.click('text="Hint"');
for (const [k, c] of [...s.s].entries()) if ((await play()).sudoku.g[k] === '0') { await p.click(`#su [data-i="${k}"]`); await p.keyboard.press(c); }
await p.waitForSelector('text="Solved"'); await shot(p, 'do-sudoku-end'); await p.click('text="I’m done"'); await wait(p, 600); assert.match(p.url(), /garden/); assert.equal((await data(p)).fins.at(-1).t, "Solve a sudoku"); ok('sudoku: play, come back, solve, hatch');
await nav(p, 'do/crossword'); await wait(p, 400); await p.keyboard.type('Q'); await again(); assert.deepEqual(Object.values((await play()).crossword.f), ['Q']); await shot(p, 'do-crossword', 1);
for (let n = 0; n < 14 && !await p.isVisible('.fin'); n++) { await p.click('text="Show the word"'); if (!await p.isVisible('.fin')) await p.click('[aria-label="Next clue"]'); }
assert.ok(await p.isVisible('text="All filled in"')); const old = (await play()).crossword.put; await p.click('.fin [data-do=do-next]'); await wait(p, 200); assert.notDeepEqual((await play()).crossword.put, old); ok('crossword: type, come back, finish, another');
await nav(p, 'do/chess'); await p.click('text="White"'); await wait(p, 200); await p.click('[data-q="20"]'); await p.click('[data-q="68"]'); assert.equal((await play()).chess.m.length, 0); await p.click('[data-q="20"]'); await p.click('[data-q="52"]');
await p.waitForFunction(k => JSON.parse(localStorage[k]).play.chess.m.length === 2, key); await again(); await wait(p, 300); assert.equal((await play()).chess.m.length, 2); assert.equal((await play()).chess.lv, 'medium'); await shot(p, 'do-chess');
await p.click('text="Take back"'); assert.equal((await play()).chess.m.length, 0);
{ // carry a piece: to a wrong square, then a right one, change the level, then once more
  const mid = async q => { const r = await p.locator(`#ch [data-q="${q}"]`).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  const pull = async (from, to, snap) => { const a = await mid(from), b = await mid(to); await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(...b, { steps: 8 }); if (snap) { await wait(p, 150); await shot(p, snap); } await p.mouse.up(); };
  await pull(6, 38); await wait(p, 400); assert.equal((await play()).chess.m.length, 0); assert.equal(await p.locator('#ch .to,#ch .held,#ch .over,#ch .on').count(), 0);
  await pull(6, 37, 'do-chess-drag'); await wait(p, 100); assert.equal((await play()).chess.m[0], 'g1f3');
  await p.click('#ch-lv'); await p.click('dialog >> text="Easy"'); await shot(p, 'do-chess-level'); await p.click('text="Done"'); assert.equal((await play()).chess.lv, 'easy'); assert.equal(await p.textContent('#ch-lv'), 'Easy');
  await p.waitForFunction(k => JSON.parse(localStorage[k]).play.chess.m.length === 2, key); await wait(p, 400); await pull(20, 52); await wait(p, 100); assert.equal((await play()).chess.m[2], 'e2e4');
}
// One move from mate, then a pawn about to turn into something. Illegal saved moves are dropped.
const set = v => p.evaluate(async v => { const M = await import(new URL('js/store.js', location.href)); const d = JSON.parse(M.snapshot()); Object.assign(d.play, v); M.restore(JSON.stringify(d)); }, v);
await nav(p, 'home'); await set({ chess: { me: 1, m: ['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6'] } }); await p.reload(); await nav(p, 'do/chess'); await wait(p, 400); await p.click('[data-q="71"]'); await p.click('[data-q="101"]'); await p.waitForSelector('text=You won'); await shot(p, 'do-chess-end');
await nav(p, 'home'); await set({ chess: { me: 1, m: ['a2a4', 'b7b5', 'a4b5', 'a7a6', 'b5a6', 'c8b7', 'a6b7', 'h7h6', 'e1e8'] } }); await p.reload(); await nav(p, 'do/chess'); await wait(p, 400);
await p.click('[data-q="97"]'); await p.click('[data-q="112"]'); await p.click('[aria-label=knight]'); await wait(p, 200); assert.equal((await play()).chess.m[8], 'b7a8n'); ok('chess: a reply, come back, take back, drag, levels, mate, promotion');
await nav(p, 'do/letters'); await wait(p, 300); await p.fill('#li', 'Brazil'); await p.keyboard.press('Enter'); assert.match(await p.textContent('#lm'), /start with A/); await p.fill('#li', 'australa'); await p.keyboard.press('Enter'); await wait(p, 100);
for (let n = 0; n < 24; n++) await p.click('text="Show me one"'); let g = (await play()).letters.got; assert.equal(Object.keys(g).length, 25); assert.equal(g.A, 'Australia'); assert.ok(await p.isVisible('text="Every single letter"')); await shot(p, 'do-letters', 1); ok('a country for every letter');
for (const k of ['flowers', 'riddles', 'maths', 'coding', 'curves', 'twisters', 'words', 'langs', 'thanks', 'how', 'poems', 'places', 'workouts', 'knots', 'sums', 'breathe', 'nonsense']) { await nav(p, 'do/' + k); await wait(p, 120); for (let n = 0; n < 2; n++) if (await p.isVisible('[data-do=reveal]')) await p.click('[data-do=reveal]'); await shot(p, 'do-' + k, 1); }
await nav(p, 'do/riddles'); const seen = new Set(); for (let n = 0; n < 20; n++) { seen.add(await p.textContent('.ask')); await p.click('text="Another"'); } assert.equal(seen.size, 20);
await nav(p, 'do/langs'); await p.click('text="Choose a language"'); await p.click('dialog >> text="Korean"'); await wait(p, 400); assert.ok(await p.isVisible('text=안녕하세요')); ok('riddles do not repeat, choose a language');
await nav(p, 'home'); await set({ sudoku: { p: 'x' }, chess: { me: 3, m: 5 }, crossword: { put: [{ w: 'ZZZ', x: 1, y: 1, d: 0 }], f: {} }, letters: { set: 'constructor' }, riddles: { n: 999 }, sums: { list: ['<b>'] }, jigsaw: { pic: 'branch', n: 12, seed: 1, at: [1], order: [] } }); await p.reload();
for (const k of ['sudoku', 'chess', 'crossword', 'letters', 'riddles', 'sums', 'jigsaw']) { await nav(p, 'do/' + k); await wait(p, 150); assert.ok(await p.isVisible('.do'), k); } await p.context().close(); ok('damaged games start again instead of breaking');
/* jigsaw */
const j = await open('2026-12-29T16:00:00', {}, { ...seed, acts: [] }); await nav(j, 'do/jigsaw'); await wait(j, 600); await shot(j, 'do-jigsaw-pick', 1); await j.click('#jn >> text="12"'); await j.click('text="Start"'); await wait(j, 700);
const spot = i => j.evaluate(i => { const c = document.querySelector(`.jp[data-i="${i}"]`), r = c.getBoundingClientRect(), b = document.querySelector('#jb').getBoundingClientRect(); return { off: c.matches('.off'), x: r.left + r.width / 2, y: r.top + r.height / 2, tx: b.left + (i % 3 + .5) * b.width / 3, ty: b.top + (Math.floor(i / 3) + .5) * b.height / 4 }; }, i);
const move = async (i, dx, dy) => { let q = await spot(i); if (q.off) { await j.click('text="Other pieces"'); await wait(j, 450); q = await spot(i); } await j.mouse.move(q.x, q.y); await j.mouse.down(); await j.mouse.move(q.x + 9, q.y - 9); await wait(j, 230); await j.mouse.move(q.tx + dx, q.ty + dy, { steps: 3 }); await j.mouse.up(); await wait(j, 420); };
const jig = async () => (await data(j)).play.jigsaw;
await move(0, 4, 4); await move(5, -60, 50); let J = await jig(); assert.equal(J.at[0], 1); assert.ok(Array.isArray(J.at[5])); await j.reload(); await wait(j, 900); assert.deepEqual((await jig()).at, J.at); await shot(j, 'do-jigsaw');
await j.setViewportSize({ width: 360, height: 640 }); await wait(j, 700); await move(5, 3, 3); assert.equal((await jig()).at[5], 1);
{ const q = await spot(1); if (q.off) { await j.click('text="Other pieces"'); await wait(j, 450); } const z = await spot(1); await j.mouse.click(z.x, z.y); await wait(j, 100); await j.mouse.click(z.tx, z.ty); await wait(j, 400); assert.equal((await jig()).at[1], 1); } // tap a piece, then tap its place
for (let i = 2; i < 12; i++) if ((await jig()).at[i] !== 1) await move(i, 2, 2);
await j.waitForSelector('text="All together"'); await wait(j, 900); await shot(j, 'do-jigsaw-end', 1); await j.context().close(); ok('jigsaw: drag, tap, come back, finish');
const D = await import('../js/data.js'), K = await import('../js/decks.js'), X = await import('../js/crossword.js'), Q = await import('../js/sudoku.js'), own = ['sudoku', 'chess', 'crossword', 'letters', 'sums', 'breathe', 'jigsaw'];
D.IDEAS.forEach(i => { const k = D.playOf(i); assert.ok(!k || K.DECKS[k] || own.includes(k), k); });
for (let n = 0; n < 40; n++) { const z = Q.create(['easy', 'medium', 'hard'][n % 3]); assert.equal(Q.count([...z.p].map(Number), 2), 1); assert.ok(X.lay(X.build()).words.length > 8); } ok('puzzles made on the phone are sound');
};
const offline = async () => {
/* offline */
{
  const c = await b.newContext({ ...devices['Pixel 7'], defaultBrowserType: undefined }), q = await c.newPage(); q.on('pageerror', e => errors.push(e.message));
  await q.goto(base); await q.evaluate(() => navigator.serviceWorker.ready); await q.waitForFunction(() => navigator.serviceWorker.controller);
  server.closeAllConnections(); await new Promise(r => { server.close(r); server.closeAllConnections(); }); await q.reload(); await q.waitForSelector('text=Come in');
  assert.ok(await q.evaluate(async () => { await document.fonts.ready; return document.fonts.check('20px "Yeseva One"'); }));
  if (shots) { const cdp = await c.newCDPSession(q); console.log('install problems:', JSON.stringify((await cdp.send('Page.getInstallabilityErrors')).installabilityErrors)); }
  ok('opens with the server switched off');
}
};
const results = await Promise.allSettled(Object.entries({ firstRun, bored, roundOne, roundTwo, collecting, gardens, retired, variety, jokes, opening, small, appLike, cards, doing }).filter(([n]) => !only || n === only).map(([, f]) => f()));
if (!only) results.push(...await Promise.allSettled([offline()]));
results.filter(r => r.status === 'rejected').forEach(r => errors.push(String(r.reason.stack).split('\n').filter(l => /Error|check\.mjs|waiting for|intercepts/.test(l)).slice(0, 5).join('\n')));
await b.close();
if (errors.length) { console.error('\n' + [...new Set(errors)].join('\n\n')); process.exit(1); }
console.log(`\n${done} checks passed, no errors on any page`);
process.exit(0);
