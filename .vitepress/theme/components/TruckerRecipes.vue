<script setup lang="ts">
// Guide des recettes du routier : matières premières, produits par rang, entrepôts, avec filtre par hub
// et recherche. Données : wiki-data/trucker.json (scopes trucker:industry et trucker:pricing).
// Libellés : fichiers de langue du HUD (capitalyxHud, trucker.json) ; un id absent reste affiché tel quel.
import { computed, ref } from 'vue';
import { CpxBadge, CpxButton, CpxInput, CpxSelect } from '@capitalyx/design-system';
import { getHud, getJobFile, useLocale, useT } from '../composables/useWiki';
import { NUMBER_LOCALES } from '../lib/format';
import DataMissing from './DataMissing.vue';

interface Product {
	tier: number;
	class: string;
	minLevel: number;
	source?: string;
	buyPrice?: number;
	sellPrice: number;
	refCost?: number;
	buyers: string[];
}
interface Recipe {
	factory: string;
	hub: string;
	inputs: Record<string, number>;
	output: number;
	feePerLot: number;
	secondsPerLot: number;
	minLevel: number;
}
interface TrailerClass {
	trailers: string[];
	fragile?: boolean;
	dangerous?: boolean;
}
interface Industry {
	storageBaseCapacity: number;
	storageUpgrades: { capacity: number; price: number }[];
	products: Record<string, Product>;
	recipes: Record<string, Recipe>;
	trailerClasses: Record<string, TrailerClass>;
}

