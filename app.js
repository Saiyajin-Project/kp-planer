/* KP-Planer — Lernplaner für die medizinische Kenntnisprüfung. Läuft vollständig offline.
   Abgeleitet vom Study Planner (Kopie). Fortschritt liegt im Browser-Speicher (localStorage) und wird mit dem
   lokalen Server (server/kp_server.py, Port 47850) zwischen PC und Tablet abgeglichen. */
(function () {
'use strict';

// ---------- Hilfsfunktionen ----------
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + Math.round(n)); return iso(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const today = () => iso(new Date());
const fmtDate = s => s ? parse(s).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
const DOW = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const n_ = (n, one, many) => n + ' ' + (n === 1 ? one : many);
// kleiner Konfetti-Gruß, wenn alle Aufgaben des Tages erledigt sind (nicht bei „weniger Bewegung“)
function celebrate() {
  toast('Alles für heute erledigt');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 40; i++) { const c = document.createElement('i'); c.style.cssText = `left:${Math.random() * 100}%;--h:${Object.values(BEREICH)[i % 7]};--d:${(Math.random() * .8).toFixed(2)}s;--x:${Math.round(Math.random() * 160 - 80)}px`; box.appendChild(c); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function strip(s) { return String(s || '').replace(/<[^>]+>/g, ''); }

// ---------- Daten: Themen (data/library.js) -> Lehrplan (data/curriculum.js) ----------
// Eine Einheit (unit) ist hier ein Thema; seine "files" sind Fundstellen in den drei PDFs: { quelle, von, bis }.
const LIB = window.STUDY_LIBRARY || { units: [], pdfs: {} };
const UNIT = Object.fromEntries(LIB.units.map(u => [u.id, u]));
const CUR = window.CURRICULUM || { chapters: [] };
const TRACKS = ['Innere Medizin', 'Chirurgie', 'Querschnitt'];
const QUELLE = { amboss: 'Amboss', '444': '444', karten: 'Lernkarten', fua: 'Innere Medizin in Frage und Antwort', kpbuch: 'Lehrbuch KP Medizin',
  anamnese: 'Anamnesebogen', arztbrief: 'Arztbrief-Muster', 'brief-ku': 'Brief und Untersuchung', knie: 'Knieuntersuchung', bogen: 'Aufnahmebogen',
  neuro: 'Neurologische Untersuchung', ekg50: '50 EKG-Fälle', 'ekg-uebung': 'EKG-Übungsheft', 'ekg-buch': 'EKG-Kurs', 'ekg-kurz': 'EKG-Zusammenfassung',
  pharma: 'Last Minute Pharmakologie', 'med-approb': 'Medikamentenprofile', 'med-kurz': 'Medikamente kurz', 'notfall-med': 'Notfallmedikamente',
  'notfall-med2': 'Notfallmedikamente (Übersicht)', roentgen: 'Röntgen-Thorax', labor: 'Laborwerte-Tabelle', 'rechtsmed-qe': 'Rechtsmedizin (QE)',
  radiologie: 'Radiologie und Strahlenschutz', rechtsmed: 'Rechtsmedizin', who: 'WHO-Stufenschema', frakturen: 'Frakturen', 'kp-ablauf': 'KP-Ablauf (BLÄK)' };
const CHAPTERS = [], ITEMS = [], REFS = [], ITEM = {}, UNIT_ITEM = {};
function makeItem(def, ch) {
  const units = def.u.filter(id => UNIT[id]);
  if (!units.length) return null;
  const files = units.flatMap(id => UNIT[id].files.map(f => Object.assign({ unit: id }, f)));
  const it = { id: 'i:' + units[0], t: def.t, units, files, ch: ch.id, chTitle: ch.title, track: ch.track, kind: 'theory', extra: 0 };
  ITEM[it.id] = it; units.forEach(u => { UNIT_ITEM[u] = it.id; });
  return it;
}
for (const c of CUR.chapters) {
  const ch = { id: c.id, track: c.track, title: c.title, items: [] };
  for (const d of c.items) { const it = makeItem(d, ch); if (it) { ch.items.push(it); ITEMS.push(it); } }
  if (ch.items.length) CHAPTERS.push(ch);
}
const CHAPTER = Object.fromEntries(CHAPTERS.map(c => [c.id, c]));
const CONTENT = {};
const fehlt = new Set();   // Freunde-Version: Themen, deren Paket noch nicht geladen ist
const TIPS = window.STUDY_TIPS || [];

// PDFs: auf dem PC liefert der Server sie unter pdf/<datei>; die Tablet-App setzt window.STUDY_PDF_BASE
// Öffentliche Freunde-Version (GitHub Pages): ohne PDFs und ohne PC-Abgleich; Build-Site.ps1 setzt window.KP_PUBLIC
const PUBLIC = !!window.KP_PUBLIC;
const PDF_BASE = (function () { try { return window.STUDY_PDF_BASE || 'pdf/'; } catch (e) { return 'pdf/'; } })();
function pdfUrl(f) { const file = (LIB.pdfs || {})[f.quelle]; return file ? PDF_BASE + encodeURIComponent(file) + '#page=' + f.von : ''; }
// MCQ-Erklärung: Liste = je Option eine Erklärung; Text = eine gemeinsame Erklärung (wird einmal unter den Antworten gezeigt)
// Nur KP-Sicherungen einspielen (Version 1, nur bekannte Themen) – nie die der alten Study-Planner-App (v2, andere IDs)
function isKpBackup(o, known) {
  if (!o || typeof o !== 'object' || !o.settings || typeof o.settings !== 'object') return false;
  if (o.v !== 1 && o.app !== 'kp-planer') return false;
  return Object.keys(o.units || {}).every(k => known.has(k));
}
// Reihenfolge der Antwortoptionen: nur mischen, wenn nichts auf Position oder Buchstaben verweist
// (Erklärungen sagen z. B. „B richtig, A und C falsch“; gemischt passten die Buchstaben nicht mehr)
function optionOrder(q, mix) {
  const idx = q.options.map((_, i) => i), ex = strip(Array.isArray(q.explain) ? q.explain.join(' ') : q.explain);
  const fixed = q.options.some(o => /\b(alle|keine) (der )?(genannten|oben)|beide|[a-e] und [a-e]\b/i.test(strip(o)))
    || /(^|[\s.;:(])[A-E](\s*,\s*[A-E])*(\s+und\s+[A-E])?(\)|\s*:|\s+(richtig|falsch|ist|sind|wäre|spricht|sprechen|kein|nicht|eher|typisch|zu|für|bei|nur|hilft|helfen|wird|werden))/.test(ex);
  return fixed ? idx : mix(idx);
}
function explainFor(q, oi) {
  return Array.isArray(q.explain) ? String(q.explain[oi] || '') : '';
}
function explainAll(q) {
  return Array.isArray(q.explain) ? q.explain.filter(Boolean).join(' ') : typeof q.explain === 'string' ? q.explain : '';
}
function fundLabel(f) { return (QUELLE[f.quelle] || f.quelle) + ' S. ' + f.von + (f.bis && f.bis !== f.von ? '–' + f.bis : ''); }
function fundstellenHtml(it) {
  return it && it.files.length ? it.files.map(f => { const u = pdfUrl(f);
    return u ? `<a class="btn small" href="${esc(u)}" target="_blank" title="PDF an dieser Stelle öffnen">${icon('file', 14)}${esc(fundLabel(f))}</a>`
      : `<span class="tag" title="Fundstelle im Lernmaterial (PDF hier nicht verfügbar)">${esc(fundLabel(f))}</span>`; }).join(' ') : '';
}

// ---------- Zustand ----------
const KEY = 'kp_planer_v1';
const DEFAULTS = {
  v: 1,
  settings: {
    examDate: '', startDate: today(),
    weekday: [120, 120, 120, 120, 120, 180, 180],
    unitMin: { theory: 50 },
    reviewMin: 12, mcqPerDay: 15, newCardsPerDay: 30, newPruefPerDay: 10, simMin: 15, order: 'alternate',
    disabledSubjects: [], anki: true, theme: 'auto', zoom: 1, readFont: 'serif', readWidth: 44, readMode: 'bite'
  },
  units: {}, cards: {}, mcq: {}, days: {}, notes: {}, skip: {}, read: {}, reports: {}, faelle: {}
};
const MAPS = ['units', 'cards', 'mcq', 'days', 'notes', 'skip', 'read', 'reports', 'faelle'];
let S;
function normalise() {
  S.settings = Object.assign({}, DEFAULTS.settings, S.settings || {});
  S.settings.unitMin = Object.assign({}, DEFAULTS.settings.unitMin, S.settings.unitMin || {});
  for (const k of MAPS) S[k] = S[k] && typeof S[k] === 'object' ? S[k] : {};
  if (!['alternate'].concat(TRACKS).includes(S.settings.order)) S.settings.order = 'alternate';
  S.settings.disabledSubjects = (S.settings.disabledSubjects || []).filter(x => TRACKS.includes(x));
  for (const rec of Object.values(S.days)) if (rec && rec.plan) rec.plan.tasks = (rec.plan.tasks || []).filter(t => !t.id || ITEM[t.id]);
  S.v = 1;
}

// ---------- Abgleich PC <-> Tablet (der Server auf dem PC ist die Zentrale) ----------
const PORT = 47850, USB_PORT = 47851;
const APP_URL = 'http://127.0.0.1:47850/index.html';
const LOCAL_SERVER = location.host === '127.0.0.1:' + PORT || location.host === 'localhost:' + PORT;
const BG = !!window.STUDY_BG || /[?&]bg=1/.test(location.search);
// Die Tablet-App setzt window.STUDY_SYNC = 'http://<PC-IP>:47850/<schlüssel>'; ein Feld in den Einstellungen
// (localStorage kp_sync_url) überschreibt die Adresse.
const SYNC_BASE = (function () {
  try {
    const u = localStorage.getItem('kp_sync_url');
    if (u) { const k = /^https?:\/\/[^\/]+(\/.+)$/.exec(String(window.STUDY_SYNC || '')), b = String(u).replace(/\/+$/, '');
      return /^https?:\/\/[^\/]+$/.test(b) && k ? b + k[1].replace(/\/+$/, '') : b; }
  } catch (e) {}
  try { if (window.STUDY_SYNC) return String(window.STUDY_SYNC).replace(/\/+$/, ''); } catch (e) {}
  if (LOCAL_SERVER) return location.origin;
  return '';
})();
// USB-Kabel: der PC leitet diesen Port vom Tablet weiter (Schlüssel nötig); wird vor WLAN versucht
const USB_BASE = (function () { const k = /^https?:\/\/[^\/]+(\/.+)$/.exec(SYNC_BASE); return window.STUDY_SYNC && k ? 'http://127.0.0.1:' + USB_PORT + k[1] : ''; })();
async function exchange(body, ms) {
  let err;
  for (const base of [USB_BASE, SYNC_BASE].filter(Boolean)) {
    let c, t;
    try {
      c = new AbortController(); t = setTimeout(() => c.abort(), ms);
      const r = await fetch(base + '/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: c.signal });
      if (!r.ok) throw new Error('sync ' + r.status);
      const j = await r.json(); syncFrom = base; return j;
    } catch (e) { err = e; } finally { clearTimeout(t); }
  }
  throw err;
}
let syncFrom = '';
function syncOk() { syncOkAt = Date.now(); syncWhy = ''; try { localStorage.setItem('kp_sync_ok', syncOkAt); } catch (e) {} setSyncStat('ok'); syncBanner(); }
// vom Hintergrund-Job der Tablet-App aufgerufen (App geschlossen oder im Hintergrund)
window.studySyncAll = async function () {
  let a = false;
  try { if (BG) { const m = await exchange(localStorage.getItem(KEY) || '{}', 6000); S = m; normalise(); localStorage.setItem(KEY, JSON.stringify(S)); a = true; syncOk(); } else await syncNow(); } catch (e) {}
  try { await fetchPacks(); } catch (e) {}
  if (window.StudyBg) StudyBg.done(!!a);
};
// gleiche Regeln wie merge_progress in server/kp_server.py (durch Tests abgesichert)
function mergeUnit(nv, ov) {
  const days = {};
  for (const src of [nv, ov]) {
    const own = {};
    for (const [d, r] of src.hist || []) (own[d] = own[d] || []).push(r);
    for (const d of Object.keys(own)) if (own[d].length > (days[d] || []).length) days[d] = own[d];
  }
  const h = [];
  for (const d of Object.keys(days).sort()) for (let r of days[d]) {
    if (r === 'study' && h.length) { if (d === h[h.length - 1][0]) continue; r = 'good'; }
    h.push([d, r]);
  }
  for (const src of [nv, ov]) if (JSON.stringify(h) === JSON.stringify(src.hist || [])) return src;
  if (!h.length) return nv;
  let step = 0, next = null;
  for (const [d, r] of h) {
    let ivl = 0;
    if (r === 'study' || r === 'again') step = 0;
    else if (r === 'good') step = Math.min(step + 1, STEPS.length - 1);
    else if (r === 'easy') step = Math.min(step + 2, STEPS.length - 1);
    else if (r === 'hard') ivl = Math.max(1, Math.floor(STEPS[step] * 0.6 + 0.5));
    next = addDays(d, ivl || STEPS[step]);
  }
  return Object.assign({}, nv, { st: 'done', studied: h[0][0], step, next, hist: h });
}
function tidyPlan(rec, date, units, reviewMin) {
  if (!rec.plan) return;
  const done = rec.done = rec.done || {}, out = [], seen = new Set();
  for (let t of rec.plan.tasks || []) {
    const h = (units[t.id] || {}).hist || [];
    if (t.type === 'new' && h.length && h[0][0] < date) {
      const ticked = done[t.k] || h.slice(1).some(x => x[0] === date); delete done[t.k];
      if (!ticked) continue;
      t = Object.assign({}, t, { k: 'rev:' + t.id, type: 'rev', min: reviewMin, late: 0, carried: false }); done[t.k] = 1;
    } else if (t.type === 'new' && h.length && h[0][0] === date) done[t.k] = 1;
    else if (t.type === 'rev' && h.some(x => x[0] === date && x[1] !== 'study')) done[t.k] = 1;
    if (!seen.has(t.k)) { seen.add(t.k); out.push(t); }
  }
  rec.plan.tasks = out;
}
function mergeProgress(a, b) {
  const obj = x => x && typeof x === 'object' && !Array.isArray(x), ts = x => +x._ts || 0;
  if (!obj(a)) return obj(b) ? b : {};
  if (!obj(b)) return a;
  const cp = x => JSON.parse(JSON.stringify(x)), bn = ts(b) >= ts(a), r = cp(bn ? b : a), old = cp(bn ? a : b);
  if (!obj(r.settings)) r.settings = old.settings || {};
  const gt = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] > y[i]; return true; };
  const card = (x, y) => { const key = c => [c.last || '', c.lapses || 0, c.reps || 0], w = Object.assign({}, gt(key(x), key(y)) ? x : y), f = [x, y].map(c => c.firstSeen).filter(Boolean).sort(); if (f.length) w.firstSeen = f[0]; return w; };
  const mcq = (x, y) => gt([x.last || '', x.n || 0], [y.last || '', y.n || 0]) ? x : y;
  for (const k of ['units', 'cards', 'mcq', 'notes', 'skip', 'read', 'reports', 'faelle']) {
    const rm = obj(r[k]) ? r[k] : {}, om = obj(old[k]) ? old[k] : {};
    for (const key of Object.keys(om)) {
      const ov = om[key], nv = rm[key], both = obj(nv) && obj(ov);
      if (!(key in rm)) rm[key] = ov;
      else if (k === 'cards' && both) rm[key] = card(nv, ov);
      else if (k === 'units' && both) rm[key] = mergeUnit(nv, ov);
      else if (k === 'mcq' && both) rm[key] = mcq(nv, ov);
      else if (k === 'notes' || k === 'faelle') rm[key] = String(nv).length >= String(ov).length ? nv : ov;
      else if (k === 'reports' && both) rm[key] = Object.assign({}, nv, { done: !!(nv.done || ov.done) });
      else if (k === 'read' && both) rm[key] = Object.assign({}, ov, nv);
      else if (k === 'skip' || k === 'read') rm[key] = nv || ov;
    }
    r[k] = rm;
  }
  const rd = obj(r.days) ? r.days : {}, od = obj(old.days) ? old.days : {}, rmin = r.settings.reviewMin || 12;
  for (const date of Object.keys(od)) {
    const o = od[date], n = rd[date];
    if (!obj(n)) { rd[date] = o; continue; }
    if (!obj(o)) continue;
    const nd = obj(n.done) ? n.done : {};
    for (const k of Object.keys(o.done || {})) if (o.done[k] && !(k in nd)) nd[k] = o.done[k];
    n.done = nd;
    if (!n.plan) n.plan = o.plan === undefined ? null : o.plan;
    else if (o.plan) { const have = new Set(n.plan.tasks.map(t => t.k)); n.plan.tasks = n.plan.tasks.concat(o.plan.tasks.filter(t => !have.has(t.k) && nd[t.k])); }
    if (!('cap' in n) && 'cap' in o) n.cap = o.cap;
  }
  for (const date of Object.keys(rd).sort().slice(-2)) if (obj(rd[date])) tidyPlan(rd[date], date, r.units, rmin);
  r.days = rd; r._ts = Math.max(ts(a), ts(b));
  return r;
}
let syncStat = 'idle', syncPushT = 0, syncBusy = false, discovering = false, lastDiscover = 0;
function setSyncStat(s) {
  syncStat = s;
  const el = document.getElementById('syncDot');
  if (el) {
    el.style.background = ({ ok: '#3aae57', syncing: '#e0a62e', offline: '#c05b5b', idle: '#bbb' })[s] || '#bbb';
    el.title = 'Abgleich mit dem PC: ' + (({ ok: 'aktuell', syncing: 'gleicht ab …', offline: 'PC nicht erreichbar', idle: 'aus' })[s] || s);
  }
}
function scheduleSync() { if (!SYNC_BASE) return; clearTimeout(syncPushT); syncPushT = setTimeout(syncNow, 1200); }
async function syncNow() {
  if (!SYNC_BASE || syncBusy) return;
  syncBusy = true; setSyncStat('syncing');
  try {
    const sent = localStorage.getItem(KEY) || '{}', m = await exchange(sent, 12000);
    if (localStorage.getItem(KEY) !== null && localStorage.getItem(KEY) !== sent) scheduleSync();   // inzwischen wurde etwas abgehakt: erst senden
    else applyMerged(m);
    syncOk();
  } catch (e) {
    setSyncStat('offline'); syncReason();
    if (window.STUDY_SYNC && Date.now() - lastDiscover > 90000) { lastDiscover = Date.now(); discoverPC(); }
  }
  finally { syncBusy = false; syncBanner(); }
}
let syncOkAt = 0, syncWhy = '';
try { syncOkAt = +localStorage.getItem('kp_sync_ok') || 0; } catch (e) {}
async function syncReason() {
  syncWhy = '';
  if (!/^https?:/.test(SYNC_BASE)) return;
  try { const c = new AbortController(); setTimeout(() => c.abort(), 2500); const r = await fetch(SYNC_BASE.replace(/^(https?:\/\/[^\/]+).*/, '$1') + '/hello', { signal: c.signal }); if (r.ok) syncWhy = 'refused'; } catch (e) {}
  syncBanner();
}
function syncBannerHtml() {
  if (!SYNC_BASE || LOCAL_SERVER || syncStat !== 'offline') return '';
  const when = syncOkAt ? new Date(syncOkAt).toLocaleString('de-DE', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'noch nie';
  return syncWhy === 'refused'
    ? `<div class="banner warn"><b>Der PC hat den Abgleich abgelehnt</b> (zuletzt abgeglichen: ${when}). Verbinde das Tablet per USB mit dem PC und führe „Tablet-App aktualisieren.cmd“ aus. Deine Arbeit hier ist gespeichert und wird zusammengeführt.</div>`
    : `<div class="banner ${Date.now() - syncOkAt > 12 * 3600e3 ? 'warn' : 'info'}">Keine Verbindung zum PC. Zuletzt abgeglichen: <b>${when}</b>. Was danach am PC erledigt wurde, ist hier noch nicht zu sehen. Deine Arbeit ist gespeichert und wird automatisch zusammengeführt, sobald eine Verbindung besteht.</div>`;
}
function syncBanner() { const el = document.getElementById('syncBanner'); if (el) el.innerHTML = syncBannerHtml(); }
// Wenn sich die Adresse des PCs geändert hat (neue IP vom Router), das WLAN-Subnetz absuchen.
async function discoverPC() {
  if (discovering) return;
  const base = SYNC_BASE || (function () { try { return window.STUDY_SYNC || ''; } catch (e) { return ''; } })();
  const m = String(base).match(/^(https?:\/\/)(\d+\.\d+\.\d+)\.(\d+):(\d+)(\/.*)?$/);
  if (!m) return;
  discovering = true; setSyncStat('syncing');
  const proto = m[1], sub = m[2], port = m[4], key = m[5] || '';
  const test = i => new Promise(res => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 700);
    fetch(`${proto}${sub}.${i}:${port}/hello`, { signal: c.signal })
      .then(r => r.ok ? r.json() : null)
      .then(j => { clearTimeout(t); res(j && j.app === 'kp-planer' ? `${proto}${sub}.${i}:${port}${key}` : null); })
      .catch(() => { clearTimeout(t); res(null); });
  });
  try {
    for (let start = 1; start <= 254 && discovering; start += 32) {
      const batch = [];
      for (let i = start; i < start + 32 && i <= 254; i++) batch.push(test(i));
      const found = (await Promise.all(batch)).find(Boolean);
      if (found) {
        if (found !== SYNC_BASE) { try { localStorage.setItem('kp_sync_url', found); } catch (e) {} location.reload(); }
        return;
      }
    }
  } finally { discovering = false; }
}
function applyMerged(m) {
  if (!m || typeof m !== 'object') return;
  if (JSON.stringify(m) === localStorage.getItem(KEY) && JSON.stringify(S) === localStorage.getItem(KEY)) return;
  const ae = document.activeElement;                               // ein Feld, in dem gerade geschrieben wird, nicht überschreiben
  const editing = ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && (ae.type === 'text' || ae.type === 'number')));
  const t = today(), open = s => ((s && s.days && s.days[t] && s.days[t].plan || {}).tasks || []).filter(x => !(s.days[t].done || {})[x.k]).map(x => x.k);
  const before = open(S), had = !!(S.days[t] && S.days[t].plan);
  S = m; normalise();
  const now = new Set(open(S)), dt = S.days[t] && S.days[t].done || {};
  if (had && before.some(k => k.startsWith('new:') && !now.has(k) && !dt[k])) { todayPlan(true); scheduleSync(); }
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (!editing && typeof render === 'function' && typeof view !== 'undefined' && !simRunning()) render();
}
async function initialSync() {
  if (!SYNC_BASE) return;
  const blank = s => !s || (!Object.keys(s.days || {}).length && !Object.keys(s.cards || {}).length && !Object.keys(s.mcq || {}).length);
  try {
    if (blank(S)) {                                                // neues Gerät: Fortschritt des PCs übernehmen
      const r = await fetch(SYNC_BASE + '/progress');
      if (r.ok) { const srv = await r.json(); if (!blank(srv)) { S = srv; normalise(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (typeof render === 'function') render(); } }
    }
  } catch (e) {}
  syncNow();
  setInterval(syncNow, 15000);
  window.addEventListener('focus', syncNow);
  window.addEventListener('online', syncNow);
}
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { S = null; }
  if (!S) S = JSON.parse(JSON.stringify(DEFAULTS));
  normalise();
}
function save(auto) {
  if (!auto || !S._ts) S._ts = Date.now();                                    // Abgleich: das zuletzt geänderte Gerät gewinnt bei Gleichstand
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Fortschritt konnte nicht gespeichert werden. Bitte in den Einstellungen eine Sicherung exportieren.'); }
  scheduleSync();
}

