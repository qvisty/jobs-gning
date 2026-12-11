#!/usr/bin/env node
// jobtjek.mjs
// Henter ledelsesstillinger fra de fire sønderjyske kommuners egne jobbanker.
//
// Aabenraa og Sønderborg bruger samme system (portal.signatur.dk), hvor listen
// ligger i en iframe på kommunens egen side. Haderslev og Tønder har hver sin
// liste på kommunens eget domæne. Alle fire har en kategori for ledelse, men
// kategorierne bruges inkonsekvent. Sønderborgs områdelederstilling lå både
// under Ledelse og under Dagtilbud, og en skolelederstilling kan ende alene
// under Skole eller Undervisning. Derfor hentes ALLE opslag, og filtreringen
// sker på titlen her i scriptet. Kommunens egen kategori vises som oplysning.
//
// ADVARSEL OM OUTPUT. Resultatet må ALDRIG skrives ind i en side i repoet.
// Opslagslisterne indeholder navne på konkrete skoler og institutioner, og
// flere af dem står på forbudslisten i tjek.mjs, fordi de er koblet til min
// egen historik. Listen hører til i terminalen og i de private noter, ikke i
// den offentlige kilde. Det, der må skrives ind i en side, er konklusionen.
// Altså hvor mange opslag der var, og om der var ledelse på skoleområdet.
//
// Brug:
//   node jobtjek.mjs              kun ledelsesstillinger
//   node jobtjek.mjs --alle       alle opslag
//   node jobtjek.mjs --json       maskinlæsbart output

import { createRequire } from 'node:module';

// Playwright ligger uden for projektet i dette miljø, så den hentes via
// createRequire, der i modsætning til import kigger i de globale stier.
const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright blev ikke fundet. Scriptet kræver en installeret playwright med chromium.');
  process.exit(2);
}

const ARGS = new Set(process.argv.slice(2));
const KUN_LEDELSE = !ARGS.has('--alle');
const SOM_JSON = ARGS.has('--json');

// Titler der tæller som ledelse. Bredt net, fordi en overset stilling koster
// mere end en falsk positiv i en ugentlig liste på en håndfuld linjer.
const LEDELSE = /(leder|ledelse|chef|forstander|direktør|rektor|souschef|stedfortræder|afdelingsled|viceskole)/i;
// Titler der indeholder et ledelsesord uden at være en lederstilling.
const IKKE_LEDELSE = /vejleder|børnehaveklasseleder|klasseleder|holdleder|chefsekretær|chauffør|ledsager|ledig/i;
// Stillinger på skole- og dagtilbudsområdet rangeres først.
const KERNEOMRAADE = /skole|dagtilbud|børnehus|børneby|børnecenter|børneunivers|daginstitution|vuggestue|sfo|ppr|pædagogisk|undervisning|distriktsskole|ungdoms|fritid/i;

const KOMMUNER = [
  { navn: 'Aabenraa',   type: 'signatur', clientId: '2328',
    side: 'https://aabenraa.dk/om-kommunen/job-i-kommunen/ledige-jobs-i-aabenraa-kommune' },
  { navn: 'Sønderborg', type: 'signatur', clientId: '1534',
    side: 'https://sonderborgkommune.dk/ledige-stillinger' },
  { navn: 'Haderslev',  type: 'haderslev',
    side: 'https://www.haderslev.dk/job-i-kommunen/ledige-stillinger' },
  { navn: 'Tønder',     type: 'toender',
    side: 'https://www.toender.dk/din-kommune/job-i-kommunen/ledige-stillinger/' },
];

const ryd = (s) => String(s || '').replace(/\s+/g, ' ').trim();

async function hentSignatur(page, k) {
  const url = `https://portal.signatur.dk/ExtJobs/DefaultHosting/JobList.aspx?clientid=${k.clientId}`;
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  const raa = await page.evaluate(() =>
    [...document.querySelectorAll('a[href*="JobDetails.aspx"]')]
      .map((a) => ({ t: a.innerText || '', h: a.href })));
  const set = new Map();
  for (const r of raa) {
    const t = r.t.replace(/\s+/g, ' ').trim();
    const m = t.match(/^Kategori:\s*(.+?)\.\s*Stilling:\s*(.+?)\s*\.\s*Ansøgningsfrist:\s*(.*)$/);
    if (!m) continue;
    const id = (r.h.match(/WebAdId=(\d+)/) || [])[1] || r.h;
    const d = m[3].match(/\d{1,2}\.\s*\S+\s*\d{4}/);
    const frist = d ? d[0] : m[3].trim();
    if (set.has(id)) { set.get(id).kategori += ', ' + m[1].trim(); continue; }
    set.set(id, { titel: m[2].trim(), kategori: m[1].trim(), frist: frist || '-', url: r.h });
  }
  return [...set.values()];
}

