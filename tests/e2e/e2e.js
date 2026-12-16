// End-to-end tests for the Z1 Winterfest registration page.
//   node e2e.js offline        -> no network writes: content checks, validation, eligibility, trail SVG, details card, Odia
//   TEST_KEY=... node e2e.js live [--keep]   -> also submits ZZTEST registrations to the live backend, verifies the saved rows
//                                              through the test API, and cleans them up (unless --keep)
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '..', '..');
const MODE = process.argv[2] || 'offline';
const KEEP = process.argv.includes('--keep');
const CONFIG_URL = fs.readFileSync(path.join(REPO, 'config.js'), 'utf8').match(/"(https:[^"]+)"/)[1];
const BACKEND = process.env.BACKEND_URL || fs.readFileSync(path.join(REPO, 'config.js'), 'utf8').match(/"(https:[^"]+)"/)[1]; // BACKEND_URL overrides config.js (to test a new deployment before switching the site to it)
const TEST_KEY = process.env.TEST_KEY;
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  PASS', m); } else { fail++; console.log('  FAIL', m); } };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function load(lang) {
    const vc = new VirtualConsole();
    vc.on('jsdomError', (e) => { if (!/Not implemented|Could not load|ECONN|ENOTFOUND|fonts\.g/i.test(String(e.message))) console.log('   [page error]', e.message); });
    vc.on('error', (...a) => console.log('   [console.error]', ...a));
    const dom = await JSDOM.fromFile(path.join(REPO, 'index.html'), {
        runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
        beforeParse(w) {
            // The page posts to CONFIG.BACKEND_URL; when BACKEND_URL is given, send the page's requests to that deployment instead
            w.fetch = (u, ...a) => fetch(process.env.BACKEND_URL && String(u) === CONFIG_URL ? BACKEND : u, ...a);
            w.Image = class { set src(_) { setTimeout(() => this.onerror && this.onerror(), 0); } };
            w.CSS = { escape: s => s };
            w.confirm = () => true;
            w.Element.prototype.scrollIntoView = function () { };
            w.HTMLElement.prototype.focus = function () { };
        },
    });
    await new Promise(r => dom.window.addEventListener('load', r));
    await sleep(300);
    const d = driver(dom);
    if (lang === 'or') d.setLang('or');
    return d;
}

function driver(dom) {
    const w = dom.window, d = w.document, $ = (id) => d.getElementById(id);
    const ev = (t) => new w.Event(t, { bubbles: true, cancelable: true });
    const set = (id, v) => { const e = $(id); e.value = v; e.dispatchEvent(ev('input')); e.dispatchEvent(ev('change')); };
    const click = (el) => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
    const err = () => { const b = $('errorBox'); return b.hidden ? '' : b.textContent; };
    const names = () => [...d.querySelectorAll('#eventsList .ev-row')].map(r => r.dataset.name);
    return {
        dom, w, d, $, set, click, err, names,
        setLang(l) { click(d.querySelector(`[data-lang="${l}"]`)); },
        pills: () => [...d.querySelectorAll('#scheduleSvg .pill')],
        step1(f) { set('tower', f.tower); set('flat', f.flat); set('email', f.email); set('phone', f.phone); $('step1').dispatchEvent(ev('submit')); },
        fillPerson(p) { set('pName', p.name); click(d.querySelector(`#genderSeg button[data-v="${p.gender}"]`)); set('pAge', String(p.age)); },
        pick(name, split) {
            const row = [...d.querySelectorAll('#eventsList .ev-row')].find(r => r.dataset.name === name);
            if (!row) throw new Error('event not offered: ' + name);
            click(row);
            if (split) click(d.querySelector(`.gsplit[data-split="${name}"] button[data-opt="${split}"]`));
        },
        savePerson() { $('personForm').dispatchEvent(ev('submit')); },
        async submit(pay) {
            click($('toPay'));
            if (err()) return 'ERR:' + err();
            const radio = d.querySelector(`input[name="payopt"][value="${pay}"]`);
            radio.checked = true; radio.dispatchEvent(ev('change'));
            Object.defineProperty($('proof'), 'files', { value: [new w.File([PNG], 'proof.png', { type: 'image/png' })], configurable: true });
            click($('submitBtn'));
            for (let i = 0; i < 120; i++) {
                await sleep(500);
                if ($('stepDone').classList.contains('active')) return 'DONE:' + $('doneMsg').textContent;
                if (err()) return 'ERR:' + err();
            }
            return 'TIMEOUT';
        },
    };
}