// ---------- Inhaltspakete, die nach der Installation dazukommen (Tablet: vom PC geladen) ----------
const PACK_STORE = 'kp_packs_v1';   // alter Speicherort (localStorage), wird beim ersten Speichern übernommen
function storedPacks() { try { return JSON.parse(localStorage.getItem(PACK_STORE)) || {}; } catch (e) { return {}; } }
// IndexedDB statt localStorage: Pakete mit Bildern sind zusammen viel größer als die ~5–10 MB von localStorage
function packDb() {
  return new Promise((ok, no) => {
    if (!window.indexedDB) return no(new Error('kein IndexedDB'));
    const r = indexedDB.open('kp_packs', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('packs');
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
}
async function packsGet() {
  try {
    const db = await packDb();
    const v = await new Promise(ok => { const q = db.transaction('packs').objectStore('packs').get('all'); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); });
    return v && Object.keys(v).length ? v : storedPacks();
  } catch (e) { return storedPacks(); }
}
async function packsPut(v) {
  try {
    const db = await packDb();
    await new Promise((ok, no) => { const t = db.transaction('packs', 'readwrite'); t.objectStore('packs').put(v, 'all'); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); });
    localStorage.removeItem(PACK_STORE); return true;
  } catch (e) { try { localStorage.setItem(PACK_STORE, JSON.stringify(v)); return true; } catch (e2) { return false; } }
}
async function fetchPacks() {
  if (!window.STUDY_SYNC || !SYNC_BASE) return 0;
  const base = syncFrom || SYNC_BASE;
  const r = await fetch(base + '/content/manifest', { cache: 'no-store' }); if (!r.ok) return 0;
  const man = await r.json(), have = await packsGet(), bundled = window.CONTENT_SHA || {};
  let changed = 0;
  for (const [file, sha] of Object.entries(man)) {
    if (bundled[file] === sha || (have[file] && have[file].sha === sha)) continue;
    const t = await fetch(base + '/content/' + encodeURIComponent(file), { cache: 'no-store' }); if (!t.ok) continue;
    have[file] = { sha, js: await t.text() }; changed++;
  }
  // nur melden (und neu laden), wenn wirklich gespeichert – sonst liefe das Neuladen im Kreis
  return changed && await packsPut(have) ? changed : 0;
}
async function loadStoredPacks() {
  const have = await packsGet(), bundled = window.CONTENT_SHA || {};
  for (const [file, p] of Object.entries(have)) {
    if (bundled[file] === p.sha) continue;
    try { (0, eval)(p.js); } catch (e) { console.warn('Paket', file, e); }
  }
}

// ---------- Planung: Wiederholung der Themen (wachsende Abstände) ----------
const STEPS = [1, 3, 7, 14, 30, 60, 120];
function markStudied(id, date) {
  const d = date || today(), was = S.units[id];
  if (was && was.hist && was.hist.length && was.studied < d) { if (!was.hist.some(h => h[0] === d)) reviewUnit(id, 'good'); return; }
  S.units[id] = { st: 'done', studied: d, step: 0, next: addDays(d, STEPS[0]), hist: [[d, 'study']] };
  delete S.skip[id];
}
function reviewUnit(id, rating) {
  const u = S.units[id]; if (!u) return;
  const d = today();
  if (rating === 'again') u.step = 0;
  else if (rating === 'good') u.step = Math.min(u.step + 1, STEPS.length - 1);
  else if (rating === 'easy') u.step = Math.min(u.step + 2, STEPS.length - 1);
  let ivl = STEPS[u.step];
  if (rating === 'hard') ivl = Math.max(1, Math.round(STEPS[u.step] * 0.6));
  u.next = addDays(d, ivl); u.hist.push([d, rating]);
}

// ---------- Inhalte: Karteikarten, Prüferfragen, Fälle, MCQs ----------
const canon = uid => (CONTENT[uid] ? CONTENT[uid].units[0] : uid);
const uniqCanon = uids => [...new Set(uids.filter(id => CONTENT[id]).map(canon))];
const itemUnits = ids => ids.flatMap(iid => ITEM[iid] ? ITEM[iid].units : []);
const itemPacks = it => uniqCanon(it.units).map(k => CONTENT[k]);
// Karten-IDs: Karteikarte  <thema>:f<i>   Prüferfrage  <thema>:p<i>   Übungsfall  <thema>:fall
function cardIds(uid) { const k = canon(uid), c = CONTENT[k]; return c && c.flashcards ? c.flashcards.map((_, i) => k + ':f' + i) : []; }
// Anki-Karten (privat, aus Ankizin/Ankiphil, nur KP-Themen; nie in der Freunde-Version):  <thema>:a<notiz>_<lücke>
const ANKI = {};
function ankiIds(uid) { const k = canon(uid), a = ANKI[k]; return a && !PUBLIC && S.settings.anki !== false ? a.filter(c => !c.d).map(c => k + ':a' + c.id) : []; }
// weggelassene Anki-Karten (Feld d, tools/anki_doppelt.js) stehen bei der Karte, die stattdessen läuft
const ankiMehr = cid => PUBLIC || S.settings.anki === false ? [] : Object.values(ANKI).flatMap(a => a.filter(c => c.d === cid)).map(c => c.a);
function pruefIds(uid) { const k = canon(uid), c = CONTENT[k]; return c && c.pruefung ? c.pruefung.map((_, i) => k + ':p' + i) : []; }
function cardData(cid) {
  const am = /^(.*):a(\d+_\d+)$/.exec(cid);
  if (am) {
    const x = (ANKI[am[1]] || []).find(c => c.id === am[2]);
    return x ? { uid: am[1], q: x.q, a: x.a, ref: 'Anki · ' + (x.src === 'Ankiphil' ? 'AMBOSS feat. Ankiphil' : 'Ankizin'), anki: true, y: x.y } : null;
  }
  const m = /^(.*):(f|p)(\d+)$/.exec(cid); if (!m) return null;
  const c = CONTENT[m[1]]; if (!c) return null;
  const x = (m[2] === 'f' ? c.flashcards : c.pruefung || [])[+m[3]];
  return x ? { uid: m[1], q: x.q, a: x.a, ref: x.ref } : null;
}
// Wiederholung wie in Anki: FSRS-6 mit Standardgewichten, Ziel 90 % Behalten. s = Stabilität (Tage), d = Schwierigkeit 1–10
const FW = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const FF = Math.pow(0.9, -1 / FW[20]) - 1, MAX_IVL = 365;
function fsrs(c, q) {
  const cl = x => Math.min(10, Math.max(1, x)), d0 = g => FW[4] - Math.exp(FW[5] * (g - 1)) + 1;
  let s = c.s, d = c.d;
  if (!s && c.last) {   // Stand aus dem alten Verfahren (SM-2) übernehmen
    s = Math.max(FW[0], c.ivl || 0);
    d = cl(11 - ((c.ease || 2.5) - 1) / (Math.exp(FW[8]) * Math.pow(s, -FW[9]) * (Math.exp(FW[10] * 0.1) - 1)));
  }
  if (!s) { s = FW[q - 1]; d = cl(d0(q)); }
  else {
    const t = Math.max(0, diffDays(c.last, today()));
    if (!t) { const f = Math.exp(FW[17] * (q - 3 + FW[18])) * Math.pow(s, -FW[19]); s *= q >= 3 ? Math.max(1, f) : f; }
    else {
      const R = Math.pow(1 + FF * t / s, -FW[20]);
      s = q === 1 ? Math.min(s, FW[11] * Math.pow(d, -FW[12]) * (Math.pow(s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - R)))
        : s * (1 + Math.exp(FW[8]) * (11 - d) * Math.pow(s, -FW[9]) * (Math.exp(FW[10] * (1 - R)) - 1) * (q === 2 ? FW[15] : q === 4 ? FW[16] : 1));
    }
    d = cl(FW[7] * d0(4) + (1 - FW[7]) * (d - FW[6] * (q - 3) * (10 - d) / 9));
  }
  return { s: +Math.max(0.01, s).toFixed(3), d: +d.toFixed(3), ivl: q === 1 ? 0 : Math.min(MAX_IVL, Math.max(1, Math.round(s))) };
}
// Streuung wie in Anki, damit gemeinsam gelernte Karten nicht am selben Tag wiederkommen; aus seed fest, damit der Knopf stimmt
function fuzz(x, min, seed) {
  let d = 0, h = 2166136261;
  if (x >= 2.5) d = 1 + 0.15 * (Math.min(x, 7) - 2.5) + 0.1 * Math.max(0, Math.min(x, 20) - 7) + 0.05 * Math.max(0, x - 20);
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h = (h ^ h >>> 16) >>> 0;
  const cl = v => Math.min(MAX_IVL, Math.max(min, 1, Math.round(v))), lo = cl(x - d), hi = cl(x + d);
  return lo + Math.floor((h / 4294967296) * (1 + hi - lo));
}
// Abstand in Tagen; steigt die Stabilität, dann mindestens einen Tag länger als zuletzt
const ankiIvl = (x, prev, min, seed) => fuzz(x, Math.max(min, prev && Math.round(x) > prev ? prev + 1 : Math.min(prev, Math.round(x))), seed);
// die vier Knöpfe wie in Anki: Lernschritte 1 und 10 Minuten, nach „Nochmal“ bei gelernten Karten 10 Minuten (step 2)
function nextStates(c, cid) {
  const learn = !c.last || c.step != null, re = c.step === 2, seed = noteOf(cid) + (c.last || '') + (c.reps || 0), prev = learn ? 0 : c.ivl || 0;
  const iv = (q, min) => ({ ivl: ankiIvl(fsrs(c, q).s, prev, min, seed) });
  const again = { min: learn && !re ? 1 : 10, step: learn && !re ? 0 : 2 };
  const hard = !learn ? iv(2, 1) : { min: re ? 15 : c.step === 1 ? 10 : 5.5, step: c.step || 0 };
  const g = iv(3, hard.ivl ? hard.ivl + 1 : 1), good = learn && !re && c.step !== 1 ? { min: 10, step: 1 } : g;
  return { 1: again, 2: hard, 3: good, 4: iv(4, g.ivl + 1) };
}
// Lücken derselben Anki-Notiz: gleiche Streuung, damit sie am selben Tag kommen statt an mehreren Tagen hintereinander
const noteOf = cid => cid.replace(/(:a\d+)_\d+$/, '$1');
const ivlText = n => n.min ? `&lt; ${Math.ceil(n.min)} Min.` : n.ivl < 30 ? n.ivl + ' T.' : (n.ivl < 365 ? (n.ivl / 30.4).toFixed(1) + ' Mon.' : (n.ivl / 365).toFixed(1) + ' J.').replace('.', ',');
// steps: mit Lernschritten (Kartenrunde); Simulation und Fall zeigen die Karte nicht noch einmal, dort gilt gleich der Tagesabstand
function gradeCard(cid, q, steps) {
  const c = S.cards[cid] || { ease: 2.5, ivl: 0, reps: 0, lapses: 0 }, f = fsrs(c, q);
  let n = nextStates(c, cid)[q];
  if (n.min && q > 1 && !steps) n = { ivl: f.ivl };
  if (q === 1 && c.last && c.step == null) c.lapses++;
  c.s = f.s; c.d = f.d; c.ivl = n.ivl || 0; c.reps++;
  if (n.min) c.step = n.step; else delete c.step;
  c.due = addDays(today(), c.ivl); c.last = today();
  if (!S.cards[cid]) c.firstSeen = today();
  S.cards[cid] = c;
  return n;
}
// MCQs: richtig = „Gut“, falsch = morgen wieder. Ältere Antworten ohne Termin: je richtiger Antwort 3 Tage Abstand
const mcqIvl = r => r.lastOk ? Math.min(30, 3 * r.ok) : 0;
const mcqDue = r => r.due || addDays(r.last, mcqIvl(r));
function gradeMcq(id, ok) {
  const r = S.mcq[id] || { n: 0, ok: 0 }, prev = r.last ? diffDays(r.last, mcqDue(r)) : 0;
  const f = fsrs(r.last && !r.s ? { s: Math.max(FW[0], mcqIvl(r)), d: 5, last: r.last } : r, ok ? 3 : 1);
  r.n++; if (ok) r.ok++; r.s = f.s; r.d = f.d; r.lastOk = ok;
  r.due = addDays(today(), ok ? ankiIvl(f.s, prev, 1, id + r.n) : 1); r.last = today();
  S.mcq[id] = r;
}
function studiedIds() { return Object.keys(S.units).filter(id => S.units[id].st === 'done' && ITEM[id]); }
// fällige Karten (kind 'karten') oder Prüferfragen (kind 'pruefung') der gelernten Themen
// Gleicher Inhalt in mehreren Karten (f), Prüferfragen (p) oder MCQs (m): je Gruppe läuft nur eine mit, und zwar die zuletzt geübte,
// sonst die erste. Karten löschen geht nicht: der Fortschritt hängt an der Position.
const DOPPELT = `abdomen-untersuchung:f10 akute-pankreatitis:f10|abdomen-untersuchung:f19 akutes-abdomen:f17|abdomen-untersuchung:f2 akutes-abdomen:f5 ileus:f2
abdomen-untersuchung:f3 galle:f2|abdomen-untersuchung:f4 galle:f3 ikterus:f3 pankreaskarzinom:f3|abdomen-untersuchung:f5 appendizitis:f0
abdomen-untersuchung:f6 appendizitis:f1|achalasie:f1 dysphagie:f1|achalasie:f2 dysphagie:f2|achalasie:f3 dysphagie:f3|acs:f14 bradykardie:f13|acs:f15 ekg:f21
acs:f17 thoraxschmerz:f13|acs:f2 thoraxschmerz:f12|acs:f20 dyslipidaemie:f0 kardio-medikamente:f2 khk:f5 lipidsenker:f0|acs:f21 thrombozytenhemmer:f19
acs:f4 ekg:f6|acs:f5 thrombozytenhemmer:f16|acs:f6 thrombozytenhemmer:f2|acs:f7 thrombozytenhemmer:f5|acs:m4 thoraxschmerz:m0|acs:p2 kardio-medikamente:p0
akute-leukaemie:f17 thrombozytopenie:f11|akute-leukaemie:f9 zytostatika:f7|akute-leukaemie:p1 zytostatika:p1|akute-pankreatitis:f1 labor:f5
akutes-abdomen:f10 urolithiasis:f12|akutes-abdomen:f11 milzruptur:f12 milzruptur:f2|akutes-abdomen:f12 mesenterialischaemie:f2|akutes-abdomen:f14 ileus:f18
akutes-abdomen:f16 anaemie:f13 aortenaneurysma:f12 gi-blutung:f7 milzruptur:f10 schock:f12|akutes-abdomen:f8 mesenterialischaemie:f5
akutes-abdomen:m2 mesenterialischaemie:m1|alkohol-delir:p2 demenz:p1|anaemie:f14 b12-mangel:f11|anaemie:m1 transfusion:m4|anaemie:m4 eisenmangel:m2
anaemie:p4 eisenmangel:p2|anaesthesie:f13 periop:f6|anaesthesie:f2 periop:f0|anaesthesie:f23 neuro-diagnostik:f10|anaesthesie:f3 periop:f1
anaesthesie:f4 beatmung:f10 reanimation:f6 roe-thorax:f35|anaesthesie:f7 anaesthetika:f8|anaesthesie:f8 anaesthetika:f9|anaesthesie:p1 anaesthetika:p0
anaesthesie:p2 anaesthetika:p1|anaesthesie:p6 drainagen-katheter:p5
anal:f18 krk:f12 magenkarzinom:f17 oesophaguskarzinom:f15 pankreaskarzinom:f15 pharma-grundlagen:f8 zytostatika:f5|analgetika:f1 intoxikationen:f0
analgetika:f13 pharma-grundlagen:f9|analgetika:f15 anv:f12|analgetika:f6 kardio-medikamente:f9 raas:f10|anamnese:f6 lungenkarzinom:f10
anaphylaxie:f0 anaphylaxie:f1 impfungen:f17 notfallmedikamente:f0 schock:f14 vegetativum:f0|anaphylaxie:m0 notfallmedikamente:m0
anaphylaxie:m1 eisenmangel:m4 schock:m2|anaphylaxie:m5 impfungen:m3|anaphylaxie:p0 vegetativum:p0|antibiotika:f1 mononukleose:f6
antibiotika:f10 neuro-pharmaka:f8|antidiabetika:f0 diabetes:f3|antidiabetika:f1 cni:f9 diabetes:f4
antidiabetika:f17 antidiabetika:f9 herzinsuffizienz:f19 periop:f3|antidiabetika:f20 diabetes:f28|antidiabetika:f4 diabetes:f5|antidiabetika:m3 diabetes:m4
antidiabetika:p0 diabetes:p1|antikoagulation:f1 icb:f6|antikoagulation:f10 lae:f30 vhf:f27|antikoagulation:f13 antikoagulation:f19 gi-blutung:f16 icb:f13
antikoagulation:f2 vhf:f38|antikoagulation:f3 transfusion:f9|antikoagulation:f4 thrombozytopenie:f6|antikoagulation:f5 thrombozytopenie:f8
antikoagulation:f7 vhf:f4|antikoagulation:m2 sdh-edh:m5|antikoagulation:p1 thrombozytopenie:p0|antikoagulation:p3 periop:p2|anv:f14 prostata:f18
anv:f16 lipidsenker:f20 urindiagnostik:f1|anv:f17 hwi:f9|anv:f6 nierenersatz:f0|anv:m2 periop:m4|anv:p2 diuretika:p2 notfallmedikamente:p2
aortenaneurysma:f0 sonographie:f8|aortenaneurysma:f4 impfungen:f12|aortendissektion:f0 thoraxschmerz:f2|aortendissektion:f2 thoraxschmerz:f1
aortendissektion:f4 hypertonie:f7|arbeitsunfall:f1 sozialversicherung:f1|arbeitsunfall:p0 hepatitis:p0|ards:f17 beatmung:f7|ards:f4 beatmung:f0
ards:f5 beatmung:f1|ards:f6 beatmung:f8|ards:p6 beatmung:p2|arthrose:f18 ortho-untersuchung:f12|arthrose:f8 frakturlehre:f9 periop:f10
asthma:f1 copd:f12 lungenfunktion:f4|asthma:f16 dyspnoe:f14|asthma:f2 thrombozytenhemmer:f10|asthma:f33 herz-untersuchung:f8 peri-myokarditis:f4
asthma:f7 glucocorticoide:f6|aufklaerung:p4 kommunikation:p5|aufklaerung:p5 transfusion:p6|bandscheibe:f19 neuro-untersuchung:f20
bandscheibe:f4 neuro-untersuchung:f5|beatmung:m4 pneumothorax:m4|becken:f7 milzruptur:f14 notfallmedikamente:f11 rettung:f6
betablocker:f11 kardio-medikamente:f5 khk:f17|betablocker:f14 copd:f19|betablocker:f4 kardio-medikamente:f13|betablocker:f8 hypertonie:f16 phaeochromozytom:f4
bga-lufu:f1 labor:f8|bga-lufu:f17 copd:f8|bga-lufu:f18 copd:f7 dyspnoe:f16|bga-lufu:f4 copd:f5 dyspnoe:f1|bga-lufu:f5 labor:f6|bga-lufu:m2 copd:m2
bga-lufu:m4 dyspnoe:m5|bildgebung:f1 roe-thorax:f1|bildgebung:f13 roe-thorax:f26 strahlenschutz:f8|bildgebung:f2 sdh-edh:f2
bildgebung:f5 hyperthyreose:f7 thyreostatika:f7|bildgebung:f7 roe-thorax:f36|bildgebung:f8 ileus:f4|bildgebung:p0 roe-thorax:p0|bildgebung:p3 hyperthyreose:p1
borreliose:f14 neuro-untersuchung:f1 pnp-gbs:f8|borreliose:f19 meldepflicht:f9|bradykardie:f10 ekg:f1|bradykardie:f12 tachykardie:f11
bradykardie:f15 schrittmacher:f16|bradykardie:f2 ekg:f7|bradykardie:f5 vhf:f39
bradykardie:f6 kardio-medikamente:f4 notfallmedikamente:f3 schrittmacher:f8 vegetativum:f17|bradykardie:f8 schrittmacher:f3
bradykardie:f9 schrittmacher:f1 vhf:f40|bradykardie:m0 ekg:m1|bradykardie:m1 notfallmedikamente:m5|bradykardie:m3 schrittmacher:m2|bronchitis:f16 influenza:f3
bronchitis:f6 copd:f1|calciumantagonisten:f11 kardio-medikamente:f12 oedeme:f10|calciumantagonisten:f16 lipidsenker:f14|calciumantagonisten:f3 sab:f5
calciumantagonisten:f5 khk:f7|calciumantagonisten:m2 oedeme:m1|cdi:f17 meldepflicht:f17|cdi:f19 colitis:f9|cdi:f4 nosokomial:f7|cni:f4 raas:f4
cni:f6 hyperparathyreoidismus:f12|cni:f8 nierenersatz:f8|cni:m4 ekg:m3 kompartment:m4|copd:m3 lungenfunktion:m3|copd:p3 lungenfunktion:p2|covid:f16 pmr:f16
covid:f7 impfungen:f19|crohn:f12 kurzdarm:f9|crohn:f20 gicht:f7 zytostatika:f6|crohn:f6 ra:f7 sarkoidose:f16|crohn:f7 reizdarm:f2|crohn:f8 kurzdarm:f3
crohn:p4 ra:p5|cushing:f2 glucocorticoide:f0|cushing:p4 phaeochromozytom:p4|darmchirurgie:f2 krk:f2|darmchirurgie:p4 divertikulitis:p2|demenz:f5 vigilanz:f9
diabetes:f11 pnp-gbs:f1|diuretika:f10 elektrolyte:f4 notfallmedikamente:f5|diuretika:f12 leberzirrhose:f4 oedeme:f15|diuretika:f15 herzinsuffizienz:f15
diuretika:f16 leberzirrhose:f15 oedeme:f16|diuretika:p1 elektrolyte:p0|divertikulitis:f13 divertikulitis:f2 divertikulitis:f8
drainagen-katheter:f15 infusionen:f14|drainagen-katheter:f16 infusionen:f8 roe-thorax:f7|dyslipidaemie:m0 lipidsenker:m0|dyslipidaemie:p0 lipidsenker:p0
dysphagie:f14 gerd:f19|dysphagie:p0 oesophaguskarzinom:p0|dyspnoe:f12 lunge-untersuchung:f12 pneumothorax:f12|dyspnoe:f3 lunge-untersuchung:f6
dyspnoe:f5 herz-untersuchung:f17 peri-myokarditis:f3 thoraxschmerz:f5 thoraxtrauma:f5|dyspnoe:f6 pleuraerguss:f2 roe-thorax:f3|dyspnoe:f7 lae:f2
ekg:f15 schrittmacher:f9|ekg:f9 peri-myokarditis:f1 thoraxschmerz:f3|ekg:m4 peri-myokarditis:m1|elektrolyte:f10 hyperparathyreoidismus:f16
elektrolyte:f11 hyperparathyreoidismus:f7|elektrolyte:m4 labor:m2|epilepsie:f1 neuro-pharmaka:f7|epilepsie:f16 neuro-pharmaka:f10|epilepsie:f4 neuro-pharmaka:f4
epilepsie:f6 synkope:f7|epilepsie:p0 neuro-pharmaka:p0|epilepsie:p2 synkope:p1|epilepsie:p3 neuro-pharmaka:p1|erysipel:f13 weichteilinfektion:f5
erysipel:f15 weichteilinfektion:f12|erysipel:f17 oedeme:f14 wunde:f15|erysipel:f6 weichteilinfektion:f3|fallvorstellung:p5 pneumonie:p7
femur-schaft:m2 frakturlehre:m5|frakturlehre:f11 sprunggelenk:f16|frakturlehre:f16 unterschenkel:f13|frakturlehre:f3 unterschenkel:f1
frakturlehre:f5 unterarm:f11|frakturlehre:f8 instrumente:f16 wunde:f0|frakturlehre:m0 unterarm:m2|frakturlehre:m6 radius:m1|frakturlehre:p0 unterschenkel:p0
frakturlehre:p2 kompartment:p0 unterschenkel:p1|frakturlehre:p5 humerus:p4|galle:f0 ikterus:f4|galle:f17 ikterus:f15|galle:f8 sonographie:f14
gastritis:f12 ulkus:f12|gastritis:f5 ppi:f17|gastritis:f6 ppi:f5 ulkus:f4|gastritis:f7 ulkus:f5|gastritis:p0 ulkus:p1|gastritis:p3 gerd:p3
gelenkinfektion:f10 knie:f14 ortho-untersuchung:f16|gelenkinfektion:p0 ortho-untersuchung:p4|gerd:f13 ppi:f1|gerd:f17 ppi:f2 thrombozytenhemmer:f4
gi-blutung:f11 milzruptur:f11 schock:f2|gi-blutung:f2 ulkus:f2 ulkus:f3|gi-blutung:f6 leberzirrhose:f5|glucocorticoide:f12 nnr-insuffizienz:f12
glucocorticoide:f13 nnr-insuffizienz:f18|glucocorticoide:f3 nnr-insuffizienz:f7|glucocorticoide:p1 nnr-insuffizienz:p1|glucocorticoide:p3 nnr-insuffizienz:p5
glykoside-amiodaron:f10 tachykardie:f7|glykoside-amiodaron:f11 vhf:f8|glykoside-amiodaron:f13 glykoside-amiodaron:f8 vhf:f28|glykoside-amiodaron:f16 vhf:f21
glykoside-amiodaron:f4 vhf:f22|glykoside-amiodaron:f5 notfallmedikamente:f2 reanimation:f4 tachykardie:f9|haemorrhoiden:f11 haemorrhoiden:f3 reizdarm:f7
haemorrhoiden:f2 reizdarm:f8|haemorrhoiden:m2 krk:m2|hcc:f1 leberzirrhose:f8|hcc:p4 krk:p4 lungenkarzinom:p5 magenkarzinom:p3 oesophaguskarzinom:p5
hepatitis:m2 labor:m5|herz-untersuchung:f13 lunge-untersuchung:f9|herz-untersuchung:f15 oedeme:f12|herz-untersuchung:f18 peri-myokarditis:f13
herz-untersuchung:f19 pavk:f2|herz-untersuchung:f3 klappen:f2|herz-untersuchung:f4 klappen:f4|herz-untersuchung:f9 pavk:f1
herz-untersuchung:m3 schrittmacher:m4 thoraxschmerz:m3|herz-untersuchung:m5 pavk:m0|herzinsuffizienz:f1 kardio-medikamente:f1
herzinsuffizienz:f2 kardio-medikamente:f16 raas:f3|herzinsuffizienz:f7 schrittmacher:f4|herzinsuffizienz:f8 kardiomyopathie:f15 tachykardie:f31
herzinsuffizienz:m0 kardio-medikamente:m0|herzinsuffizienz:m3 raas:m5|hiv:f10 meldepflicht:f4|humerus:f13 nervenlaesion:f9|humerus:f2 nervenlaesion:f0
humerus:p1 nervenlaesion:p1|hwi:f10 urolithiasis:f2|hwi:f4 urindiagnostik:f2|hwi:m1 sepsis:m4|hyperparathyreoidismus:p2 sd-karzinom:p2
hyperthyreose:f11 struma:f8|hyperthyreose:f12 nuklearmedizin:f5|hyperthyreose:f14 thyreostatika:f10|hyperthyreose:f4 thyreostatika:f1
hyperthyreose:f6 thyreostatika:f3|hyperthyreose:p2 thyreostatika:p1|hypertonie:f17 schlaganfall:f2|icb:f5 sdh-edh:f17|ikterus:p0 pankreaskarzinom:p0
impfungen:f3 varizellen:f8|impfungen:p3 pneumonie:p5|influenza:f8 varizellen:f2|infusionen:f12 notfallmedikamente:f7|infusionen:f15 lae:f26
infusionen:f3 sepsis:f14|infusionen:f4 sepsis:f11|instrumente:f19 nosokomial:f10|instrumente:f7 wunde:f9|intoxikationen:f1 vegetativum:f8
intoxikationen:f16 vegetativum:f12|intoxikationen:f17 psychopharmaka:f8|intoxikationen:f19 notfallmedikamente:f6
intoxikationen:f2 kardio-medikamente:f8 vegetativum:f7|intoxikationen:f4 verbrennung:f7|intoxikationen:f7 verbrennung:f8|kardio-medikamente:f10 raas:f0
kardio-medikamente:f3 notfallmedikamente:f8 schock:f5 sepsis:f6|kardio-medikamente:f6 khk:f10|kardio-medikamente:m2 raas:m1|kardio-medikamente:p3 vegetativum:p5
karpaltunnel:m0 neuro-diagnostik:m4|klappen:f9 rheumatisches-fieber:f5|kollagenosen:f9 lae:f10 sinusvenenthrombose:f6
kollagenosen:m4 lae:m5 sinusvenenthrombose:m3|kommunikation:f16 organspende-haftung:f16|kompartment:f6 unterschenkel:f12|kompartment:m3 pavk:m4
kopfschmerz:p0 sab:p0|labor:f15 thrombozytopenie:f1|labor:f4 urindiagnostik:f8|labor:p3 sepsis:p4|labor:p6 thrombozytopenie:p3
lae:f19 sinusvenenthrombose:f11 tvt:f16|lae:f3 thoraxschmerz:f6|lae:f8 tvt:f5|lae:p2 tvt:p1|leberzirrhose:f16 peritonitis:f6|leberzirrhose:f2 peritonitis:f2
lunge-untersuchung:f15 pleuraerguss:f12 roe-thorax:f12|lunge-untersuchung:f2 pleuraerguss:f13|lunge-untersuchung:m2 pleuraerguss:m1
lungenkarzinom:m8 mammakarzinom:m4 nuklearmedizin:m2 prostata:m5|lymphome:f5 zytostatika:f23|magenkarzinom:f20 metabolisches-syndrom:f19
meldepflicht:f14 nosokomial:f8|meldepflicht:f6 tuberkulose:f7|meldepflicht:f7 norovirus:f3|meldepflicht:p2 norovirus:p4|men:f11 sd-karzinom:f10
men:f6 sd-karzinom:f2|meningitis:f4 neuro-diagnostik:f7|meningitis:f9 nnr-insuffizienz:f8|meningitis:p1 neuro-diagnostik:p1|meningitis:p3 neuro-diagnostik:p5
metabolisches-syndrom:f13 patientengruppen:f17|milzruptur:f19 wunde:f18|milzruptur:m1 rettung:m3 sonographie:m2|ms:f4 neuro-diagnostik:f9
myelom:f4 nuklearmedizin:f15|myelom:f9 urindiagnostik:f16 urindiagnostik:f9|nephrotisches-syndrom:f0 oedeme:f4|nervenlaesion:f12 unterarm:f12
nervenlaesion:f8 neuro-diagnostik:f12|neuro-diagnostik:f6 vigilanz:f15|neuro-diagnostik:f8 pnp-gbs:f5|neuro-diagnostik:p3 pnp-gbs:p4
neuro-pharmaka:f1 parkinson:f3|neuro-pharmaka:f2 parkinson:f6|neuro-pharmaka:f3 parkinson:f9|neuro-untersuchung:f19 pnp-gbs:f9
neuro-untersuchung:f9 parkinson:f14|neuro-untersuchung:m1 sht:m0|nierentumoren:m0 urindiagnostik:m1|notfallmedikamente:f1 reanimation:f3 vegetativum:f1
nuklearmedizin:f1 struma:f7|nuklearmedizin:f7 sd-karzinom:f4|oedeme:f18 raas:f9|oedeme:p1 tvt:p0|organspende-haftung:f9 schweigepflicht:f9
parkinson:f5 psychopharmaka:f9|patientenverfuegung:f5 schweigepflicht:f19|pavk:f17 pavk:f6|peri-myokarditis:f2 thoraxschmerz:f4
pharma-grundlagen:f17 psychopharmaka:f11|pleuraerguss:f16 pleuraerguss:f7|pleuraerguss:f17 pleuraerguss:f3 pneumonie:f14
pneumothorax:f19 pneumothorax:f5 sonographie:f6|pneumothorax:f2 thoraxschmerz:f7|ppi:f14 ulkus:f20|ppi:m0 thrombozytenhemmer:m4|prostata:f3 vegetativum:f13
rettung:f3 sht:f9 vigilanz:f1|rettung:f4 sonographie:f5|roe-thorax:p8 strahlenschutz:p0|schlaganfall:f7 thrombozytenhemmer:f12|schock:f17 sepsis:f16
schock:f4 wirbelkoerper:f8|schrittmacher:f5 tachykardie:f19|sd-karzinom:f17 struma:f16|sd-karzinom:f8 struma:f15|sht:f10 vigilanz:f4|sht:f5 vigilanz:f6
sht:f6 vigilanz:f5|sht:m1 vigilanz:m0|synkope:f4 tachykardie:f22|tetanus:f15 tetanus:f16 wunde:f11|tetanus:f8 wunde:f2|tetanus:f9 wunde:f1
thyreostatika:f21 zytostatika:f22|tvt:f19 varikosis:f8|varikosis:f13 varikosis:f5|vhf:m1 vhf:m5|weichteilinfektion:f4 wunde:f17`;
const GRUPPE = {}; DOPPELT.split(/[|\n]/).forEach((g, i) => g.trim().split(' ').forEach(id => { GRUPPE[id.replace(':m', ':q')] = i; }));
function ohneDoppelte(ids, rec) {
  const best = {};
  for (const id of ids) { const g = GRUPPE[id], l = (rec[id] || {}).last || ''; if (g != null && (!best[g] || l > best[g][0])) best[g] = [l, id]; }
  return ids.filter(id => GRUPPE[id] == null || best[GRUPPE[id]][1] === id);
}
// Prüfungsplan: neue Fragen in der Reihenfolge wichtig (Stufe 1, 2, Rest), dann zuletzt gelerntes Thema zuerst
function fragenRang(uid) {
  const pp = S.settings.pruefplan, id = UNIT_ITEM[uid];
  return (pp && pp.stufe[id] || 9) * 1e5 + diffDays((S.units[id] || {}).studied || '2000-01-01', today());
}
// So viele neue Fragen pro Tag braucht es, damit alle Fragen der wichtigen Themen bis zum Termin drankommen (nie unter der Einstellung)
function neuProTag(art) {
  const pp = S.settings.pruefplan, tage = S.settings.examDate ? diffDays(today(), S.settings.examDate) : 0, isP = art === 'pruefung';
  const min = isP ? S.settings.newPruefPerDay : 0;
  if (!pp || tage <= 0) return min;
  const units = itemUnits(activeItems().map(i => i.id).filter(id => pp.stufe[id]));
  const offen = isP ? ohneDoppelte(uniqCanon(units).flatMap(pruefIds), S.cards).filter(id => !S.cards[id]) : allMcqs(units).filter(x => !S.mcq[x.id]);
  return Math.max(min, Math.ceil(offen.length / tage));
}
function dueOf(kind, limitNew) {
  const t = today(), due = [], fresh = [], freshAnki = [], isP = kind === 'pruefung', ids = isP ? pruefIds : cardIds;
  const units = uniqCanon(itemUnits(studiedIds())), eine = new Set(ohneDoppelte(units.flatMap(ids), S.cards));
  for (const uid of units) {
    for (const cid of ids(uid)) { if (!eine.has(cid)) continue; const c = S.cards[cid]; if (!c) fresh.push(cid); else if (!c.due || c.due <= t) due.push(cid); }
    const wichtig = new Set((ANKI[canon(uid)] || []).filter(c => c.y).map(c => canon(uid) + ':a' + c.id));
    if (!isP) ankiIds(uid).forEach(cid => { const c = S.cards[cid]; if (!c) freshAnki.push([cid, wichtig.has(cid) ? 0 : 1, freshAnki.length]); else if (!c.due || c.due <= t) due.push(cid); });
  }
  if (isP && S.settings.pruefplan) fresh.sort((a, b) => fragenRang(a.split(':')[0]) - fragenRang(b.split(':')[0]));
  // neue Karten: erst die eigenen der Themenpakete, dann Anki (prüfungsrelevante zuerst)
  freshAnki.sort((a, b) => a[1] - b[1] || a[2] - b[2]); fresh.push(...freshAnki.map(x => x[0]));
  const introducedToday = Object.entries(S.cards).filter(([k, c]) => c.firstSeen === t && (isP ? k.includes(':p') : /:[fa]/.test(k))).length;
  const lim = limitNew == null ? (isP ? neuProTag('pruefung') : S.settings.newCardsPerDay) : limitNew;
  const room = Math.max(0, lim - introducedToday);
  return { due, fresh: fresh.slice(0, room), totalFresh: fresh.length };
}
const dueCards = l => dueOf('karten', l);
function allMcqs(unitIds) {
  const out = [];
  for (const uid of uniqCanon(unitIds)) { const c = CONTENT[uid]; if (c && c.mcqs) c.mcqs.forEach((q, i) => out.push({ id: uid + ':q' + i, uid, q })); }
  const eine = new Set(ohneDoppelte(out.map(x => x.id), S.mcq));
  return out.filter(x => eine.has(x.id));
}
// fällige MCQs der gelernten Themen: falsch beantwortete zuerst, dann am längsten fällige, dann neue.
// Mit Prüfungsplan abwechselnd Wiederholung und neu, sonst kämen vor lauter Wiederholungen keine neuen wichtigen Fragen dran
function dueMcqs() {
  const t = today(), key = r => !r ? '2' : (r.lastOk ? '1' : '0') + mcqDue(r);
  const l = shuffle(allMcqs(itemUnits(studiedIds()))).filter(x => !S.mcq[x.id] || mcqDue(S.mcq[x.id]) <= t)
    .sort((a, b) => key(S.mcq[a.id]).localeCompare(key(S.mcq[b.id])));
  if (!S.settings.pruefplan) return l;
  const alt = l.filter(x => S.mcq[x.id]), neu = l.filter(x => !S.mcq[x.id]).sort((a, b) => fragenRang(a.uid) - fragenRang(b.uid)), out = [];
  for (let i = 0; i < Math.max(alt.length, neu.length); i++) { if (alt[i]) out.push(alt[i]); if (neu[i]) out.push(neu[i]); }
  return out;
}

// ---------- Lernreihenfolge: Kapitel für Kapitel ----------
function activeItems() { const off = new Set(S.settings.disabledSubjects); return ITEMS.filter(it => !off.has(it.track) && !S.skip[it.id]); }
// Innere Medizin und Chirurgie wechseln sich ab (im Verhältnis ihrer Größe); nach je 3 Kapiteln kommt ein
// Querschnitt-Kapitel (Notfall, Pharmakologie, Radiologie, Recht). Oder: ein Fach zuerst.
function chapterOrder() {
  const off = new Set(S.settings.disabledSubjects);
  const chs = CHAPTERS.filter(c => !off.has(c.track));
  const o = S.settings.order;
  if (o !== 'alternate') return chs.slice().sort((a, b) => (a.track === o ? 0 : 1) - (b.track === o ? 0 : 1));
  const q = chs.filter(c => c.track === 'Querschnitt'), main = chs.filter(c => c.track !== 'Querschnitt');
  const by = {}; main.forEach(c => (by[c.track] = by[c.track] || []).push(c));
  const alt = [];
  for (const list of Object.values(by)) list.forEach((c, i) => alt.push({ c, pos: (i + 0.5) / list.length }));
  alt.sort((a, b) => a.pos - b.pos);
  const out = [];
  alt.forEach((x, i) => { out.push(x.c); if ((i + 1) % 3 === 0 && q.length) out.push(q.shift()); });
  return out.concat(q);
}
function sequence() {
  const ok = new Set(activeItems().map(i => i.id));
  const seq = chapterOrder().flatMap(c => c.items.filter(it => ok.has(it.id) && !S.units[it.id])), pp = S.settings.pruefplan;
  return pp ? seq.sort((a, b) => (pp.stufe[a.id] || 9) - (pp.stufe[b.id] || 9)) : seq;
}
// Prüfungsplan (nur im eigenen Fortschritt gesetzt): { stufe: { Thema: 1|2 }, rev: Anteil der Lernzeit für Wiederholungen }.
// Wichtige Themen zuerst; in den letzten 14 Tagen vor dem Termin nur noch wiederholen.
function nurWiederholen(date) {
  const ex = S.settings.examDate, n = ex ? diffDays(date, ex) : -1;
  return !!S.settings.pruefplan && n >= 0 && n <= 14;
}
function itemMinutes() { return S.settings.unitMin.theory; }
function currentChapter() { const s = sequence(); return s.length ? CHAPTER[s[0].ch] : null; }
function capacity(date) {
  const d = S.days[date];
  if (d && d.cap != null) return d.cap;
  return S.settings.weekday[parse(date).getDay()];
}
// neue Themen für einen Tag: im aktuellen Kapitel bleiben; ein neues Kapitel nur beginnen, wenn mind. zwei Themen passen
function pickNew(seq, startIdx, left, cap) {
  const picked = []; let i = startIdx;
  while (i < seq.length) {
    const it = seq[i], m = itemMinutes(it);
    if (!S.settings.pruefplan && picked.length && it.ch !== picked[picked.length - 1].ch) {
      const next2 = seq.slice(i, i + 2).filter(x => x.ch === it.ch).reduce((a, x) => a + itemMinutes(x), 0);
      if (left < next2 * 0.9) break;
    }
    if (left >= m * 0.75 || (!picked.length && cap >= 60 && left >= 25)) { picked.push(it); left -= m; i++; }
    else break;
  }
  return { picked, next: i, left };
}
// Anzahl und Minuten der jetzt fälligen Karten (k 'cards') oder Prüferfragen (k 'pruefung')
function faellig(k, cap) {
  const isP = k === 'pruefung', f = dueOf(isP ? k : 'karten'), n = f.due.length + f.fresh.length;
  return { n, min: Math.max(isP ? 5 : 3, Math.min(Math.ceil(n * (isP ? 2 : 0.4)), Math.round(cap * 0.15))) };
}
// Der Plan entsteht morgens; offene Karten-Aufgaben zeigen, was jetzt wirklich noch fällig ist
function zahlenAuffrischen(d) {
  for (const x of d.plan.tasks) {
    if (d.done[x.k]) continue;
    if (x.k === 'cards' || x.k === 'pruefung') Object.assign(x, faellig(x.k, d.plan.cap));
    else if (x.k === 'mcq') x.jetzt = Math.min(x.n, dueMcqs().length);
  }
}
// MCQs eines Tages: Platz nach Lernzeit, in den letzten 14 Tagen vor dem Termin doppelt so viel
function mcqAnzahl(cap, date) {
  return Math.min(Math.max(S.settings.mcqPerDay, 2 * neuProTag('mcq')), Math.max(5, Math.floor(cap * (nurWiederholen(date) ? 0.25 : 0.12) / 1.5)));
}
function buildPlan(date) {
  const cap = capacity(date), tasks = [];
  let used = 0;
  const due = studiedIds().map(id => ({ id, u: S.units[id] })).filter(x => x.u.next <= date).sort((a, b) => a.u.next.localeCompare(b.u.next));
  const pp = S.settings.pruefplan, ende = nurWiederholen(date);
  const revBudget = cap === 0 ? 0 : Math.max(S.settings.reviewMin, cap * (ende ? 0.5 : pp ? pp.rev : 0.35));
  let revUsed = 0;
  for (const x of due) {
    if (revUsed + S.settings.reviewMin > revBudget && revUsed > 0) break;
    tasks.push({ k: 'rev:' + x.id, type: 'rev', id: x.id, min: S.settings.reviewMin, late: diffDays(x.u.next, date) });
    revUsed += S.settings.reviewMin;
  }
  used += revUsed;
  for (const k of ['cards', 'pruefung']) { const f = faellig(k, cap); if (f.n && cap > 0) { tasks.push({ k, type: k, ...f }); used += f.min; } }
  const pool = dueMcqs();
  if (pool.length && cap > 0) { const n = Math.min(pool.length, mcqAnzahl(cap, date)); tasks.push({ k: 'mcq', type: 'mcq', n, min: Math.round(n * 1.5) }); used += Math.round(n * 1.5); }
  if (cap > 0 && !ende) pickNew(sequence(), 0, cap - used, cap).picked.forEach(it => tasks.push({ k: 'new:' + it.id, type: 'new', id: it.id, min: itemMinutes(it) }));
  return { cap, tasks, built: new Date().toISOString(), remainingDue: Math.max(0, due.length - tasks.filter(t => t.type === 'rev').length) };
}
function dayRec(date) { return (S.days[date] = S.days[date] || { done: {} }); }
function todayPlan(force) {
  const t = today(), d = dayRec(t);
  if (!d.plan || force) {
    const kept = d.plan ? d.plan.tasks.filter(x => d.done[x.k]) : [];
    const np = buildPlan(t);
    np.tasks = kept.concat(np.tasks.filter(x => !kept.some(k => k.k === x.k)));
    d.plan = np; carryNote(d); save(!force);
  } else {
    // Plan entstand vor dem Abgleich: auf dem anderen Gerät schon bewertete Wiederholungen sind nicht mehr fällig
    const stale = x => { const u = x.type === 'rev' && !d.done[x.k] && S.units[x.id]; return u && u.next > t && !u.hist.some(h => h[0] === t); };
    if (d.plan.tasks.some(stale)) { d.plan.tasks = d.plan.tasks.filter(x => !stale(x)); save(); }
  }
  return d;
}
function carryNote(d) {
  const t = today(), carried = new Set();
  for (const [date, rec] of Object.entries(S.days)) {
    if (date >= t || !rec.plan) continue;
    for (const task of rec.plan.tasks) if (!rec.done[task.k] && (task.type === 'new' || task.type === 'rev')) carried.add(task.k);
  }
  d.plan.tasks.forEach(task => { task.carried = carried.has(task.k); });
}
function missedSummary() {
  const t = today(); let missedDays = 0, missedTasks = 0;
  for (const [date, rec] of Object.entries(S.days)) {
    if (date >= t || !rec.plan) continue;
    const open = rec.plan.tasks.filter(x => !rec.done[x.k]).length;
    if (open) { missedDays++; missedTasks += open; }
  }
  return { missedDays, missedTasks };
}
function completeTask(task, on) {
  const d = dayRec(today());
  if (on) d.done[task.k] = 1; else delete d.done[task.k];
  if (task.type === 'new') { if (on) markStudied(task.id); else if (S.units[task.id] && S.units[task.id].hist.length === 1) delete S.units[task.id]; }
  save();
}
function forecast() {
  const pp = S.settings.pruefplan, anteil = pp ? 0.42 : 0.5;   // Anteil der Lernzeit für neue Themen
  const remainMin = sequence().filter(it => !pp || pp.stufe[it.id]).reduce((a, it) => a + itemMinutes(it), 0);
  const ex = S.settings.examDate;
  let t = today(), mins = 0, finish = null;
  for (let i = 0; i < 730; i++) {
    mins += capacity(t) * anteil;
    if (mins >= remainMin && !finish) { finish = t; if (!ex) break; }
    t = addDays(t, 1);
    if (ex && t > ex && finish) break;
  }
  let neededPerDay = null;
  if (ex) { const left = Math.max(1, diffDays(today(), ex) - 14); neededPerDay = Math.ceil(remainMin / anteil / left); }
  return { remainMin, finish, neededPerDay };
}

// ---------- Darstellung ----------
const VIEWS = { today: 'Heute', plan: 'Wochenplan', library: 'Themen', cards: 'Karteikarten', pruefung: 'Prüferfragen', mcq: 'MCQs', sim: 'Simulation', vorlagen: 'Vorlagen', search: 'Suche', tips: 'Lerntipps', settings: 'Einstellungen' };
// Linien-Icons nach lucide (ISC-Lizenz), eine Größe, Strich 1,5, Farbe der Schrift
const SVG = {
  liste: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  person: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  hoeren: '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  warnung: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  cards: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  timer: '<path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M8 11h8"/><path d="M8 15h5"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  sliders: '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  paper: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  minimize: '<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>'
};
// Kapitel-Symbole: eigene Linien-Icons im lucide-Stil, je Kapitel ein Farbton (Hue) für die Kachel
Object.assign(SVG, {
  lungs: '<path d="M12 3v8"/><path d="m12 11-3 2"/><path d="m12 11 3 2"/><path d="M9 7.5C6 8 3 13 3 18c0 1.7 1.3 2.6 3 2 2-.7 3-2 3-4z"/><path d="M15 7.5c3 .5 6 5.5 6 10.5 0 1.7-1.3 2.6-3 2-2-.7-3-2-3-4z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  stomach: '<path d="M9 2v4a3 3 0 0 1-3 3 3 3 0 0 0-3 3v1a8 8 0 0 0 8 8h1a8 8 0 0 0 8-8 4 4 0 0 0-4-4h-1a3 3 0 0 0-3 3"/><path d="m19 19 2 2"/>',
  flask: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  kidney: '<path d="M8 3C5 3 3 6.5 3 11s2 8 5 8c1.8 0 3-1.3 3-3 0-1.3-1-2-1-3.5v-3C10 8 11 7.3 11 6c0-1.7-1.2-3-3-3z"/><path d="M16 3c3 0 5 3.5 5 8s-2 8-5 8c-1.8 0-3-1.3-3-3 0-1.3 1-2 1-3.5v-3C14 8 13 7.3 13 6c0-1.7 1.2-3 3-3z"/>',
  drop: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/><path d="M12 12v6"/><path d="M9 15h6"/>',
  virus: '<circle cx="12" cy="12" r="5"/><path d="M12 2v5"/><path d="M12 17v5"/><path d="M2 12h5"/><path d="M17 12h5"/><path d="m4.9 4.9 3.6 3.6"/><path d="m15.5 15.5 3.6 3.6"/><path d="m4.9 19.1 3.6-3.6"/><path d="m15.5 8.5 3.6-3.6"/><circle cx="11" cy="11" r=".5"/><circle cx="13.5" cy="13" r=".5"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M12 5v13"/>',
  scalpel: '<path d="m3 21 9-9"/><path d="M12 12 19.5 4.5a2.1 2.1 0 0 1 3 3L15 15z"/><path d="m10.5 13.5 3 3"/>',
  bone: '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  vessel: '<path d="M3 21c5-1 7-5 8-9s3-8 10-9"/><path d="M11 12c3 0 6 1 9 5"/><path d="M8 3c0 4 1 7 3 9"/>',
  bandage: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 6v12"/><path d="M18 6v12"/><path d="M10 10h.01"/><path d="M14 10h.01"/><path d="M10 14h.01"/><path d="M14 14h.01"/>',
  bladder: '<path d="M7 3c-2 0-3.5 2-3.5 4.5S5 12 7 12c1 0 1.7-.8 1.7-1.7S8 9 8 7.8 9 6 9 5c0-1.2-.8-2-2-2z"/><path d="M17 3c2 0 3.5 2 3.5 4.5S19 12 17 12c-1 0-1.7-.8-1.7-1.7S16 9 16 7.8 15 6 15 5c0-1.2.8-2 2-2z"/><path d="M8.7 10c1.3 2 2.3 3.5 2.3 5"/><path d="M15.3 10c-1.3 2-2.3 3.5-2.3 5"/><path d="M7 17a5 4 0 0 0 10 0c0-1.5-2-2-5-2s-5 .5-5 2z"/>',
  siren: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
  clipcheck: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  xray: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M12 7v10"/><path d="M8 9.5h8"/><path d="M7.5 12.5h9"/><path d="M8.5 15.5h7"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>'
});
const CH_ICON = {
  'in-pneumologie': ['lungs', 195], 'in-kardiologie-und-angiologie': ['heart', 355], 'in-gastroenterologie': ['stomach', 30],
  'in-endokrinologie-und-stoffwechsel': ['flask', 275], 'in-nephrologie': ['kidney', 15], 'in-hamatologie-und-onkologie': ['drop', 345],
  'in-infektiologie': ['virus', 95], 'in-rheumatologie': ['hand', 250], 'in-neurologie': ['brain', 300],
  'ch-viszeralchirurgie': ['scalpel', 170], 'ch-unfallchirurgie-und-orthopadie': ['bone', 40], 'ch-gefachirurgie': ['vessel', 5],
  'ch-allgemeinchirurgie': ['bandage', 150], 'ch-urologie': ['bladder', 50], 'qu-notfall-und-intensivmedizin': ['siren', 0],
  'qu-prufung-und-dokumentation': ['clipcheck', 210], 'qu-pharmakologie': ['pill', 320], 'qu-diagnostik-und-radiologie': ['xray', 225],
  'qu-recht-und-berufskunde': ['scale', 35]
};
// farbige Kachel mit dem Kapitel-Symbol; unbekannte Kapitel bekommen das Buch
const chIcon = (chId, px) => { const [n, h] = CH_ICON[chId] || ['book', 170]; return `<span class="chic" style="--h:${h}">${icon(n, px || 18)}</span>`; };
const icon = (n, px) => `<svg class="i" viewBox="0 0 24 24" width="${px || 18}" height="${px || 18}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[n]}</svg>`;
const ICONS = { today: 'sun', plan: 'calendar', library: 'book', cards: 'cards', pruefung: 'mic', mcq: 'check', sim: 'timer', vorlagen: 'clipboard', search: 'search', tips: 'bulb', settings: 'sliders' };
// feste Farbe (Farbton) je Lernbereich; Werkzeuge wie Suche und Einstellungen bleiben neutral
const BEREICH = { today: 290, plan: 100, library: 335, cards: 48, pruefung: 28, mcq: 165, sim: 205 };
// ---------- Wiederholungsblatt („Kurz & knapp“): eine Seite, jeder Kasten mit Farbe und Symbol seiner Art ----------
const BLATT = [
  ['def', 'liste', 5, /definition|einteil|klassifik|überblick|grundlag|stadien|formen|wirkmech/i],
  ['urs', 'search', 275, /ursach|ätiolog|erreger|risikofaktor|patho(?!log)|übertrag|auslös/i],
  ['kli', 'person', 215, /klinik|symptom|verlauf|leitbefund/i],
  ['dia', 'hoeren', 190, /diagnos|untersuch|labor|anamnese|bildgebung|screening|staging|inspektion|palpation|auskult|normwert|befund|abklär|früherken/i],
  ['the', 'pill', 135, /therap|behandl|maßnahm|operat|medikament|management|dosier|versorg|prophyl|präven|impf|indikation|insulin/i],
  ['kom', 'warnung', 22, /komplik|notf|nebenwirk|prognose|kontraind|interakt|intoxik|krise/i],
  ['mer', 'bulb', 45, /prüfung|merke|falle|abgrenz|meldepflicht|recht/i]
];
// Art des Kastens: das Stichwort, das in der Überschrift zuerst kommt
function blattArt(h) {
  let best = null, pos = Infinity;
  for (const a of BLATT) { const i = h.search(a[3]); if (i >= 0 && i < pos) { best = a; pos = i; } }
  return best || ['all', 'book', 335];
}
// Stichpunkt wie auf einem Merkblatt: Stichwort fett, Klammern klein, lange Aufzählungen als Unterpunkte
function blattPunkt(p, begriffe = []) {
  if (begriffe.some(k => /[():;]/.test(k) && p.includes(k))) return p; // Erklärbegriff mit Klammer nicht zerteilen, sonst ist er nicht mehr antippbar
  const zu = x => (x.match(/<[a-z]/gi) || []).length - (x.match(/<br/gi) || []).length === (x.match(/<\//g) || []).length;
  const m = p.match(/^((?:<span[^>]*>[^<]*<\/span>\s*)?)((?:[^:<>()]|[<>](?=[\s\d])){2,48}?(?:\s*\([^()<>:]{1,40}\))?):\s+(.+)$/s);
  const kopf = m ? `${m[1]}<b>${m[2]}:</b> ` : '', rest = m ? m[3] : p;
  const klein = x => x.replace(/(^|\s)(\((?:[^()]|\([^()]*\))*\))/g, (g, v, k) => /<[a-z\/]/i.test(k) ? g : `${v}<span class="neben">${k}</span>`);
  let teile = [''], tief = 0;
  for (const c of rest) {
    if (c === '(') tief++; else if (c === ')') tief = Math.max(0, tief - 1);
    if (c === ';' && !tief) teile.push(''); else teile[teile.length - 1] += c;
  }
  teile = teile.map(t => t.trim()).filter(Boolean);
  if (teile.length < 2 || strip(p).split(/\s+/).length < 16 || !teile.every(zu)) return kopf + klein(rest);
  return kopf ? `${kopf}<ul>${teile.map(t => `<li>${klein(t)}</li>`).join('')}</ul>` : `${klein(teile[0])}<ul>${teile.slice(1).map(t => `<li>${klein(t)}</li>`).join('')}</ul>`;
}
function blattHtml(kp, stand, guide, begriffe) {
  const kurz = kp.map(s => s.points.map(strip).join(' ').split(/\s+/).length <= 60);
  let html = '';
  for (let i = 0; i < kp.length; i++) {
    const paar = kurz[i] && kurz[i + 1], box = (s, k) => { const [art, ic, h] = blattArt(s.h);
      return `<section class="kp sop${k ? ' halb' : ''}" data-art="${art}" style="--h:${h}"><h3>${esc(s.h)}</h3><span class="sop-ic">${icon(ic, 20)}</span><ul>${s.points.map(p => `<li>${blattPunkt(p, begriffe)}</li>`).join('')}</ul></section>`; };
    html += box(kp[i], paar); if (paar) html += box(kp[++i], true);
  }
  return `<div class="blatt">${stand ? `<div class="blatt-st">Stand ${stand.split('-').reverse().join('.')}</div>` : ''}<div class="blatt-g">${html}</div>
    ${guide.length ? `<details class="blatt-q"><summary>Leitlinien zu diesem Blatt (${guide.length})</summary>${guide.map(esc).join(' – ')}</details>` : ''}</div>`;
}
const THEMES = [['auto', 'contrast', 'Wie das System'], ['light', 'sun', 'Hell'], ['sepia', 'paper', 'Sepia'], ['dark', 'moon', 'Dunkel']];
const RATE = { 1: 'Nochmal', 2: 'Schwer', 3: 'Gut', 4: 'Leicht' };
const RATE_REV = { again: 'Nochmal', hard: 'Schwer', good: 'Gut', easy: 'Leicht' };
let view = 'today', arg = null, focusMode = false, lastRenderKey = '';
// Zurück: jeder Seitenwechsel ist ein Schritt im Verlauf (Zurück-Knopf, Alt+←, Maustaste, Zurück-Taste am Tablet)
let hist = { i: 0, key: '' }, navDepth = 0;
const histMem = {};
const HIST_RUN = Date.now();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function snap() {
  const s = view === 'cards' || view === 'pruefung' ? cardSess[view] : view === 'mcq' ? quiz : null;
  return { run: HIST_RUN, v: view, a: typeof arg === 'string' ? arg : null, tab: view === 'unit' ? unitTab : null, sid: s ? s.sid : null };
}
const snapKey = s => [s.v, s.a, s.sid].join('|');
function remember() { histMem[hist.i] = { y: scrollY, open: [...document.querySelectorAll('#main details')].map(d => d.open) }; }
function histSync(push) {
  const s = snap(), k = snapKey(s);
  if (push && hist.key && k !== hist.key) { hist = { i: hist.i + 1, key: k, tab: s.tab }; s.i = hist.i; history.pushState(s, ''); renderToolbar(); }
  else if (k !== hist.key || s.tab !== hist.tab) { hist.key = k; hist.tab = s.tab; s.i = hist.i; history.replaceState(s, ''); }
}
function go(v, a) {
  if (v !== 'sim') stopSimTimer();
  remember(); navDepth++;
  try { view = v; arg = a == null ? null : a; if (v !== 'unit') focusMode = false; render(); }
  finally { navDepth--; }
  histSync(true); window.scrollTo(0, 0);
}
window.addEventListener('popstate', e => {
  const s = e.state; if (!s || !S) return;
  if (s.run === HIST_RUN) remember();
  stopSimTimer();
  const known = s.run === HIST_RUN, mem = known ? histMem[s.i] : null;
  focusMode = false; view = VIEWS[s.v] || s.v === 'unit' ? s.v : 'today'; arg = s.a;
  if (s.v === 'cards' || s.v === 'pruefung') cardSess[s.v] = (known && sessions[s.sid]) || null;
  if (s.v === 'mcq') { if (quiz) lastQuiz = quiz; quiz = (known && sessions[s.sid]) || null; }
  if (s.v === 'unit') unitTabNext = s.tab;
  hist = { i: known ? s.i : 0, key: snapKey(s), tab: s.tab };
  render();
  if (mem) document.querySelectorAll('#main details').forEach((d, i) => { if (mem.open[i] != null) d.open = mem.open[i]; });
  window.scrollTo(0, mem ? mem.y : 0);
});
function applyLook() {
  const st = S.settings, root = document.documentElement;
  root.classList.toggle('eng', innerWidth / (st.zoom || 1) < 900);   // große Schrift: Knopfleiste nur mit Symbolen
  if (st.theme === 'auto') root.removeAttribute('data-theme'); else root.dataset.theme = st.theme;
  root.style.setProperty('--zoom', st.zoom);
  root.style.setProperty('--readw', st.readWidth + 'rem');
  document.body.classList.toggle('focus', focusMode);
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
  if (bg) document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', bg));
}
if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (S && S.settings.theme === 'auto') applyLook(); });
function setZoom(z) { S.settings.zoom = Math.round(Math.min(1.8, Math.max(0.8, z)) * 100) / 100; save(); applyLook(); renderToolbar(); }
function renderToolbar() {
  const st = S.settings, th = THEMES.find(t => t[0] === st.theme) || THEMES[0];
  $('#toolbar').innerHTML = `
    ${hist.i > 0 ? `<div class="grp backgrp"><button id="goback" title="Zurück zur vorigen Seite (Alt + ←)" aria-label="Zurück"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Zurück</span></button></div>` : ''}
    <div class="grp" title="Schriftgröße"><button id="zm" aria-label="Kleinere Schrift">A−</button><span class="zv">${Math.round(st.zoom * 100)}%</span><button id="zp" aria-label="Größere Schrift" style="font-size:1.05rem">A+</button></div>
    <div class="grp"><button id="th" title="Farbschema: ${th[2]} (klicken zum Wechseln)">${icon(th[1], 16)}<span class="tl">${th[2]}</span></button></div>
    ${SYNC_BASE ? `<div class="grp" title="Abgleich mit dem PC"><span id="syncDot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#bbb;margin:0 12px"></span></div>` : ''}
    ${view === 'unit' ? `<div class="grp"><button id="fm" title="Der Fokusmodus blendet das Menü aus">${focusMode ? icon('minimize', 16) + '<span class="tl">Fokus beenden</span>' : icon('maximize', 16) + '<span class="tl">Fokus</span>'}</button></div>` : ''}`;
  if ($('#goback')) $('#goback').onclick = () => history.back();
  $('#zm').onclick = () => setZoom(st.zoom - 0.1);
  $('#zp').onclick = () => setZoom(st.zoom + 0.1);
  $('#th').onclick = () => { const i = THEMES.findIndex(t => t[0] === st.theme); st.theme = THEMES[(i + 1) % THEMES.length][0]; save(); applyLook(); renderToolbar(); };
  if ($('#fm')) $('#fm').onclick = () => { focusMode = !focusMode; applyLook(); renderToolbar(); };
  setSyncStat(syncStat);
}
document.addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || !S) return;
  if (e.key === '=' || e.key === '+') { e.preventDefault(); setZoom(S.settings.zoom + 0.1); }
  else if (e.key === '-') { e.preventDefault(); setZoom(S.settings.zoom - 0.1); }
  else if (e.key === '0') { e.preventDefault(); setZoom(1); }
});
window.addEventListener('scroll', () => {
  const p = $('#progress'); if (!p) return;
  if (view !== 'unit' || !document.querySelector('.reader')) { p.style.width = 0; return; }
  const h = document.documentElement.scrollHeight - innerHeight;
  p.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%';
}, { passive: true });
function renderNav() {
  const fc = dueCards(), pf = dueOf('pruefung'), d = S.days[today()];
  const n = { today: d && d.plan ? d.plan.tasks.filter(t => !d.done[t.k]).length : '', cards: fc.due.length + fc.fresh.length || '', pruefung: pf.due.length + pf.fresh.length || '', library: ITEMS.length };
  $('#nav').querySelectorAll('button').forEach(b => b.remove());
  for (const [k, label] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.className = 'nav' + (view === k || (k === 'library' && view === 'unit') ? ' active' : '');
    b.title = label; b.setAttribute('aria-label', label);
    b.innerHTML = `<span class="ic${BEREICH[k] ? ' b' : ''}" style="--h:${BEREICH[k]}">${icon(ICONS[k], 16)}</span><span class="lbl">${label}</span>${n[k] !== undefined && n[k] !== '' ? `<span class="pill${k === 'library' ? ' soft' : ''}">${n[k]}</span>` : ''}`;
    b.onclick = () => go(k);
    $('#nav').appendChild(b);
  }
}
function render() {
  applyLook();
  renderNav();
  renderToolbar();
  const p = $('#progress'); if (p) p.style.width = 0;
  document.onkeydown = null;
  const mEl = $('#main'), key = view + '|' + arg;  // Einblend-Animation nur beim Seitenwechsel, nicht bei jedem Klick
  mEl.classList.toggle('enter', key !== lastRenderKey); lastRenderKey = key;
  ({ today: vToday, plan: vPlan, library: vLibrary, unit: vUnit, cards: m => vCards(m, 'cards'), pruefung: m => vCards(m, 'pruefung'), mcq: vMcq, sim: vSim, vorlagen: vVorlagen, search: vSearch, tips: vTips, settings: vSettings }[view] || vToday)($('#main'));
  if (fehlt.size && ['library', 'search', 'mcq', 'sim'].includes(view)) mEl.insertAdjacentHTML('afterbegin', `<div class="banner info" id="ladeInfo">${ladeText()}</div>`);
  if (!navDepth) histSync(false);
}
function itemName(id) { const it = ITEM[id] || ITEM[UNIT_ITEM[id]]; return it ? esc(it.t) : '(entferntes Thema)'; }
function itemMeta(id) { const it = ITEM[id]; return it ? `<bdi>${esc(it.chTitle)}</bdi>` : ''; }
function chapterProgress(ch) { const done = ch.items.filter(it => S.units[it.id]).length; return { done, total: ch.items.length }; }

