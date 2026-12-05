<script setup lang="ts">
// Carte-lien (ancien <LinkCard> de Starlight). Avec `icon`, elle devient une grande tuile de navigation
// (accueil) : icône, titre, description.
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { ArrowRight, ExternalLink } from 'lucide-vue-next';
import ContentIcon from './ContentIcon.vue';

const props = defineProps<{ title: string; description?: string; href: string; icon?: string }>();
const external = computed(() => /^https?:\/\//.test(props.href));
const link = computed(() => (external.value ? props.href : withBase(props.href)));
</script>

<template>
	<a class="cpx-link-card" :class="{ 'is-tile': icon }" :href="link" :target="external ? '_blank' : undefined" :rel="external ? 'noreferrer' : undefined">
		<span v-if="icon" class="cpx-tile-icon"><ContentIcon :name="icon" /></span>
		<span class="cpx-link-card-text">
			<span class="cpx-link-card-title">{{ title }}</span>
			<span v-if="description" class="cpx-link-card-description">{{ description }}</span>
		</span>
		<component :is="external ? ExternalLink : ArrowRight" class="cpx-link-card-arrow" :stroke-width="2" aria-hidden="true" />
	</a>
</template>