const locale = useLocale();
const t = useT({
	fr: {
		loopTitle: 'La boucle',
		steps: [
			['Acheter', "Les matières premières s'achètent à leur hub source, à prix fixe, et vont dans votre entrepôt de ce hub."],
			['Transporter', 'Chargez une remorque au bureau et livrez-la dans un autre hub. Le fret est payé à chaque livraison, selon la distance et le remplissage.'],
			['Fabriquer', "À l'usine du hub de la recette : les entrées sont prises dans l'entrepôt du hub, frais et durée par lot. Le résultat va dans ce même entrepôt."],
			['Vendre', "Chaque produit se vend à prix fixe aux hubs acheteurs, depuis l'entrepôt de ce hub. Les matières premières se revendent moins cher qu'à l'achat."],
		],
		trailer: (n: string) => `Une remorque pleine = ${n} lots (plus avec l'arbre de compétences). Tous les prix sont donnés par lot.`,
		levelNote: "Le niveau requis est celui du métier de routier.",
		filterHub: 'Filtrer par hub', allHubs: 'Tous les hubs', search: 'Rechercher un produit…', reset: 'Effacer', none: 'Aucun produit ne correspond.',
		roleBuy: "S'achète ici", roleMake: 'Se fabrique ici', roleSell: 'Se vend ici',
		rawTitle: 'Matières premières', rawText: 'À acheter à leur hub source, puis à transformer dans une usine (ou à revendre).',
		colMaterial: 'Matière', colSource: 'Achat', colBuy: 'Prix / lot', colResale: 'Revente', colLevel: 'Niveau', colTrailer: 'Remorque', colUsedIn: 'Utilisée dans',
		tiers: [
			['Rang 1 · première transformation', 'Une matière première transformée en usine, près de sa source.'],
			['Rang 2 · produits élaborés', 'Assemblés à partir de produits de rang 1, souvent dans un autre hub.'],
			['Rang 3 · produits finis', 'Les chaînes les plus longues, et les marges les plus fortes.'],
		],
		level: 'Niveau', recipe: 'Recette', factory: 'Usine', fee: 'Frais / lot', time: 'Durée / lot', perTrailer: 'la remorque',
		sale: 'Vente / lot', refCost: 'Coût de réf.', margin: 'Marge de base', soldAt: 'Se vend à', usedIn: 'Utilisé dans',
		marginNote: "Coût de référence : prix d'achat des matières et frais de fabrication le long de la chaîne, sans le fret. La marge de base (vente − coût de référence) est multipliée en jeu par votre niveau de routier et l'arbre de compétences.",
		storageTitle: 'Entrepôts',
		storageText: (base: string, max: string) => `Un entrepôt par hub et par joueur : ${base} lots au départ, jusqu'à ${max} lots avec les agrandissements (achetés au bureau du hub). Un entrepôt plein bloque les achats jusqu'à une vente ou un chargement.`,
		colUpgrade: 'Agrandissement', colCapacity: 'Capacité ajoutée', colTotal: 'Capacité totale', colPrice: 'Prix',
	},
	en: {
		loopTitle: 'The loop',
		steps: [
			['Buy', 'Raw materials are bought at their source hub, at a fixed price, and go into your warehouse at that hub.'],
			['Haul', 'Load a trailer at the office and deliver it to another hub. Freight is paid on every delivery, based on distance and how full the trailer is.'],
			['Produce', "At the factory of the recipe's hub: inputs are taken from that hub's warehouse, with a fee and a duration per lot. The output goes into the same warehouse."],
			['Sell', "Each product sells at a fixed price at its buyer hubs, from that hub's warehouse. Raw materials resell for less than they cost."],
		],
		trailer: (n: string) => `A full trailer = ${n} lots (more with the skill tree). All prices are per lot.`,
		levelNote: 'The required level is your trucker job level.',
		filterHub: 'Filter by hub', allHubs: 'All hubs', search: 'Search a product…', reset: 'Clear', none: 'No product matches.',
		roleBuy: 'Bought here', roleMake: 'Made here', roleSell: 'Sold here',
		rawTitle: 'Raw materials', rawText: 'Buy them at their source hub, then process them in a factory (or resell them).',
		colMaterial: 'Material', colSource: 'Bought at', colBuy: 'Price / lot', colResale: 'Resale', colLevel: 'Level', colTrailer: 'Trailer', colUsedIn: 'Used in',
		tiers: [
			['Tier 1 · first processing', 'A raw material processed in a factory, near its source.'],
			['Tier 2 · manufactured goods', 'Made from tier 1 products, often in another hub.'],
			['Tier 3 · finished goods', 'The longest chains, and the highest margins.'],
		],
		level: 'Level', recipe: 'Recipe', factory: 'Factory', fee: 'Fee / lot', time: 'Time / lot', perTrailer: 'per trailer',
		sale: 'Sale / lot', refCost: 'Ref. cost', margin: 'Base margin', soldAt: 'Sold at', usedIn: 'Used in',
		marginNote: 'Reference cost: raw material prices and production fees along the chain, freight excluded. The base margin (sale − reference cost) is multiplied in game by your trucker level and the skill tree.',
		storageTitle: 'Warehouses',
		storageText: (base: string, max: string) => `One warehouse per hub and per player: ${base} lots to start, up to ${max} lots with expansions (bought at the hub office). A full warehouse blocks purchases until you sell or load.`,
		colUpgrade: 'Expansion', colCapacity: 'Added capacity', colTotal: 'Total capacity', colPrice: 'Price',
	},
	es: {
		loopTitle: 'El ciclo',
		steps: [
			['Comprar', 'Las materias primas se compran en su hub de origen, a precio fijo, y van a tu almacén de ese hub.'],
			['Transportar', 'Carga un remolque en la oficina y entrégalo en otro hub. El flete se paga en cada entrega, según la distancia y el llenado.'],
			['Fabricar', 'En la fábrica del hub de la receta: las entradas se toman del almacén del hub, con un coste y una duración por lote. El resultado va al mismo almacén.'],
			['Vender', 'Cada producto se vende a precio fijo en sus hubs compradores, desde el almacén de ese hub. Las materias primas se revenden por menos de lo que cuestan.'],
		],
		trailer: (n: string) => `Un remolque lleno = ${n} lotes (más con el árbol de habilidades). Todos los precios son por lote.`,
		levelNote: 'El nivel requerido es el del trabajo de camionero.',
		filterHub: 'Filtrar por hub', allHubs: 'Todos los hubs', search: 'Buscar un producto…', reset: 'Borrar', none: 'Ningún producto coincide.',
		roleBuy: 'Se compra aquí', roleMake: 'Se fabrica aquí', roleSell: 'Se vende aquí',
		rawTitle: 'Materias primas', rawText: 'Cómpralas en su hub de origen y transfórmalas en una fábrica (o revéndelas).',
		colMaterial: 'Materia', colSource: 'Compra', colBuy: 'Precio / lote', colResale: 'Reventa', colLevel: 'Nivel', colTrailer: 'Remolque', colUsedIn: 'Se usa en',
		tiers: [
			['Rango 1 · primera transformación', 'Una materia prima transformada en fábrica, cerca de su origen.'],
			['Rango 2 · productos elaborados', 'Fabricados con productos de rango 1, a menudo en otro hub.'],
			['Rango 3 · productos acabados', 'Las cadenas más largas y los márgenes más altos.'],
		],
		level: 'Nivel', recipe: 'Receta', factory: 'Fábrica', fee: 'Coste / lote', time: 'Duración / lote', perTrailer: 'el remolque',
		sale: 'Venta / lote', refCost: 'Coste de ref.', margin: 'Margen base', soldAt: 'Se vende en', usedIn: 'Se usa en',
		marginNote: 'Coste de referencia: precio de compra de las materias y costes de fabricación a lo largo de la cadena, sin el flete. El margen base (venta − coste de referencia) se multiplica en el juego por tu nivel de camionero y el árbol de habilidades.',
		storageTitle: 'Almacenes',
		storageText: (base: string, max: string) => `Un almacén por hub y por jugador: ${base} lotes al principio, hasta ${max} lotes con las ampliaciones (compradas en la oficina del hub). Un almacén lleno bloquea las compras hasta una venta o una carga.`,
		colUpgrade: 'Ampliación', colCapacity: 'Capacidad añadida', colTotal: 'Capacidad total', colPrice: 'Precio',
	},
	de: {
		loopTitle: 'Der Kreislauf',
		steps: [
			['Kaufen', 'Rohstoffe werden an ihrem Herkunfts-Hub zum Festpreis gekauft und landen in deinem Lager dieses Hubs.'],
			['Transportieren', 'Belade im Büro einen Anhänger und liefere ihn an einen anderen Hub. Die Fracht wird bei jeder Lieferung bezahlt, nach Entfernung und Füllstand.'],
			['Produzieren', 'In der Fabrik des Rezept-Hubs: Die Zutaten kommen aus dem Lager des Hubs, mit Kosten und Dauer pro Ladeeinheit. Das Ergebnis landet im selben Lager.'],
			['Verkaufen', 'Jedes Produkt wird zum Festpreis an seinen Abnehmer-Hubs verkauft, aus dem Lager dieses Hubs. Rohstoffe bringen beim Weiterverkauf weniger, als sie gekostet haben.'],
		],
		trailer: (n: string) => `Ein voller Anhänger = ${n} Ladeeinheiten (mehr mit dem Skilltree). Alle Preise gelten pro Ladeeinheit.`,
		levelNote: 'Das benötigte Level ist dein LKW-Fahrer-Level.',
		filterHub: 'Nach Hub filtern', allHubs: 'Alle Hubs', search: 'Produkt suchen…', reset: 'Zurücksetzen', none: 'Kein Produkt gefunden.',
		roleBuy: 'Hier kaufen', roleMake: 'Hier herstellen', roleSell: 'Hier verkaufen',
		rawTitle: 'Rohstoffe', rawText: 'Am Herkunfts-Hub kaufen, dann in einer Fabrik verarbeiten (oder weiterverkaufen).',
		colMaterial: 'Rohstoff', colSource: 'Kauf', colBuy: 'Preis / Einheit', colResale: 'Weiterverkauf', colLevel: 'Level', colTrailer: 'Anhänger', colUsedIn: 'Verwendet in',
		tiers: [
			['Stufe 1 · erste Verarbeitung', 'Ein Rohstoff, in einer Fabrik nahe seiner Quelle verarbeitet.'],
			['Stufe 2 · weiterverarbeitete Waren', 'Aus Produkten der Stufe 1 hergestellt, oft in einem anderen Hub.'],
			['Stufe 3 · Fertigwaren', 'Die längsten Ketten und die höchsten Margen.'],
		],
		level: 'Level', recipe: 'Rezept', factory: 'Fabrik', fee: 'Kosten / Einheit', time: 'Dauer / Einheit', perTrailer: 'pro Anhänger',
		sale: 'Verkauf / Einheit', refCost: 'Referenzkosten', margin: 'Grundmarge', soldAt: 'Verkauf in', usedIn: 'Verwendet in',
		marginNote: 'Referenzkosten: Rohstoffpreise und Produktionskosten entlang der Kette, ohne Fracht. Die Grundmarge (Verkauf − Referenzkosten) wird im Spiel mit deinem LKW-Fahrer-Level und dem Skilltree multipliziert.',
		storageTitle: 'Lager',
		storageText: (base: string, max: string) => `Ein Lager pro Hub und Spieler: ${base} Ladeeinheiten zu Beginn, bis zu ${max} mit Erweiterungen (im Büro des Hubs gekauft). Ein volles Lager blockiert Käufe, bis du verkaufst oder belädst.`,
		colUpgrade: 'Erweiterung', colCapacity: 'Zusätzliche Kapazität', colTotal: 'Gesamtkapazität', colPrice: 'Preis',
	},
});

