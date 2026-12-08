"""Génère docs/public/job-icons/*.svg (python3 scripts/job-icons.py). Icônes des métiers du wiki dans le style du logo Capitalyx :
écusson hexagonal (liseré doré, bande noire, ciel orange + silhouette de ville, sol rouge),
objet en aplats (base + une ombre + un reflet) avec un contour noir épais."""
import math, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'public', 'job-icons')
os.makedirs(OUT, exist_ok=True)

K = '#1c2018'          # contour / noir du logo
GOLD, GOLD_S, GOLD_L = '#f2b23c', '#c97d1e', '#ffd773'
ORANGE = '#e89830'
RED, RED_S = '#c62d28', '#86201e'
CREAM, CREAM_S = '#f8e8c0', '#d8bf8a'
GREEN, GREEN_S, GREEN_L = '#8cb030', '#587a1c', '#b5d45a'
ROCK, ROCK_S = '#7a6a5c', '#4e4339'
WOOD, WOOD_S = '#a8642a', '#6e3d17'
SW = 7  # épaisseur du contour des objets


def offset_poly(pts, d):
    """Décale un polygone convexe (sens horaire à l'écran) de d vers l'intérieur."""
    n = len(pts)
    lines = []
    for i in range(n):
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % n]
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy)
        nx, ny = -dy / L, dx / L  # normale intérieure (sens horaire, y vers le bas)
        lines.append(((x1 + nx * d, y1 + ny * d), (dx, dy)))
    res = []
    for i in range(n):
        (p, r), (q, s) = lines[i - 1], lines[i]
        cross = r[0] * s[1] - r[1] * s[0]
        t = ((q[0] - p[0]) * s[1] - (q[1] - p[1]) * s[0]) / cross
        res.append((p[0] + t * r[0], p[1] + t * r[1]))
    return res


def pts_d(pts):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'


HEX = [(128, 6), (234, 60), (234, 192), (128, 250), (22, 192), (22, 60)]
RIM, BAND, FIELD = HEX, offset_poly(HEX, 6), offset_poly(HEX, 18)


def badge():
    sky = ('M30 118 V92 h16 V70 h12 v-8 h10 v8 h8 V84 h14 V56 h8 V40 l6 -16 6 16 v16 h10 V78 h12 V60 h18 '
           'v24 h12 V70 h16 v22 h12 V118 Z')
    return '\n'.join([
        f'  <path d="{pts_d(RIM)}" fill="{GOLD}"/>',
        f'  <path d="{pts_d(BAND)}" fill="{K}"/>',
        f'  <clipPath id="field"><path d="{pts_d(FIELD)}"/></clipPath>',
        '  <g clip-path="url(#field)">',
        f'    <rect width="256" height="256" fill="url(#sky)"/>',
        f'    <path d="{sky}" fill="{K}" opacity="0.55"/>',
        f'    <path d="M0 150 L256 120 V256 H0Z" fill="{RED}"/>',
        f'    <path d="M0 214 L256 196 V256 H0Z" fill="{RED_S}"/>',
        '  </g>',
        f'  <path d="{pts_d(FIELD)}" fill="none" stroke="{K}" stroke-width="3"/>',
    ])


class Icon:
    def __init__(self):
        self.parts, self.n = [], 0

    def add(self, s):
        self.parts.append('  ' + s)

    def shape(self, d, fill, shade=None, light=None, sw=SW, shade_fill=None, light_fill=None, extra=''):
        """Forme pleine : base, ombre et reflet découpés dans la forme, puis contour noir par-dessus."""
        self.n += 1
        cid = f'c{self.n}'
        if shade or light:
            self.add(f'<clipPath id="{cid}"><path d="{d}"/></clipPath>')
        self.add(f'<path d="{d}" fill="{fill}"{extra}/>')
        if shade or light:
            g = [f'<g clip-path="url(#{cid})">']
            if shade:
                g.append(f'<path d="{shade}" fill="{shade_fill or darker(fill)}"/>')
            if light:
                g.append(f'<path d="{light}" fill="{light_fill or lighter(fill)}"/>')
            g.append('</g>')
            self.add(''.join(g))
        if sw:
            self.add(f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def line(self, d, w=SW, color=K, cap='round'):
        self.add(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="round"/>')

    def raw(self, s):
        self.add(s)

    def wheel(self, cx, cy, r=19):
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{K}"/>')
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r*0.45:.1f}" fill="{CREAM_S}" stroke="{K}" stroke-width="3"/>')

    def text(self, x, y, s, size, fill=K, stroke=None):
        st = f' stroke="{stroke}" stroke-width="3" paint-order="stroke"' if stroke else ''
        self.add(f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Impact, \'Arial Black\', Arial, sans-serif" '
                 f'font-size="{size}" font-weight="900" fill="{fill}"{st}>{s}</text>')

    def svg(self):
        defs = (f'  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GOLD_L}"/>'
                f'<stop offset="0.45" stop-color="{ORANGE}"/></linearGradient>')
        return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">\n  <defs>\n' + defs + '\n  </defs>\n'
                + badge() + '\n' + '\n'.join(self.parts) + '\n</svg>\n')


