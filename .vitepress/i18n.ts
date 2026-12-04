// Libellés traduits de l'interface (barre latérale, navigation, recherche, thème) pour les 4 langues.
// Le contenu des pages vit dans docs/ (fr à la racine, en/, es/, de/ en miroir).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DefaultTheme } from 'vitepress';

export type LocaleKey = 'root' | 'en' | 'es' | 'de';
export const LOCALES: LocaleKey[] = ['root', 'en', 'es', 'de'];

const FOOTER_LINKS = 'Capitalyx · <a href="https://discord.gg/NdWQ3XfFEn">Discord</a> · <a href="https://capitalyx.fr">capitalyx.fr</a>';

const DOCS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../docs');

interface Labels {
	lang: string;
	label: string;
	home: string;
	rules: string;
	guides: string;
	guideBeginner: string;
	guideProgression: string;
	guideMoney: string;
	guideVehicles: string;
	guideInterface: string;
	guideTruckerRecipes: string;
	jobs: string;
	commands: string;
	faq: string;
	ui: Partial<DefaultTheme.Config>;
	search: DefaultTheme.LocalSearchOptions['translations'];
}

export const LABELS: Record<LocaleKey, Labels> = {
	root: {
		lang: 'fr-FR',
		label: 'Français',
		home: 'Accueil',
		rules: 'Règlement',
		guides: 'Guides',
		guideBeginner: 'Guide Débutant',
		guideProgression: 'Progression',
		guideMoney: 'Argent',
		guideVehicles: 'Véhicules',
		guideInterface: 'Interface',
		guideTruckerRecipes: 'Routier : recettes',
		jobs: 'Métiers',
		commands: 'Commandes',
		faq: 'FAQ',
		ui: {
			footer: { message: 'Wiki officiel du serveur Capitalyx (GTA V, FiveM). Les tarifs suivent la configuration du serveur.', copyright: FOOTER_LINKS },
			outline: { label: 'Sur cette page', level: [2, 3] },
			docFooter: { prev: 'Page précédente', next: 'Page suivante' },
			lastUpdated: { text: 'Dernière mise à jour', formatOptions: { dateStyle: 'long' } },
			darkModeSwitchLabel: 'Thème',
			lightModeSwitchTitle: 'Passer au thème clair',
			darkModeSwitchTitle: 'Passer au thème sombre',
			sidebarMenuLabel: 'Menu',
			returnToTopLabel: 'Retour en haut',
			langMenuLabel: 'Changer de langue',
			skipToContentLabel: 'Aller au contenu',
			notFound: {
				title: 'PAGE INTROUVABLE',
				quote: "Cette page n'existe pas (ou plus). Revenez à l'accueil du wiki.",
				linkLabel: "Aller à l'accueil",
				linkText: "Retour à l'accueil",
			},
		},
		search: {
			button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
			modal: {
				displayDetails: 'Afficher la liste détaillée',
				resetButtonTitle: 'Effacer la recherche',
				backButtonTitle: 'Fermer la recherche',
				noResultsText: 'Aucun résultat pour',
				footer: { selectText: 'choisir', navigateText: 'naviguer', closeText: 'fermer' },
			},
		},
	},
	en: {
		lang: 'en-US',
		label: 'English',
		home: 'Home',
		rules: 'Rules',
		guides: 'Guides',
		guideBeginner: 'Beginner Guide',
		guideProgression: 'Progression',
		guideMoney: 'Money',
		guideVehicles: 'Vehicles',
		guideInterface: 'Interface',
		guideTruckerRecipes: 'Trucker: recipes',
		jobs: 'Jobs',
		commands: 'Commands',
		faq: 'FAQ',
		ui: {
			footer: { message: 'Official wiki of the Capitalyx server (GTA V, FiveM). Rates follow the server configuration.', copyright: FOOTER_LINKS },
			outline: { label: 'On this page', level: [2, 3] },
			docFooter: { prev: 'Previous page', next: 'Next page' },
			lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'long' } },
			darkModeSwitchLabel: 'Theme',
			sidebarMenuLabel: 'Menu',
			returnToTopLabel: 'Back to top',
			langMenuLabel: 'Change language',
			skipToContentLabel: 'Skip to content',
			notFound: {
				title: 'PAGE NOT FOUND',
				quote: 'This page does not exist (anymore). Head back to the wiki home.',
				linkLabel: 'Go to home',
				linkText: 'Back to home',
			},
		},
		search: {
			button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
			modal: {
				displayDetails: 'Display detailed list',
				resetButtonTitle: 'Clear search',
				backButtonTitle: 'Close search',
				noResultsText: 'No results for',
				footer: { selectText: 'select', navigateText: 'navigate', closeText: 'close' },
			},
		},
	},
	es: {
		lang: 'es-ES',
		label: 'Español',
		home: 'Inicio',
		rules: 'Reglas',
		guides: 'Guías',
		guideBeginner: 'Guía para Principiantes',
		guideProgression: 'Progresión',
		guideMoney: 'Dinero',
		guideVehicles: 'Vehículos',
		guideInterface: 'Interfaz',
		guideTruckerRecipes: 'Camionero: recetas',
		jobs: 'Trabajos',
		commands: 'Comandos',
		faq: 'FAQ',
		ui: {
			footer: { message: 'Wiki oficial del servidor Capitalyx (GTA V, FiveM). Las tarifas siguen la configuración del servidor.', copyright: FOOTER_LINKS },
			outline: { label: 'En esta página', level: [2, 3] },
			docFooter: { prev: 'Página anterior', next: 'Página siguiente' },
			lastUpdated: { text: 'Última actualización', formatOptions: { dateStyle: 'long' } },
			darkModeSwitchLabel: 'Tema',
			sidebarMenuLabel: 'Menú',
			returnToTopLabel: 'Volver arriba',
			langMenuLabel: 'Cambiar idioma',
			skipToContentLabel: 'Ir al contenido',
			notFound: {
				title: 'PÁGINA NO ENCONTRADA',
				quote: 'Esta página no existe (o ya no existe). Vuelve al inicio del wiki.',
				linkLabel: 'Ir al inicio',
				linkText: 'Volver al inicio',
			},
		},
		search: {
			button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
			modal: {
				displayDetails: 'Mostrar lista detallada',
				resetButtonTitle: 'Borrar búsqueda',
				backButtonTitle: 'Cerrar búsqueda',
				noResultsText: 'Sin resultados para',
				footer: { selectText: 'elegir', navigateText: 'navegar', closeText: 'cerrar' },
			},
		},
	},
	de: {
		lang: 'de-DE',
		label: 'Deutsch',
		home: 'Startseite',
		rules: 'Regeln',
		guides: 'Anleitungen',
		guideBeginner: 'Einsteiger-Guide',
		guideProgression: 'Fortschritt',
		guideMoney: 'Geld',
		guideVehicles: 'Fahrzeuge',
		guideInterface: 'Benutzeroberfläche',
		guideTruckerRecipes: 'LKW-Fahrer: Rezepte',
		jobs: 'Berufe',
		commands: 'Befehle',
		faq: 'FAQ',
		ui: {
			footer: { message: 'Offizielles Wiki des Capitalyx-Servers (GTA V, FiveM). Die Tarife folgen der Serverkonfiguration.', copyright: FOOTER_LINKS },
			outline: { label: 'Auf dieser Seite', level: [2, 3] },
			docFooter: { prev: 'Vorherige Seite', next: 'Nächste Seite' },
			lastUpdated: { text: 'Zuletzt aktualisiert', formatOptions: { dateStyle: 'long' } },
			darkModeSwitchLabel: 'Design',
			sidebarMenuLabel: 'Menü',
			returnToTopLabel: 'Nach oben',
			langMenuLabel: 'Sprache ändern',
			skipToContentLabel: 'Zum Inhalt springen',
			notFound: {
				title: 'SEITE NICHT GEFUNDEN',
				quote: 'Diese Seite existiert nicht (mehr). Zurück zur Startseite des Wikis.',
				linkLabel: 'Zur Startseite',
				linkText: 'Zurück zur Startseite',
			},
		},
		search: {
			button: { buttonText: 'Suchen', buttonAriaLabel: 'Suchen' },
			modal: {
				displayDetails: 'Detaillierte Liste anzeigen',
				resetButtonTitle: 'Suche löschen',
				backButtonTitle: 'Suche schließen',
				noResultsText: 'Keine Ergebnisse für',
				footer: { selectText: 'auswählen', navigateText: 'navigieren', closeText: 'schließen' },
			},
		},
	},
};