// --- Heute
function vToday(m) {
  const t = today(), d = todayPlan(), p = d.plan; zahlenAuffrischen(d);
  const done = p.tasks.filter(x => d.done[x.k]).length;
  const ms = missedSummary(), fc = forecast(), cc = currentChapter(), fcn = dueCards(), pfn = dueOf('pruefung');
  const left = p.tasks.length - done, leftMin = p.tasks.filter(x => !d.done[x.k]).reduce((a, x) => a + x.min, 0);
  let banners = '';
  if (PUBLIC && !S.settings.hinweisOk) banners += `<div class="banner info">Lernhilfe zur Kenntnisprüfung, mit KI aus Lernmaterial zusammengestellt und an deutschen/europäischen Leitlinien ausgerichtet, aber <b>nicht ärztlich geprüft</b>. Dosierungen und Grenzwerte vor der Prüfung in der aktuellen Leitlinie nachlesen. Dein Fortschritt bleibt nur in diesem Browser. <a href="#" id="hinweisOk">Verstanden</a></div>`;
  if (!S.settings.examDate) banners += `<div class="banner info">Sobald dein Prüfungstermin feststeht, trage ihn in den <a href="#" data-go="settings">Einstellungen</a> ein. Dann prüft der Planer, ob dein Tempo reicht.</div>`;
  if (p.tasks.some(x => x.carried)) banners += `<div class="banner warn">Einige Aufgaben von früheren Tagen sind offen geblieben. Sie stehen jetzt im heutigen Plan (markiert mit <span class="tag late">übertragen</span>), damit nichts verloren geht.</div>`;
  if (p.remainingDue) banners += `<div class="banner warn">Für ${n_(p.remainingDue, 'weitere fällige Wiederholung', 'weitere fällige Wiederholungen')} reicht die Zeit heute nicht mehr. Morgen steht das ganz vorn.</div>`;
  if (fc.neededPerDay && fc.neededPerDay > avgCap() * 1.1) banners += `<div class="banner warn">Um den ersten Durchgang zwei Wochen vor der Prüfung abzuschließen, brauchst du etwa <b>${fc.neededPerDay} Min./Tag</b>. Geplant sind im Schnitt ${avgCap()} Min./Tag. Erhöhe die Lernzeit an einigen Tagen in den Einstellungen oder überspringe weniger wichtige Themen.</div>`;
  const ccp = cc ? chapterProgress(cc) : null;
  m.innerHTML = `
  <div class="today-head"><div class="eyebrow">Heute · ${done}/${p.tasks.length} erledigt</div>
    <h1>${parse(t).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</h1>
    <div class="lead">${done === p.tasks.length && p.tasks.length ? 'Alles für heute erledigt' : p.cap === 0 ? 'Lernfreier Tag. Erhol dich und mach morgen weiter.' : `Noch ${n_(left, 'Aufgabe', 'Aufgaben')}, etwa ${leftMin} Minuten`}</div>
    ${p.tasks.length ? `<div class="dayline" title="${done} von ${p.tasks.length} Aufgaben erledigt">${p.tasks.map(x => `<i class="${d.done[x.k] ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>
  <div id="syncBanner">${syncBannerHtml()}</div>
  ${banners}
  ${cc ? `<div class="card ch-card"><div class="row" style="justify-content:space-between"><div class="row" style="flex-wrap:nowrap;gap:.75rem">${chIcon(cc.id, 22)}<div><span class="small muted">Aktuelles Kapitel · <bdi>${esc(cc.track)}</bdi></span><div class="ttl">${esc(cc.title)}</div></div></div>
    <a href="#" data-go="library" class="small">Alle Themen →</a></div>
    <div class="bar hbar" style="margin-top:12px;--h:${(CH_ICON[cc.id] || [])[1] || 170}"><i style="width:${Math.round(ccp.done / ccp.total * 100)}%"></i></div><div class="small muted" style="margin-top:8px">${ccp.done} von ${ccp.total} Themen dieses Kapitels gelernt</div></div>` : ''}
  <div class="card">
    <div class="row" style="justify-content:space-between">
      <div><b>Lernzeit pro Tag</b><div class="small muted" style="margin-top:2px">${capOnlyToday ? 'Gilt <b>nur heute</b> (einmalige Änderung).' : 'Gilt <b>ab heute für jeden Tag</b>; Plan und voraussichtliches Ende passen sich an.'} Unterschiedliche Zeiten je Wochentag: <a href="#" data-go="settings">Einstellungen</a>.</div></div>
      <div class="row">
        ${[0, 60, 120, 180, 240, 360].map(v => `<button class="btn small ${p.cap === v ? 'primary' : ''}" data-cap="${v}">${v === 0 ? 'Kein Lernen' : v / 60 + ' Std.'}</button>`).join('')}
        <input type="number" id="capIn" min="0" max="900" step="15" value="${p.cap}" style="width:80px"> <span class="small muted">Min.</span>
        <label class="small"><input type="checkbox" id="capOnly" ${capOnlyToday ? 'checked' : ''}> nur heute</label>
      </div>
    </div>
  </div>
  <div class="grid g4">
    <div class="card stat" style="--h:${BEREICH.today}"><div class="l">${icon('check', 16)}Aufgaben heute</div><div class="n">${done}/${p.tasks.length}</div></div>
    <div class="card stat" style="--h:${BEREICH.library}"><div class="l">${icon('book', 16)}Themen gelernt</div><div class="n">${studiedIds().length}<span class="muted" style="font-size:.875rem"> von ${ITEMS.length}</span></div></div>
    <div class="card stat" style="--h:${BEREICH.cards}"><div class="l">${icon('cards', 16)}Karteikarten · Prüferfragen fällig</div><div class="n">${fcn.due.length + fcn.fresh.length} · ${pfn.due.length + pfn.fresh.length}</div></div>
    <div class="card stat" style="--h:${BEREICH.plan}"><div class="l">${icon('flag', 16)}${S.settings.pruefplan ? 'Wichtige Themen fertig' : 'Erster Durchgang fertig'}</div><div class="n">${fc.finish ? fmtDate(fc.finish) : '—'}</div></div>
  </div>
  <div class="card">
    <h2 style="margin-top:0">Aufgaben für heute</h2>
    ${p.cap === 0 ? `<p class="muted">Lernfreier Tag. Nichts ist Pflicht. Wer mag, macht 5–10 Minuten fällige Karteikarten; der Plan von morgen übernimmt alles Fällige.</p>` : ''}
    <div id="tasks">${p.tasks.map(taskRow).join('') || (p.cap ? '<p class="muted">Alle Themen sind gelernt und nichts ist fällig. Mach eine Simulation oder einen gemischten MCQ-Test.</p>' : '')}</div>
    <div class="small muted" style="margin-top:12px">Geplant ≈ ${p.tasks.reduce((a, x) => a + x.min, 0)} von ${p.cap} Min. <a href="#" id="rebuild">Plan neu erstellen</a></div>
  </div>
  ${ms.missedDays ? `<p class="small muted">Verlauf: ${n_(ms.missedTasks, 'Aufgabe', 'Aufgaben')} an ${n_(ms.missedDays, 'früheren Tag', 'früheren Tagen')} offen geblieben und automatisch neu eingeplant.</p>` : ''}`;
  m.querySelectorAll('[data-cap]').forEach(b => b.onclick = () => setCap(+b.dataset.cap));
  $('#capIn').onchange = e => setCap(Math.max(0, +e.target.value || 0));
  $('#capOnly').onchange = e => { capOnlyToday = e.target.checked; render(); };
  $('#rebuild').onclick = e => { e.preventDefault(); todayPlan(true); render(); toast('Plan neu erstellt'); };
  bindTaskRows(m, p.tasks); bindGo(m);
}
function avgCap() { return Math.round(S.settings.weekday.reduce((a, b) => a + b, 0) / 7); }
let capOnlyToday = false;
function setCap(v) {
  const t = today();
  dayRec(t).cap = v;
  if (!capOnlyToday) {
    S.settings.weekday = S.settings.weekday.map(() => v);
    for (const [date, rec] of Object.entries(S.days)) if (date > t && rec && 'cap' in rec) rec.cap = v;
    toast(v ? `Lernzeit für jeden Tag auf ${v} Min. gesetzt` : 'Ab heute jeden Tag: kein Lernen');
  }
  todayPlan(true); save(); render();
}
const TASK_B = { new: 'library', rev: 'plan', cards: 'cards', pruefung: 'pruefung', mcq: 'mcq' };   // Aufgabe -> Bereich
function taskRow(x) {
  const d = S.days[today()], done = !!d.done[x.k];
  let title = '', meta = '', act = '';
  const start = n => n || done ? `<button class="btn small primary" data-goto="${x.type}">Starten</button>` : '<span class="small muted">Für heute ist nichts mehr fällig – du kannst den Haken setzen.</span>';
  if (x.type === 'new') {
    const it = ITEM[x.id], hasPack = it && itemPacks(it).length;
    title = `<span class="tag new">Neu</span> <b>${itemName(x.id)}</b>`;
    meta = itemMeta(x.id) + ` · ~${x.min} Min.` + (hasPack ? '' : ' · <span class="tag">Inhaltspaket folgt – lerne aus den PDF-Seiten</span>');
    act = `<button class="btn small" data-open="${x.id}">Thema öffnen</button> ${hasPack ? '' : fundstellenHtml(it)}`;
  } else if (x.type === 'rev') {
    title = `<span class="tag rev">Wiederholen</span> <b>${itemName(x.id)}</b>`;
    meta = itemMeta(x.id) + ` · ~${x.min} Min.` + (x.late > 0 ? ` · <span class="tag late">${n_(x.late, 'Tag', 'Tage')} überfällig</span>` : '');
    act = done ? '' : `<span class="small muted">Wie gut saß es?</span> ${['again', 'hard', 'good', 'easy'].map(r => `<button class="btn small" data-rate="${r}" data-id="${x.id}">${RATE_REV[r]}</button>`).join(' ')} <button class="btn small ghost" data-open="${x.id}" data-blatt>Blatt öffnen</button>`;
  } else if (x.type === 'cards') {
    title = `<b>Karteikarten</b> · ${n_(x.n, 'Karte', 'Karten')}`; meta = `~${x.min} Min.`;
    act = start(x.n);
  } else if (x.type === 'pruefung') {
    title = `<b>Prüferfragen</b> · ${n_(x.n, 'Frage', 'Fragen')} laut beantworten`; meta = `~${x.min} Min. · ${S.settings.pruefplan ? 'wichtige Prüfungsthemen zuerst, ' : ''}antworte laut wie in der Prüfung, dann Musterantwort aufdecken`;
    act = start(x.n);
  } else if (x.type === 'mcq') {
    title = `<b>MCQs</b> · ${x.jetzt ?? x.n} Fragen aus gelernten Themen`; meta = `~${x.min} Min. · ${S.settings.pruefplan ? 'Fehler und neue Fragen aus wichtigen Prüfungsthemen zuerst' : 'schwache und falsch beantwortete Fragen zuerst'}`;
    act = start(x.jetzt ?? x.n);
  }
  return `<div class="task ${done ? 'done' : ''}"><input type="checkbox" data-k="${esc(x.k)}" ${done ? 'checked' : ''} title="Als erledigt markieren">
    <span class="chic" style="--h:${BEREICH[TASK_B[x.type]]}">${icon(ICONS[TASK_B[x.type]])}</span><div class="t">${title}${x.carried ? ' <span class="tag late">übertragen</span>' : ''}<div class="small muted">${meta}</div><div class="row" style="margin-top:8px">${act}</div></div></div>`;
}
function bindTaskRows(m, tasks) {
  m.querySelectorAll('.task input[type=checkbox]').forEach(cb => cb.onchange = () => {
    const task = tasks.find(t => t.k === cb.dataset.k);
    if (task.type === 'rev' && cb.checked) reviewUnit(task.id, 'good');
    completeTask(task, cb.checked); render();
    if (cb.checked && tasks.every(t => todayPlan().done[t.k])) celebrate();
  });
  m.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => {
    const task = tasks.find(t => t.k === 'rev:' + b.dataset.id);
    reviewUnit(b.dataset.id, b.dataset.rate); completeTask(task, true);
    toast('Nächste Wiederholung: ' + fmtDate(S.units[b.dataset.id].next)); render();
  });
  m.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { if ('blatt' in b.dataset) unitTabNext = 'key'; go('unit', b.dataset.open); });
  m.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => go(b.dataset.goto, { fromToday: true }));
}
function bindGo(m) { m.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); go(a.dataset.go); }); }