SHADES = {GOLD: GOLD_S, CREAM: CREAM_S, RED: RED_S, GREEN: GREEN_S, ROCK: ROCK_S, WOOD: WOOD_S, K: K}
LIGHTS = {GOLD: GOLD_L, CREAM: '#fffbea', RED: '#e25a3c', GREEN: GREEN_L, ROCK: '#9c8a78', WOOD: '#c98642', K: '#3a4032'}
def darker(c): return SHADES.get(c, K)
def lighter(c): return LIGHTS.get(c, '#ffffff')


icons = {}

# ---------- Bus ----------
i = Icon()
body = 'M26 96 Q26 82 40 82 H216 Q230 82 230 96 V178 Q230 188 220 188 H36 Q26 188 26 178Z'
i.shape(body, CREAM, shade='M0 162 H256 V256 H0Z', light='M30 86 H226 V94 H30Z')
i.raw(f'<path d="M29 148 H227 V162 H29Z" fill="{RED}"/>')
i.line('M28 148 H228 M28 162 H228', 4)
for x in (38, 78, 118, 158):
    i.shape(f'M{x} 96 H{x+32} V134 H{x}Z', K, sw=4, light=f'M{x+6} 128 L{x+24} 100 H{x+30} L{x+12} 128Z', light_fill='#3d4436')
i.shape('M196 96 H218 V176 H196Z', K, sw=4, light='M200 130 L214 104 V112 L202 132Z', light_fill='#3d4436')
i.shape('M76 70 H182 V82 H76Z', K, sw=4)
i.raw(f'<text x="129" y="80" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="11" fill="{GOLD}">LIGNE 1</text>')
i.wheel(70, 190); i.wheel(180, 190)
i.shape('M220 164 h8 v10 h-8Z', GOLD, sw=3)
icons['bus'] = i

# ---------- Taxi ----------
i = Icon()
body = 'M18 172 V150 Q18 140 28 138 L62 132 L88 100 Q94 94 104 94 H160 Q170 94 176 100 L202 132 L230 138 Q240 140 240 152 V172 Q240 180 232 180 H26 Q18 180 18 172Z'
i.shape(body, GOLD, shade='M0 160 H256 V256 H0Z', light='M30 138 L66 132 L92 102 H162 L164 108 H96 L70 140 L32 146Z')
i.shape('M70 132 L92 106 Q95 104 100 104 H124 V132Z', K, sw=4, light='M96 126 L112 108 H118 L102 126Z', light_fill='#3d4436')
i.shape('M134 104 H158 Q163 104 166 108 L190 132 H134Z', K, sw=4)
chk = ''.join(f'<rect x="{x}" y="{150 + (k % 2) * 5}" width="8" height="5" fill="{K}"/>' for k, x in enumerate(range(26, 232, 8)))
i.raw(f'<rect x="24" y="150" width="210" height="10" fill="{CREAM}"/>{chk}')
i.line('M24 150 H234 M24 160 H234', 3)
i.shape('M104 70 H156 Q160 70 160 74 V94 H100 V74 Q100 70 104 70Z', CREAM, shade='M0 86 H256 V100 H0Z')
i.text(130, 89, 'TAXI', 17)
i.wheel(68, 180, 21); i.wheel(190, 180, 21)
i.shape('M232 140 h8 v10 h-8Z', CREAM, sw=3)
icons['taxi'] = i

