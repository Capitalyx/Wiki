import { defineConfig, type DefaultTheme, type LocaleSpecificConfig } from 'vitepress';
import type { Plugin } from 'vite';
import { slug } from 'github-slugger';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { LABELS, LOCALES, nav, sidebar, type LocaleKey } from './i18n';
import tailwindConfig from './tailwind.config';
import { WIKI_DATA_DIR } from './theme/data/paths';
// Script du mode Noël, décembre (pose <html data-season> avant le premier rendu), lu dans les sources du design system
import { seasonHeadScript } from '../node_modules/@capitalyx/design-system/src/season/season';

const DISCORD = 'https://discord.gg/NdWQ3XfFEn';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Design system : si ses sources sont disponibles (lien vers le dépôt local), on importe les composants
 * un par un (theme/designSystem.ts) au lieu du paquet compilé, qui embarque tiptap/ProseMirror.
 */
function designSystemAliases() {
	const root = designSystemRoot();
	const src = path.join(root, 'src/components');
	if (!fs.existsSync(path.join(src, 'CpxBadge.vue'))) return [];
	return [
		{ find: /^@capitalyx\/design-system$/, replacement: path.join(ROOT, '.vitepress/theme/designSystem.ts') },
		{ find: /^@capitalyx-ds-src\//, replacement: `${src}/` },
		// Même fichier que celui importé par CpxSeasonEffects : un seul état partagé
		{ find: /^@capitalyx-ds-season$/, replacement: path.join(root, 'src/season/season.ts') },
	];
}

/** Racine réelle du design system (lien symbolique vers le dépôt local, ou paquet installé). */
function designSystemRoot() {
	const pkg = path.join(ROOT, 'node_modules/@capitalyx/design-system');
	return fs.existsSync(pkg) ? fs.realpathSync(pkg) : pkg;
}

/**
 * Couleurs du mode Noël (--cpx-season-*) : reprises telles quelles de la feuille compilée du design system
 * (ses règles :root / :root[data-season=…]) et injectées dans le <head>. Le reste de cette feuille (preflight
 * Tailwind) n'est pas chargé : il casserait la remise à zéro de VitePress. Repli : or Capitalyx.
 */
function seasonVarsCss() {
	const fallback =
		':root{--cpx-season-300:240 196 133;--cpx-season-400:234 168 83;--cpx-season-500:228 142 41;--cpx-season-600:213 116 31;--cpx-season-700:178 89 26;--cpx-season-alt:185 50 53;--cpx-season-glow:rgba(228,142,41,.14)}';
	try {
		const css = fs.readFileSync(path.join(designSystemRoot(), 'dist/style.css'), 'utf8');
		const rules = css.match(/:root(?:\[data-season=['"]?\w+['"]?\])?\{[^}]*--cpx-season-[^}]*\}/g);
		return rules && rules.some((rule) => rule.includes("christmas")) ? rules.join('\n') : fallback;
	} catch {
		return fallback;
	}
}

/** `vitepress dev` : recharge les données (wikiData.data.ts) quand un fichier de wiki-data change. */
function wikiDataReload(): Plugin {
	return {
		name: 'cpx-wiki-data-reload',
		configureServer(server) {
			server.watcher.add(WIKI_DATA_DIR);
			server.watcher.on('all', (_event, file) => {
				if (!file.startsWith(WIKI_DATA_DIR)) return;
				for (const mod of server.moduleGraph.idToModuleMap.values()) {
					if (mod.id && /wikiData\.data\.ts/.test(mod.id)) server.moduleGraph.invalidateModule(mod);
				}
				server.ws.send({ type: 'full-reload' });
			});
		},
	};
}

function localeConfig(locale: LocaleKey): LocaleSpecificConfig<DefaultTheme.Config> & { label: string; lang: string } {
	const l = LABELS[locale];
	return {
		label: l.label,
		lang: l.lang,
		themeConfig: {
			...l.ui,
			nav: nav(locale),
			sidebar: sidebar(locale),
		},
	};
}

export default defineConfig({
	title: 'Capitalyx Wiki',
	description: 'Wiki officiel du serveur Capitalyx',
	srcDir: 'docs',
	outDir: 'dist',
	cleanUrls: true,
	lastUpdated: true,
	appearance: 'force-dark',
	// Une page docs/jobs/cab.md est publiée en /jobs/cab/ (dossier + index.html), comme sous Astro :
	// les anciennes URL et les liens existants restent valides.
	rewrites(id) {
		return id.endsWith('index.md') ? id : id.replace(/\.md$/, '/index.md');
	},
	sitemap: { hostname: 'https://wiki.capitalyx.fr' },
	head: [
		['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
		['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
		['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
		['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap' }],
		['meta', { name: 'theme-color', content: '#0b0d11' }],
		// Mode saison : couleurs puis saison active posées avant le premier rendu (pas de flash de couleurs)
		['style', { id: 'cpx-season-vars' }, seasonVarsCss()],
		['script', { id: 'cpx-season-init' }, seasonHeadScript],
	],
	markdown: {
		// Mêmes ancres que Starlight (github-slugger : accents conservés, ex. #véhicules)
		anchor: { slugify: (s: string) => slug(s) },
		// Sections en cartes, comme les CpxCard du panel : chaque titre h2 de premier niveau devient la barre de
		// titre d'une carte (<section class="cpx-section"><div class="cpx-section-head">h2</div><div
		// class="cpx-section-body">…), qui va jusqu'au h2 suivant. L'introduction avant le premier h2 reste libre.
		config: (md) => {
			md.core.ruler.push('cpx_sections', (state) => {
				const out: typeof state.tokens = [];
				let open = false;
				const html = (content: string) => {
					const token = new state.Token('html_block', '', 0);
					token.content = content;
					return token;
				};
				for (const token of state.tokens) {
					const h2 = token.tag === 'h2' && token.level === 0;
					if (h2 && token.type === 'heading_open') {
						out.push(html(`${open ? '</div></section>\n' : ''}<section class="cpx-section"><div class="cpx-section-head">\n`));
						open = true;
					}
					out.push(token);
					if (h2 && token.type === 'heading_close') out.push(html('</div><div class="cpx-section-body">\n'));
				}
				if (open) out.push(html('</div></section>\n'));
				state.tokens = out;
			});
		},
	},
	locales: Object.fromEntries(LOCALES.map((l) => [l, localeConfig(l)])),
	themeConfig: {
		// Logo de la barre du haut : posé par Layout.vue (slot nav-bar-title-before), logo de Noël en décembre
		siteTitle: 'Capitalyx',
		socialLinks: [{ icon: 'discord', link: DISCORD, ariaLabel: 'Discord' }],
		search: {
			provider: 'local',
			options: {
				locales: Object.fromEntries(
					LOCALES.map((l) => [l, { translations: LABELS[l].search }]),
				) as Record<string, Partial<DefaultTheme.LocalSearchOptions>>,
			},
		},
	},
	vite: {
		plugins: [wikiDataReload()],
		css: {
			postcss: { plugins: [tailwindcss(tailwindConfig), autoprefixer()] },
		},
		resolve: {
			alias: designSystemAliases(),
			// Le design system est un lien symbolique hors de node_modules : une seule instance de Vue
			dedupe: ['vue'],
		},
		ssr: {
			noExternal: ['@capitalyx/design-system'],
		},
		server: {
			allowedHosts: ['capitalyx.yazouv.lan'],
		},
	},
});
