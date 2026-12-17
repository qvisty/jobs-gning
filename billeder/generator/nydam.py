# -*- coding: utf-8 -*-
# Casebilleder til Nydamskolen. Syv modeller, hver i udfyldt og blank udgave.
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


# ---------- 7 · NYDAMLEKTIONEN ----------
def timetimer(cx, cy, r, andel):
    """Time-timer. Den farvede skive viser, hvor meget tid der er tilbage."""
    import math
    v = max(0.02, min(0.98, andel)) * 2 * math.pi
    ex, ey = cx + r*0.82*math.sin(v), cy - r*0.82*math.cos(v)
    stor = 1 if v > math.pi else 0
    skive = (f'<path d="M {cx} {cy} L {cx} {cy-r*0.82:.1f} A {r*0.82:.1f} {r*0.82:.1f} 0 {stor} 1 {ex:.1f} {ey:.1f} Z" '
             f'fill="{ORANGE}" stroke="{INK}" stroke-width="1.6"/>')
    streger = ''.join(
        f'<path d="M {cx + r*0.9*math.sin(a):.1f} {cy - r*0.9*math.cos(a):.1f} L {cx + r*math.sin(a):.1f} {cy - r*math.cos(a):.1f}" stroke="{INK}" stroke-width="1.6"/>'
        for a in [i*math.pi/6 for i in range(12)])
    return (f'<g filter="url(#rough2)"><circle cx="{cx+3}" cy="{cy+4}" r="{r}" fill="#dfe3e8"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="2.6"/>{skive}{streger}'
            f'<circle cx="{cx}" cy="{cy}" r="{max(2.2, r*0.07):.1f}" fill="{INK}"/></g>')


def tavle(x, y, w, h, tom=False):
    """Tavle med dagens skema som piktogrammer og streger."""
    g = [f'<rect x="{x+5}" y="{y+6}" width="{w}" height="{h}" rx="4" fill="#e2e5ea"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="#fff" stroke="{INK}" stroke-width="3"/>',
         f'<path d="M {x+10} {y+h+8} L {x+w-10} {y+h+8}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>']
    farver = [GUL, ORANGE, '#fff', GUL]
    for i in range(4):
        yy = y + 32 + i*17
        g.append(f'<rect x="{x+12}" y="{yy-9}" width="11" height="11" rx="2" fill="{farver[i]}" stroke="{INK}" stroke-width="1.6"/>')
        if not tom:
            g.append(f'<path d="M {x+32} {yy-3} L {x+w-14-(i%2)*18} {yy-3}" stroke="{INK}" stroke-width="2" stroke-linecap="round" opacity="0.75"/>')
    return ('<g filter="url(#rough2)">' + ''.join(g) + '</g>'
            + T(x+12, y+17, 'I DAG', 13, 700))


def doer(x, y, w, h):
    return (f'<g filter="url(#rough2)"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="#fff" stroke="{INK}" stroke-width="3"/>'
            f'<circle cx="{x+10}" cy="{y+h/2+4}" r="3" fill="{INK}"/>'
            f'<path d="M {x-12} {y+h} L {x+w+12} {y+h}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/></g>')


def punkt(x, y):
    return f'<circle cx="{x}" cy="{y-5}" r="4.2" fill="{ORANGE}" stroke="{INK}" stroke-width="1.4" filter="url(#rough2)"/>'


