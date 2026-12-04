// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://capitalyx.fr',
    build: {
      format: 'directory' // URLs propres (/guides/ au lieu de /guides.html)
    },
	vite: {
		server: {
			allowedHosts: ['capitalyx.yazouv.lan'],
		},
	},
	integrations: [
		starlight({
			title: 'Capitalyx Wiki',
			description: 'Wiki officiel du serveur Capitalyx',
			favicon: '/favicon.png',
			defaultLocale: 'root', // Français comme langue par défaut à la racine
			locales: {
				root: {
					label: 'Français',
					lang: 'fr',
				},
				en: {
					label: 'English',
					lang: 'en',
				},
				es: {
					label: 'Español',
					lang: 'es',
				},
				de: {
					label: 'Deutsch',
					lang: 'de',
				},
			},
			logo: {
				src: './src/assets/logo.png',
				alt: 'Capitalyx',
				replacesTitle: false,
			},
			social: [
				{
					icon: 'discord',
					label: 'Discord',
					href: 'https://discord.gg/NdWQ3XfFEn',
				},
			],
			sidebar: [
				{
					label: 'Accueil',
					translations: {
						en: 'Home',
						es: 'Inicio',
						de: 'Startseite',
					},
					link: '/',
				},
				{
					label: 'Règlement',
					translations: {
						en: 'Rules',
						es: 'Reglas',
						de: 'Regeln',
					},
					link: '/rules/',
				},
				{
					label: 'Guides',
					translations: {
						en: 'Guides',
						es: 'Guías',
						de: 'Anleitungen',
					},
					items: [
						{
							label: 'Guide Débutant',
							translations: {
								en: 'Beginner Guide',
								es: 'Guía para Principiantes',
								de: 'Einsteiger-Guide',
							},
							link: '/guides/',
						},
						{
							label: 'Progression',
							translations: {
								en: 'Progression',
								es: 'Progresión',
								de: 'Fortschritt',
							},
							link: '/guides/progression/',
						},
						{
							label: 'Argent',
							translations: {
								en: 'Money',
								es: 'Dinero',
								de: 'Geld',
							},
							link: '/guides/money/',
						},
						{
							label: 'Véhicules',
							translations: {
								en: 'Vehicles',
								es: 'Vehículos',
								de: 'Fahrzeuge',
							},
							link: '/guides/vehicles/',
						},
						{
							label: 'Interface',
							translations: {
								en: 'Interface',
								es: 'Interfaz',
								de: 'Benutzeroberfläche',
							},
							link: '/guides/interface/',
						},
						{
							label: 'Routier : recettes',
							translations: {
								en: 'Trucker: recipes',
								es: 'Camionero: recetas',
								de: 'LKW-Fahrer: Rezepte',
							},
							link: '/guides/trucker-recipes/',
						},
					],
				},
				{
					label: 'Métiers',
					translations: {
						en: 'Jobs',
						es: 'Trabajos',
						de: 'Berufe',
					},
					items: [{ autogenerate: { directory: 'jobs' } }],
				},
				{
					label: 'Commandes',
					translations: {
						en: 'Commands',
						es: 'Comandos',
						de: 'Befehle',
					},
					link: '/commands/',
				},
				{
					label: 'FAQ',
					translations: {
						en: 'FAQ',
						es: 'FAQ',
						de: 'FAQ',
					},
					link: '/faq/',
				},
			],
			customCss: [
				'./src/styles/custom.css',
			],
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;800&display=swap',
					},
				},
				{
					tag: 'script',
					attrs: { src: '/js/lightbox.js', defer: true },
				},
			],
		}),
	],
});
