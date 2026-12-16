# -*- coding: utf-8 -*-
# Casebilleder til Nydamskolen. Seks modeller, hver i udfyldt og blank udgave.
# Koeres fra repo-roden: python3 billeder/generator/nydam.py
import importlib.util
spec = importlib.util.spec_from_file_location('sketch', 'billeder/generator/sketch.py')
sk = importlib.util.module_from_spec(spec); spec.loader.exec_module(sk)
T, marker, stick, group3, bubble, box, banner, arrow, flag = (
    sk.T, sk.marker, sk.stick, sk.group3, sk.bubble, sk.box, sk.banner, sk.arrow, sk.flag)
skrivelinjer, canvas, titel, badge, glimt = sk.skrivelinjer, sk.canvas, sk.titel, sk.badge, sk.glimt
INK, GUL, ORANGE = sk.INK, sk.GUL, sk.ORANGE

HJORNE = 'NYDAMSKOLEN · 1. SAMTALE'
GRAA = '#e2e5ea'


def hjerte(x, y, s=1.0, fill='#fff'):
    return (f'<g filter="url(#rough2)"><path d="M {x} {y+14*s} C {x-22*s} {y-6*s} {x-10*s} {y-22*s} {x} {y-8*s} '
            f'C {x+10*s} {y-22*s} {x+22*s} {y-6*s} {x} {y+14*s} Z" fill="{fill}" stroke="{INK}" stroke-width="2.6"/></g>')


def hoved(navn, bredde, under):
    return [titel(56, 60, navn, bredde),
            T(56, 92, under, 17),
            T(1150, 50, HJORNE, 14, 400, 'end')]


# ---------- 1 · HJØRNEFLAGENE ----------
def hjoerneflagene(blank):
    b = hoved('HJØRNEFLAGENE', 300, 'TYDELIG RETNING · FRIHED INDEN FOR FLAGENE')
    fx, fy, fw, fh = 330, 190, 540, 320
    # banen
    b.append(f'<g filter="url(#rough)"><rect x="{fx+6}" y="{fy+7}" width="{fw}" height="{fh}" rx="10" fill="{GRAA}"/>'
             f'<rect x="{fx}" y="{fy}" width="{fw}" height="{fh}" rx="10" fill="#fff" stroke="{INK}" stroke-width="3"/></g>')
    flagene = [
        (fx, fy, 56, 150, 'ALLE ELEVER HØRER TIL', ['Det er udgangspunktet,', 'ikke noget vi diskuterer.']),
        (fx+fw, fy, 934, 150, 'FÆLLES SPROG OG STRUKTUR', ['Nydamlektionen i alle klasser,', 'så eleverne kan genkende den.']),
        (fx, fy+fh, 56, 400, 'VI GØR DET, VI SIGER', ['Aftaler holdes, også', 'når det er besværligt.']),
        (fx+fw, fy+fh, 934, 400, 'VI FØLGER OP SAMMEN', ['Fast rytme, hvor vi ser på,', 'hvad der virker for eleverne.']),
    ]
    for n, (px, py, tx, ty, navn, linjer) in enumerate(flagene):
        b.append(flag(px, py+4))
        b.append(badge(tx+16, ty, n+1))
        b.append(T(tx, ty+44, navn, 18, 700))
        if blank:
            b.append(skrivelinjer(tx, ty+88, 214, 2, 44))
        else:
            for j, l in enumerate(linjer):
                b.append(T(tx, ty+70 + j*22, l, 14, 400))
    # teamets rum
    b.append(marker(fx+170, fy+34, 200, 34))
    b.append(T(fx+fw/2, fy+60, 'TEAMETS RUM', 24, 700, 'middle'))
    if blank:
        b.append(skrivelinjer(fx+60, fy+118, 330, 3, 44))
    else:
        for j, l in enumerate(['Hvordan vi gør det hos os.', 'Hvem der gør hvad.', 'Hvad vi prøver først.']):
            b.append(T(fx+fw/2, fy+104 + j*28, l, 17, 400, 'middle'))
    b.append(group3(fx+fw-92, fy+222, 0.7, 31))
    b.append(glimt(fx+fw-34, fy+196, 0.9))
    b.append(banner(400, 580, 400))
    b.append(T(600, 609, 'INVOLVERING OG FRISÆTNING INDEN FOR ET VÆRDISÆT', 15, 700, 'middle'))
    return canvas('\n'.join(b), 5)