// --- Wochenplan (4-Wochen-Vorschau + Verlauf)
function vPlan(m) {
  const t = today(), seq = sequence();
  let si = 0;
  const revDue = {};
  for (const id of studiedIds()) { const n = S.units[id].next < t ? t : S.units[id].next; (revDue[n] = revDue[n] || []).push(id); }
  const cells = [];
  const todays = todayPlan().plan.tasks.filter(x => x.type === 'new').map(x => ITEM[x.id]).filter(Boolean);
  si = seq.findIndex(it => !todays.includes(it)); if (si < 0) si = seq.length;
  for (let i = 0; i < 28; i++) {
    const dte = addDays(t, i), cap = capacity(dte), revs = (revDue[dte] || []).length;
    let news = todays;
    if (i > 0) { const r = cap > 0 && !nurWiederholen(dte) ? pickNew(seq, si, cap * 0.55 - revs * S.settings.reviewMin, cap) : { picked: [], next: si }; news = r.picked; si = r.next; }
    const chs = [...new Set(news.map(it => it.ch))].map(c => CHAPTER[c] ? CHAPTER[c].title : '');
    cells.push(`<div class="d ${i === 0 ? 'today' : ''} ${cap === 0 ? 'rest' : ''}"><b>${fmtDate(dte)}</b>
      <span class="muted">${cap ? Math.round(cap / 6) / 10 + ' Std.' : 'frei'}</span><br>
      ${revs ? `<span class="tag rev">${revs} wiederholen</span>` : ''}${chs.map(c => `<div class="small" style="color:var(--accent);font-weight:500">${esc(c)}</div>`).join('')}
      ${news.map(it => `<div title="${esc(it.t)}">• ${esc(it.t.slice(0, 30))}</div>`).join('')}
      ${S.settings.examDate === dte ? '<span class="tag bad">Prüfung</span>' : ''}</div>`);
  }
  const hist = Object.entries(S.days).filter(([d, r]) => d < t && r.plan).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 21);
  m.innerHTML = `<h1>Wochenplan</h1><p class="sub">Die nächsten 4 Wochen nach heutigem Stand, ${S.settings.pruefplan ? 'wichtige Prüfungsthemen zuerst' : 'Kapitel für Kapitel'}. Der Plan passt sich von selbst an, wenn du etwas erledigst, verpasst oder die Lernzeit eines Tages änderst.</p>
  <div class="card"><div class="row"><b>Einen Tag ändern</b><input type="date" id="dDate" value="${addDays(t, 1)}"><input type="number" id="dMin" min="0" step="15" placeholder="Minuten" style="width:110px"><button class="btn" id="dSet">Übernehmen</button><button class="btn ghost" id="dClr">Standard des Wochentags</button></div>
  <div class="small muted" style="margin-top:6px">Beispiel: an einem Arbeitstag 120, an einem freien Tag 0. Die Themen verschieben sich automatisch.</div></div>
  <div class="cal">${cells.join('')}</div>
  <h2>Vergangene Tage</h2><div class="card">${hist.length ? hist.map(([d, r]) => { const n = r.plan.tasks.length, k = r.plan.tasks.filter(x => r.done[x.k]).length; return `<div class="row" style="justify-content:space-between;padding:4px 0"><span>${fmtDate(d)}</span><span class="tag ${k === n ? 'rev' : 'late'}">${k}/${n} erledigt</span></div>`; }).join('') : '<p class="muted">Noch kein Verlauf.</p>'}</div>`;
  $('#dSet').onclick = () => { const d = $('#dDate').value; if (!d) return; dayRec(d).cap = Math.max(0, +$('#dMin').value || 0); if (d === t) todayPlan(true); save(); render(); toast('Tag geändert'); };
  $('#dClr').onclick = () => { const d = $('#dDate').value; if (S.days[d]) delete S.days[d].cap; if (d === t) todayPlan(true); save(); render(); };
}

