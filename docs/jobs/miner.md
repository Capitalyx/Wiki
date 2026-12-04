---
title: Mineur
description: Guide du métier de mineur sur Capitalyx (campagnes à la carrière, fonderie, vente des lingots et camions-bennes)
---

Le mineur extrait du minerai à la pioche à la carrière, l'apporte en camion-benne à la fonderie, le fond en lingots et vend les lingots au comptoir. La vente des lingots est la seule paie du métier.

## Où chercher ce métier

- **Carrière Davis Quartz** : les filons à miner.
- **Fonderie de Los Santos** : quai de livraison, four, fonderie automatique et comptoir de vente.

Les deux sites apparaissent sur la carte quand vous avez le métier.

<InteractiveMap height="420px" :markers="[{ point: 'minerQuarry', label: 'Carrière Davis Quartz' }, { point: 'minerFoundry', label: 'Fonderie de Los Santos' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Mineur** dans un Pôle Emploi.
2. **Avoir un camion de la carrière** : Tipper (benne), Tipper (benne lourde) ou Rubble (voir [Véhicules](#véhicules)).
3. **Lancer une campagne** : à la carrière, au volant du camion, appuyez sur **[E]** (« Démarrer une campagne de minage »).

Le suivi de mission, à droite de l'écran, indique l'étape en cours.

## La campagne

1. **Miner** : à pied, allez au filon (point GPS) et appuyez sur **[E]**. Une campagne compte <JobValue job="miner" path="pricing.veinsPerRun" /> filons de <JobValue job="miner" path="pricing.hitsPerVein" /> coups de pioche, et chaque coup donne <JobValue job="miner" path="pricing.orePerHit" /> minerais.
2. **Ranger** : le minerai va dans vos poches. Quand elles sont pleines, rangez-le dans le **coffre du camion** (touche **B**).
3. **Livrer** : tous les filons épuisés, conduisez le camion jusqu'au **quai de la fonderie** (point GPS) et appuyez sur **[E]**.

Le minerai dépend de votre niveau de mineur :

| Minerai | Niveau | Prix du lingot |
|---|---|---|
| Minerai de fer | <JobValue job="miner" path="pricing.oreUnlockLevels.iron" /> | <JobValue job="miner" path="pricing.ingotPrices.iron" format="money" /> |
| Minerai de cuivre | <JobValue job="miner" path="pricing.oreUnlockLevels.copper" /> | <JobValue job="miner" path="pricing.ingotPrices.copper" format="money" /> |
| Minerai d'or | <JobValue job="miner" path="pricing.oreUnlockLevels.gold" /> | <JobValue job="miner" path="pricing.ingotPrices.gold" format="money" /> |

Le fer reste le plus fréquent. Le cuivre et l'or sortent plus rarement, une fois débloqués.

<Aside type="note">

Une campagne doit être livrée à la fonderie avant d'en lancer une autre. Elle est gardée si vous quittez le métier ou vous déconnectez. Le minerai et les lingots vous restent aussi, mais ne peuvent pas être donnés à un autre joueur.

</Aside>

## La fonderie

Sortez le minerai du coffre (**B**), puis choisissez :

| | Four (**[E]**) | Fonderie automatique (**[E]**) |
|---|---|---|
| Fonctionnement | À la main, par fournées de <JobValue job="miner" path="pricing.smeltBatchMax" /> minerais d'un même métal | Dépose tout le minerai de vos poches, vous pouvez partir |
| Durée | <JobValue job="miner" path="pricing.manualSmeltMsPerOre" format="sec" /> s par minerai (moins avec la Force) | <JobValue job="miner" path="pricing.autoSmeltMsPerOre" format="sec" /> s par minerai |
| Rendement | 1 minerai = 1 lingot | <JobValue job="miner" path="pricing.autoYieldPct" /> % |
| XP Force | Oui | Non |

La fonderie automatique garde jusqu'à <JobValue job="miner" path="pricing.autoMaxQueued" /> lingots. Les lingots prêts se récupèrent sur place, dans la limite de poids de vos poches.

**Vendre** : au **comptoir** (**[E]**), tous les lingots de vos poches sont vendus d'un coup.

## Paie

<JobPaySummary job="miner" />

Chaque lingot vendu rapporte **prix du lingot × niveau × camion** et <JobValue job="miner" path="pricing.xpPerIngot" /> XP.

- **Camion** : celui de la dernière campagne livrée, s'il vous appartient.
- Fonte automatique : un peu moins de gain (rendement réduit), mais vous êtes libre pendant la fonte.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier de mineur.

<JobVehicles job="miner" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="miner" />