const api = async (body) => (await (await fetch(BACKEND, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ testKey: TEST_KEY }, body)) })).json());

// ---------------------------------------------------------------------------------------------
async function contentChecks() {
    console.log('\n[1] Content & data consistency');
    const t = await load(); const w = t.w;
    const D = w.I18N.dictionaries;
    const enKeys = Object.keys(D.en), orKeys = Object.keys(D.or);
    ok(enKeys.filter(k => !(k in D.or)).length === 0, 'every English text has an Odia translation' + (enKeys.filter(k => !(k in D.or)).length ? ': missing ' + enKeys.filter(k => !(k in D.or)).join(', ') : ''));
    ok(orKeys.filter(k => !(k in D.en)).length === 0, 'no stray Odia-only keys');
    const used = new Set();
    t.d.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-ph]').forEach(el => [el.dataset.i18n, el.dataset.i18nHtml, el.dataset.i18nPh].filter(Boolean).forEach(k => used.add(k)));
    ok([...used].every(k => k in D.en), 'every data-i18n key used in index.html exists');
    // schedule <-> competitions <-> i18n
    const comps = {}; w.eval('competitionsData').forEach(cat => cat.competitions.forEach(c => { comps[c.name] = c; }));
    const days = w.eval('FESTIVAL_SCHEDULE'); const slots = days.flatMap(d => d.slots);
    ok(Object.keys(comps).every(n => ('cn.' + n) in D.en && ('cn.' + n) in D.or), 'every competition has an English + Odia display name');
    ok(slots.every(s => ('ev.' + s.id) in D.en && ('ev.' + s.id) in D.or), 'every schedule slot has an English + Odia label');
    ok(slots.filter(s => s.noteKey).every(s => ('note.' + s.noteKey) in D.en && ('note.' + s.noteKey) in D.or), 'every slot note has English + Odia text');
    ok(slots.flatMap(s => s.comps || []).every(n => comps[n]), 'every competition named in the schedule exists in competitions.js');
    const scheduled = new Set(slots.flatMap(s => s.comps || []));
    ok(Object.keys(comps).every(n => scheduled.has(n)), 'every competition appears somewhere on the schedule');
    ok(slots.filter(s => s.kind !== 'comp').every(s => !(s.comps || []).length), 'fun / finale slots have no registrable events');
    ok(Object.values(comps).filter(c => c.registrationRequired).map(c => c.name).sort().join('|') === 'Master Chef|Master Chef (Cooking without fire)|Ramp Walk', 'only Master Chef (both) and Ramp Walk require registration');
    t.w.close();
}

async function trailChecks() {
    console.log('\n[2] Festival trail (SVG) & details card');
    const t = await load(); const w = t.w, d = t.d;
    const slots = w.eval('FESTIVAL_SCHEDULE').flatMap(s => s.slots);
    ok(t.pills().length === slots.length, `trail shows all ${slots.length} events at once (no tabs)`);
    const vb = d.getElementById('scheduleSvg').getAttribute('viewBox').split(' ').map(Number);
    const outside = t.pills().filter(p => { const r = p.querySelector('rect'); return Number(r.getAttribute('x')) + Number(r.getAttribute('width')) > 352 || Number(r.getAttribute('y')) + 28 > vb[3]; });
    ok(outside.length === 0, 'no event pill sticks out of the trail card');
    ok(t.pills().filter(p => p.querySelector('circle')).length === 2, 'exactly 2 events carry the red "!" register-first marker (Master Chef, Ramp Walk)');
    ok(!d.querySelector('.day-tab'), 'no calendar-style day tabs');
    const open = (day, slot) => { const p = t.pills().find(x => x.dataset.day === day && x.dataset.slot === slot); t.click(p); return d.getElementById('sheetBody').textContent; };
    let txt = open('d27', 'ramp');
    ok(!d.getElementById('sheet').hidden && /Ramp Walk/.test(txt) && /Yes - please register first/.test(txt), 'tap Ramp Walk -> card says register first');
    ok(/Sunday 27 December/.test(txt) && /6 PM to 7 PM/.test(txt) && /Central Lawn/.test(txt), 'card shows plain day, time and place');
    txt = open('d25', 'tambola'); ok(/just walk in/i.test(txt) && /Everyone/.test(txt), 'tap Tambola -> walk-ins welcome, everyone can join');
    txt = open('d19', 'walkathon'); ok(/Club Prana/.test(txt) && /No - everyone is welcome/.test(txt) && !/Who can join/.test(txt), 'tap Walkathon -> not a competition, no registration needed');
    txt = open('d19', 'tug'); ok(/Teams of 6/.test(txt) && /play separately/.test(txt) && /14 to 17/.test(txt) && !/Under 18/.test(txt), 'tap Tug of War -> team size, boys/girls split and age bands in plain words');
    txt = open('d20', 'sing1'); ok(/first round/i.test(txt) && /final is on 26 Dec/.test(txt), 'tap Singing first round -> explains it is one registration');
    txt = open('d31', 'finale'); ok(/All day/.test(txt) && /No - everyone is welcome/.test(txt), 'tap Grand Finale -> all day, no registration');
    t.click(d.getElementById('sheetClose')); await sleep(300);
    ok(d.getElementById('sheet').hidden, 'details card closes');
    t.w.close();
}

