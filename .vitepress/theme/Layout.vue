<script setup lang="ts">
// Layout du thème par défaut de VitePress, habillé « HUD » Capitalyx : fond texturé, en-tête de page
// (PageHeader), accueil sur mesure (HomeHero), sélecteur et particules du mode saison (design system),
// lightbox des images.
import DefaultTheme from 'vitepress/theme';
import { CpxSeasonEffects } from '@capitalyx/design-system';
import HomeHero from './components/HomeHero.vue';
import Lightbox from './components/Lightbox.vue';
import PageHeader from './components/PageHeader.vue';

const { Layout } = DefaultTheme;
</script>

<template>
	<!-- Fond (grille, grain, halo de Noël en décembre) puis neige, sous tout le contenu -->
	<div class="cpx-backdrop" aria-hidden="true" />
	<ClientOnly>
		<CpxSeasonEffects :z-index="-1" />
	</ClientOnly>
	<Layout>
		<template #nav-bar-title-after>
			<span class="cpx-nav-badge">Wiki</span>
		</template>
		<template #home-hero-before>
			<HomeHero />
		</template>
		<template #doc-before>
			<PageHeader />
		</template>
	</Layout>
	<Lightbox />
</template>
