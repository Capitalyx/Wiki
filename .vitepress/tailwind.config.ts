// Tailwind 3 (version figée 3.4.x) avec le preset du design system Capitalyx.
// Pas de preflight : le thème par défaut de VitePress a déjà sa propre remise à zéro.
import type { Config } from 'tailwindcss';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import loadConfig from 'tailwindcss/loadConfig.js';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dsEntry = require.resolve('@capitalyx/design-system');
// Le preset est écrit en CommonJS dans un paquet "type": "module" : on le charge comme Tailwind le fait
// pour ses fichiers de config (jiti), et non avec require().
const preset = loadConfig(require.resolve('@capitalyx/design-system/preset'));

export default {
	presets: [preset],
	content: [
		path.join(root, '.vitepress/theme/**/*.{vue,ts}'),
		path.join(root, 'docs/**/*.md'),
		// Classes utilisées par les composants compilés du design system
		dsEntry,
	],
	corePlugins: { preflight: false },
	theme: { extend: {} },
	plugins: [],
} satisfies Config;