// --- Themen (Lehrplan)
let libFilter = '';
function vLibrary(m) {
  const q = libFilter.toLowerCase(), cc = currentChapter();
  const match = it => !q || (it.t + ' ' + it.chTitle).toLowerCase().includes(q);
  const order = chapterOrder(), off = new Set(S.settings.disabledSubjects);
  const offChs = CHAPTERS.filter(c => off.has(c.track));
  const chCard = (c, n) => {
    const its = c.items.filter(match); if (!its.length) return '';
    const p = chapterProgress(c), isCur = cc && cc.id === c.id;
    return `<div class="card" ${isCur ? 'style="border-color:var(--accent)"' : ''}><details ${q || isCur ? 'open' : ''}><summary>
      <span class="row" style="justify-content:space-between;display:inline-flex;width:calc(100% - 20px)"><span class="row" style="flex-wrap:nowrap;gap:.625rem">${chIcon(c.id)}<span>${n ? `<span class="muted">${n}.</span> ` : ''}${esc(c.title)} ${isCur ? '<span class="tag new">aktuell</span>' : ''}</span></span>
      <span class="small muted"><bdi>${esc(c.track)}</bdi> · ${p.done}/${p.total}</span></span></summary>
      <div class="bar hbar" style="margin:8px 0;--h:${(CH_ICON[c.id] || [])[1] || 170}"><i style="width:${Math.round(p.done / p.total * 100)}%"></i></div>
      ${its.map(itemLine).join('')}</details></div>`;
  };
  const nPacks = ITEMS.filter(it => itemPacks(it).length).length;
  const ordTxt = (S.settings.pruefplan ? 'wichtige Prüfungsthemen zuerst, sonst ' : '') + (S.settings.order === 'alternate' ? 'Innere Medizin und Chirurgie im Wechsel, dazwischen Querschnittsthemen' : esc(S.settings.order) + ' zuerst');
  m.innerHTML = `<h1>Themen</h1><p class="sub">${ITEMS.length} Themen in ${CHAPTERS.length} Kapiteln, gelernt in dieser Reihenfolge (${ordTxt}; änderbar in den Einstellungen). Jedes Thema fasst alle Fundstellen aus den Quellen-PDFs (Amboss-Zusammenfassung, „444“, Lernkarten, Lehrbücher, EKG-, Pharmakologie- und Rechtsskripte) zusammen. Für ${nPacks} Themen gibt es schon ein Inhaltspaket.</p>
    <input type="search" id="lf" placeholder="Themen filtern …" value="${esc(libFilter)}"><div style="height:12px"></div>
    ${order.map((c, i) => chCard(c, i + 1)).join('')}
    ${offChs.length ? `<h2>Abgewählte Fächer</h2>${offChs.map(c => chCard(c, 0)).join('')}` : ''}`;
  $('#lf').oninput = e => { libFilter = e.target.value; const pos = e.target.selectionStart; vLibrary(m); const i = $('#lf'); i.focus(); i.setSelectionRange(pos, pos); };
  m.querySelectorAll('[data-unit]').forEach(el => el.onclick = () => go('unit', el.dataset.unit));
}
function itemLine(it) {
  const st = S.units[it.id], packs = itemPacks(it);
  const nC = packs.reduce((a, c) => a + (c.flashcards || []).length, 0), nP = packs.reduce((a, c) => a + (c.pruefung || []).length, 0);
  const tief = packs.some(c => c.tiefe === 'voll') ? 'voll' : packs.length ? 'kompakt' : '';
  const tag = S.skip[it.id] ? '<span class="tag">übersprungen</span>' : st ? `<span class="tag rev">gelernt · nächste ${fmtDate(st.next)}</span>` : '<span class="tag">offen</span>';
  return `<div class="unit" data-unit="${it.id}"><span class="nm">${esc(it.t)}</span>
    <span class="row" style="flex-shrink:0">${tief ? `<span class="pk" title="Inhaltspaket: ${tief}">${nC} Karten · ${nP} Prüferfragen${tief === 'kompakt' ? ' · kompakt' : ''}</span>` : it.units.some(u => fehlt.has(u)) ? '<span class="pk">wird geladen</span>' : '<span class="pk" title="Noch kein Inhaltspaket: lerne aus den PDF-Seiten">nur PDF</span>'}${tag}</span></div>`;
}

// Erklär-Notizen: Pakete können `notes: { 'Begriff im Text': 'Erklärung' }` mitbringen.
// Das erste Vorkommen wird unterstrichen; antippen öffnet die Erklärung wie einen Kommentar unter der Zeile.
// Abkürzung (z. B. COPD, NT-proBNP): in jedem Abschnitt antippbar, nicht nur beim ersten Vorkommen
function isAbbr(k) { const up = (k.match(/[A-ZÄÖÜ]/g) || []).length; return /^[A-Za-zÄÖÜäöüß0-9₀-₉-]{2,12}$/.test(k) && up >= 2 && up * 2 >= (k.match(/[A-Za-zÄÖÜäöüß]/g) || []).length; }
// Fundstelle nur an Wortgrenzen: „SCLC“ nie mitten in „NSCLC“
function findKey(txt, k) {
  const al = c => /[A-Za-zÄÖÜäöüß0-9]/.test(c || '');
  for (let i = txt.indexOf(k); i >= 0; i = txt.indexOf(k, i + 1))
    if (!(al(k[0]) && al(txt[i - 1])) && !(al(k[k.length - 1]) && al(txt[i + k.length]))) return i;
  return -1;
}
function applyNotes(root, notes) {
  const keys = Object.keys(notes || {}).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!root || !keys.length) return 0;
  const done = new Set(), skip = '.exw, .exbox, button, .readbtn, textarea, script, style, svg, figure', ids = new Map();
  const scope = n => { const el = n.parentElement.closest('.rsec, .kp, .bite-card') || root; if (!ids.has(el)) ids.set(el, ids.size); return ids.get(el); };
  // Kurzfrage zählt eigens: ein Begriff aus dem Abschnitt ist dort noch einmal antippbar
  const tag = (k, n) => k + '\u0001' + (n.parentElement.closest('.quiz') ? 'q' : '') + (isAbbr(k) ? scope(n) : '');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const queue = []; while (walker.nextNode()) if (!walker.currentNode.parentElement.closest(skip)) queue.push(walker.currentNode);
  let n = 0;
  while (queue.length) {
    const node = queue.shift(), txt = node.nodeValue;
    const k = keys.find(x => !done.has(tag(x, node)) && findKey(txt, x) >= 0); if (!k) continue;
    done.add(tag(k, node));
    const mid = node.splitText(findKey(txt, k)), rest = mid.splitText(k.length);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'exw'; b.dataset.ex = k; b.textContent = k;
    b.setAttribute('aria-expanded', 'false'); mid.replaceWith(b); n++;
    queue.unshift(node, rest);
  }
  root.querySelectorAll('.exw').forEach(b => b.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    const host = b.closest('li, p, td, dd, .tldr, .kt') || b.parentElement, open = b.classList.contains('on');
    root.querySelectorAll('.exw.on').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-expanded', 'false'); });
    root.querySelectorAll('.exbox').forEach(x => x.remove());
    if (open) return;
    const box = document.createElement('div'); box.className = 'exbox'; box.setAttribute('role', 'note');
    box.innerHTML = `<div class="exk">${esc(b.dataset.ex)}</div><div>${notes[b.dataset.ex]}</div>`;
    host.appendChild(box); b.classList.add('on'); b.setAttribute('aria-expanded', 'true');
  });
  return n;
}
// Illustratives Bild (eigenes Inline-SVG aus dem Paket, Farben über CSS-Klassen)
function figHtml(b) {
  const q = b.quelle ? `<span class="ill-q">Quelle: ${esc(b.quelle)}${b.lizenz ? ' · ' + esc(b.lizenz) : ''}${/^https:\/\/commons\.wikimedia\.org\//.test(b.link || '') ? ` · <a href="${esc(b.link)}" target="_blank" rel="noopener">Datei</a>` : ''}</span>` : '';
  const pic = b.src ? `<button type="button" class="ill-img" data-zoom title="Antippen zum Vergrößern"><img src="${esc(b.src)}" alt="${esc(b.titel)}" loading="lazy"></button>`
    : `<div class="ill-svg" role="img" aria-label="${esc(b.titel)}">${b.svg}</div>`;
  return `<figure class="ill">${pic}<figcaption><b>${esc(b.titel)}</b> ${b.text}${q}</figcaption></figure>`;
}
// Bild groß ansehen (Tablet): antippen öffnet, antippen oder Esc schließt
document.addEventListener('click', e => {
  const z = e.target.closest && e.target.closest('[data-zoom]'); if (!z) return;
  const o = document.createElement('div'); o.className = 'ill-zoom'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Bild vergrößert');
  o.innerHTML = `<img src="${z.querySelector('img').src}" alt="">`; document.body.appendChild(o);
  const zu = () => { o.remove(); document.removeEventListener('keydown', k); }, k = ev => { if (ev.key === 'Escape') zu(); };
  o.onclick = zu; document.addEventListener('keydown', k);
});
function withFigs(c, list) {
  (c.bilder || []).forEach(b => { const i = Math.max(0, list.findIndex(s => s.h === b.abschnitt)); if (list[i]) list[i].html += figHtml(b); });
  return list;
}
// --- Häppchen-Modus: ein Schritt nach dem anderen, erst eine Frage, dann die Merksätze
let bite = { for: null };
function splitSec(html) {
  const d = document.createElement('div'); d.innerHTML = html;
  const kt = [...d.querySelectorAll('.kt')].map(e => { e.remove(); return e.innerHTML.replace(/^\s*<b>\s*Merke\s*:?\s*<\/b>\s*:?\s*/i, ''); });
  // Kurz-Ansicht: Merksätze, Tabellen und Bilder sofort, der übrige Text eingeklappt. Ohne Merksatz bleibt alles sichtbar.
  if (!kt.length) return { kt, kern: d.innerHTML, mehr: '' };
  const kern = [...d.querySelectorAll('table, figure')].filter(e => !e.parentElement.closest('table, figure')).map(e => { e.remove(); return e.outerHTML; }).join('');
  return { kt, kern, mehr: strip(d.innerHTML).trim() ? d.innerHTML : '' };
}
const lesMin = html => Math.max(1, Math.round(strip(html.replace(/<svg[\s\S]*?<\/svg>/g, '')).split(/\s+/).length / 160));
function wordsOf(s) { return new Set(strip(s).toLowerCase().match(/[a-zäöüß0-9-]{6,}/g) || []); }
// Jedem Abschnitt die Frage aus dem Paket zuordnen, die am meisten Begriffe mit ihm teilt (jede nur einmal)
function quizFor(secs, packs) {
  const pool = packs.flatMap(c => (c.mcqs || []).filter(x => typeof x.answer === 'number' && Array.isArray(x.options)).map(x => ({ t: 'mcq', x, w: wordsOf(x.q + ' ' + x.options.join(' ') + ' ' + (x.explain || '')) }))
    .concat((c.flashcards || []).map(x => ({ t: 'fc', x, w: wordsOf(x.q + ' ' + x.a) }))));
  // Heimat einer Frage = Abschnitt mit den meisten gemeinsamen Begriffen (seltene zählen mehr); aushelfen darf nur schon Gelesenes
  const used = new Set(), ws = secs.map(s => wordsOf(s.html.replace(/<svg[\s\S]*?<\/svg>/g, ''))), first = new Map();
  ws.forEach((w, i) => w.forEach(x => { if (!first.has(x)) first.set(x, i); }));
  const selten = x => 1 / ws.filter(w => w.has(x)).length, teil = (p, w) => [...p.w].filter(x => w.has(x));
  pool.forEach(p => { const t = ws.map(w => teil(p, w).reduce((a, x) => a + selten(x), 0)); p.heim = t.indexOf(Math.max(...t)); });
  return secs.map((s, i) => {
    const w = ws[i]; let best = -1, bs = 0;
    pool.forEach((p, j) => {
      if (used.has(j) || p.heim > i) return;
      // nichts abfragen, was erst in einem späteren Abschnitt erklärt wird
      for (const x of p.w) if (first.get(x) > i) return;
      const n = teil(p, w).length, sc = n + (p.t === 'mcq' ? .5 : 0) + (p.heim === i ? 100 : 0); if (n >= 2 && sc > bs) { bs = sc; best = j; } });
    if (best < 0) return null; used.add(best); return pool[best];
  });
}
// Vier Stationen: raten → kurz lesen → Fall lösen → aus dem Kopf aufschreiben. Gilt für Lektionen mit den 12 nummerierten Schritten,
// kompakte Pakete (ohne Nummern) bleiben eine einfache Folge von Abschnitten.
const STATIONEN = [['Verstehen', 1, 3], ['Patient erkennen', 4, 6], ['Entscheiden', 7, 9], ['Klinik und Prüfung', 10, 12]];
const ABRUF = [4, 6, 7, 9, 11];   // Klinik, Untersuchung, Diagnostik, Therapie, Komplikationen
function lessonSteps(secs, falls) {
  const steps = [];
  falls.forEach((f, p) => {
    const own = secs.map((s, i) => ({ k: 'lesen', i, p, nr: +(/^(\d+)\./.exec(s.h) || [])[1] || 0, abk: /^Abkürz/.test(s.h) })).filter(x => secs[x.i].p === p);
    if (own.filter(x => x.nr).length < 8) { own.forEach(x => steps.push({ ...x, st: 0 })); return; }
    STATIONEN.forEach(([, von, bis], n) => {
      const st = n + 1, fall = t => { if (f) steps.push({ k: 'fall', t, p, st }); };
      if (st === 2) fall(1);
      if (st === 3) fall(2);
      own.filter(x => x.nr ? x.nr >= von && x.nr <= bis : st === 4 && !x.abk).forEach(x => steps.push({ ...x, st }));
      if (st === 3) fall(3);
      if (st === 4) { fall(4); steps.push({ k: 'abruf', p, st, von: own.filter(x => ABRUF.includes(x.nr)).map(x => x.i) }); }
    });
  });
  return steps;
}
// Beim ersten ungelesenen Abschnitt weitermachen, samt Fallfrage direkt davor
function resumeStep(steps, rd) {
  const f = steps.findIndex(x => x.k === 'lesen' && !rd[x.i]);
  return f > 0 && steps[f - 1].k === 'fall' && steps[f - 1].st === steps[f].st ? f - 1 : Math.max(0, f);
}
const newBite = (id, i) => ({ for: id, i, ans: {}, open: {}, txt: {}, chk: {}, xp: 0, ok: 0, asked: 0, fin: false });
// Fallschritt: [Überschrift, was man sieht, Frage, Auflösung [Titel, Text, eingeklappt]]
function fallStepOf(f, t) {
  const L = f.loesung || {};
  return [['Notaufnahme', f.grund, 'Woran denkst du? Was fragst du zuerst?', [['So antwortet der Patient', f.anamnese]]],
    ['Untersuchung', f.befunde, 'Was ist deine Verdachtsdiagnose? Was ordnest du an?', [['Verdachtsdiagnose', L.diagnose], ['Labor und Bildgebung', f.diagnostik], ['Andere Möglichkeiten', L.ddx, 1]]],
    ['Entscheidung', f.diagnostik, 'Wie behandelst du? Wen rufst du an?', [['Therapie', L.therapie], ['Vorgehen Schritt für Schritt', L.vorgehen, 1]]],
    ['Fallvorstellung', 'Der Prüfer sagt: „Stellen Sie mir den Fall vor.“', 'Sprich laut: Alter und Beschwerden, Befund, Diagnose, Plan.', [['Musterlösung', L.vorstellung]]]][t - 1];
}
function biteHtml(it, secs, packs, rd, st, nC, nA, pf, steps) {
  const n = steps.length, i = Math.min(bite.i, n - 1), cleanH = h => esc(h.replace(/^\d+\.\s*/, ''));
  const mins = secs.map(s => { const x = splitSec(s.html); return lesMin(x.kt.join(' ') + ' ' + x.kern); });
  if (bite.fin) {
    const les = steps.filter(x => x.k === 'lesen'), nr = les.filter(x => rd[x.i]).length;
    return `<div class="bite"><div class="bite-done">
      <div class="ring"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg></div>
      <h2>Geschafft: ${esc(it.t)}</h2>
      <p class="muted">${nr} von ${les.length} Abschnitten gelesen${bite.asked ? ` · ${bite.ok} von ${bite.asked} Fragen richtig` : ''} · <b class="xpn">${bite.xp} Punkte</b></p>
      <div class="row" style="justify-content:center;margin-top:1rem">${st ? '' : '<button class="btn primary" id="study2">Heute gelernt</button>'}
        ${nC || nA ? `<button class="btn ${st ? 'primary' : ''}" id="uc2">Karteikarten üben</button>` : ''}${pf.length ? '<button class="btn" data-tabgo="pf">Prüferfragen</button>' : ''}
        <button class="btn ghost" id="bAgain">Nochmal von vorn</button></div></div></div>`;
  }
  const cur = steps[i], own = steps.map((x, k) => ({ x, k })).filter(o => o.x.p === cur.p);
  const left = steps.slice(i).reduce((a, x) => a + (x.k === 'lesen' ? mins[x.i] : 2), 0);
  const nav = cur.st ? `<div class="stns">${STATIONEN.map(([name], k) => { const mine = own.filter(o => o.x.st === k + 1), les = mine.filter(o => o.x.k === 'lesen'), d = les.filter(o => rd[o.x.i]).length;
    return mine.length ? `<button class="stn ${cur.st === k + 1 ? 'cur' : ''}" data-st="${k + 1}" data-bj="${mine[0].k}" title="${name}" aria-label="Station ${k + 1}: ${name}, ${d} von ${les.length} gelesen" ${cur.st === k + 1 ? 'aria-current="step"' : ''}><span class="stn-t"><b>${d === les.length ? '✓' : k + 1}</b><span>${name}</span></span><span class="stn-b"><i style="width:${Math.round(d / les.length * 100)}%"></i></span></button>` : ''; }).join('')}</div>`
    : `<div class="dots">${own.map(({ x, k }) => `<button class="dot ${rd[x.i] ? 'ok' : ''} ${k === i ? 'cur' : ''}" data-bj="${k}" title="${cleanH(secs[x.i].h)}" aria-label="Abschnitt ${k + 1}: ${cleanH(secs[x.i].h)}"></button>`).join('')}</div>`;
  let card, nextL = i === n - 1 ? 'Fertig' : 'Weiter →';
  const txt = (val, ph) => `<textarea id="bTxt" aria-label="Deine Antwort" placeholder="${ph}">${esc(val || '')}</textarea>`;
  if (cur.k === 'lesen') {
    const s = secs[cur.i], { kt, kern, mehr } = splitSec(s.html), q = quizFor(secs, packs)[cur.i], a = bite.ans[i];
    const offen = !q || rd[cur.i] || bite.open[i] || a != null, zuerst = !rd[cur.i];
    let quiz = '';
    if (q) {
      const kopf = `<div class="quiz ${zuerst ? 'vor' : ''}"><div class="quiz-h">${zuerst ? 'Erst raten – falsch ist erlaubt' : 'Kurz gecheckt'}</div><div class="qstem">${q.x.q}</div>`;
      quiz = q.t === 'mcq' ? `${kopf}
      ${q.x.options.map((o, k) => `<button class="opt ${a != null ? (k === q.x.answer ? 'right' : k === a ? 'wrong' : '') : ''}" data-qo="${k}" ${a != null ? 'disabled' : ''}>${String.fromCharCode(65 + k)}. ${o}</button>`).join('')}
      ${a != null ? `<div class="why">${a === q.x.answer ? '<b>Richtig, +10 Punkte.</b>' : '<b>Nicht ganz.</b>'} ${explainAll(q.x)}</div>` : ''}</div>` : `${kopf}
      ${a == null ? '<button class="btn small" data-qf="show">Antwort zeigen</button>'
        : `<div class="quiz-a">${q.x.a}</div>${a === 'shown' ? '<div class="row"><button class="btn small primary" data-qf="1">Wusste ich</button><button class="btn small" data-qf="0">Noch nicht</button></div>' : `<div class="why"><b>${a === 1 ? 'Stark, +10 Punkte.' : 'Kommt in den Karteikarten wieder.'}</b></div>`}`}</div>`;
    }
    if (!offen) nextL = 'Weiß ich nicht, zeigen';
    const text = offen ? `${kt.length ? `<div class="tldr"><div class="tldr-h">Das Wichtigste in 10 Sekunden</div><ul>${kt.map(k => `<li>${k}</li>`).join('')}</ul></div>` : ''}
      <div class="bite-body">${kern}${mehr ? `<details class="mehr" id="bMehr" ${bite.mehr === i ? 'open' : ''}><summary>Genauer erklären <span class="small muted">≈ ${lesMin(mehr)} Min.</span></summary>${mehr}</details>` : ''}</div>` : '';
    card = `<div class="rh"><div class="num">${cur.nr || i + 1}</div><h3>${cleanH(s.h)}</h3><span class="bmin">≈ ${mins[cur.i]} Min.</span></div>${zuerst ? quiz + text : text + quiz}`;
  } else if (cur.k === 'fall') {
    const f = packs[cur.p].fall, [h, seh, frage, los] = fallStepOf(f, cur.t), offen = bite.open[i];
    if (!offen) nextL = 'Vergleichen';
    card = `<div class="rh"><div class="num">${icon('mic', 18)}</div><h3>Dein Patient: ${h}</h3></div>
      <div class="fallbox">${seh}</div><p><b>${frage}</b></p>${txt(cur.t === 4 ? S.faelle[it.id] : bite.txt[i], 'Stichwörter schreiben oder laut sagen …')}
      ${offen ? los.filter(x => x[1]).map(([t, x, zu]) => zu ? `<details class="mehr"><summary>${t}</summary><p>${x}</p></details>` : `<div class="quiz-a"><div class="quiz-h">${t}</div>${x}</div>`).join('') : ''}`;
  } else {
    const offen = bite.open[i], pts = cur.von.map(k => ({ k, m: splitSec(secs[k].html).kt[0] })).filter(x => x.m);
    if (!offen) nextL = 'Vergleichen';
    card = `<div class="rh"><div class="num">${icon('brain', 18)}</div><h3>Alles aus dem Kopf</h3></div>
      <p>Was weißt du noch über <b>${esc(it.t)}</b>? Beschwerden, Untersuchung, Diagnostik, Therapie, Gefahren. Nicht zurückblättern.</p>${txt(bite.txt[i], 'Stichwörter genügen …')}
      ${offen ? `<div class="quiz-a"><div class="quiz-h">Hattest du das? Hake ab, was dir eingefallen ist.</div>${pts.map(({ k, m }) => `<div class="chk"><label><input type="checkbox" data-chk="${k}" ${bite.chk[k] ? 'checked' : ''}><span><b>${cleanH(secs[k].h)}:</b> ${m}</span></label>${bite.chk[k] ? '' : `<button class="btn small ghost" data-bj="${steps.findIndex(x => x.k === 'lesen' && x.i === k)}">Nachlesen</button>`}</div>`).join('')}</div>` : ''}`;
  }
  return `<div class="bite" ${cur.st ? `data-st="${cur.st}"` : ''}>
    <div class="bite-top">${nav}
      <div class="bite-meta"><span>Schritt ${i + 1} von ${n}</span><span>noch ≈ ${left} Min.</span><span id="exhint" class="exhint" hidden>Unterstrichenes antippen = Erklärung</span><span class="xpn">${bite.xp} Punkte</span></div></div>
    <article class="rsec bite-card ${(cur.k === 'lesen' ? rd[cur.i] : bite.open[i]) ? 'read' : ''}" id="biteCard">${card}</article>
    <div class="bite-nav"><button class="btn" id="bPrev" ${i ? '' : 'disabled'}>← Zurück</button>
      <button class="btn primary" id="bNext">${nextL}</button></div>
    <p class="small muted" style="text-align:center">Pfeiltasten ← → blättern · <a href="#" id="bAll">Alles ausführlich auf einer Seite lesen</a></p></div>`;
}
function bindBite(m, it, secs, packs, steps) {
  const n = steps.length, cur = steps[bite.i], rd = () => (S.read[it.id] = S.read[it.id] || {});
  const top = () => { const c = $('.bite'); if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({ block: 'start' }); };
  const stay = () => { const y = scrollY; render(); scrollTo(0, y); };
  const goI = k => { bite.i = Math.max(0, Math.min(n - 1, k)); bite.fin = false; render(); top(); };
  const q = !bite.fin && cur.k === 'lesen' ? quizFor(secs, packs)[cur.i] : null;
  const zu = !bite.fin && !bite.open[bite.i] && (cur.k !== 'lesen' || (q && !rd()[cur.i] && bite.ans[bite.i] == null));   // Auflösung noch verdeckt
  const next = () => {
    if (zu) { bite.open[bite.i] = 1; if (cur.k !== 'lesen') bite.xp += 5; return stay(); }
    if (cur.k === 'lesen' && !rd()[cur.i]) { rd()[cur.i] = 1; bite.xp += 5; save(); }
    if (bite.i < n - 1) return goI(bite.i + 1);
    secs.forEach((s, k) => { if (/^Abkürz/.test(s.h)) rd()[k] = 1; }); save();   // stehen als Antipp-Erklärung im Text, nicht als Schritt
    bite.fin = true; render(); top();
  };
  m.querySelectorAll('[data-bj]').forEach(b => b.onclick = () => goI(+b.dataset.bj));
  if ($('#bMehr')) $('#bMehr').ontoggle = e => { bite.mehr = e.target.open ? bite.i : null; };   // bleibt nach der Kurzfrage offen
  if ($('#bTxt')) $('#bTxt').oninput = e => { if (cur.t === 4) { S.faelle[it.id] = e.target.value; save(); } else bite.txt[bite.i] = e.target.value; };
  m.querySelectorAll('[data-chk]').forEach(b => b.onchange = () => { bite.chk[b.dataset.chk] = b.checked; stay(); });
  if ($('#bNext')) $('#bNext').onclick = next;
  if ($('#bPrev')) $('#bPrev').onclick = () => goI(bite.i - 1);
  if ($('#bAgain')) $('#bAgain').onclick = () => { bite = newBite(it.id, 0); render(); top(); };
  if ($('#bAll')) $('#bAll').onclick = e => { e.preventDefault(); S.settings.readMode = 'all'; save(); render(); };
  m.querySelectorAll('[data-qo]').forEach(b => b.onclick = () => { const k = +b.dataset.qo; bite.ans[bite.i] = k; bite.asked++; if (k === q.x.answer) { bite.ok++; bite.xp += 10; } stay(); });
  m.querySelectorAll('[data-qf]').forEach(b => b.onclick = () => { const v = b.dataset.qf; if (v === 'show') bite.ans[bite.i] = 'shown'; else { bite.ans[bite.i] = +v; bite.asked++; if (v === '1') { bite.ok++; bite.xp += 10; } } stay(); });
  if (!bite.fin) document.onkeydown = e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); } else if (e.key === 'ArrowLeft' && bite.i) { e.preventDefault(); goI(bite.i - 1); }
  };
}