# ---------- Hélicoptère ----------
i = Icon()
i.line('M40 92 H220', 9)
i.line('M40 92 H220', 4, CREAM_S)
i.shape('M122 90 h14 v14 h-14Z', K, sw=3)
i.shape('M40 126 L104 122 V146 L40 138Z', RED, shade='M0 134 H256 V256 H0Z', sw=6)
i.shape('M28 104 Q32 100 38 104 L50 132 Q52 140 44 140 H38 Q32 140 30 134Z', RED, shade='M0 128 H256 V256 H0Z', sw=6)
i.raw(f'<circle cx="42" cy="132" r="9" fill="{CREAM_S}" stroke="{K}" stroke-width="4"/>')
body = 'M94 140 Q94 102 140 102 H164 Q214 102 222 140 Q226 166 196 168 H116 Q94 168 94 140Z'
i.shape(body, CREAM, shade='M0 150 H256 V256 H0Z', light='M110 112 Q124 106 140 106 H160 V112 H140 Q126 112 114 118Z')
i.raw(f'<path d="M96 142 H223 V152 H96Z" fill="{RED}"/>')
i.line('M96 142 H223 M96 152 H223', 4)
i.shape('M160 108 H166 Q204 110 212 136 H160Z', K, sw=5, light='M174 128 L186 114 H192 L180 128Z', light_fill='#3d4436')
i.shape('M120 112 H148 V134 H120Z', K, sw=4)
i.line('M128 168 L120 194 M190 168 L198 194', 6)
i.line('M96 196 Q100 194 104 194 H214 Q222 194 224 188', 8)
icons['helicopter'] = i

# ---------- Ambulance ----------
i = Icon()
i.shape('M20 72 H152 Q160 72 160 80 V176 H20Z', CREAM, shade='M0 152 H256 V256 H0Z', light='M24 76 H156 V84 H24Z')
cab = 'M160 104 H200 Q208 104 212 112 L234 140 Q238 146 238 152 V170 Q238 176 232 176 H160Z'
i.shape(cab, CREAM, shade='M0 152 H256 V256 H0Z')
i.shape('M170 114 H198 L220 142 H170Z', K, sw=4, light='M180 136 L192 118 H198 L186 136Z', light_fill='#3d4436')
i.raw(f'<path d="M22 138 H236 V148 H22Z" fill="{RED}"/>')
i.line('M20 138 H238 M20 148 H238', 4)
i.shape('M74 84 H98 V100 H114 V124 H98 V140 H74 V124 H58 V100 H74Z', RED, shade='M86 100 H118 V144 H86Z', sw=6)
i.shape('M166 90 H184 V104 H166Z', RED, sw=4)
i.shape('M184 90 H202 V104 H184Z', GOLD, sw=4)
i.wheel(66, 178, 20); i.wheel(196, 178, 20)
icons['ems'] = i

# ---------- Livraison (colis) ----------
i = Icon()
def box(cx, top, w, h, depth, label=True):
    # cube isométrique : face du dessus, face gauche, face droite
    a = (cx, top); b = (cx + w, top + depth); c = (cx, top + 2 * depth); d = (cx - w, top + depth)
    top_d = f'M{a[0]} {a[1]} L{b[0]} {b[1]} L{c[0]} {c[1]} L{d[0]} {d[1]}Z'
    left = f'M{d[0]} {d[1]} L{c[0]} {c[1]} V{c[1]+h} L{d[0]} {d[1]+h}Z'
    right = f'M{c[0]} {c[1]} L{b[0]} {b[1]} V{b[1]+h} L{c[0]} {c[1]+h}Z'
    i.shape(left, GOLD, shade=f'M0 {c[1]+h-14} H256 V256 H0Z')
    i.shape(right, GOLD_S, sw=SW)
    i.shape(top_d, GOLD_L)
    # ruban adhésif
    tw = 9
    i.raw(f'<path d="M{(a[0]+d[0])/2-tw} {(a[1]+d[1])/2+tw/2} L{(a[0]+d[0])/2+tw} {(a[1]+d[1])/2-tw/2} '
          f'L{(b[0]+c[0])/2+tw} {(b[1]+c[1])/2-tw/2} L{(b[0]+c[0])/2-tw} {(b[1]+c[1])/2+tw/2}Z" fill="{CREAM}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/>')
    rx, ry = (b[0]+c[0])/2, (b[1]+c[1])/2
    i.raw(f'<path d="M{rx-tw} {ry+tw/2} V{ry+tw/2+h} L{rx+tw} {ry-tw/2+h} V{ry-tw/2}Z" fill="{CREAM}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/>')
    if label:
        lx, ly = cx - w * 0.72, c[1] - depth * 0.1 + h * 0.3
        i.raw(f'<path d="M{lx} {ly} L{lx+34} {ly+17} V{ly+45} L{lx} {ly+28}Z" fill="{CREAM}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/>')
        for k in range(5):
            x = lx + 6 + k * 5
            i.line(f'M{x} {ly+8+k*2.5} V{ly+20+k*2.5}', 2.5, cap='butt')
box(128, 52, 86, 96, 44)
icons['carrier'] = i