# ---------- 2 · ÉT TAG ----------
def et_tag(blank):
    b = hoved('ÉT TAG', 150, 'ALMEN, NEST, ASF OG SFO · ÉN SKOLE')
    # taget
    b.append(f'<g filter="url(#rough)"><path d="M 166 282 L 606 157 L 1046 282 Z" fill="{GRAA}"/>'
             f'<path d="M 160 275 L 600 150 L 1040 275 Z" fill="#fff" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/></g>')
    b.append(hjerte(600, 190, 1.1, ORANGE))
    b.append(marker(528, 222, 144, 32))
    b.append(T(600, 246, 'ÉN SKOLE', 22, 700, 'middle'))
    rum = [
        ('ALMEN MED NEST', ['To voksne om klassen.', 'Struktur, som alle elever', 'har gavn af.']),
        ('ASF-KLASSERNE', ['Specialviden, der også', 'bruges i resten af huset.', 'Veje over til almen.']),
        ('SFO OG KLUB', ['Samme voksne og samme sprog.', 'Dagen hænger sammen', 'for barnet.']),
    ]
    for i, (navn, linjer) in enumerate(rum):
        x = 190 + i*285
        y = 285
        b.append(box(x, y, 250, 190))
        b.append(badge(x+26, y+30, i+1))
        b.append(T(x+50, y+37, navn, 19, 700))
        if blank:
            b.append(skrivelinjer(x+18, y+86, 214, 3, 44))
        else:
            for j, l in enumerate(linjer):
                b.append(T(x+18, y+76 + j*24, l, 15, 400))
        if i < 2:
            b.append(arrow(x+254, y+84, x+282, y+84, 0))
            b.append(arrow(x+282, y+112, x+254, y+112, 0))
    # fundamentet
    b.append(box(160, 492, 880, 74, GUL))
    b.append(T(600, 522, 'RESSOURCECENTRET OG VEJLEDERNE', 20, 700, 'middle'))
    if blank:
        b.append(skrivelinjer(330, 552, 540, 1, 44))
    else:
        b.append(T(600, 548, 'Barnet i centrum · hjælpen kommer hen til barnet', 16, 400, 'middle'))
    b.append(stick(92, 400, 0.9, 'point', 12))
    b.append(group3(1118, 418, 0.6, 27))
    b.append(glimt(1090, 330, 0.9))
    b.append(T(600, 622, 'DØRENE MELLEM RUMMENE STÅR ÅBNE', 18, 700, 'middle'))
    return canvas('\n'.join(b), 6)


# ---------- 3 · OVER TÆRSKLEN ----------
def port(x, y, w, h):
    sh = (f'<path d="M {x+6} {y+h+6} L {x+6} {y+46} Q {x+6} {y+6} {x+w/2+6} {y+6} Q {x+w+6} {y+6} {x+w+6} {y+46} L {x+w+6} {y+h+6} Z" fill="{GRAA}"/>')
    d = (f'<path d="M {x} {y+h} L {x} {y+40} Q {x} {y} {x+w/2} {y} Q {x+w} {y} {x+w} {y+40} L {x+w} {y+h} Z" '
         f'fill="#fff" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>')
    knop = f'<circle cx="{x+w-22}" cy="{y+h/2+20}" r="5" fill="{ORANGE}" stroke="{INK}" stroke-width="2"/>'
    return f'<g filter="url(#rough)">{sh}{d}{knop}</g>'


def over_taersklen(blank):
    b = hoved('OVER TÆRSKLEN', 300, 'ALLE ELEVER VIDERE TIL EN UNGDOMSUDDANNELSE · OGSÅ DEM PÅ KANTEN')
    b.append(bubble(84, 122, 350, 62, 128, 212))
    b.append(T(259, 161, 'HVEM ER VI VED AT TABE?', 20, 700, 'middle'))
    b.append(stick(118, 238, 0.72, 'stand', 14))
    st = [
        ('OPDAG TIDLIGT', ['Hvem er på kanten', 'i dansk eller matematik.', 'Allerede i 7. og 8. klasse.']),
        ('MÅLRET INDSATSEN', ['Små hold og faste forløb.', 'Hjælpemidler, der sidder', 'i hånden før prøven.']),
        ('FØLG HJEM', ['Vejlederne ejer forløbet.', 'Vi ser på resultaterne', 'sammen efter hver termin.']),
    ]
    for i, (navn, linjer) in enumerate(st):
        x = 64 + i*290
        y = 314
        b.append(box(x, y, 250, 190))
        b.append(badge(x+26, y+30, i+1))
        b.append(T(x+50, y+37, navn, 19, 700))
        if blank:
            b.append(skrivelinjer(x+18, y+86, 214, 3, 44))
        else:
            for j, l in enumerate(linjer):
                b.append(T(x+18, y+76 + j*24, l, 15, 400))
        if i < 2:
            b.append(arrow(x+256, y+95, x+284, y+95, 0))
    # porten
    px, py, pw, ph = 984, 264, 136, 240
    b.append(T(px+pw/2, py-40, 'UNGDOMS-', 17, 700, 'middle'))
    b.append(T(px+pw/2, py-18, 'UDDANNELSE', 17, 700, 'middle'))
    b.append(port(px, py, pw, ph))
    b.append(marker(px-26, py+ph-4, pw+52, 16))
    b.append(glimt(px+pw+34, py+30, 1.0))
    b.append(glimt(px-22, py+78, 0.8))
    b.append(stick(942, 416, 0.7, 'walk', 19))
    b.append(banner(330, 582, 420))
    b.append(T(540, 611, 'INGEN STÅR ALENE VED DØREN', 18, 700, 'middle'))
    return canvas('\n'.join(b), 7)


