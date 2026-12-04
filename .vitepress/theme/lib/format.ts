// Mise en forme des nombres et lecture des données de métiers (wiki-data).
import type { ConfigEntry, Locale } from './types';

export const NUMBER_LOCALES: Record<Locale, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE' };

export function toLocale(lang: string | undefined): Locale {
	const short = (lang ?? '').slice(0, 2);
	return short === 'en' || short === 'es' || short === 'de' ? short : 'fr';
}

export function formatNumber(value: number, locale: Locale, digits = 2): string {
	return value.toLocaleString(NUMBER_LOCALES[locale], { maximumFractionDigits: digits, useGrouping: true });
}

export function formatMoney(value: number, locale: Locale): string {
	const n = Math.round(value).toLocaleString(NUMBER_LOCALES[locale], { useGrouping: true });
	return locale === 'en' ? `$${n}` : `${n} $`;
}

export function formatMultiplier(value: number, locale: Locale): string {
	return `×${value.toLocaleString(NUMBER_LOCALES[locale], { minimumFractionDigits: 1, maximumFractionDigits: 2 })}`;
}

export function formatDate(iso: string | null | undefined, locale: Locale): string {
	if (!iso) return '—';
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return '—';
	return date.toLocaleString(NUMBER_LOCALES[locale], { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Paris' });
}

export function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

type JobConfig = Record<string, ConfigEntry>;

/** Valeur d'un champ cherché dans toutes les sections de la config (premier trouvé). */
export function findField(config: JobConfig, field: string): unknown {
	for (const section of Object.values(config)) {
		if (isRecord(section.value) && field in section.value) return section.value[field];
	}
	return undefined;
}

/** Valeur pointée par un chemin « section.clé.sous-clé » (indices de tableau acceptés). */
export function getPath(config: JobConfig | undefined, path: string): unknown {
	if (!config) return undefined;
	const [section, ...rest] = path.split('.');
	let value: unknown = config[section]?.value;
	for (const part of rest) {
		if (value === null || typeof value !== 'object') return undefined;
		value = (value as Record<string, unknown>)[part];
	}
	return value;
}

/** Multiplicateurs de paie par modèle de véhicule et multiplicateur par défaut. */
export function getVehicleMultipliers(config: JobConfig): { multipliers: Record<string, number>; fallback: number } {
	const raw = findField(config, 'vehicleMultipliers') ?? findField(config, 'vehicleBonusMultipliers');
	const multipliers: Record<string, number> = {};
	if (isRecord(raw)) {
		for (const [model, value] of Object.entries(raw)) if (typeof value === 'number') multipliers[model] = value;
	}
	const fallback = findField(config, 'defaultVehicleMultiplier');
	return { multipliers, fallback: typeof fallback === 'number' ? fallback : 1 };
}

/** Bonus de paie par niveau (0.03 = +3 %/niveau). */
export function getLevelBonus(config: JobConfig): number | undefined {
	const value = findField(config, 'levelBonusPerLevel');
	return typeof value === 'number' ? value : undefined;
}

/** Remplace {n}, {level}… dans un texte du HUD ; garde la forme singulier/pluriel « a | b ». */
export function fillTemplate(template: string, params: Record<string, string | number>, count?: number): string {
	let text = template;
	if (text.includes(' | ')) {
		const [one, many] = text.split(' | ');
		text = count === 1 ? one : many;
	}
	return text.replace(/\{(\w+)\}/g, (m, key) => (key in params ? String(params[key]) : m));
}
