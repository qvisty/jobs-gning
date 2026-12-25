# Living Brain · jobs-gning

Standard QDES v2.0.0 ved commit `e2cd760` med QDEP v1.0.0 som profil. Senest gennemgået 15. december 2026 på `main` ved commit `0edda50`. Dette er et afledt overblik. Det giver ikke mandat og erstatter ikke de autoritative dokumenter.

## Identitet og strategiske ankre

- **Formål.** Ét sted, der giver ejeren konkret hjælp i en rigtig jobsøgning, fase for fase og stilling for stilling. Succes er bedre opkald, ansøgninger og samtaler. Kilde er `README.md`.
- **Anker 1.** Personoplysninger og ejerens egne løntal holdes ude af det offentlige repo. Løngæt ud fra offentlige kilder må stå i lønafsnittet på en stillingsside. Godkendte beslutninger, D-004, D-006, D-008 og D-017.
- **Anker 2.** Der opfindes aldrig et resultat, og afsendt materiale rettes ikke bagud. Godkendte beslutninger, D-005 og D-007.
- **Anker 3.** Fremdrift kurateres i kilden af agenten ud fra samtalerne med ejeren og aldrig i browseren. Kilde er `CLAUDE.md`.
- **Mandat.** Ejerens beslutninger og `CLAUDE.md`. Hver ændring får en PR og merges straks, D-003. Ingen nye udgifter, tjenester eller konti uden godkendelse.

## Aktiv plan

- **Prioritet lige nu.** Skolelederstillingen på Nydamskolen med frist 7. januar 2027, og stedfortræderstillingen på Gram Skole med frist dagen efter. De to processer kolliderer i januar. Fra 22. december er der et tredje spor, en stilling som skoleledelsesprofil i statens nationale skoletaskforce med frist 24. januar og samtaler fra uge 2. Den aktuelle fremdrift står i statuslisten på hver side og gentages ikke her.
- **Næste afgrænsede handling for standarden.** Ejeren tager stilling til de åbne punkter i `DECISIONS.md`. Derefter en lille opgave efter standarden og en overdragelsestest.
- **Blokeringer.** Ingen tekniske.

## Verificeret tilstand

- Fakta, 15. december 2026. 28 sider, build og tjek uden fejl, tre negative tests bestået. Se `STATUS.md`.
- Fakta. GitHub kører build og tjek på hver PR og på `main`. `main` er ikke beskyttet teknisk.
- Ukendt. Om QDES sparer tid i dette projekt. Der findes ingen måling fra før adoptionen.

## Beslutninger og erfaringer

- D-001. QDES og QDEP er adopteret, kun som dokumentation og instrukser.
- D-009. Direkte merge beholdes. Afvigelsen A-001 fra review-kravet er ejerens undtagelse og genbesøges 1. marts 2027. Følsomme ændringer meldes udtrykkeligt i chatten.
- Erfaring. Åben eller lukket tilstand for kortene på en side huskes i ejerens browser og går forud for sidens egen markering. Et kort, der er åbent i kilden, kan derfor stå lukket hos ejeren. Vigtigt indhold skal kunne nås med et direkte link, og det ene kort, ejeren ikke må miste af syne, mærkes med `data-altid-aaben`. Ansøgningen ligger altid i fase 5, som på alle andre sider.
- Erfaring. Advarselsbokse printes ikke, og hele siden printes, medmindre et ark har sin egen printknap.
- Erfaring. Ejeren dikterer ofte, så navne og fagtermer tjekkes mod materialet, og antagne rettelser nævnes altid.
- D-010. `tjek.mjs` stopper løntal som fejl. Falsk alarm undtages konkret i filen, aldrig ved at slække reglen. Eneste faste undtagelse er lønafsnittet efter D-017.
- D-011. Opslag med løntal arkiveres som sværtede kopier, og `tjek.mjs` læser PDF-filerne.
- D-012. De beskyttede ord står som fingeraftryk i `tjek.mjs`. De skrives aldrig i klar tekst i repoet, heller ikke i kommentarer, tests eller dokumenter.
- D-013. Der merges først, når det automatiske tjek er grønt, og aldrig på rødt.
- D-014. `README.md` rummer formål, teknik og links. Status står kun i `STATUS.md`.

## Risici og overdragelse

- Risiko. De beskyttede ord står fortsat i Git-historikken. Se D-012.
- D-015. Undtagelsen om review beholdes, og `main` skal låses til grønt tjek. Ejeren sætter reglen selv, og den er ikke sat, før `STATUS.md` siger det.
- Åbne beslutninger hos ejeren. Ingen. Én ejerhandling udestår, nemlig at sætte reglen på `main`.
- Arbejdsgang for en ny agent. Læs `CLAUDE.md`, denne fil og `STATUS.md`. Hent `main`, lav ændringen i `src/`, kør `npm run build` og `node tjek.mjs`, åbn en PR, og merge først, når det automatiske tjek er grønt.

## Kildekort

- Instrukser og sprogregler, `../CLAUDE.md`
- Beslutninger, afvigelser og forslag, `DECISIONS.md`
- Regler og kvalitetsporte, `INVARIANTS.md`
- Teknisk status med evidens, `STATUS.md`
- Fremdrift pr. stilling, statuslisten øverst i `../src/jobs/*.html`
- Datoer, `../src/events.mjs`
- Historik, Git og de mergede PR'er
- Standard, `https://github.com/qvisty/qdes/tree/e2cd760877b0f3cc7be58ce3b42cc585fa08a5f4`
- Profil, `https://github.com/qvisty/qdigital/blob/3049aad6bc0aaee4c14b45fd49f15b8663afc3c1/docs/qdep/README.md`
