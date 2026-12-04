<script setup lang="ts">
// Carte d'aperçu d'un métier (grille /jobs/).
import { withBase } from 'vitepress';
import JobIcon from './JobIcon.vue';

defineProps<{ title: string; description: string; href: string; icon: string }>();
</script>

<template>
	<a class="cpx-job-card" :href="withBase(href)">
		<span class="cpx-job-card-icon"><JobIcon :name="icon" /></span>
		<span class="cpx-job-card-body">
			<span class="cpx-job-card-title">{{ title }}</span>
			<span class="cpx-job-card-description">{{ description }}</span>
		</span>
	</a>
</template>