async function formChecks(lang) {
    const L = lang === 'or' ? ' (Odia)' : '';
    console.log(`\n[3] Form validation & eligibility${L}`);
    const t = await load(lang); const T = (k, v) => t.w.I18N.t(k, v);
    t.step1({ tower: '', flat: '1204', email: 'a@b.co', phone: '9876543210' });
    ok(t.err() === T('err.tower'), 'missing tower blocked with a friendly message: ' + t.err());
    t.step1({ tower: 'Tower A', flat: '12A4', email: 'a@b.co', phone: '9876543210' }); ok(t.err() === T('err.flat'), 'non-numeric flat blocked');
    t.step1({ tower: 'Tower A', flat: '9000', email: 'bad-email', phone: '9876543210' }); ok(t.err() === T('err.email'), 'bad email blocked');
    t.step1({ tower: 'Tower A', flat: '9000', email: 'zz@test.invalid', phone: '12345' }); ok(t.err() === T('err.phone'), 'short phone blocked');
    t.step1({ tower: 'Tower A', flat: '9000', email: 'zz@test.invalid', phone: '98765 43210' }); ok(t.$('step2').classList.contains('active'), 'valid flat details -> step 2');

    const elig = (age, g = 'Male') => { t.fillPerson({ name: 'ZZ', gender: g, age }); return t.names(); };
    let n = elig(2); ok(n.length === 0 && t.$('eventsNone').textContent === T('events.noage'), 'age 2 -> no events, "events start from age 3"');
    n = elig(4); ok(n.includes('Lemon & Spoon Race') && !n.includes('Jump In & Out') && n.includes('Drawing') && !n.some(x => x.startsWith('Master Chef')), 'age 4: Lemon&Spoon yes, Jump In&Out no, Drawing yes, Master Chef no');
    n = elig(10); ok(!n.some(x => x.startsWith('Master Chef')) && n.includes('Drawing'), 'age 10: no Master Chef, Drawing yes');
    n = elig(12); ok(n.includes('Master Chef (Cooking without fire)') && !n.includes('Master Chef'), 'age 12: Master Chef (no fire) only');
    n = elig(15); ok(n.includes('Drawing') && n.includes('Fancy Dress'), 'age 15: Drawing & Fancy Dress yes');
    n = elig(16); ok(!n.includes('Drawing') && !n.includes('Fancy Dress') && n.includes('Master Chef (Cooking without fire)'), 'age 16: Drawing/Fancy Dress no, Master Chef (no fire) yes');
    n = elig(18); ok(n.includes('Master Chef') && !n.includes('Master Chef (Cooking without fire)') && !n.includes('Drawing'), 'age 18: Master Chef only');
    n = elig(40); ok(n.includes('Tambola') && n.includes('Ramp Walk') && n.includes('Tug of War (Teams of 6)'), 'age 40: Tambola, Ramp Walk, Tug of War');
    ok(!n.some(x => /Prelim|Final|Xmas|Walkathon|Prize|Finale|Carnival|Chess|Swimming/i.test(x)), 'no non-competition / old 2025 events offered');
    const shown = [...t.d.querySelectorAll('#eventsList .ev-row b')].map(b => b.textContent);
    ok(shown.every(s => lang === 'or' ? /[଀-୿]/.test(s) : /^[\x20-\x7E]+$/.test(s)), `event names are shown in ${lang === 'or' ? 'Odia' : 'English'}`);
    t.fillPerson({ name: 'ZZ Other', gender: 'Other', age: 30 }); t.pick('Sack Race'); t.savePerson();
    ok(t.err() === T('err.split', { name: T('cn.Sack Race') }), 'gender Other + Sack Race asks Boys/Men or Girls/Women');
    t.set('pName', ''); t.set('pAge', ''); t.click(t.$('cancelPersonBtn'));
    t.fillPerson({ name: 'ZZ Dup', gender: 'Male', age: 30 }); t.savePerson();
    t.fillPerson({ name: 'zz dup', gender: 'Male', age: 30 }); t.savePerson();
    ok(t.err() === T('err.dup', { name: 'zz dup', age: 30 }), 'duplicate person blocked');
    t.click(t.$('toPay')); ok(t.err() === T('err.inprogress'), 'Next with a half-filled person is blocked');
    t.click(t.$('cancelPersonBtn')); t.click(t.$('toPay'));
    ok(t.$('step3').classList.contains('active'), 'reaches payment step');
    t.click(t.$('submitBtn')); ok(t.err() === T('err.proof'), 'submit without screenshot blocked');
    t.w.close();
}


