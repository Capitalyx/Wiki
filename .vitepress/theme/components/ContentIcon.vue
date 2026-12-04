<script setup lang="ts">
// Icônes des cartes de contenu : noms hérités de Starlight → Lucide, et icônes de métiers.
import { computed } from 'vue';
import { BookOpen, ChartLine, CircleCheck, CircleCheckBig, List, Puzzle, Rocket, Star } from 'lucide-vue-next';
import JobIcon, { JOB_ICONS } from './JobIcon.vue';

const props = defineProps<{ name: string }>();

const ICONS = {
	'list-format': List,
	rocket: Rocket,
	star: Star,
	puzzle: Puzzle,
	analytics: ChartLine,
	'approve-check-circle': CircleCheckBig,
	'approve-check': CircleCheck,
	'open-book': BookOpen,
};

const isJob = computed(() => props.name in JOB_ICONS);
const icon = computed(() => ICONS[props.name as keyof typeof ICONS] ?? Star);
</script>

<template>
	<JobIcon v-if="isJob" :name="name" />
	<component :is="icon" v-else :stroke-width="1.75" aria-hidden="true" />
</template>
