<script setup lang="ts">
// Arbre de compétences (métier ou arbre global) : branches × rangs (niveau et coût de chaque nœud),
// palier de prestige, coût de réinitialisation, plafonds.
// Données : skilltrees.json (wiki-data, généré depuis le code du jeu) ; noms et effets : fichiers de langue
// du HUD (skillTree.json), donc les mêmes textes qu'en jeu.
import { computed } from 'vue';
import { getHud, useLocale, useT, useWikiData } from '../composables/useWiki';
import { fillTemplate, formatMoney, formatNumber, isRecord } from '../lib/format';
import type { SkillNode } from '../lib/types';
import DataMissing from './DataMissing.vue';

const props = defineProps<{ tree: 'police' | 'ems' | 'trucker' | 'player' }>();

const locale = useLocale();
const wiki = useWikiData();
const t = useT({
	fr: {
		branch: 'Branche', tier: 'Rang', level: 'niv.', globalLevel: 'niv. global', point: 'pt', points: 'pts', unlocks: 'Débloque',
		prestige: (lvl: string) => `palier de prestige, niveau ${lvl}, rang 3 des quatre branches`,
		sep: ' : ', reset: (n: string) => `Réinitialiser l'arbre coûte ${n} par point investi.`, caps: 'Plafonds',
	},
	en: {
		branch: 'Branch', tier: 'Tier', level: 'lvl', globalLevel: 'global lvl', point: 'pt', points: 'pts', unlocks: 'Unlocks',
		prestige: (lvl: string) => `prestige tier, level ${lvl}, tier 3 of all four branches`,
		sep: ': ', reset: (n: string) => `Resetting the tree costs ${n} per point spent.`, caps: 'Caps',
	},
	es: {
		branch: 'Rama', tier: 'Rango', level: 'niv.', globalLevel: 'niv. global', point: 'pt', points: 'pts', unlocks: 'Desbloquea',
		prestige: (lvl: string) => `nivel de prestigio, nivel ${lvl}, rango 3 de las cuatro ramas`,
		sep: ': ', reset: (n: string) => `Reiniciar el árbol cuesta ${n} por punto invertido.`, caps: 'Límites',
	},
	de: {
		branch: 'Zweig', tier: 'Rang', level: 'Lvl.', globalLevel: 'globales Lvl.', point: 'Pkt.', points: 'Pkt.', unlocks: 'Schaltet frei',
		prestige: (lvl: string) => `Prestige-Stufe, Level ${lvl}, Rang 3 aller vier Zweige`,
		sep: ': ', reset: (n: string) => `Das Zurücksetzen des Baums kostet ${n} pro investiertem Punkt.`, caps: 'Obergrenzen',
	},
});

const data = computed(() => wiki.skillTrees?.trees[props.tree]);
const hud = computed(() => getHud(locale.value).skillTree ?? {});
const hudFr = computed(() => getHud('fr').skillTree ?? {});
const treeText = computed(() => hud.value[props.tree] ?? hudFr.value[props.tree] ?? {});

const nodeName = (id: string) => treeText.value.nodes?.[id]?.name ?? hudFr.value[props.tree]?.nodes?.[id]?.name ?? id;
const branchName = (b: string) => treeText.value.branches?.[b] ?? b;

const vehicleLabel = (model: string) => wiki.vehicles?.vehicles.find((v) => v.model === model)?.label ?? model;

function effectText(key: string, value: number): string {
	const template: string | undefined = hud.value.effects?.[key] ?? hudFr.value.effects?.[key];
	const n = formatNumber(value, locale.value, 1);
	return template ? fillTemplate(template, { n }, value) : `${key} ${n}`;
}

function effects(node: SkillNode): string[] {
	const list = Object.entries(node.effects ?? {}).map(([k, v]) => effectText(k, v));
	if (node.vehicles?.length) list.push(`${t.value.unlocks}${t.value.sep}${node.vehicles.map(vehicleLabel).join(', ')}`);
	return list;
}

const levelLabel = computed(() => (props.tree === 'player' ? t.value.globalLevel : t.value.level));
const pts = (n: number) => `${n} ${n === 1 ? t.value.point : t.value.points}`;

const layout = computed(() => {
	const nodes = Object.entries(data.value?.nodes ?? {});
	const branches = [...new Set(nodes.map(([, n]) => n.branch).filter((b): b is string => !!b))].sort();
	const tierCount = Math.max(0, ...nodes.map(([, n]) => n.tier ?? 0));
	const rows = branches.map((b) => ({
		branch: b,
		cells: Array.from({ length: tierCount }, (_, i) => {
			const found = nodes.find(([, n]) => n.branch === b && n.tier === i + 1);
			return found ? { id: found[0], node: found[1] } : null;
		}),
	}));
	const prestige = nodes.filter(([, n]) => !n.branch).map(([id, node]) => ({ id, node }));
	return { rows, tierCount, prestige };
});

// Plafonds des bonus cumulés de l'arbre (arbres de métier ; ceux de l'arbre global sont dans playerXp.json)
const caps = computed<[string, number][]>(() => {
	const raw = data.value?.caps;
	if (!isRecord(raw)) return [];
	// Un plafond de 100 % (ex. risque de fuite) n'en est pas un : on ne l'affiche pas
	return Object.entries(raw).filter((e): e is [string, number] => typeof e[1] === 'number' && !(e[0].endsWith('Pct') && e[1] >= 100));
});
</script>

<template>
	<DataMissing v-if="!data" />
	<div v-else class="cpx-skill-tree">
		<div class="cpx-table-wrap">
			<table class="cpx-table">
				<thead>
					<tr>
						<th>{{ t.branch }}</th>
						<th v-for="i in layout.tierCount" :key="i">{{ t.tier }} {{ i }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="row in layout.rows" :key="row.branch">
						<td><strong>{{ branchName(row.branch) }}</strong></td>
						<td v-for="(cell, i) in row.cells" :key="i">
							<template v-if="cell">
								<span class="cpx-skill-name">{{ nodeName(cell.id) }}</span>
								<span class="cpx-skill-meta">{{ levelLabel }} {{ cell.node.level }} · {{ pts(cell.node.cost) }}</span>
								<span v-for="(e, j) in effects(cell.node)" :key="j" class="cpx-skill-effect">{{ e }}</span>
							</template>
							<template v-else>—</template>
						</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p v-for="p in layout.prestige" :key="p.id">
			<strong>{{ nodeName(p.id) }}</strong> ({{ t.prestige(String(p.node.level)) }}, {{ pts(p.node.cost) }}){{ t.sep }}{{ effects(p.node).join(', ') }}.
		</p>
		<ul>
			<li v-if="data.resetCostPerPoint">{{ t.reset(formatMoney(data.resetCostPerPoint, locale)) }}</li>
			<li v-if="caps.length">{{ t.caps }}{{ t.sep }}{{ caps.map(([k, v]) => effectText(k, v)).join(', ') }}.</li>
		</ul>
	</div>
</template>
