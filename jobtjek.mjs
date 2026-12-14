#!/usr/bin/env node
// jobtjek.mjs
// Henter ledelsesstillinger fra de fire sønderjyske kommuners egne jobbanker.
//
// SKOLELEDELSE KOMMER ALTID MED. Skoleleder, viceskoleleder, souschef og
// afdelingsleder på en skole vises øverst og filtreres aldrig fra, heller
// ikke på geografi. Lærerstillinger vises til sidst som rene overskrifter.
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
//   node jobtjek.mjs              skoleledelse, anden ledelse og lærertitler
//   node jobtjek.mjs --alle       alle opslag, også dem uden for de tre kasser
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

// ── Klassificering ────────────────────────────────────────────────────────
// Hvert opslag havner i én af fire kasser. Skoleledelse, anden ledelse,
// lærerstillinger og øvrigt. Kun de tre første vises.

// Ledelse. Bredt net, fordi en overset stilling koster mere end en falsk
// positiv i en ugentlig liste på en håndfuld linjer.
const LEDELSE = /(leder|ledelse|chef|forstander|direktør|rektor|souschef|stedfortræder|afdelingsled|viceskole)/i;
// Titler der indeholder et ledelsesord uden at være en lederstilling.
const IKKE_LEDELSE = /vejleder|klasseleder|holdleder|chefsekretær|chauffør|ledsager|ledig/i;

// Skole. Bruges til at skelne skoleledelse fra al anden ledelse. Et
// børneunivers tæller med, fordi det i praksis er skole og dagtilbud under
// samme ledelse. Dagtilbud alene tæller ikke.
const SKOLE = /skole|udskoling|indskoling|mellemtrin|overbygning|grundskole|sfo|børneunivers|undervisning|elever|\d+\.\s*klasse/i;
// Titler der altid er skoleledelse, uanset hvad resten af teksten siger.
const SKOLELEDER_TITEL = /(vice)?skoleleder|distriktsskoleleder|skolechef/i;

// Lærerstillinger. Vises til sidst som rene overskrifter uden detaljer.
// Børnehaveklasseleder hører til her, da det er en undervisningsstilling.
const LAERER = /lærer|underviser|børnehaveklasseleder/i;
const IKKE_LAERER = /lærervikar.*korps|lærerstuderende/i;

function klassificer(o) {
  const t = o.titel;
  const helhed = t + ' ' + (o.kategori || '');
  const erLedelse = LEDELSE.test(t) && !IKKE_LEDELSE.test(t);
  if (SKOLELEDER_TITEL.test(t)) return 'skoleledelse';
  if (erLedelse && SKOLE.test(helhed)) return 'skoleledelse';
  if (erLedelse) return 'andenledelse';
  if (LAERER.test(t) && !IKKE_LAERER.test(t)) return 'laerer';
  return 'oevrigt';
}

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
    for (const o of alle) o.klasse = klassificer(o);
    resultat.push({
      kommune: k.navn, side: k.side, ialt: alle.length, alle,
      skoleledelse: alle.filter((o) => o.klasse === 'skoleledelse'),
      andenledelse: alle.filter((o) => o.klasse === 'andenledelse'),
      laerer: alle.filter((o) => o.klasse === 'laerer'),
    });
  } catch (e) {
    fejl.push(`${k.navn}: ${e.message.split('\n')[0].slice(0, 120)}`);
    resultat.push({ kommune: k.navn, side: k.side, ialt: null, alle: [], skoleledelse: [], andenledelse: [], laerer: [] });
  }
  await page.close();
}
await browser.close();

if (SOM_JSON) {
  console.log(JSON.stringify({ hentet: new Date().toISOString(), fejl, resultat }, null, 2));
  process.exit(fejl.length ? 1 : 0);
}

const dato = new Date().toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric' });
const saml = (n) => resultat.flatMap((r) => r[n]);
const skoleledelse = saml('skoleledelse');
const andenledelse = saml('andenledelse');
const laerer = saml('laerer');
const ialt = resultat.reduce((s, r) => s + (r.ialt || 0), 0);

console.log(`\nJOBTJEK · ${dato}`);
console.log('='.repeat(68));
console.log(`${ialt} opslag i alt. ${skoleledelse.length} skoleledelse, ` +
            `${andenledelse.length} anden ledelse, ${laerer.length} lærerstillinger.`);
for (const r of resultat) {
  console.log(`   ${r.kommune.padEnd(12)} ${r.ialt === null ? 'KUNNE IKKE HENTES' : r.ialt + ' opslag'}`);
}

function fuld(overskrift, liste, tom) {
  console.log('\n' + '─'.repeat(68));
  console.log(overskrift);
  console.log('─'.repeat(68));
  if (!liste.length) { console.log(tom); return; }
  for (const o of liste) {
    console.log(`\n   ${o.titel}`);
    console.log(`      ${o.kommune}  ·  frist ${o.frist}${o.kategori ? '  ·  ' + o.kategori : ''}`);
    if (o.url) console.log(`      ${o.url}`);
  }
}

fuld('🎓 SKOLELEDELSE  ·  kommer altid med, uanset geografi', skoleledelse,
     '   Ingen skolelederstillinger lige nu.');
fuld('👔 ANDEN LEDELSE', andenledelse, '   Ingen.');

// Lærerstillinger vises som rene overskrifter uden beskrivelse. Grupperingen
// efter kommune er den eneste stedsangivelse, der er brug for.
console.log('\n' + '─'.repeat(68));
console.log('📚 LÆRERSTILLINGER  ·  kun overskrifter');
console.log('─'.repeat(68));
if (!laerer.length) {
  console.log('   Ingen.');
} else {
  for (const r of resultat) {
    if (!r.laerer.length) continue;
    console.log(`   ${r.kommune}`);
    for (const o of r.laerer) console.log(`      ${o.titel}`);
  }
}

if (ARGS.has('--alle')) {
  const rest = resultat.flatMap((r) => r.alle.filter((o) => o.klasse === 'oevrigt'));
  console.log('\n' + '─'.repeat(68));
  console.log(`ØVRIGE  ·  ${rest.length} opslag uden for de tre kasser`);
  console.log('─'.repeat(68));
  for (const o of rest) console.log(`   ${o.kommune.padEnd(12)} ${o.titel}`);
}

if (fejl.length) { console.log('\nFEJL:'); fejl.forEach((f) => console.log('  ! ' + f)); }
console.log('');
