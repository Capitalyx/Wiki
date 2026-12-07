<script setup lang="ts">
// Accueil façon écran d'accueil du launcher : grande tuile de bienvenue (frontmatter `cpxHero` : name,
// text, tagline, actions), annonce (frontmatter `banner`), puis rangée des métiers en tuiles avec capture.
import { computed, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { ArrowRight } from 'lucide-vue-next';
import { CpxChristmasOrnaments, CpxSnowCap, useSeason } from '@capitalyx/design-system';
import JobIcon from './JobIcon.vue';
import { useShell } from '../composables/useShell';
import { useT } from '../composables/useWiki';
import { JOB_VISUALS } from '../lib/jobs';

interface HeroAction {
	text: string;
	link: string;
	theme?: 'brand' | 'alt';
}

const { frontmatter } = useData();
const { items } = useShell();
const hero = computed(() => frontmatter.value.cpxHero as { name: string; text?: string; tagline?: string; actions?: HeroAction[] } | undefined);
// Contenu du frontmatter des pages d'accueil (rédigé par l'équipe, pas par les joueurs)
const banner = computed(() => (frontmatter.value.banner?.content as string | undefined) ?? '');

const t = useT({
	fr: { jobs: 'Les métiers', all: 'Tout voir' },
	en: { jobs: 'Jobs', all: 'See all' },
	es: { jobs: 'Trabajos', all: 'Ver todo' },
	de: { jobs: 'Berufe', all: 'Alle ansehen' },
});

const jobsSection = computed(() => items.value.find((i) => i.key === 'jobs'));
const jobs = computed(() =>
	(jobsSection.value?.children ?? []).map((c) => {
		const page = c.link.replace(/\/$/, '').split('/').pop() ?? '';
		const visual = JOB_VISUALS[page];
		return { ...c, icon: visual?.icon ?? 'trucker', banner: visual?.banner ? withBase(visual.banner) : undefined };
	}),
);

// Logo de Noël en décembre : décidé après le montage (le HTML pré-généré garde le logo normal)
const { season } = useSeason();
const christmas = ref(false);
onMounted(() => {
	christmas.value = season.value === 'christmas';
});
</script>

<template>
	<section v-if="hero" class="cpx-home">
		<div class="cpx-home-hero">
			<ClientOnly>
				<CpxSnowCap class="cpx-xmas-snow" :height="14" />
				<CpxChristmasOrnaments class="cpx-xmas-ornaments" :count="3" :size="38" />
			</ClientOnly>
			<span class="cpx-corner tl" aria-hidden="true" />
			<span class="cpx-corner br" aria-hidden="true" />
			<div class="cpx-home-hero-text">
				<p v-if="hero.text" class="cpx-eyebrow">{{ hero.text }}</p>
				<h1 class="cpx-home-title">{{ hero.name }}</h1>
				<p v-if="hero.tagline" class="cpx-home-tagline">{{ hero.tagline }}</p>
				<div v-if="hero.actions?.length" class="cpx-home-actions">
					<a v-for="action in hero.actions" :key="action.link" class="cpx-btn" :class="action.theme === 'alt' ? 'is-alt' : 'is-brand'" :href="withBase(action.link)">
						{{ action.text }}
						<ArrowRight v-if="action.theme !== 'alt'" :size="18" aria-hidden="true" />
					</a>
				</div>
			</div>
			<div class="cpx-home-emblem" aria-hidden="true">
				<span class="cpx-home-ring" />
				<img :src="withBase(christmas ? '/logo-noel.png' : '/logo.png')" alt="" width="240" height="240" />
			</div>
		</div>

		<div v-if="banner" class="cpx-banner" v-html="banner" />

		<div v-if="jobs.length" class="cpx-home-row">
			<div class="cpx-home-row-head">
				<h2 class="cpx-panel-title">{{ t.jobs }}</h2>
				<a v-if="jobsSection" class="cpx-home-row-more" :href="withBase(jobsSection.link)">{{ t.all }} <ArrowRight :size="14" aria-hidden="true" /></a>
			</div>
			<div class="cpx-home-jobs">
				<a v-for="job in jobs" :key="job.link" class="cpx-home-job" :href="withBase(job.link)">
					<span v-if="job.banner" class="cpx-home-job-media" :style="{ backgroundImage: `url(${job.banner})` }" aria-hidden="true" />
					<span class="cpx-home-job-icon"><JobIcon :name="job.icon" /></span>
					<span class="cpx-home-job-title">{{ job.text }}</span>
				</a>
			</div>
		</div>
	</section>
</template>
