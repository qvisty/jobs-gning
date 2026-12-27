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
| De to arkiverede opslag med løntal er sværtet | Verificeret 16. december 2026 efter D-011 | Teksten blev trukket ud af begge kopier og indeholder ikke tallene. Sammenlignet med originalerne er kun tre tekstlinjer ændret i hver fil. De sværtede sider blev renderet og efterset | Originalerne står fortsat i Git-historikken |
| `tjek.mjs` stopper et løntal i en PDF | Verificeret 16. december 2026 | Med de to originale filer sluttede tjekket med kode 1 og to fejl. Med de sværtede kopier kode 0. Uden pdftotext gav det en advarsel og kode 0 | 24 filer læst. Scannede PDF-filer uden tekstlag ville ikke blive fanget |
| `tjek.mjs` fanger de beskyttede ord uden at indeholde dem | Verificeret 16. december 2026 efter D-012 | 18 negative tests sluttede med kode 1 og den rigtige melding. Hvert skolenavn, også med store bogstaver, genitiv, i en webadresse, med og uden bindestreg og over et linjeskift. Adresse, telefon med og uden mellemrum, privat mail, dato i tre formater, kobling til egen historik før og efter navnet, og et ord i `docs/`. Fire kontroltests sluttede med kode 0. En søgning i `tjek.mjs` efter ordene giver nul linjer | Opdigtede sætninger i én fil ad gangen. Et beskyttet ord midt i et sammensat ord fanges ikke, afprøvet |
| GitHub kører build og tjek på hver PR | Verificeret 16. december 2026 efter D-013 | Kontrollen kørte på PR 254 og blev grøn. To bevidste fejl gav rødt i det rigtige trin. Et dødt link stoppede i kvalitetstjekket, og en kilde ændret uden build stoppede i sammenligningen med kilden. Efter oprydning blev den grøn igen | Kørslen på `main` efter merge er siden set grøn. `main` er ikke teknisk beskyttet, så reglen hviler på arbejdsgangen |
| Hver stillingsside har et arkiveret opslag | Verificeret 23. december 2026 efter D-016 | Fem manglende opslag er gemt med `gem-opslag.mjs`, to fra den levende side og tre fra indsendt tekst. Første side af tre filer er renderet og efterset. To negative tests sluttede med kode 1. Linket fjernet fra en stillingsside, og et link til en fil, der ikke findes. Efter oprydning kode 0. `tjek.mjs` læste 29 PDF-filer for løntal uden fund, og løntallene i det ene opslag er sværtet | Kopierne fra tekst er en gengivelse og ikke et billede af siden. Værktøjet er afprøvet på to adresser. Det kører kun, hvor Playwright findes, og ikke i det automatiske tjek. Ældre sider er kun kontrolleret for, at de har et link, ikke for at filen er det rigtige opslag |
| Lønkontrollen undtager kun lønafsnittet | Verificeret 25. december 2026 efter D-017 | Fem negative tests sluttede med kode 1. Beløb ved lønord uden for afsnittet, løntrin med nummer efter afsnittet, afsnittet uden sit id, et foldeafsnit inde i afsnittet og to kort med samme id. Med de fire sider, som de er, slutter tjekket med kode 0. Alle midlertidige ændringer er fjernet igen | Kun afprøvet på én side. Kontrollen ser ikke, om et tal i afsnittet er et skøn eller ejerens egen løn |
| Egne løntal i løntabellen bliver i browseren | Verificeret 27. december 2026 | Kolonnen Min stilling i dag består af fire private notefelter med fælles nøgler. Prøvetekst skrevet på én stillingsside viste sig på de tre andre. Felterne er skjult på print. Eksport indeholdt de nye nøgler, og import genskabte et slettet felt. Fire sider åbnet i 1280 og 390 bredde uden vandret rulning | Ikke afprøvet på en rigtig telefon. Felterne følger browseren og ikke enheden, så tallene skal skrives eller importeres på hver enhed |
| Besøgsarket kan printes alene | Verificeret i PDF | Renderet til PDF i headless browser, fire A4-sider | Ikke afprøvet på en rigtig printer eller på telefon |

## Ikke kørt, ukendt eller blokeret

- `main` er ikke beskyttet teknisk endnu. Ejeren har besluttet at låse den, se D-015, men reglen er ikke sat. Indtil da forhindrer intet en merge på rødt ud over reglen i `CLAUDE.md`.
- Det automatiske tjek sammenligner de genererede sider med kilden. Kalenderen fjerner overståede måneder ved bygning, så en PR, der bygges lige før et månedsskifte og tjekkes lige efter, kan blive rød uden egentlig fejl. Det er ikke set endnu.
- Lønkontrollen har kendte huller. Den fanger ikke et beløb skrevet med ord, et løntrin skrevet som bare trin og et tal, og et løntal, der står mere end 200 tegn fra nærmeste lønord. Begge de to første er afprøvet og går igennem.
- Lønkontrollen ser ikke ind i afsnittet Formodet løn og pension på stillingssiderne. Dér må løngæt stå efter D-017, og at ejerens egen løn ikke havner dér, hviler på agentens opmærksomhed.
- Lønkontrollen læser ikke billeder. PDF-filer læses kun, hvor programmet pdftotext findes. Mangler det, melder tjekket en advarsel og ikke en fejl.
- Eksport og import af de private noter er ikke afprøvet.
- Den ugentlige planlagte jobtjek-opgave er ikke kontrolleret i dag.
- Overdragelsestesten fra QDES er ikke kørt. Ingen ny agent har endnu prøvet at finde mål, mandat og næste handling alene ud fra repoet.
- Der er ikke målt tidsforbrug eller gentagelser før adoptionen, så der findes ingen baseline for, om QDES sparer tid. Der kan derfor ikke siges noget om gevinst endnu.

## Resterende risici

- De beskyttede ord er fjernet fra `tjek.mjs`, men står fortsat i Git-historikken. Et fingeraftryk kan bekræfte et gæt, og et skolenavn kan gættes blandt få hundrede muligheder. Se D-012.
- Et nyt beskyttet ord kan kun tilføjes ved at regne fingeraftrykket ud uden for repoet. Fremgangsmåden står i kommentaren i `tjek.mjs`.
- Adgangslåsen er klient-side. Indholdet kan læses i kilden. Se D-004.
- De fire løntal og de to usværtede opslag, der blev fjernet 15. december 2026, står fortsat i Git-historikken. Historikken er ikke omskrevet.
- Ejerens private noter findes kun i ejerens browser og forsvinder, hvis browserdata ryddes.

## Næste handling

D-006 til D-008 blev bekræftet 15. december 2026. A-001 blev afgjort med D-009 samme dag. F-001 blev afgjort med D-010 samme dag og er gennemført. F-005 blev afgjort med D-011 og er gennemført. F-003 blev afgjort med D-012 og er gennemført. F-002 blev afgjort med D-013 og er gennemført. F-004 blev afgjort med D-014 og er gennemført. Der er ingen åbne forslag. D-009 blev genbesøgt med D-015. Tilbage hos ejeren står at sætte reglen på `main` i repoets indstillinger. Når det er gjort, efterprøver agenten den og fører evidensen ind her. Derefter køres en lille afgrænset opgave efter standarden, og overdragelsestesten gennemføres.
