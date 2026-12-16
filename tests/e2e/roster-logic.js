const fs = require('fs'), vm = require('vm');
// Offline test of the volunteer-roster logic in gas.js (CompetitionData tab) against a fake spreadsheet. Usage: node roster-logic.js [path-to-gas.js]
const src = fs.readFileSync(process.argv[2] || require('path').join(__dirname, '..', '..', 'gas.js'), 'utf8');
let failed = 0; const check = (c, m) => { console.log((c ? '  PASS ' : '  FAIL ') + m); if (!c) failed++; };
function mkSheet(name, maxRows = 1000) {
  const sh = { name, cells: {}, maxRows, filter: null, frozen: 0, fmt: {}, bold: {} };
  const rng = (r, c, nr, nc) => ({
    getValue: () => sh.cells[r + ',' + c] === undefined ? '' : sh.cells[r + ',' + c],
    getValues: () => { const o = []; for (let i = 0; i < nr; i++) { const row = []; for (let j = 0; j < nc; j++) { const v = sh.cells[(r + i) + ',' + (c + j)]; row.push(v === undefined ? '' : v); } o.push(row); } return o; },
    setValues(v) { if (r + nr - 1 > sh.maxRows) throw new Error('exceeds grid'); v.forEach((row, i) => row.forEach((x, j) => { const f = sh.fmt[c + j]; sh.cells[(r + i) + ',' + (c + j)] = (!f && typeof x === 'string' && /^\d+-\d+$/.test(x)) ? 'DATE?' + x : x; })); return this; },
    clearContent() { for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) delete sh.cells[(r + i) + ',' + (c + j)]; return this; },
    setNumberFormat(f) { for (let j = 0; j < nc; j++) sh.fmt[c + j] = f; return this; },
    setFontWeight() { return this; }, setBackground() { return this; },
    createFilter() { sh.filter = { r, c, nr, nc }; return sh.filter; },
  });
  Object.assign(sh, {
    getLastRow() { let m = 0; Object.keys(sh.cells).forEach(k => { m = Math.max(m, +k.split(',')[0]); }); return m; },
    getMaxRows() { return sh.maxRows; }, insertRowsAfter(_, n) { sh.maxRows += n; },
    getRange: (r, c, nr = 1, nc = 1) => rng(r, c, nr, nc), setFrozenRows(n) { sh.frozen = n; }, getFilter: () => sh.filter,
    getDataRange() { const lr = sh.getLastRow(); let lc = 0; Object.keys(sh.cells).forEach(k => { lc = Math.max(lc, +k.split(',')[1]); }); return rng(1, 1, lr, lc); },
  });
  return sh;
}
const sheets = {};
const form = mkSheet('FormData'); sheets.FormData = form;
const H = ['Registration ID','Unique Record ID','Email','Name','Phone','Tower','Flat','Gender','Age','Age Group','Competitions','Food Stalls','Registration Type','Acknowledgement','Payment Method','Payment Proof URL','Total Amount','Registration Date','Status'];
H.forEach((h, i) => form.cells['1,' + (i + 1)] = h);
let fr = 1;
const add = (o) => { fr++; const row = [o.reg||'r1','u'+fr,o.email||'a@b.c',o.name,o.phone,o.tower,o.flat,o.gender,o.age,o.ag,JSON.stringify(o.comps||[]),'{}','competition','N/A','UPI','url',100,'d','Received']; row.forEach((v, i) => form.cells[fr + ',' + (i + 1)] = v); };
const C = (cat, name, team='N/A') => ({ Category: cat, Name: name, 'Team Info': team });
add({ name:'Zed Kid', phone:'0987654321', tower:'Tower A', flat:'204', gender:'Female', age:4, ag:'3-5', comps:[C('Cultural','Drawing'), C('Games','Musical Chairs')] });
add({ name:'Amy Adult', phone:9876543210, tower:'Tower A', flat:'204', gender:'Other', age:40, ag:'36-55', comps:[C('Games','Sack Race','Girls/Women'), C('Games','Tug of War (Teams of 6)','Boys/Men'), C('Games','Musical Chairs')] });
add({ name:'Bob Teen', phone:9000000000, tower:'Tower 3', flat:'1204', gender:'Male', age:16, ag:'14-17', comps:[C('Games','Tug of War (Teams of 6)')] });
add({ name:'No Events', phone:9000000001, tower:'Tower B', flat:'101', gender:'Male', age:30, ag:'18-35', comps:[] });
add({ name:'Zed Kid', phone:'0987654321', tower:'Tower A', flat:'204', gender:'Female', age:4, ag:'3-5', reg:'r2', comps:[C('Games','Lemon & Spoon Race'), C('Cultural','Drawing')] }); // same person again
add({ name:'Old Senior', phone:9000000002, tower:'Tower C', flat:'9', gender:'Male', age:70, ag:'56+', comps:[C('Games','Tambola')] });
const wb = { getId: () => 'WB', getSheetByName: n => sheets[n] || null, insertSheet(n) { sheets[n] = mkSheet(n, 1000); return sheets[n]; } };
const lock = { waitLock() {}, releaseLock() {} };
const ctx = { console, Logger: { log() {} }, SpreadsheetApp: { getActiveSpreadsheet: () => wb, openById: () => wb }, LockService: { getScriptLock: () => lock, getDocumentLock: () => lock },
  ContentService: {}, PropertiesService: {}, Utilities: {}, DriveApp: {}, Session: {} };