# ---------- 4 · TIMERNE ----------
def glas(x, y, w, h):
    sh = f'<rect x="{x+6}" y="{y+7}" width="{w}" height="{h}" rx="30" fill="{GRAA}"/>'
    krop = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="30" fill="#fff" stroke="{INK}" stroke-width="3"/>'
    laag = f'<rect x="{x+34}" y="{y-18}" width="{w-68}" height="20" rx="7" fill="{GUL}" stroke="{INK}" stroke-width="2.6"/>'
    return f'<g filter="url(#rough)">{sh}{krop}{laag}</g>'


def timerne(blank):
    b = hoved('TIMERNE', 180, 'HVOR GØR DE VOKSNES TID MEST GAVN FOR ELEVERNE')
    gl = [
        ('I KLASSEN', ['To voksne sammen.', 'Støtten er der,', 'hvor eleven er.']),
        ('UDEN FOR KLASSEN', ['Små hold og kurser.', 'Kort og målrettet,', 'og så tilbage igen.']),
        ('OMKRING KLASSEN', ['Vejledere og sparring.', 'Forældrene som', 'medspillere.']),
    ]
    for i, (navn, linjer) in enumerate(gl):
        x = 150 + i*320
        y = 178
        b.append(glas(x, y, 250, 212))
        b.append(T(x+125, y+44, navn, 20, 700, 'middle'))
        if blank:
            b.append(skrivelinjer(x+24, y+92, 202, 3, 44))
        else:
            for j, l in enumerate(linjer):
                b.append(T(x+125, y+86 + j*26, l, 16, 400, 'middle'))
        if i < 2:
            b.append(arrow(x+258, y+96, x+312, y+96, -10))
            b.append(arrow(x+312, y+128, x+258, y+128, 10))
    b.append(box(150, 436, 890, 150))
    b.append(marker(176, 452, 372, 30))
    b.append(T(184, 474, 'TRE SPØRGSMÅL, FØR EN TIME FLYTTES', 19, 700))
    sp = ['Hvad virker for eleven?', 'Hvad kan de voksne holde til?', 'Hvornår ser vi på det igen?']
    for i, s in enumerate(sp):
        x = 184 + i*290
        b.append(badge(x+14, 524, i+1))
        b.append(T(x+38, 530, s, 17, 700))
        if blank:
            b.append(skrivelinjer(x, 566, 250, 1, 44))
    b.append(stick(84, 470, 0.9, 'open', 21))
    b.append(glimt(1090, 200, 0.9))
    b.append(T(600, 630, 'TIMERNE FØLGER BEHOVET · IKKE VANEN', 18, 700, 'middle'))
    return canvas('\n'.join(b), 8)


# ---------- 5 · TRAPPEN ----------
def trappen(blank):
    b = hoved('TRAPPEN', 230, 'RO, FORSTÅ, BEVAR, UDVIKL · ÉT TRIN AD GANGEN')
    b.append(bubble(96, 150, 360, 86, 150, 276))
    b.append(T(120, 184, 'HVERT TRIN HVILER PÅ', 19, 700))
    b.append(T(120, 212, 'DET FORRIGE', 19, 700))
    b.append(stick(140, 318, 0.95, 'point', 11))
    trin = [
        ('RO PÅ', ['Til stede i klasser, SFO', 'og på lærerværelset.']),
        ('FORSTÅ', ['Lytte til team, vejledere,', 'TR, AMR og bestyrelse.']),
        ('BEVAR', ['Nydamlektionen og alt det,', 'der allerede er sat i gang.']),
        ('UDVIKL', ['NEST videre op gennem', 'årgangene, i skolens tempo.']),
    ]
    for i, (navn, linjer) in enumerate(trin):
        x = 130 + i*260
        y = 455 - i*78
        b.append(box(x, y, 210, 132))
        if i < 3:
            b.append(arrow(x+216, y+66, x+254, y-12, 6))
        b.append(badge(x+24, y+28, i+1))
        b.append(T(x+48, y+35, navn, 21, 700))
        if blank:
            b.append(skrivelinjer(x+16, y+74, 178, 2, 44))
        else:
            for j, l in enumerate(linjer):
                b.append(T(x+16, y+64 + j*22, l, 14, 400))
    b.append(flag(1152, 206))
    b.append(glimt(1120, 150, 0.9))
    b.append(banner(620, 582, 400))
    b.append(T(820, 611, 'EN SKOLE I RO, DER UDVIKLER SIG', 18, 700, 'middle'))
    return canvas('\n'.join(b), 4)


