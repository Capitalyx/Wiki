<script setup lang="ts">
// Tableaux de la station-service (améliorations, articles de la boutique), lus dans
// wiki-data/gasStation.json (scope `gasStation:economy` du serveur).
import { computed } from 'vue';
import { getJobFile, useLocale, useT } from '../composables/useWiki';
import { formatMoney, formatNumber } from '../lib/format';
import { VALUE_LABELS } from '../lib/labels';
import DataMissing from './DataMissing.vue';

const props = defineProps<{ table: 'upgrades' | 'products' }>();

const locale = useLocale();
const t = useT({
	fr: {
		branch: 'Amélioration', base: 'Base', tier: 'Niveau', free: 'inclus',
		capacity: 'Capacité de la citerne', tanker: 'Camion-citerne', pumps: 'Pompes', traffic: 'Affluence', patience: 'Patience des clients', shelves: 'Rayons de la boutique', storage: 'Réserve de la boutique',
		liters: 'L', pumpsUnit: 'pompes', trafficUnit: "d'attente entre clients", patienceUnit: 'de patience', products: 'articles', basket: 'panier max.', shelf: 'en rayon', items: 'articles',
		product: 'Article', sale: 'Prix de vente', wholesale: 'Prix de gros', margin: 'Marge', unlock: 'Débloqué avec',
	},
	en: {
		branch: 'Upgrade', base: 'Base', tier: 'Level', free: 'included',
		capacity: 'Tank capacity', tanker: 'Tanker truck', pumps: 'Pumps', traffic: 'Traffic', patience: 'Customer patience', shelves: 'Shop shelves', storage: 'Shop stockroom',
		liters: 'L', pumpsUnit: 'pumps', trafficUnit: 'wait between customers', patienceUnit: 'patience', products: 'products', basket: 'max basket', shelf: 'on the shelf', items: 'items',
		product: 'Product', sale: 'Sale price', wholesale: 'Wholesale price', margin: 'Margin', unlock: 'Unlocked with',
	},
	es: {
		branch: 'Mejora', base: 'Base', tier: 'Nivel', free: 'incluido',
		capacity: 'Capacidad del depósito', tanker: 'Camión cisterna', pumps: 'Surtidores', traffic: 'Afluencia', patience: 'Paciencia de los clientes', shelves: 'Estantes de la tienda', storage: 'Almacén de la tienda',
		liters: 'L', pumpsUnit: 'surtidores', trafficUnit: 'de espera entre clientes', patienceUnit: 'de paciencia', products: 'productos', basket: 'cesta máx.', shelf: 'en la estantería', items: 'artículos',
		product: 'Producto', sale: 'Precio de venta', wholesale: 'Precio al por mayor', margin: 'Margen', unlock: 'Se desbloquea con',
	},
	de: {
		branch: 'Verbesserung', base: 'Basis', tier: 'Stufe', free: 'inklusive',
		capacity: 'Tankkapazität', tanker: 'Tanklaster', pumps: 'Zapfsäulen', traffic: 'Kundenandrang', patience: 'Kundengeduld', shelves: 'Regale des Shops', storage: 'Lager des Shops',
		liters: 'L', pumpsUnit: 'Zapfsäulen', trafficUnit: 'Wartezeit zwischen Kunden', patienceUnit: 'Geduld', products: 'Produkte', basket: 'max. Warenkorb', shelf: 'im Regal', items: 'Artikel',
		product: 'Produkt', sale: 'Verkaufspreis', wholesale: 'Großhandelspreis', margin: 'Marge', unlock: 'Freigeschaltet mit',
	},
});

const config = computed(() => getJobFile('gasStation')?.config.economy?.value as Record<string, any> | undefined);

const sep = computed(() => (locale.value === 'fr' ? ' : ' : ': '));
const num = (n: number) => formatNumber(n, locale.value);
const pct = (n: number) => `${n >= 0 ? '+' : '−'}${formatNumber(Math.abs(n) * 100, locale.value, 0)} %`;

type Row = { label: string; tiers: { value: string; cost: number }[] };