// The eligibility matrix from the organisers, as the single source of truth (sample age per age column).
async function matrixChecks() {
    console.log('\n[3b] Eligibility matrix, event by event (one sample age per matrix column)');
    const ALL = [4, 7, 12, 16, 25, 45, 60], FROM6 = [7, 12, 16, 25, 45, 60];
    const MATRIX = {
        'Lemon & Spoon Race': ALL, 'Musical Chairs': ALL, "Kids' Sprint": [4, 7, 12, 16], 'Jump In & Out': FROM6, 'Balloon Waddle Race': FROM6,
        'Object Pickup': FROM6, 'Snakes & Ladders': FROM6, 'Sack Race': FROM6, 'Slow Cycling': FROM6, 'Tambola': ALL,
        'Treasure Hunt (Teams of 4)': FROM6, 'Tug of War (Teams of 6)': [16, 25, 45, 60],
        'Dance-Bollywood': ALL, 'Dance-Classical': ALL, 'Singing-Bollywood': ALL, 'Singing-Classical': ALL,
        'Drawing': [4, 7, 12], 'Fancy Dress': [4, 7, 12], 'Master Chef (Cooking without fire)': [12, 16], 'Master Chef': [25, 45, 60], 'Ramp Walk': ALL,
    };
    const t = await load();
    t.step1({ tower: 'Tower A', flat: '9000', email: 'zz@test.invalid', phone: '9876543210' });
    const edges = [3, 5, 6, 9, 10, 11, 13, 14, 15, 17, 18, 35, 36, 55, 56, 90];
    const FULL = { 'Tug of War (Teams of 6)': [14, 120], 'Kids\' Sprint': [3, 17], 'Drawing': [3, 15], 'Fancy Dress': [3, 15], 'Master Chef (Cooking without fire)': [11, 17], 'Master Chef': [18, 120] };
    for (const age of ALL.concat(edges)) {
        t.fillPerson({ name: 'ZZ', gender: 'Male', age });
        const got = t.names().sort(), lo = (n) => (FULL[n] ? FULL[n][0] : (MATRIX[n].includes(4) ? 3 : 6)), hi = (n) => (FULL[n] ? FULL[n][1] : 120);
        const want = Object.keys(MATRIX).filter(n => age >= lo(n) && age <= hi(n)).sort();
        ok(got.join('|') === want.join('|'), `age ${age}: ${got.length} events` + (got.join('|') === want.join('|') ? '' : ` | unexpected: ${got.filter(x => !want.includes(x))} | missing: ${want.filter(x => !got.includes(x))}`));
    }
    const adult = (age) => { t.fillPerson({ name: 'ZZ', gender: 'Female', age }); return t.names(); };
    ok(!adult(43).includes("Kids' Sprint") && !adult(37).includes("Kids' Sprint"), "Kids' Sprint is NOT offered to a 43 or 37 year old");
    ok(adult(17).includes("Kids' Sprint") && !adult(18).includes("Kids' Sprint"), "Kids' Sprint: offered at 17, not at 18");
    t.w.close();
}

