"""Génère docs/public/job-icons/*.svg dans le style du logo Capitalyx.

    python3 scripts/job-icons.py build     # écrit les SVG à partir de scripts/job-icons.bboxes.json
    python3 scripts/job-icons.py measure   # page HTML de mesure, à ouvrir dans un navigateur après avoir
                                           # changé un dessin : elle calcule getBBox de chaque objet (window.BB),
                                           # à recopier dans scripts/job-icons.bboxes.json

Chaque icône = écusson hexagonal (liseré doré, bande noire, ciel orange + ville pleine, sol rouge) et un objet
en aplats (base, une ombre, un reflet) cerné d'un contour noir. L'objet est dessiné librement puis mis à
l'échelle pour tenir dans la même zone sûre, posé sur la même ligne de sol ; le contour garde la même épaisseur
quelle que soit l'échelle. Après une régénération, changer ICONS_VERSION dans JobIcon.vue (cache Cloudflare).
"""
import json, math, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'docs', 'public', 'job-icons')
BBOXES = os.path.join(HERE, 'job-icons.bboxes.json')

K = '#1c2018'
GOLD, GOLD_S, GOLD_L = '#f2b23c', '#c97d1e', '#ffd773'
ORANGE, ORANGE_D = '#eea035', '#b9611c'
RED, RED_S = '#c62d28', '#86201e'
CREAM, CREAM_S = '#f8e8c0', '#d8bf8a'
GREEN, GREEN_S, GREEN_L = '#8cb030', '#587a1c', '#b5d45a'
ROCK, ROCK_S = '#7a6a5c', '#4e4339'
WOOD, WOOD_S = '#a8642a', '#6e3d17'
GLASS, GLASS_L = K, '#3d4436'
SW = 6  # contour des objets, en unités finales (viewBox 256)

# Zone sûre de l'objet (entièrement dans le champ de l'écusson) ; GROUND = bas de l'objet
SAFE_X0, SAFE_X1, SAFE_TOP, GROUND = 44, 212, 64, 190