async function hentHaderslev(page, k) {
  await page.goto(k.side, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(3000);
  return page.evaluate(() =>
    [...document.querySelectorAll('a.card__list, a.card.card__list')].map((a) => {
      const l = (a.innerText || '').split('\n').map((x) => x.trim()).filter(Boolean);
      const fi = l.findIndex((x) => /^Ansøgningsfrist/i.test(x));
      return {
        frist: fi >= 0 ? l[fi].replace(/^Ansøgningsfrist:\s*/i, '') : '-',
        kategori: fi >= 0 && l[fi + 1] ? l[fi + 1] : '',
        titel: l[l.length - 1] || '',
        url: a.href,
      };
    }).filter((x) => x.titel));
}

async function hentToender(page, k) {
  await page.goto(k.side, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(3000);
  // Listen viser 15 ad gangen. "Vis alle" henter resten.
  for (let i = 0; i < 8; i++) {
    const klikket = await page.evaluate(() => {
      const e = [...document.querySelectorAll('button, a')]
        .find((x) => /^Vis (alle|flere)\s*\(/i.test((x.innerText || '').trim()));
      if (!e) return false;
      e.click();
      return true;
    });
    if (!klikket) break;
    await page.waitForTimeout(2000);
  }
  return page.evaluate(() =>
    [...document.querySelectorAll('li.c-list-item, li.c-job-card')].map((li) => {
      const a = li.querySelector('a[href*="/ad/"], a.c-list-item__title, a.c-link-tile__link');
      const txt = (li.innerText || '').replace(/\s+/g, ' ');
      const f = txt.match(/Ansøgningsfrist\s+([0-9]{1,2}\.\s*\S+\s*[0-9]{4})/i);
      const kat = txt.match(/Kategori\s+([^0-9]+?)(?:\s+Ansættelsessted|\s*$)/i);
      return {
        titel: a ? (a.innerText || '').replace(/\s+/g, ' ').trim() : '',
        kategori: kat ? kat[1].trim() : '',
        frist: f ? f[1] : '-',
        url: a ? a.href : '',
      };
    }).filter((x) => x.titel));
}

const HENT = { signatur: hentSignatur, haderslev: hentHaderslev, toender: hentToender };

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const resultat = [];
const fejl = [];

for (const k of KOMMUNER) {
  const page = await browser.newPage();
  try {
    const alle = (await HENT[k.type](page, k)).map((o) => ({
      ...o, titel: ryd(o.titel), kategori: ryd(o.kategori), frist: ryd(o.frist), kommune: k.navn,
    }));
    const ledelse = alle.filter((o) => LEDELSE.test(o.titel) && !IKKE_LEDELSE.test(o.titel));
    resultat.push({ kommune: k.navn, side: k.side, ialt: alle.length, alle, ledelse });
  } catch (e) {
    fejl.push(`${k.navn}: ${e.message.split('\n')[0].slice(0, 120)}`);
    resultat.push({ kommune: k.navn, side: k.side, ialt: null, alle: [], ledelse: [] });
  }
  await page.close();
}
await browser.close();

if (SOM_JSON) {
  console.log(JSON.stringify({ hentet: new Date().toISOString(), fejl, resultat }, null, 2));
  process.exit(fejl.length ? 1 : 0);
}

const dato = new Date().toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric' });
const ialt = resultat.reduce((s, r) => s + (r.ialt || 0), 0);
const ledialt = resultat.reduce((s, r) => s + r.ledelse.length, 0);

console.log(`\nJOBTJEK · ${dato}`);
console.log('='.repeat(64));
console.log(`${ialt} opslag i alt på tværs af fire kommuner. ${ledialt} er ledelsesstillinger.\n`);

const kerne = [];
for (const r of resultat) {
  const liste = KUN_LEDELSE ? r.ledelse : r.alle;
  const status = r.ialt === null ? 'KUNNE IKKE HENTES' : `${r.ialt} opslag, ${r.ledelse.length} ledelse`;
  console.log(`── ${r.kommune}  ·  ${status}`);
  if (!liste.length) { console.log('   ingen\n'); continue; }
  for (const o of liste) {
    const stjerne = KERNEOMRAADE.test(o.titel + ' ' + o.kategori) ? ' ★' : '';
    if (stjerne) kerne.push(o);
    console.log(`   ${o.titel}${stjerne}`);
    console.log(`      frist ${o.frist}${o.kategori ? '  ·  ' + o.kategori : ''}`);
    if (o.url) console.log(`      ${o.url}`);
  }
  console.log('');
}

if (KUN_LEDELSE) {
  console.log('='.repeat(64));
  if (kerne.length) {
    console.log(`★ ${kerne.length} på skole- eller dagtilbudsområdet, altså kerneområdet:`);
    for (const o of kerne) console.log(`   ${o.kommune}: ${o.titel} (frist ${o.frist})`);
  } else {
    console.log('★ Ingen ledelsesstillinger på skole- eller dagtilbudsområdet.');
  }
}
if (fejl.length) { console.log('\nFEJL:'); fejl.forEach((f) => console.log('  ! ' + f)); }
console.log('');
