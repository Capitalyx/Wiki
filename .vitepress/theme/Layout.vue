<script setup lang="ts">
// Layout du thème par défaut de VitePress, habillé « HUD » Capitalyx : fond texturé, en-tête de page
// (PageHeader), accueil sur mesure (HomeHero), mode Noël du design system en décembre (neige, guirlande
// sous la barre du haut, logo de Noël avec bonnet), lightbox des images. La déco est dans des <ClientOnly> : le
// wiki est pré-généré, c'est le navigateur qui décide du mois.
import DefaultTheme from 'vitepress/theme';
import { onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { CpxChristmasGarland, CpxSeasonEffects, useSeason } from '@capitalyx/design-system';
import HomeHero from './components/HomeHero.vue';
import Lightbox from './components/Lightbox.vue';
import PageHeader from './components/PageHeader.vue';

const { Layout } = DefaultTheme;

// Logo de Noël en décembre : décidé après le montage (le HTML pré-généré garde le logo normal)
const { season } = useSeason();
const christmas = ref(false);
onMounted(() => {
	christmas.value = season.value === 'christmas';
});
</script>

<template>
	<!-- Fond (grille, grain, halo de Noël en décembre) puis neige, sous tout le contenu -->
	<div class="cpx-backdrop" aria-hidden="true" />
	<ClientOnly>
		<CpxSeasonEffects :z-index="-1" />
		<div class="cpx-xmas-garland" aria-hidden="true">
			<CpxChristmasGarland />
		</div>
	</ClientOnly>
	<Layout>
		<template #nav-bar-title-before>
			<img class="logo" :src="withBase(christmas ? '/logo-christmas.png' : '/logo.png')" alt="Capitalyx" width="30" height="30" />
		</template>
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