// --- Einzelnes Thema
let unitTab = 'read', unitTabFor = null, unitTabNext = null, fallStep = 0;
function vUnit(m) {
  const it = ITEM[arg] || ITEM[UNIT_ITEM[arg]]; if (!it) return go('library');
  if (unitTabFor !== it.id) { unitTab = 'read'; unitTabFor = it.id; fallStep = 0; }
  if (it.units.some(u => fehlt.has(u))) {
    const box = t => { m.innerHTML = `<h1>${esc(it.t)}</h1><div class="card"><p>${t}</p></div>`; };
    box('Thema wird geladen …');
    Promise.all(it.units.map(packLaden)).then(() => {
      if (view !== 'unit' || (ITEM[arg] || ITEM[UNIT_ITEM[arg]]) !== it) return;
      if (!it.units.some(u => fehlt.has(u))) return render();
      box('Das Thema konnte nicht geladen werden. Prüfe deine Internetverbindung.</p><p><button class="btn primary" id="nochmal">Nochmal versuchen</button>');
      $('#nochmal').onclick = render;
    });
    return;
  }
  if (unitTabNext) { unitTab = unitTabNext; unitTabNext = null; }
  const st = S.units[it.id], packs = itemPacks(it);
  const nC = packs.reduce((a, c) => a + (c.flashcards || []).length, 0), nQ = packs.reduce((a, c) => a + (c.mcqs || []).length, 0);
  const nA = uniqCanon(it.units).reduce((a, u) => a + ankiIds(u).length, 0), cLabel = `Karteikarten (${nC}${nA ? ' + ' + nA + ' Anki' : ''})`;
  const pf = packs.flatMap(c => (c.pruefung || []).map((x, i) => ({ x, cid: canon(c.units[0]) + ':p' + i })));
  const fall = (packs.find(c => c.fall) || {}).fall;
  // Abschnitte: ausführliche Zusammenfassung, sonst die Kurzfassung als Abschnitte
  const secs = packs.flatMap((c, p) => withFigs(c, c.lecture ? c.lecture.map(s => ({ p, h: s.h, html: s.html }))
    : (c.summary || []).map(s => ({ p, h: s.h, html: `<ul>${s.points.map(p => `<li>${p}</li>`).join('')}</ul>` }))));
  const guide = [...new Set(packs.flatMap(c => c.guidelines || []))];
  const words = secs.map(s => strip(s.html.replace(/<svg[\s\S]*?<\/svg>/g, ''))).join(' ').split(/\s+/).length;
  const kurz = S.settings.readMode !== 'all' && secs.length > 1;
  const readMin = kurz ? secs.reduce((a, s) => { const x = splitSec(s.html); return a + lesMin(x.kt.join(' ') + ' ' + x.kern); }, 0) : Math.max(3, Math.round(words / 160));
  const rd = S.read[it.id] || {}, nRead = secs.filter((_, i) => rd[i]).length;
  const cleanH = h => esc(h.replace(/^\d+\.\s*/, ''));
  const upd = packs.flatMap(c => c.updates || []);
  const keyPts = packs.flatMap(c => c.lecture ? (c.summary || []) : []);
  const verified = packs.map(c => c.verified).filter(Boolean).sort().pop();
  const status = st ? `<span class="chip" style="background:var(--ok-soft);color:var(--ok)">Gelernt am ${fmtDate(st.studied)}</span><span class="chip">Nächste Wiederholung ${fmtDate(st.next)}</span>`
    : S.skip[it.id] ? '<span class="chip">Übersprungen</span>' : '<span class="chip">Noch nicht gelernt</span>';
  const tabs = [['read', 'Lesen'], ['key', 'Kurz & knapp'], ['chg', `Neu in der Leitlinie${upd.length ? ' (' + upd.length + ')' : ''}`]].filter(() => packs.length);
  if (pf.length) tabs.push(['pf', `Prüferfragen (${pf.length})`]);
  if (fall) tabs.push(['fall', 'Fall üben']);
  tabs.push(['files', 'Fundstellen & Notizen']);
  if (!tabs.some(t => t[0] === unitTab)) unitTab = tabs[0][0];
  const actions = `<div class="row" style="margin-top:.9rem">
      ${st ? `<button class="btn" id="unstudy">Als nicht gelernt markieren</button>` : `<button class="btn primary" id="study">Heute gelernt</button>`}
      ${nC || nA ? `<button class="btn" id="uc">${cLabel}</button>` : ''}${nQ ? `<button class="btn" id="uq">MCQs (${nQ})</button>` : ''}
      <button class="btn ghost small" id="skip">${S.skip[it.id] ? 'Wieder einplanen' : 'Thema überspringen'}</button>
      ${PUBLIC ? '' : '<button class="btn ghost small" id="report" title="Fehler oder veraltete Angabe in diesem Thema melden">Fehler melden</button>'}</div>`;
  let body = '';
  const biteOn = unitTab === 'read' && secs.length > 1 && S.settings.readMode !== 'all';
  const steps = biteOn ? lessonSteps(secs, packs.map(c => c.fall)) : [];
  if (biteOn && bite.for !== it.id) bite = newBite(it.id, resumeStep(steps, rd));
  if (biteOn) {
    body = biteHtml(it, secs, packs, rd, st, nC, nA, pf, steps);
  } else if (unitTab === 'read') {
    body = `<div class="reader-wrap"><div>
      <div class="callout good"><div><b>Diese Zusammenfassung vereint alle drei Quellen</b> und folgt den aktuellen Leitlinien${guide.length ? `:<span class="glist">${guide.map(g => `<span>${esc(g)}</span>`).join('')}</span>` : '. '}<span class="tag new">Neu</span> markiert, wo sich etwas gegenüber älteren Quellen geändert hat.${verified ? ` Geprüft am ${fmtDate(verified)}.` : ''} Hake jeden Abschnitt ab, wenn du ihn gelesen hast.<span id="exhint" hidden> Gepunktet unterstrichene Begriffe antippen: kurze Erklärung.</span>${secs.length > 1 ? ' <a href="#" id="bOn">Lieber in Häppchen lernen</a>' : ''}</div></div>
      <div class="reader ${S.settings.readFont === 'sans' ? 'sans' : ''}">${secs.map((s, i) => `<section class="rsec ${rd[i] ? 'read' : ''}" id="sec${i}">
        <div class="rh"><div class="num">${rd[i] ? '✓' : i + 1}</div><h3>${cleanH(s.h)}</h3></div>${s.html}
        <div class="readbtn"><button class="btn small ${rd[i] ? '' : 'primary'}" data-rd="${i}">${rd[i] ? 'Gelesen, rückgängig' : 'Abschnitt gelesen'}</button></div></section>`).join('')}</div>
      ${nRead === secs.length && secs.length && !st ? `<div class="callout good"><div><b>Alle Abschnitte gelesen.</b> Markiere das Thema als gelernt, damit die erste Wiederholung eingeplant wird. Danach: Karteikarten und Prüferfragen.<div class="row" style="margin-top:.6rem"><button class="btn primary" id="study2">Heute gelernt</button></div></div></div>` : ''}
      </div>
      <aside class="toc"><b>Inhalt · ${nRead}/${secs.length} gelesen</b><div class="bar" style="margin:.5rem 0 .6rem"><i style="width:${secs.length ? nRead / secs.length * 100 : 0}%"></i></div>
        ${secs.map((s, i) => `<a href="#sec${i}" data-toc="${i}" class="${rd[i] ? 'done' : ''}"><span class="ck">${rd[i] ? '✓' : '○'}</span><span>${cleanH(s.h)}</span></a>`).join('')}</aside></div>`;
  } else if (unitTab === 'key') {
    const kp = keyPts.length ? keyPts : packs.flatMap(c => c.summary || []);
    body = `<div class="blatt-w">
      <div class="callout key"><div>Das Wichtigste zum schnellen Wiederholen, auch am Abend vor der Prüfung.<span id="exhint" hidden> Gepunktet unterstrichene Begriffe antippen: kurze Erklärung.</span></div></div>
      ${blattHtml(kp, verified, guide, packs.flatMap(c => Object.keys(c.notes || {})))}
      <div class="row" style="justify-content:center;margin-top:1rem">${nC || nA ? `<button class="btn primary" id="uc2">Karteikarten üben</button>` : ''}${pf.length ? `<button class="btn" data-tabgo="pf">Prüferfragen</button>` : ''}</div></div>`;
  } else if (unitTab === 'chg') {
    body = `<div style="max-width:var(--readw);margin:0 auto">
      <div class="callout chg"><div>Wo ältere Quellen (auch die PDFs) veraltet sind und was die aktuelle Leitlinie stattdessen sagt.</div></div>
      ${upd.length ? upd.map(x => `<div class="chg-item">${x.text}<div class="ref">Quelle: ${esc(x.ref)}</div></div>`).join('') : '<p class="muted">Keine Änderungen vermerkt.</p>'}</div>`;
  } else if (unitTab === 'pf') {
    body = `<div style="max-width:var(--readw);margin:0 auto">
      <div class="callout key"><div>So fragen Prüfer. <b>Antworte zuerst laut</b> in ganzen Sätzen, dann klappe die Musterantwort auf. Im Bereich „Prüferfragen“ laufen sie im Wiederholungsplan mit.</div></div>
      ${pf.map(({ x }, i) => `<div class="pq"><div class="qstem"><b>${i + 1}.</b> ${x.q}</div><details class="pq-a"><summary>Musterantwort zeigen</summary><div class="pq-m">${x.a}</div></details></div>`).join('')}
      <div class="row" style="justify-content:center;margin-top:1rem"><button class="btn primary" id="pfAll">Alle als Übung starten</button></div></div>`;
  } else if (unitTab === 'fall') {
    body = fallHtml(fall, it, fallStep);
  } else {
    body = `<div class="card"><h3 style="margin-top:0">Fundstellen ${PUBLIC ? 'im Lernmaterial' : 'in deinen PDFs'}</h3><div class="small muted">${PUBLIC ? 'Seiten in den Lernunterlagen, aus denen das Thema zusammengestellt wurde (die PDFs selbst sind hier nicht enthalten).' : 'Ein Klick öffnet das PDF auf der Seite.'}</div><div class="row" style="margin-top:.6rem">${fundstellenHtml(it) || '<span class="muted">Keine Fundstellen.</span>'}</div></div>
      <div class="card"><h3 style="margin-top:0">Meine Notizen</h3><textarea id="note" placeholder="Eigene Notizen und Eselsbrücken zu diesem Thema …">${esc(S.notes[it.id] || '')}</textarea></div>
      ${packs.length ? `<div class="card"><h3 style="margin-top:0">Verwendete Quellen</h3><ul class="hy small">${[...new Set(packs.flatMap(c => c.sources || []))].map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`
        : `<div class="banner info">Für dieses Thema gibt es noch kein Inhaltspaket. Es steht trotzdem im Plan und in der Wiederholung; lerne bis dahin aus den PDF-Seiten oben.</div>`}`;
  }
  m.innerHTML = `<p style="margin:0 0 .75rem" class="small"><a href="#" id="back">← Themen</a></p>
  <div class="hero"><div class="eyebrow row" style="gap:.5rem">${chIcon(it.ch, 16)}<span><bdi>${esc(it.track)}</bdi> · <bdi>${esc(it.chTitle)}</bdi></span></div>
    <h1>${esc(it.t)}</h1>
    <div class="chips">${status}${packs.length ? `<span class="chip">≈ ${readMin} Min. ${kurz ? 'Kurz-Ansicht' : 'Lesezeit'}</span><span class="chip">${secs.length} Abschnitte</span>` : '<span class="chip">nur PDF-Fundstellen</span>'}${guide.length ? `<span class="chip">${guide.length} Leitlinie${guide.length > 1 ? 'n' : ''}</span>` : ''}</div>
    ${actions}</div>
  <div class="tabs">${tabs.map(t => `<button data-tab="${t[0]}" class="${unitTab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>
  <div id="ubody">${body}</div>`;
  const nNotes = ['read', 'key'].includes(unitTab) ? applyNotes($('#ubody'), Object.assign({}, ...packs.map(c => c.notes || {}))) : 0;
  if (nNotes && $('#exhint')) $('#exhint').hidden = false;
  m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { unitTab = b.dataset.tab; render(); });
  m.querySelectorAll('[data-tabgo]').forEach(b => b.onclick = e => { e.preventDefault(); unitTab = b.dataset.tabgo; render(); window.scrollTo(0, 0); });
  m.querySelectorAll('[data-rd]').forEach(b => b.onclick = () => {
    const i = +b.dataset.rd, r = S.read[it.id] = S.read[it.id] || {};
    if (r[i]) delete r[i]; else r[i] = 1;
    save(); const y = scrollY; render(); scrollTo(0, y);
    if (r[i] && $('#sec' + (i + 1))) $('#sec' + (i + 1)).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  m.querySelectorAll('[data-toc]').forEach(a => a.onclick = e => { e.preventDefault(); $('#sec' + a.dataset.toc).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  if (unitTab === 'fall') bindFall(m, fall, it);
  if (biteOn) bindBite(m, it, secs, packs, steps);
  if ($('#bOn')) $('#bOn').onclick = e => { e.preventDefault(); S.settings.readMode = 'bite'; bite.for = null; save(); render(); };
  if ($('#study2')) $('#study2').onclick = () => $('#study').click();
  if ($('#uc2')) $('#uc2').onclick = () => go('cards', { item: it.id });
  if ($('#pfAll')) $('#pfAll').onclick = () => go('pruefung', { item: it.id });
  $('#back').onclick = e => { e.preventDefault(); go('library'); };
  if ($('#study')) $('#study').onclick = () => { markStudied(it.id); const d = S.days[today()]; if (d && d.plan && d.plan.tasks.some(t => t.k === 'new:' + it.id)) d.done['new:' + it.id] = 1; save(); render(); toast('Erste Wiederholung: ' + fmtDate(S.units[it.id].next)); };
  if ($('#unstudy')) $('#unstudy').onclick = () => { delete S.units[it.id]; const d = S.days[today()]; if (d) delete d.done['new:' + it.id]; save(); render(); };
  $('#skip').onclick = () => { if (S.skip[it.id]) delete S.skip[it.id]; else S.skip[it.id] = 1; const d = S.days[today()]; if (d) d.plan = null; save(); render(); };
  if ($('#report')) $('#report').onclick = () => reportError(it);
  if ($('#note')) $('#note').oninput = e => { S.notes[it.id] = e.target.value; save(); };
  if ($('#uc')) $('#uc').onclick = () => go('cards', { item: it.id });
  if ($('#uq')) $('#uq').onclick = () => go('mcq', { item: it.id });
}
// Fehler melden: wird mit dem PC abgeglichen; der Server legt offene Meldungen in server/reports.json ab
function reportError(it) {
  const text = prompt('Was stimmt in „' + it.t + '“ nicht? (Abschnitt, Angabe, was richtig wäre)');
  if (!text || !text.trim()) return;
  const id = Date.now().toString(36);
  S.reports[id] = { uid: it.id, text: text.trim(), date: today(), done: false };
  save(); toast('Danke, die Meldung wird beim nächsten Inhaltsdurchgang bearbeitet.');
}

// --- Übungsfall: Schritt für Schritt aufdecken, selbst vorstellen, Musterlösung vergleichen
const FALL_STEPS = [['grund', 'Vorstellungsgrund'], ['anamnese', 'Anamnese'], ['befunde', 'Körperliche Untersuchung'], ['diagnostik', 'Labor & Bildgebung']];
function fallHtml(f, it, step) {
  const cid = canon(it.units[0]) + ':fall', rec = S.cards[cid];
  const shown = FALL_STEPS.slice(0, Math.min(step + 1, FALL_STEPS.length)).filter(([k]) => f[k]);
  const L = f.loesung || {};
  return `<div style="max-width:var(--readw);margin:0 auto">
    <div class="callout key"><div><b>${esc(f.titel || 'Übungsfall')}</b><br>Decke den Fall Schritt für Schritt auf. Überlege bei jedem Schritt, was du als Nächstes fragen oder untersuchen würdest. Am Ende stellst du den Fall vor wie in der Prüfung, laut oder schriftlich.${rec ? ` <span class="tag rev">zuletzt geübt ${fmtDate(rec.last)}</span>` : ''}</div></div>
    ${shown.map(([k, l]) => `<div class="card"><h3 style="margin-top:0">${l}</h3><div>${f[k]}</div></div>`).join('')}
    ${step < FALL_STEPS.length - 1 ? `<div class="row" style="justify-content:center"><button class="btn primary" id="fallNext">Weiter: ${FALL_STEPS[step + 1][1]} →</button></div>`
      : step === FALL_STEPS.length - 1 ? `<div class="card"><h3 style="margin-top:0">Deine Fallvorstellung</h3><p class="small muted">Beginne z. B. mit „Ich möchte Ihnen Frau/Herrn … vorstellen, … Jahre alt, die/der sich mit … vorstellt.“ Dann: Anamnese, Befunde, Verdachtsdiagnose, Differenzialdiagnosen, Diagnostik, Therapie.</p>
          <textarea id="fallTxt" style="min-height:10rem" placeholder="Hier schreiben oder laut sprechen …">${esc(S.faelle[it.id] || '')}</textarea>
          <div class="row" style="margin-top:.6rem"><button class="btn primary" id="fallShow">Musterlösung zeigen</button></div></div>`
      : `<div class="card" style="border-color:var(--ok)"><h3 style="margin-top:0">Musterlösung</h3>
          ${L.vorstellung ? `<h4>Fallvorstellung</h4><div class="pq-m">${L.vorstellung}</div>` : ''}
          ${L.diagnose ? `<h4>Verdachtsdiagnose</h4><div>${L.diagnose}</div>` : ''}
          ${L.ddx ? `<h4>Differenzialdiagnosen</h4><div>${L.ddx}</div>` : ''}
          ${L.vorgehen ? `<h4>Weiteres Vorgehen</h4><div>${L.vorgehen}</div>` : ''}
          ${L.therapie ? `<h4>Therapie</h4><div>${L.therapie}</div>` : ''}</div>
        ${S.faelle[it.id] ? `<div class="card"><h3 style="margin-top:0">Deine Vorstellung</h3><div style="white-space:pre-wrap">${esc(S.faelle[it.id])}</div></div>` : ''}
        <div class="row rates"><span class="small muted">Wie sicher warst du?</span>${[1, 2, 3, 4].map(q => `<button class="btn ${q === 1 ? 'bad' : q === 4 ? 'primary' : q === 3 ? 'ok' : ''}" data-fq="${q}">${RATE[q]}</button>`).join('')}
          <button class="btn ghost" id="fallReset">Von vorn</button></div>`}
  </div>`;
}
function bindFall(m, f, it) {
  if ($('#fallNext')) $('#fallNext').onclick = () => { fallStep++; render(); };
  if ($('#fallTxt')) $('#fallTxt').oninput = e => { S.faelle[it.id] = e.target.value; save(); };
  if ($('#fallShow')) $('#fallShow').onclick = () => { fallStep = FALL_STEPS.length; render(); };
  if ($('#fallReset')) $('#fallReset').onclick = () => { fallStep = 0; render(); };
  m.querySelectorAll('[data-fq]').forEach(b => b.onclick = () => { gradeCard(canon(it.units[0]) + ':fall', +b.dataset.fq); save(); toast('Fall gespeichert · nächste Übung ' + fmtDate(S.cards[canon(it.units[0]) + ':fall'].due)); fallStep = 0; render(); });
}

// --- Karteikarten und Prüferfragen (gleiche Wiederholungslogik)
const cardSess = { cards: null, pruefung: null };
function vCards(m, kind) {
  const isP = kind === 'pruefung', title = isP ? 'Prüferfragen' : 'Karteikarten', ids = isP ? pruefIds : cardIds;
  if (!cardSess[kind] || (arg && arg.item) || (arg && arg.fromToday)) {
    let list, label, item = null;
    if (arg && arg.item) { item = arg.item; list = uniqCanon(ITEM[item].units).flatMap(u => isP ? ids(u) : ids(u).concat(ankiIds(u))); label = ITEM[item].t; }
    else { const fc = dueOf(isP ? 'pruefung' : 'karten'); list = shuffle(fc.due).concat(fc.fresh); label = 'Heute fällig'; }
    cardSess[kind] = keepSession({ list, i: 0, show: false, label, item, graded: [], wait: {}, base: list.length, stats: { 1: 0, 2: 0, 3: 0, 4: 0 } });
    arg = null;
  }
  const s = cardSess[kind];
  if (!s.list.length) {
    m.innerHTML = `<h1>${title}</h1><div class="card"><p>${Object.keys(CONTENT).length ? `Gerade ist nichts fällig. ${title} kommen aus Themen, die du als gelernt markiert hast.` : `Noch keine ${title}: Sie kommen mit dem Inhaltspaket jedes Themas.`}</p>
      <p class="muted small">Nach Thema üben: Thema unter „Themen“ öffnen und dort ${title} wählen.</p></div>`; cardSess[kind] = null; return;
  }
  const at = i => { s.i = i; s.show = false; render(); };
  const doneN = s.list.filter((_, i) => s.graded[i]).length;
  const stripH = numStrip(s.list.map((_, i) => ({ cls: s.graded[i] ? 'r' + s.graded[i] : '', tip: (i >= s.base ? 'Wiederholung ' : 'Nr. ') + (i + 1) + (s.graded[i] ? ' · ' + RATE[s.graded[i]] : ' · noch nicht bewertet') })), s.i, `${doneN} von ${s.list.length} bewertet`,
    [['r1', RATE[1]], ['r2', RATE[2]], ['r3', RATE[3]], ['r4', RATE[4]]]);
  if (s.i >= s.list.length) {
    m.innerHTML = `<h1>${title}</h1><div class="card"><h2 style="margin-top:0">Runde abgeschlossen</h2><p>${s.list.length} · ${RATE[1]} ${s.stats[1]} · ${RATE[2]} ${s.stats[2]} · ${RATE[3]} ${s.stats[3]} · ${RATE[4]} ${s.stats[4]}</p>
      <p class="small muted">Klicke auf eine Nummer, um sie noch einmal anzusehen.</p>
      <button class="btn primary" id="again">Neue Runde</button> <button class="btn" id="home">Zurück zu Heute</button></div>${stripH}`;
    const d = S.days[today()]; if (d && d.plan && d.plan.tasks.some(t => t.k === kind) && !s.item) { d.done[kind] = 1; save(); }
    $('#again').onclick = () => { cardSess[kind] = null; go(kind); }; $('#home').onclick = () => { go('today'); cardSess[kind] = null; };
    bindStrip(m, at);
    return;
  }
  const cid = s.list[s.i], card = cardData(cid);
  if (!card) { s.list.splice(s.i, 1); return vCards(m, kind); }
  const ohne = x => x.replace(/<[^>]*>/g, ''), mehr = [...new Map(ankiMehr(cid).map(x => [ohne(x), x]))].filter(([t]) => t !== ohne(card.a)).map(([, x]) => x);
  const rec = S.cards[cid], nexts = nextStates(rec || {}, cid), rated = s.graded[s.i], shown = s.show || !!rated;
  const open = s.list.findIndex((_, i) => !s.graded[i]), last = s.i === s.list.length - 1;
  m.innerHTML = `<h1>${title}</h1><p class="sub">${esc(s.label)} · ${s.i + 1} von ${s.list.length} ${rec ? '' : '<span class="tag new">neu</span>'}${s.i >= s.base ? '<span class="tag late">Wiederholung</span>' : ''}</p>
  ${stripH}
  <div class="card flash ${rated ? 'seen' : ''}" id="fc" style="max-width:var(--readw);margin:0 auto 1rem"><div><div class="small muted" style="margin-bottom:.5rem">Thema: ${itemName(card.uid)}</div>${isP ? '<span class="tag">Prüfer fragt:</span> ' : ''}${card.anki ? '<span class="tag">Anki</span> ' : ''}${card.q}</div>${shown ? `<div class="a">${card.a}${card.ref ? `<div class="ref">${esc(card.ref)}</div>` : ''}${mehr.length ? `<details class="mehr"><summary>Mehr aus Anki (${mehr.length})</summary><ul>${mehr.map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''}</div>` : `<div class="small muted" style="margin-top:18px">${isP ? 'Antworte laut in ganzen Sätzen, dann klicken oder Leertaste' : 'Antwort überlegen, dann klicken oder Leertaste'}</div>`}</div>
  <div class="row rates">${rated ? `<span class="rated r${rated}">Bewertet mit <b>${RATE[rated]}</b></span>`
    : shown ? [[1, 'bad'], [2, ''], [3, 'ok'], [4, 'primary']].map(([q, c]) => `<button class="btn ${c}" data-q="${q}">${RATE[q]} <span class="small">${ivlText(nexts[q])}</span></button>`).join('') : `<button class="btn primary" id="flip">${isP ? 'Musterantwort zeigen' : 'Antwort zeigen'}</button>`}</div>
  ${stepRow(s.i > 0, !last || open < 0, last && open < 0 ? 'Fertig' : 'Weiter', rated && open >= 0 ? `Weiter bei ${open + 1}` : '')}
  <p class="small muted" style="text-align:center"><a href="#" id="lect">Lektion öffnen</a></p>`;
  const flip = () => { s.show = true; render(); };
  bindStrip(m, at); bindSteps(m, s.i, at, open);
  $('#fc').onclick = () => { if (!shown) flip(); };
  if ($('#flip')) $('#flip').onclick = flip;
  m.querySelectorAll('[data-q]').forEach(b => b.onclick = () => grade(+b.dataset.q));
  $('#lect').onclick = e => { e.preventDefault(); go('unit', UNIT_ITEM[card.uid]); };
  function grade(q) {
    if (s.graded[s.i]) return;
    const n = gradeCard(cid, q, true);
    s.graded[s.i] = q; s.stats[q]++;
    if (n.min) { s.wait[s.list.length] = Date.now() + n.min * 60000; s.list.push(cid); }
    s.i = nextCard(s); s.show = false; save(); render();
  }
  document.onkeydown = e => {
    if (view !== kind || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); if (!shown) flip(); }
    else if (e.key === 'ArrowLeft' && s.i > 0) at(s.i - 1);
    else if (e.key === 'ArrowRight' && (!last || open < 0)) at(s.i + 1);
    else if (shown && !rated && /^[1-4]$/.test(e.key)) grade(+e.key);
  };
}

// --- Nummernleiste + Zurück/Weiter, gemeinsam für Karten und MCQs
let sidN = 0;
const sessions = {};
function keepSession(s) { s.sid = ++sidN; sessions[s.sid] = s; return s; }
// wie Anki: abgelaufene Lernschritte zuerst, dann die übrigen Karten, zuletzt wartende Lernkarten vorziehen
function nextCard(s) {
  const w = i => s.wait[i] || 0, open = s.list.map((_, i) => i).filter(i => !s.graded[i]);
  const learn = open.filter(w).sort((a, b) => w(a) - w(b)), rest = open.filter(i => !w(i));
  if (learn.length && (w(learn[0]) <= Date.now() || !rest.length)) return learn[0];
  return rest.length ? (rest.find(i => i > s.i) ?? rest[0]) : s.list.length;
}
function nextOpen(list, from, isDone) {
  for (let i = from + 1; i < list.length; i++) if (!isDone(i)) return i;
  for (let i = 0; i < list.length; i++) if (!isDone(i)) return i;
  return list.length;
}
function numStrip(cells, cur, info, legend) {
  const n = cells.filter(c => c.cls).length;
  return `<div class="numbox"><div class="numhead"><b>${info}</b><span class="numleg">${legend.map(([c, l]) => `<span><i class="${c}"></i>${l}</span>`).join('')}</span></div>
    <div class="bar numbar"><i style="width:${cells.length ? n / cells.length * 100 : 0}%"></i></div>
    <div class="nums" role="group" aria-label="Zu Nummer springen">${cells.map((c, i) => `<button class="num ${c.cls}${i === cur ? ' cur' : ''}" data-num="${i}" title="${c.tip}" aria-label="${c.tip}"${i === cur ? ' aria-current="true"' : ''}>${i + 1}</button>`).slice(Math.max(0, cur - 100), cur + 100).join('')}</div></div>`;   // nur die Umgebung: über 1000 Knöpfe bremsen das Tablet
}
function bindStrip(m, at) {
  const box = m.querySelector('.nums'), c = m.querySelector('.num.cur');
  if (box && c) box.scrollTop = c.offsetTop - box.offsetTop - box.clientHeight / 2 + c.offsetHeight / 2;
  m.querySelectorAll('[data-num]').forEach(b => b.onclick = () => at(+b.dataset.num));
}
function stepRow(prev, next, nextLabel, resume) {
  return `<div class="steps"><button class="btn step" id="prevq" ${prev ? '' : 'disabled'}>‹ Zurück</button>${resume ? `<button class="btn primary step" id="resume">${resume}</button>` : ''}<button class="btn step" id="nextq" ${next ? '' : 'disabled'}>${nextLabel} ›</button></div>`;
}
function bindSteps(m, i, at, open) {
  m.querySelector('#prevq').onclick = () => at(i - 1);
  m.querySelector('#nextq').onclick = () => at(i + 1);
  const r = m.querySelector('#resume'); if (r) r.onclick = () => at(open);
}

// --- MCQs
let quiz = null, lastQuiz = null;
function vMcq(m) {
  if (arg && arg.item) { startQuiz(allMcqs(ITEM[arg.item].units), ITEM[arg.item].t, false); arg = null; }
  else if (arg && arg.fromToday) { arg = null; const p = todayPlan().plan.tasks.find(t => t.type === 'mcq'); startQuiz(pickDaily(p ? p.n : S.settings.mcqPerDay), 'MCQs von heute', true); }
  if (!quiz) return mcqHome(m);
  const z = quiz, isDone = i => z.ans[i] != null, nAns = z.list.filter((_, i) => isDone(i)).length;
  const at = i => { z.i = i; render(); };
  const stripH = numStrip(z.list.map((_, i) => ({ cls: isDone(i) ? (z.ok[i] ? 'right' : 'wrong') : '', tip: 'Frage ' + (i + 1) + (isDone(i) ? (z.ok[i] ? ' · richtig' : ' · falsch') : ' · noch offen') })), z.i, `${nAns} von ${z.list.length} beantwortet`,
    [['right', 'Richtig'], ['wrong', 'Falsch']]);
  if (z.i >= z.list.length) {
    const pct = nAns ? Math.round(z.right / nAns * 100) : 0;
    const bad = z.list.map((x, i) => [i, x]).filter(([i]) => isDone(i) && !z.ok[i]);
    m.innerHTML = `<h1>MCQs</h1><div class="card"><h2 style="margin-top:0">${z.right}/${nAns} richtig (${pct} %)</h2>
      ${bad.length ? `<p>Falsch beantwortete Fragen kommen morgen zuerst wieder. Zum Nachsehen anklicken:</p>${bad.map(([i, x]) => `<div class="hit wrongq" data-num="${i}"><span class="num wrong">${i + 1}</span><span>${esc(strip(x.q.q).slice(0, 120))}</span></div>`).join('')}` : nAns ? '<p>Alles richtig.</p>' : '<p>Keine Frage beantwortet.</p>'}
      <p class="small muted">Klicke unten auf eine Nummer, um die Frage noch einmal zu sehen.</p>
      <button class="btn primary" id="mh">Weitere Fragen</button> <button class="btn" id="home">Zurück zu Heute</button></div>${stripH}`;
    bindStrip(m, at);
    if (z.daily) { const d = S.days[today()]; if (d) { d.done.mcq = 1; save(); } }
    $('#mh').onclick = () => { quiz = null; go('mcq'); }; $('#home').onclick = () => { go('today'); quiz = null; };
    return;
  }
  const it = z.list[z.i], q = it.q, ans = z.ans[z.i] == null ? null : z.ans[z.i], order = z.order[z.i];
  const multi = Array.isArray(q.answer), isRight = oi => multi ? q.answer.includes(oi) : oi === q.answer;
  const chosen = oi => ans != null && (multi ? ans.includes(oi) : ans === oi);
  const sel = z.sels[z.i] = z.sels[z.i] || [], open = z.list.findIndex((_, i) => !isDone(i)), last = z.i === z.list.length - 1;
  m.innerHTML = `<h1>MCQs</h1><p class="sub">${esc(z.label)} · Frage ${z.i + 1} von ${z.list.length} · ${z.right}/${nAns} richtig</p>
  ${stripH}
  <div class="card" style="max-width:var(--readw);margin:0 auto .9rem"><div class="qstem">${q.q}</div>
  ${multi ? `<div class="banner info small" style="margin:.4rem 0">Mehrere Antworten können richtig sein: wähle <b>alle</b> richtigen aus und klicke dann auf <b>Antwort prüfen</b>.</div>` : ''}
  ${order.map((oi, pos) => {
    let cls = '', why = '';
    if (ans != null) { if (isRight(oi)) cls = 'right'; else if (chosen(oi)) cls = 'wrong'; const ex = explainFor(q, oi), verdict = isRight(oi) ? 'Richtig.' : 'Falsch.';
      why = `<div class="why"><b>${verdict}</b> ${ex}</div>`; }
    else if (multi && sel.includes(oi)) cls = 'sel';
    return `<button class="opt ${cls}" data-o="${oi}" ${ans != null ? 'disabled' : ''}>${multi ? `<span class="cb${(ans != null ? chosen(oi) : sel.includes(oi)) ? ' on' : ''}"></span>` : ''}${String.fromCharCode(65 + pos)}. ${q.options[oi]}${why}</button>`;
  }).join('')}
  ${multi && ans == null ? `<div class="row" style="margin-top:10px"><button class="btn primary" id="chk" ${sel.length ? '' : 'disabled'}>Antwort prüfen</button></div>` : ''}
  ${ans != null && typeof q.explain === 'string' && q.explain ? `<div class="banner info" style="margin-top:10px"><b>Erklärung:</b> ${q.explain}</div>` : ''}
  ${ans != null ? `${q.point ? `<div class="banner info" style="margin-top:10px"><b>Merke:</b> ${q.point}</div>` : ''}<div class="ref">${q.ref ? 'Quelle: ' + esc(q.ref) + ' · ' : ''}Thema: <a href="#" id="lect">${itemName(it.uid)}</a></div>` : '<p class="small muted">Wähle eine Antwort, dann siehst du die Erklärung zu jeder Option.</p>'}
  </div>
  ${stepRow(z.i > 0, !last || open < 0, last && open < 0 ? 'Fertig' : 'Weiter', ans != null && open >= 0 && nextOpen(z.list, z.i, isDone) !== z.i + 1 ? `Weiter bei ${nextOpen(z.list, z.i, isDone) + 1}` : '')}
  <p style="text-align:center"><a href="#" id="quit">Runde beenden</a></p>`;
  bindStrip(m, at); bindSteps(m, z.i, at, nextOpen(z.list, z.i, isDone));
  const submit = a => {
    if (z.ans[z.i] != null) return;
    z.ans[z.i] = a;
    const ok = multi ? a.length === q.answer.length && a.every(x => q.answer.includes(x)) : a === q.answer;
    gradeMcq(it.id, ok);
    z.ok[z.i] = ok; if (ok) z.right++;
    save(); render();
  };
  m.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    const oi = +b.dataset.o;
    if (!multi) return submit(oi);
    z.sels[z.i] = sel.includes(oi) ? sel.filter(x => x !== oi) : sel.concat(oi); render();
  });
  if ($('#chk')) $('#chk').onclick = () => submit(sel.slice());
  $('#quit').onclick = e => { e.preventDefault(); z.i = z.list.length; render(); };
  if ($('#lect')) $('#lect').onclick = e => { e.preventDefault(); go('unit', UNIT_ITEM[it.uid]); };
  document.onkeydown = e => {
    if (view !== 'mcq' || !quiz || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowLeft' && z.i > 0) at(z.i - 1);
    else if (e.key === 'ArrowRight' && (!last || open < 0)) at(z.i + 1);
  };
}
function pickDaily(n) { return dueMcqs().slice(0, n); }
function startQuiz(list, label, daily) {
  quiz = keepSession({ list: daily ? list : shuffle(list), i: 0, right: 0, ans: [], ok: [], sels: [], label, daily });
  // Reihenfolge behalten, wenn Optionen aufeinander verweisen („alle genannten“, „A und B“ …)
  quiz.order = quiz.list.map(it => optionOrder(it.q, shuffle));
}
function mcqHome(m) {
  const runde = Math.max(S.settings.mcqPerDay, mcqAnzahl(capacity(today()), today()));
  const studied = dueMcqs(), all = allMcqs(Object.keys(CONTENT));
  const wrong = all.filter(x => S.mcq[x.id] && !S.mcq[x.id].lastOk);
  const chs = CHAPTERS.filter(c => c.items.some(it => itemPacks(it).some(p => (p.mcqs || []).length)));
  const attempted = Object.values(S.mcq), acc = attempted.length ? Math.round(attempted.reduce((a, r) => a + r.ok, 0) / attempted.reduce((a, r) => a + r.n, 0) * 100) : null;
  m.innerHTML = `<h1>MCQs</h1><p class="sub">${all.length} Fragen vorhanden · ${attempted.length} bearbeitet${acc != null ? ` · Trefferquote ${acc} %` : ''}. Lösung und Erklärung zu jeder Option erscheinen erst nach deiner Wahl.</p>
  ${lastQuiz && lastQuiz.i < lastQuiz.list.length ? `<div class="card row" style="justify-content:space-between"><span><b>Runde fortsetzen</b><span class="small muted" style="display:block">${esc(lastQuiz.label)} · Frage ${lastQuiz.i + 1} von ${lastQuiz.list.length}</span></span><button class="btn primary" id="cont">Fortsetzen</button></div>` : ''}
  <div class="grid g2">
    <div class="card"><b>Tagesrunde</b><p class="small muted">${studied.length ? 'Heute fällige Fragen aus gelernten Themen, falsch beantwortete zuerst.' : 'Heute ist keine Frage fällig.'}</p><button class="btn primary" id="d" ${studied.length ? '' : 'disabled'}>Starten (${Math.min(studied.length, runde)})</button></div>
    <div class="card"><b>Fehler wiederholen</b><p class="small muted">Fragen, deren letzte Antwort falsch war.</p><button class="btn" id="w" ${wrong.length ? '' : 'disabled'}>Starten (${wrong.length})</button></div>
    <div class="card"><b>Gemischter Test</b><p class="small muted">Zufällige Mischung aus allen Themen mit Fragen.</p><div class="row"><input type="number" id="en" value="50" min="5" style="width:80px"><button class="btn" id="e" ${all.length ? '' : 'disabled'}>Starten</button></div></div>
    <div class="card"><b>Nach Kapitel</b><div class="row" style="margin-top:6px">${chs.map(c => `<button class="btn small" data-c="${c.id}">${chIcon(c.id, 14)}${esc(c.title)}</button>`).join('') || '<span class="muted small">Noch keine Fragenpakete.</span>'}</div></div>
  </div>`;
  if ($('#cont')) $('#cont').onclick = () => { quiz = lastQuiz; go('mcq'); };
  $('#d').onclick = () => { startQuiz(pickDaily(runde), 'Tagesrunde', true); go('mcq'); };
  $('#w').onclick = () => { startQuiz(wrong, 'Fehler wiederholen', false); go('mcq'); };
  $('#e').onclick = () => { startQuiz(shuffle(all).slice(0, +$('#en').value || 50), 'Gemischter Test', false); go('mcq'); };
  m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = CHAPTER[b.dataset.c]; startQuiz(allMcqs(c.items.flatMap(it => it.units)), c.title, false); go('mcq'); });
}

