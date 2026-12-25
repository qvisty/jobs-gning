#!/usr/bin/env node
// Kvalitetstjek af kilderne. Fanger de fejl, der ellers først opdages,
// når ejeren læser en side og undrer sig.
//
// Tjekker:
//   1. Døde interne links og manglende opslags-PDF'er
//   2. Forældede ▶-markeringer, altså næste skridt med en dato, der er passeret
//   3. Personoplysninger, der er sluppet ud i den offentlige kilde (via fingeraftryk)
//   4. Sprogregler, tankestreg og semikolon i prosa (arkiverede citater undtaget)
//   5. Sider der ikke er med i build-listen
//   6. Løntal. Beløb eller løntrin tæt på ord som løn, honorar og tillæg (D-006)
//
// Brug:  npm run tjek   (eller node tjek.mjs)
// Afslutter med kode 1, hvis der er fejl, og 0 ved rene sider eller kun advarsler.

import { readFile, readdir, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash, scryptSync } from 'node:crypto';

const fejl = [];
const advarsler = [];
const MAANEDER = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli',
  'august', 'september', 'oktober', 'november', 'december'];

const findes = async (p) => access(p).then(() => true).catch(() => false);

// Fjerner arkiverede opslags-citater og kode, så sprogreglerne kun rammer egen prosa.
function kunEgenProsa(html) {
  return html
    .replace(/<details class="qa">\s*<summary>Hele opslaget[\s\S]*?<\/details>/g, '')
    .replace(/<style>[\s\S]*?<\/style>/g, '')
    .replace(/<script>[\s\S]*?<\/script>/g, '')
    .replace(/<blockquote>[\s\S]*?<\/blockquote>/g, '')
    .replace(/ style="[^"]*"/g, '');
}

// 3. Anonymitet. De beskyttede ord står ikke i klar tekst i denne fil, fordi repoet
//    er offentligt (D-012). I stedet står et fingeraftryk af hvert ord. Teksten gøres
//    til små bogstaver uden mellemrum og tegn, og hvert sted, hvor et ord begynder,
//    sammenlignes de næste tegn med fingeraftrykkene. Tallet er ordets længde.
//    Et fingeraftryk kan ikke læses baglæns, men den, der gætter ordet, kan
//    bekræfte gættet. Nye ord tilføjes ved at regne fingeraftrykket ud uden for repoet.
const SALT = 'jobs-gning:tjek:v1';
const FINGERAFTRYK = [
  [8, '602ff793331d90b236316aae81dd08ed3c21ba4c0964bdc5c8caa78bcc5f53a2', 'nuværende skoles navn'],
  [12, '804c35c0bae4b44797ff71685b359056aae1f7bf24c9377a20355733b2791645', 'tidligere skoles navn'],
  [19, 'a230aedb5b4859d4d5c1f985bb1e4c4e8e54f0b5011a252e346d8ee1800fc66d', 'tidligere skoles navn'],
  [9, 'e06c1fc557182b203e808e9522225d0bc1e46a9c0f4a6b1f30b8f5f03f1e0d03', 'privatadresse'],
  // Navnet på en fulgt skole, som gerne må stå på siderne, men aldrig koblet
  // til ejerens egen historik. Se koblingstjekket i anonymitetstjek.
  [12, '14bf25c30641fcb9ba9308621f5219d900d0984c3c0c5d85ed9033596d083f43', 'kobling'],
];
// Det private telefonnummer har så få muligheder, at et almindeligt fingeraftryk
// kunne gættes på et øjeblik. Det regnes derfor med en bevidst langsom funktion.
const TELEFON = 'd56aaf857b7a0d1fe827c5bd3805200ef43422acb1a7d07cf35f60b241ae3ba1';
// To oplysninger kræver ingen hemmelighed. En fuld dato før år 2000 kan være en
// fødselsdato, og en adresse på et privat maildomæne hører ikke hjemme på siderne.
const DATO_FOER_2000 = /(?<!\d)[0-3]?\d[.\-/][01]?\d[.\-/]19\d{2}(?!\d)|(?<!\d)19\d{2}-[01]\d-[0-3]\d(?!\d)|(?<!\d)\d{1,2}\.\s*(januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december)\s+19\d{2}(?!\d)/i;
const PRIVAT_MAIL = /[a-z0-9._%+-]+@(gmail|googlemail|live|hotmail|outlook|msn|yahoo|icloud|me|mac|mail|protonmail|proton|pm|jubii|ofir|sol|stofanet|youmail|webspeed|tdcadsl|post\.tele|mail\.tele|c)\.[a-z.]{2,}/i;
const KOBLING_FOER = /(viceskoleleder|souschef|ansat|arbejdede|arbejdet|var jeg|min tid|mine år)[^.<]{0,60}$/i;
const KOBLING_EFTER = /^[^.<]{0,60}(tidligere skole|min gamle|hvor jeg (var|arbejdede)|MIN TIDLIGERE SKOLE)/i;

