<script lang="ts">
// Icônes dessinées des métiers (SVG dans public/job-icons/<nom>.svg, même style que les icônes d'objets de
// l'inventaire du jeu : dégradés, contour foncé, reflets, ombre au sol).
export const JOB_ICONS = {
	bus: 'Bus',
	taxi: 'Taxi',
	helicopter: 'Hélicoptère',
	ems: 'Ambulance',
	carrier: 'Livraison',
	trainconductor: 'Tram',
	mechanic: 'Mécanique',
	wastemanager: 'Poubelle',
	trucker: 'Camion',
	miner: 'Pioche',
	police: 'Insigne',
	gasstation: 'Pompe à essence',
} as const;

export type JobIconName = keyof typeof JOB_ICONS;
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';

const props = defineProps<{ name: string }>();
const src = computed(() => withBase(`/job-icons/${props.name in JOB_ICONS ? props.name : 'trucker'}.svg`));
</script>

<template>
	<img class="cpx-job-icon" :src="src" alt="" width="64" height="64" loading="lazy" decoding="async" aria-hidden="true" />
</template>
