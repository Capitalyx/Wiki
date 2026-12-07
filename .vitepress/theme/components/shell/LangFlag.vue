<script setup lang="ts">
// Drapeau d'une langue du wiki, en SVG (les émojis drapeaux ne s'affichent pas sous Windows).
// L'anglais prend le drapeau du Royaume-Uni, l'espagnol le drapeau sans armoiries.
defineProps<{ code: 'FR' | 'EN' | 'ES' | 'DE' }>();
</script>

<template>
	<svg class="cpx-flag" viewBox="0 0 30 20" aria-hidden="true">
		<template v-if="code === 'FR'">
			<rect width="10" height="20" fill="#0055a4" />
			<rect x="10" width="10" height="20" fill="#fff" />
			<rect x="20" width="10" height="20" fill="#ef4135" />
		</template>
		<template v-else-if="code === 'DE'">
			<rect width="30" height="6.67" fill="#000" />
			<rect y="6.67" width="30" height="6.67" fill="#dd0000" />
			<rect y="13.33" width="30" height="6.67" fill="#ffce00" />
		</template>
		<template v-else-if="code === 'ES'">
			<rect width="30" height="20" fill="#aa151b" />
			<rect y="5" width="30" height="10" fill="#f1bf00" />
		</template>
		<template v-else>
			<rect width="30" height="20" fill="#012169" />
			<path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4" />
			<path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6" />
			<path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6" />
			<path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4" />
		</template>
	</svg>
</template>
