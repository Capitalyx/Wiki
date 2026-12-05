<script setup lang="ts">
// En-tête des pages de documentation, façon fenêtre du HUD : rubrique, titre (frontmatter `title`) et,
// pour un métier, son icône et sa capture en jeu (lib/jobs.ts).
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { BookOpen, BriefcaseBusiness, CircleHelp, Keyboard, Scale, ScrollText } from 'lucide-vue-next';
import { CpxSnowCap } from '@capitalyx/design-system';
import JobIcon from './JobIcon.vue';
import { useT } from '../composables/useWiki';
import { JOB_VISUALS, pageSection } from '../lib/jobs';

const { frontmatter, page } = useData();

const t = useT({
	fr: { job: 'Métier', jobs: 'Métiers', guide: 'Guide', reference: 'Référence' },
	en: { job: 'Job', jobs: 'Jobs', guide: 'Guide', reference: 'Reference' },
	es: { job: 'Trabajo', jobs: 'Trabajos', guide: 'Guía', reference: 'Referencia' },
	de: { job: 'Beruf', jobs: 'Berufe', guide: 'Anleitung', reference: 'Referenz' },
});

const info = computed(() => pageSection(page.value.relativePath));
const title = computed(() => (frontmatter.value.title as string | undefined) ?? page.value.title);
const visual = computed(() => (info.value.job ? JOB_VISUALS[info.value.job] : undefined));
const banner = computed(() => (visual.value?.banner ? withBase(visual.value.banner) : undefined));

/** Icône des pages hors métiers, d'après le chemin. */
const icon = computed(() => {
	const path = page.value.relativePath.replace(/^(en|es|de)\//, '');
	if (info.value.section === 'jobs') return BriefcaseBusiness;
	if (info.value.section === 'guide') return BookOpen;
	if (path.startsWith('rules')) return Scale;
	if (path.startsWith('commands')) return Keyboard;
	if (path.startsWith('faq')) return CircleHelp;
	return ScrollText;
});
</script>

<template>
	<header class="cpx-page-header" :class="[`is-${info.section}`, { 'has-banner': banner }]">
		<ClientOnly>
			<CpxSnowCap class="cpx-xmas-snow" :height="12" />
		</ClientOnly>
		<div v-if="banner" class="cpx-page-header-media" :style="{ backgroundImage: `url(${banner})` }" aria-hidden="true" />
		<div class="cpx-page-header-body">
			<span class="cpx-page-header-emblem" aria-hidden="true">
				<JobIcon v-if="visual" :name="visual.icon" />
				<component :is="icon" v-else :stroke-width="1.5" />
			</span>
			<div class="cpx-page-header-text">
				<p class="cpx-eyebrow">{{ t[info.section] }}</p>
				<h1 class="cpx-page-title">{{ title }}</h1>
			</div>
		</div>
	</header>
</template>