def offset_poly(pts, d):
    """Polygone convexe (sens horaire à l'écran) décalé de d vers l'intérieur."""
    n = len(pts)
    lines = []
    for k in range(n):
        (x1, y1), (x2, y2) = pts[k], pts[(k + 1) % n]
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy)
        lines.append(((x1 - dy / L * d, y1 + dx / L * d), (dx, dy)))
    res = []
    for k in range(n):
        (p, r), (q, s) = lines[k - 1], lines[k]
        t = ((q[0] - p[0]) * s[1] - (q[1] - p[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0])
        res.append((p[0] + t * r[0], p[1] + t * r[1]))
    return res


def pts_d(pts):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'


HEX = [(128, 6), (234, 62), (234, 194), (128, 250), (22, 194), (22, 62)]
BAND, FIELD = offset_poly(HEX, 7), offset_poly(HEX, 19)

# Ville : blocs pleins, tour centrale à flèche comme sur le logo
SKYLINE = ('M0 150 V104 H40 V86 H62 V96 H76 V70 H96 V80 H110 V54 H120 V40 L128 22 L136 40 V54 H146 V82 H160 '
           'V66 H182 V92 H198 V80 H216 V102 H256 V150Z')


def badge():
    return '\n'.join([
        f'  <path d="{pts_d(HEX)}" fill="{GOLD}"/>',
        f'  <path d="{pts_d(BAND)}" fill="{K}"/>',
        f'  <clipPath id="field"><path d="{pts_d(FIELD)}"/></clipPath>',
        '  <g clip-path="url(#field)">',
        f'    <rect width="256" height="256" fill="{ORANGE}"/>',
        f'    <path d="{SKYLINE}" fill="{ORANGE_D}"/>',
        f'    <rect y="150" width="256" height="106" fill="{RED}"/>',
        f'    <rect y="206" width="256" height="50" fill="{RED_S}"/>',
        '  </g>',
    ])


SHADES = {GOLD: GOLD_S, GOLD_L: GOLD, CREAM: CREAM_S, RED: RED_S, GREEN: GREEN_S, ROCK: ROCK_S, WOOD: WOOD_S}
LIGHTS = {GOLD: GOLD_L, CREAM: '#fffbea', RED: '#e0543a', GREEN: GREEN_L, ROCK: '#9c8a78', WOOD: '#c98642', K: GLASS_L}


class Icon:
    def __init__(self, scale=1.0):
        self.parts, self.n, self.s = [], 0, scale

    def k(self, w):  # épaisseur de trait compensée par l'échelle
        return f'{w / self.s:.2f}'

    def add(self, s):
        self.parts.append('    ' + s)

    def shape(self, d, fill, shade=None, light=None, sw=SW, extra=''):
        """Forme pleine : base, ombre et reflet découpés dans la forme, contour noir par-dessus."""
        self.n += 1
        cid = f'c{self.n}'
        if shade or light:
            self.add(f'<clipPath id="{cid}"><path d="{d}"{extra}/></clipPath>')
        self.add(f'<path d="{d}" fill="{fill}"{extra}/>')
        if shade or light:
            g = [f'<g clip-path="url(#{cid})">']
            if shade:
                g.append(f'<path d="{shade}" fill="{SHADES.get(fill, K)}"/>')
            if light:
                g.append(f'<path d="{light}" fill="{LIGHTS.get(fill, "#fff")}"/>')
            self.add(''.join(g) + '</g>')
        if sw:
            self.add(f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{self.k(sw)}" stroke-linejoin="round"{extra}/>')

    def line(self, d, w=SW, color=K):
        self.add(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{self.k(w)}" stroke-linecap="round" stroke-linejoin="round"/>')

    def circle(self, cx, cy, r, fill, sw=SW * 0.7):
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{K}" stroke-width="{self.k(sw)}"/>')

    def wheel(self, cx, cy, r=19):
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{K}"/>')
        self.circle(cx, cy, round(r * 0.45, 1), CREAM_S, SW * 0.5)

    def glass(self, d, glint=None):
        self.shape(d, GLASS, light=glint, sw=SW * 0.7)


# ---------------------------------------------------------------- dessins (coordonnées libres)

def bus(i):
    i.shape('M20 90 Q20 76 34 76 H222 Q236 76 236 90 V170 Q236 180 226 180 H30 Q20 180 20 170Z', CREAM,
            shade='M0 156 H256 V256 H0Z', light='M26 82 H230 V89 H26Z')
    i.add(f'<path d="M22 140 H234 V154 H22Z" fill="{RED}"/>')
    i.line('M20 140 H236 M20 154 H236', SW * 0.6)
    for x in (34, 76, 118, 160):
        i.glass(f'M{x} 92 H{x+34} V126 H{x}Z', glint=f'M{x+6} 122 L{x+24} 96 H{x+31} L{x+13} 122Z')
    i.glass('M204 92 H224 V168 H204Z')
    i.wheel(70, 180, 20); i.wheel(184, 180, 20)


def taxi(i):
    body = ('M18 168 V148 Q18 138 28 136 L62 130 L88 98 Q94 92 104 92 H160 Q170 92 176 98 L202 130 L230 136 '
            'Q240 138 240 150 V168 Q240 176 232 176 H26 Q18 176 18 168Z')
    i.shape(body, GOLD, shade='M0 158 H256 V256 H0Z', light='M30 136 L66 130 L92 100 H162 L164 106 H96 L70 138 L32 144Z')
    i.glass('M72 130 L92 106 Q95 102 100 102 H124 V130Z', glint='M96 126 L112 106 H118 L102 126Z')
    i.glass('M134 102 H158 Q163 102 166 106 L190 130 H134Z')
    chk = ''.join(f'<rect x="{x}" y="{146 + (n % 2) * 6}" width="12" height="6" fill="{K}"/>'
                  for n, x in enumerate(range(22, 236, 12)))
    i.add(f'<clipPath id="chk"><rect x="20" y="146" width="218" height="12"/></clipPath>'
          f'<rect x="20" y="146" width="218" height="12" fill="{CREAM}"/><g clip-path="url(#chk)">{chk}</g>')
    i.line('M19 146 H239 M19 158 H239', SW * 0.5)
    i.shape('M106 72 H154 Q158 72 158 76 V92 H102 V76 Q102 72 106 72Z', CREAM, shade='M0 84 H256 V100 H0Z')
    i.wheel(68, 176, 21); i.wheel(190, 176, 21)


def helicopter(i):
    i.line('M40 74 H220', 9)
    i.line('M40 74 H220', 3.5, CREAM_S)
    i.shape('M122 72 h14 v22 h-14Z', K, sw=SW * 0.5)
    i.shape('M30 124 L104 116 V146 L30 136Z', RED, shade='M0 132 H256 V256 H0Z')
    i.shape('M16 96 Q20 92 26 96 L40 128 Q42 138 34 138 H28 Q22 138 20 130Z', RED, shade='M0 124 H256 V256 H0Z')
    body = 'M92 136 Q92 94 140 94 H164 Q214 94 222 134 Q226 162 196 164 H116 Q92 164 92 136Z'
    i.shape(body, CREAM, shade='M0 146 H256 V256 H0Z', light='M108 104 Q122 98 140 98 H160 V104 H140 Q124 104 112 110Z')
    i.add(f'<path d="M94 136 H224 V146 H94Z" fill="{RED}"/>')
    i.line('M92 136 H224 M92 146 H224', SW * 0.6)
    i.glass('M160 100 H166 Q204 102 212 128 H160Z', glint='M172 124 L184 106 H190 L178 124Z')
    i.glass('M118 104 H148 V126 H118Z')
    i.line('M126 164 L118 186 M190 164 L198 186', SW)
    i.line('M96 188 H210 Q220 188 222 180', 8)


def ems(i):
    i.shape('M18 68 H152 Q160 68 160 76 V172 H18Z', CREAM, shade='M0 150 H256 V256 H0Z', light='M22 72 H156 V80 H22Z')
    i.shape('M160 100 H200 Q208 100 212 108 L234 136 Q238 142 238 148 V166 Q238 172 232 172 H160Z', CREAM,
            shade='M0 150 H256 V256 H0Z')
    i.glass('M170 110 H198 L220 138 H170Z', glint='M180 132 L192 114 H198 L186 132Z')
    i.add(f'<path d="M20 136 H236 V146 H20Z" fill="{RED}"/>')
    i.line('M18 136 H238 M18 146 H238', SW * 0.6)
    i.shape('M74 80 H98 V96 H114 V120 H98 V136 H74 V120 H58 V96 H74Z', RED, shade='M86 96 H120 V140 H86Z')
    i.shape('M166 86 H184 V100 H166Z', RED, sw=SW * 0.6)
    i.shape('M184 86 H202 V100 H184Z', GOLD, sw=SW * 0.6)
    i.wheel(66, 174, 21); i.wheel(196, 174, 21)


def carrier(i):
    cx, top, w, h, dp = 128, 40, 88, 92, 44
    a, b, c, d = (cx, top), (cx + w, top + dp), (cx, top + 2 * dp), (cx - w, top + dp)
    i.shape(f'M{d[0]} {d[1]} L{c[0]} {c[1]} V{c[1]+h} L{d[0]} {d[1]+h}Z', GOLD)
    i.shape(f'M{c[0]} {c[1]} L{b[0]} {b[1]} V{b[1]+h} L{c[0]} {c[1]+h}Z', GOLD_S)
    i.shape(f'M{a[0]} {a[1]} L{b[0]} {b[1]} L{c[0]} {c[1]} L{d[0]} {d[1]}Z', GOLD_L)
    tw = 10
    m1, m2 = ((a[0] + d[0]) / 2, (a[1] + d[1]) / 2), ((b[0] + c[0]) / 2, (b[1] + c[1]) / 2)
    i.shape(f'M{m1[0]-tw} {m1[1]+tw/2} L{m1[0]+tw} {m1[1]-tw/2} L{m2[0]+tw} {m2[1]-tw/2} L{m2[0]-tw} {m2[1]+tw/2}Z',
            CREAM, sw=SW * 0.5)
    i.shape(f'M{m2[0]-tw} {m2[1]+tw/2} V{m2[1]+tw/2+h} L{m2[0]+tw} {m2[1]-tw/2+h} V{m2[1]-tw/2}Z', CREAM_S, sw=SW * 0.5)
    lx, ly = 70, 140
    i.shape(f'M{lx} {ly} L{lx+36} {ly+18} V{ly+44} L{lx} {ly+26}Z', CREAM, sw=SW * 0.5)


def trainconductor(i):
    i.line('M74 30 H182', 5)
    i.line('M108 32 L128 54 L148 32', 5)
    i.line('M128 54 V66', 5)
    body = 'M68 88 Q68 66 94 66 H162 Q188 66 188 88 V186 Q188 196 178 196 H78 Q68 196 68 186Z'
    i.shape(body, CREAM, shade='M0 168 H256 V256 H0Z', light='M76 74 H180 V80 H76Z')
    i.glass('M82 88 Q82 80 90 80 H166 Q174 80 174 88 V132 H82Z', glint='M100 126 L130 84 H142 L112 126Z')
    i.add(f'<path d="M70 144 H186 V158 H70Z" fill="{RED}"/>')
    i.line('M68 144 H188 M68 158 H188', SW * 0.6)
    i.circle(90, 176, 9, GOLD_L)
    i.circle(166, 176, 9, GOLD_L)
    i.shape('M114 170 H142 V182 H114Z', K, sw=SW * 0.5)


def gear_path(cx, cy, r, teeth=8, tooth=13):
    pts = []
    for n in range(teeth * 4):
        ang = 2 * math.pi * (n + 0.5) / (teeth * 4)
        rr = r + tooth if (n % 4) in (1, 2) else r
        pts.append((cx + rr * math.cos(ang), cy + rr * math.sin(ang)))
    return pts_d(pts)


def mechanic(i):
    g = gear_path(150, 96, 46) + ' M150 74 a22 22 0 1 0 0.01 0Z'
    i.shape(g, CREAM, shade='M0 112 H256 V256 H0Z', extra=' fill-rule="evenodd"')
    # clé mixte : tête ouverte à gauche, œil à droite (trou en evenodd), en diagonale
    i.add('<g transform="rotate(-38 128 140)">')
    wr = ('M58 129 H34.3 A28 28 0 0 1 86.2 130 H178.2 A24 24 0 1 1 178.2 150 H86.2 A28 28 0 0 1 34.3 151 H58Z '
          'M211 140 A11 11 0 1 0 189 140 A11 11 0 1 0 211 140Z')
    i.shape(wr, GOLD, shade='M0 146 H256 V256 H0Z', light='M90 133 H176 V137 H90Z', extra=' fill-rule="evenodd"')
    i.add('</g>')


def wastemanager(i):
    i.shape('M70 84 H186 L176 196 Q175 204 166 204 H90 Q81 204 80 196Z', GREEN,
            shade='M152 0 H256 V256 H152Z', light='M84 92 H94 L102 192 H94Z')
    i.shape('M60 66 Q60 58 68 58 H188 Q196 58 196 66 V84 H60Z', GREEN, shade='M0 76 H256 V90 H0Z')
    i.shape('M108 44 H148 V58 H108Z', K, sw=SW * 0.5)
    for r in (0, 120, 240):
        i.add(f'<g transform="rotate({r} 128 146)">')
        i.line('M110 124 L126 100 L140 120', 14)
        i.line('M110 124 L126 100 L140 120', 6, CREAM)
        i.shape('M134 126 L148 108 L152 130Z', CREAM, sw=SW * 0.55)
        i.add('</g>')
    i.wheel(96, 204, 13); i.wheel(160, 204, 13)


def trucker(i):
    i.shape('M14 86 H160 V166 H14Z', CREAM, shade='M0 148 H256 V256 H0Z', light='M18 90 H156 V96 H18Z')
    for x in range(32, 160, 18):
        i.line(f'M{x} 102 V152', SW * 0.6, CREAM_S)
    i.line('M14 168 H170', 8)
    cab = 'M166 90 Q166 82 174 82 H202 Q214 82 220 94 L236 126 Q240 132 240 140 V168 Q240 174 234 174 H166Z'
    i.shape(cab, GOLD, shade='M0 150 H256 V256 H0Z', light='M172 88 H202 V93 H172Z')
    i.glass('M176 96 H204 L218 126 H176Z', glint='M186 120 L196 100 H202 L192 120Z')
    i.line('M182 66 V82', 7)
    i.wheel(40, 176, 16); i.wheel(78, 176, 16); i.wheel(186, 176, 18); i.wheel(222, 176, 18)


def miner(i):
    rock = 'M28 200 L54 148 L92 128 L128 106 L176 122 L214 150 L232 200Z'
    i.shape(rock, ROCK, shade='M128 106 L176 122 L214 150 L232 200 H138Z', light='M54 148 L92 128 L128 106 L118 124 L66 152Z')
    for (x, y, s) in ((80, 172, 14), (152, 158, 12), (190, 184, 11), (118, 188, 10)):
        i.shape(f'M{x-s} {y} L{x-s/2} {y-s*0.9} H{x+s/2} L{x+s} {y} L{x+s/2} {y+s*0.9} H{x-s/2}Z', GOLD,
                light=f'M{x-s/2} {y-s*0.9} H{x+s/2} L{x} {y-s*0.2}Z', sw=SW * 0.6)
    i.add('<g transform="rotate(30 128 110)">')
    i.shape('M121 70 H135 V196 H121Z', WOOD, shade='M128 0 H256 V256 H128Z')
    i.shape('M56 92 Q128 38 200 92 L192 102 Q128 64 64 102Z', CREAM, shade='M0 84 H256 V256 H0Z')
    i.shape('M114 56 H142 V90 H114Z', ROCK, shade='M128 0 H256 V256 H128Z')
    i.add('</g>')


def police(i):
    shield = ('M128 30 Q150 46 184 42 Q186 50 194 54 Q188 100 206 128 Q200 176 128 214 Q56 176 50 128 '
              'Q68 100 62 54 Q70 50 72 42 Q106 46 128 30Z')
    i.shape(shield, GOLD, shade='M128 0 H256 V256 H128Z', light='M76 52 Q104 56 128 42 V52 Q104 64 80 62Z')
    i.shape('M128 60 Q146 70 168 68 Q166 104 178 130 Q172 168 128 194 Q84 168 78 130 Q90 104 88 68 Q110 70 128 60Z',
            CREAM, shade='M128 0 H256 V256 H128Z')
    star = []
    for n in range(10):
        ang = -math.pi / 2 + n * math.pi / 5
        r = 38 if n % 2 == 0 else 16
        star.append((128 + r * math.cos(ang), 130 + r * math.sin(ang)))
    i.shape(pts_d(star), GOLD, shade='M128 0 H256 V256 H128Z')


def gasstation(i):
    i.line('M156 150 H176 Q190 150 190 136 V108', 10)
    i.line('M156 150 H176 Q190 150 190 136 V108', 4, GLASS_L)
    i.shape('M180 70 H200 L206 98 H186Z', K, sw=SW * 0.6)
    i.shape('M184 98 h12 v12 h-12Z', K, sw=SW * 0.5)
    body = 'M58 64 Q58 52 70 52 H146 Q158 52 158 64 V200 H58Z'
    i.shape(body, CREAM, shade='M128 0 H256 V256 H128Z', light='M64 60 H72 V196 H64Z')
    i.shape('M58 64 Q58 52 70 52 H146 Q158 52 158 64 V82 H58Z', RED, shade='M128 0 H256 V256 H128Z')
    i.glass('M72 94 H144 V120 H72Z')
    i.line('M84 107 H96 M104 107 H116 M124 107 H132', 4, GOLD)
    i.shape('M108 134 Q126 158 126 170 A18 18 0 0 1 90 170 Q90 158 108 134Z', GOLD, shade='M108 0 H256 V256 H108Z')
    i.shape('M50 198 H166 V212 H50Z', K, sw=SW * 0.6)


DRAW = {
    'bus': bus, 'taxi': taxi, 'helicopter': helicopter, 'ems': ems, 'carrier': carrier,
    'trainconductor': trainconductor, 'mechanic': mechanic, 'wastemanager': wastemanager,
    'trucker': trucker, 'miner': miner, 'police': police, 'gasstation': gasstation,
}
# Hauteur max par objet (les objets hauts restent un peu sous la zone pour garder de l'air)
MAX_H = {'police': 136, 'wastemanager': 128, 'gasstation': 128, 'carrier': 126, 'trainconductor': 132, 'miner': 118}


def measure_page():
    items = []
    for name, fn in DRAW.items():
        i = Icon(1.0)
        fn(i)
        items.append(f'<svg data-name="{name}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" '
                     f'height="256"><g id="obj">' + '\n'.join(i.parts) + '</g></svg>')
    # Union des formes visibles seulement : les ombres/reflets (groupes découpés) débordent de leur forme.
    script = '''<script>window.BB={};document.querySelectorAll("svg[data-name]").forEach(s=>{
const g=s.querySelector("#obj"),inv=g.getCTM().inverse();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
g.querySelectorAll("path,circle,rect").forEach(e=>{if(e.closest("clipPath")||e.closest("[clip-path]"))return;
const b=e.getBBox(),m=inv.multiply(e.getCTM());
for(const[px,py]of[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]]){
const q=new DOMPoint(px,py).matrixTransform(m);x0=Math.min(x0,q.x);y0=Math.min(y0,q.y);x1=Math.max(x1,q.x);y1=Math.max(y1,q.y)}});
BB[s.dataset.name]=[x0,y0,x1-x0,y1-y0].map(v=>Math.round(v*10)/10)});
document.body.insertAdjacentHTML("beforeend","<pre>"+JSON.stringify(BB,null,1)+"</pre>")</script>'''
    return '<html><body>' + ''.join(items) + script + '</body></html>'


def build(bboxes):
    os.makedirs(OUT, exist_ok=True)
    for name, fn in DRAW.items():
        x, y, w, h = bboxes[name]
        # getBBox ignore le contour : on ajoute le demi-trait final (SW/2) une fois l'échelle connue
        s = min((SAFE_X1 - SAFE_X0 - SW) / w, (MAX_H.get(name, GROUND - SAFE_TOP) - SW) / h)
        tx = (SAFE_X0 + SAFE_X1) / 2 - (x + w / 2) * s
        ty = GROUND - SW / 2 - (y + h) * s
        i = Icon(s)
        fn(i)
        body = '\n'.join([
            badge(),
            f'  <g transform="translate({tx:.2f} {ty:.2f}) scale({s:.4f})">',
            *i.parts,
            '  </g>',
            f'  <path d="{pts_d(FIELD)}" fill="none" stroke="{K}" stroke-width="3"/>',
        ])
        with open(os.path.join(OUT, f'{name}.svg'), 'w') as f:
            f.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">\n' + body + '\n</svg>\n')
    print('ok', len(DRAW), '- penser à changer ICONS_VERSION dans .vitepress/theme/components/JobIcon.vue')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'measure':
        print(measure_page())
    elif cmd == 'build':
        build(json.load(open(BBOXES)))
    else:
        print(__doc__)
