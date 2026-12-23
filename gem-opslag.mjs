#!/usr/bin/env node
// Gemmer et stillingsopslag som PDF i opslag/, så det findes, når det ikke
// længere ligger online (D-016). Køres af agenten, når en ny stilling lægges ind.
//
//   node gem-opslag.mjs --url <adresse> --ud opslag/<navn>.pdf
//   node gem-opslag.mjs --tekst <fil.txt> --titel "<overskrift>" --kilde "<hvorfra>" --ud opslag/<navn>.pdf
//
// Tilvalg:
//   --svaert "<tekst>"   Sværter teksten, før der printes. Kan gentages. Bruges til
//                        løntal, som aldrig må stå i repoet (D-006 og D-011).
//                        Teksten fjernes helt og erstattes af sorte blokke.
//   --dato "<dato>"      Datoen, opslaget blev hentet eller indsendt. Standard er i dag.
//   --erstat             Overskriver en fil, der findes i forvejen.
//
// Værktøjet bruger Playwright med Chromium fra miljøet. Det er ikke en del af
// projektets afhængigheder, og det automatiske tjek kører det ikke.
// Kør `node tjek.mjs` bagefter. Tjekket læser PDF-filen for løntal.

import { createRequire } from 'node:module';
import { readFile, access, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';

const arg = process.argv.slice(2);
const valg = { svaert: [] };
for (let i = 0; i < arg.length; i++) {
  const a = arg[i];
  if (a === '--erstat') valg.erstat = true;
  else if (a === '--svaert') valg.svaert.push(arg[++i]);
  else if (a.startsWith('--')) valg[a.slice(2)] = arg[++i];
}

function stop(besked) {
  console.error('✗ ' + besked);
  process.exit(1);
}

if (!valg.ud || !/^opslag\/[a-z0-9-]+\.pdf$/.test(valg.ud)) {
  stop('Angiv --ud opslag/<navn>.pdf. Navnet må kun have små bogstaver, tal og bindestreg.');
}
if (!valg.url && !valg.tekst) stop('Angiv enten --url eller --tekst.');
if (valg.tekst && (!valg.titel || !valg.kilde)) stop('Med --tekst skal --titel og --kilde også angives.');
if (!valg.erstat) {
  try {
    await access(valg.ud);
    stop(`${valg.ud} findes allerede. Brug --erstat, hvis den skal overskrives.`);
  } catch { /* filen findes ikke, og det er meningen */ }
}

const dato = valg.dato || new Date().toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric' });
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let chromium;
try {
  chromium = createRequire(import.meta.url)('playwright').chromium;
} catch {
  stop('Playwright findes ikke i dette miljø. Værktøjet skal køres et sted med Playwright og Chromium.');
}

const browser = await chromium.launch();
const side = await browser.newPage({ viewport: { width: 1100, height: 1400 } });

if (valg.url) {
  const svar = await side.goto(valg.url, { waitUntil: 'networkidle', timeout: 60000 });
  if (!svar || !svar.ok()) {
    await browser.close();
    stop(`Siden svarede ${svar ? svar.status() : 'ikke'}. Opslaget er måske taget ned. Brug --tekst i stedet.`);
  }
  // Bannere, der ligger fast oven på siden, dækker opslaget i en udskrift. De skjules i
  // arkivkopien. Der klikkes ikke på noget, og der gives ikke samtykke til noget.
  await side.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      const stil = getComputedStyle(el).position;
      if (stil === 'fixed' || stil === 'sticky' || el.matches('[role="dialog"], [aria-modal="true"]')) {
        el.style.setProperty('display', 'none', 'important');
      }
    }
  });
} else {
  const raa = await readFile(valg.tekst, 'utf8');
  const afsnit = raa.replace(/\r/g, '').split(/\n{2,}/).map((a) => a.trim()).filter(Boolean)
    .map((a) => `<p>${esc(a).replace(/\n/g, '<br>')}</p>`).join('\n');
  await side.setContent(`<!doctype html><html lang="da"><head><meta charset="utf-8"><style>
    body { font: 11pt/1.5 Georgia, 'Times New Roman', serif; color: #111; margin: 0; }
    h1 { font: bold 17pt/1.25 Arial, Helvetica, sans-serif; margin: 0 0 12pt; }
    .arkiv { font: 9pt/1.4 Arial, Helvetica, sans-serif; border: 1pt solid #666; padding: 6pt 8pt; margin: 0 0 16pt; }
    p { margin: 0 0 9pt; }
  </style></head><body>
  <div class="arkiv"><strong>Arkivkopi af stillingsopslag.</strong> Gengivet fra den tekst, der blev kopieret fra opslaget ${esc(dato)}. Kilde ${esc(valg.kilde)}. Sidens menuer og bundtekst er udeladt. Løntal er sværtet, hvis opslaget oplyste dem.</div>
  <h1>${esc(valg.titel)}</h1>
  ${afsnit}
  </body></html>`);
}

// Sværtning. Teksten fjernes fra siden og erstattes af blokke, så den ikke kan læses ud af PDF-filen.
let svaertet = 0;
for (const t of valg.svaert) {
  const antal = await side.evaluate((tekst) => {
    let n = 0;
    const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const noder = [];
    while (gang.nextNode()) noder.push(gang.currentNode);
    for (const node of noder) {
      if (!node.nodeValue.includes(tekst)) continue;
      n += node.nodeValue.split(tekst).length - 1;
      node.nodeValue = node.nodeValue.split(tekst).join('█'.repeat(Math.max(4, tekst.length)));
    }
    return n;
  }, t);
  if (antal === 0) {
    await browser.close();
    stop(`Teksten "${t}" findes ikke på siden, så den kunne ikke sværtes. Intet er gemt.`);
  }
  svaertet += antal;
}

await mkdir(dirname(valg.ud), { recursive: true });
const hoved = valg.url
  ? `<div style="font:7pt Arial;width:100%;padding:0 12mm;color:#444">Arkiveret ${esc(dato)} fra ${esc(valg.url)}</div>`
  : '<div></div>';
await side.pdf({
  path: valg.ud,
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: hoved,
  footerTemplate: '<div style="font:7pt Arial;width:100%;text-align:center;color:#444"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  margin: { top: '18mm', bottom: '16mm', left: '16mm', right: '16mm' },
});
await browser.close();

// Efterkontrol. En næsten tom fil betyder som regel en cookiemur eller en side uden indhold.
let tegn = null;
try {
  tegn = execFileSync('pdftotext', [valg.ud, '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).replace(/\s+/g, ' ').length;
} catch { /* pdftotext mangler, så længden kendes ikke */ }
console.log(`✓ Gemt ${valg.ud}` + (tegn === null ? '' : ` · ${tegn} tegn tekst`) + (svaertet ? ` · ${svaertet} steder sværtet` : ''));
if (tegn !== null && tegn < 800) console.log('! Filen har meget lidt tekst. Åbn den og se efter, om opslaget er med.');
console.log('Kør node tjek.mjs, og link til filen under Kilder på stillingssiden.');
