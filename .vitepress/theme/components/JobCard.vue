<script setup lang="ts">
// Tuile d'un métier (grille /jobs/) : capture en jeu en fond quand elle existe (lib/jobs.ts), icône, titre.
import { computed } from 'vue';
import { withBase } from 'vitepress';
import JobIcon from './JobIcon.vue';
import { bannerForIcon } from '../lib/jobs';

const props = defineProps<{ title: string; description: string; href: string; icon: string }>();
const banner = computed(() => {
	const src = bannerForIcon(props.icon);
	return src ? withBase(src) : undefined;
});
</script>

<template>
	<a class="cpx-job-card" :class="{ 'has-banner': banner }" :href="withBase(href)">
		<span v-if="banner" class="cpx-job-card-media" :style="{ backgroundImage: `url(${banner})` }" aria-hidden="true" />
		<span v-else class="cpx-job-card-watermark" aria-hidden="true"><JobIcon :name="icon" /></span>
		<span class="cpx-job-card-body">
			<JobIcon :name="icon" class="cpx-job-card-icon" />
			<span class="cpx-job-card-text">
				<span class="cpx-job-card-title">{{ title }}</span>
				<span class="cpx-job-card-description">{{ description }}</span>
			</span>
		</span>
	</a>
</template>
