// Recherche locale du thème par défaut de VitePress (index généré au build), chargée à la première
// ouverture. Fichier JS : la vérification de types ne descend pas dans ce composant interne de VitePress.
export const loadSearchBox = () => import('vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue');
