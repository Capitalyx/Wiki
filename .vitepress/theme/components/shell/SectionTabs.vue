<script setup lang="ts">
// Sommaire de la page en onglets collés sous la barre du haut : un onglet par section (titre h2), celui de
// la section visible est surligné. Construit depuis le DOM du contenu à chaque changement de page.
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vitepress';
import { useT } from '../../composables/useWiki';

interface Tab {
	id: string;
	text: string;
}

const route = useRoute();
const tabs = ref<Tab[]>([]);
const active = ref('');
const bar = ref<HTMLElement | null>(null);

const t = useT({ fr: { label: 'Sur cette page' }, en: { label: 'On this page' }, es: { label: 'En esta página' }, de: { label: 'Auf dieser Seite' } });

function collect() {
	const headings = Array.from(document.querySelectorAll<HTMLElement>('.cpx-doc h2[id]'));
	tabs.value = headings.map((h) => ({
		id: h.id,
		// Texte du titre sans le « # » de l'ancre
		text: Array.from(h.childNodes)
			.filter((n) => !(n instanceof HTMLElement && n.classList.contains('header-anchor')))
			.map((n) => n.textContent ?? '')
			.join('')
			.trim(),
	}));
	onScroll();
}

let frame = 0;
function onScroll() {
	cancelAnimationFrame(frame);
	frame = requestAnimationFrame(() => {
		const offset = 150;
		let current = tabs.value[0]?.id ?? '';
		for (const tab of tabs.value) {
			const el = document.getElementById(tab.id);
			if (el && el.getBoundingClientRect().top - offset <= 0) current = tab.id;
		}
		// Bas de page atteint : dernière section
		if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && tabs.value.length) {
			current = tabs.value[tabs.value.length - 1].id;
		}
		if (current !== active.value) {
			active.value = current;
			// Garde l'onglet actif visible dans la bande (défilement horizontal)
			const el = bar.value?.querySelector<HTMLElement>(`[data-id="${CSS.escape(current)}"]`);
			if (el && bar.value) {
				const left = el.offsetLeft - bar.value.clientWidth / 2 + el.clientWidth / 2;
				bar.value.scrollTo({ left, behavior: 'smooth' });
			}
		}
	});
}

function go(id: string, event: MouseEvent) {
	const el = document.getElementById(id);
	if (!el) return;
	event.preventDefault();
	const top = el.getBoundingClientRect().top + window.scrollY - 128;
	window.scrollTo({ top, behavior: 'smooth' });
	history.replaceState(null, '', `#${encodeURIComponent(id)}`);
}

onMounted(() => {
	collect();
	window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => {
	window.removeEventListener('scroll', onScroll);
	cancelAnimationFrame(frame);
});
watch(
	() => route.path,
	() => nextTick(() => setTimeout(collect, 30)),
);
</script>

<template>
	<nav v-if="tabs.length > 1" class="cpx-tabs" :aria-label="t.label">
		<div ref="bar" class="cpx-tabs-inner">
			<a
				v-for="tab in tabs"
				:key="tab.id"
				:data-id="tab.id"
				:href="`#${tab.id}`"
				class="cpx-tab"
				:class="{ active: active === tab.id }"
				@click="go(tab.id, $event)"
				>{{ tab.text }}</a
			>
		</div>
	</nav>
</template>
