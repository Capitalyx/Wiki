---
title: Argent
description: Gagner de l'argent (métiers, immobilier, station-service, boulangerie, société de transport), ce qui en coûte, zone de repos et casino
---

## Gagner de l'argent

### Les métiers

Les [métiers](/jobs/) sont la source principale de revenus. Chaque métier paie environ **35 000 $ de l'heure au niveau 1** avec le véhicule d'entrée de gamme. Ensuite, plusieurs bonus se multiplient :

- **Niveau du métier** : +3 % par niveau, ×3,97 au niveau 100 (voir [Progression](/guides/progression/)).
- **Véhicule possédé** : de ×1,0 à ×1,5 selon le modèle, seulement si c'est votre véhicule, sorti de votre garage (voir [Véhicules](/guides/vehicles/)).
- **Axe Joueur** et **arbre global** : jusqu'à +10 % (axe) et +8 % (arbre).
- **Bonus de la boutique fidélité** et **bonus repos** (voir plus bas).

### Primes et événements

<CardGrid>

<Card title="Tutoriel" icon="open-book">

Les étapes du tutoriel (`/tuto`) rapportent environ 10 000 $ au total.

</Card>

<Card title="Défis et succès" icon="approve-check">

Argent et points AFK à chaque défi terminé et à chaque palier de succès. Détails dans [Progression](/guides/progression/).

</Card>

<Card title="Rush" icon="rocket">

Plusieurs fois par jour, un métier tiré au sort paie **+<JobValue job="dynamicEvents" path="jobRush.bonusPct" /> %** pendant <JobValue job="dynamicEvents" path="jobRush.durationMinMinutes" /> à <JobValue job="dynamicEvents" path="jobRush.durationMaxMinutes" /> minutes. Le bandeau apparaît en haut de l'écran.

</Card>

<Card title="Objectif commun" icon="star">

Tout le serveur doit atteindre un objectif (XP ou argent gagné) en temps limité. S'il est atteint, chaque participant reçoit **<JobValue job="dynamicEvents" path="communityGoal.reward.money" format="money" /> + <JobValue job="dynamicEvents" path="communityGoal.reward.points" /> points AFK**.

</Card>

</CardGrid>

Des événements apparaissent aussi sur la carte : **Cargaison perdue** (<JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMin" format="money" /> à <JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMax" format="money" />, premier arrivé, premier servi) et **Fourgon blindé** (<JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMin" format="money" /> à <JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMax" format="money" />).

### Immobilier

