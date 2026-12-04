<script setup lang="ts">
// Encadré (ancien <Aside> de Starlight) : note, astuce, attention, danger.
import { computed } from 'vue';
import { Info, Lightbulb, OctagonAlert, TriangleAlert } from 'lucide-vue-next';
import { useT } from '../composables/useWiki';

const props = withDefaults(defineProps<{ type?: 'note' | 'tip' | 'caution' | 'danger'; title?: string }>(), { type: 'note', title: '' });

const t = useT({
	fr: { note: 'Note', tip: 'Astuce', caution: 'Attention', danger: 'Danger' },
	en: { note: 'Note', tip: 'Tip', caution: 'Caution', danger: 'Danger' },
	es: { note: 'Nota', tip: 'Consejo', caution: 'Precaución', danger: 'Peligro' },
	de: { note: 'Hinweis', tip: 'Tipp', caution: 'Achtung', danger: 'Gefahr' },
});

const icon = computed(() => ({ note: Info, tip: Lightbulb, caution: TriangleAlert, danger: OctagonAlert })[props.type]);
const blockClass = computed(() => ({ note: 'info', tip: 'tip', caution: 'warning', danger: 'danger' })[props.type]);
</script>

<template>
	<div class="custom-block cpx-aside" :class="blockClass">
		<p class="custom-block-title cpx-aside-title">
			<component :is="icon" class="cpx-aside-icon" :stroke-width="2" aria-hidden="true" />
			<span>{{ title || t[type] }}</span>
		</p>
		<slot />
	</div>
</template>
