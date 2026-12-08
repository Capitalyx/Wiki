// Génère docs/public/job-icons/*.svg : node scripts/job-icons.mjs
// Style du logo, version sobre : écusson hexagonal noir à liseré doré + pictogramme Lucide en trait doré
// (le même jeu d'icônes que le menu du wiki). Un nouveau métier = une ligne dans ICONS.
// Après une régénération, changer ICONS_VERSION dans JobIcon.vue (les SVG gardent leur nom, cache Cloudflare 4 h).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const lucideDir = join(root, 'node_modules/lucide-vue-next/dist/esm/icons');
const outDir = join(root, 'docs/public/job-icons');

// icône du wiki → icône Lucide
const ICONS = {
	bus: 'bus-front',
	taxi: 'car-taxi-front',
	helicopter: 'helicopter',
	ems: 'ambulance',
	carrier: 'package',
	trainconductor: 'tram-front',
	mechanic: 'wrench',
	wastemanager: 'recycle',
	trucker: 'truck',
	miner: 'pickaxe',
	police: 'siren',
	gasstation: 'fuel',
	bakery: 'croissant',
};

const GOLD = '#f2b23c';
const BLACK = '#1c2018';
const RIM = 8; // liseré doré
const GLYPH = 132; // taille du pictogramme (viewBox 256)
const STROKE = 11; // épaisseur du trait, en unités du viewBox

const HEX = [[128, 6], [234, 62], [234, 194], [128, 250], [22, 194], [22, 62]];

/** Polygone convexe (sens horaire à l'écran) décalé de d vers l'intérieur. */
function inset(points, d) {
	const lines = points.map(([x1, y1], k) => {
		const [x2, y2] = points[(k + 1) % points.length];
		const dx = x2 - x1;
		const dy = y2 - y1;
		const len = Math.hypot(dx, dy);
		return { p: [x1 - (dy / len) * d, y1 + (dx / len) * d], v: [dx, dy] };
	});
	return lines.map((b, k) => {
		const a = lines[(k + lines.length - 1) % lines.length];
		const t = ((b.p[0] - a.p[0]) * b.v[1] - (b.p[1] - a.p[1]) * b.v[0]) / (a.v[0] * b.v[1] - a.v[1] * b.v[0]);
		return [a.p[0] + t * a.v[0], a.p[1] + t * a.v[1]];
	});
}

const path = (points) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}Z`;

/** Formes d'une icône Lucide, lues dans le module ESM du paquet (tableau [balise, attributs]). */
function lucideShapes(name) {
	const source = readFileSync(join(lucideDir, `${name}.js`), 'utf8');
	const match = source.match(/createLucideIcon\("[^"]+",\s*(\[[\s\S]*\])\s*\)/);
	if (!match) throw new Error(`Icône Lucide illisible : ${name}`);
	const nodes = JSON.parse(match[1].replace(/([{,]\s*)([a-zA-Z0-9]+):/g, '$1"$2":'));
	return nodes
		.map(([tag, attrs]) => {
			const list = Object.entries(attrs).filter(([key]) => key !== 'key');
			return `<${tag} ${list.map(([key, value]) => `${key}="${value}"`).join(' ')}/>`;
		})
		.join('');
}

mkdirSync(outDir, { recursive: true });
const scale = GLYPH / 24;
for (const [name, lucide] of Object.entries(ICONS)) {
	const svg = [
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">',
		`  <path d="${path(HEX)}" fill="${GOLD}"/>`,
		`  <path d="${path(inset(HEX, RIM))}" fill="${BLACK}"/>`,
		`  <g transform="translate(${128 - GLYPH / 2} ${128 - GLYPH / 2}) scale(${scale})" fill="none" stroke="${GOLD}" stroke-width="${(STROKE / scale).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round">${lucideShapes(lucide)}</g>`,
		'</svg>',
		'',
	].join('\n');
	writeFileSync(join(outDir, `${name}.svg`), svg);
}
console.log(`${Object.keys(ICONS).length} icônes écrites. Penser à changer ICONS_VERSION dans JobIcon.vue.`);
