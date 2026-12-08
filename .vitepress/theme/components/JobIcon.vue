<script lang="ts">
// Icônes des métiers (SVG dans public/job-icons/<nom>.svg, générées par scripts/job-icons.py) dans le style du
// logo : écusson hexagonal doré/noir, ciel orange et ville, sol rouge, objet en aplats cerné de noir.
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

// Version dans l'URL : les SVG gardent leur nom et Cloudflare les met en cache 4 h, à changer à chaque
// régénération des icônes (scripts/job-icons.py).
const ICONS_VERSION = '2026-12-08b';

const props = defineProps<{ name: string }>();
const src = computed(() =>
	withBase(`/job-icons/${props.name in JOB_ICONS ? props.name : 'trucker'}.svg?v=${ICONS_VERSION}`),
);
</script>

<template>
	<img class="cpx-job-icon" :src="src" alt="" width="64" height="64" loading="lazy" decoding="async" aria-hidden="true" />
</template>
