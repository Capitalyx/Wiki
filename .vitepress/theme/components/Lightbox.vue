<script setup lang="ts">
// Lightbox : un clic sur une image du contenu (images Markdown des pages, carrousel) l'affiche en grand.
// Monté une fois dans le Layout.
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { X } from 'lucide-vue-next';
import { useT } from '../composables/useWiki';

const t = useT({ fr: { close: 'Fermer' }, en: { close: 'Close' }, es: { close: 'Cerrar' }, de: { close: 'Schließen' } });

const src = ref('');
const alt = ref('');
const closeBtn = ref<HTMLButtonElement | null>(null);
let lastFocused: Element | null = null;

const SELECTOR = '.vp-doc img:not(.no-zoom):not(.leaflet-image-layer):not(.VPImage)';

function onClick(event: MouseEvent) {
	const img = (event.target as HTMLElement | null)?.closest?.(SELECTOR) as HTMLImageElement | null;
	if (!img || img.closest('a, .cpx-map')) return;
	lastFocused = document.activeElement;
	src.value = img.currentSrc || img.src;
	alt.value = img.alt;
	document.documentElement.style.overflow = 'hidden';
	nextTick(() => closeBtn.value?.focus());
}
function close() {
	if (!src.value) return;
	src.value = '';
	document.documentElement.style.overflow = '';
	if (lastFocused instanceof HTMLElement) lastFocused.focus();
}
function onKey(event: KeyboardEvent) {
	if (event.key === 'Escape') close();
}
onMounted(() => {
	document.addEventListener('click', onClick);
	document.addEventListener('keydown', onKey);
});
onBeforeUnmount(() => {
	document.removeEventListener('click', onClick);
	document.removeEventListener('keydown', onKey);
});
</script>

<template>
	<Teleport to="body">
		<Transition name="cpx-fade">
			<div v-if="src" class="cpx-lightbox" role="dialog" aria-modal="true" @click.self="close">
				<img :src="src" :alt="alt" @click="close" />
				<button ref="closeBtn" type="button" class="cpx-lightbox-close" :aria-label="t.close" @click="close"><X :size="20" /></button>
			</div>
		</Transition>
	</Teleport>
</template>
