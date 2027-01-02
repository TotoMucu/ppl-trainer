// Erzeugt die Bildschirmfotos und anleitung.pdf.
// Aufruf (im Projektordner):  python3 -m http.server 8766 &   dann   node docs/build.js
// Braucht Playwright mit Chromium.
const { chromium, devices } = require('playwright');
const path = require('path');
const fs = require('fs');
const URL = process.env.APP_URL || 'http://localhost:8766/';
const IMG = path.join(__dirname, 'img');
fs.mkdirSync(IMG, { recursive: true });

const seed = () => {
  save();
  const S = JSON.parse(localStorage.getItem('ppl1.s'));
  const P = () => S.progs.find(p => p.id === S.pa) || S.progs[0];
  const PC = id => { const c = P().cfg = P().cfg || {}; return c[id] = c[id] || {}; };
  // Beispieldaten: 6 Wochen Push/Pull/Beine Mo/Mi/Fr plus etwas Ausdauer
  const d = 864e5, now = Date.now();
  const mon = new Date(); mon.setHours(18, 0, 0, 0); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
  const base = { bp: 55, idb: 20, ohp: 35, lr: 6, fly: 40, tp: 22.5, lat: 50, row: 50, crow: 45, fp: 15, cu: 25, hc: 12, sq: 70, rdl: 60, lp: 120, lc: 35, le: 40, cr: 60 };
  const days = [['push', ['bp', 'idb', 'ohp', 'lr', 'fly', 'tp']], ['pull', ['lat', 'row', 'crow', 'fp', 'cu', 'hc']], ['legs', ['sq', 'rdl', 'lp', 'lc', 'le', 'cr']]];
  const H = []; const st = {};
  let k = 0;
  for (let w = 6; w >= 1; w--) {
    for (const off of [0, 2, 4]) {
      const t = mon.getTime() - w * 7 * d + off * d;
      const [did, ex] = days[k % 3]; k++;
      let vol = 0;
      const it = ex.map(id => {
        const s = st[id] || (st[id] = { w: base[id], t: 6 });
        const r = [s.t, s.t, Math.max(6, s.t - (k % 2))];
        vol += r.reduce((p, x) => p + x * s.w, 0);
        const o = { id, w: s.w, r, res: 'up', t: s.t, nt: s.t + 1, nw: s.w, f: 0 };
        if (s.t >= 10) { s.w += 2.5; s.t = 6; } else s.t++;
        return o;
      });
      H.push({ id: 's' + t, p: S.progs[0].id, pn: S.progs[0].n, d: did, t, st: t - 58 * 6e4, dur: 56 + (k % 7), vol: Math.round(vol), it });
    }
  }
  H.push({ id: 'c1', k: 'c', sp: 'run', t: mon.getTime() - 8 * d + 3e6, st: 0, dur: 42, km: 7.6, hr: 146, vol: 0, it: [] });
  H.push({ id: 'c2', k: 'c', sp: 'bike', t: mon.getTime() - 2 * d, st: 0, dur: 75, km: 28.4, hr: 128, vol: 0, it: [] });
  H.push({ id: 'c3', k: 'c', sp: 'run', t: mon.getTime() - 15 * d, st: 0, dur: 38, km: 6.9, hr: 149, vol: 0, it: [] });
  H.sort((a, b) => a.t - b.t);
  for (const id in st) { S.ex[id].w = st[id].w; S.ex[id].t = st[id].t; }
  PC('bp').note = 'Bank flach, Griff knapp schulterbreit';
  S.ex.lr.mode = 'man'; PC('lr').rlo = 12; PC('lr').rhi = 15; S.ex.lr.lr = [13, 12, 12];
  S.lb = now - 3 * d; S.vo = true;
  P().next = 0;
  localStorage.setItem('ppl1.h', JSON.stringify(H));
  localStorage.setItem('ppl1.s', JSON.stringify(S));
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 2 });
  const pg = await ctx.newPage();
  await pg.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { value: { speak() {}, cancel() {}, resume() {}, getVoices() { return [{ name: 'Markus', lang: 'de-DE', voiceURI: 'de-markus' }, { name: 'Anna', lang: 'de-DE', voiceURI: 'de-anna' }, { name: 'Yannick', lang: 'de-DE', voiceURI: 'de-yannick' }]; }, addEventListener() {}, speaking: false, pending: false } });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  });
  const shot = async (name, opts = {}) => {
    await pg.waitForTimeout(350);
    await pg.evaluate(() => document.getElementById('toast')?.classList.remove('on'));
    await pg.screenshot({ path: path.join(IMG, name + '.jpg'), type: 'jpeg', quality: 82, ...opts });
  };
  await pg.goto(URL); await pg.waitForTimeout(600);
  await pg.evaluate(() => { localStorage.clear(); });
  await pg.reload(); await pg.waitForTimeout(400);
  await pg.evaluate(seed);
  await pg.reload(); await pg.waitForTimeout(800);

  // 1 Startseite
  await shot('01-start');
  // 2 Training
  await pg.click('[data-start="0"]');
  await shot('02-training-start');
  for (let j = 0; j < 3; j++) await pg.click(`[data-ok="0.${j}"]`);
  await pg.click('[data-r="1.0"][data-dir="1"]'); await pg.click('[data-r="1.0"][data-dir="1"]');
  await pg.click('[data-ok="1.0"]');
  await pg.evaluate(() => scrollTo(0, 0));
  await shot('03-training-laeuft');
  // Rest fertig, Rekord erzeugen und abschliessen
  await pg.click('[data-ok="1.1"]'); await pg.click('[data-ok="1.2"]');
  await pg.click('#finish'); await pg.click('#myes');
  await pg.evaluate(() => scrollTo(0, 0));
  await shot('04-zusammenfassung');
  await pg.click('#sumok');
  // 3 Plan
  await pg.click('nav [data-v=plan]');
  await pg.click('.tabs button:nth-child(1)');
  await pg.evaluate(() => document.querySelector('.tabs').scrollIntoView());
  await pg.evaluate(() => scrollBy(0, -20));
  await shot('05-plan-liste');
  await pg.click('[data-pop$=":bp"]');
  await pg.evaluate(() => document.querySelector('.tabs').scrollIntoView());
  await shot('06-plan-offen');
  await pg.click('[data-ren="bp"]');
  await shot('07-uebung-bearbeiten');
  await pg.click('#mno');
  // 4 Verlauf
  await pg.click('nav [data-v=stats]'); await pg.waitForTimeout(500);
  await shot('08-verlauf');
  await pg.evaluate(() => { const c = [...document.querySelectorAll('.card')].find(x => x.textContent.includes('Ausdauer pro Woche')); c.scrollIntoView(); scrollBy(0, -10); });
  const cal = await pg.$('.cal button[style]'); await cal.click();
  await pg.evaluate(() => { const c = [...document.querySelectorAll('.card')].find(x => x.textContent.includes('Ausdauer pro Woche')); c.scrollIntoView(); scrollBy(0, -10); });
  await shot('09-ausdauer-kalender');
  await pg.click('#cadd'); await pg.fill('#cdu', '45'); await pg.fill('#ckm', '8,2'); await pg.fill('#chr', '142');
  await shot('10-ausdauer-eintragen');
  await pg.click('#mno');
  // 5 Mehr
  await pg.click('nav [data-v=more]'); await pg.waitForTimeout(400);
  await shot('11-mehr');
  // Backup-Erinnerung
  await pg.goto(URL + 'manifest.webmanifest');
  await pg.evaluate(() => { const S = JSON.parse(localStorage.getItem('ppl1.s')); S.lb = Date.now() - 16 * 864e5; localStorage.setItem('ppl1.s', JSON.stringify(S)); });
  await pg.goto(URL + '#today'); await pg.waitForTimeout(600);
  await pg.evaluate(() => document.querySelector('.bkrem').scrollIntoView({ block: 'center' }));
  await shot('12-backup-erinnerung');

  // Version lesen
  const ver = (fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8').match(/ppl-v(\d+)/) || [])[1] || '';
  // PDF
  const doc = await b.newPage();
  await doc.goto('file://' + path.join(__dirname, 'anleitung.html') + '?v=' + ver);
  const log = JSON.parse(fs.readFileSync(path.join(__dirname, 'aenderungen.json'), 'utf8'));
  await doc.evaluate(({ log, ver }) => {
    const esc = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const cur = log.find(x => String(x.v) === String(ver)) || log[0];
    const kind = t => /^Fehler/.test(t) ? 'fix' : /^Anleitung/.test(t) ? 'doc' : '';
    document.getElementById('news').innerHTML = cur.punkte.map(t => `<li class="${kind(t)}">${esc(t.replace(/^(Neu|Anleitung|Fehler behoben):\s*/, ''))}</li>`).join('');
    const prev = log.find(x => x.v < cur.v);
    document.querySelectorAll('[data-newdate]').forEach(e => e.textContent = 'Änderungen gegenüber Version ' + (prev ? prev.v : '–') + ' · ' + cur.datum);
    document.getElementById('hist').insertAdjacentHTML('beforeend', log.filter(x => x.v < cur.v).map(x => `<tr><td><b>${x.v}</b><br><span style="color:#5d616b;font-size:8.5pt">${esc(x.datum)}</span></td><td>${x.punkte.map(esc).join('<br>')}</td></tr>`).join(''));
  }, { log, ver });
  await doc.evaluate(v => { document.querySelectorAll('[data-ver]').forEach(e => e.textContent = v); document.querySelectorAll('[data-date]').forEach(e => e.textContent = new Date().toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' })); }, ver);
  await doc.waitForTimeout(1200);
  await doc.pdf({
    path: path.join(__dirname, '..', 'anleitung.pdf'), format: 'A4', printBackground: true,
    margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font:8px Helvetica,Arial,sans-serif;color:#888;padding:0 16mm;display:flex;justify-content:space-between"><span>PPL Trainer · Anleitung · Version ${ver}</span><span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>`
  });
  await b.close();
  console.log('anleitung.pdf erstellt, Version ' + ver);
})();
