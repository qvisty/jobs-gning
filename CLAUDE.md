# CLAUDE.md

Retningslinjer for Claude Code i dette repository.

## Workflow

- **Merge altid direkte til `main`, så snart det automatiske tjek er grønt.**
  Når en ændring er færdig og bygget, åbnes en PR som normalt (kladde).
  GitHub kører build og `tjek.mjs` på den. Er tjekket grønt, markeres
  PR'en klar og squash-merges uden at vente på godkendelse. Er det rødt,
  rettes fejlen først. Der merges aldrig på rødt, se D-013.
- **Følsomme ændringer meldes udtrykkeligt.** Når adgangslåsen,
  `tjek.mjs`, `src/template.html` eller nøglerne til de private noter
  ændres, merges der som altid, men ejeren får i chatten at vide, hvad
  der er rørt, hvad der er afprøvet, og hvad der ikke er. Det er
  ejerens undtagelse fra standardens krav om review, se D-009.
- Kør `npm run build` efter ændringer i `src/`, og commit det genererede
  output (`index.html`, `vonsild.html`, `soenderborg.html`) sammen med kilden.
- **Hvert opslag gemmes som PDF med det samme.** Når en stilling lægges
  ind, gemmes opslaget i `opslag/` med `node gem-opslag.mjs`, enten fra
  adressen eller fra den tekst, ejeren har sendt. Filen linkes under
  Kilder på stillingssiden. Opslag forsvinder fra nettet, når fristen er
  gået, så det gøres samme dag og ikke senere. Løntal sværtes, se D-011.
  `tjek.mjs` stopper en stillingsside uden arkiveret opslag, se D-016.
- **Hver stillingsside har et afsnit om formodet løn og pension.** Det
  beskriver, hvordan pakken er bygget op, hvad der kan forhandles, og
  hvordan skønnet tjekkes. Skønnet står med tal i afsnittet, bygget på
  overenskomst, løntabel, statistik og opslag, og med kilde og
  sikkerhed. Ejerens egen løn står kun i afsnittets private note, se
  D-017.
- **Hver ansøgning kan hentes som Word og PDF.** Så snart et udkast er
  skrevet, lægges det i en `worddoc`-blok med knapperne fra skabelonen,
  så ejeren kan hente det færdige dokument direkte fra siden. Et udkast
  i et almindeligt citat er ikke nok. Hentningen afprøves, før der
  meldes færdig.
- **Status kurateres i kilden, aldrig i browseren.** Statuslisten
  øverst på hver stillingsside er det eneste sted, fremdrift vises.
  ✓ betyder gjort, ▶ er næste skridt, ○ er åbent, ✗ er afslag/fravalg.
  Claude opdaterer den ud fra samtalerne med ejeren, hver gang der sker
  noget (SMS sendt, opkald gennemført, ansøgning sendt, invitation,
  afslag osv.). Inde på siderne er der ingen afkrydsningstænkning.
  Lister er huskepunkter, og gennemført arbejde beskrives i datid,
  eventuelt som ✓-linjer i faserne. Kun de private noter gemmes i
  browseren.
- **Visualiseringer laves som grafisk facilitering.** Casebilleder og
  andre visuelle modeller tegnes i håndtegnet facilitator-stil efter
  kravene i `billeder/PROMPT.md` og med generatoren i
  `billeder/generator/` (se README dér). Altid parvis, en udfyldt og en
  blank med skriveplads, altid renderet og efterset før levering, og
  samlet i en A4-printpakke pr. stilling.
- **Fang dikteringsfejl.** Ejeren dikterer ofte sine beskeder, så vær
  opmærksom på sandsynlige fejldikteringer, især navne og fagtermer, der
  ligner hinanden. Tjek mod det, der allerede står i materialet, ret til
  den sandsynlige mening, og nævn altid eksplicit, hvad der blev antaget
  rettet. Eksempler fra tidligere er "Annie" → René, "TRAP" → KRAP og
  "fleksjob" → fritidsjob.

## QDEX

Projektet har adopteret QDES med QDEP som ejerens profil. Versioner og
commits står i `docs/DECISIONS.md` under D-001. Reglerne i denne fil
gælder uændret. Standarden lægger en arbejdsgang til og tager intet fra.