const file = getJobFile('trucker');
const industry = computed(() => (file?.config.industry?.value ?? null) as Industry | null);
const trailerCapacity = computed(() => Number((file?.config.pricing?.value as { trailerCapacity?: number } | undefined)?.trailerCapacity ?? 20));

type HudGroup = 'hubs' | 'products' | 'factories' | 'classes' | 'flags';
function label(group: HudGroup, id: string): string {
	return getHud(locale.value).trucker?.[group]?.[id] ?? getHud('fr').trucker?.[group]?.[id] ?? id;
}

const num = (n: number) => n.toLocaleString(NUMBER_LOCALES[locale.value]);
const money = (n: number) => `${num(n)} $`;
const signed = (n: number) => `${n > 0 ? '+' : ''}${num(n)} $`;
function duration(seconds: number): string {
	const m = Math.floor(seconds / 60);
	const s = Math.round(seconds % 60);
	if (m === 0) return `${s} s`;
	return s === 0 ? `${m} min` : `${m} min ${String(s).padStart(2, '0')} s`;
}
const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const anchor = (id: string) => `produit-${id}`;

// Hubs dans l'ordre du jeu (CPX.Trucker.HubOrder), puis ceux qui n'y seraient pas
const HUB_ORDER = ['port', 'terminal', 'airport', 'sandy', 'grapeseed', 'paleto', 'quarry'];
const hubOptions = computed(() => {
	const ids = new Set<string>(HUB_ORDER);
	const ind = industry.value;
	if (ind) {
		for (const p of Object.values(ind.products)) {
			if (p.source) ids.add(p.source);
			p.buyers.forEach((b) => ids.add(b));
		}
		for (const r of Object.values(ind.recipes)) ids.add(r.hub);
	}
	return [{ value: '', label: t.value.allHubs }, ...[...ids].map((id) => ({ value: id, label: label('hubs', id) }))];
});