const sha = (s) => createHash('sha256').update(SALT + s).digest('hex');
const husketSha = new Map();
const husketTlf = new Map();
const laengder = [...new Set(FINGERAFTRYK.map(([l]) => l))];

function anonymitetstjek(navn, tekst) {
  // Normalisering. Kun bogstaver og tal, små bogstaver. pos husker, hvor hvert
  // tegn stod i den oprindelige tekst, og starter er de steder, et ord begynder.
  const tegn = []; const pos = []; const starter = [];
  let iOrd = false;
  const nfc = tekst.normalize('NFC');
  for (let i = 0; i < nfc.length; i++) {
    const c = nfc[i].toLowerCase();
    if (c.length === 1 && /[\p{L}\p{N}]/u.test(c)) {
      if (!iOrd) starter.push(tegn.length);
      tegn.push(c); pos.push(i); iOrd = true;
    } else iOrd = false;
  }
  const norm = tegn.join('');
  const fundet = new Set();
  for (const start of starter) {
    for (const l of laengder) {
      if (start + l > norm.length) continue;
      const bid = norm.slice(start, start + l);
      if (!husketSha.has(bid)) husketSha.set(bid, sha(bid));
      const aftryk = husketSha.get(bid);
      for (const [laengde, hash, hvad] of FINGERAFTRYK) {
        if (laengde !== l || hash !== aftryk) continue;
        if (hvad !== 'kobling') { fundet.add(`personoplysning i offentlig kilde · ${hvad}`); continue; }
        // Koblingstjek. Navnet må stå, men ikke sammen med ejerens egen historik.
        const fra = pos[start]; const til = pos[start + l - 1] + 1;
        if (KOBLING_FOER.test(nfc.slice(Math.max(0, fra - 80), fra)) || KOBLING_EFTER.test(nfc.slice(til, til + 80))) {
          fundet.add('skolenavn koblet til egen historik');
        }
      }
    }
  }
  // Telefonnumre. Otte cifre, eventuelt delt med mellemrum.
  for (const m of nfc.matchAll(/(?<!\d)\d{2}\s?\d{2}\s?\d{2}\s?\d{2}(?!\d)/g)) {
    const nr = m[0].replace(/\s/g, '');
    if (!husketTlf.has(nr)) husketTlf.set(nr, scryptSync(nr, SALT, 32, { N: 16384, r: 8, p: 1 }).toString('hex'));
    if (husketTlf.get(nr) === TELEFON) fundet.add('personoplysning i offentlig kilde · privat telefonnummer');
  }
  if (PRIVAT_MAIL.test(nfc)) fundet.add('personoplysning i offentlig kilde · adresse på privat maildomæne');
  if (DATO_FOER_2000.test(nfc)) fundet.add('personoplysning i offentlig kilde · fuld dato før år 2000, mulig fødselsdato');
  for (const f of fundet) fejl.push(`${navn}: ${f}`);
}

