<script setup lang="ts">
// Repli affiché quand un fichier wiki-data est absent au build.
import { useT } from '../composables/useWiki';

const t = useT({
	fr: { text: 'Données momentanément indisponibles : elles reviendront à la prochaine mise à jour du wiki.' },
	en: { text: 'Data temporarily unavailable: it will be back with the next wiki update.' },
	es: { text: 'Datos no disponibles por el momento: volverán con la próxima actualización del wiki.' },
	de: { text: 'Daten vorübergehend nicht verfügbar: Sie kommen mit dem nächsten Wiki-Update zurück.' },
});
</script>

<template>
	<p class="cpx-data-missing">{{ t.text }}</p>
</template>