/** Préfixe d'URL d'une langue ('' pour le français, à la racine). */
export const prefix = (locale: LocaleKey) => (locale === 'root' ? '' : `/${locale}`);

/** Titre (frontmatter `title`) d'une page Markdown. */
function readTitle(file: string): string {
	const src = fs.readFileSync(file, 'utf8');
	const match = src.match(/^---\n[\s\S]*?^title:\s*(.+)$/m);
	return match ? match[1].trim().replace(/^(['"])(.*)\1$/, '$2') : path.basename(file, '.md');
}

/** Pages métiers d'une langue (docs/<langue>/jobs/*.md, hors index), triées par nom de fichier. */
function jobItems(locale: LocaleKey): DefaultTheme.SidebarItem[] {
	const dir = path.join(DOCS, locale === 'root' ? '' : locale, 'jobs');
	return fs
		.readdirSync(dir)
		.filter((f) => f.endsWith('.md') && f !== 'index.md')
		.sort()
		.map((f) => ({ text: readTitle(path.join(dir, f)), link: `${prefix(locale)}/jobs/${f.replace(/\.md$/, '')}/` }));
}

export function sidebar(locale: LocaleKey): DefaultTheme.SidebarItem[] {
	const l = LABELS[locale];
	const p = prefix(locale);
	return [
		{ text: l.home, link: `${p}/` },
		{ text: l.rules, link: `${p}/rules/` },
		{
			text: l.guides,
			items: [
				{ text: l.guideBeginner, link: `${p}/guides/` },
				{ text: l.guideProgression, link: `${p}/guides/progression/` },
				{ text: l.guideMoney, link: `${p}/guides/money/` },
				{ text: l.guideVehicles, link: `${p}/guides/vehicles/` },
				{ text: l.guideInterface, link: `${p}/guides/interface/` },
				{ text: l.guideTruckerRecipes, link: `${p}/guides/trucker-recipes/` },
			],
		},
		{
			text: l.jobs,
			link: `${p}/jobs/`,
			collapsed: false,
			items: jobItems(locale),
		},
		{ text: l.commands, link: `${p}/commands/` },
		{ text: l.faq, link: `${p}/faq/` },
	];
}

export function nav(locale: LocaleKey): DefaultTheme.NavItem[] {
	const l = LABELS[locale];
	const p = prefix(locale);
	return [
		{ text: l.guides, link: `${p}/guides/`, activeMatch: `^${p}/guides/` },
		{ text: l.jobs, link: `${p}/jobs/`, activeMatch: `^${p}/jobs/` },
		{ text: l.commands, link: `${p}/commands/` },
		{ text: l.faq, link: `${p}/faq/` },
	];
}