// « Utilisé dans » : recettes qui consomment chaque produit
const usedIn = computed(() => {
	const map: Record<string, string[]> = {};
	for (const [outId, recipe] of Object.entries(industry.value?.recipes ?? {})) {
		for (const inId of Object.keys(recipe.inputs)) (map[inId] ??= []).push(outId);
	}
	return map;
});

const classFlags = (cls: string) => industry.value?.trailerClasses[cls] ?? { trailers: [] };

// Filtres
const search = ref('');
const hub = ref<string | number>('');
const filtering = computed(() => search.value.trim() !== '' || hub.value !== '');

/** Rôles du produit dans le hub filtré : achat, fabrication, vente */
function roles(id: string, p: Product): ('buy' | 'make' | 'sell')[] {
	if (!hub.value) return [];
	const r: ('buy' | 'make' | 'sell')[] = [];
	if (p.source === hub.value) r.push('buy');
	if (industry.value?.recipes[id]?.hub === hub.value) r.push('make');
	if (p.buyers.includes(String(hub.value))) r.push('sell');
	return r;
}
function visible(id: string, p: Product): boolean {
	const query = normalize(search.value.trim());
	if (query && !normalize(`${label('products', id)} ${id}`).includes(query)) return false;
	return !hub.value || roles(id, p).length > 0;
}
const ROLE_VARIANT = { buy: 'info', make: 'primary', sell: 'success' } as const;
const roleLabel = (role: 'buy' | 'make' | 'sell') => ({ buy: t.value.roleBuy, make: t.value.roleMake, sell: t.value.roleSell })[role];

