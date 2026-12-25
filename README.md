# Jobsøgning

> Et personligt jobsøgningsværktøj. En GitHub Pages-side med adgangslås, der samler stillinger, ansøgninger og skræddersyet hjælp til hver fase af en konkret jobsøgning.

> **Status i Paperclip:** `planned` (tidlig implementering i gang) · **Repo:** [github.com/qvisty/jobs-gning](https://github.com/qvisty/jobs-gning) · Del af ClipCores portefølje af personlige, værdiskabende værktøjer.

---

## Formål og vision

Formålet er at give ejeren optimal og konkret hjælp til jobsøgning ét sted. Siden er offentligt tilgængelig, så den er nem at finde og åbne, og den har en adgangslås, der stopper almindelige besøgende.

Når en spændende stilling dukker op, registreres jobbet, og der skrives skræddersyet hjælp til hver fase af jobsøgningen.

- Hjælp forud for første kontakt
- Telefonisk kontakt med taleseddel, strategi og gode spørgsmål
- Ansøgning, som kan hentes som Word og PDF
- Forberedelse til samtaler
- Casehjælp med tegnede modeller og printpakke
- Lønforhandling
- God opstart

Dertil kommer en vurdering af match med profil og karriereplan.

## Hvad der ikke ligger her

Repoet er offentligt, og adgangslåsen er klient-side. Derfor er siderne anonymiserede med pladsholdere, og tre ting lægges aldrig i repoet. Det er ejerens CV, et foto og output fra jobtjekket. Ejerens egne løntal skrives heller aldrig her, og løngæt står kun i lønafsnittet på en stillingsside. Reglerne står i [`CLAUDE.md`](CLAUDE.md) og [`docs/INVARIANTS.md`](docs/INVARIANTS.md).

## Status

Status står kun ét sted. Den aktuelle og efterprøvede tekniske status står i [`docs/STATUS.md`](docs/STATUS.md), overblikket i [`docs/LIVING_BRAIN.md`](docs/LIVING_BRAIN.md) og beslutningerne i [`docs/DECISIONS.md`](docs/DECISIONS.md). Fremdrift pr. stilling står i statuslisten øverst på hver stillingsside.

## Teknik og opsætning

- **Stak.** Statisk site i HTML, genereret med et Node-baseret build-script uden afhængigheder.
- **Hosting.** GitHub Pages fra `main`.
- **Struktur.** `src/template.html` er skabelonen, `src/content.html` er forsiden, og `src/jobs/*.html` er undersiderne. Build genererer de færdige sider i roden.
- **Arkiv af opslag.** `gem-opslag.mjs` gemmer et stillingsopslag som PDF i `opslag/`, fra en adresse eller fra tekst. Det kræver Playwright med Chromium og køres ikke af det automatiske tjek.
- **Kvalitetstjek.** `tjek.mjs` kontrollerer links, anonymitet, løntal og tegnsætning. GitHub kører build og tjek på hver PR, og der merges kun på grønt.

```bash
npm run build     # genererer forsiden og undersiderne
node tjek.mjs     # kvalitetstjek, skal ende uden fejl
```

## Links

- **GitHub-repo:** [github.com/qvisty/jobs-gning](https://github.com/qvisty/jobs-gning)
- **Build-script:** [`build.mjs`](https://github.com/qvisty/jobs-gning/blob/main/build.mjs)
- **Skabelon:** [`src/template.html`](https://github.com/qvisty/jobs-gning/blob/main/src/template.html)
- **README-standard:** [CLIA-4052](/CLIA/issues/CLIA-4052)

---
_Sidst opdateret: 2026-12-16 · Vedligeholdes som del af [CLIA-4052](/CLIA/issues/CLIA-4052)._
