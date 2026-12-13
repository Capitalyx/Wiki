// Chargeur VitePress des données générées par le serveur de jeu
// (node /srv/fivem/datas/tools/wiki-sync/generate.js → reports/wiki-data/*.json).
//
// Contrat : { job, generatedAt, liveAt?, config: { <clé>: { value, source: 'db'|'code', file?, dbUpdatedAt? } } }
// + fichiers spéciaux skilltrees.json ({ trees }) et vehicles.json ({ vehicles }).
//
// Tout ce que renvoie ce chargeur est publié dans le JavaScript du site : on retire ici les fichiers
// et champs réservés au staff ou à l'anti-triche, et les chemins de fichiers du serveur.
// Un fichier manquant ou illisible est ignoré : les composants affichent alors un repli.
import fs from 'node:fs';
import path from 'node:path';
import { defineLoader } from 'vitepress';
import { WIKI_DATA_DIR } from './paths';
import type { SkillTreesFile, VehiclesFile, WikiData, WikiFile } from '../lib/types';

/** Fichiers jamais publiés (réservés au staff). */
const EXCLUDED_FILES = new Set(['logs']);

/** Champs jamais publiés : <fichier>.<clé de config>.<chemin> (anti-triche, positions, champs obsolètes). */
const EXCLUDED_FIELDS: Record<string, string[]> = {
	afk: ['config.zone'],
	police: ['pricing.minPursuitMs'],
	gasStation: ['economy.minDeliverySeconds', 'economy.minVanDeliverySeconds', 'economy.vanCapacity'],
	casino: ['config.bigWinLog'],
};

function removePath(target: Record<string, unknown>, parts: string[]) {
	let node: unknown = target;
	for (let i = 0; i < parts.length - 1; i++) {
		if (!node || typeof node !== 'object') return;
		node = (node as Record<string, unknown>)[parts[i]];
	}
	if (node && typeof node === 'object') delete (node as Record<string, unknown>)[parts[parts.length - 1]];
}

function sanitizeConfigFile(name: string, raw: Record<string, any>): WikiFile {
	const config: WikiFile['config'] = {};
	for (const [key, entry] of Object.entries<Record<string, unknown>>(raw.config ?? {})) {
		config[key] = { value: structuredClone(entry?.value), source: typeof entry?.source === 'string' ? entry.source : undefined };
	}
	for (const field of EXCLUDED_FIELDS[name] ?? []) {
		const [key, ...rest] = field.split('.');
		const value = config[key]?.value;
		if (rest.length === 0) delete config[key];
		else if (value && typeof value === 'object') removePath(value as Record<string, unknown>, rest);
	}
	return { job: String(raw.job ?? name), generatedAt: String(raw.generatedAt ?? ''), liveAt: raw.liveAt ?? null, config };
}

function sanitizeSkillTrees(raw: Record<string, any>): SkillTreesFile {
	const trees: SkillTreesFile['trees'] = {};
	for (const [id, tree] of Object.entries<Record<string, any>>(raw.trees ?? {})) {
		const { file: _file, ...rest } = tree;
		trees[id] = rest as SkillTreesFile['trees'][string];
	}
	return { generatedAt: String(raw.generatedAt ?? ''), trees };
}

function sanitizeVehicles(raw: Record<string, any>): VehiclesFile {
	const vehicles = Array.isArray(raw.vehicles) ? raw.vehicles : [];
	return {
		generatedAt: String(raw.generatedAt ?? ''),
		vehicles: vehicles.map((v: Record<string, unknown>) => ({
			model: String(v.model),
			label: String(v.label ?? v.model),
			price: Number(v.price ?? 0),
			category: (v.category as string | null) ?? null,
			job: (v.job as string | null) ?? null,
			job_level: v.job_level == null ? null : Number(v.job_level),
		})),
	};
}

declare const data: WikiData;
export { data };

function listFiles(): string[] {
	try {
		return fs
			.readdirSync(WIKI_DATA_DIR)
			.filter((f) => f.endsWith('.json'))
			.sort()
			.map((f) => path.join(WIKI_DATA_DIR, f));
	} catch {
		return [];
	}
}

// Pas d'option `watch` : avec un motif absolu hors du projet, le build de VitePress tourne sans fin.
// Les fichiers sont lus directement ici ; en `vitepress dev`, le plugin wikiDataReload (config.mts)
// recharge la page quand un fichier change.
export default defineLoader({
	load(): WikiData {
		const files = listFiles();
		const result: WikiData = { files: {}, skillTrees: null, vehicles: null };
		for (const file of files) {
			const name = path.basename(file, '.json');
			if (EXCLUDED_FILES.has(name)) continue;
			let raw: Record<string, any>;
			try {
				raw = JSON.parse(fs.readFileSync(file, 'utf8'));
			} catch (error) {
				console.warn(`[wiki-data] ${name}.json illisible, ignoré : ${(error as Error).message}`);
				continue;
			}
			if (name === 'skilltrees') result.skillTrees = sanitizeSkillTrees(raw);
			else if (name === 'vehicles') result.vehicles = sanitizeVehicles(raw);
			else if (raw && typeof raw.config === 'object') result.files[name] = sanitizeConfigFile(name, raw);
		}
		if (files.length === 0) console.warn(`[wiki-data] aucun fichier dans ${WIKI_DATA_DIR} : les tableaux de données afficheront un repli.`);
		return result;
	},
});
