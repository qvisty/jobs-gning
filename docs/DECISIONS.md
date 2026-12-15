# Beslutninger

Denne fil ejer projektets beslutninger og deres begrundelser. Regler for agenten står i `CLAUDE.md` og gentages ikke her. Her står kun, hvad der er besluttet, af hvem og på hvilket grundlag. Forslag er ikke beslutninger, før ejeren har valgt.

## Godkendte beslutninger

| ID og dato | Beslutning | Alternativer og begrundelse | Evidens | Godkendt af | Genbesøg |
|---|---|---|---|---|---|
| D-001, 2026-12-15 | Projektet adopterer QDES v2.0.0 med QDEP v1.0.0 som ejerens profil. QDES er låst til commit `e2cd760877b0f3cc7be58ce3b42cc585fa08a5f4` i `qvisty/qdes`. QDEP er læst ved commit `3049aad6bc0aaee4c14b45fd49f15b8663afc3c1` i `qvisty/qdigital`. | Alternativerne var at starte et nyt projekt eller at udforske en idé uden ændringer. Adoptionen omfatter kun dokumentation og agentinstrukser. Ingen ændring af siderne, ingen nye tjenester og ingen nye rettigheder. | Valgkort besvaret i sessionen 15. december 2026 med valget Adoptér i jobs-gning. | Ejeren | Ved ny QDES- eller QDEP-version. Opgradering sker kun efter godkendelse. |
| D-002, 2026-12-15 | Samarbejdsprofilen er QDES Human-AI Collaboration v1.1 med QDEP's adapter. Dansk, valgkort ved ejervalg og trinkort ved praktiske ejerhandlinger. | Følger af D-001 og er ejerens faste præference ifølge QDEP. Valgkort stilles med den indbyggede valgkontrol, og fri tekst i chatten er en ligeværdig svarvej. | QDEP `COLLABORATION.md` ved den commit, der står i D-001. | Ejeren, gennem valget af profil | Sammen med D-001 |
| D-003, før adoptionen | Hver ændring får sin egen PR og squash-merges direkte til `main` uden at vente på godkendelse. | Ejeren følger siderne og ikke koden, og ventetid på review ville stoppe arbejdet. Bekræftet igen i D-009. | `CLAUDE.md`, afsnittet Workflow | Ejeren | Sammen med D-009 |
| D-004, før adoptionen | Personoplysninger holdes ude af det offentlige repo. Siderne bruger pladsholdere, og adgangslåsen regnes ikke som beskyttelse af indholdet. | Låsen er klient-side, og indholdet findes i kilden. Anonymisering er derfor den egentlige kontrol. | `CLAUDE.md`, afsnittet Om projektet. Håndhæves af `tjek.mjs`, se `INVARIANTS.md` L-01. | Ejeren | Hvis repoet gøres privat |
| D-005, før adoptionen | Allerede afsendt materiale rettes aldrig bagud. Arkiverede opslag gengives uændret, bortset fra løntal, se D-011. | Arkivet skal matche det, der faktisk blev sendt eller stod i opslaget. | `CLAUDE.md`, afsnittet Sprog og tegnsætning | Ejeren | Ingen |
| D-006, 2026-12-15 | Løntal skrives aldrig i repoet. Budgettal er ikke løntal. | Reglen blev fulgt i forvejen efter mundtlig instruks, men stod ingen steder. Alternativerne var at lade den stå kun i denne log eller at udskyde. Ejeren valgte at få den skrevet ind i `CLAUDE.md`. | Valgkort besvaret 15. december 2026. Ordlyden står i `CLAUDE.md`, afsnittet Privatliv og sandhed. Teknisk kontrol fra D-010. | Ejeren | Ingen |
| D-007, 2026-12-15 | Der opfindes aldrig et resultat i ansøgningsmateriale. | Samme valgkort og samme begrundelse som D-006. | Valgkort besvaret 15. december 2026. Ordlyden står i `CLAUDE.md`. | Ejeren | Ingen |
| D-008, 2026-12-15 | Output fra `jobtjek.mjs`, et foto og ejerens CV lægges aldrig i repoet. Navne på referencer og personlige relationer står kun i de private noter. | Samme valgkort og samme begrundelse som D-006. | Valgkort besvaret 15. december 2026. Ordlyden står i `CLAUDE.md`. | Ejeren | Ingen |
| D-009, 2026-12-15 | Direkte merge beholdes for alle ændringer. Afvigelsen A-001 fra standardens krav om menneskeligt review er ejerens bevidste, tidsbegrænsede undtagelse. | Alternativerne var at lade følsomme ændringer vente på ejerens ok, eller at udskyde. Ejeren følger siderne og ikke koden, så et review ville være en kontrol på papiret. Den kompenserende kontrol er, at `tjek.mjs` køres før hver merge, og at følsomme ændringer meldes udtrykkeligt i chatten med det, der er afprøvet. | Valgkort besvaret 15. december 2026. Reglen står i `CLAUDE.md`, afsnittet Workflow. | Ejeren | 1. marts 2027, eller når F-002 er afgjort. F-001 blev afgjort med D-010 |
| D-010, 2026-12-15 | `tjek.mjs` stopper løntal som fejl. Et beløb tæt på et lønord og et løntrin eller en grundløn med nummer giver fejlkode, også i arkiverede citater, i kalenderens datoer og i projektets dokumenter. De fire løntal, der stod på siderne, er fjernet og erstattet med en henvisning til opslaget. | Alternativerne var en advarsel uden stop eller at lade reglen hvile på agentens opmærksomhed. Ejeren valgte kontrol som fejl. Falsk alarm på et tal, der ikke er løn, undtages konkret i `tjek.mjs` med fil og tekstbid, så undtagelsen kan ses. | Valgkort besvaret 15. december 2026. Negative tests og kontroltests står i `STATUS.md`. Valgkortet nævnte tre løntal. Kontrollen fandt et fjerde, et skøn på Vejen-siden, som er fjernet efter samme regel. | Ejeren | Når F-002 er afgjort |
| D-011, 2026-12-15 | Arkiverede opslag, der selv oplyser løn eller honorar, gemmes som sværtede kopier. Kun tallene sværtes, og teksten bag fjernes. `tjek.mjs` læser nu også PDF-filerne i `opslag/`. | Alternativerne var en undtagelse for uændrede originale opslag eller at slette filerne. Ejeren valgte sværtning, som følger D-006 fuldt ud og bevarer resten af opslaget. Det er en bevidst afvigelse fra D-005 for netop løntal. | Valgkort besvaret 15. december 2026. To filer er sværtet, Haderslev-chefstillingen og tvSyd. Evidens står i `STATUS.md`. | Ejeren | Ingen |

## Afvigelser fra standarden

| ID | Afvigelse | Status |
|---|---|---|
| A-001 | QDES beder om menneskeligt review, før ændringer med persondatarisiko frigives. Projektet merger alt med det samme. | Accepteret af ejeren som tidsbegrænset undtagelse, se D-009. Genbesøges 1. marts 2027 |

## Forslag, ikke besluttet

| ID | Forslag | Hvorfor |
|---|---|---|
| F-002 | Lad en automatisk kontrol køre build og `tjek.mjs` på hver PR. | I dag findes ingen CI, så kontrollen afhænger af, at agenten husker at køre den. Kræver ejerens tilladelse til at aktivere workflows. |
| F-003 | Fjern de beskyttede navne fra `tjek.mjs`, fx ved at sammenligne med hashværdier. | Filen indeholder selv de navne, den holder ude af siderne, og repoet er offentligt. |
| F-004 | Opdatér eller forkort statusafsnittet i `README.md`. | Det beskriver et tidligt skelet med få sider og er forældet. `STATUS.md` er nu den autoritative kilde. |
