#!/usr/bin/env node
// Kvalitetstjek af kilderne. Fanger de fejl, der ellers først opdages,
// når ejeren læser en side og undrer sig.
//
// Tjekker:
//   1. Døde interne links og manglende opslags-PDF'er
//   2. Forældede ▶-markeringer, altså næste skridt med en dato, der er passeret
//   3. Personoplysninger, der er sluppet ud i den offentlige kilde
//   4. Sprogregler, tankestreg og semikolon i prosa (arkiverede citater undtaget)
//   5. Sider der ikke er med i build-listen
//   6. Løntal. Beløb eller løntrin tæt på ord som løn, honorar og tillæg (D-006)
//
// Brug:  npm run tjek   (eller node tjek.mjs)
// Afslutter med kode 1, hvis der er fejl, og 0 ved rene sider eller kun advarsler.

import { readFile, readdir, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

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

// 6. Løntal. Et løntal må aldrig stå i repoet, heller ikke når et opslag selv
//    oplyser det (D-006). Kontrollen leder efter et beløb tæt på et lønord og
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

const jobsDir = 'src/jobs';
const filer = (await readdir(jobsDir)).filter((f) => f.endsWith('.html') && !f.startsWith('_'));
const build = await readFile('build.mjs', 'utf8');
const alleSider = ['src/content.html', ...filer.map((f) => `${jobsDir}/${f}`)];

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
  //    Undtagelse. Et skolenavn må stå på de sider, hvor skolen er arbejdsgiver
  //    for en stilling, der følges. Så må siden til gengæld aldrig sige, at det
  //    også er [MIN TIDLIGERE SKOLE].
  const forbudt = [
    [/Emmerske/i, 'nuværende skoles navn'],
    [/Kløver-?Skolen/i, 'tidligere skoles navn'],
    [/Felsted Centralskole/i, 'tidligere skoles navn'],
    // Høje Kolstrup Skole er ejerens tidligere arbejdsplads, men siden 11. september
    // også arbejdsgiver for en fulgt stilling, så navnet må stå på alle sider.
    // Koblingen til ejeren fanges i stedet af koblingstjekket nedenfor.
    [/Frueløkke/i, 'privatadresse'],
    [/\b29\s?92\s?31\s?01\b/, 'privat telefonnummer'],
    [/jgq@live\.dk/i, 'privat mailadresse'],
    [/1978-01-31|31[.\-/]01[.\-/]1978/, 'fødselsdato'],
  ];
  for (const [re, hvad, undtag] of forbudt) {
    if ((undtag || []).includes(navn)) continue;
    if (re.test(html)) fejl.push(`${navn}: personoplysning i offentlig kilde · ${hvad}`);
  }
  // Koblingstjek. Navnet på en fulgt skole må ikke kobles til ejerens egen historik.
  const kobling = /(viceskoleleder|souschef|ansat|arbejdede|arbejdet|var jeg|min tid|mine år)[^.<]{0,60}Høje Kolstrup|Høje Kolstrup[^.<]{0,60}(tidligere skole|min gamle|hvor jeg (var|arbejdede)|MIN TIDLIGERE SKOLE)/i;
  if (kobling.test(html)) fejl.push(`${navn}: skolenavn koblet til egen historik · Høje Kolstrup`);

  // 4. Sprogregler i egen prosa
  const prosa = kunEgenProsa(html);
  if (/[—–]/.test(prosa)) {
    const eks = prosa.match(/.{0,40}[—–].{0,40}/)[0].replace(/\s+/g, ' ').trim();
    advarsler.push(`${navn}: tankestreg i prosa · "${eks}"`);
  }
  const semi = prosa.replace(/&[a-z]+;|&#\d+;/g, '').match(/[^>]{0,50};[^<]{0,50}/g);
  if (semi) advarsler.push(`${navn}: semikolon i prosa · "${semi[0].replace(/\s+/g, ' ').trim()}"`);

  // 6. Løntal
  loentjek(navn, html, true);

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

// Løntal må heller ikke stå i kalenderens datoer eller i projektets dokumenter.
const oevrige = ['src/events.mjs', 'README.md', 'CLAUDE.md'];
for (const mappe of ['docs', 'billeder']) {
  if (!(await findes(mappe))) continue;
  for (const f of await readdir(mappe, { recursive: true })) {
    if (f.endsWith('.md')) oevrige.push(`${mappe}/${f}`);
  }
}
for (const sti of oevrige) {
  if (await findes(sti)) loentjek(sti, await readFile(sti, 'utf8'), false);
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
