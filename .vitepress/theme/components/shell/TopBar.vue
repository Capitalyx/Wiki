<script setup lang="ts">
// Barre du haut de la zone de contenu : fil d'Ariane (rubrique › page) et champ de recherche (Ctrl K).
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { ChevronRight, Search } from 'lucide-vue-next';
import { useShell } from '../../composables/useShell';
import { useT } from '../../composables/useWiki';

defineEmits<{ search: [] }>();

const { frontmatter, page } = useData();
const { section, items } = useShell();

const t = useT({
	fr: { search: 'Rechercher dans le wiki', crumbs: "Fil d'Ariane" },
	en: { search: 'Search the wiki', crumbs: 'Breadcrumb' },
	es: { search: 'Buscar en la wiki', crumbs: 'Ruta de navegación' },
	de: { search: 'Wiki durchsuchen', crumbs: 'Brotkrümelnavigation' },
});

const home = computed(() => items.value.find((i) => i.key === 'home'));
const title = computed(() => (frontmatter.value.title as string | undefined) ?? page.value.title);
/** Rubrique affichée seulement si elle n'est pas la page elle-même (ex. /jobs/ ou /faq/) */
const showSection = computed(() => section.value && section.value.key !== 'home' && section.value.text !== title.value);
const isHome = computed(() => frontmatter.value.layout === 'home');
</script>

<template>
	<header class="cpx-topbar">
		<ol class="cpx-crumbs" :aria-label="t.crumbs">
			<li>
				<a :href="withBase(home?.link ?? '/')">Wiki</a>
			</li>
			<template v-if="!isHome">
				<li v-if="showSection" class="sep" aria-hidden="true"><ChevronRight :size="14" /></li>
				<li v-if="showSection">
					<a :href="withBase(section!.link)">{{ section!.text }}</a>
				</li>
				<li class="sep" aria-hidden="true"><ChevronRight :size="14" /></li>
				<li class="current" aria-current="page">{{ title }}</li>
			</template>
		</ol>
		<button type="button" class="cpx-search-pill" @click="$emit('search')">
			<Search :size="16" aria-hidden="true" />
			<span class="text">{{ t.search }}</span>
			<kbd>Ctrl K</kbd>
		</button>
	</header>
</template>