async function languageChecks() {
    console.log('\n[4] Language toggle');
    const t = await load(); const d = t.d;
    ok(d.documentElement.lang === 'en' && /Register now/.test(d.querySelector('.hero .btn-gold').textContent), 'starts in English');
    ok(d.querySelector('.lang-toggle').hidden === !t.w.I18N.enabled, 'language toggle visibility follows ODIA_ENABLED (hidden for 2026)');
    t.setLang('or');
    ok(d.documentElement.lang === 'or' && /ନାମ ଲେଖାନ୍ତୁ/.test(d.querySelector('.hero .btn-gold').textContent), 'switch to Odia updates the page');
    ok(t.pills().every(p => /[଀-୿]/.test(p.querySelector('text').textContent)), 'every trail pill is in Odia');
    ok(/ଶନି/.test(d.getElementById('scheduleSvg').textContent) && /ଡିସେ/.test(d.getElementById('scheduleSvg').textContent), 'date badges are in Odia');
    t.click(t.pills().find(p => p.dataset.slot === 'ramp'));
    ok(/ର୍ୟାମ୍ପ/.test(d.getElementById('sheetBody').textContent) && /ଆଗରୁ ନାମ ଲେଖାନ୍ତୁ/.test(d.getElementById('sheetBody').textContent), 'details card is in Odia');
    t.setLang('en');
    ok(/Ramp Walk/.test(d.getElementById('sheetBody').textContent), 'open details card follows the language back to English');
    t.w.close();
}

// ---------------------------------------------------------------------------------------------
const SCENARIOS = [
    { name: 'S1 single adult (English)', lang: 'en', flat: { tower: 'Tower A', flat: '9001', email: 'zztest1@example.invalid', phone: '9000000001' }, pay: 'new', amount: 100,
      people: [{ name: 'ZZTEST Adult Male', gender: 'Male', age: 40, events: [['Master Chef'], ['Tambola'], ['Sack Race'], ['Tug of War (Teams of 6)']] }] },
    { name: 'S2 family of 3 (English)', lang: 'en', flat: { tower: 'Tower B', flat: '9002', email: 'zztest2@example.invalid', phone: '9000000002' }, pay: 'new', amount: 100,
      people: [
        { name: 'ZZTEST Child Four', gender: 'Female', age: 4, events: [['Lemon & Spoon Race'], ['Dance-Bollywood']] },
        { name: 'ZZTEST Teen Twelve', gender: 'Male', age: 12, events: [['Master Chef (Cooking without fire)'], ['Drawing'], ['Treasure Hunt (Teams of 4)']] },
        { name: 'ZZTEST Senior Sixty', gender: 'Female', age: 60, events: [['Ramp Walk'], ['Singing-Classical']] },
      ] },
    { name: 'S3 gender Other, filled in ODIA (names must still be saved in English)', lang: 'or', flat: { tower: 'Tower 3', flat: '9003', email: 'zztest3@example.invalid', phone: '+919000000003' }, pay: 'new', amount: 100,
      people: [{ name: 'ZZTEST Other Thirty', gender: 'Other', age: 30, events: [['Sack Race', 'Girls/Women'], ['Tug of War (Teams of 6)', 'Boys/Men']] }] },
    { name: 'S4 no events + already-paid', lang: 'en', flat: { tower: 'Tower G', flat: '9004', email: 'zztest4@example.invalid', phone: '9000000004' }, pay: 'prev', amount: 0,
      people: [{ name: 'ZZTEST No Events', gender: 'Male', age: 8, events: [] }] },
];

