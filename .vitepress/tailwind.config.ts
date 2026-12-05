// Tailwind 3 (version figée 3.4.x) avec le preset du design system Capitalyx.
// Pas de preflight : le thème par défaut de VitePress a déjà sa propre remise à zéro.
import type { Config } from 'tailwindcss';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import loadConfig from 'tailwindcss/loadConfig.js';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dsEntry = require.resolve('@capitalyx/design-system');
// Le preset est écrit en CommonJS dans un paquet "type": "module" : on le charge comme Tailwind le fait
// pour ses fichiers de config (jiti), et non avec require().
// Sources des composants du design system (lien local) : le wiki importe les .vue un par un (CpxSeasonEffects…)
const dsRoot = path.resolve(path.dirname(dsEntry), '..');
const dsSources = fs.existsSync(path.join(dsRoot, 'src/components')) ? [path.join(dsRoot, 'src/components/**/*.vue')] : [];
const preset = loadConfig(require.resolve('@capitalyx/design-system/preset'));

export default {
	presets: [preset],
	content: [
		path.join(root, '.vitepress/theme/**/*.{vue,ts}'),
		path.join(root, 'docs/**/*.md'),
		// Classes utilisées par les composants compilés du design system
		dsEntry,
		...dsSources,
	],
	corePlugins: { preflight: false },
	theme: { extend: {} },
	plugins: [],
} satisfies Config;