const rows = computed<Row[]>(() => {
	const c = config.value;
	if (!c) return [];
	const tt = t.value;
	const capacityLevels: { capacity: number; cost: number }[] = c.capacityLevels ?? [];
	// Contenance du camion-citerne selon le palier de capacité (linéaire entre le premier et le dernier)
	const tankerFor = (index: number) => {
		const count = capacityLevels.length;
		const base = Number(c.tankerCapacity ?? 0);
		const max = Math.max(Number(c.tankerCapacityMax ?? base), base);
		return count <= 1 ? base : Math.round(base + ((max - base) * index) / (count - 1));
	};
	return [
		{ label: tt.capacity, tiers: capacityLevels.map((l, i) => ({ value: `${num(l.capacity)} ${tt.liters} (${tt.tanker}${sep.value}${num(tankerFor(i))} ${tt.liters})`, cost: l.cost })) },
		{ label: tt.pumps, tiers: (c.pumpsLevels ?? []).map((l: any) => ({ value: `${l.pumps} ${tt.pumpsUnit}`, cost: l.cost })) },
		{ label: tt.traffic, tiers: (c.trafficLevels ?? []).map((l: any) => ({ value: l.multiplier === 1 ? '—' : `${pct(l.multiplier - 1)} ${tt.trafficUnit}`, cost: l.cost })) },
		{ label: tt.patience, tiers: (c.patienceLevels ?? []).map((l: any) => ({ value: l.multiplier === 1 ? '—' : `${pct(l.multiplier - 1)} ${tt.patienceUnit}`, cost: l.cost })) },
		{ label: tt.shelves, tiers: (c.shelvesLevels ?? []).map((l: any) => ({ value: `${l.products} ${tt.products}, ${tt.basket} ${l.maxItems}, ${l.shelfCapacity} ${tt.shelf}`, cost: l.cost })) },
		{ label: tt.storage, tiers: (c.storageLevels ?? []).map((l: any) => ({ value: `${num(l.capacity)} ${tt.items}`, cost: l.cost })) },
	];
});
const tierCount = computed(() => Math.max(0, ...rows.value.map((r) => r.tiers.length)));

// Article n° i débloqué par le premier palier de rayons qui en propose au moins i + 1
function unlockTier(index: number): string {
	const shelves: { products: number }[] = config.value?.shelvesLevels ?? [];
	const tier = shelves.findIndex((l) => l.products > index);
	return tier <= 0 ? t.value.base : `${t.value.tier} ${tier + 1}`;
}
const products = computed<{ key: string; price: number; wholesale: number }[]>(() => config.value?.shopProducts ?? []);
</script>

<template>
	<DataMissing v-if="!config" />
	<div v-else-if="props.table === 'upgrades'" class="cpx-table-wrap">
		<table class="cpx-table">
			<thead>
				<tr>
					<th>{{ t.branch }}</th>
					<th v-for="i in tierCount" :key="i">{{ i === 1 ? t.base : `${t.tier} ${i}` }}</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="row in rows" :key="row.label">
					<td><strong>{{ row.label }}</strong></td>
					<td v-for="(tier, i) in row.tiers" :key="i">
						{{ tier.value }}<br />
						<small class="cpx-muted">{{ tier.cost > 0 ? formatMoney(tier.cost, locale) : t.free }}</small>
					</td>
				</tr>
			</tbody>
		</table>
	</div>
	<div v-else class="cpx-table-wrap">
		<table class="cpx-table">
			<thead>
				<tr>
					<th>{{ t.product }}</th>
					<th class="num">{{ t.sale }}</th>
					<th class="num">{{ t.wholesale }}</th>
					<th class="num">{{ t.margin }}</th>
					<th>{{ t.unlock }}</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="(p, i) in products" :key="p.key">
					<td>{{ VALUE_LABELS[p.key]?.[locale] ?? p.key }}</td>
					<td class="num">{{ formatMoney(p.price, locale) }}</td>
					<td class="num">{{ formatMoney(p.wholesale, locale) }}</td>
					<td class="num">{{ formatMoney(p.price - p.wholesale, locale) }}</td>
					<td>{{ t.shelves }}{{ sep }}{{ unlockTier(i) }}</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>
