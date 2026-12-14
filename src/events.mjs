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
    calDesc: 'Afklaringsopkald foer jul. To spoergsmaal afgoer det. Er en leder fra skoleomraadet uden dagtilbudsbaggrund i spil, og er der interne kandidater. Opkaldsarket ligger i fase 3.',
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
  {
    start: '2026-12-15',
    kind: 'frist',
    abbr: 'N',
    tag: 'opfoelgning',
    tagLabel: 'Opkald',
    heading: 'Ring til skolechefen · Skoleleder, Nydamskolen',
    headingUrl: 'nydamskolen.html#fase-3',
    desc: 'Opslaget blev fundet 14. december, og planen fra fase 0 var at ringe samme dag eller dagen efter. Feedback på de tre afslag først, Nydam derefter. Skolechef Michael Jacobsen er kontaktperson på opslaget, og relationen findes i forvejen.',
    calTitle: 'Ring: skolechef Michael Jacobsen, Nydamskolen',
    calDesc: 'Feedback paa de tre afslag foerst, Nydam derefter. Spoerg til, hvor NEST reelt staar i tal. Bed om besoeg og om at se en NEST-klasse. Opkaldsarket ligger i fase 3.',
    calUrl: 'nydamskolen.html#fase-3',
    cdLabel: 'Ring: Nydamskolen',
  },
  {
    start: '2027-01-07',
    kind: 'frist',
    abbr: 'N',
    tag: 'frist',
    tagLabel: 'Formel frist',
    heading: 'Skoleleder · Nydamskolen',
    headingUrl: 'nydamskolen.html',
    desc: 'Ansøgningsfrist. Tre uger fra opslaget, hvoraf de to er juleuger, så der er reelt omkring syv arbejdsdage til opkald, besøg og skrivning. Grebene ligger klar i fase 5, og de skal skrives sammen med opslagets eget sprog.',
    calTitle: 'Ansoegningsfrist: Skoleleder, Nydamskolen',
    calDesc: 'Samtaler 12. og 21. januar 2027. Tiltraedelse 1. marts 2027 paa kontraktvilkaar.',
    calUrl: 'nydamskolen.html',
    cdLabel: 'Frist: Nydamskolen',
  },
  {
    start: '2027-01-12',
    kind: 'samtale',
    abbr: 'N',
    tag: 'samtale',
    tagLabel: 'Første samtale',
    heading: 'Første samtalerunde med case · Nydamskolen',
    headingUrl: 'nydamskolen.html#fase-3',
    desc: 'Første samtalerunde inklusive case, fem dage efter fristen. Casen kendes ikke på forhånd, men den skal forberedes som en mulighed fra nu af, fordi casearbejdet var det, der skilte i Dybbøl-forløbet.',
    calTitle: 'Foerste samtale inkl. case: Skoleleder, Nydamskolen',
    calDesc: 'Case indgaar i foerste runde. Garuda-profil gennemfoeres for dem, der gaar videre til anden samtale 21. januar.',
    calUrl: 'nydamskolen.html#fase-3',
  },
  {
    start: '2027-01-21',
    kind: 'samtale',
    abbr: 'N',
    tag: 'samtale',
    tagLabel: 'Anden samtale',
    heading: 'Anden samtalerunde · Nydamskolen',
    headingUrl: 'nydamskolen.html#fase-3',
    desc: 'Anden samtalerunde. Der gennemføres Garuda-profil mellem de to samtaler for de kandidater, der går videre.',
    calTitle: 'Anden samtale: Skoleleder, Nydamskolen',
    calDesc: 'Garuda-profil gennemfoeres forinden. Tiltraedelse 1. marts 2027.',
    calUrl: 'nydamskolen.html#fase-3',
  },
  {
    start: '2027-03-01',
    kind: 'tiltraedelse',
    abbr: 'N',
    tag: 'opfoelgning',
    tagLabel: 'Tiltrædelse',
    heading: 'Mulig tiltrædelse · Skoleleder, Nydamskolen',
    headingUrl: 'nydamskolen.html',
    desc: 'Tiltrædelse på fuld tid og på kontraktvilkår. Der indhentes reference samt straffe- og børneattest ved ansættelse.',
    calTitle: 'Tiltraedelse: Skoleleder, Nydamskolen',
    calDesc: 'Fuld tid, 37 timer, kontraktvilkaar.',
    calUrl: 'nydamskolen.html',
  },
];
