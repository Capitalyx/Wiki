<div align="center">

# Capitalyx Wiki

**Le wiki officiel du serveur Capitalyx** : https://wiki.capitalyx.fr

[![VitePress](https://img.shields.io/badge/VitePress-1.6-646CFF?logo=vitepress&logoColor=white)](https://vitepress.dev)
[![Vue](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://v3.tailwindcss.com)

</div>

---

Site statique en **4 langues** (français à la racine, `en/`, `es/`, `de/`), construit avec
[VitePress](https://vitepress.dev) et habillé avec le **design system Capitalyx**
(`@capitalyx/design-system` : composants Vue `Cpx*`, preset Tailwind 3, palette or/rouge, surfaces sombres,
police Roboto), comme le panel et le HUD du jeu. Les tarifs, niveaux, arbres de compétences et véhicules sont
**lus au build dans les données générées par le serveur de jeu** : ils suivent la configuration du serveur
sans toucher au Markdown.

## Structure

```
Wiki/
├── docs/                              # Tout le contenu (srcDir de VitePress)
│   ├── index.md                       # Accueil (layout: home, frontmatter cpxHero + banner → HomeHero.vue)
│   ├── rules.md  commands.md  faq.md
│   ├── guides/                        # index.md (débutant), progression, money, vehicles, interface, trucker-recipes
│   ├── jobs/                          # index.md (grille) + une page par métier (busdriver.md, cab.md…)
│   ├── en/  es/  de/                  # Miroir exact (même arborescence, mêmes noms de fichiers)
│   └── public/                        # Fichiers statiques : favicon.png, logo.png, assets/img/…
├── .vitepress/
│   ├── config.mts                     # Site : langues, URL, recherche locale, Vite (Tailwind/PostCSS)
│   ├── i18n.ts                        # Libellés traduits : rubriques du rail (themeConfig.sidebar), recherche
│   ├── tailwind.config.ts             # Tailwind 3.4 + preset du design system (sans preflight)
│   └── theme/
│       ├── index.ts                   # Thème par défaut étendu + composants globaux utilisables dans le Markdown
│       ├── Layout.vue                 # Mise en page sur mesure : rail, barre du haut, article + sommaire, pager, recherche, Noël
│       ├── style/shell.css            # Style de la mise en page (rail, barre du haut, article, sommaire, accueil, mobile)
│       ├── style/main.css             # Thème « HUD » : variables (marque or + accent de Noël en décembre), tableaux, cartes, encadrés…
│       ├── components/                # Composants Vue (voir plus bas)
│       ├── composables/useWiki.ts     # Langue courante, accès aux données
│       ├── lib/                       # types.ts, format.ts (nombres, $), labels.ts (libellés des paramètres)
│       └── data/
│           ├── wikiData.data.ts       # Chargeur : reports/wiki-data/*.json
│           ├── hudLocales.data.ts     # Chargeur : noms affichés en jeu (fichiers de langue du HUD)
│           ├── paths.ts               # Emplacements des données (surchargés par variables d'environnement)
│           ├── mapPoints.ts           # Points des cartes interactives (en % de l'image)
│           └── jobVehicles.ts         # Repli si vehicles.json manque
├── scripts/link-design-system.mjs     # postinstall : lien vers le design system local
└── package.json
```

### URL

Une page `docs/jobs/cab.md` est publiée en `/jobs/cab/` (`dist/jobs/cab/index.html`) grâce aux `rewrites`
de `config.mts` : mêmes URL qu'avant la migration depuis Astro/Starlight. Les ancres des titres sont calculées
comme sous Starlight (github-slugger, accents conservés : `#véhicules`).

Les rubriques du rail (et leurs pages) sont définies dans `.vitepress/i18n.ts` (`sidebar`). Les métiers y sont listés automatiquement :
chaque fichier de `docs/<langue>/jobs/` (hors `index.md`), dans l'ordre des noms de fichiers, avec le `title`
de la page.

## Composants utilisables dans le Markdown

Déclarés globalement dans `.vitepress/theme/index.ts`. Dans un `.md`, laisser une ligne vide après la
balise ouvrante et avant la balise fermante pour que le contenu soit lu comme du Markdown, et ne pas
l'indenter.

| Composant | Rôle |
|-----------|------|
| `<Aside type="note\|tip\|caution\|danger" title="…">` | Encadré (titre par défaut traduit) |
| `<CardGrid>` / `<Card title="…" icon="…">` / `<LinkCard title description href icon?>` / `<Steps>` | Mise en page (accueil, guides) ; `LinkCard` avec `icon` (voir `ContentIcon.vue`) = grande tuile |
| `<JobCard icon title description href>` | Tuile de la grille des métiers (`icon` = `bus`, `taxi`, `police`… voir `JobIcon.vue`), capture en fond si le métier en a une (`lib/jobs.ts`) |
| `<JobValue job="ems" path="pricing.baseFare" format="money" />` | Une valeur de wiki-data dans le texte. `format` : `number`, `money`, `mult`, `pct`, `sec`, `percentOf1`, `reduction`, `minutes`, `hours`. `job="skilltrees"` lit `skilltrees.json` (`path="police.resetCostPerPoint"`) |
| `<JobPricingTable job="taxi" :hide="['…']" :sections="['pricing']" />` | Toute la configuration d'un métier, en tableaux |
| `<JobPaySummary job="bus" vehicle="owned\|none\|level" />` | Règles de paie communes |
| `<JobVehicles job="police" :bonus="false" />` | Véhicules du concessionnaire (vehicles.json) + bonus de paie + compétence requise |
| `<SkillTreeTable tree="police\|ems\|trucker\|player" />` | Arbre de compétences (skilltrees.json + noms et effets du HUD) |
| `<GasStationTables table="upgrades\|products" />` | Améliorations et boutique de la station-service |
| `<TruckerRecipes />` | Guide des recettes du routier (filtre par hub, recherche) |
| `<InteractiveMap :markers="[{ point: 'cab', label: '…' }]" height="420px" />` | Carte Leaflet (chargée côté navigateur seulement). `?mapDebug=1` dans l'URL affiche les coordonnées d'un clic |
| `<Carousel :slides="[{ src, alt, caption }]" />` | Carrousel d'images |

Les images du contenu s'ouvrent en grand au clic (lightbox du Layout).

## Données du jeu

Générées sur le serveur par `node /srv/fivem/datas/tools/wiki-sync/generate.js` dans :

```
/srv/fivem/datas/reports/wiki-data/*.json
```

- **Fichiers de configuration** (`bus.json`, `police.json`, `realEstate.json`, `playerXp.json`…) :
  `{ job, generatedAt, liveAt, config: { <clé>: { value, source: 'db'|'code', file, dbUpdatedAt? } } }`.
- **`skilltrees.json`** : `{ generatedAt, trees: { <arbre>: { resetCostPerPoint, caps?, nodes } } }`.
- **`vehicles.json`** : `{ generatedAt, vehicles: [{ model, label, price, category, job, job_level }] }`.

Ces fichiers **ne sont pas dans ce dépôt** et ne doivent jamais y être copiés. Le chargeur
`.vitepress/theme/data/wikiData.data.ts` les lit au build. Tout ce qu'il renvoie est publié dans le
JavaScript du site : il écarte donc `logs.json` (réservé au staff), les chemins de fichiers du serveur
(`file`) et les champs d'anti-triche ou de position listés dans `EXCLUDED_FIELDS`. **Tout nouveau champ
sensible doit y être ajouté.**

Un fichier absent n'empêche pas le build : les composants affichent un message de repli et `<JobValue>`
affiche « — » (avec un avertissement dans la console du build).

Les noms affichés en jeu (produits, usines et hubs du routier, nœuds et effets des arbres) sont lus dans
`/srv/fivem/datas/[CORE]/capitalyxHud/html/src/locales/<langue>/` (`hudLocales.data.ts`).

Variables d'environnement facultatives : `CPX_WIKI_DATA_DIR`, `CPX_HUD_LOCALES_DIR`.

Le chargeur n'utilise pas l'option `watch` de VitePress (avec un motif absolu hors du projet, le build ne
se termine pas) : en `bun run dev`, le plugin `cpx-wiki-data-reload` de `config.mts` recharge la page quand un
fichier de données change.

Prérequis : l'utilisateur qui build (`arkyan`) doit être dans le groupe `equipe` (lecture de ces dossiers).

## Installation

```bash
bun install          # installe les dépendances, puis relie le design system (postinstall)
bun run dev          # serveur de développement (http://localhost:5173)
bun run check        # vérification des types (vue-tsc)
bun run build        # site statique dans dist/
bun run preview      # aperçu du build
```

### Design system

Le paquet `@capitalyx/design-system` est publié sur le registre npm privé de GitHub, **injoignable depuis le
serveur**. Il est déclaré en `optionalDependencies` (`^1.0.0`) : si le registre ne répond pas, l'installation
continue et `scripts/link-design-system.mjs` (postinstall) crée le lien

```
node_modules/@capitalyx/design-system -> /srv/fivem/datas/capitalyx-design-system
```

(même montage que le panel ; autre emplacement : variable `CPX_DESIGN_SYSTEM_DIR`). Le build utilise
`dist/` du design system (composants compilés) et son preset Tailwind ; s'il est modifié, le reconstruire
dans son propre dépôt (`npm run build`).

Tailwind reste en **3.4.x** (preset du design system), via PostCSS, sans preflight (le thème de VitePress a
sa propre remise à zéro).

### Mise en page et mode Noël

- **Mise en page** (`Layout.vue`, `components/shell/`, `style/shell.css`) : le Layout du thème par défaut
  n'est plus rendu (on garde ses styles `vp-doc` et sa recherche locale, `VPLocalSearchBox`). Autour : rail
  d'icônes à gauche (`AppRail.vue` : rubriques lues dans `themeConfig.sidebar` de la langue, recherche, langue
  avec drapeaux SVG `LangFlag.vue`, Discord ; barre d'onglets en bas sous 900 px) et barre du haut
  (`TopBar.vue` : fil d'Ariane, recherche Ctrl K ou `/`). Dedans, même style que le panel (panel.capitalyx.fr) :
  couleurs `#0f1115` / `#15171c` / `#1a1c23`, Roboto, en-tête de page comme `PageHeader` (`PageHero.vue`, plus
  une ligne de repères pour un métier), sections h2 en cartes comme `CpxCard` (plugin Markdown de `config.mts`),
  tableaux comme `.data-table`, sommaire en marge droite au-delà de 1320 px (`OnThisPage.vue`), pager
  précédent/suivant dans la rubrique. Pas d'ornements « HUD » (néons, coins, grille, capitales espacées).
- **Icônes des métiers** (`docs/public/job-icons/<icône>.svg`, composant `JobIcon.vue`) : petits dessins SVG
  dans le style du logo (`viewBox 0 0 256 256`) : écusson hexagonal (liseré doré, bande noire, ciel orange avec
  silhouette de ville, sol rouge) et objet en aplats (une ombre, un reflet) cerné de noir, couleurs du logo
  uniquement (doré, crème, rouge, vert, noir). Générées par `python3 scripts/job-icons.py build` : ne pas éditer les
  SVG à la main. Chaque objet est mis à l'échelle dans la même zone sûre et posé sur la même ligne de sol, d'après
  ses mesures dans `scripts/job-icons.bboxes.json` (à refaire avec `measure` dans un navigateur si un dessin change) ; après une régénération, changer `ICONS_VERSION` dans `JobIcon.vue` (les SVG gardent leur nom
  et sont mis en cache 4 h par Cloudflare). Affichées en grand sur les cartes de métiers et les tuiles de l'accueil (pas de photo), et
  devant le titre des pages métier. Un nouveau métier = un dessin de plus dans le script + son nom dans
  `JOB_ICONS` et `lib/jobs.ts`.
- **Accueil** (`HomeHero.vue`) : titre de une avec le logo (`cpxHero` : name, text, tagline, actions), annonce
  (`banner`) sur une ligne, métiers avec leur icône, puis le contenu du `index.md`.
- **Mode Noël** (design system : `useSeason`, `CpxSeasonEffects`), automatique en décembre (`<html data-season="christmas">`),
  sans sélecteur : la neige est posée une fois dans le Layout, sous le contenu. `config.mts` injecte dans le `<head>` les
  couleurs `--cpx-season-*` (extraites de `dist/style.css` du design system, dont le reste ne doit pas être chargé :
  preflight) et `seasonHeadScript` (thème posé avant le premier rendu). Dans `main.css`, l'accent (`--cpx-accent*`,
  liens, éléments actifs, liserés, halos) passe au rouge de Noël en décembre ; l'or de la marque (`--cpx-500`, logo, bouton principal) ne change pas.

## Déploiement

Le site est buildé **sur ce serveur** (pas de CI externe).

- Rebuild automatique de `dist/` quand les données changent : units systemd utilisateur
  `~/.config/systemd/user/wiki-rebuild.path` (surveille `reports/wiki-data`) et `wiki-rebuild.service`
  (`bun run build`). Le rebuild ne publie rien.
- Publication manuelle :

```bash
node /srv/fivem/datas/tools/wiki-sync/generate.js
cd /home/arkyan/Wiki && bun run check && bun run build
rm -rf /home/arkyan/wiki-release && cp -r /home/arkyan/Wiki/dist /home/arkyan/wiki-release
sudo -n /usr/local/sbin/cpx-wiki-deploy   # sauvegarde + copie vers /var/www/wiki.capitalyx.fr
```

`cpx-wiki-deploy` est une copie root de `/home/arkyan/wiki-deploy.sh`, installée par
`sudo bash /home/arkyan/infra-setup.sh`. Il refuse une release sans `index.html`, `404.html`, `assets/` et
les accueils des 4 langues.

---

<div align="center">

[Discord](https://discord.gg/NdWQ3XfFEn) • [Site Web](https://capitalyx.fr)

</div>
