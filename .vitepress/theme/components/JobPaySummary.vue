<script setup lang="ts">
// Résumé des règles de paie communes aux métiers : rythme visé au niveau 1, bonus par niveau et
// bonus de véhicule lus dans wiki-data, rythme d'XP commun.
import { computed } from 'vue';
import { getJobFile, getJobVehicles, useLocale } from '../composables/useWiki';
import { formatMultiplier, formatNumber, getLevelBonus, getVehicleMultipliers } from '../lib/format';
import type { Locale } from '../lib/types';

const props = withDefaults(
	defineProps<{
		/** Identifiant du métier dans wiki-data */
		job: string;
		/** owned : véhicule possédé ; none : pas de bonus véhicule (EMS, police) ; level : rame débloquée par niveau (tram) */
		vehicle?: 'owned' | 'none' | 'level';
		/** Métier des véhicules du concessionnaire (par défaut = job) */
		list?: string;
	}>(),
	{ vehicle: 'owned', list: undefined },
);

const locale = useLocale();

const summary = computed(() => {
	const config = getJobFile(props.job)?.config ?? {};
	const l: Locale = locale.value;
	const levelBonus = getLevelBonus(config) ?? 0.03;
	const at100 = 1 + 99 * levelBonus;
	const { multipliers, fallback } = getVehicleMultipliers(config);
	// Meilleur bonus parmi les véhicules réellement en vente (ou toutes les rames pour le tram)
	const models = props.vehicle === 'owned' ? getJobVehicles(props.list ?? props.job).map((v) => v.model) : Object.keys(multipliers);
	const maxVehicle = models.reduce((max, model) => Math.max(max, multipliers[model] ?? fallback), 1);

	const pct = formatNumber(levelBonus * 100, l, 1);
	const lvl = formatMultiplier(at100, l);
	const veh = formatMultiplier(maxVehicle, l);
	const one = formatMultiplier(1, l);

	const text = {
		fr: {
			target: 'Rythme visé : environ <strong>35 000 $/h au niveau 1</strong> avec le véhicule d\'entrée, en enchaînant les missions.',
			level: `<strong>Niveau</strong> : +${pct} % de paie par niveau du métier, soit <strong>${lvl}</strong> au niveau 100.`,
			owned: `<strong>Véhicule</strong> : un véhicule du métier <strong>à vous</strong> (sorti de votre garage) multiplie la paie, de ${one} à ${veh} selon le modèle. Un autre véhicule du bon modèle est accepté mais payé ${one}. Le véhicule ne change jamais l'XP.`,
			none: '<strong>Véhicule</strong> : il ne change pas la paie. C\'est l\'arbre de compétences qui l\'augmente (jusqu\'à ×1,5 avec l\'arbre complet et la série).',
			levelVehicle: `<strong>Rame</strong> : la rame choisie au départ, débloquée par niveau, multiplie la paie jusqu'à ${veh}. Elle ne change pas l'XP.`,
			xp: '<strong>XP</strong> : environ 1 650 XP/h. Le niveau 100 (maximum) s\'atteint en ~30 h de jeu, avec la même courbe pour tous les métiers.',
			global: 'Les bonus globaux (axe Joueur du profil, arbre global, Boutique Fidélité) s\'ajoutent à la paie.',
		},
		en: {
			target: 'Target rate: about <strong>$35,000/h at level 1</strong> with the entry vehicle, chaining missions.',
			level: `<strong>Level</strong>: +${pct}% pay per job level, i.e. <strong>${lvl}</strong> at level 100.`,
			owned: `<strong>Vehicle</strong>: a job vehicle <strong>you own</strong> (taken out of your garage) multiplies pay, from ${one} to ${veh} depending on the model. Any other vehicle of the right model is accepted but paid ${one}. The vehicle never changes XP.`,
			none: '<strong>Vehicle</strong>: it does not change pay. The skill tree raises it instead (up to ×1.5 with the full tree and the streak).',
			levelVehicle: `<strong>Train</strong>: the train picked at the start, unlocked by level, multiplies pay up to ${veh}. It does not change XP.`,
			xp: '<strong>XP</strong>: about 1,650 XP/h. Level 100 (the maximum) takes ~30 h of play, on the same curve for every job.',
			global: 'Global bonuses (Player axis of the profile, global tree, Loyalty Shop) are added on top of the pay.',
		},
		es: {
			target: 'Ritmo previsto: unos <strong>35.000 $/h en el nivel 1</strong> con el vehículo inicial, encadenando misiones.',
			level: `<strong>Nivel</strong>: +${pct} % de paga por nivel del oficio, es decir <strong>${lvl}</strong> en el nivel 100.`,
			owned: `<strong>Vehículo</strong>: un vehículo del oficio <strong>tuyo</strong> (sacado de tu garaje) multiplica la paga, de ${one} a ${veh} según el modelo. Cualquier otro vehículo del modelo correcto se acepta pero se paga ${one}. El vehículo nunca cambia la XP.`,
			none: '<strong>Vehículo</strong>: no cambia la paga. Es el árbol de habilidades el que la aumenta (hasta ×1,5 con el árbol completo y la racha).',
			levelVehicle: `<strong>Tren</strong>: el tren elegido al salir, desbloqueado por nivel, multiplica la paga hasta ${veh}. No cambia la XP.`,
			xp: '<strong>XP</strong>: unos 1.650 XP/h. El nivel 100 (máximo) se alcanza en ~30 h de juego, con la misma curva para todos los oficios.',
			global: 'Las bonificaciones globales (eje Jugador del perfil, árbol global, Tienda de Fidelidad) se suman a la paga.',
		},
		de: {
			target: 'Zielwert: etwa <strong>35.000 $/h auf Level 1</strong> mit dem Einstiegsfahrzeug, wenn man Missionen aneinanderreiht.',
			level: `<strong>Level</strong>: +${pct} % Lohn pro Berufslevel, also <strong>${lvl}</strong> auf Level 100.`,
			owned: `<strong>Fahrzeug</strong>: ein Berufsfahrzeug, das <strong>dir gehört</strong> (aus deiner Garage geholt), multipliziert den Lohn, je nach Modell von ${one} bis ${veh}. Jedes andere Fahrzeug des richtigen Modells wird akzeptiert, aber mit ${one} bezahlt. Das Fahrzeug ändert nie die XP.`,
			none: '<strong>Fahrzeug</strong>: es ändert den Lohn nicht. Der Fähigkeitenbaum erhöht ihn (bis ×1,5 mit vollem Baum und Serie).',
			levelVehicle: `<strong>Zug</strong>: der beim Start gewählte Zug, nach Level freigeschaltet, multipliziert den Lohn bis ${veh}. Er ändert die XP nicht.`,
			xp: '<strong>XP</strong>: etwa 1.650 XP/h. Level 100 (Maximum) wird in ~30 h Spielzeit erreicht, mit derselben Kurve für alle Berufe.',
			global: 'Globale Boni (Spieler-Achse des Profils, globaler Baum, Treueshop) kommen zum Lohn hinzu.',
		},
	}[l];

	const vehicleLine = props.vehicle === 'owned' ? text.owned : props.vehicle === 'level' ? text.levelVehicle : text.none;

	// Mêmes chiffres en tuiles « statistiques » au-dessus de la liste
	const s = {
		fr: { lvl1: 'Niveau 1', lvl100: 'Niveau 100', owned: 'Véhicule à vous', none: 'Arbre complet', level: 'Meilleure rame', xp: 'XP', rate: '≈ 35 000 $/h', xpRate: '≈ 1 650 XP/h', max: 'max' },
		en: { lvl1: 'Level 1', lvl100: 'Level 100', owned: 'Your own vehicle', none: 'Full tree', level: 'Best train', xp: 'XP', rate: '≈ $35,000/h', xpRate: '≈ 1,650 XP/h', max: 'max' },
		es: { lvl1: 'Nivel 1', lvl100: 'Nivel 100', owned: 'Vehículo propio', none: 'Árbol completo', level: 'Mejor tren', xp: 'XP', rate: '≈ 35.000 $/h', xpRate: '≈ 1.650 XP/h', max: 'máx.' },
		de: { lvl1: 'Level 1', lvl100: 'Level 100', owned: 'Eigenes Fahrzeug', none: 'Voller Baum', level: 'Bester Zug', xp: 'XP', rate: '≈ 35.000 $/h', xpRate: '≈ 1.650 XP/h', max: 'max.' },
	}[l];
	const vehicleStat =
		props.vehicle === 'none'
			? { label: s.none, value: formatMultiplier(1.5, l), hint: s.max }
			: { label: props.vehicle === 'level' ? s.level : s.owned, value: veh, hint: s.max };
	const stats = [
		{ label: s.lvl1, value: s.rate, hint: '' },
		{ label: s.lvl100, value: lvl, hint: '' },
		vehicleStat,
		{ label: s.xp, value: s.xpRate, hint: '' },
	];
	return { stats, lines: [text.target, text.level, vehicleLine, text.xp, text.global] };
});
</script>

<template>
	<div class="cpx-stat-grid">
		<div v-for="stat in summary.stats" :key="stat.label" class="cpx-stat">
			<span class="cpx-stat-label">{{ stat.label }}</span>
			<span class="cpx-stat-value">{{ stat.value }}<small v-if="stat.hint">{{ stat.hint }}</small></span>
		</div>
	</div>
	<ul class="cpx-pay-summary">
		<li v-for="(line, i) in summary.lines" :key="i" v-html="line" />
	</ul>
</template>