vm.createContext(ctx); vm.runInContext(src + '\n;this.__x={refreshRosterSheet,refreshRosterSafely_,ROSTER_HEADERS};', ctx);
const { refreshRosterSheet, refreshRosterSafely_ } = ctx.__x;
const dump = () => { const s = sheets.CompetitionData; const lr = s.getLastRow(); for (let r = 1; r <= lr; r++) console.log(s.getRange(r,1,1,10).getValues()[0].join(' | ')); };
const s0 = () => sheets.CompetitionData;
const res = refreshRosterSheet(); const s = s0();
const rowsOf = () => { const o = []; for (let r = 2; r <= s.getLastRow(); r++) o.push(s.getRange(r, 1, 1, 10).getValues()[0]); return o; };
check(res.rows === 8, 'one row per person per event (8), same person in 2 submissions merged without duplicates');
check(s.getRange(1, 1, 1, 10).getValues()[0].join('|') === ctx.__x.ROSTER_HEADERS.join('|') && s.frozen === 1, 'tab + header row created and frozen');
check(rowsOf()[0].join('|').startsWith('Cultural|Drawing|3-5|4|Female|ZED KID|TOWER A-204'), 'plain columns, upper-case name, TOWER A-204 apartment, sorted by category/event');
check(rowsOf().filter(r => r[1].startsWith('Tug')).map(r => r[2]).join() === '14-17,36-55', 'age groups sorted youngest first within an event');
check(rowsOf().find(r => r[1] === 'Sack Race')[9] === 'GIRLS/WOMEN', 'gender split (Team Info) carried over');
check(s.fmt[3] === '@' && s.fmt[9] === '@' && rowsOf()[0][8] === '0987654321', 'age group and phone kept as plain text (no date conversion, leading zero kept)');
const before = JSON.stringify(s.cells); refreshRosterSheet(); check(before === JSON.stringify(s.cells), 'refresh is idempotent');
const f1 = s.filter; refreshRosterSheet(); check(!!f1 && f1 === s.filter, 'filter created once and never recreated');
for (let r = 2; r <= 4; r++) for (let c = 1; c <= 19; c++) delete form.cells[r + ',' + c];
refreshRosterSafely_(); check(s.getLastRow() - 1 === 3, 'rows removed from FormData disappear from the roster');
for (let i = 0; i < 1500; i++) add({ name: 'P' + i, phone: 9000000000 + i, tower: 'Tower A', flat: String(100 + (i % 50)), gender: 'Male', age: 20, ag: '18-35', comps: [C('Games','Tambola')] });
check(refreshRosterSheet().rows === 1503 && s.maxRows >= 1504, 'grid grows automatically for a large number of rows');
console.log(failed ? `\nROSTER SUMMARY: ${failed} FAILED` : '\nROSTER SUMMARY: all passed'); process.exit(failed ? 1 : 0);
