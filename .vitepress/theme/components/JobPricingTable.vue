<script setup lang="ts">
// Rendu générique de la configuration d'un métier (wiki-data) : un tableau par section,
// sous-tableaux pour les listes d'objets. Toute nouvelle valeur du serveur s'affiche sans toucher au Markdown.
import { computed } from 'vue';
import { CpxBadge } from '@capitalyx/design-system';
import { getJobFile, useLocale, useT, useWikiData } from '../composables/useWiki';
import { formatDate, NUMBER_LOCALES } from '../lib/format';
import { PARAM_LABELS, VALUE_LABELS } from '../lib/labels';
import { jobVehicles } from '../data/jobVehicles';
import DataMissing from './DataMissing.vue';

const props = withDefaults(
	defineProps<{
		job: string;
		labels?: Record<string, string>;
		/** Sections de la config à afficher (toutes par défaut), ex. ['pricing'] */
		sections?: string[];
		/** Paramètres à ne pas afficher */
		hide?: string[];
	}>(),
	{ labels: () => ({}), sections: undefined, hide: () => [] },
);

const locale = useLocale();
const t = useT({
	fr: { updated: 'Dernière mise à jour des données', param: 'Paramètre', value: 'Valeur', db: 'Valeur du serveur', code: 'Valeur par défaut du jeu', yes: 'Oui', no: 'Non' },
	en: { updated: 'Data last updated', param: 'Parameter', value: 'Value', db: 'Server value', code: 'Game default', yes: 'Yes', no: 'No' },
	es: { updated: 'Última actualización de datos', param: 'Parámetro', value: 'Valor', db: 'Valor del servidor', code: 'Valor por defecto del juego', yes: 'Sí', no: 'No' },
	de: { updated: 'Daten zuletzt aktualisiert', param: 'Parameter', value: 'Wert', db: 'Serverwert', code: 'Standardwert des Spiels', yes: 'Ja', no: 'Nein' },
});

const file = computed(() => getJobFile(props.job));
const wiki = useWikiData();

// Noms des véhicules affichés en jeu (catalogue du concessionnaire) pour les clés de modèles
const vehicleLabels = computed<Record<string, string>>(() => {
	const list = wiki.vehicles?.vehicles ?? Object.values(jobVehicles).flat();
	return Object.fromEntries(list.map((v) => [v.model, v.label]));
});

function humanize(key: string): string {
	if (props.labels[key]) return props.labels[key];
	if (PARAM_LABELS[key]) return PARAM_LABELS[key][locale.value];
	if (vehicleLabels.value[key]) return vehicleLabels.value[key];
	return key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
}

function isMinMax(value: unknown): value is { min: unknown; max: unknown } {
	return typeof value === 'object' && value !== null && !Array.isArray(value) && Object.keys(value).length === 2 && 'min' in value && 'max' in value;
}

function isArrayOfObjects(value: unknown): value is Record<string, unknown>[] {
	return Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'object' && item !== null && !Array.isArray(item));
}

function pretty(value: unknown): string {
	if (value === null || value === undefined) return '—';
	if (typeof value === 'number') return value.toLocaleString(NUMBER_LOCALES[locale.value]);
	if (typeof value === 'boolean') return value ? t.value.yes : t.value.no;
	if (typeof value === 'string') return VALUE_LABELS[value]?.[locale.value] ?? value;
	if (isMinMax(value)) return `${pretty(value.min)} – ${pretty(value.max)}`;
	if (Array.isArray(value)) return value.map((item) => pretty(item)).join(', ');
	if (typeof value === 'object') {
		return Object.entries(value as Record<string, unknown>)
			.map(([k, v]) => `${humanize(k)} : ${pretty(v)}`)
			.join(' · ');
	}
	return String(value);
}

type Cell = { kind: 'text'; text: string } | { kind: 'table'; columns: string[]; rows: Record<string, unknown>[] };

function buildCell(value: unknown): Cell {
	if (isArrayOfObjects(value)) {
		return { kind: 'table', columns: Array.from(new Set(value.flatMap((row) => Object.keys(row)))), rows: value };
	}
	return { kind: 'text', text: pretty(value) };
}

const sections = computed(() => {
	const config = file.value?.config;
	if (!config) return [];
	const hidden = new Set(props.hide);
	return Object.entries(config)
		.filter(([key]) => !props.sections || props.sections.includes(key))
		.map(([key, section]) => {
			const value = section.value;
			const entries: [string, unknown][] = isArrayOfObjects(value)
				? [[key, value]]
				: typeof value === 'object' && value !== null
					? Object.entries(value as Record<string, unknown>)
					: [[key, value]];
			return {
				key,
				source: section.source,
				rows: entries
					.filter(([k]) => !hidden.has(k))
					.sort(([a], [b]) => a.localeCompare(b))
					.map(([k, v]) => ({ key: k, cell: buildCell(v) })),
			};
		});
});
</script>

<template>
	<DataMissing v-if="!file" />
	<div v-else class="cpx-data">
		<p class="cpx-data-updated">
			{{ t.updated }} : <strong>{{ formatDate(file.generatedAt, locale) }}</strong>
		</p>
		<section v-for="section in sections" :key="section.key" class="cpx-data-section">
			<div class="cpx-data-heading">
				<h3 :id="`data-${job}-${section.key}`">{{ humanize(section.key) }}</h3>
				<CpxBadge v-if="section.source" :variant="section.source === 'db' ? 'success' : 'secondary'">
					{{ section.source === 'db' ? t.db : t.code }}
				</CpxBadge>
			</div>
			<table class="cpx-table">
				<thead>
					<tr>
						<th>{{ t.param }}</th>
						<th>{{ t.value }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="row in section.rows" :key="row.key">
						<td>{{ humanize(row.key) }}</td>
						<td>
							<template v-if="row.cell.kind === 'text'">{{ row.cell.text }}</template>
							<table v-else class="cpx-table cpx-table-nested">
								<thead>
									<tr>
										<th v-for="c in row.cell.columns" :key="c">{{ humanize(c) }}</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="(r, i) in row.cell.rows" :key="i">
										<td v-for="c in row.cell.columns" :key="c">{{ pretty(r[c]) }}</td>
									</tr>
								</tbody>
							</table>
						</td>
					</tr>
				</tbody>
			</table>
		</section>
	</div>
</template>
