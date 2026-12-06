// Fælles datakilde for alle datoer på siden.
// Både forsidens tidslinje, nedtællingen øverst og månedskalenderen
// (kalender.html) genereres af build.mjs ud fra denne ene liste, så en
// dato kun skal rettes ét sted.
//
// Felter pr. begivenhed:
//   start      ISO-dato (YYYY-MM-DD)
//   kind       frist | samtale | tiltraedelse (styrer farve i kalenderen)
//   abbr       kort bogstav-mærke i kalenderen der viser stillingen (tom = intet)
//   tag        pille-klasse på forsiden (tag--sendt, tag--samtale, ...)
//   tagLabel   teksten i pillen
//   heading    overskrift i tidslinjen
//   headingUrl gør overskriften til et link (udelad for ingen link)
//   desc       brødtekst i tidslinjen
//   calTitle   titel i .ics og som tooltip i kalenderen
//   calDesc    beskrivelse i .ics
//   calUrl     link lagt i .ics (udelad for ingen)
//   cdLabel    hvis sat, indgår datoen i nedtællingen med denne tekst

export const events = [
  {
    start: '2026-12-18',
    kind: 'frist',
    abbr: 'O',
    tag: 'opfoelgning',
    tagLabel: 'Afklaringsopkald',
    heading: 'Ring til direktøren · Områdeleder, Dagtilbud Sønderborg City',
    headingUrl: 'soenderborg-dagtilbud.html#fase-3',
    desc: 'Sidste hverdag før juleugerne, hvor et opkald bliver taget i ro. Opkaldet afgør, om der overhovedet skal skrives en ansøgning, og opkaldsarket med de to afgørende spørgsmål ligger i fase 3.',
    calTitle: 'Ring: direktoer Charlotte Foenss Gjoerup, Dagtilbud Soenderborg City',
    calDesc: 'Afklaringsopkald foer jul. To spoergsmaal afgoer det. Er en leder fra skoleomraadet i spil, og er souschefen selv kandidat. Opkaldsarket ligger i fase 3.',
    calUrl: 'soenderborg-dagtilbud.html#fase-3',
    cdLabel: 'Ring: Dagtilbud Sønderborg City',
  },
  {
    start: '2027-01-04',
    kind: 'frist',
    abbr: 'O',
    tag: 'frist',
    tagLabel: 'Formel frist',
    heading: 'Områdeleder · Dagtilbud Sønderborg City',
    headingUrl: 'soenderborg-dagtilbud.html',
    desc: 'Formel ansøgningsfrist. Der sendes kun en ansøgning, hvis afklaringsopkaldet åbner døren, og beslutningsreglen ligger i fase 4. Samtalerunderne er 13. og 20. januar og lægges i kalenderen, hvis der søges.',
    calTitle: 'Ansoegningsfrist: Omraadeleder, Dagtilbud Soenderborg City',
    calDesc: 'Kun hvis afklaringsopkaldet aabnede doeren. Samtaler 13. og 20. januar 2027, tiltraedelse 1. marts 2027.',
    calUrl: 'soenderborg-dagtilbud.html',
  },
];
