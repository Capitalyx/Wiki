<script setup lang="ts">
// En-tête des pages façon fiche du launcher : bannière (capture en jeu pour un métier), emblème, rubrique,
// titre, description (frontmatter) et, pour un métier, ses chiffres clés lus dans les données du jeu.
// Dessous : bande des pages de la même rubrique (autres métiers en icônes, autres guides en onglets).
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { BookOpen, BriefcaseBusiness, CircleHelp, Keyboard, Scale, ScrollText } from 'lucide-vue-next';
import { CpxSnowCap } from '@capitalyx/design-system';
import JobIcon from '../JobIcon.vue';
import { getJobFile, getJobVehicles, useT } from '../../composables/useWiki';
import { useShell } from '../../composables/useShell';
import { JOB_VISUALS, pageSection } from '../../lib/jobs';
import { formatMultiplier, getLevelBonus } from '../../lib/format';
import { useLocale } from '../../composables/useWiki';

const { frontmatter, page } = useData();
const { siblings, current } = useShell();
const locale = useLocale();

const t = useT({
	fr: { job: 'Métier', jobs: 'Métiers', guide: 'Guide', reference: 'Référence', vehicles: 'véhicules', atMax: 'paie au niv. 100', levels: 'niveaux', pages: 'Pages de la rubrique' },
	en: { job: 'Job', jobs: 'Jobs', guide: 'Guide', reference: 'Reference', vehicles: 'vehicles', atMax: 'pay at lvl 100', levels: 'levels', pages: 'Pages in this section' },
	es: { job: 'Trabajo', jobs: 'Trabajos', guide: 'Guía', reference: 'Referencia', vehicles: 'vehículos', atMax: 'paga al niv. 100', levels: 'niveles', pages: 'Páginas de la sección' },
	de: { job: 'Beruf', jobs: 'Berufe', guide: 'Anleitung', reference: 'Referenz', vehicles: 'Fahrzeuge', atMax: 'Lohn auf Lvl 100', levels: 'Level', pages: 'Seiten dieses Bereichs' },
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
const title = computed(() => (frontmatter.value.title as string | undefined) ?? page.value.title);
const description = computed(() => frontmatter.value.description as string | undefined);
const visual = computed(() => (info.value.job ? JOB_VISUALS[info.value.job] : undefined));
const banner = computed(() => (visual.value?.banner ? withBase(visual.value.banner) : undefined));

const icon = computed(() => {
	const path = page.value.relativePath.replace(/^(en|es|de)\//, '');
	if (info.value.section === 'jobs') return BriefcaseBusiness;
	if (info.value.section === 'guide') return BookOpen;
	if (path.startsWith('rules')) return Scale;
	if (path.startsWith('commands')) return Keyboard;
	if (path.startsWith('faq')) return CircleHelp;
	return ScrollText;
});

/** Chiffres clés d'un métier (rien si les données manquent). */
const stats = computed(() => {
	const id = info.value.job ? DATA_JOB[info.value.job] : undefined;
	if (!id) return [];
	const out: { value: string; label: string }[] = [{ value: '1 → 100', label: t.value.levels }];
	const bonus = getLevelBonus(getJobFile(id)?.config ?? {});
	if (bonus) out.push({ value: formatMultiplier(1 + 99 * bonus, locale.value), label: t.value.atMax });
	const count = getJobVehicles(id).length;
	if (count > 0) out.push({ value: String(count), label: t.value.vehicles });
	return out;
});

/** Autres métiers en icônes (page métier ou grille des métiers), onglets sinon. */
const jobStrip = computed(() => current.value === 'jobs');
function jobIconFor(link: string) {
	const page = link.replace(/\/$/, '').split('/').pop() ?? '';
	return JOB_VISUALS[page]?.icon ?? 'trucker';
}
</script>

<template>
	<header class="cpx-hero-card" :class="[`is-${info.section}`, { 'has-banner': banner }]">
		<ClientOnly>
			<CpxSnowCap class="cpx-xmas-snow" :height="12" />
		</ClientOnly>
		<div v-if="banner" class="cpx-hero-card-media" :style="{ backgroundImage: `url(${banner})` }" aria-hidden="true" />
		<div v-else class="cpx-hero-card-pattern" aria-hidden="true">
			<JobIcon v-if="visual" :name="visual.icon" />
		</div>
		<span class="cpx-corner tl" aria-hidden="true" />
		<span class="cpx-corner br" aria-hidden="true" />

		<div class="cpx-hero-card-body">
			<span class="cpx-hero-card-emblem" aria-hidden="true">
				<JobIcon v-if="visual" :name="visual.icon" />
				<component :is="icon" v-else :stroke-width="1.5" />
			</span>
			<div class="cpx-hero-card-text">
				<p class="cpx-eyebrow">{{ t[info.section] }}</p>
				<h1 class="cpx-hero-card-title">{{ title }}</h1>
				<p v-if="description" class="cpx-hero-card-desc">{{ description }}</p>
			</div>
			<dl v-if="stats.length" class="cpx-hero-card-stats">
				<div v-for="s in stats" :key="s.label" class="cpx-stat-chip">
					<dt>{{ s.label }}</dt>
					<dd>{{ s.value }}</dd>
				</div>
			</dl>
		</div>
	</header>

	<nav v-if="siblings.length > 1" class="cpx-strip" :class="{ 'is-jobs': jobStrip }" :aria-label="t.pages">
		<a
			v-for="s in siblings"
			:key="s.link"
			class="cpx-strip-item"
			:class="{ active: s.active }"
			:href="withBase(s.link)"
			:aria-current="s.active ? 'page' : undefined"
			:title="s.text"
		>
			<span v-if="jobStrip" class="cpx-strip-icon"><JobIcon :name="jobIconFor(s.link)" /></span>
			<span class="cpx-strip-text">{{ s.text }}</span>
		</a>
	</nav>
</template>
