// Accès communs des composants : langue courante et données de jeu (wiki-data, HUD).
import { computed } from 'vue';
import { useData } from 'vitepress';
import { data as wikiData } from '../data/wikiData.data';
import { data as hudLocales } from '../data/hudLocales.data';
import { toLocale } from '../lib/format';
import type { Locale, Vehicle } from '../lib/types';
import { jobVehicles } from '../data/jobVehicles';

export function useLocale() {
	const { lang } = useData();
	return computed<Locale>(() => toLocale(lang.value));
}

/** Traductions locales d'un composant : `t.value.key`. */
export function useT<T>(messages: Record<Locale, T>) {
	const locale = useLocale();
	return computed<T>(() => messages[locale.value]);
}

export function useWikiData() {
	return wikiData;
}

export function getJobFile(job: string) {
	return wikiData.files[job];
}

export function getHud(locale: Locale) {
	return hudLocales[locale] ?? hudLocales.fr;
}

/**
 * Véhicules de métier vendus au concessionnaire : vehicles.json (table `concess` du jeu) si présent,
 * sinon la liste recopiée à la main dans data/jobVehicles.ts.
 */
export function getJobVehicles(job: string): Vehicle[] {
	const fromGame = wikiData.vehicles?.vehicles.filter((v) => v.job === job);
	if (fromGame && fromGame.length > 0) return [...fromGame].sort((a, b) => (a.job_level ?? 0) - (b.job_level ?? 0) || a.price - b.price);
	return (jobVehicles[job] ?? []).map((v) => ({ model: v.model, label: v.label, price: v.price, category: null, job, job_level: v.level }));
}

/** Nœud de l'arbre de compétences qui débloque un véhicule (vehicles des nœuds de skilltrees.json). */
export function getVehicleSkill(tree: string, model: string): string | undefined {
	const nodes = wikiData.skillTrees?.trees[tree]?.nodes;
	if (!nodes) return jobVehicles[tree]?.find((v) => v.model === model)?.skill;
	for (const [id, node] of Object.entries(nodes)) if (node.vehicles?.includes(model)) return id;
	return undefined;
}
