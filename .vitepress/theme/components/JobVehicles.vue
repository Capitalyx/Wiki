<script setup lang="ts">
// Véhicules d'un métier : catalogue du concessionnaire (vehicles.json = table `concess` du jeu,
// repli data/jobVehicles.ts) + bonus de paie lu dans la config du métier (wiki-data).
import { computed } from 'vue';
import { CpxBadge } from '@capitalyx/design-system';
import { getHud, getJobFile, getJobVehicles, getVehicleSkill, useLocale, useT } from '../composables/useWiki';
import { formatMoney, formatMultiplier, getVehicleMultipliers } from '../lib/format';
import DataMissing from './DataMissing.vue';

const props = withDefaults(
	defineProps<{
		/** Identifiant du métier dans wiki-data (ex. 'bus', 'helicopter') */
		job: string;
		/** Métier des véhicules au concessionnaire (par défaut = job) */
		list?: string;
		/** Colonne « bonus de paie » (false pour EMS / police : pas de bonus véhicule) */
		bonus?: boolean;
	}>(),
	{ list: undefined, bonus: true },
);

const locale = useLocale();
const t = useT({
	fr: { vehicle: 'Véhicule', model: 'Modèle', level: 'Niveau requis', price: 'Prix', bonus: 'Bonus de paie', skill: 'Compétence à débloquer' },
	en: { vehicle: 'Vehicle', model: 'Model', level: 'Required level', price: 'Price', bonus: 'Pay bonus', skill: 'Skill to unlock' },
	es: { vehicle: 'Vehículo', model: 'Modelo', level: 'Nivel requerido', price: 'Precio', bonus: 'Bono de paga', skill: 'Habilidad a desbloquear' },
	de: { vehicle: 'Fahrzeug', model: 'Modell', level: 'Benötigtes Level', price: 'Preis', bonus: 'Lohnbonus', skill: 'Freizuschaltende Fähigkeit' },
});

const tree = computed(() => props.list ?? props.job);
const rows = computed(() => {
	const { multipliers, fallback } = getVehicleMultipliers(getJobFile(props.job)?.config ?? {});
	const nodeNames = getHud(locale.value).skillTree?.[tree.value]?.nodes ?? {};
	return getJobVehicles(tree.value).map((v) => {
		const skill = getVehicleSkill(tree.value, v.model);
		return {
			...v,
			level: Math.max(v.job_level ?? 0, 1),
			multiplier: multipliers[v.model] ?? fallback,
			skill: skill ? (nodeNames[skill]?.name ? `${nodeNames[skill].name} (${skill})` : skill) : null,
		};
	});
});
const hasSkill = computed(() => rows.value.some((r) => r.skill));
</script>

<template>
	<DataMissing v-if="rows.length === 0" />
	<div v-else class="cpx-table-wrap">
		<table class="cpx-table">
			<thead>
				<tr>
					<th>{{ t.vehicle }}</th>
					<th>{{ t.model }}</th>
					<th class="num">{{ t.level }}</th>
					<th class="num">{{ t.price }}</th>
					<th v-if="bonus" class="num">{{ t.bonus }}</th>
					<th v-if="hasSkill">{{ t.skill }}</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="v in rows" :key="v.model">
					<td><strong>{{ v.label }}</strong></td>
					<td><code>{{ v.model }}</code></td>
					<td class="num">{{ v.level }}</td>
					<td class="num">{{ formatMoney(v.price, locale) }}</td>
					<td v-if="bonus" class="num">
						<CpxBadge :variant="v.multiplier > 1 ? 'primary' : 'secondary'">{{ formatMultiplier(v.multiplier, locale) }}</CpxBadge>
					</td>
					<td v-if="hasSkill">{{ v.skill ?? '—' }}</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>
