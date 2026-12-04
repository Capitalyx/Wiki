<script setup lang="ts">
// Layout du thème par défaut de VitePress, habillé Capitalyx : bandeau d'annonce (frontmatter `banner`)
// sur l'accueil, lightbox des images.
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { computed } from 'vue';
import Lightbox from './components/Lightbox.vue';

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
const banner = computed(() => (frontmatter.value.banner?.content as string | undefined) ?? '');

</script>

<template>
	<Layout>
		<template #home-hero-before>
			<!-- Contenu du frontmatter des pages d'accueil (rédigé par l'équipe, pas par les joueurs) -->
			<div v-if="banner" class="cpx-banner" v-html="banner" />
		</template>
	</Layout>
	<Lightbox />
</template>
