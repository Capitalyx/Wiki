<script setup lang="ts">
// Carrousel d'images réutilisable (images cliquables : voir Lightbox).
// <Carousel :slides="[{ src: '/assets/img/...', alt: '…', caption: '…' }]" />
import { onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { useT } from '../composables/useWiki';

defineProps<{ slides: { src: string; alt: string; caption?: string }[] }>();

const t = useT({
	fr: { prev: 'Précédent', next: 'Suivant', goTo: "Aller à l'image" },
	en: { prev: 'Previous', next: 'Next', goTo: 'Go to image' },
	es: { prev: 'Anterior', next: 'Siguiente', goTo: 'Ir a la imagen' },
	de: { prev: 'Zurück', next: 'Weiter', goTo: 'Zu Bild' },
});

const track = ref<HTMLElement | null>(null);
const index = ref(0);

function current() {
	return track.value ? Math.round(track.value.scrollLeft / track.value.clientWidth) : 0;
}
function goTo(i: number) {
	const slide = track.value?.children[i] as HTMLElement | undefined;
	if (slide && track.value) track.value.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
}
function step(delta: number) {
	const count = track.value?.children.length ?? 0;
	goTo(Math.min(Math.max(current() + delta, 0), count - 1));
}
onMounted(() => {
	track.value?.addEventListener('scroll', () => (index.value = current()), { passive: true });
});
</script>

<template>
	<div class="cpx-carousel">
		<div ref="track" class="cpx-carousel-track" tabindex="0">
			<figure v-for="(slide, i) in slides" :key="i" class="cpx-carousel-slide">
				<img :src="withBase(slide.src)" :alt="slide.alt" loading="lazy" />
				<figcaption v-if="slide.caption" class="cpx-carousel-caption">{{ slide.caption }}</figcaption>
			</figure>
		</div>
		<button type="button" class="cpx-carousel-btn prev" :aria-label="t.prev" @click="step(-1)"><ChevronLeft /></button>
		<button type="button" class="cpx-carousel-btn next" :aria-label="t.next" @click="step(1)"><ChevronRight /></button>
		<div class="cpx-carousel-dots">
			<button
				v-for="(_, i) in slides"
				:key="i"
				type="button"
				class="cpx-carousel-dot"
				:aria-current="i === index"
				:aria-label="`${t.goTo} ${i + 1}`"
				@click="goTo(i)"
			/>
		</div>
	</div>
</template>
