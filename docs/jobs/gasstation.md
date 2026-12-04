---
title: Station-service
description: Guide de la station-service sur Capitalyx (achat, carburant, clients aux pompes, boutique, caisse, niveau et améliorations)
---

La station-service est une entreprise que vous achetez et faites tourner vous-même : vous l'approvisionnez en carburant, vous servez les clients à la pompe, vous tenez la boutique et vous encaissez la caisse. Rien ne se vend sans vous : les ventes n'ont lieu que pendant le service, en votre présence.

Ce n'est pas un métier du Pôle Emploi : la station s'achète et se joue quel que soit votre métier. Chaque joueur a **sa propre** station, au même endroit.

## Où la trouver

- **Station-service** : la station LTD de Grove Street, au sud de Los Santos.
- **Dépôt de carburant** : où l'on remplit le camion-citerne, au nord.
- **Entrepôt de marchandises** : le fournisseur de la boutique, à La Mesa.

<InteractiveMap height="420px" :markers="[{ point: 'gasStation', label: 'Station-service' }, { point: 'gasStationDepot', label: 'Dépôt de carburant' }, { point: 'gasStationWarehouse', label: 'Entrepôt de marchandises' }]" />

## Acheter la station

À la station, **[E]** (« Gérer la station-service ») ouvre le menu : tableau de bord, carburant, boutique et améliorations. La station coûte **<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**. Toutes les actions du menu (prix, améliorations, encaissement) se font sur place.

Le suivi de mission, à droite de l'écran, indique la prochaine chose à faire (client qui attend, citerne vide, rayon vide…).

## Le carburant

1. **Sortir le camion-citerne** depuis le menu (onglet Carburant).
2. **Le remplir au dépôt** : prenez le pistolet de la pompe du dépôt (**[E]**), puis clic droit près du camion. Le carburant est payé au prix de gros, **<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> par litre**.
3. **Le livrer** : garez le camion-citerne sur le point de livraison de la station et appuyez sur **[E]**. Le carburant passe dans la citerne de la station.

Le camion-citerne contient <JobValue job="gasStation" path="economy.tankerCapacity" /> L au départ, jusqu'à <JobValue job="gasStation" path="economy.tankerCapacityMax" /> L avec l'amélioration de capacité de la citerne.

## Les clients aux pompes

1. **Fixer le prix** de vente dans le menu : de <JobValue job="gasStation" path="economy.minPrice" format="money" /> à <JobValue job="gasStation" path="economy.maxPrice" format="money" /> par litre, par pas de <JobValue job="gasStation" path="economy.priceStep" format="money" />. Au prix de référence (<JobValue job="gasStation" path="economy.referencePrice" format="money" />), un client arrive environ toutes les <JobValue job="gasStation" path="economy.baseCustomerInterval" /> s. Plus cher, les clients se font rares : deux fois plus cher, ils viennent environ quatre fois moins souvent.
2. **Ouvrir le service** depuis le menu. Le service se ferme si vous vous éloignez de la station.
3. **Servir** : un client se gare sur une pompe libre. Prenez le pistolet d'une pompe (**[E]**), approchez-vous de sa voiture et appuyez sur **[E]** pour faire le plein (<JobValue job="gasStation" path="economy.minLiters" /> à <JobValue job="gasStation" path="economy.maxLiters" /> L par client). Une jauge au-dessus de la voiture suit le remplissage.
4. Le client paie **litres × prix** dans la caisse de la station, puis repart.

Un client garé attend <JobValue job="gasStation" path="economy.customerTimeout" /> s au plus, puis repart sans payer. Servi vite, il laisse un **pourboire** : <JobValue job="gasStation" path="economy.tipTiers.0.rate" format="pct" /> % s'il lui reste au moins <JobValue job="gasStation" path="economy.tipTiers.0.minPatience" format="pct" /> % de patience, <JobValue job="gasStation" path="economy.tipTiers.1.rate" format="pct" /> % s'il lui en reste au moins <JobValue job="gasStation" path="economy.tipTiers.1.minPatience" format="pct" /> %. Sans carburant dans la citerne, aucun client ne vient.

## La boutique

Les marchandises de la boutique sont de vrais objets, déplacés à la main dans l'inventaire.

1. **Sortir la camionnette** depuis le menu (onglet Boutique).
2. **Acheter à l'entrepôt** : ouvrez le fournisseur (**[E]**) et glissez les articles dans vos poches. Ils sont payés au prix de gros.
3. **Charger** : rangez-les dans le coffre de la camionnette.
4. **Ranger dans la réserve** : à la station, videz le coffre dans la **réserve** de la boutique (back-office).
5. **Mettre en rayon** : passez les articles de la réserve au **rayon**. Les clients ne prennent que ce qui est en rayon.
6. **Encaisser** : pendant le service, un client à la fois entre dans la boutique (environ toutes les <JobValue job="gasStation" path="economy.shopCustomerInterval" /> s). À la caisse (**[E]** « Caisse de la boutique »), scannez chaque article, puis rendez la monnaie.

<Aside type="caution" title="Rendre la monnaie">

Monnaie exacte : pourboire selon la patience du client. Pas assez : pas de pourboire. Trop : la différence est perdue. Un client attend <JobValue job="gasStation" path="economy.shopCustomerTimeout" /> s à la caisse.

</Aside>

<GasStationTables table="products" />

## La caisse

Toutes les ventes (pompes et boutique) vont dans la caisse de la station. Encaissez-la quand vous voulez depuis le menu, à la station.

## Niveau de la station

Chaque vente donne de l'XP d'entreprise (<JobValue job="gasStation" path="economy.xpPerSaleDollar" /> XP par $ vendu), sur la même courbe que les métiers (niveau 100 au maximum). Chaque niveau ajoute **+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" /> %** aux ventes. Les bonus globaux (axe Joueur du profil, arbre global, Boutique Fidélité) s'appliquent aussi aux ventes, au moment de la vente.

Le niveau de la station ne compte ni dans le niveau total ni dans les classements des métiers.

## Améliorations

Achetées dans le menu, palier par palier. L'affluence et la patience comptent pour les clients des pompes et de la boutique.

<GasStationTables table="upgrades" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="gasStation" :hide="['minDeliverySeconds']" />
