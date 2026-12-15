# Verificeret status

Denne fil ejer den aktuelle, efterprøvede tilstand for projektets teknik. Fremdriften i de enkelte jobsøgninger står ikke her. Den står i statuslisten øverst på hver stillingsside, som `CLAUDE.md` beskriver.

## Måling ved adoptionen

Dato 15. december 2026. Commit `0edda50` på `main`. Miljø er en cloud-session med Node 22.23.5 og en headless browser. Det er samtidig projektets baseline for QDES.

| Påstand | Status | Evidens | Begrænsning |
|---|---|---|---|
| Sitet består af 28 sider, som alle er med i build-listen | Verificeret | `node tjek.mjs` melder 28 sider og slutter med kode 0 | Ingen |
| De genererede sider svarer til kilden | Verificeret | `npm run build` efterlod ingen ændringer i Git | Målt på én commit |
| `tjek.mjs` stopper et forbudt ord på en side | Verificeret | Negativ test. Et forbudt ord blev sat ind i en kildefil, og tjekket sluttede med kode 1. Ændringen blev fjernet igen | Ét ord og én fil afprøvet |
| `tjek.mjs` fanger semikolon i egen prosa | Verificeret | Negativ test med en midlertidig ændring | Kun semikolon afprøvet |
| `tjek.mjs` stopper en side, der mangler i build-listen | Verificeret | Negativ test med en midlertidig kopi af en side, kode 1 | Ingen |
| Siden er låst uden gyldig cookie | Verificeret | Den byggede Nydam-side blev åbnet i en browser uden cookie og viste kun låseskærmen | Åbnet som lokal fil, ikke fra den udgivne adresse. Én side |
| Den udgivne side er opdateret | Verificeret | Nydam-siden blev hentet fra GitHub Pages med svar 200 og indeholdt dagens seneste ændring | Kun én side kontrolleret |
| `tjek.mjs` stopper et løntal | Verificeret 15. december 2026 efter D-010 | Syv negative tests sluttede med kode 1. Beløb ved lønord i prosa, løntrin med nummer, honorar i et arkiveret citat, startløn i kalenderdata, løntal i `docs/`, millionbeløb ved løn og beløb uden tusindtalspunktum. Alle midlertidige ændringer blev fjernet igen | Opdigtede tal i én fil ad gangen. Se de kendte huller nedenfor |
| Lønkontrollen rammer ikke budgettal | Verificeret 15. december 2026 | Tre kontroltests sluttede med kode 0. Budgettal uden lønord, telefonnummer og dato ved et lønord, og ordet belønning ved et tal. De 28 sider med deres mange budgettal går igennem med én konkret undtagelse | Undtagelsen står i `tjek.mjs` og gælder én sætning på Vonsild-siden, hvor lønordet er lønudgifter |
| Undtagelsen gælder kun den navngivne fil | Verificeret 15. december 2026 | Den undtagne sætning blev kopieret til en anden side, og tjekket sluttede med kode 1 | Ingen |
| Besøgsarket kan printes alene | Verificeret i PDF | Renderet til PDF i headless browser, fire A4-sider | Ikke afprøvet på en rigtig printer eller på telefon |

## Ikke kørt, ukendt eller blokeret

- Der er ingen CI. Build og tjek køres kun, når agenten gør det.
- Lønkontrollen har kendte huller. Den fanger ikke et beløb skrevet med ord, et løntrin skrevet som bare trin og et tal, og et løntal, der står mere end 200 tegn fra nærmeste lønord. Begge de to første er afprøvet og går igennem.
- Lønkontrollen læser ikke PDF-filer og billeder. To arkiverede opslag i `opslag/` indeholder opslagets egne tal for løn og honorar. Se F-005.
- Eksport og import af de private noter er ikke afprøvet.
- Den ugentlige planlagte jobtjek-opgave er ikke kontrolleret i dag.
- Overdragelsestesten fra QDES er ikke kørt. Ingen ny agent har endnu prøvet at finde mål, mandat og næste handling alene ud fra repoet.
- Der er ikke målt tidsforbrug eller gentagelser før adoptionen, så der findes ingen baseline for, om QDES sparer tid. Der kan derfor ikke siges noget om gevinst endnu.

## Resterende risici

- `tjek.mjs` indeholder selv de navne, den holder ude af siderne, og repoet er offentligt. Se F-003.
- Adgangslåsen er klient-side. Indholdet kan læses i kilden. Se D-004.
- Statusafsnittet i `README.md` er forældet og modsiger den faktiske tilstand. Se F-004.
- De fire løntal, der blev fjernet 15. december 2026, står fortsat i Git-historikken. Historikken er ikke omskrevet.
- Ejerens private noter findes kun i ejerens browser og forsvinder, hvis browserdata ryddes.

## Næste handling

D-006 til D-008 blev bekræftet 15. december 2026. A-001 blev afgjort med D-009 samme dag. F-001 blev afgjort med D-010 samme dag og er gennemført. Ejeren tager stilling til forslagene F-002 til F-005 i `DECISIONS.md`. Derefter køres en lille afgrænset opgave efter standarden, og overdragelsestesten gennemføres.