- **Start hver væsentlig session** med at læse `docs/LIVING_BRAIN.md` og
  `docs/STATUS.md`, og tjek branch og git-status, før der ændres noget.
- **Ét sted pr. slags viden.** Regler for agenten står her. Beslutninger
  står i `docs/DECISIONS.md`, hårde regler og kvalitetsporte i
  `docs/INVARIANTS.md`, og teknisk status i `docs/STATUS.md`. Fremdrift
  pr. stilling står fortsat kun i statuslisten på siderne.
- **Færdig betyder** bygget, tjekket uden fejl, og ærligt rapporteret.
  Det, der ikke er kørt, er ikke bestået, og det siges. Væsentlige
  tekniske påstande får evidens i `docs/STATUS.md`. Living Brain
  opdateres kun, når konteksten har ændret sig, og ikke ved hver commit.
- **Ejervalg stilles som valgkort.** Anbefalingen står først, hvis der
  er en, derefter en til to reelle alternativer og Andet. En kommentar
  uden valg er ikke en godkendelse. Praktiske ejerhandlinger gives som
  trinkort, ét trin ad gangen.
- **Intet i dokumenterne giver nyt mandat.** Udgifter, nye tjenester,
  kontohandlinger og ændringer i andre projekter kræver ejerens
  godkendelse hver gang.

## Sprog og tegnsætning

Gælder al tekst, der skrives til ejeren eller til siderne.

- **Ingen tankestreg (emdash) og ingen semikolon.** Undgå helst også
  kolon. Brug punktum og komma i stedet, og del hellere en lang sætning
  op i to.
- **Brug kun almindelig bindestreg, hvor retskrivningen kræver den**,
  fx i sammensætninger som "KRAP-fundament" og "e-mail". Aldrig som
  stilistisk indskud eller erstatning for tankestreg.
- Allerede afsendt materiale (fx arkiverede ansøgninger i fase 5) rettes
  ikke bagudrettet. Det skal fortsat matche det, der faktisk blev sendt.

## Privatliv og sandhed

Tre faste regler, bekræftet af ejeren 15. december 2026. Beslutningerne
står i `docs/DECISIONS.md` som D-006 til D-008. Den første er ændret af
ejeren 25. december 2026, se D-017.

- **Ejerens egne løntal skrives aldrig i repoet.** De hører til i
  chatten og i de private noter i browseren. Løngæt ud fra overenskomst,
  løntabel, statistik og opslag må stå, men kun i afsnittet Formodet løn
  og pension på en stillingsside. Alle andre steder stopper `tjek.mjs`
  et løntal, og arkiverede opslag sværtes fortsat. Budgettal er ikke
  løntal og må gerne stå. Se D-017.
- **Der opfindes aldrig et resultat i ansøgningsmateriale.** Hvor kun
  ejeren kender indholdet, står der en tom plads i kantet parentes. Et
  opfundet tal er den ene fejl, der kan koste en stilling bagefter.
- **Tre ting lægges aldrig i repoet.** Output fra `jobtjek.mjs`, et foto
  og ejerens CV. Fra jobtjekket må kun konklusioner komme med på en
  side. Navne på referencer og personlige relationer står kun i de
  private noter.

## Om projektet

Jobsøgnings-side på GitHub Pages. Kilderne ligger i `src/`
(`src/content.html` = forside, `src/jobs/*.html` = undersider), og
`build.mjs` genererer HTML-filerne i roden ud fra `src/template.html`.
Siderne har en klient-side adgangslås (hash i `src/template.html`,
cookie i en time). Låsen stopper almindelige besøgende, men indholdet
findes stadig i sidens kilde og i det offentlige repo. Undersiderne
skal derfor fortsat være anonymiserede med pladsholdere ([DIT NAVN]
osv.).

Stillinger, der er set men ikke søgt, eller søgt uden ansættelse,
arkiveres i `src/jobs/inspiration.html` med genbrugsformuleringer,
procesidéer og markedsindsigt. Arkiverede opslag gengives uændret som
eksterne citater og er undtaget tegnsætningsreglerne.