// --- Prüfungssimulation: Fall vorstellen (mit Timer), danach 5 Prüferfragen, am Ende Selbstbewertung.
// Prüfungstag (§ 37 ÄApprO): Praxis 20 min (Befunde erst auf Nachfrage), Bericht 30 min (Rest der Akte), Fachgespräch 60 min gemischt
const BERICHT = 'Anamnese:\n\nDiagnose:\n\nPrognose:\n\nBehandlungsplan:\n\nEpikrise:\n';
const packQs = packs => packs.flatMap(c => (c.pruefung || []).map((x, i) => ({ x, cid: canon(c.units[0]) + ':p' + i })));
// je eine Frage aus Notfall, Pharmakologie, Bildgebung, Recht und dem anderen großen Fach
function mixedQs(it) {
  const other = it.track === 'Chirurgie' ? 'Innere Medizin' : 'Chirurgie';
  return [x => x.chTitle === 'Notfall- und Intensivmedizin', x => x.chTitle === 'Pharmakologie', x => x.chTitle === 'Diagnostik und Radiologie', x => x.chTitle === 'Recht und Berufskunde', x => x.track === other]
    .flatMap(ok => shuffle(ITEMS.filter(x => x.id !== it.id && ok(x)).flatMap(x => packQs(itemPacks(x)).map(q => ({ ...q, t: x.t })))).slice(0, 1));
}
let sim = null, simTimer = 0;
function simRunning() { return view === 'sim' && sim && sim.phase !== 'ende'; }
function stopSimTimer() { clearInterval(simTimer); simTimer = 0; }
function simPool(onlyStudied) {
  const ids = onlyStudied ? studiedIds() : ITEMS.map(it => it.id);
  return ids.map(id => ITEM[id]).filter(it => it && itemPacks(it).some(p => p.fall));
}
function vSim(m) {
  stopSimTimer();
  if (!sim) {
    const nS = simPool(true).length, nA = simPool(false).length;
    m.innerHTML = `<h1>Prüfungssimulation</h1><p class="sub">Wie in der Kenntnisprüfung: Du bekommst einen Patientenfall und stellst ihn vor. Danach stellt „der Prüfer“ fünf Fragen zum Thema. Zum Schluss vergleichst du mit der Musterlösung und bewertest dich selbst.</p>
    <div class="card"><div class="row"><label>Dauer der Fallvorstellung <input type="number" id="simMin" min="3" max="60" value="${S.settings.simMin}" style="width:70px"> Min.</label></div>
      <div class="row" style="margin-top:.8rem"><button class="btn primary" id="simS" ${nS ? '' : 'disabled'}>Fall aus gelernten Themen (${nS})</button><button class="btn" id="simA" ${nA ? '' : 'disabled'}>Fall aus allen Themen (${nA})</button></div>
      ${!nA ? '<p class="small muted">Noch keine Themen mit Übungsfall vorhanden.</p>' : ''}</div>
    <div class="card"><b>Ganzer Prüfungstag</b><p class="small">Wie im neuen § 37 ÄApprO, etwa 2 Stunden: <b>20 Min.</b> Anamnese und Untersuchung (Befunde siehst du erst, wenn du danach gefragt hast), <b>30 Min.</b> Bericht schreiben, <b>60 Min.</b> Fachgespräch mit 10 Fragen aus mehreren Fächern.</p>
      <div class="row"><button class="btn primary" id="simTag" ${nA ? '' : 'disabled'}>Prüfungstag starten</button></div></div>
    <div class="card"><b>Tipps für den Ablauf</b><ul class="hy small"><li>Sprich laut und in ganzen Sätzen, wie vor der Prüfungskommission.</li><li>Gliederung: Patient, Vorstellungsgrund, Anamnese, Befunde, Verdachtsdiagnose, Differenzialdiagnosen, Diagnostik, Therapie.</li><li>Formulierungshilfen findest du unter „Vorlagen“.</li></ul></div>`;
    $('#simMin').onchange = e => { S.settings.simMin = Math.max(3, Math.min(60, +e.target.value || 15)); save(); };
    const startSim = (only, tag) => { const pool = simPool(only); const it = pool[Math.floor(Math.random() * pool.length)]; const packs = itemPacks(it), fall = packs.find(p => p.fall).fall;
      const qs = shuffle(packQs(packs)).slice(0, 5).concat(tag ? mixedQs(it) : []);
      sim = { it: it.id, fall, qs, tag, step: 0, phase: 'fall', end: Date.now() + (tag ? 20 : S.settings.simMin) * 60000, text: '', qi: 0, show: false, grades: [] }; render(); };
    $('#simS').onclick = () => startSim(true); $('#simA').onclick = () => startSim(false); $('#simTag').onclick = () => startSim(false, true);
    return;
  }
  const it = ITEM[sim.it], f = sim.fall, L = f.loesung || {};
  const clock = () => { const s = Math.max(0, Math.round((sim.end - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const tick = () => { simTimer = setInterval(() => { const el = $('#clk'); if (!el || view !== 'sim') return stopSimTimer(); el.textContent = clock(); if (Date.now() >= sim.end) { el.textContent = 'Zeit ist um'; el.classList.add('bad'); } }, 1000); };
  const uhr = t => `<div class="card row" style="justify-content:space-between"><b>${t}</b><span class="tag late clock" id="clk">${clock()}</span></div>`;
  const next = (phase, min) => { sim.phase = phase; sim.qi = 0; if (min) sim.end = Date.now() + min * 60000; render(); window.scrollTo(0, 0); };
  const quit = () => { sim = null; render(); };
  if (sim.tag && sim.phase === 'fall') {
    const st = FALL_STEPS.slice(0, 3).filter(([k]) => f[k]), more = st[sim.step + 1];
    m.innerHTML = `<h1>Prüfungstag</h1>${uhr('Station 1 von 3: Anamnese und Untersuchung')}
      ${st.slice(0, sim.step + 1).map(([k, l]) => `<div class="card"><h3 style="margin-top:0">${l}</h3>${f[k]}</div>`).join('')}
      <div class="card"><p>${more ? `Sprich laut: ${more[0] === 'anamnese' ? 'Stell dich vor und stelle alle Fragen der Anamnese.' : 'Erkläre jeden Schritt der Untersuchung: was du tust, was du suchst und warum.'} Decke erst danach auf.` : 'Fasse kurz zusammen und erkläre dem Patienten in einfachen Worten, wie es weitergeht.'}</p>
      <div class="row"><button class="btn primary" id="simDone">${more ? 'Aufdecken: ' + more[1] : 'Weiter zum Bericht'}</button><button class="btn ghost" id="simQuit">Abbrechen</button></div></div>`;
    tick();
    $('#simDone').onclick = () => { if (more) { sim.step++; render(); } else { sim.text = BERICHT; next('bericht', 30); } };
    $('#simQuit').onclick = quit;
    return;
  }
  if (sim.phase === 'bericht') {
    m.innerHTML = `<h1>Prüfungstag</h1>${uhr('Station 2 von 3: Bericht schreiben')}
      ${FALL_STEPS.filter(([k]) => f[k]).map(([k, l]) => `<div class="card"><details ${k === 'diagnostik' ? 'open' : ''}><summary><b>${l}</b></summary>${f[k]}</details></div>`).join('')}
      <div class="card"><label for="simTxt"><b>Ihr Bericht</b></label><p class="small muted">Der Bericht wird mitbewertet, auch Aufbau und Verständlichkeit.</p><textarea id="simTxt" style="min-height:20rem">${esc(sim.text)}</textarea>
      <div class="row" style="margin-top:.6rem"><button class="btn primary" id="simDone">Bericht abgeben, zum Fachgespräch</button><button class="btn ghost" id="simQuit">Abbrechen</button></div></div>`;
    tick();
    $('#simTxt').oninput = e => { sim.text = e.target.value; };
    $('#simDone').onclick = () => next(sim.qs.length ? 'fragen' : 'ende', 60);
    $('#simQuit').onclick = quit;
    return;
  }
  if (sim.phase === 'fall') {
    m.innerHTML = `<h1>Prüfungssimulation</h1><div class="card row" style="justify-content:space-between"><b>Fall: Bitte stellen Sie den Patienten vor.</b><span class="tag late clock" id="clk">${clock()}</span></div>
      ${FALL_STEPS.filter(([k]) => f[k]).map(([k, l]) => `<div class="card"><h3 style="margin-top:0">${l}</h3>${f[k]}</div>`).join('')}
      <div class="card"><h3 style="margin-top:0">Ihre Fallvorstellung</h3><textarea id="simTxt" style="min-height:12rem" placeholder="Laut sprechen und/oder Stichpunkte notieren …">${esc(sim.text)}</textarea>
      <div class="row" style="margin-top:.6rem"><button class="btn primary" id="simDone">Fertig, weiter zu den Prüferfragen</button><button class="btn ghost" id="simQuit">Abbrechen</button></div></div>`;
    $('#simTxt').oninput = e => { sim.text = e.target.value; };
    tick();
    $('#simDone').onclick = () => next(sim.qs.length ? 'fragen' : 'ende');
    $('#simQuit').onclick = quit;
    return;
  }
  if (sim.phase === 'fragen') {
    const q = sim.qs[sim.qi];
    m.innerHTML = `${sim.tag ? `<h1>Prüfungstag</h1>${uhr('Station 3 von 3: Fachgespräch')}` : '<h1>Prüfungssimulation</h1>'}<p class="sub">Prüferfrage ${sim.qi + 1} von ${sim.qs.length} · ${q.t ? 'anderes Fach: ' + esc(q.t) : 'Thema bleibt verborgen bis zum Schluss'}</p>
      <div class="card flash" style="max-width:var(--readw);margin:0 auto 1rem"><div><span class="tag">Prüfer fragt:</span> ${q.x.q}</div>${sim.show ? `<div class="a">${q.x.a}</div>` : '<div class="small muted" style="margin-top:18px">Antworten Sie laut, dann aufdecken.</div>'}</div>
      <div class="row rates">${sim.show ? [1, 2, 3, 4].map(n => `<button class="btn ${n === 1 ? 'bad' : n === 4 ? 'primary' : n === 3 ? 'ok' : ''}" data-sq="${n}">${RATE[n]}</button>`).join('') : '<button class="btn primary" id="simFlip">Musterantwort zeigen</button>'}</div>`;
    if (sim.tag) tick();
    if ($('#simFlip')) $('#simFlip').onclick = () => { sim.show = true; render(); };
    m.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => { const g = +b.dataset.sq; sim.grades[sim.qi] = g; gradeCard(q.cid, g); save(); sim.show = false; sim.qi++; if (sim.qi >= sim.qs.length) sim.phase = 'ende'; render(); });
    return;
  }
  const avg = sim.grades.length ? sim.grades.reduce((a, b) => a + b, 0) / sim.grades.length : 0;
  m.innerHTML = `<h1>Prüfungssimulation</h1><div class="card"><h2 style="margin-top:0">Thema: ${esc(it.t)}</h2>
      <p>${sim.grades.length ? `Prüferfragen: ${sim.grades.map(g => RATE[g]).join(' · ')} (Durchschnitt ${avg.toFixed(1)} von 4)` : ''}</p></div>
    <div class="card" style="border-color:var(--ok)"><h3 style="margin-top:0">Musterlösung zum Fall</h3>
      ${L.vorstellung ? `<h4>Fallvorstellung</h4><div class="pq-m">${L.vorstellung}</div>` : ''}${L.diagnose ? `<h4>Verdachtsdiagnose</h4><div>${L.diagnose}</div>` : ''}${L.ddx ? `<h4>Differenzialdiagnosen</h4><div>${L.ddx}</div>` : ''}${L.vorgehen ? `<h4>Weiteres Vorgehen</h4><div>${L.vorgehen}</div>` : ''}${L.therapie ? `<h4>Therapie</h4><div>${L.therapie}</div>` : ''}</div>
    ${sim.text ? `<div class="card"><h3 style="margin-top:0">${sim.tag ? 'Ihr Bericht' : 'Ihre Vorstellung'}</h3><div style="white-space:pre-wrap">${esc(sim.text)}</div></div>` : ''}
    <div class="row rates"><span class="small muted">Wie gut war ${sim.tag ? 'der Bericht' : 'die Fallvorstellung'}?</span>${[1, 2, 3, 4].map(n => `<button class="btn" data-fg="${n}">${RATE[n]}</button>`).join('')}</div>
    <div class="row" style="justify-content:center;margin-top:1rem"><button class="btn primary" id="simNew">Neue Simulation</button><button class="btn" id="simOpen">Thema öffnen</button></div>`;
  m.querySelectorAll('[data-fg]').forEach(b => b.onclick = () => { gradeCard(canon(it.units[0]) + ':fall', +b.dataset.fg); if (sim.text) S.faelle[it.id] = sim.text; save(); toast('Bewertung gespeichert'); });
  $('#simNew').onclick = () => { sim = null; render(); };
  $('#simOpen').onclick = () => { const id = sim.it; sim = null; go('unit', id); };
}

// --- Vorlagen (Fallvorstellung, Anamnese, Untersuchung, Arztbrief)
function vVorlagen(m) {
  const V = window.KP_VORLAGEN || [];
  m.innerHTML = `<h1>Vorlagen</h1><p class="sub">Feste Abläufe und Formulierungen für die mündlich-praktische Prüfung. Lies sie laut, bis sie automatisch sitzen.</p>
    ${V.map(v => `<div class="card"><details><summary><b>${esc(v.titel)}</b></summary><div style="margin-top:.6rem">${v.html}</div></details></div>`).join('') || '<p class="muted">Keine Vorlagen gefunden.</p>'}`;
}

// --- Suche
let searchQ = '';
function buildIndex() {
  const idx = [];
  for (const it of ITEMS) idx.push({ kind: 'Thema', text: it.t + ' ' + it.chTitle, title: it.t, sub: esc(it.chTitle), go: ['unit', it.id] });
  for (const [uid, c] of Object.entries(CONTENT)) {
    if (canon(uid) !== uid) continue;
    const iid = UNIT_ITEM[uid], nm = itemName(uid);
    (c.lecture || []).forEach(s => idx.push({ kind: 'Abschnitt', text: s.h + ' ' + strip(s.html), title: strip(s.h), sub: nm, go: ['unit', iid] }));
    (c.summary || []).forEach(s => s.points.forEach(p => idx.push({ kind: 'Kurz & knapp', text: s.h + ' ' + strip(p), title: strip(p), sub: nm + ' › ' + esc(s.h), go: ['unit', iid] })));
    (c.updates || []).forEach(x => idx.push({ kind: 'Leitlinie neu', text: strip(x.text) + ' ' + x.ref, title: strip(x.text), sub: nm, go: ['unit', iid] }));
    (c.flashcards || []).forEach(f => idx.push({ kind: 'Karteikarte', text: strip(f.q) + ' ' + strip(f.a), title: strip(f.q) + ' — ' + strip(f.a), sub: nm, go: ['cards', { item: iid }] }));
    (c.pruefung || []).forEach(f => idx.push({ kind: 'Prüferfrage', text: strip(f.q) + ' ' + strip(f.a), title: strip(f.q), sub: nm, go: ['pruefung', { item: iid }] }));
    (c.mcqs || []).forEach(q => idx.push({ kind: 'MCQ', text: strip(q.q) + ' ' + q.options.join(' ') + ' ' + strip(explainAll(q)), title: strip(q.q), sub: nm, go: ['mcq', { item: iid }] }));
  }
  for (const [iid, n] of Object.entries(S.notes)) if (n && ITEM[iid]) idx.push({ kind: 'Meine Notiz', text: n, title: n.slice(0, 160), sub: itemName(iid), go: ['unit', iid] });
  TIPS.forEach(t => idx.push({ kind: 'Tipp', text: t.title + ' ' + strip(t.body), title: t.title, sub: 'Lerntipps', go: ['tips'] }));
  (window.KP_VORLAGEN || []).forEach(v => idx.push({ kind: 'Vorlage', text: v.titel + ' ' + strip(v.html), title: v.titel, sub: 'Vorlagen', go: ['vorlagen'] }));
  return idx;
}
function vSearch(m) {
  m.innerHTML = `<h1>Suche</h1><p class="sub">Durchsucht Themen, Zusammenfassungen, Leitlinien-Neuerungen, Karteikarten, Prüferfragen, MCQs (mit Erklärungen), deine Notizen, Vorlagen und Tipps, sofort.</p>
  <input type="search" id="q" placeholder="z. B. CURB-65, Wells-Score, Appendizitis, Herzinsuffizienz …" value="${esc(searchQ)}" autofocus>
  <div class="row small" style="margin:10px 0" id="ext"></div><div class="card" id="res"></div>`;
  const idx = buildIndex();
  const run = () => {
    const q = searchQ.trim().toLowerCase(), terms = q.split(/\s+/).filter(Boolean);
    $('#ext').innerHTML = q ? `<span class="muted">In verlässlichen Quellen nachschlagen:</span> ${[['AWMF-Leitlinien', 'https://register.awmf.org/de/suche#keywords='], ['DocCheck Flexikon', 'https://flexikon.doccheck.com/de/Spezial:Suche?q='], ['Gelbe Liste', 'https://www.gelbe-liste.de/suche?term='], ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/?term=']].map(([n, u]) => `<a href="${u}${encodeURIComponent(searchQ.trim())}" target="_blank" rel="noopener">${n}</a>`).join(' · ')}` : '';
    if (!terms.length) { $('#res').innerHTML = '<p class="muted">Suchbegriff eingeben.</p>'; return; }
    const hits = idx.filter(x => { const t = x.text.toLowerCase(); return terms.every(w => t.includes(w)); }).slice(0, 80);
    const hl = s => { let h = esc(s); for (const w of terms) h = h.replace(new RegExp('(' + esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); return h; };
    $('#res').innerHTML = hits.length ? hits.map((x, i) => `<div class="hit" data-i="${i}"><span class="tag">${x.kind}</span> <span>${hl(x.title.slice(0, 220))}</span><div class="small muted">${x.sub}</div></div>`).join('') : '<p class="muted">Keine Treffer in deinen Inhalten. Versuch es mit den Links oben.</p>';
    $('#res').querySelectorAll('.hit').forEach(el => el.onclick = () => { const g = hits[+el.dataset.i].go; go(g[0], g[1]); });
  };
  $('#q').oninput = e => { searchQ = e.target.value; run(); };
  run(); $('#q').focus();
}

// --- Lerntipps
function vTips(m) {
  const cats = [...new Set(TIPS.map(t => t.cat))];
  m.innerHTML = `<h1>Lern- und Prüfungstipps</h1><p class="sub">Lernmethoden mit guter Studienlage, wie dieser Planer sie umsetzt, und Hinweise zur Kenntnisprüfung.</p>
  ${cats.map(c => `<h2>${esc(c)}</h2>${TIPS.filter(t => t.cat === c).map(t => `<div class="card"><b>${esc(t.title)}</b><div style="margin-top:6px">${t.body}</div>${t.ref ? `<div class="ref">${esc(t.ref)}</div>` : ''}</div>`).join('')}`).join('')}`;
}

// --- Einstellungen
function vSettings(m) {
  const st = S.settings;
  const reps = Object.entries(S.reports).sort((a, b) => b[1].date.localeCompare(a[1].date));
  m.innerHTML = `<h1>Einstellungen</h1>
  <div class="card"><h2 style="margin-top:0">Prüfung & Reihenfolge</h2>
    <div class="row"><label>Prüfungstermin <input type="date" id="ex" value="${esc(st.examDate)}"></label>
    <label>Reihenfolge <select id="ord">
      <option value="alternate" ${st.order === 'alternate' ? 'selected' : ''}>Innere und Chirurgie im Wechsel, Querschnitt dazwischen</option>
      ${TRACKS.map(t => `<option value="${esc(t)}" ${st.order === t ? 'selected' : ''}>Zuerst ${esc(t)}</option>`).join('')}</select></label></div>
    <p class="small muted">Innerhalb eines Fachs folgen die Kapitel der Gliederung der Amboss-Zusammenfassung. Jeder Tag bleibt in einem Kapitel; ein neues Kapitel beginnt am selben Tag nur, wenn mindestens zwei seiner Themen passen.</p></div>
  <div class="card"><h2 style="margin-top:0">Normale Lernzeit pro Wochentag (Minuten)</h2>
    <div class="row">${DOW.map((d, i) => `<label class="small">${d}<br><input type="number" min="0" step="15" data-wd="${i}" value="${st.weekday[i]}" style="width:78px"></label>`).join('')}</div>
    <p class="small muted">Arbeitstag: 120 oder weniger. Lernfreier Tag: 0. Einzelne Tage kannst du jederzeit unter „Heute“ oder „Wochenplan“ ändern.</p></div>
  <div class="card"><h2 style="margin-top:0">Umfang</h2><div class="row">
    <label class="small">Minuten pro neuem Thema<br><input type="number" id="ut" value="${st.unitMin.theory}" style="width:90px"></label>
    <label class="small">pro Wiederholung<br><input type="number" id="rm" value="${st.reviewMin}" style="width:90px"></label>
    <label class="small">MCQs pro Tag${st.pruefplan ? ' (mindestens)' : ''}<br><input type="number" id="mq" value="${st.mcqPerDay}" style="width:90px"></label>
    <label class="small">Neue Karteikarten pro Tag<br><input type="number" id="nc" value="${st.newCardsPerDay}" style="width:90px"></label>
    ${!PUBLIC && Object.keys(ANKI).length ? `<label class="small" title="Nur Karten zu den KP-Themen; zählen zu den neuen Karteikarten pro Tag"><input type="checkbox" id="ankiOn" ${st.anki !== false ? 'checked' : ''}> Anki-Karten mitlernen (Ankizin, Ankiphil: ${Object.values(ANKI).reduce((a, x) => a + x.length, 0)} Karten)</label>` : ''}
    <label class="small">Neue Prüferfragen pro Tag${st.pruefplan ? ' (mindestens)' : ''}<br><input type="number" id="np" value="${st.newPruefPerDay}" style="width:90px"></label>
    <label class="small">Simulation (Min.)<br><input type="number" id="sm" value="${st.simMin}" style="width:90px"></label></div></div>
  <div class="card"><h2 style="margin-top:0">Fächer im Plan</h2>${TRACKS.map(s => `<label class="row"><input type="checkbox" data-subj="${esc(s)}" ${st.disabledSubjects.includes(s) ? '' : 'checked'}> ${esc(s)} <span class="small muted">(${ITEMS.filter(it => it.track === s).length} Themen)</span></label>`).join('')}</div>
  <div class="card"><h2 style="margin-top:0">Gemeldete Fehler</h2>${reps.length ? reps.map(([id, r]) => `<label class="row" style="align-items:flex-start;padding:.3rem 0;border-top:1px dashed var(--line)"><input type="checkbox" data-rep="${id}" ${r.done ? 'checked' : ''}> <span><b>${itemName(r.uid)}</b> <span class="small muted">${fmtDate(r.date)}${r.done ? ' · bearbeitet' : ''}</span><br>${esc(r.text)}</span></label>`).join('') : '<p class="small muted">Noch keine Meldungen. Im Thema gibt es dafür den Knopf „Fehler melden“.</p>'}</div>
  <div class="card"><h2 style="margin-top:0">Darstellung und Lesekomfort</h2>
    <div class="grid g2">
      <label>Farbschema<br><select id="thSel">${THEMES.map(t => `<option value="${t[0]}" ${st.theme === t[0] ? 'selected' : ''}>${t[2]}</option>`).join('')}</select></label>
      <label>Schriftgröße: <b id="zLbl">${Math.round(st.zoom * 100)}%</b><br><input type="range" id="zRange" min="0.8" max="1.8" step="0.05" value="${st.zoom}" style="width:100%"></label>
      <label>Lesen<br><select id="rmSel"><option value="bite" ${st.readMode !== 'all' ? 'selected' : ''}>Vier Stationen: erst raten, kurz lesen, Fall lösen, aus dem Kopf aufschreiben</option><option value="all" ${st.readMode === 'all' ? 'selected' : ''}>Alles auf einer Seite</option></select></label>
      <label>Schrift beim Lesen<br><select id="rfSel"><option value="serif" ${st.readFont === 'serif' ? 'selected' : ''}>Buchschrift (Serifen), angenehm bei langen Texten</option><option value="sans" ${st.readFont === 'sans' ? 'selected' : ''}>Schlicht (serifenlos)</option></select></label>
      <label>Zeilenbreite: <b id="rwLbl">${st.readWidth}</b><br><input type="range" id="rwRange" min="34" max="60" step="2" value="${st.readWidth}" style="width:100%"></label>
    </div>
    <p class="small muted" style="margin-bottom:0">Tastenkürzel: <span class="kbd">Strg</span> + <span class="kbd">+</span> / <span class="kbd">−</span> ändert die Schriftgröße, <span class="kbd">Strg</span> + <span class="kbd">0</span> setzt sie zurück.</p></div>
  <div class="card"><h2 style="margin-top:0">Sicherung</h2><p class="small muted">${PUBLIC ? 'Der Fortschritt liegt nur in diesem Browser auf diesem Gerät. Exportiere ab und zu eine Sicherung; damit kannst du ihn auch auf ein anderes Gerät mitnehmen.' : 'Der Fortschritt liegt in der App und zusätzlich auf dem PC (server/progress.json, mit täglichen Kopien). Exportiere ab und zu eine Sicherung.'}</p>
    <div class="row"><button class="btn" id="exp">Sicherung exportieren</button><label class="btn">Sicherung einspielen<input type="file" id="imp" accept=".json" class="hide"></label><button class="btn bad" id="rst">Gesamten Fortschritt löschen</button></div></div>
  <div class="card" id="syncCard"><h2 style="margin-top:0">Abgleich mit dem PC</h2>
    <p class="small muted">Tablet und PC teilen denselben Fortschritt über den KP-Planer-Server auf dem PC (gleiches WLAN oder USB-Kabel, PC eingeschaltet). Ändert sich die Adresse des PCs, trage sie hier ein.</p>
    <label>PC-Adresse<br><input type="text" id="syncUrl" dir="ltr" placeholder="http://PC-Adresse:47850/schlüssel" value="${esc(localStorage.getItem('kp_sync_url') || '')}" style="width:100%"></label>
    <div class="row" style="margin-top:8px"><button class="btn" id="syncSave">Speichern &amp; neu verbinden</button><button class="btn" id="syncFind">PC suchen</button><span class="small muted" id="syncMsg">${SYNC_BASE ? 'Abgleich mit <span dir="ltr">' + esc(SYNC_BASE.replace(/^(https?:\/\/[^\/]+)\/.*/, '$1')) + '</span>' : 'Kein Abgleich'}</span></div></div>`;
  $('#thSel').onchange = e => { st.theme = e.target.value; save(); applyLook(); renderToolbar(); };
  $('#zRange').oninput = e => { setZoom(+e.target.value); $('#zLbl').textContent = Math.round(st.zoom * 100) + '%'; };
  $('#rfSel').onchange = e => { st.readFont = e.target.value; save(); };
  $('#rmSel').onchange = e => { st.readMode = e.target.value; save(); };
  $('#rwRange').oninput = e => { st.readWidth = +e.target.value; $('#rwLbl').textContent = st.readWidth; save(); applyLook(); };
  const re = () => { const d = S.days[today()]; if (d && d.plan) { const kept = d.plan.tasks.filter(x => d.done[x.k]); d.plan = null; todayPlan(); d.plan.tasks = kept.concat(d.plan.tasks.filter(x => !kept.some(k => k.k === x.k))); } save(); };
  $('#ex').onchange = e => { st.examDate = e.target.value; re(); };
  $('#ord').onchange = e => { st.order = e.target.value; re(); toast('Reihenfolge geändert, der heutige Plan wurde neu erstellt'); };
  m.querySelectorAll('[data-wd]').forEach(i => i.onchange = () => { st.weekday[+i.dataset.wd] = Math.max(0, +i.value || 0); re(); });
  [['ut', v => st.unitMin.theory = v], ['rm', v => st.reviewMin = v], ['mq', v => st.mcqPerDay = v], ['nc', v => st.newCardsPerDay = v], ['np', v => st.newPruefPerDay = v], ['sm', v => st.simMin = v]]
    .forEach(([id, f]) => $('#' + id).onchange = e => { f(Math.max(1, +e.target.value || 1)); re(); });
  if ($('#ankiOn')) $('#ankiOn').onchange = e => { st.anki = e.target.checked; re(); };
  m.querySelectorAll('[data-subj]').forEach(c => c.onchange = () => { const s = c.dataset.subj; st.disabledSubjects = st.disabledSubjects.filter(x => x !== s); if (!c.checked) st.disabledSubjects.push(s); re(); });
  m.querySelectorAll('[data-rep]').forEach(c => c.onchange = () => { S.reports[c.dataset.rep].done = c.checked; save(); render(); });
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({ app: 'kp-planer' }, S), null, 1)], { type: 'application/json' })); a.download = 'kp-fortschritt-' + today() + '.json'; a.click(); };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!isKpBackup(o, new Set(Object.keys(ITEM)))) { toast('Diese Datei ist keine Sicherung des KP-Planers (z. B. aus der alten App) und wurde nicht eingespielt'); return; } delete o.app; S = o; normalise(); save(); toast('Sicherung eingespielt'); render(); } catch (x) { toast('Diese Datei ist keine gültige Sicherung'); } }); };
  $('#rst').onclick = () => { if (confirm('Wirklich den GESAMTEN Fortschritt löschen (gelernte Themen, Karteikarten, Prüferfragen, MCQs, Notizen)? Im Zweifel vorher eine Sicherung exportieren.')) { S = JSON.parse(JSON.stringify(DEFAULTS)); save(); render(); } };
  $('#syncSave').onclick = () => { const v = $('#syncUrl').value.trim().replace(/\/+$/, ''); try { if (v) localStorage.setItem('kp_sync_url', v); else localStorage.removeItem('kp_sync_url'); } catch (e) {} $('#syncMsg').textContent = 'Verbinde neu …'; setTimeout(() => location.reload(), 500); };
  $('#syncFind').onclick = () => { $('#syncMsg').textContent = 'Suche den PC im WLAN …'; discoverPC(); };
  if (PUBLIC) $('#syncCard').remove();
}

