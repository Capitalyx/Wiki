---
title: Progression
description: Niveaux de métier, XP globale (Joueur, Conduite, Force), arbres de compétences, défis, succès et classements
---

Sur Capitalyx, tout ce que vous faites compte : chaque mission fait monter votre métier, votre XP globale, vos défis et vos succès. Cette page explique comment chaque progression fonctionne et ce qu'elle rapporte.

## Niveaux de métier

Chaque métier a son propre niveau, de **1 à 100**. Tous les métiers utilisent la même courbe d'XP. Votre niveau et votre XP restent acquis quand vous changez de métier au **Pôle Emploi**.

| Niveau | XP cumulée requise |
|--------|--------------------|
| 2 | 20 |
| 10 | 837 |
| 25 | 4 440 |
| 50 | 14 940 |
| 75 | 30 110 |
| 100 | 49 386 |

Il faut environ 30 heures de jeu dans un métier pour atteindre le niveau 100.

**Bonus de paie de niveau** : chaque niveau au-dessus du premier ajoute **+3 %** à la paie du métier, soit **×3,97** au niveau 100. Le niveau débloque aussi les véhicules du métier au concessionnaire et, selon le métier, de nouveaux types de missions (voir la page de chaque [métier](/jobs/)).

Le **niveau total** est la somme des niveaux de tous vos métiers. Il sert aux classements, aux succès et à l'achat des biens immobiliers (voir [Argent](/guides/money/)).

<Aside type="tip">

Le menu `/skills` affiche le niveau et l'XP de tous vos métiers, votre niveau total et votre progression globale.

</Aside>

## XP globale : Joueur, Conduite, Force

En plus des métiers, vous progressez sur trois axes communs, chacun de **1 à 100** sur la même courbe que les métiers. Ils ne comptent pas dans le niveau total.

<CardGrid>

<Card title="Joueur" icon="star">

**<JobValue job="playerXp" path="config.jobXpShare" format="pct" /> %** de l'XP gagnée dans les métiers, plus **<JobValue job="playerXp" path="config.rewardXp" /> XP** par défi ou succès terminé.

Tous les 10 niveaux : **+<JobValue job="playerXp" path="config.playerPayPctPer10" /> %** de paie dans tous les métiers (+10 % au niveau 100).

</Card>

<Card title="Conduite" icon="rocket">

**<JobValue job="playerXp" path="config.drivingXpPerKm" /> XP par km** parcouru au volant d'une voiture, d'une moto ou d'un quad.

Tous les 10 niveaux : **−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" /> %** sur le carburant, l'entretien et les réparations (−30 % au niveau 100).

</Card>

<Card title="Force" icon="puzzle">

Les actions faites à la main (voir le tableau ci-dessous).

Tous les 10 niveaux : **+<JobValue job="playerXp" path="config.strengthCarryKgPer10" /> kg** dans les poches et actions manuelles **<JobValue job="playerXp" path="config.strengthSpeedPctPer10" /> %** plus rapides (+20 kg et −30 % au niveau 100).

</Card>

</CardGrid>

| Action manuelle | XP Force |
|-----------------|----------|
| Vider un point de collecte (éboueur) | <JobValue job="playerXp" path="config.strengthXp.wasteCollect" /> |
| Charger un colis au quai (livreur, compté à la livraison) | <JobValue job="playerXp" path="config.strengthXp.parcelLoaded" /> |
| Déposer un colis à la main (livreur) | <JobValue job="playerXp" path="config.strengthXp.parcelDelivered" /> |
| Faire le plein d'un client au pistolet (station-service) | <JobValue job="playerXp" path="config.strengthXp.pumpRefuel" /> |
| Décharger le camion-citerne à la station | <JobValue job="playerXp" path="config.strengthXp.tankerUnload" /> |
| Soigner et relever un patient (EMS) | <JobValue job="playerXp" path="config.strengthXp.emsHeal" /> |
| Menotter un suspect (police) | <JobValue job="playerXp" path="config.strengthXp.policeArrest" /> |
| Coup de pioche sur un filon (mineur) | <JobValue job="playerXp" path="config.strengthXp.minerHit" /> |
| Fondre un minerai à la main au four (mineur) | <JobValue job="playerXp" path="config.strengthXp.minerSmelt" /> par minerai |
| Sortir une fournée du four (boulangerie) | <JobValue job="playerXp" path="config.strengthXp.bakeryBatch" /> |

Le **niveau global** est la somme des trois axes (de 3 à 300). Chaque niveau gagné sur n'importe quel axe donne **1 point** dans l'arbre global.

## Arbres de compétences

### Arbres de métier

