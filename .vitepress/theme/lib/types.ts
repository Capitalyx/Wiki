// Types des données de jeu lues au build (voir data/wikiData.data.ts).
export type Locale = 'fr' | 'en' | 'es' | 'de';

export interface ConfigEntry {
	value: unknown;
	/** 'db' (valeur en base, modifiable au panel) ou 'code' (défaut du code) */
	source?: string;
}

export interface WikiFile {
	job: string;
	generatedAt: string;
	liveAt?: string | null;
	config: Record<string, ConfigEntry>;
}

export interface SkillNode {
	branch: string;
	tier: number;
	prereq: string | null;
	requiresAll: string[] | null;
	cost: number;
	level: number;
	effects: Record<string, number>;
	vehicles?: string[];
}

export interface SkillTree {
	resetCostPerPoint?: number;
	caps?: Record<string, number>;
	nodes: Record<string, SkillNode>;
}

export interface SkillTreesFile {
	generatedAt: string;
	trees: Record<string, SkillTree>;
}

export interface Vehicle {
	model: string;
	label: string;
	price: number;
	category: string | null;
	job: string | null;
	job_level: number | null;
}

export interface VehiclesFile {
	generatedAt: string;
	vehicles: Vehicle[];
}

export interface WikiData {
	files: Record<string, WikiFile>;
	skillTrees: SkillTreesFile | null;
	vehicles: VehiclesFile | null;
}

export type HudLocales = Record<
	Locale,
	{
		trucker: Record<string, Record<string, string>>;
		skillTree: Record<string, any>;
		bakery: Record<string, Record<string, string>>;
	}
>;
