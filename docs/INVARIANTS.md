# Invarianter og kvalitetsporte

Denne fil ejer projektets hårde regler og kravene til, hvad der skal være kørt før en merge. Et krav er ikke et bevis på, at det er gennemført. Status og evidens står i `STATUS.md`.

## Risiko pr. slags ændring

Projektet er en statisk side med ejerens jobsøgning. Den væsentligste risiko er privatliv, fordi repoet er offentligt.

| Slags ændring | Niveau | Begrundelse |
|---|---|---|
| Billeder og visuelle modeller | R1 | Ingen persondata, let at rette |
| Indhold på siderne, datoer, kalender | R2 | Kan lække oplysninger, og en forkert dato kan koste en frist |
| Adgangslåsen, `tjek.mjs`, skabelonen og nøglerne til de private noter | R3 | Rører persondata, adgang eller risiko for tab af ejerens noter |
| Handlinger uden for repoet, fx mail, kalender og planlagte opgaver | R3 | Sideeffekter hos ejeren, som ikke kan rulles tilbage med Git |

## Lokale invarianter

| Lokalt ID | QDES-ID | Krav | Kilde | Håndhævelse | Negativ test |
|---|---|---|---|---|---|
| L-01 | INV-007 | Ingen personoplysninger og ingen beskyttede skolenavne på siderne | D-004 | `tjek.mjs`, fingeraftryk af de beskyttede ord, koblingstjek og to generelle regler for dato og mail, giver fejlkode (D-012) | Ja, se `STATUS.md` |
| L-02 | INV-007 | Ejerens egne løntal står aldrig i repoet. Løngæt står kun i afsnittet Formodet løn og pension | D-006, D-017 | `tjek.mjs`, lønkontrol, giver fejlkode uden for afsnittet. Læser sider, kalenderdata, dokumenter og PDF-filerne i `opslag/`, men ikke billeder. Inde i afsnittet er der ingen automatisk kontrol | Ja, se `STATUS.md` |
| L-03 | INV-014 | Ingen opfundne resultater i ansøgningsmateriale, og status på siderne bygger på det, ejeren har fortalt | D-007, `CLAUDE.md` | Agentinstruks. Tomme pladser i kantet parentes, hvor kun ejeren kender indholdet | Kan ikke testes maskinelt |
| L-04 | INV-001 | Ejerens private noter må ikke gå tabt. Nøglerne i `data-notes` omdøbes ikke, og noterne kan eksporteres | Skabelonen | Eksport- og importknapper i skabelonen. Ingen kontrol af, at en nøgle ikke omdøbes | Nej |
| L-05 | INV-011 | Siden er låst, når adgangen ikke er bekræftet, også uden JavaScript | Skabelonen | Låseklassen sidder på siden som udgangspunkt og fjernes kun ved gyldig cookie | Observeret, se `STATUS.md` |
| L-06 | INV-012 | De genererede sider i roden svarer altid til kilden i `src/` | `CLAUDE.md`, Workflow | `npm run build` køres og output committes sammen med kilden | Ja, se `STATUS.md` |
| L-07 | INV-010 | Hver side er med i build-listen, interne links virker, og kalenderens bogstaver passer med begivenhederne | `tjek.mjs` | `tjek.mjs` giver fejlkode | Ja, se `STATUS.md` |
| L-08 | INV-012 | Afsendt materiale og arkiverede opslag ændres ikke | D-005 | Agentinstruks. Citater står i `blockquote`, som sprogtjekket springer over | Nej |
| L-09 | INV-013 | Living Brain, chathistorik og hukommelse giver aldrig nyt mandat | QDES afsnit 4 | Mandat findes kun i ejerens beslutninger og `CLAUDE.md` | Kan ikke testes maskinelt |
| L-10 | INV-005 | Ingen nye udgifter, tjenester eller konti uden ejerens godkendelse | QDEP | Agentinstruks. Projektet bruger kun GitHub Pages | Kan ikke testes maskinelt |
| L-11 | INV-008 | Hver ændring kan spores | D-003 | Én PR pr. ændring med beskrivelse, squash-merget til `main` | Git-historikken |
| L-12 | INV-012 | Hver stillingsside har en arkiveret PDF af opslaget i `opslag/` | D-016 | `tjek.mjs` giver fejlkode, når en stillingsside ikke linker til en PDF i `opslag/`, eller når filen mangler | Ja, se `STATUS.md` |

## Begrundede fravalg

| QDES-ID | Fravalg | Begrundelse |
|---|---|---|
| INV-002 | Egentlig adgangskontrol | Låsen er klient-side og stopper kun almindelige besøgende. Det er et kendt og accepteret vilkår, og L-01 er den kompenserende kontrol |
| INV-003 | Uafhængig policy mellem AI og handling | Der er ingen AI i selve produktet. Agentens arbejde kontrolleres af `tjek.mjs`, og GitHub kører kontrollen på hver PR, se D-013. Intet spærrer teknisk for en merge på rødt |
| INV-004 | Idempotens ved gentagne forsøg | Repoets kode har ingen sideeffekter uden for sig selv |
| INV-006 | Fejlstatus og recovery i drift | Der er ingen drift ud over statiske filer. Fejl i build og tjek vises med det samme |
| INV-009 | Migrationer | Der er ingen database. Det nærmeste er nøglerne til de private noter, som er dækket af L-04 |

## Kvalitetsporte

Før merge gælder dette for alle ændringer i `src/`.

1. `npm run build` er kørt, og de genererede sider er committet sammen med kilden.
2. `node tjek.mjs` slutter uden fejl. De to kendte advarsler i afsendt og arkiveret materiale rettes ikke.
3. Ved ændringer på niveau R3 beskrives i PR'en, hvad der er afprøvet, og hvad der ikke er, og ejeren får det samme at vide i chatten. Det er den kompenserende kontrol i D-009.
4. Visuelt arbejde og printark er renderet og set efter før levering.

Port 1 og 2 køres automatisk af GitHub på hver PR og på `main`, se D-013. Agenten venter på grønt og merger aldrig på rødt. `main` er ikke beskyttet teknisk, så selve ventetiden er en regel i `CLAUDE.md` og ikke en spærring. Port 3 og 4 afhænger fortsat af agenten. Ikke kørt er ikke bestået.
