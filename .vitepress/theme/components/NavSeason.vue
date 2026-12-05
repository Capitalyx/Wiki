<script setup lang="ts">
// Sélecteur du mode saison (design system) dans la barre de navigation, libellés dans la langue de la page.
import { CpxSeasonPicker } from '@capitalyx/design-system';
import { useT } from '../composables/useWiki';

const labels = useT({
	fr: { title: 'Thème de saison', auto: 'Automatique', winter: 'Hiver', spring: 'Printemps', summer: 'Été', autumn: 'Automne', off: 'Désactivé', effects: 'Animations' },
	en: { title: 'Season theme', auto: 'Automatic', winter: 'Winter', spring: 'Spring', summer: 'Summer', autumn: 'Autumn', off: 'Off', effects: 'Animations' },
	es: { title: 'Tema de temporada', auto: 'Automático', winter: 'Invierno', spring: 'Primavera', summer: 'Verano', autumn: 'Otoño', off: 'Desactivado', effects: 'Animaciones' },
	de: { title: 'Jahreszeiten-Design', auto: 'Automatisch', winter: 'Winter', spring: 'Frühling', summer: 'Sommer', autumn: 'Herbst', off: 'Aus', effects: 'Animationen' },
});
</script>

<template>
	<div class="cpx-nav-season">
		<CpxSeasonPicker :labels="labels" compact align="right" />
	</div>
</template>
