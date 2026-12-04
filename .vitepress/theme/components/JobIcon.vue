<script lang="ts">
// Icônes Lucide associées à chaque métier (grille des métiers, cartes).
import { Ambulance, Bus, CarTaxiFront, Container, Fuel, Helicopter, Pickaxe, Recycle, Siren, TrainFront, Truck, Wrench } from 'lucide-vue-next';

export const JOB_ICONS = {
	bus: Bus,
	taxi: CarTaxiFront,
	helicopter: Helicopter,
	ems: Ambulance,
	carrier: Truck,
	trainconductor: TrainFront,
	mechanic: Wrench,
	wastemanager: Recycle,
	trucker: Container,
	miner: Pickaxe,
	police: Siren,
	gasstation: Fuel,
} as const;

export type JobIconName = keyof typeof JOB_ICONS;
</script>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ name: string }>();
const icon = computed(() => JOB_ICONS[props.name as JobIconName] ?? Truck);
</script>

<template>
	<component :is="icon" :stroke-width="1.5" aria-hidden="true" />
</template>
