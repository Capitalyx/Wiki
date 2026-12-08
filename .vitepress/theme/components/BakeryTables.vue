<script setup lang="ts">
// Tableaux de la boulangerie (recettes, ingrédients du fournisseur, améliorations), lus dans
// wiki-data/bakery.json (scope `bakery:economy` du serveur). Noms des produits et ingrédients :
// fichier de langue du HUD (bakery.json).
import { computed } from 'vue';
import { getHud, getJobFile, useLocale, useT } from '../composables/useWiki';
import { formatMoney, formatNumber } from '../lib/format';
import DataMissing from './DataMissing.vue';

const props = defineProps<{ table: 'recipes' | 'ingredients' | 'upgrades' }>();

const locale = useLocale();
const t = useT({
	fr: {
		branch: 'Amélioration', base: 'Base', tier: 'Niveau', free: 'inclus',
		ovens: 'Compartiments du four', display: 'Vitrine', reserve: 'Réserve', traffic: 'Affluence', patience: 'Patience', orders: 'Commandes',
		ovensUnit: 'compartiment(s)', pieces: 'pièces', basket: 'panier max.', ingredientsUnit: 'ingrédients', trafficUnit: "d'attente entre clients", patienceUnit: 'de patience', ordersUnit: 'commande(s) au tableau', ordersPay: 'de paie',
		product: 'Produit', level: "Niveau d'entreprise", batch: 'Fournée', bake: 'Cuisson', price: 'Prix (frais)', ingredients: 'Ingrédients', cost: 'Coût des ingrédients',
		ingredient: 'Ingrédient', wholesale: 'Prix de gros', usedIn: 'Utilisé pour',
	},
	en: {
		branch: 'Upgrade', base: 'Base', tier: 'Level', free: 'included',
		ovens: 'Oven compartments', display: 'Display', reserve: 'Stockroom', traffic: 'Footfall', patience: 'Patience', orders: 'Orders',
		ovensUnit: 'compartment(s)', pieces: 'pieces', basket: 'max basket', ingredientsUnit: 'ingredients', trafficUnit: 'wait between customers', patienceUnit: 'patience', ordersUnit: 'order(s) on the board', ordersPay: 'pay',
		product: 'Product', level: 'Business level', batch: 'Batch', bake: 'Baking', price: 'Price (fresh)', ingredients: 'Ingredients', cost: 'Ingredient cost',
		ingredient: 'Ingredient', wholesale: 'Wholesale price', usedIn: 'Used for',
	},
	es: {
		branch: 'Mejora', base: 'Base', tier: 'Nivel', free: 'incluido',
		ovens: 'Compartimentos del horno', display: 'Vitrina', reserve: 'Almacén', traffic: 'Afluencia', patience: 'Paciencia', orders: 'Pedidos',
		ovensUnit: 'compartimento(s)', pieces: 'piezas', basket: 'cesta máx.', ingredientsUnit: 'ingredientes', trafficUnit: 'de espera entre clientes', patienceUnit: 'de paciencia', ordersUnit: 'pedido(s) en el tablón', ordersPay: 'de pago',
		product: 'Producto', level: 'Nivel de empresa', batch: 'Hornada', bake: 'Cocción', price: 'Precio (fresco)', ingredients: 'Ingredientes', cost: 'Coste de ingredientes',
		ingredient: 'Ingrediente', wholesale: 'Precio al por mayor', usedIn: 'Se usa para',
	},
	de: {
		branch: 'Verbesserung', base: 'Basis', tier: 'Stufe', free: 'inklusive',
		ovens: 'Ofenfächer', display: 'Theke', reserve: 'Lager', traffic: 'Andrang', patience: 'Geduld', orders: 'Bestellungen',
		ovensUnit: 'Fach/Fächer', pieces: 'Stück', basket: 'max. Warenkorb', ingredientsUnit: 'Zutaten', trafficUnit: 'Wartezeit zwischen Kunden', patienceUnit: 'Geduld', ordersUnit: 'Bestellung(en) am Brett', ordersPay: 'Bezahlung',
		product: 'Produkt', level: 'Unternehmensstufe', batch: 'Backladung', bake: 'Backzeit', price: 'Preis (frisch)', ingredients: 'Zutaten', cost: 'Zutatenkosten',
		ingredient: 'Zutat', wholesale: 'Großhandelspreis', usedIn: 'Verwendet für',
	},
});

interface Ingredient { key: string; price: number }
interface Recipe { key: string; batch: number; bakeSeconds: number; price: number; level: number; ingredients: { key: string; count: number }[] }

const config = computed(() => getJobFile('bakery')?.config.economy?.value as Record<string, any> | undefined);
const hud = computed(() => getHud(locale.value).bakery ?? {});

