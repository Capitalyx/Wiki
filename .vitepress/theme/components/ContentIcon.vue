<script setup lang="ts">
// Icônes des cartes de contenu : noms hérités de Starlight → Lucide, icônes des tuiles de l'accueil
// et icônes de métiers.
import { computed } from 'vue';
import {
	BookOpen,
	BriefcaseBusiness,
	CarFront,
	ChartLine,
	CircleCheck,
	CircleCheckBig,
	CircleHelp,
	Factory,
	GraduationCap,
	Keyboard,
	List,
	MessageCircle,
	Monitor,
	Puzzle,
	Rocket,
	Scale,
	Star,
	TrendingUp,
	Wallet,
} from 'lucide-vue-next';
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
	guide: GraduationCap,
	jobs: BriefcaseBusiness,
	progression: TrendingUp,
	money: Wallet,
	vehicles: CarFront,
	interface: Monitor,
	factory: Factory,
	commands: Keyboard,
	rules: Scale,
	faq: CircleHelp,
	discord: MessageCircle,
};

const isJob = computed(() => props.name in JOB_ICONS);
const icon = computed(() => ICONS[props.name as keyof typeof ICONS] ?? Star);
</script>

<template>
	<JobIcon v-if="isJob" :name="name" />
	<component :is="icon" v-else :stroke-width="1.75" aria-hidden="true" />
</template>