def nydamlektionen(blank):
    b = hoved('NYDAMLEKTIONEN', 330, 'ÉN LEKTION FRA GODDAG TIL FARVEL · SÅDAN HAR JEG FORSTÅET DEN')
    # den roede traad hen over de tre dele
    b.append(f'<path d="M 60 134 q 90 -12 180 0 t 180 0 t 180 0 t 180 0 t 180 0 t 180 0 q 20 3 14 -10 q -6 -12 -18 -2 q -8 10 12 14" '
             f'fill="none" stroke="{ORANGE}" stroke-width="4" stroke-linecap="round" filter="url(#rough2)"/>')
    y0, h0 = 152, 378
    zoner = [(56, 330, 'OPSTART', 'DE FØRSTE MINUTTER', 0.9),
             (402, 476, 'INDHOLD', 'ARBEJDSTIDEN', 0.55),
             (894, 250, 'AFSLUTNING', 'DE SIDSTE MINUTTER', 0.1)]
    for i, (x, w, navn, under, andel) in enumerate(zoner):
        b.append(box(x, y0, w, h0))
        b.append(badge(x+28, y0+30, i+1))
        b.append(T(x+52, y0+37, navn, 21, 700))
        b.append(T(x+52, y0+56, under, 12, 400))
        b.append(timetimer(x+w-32, y0+34, 17, andel))

    # --- 1 OPSTART
    x = 56
    b.append(stick(x+50, y0+104, 0.72, 'point', 31))
    b.append(tavle(x+96, y0+78, 132, 88, tom=blank))
    b.append(stick(x+262, y0+112, 0.6, 'open', 33))
    b.append(stick(x+296, y0+116, 0.56, 'stand', 34))
    if not blank:
        b.append(T(x+279, y0+86, 'GODMORGEN', 13, 700, 'middle', -5))
        b.append(T(x+165, y0+197, 'DAGENS SKEMA STÅR PÅ TAVLEN, FØR VI BEGYNDER', 13.5, 700, 'middle'))
        op = ['Til tiden og på fast plads', 'Fravær føres og skrives op', 'Mobil, sko og pc følges op',
              'Program med time-timer og piktogrammer', 'Opsamling fra sidste lektion', 'Arbejdsro og fokus fra start']
        for j, l in enumerate(op):
            yy = y0 + 232 + j*24
            b.append(punkt(x+24, yy)); b.append(T(x+38, yy, l, 15.5, 400))
    else:
        b.append(skrivelinjer(x+22, y0+226, 286, 4, 40))

    # --- 2 INDHOLD
    x = 402
    b.append(stick(x+56, y0+104, 0.72, 'point', 41))
    b.append(stick(x+100, y0+108, 0.7, 'stand', 42))
    b.append(timetimer(x+238, y0+120, 42, 0.68))
    b.append(group3(x+390, y0+110, 0.68, 45))
    b.append(glimt(x+444, y0+86, 0.9))
    if not blank:
        for (cx, l1, l2) in [(78, 'CO-TEACHING', 'MED KLARE ROLLER'), (238, 'TIME-TIMER', 'TIL HVER OPGAVE'), (390, 'ALLE DELTAGER', 'EFTER BEDSTE EVNE')]:
            b.append(T(x+cx, y0+186, l1, 13.5, 700, 'middle'))
            b.append(T(x+cx, y0+202, l2, 13.5, 700, 'middle'))
        v = ['Positive relationer', 'Korte og præcise beskeder', 'Brainbreaks']
        h = ['Varieret indhold og arbejdsform', 'Arbejdsformen vises, grupper støttes', 'Arbejdsro siges højt og vises']
        for j, l in enumerate(v):
            yy = y0 + 238 + j*26
            b.append(punkt(x+22, yy)); b.append(T(x+36, yy, l, 15.5, 400))
        for j, l in enumerate(h):
            yy = y0 + 238 + j*26
            b.append(punkt(x+216, yy)); b.append(T(x+230, yy, l, 15.5, 400))
        # APU staar i arket som underpunkt til varieret indhold
        b.append(punkt(x+22, y0+316)); b.append(T(x+36, y0+316, 'APU', 15.5, 700))
        b.append(T(x+72, y0+316, '· anvendelsesorienteret praksisnær undervisning', 15.5, 400))
        # skolens eget aabne spoergsmaal, staar som spoergsmaal i arket
        b.append(f'<ellipse cx="{x+250}" cy="{y0+350}" rx="150" ry="18" fill="#fff" stroke="{INK}" stroke-width="2" stroke-dasharray="6 6" filter="url(#rough2)"/>')
        b.append(f'<g filter="url(#rough2)"><circle cx="{x+84}" cy="{y0+350}" r="13" fill="{GUL}" stroke="{INK}" stroke-width="2"/></g>')
        b.append(T(x+84, y0+356, '?', 18, 700, 'middle'))
        b.append(T(x+250, y0+355, 'Skærmtid pr. dag? Kan man det?', 14.5, 400, 'middle'))
    else:
        b.append(skrivelinjer(x+22, y0+226, 204, 4, 40))
        b.append(skrivelinjer(x+250, y0+226, 204, 4, 40))

    # --- 3 AFSLUTNING
    x = 894
    b.append(stick(x+104, y0+108, 0.72, 'walk', 51))
    b.append(stick(x+52, y0+112, 0.6, 'open', 52))
    b.append(doer(x+172, y0+82, 50, 84))
    b.append(glimt(x+146, y0+86, 0.8))
    # samme rytme igen i naeste lektion
    b.append(f'<g filter="url(#rough2)"><path d="M {x+62} {y0+352} a 22 22 0 1 1 -22 -22" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>'
             f'<path d="M {x+31} {y0+322} L {x+40} {y0+330} L {x+31} {y0+339}" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>')
    if not blank:
        b.append(T(x+125, y0+197, 'VI SIGER FARVEL', 13.5, 700, 'middle'))
        af = ['Tid til at runde af', 'Opsummering og perspektivering', 'Oprydning']
        for j, l in enumerate(af):
            yy = y0 + 232 + j*24
            b.append(punkt(x+22, yy)); b.append(T(x+36, yy, l, 15, 400))
        b.append(T(x+78, y0+344, 'SAMME RYTME', 13.5, 700))
        b.append(T(x+78, y0+361, 'I NÆSTE LEKTION', 13.5, 700))
    else:
        b.append(skrivelinjer(x+22, y0+226, 206, 2, 40))

    # --- min laesning nederst
    b.append(box(56, 546, 1088, 82))
    b.append(marker(72, 558, 270, 28))
    b.append(T(80, 579, 'DET ELEVEN KAN REGNE MED', 18, 700))
    b.append(T(80, 606, 'Min læsning af arket', 14, 400))
    if not blank:
        udsagn = [(372, 'Jeg ved, hvad der skal ske.'), (610, 'Jeg kan se, hvor længe.'), (846, 'Jeg bliver set, når jeg kommer og går.')]
        for (x, l) in udsagn:
            b.append(glimt(x+8, 588, 0.8)); b.append(T(x+24, 594, l, 16, 700))
    else:
        b.append(skrivelinjer(372, 600, 740, 1, 40))
    b.append(T(600, 657, 'TYDELIGE VOKSNE · EN RØD TRÅD · I ALLE KLASSER', 16, 700, 'middle'))
    return canvas('\n'.join(b), 12)


MODELLER = [
    ('nyd1-hjoerneflagene', hjoerneflagene),
    ('nyd2-et-tag', et_tag),
    ('nyd3-over-taersklen', over_taersklen),
    ('nyd4-timerne', timerne),
    ('nyd5-trappen', trappen),
    ('nyd6-fremtidspladser', fremtidspladser),
    ('nyd7-nydamlektionen', nydamlektionen),
]

if __name__ == '__main__':
    for navn, f in MODELLER:
        for blank in (False, True):
            sti = f'billeder/{navn}-{"blank" if blank else "udfyldt"}.svg'
            open(sti, 'w', encoding='utf8').write(f(blank))
            print('skrev', sti)