Onglet **Immobilier** du menu (touche `X`). Vous achetez des biens qui produisent un loyer **même hors ligne**. Le loyer s'accumule dans la caisse du bien jusqu'à un plafond ; il faut aller **sur place** pour acheter, améliorer ou encaisser (le bouton GPS de l'onglet vous y guide).

| Bien | Quartier | Prix | Loyer de base | Niveau total requis |
|------|----------|------|---------------|---------------------|
| Studio | Vespucci | <JobValue job="realEstate" path="config.properties.studio_vespucci.price" format="money" /> | <JobValue job="realEstate" path="config.properties.studio_vespucci.rentPerHour" format="money" />/h | aucun |
| Maison | Mirror Park | <JobValue job="realEstate" path="config.properties.house_mirrorpark.price" format="money" /> | <JobValue job="realEstate" path="config.properties.house_mirrorpark.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.house_mirrorpark.requiredLevel" /> |
| Box de garages | La Mesa | <JobValue job="realEstate" path="config.properties.garage_lamesa.price" format="money" /> | <JobValue job="realEstate" path="config.properties.garage_lamesa.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.garage_lamesa.requiredLevel" /> |
| Commerce | Sandy Shores | <JobValue job="realEstate" path="config.properties.shop_sandy.price" format="money" /> | <JobValue job="realEstate" path="config.properties.shop_sandy.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.shop_sandy.requiredLevel" /> |
| Villa | Vinewood Hills | <JobValue job="realEstate" path="config.properties.villa_vinewood.price" format="money" /> | <JobValue job="realEstate" path="config.properties.villa_vinewood.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.villa_vinewood.requiredLevel" /> |

Deux améliorations par bien :

- **Loyer** : +20 % du loyer de base par niveau (3 niveaux, jusqu'à <JobValue job="realEstate" path="config.rentMultipliers.3" format="mult" />). Coût : <JobValue job="realEstate" path="config.rentUpgradeCostPct.0" /> %, <JobValue job="realEstate" path="config.rentUpgradeCostPct.1" /> % puis <JobValue job="realEstate" path="config.rentUpgradeCostPct.2" /> % du prix du bien.
- **Coffre** : la caisse contient <JobValue job="realEstate" path="config.safeCapHours.0" /> h de loyer, puis <JobValue job="realEstate" path="config.safeCapHours.1" /> h, puis <JobValue job="realEstate" path="config.safeCapHours.2" /> h. Coût : <JobValue job="realEstate" path="config.safeUpgradeCostPct.0" /> % puis <JobValue job="realEstate" path="config.safeUpgradeCostPct.1" /> % du prix du bien.

<Aside type="caution">

Quand la caisse est pleine, le loyer ne s'accumule plus. Passez encaisser avant d'atteindre le plafond.

</Aside>

### Station-service

Vous pouvez acheter une station-service (**<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**) et la faire tourner vous-même : remplir le camion-citerne au dépôt de carburant (<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> le litre), le vider dans la citerne de la station, ouvrir le service et faire le plein des clients au pistolet. Vous fixez le prix de vente (de <JobValue job="gasStation" path="economy.minPrice" format="money" /> à <JobValue job="gasStation" path="economy.maxPrice" format="money" /> le litre, référence <JobValue job="gasStation" path="economy.referencePrice" format="money" />) : moins cher, les clients viennent plus souvent ; plus cher, chaque plein rapporte plus. La station a aussi une boutique : vous achetez les articles au prix de gros à l'entrepôt, les rapportez dans la camionnette, les rangez dans la réserve, remplissez les rayons, puis scannez le panier des clients à la caisse et rendez la monnaie (monnaie exacte et service rapide = pourboire).

Les ventes vont dans la caisse de la station, à encaisser sur place. Il n'y a pas de vente passive : il faut être en service. Chaque vente donne de l'XP d'entreprise et fait monter le **niveau de la station** (+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" /> % sur les ventes par niveau, jusqu'au niveau 100). Les améliorations (capacité de la citerne, pompes, affluence, patience, rayons, réserve) se payent depuis le menu de la station.

### Boulangerie

<Aside type="caution" title="En test">

La boulangerie est en test et son emplacement (Little Seoul) n'est pas définitif.

</Aside>

Vous pouvez acheter une boulangerie (**<JobValue job="bakery" path="economy.purchasePrice" format="money" />**) et la faire tourner vous-même : acheter les ingrédients au prix de gros chez le fournisseur, les rapporter dans la camionnette, les ranger dans la réserve, enfourner, puis sortir chaque fournée au bon moment (une fournée parfaite donne une pièce de plus, une fournée brûlée est perdue). Ouvrez le service : les clients achètent ce qui est en vitrine et vous les encaissez au comptoir (monnaie exacte et service rapide = pourboire). Le pain frais perd la moitié de sa valeur au bout de <JobValue job="bakery" path="economy.freshMinutes" /> min, puis il est jeté. Les commandes de pros, à livrer avec la camionnette, paient ×<JobValue job="bakery" path="economy.orderPriceFactor" /> le prix de la vitrine.

Les ventes vont dans la caisse de la boulangerie, à encaisser sur place. Le **niveau de la boulangerie** (+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" /> % sur les ventes par niveau) débloque de nouvelles recettes. Détails sur la page [Boulangerie](/jobs/bakery/).

### Société de transport

À partir du **niveau <JobValue job="truckerCompany" path="config.requiredLevel" /> de [routier](/jobs/trucker/)**, vous pouvez fonder une société de transport (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />), acheter un garage par hub (<JobValue job="truckerCompany" path="config.slotsPerGarage" /> places de chauffeur chacun) et embaucher des chauffeurs PNJ. Ils remplissent la caisse de la société **même hors ligne**, jusqu'à <JobValue job="truckerCompany" path="config.officeCapHours.0" /> h de revenu (<JobValue job="truckerCompany" path="config.officeCapHours.1" /> h puis <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h avec l'amélioration du bureau). Les chauffeurs montent de niveau avec leurs heures de travail. On encaisse au bureau d'un hub où la société a un garage. Détails sur la page [Routier](/jobs/trucker/) ; recettes et prix de la chaîne industrielle dans [Routier : recettes](/guides/trucker-recipes/).

## Dépenses

| Dépense | Coût | Réductions possibles |
|---------|------|----------------------|
| **Entretien des véhicules** | <JobValue job="upkeep" path="vehicles.dailyPct" /> % du prix catalogue de chaque véhicule possédé, **une fois par jour**. Votre véhicule le moins cher est gratuit. | Conduite, arbre global |
| **Carburant** (pompe à essence) | 2 $ par % de réservoir, soit 200 $ le plein complet | Conduite, arbre global |
| **Réparation** (atelier de réparation) | 1 000 $ | Conduite, arbre global, boutique fidélité |
| **Taxi PNJ** (`/taxi`) | <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> par km (à vol d'oiseau), minimum <JobValue job="taxiRide" path="fares.minFare" format="money" />, payé au départ | arbre global |
| **Réinitialiser un arbre** | <JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> par point (métier), <JobValue job="skilltrees" path="player.resetCostPerPoint" format="money" /> par point (arbre global) | — |
| **Véhicules, biens, améliorations** | prix affiché | — |

L'entretien est prélevé à votre première connexion du jour, ou à minuit si vous êtes en ligne. Il n'est compté qu'une fois, même après plusieurs jours d'absence. S'il vous manque de l'argent, seul ce que vous avez est prélevé : jamais de dette.

## Zone de repos et boutique fidélité

La **Zone de Repos** est tout l'appartement en haut de l'Eclipse Towers. Le blip « Zone de Repos » marque le téléport dans la rue : appuyez sur `E` pour monter, puis sur `E` au point d'arrivée, dans l'appartement, pour redescendre.

- La session démarre toute seule dès que vous êtes **à pied** dans l'appartement, n'importe où, et se termine quand vous redescendez.
- Dans l'appartement, tout le monde est en **mode passif** : pas de collisions, pas de combat, aucun dégât.
- Le panneau de mission du HUD (quand aucun métier ne l'occupe) affiche vos points de fidélité, le temps compté aujourd'hui et quand votre bonus repos est prêt.

Le temps passé dans l'appartement rapporte des **points de fidélité** (aussi appelés points AFK) :

- **<JobValue job="afk" path="config.pointsPerMinute" /> points par minute** la première heure de la journée, puis <JobValue job="afk" path="config.diminishing.1" format="pct" /> %, <JobValue job="afk" path="config.diminishing.2" format="pct" /> % et <JobValue job="afk" path="config.diminishing.3" format="pct" /> % de ce rythme les heures suivantes.
- **<JobValue job="afk" path="config.dailyCap" format="hours" /> heures** maximum par jour, soit 1 440 points au plus.
- **Bonus repos** : après au moins <JobValue job="afk" path="config.reposMinTime" format="minutes" /> minutes dans l'appartement, en redescendant vous recevez **+<JobValue job="afk" path="config.reposXpMult" format="percentOf1" /> % d'XP et +<JobValue job="afk" path="config.reposSalaryMult" format="percentOf1" /> % de paie pendant <JobValue job="afk" path="config.reposBonusDuration" format="minutes" /> minutes**.

Les défis, les succès et l'objectif commun donnent aussi des points. Ils se dépensent à la **Boutique Fidélité**, avec la touche `E` **n'importe où dans l'appartement** :

| Article | Prix | Effet |
|---------|------|-------|
| Boost XP Job | <JobValue job="afk" path="shop.0.cost" /> pts | +<JobValue job="afk" path="shop.0.multiplier" format="percentOf1" /> % d'XP sur tous les métiers pendant <JobValue job="afk" path="shop.0.duration" format="hours" /> h |
| Multiplicateur Salaire | <JobValue job="afk" path="shop.1.cost" /> pts | +<JobValue job="afk" path="shop.1.multiplier" format="percentOf1" /> % d'argent sur tous les métiers pendant <JobValue job="afk" path="shop.1.duration" format="minutes" /> min |
| Réparation Gratuite | <JobValue job="afk" path="shop.2.cost" /> pts | la prochaine réparation à l'atelier est gratuite |
| Réduction Achats | <JobValue job="afk" path="shop.3.cost" /> pts | −<JobValue job="afk" path="shop.3.multiplier" format="reduction" /> % sur les réparations pendant <JobValue job="afk" path="shop.3.duration" format="hours" /> h |

## Casino

<Aside type="caution" title="En test">

Le casino est en test : les postes à l'intérieur ne sont pas encore à leur place définitive.

</Aside>

Le **Casino** (blip « Casino ») est un loisir, pas un métier : en moyenne, ses jeux font perdre de l'argent. On y joue uniquement avec l'argent du jeu.

- **Jetons** : achetés au **Guichet** (1 $ = 1 jeton), jusqu'à <JobValue job="casino" path="config.dailyChipPurchase" /> jetons par jour. Vous les revendez quand vous voulez, sans frais (1 jeton = 1 $). Les jetons ne se donnent pas à un autre joueur.
- **Plafond de gain** : une fois <JobValue job="casino" path="config.dailyNetWinCap" format="money" /> de gain net atteints dans la journée, les mises sont refusées jusqu'au lendemain.
- **Un poste, un jeu** : avec `E`, chaque poste n'ouvre que son jeu. Le guichet au guichet, la machine à sous où vous êtes assis, la table de roulette ou de blackjack où vous jouez, la roue devant la roue.
- **Son** : jetons, rouleaux, bille, cartes, roue et gains ont leurs bruitages. Le bouton haut-parleur de l'écran de jeu les coupe.

| Jeu | Mises | Règles |
|-----|-------|--------|
| Machines à sous | <JobValue job="casino" path="config.slots.minBet" /> à <JobValue job="casino" path="config.slots.maxBet" /> jetons | 3 rouleaux, seule la meilleure combinaison paie ; gros lot : trois diamants, ×<JobValue job="casino" path="config.slots.paytable.0.multiplier" /> la mise |
| Roulette | <JobValue job="casino" path="config.roulette.minBet" /> à <JobValue job="casino" path="config.roulette.maxBet" /> jetons par pari, <JobValue job="casino" path="config.roulette.maxBets" /> paris par tour au plus | roulette européenne, un seul zéro |
| Blackjack | <JobValue job="casino" path="config.blackjack.minBet" /> à <JobValue job="casino" path="config.blackjack.maxBet" /> jetons par main | contre le croupier, 6 jeux ; le croupier reste à 17 ; blackjack payé 3:2 ; doubler sur les 2 premières cartes ; ni partage ni assurance |
| Roue du jour | gratuite, une fois par jour | 2 500 à 25 000 jetons, un boost d'XP des métiers de +<JobValue job="casino" path="config.wheel.xpBoostMult" format="percentOf1" /> % pendant 30 min, ou rien |
