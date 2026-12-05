<script setup lang="ts">
// Layout du thème par défaut de VitePress, habillé « HUD » Capitalyx : fond texturé, en-tête de page
// (PageHeader), accueil sur mesure (HomeHero), mode Noël du design system en décembre (neige, guirlande
// sous la barre du haut, bonnet sur le logo), lightbox des images. La déco est dans des <ClientOnly> : le
// wiki est pré-généré, c'est le navigateur qui décide du mois.
import DefaultTheme from 'vitepress/theme';
import { CpxChristmasGarland, CpxSantaHat, CpxSeasonEffects } from '@capitalyx/design-system';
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
		<div class="cpx-xmas-garland" aria-hidden="true">
			<CpxChristmasGarland />
		</div>
	</ClientOnly>
	<Layout>
		<template #nav-bar-title-before>
			<ClientOnly>
				<CpxSantaHat class="cpx-nav-hat" :size="26" />
			</ClientOnly>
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