Certains métiers ont un arbre de compétences (par exemple l'[EMS](/jobs/ems/), la police et le [routier](/jobs/trucker/)). Vous gagnez **1 point par niveau de métier**. Chaque nœud demande un niveau minimum et des points ; une filière se débloque de haut en bas. Les effets dépendent du métier : paie, XP, temps d'attente, véhicules débloqués…

L'arbre s'ouvre depuis le **Pôle Emploi**, bouton **Arbre de compétences**. La réinitialisation rend tous les points investis et coûte **<JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> par point** rendu.

### Arbre global

L'arbre global s'ouvre depuis l'onglet **Profil** du menu (touche `X`), bouton **Arbre global**. Ses bonus valent pour tous les métiers.

<SkillTreeTable tree="player" />

<Aside>

Les réductions (paliers Conduite + arbre) sont plafonnées à **<JobValue job="playerXp" path="config.maxDiscountPct" /> %**, l'accélération des actions manuelles à **<JobValue job="playerXp" path="config.maxSpeedPct" /> %**. Le bandeau **Bonus actifs** de l'arbre et du profil affiche les valeurs réellement appliquées, plafonds compris.

</Aside>

## Défis

Onglet **Défis** du menu (touche `X`). Ils se terminent tout seuls en jouant : la récompense est versée dès l'objectif atteint.

- **Défis du jour** : <JobValue job="challenges" path="config.dailyCount" /> défis, renouvelés chaque jour à minuit (heure du serveur).
- **Défis de la semaine** : <JobValue job="challenges" path="config.weeklyCount" /> défis, renouvelés le lundi à minuit.

Les défis sont les mêmes pour tous les joueurs sur une période donnée.

| Défi | Jour : objectif | Jour : récompense | Semaine : objectif | Semaine : récompense |
|------|-----------------|-------------------|--------------------|----------------------|
| Missions payées (tous métiers) | <JobValue job="challenges" path="config.templates.daily.missions.target" /> | <JobValue job="challenges" path="config.templates.daily.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.missions.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.missions.points" /> pts AFK |
| Missions dans un métier tiré au sort | <JobValue job="challenges" path="config.templates.daily.job_missions.target" /> | <JobValue job="challenges" path="config.templates.daily.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.job_missions.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.job_missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.job_missions.points" /> pts AFK |
| Argent gagné en farmant | <JobValue job="challenges" path="config.templates.daily.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.daily.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.earnings.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.weekly.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.earnings.points" /> pts AFK |
| Niveaux de métier gagnés | <JobValue job="challenges" path="config.templates.daily.levels.target" /> | <JobValue job="challenges" path="config.templates.daily.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.levels.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.levels.target" /> | <JobValue job="challenges" path="config.templates.weekly.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.levels.points" /> pts AFK |

<Aside type="note">

Une mission ne compte pas pareil dans tous les métiers : une paie est pesée selon la durée de la mission. Une ligne de bus complète compte pour plusieurs missions, une station de tram ou un colis pour une fraction.

</Aside>

## Succès

Onglet **Succès** du menu. Ce sont des paliers permanents ; chaque palier débloqué verse de l'argent et des points AFK.

| Famille | Paliers |
|---------|---------|
| **Missions accomplies** (missions payées) | 1, 10, 100, 500, 1 000, 5 000 |
| **Argent gagné** en farmant | 100 000 $, 1 M$, 10 M$, 100 M$ |
| **Expert** (meilleur niveau dans un métier) | 10, 25, 50, 100 |
| **Niveau total** | 25, 100, 250 |
| **Polyvalent** (métiers au niveau 10 ou plus) | 2, 4, 6 |
| **Défis terminés** | 1, 10, 50, 200 |
| **Collectionneur** (véhicules achetés) | 1, 5, 15 |

Les récompenses vont de 2 000 $ + 50 points AFK (premier palier) à 1 000 000 $ + 3 000 points AFK (derniers paliers des missions et de l'argent gagné). Le montant de chaque palier est affiché dans l'onglet.

## Classements

Onglet **Classements** du menu : le top 10 de chaque classement et votre position. Mis à jour toutes les 5 minutes. Seuls les joueurs sont classés : les comptes du staff n'apparaissent pas, ni en jeu ni sur Discord.

- **Gains de la semaine** : argent gagné depuis lundi.
- **Fortune** : argent possédé.
- **Niveau total** : somme des niveaux de métier.
- **Par métier** : niveau dans chaque métier.

## Profil et statistiques

L'onglet **Profil** du menu (touche `X`) montre vos trois axes (niveau, XP, bonus), votre niveau global, vos points à dépenser et le bouton **Arbre global**. Le bouton **Voir mes bonus et statistiques** affiche :

- les **bonus actifs** (paie, XP, réductions, poids porté, vitesse des actions, récompenses) ;
- vos **statistiques** : temps de jeu, km au volant (par type de véhicule), missions, gains totaux ;
- vos **records** : plus grosse mission, plus longue session, argent max ;
- les **7 derniers jours** (gains et temps de jeu par jour) ;
- un tableau **par métier** (missions, temps en service, gains, $/h, meilleure mission) ;
- des **compteurs** (colis livrés, poubelles ramassées, patients soignés, défis réussis…).
