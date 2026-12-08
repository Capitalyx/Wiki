// Coordonnées centralisées des points d'intérêt affichés sur les cartes
// interactives (InteractiveMap.astro), en pourcentage de l'image de fond
// (/public/assets/img/map/satellite.webp) : 0/0 en haut à gauche, 100/100 en
// bas à droite.
//
// Elles ont été estimées visuellement à partir des anciennes captures
// d'écran de mini-carte. Un seul fichier à corriger si un point est mal
// placé, quelle que soit la langue de la page qui l'affiche.

export interface MapCoord {
	x: number;
	y: number;
}

export const mapPoints = {
	mechanic: { x: 44.2, y: 78.2 },
	wastemanager: { x: 43, y: 79.9 },
	carrierPaleto: { x: 42.6, y: 17.9 },
	carrierTerminal: { x: 55.4, y: 93.6 },
	trainconductor: { x: 50.4, y: 83.4 },
	cab: { x: 53.2, y: 68.9 },
	busdriver: { x: 49.6, y: 72.6 },
	helicopter: { x: 40, y: 79.1 },
	emsSandyShores: { x: 60.7, y: 38 },
	emsPaletoBay: { x: 43.9, y: 16.8 },
	emsCentral: { x: 48.5, y: 79.3 },
	emsPillboxHill: { x: 48.8, y: 72.3 },
	emsMountZonah: { x: 42.4, y: 70.5 },
	// Points calculés depuis les coordonnées des blips du jeu (ajustement linéaire sur les points
	// ci-dessus, écart moyen < 0,5 %)
	policeMissionRow: { x: 49.6, y: 75.8 },
	policeSandyShores: { x: 60.8, y: 38 },
	policePaletoBay: { x: 42.3, y: 19.2 },
	minerQuarry: { x: 67.7, y: 45.3 },
	minerFoundry: { x: 54.6, y: 83.3 },
	gasStation: { x: 45.6, y: 81.7 },
	gasStationDepot: { x: 51.2, y: 43.3 },
	gasStationWarehouse: { x: 52.7, y: 76.1 },
	// Boulangerie (Little Seoul, emplacement pas définitif) et son fournisseur (La Mesa), même ajustement linéaire
	bakery: { x: 41.7, y: 75.9 },
	bakerySupplier: { x: 51.8, y: 78.1 },
} satisfies Record<string, MapCoord>;