// 6. Løntal. Et løntal må ikke stå i repoet uden for afsnittet med lønskøn, heller
//    ikke når et opslag selv oplyser det (D-006, ændret ved D-017). Kontrollen leder efter et beløb tæt på et lønord og
//    efter løntrin med nummer. Den ser også i arkiverede citater. Budgettal og
//    omsætning rammes ikke, fordi de ikke står ved et lønord.
//    Giver kontrollen falsk alarm på et tal, der ikke er løn, undtages det
//    konkret herunder med fil og en bid af teksten, så undtagelsen kan ses.
const LOEN_UNDTAGET = [
  // Budgettal. Lønordet i blokken er lønudgifter, altså skolens økonomi og ikke en løn.
  ['jobs/vonsild.html', 'Min budgeterfaring fra [MIN TIDLIGERE SKOLE]'],
];
const LOENORD = /^(?!belønn|lønsom)(\p{L}*løn(nen|nens|ninger|ningerne)?|løn\p{L}+|aflønn\p{L}*|honorar\p{L}*|vederlag\p{L}*|\p{L}*tillæg(get|gets|gene|genes|s)?|gage\p{L}*)$/iu;
const BELOEB = /(?<![\d.])\d{1,3}(\.\d{3})+(?!\d)|\d+(,\d+)?\s*(mio|mia|millioner|milliarder|tusind)|\d[\d.,]*\s*(kr\b|kroner|DKK)|\d[\d.]*,-|(?<![\d.])\d{5,7}(?![\d.])/giu;
const LOENTRIN = /(løntrin|grundløn|lønramme|løngruppe|skalatrin)\s*(nr\.?\s*)?\d{1,2}(?!\d)/iu;
const LOEN_AFSTAND = 200;

// Deler en tekst i blokke. HTML deles ved blokelementer, anden tekst ved linjer.
function blokke(tekst, erHtml) {
  if (!erHtml) return tekst.split(/\n/);
  return tekst
    .replace(/<style>[\s\S]*?<\/style>/g, '')
    .replace(/<script>[\s\S]*?<\/script>/g, '')
    .split(/<\/?(?:p|li|h[1-6]|td|th|tr|div|summary|blockquote|ul|ol|br|details|section|label)\b[^>]*>/i)
    .map((b) => b.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim());
}

function loentjek(navn, tekst, erHtml) {
  for (const blok of blokke(tekst, erHtml)) {
    if (!blok) continue;
    if (LOEN_UNDTAGET.some(([fil, bid]) => fil === navn && blok.includes(bid))) continue;
    // Tallene skjules i meldingen, så en log aldrig selv kommer til at vise et løntal.
    const vis = (fra) => blok.slice(Math.max(0, fra - 50), fra + 50).replace(/\d/g, 'X').trim();
    const trin = blok.match(LOENTRIN);
    if (trin) { fejl.push(`${navn}: løntrin eller grundløn med tal · "${vis(trin.index)}"`); continue; }
    const ord = [...blok.matchAll(/\p{L}+/gu)].filter((m) => LOENORD.test(m[0]));
    if (!ord.length) continue;
    for (const b of blok.matchAll(BELOEB)) {
      if (ord.some((o) => Math.abs(o.index - b.index) <= LOEN_AFSTAND)) {
        fejl.push(`${navn}: beløb tæt på et lønord · "${vis(b.index)}"`);
        break;
      }
    }
  }
}