# ---------- 6 · FREMTIDSPLADSER ----------
def fremtidspladser(blank):
    b = hoved('FREMTIDSPLADSER', 330, 'ALLE UNGE HAR TALENTER · IKKE ALLE HAR OPDAGET DEM ENDNU')
    # bredderne
    for (x, navn, linjer) in [(56, 'SKOLEN', ['Undervisning', 'og hverdag']),
                              (964, 'VIRKELIGHEDEN', ['Virksomheder uden', 'for skolens mure'])]:
        b.append(box(x, 300, 180, 136))
        b.append(T(x+90, 338, navn, 19, 700, 'middle'))
        if blank:
            b.append(skrivelinjer(x+16, 378, 148, 2, 40))
        else:
            for j, l in enumerate(linjer):
                b.append(T(x+90, 368 + j*22, l, 15, 400, 'middle'))
    # brodækket
    b.append(f'<g filter="url(#rough)"><path d="M 236 322 Q 600 232 964 322" fill="none" stroke="{INK}" stroke-width="3.2" stroke-linecap="round"/>'
             f'<path d="M 236 342 Q 600 252 964 342" fill="none" stroke="{INK}" stroke-width="3.2" stroke-linecap="round"/></g>')
    piller = [('FAGLIG', 'UDVIKLING'), ('TRIVSEL', ''), ('PRAKTISKE', 'SUCCESOPLEVELSER')]
    for i, (l1, l2) in enumerate(piller):
        x = 300 + i*210
        y = 346 if i != 1 else 322
        h = 436 - y
        b.append(box(x, y, 180, h))
        b.append(badge(x+24, y+26, i+1, 13))
        if blank:
            b.append(skrivelinjer(x+16, y+70, 148, 1, 40))
        else:
            if l2:
                b.append(T(x+90, y+56, l1, 16, 700, 'middle'))
                b.append(T(x+90, y+78, l2, 16, 700, 'middle'))
            else:
                b.append(T(x+90, y+70, l1, 18, 700, 'middle'))
    # vandet
    b.append(f'<path d="M 246 452 q 20 -10 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 30 0" '
             f'fill="none" stroke="{INK}" stroke-width="1.8" opacity="0.4" filter="url(#rough2)"/>')
    # den unge paa broen
    b.append(bubble(430, 118, 340, 58, 606, 196))
    b.append(T(600, 155, 'SKULDRENE NED, SELVVÆRDET OP', 19, 700, 'middle'))
    b.append(stick(600, 214, 0.74, 'walk', 9))
    b.append(glimt(668, 226, 0.9))
    b.append(glimt(890, 262, 0.8))
    # tre felter. Hvad det bygger paa og hvor vi er nu, er ejerens egne ord.
    # Rollen har skriveplads i begge udgaver, fordi kun ejeren kender den.
    felter = [(56, 'DET BYGGER PÅ', 176, ['10. klasse sammen med en erhvervsskole', 'Et bredt læringssyn', 'Vi går langt, for at de unge', 'tror på egne evner igen']),
              (426, 'HER ER VI NU', 160, ['Vi er først nu ved', 'at indføre det for alvor', 'Retningen passer med det,', 'vi allerede gør']),
              (796, 'MIN ROLLE', 130, None)]
    for (x, navn, mw, linjer) in felter:
        b.append(box(x, 486, 348, 150))
        b.append(marker(x+16, 498, mw, 30))
        b.append(T(x+24, 520, navn, 19, 700))
        if blank or linjer is None:
            b.append(skrivelinjer(x+24, 566, 300, 2, 44))
        else:
            for j, l in enumerate(linjer):
                b.append(T(x+24, 552 + j*22, l, 15, 400))
    return canvas('\n'.join(b), 9)


MODELLER = [
    ('nyd1-hjoerneflagene', hjoerneflagene),
    ('nyd2-et-tag', et_tag),
    ('nyd3-over-taersklen', over_taersklen),
    ('nyd4-timerne', timerne),
    ('nyd5-trappen', trappen),
    ('nyd6-fremtidspladser', fremtidspladser),
]

if __name__ == '__main__':
    for navn, f in MODELLER:
        for blank in (False, True):
            sti = f'billeder/{navn}-{"blank" if blank else "udfyldt"}.svg'
            open(sti, 'w', encoding='utf8').write(f(blank))
            print('skrev', sti)
