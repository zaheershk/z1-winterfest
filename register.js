// Z1 Winterfest 2026 - registration page: "festival trail" SVG schedule + stepped registration form (English / Odia).
(function () {
    'use strict';

    const FEE = 100;
    const TOWERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(x => 'Tower ' + x).concat([1, 2, 3, 4, 5, 6, 7, 8].map(x => 'Tower ' + x));

    const $ = (id) => document.getElementById(id);
    const t = (k, v) => I18N.t(k, v);
    const esc = (s) => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const cName = (n) => t('cn.' + n);                 // display name of a competition (the saved value stays English)
    const splitLabel = (v) => v === 'Boys/Men' ? t('opt.boys') : v === 'Girls/Women' ? t('opt.girls') : v;

    // ---------- lookups ----------
    const compByName = {};
    competitionsData.forEach(cat => cat.competitions.forEach(c => { compByName[c.name] = Object.assign({ category: cat.category }, c); }));
    const slotsByComp = {};
    FESTIVAL_SCHEDULE.forEach(day => day.slots.forEach(s => {
        s.dayRef = day;
        (s.comps || []).forEach(n => { (slotsByComp[n] = slotsByComp[n] || []).push(s); });
    }));
    const isRequired = (s) => (s.comps || []).some(n => compByName[n] && compByName[n].registrationRequired);

    // ---------- plain-language text helpers ----------
    const dayLong = (d) => `${t('dow.' + d.dow)} ${d.day} ${t('month')}`;
    function hourText(h) {
        const x = h % 12 === 0 ? 12 : h % 12;
        return I18N.lang === 'or' ? String(x) : `${x} ${h >= 12 ? 'PM' : 'AM'}`;
    }
    function periodWord(h) { return h < 12 ? 'ସକାଳ' : h < 16 ? 'ଅପରାହ୍ଣ' : 'ସନ୍ଧ୍ୟା'; }
    function timeText(s) {
        if (s.allDay) return t('sched.allday');
        if (I18N.lang === 'or') {
            const same = periodWord(s.start) === periodWord(s.end);
            return `${periodWord(s.start)} ${hourText(s.start)}ଟାରୁ ${same ? '' : periodWord(s.end) + ' '}${hourText(s.end)}ଟା`;
        }
        return t('time.to', { a: hourText(s.start), b: hourText(s.end) });
    }
    function ageText(c) {
        if (c.name.indexOf('Tug') === 0) return t('age.tug');
        if (c.maxAge) return t('age.range', { a: c.minAge, b: c.maxAge });
        if (c.minAge <= 3) return t('age.all');
        return t('age.from', { n: c.minAge });
    }
    function eligLines(c) {
        const out = [ageText(c)];
        if (c.teamBased) out.push(t('team', { n: c.teamSize }));
        if (c.genderSeparated) out.push(t('split'));
        return out;
    }

    // =====================================================================
    //  FESTIVAL TRAIL (interactive SVG: every day visible at once)
    // =====================================================================
    const TW = 360, CARD_X = 6, CARD_W = 348, BADGE_X = 16, BADGE_W = 56, BADGE_H = 64, AREA_X = 84, AREA_W = 262, PILL_H = 28, GAP = 6, FS = 12.5;
    let measureCtx, measureFailed = false;
    function textW(str) {
        if (!measureFailed) {
            try {
                if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
                if (measureCtx) { measureCtx.font = `600 ${FS}px Poppins, "Noto Sans Oriya", sans-serif`; return measureCtx.measureText(str).width; }
            } catch (e) { /* fall through */ }
            measureFailed = true;
        }
        return str.length * (I18N.lang === 'or' ? 8.6 : 7.1);
    }

    function layoutGroup(slots, startY) {
        let x = AREA_X, y = startY + 20;                       // 20 = group label row
        const pills = [];
        slots.forEach(s => {
            const label = t('ev.' + s.id);
            let w = Math.min(AREA_W, Math.ceil(textW(label)) + 24), fs = FS;
            if (textW(label) + 24 > AREA_W) fs = FS * (AREA_W - 24) / textW(label);   // very long name: shrink text
            if (x + w > AREA_X + AREA_W + 0.5 && x > AREA_X) { x = AREA_X; y += PILL_H + GAP; }
            pills.push({ s, label, x, y, w, fs });
            x += w + GAP;
        });
        return { pills, height: (y + PILL_H) - startY };
    }

    function drawTrail() {
        let g = '', top = 6;
        const cards = [];
        FESTIVAL_SCHEDULE.forEach(day => {
            const morning = day.slots.filter(s => !s.allDay && s.start < 14);
            const evening = day.slots.filter(s => !s.allDay && s.start >= 14);
            const all = day.slots.filter(s => s.allDay);
            const groups = [];
            if (morning.length) groups.push({ icon: 'sun', label: t('sched.morning'), slots: morning });
            if (evening.length) groups.push({ icon: 'moon', label: t('sched.evening'), slots: evening });
            if (all.length) groups.push({ icon: 'star', label: t('sched.allday'), slots: all });
            let gy = top + 10;
            groups.forEach(gr => { const L = layoutGroup(gr.slots, gy); gr.L = L; gr.y = gy; gy += L.height + 8; });
            const h = Math.max(BADGE_H + 20, gy - top + 2);
            cards.push({ day, groups, top, h });
            top += h + 10;
        });
        const totalH = top;

        // dotted "trail" joining the date badges
        const bx = BADGE_X + BADGE_W / 2;
        cards.forEach((c, i) => {
            if (i === cards.length - 1) return;
            const y1 = c.top + 10 + BADGE_H, y2 = cards[i + 1].top + 10;
            g += `<line x1="${bx}" x2="${bx}" y1="${y1}" y2="${y2}" stroke="#f0c065" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round" opacity=".8"/>`;
        });

        cards.forEach(c => {
            const d = c.day;
            g += `<rect x="${CARD_X}" y="${c.top}" width="${CARD_W}" height="${c.h}" rx="16" fill="#1a2152" stroke="#2a3375"/>`;
            // date badge
            g += `<rect x="${BADGE_X}" y="${c.top + 10}" width="${BADGE_W}" height="${BADGE_H}" rx="14" fill="#f0c065"/>` +
                `<text x="${bx}" y="${c.top + 28}" text-anchor="middle" font-size="11" font-weight="600" fill="#3b2a00" letter-spacing=".5">${esc(t('dows.' + d.dow))}</text>` +
                `<text x="${bx}" y="${c.top + 54}" text-anchor="middle" font-size="26" font-weight="600" fill="#2a1b00" font-family="Righteous, sans-serif">${d.day}</text>` +
                `<text x="${bx}" y="${c.top + 67}" text-anchor="middle" font-size="10" font-weight="600" fill="#3b2a00">${esc(t('months'))}</text>`;
            c.groups.forEach(gr => {
                const iy = gr.y + 9;
                if (gr.icon === 'sun') {
                    g += `<circle cx="${AREA_X + 6}" cy="${iy}" r="4.5" fill="#ffd166"/>`;
                    for (let k = 0; k < 8; k++) {
                        const a = k * Math.PI / 4, x1 = AREA_X + 6 + Math.cos(a) * 7, y1 = iy + Math.sin(a) * 7, x2 = AREA_X + 6 + Math.cos(a) * 9.5, y2 = iy + Math.sin(a) * 9.5;
                        g += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ffd166" stroke-width="1.5" stroke-linecap="round"/>`;
                    }
                } else if (gr.icon === 'moon') {
                    g += `<path d="M${AREA_X + 9} ${iy - 6} A6.5 6.5 0 1 0 ${AREA_X + 9} ${iy + 6} A5 5 0 1 1 ${AREA_X + 9} ${iy - 6}Z" fill="#cbd5ff"/>`;
                } else {
                    g += `<path d="M${AREA_X + 6} ${iy - 7} l2 4.6 5 .5 -3.8 3.3 1.2 4.9 -4.4 -2.7 -4.4 2.7 1.2 -4.9 -3.8 -3.3 5 -.5z" fill="#ffd166"/>`;
                }
                g += `<text x="${AREA_X + 20}" y="${iy + 4}" font-size="11.5" fill="#a9b2dd" font-weight="600">${esc(gr.label)}</text>`;
                gr.L.pills.forEach(p => {
                    const v = VENUES[p.s.venue], req = isRequired(p.s);
                    g += `<g class="pill" data-day="${d.id}" data-slot="${p.s.id}" role="button" tabindex="0" aria-label="${esc(p.label)}, ${esc(dayLong(d))}, ${esc(timeText(p.s))}${req ? ', ' + esc(t('legend.reg')) : ''}">` +
                        `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${PILL_H}" rx="14" fill="${v.color}"/>` +
                        `<text x="${p.x + 12}" y="${p.y + 18.5}" font-size="${p.fs.toFixed(1)}" font-weight="600" fill="#0b1033">${esc(p.label)}</text>` +
                        (req ? `<circle cx="${p.x + p.w - 3}" cy="${p.y + 3}" r="8.5" fill="#e5384f" stroke="#1a2152" stroke-width="2"/><text x="${p.x + p.w - 3}" y="${p.y + 7}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">!</text>` : '') +
                        `</g>`;
                });
            });
        });
        const svg = $('scheduleSvg');
        svg.setAttribute('viewBox', `0 0 ${TW} ${totalH}`);
        svg.innerHTML = g;
    }

    // ---------- event details card ----------
    let openSlot = null, lastFocus = null;
    function sheetHtml(day, s) {
        const v = VENUES[s.venue], comps = (s.comps || []).map(n => compByName[n]);
        let h = `<h3 id="sheetTitle">${esc(t('ev.' + s.id))}</h3><dl class="facts">` +
            `<div><dt>${esc(t('sheet.when'))}</dt><dd>${esc(dayLong(day))}<br>${esc(timeText(s))}</dd></div>` +
            `<div><dt>${esc(t('sheet.where'))}</dt><dd><i class="dot" style="background:${v.color}"></i>${esc(t(v.key))}</dd></div>`;
        if (comps.length) {
            h += `<div><dt>${esc(t('sheet.who'))}</dt><dd>` + comps.map(c =>
                `<div class="who"><b>${esc(cName(c.name))}</b>${eligLines(c).map(l => `<span>${esc(l)}</span>`).join('')}</div>`).join('') + `</dd></div>`;
        }
        h += '</dl>';
        if (s.noteKey) h += `<p class="note">${esc(t('note.' + s.noteKey))}</p>`;
        const kind = !comps.length ? 'none' : isRequired(s) ? 'must' : 'walk';
        h += `<div class="answer ${kind}"><b>${esc(t('sheet.reg'))}</b><span>${esc(t('ans.' + kind))}</span></div>`;
        if (comps.length) h += `<a class="btn-gold full" id="sheetCta" href="#register">${esc(t('sheet.cta'))}</a>`;
        return h;
    }
    function showSheet(dayId, slotId, trigger) {
        const day = FESTIVAL_SCHEDULE.find(d => d.id === dayId), s = day.slots.find(x => x.id === slotId);
        openSlot = { dayId, slotId };
        if (trigger) lastFocus = trigger;
        $('sheetBody').innerHTML = sheetHtml(day, s);
        $('sheet').hidden = false; $('sheetBackdrop').hidden = false;
        requestAnimationFrame(() => { $('sheet').classList.add('open'); $('sheetBackdrop').classList.add('open'); });
        $('sheetClose').focus({ preventScroll: true });
    }
    function closeSheet() {
        openSlot = null;
        $('sheet').classList.remove('open'); $('sheetBackdrop').classList.remove('open');
        setTimeout(() => { if (!openSlot) { $('sheet').hidden = true; $('sheetBackdrop').hidden = true; } }, 200);
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    function initTrail() {
        const svg = $('scheduleSvg');
        const open = (el) => showSheet(el.dataset.day, el.dataset.slot, el);
        svg.addEventListener('click', (e) => { const el = e.target.closest('.pill'); if (el) open(el); });
        svg.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const el = e.target.closest('.pill'); if (el) { e.preventDefault(); open(el); }
        });
        $('sheetClose').addEventListener('click', closeSheet);
        $('sheetBackdrop').addEventListener('click', closeSheet);
        $('sheetBody').addEventListener('click', (e) => { if (e.target.closest('#sheetCta')) closeSheet(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openSlot) closeSheet(); });
        drawTrail();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawTrail);   // re-measure once fonts have loaded
    }

    // =====================================================================
    //  REGISTRATION
    // =====================================================================
    const state = { flat: null, people: [], editing: null, gender: null, sel: new Map(), lastDone: null };

    function showError(msg, ...badEls) {
        const box = $('errorBox');
        box.textContent = msg; box.hidden = false;
        document.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
        badEls.forEach(el => el && el.classList.add('bad'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const first = badEls.find(Boolean);
        if (first && first.focus && first.tagName !== 'DIV') first.focus({ preventScroll: true });
    }
    function clearError() {
        $('errorBox').hidden = true;
        document.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
    }
    function goStep(n, scroll = true) {
        clearError();
        ['step1', 'step2', 'step3', 'stepDone'].forEach((id, i) => $(id).classList.toggle('active', (i + 1) === n));
        document.querySelectorAll('#stepper li').forEach(li => {
            const s = Number(li.dataset.step);
            li.classList.toggle('active', s === n);
            li.classList.toggle('done', s < n || n === 4);
        });
        $('stepper').hidden = n === 4;
        if (scroll) $('register').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const currentStep = () => ['step1', 'step2', 'step3', 'stepDone'].findIndex(id => $(id).classList.contains('active')) + 1;

    const ageGroupOf = (a) => a <= 5 ? '3-5' : a <= 9 ? '6-9' : a <= 13 ? '10-13' : a <= 17 ? '14-17' : a <= 35 ? '18-35' : a <= 55 ? '36-55' : '56+';
    const eligible = (c, age) => age >= c.minAge && (c.maxAge == null || age <= c.maxAge);

    // ---------- step 1 ----------
    function fillTowers() {
        const cur = $('tower').value;
        $('tower').innerHTML = `<option value="">${esc(t('s1.towerph'))}</option>` + TOWERS.map(x => `<option>${x}</option>`).join('');
        $('tower').value = cur;
    }
    function submitStep1(e) {
        e.preventDefault();
        const tower = $('tower').value, flat = $('flat').value.trim(), email = $('email').value.trim();
        const phone = $('phone').value.replace(/[\s\-()]/g, '');
        if (!tower) return showError(t('err.tower'), $('tower'));
        if (!/^\d{1,5}$/.test(flat)) return showError(t('err.flat'), $('flat'));
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return showError(t('err.email'), $('email'));
        if (!/^\+?\d{10,13}$/.test(phone)) return showError(t('err.phone'), $('phone'));
        state.flat = { tower, flat, email, phone };
        renderPeople();
        goStep(2);
    }

    // ---------- step 2 ----------
    function renderPeople() {
        $('peopleList').innerHTML = state.people.map((p, i) => {
            const chips = p.comps.length ? p.comps.map(c => `<span class="chip">${esc(cName(c.Name))}${c['Team Info'] !== 'N/A' ? ' (' + esc(splitLabel(c['Team Info'])) + ')' : ''}</span>`).join('')
                : `<span class="chip none">${esc(t('person.noevents'))}</span>`;
            return `<div class="person"><div class="person-head"><div><b>${esc(p.name)}</b><span class="muted small">${esc(t('g.' + p.gender))}, ${esc(t('person.years', { n: p.age }))}</span></div>` +
                `<div><button type="button" class="link-btn" data-edit="${i}">${esc(t('btn.edit'))}</button><button type="button" class="link-btn del" data-del="${i}">${esc(t('btn.remove'))}</button></div></div>` +
                `<div class="chips">${chips}</div></div>`;
        }).join('');
        $('toPay').disabled = state.people.length === 0;
        $('personFormTitle').textContent = state.editing != null ? t('person.edit') : (state.people.length ? t('person.addAnother') : t('person.add'));
        $('cancelPersonBtn').hidden = !(state.editing != null || state.people.length);
        $('cancelPersonBtn').textContent = state.editing != null ? t('btn.cancelEdit') : t('btn.clear');
    }
    function resetPersonForm() {
        $('pName').value = ''; $('pAge').value = '';
        state.gender = null; state.sel = new Map(); state.editing = null;
        document.querySelectorAll('#genderSeg button').forEach(b => b.setAttribute('aria-checked', 'false'));
        refreshEvents(); renderPeople();
    }
    function currentAge() {
        const a = Number($('pAge').value);
        return Number.isInteger(a) && a >= 3 && a <= 120 ? a : null;
    }
    function whenText(c) {
        const sl = slotsByComp[c.name] || [];
        if (sl.length === 1) return `${dayLong(sl[0].dayRef)} - ${timeText(sl[0])} - ${t(VENUES[sl[0].venue].key)}`;
        return sl.map(s => `${s.dayRef.day} ${t('month')}`).join(' & ');
    }
    function refreshEvents() {
        const age = currentAge(), gender = state.gender, block = $('eventsBlock'), ageRaw = $('pAge').value;
        if (!gender || age == null) {
            block.hidden = !(ageRaw !== '' && Number(ageRaw) >= 0 && Number(ageRaw) < 3 && gender);
            $('eventsList').innerHTML = '';
            $('eventsNone').textContent = block.hidden ? '' : t('events.noage');
            state.sel.clear();
            return;
        }
        [...state.sel.keys()].forEach(n => { if (!eligible(compByName[n], age)) state.sel.delete(n); });
        block.hidden = false;
        let html = '';
        competitionsData.forEach(cat => {
            const items = cat.competitions.filter(c => eligible(c, age));
            if (!items.length) return;
            html += `<div class="ev-group"><h5>${esc(t('cat.' + cat.category))}</h5>`;
            items.forEach(c => {
                const on = state.sel.has(c.name);
                let pills = c.registrationRequired ? `<span class="pill-tag req">${esc(t('badge.req'))}</span>` : '';
                if (c.teamBased) pills += `<span class="pill-tag info">${esc(t('badge.team', { n: c.teamSize }))}</span>`;
                html += `<button type="button" class="ev-row" aria-pressed="${on}" data-name="${esc(c.name)}">` +
                    `<span class="ev-box" aria-hidden="true">&#10003;</span><span class="ev-main"><b>${esc(cName(c.name))}</b><small>${esc(whenText(c))}</small>${pills}</span></button>`;
                if (on && c.genderSeparated && gender === 'Other') {
                    const v = state.sel.get(c.name);
                    html += `<div class="gsplit" data-split="${esc(c.name)}" role="radiogroup" aria-label="${esc(t('playin'))}"><span>${esc(t('playin'))}</span>` +
                        ['Boys/Men', 'Girls/Women'].map(o => `<button type="button" role="radio" aria-checked="${v === o}" data-opt="${o}">${esc(splitLabel(o))}</button>`).join('') + '</div>';
                }
            });
            html += '</div>';
        });
        $('eventsList').innerHTML = html;
        $('eventsNone').textContent = html ? '' : t('events.none');
    }
    function savePerson(e) {
        e.preventDefault();
        const name = $('pName').value.trim().replace(/\s+/g, ' '), age = currentAge();
        if (name.length < 2) return showError(t('err.name'), $('pName'));
        if (!state.gender) return showError(t('err.gender'), $('genderSeg'));
        if (age == null) return showError(t('err.age'), $('pAge'));
        const comps = [];
        for (const [n, split] of state.sel) {
            const c = compByName[n];
            if (c.genderSeparated && state.gender === 'Other' && !split) {
                return showError(t('err.split', { name: cName(n) }), document.querySelector(`.gsplit[data-split="${CSS.escape(n)}"]`));
            }
            comps.push({ Category: c.category, Name: n, 'Team Info': (c.genderSeparated && state.gender === 'Other') ? split : 'N/A' });
        }
        const dup = state.people.findIndex((p, i) => i !== state.editing && p.name.toLowerCase() === name.toLowerCase() && p.age === age);
        if (dup >= 0) return showError(t('err.dup', { name, age }), $('pName'));
        const person = { name, gender: state.gender, age, ageGroup: ageGroupOf(age), comps };
        if (state.editing != null) state.people[state.editing] = person; else state.people.push(person);
        clearError();
        resetPersonForm();
        $('peopleList').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function editPerson(i) {
        const p = state.people[i];
        state.editing = i;
        $('pName').value = p.name; $('pAge').value = p.age; state.gender = p.gender;
        document.querySelectorAll('#genderSeg button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === p.gender)));
        state.sel = new Map(p.comps.map(c => [c.Name, c['Team Info'] === 'N/A' ? null : c['Team Info']]));
        refreshEvents(); renderPeople();
        $('personForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function toPay() {
        if ($('pName').value.trim() || $('pAge').value.trim() || state.gender) return showError(t('err.inprogress'), $('pName'));
        if (!state.people.length) return showError(t('err.nopeople'));
        renderSummary(); updatePayUi();
        goStep(3);
    }

    // ---------- step 3 ----------
    const payMode = () => document.querySelector('input[name="payopt"]:checked').value;
    function renderSummary() {
        const f = state.flat;
        let h = `<div class="line"><span>${esc(t('sum.flat'))}</span><span>${esc(f.tower)}, ${esc(f.flat)}</span></div>` +
            `<div class="line"><span>${esc(t('sum.contact'))}</span><span>${esc(f.email)}<br>${esc(f.phone)}</span></div>`;
        state.people.forEach(p => {
            h += `<div class="line"><span>${esc(p.name)} (${p.age})</span><span>${p.comps.length ? p.comps.map(c => esc(cName(c.Name))).join(', ') : esc(t('person.noevents'))}</span></div>`;
        });
        $('summary').innerHTML = h;
    }
    function updatePayUi() {
        const isNew = payMode() === 'new';
        $('payBox').hidden = !isNew;
        $('totalAmt').textContent = isNew ? `Rs ${FEE}` : 'Rs 0';
        $('proofLabel').textContent = isNew ? t('pay.upload') : t('pay.upload.prev');
    }
    function readAndShrink(file) {
        // Shrink big phone screenshots so the upload is quick; fall back to the original on any problem.
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onerror = () => resolve(null);
            reader.onload = () => {
                const dataUrl = reader.result, img = new Image();
                img.onerror = () => resolve({ b64: dataUrl.split(',')[1], type: file.type });
                img.onload = () => {
                    try {
                        const max = 1600, r = Math.min(1, max / Math.max(img.width, img.height));
                        if (r === 1 && file.size < 1.5 * 1024 * 1024) return resolve({ b64: dataUrl.split(',')[1], type: file.type });
                        const cv = document.createElement('canvas');
                        cv.width = Math.round(img.width * r); cv.height = Math.round(img.height * r);
                        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                        resolve({ b64: cv.toDataURL('image/jpeg', 0.82).split(',')[1], type: 'image/jpeg' });
                    } catch (_) { resolve({ b64: dataUrl.split(',')[1], type: file.type }); }
                };
                img.src = dataUrl;
            };
            reader.readAsDataURL(file);
        });
    }
    function renderDone() {
        const d = state.lastDone; if (!d) return;
        $('doneMsg').textContent = d.partialOk != null
            ? t('done.partial', { ok: d.partialOk, n: d.n })
            : t('done.msg', { n: d.n, tower: d.tower, flat: d.flat });
    }

    let submitting = false;
    async function submit() {
        if (submitting) return;
        const file = $('proof').files[0];
        if (!file) return showError(t('err.proof'), $('proof'));
        if (!file.type.startsWith('image/')) return showError(t('err.proofimg'), $('proof'));
        submitting = true; $('submitBtn').disabled = true; $('loading').hidden = false;
        try {
            const img = await readAndShrink(file);
            if (!img) throw new Error('read');
            const f = state.flat, isNew = payMode() === 'new';
            const batch = {
                participants: state.people.map(p => ({
                    name: p.name, flat: f.flat, phone: f.phone, email: f.email, tower: f.tower,
                    gender: p.gender, age: p.age, ageGroup: p.ageGroup,
                    registrationType: 'competition', competitions: p.comps, timestamp: new Date().toISOString(),
                })),
                paymentMethod: isNew ? 'Paid Rs 100 for flat (UPI)' : 'Flat paid previously',
                paymentProof: img.b64, paymentProofType: img.type,
                totalAmount: isNew ? FEE : 0,
            };
            const code = new URLSearchParams(location.search).get('access_code');
            if (code) batch.accessCode = code;
            const res = await fetch(CONFIG.BACKEND_URL, {
                method: 'POST', mode: 'cors', cache: 'no-cache', redirect: 'follow',
                headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(batch),
            });
            const out = await res.json();
            if (out.status === 'success') {
                state.lastDone = { n: state.people.length, tower: f.tower, flat: f.flat };
                renderDone(); goStep(4);
            } else if (out.status === 'partial_success') {
                state.lastDone = { n: state.people.length, partialOk: out.results.filter(r => r.status === 'success').length };
                renderDone(); goStep(4);
            } else {
                showError(t('err.server', { e: out.error || 'unknown' }));
            }
        } catch (err) {
            console.error(err);
            showError(t('err.submit'));
        } finally {
            submitting = false; $('submitBtn').disabled = false; $('loading').hidden = true;
        }
    }

    // ---------- wiring ----------
    function initForm() {
        fillTowers();
        $('step1').addEventListener('submit', submitStep1);
        $('personForm').addEventListener('submit', savePerson);
        $('back1').addEventListener('click', () => goStep(1));
        $('back2').addEventListener('click', () => goStep(2));
        $('toPay').addEventListener('click', toPay);
        $('submitBtn').addEventListener('click', submit);
        document.querySelectorAll('input[name="payopt"]').forEach(r => r.addEventListener('change', updatePayUi));
        $('cancelPersonBtn').addEventListener('click', () => { clearError(); resetPersonForm(); });
        $('againBtn').addEventListener('click', () => {
            state.flat = null; state.people = []; state.lastDone = null; $('step1').reset(); $('proof').value = ''; resetPersonForm(); goStep(1);
        });
        $('pAge').addEventListener('input', refreshEvents);
        $('genderSeg').addEventListener('click', (e) => {
            const b = e.target.closest('button'); if (!b) return;
            state.gender = b.dataset.v;
            document.querySelectorAll('#genderSeg button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
            $('genderSeg').classList.remove('bad');
            if (state.gender !== 'Other') state.sel.forEach((v, k) => state.sel.set(k, null));
            refreshEvents();
        });
        $('eventsList').addEventListener('click', (e) => {
            const row = e.target.closest('.ev-row');
            if (row) {
                const n = row.dataset.name;
                if (state.sel.has(n)) state.sel.delete(n); else state.sel.set(n, null);
                return refreshEvents();
            }
            const opt = e.target.closest('.gsplit button');
            if (opt) { state.sel.set(opt.parentElement.dataset.split, opt.dataset.opt); refreshEvents(); }
        });
        $('peopleList').addEventListener('click', (e) => {
            const ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
            if (ed) editPerson(Number(ed.dataset.edit));
            if (del) {
                const i = Number(del.dataset.del);
                if (confirm(t('confirm.remove', { name: state.people[i].name }))) { state.people.splice(i, 1); if (state.editing != null) resetPersonForm(); else renderPeople(); }
            }
        });
        renderPeople();
    }

    // ---------- language ----------
    function initLanguage() {
        document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => I18N.setLang(b.dataset.lang)));
        const toggle = document.querySelector('.lang-toggle'); if (toggle) toggle.hidden = !I18N.enabled;   // hidden for 2026 (see i18n.js)
        I18N.onChange(() => {
            fillTowers(); drawTrail(); renderPeople(); refreshEvents(); clearError();
            if (currentStep() === 3) { renderSummary(); updatePayUi(); }
            if (currentStep() === 4) renderDone();
            if (openSlot) showSheet(openSlot.dayId, openSlot.slotId);
        });
        I18N.applyStatic();
    }

    initTrail();
    initForm();
    initLanguage();
})();