const raw = computed(() => Object.entries(industry.value?.products ?? {}).filter(([id, p]) => p.tier === 0 && visible(id, p)));
const tiers = computed(() =>
	[1, 2, 3].map((tier, i) => ({
		tier,
		title: t.value.tiers[i][0],
		text: t.value.tiers[i][1],
		products: Object.entries(industry.value?.products ?? {}).filter(([id, p]) => p.tier === tier && industry.value?.recipes[id] && visible(id, p)),
	})),
);
const shown = computed(() => raw.value.length + tiers.value.reduce((s, g) => s + g.products.length, 0));

function reset() {
	search.value = '';
	hub.value = '';
}
// Lien vers un produit masqué par les filtres : on les lève avant de suivre l'ancre
function followLink(id: string, event: MouseEvent) {
	const p = industry.value?.products[id];
	if (p && !visible(id, p)) {
		event.preventDefault();
		reset();
		setTimeout(() => {
			document.getElementById(anchor(id))?.scrollIntoView({ behavior: 'smooth' });
			history.replaceState(null, '', `#${anchor(id)}`);
		}, 0);
	}
}

const storage = computed(() => {
	const ind = industry.value;
	if (!ind) return { max: 0, upgrades: [] as { n: number; capacity: number; total: number; price: number }[] };
	let running = ind.storageBaseCapacity;
	const upgrades = ind.storageUpgrades.map((u, i) => {
		running += u.capacity;
		return { n: i + 1, capacity: u.capacity, total: running, price: u.price };
	});
	return { max: running, upgrades };
});
</script>