// Hinweis der Freunde-Version wegklicken
document.addEventListener('click', e => { if (e.target && e.target.id === 'hinweisOk') { e.preventDefault(); S.settings.hinweisOk = true; save(); render(); } });

// ---------- Start: Inhaltspakete laden, dann anzeigen ----------
window.STUDY_CONTENT = { add(pack) { for (const id of pack.units) CONTENT[id] = pack; } };
window.STUDY_ANKI = { add(uid, cards) { if (typeof uid === 'string' && Array.isArray(cards)) ANKI[uid] = cards; } };
load();
// Freunde-Version, oft mit langsamem Netz: erst nur die gelernten und die nächsten Themen, dann öffnen, der Rest im Hintergrund.
// Eine hängende Datei hält nie alles auf (20 s, danach weiter und später noch einmal).
function packLaden(id) {
  if (!fehlt.has(id)) return Promise.resolve();
  return new Promise(ok => {
    const fertig = () => { if (CONTENT[id]) fehlt.delete(id); ok(); };
    setTimeout(fertig, 20000); addScript('data/content/' + id + '.js', fertig);
  });
}
async function packsLaden(ids, melden) {
  const q = ids.slice(), einer = async () => { while (q.length) { await packLaden(q.shift()); melden(); } };
  await Promise.all([1, 2, 3, 4].map(einer));
}
function ladeText() { return fehlt.size ? `Noch ${n_(fehlt.size, 'Thema wird', 'Themen werden')} im Hintergrund geladen. Du kannst schon lernen.` : 'Alle Themen sind geladen. <a href="#" id="ladeNeu">Ansicht aktualisieren</a>'; }
async function startOeffentlich() {
  (window.CONTENT_FILES || []).forEach(f => fehlt.add(f.replace(/\.js$/, '')));
  const offen = ids => [...new Set(ids)].filter(id => fehlt.has(id)), next = () => itemUnits(sequence().map(it => it.id));
  const plan = (S.days[today()] || {}).plan, zuerst = offen([...itemUnits([...studiedIds(), ...(plan ? plan.tasks.map(t => t.id) : [])]), ...next().slice(0, 4)]);
  let n = 0;
  $('#main').innerHTML = '<div class="card"><p id="ladeStart">Lernplan wird geladen …</p></div>';
  const erste = packsLaden(zuerst, () => { const el = $('#ladeStart'); if (el) el.textContent = `Lernplan wird geladen … ${++n} von ${zuerst.length}`; });
  await Promise.race([erste, new Promise(ok => setTimeout(ok, 30000))]);
  await start();
  const info = () => { const el = $('#ladeInfo'); if (el) { el.innerHTML = ladeText(); if ($('#ladeNeu')) $('#ladeNeu').onclick = e => { e.preventDefault(); render(); }; } };
  for (let i = 0; i < 5 && fehlt.size; i++) {
    if (i) await new Promise(ok => setTimeout(ok, 15000));
    await packsLaden(offen([...next(), ...fehlt]), info);
  }
  if (!fehlt.size) offlineSichern().catch(() => {});
}
// Beim ersten Besuch lief ein Teil der Dateien noch am Offline-Speicher vorbei: einmal nachholen und Bescheid sagen
async function offlineSichern() {
  if (!window.caches || !navigator.serviceWorker) return;
  await navigator.serviceWorker.ready;
  const neu = [];
  for (const f of window.CONTENT_FILES) if (!await caches.match('data/content/' + f)) neu.push(f);
  for (const f of neu) await fetch('data/content/' + f);
  if (neu.length) $('#main').insertAdjacentHTML('afterbegin', '<div class="banner info">Alle Themen sind gespeichert. Die App funktioniert jetzt auch ohne Internet.</div>');
}
const files = (window.CONTENT_FILES || []).map(f => 'data/content/' + f);
if (BG) files.length = 0;      // Hintergrund-Abgleich braucht keine Inhalte
let pending = files.length + 1;
const done = () => { if (--pending <= 0) start(); };
const addScript = (src, cb) => { const s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s); };
async function start() {
  if (BG) { await window.studySyncAll(); return; }
  await loadStoredPacks();
  // erst die Arbeit des anderen Geräts holen, dann den heutigen Plan erstellen
  if (SYNC_BASE && Object.keys(S.days).length) { try { const m = await exchange(JSON.stringify(S), 2500); if (m && m.days) { S = m; normalise(); localStorage.setItem(KEY, JSON.stringify(S)); } } catch (e) {} }
  window.STUDY_DEBUG = { ITEM, CONTENT, CHAPTERS, chapterOrder, mergeProgress, dueOf, buildPlan, get S() { return S; } };
  const d = S.days[today()];
  if (d && d.plan && !d.plan.contentAware && Object.keys(CONTENT).length) todayPlan(true);
  todayPlan(); S.days[today()].plan.contentAware = !!Object.keys(CONTENT).length; save(true);
  render();
  initialSync();
  setInterval(() => { if (!(S.days[today()] && S.days[today()].plan)) { todayPlan(); if (view === 'today') render(); } }, 20000);
  // neue Inhaltspakete vom PC (nur Tablet-App): nach dem Laden neu anzeigen
  if (window.STUDY_SYNC) setTimeout(async () => { try { if (await fetchPacks()) { toast('Neue Inhalte geladen'); setTimeout(() => location.reload(), 1500); } } catch (e) {} }, 4000);
}
if (PUBLIC && !BG) startOeffentlich();
else files.forEach(f => addScript(f, done));
// private Anki-Karten (gibt es nur auf PC und Tablet; die Freunde-Version lädt sie nie)
if (BG || PUBLIC) done();
else addScript('data/anki/manifest.js', () => { const af = (window.ANKI_FILES || []).filter(f => /^[\w-]+\.js$/.test(f)).map(f => 'data/anki/' + f); pending += af.length; af.forEach(f => addScript(f, done)); done(); });
})();
