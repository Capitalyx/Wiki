<script setup lang="ts">
// Accueil : titre de une (frontmatter `cpxHero` : name, text, tagline, actions) avec le logo, annonce
// (frontmatter `banner`) sur une ligne, puis les métiers en photos (captures en jeu).
import { computed, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { ArrowRight } from 'lucide-vue-next';
import { useSeason } from '@capitalyx/design-system';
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
			<div class="cpx-home-hero-text">
				<p v-if="hero.text" class="cpx-home-kicker">{{ hero.text }}</p>
				<h1 class="cpx-home-title">{{ hero.name }}</h1>
				<p v-if="hero.tagline" class="cpx-home-tagline">{{ hero.tagline }}</p>
				<div v-if="hero.actions?.length" class="cpx-home-actions">
					<a
						v-for="action in hero.actions"
						:key="action.link"
						:class="action.theme === 'alt' ? 'cpx-text-link' : 'cpx-btn is-brand'"
						:href="withBase(action.link)"
					>
						{{ action.text }}
						<ArrowRight :size="17" aria-hidden="true" />
					</a>
				</div>
			</div>
			<img class="cpx-home-logo" :src="withBase(christmas ? '/logo-noel.png' : '/logo.png')" alt="" width="220" height="220" />
		</div>

		<p v-if="banner" class="cpx-banner" v-html="banner" />

		<div v-if="jobs.length" class="cpx-home-jobs-block">
			<div class="cpx-home-row-head">
				<h2 class="cpx-home-h2">{{ t.jobs }}</h2>
				<a v-if="jobsSection" class="cpx-text-link" :href="withBase(jobsSection.link)">{{ t.all }} <ArrowRight :size="15" aria-hidden="true" /></a>
			</div>
			<div class="cpx-home-jobs">
				<a v-for="job in jobs" :key="job.link" class="cpx-home-job" :href="withBase(job.link)">
					<span v-if="job.banner" class="cpx-home-job-media" :style="{ backgroundImage: `url(${job.banner})` }" aria-hidden="true" />
					<span v-else class="cpx-home-job-media is-empty" aria-hidden="true"><JobIcon :name="job.icon" /></span>
					<span class="cpx-home-job-title"><JobIcon :name="job.icon" class="cpx-home-job-icon" />{{ job.text }}</span>
				</a>
			</div>
		</div>
	</section>
</template>
