// Le registre npm privé de GitHub (@capitalyx) n'est pas joignable depuis le serveur : si le paquet
// @capitalyx/design-system n'a pas été installé depuis le registre, on le relie au dépôt local
// du design system (même principe que le panel). Lancé automatiquement après `bun install`.
import fs from 'node:fs';
import path from 'node:path';

const LOCAL_DS = process.env.CPX_DESIGN_SYSTEM_DIR || '/srv/fivem/datas/capitalyx-design-system';
const target = path.resolve('node_modules/@capitalyx/design-system');

if (fs.existsSync(path.join(target, 'package.json'))) {
	process.exit(0);
}
if (!fs.existsSync(path.join(LOCAL_DS, 'package.json'))) {
	console.warn(`[design-system] introuvable : ni installé, ni présent dans ${LOCAL_DS}`);
	process.exit(0);
}
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.rmSync(target, { recursive: true, force: true });
fs.symlinkSync(LOCAL_DS, target, 'dir');
console.log(`[design-system] node_modules/@capitalyx/design-system -> ${LOCAL_DS}`);
