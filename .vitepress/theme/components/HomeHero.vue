<script setup lang="ts">
// Accueil : bandeau (frontmatter `banner`) et en-tête façon écran du jeu (frontmatter `cpxHero` :
// name, text, tagline, actions). Remplace le hero par défaut de VitePress.
import { computed, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { VPButton } from 'vitepress/theme';
import { CpxChristmasOrnaments, CpxSnowCap, useSeason } from '@capitalyx/design-system';

interface HeroAction {
	text: string;
	link: string;
	theme?: 'brand' | 'alt';
}

const { frontmatter } = useData();
const hero = computed(() => frontmatter.value.cpxHero as { name: string; text?: string; tagline?: string; actions?: HeroAction[] } | undefined);
// Contenu du frontmatter des pages d'accueil (rédigé par l'équipe, pas par les joueurs)
const banner = computed(() => (frontmatter.value.banner?.content as string | undefined) ?? '');

// Logo de Noël en décembre : décidé après le montage (le HTML pré-généré garde le logo normal)
const { season } = useSeason();
const christmas = ref(false);
onMounted(() => {
	christmas.value = season.value === 'christmas';
});
</script>

<template>
	<section v-if="hero" class="cpx-hero">
		<div class="cpx-hero-frame">
			<ClientOnly>
				<CpxSnowCap class="cpx-xmas-snow" :height="14" />
				<CpxChristmasOrnaments class="cpx-xmas-ornaments" :count="3" :size="38" />
			</ClientOnly>
			<span class="cpx-corner tl" aria-hidden="true" />
			<span class="cpx-corner tr" aria-hidden="true" />
			<span class="cpx-corner bl" aria-hidden="true" />
			<span class="cpx-corner br" aria-hidden="true" />
			<div class="cpx-hero-grid">
				<div class="cpx-hero-text">
					<p v-if="hero.text" class="cpx-eyebrow">{{ hero.text }}</p>
					<h1 class="cpx-hero-name">{{ hero.name }}</h1>
					<p v-if="hero.tagline" class="cpx-hero-tagline">{{ hero.tagline }}</p>
					<div v-if="hero.actions?.length" class="cpx-hero-actions">
						<VPButton v-for="action in hero.actions" :key="action.link" tag="a" size="big" :theme="action.theme ?? 'brand'" :text="action.text" :href="action.link" />
					</div>
				</div>
				<div class="cpx-hero-emblem" aria-hidden="true">
					<span class="cpx-hero-ring" />
					<img :src="withBase(christmas ? '/logo-christmas.png' : '/logo.png')" alt="" width="256" height="256" />
				</div>
			</div>
			<div v-if="banner" class="cpx-banner" v-html="banner" />
		</div>
	</section>
</template>
