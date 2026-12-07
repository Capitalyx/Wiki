<script setup lang="ts">
// En-tête d'une page : titre, puis pour un métier une ligne de repères (niveaux, paie au niveau 100,
// véhicules) lus dans les données du jeu. Pas de boîte ni de couverture (la capture du métier est déjà
// la première image du texte) : un en-tête d'article.
import { computed } from 'vue';
import { useData } from 'vitepress';
import { getJobFile, getJobVehicles, useLocale, useT } from '../../composables/useWiki';
import { JOB_VISUALS, pageSection } from '../../lib/jobs';
import JobIcon from '../JobIcon.vue';
import { formatMultiplier, getLevelBonus } from '../../lib/format';

const { frontmatter, page } = useData();
const locale = useLocale();

const t = useT({
	fr: { levels: 'Niveaux 1 à 100', atMax: (v: string) => `paie ${v} au niveau 100`, vehicles: (n: number) => `${n} véhicule${n > 1 ? 's' : ''} de métier` },
	en: { levels: 'Levels 1 to 100', atMax: (v: string) => `${v} pay at level 100`, vehicles: (n: number) => `${n} job vehicle${n > 1 ? 's' : ''}` },
	es: { levels: 'Niveles 1 a 100', atMax: (v: string) => `paga ${v} al nivel 100`, vehicles: (n: number) => `${n} vehículo${n > 1 ? 's' : ''} de trabajo` },
	de: { levels: 'Level 1 bis 100', atMax: (v: string) => `${v} Lohn auf Level 100`, vehicles: (n: number) => `${n} Berufsfahrzeug${n > 1 ? 'e' : ''}` },
});

/** Page du wiki → identifiant du métier dans les données du jeu (wiki-data, concessionnaire). */
const DATA_JOB: Record<string, string> = {
	busdriver: 'bus',
	cab: 'taxi',
	carrier: 'carrier',
	ems: 'ems',
	helicopterdriver: 'helicopter',
	mechanic: 'mechanic',
	miner: 'miner',
	police: 'police',
	trainconductor: 'trainconductor',
	trucker: 'trucker',
	wastemanager: 'wastemanager',
};

const info = computed(() => pageSection(page.value.relativePath));
// Icône dessinée du métier (pages /jobs/<métier>/ seulement)
const jobIcon = computed(() => (info.value.job ? JOB_VISUALS[info.value.job]?.icon : undefined));
const title = computed(() => (frontmatter.value.title as string | undefined) ?? page.value.title);

/** Repères d'un métier, en une ligne de texte (rien si les données manquent). */
const facts = computed(() => {
	const id = info.value.job ? DATA_JOB[info.value.job] : undefined;
	if (!id) return [];
	const out = [t.value.levels];
	const bonus = getLevelBonus(getJobFile(id)?.config ?? {});
	if (bonus) out.push(t.value.atMax(formatMultiplier(1 + 99 * bonus, locale.value)));
	const count = getJobVehicles(id).length;
	if (count > 0) out.push(t.value.vehicles(count));
	return out;
});
</script>

<template>
	<header class="cpx-article-head">
		<JobIcon v-if="jobIcon" :name="jobIcon" class="cpx-article-icon" />
		<div class="cpx-article-head-text">
			<h1 class="cpx-article-title">{{ title }}</h1>
			<p v-if="facts.length" class="cpx-article-facts">
				<template v-for="(fact, i) in facts" :key="fact">
					<span v-if="i > 0" class="sep" aria-hidden="true">·</span>
					<span>{{ fact }}</span>
				</template>
			</p>
		</div>
	</header>
</template>