// Afsnittet Formodet løn og pension er undtaget lønkontrollen (D-017). Dér må skøn ud fra
// overenskomst, løntabel, statistik og opslag stå. Ejerens egne løntal må ikke, og det kan
// kontrollen ikke se forskel på. Undtagelsen gælder kun det ene kort med id="loen".
// Resten af siden kontrolleres som før. Kan kortet ikke afgrænses sikkert, er det en fejl.
const LOENAFSNIT = '<details class="card fase" id="loen">';
function udenLoenafsnit(navn, html) {
  const start = html.indexOf(LOENAFSNIT);
  if (start < 0) return html;
  const slut = html.indexOf('</details>', start);
  const indre = slut < 0 ? '' : html.slice(start + LOENAFSNIT.length, slut);
  if (slut < 0 || indre.includes('<details') || html.indexOf('id="loen"', slut) >= 0) {
    fejl.push(`${navn}: lønafsnittet kan ikke afgrænses. Der må kun være ét kort med id="loen", og det må ikke indeholde andre foldeafsnit`);
    return html;
  }
  return html.slice(0, start) + html.slice(slut + '</details>'.length);
}

const jobsDir = 'src/jobs';
const filer = (await readdir(jobsDir)).filter((f) => f.endsWith('.html') && !f.startsWith('_'));
const build = await readFile('build.mjs', 'utf8');
const alleSider = ['src/content.html', ...filer.map((f) => `${jobsDir}/${f}`)];
// Sider i src/jobs, som ikke er en stilling og derfor ikke skal have et arkiveret opslag (D-016).
// En ny side, der ikke er en stilling, skrives på listen her, så undtagelsen kan ses.
const IKKE_STILLINGER = ['analyse.html', 'inspiration.html', 'kalender.html', 'kernebudskaber.html', 'sprogbank.html'];

for (const sti of alleSider) {
  const html = await readFile(sti, 'utf8');
  const navn = sti.replace('src/', '');

  // 1a. Interne links
  for (const m of html.matchAll(/href="([a-z0-9-]+\.html)/g)) {
    if (!(await findes(m[1]))) fejl.push(`${navn}: dødt link til ${m[1]}`);
  }
  // 1b. Opslags-PDF'er
  for (const m of html.matchAll(/href="(opslag\/[^"]+\.pdf)"/g)) {
    if (!(await findes(m[1]))) fejl.push(`${navn}: manglende PDF ${m[1]}`);
  }

  // 2. Forældede næste skridt. En ▶-linje med en dato, der er passeret.
  for (const m of html.matchAll(/<li class="st-next">([^<]*)</g)) {
    const tekst = m[1];
    const d = tekst.match(/(\d{1,2})\/(\d{1,2})\b/) ||
      tekst.match(/(\d{1,2})\.\s*(januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december)/i);
    if (!d) continue;
    const dag = +d[1];
    const maaned = isNaN(+d[2]) ? MAANEDER.indexOf(d[2].toLowerCase()) + 1 : +d[2];
    const dato = new Date(new Date().getFullYear(), maaned - 1, dag);
    const idag = new Date(); idag.setHours(0, 0, 0, 0);
    if (dato < idag) advarsler.push(`${navn}: næste skridt med passeret dato · "${tekst.trim()}"`);
  }

  // 3. Anonymitet. Siderne ligger i et offentligt repo, så rigtige personoplysninger
  //    og skolenavne skal blive i pladsholderne og i de private noter.
  //    Selve ordene står ikke i denne fil. Se forklaringen ved FINGERAFTRYK øverst.
  anonymitetstjek(navn, html);

  // 4. Sprogregler i egen prosa
  const prosa = kunEgenProsa(html);
  if (/[—–]/.test(prosa)) {
    const eks = prosa.match(/.{0,40}[—–].{0,40}/)[0].replace(/\s+/g, ' ').trim();
    advarsler.push(`${navn}: tankestreg i prosa · "${eks}"`);
  }
  const semi = prosa.replace(/&[a-z]+;|&#\d+;/g, '').match(/[^>]{0,50};[^<]{0,50}/g);
  if (semi) advarsler.push(`${navn}: semikolon i prosa · "${semi[0].replace(/\s+/g, ' ').trim()}"`);

  // 6. Løntal, uden for afsnittet med lønskøn (D-017)
  loentjek(navn, udenLoenafsnit(navn, html), true);

  // 1c. Hver stillingsside har en arkiveret PDF af opslaget (D-016). Opslag forsvinder fra
  //     nettet, når fristen er gået, så kopien i opslag/ er det eneste, der bliver stående.
  const erStilling = sti.startsWith(`${jobsDir}/`) && !IKKE_STILLINGER.includes(sti.slice(jobsDir.length + 1));
  if (erStilling && !/href="opslag\/[^"]+\.pdf"/.test(html)) {
    fejl.push(`${navn}: stillingssiden har ingen arkiveret PDF af opslaget. Gem den med gem-opslag.mjs, og link til den under Kilder`);
  }

  // 5. Med i build-listen?
  if (sti !== 'src/content.html' && !build.includes(sti)) {
    fejl.push(`${navn}: siden er ikke med i pages-listen i build.mjs`);
  }
}

