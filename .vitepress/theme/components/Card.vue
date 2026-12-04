<script setup lang="ts">
// Carte de contenu (ancien <Card> de Starlight), au style des cartes du design system (CpxCard).
import ContentIcon from './ContentIcon.vue';

defineProps<{ title: string; icon?: string }>();
</script>

<template>
	<article class="cpx-card">
		<header class="cpx-card-header">
			<ContentIcon v-if="icon" :name="icon" class="cpx-card-icon" />
			<h3 class="cpx-card-title">{{ title }}</h3>
		</header>
		<div class="cpx-card-body">
			<slot />
		</div>
	</article>
</template>