async function liveChecks() {
    console.log('\n[5] LIVE submissions + saved-data verification (backend: ' + BACKEND.slice(0, 55) + '...)');
    if (!TEST_KEY) { ok(false, 'TEST_KEY env var is required for live mode (run setupTestApi() in the Apps Script editor and pass the key)'); return; }
    const probe = await api({ testAction: 'summary' });
    if (probe.status !== 'success') { ok(false, 'test API not reachable: ' + JSON.stringify(probe) + ' (is the latest gas.js deployed as a NEW VERSION of the web app that config.js points to?)'); return; }
    const before = probe.rowCount;
    try {
        for (const sc of SCENARIOS) {
            console.log(`\n  -- ${sc.name}`);
            const x = await load(sc.lang);
            x.step1(sc.flat);
            for (const p of sc.people) { x.fillPerson(p); p.events.forEach(([n, split]) => x.pick(n, split)); x.savePerson(); if (x.err()) console.log('   person error:', x.err()); }
            const res = await x.submit(sc.pay);
            ok(res.startsWith('DONE'), 'UI reached the success screen: ' + res);
            x.w.close();
            await sleep(1500);
            const r = await api({ testAction: 'getRows', tower: sc.flat.tower, flat: sc.flat.flat, namePrefix: 'ZZTEST' });
            ok(r.count === sc.people.length, `backend has ${r.count} row(s) for ${sc.flat.tower} ${sc.flat.flat} (expected ${sc.people.length})`);
            const ids = new Set((r.rows || []).map(z => z['Registration ID'])); ok(ids.size === 1, 'one Registration ID shared by the whole flat submission');
            for (const p of sc.people) {
                const row = (r.rows || []).find(z => z['Name'] === p.name);
                ok(!!row, `row exists for ${p.name}`); if (!row) continue;
                const got = (row.CompetitionsParsed || []).map(c => c.Name).sort().join('|'), want = p.events.map(e => e[0]).sort().join('|');
                ok(got === want, `${p.name} events saved in English: [${got}]`);
                ok(String(row['Age']) === String(p.age) && row['Gender'] === p.gender, `${p.name} age/gender saved: ${row['Age']}/${row['Gender']}`);
                ok(String(row['Email']) === sc.flat.email && row['Tower'] === sc.flat.tower && String(row['Flat']) === sc.flat.flat, 'email / tower / flat saved correctly');
                ok(Number(row['Total Amount']) === sc.amount, `Total Amount = ${row['Total Amount']} (expected ${sc.amount})`);
                ok(row['Acknowledgement'] === 'N/A' && row['Status'] === 'Received' && row['Registration Type'] === 'competition' && row['Food Stalls'] === '{}', 'ack = N/A, status = Received, type = competition, no food stall');
                ok(/^https:\/\/drive\.google\.com\//.test(row['Payment Proof URL']), 'payment proof saved as a Drive link');
                p.events.filter(e => e[1]).forEach(([n, s]) => { const c = row.CompetitionsParsed.find(z => z.Name === n); ok(c && c['Team Info'] === s, `${n} split saved as "${c && c['Team Info']}"`); });
                (row.CompetitionsParsed || []).forEach(c => ok(['Games', 'Cultural'].includes(c.Category), `category ok: ${c.Name} -> ${c.Category}`));
            }
            // Volunteer roster tab (CompetitionData): refresh it (in production a 5-minute trigger does this) and check the rows
            await api({ testAction: 'refreshRoster' });
            const ro = await api({ testAction: 'getRoster' });
            ok(ro.status === 'success' && (ro.headers || []).join('|') === 'Competition Category|Competition Name|Age Group|Age|Gender|Name|Apartment|Email|Phone|Team Info', 'roster tab has the expected header row');
            const apt = (sc.flat.tower + '-' + sc.flat.flat).toUpperCase();
            const mine = (ro.rows || []).filter(z => String(z[6]) === apt && String(z[5]).startsWith('ZZTEST'));
            ok(mine.length === sc.people.reduce((n, p) => n + p.events.length, 0), `roster has one row per person per event for ${apt} (${mine.length})`);
            for (const p of sc.people) for (const [n, split] of p.events) {
                const z = mine.find(m => m[5] === p.name.toUpperCase() && m[1] === n);
                ok(!!z && String(z[3]) === String(p.age) && z[4] === p.gender && /^\d+(-\d+|\+)$/.test(String(z[2])) && (!split || z[9] === split.toUpperCase()), `roster: ${p.name} / ${n}` + (z ? ` -> ${z[2]}, ${z[4]}${z[9] ? ', ' + z[9] : ''}` : ' MISSING'));
            }
        }
    } finally {
        if (KEEP) console.log('\n  --keep given: ZZTEST rows left in the sheet');
        else {
            const c = await api({ testAction: 'cleanup', namePrefix: 'ZZTEST' });
            console.log('\n  cleanup:', JSON.stringify(c));
            const after = await api({ testAction: 'summary' });
            ok(c.status === 'success' && after.rowCount === before, `sheet back to ${before} row(s) after cleanup (now ${after.rowCount})`);
            const ro2 = await api({ testAction: 'getRoster' });
            ok(!(ro2.rows || []).some(z => String(z[5]).startsWith('ZZTEST')), 'roster tab has no ZZTEST rows left after cleanup');
        }
    }
}

(async () => {
    await contentChecks();
    await trailChecks();
    await formChecks('en');
    await formChecks('or');
    await matrixChecks();
    await languageChecks();
    if (MODE === 'live') await liveChecks(); else console.log('\n[5] live submissions skipped (offline mode)');
    console.log(`\nSUMMARY: ${pass} passed, ${fail} failed`);
    process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(2); });
