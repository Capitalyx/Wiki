<script setup lang="ts">
// Habillage « launcher » du wiki (remplace la mise en page documentation de VitePress) : rail d'icônes à
// gauche (barre d'onglets en bas sur mobile), barre du haut (fil d'Ariane, recherche). Les pages sont des
// articles : en-tête (PageHero), colonne de lecture, sommaire dans la marge droite sur grand écran.
// Mode Noël du design system en décembre (neige, guirlande, logo à bonnet) dans des <ClientOnly> : le wiki
// est pré-généré, c'est le navigateur qui décide du mois.
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData, useRoute, withBase } from 'vitepress';
import { ArrowLeft, ArrowRight } from 'lucide-vue-next';
import { CpxChristmasGarland, CpxSeasonEffects } from '@capitalyx/design-system';
import AppRail from './components/shell/AppRail.vue';
import TopBar from './components/shell/TopBar.vue';
import PageHero from './components/shell/PageHero.vue';
import OnThisPage from './components/shell/OnThisPage.vue';
import HomeHero from './components/HomeHero.vue';
import Lightbox from './components/Lightbox.vue';
import { loadSearchBox } from './components/shell/searchBox.js';
import { useShell } from './composables/useShell';
import { useT } from './composables/useWiki';

// Recherche locale de VitePress (index généré au build), chargée à la première ouverture
const SearchBox = defineAsyncComponent(loadSearchBox);

const { frontmatter, page } = useData();
const route = useRoute();
const { siblings } = useShell();

const isHome = computed(() => frontmatter.value.layout === 'home');
const notFound = computed(() => page.value.isNotFound);

const t = useT({
	fr: { prev: 'Précédent', next: 'Suivant', lost: 'Page introuvable', lostText: "Cette page n'existe pas (ou plus).", back: "Retour à l'accueil", foot: 'Wiki officiel du serveur Capitalyx (GTA V, FiveM). Les tarifs suivent la configuration du serveur.' },
	en: { prev: 'Previous', next: 'Next', lost: 'Page not found', lostText: 'This page does not exist (anymore).', back: 'Back to home', foot: 'Official wiki of the Capitalyx server (GTA V, FiveM). Rates follow the server configuration.' },
	es: { prev: 'Anterior', next: 'Siguiente', lost: 'Página no encontrada', lostText: 'Esta página no existe (o ya no existe).', back: 'Volver al inicio', foot: 'Wiki oficial del servidor Capitalyx (GTA V, FiveM). Las tarifas siguen la configuración del servidor.' },
	de: { prev: 'Zurück', next: 'Weiter', lost: 'Seite nicht gefunden', lostText: 'Diese Seite existiert nicht (mehr).', back: 'Zur Startseite', foot: 'Offizielles Wiki des Capitalyx-Servers (GTA V, FiveM). Die Tarife folgen der Serverkonfiguration.' },
});

/** Pages précédente / suivante dans la rubrique (métiers, guides). */
const pager = computed(() => {
	const list = siblings.value;
	const i = list.findIndex((s) => s.active);
	if (i < 0) return { prev: undefined, next: undefined };
	return { prev: list[i - 1], next: list[i + 1] };
});

// Recherche : bouton du rail / de la barre, Ctrl K, ou « / » hors champ de saisie
const searchOpen = ref(false);
function onKey(event: KeyboardEvent) {
	const target = event.target as HTMLElement | null;
	const typing = !!target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
	if ((event.key === 'k' || event.key === 'K') && (event.ctrlKey || event.metaKey)) {
		event.preventDefault();
		searchOpen.value = true;
	} else if (event.key === '/' && !typing) {
		event.preventDefault();
		searchOpen.value = true;
	}
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
watch(
	() => route.path,
	() => (searchOpen.value = false),
);
</script>

<template>
	<!-- Fond (grille, grain, halo de Noël en décembre) puis neige, sous tout le contenu -->
	<div class="cpx-backdrop" aria-hidden="true" />
	<ClientOnly>
		<CpxSeasonEffects :z-index="-1" />
	</ClientOnly>

	<div class="cpx-shell">
		<AppRail @search="searchOpen = true" />

		<div class="cpx-main">
			<div class="cpx-topbar-wrap">
				<TopBar @search="searchOpen = true" />
				<ClientOnly>
					<div class="cpx-xmas-garland" aria-hidden="true">
						<CpxChristmasGarland />
					</div>
				</ClientOnly>
			</div>

			<main id="main" class="cpx-page" :class="{ 'is-home': isHome }">
				<template v-if="notFound">
					<section class="cpx-notfound">
						<p class="cpx-eyebrow">404</p>
						<h1>{{ t.lost }}</h1>
						<p>{{ t.lostText }}</p>
						<a class="cpx-btn is-brand" :href="withBase('/')">{{ t.back }}</a>
					</section>
				</template>
				<template v-else-if="isHome">
					<HomeHero />
					<Content class="vp-doc cpx-doc" />
				</template>
				<div v-else class="cpx-article">
					<article class="cpx-article-main">
					<PageHero />
					<Content class="vp-doc cpx-doc" />
					<nav v-if="pager.prev || pager.next" class="cpx-pager">
						<a v-if="pager.prev" class="cpx-pager-link prev" :href="withBase(pager.prev.link)">
							<span class="dir"><ArrowLeft :size="14" aria-hidden="true" /> {{ t.prev }}</span>
							<span class="title">{{ pager.prev.text }}</span>
						</a>
						<span v-else />
						<a v-if="pager.next" class="cpx-pager-link next" :href="withBase(pager.next.link)">
							<span class="dir">{{ t.next }} <ArrowRight :size="14" aria-hidden="true" /></span>
							<span class="title">{{ pager.next.text }}</span>
						</a>
					</nav>
					</article>
					<aside class="cpx-article-aside">
						<OnThisPage />
					</aside>
				</div>
			</main>

			<footer class="cpx-footer">
				<p>{{ t.foot }}</p>
				<p>
					Capitalyx · <a href="https://discord.gg/NdWQ3XfFEn" target="_blank" rel="noopener">Discord</a> ·
					<a href="https://capitalyx.fr" target="_blank" rel="noopener">capitalyx.fr</a>
				</p>
			</footer>
		</div>
	</div>

	<SearchBox v-if="searchOpen" @close="searchOpen = false" />
	<Lightbox />
</template>
