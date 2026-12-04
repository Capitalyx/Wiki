<script setup lang="ts">
// Valeur de la configuration d'un métier (wiki-data) affichée dans le texte, pour que les chiffres
// cités suivent la config du serveur. Ex. : <JobValue job="ems" path="pricing.baseFare" format="money" />
import { computed } from 'vue';
import { getJobFile, useLocale, useWikiData } from '../composables/useWiki';
import { formatMoney, formatMultiplier, formatNumber, getPath } from '../lib/format';

const props = withDefaults(
	defineProps<{
		job: string;
		/** section.clé.sous-clé (indices de tableau acceptés : 'pricing.routes.0.fixedBonus') */
		path: string;
		/**
		 * number ; money ($) ; mult (×1,25) ; pct (0.15 → 15) ; sec (ms → s) ; percentOf1 (1.25 → 25) ;
		 * reduction (0.9 → 10) ; minutes (s → min) ; hours (s → h)
		 */
		format?: 'number' | 'money' | 'mult' | 'pct' | 'sec' | 'percentOf1' | 'reduction' | 'minutes' | 'hours';
		/** Facteur appliqué avant mise en forme */
		scale?: number | string;
	}>(),
	{ format: 'number', scale: 1 },
);

const locale = useLocale();
const wiki = useWikiData();

// job="skilltrees" : chemin <arbre>.<champ> dans skilltrees.json (ex. "police.resetCostPerPoint")
const config = computed(() =>
	props.job === 'skilltrees'
		? Object.fromEntries(Object.entries(wiki.skillTrees?.trees ?? {}).map(([id, tree]) => [id, { value: tree }]))
		: getJobFile(props.job)?.config,
);

const text = computed(() => {
	const value = getPath(config.value, props.path);
	if (typeof value !== 'number') {
		if (import.meta.env.SSR) console.warn(`[JobValue] "${props.path}" introuvable ou non numérique dans wiki-data/${props.job}.json`);
		return '—';
	}
	const n = value * Number(props.scale);
	const l = locale.value;
	switch (props.format) {
		case 'money':
			return formatMoney(n, l);
		case 'mult':
			return formatMultiplier(n, l);
		case 'pct':
			return formatNumber(n * 100, l, 1);
		case 'sec':
			return formatNumber(n / 1000, l, 1);
		case 'percentOf1':
			return formatNumber((n - 1) * 100, l, 1);
		case 'reduction':
			return formatNumber((1 - n) * 100, l, 1);
		case 'minutes':
			return formatNumber(n / 60, l, 1);
		case 'hours':
			return formatNumber(n / 3600, l, 1);
		default:
			return formatNumber(n, l);
	}
});
</script>

<template>
	<span class="cpx-job-value">{{ text }}</span>
</template>
