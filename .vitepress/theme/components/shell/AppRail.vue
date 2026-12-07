<script setup lang="ts">
// Rail du launcher : logo, rubriques en icônes (libellé dessous), recherche, langue et Discord en bas.
// Sous 900 px, le rail devient une barre d'onglets en bas de l'écran (mêmes entrées, sans le logo).
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { BookOpen, BriefcaseBusiness, CircleHelp, House, Keyboard, Languages, Scale, Search } from 'lucide-vue-next';
import { useSeason } from '@capitalyx/design-system';
import { LANGS, type RailKey, useShell } from '../../composables/useShell';
import { useT } from '../../composables/useWiki';

defineEmits<{ search: [] }>();

const { items, isActive, lang, localeLink } = useShell();

const ICONS: Record<RailKey, unknown> = {
	home: House,
	guides: BookOpen,
	jobs: BriefcaseBusiness,
	commands: Keyboard,
	rules: Scale,
	faq: CircleHelp,
};

const t = useT({
	fr: { search: 'Rechercher', language: 'Langue', main: 'Navigation principale' },
	en: { search: 'Search', language: 'Language', main: 'Main navigation' },
	es: { search: 'Buscar', language: 'Idioma', main: 'Navegación principal' },
	de: { search: 'Suchen', language: 'Sprache', main: 'Hauptnavigation' },
});

// Logo de Noël en décembre : décidé après le montage (le HTML pré-généré garde le logo normal)
const { season } = useSeason();
const christmas = ref(false);
const logo = computed(() => withBase(christmas.value ? '/logo-noel.png' : '/logo.png'));

// Menu des langues
const langOpen = ref(false);
const langRoot = ref<HTMLElement | null>(null);
function onDocClick(event: MouseEvent) {
	if (langOpen.value && langRoot.value && !langRoot.value.contains(event.target as Node)) langOpen.value = false;
}
function onKey(event: KeyboardEvent) {
	if (event.key === 'Escape') langOpen.value = false;
}
onMounted(() => {
	christmas.value = season.value === 'christmas';
	document.addEventListener('click', onDocClick);
	document.addEventListener('keydown', onKey);
});
onBeforeUnmount(() => {
	document.removeEventListener('click', onDocClick);
	document.removeEventListener('keydown', onKey);
});
</script>

<template>
	<nav class="cpx-rail" :aria-label="t.main">
		<a class="cpx-rail-logo" :href="withBase(items[0]?.link ?? '/')" aria-label="Capitalyx Wiki">
			<img :src="logo" alt="" width="44" height="44" />
		</a>

		<ul class="cpx-rail-items">
			<li v-for="item in items" :key="item.key">
				<a class="cpx-rail-item" :class="{ active: isActive(item) }" :href="withBase(item.link)" :aria-current="isActive(item) ? 'page' : undefined">
					<component :is="ICONS[item.key]" class="cpx-rail-icon" :stroke-width="1.75" aria-hidden="true" />
					<span class="cpx-rail-label">{{ item.text }}</span>
				</a>
			</li>
		</ul>

		<div class="cpx-rail-bottom">
			<button type="button" class="cpx-rail-item cpx-rail-tool" :title="t.search" @click="$emit('search')">
				<Search class="cpx-rail-icon" :stroke-width="1.75" aria-hidden="true" />
				<span class="cpx-rail-label">{{ t.search }}</span>
			</button>
			<div ref="langRoot" class="cpx-rail-lang">
				<button type="button" class="cpx-rail-item cpx-rail-tool" :aria-expanded="langOpen" aria-haspopup="true" :title="t.language" @click="langOpen = !langOpen">
					<Languages class="cpx-rail-icon" :stroke-width="1.75" aria-hidden="true" />
					<span class="cpx-rail-label">{{ lang.code }}</span>
				</button>
				<div v-if="langOpen" class="cpx-rail-popover" role="menu">
					<a
						v-for="l in LANGS"
						:key="l.key"
						role="menuitem"
						:href="withBase(localeLink(l.prefix))"
						:class="{ active: l.key === lang.key }"
						:lang="l.code.toLowerCase()"
						@click="langOpen = false"
					>
						<span class="code">{{ l.code }}</span>{{ l.label }}
					</a>
				</div>
			</div>
			<a class="cpx-rail-item cpx-rail-tool cpx-rail-discord" href="https://discord.gg/NdWQ3XfFEn" target="_blank" rel="noopener" title="Discord">
				<svg class="cpx-rail-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path
						d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.89 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"
					/>
				</svg>
				<span class="cpx-rail-label">Discord</span>
			</a>
		</div>
	</nav>
</template>
