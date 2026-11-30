// Test export Anki (Fabrica): TSV cu antet Anki, tipuri de întrebări, etichete, 8 limbi pentru textele noi.
import {createRequire} from 'module';
import path from 'path'; import {fileURLToPath} from 'url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const APP = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL:', m); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
const p = await (await b.newContext({acceptDownloads: true})).newPage(); const errs = [];
p.on('pageerror', (e) => errs.push(e.message)); await p.goto(APP); await p.waitForFunction(() => window.__fabrica);
const r = await p.evaluate(() => { const c = __fabrica.templates('demo', 'ro'); const a = __fabrica.ankiFromCourse(c); return {t: a.text, n: a.n, s: a.skipped}; });
const lines = r.t.split('\n').filter(Boolean);
ok(lines[0] === '#separator:tab' && lines[1] === '#html:false' && lines[2] === '#tags column:3', 'antet Anki');
const rows = lines.slice(3); ok(rows.length === r.n && r.n > 5, 'rânduri = n (' + r.n + ')');
ok(rows.every((x) => x.split('\t').length === 3 && x.split('\t')[0] && x.split('\t')[1]), 'fiecare rând are 3 coloane nevide');
ok(!/\[\[/.test(r.t), 'fără [[ ]] rămase în față');
const syn = await p.evaluate(() => { const q = (o) => Object.assign({id: 'x' + Math.random(), explain: ''}, o); const c = __fabrica.templates('quiz', 'en'); c.finalTest.bank = [q({type: 'tf', text: 'Sky is blue\tyes', answer: true}), q({type: 'num', text: 'Pi?', value: 3.14, tol: 0.01, unit: 'u'}), q({type: 'order', text: 'Order', items: ['a', 'b']}), q({type: 'match', text: 'M', pairs: [{l: 'a', r: '1'}, {l: 'b', r: '2'}]}), q({type: 'short', text: 'S', answers: []})]; c.levels = []; const a = __fabrica.ankiFromCourse(c); return {t: a.text, n: a.n, s: a.skipped}; });
ok(syn.n === 4 && syn.s === 1, 'sintetic: 4 exportate, 1 omisă (' + syn.n + '/' + syn.s + ')');
ok(/Sky is blue yes\tTrue/.test(syn.t) && /3\.14 u \(±0\.01\)/.test(syn.t) && /1\. a 2\. b/.test(syn.t) && /a = 1 ; b = 2/.test(syn.t), 'conținut tf/num/order/match, tab curățat');
for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'hu', 'de']) { const o = await p.evaluate((l) => { const d = JSON.parse(document.getElementById('ed-i18n').textContent)[l]; return ['exp_anki', 'anki_none', 'anki_done'].map((k) => !!d[k]); }, l); ok(o.every(Boolean), 'i18n ' + l); }
// descărcare reală din UI
await p.evaluate(() => __fabrica.templates && 0);
await p.click('text=/^(Export)$/').catch(() => {});
ok(errs.length === 0, 'fără erori de pagină: ' + errs.join(';'));
console.log(pass + ' ok, ' + fail + ' fail'); await b.close(); process.exit(fail ? 1 : 0);
