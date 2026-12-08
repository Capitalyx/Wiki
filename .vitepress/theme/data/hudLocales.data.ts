// Noms affichés en jeu, lus dans les fichiers de langue du HUD (capitalyxHud) au build :
// produits/usines/hubs du routier (trucker.json), nœuds des arbres de compétences (skillTree.json),
// produits et ingrédients de la boulangerie (bakery.json).
// Seules les sections utiles au wiki sont gardées. Fichier absent → objet vide (les ids s'affichent tels quels).
import fs from 'node:fs';
import path from 'node:path';
import { defineLoader } from 'vitepress';
import { HUD_LOCALES_DIR } from './paths';
import type { HudLocales, Locale } from '../lib/types';

const LANGS: Locale[] = ['fr', 'en', 'es', 'de'];
const TRUCKER_GROUPS = ['hubs', 'products', 'factories', 'classes', 'flags'];

function read(lang: Locale, file: string): Record<string, any> {
	try {
		return JSON.parse(fs.readFileSync(path.join(HUD_LOCALES_DIR, lang, file), 'utf8'));
	} catch {
		return {};
	}
}

function pick(source: Record<string, any>, keys: string[]): Record<string, any> {
	return Object.fromEntries(keys.filter((k) => source[k] !== undefined).map((k) => [k, source[k]]));
}

declare const data: HudLocales;
export { data };

export default defineLoader({
	load(): HudLocales {
		const result = {} as HudLocales;
		for (const lang of LANGS) {
			const trucker = read(lang, 'trucker.json');
			const skillTree = read(lang, 'skillTree.json');
			const bakery = read(lang, 'bakery.json');
			result[lang] = {
				trucker: pick(trucker, TRUCKER_GROUPS),
				skillTree: pick(skillTree, ['effects', 'ems', 'police', 'trucker', 'player']),
				bakery: pick(bakery, ['products', 'ingredients']),
			};
		}
		return result;
	},
});
