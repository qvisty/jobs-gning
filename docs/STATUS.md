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
| Besøgsarket kan printes alene | Verificeret i PDF | Renderet til PDF i headless browser, fire A4-sider | Ikke afprøvet på en rigtig printer eller på telefon |

## Ikke kørt, ukendt eller blokeret

- Der er ingen CI. Build og tjek køres kun, når agenten gør det.
- Forbuddet mod løntal har ingen teknisk kontrol. `tjek.mjs` søger ikke efter beløb.
- Eksport og import af de private noter er ikke afprøvet.
- Den ugentlige planlagte jobtjek-opgave er ikke kontrolleret i dag.
- Overdragelsestesten fra QDES er ikke kørt. Ingen ny agent har endnu prøvet at finde mål, mandat og næste handling alene ud fra repoet.
- Der er ikke målt tidsforbrug eller gentagelser før adoptionen, så der findes ingen baseline for, om QDES sparer tid. Der kan derfor ikke siges noget om gevinst endnu.

## Resterende risici

- `tjek.mjs` indeholder selv de navne, den holder ude af siderne, og repoet er offentligt. Se F-003.
- Adgangslåsen er klient-side. Indholdet kan læses i kilden. Se D-004.
- Statusafsnittet i `README.md` er forældet og modsiger den faktiske tilstand. Se F-004.
- Ejerens private noter findes kun i ejerens browser og forsvinder, hvis browserdata ryddes.

## Næste handling

D-006 til D-008 blev bekræftet 15. december 2026. A-001 blev afgjort med D-009 samme dag. Ejeren tager stilling til forslagene F-001 til F-004 i `DECISIONS.md`. Derefter køres en lille afgrænset opgave efter standarden, og overdragelsestesten gennemføres.
