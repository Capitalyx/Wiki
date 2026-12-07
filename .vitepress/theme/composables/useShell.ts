// Données de l'habillage « launcher » : rubriques du rail, pages d'une rubrique, langues, page courante.
// Tout vient de la config du site (themeConfig.sidebar par langue, écrite dans .vitepress/i18n.ts).
import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';
import type { DefaultTheme } from 'vitepress';

export type RailKey = 'home' | 'guides' | 'jobs' | 'commands' | 'rules' | 'faq';

const RAIL_ORDER: RailKey[] = ['home', 'guides', 'jobs', 'commands', 'rules', 'faq'];

export interface ShellLink {
	text: string;
	link: string;
}

export interface RailItem extends ShellLink {
	key: RailKey;
	/** Pages de la rubrique (guides, métiers), pour la bande de navigation des pages */
	children: ShellLink[];
}

/** Langues du wiki : clé de config, préfixe d'URL et code court affiché. */
export const LANGS = [
	{ key: 'root', prefix: '', code: 'FR', label: 'Français' },
	{ key: 'en', prefix: '/en', code: 'EN', label: 'English' },
	{ key: 'es', prefix: '/es', code: 'ES', label: 'Español' },
	{ key: 'de', prefix: '/de', code: 'DE', label: 'Deutsch' },
] as const;

/** Chemin sans langue ni .html : `/en/jobs/cab.html` → `/jobs/cab/`. */
export function stripLocale(path: string): string {
	let p = path.replace(/\.html$/, '/').replace(/index\/$/, '');
	p = p.replace(/^\/(en|es|de)(?=\/|$)/, '');
	if (!p.startsWith('/')) p = `/${p}`;
	return p;
}

function normalize(path: string): string {
	const p = stripLocale(path);
	return p.endsWith('/') ? p : `${p}/`;
}

function railKey(path: string): RailKey {
	const p = stripLocale(path);
	if (p.startsWith('/guides')) return 'guides';
	if (p.startsWith('/jobs')) return 'jobs';
	if (p.startsWith('/commands')) return 'commands';
	if (p.startsWith('/rules')) return 'rules';
	if (p.startsWith('/faq')) return 'faq';
	return 'home';
}

export function useShell() {
	const { theme, localeIndex } = useData();
	const route = useRoute();

	const lang = computed(() => LANGS.find((l) => l.key === localeIndex.value) ?? LANGS[0]);

	/** Rubriques du rail, dans l'ordre de la barre latérale de la config. */
	const items = computed<RailItem[]>(() => {
		const sidebar = (theme.value.sidebar ?? []) as DefaultTheme.SidebarItem[];
		const out: RailItem[] = [];
		for (const entry of sidebar) {
			const children = (entry.items ?? []).filter((i): i is ShellLink => !!i.link && !!i.text) as ShellLink[];
			const link = entry.link ?? children[0]?.link;
			if (!link || !entry.text) continue;
			out.push({ key: railKey(link), text: entry.text, link, children });
		}
		return out.sort((a, b) => RAIL_ORDER.indexOf(a.key) - RAIL_ORDER.indexOf(b.key));
	});

	const current = computed(() => railKey(route.path));
	const section = computed(() => items.value.find((i) => i.key === current.value));

	/** Pages sœurs de la page courante (même rubrique), avec la page active. */
	const siblings = computed(() => {
		const s = section.value;
		if (!s || s.children.length === 0) return [];
		const here = normalize(route.path);
		return s.children.map((c) => ({ ...c, active: normalize(c.link) === here }));
	});

	/** Lien de la même page dans une autre langue (arborescences identiques). */
	function localeLink(prefix: string) {
		return `${prefix}${stripLocale(route.path)}`;
	}

	function isActive(item: RailItem) {
		return item.key === current.value;
	}

	return { items, current, section, siblings, lang, localeLink, isActive };
}