# ---------- Tram ----------
i = Icon()
i.line('M64 40 H192', 5)
i.line('M106 42 L128 66 L150 42', 5)
i.line('M128 66 V76', 5)
body = 'M70 98 Q70 76 96 76 H160 Q186 76 186 98 V196 Q186 206 176 206 H80 Q70 206 70 196Z'
i.shape(body, CREAM, shade='M0 176 H256 V256 H0Z', light='M78 84 H178 V90 H78Z')
i.shape('M84 98 Q84 90 92 90 H164 Q172 90 172 98 V140 H84Z', K, sw=5, light='M100 134 L130 94 H142 L112 134Z', light_fill='#3d4436')
i.line('M128 92 V138', 4, CREAM_S)
i.raw(f'<path d="M72 152 H184 V166 H72Z" fill="{RED}"/>')
i.line('M70 152 H186 M70 166 H186', 4)
i.shape('M102 78 H154 V88 H102Z', K, sw=3)
i.raw(f'<text x="128" y="87" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="9" fill="{GOLD}">TRAM 2</text>')
for x in (90, 166):
    i.raw(f'<circle cx="{x}" cy="184" r="8" fill="{GOLD_L}" stroke="{K}" stroke-width="4"/>')
i.shape('M116 178 H140 V190 H116Z', K, sw=3)
i.line('M88 206 L70 236 M168 206 L186 236', 7)
i.line('M80 220 H176', 5)
icons['trainconductor'] = i

# ---------- Mécanique ----------
i = Icon()
def gear(cx, cy, r, teeth=8, tooth=13):
    pts = []
    for k in range(teeth * 4):
        ang = 2 * math.pi * k / (teeth * 4)
        rr = r + tooth if (k % 4) in (1, 2) else r
        pts.append((cx + rr * math.cos(ang), cy + rr * math.sin(ang)))
    return pts_d(pts)
g = gear(152, 104, 46)
i.shape(g + ' M152 84 a20 20 0 1 0 0.01 0Z', CREAM, shade='M0 118 H256 V256 H0Z', extra=' fill-rule="evenodd"')
i.raw(f'<circle cx="152" cy="104" r="20" fill="none" stroke="{K}" stroke-width="5"/>')
# clé plate dorée en diagonale (comme sur le logo)
i.add('<g transform="rotate(-45 120 150)">')
wr = ('M44 136 Q44 114 66 108 L66 132 L78 140 L90 132 L90 108 Q112 114 112 136 Q112 152 96 158 L96 162 H170 L170 158 '
      'Q156 152 156 136 Q156 120 170 114 L170 130 L180 136 L190 130 L190 114 Q204 120 204 136 Q204 156 186 162 V174 H70 V162 Q44 156 44 136Z')
i.shape(wr, GOLD, shade='M0 160 H256 V256 H0Z', light='M100 164 H180 V168 H100Z')
i.add('</g>')
icons['mechanic'] = i

# ---------- Poubelle ----------
i = Icon()
binb = 'M70 84 H186 L176 200 Q175 208 166 208 H90 Q81 208 80 200Z'
i.shape(binb, GREEN, shade='M150 0 H256 V256 H150Z', light='M82 92 H92 L100 196 H92Z')
for x in (104, 128, 152):
    i.line(f'M{x} 100 V112', 4, GREEN_S)
i.shape('M60 66 Q60 58 68 58 H188 Q196 58 196 66 V84 H60Z', GREEN, shade='M0 76 H256 V90 H0Z')
i.shape('M108 46 H148 V58 H108Z', K, sw=4)
# flèches de recyclage
def arrow(rot):
    return (f'<g transform="rotate({rot} 128 152)"><path d="M112 128 L128 104 L140 122" fill="none" stroke="{K}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M112 128 L128 104 L140 122" fill="none" stroke="{CREAM}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M134 128 L146 112 L150 132Z" fill="{CREAM}" stroke="{K}" stroke-width="3.5" stroke-linejoin="round"/></g>')
for r in (0, 120, 240):
    i.raw(arrow(r))
i.wheel(94, 208, 12); i.wheel(162, 208, 12)
icons['wastemanager'] = i

# ---------- Camion ----------
i = Icon()
i.shape('M14 88 H160 V170 H14Z', CREAM, shade='M0 152 H256 V256 H0Z', light='M18 92 H156 V98 H18Z')
for x in range(32, 160, 18):
    i.line(f'M{x} 102 V156', 4, CREAM_S)