// Kalenderfilterets bogstaver skal matche dem, der faktisk bruges i events.
const events = await readFile('src/events.mjs', 'utf8');
const kalender = await readFile('src/jobs/kalender.html', 'utf8');
const brugte = new Set([...events.matchAll(/abbr: '([A-Z])'/g)].map((m) => m[1]));
const filtre = new Set([...kalender.matchAll(/value="([A-Z])"/g)].map((m) => m[1]));
for (const b of brugte) if (!filtre.has(b)) fejl.push(`kalender.html: bogstavet ${b} bruges i events, men mangler et flueben`);
for (const f of filtre) if (!brugte.has(f)) fejl.push(`kalender.html: fluebenet ${f} har ingen datoer i events`);

// Løntal og personoplysninger må heller ikke stå i kalenderens datoer eller i projektets dokumenter.
const oevrige = ['src/events.mjs', 'README.md', 'CLAUDE.md'];
for (const mappe of ['docs', 'billeder']) {
  if (!(await findes(mappe))) continue;
  for (const f of await readdir(mappe, { recursive: true })) {
    if (f.endsWith('.md')) oevrige.push(`${mappe}/${f}`);
  }
}
for (const sti of oevrige) {
  if (!(await findes(sti))) continue;
  const tekst = await readFile(sti, 'utf8');
  loentjek(sti, tekst, false);
  anonymitetstjek(sti, tekst);
}

// Arkiverede opslag som PDF. Teksten trækkes ud med pdftotext og læses som én blok,
// fordi et tal i en PDF ofte står på sin egen linje under overskriften.
// Mangler pdftotext, bliver filerne ikke læst, og det meldes som en advarsel.
let pdfLaest = 0;
if (await findes('opslag')) {
  const pdfer = (await readdir('opslag')).filter((f) => f.endsWith('.pdf'));
  try {
    for (const f of pdfer) {
      const tekst = execFileSync('pdftotext', [`opslag/${f}`, '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      loentjek(`opslag/${f}`, tekst.replace(/\s+/g, ' '), false);
      pdfLaest++;
    }
  } catch {
    advarsler.push(`opslag/: ${pdfer.length - pdfLaest} PDF-filer er ikke læst for løntal, fordi pdftotext mangler eller fejlede`);
  }
}

console.log(`Tjekkede ${alleSider.length} sider, ${oevrige.length} øvrige filer og ${pdfLaest} PDF-filer.\n`);
if (fejl.length) {
  console.log('FEJL, skal rettes:');
  fejl.forEach((f) => console.log('  ✗ ' + f));
  console.log('');
}
if (advarsler.length) {
  console.log('ADVARSLER, se efter:');
  advarsler.forEach((a) => console.log('  ! ' + a));
  console.log('');
}
if (!fejl.length && !advarsler.length) console.log('Alt rent. Ingen fejl og ingen advarsler.');
process.exit(fejl.length ? 1 : 0);