<template>
	<DataMissing v-if="!industry" />
	<div v-else class="tr-guide">
		<h2 id="boucle" tabindex="-1">{{ t.loopTitle }} <a class="header-anchor" href="#boucle" aria-hidden="true"></a></h2>
		<ol class="tr-steps">
			<li v-for="([title, text], i) in t.steps" :key="i">
				<span class="tr-step-num">{{ i + 1 }}</span>
				<strong>{{ title }}</strong>
				<span>{{ text }}</span>
			</li>
		</ol>
		<ul>
			<li>{{ t.trailer(num(trailerCapacity)) }}</li>
			<li>{{ t.levelNote }}</li>
		</ul>

		<div class="tr-filters" role="search">
			<CpxInput v-model="search" class="tr-search" type="search" :placeholder="t.search" :aria-label="t.search" />
			<div class="tr-hub">
				<CpxSelect v-model="hub" :options="hubOptions" placeholder="" :aria-label="t.filterHub" />
			</div>
			<CpxButton v-if="filtering" variant="ghost" size="sm" @click="reset">{{ t.reset }}</CpxButton>
		</div>
		<p v-if="shown === 0" class="tr-none">{{ t.none }}</p>

		<section v-show="raw.length > 0" class="tr-section">
			<h2 id="matieres-premieres" tabindex="-1">{{ t.rawTitle }} <a class="header-anchor" href="#matieres-premieres" aria-hidden="true"></a></h2>
			<p>{{ t.rawText }}</p>
			<div class="cpx-table-wrap">
				<table class="cpx-table tr-table">
					<thead>
						<tr>
							<th>{{ t.colMaterial }}</th>
							<th>{{ t.colSource }}</th>
							<th class="num">{{ t.colBuy }}</th>
							<th>{{ t.colResale }}</th>
							<th class="num">{{ t.colLevel }}</th>
							<th>{{ t.colTrailer }}</th>
							<th>{{ t.colUsedIn }}</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="[id, p] in raw" :id="anchor(id)" :key="id">
							<td>
								<strong>{{ label('products', id) }}</strong>
								<span class="tr-badges">
									<CpxBadge v-for="role in roles(id, p)" :key="role" :variant="ROLE_VARIANT[role]">{{ roleLabel(role) }}</CpxBadge>
								</span>
							</td>
							<td>{{ p.source ? label('hubs', p.source) : '—' }}</td>
							<td class="num">{{ p.buyPrice != null ? money(p.buyPrice) : '—' }}</td>
							<td>
								{{ money(p.sellPrice) }}
								<span v-if="p.buyers.length" class="tr-sub">{{ p.buyers.map((b) => label('hubs', b)).join(', ') }}</span>
							</td>
							<td class="num">{{ p.minLevel }}</td>
							<td>
								{{ label('classes', p.class) }}
								<span class="tr-badges">
									<CpxBadge v-if="classFlags(p.class).fragile" variant="warning">{{ label('flags', 'fragile') }}</CpxBadge>
									<CpxBadge v-if="classFlags(p.class).dangerous" variant="danger">{{ label('flags', 'dangerous') }}</CpxBadge>
								</span>
							</td>
							<td>
								<template v-if="(usedIn[id] ?? []).length">
									<template v-for="(u, i) in usedIn[id]" :key="u">
										<template v-if="i > 0">, </template>
										<a :href="`#${anchor(u)}`" @click="followLink(u, $event)">{{ label('products', u) }}</a>
									</template>
								</template>
								<template v-else>—</template>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>

		<section v-for="group in tiers" v-show="group.products.length > 0" :key="group.tier" class="tr-section">
			<h2 :id="`rang-${group.tier}`" tabindex="-1">{{ group.title }} <a class="header-anchor" :href="`#rang-${group.tier}`" aria-hidden="true"></a></h2>
			<p>{{ group.text }}</p>
			<div class="tr-cards">
				<article v-for="[id, p] in group.products" :id="anchor(id)" :key="id" class="tr-card">
					<header>
						<div class="tr-card-title">
							<h3>{{ label('products', id) }}</h3>
							<span class="tr-level">{{ t.level }} {{ Math.max(p.minLevel, industry.recipes[id].minLevel) }}</span>
						</div>
						<div class="tr-badges">
							<CpxBadge variant="secondary">{{ label('classes', p.class) }}</CpxBadge>
							<CpxBadge v-if="classFlags(p.class).fragile" variant="warning">{{ label('flags', 'fragile') }}</CpxBadge>
							<CpxBadge v-if="classFlags(p.class).dangerous" variant="danger">{{ label('flags', 'dangerous') }}</CpxBadge>
							<CpxBadge v-for="role in roles(id, p)" :key="role" :variant="ROLE_VARIANT[role]">{{ roleLabel(role) }}</CpxBadge>
						</div>
					</header>
					<div class="tr-recipe">
						<p class="tr-label">{{ t.recipe }}</p>
						<p class="tr-chain">
							<template v-for="([inId, qty], i) in Object.entries(industry.recipes[id].inputs)" :key="inId">
								<span v-if="i > 0" class="tr-plus">+</span>
								<a :href="`#${anchor(inId)}`" class="tr-chip" @click="followLink(inId, $event)">{{ num(qty) }} × {{ label('products', inId) }}</a>
							</template>
							<span class="tr-plus">→</span>
							<span class="tr-chip out">{{ num(industry.recipes[id].output) }} × {{ label('products', id) }}</span>
						</p>
						<dl class="tr-dl">
							<div class="wide">
								<dt>{{ t.factory }}</dt>
								<dd>{{ label('factories', industry.recipes[id].factory) }} · {{ label('hubs', industry.recipes[id].hub) }}</dd>
							</div>
							<div>
								<dt>{{ t.fee }}</dt>
								<dd>{{ money(industry.recipes[id].feePerLot) }}</dd>
							</div>
							<div>
								<dt>{{ t.time }}</dt>
								<dd>
									{{ duration(industry.recipes[id].secondsPerLot) }}
									<span class="tr-sub">{{ duration(industry.recipes[id].secondsPerLot * trailerCapacity) }} {{ t.perTrailer }}</span>
								</dd>
							</div>
						</dl>
					</div>
					<dl class="tr-dl tr-sale">
						<div>
							<dt>{{ t.sale }}</dt>
							<dd><strong>{{ money(p.sellPrice) }}</strong></dd>
						</div>
						<div>
							<dt>{{ t.refCost }}</dt>
							<dd>{{ p.refCost != null ? money(p.refCost) : '—' }}</dd>
						</div>
						<div>
							<dt>{{ t.margin }}</dt>
							<dd :class="{ pos: p.refCost != null && p.sellPrice - p.refCost > 0 }">{{ p.refCost != null ? signed(p.sellPrice - p.refCost) : '—' }}</dd>
						</div>
						<div class="full">
							<dt>{{ t.soldAt }}</dt>
							<dd>{{ p.buyers.length ? p.buyers.map((b) => label('hubs', b)).join(', ') : '—' }}</dd>
						</div>
						<div v-if="(usedIn[id] ?? []).length" class="full">
							<dt>{{ t.usedIn }}</dt>
							<dd>
								<template v-for="(u, i) in usedIn[id]" :key="u">
									<template v-if="i > 0">, </template>
									<a :href="`#${anchor(u)}`" @click="followLink(u, $event)">{{ label('products', u) }}</a>
								</template>
							</dd>
						</div>
					</dl>
				</article>
			</div>
		</section>

		<p class="tr-note">{{ t.marginNote }}</p>

		<h2 id="entrepots" tabindex="-1">{{ t.storageTitle }} <a class="header-anchor" href="#entrepots" aria-hidden="true"></a></h2>
		<p>{{ t.storageText(num(industry.storageBaseCapacity), num(storage.max)) }}</p>
		<div v-if="storage.upgrades.length" class="cpx-table-wrap">
			<table class="cpx-table">
				<thead>
					<tr>
						<th>{{ t.colUpgrade }}</th>
						<th class="num">{{ t.colCapacity }}</th>
						<th class="num">{{ t.colTotal }}</th>
						<th class="num">{{ t.colPrice }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="u in storage.upgrades" :key="u.n">
						<td>{{ u.n }}</td>
						<td class="num">+{{ num(u.capacity) }}</td>
						<td class="num">{{ num(u.total) }}</td>
						<td class="num">{{ money(u.price) }}</td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</template>