i.line('M14 170 H170', 8)
cab = 'M166 92 Q166 84 174 84 H202 Q214 84 220 96 L236 128 Q240 134 240 142 V172 Q240 178 234 178 H166Z'
i.shape(cab, GOLD, shade='M0 154 H256 V256 H0Z', light='M172 90 H202 V95 H172Z')
i.shape('M176 98 H204 L218 128 H176Z', K, sw=4, light='M186 122 L196 102 H202 L192 122Z', light_fill='#3d4436')
i.line('M180 70 V86', 7)
i.shape('M228 146 h10 v10 h-10Z', CREAM, sw=3)
i.wheel(40, 180, 16); i.wheel(78, 180, 16); i.wheel(184, 180, 18); i.wheel(222, 180, 18)
icons['trucker'] = i

# ---------- Mine ----------
i = Icon()
rock = 'M30 200 L54 146 L92 128 L128 104 L176 122 L214 150 L230 200Z'
i.shape(rock, ROCK, shade='M128 104 L176 122 L214 150 L230 200 H140Z', light='M54 146 L92 128 L128 104 L118 124 L66 150Z')
for (x, y, s) in ((84, 170, 14), (150, 156, 12), (186, 182, 11), (118, 188, 9)):
    i.raw(f'<path d="M{x-s} {y} L{x-s/2} {y-s*0.9} H{x+s/2} L{x+s} {y} L{x+s/2} {y+s*0.9} H{x-s/2}Z" fill="{GOLD}" stroke="{K}" stroke-width="4" stroke-linejoin="round"/>'
          f'<path d="M{x-s/2} {y-s*0.4} L{x} {y-s*0.6} L{x+s*0.2} {y-s*0.1}Z" fill="{GOLD_L}"/>')
i.add('<g transform="rotate(30 128 110)">')
i.shape('M121 70 H135 V200 H121Z', WOOD, shade='M128 0 H256 V256 H128Z')
i.shape('M58 92 Q128 40 198 92 L190 102 Q128 66 66 102Z', CREAM, shade='M0 84 H256 V256 H0Z')
i.shape('M114 56 H142 V90 H114Z', ROCK, shade='M128 0 H256 V256 H128Z', sw=6)
i.add('</g>')
icons['miner'] = i

# ---------- Police ----------
i = Icon()
shield = ('M128 30 Q150 46 184 42 Q186 50 194 54 Q188 100 206 128 Q200 176 128 214 Q56 176 50 128 '
          'Q68 100 62 54 Q70 50 72 42 Q106 46 128 30Z')
i.shape(shield, GOLD, shade='M128 0 H256 V256 H128Z', light='M76 52 Q104 56 128 42 V52 Q104 64 80 62Z')
i.shape('M128 62 Q146 72 168 70 Q166 104 178 128 Q172 164 128 190 Q84 164 78 128 Q90 104 88 70 Q110 72 128 62Z', CREAM, sw=5)
star = []
for k in range(10):
    ang = -math.pi / 2 + k * math.pi / 5
    r = 34 if k % 2 == 0 else 14
    star.append((128 + r * math.cos(ang), 124 + r * math.sin(ang)))
i.shape(pts_d(star), GOLD, shade='M128 0 H256 V256 H128Z', sw=5)
i.shape('M70 166 H186 L180 190 H76Z', RED, shade='M0 182 H256 V256 H0Z', sw=5)
i.text(128, 186, 'LSPD', 19, CREAM)
icons['police'] = i

# ---------- Station-service ----------
i = Icon()
i.line('M160 150 H178 Q190 150 190 138 V112', 10)
i.line('M160 150 H178 Q190 150 190 138 V112', 4, '#3d4436')
i.shape('M182 76 H202 L206 100 H186Z', K, sw=4)
i.shape('M184 100 h12 v14 h-12Z', K, sw=3)
i.line('M202 82 L214 78', 6)
body = 'M58 64 Q58 52 70 52 H146 Q158 52 158 64 V200 H58Z'
i.shape(body, CREAM, shade='M128 0 H256 V256 H128Z', light='M64 60 H72 V196 H64Z')
i.shape('M58 64 Q58 52 70 52 H146 Q158 52 158 64 V80 H58Z', RED, shade='M128 0 H256 V256 H128Z')
i.shape('M72 92 H144 V122 H72Z', K, sw=4)
i.raw(f'<text x="108" y="114" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="18" fill="{GOLD}">42.50</text>')
i.shape('M108 134 Q124 156 124 168 A16 16 0 0 1 92 168 Q92 156 108 134Z', GOLD, shade='M108 0 H256 V256 H108Z', sw=5)
i.shape('M58 198 H174 V212 H58Z', K, sw=4)
icons['gasstation'] = i

for name, ic in icons.items():
    with open(os.path.join(OUT, f'{name}.svg'), 'w') as f:
        f.write(ic.svg())
print('ok', len(icons), "- penser à changer ICONS_VERSION dans .vitepress/theme/components/JobIcon.vue (cache Cloudflare)")
