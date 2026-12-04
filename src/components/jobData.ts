// Utilitaires partagés par les composants qui lisent les données de métiers (wiki-data).

export type Locale = 'fr' | 'en' | 'es' | 'de';

type JobConfig = Record<string, { value: unknown; source?: string }>;

export function toLocale(current: string | undefined): Locale {
	return current === 'en' || current === 'es' || current === 'de' ? current : 'fr';
}

const NUMBER_LOCALES: Record<Locale, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE' };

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

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valeur d'un champ cherché dans toutes les sections de la config (premier trouvé). */
export function findField(config: JobConfig, field: string): unknown {
	for (const section of Object.values(config)) {
		if (isRecord(section.value) && field in section.value) {
			return section.value[field];
		}
	}
	return undefined;
}

/** Multiplicateurs de paie par modèle de véhicule et multiplicateur par défaut. */
export function getVehicleMultipliers(config: JobConfig): { multipliers: Record<string, number>; fallback: number } {
	const raw = findField(config, 'vehicleMultipliers') ?? findField(config, 'vehicleBonusMultipliers');
	const multipliers: Record<string, number> = {};
	if (isRecord(raw)) {
		for (const [model, value] of Object.entries(raw)) {
			if (typeof value === 'number') multipliers[model] = value;
		}
	}
	const fallback = findField(config, 'defaultVehicleMultiplier');
	return { multipliers, fallback: typeof fallback === 'number' ? fallback : 1 };
}

/** Bonus de paie par niveau (0.03 = +3 %/niveau). */
export function getLevelBonus(config: JobConfig): number | undefined {
	const value = findField(config, 'levelBonusPerLevel');
	return typeof value === 'number' ? value : undefined;
}
