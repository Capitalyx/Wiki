// Composants du design system utilisés par le wiki, importés un par un depuis les sources du design system
// (src/components/*.vue). Le build complet du paquet (dist/) embarque l'éditeur riche (tiptap/ProseMirror,
// ~400 Ko) que Rollup ne sait pas retirer. config.mts redirige `@capitalyx/design-system` vers ce fichier
// quand les sources sont présentes (lien local) ; sinon le paquet compilé est utilisé tel quel.
export { default as CpxBadge } from '@capitalyx-ds-src/CpxBadge.vue';
export { default as CpxButton } from '@capitalyx-ds-src/CpxButton.vue';
export { default as CpxInput } from '@capitalyx-ds-src/CpxInput.vue';
export { default as CpxSelect } from '@capitalyx-ds-src/CpxSelect.vue';
export { default as CpxSeasonEffects } from '@capitalyx-ds-src/CpxSeasonEffects.vue';
export { default as CpxChristmasGarland } from '@capitalyx-ds-src/CpxChristmasGarland.vue';
export { default as CpxChristmasOrnaments } from '@capitalyx-ds-src/CpxChristmasOrnaments.vue';
export { default as CpxSantaHat } from '@capitalyx-ds-src/CpxSantaHat.vue';
export { default as CpxSnowCap } from '@capitalyx-ds-src/CpxSnowCap.vue';
export { getSeasonForDate, seasonHeadScript, useSeason } from '@capitalyx-ds-season';
export type { CpxSeason } from '@capitalyx-ds-season';