const num = (n: number) => formatNumber(n, locale.value);
const pct = (n: number) => `${n >= 0 ? '+' : '−'}${formatNumber(Math.abs(n) * 100, locale.value, 0)} %`;
const productName = (key: string) => hud.value.products?.[key] ?? getHud('fr').bakery?.products?.[key] ?? key;
const ingredientName = (key: string) => hud.value.ingredients?.[key] ?? getHud('fr').bakery?.ingredients?.[key] ?? key;

const ingredients = computed<Ingredient[]>(() => config.value?.ingredients ?? []);
const recipes = computed<Recipe[]>(() => [...(config.value?.recipes ?? [])].sort((a: Recipe, b: Recipe) => a.level - b.level));

function recipeCost(recipe: Recipe): number {
	return recipe.ingredients.reduce((sum, i) => sum + i.count * (ingredients.value.find((g) => g.key === i.key)?.price ?? 0), 0);
}
function usedIn(key: string): string {
	return recipes.value.filter((r) => r.ingredients.some((i) => i.key === key)).map((r) => productName(r.key)).join(', ');
}

type Row = { label: string; tiers: { value: string; cost: number }[] };

const rows = computed<Row[]>(() => {
	const c = config.value;
	if (!c) return [];
	const tt = t.value;
	return [
		{ label: tt.ovens, tiers: (c.ovensLevels ?? []).map((l: any) => ({ value: `${l.ovens} ${tt.ovensUnit}`, cost: l.cost })) },
		{ label: tt.display, tiers: (c.displayLevels ?? []).map((l: any) => ({ value: `${num(l.capacity)} ${tt.pieces}, ${tt.basket} ${l.maxItems}`, cost: l.cost })) },
		{ label: tt.reserve, tiers: (c.reserveLevels ?? []).map((l: any) => ({ value: `${num(l.capacity)} ${tt.ingredientsUnit}`, cost: l.cost })) },
		{ label: tt.traffic, tiers: (c.trafficLevels ?? []).map((l: any) => ({ value: l.multiplier === 1 ? '—' : `${pct(l.multiplier - 1)} ${tt.trafficUnit}`, cost: l.cost })) },
		{ label: tt.patience, tiers: (c.patienceLevels ?? []).map((l: any) => ({ value: l.multiplier === 1 ? '—' : `${pct(l.multiplier - 1)} ${tt.patienceUnit}`, cost: l.cost })) },
		{
			label: tt.orders,
			tiers: (c.ordersLevels ?? []).map((l: any) => ({
				value: `${l.slots} ${tt.ordersUnit}${l.priceBonusPct ? `, +${num(l.priceBonusPct)} % ${tt.ordersPay}` : ''}`,
				cost: l.cost,
			})),
		},
	];
});
const tierCount = computed(() => Math.max(0, ...rows.value.map((r) => r.tiers.length)));
</script>

<template>
	<DataMissing v-if="!config" />
	<div v-else-if="props.table === 'recipes'" class="cpx-table-wrap">
		<table class="cpx-table">
			<thead>
				<tr>
					<th>{{ t.product }}</th>
					<th class="num">{{ t.level }}</th>
					<th class="num">{{ t.batch }}</th>
					<th class="num">{{ t.bake }}</th>
					<th class="num">{{ t.price }}</th>
					<th>{{ t.ingredients }}</th>
					<th class="num">{{ t.cost }}</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="r in recipes" :key="r.key">
					<td><strong>{{ productName(r.key) }}</strong></td>
					<td class="num">{{ r.level }}</td>
					<td class="num">{{ r.batch }} {{ t.pieces }}</td>
					<td class="num">{{ r.bakeSeconds }} s</td>
					<td class="num">{{ formatMoney(r.price, locale) }}</td>
					<td>{{ r.ingredients.map((i) => `${i.count} × ${ingredientName(i.key)}`).join(', ') }}</td>
					<td class="num">{{ formatMoney(recipeCost(r), locale) }}</td>
				</tr>
			</tbody>
		</table>
	</div>
	<div v-else-if="props.table === 'ingredients'" class="cpx-table-wrap">
		<table class="cpx-table">
			<thead>
				<tr>
					<th>{{ t.ingredient }}</th>
					<th class="num">{{ t.wholesale }}</th>
					<th>{{ t.usedIn }}</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="i in ingredients" :key="i.key">
					<td>{{ ingredientName(i.key) }}</td>
					<td class="num">{{ formatMoney(i.price, locale) }}</td>
					<td>{{ usedIn(i.key) }}</td>
				</tr>
			</tbody>
		</table>
	</div>
	<div v-else class="cpx-table-wrap">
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
</template>
