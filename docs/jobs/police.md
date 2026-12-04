---
title: Police (LSPD)
description: Guide du métier de policier sur Capitalyx (appels, interpellations, poursuites, arbre de compétences et voitures de patrouille)
---

Le policier du LSPD prend son service dans un commissariat, répond aux appels du central, interpelle les suspects et les ramène au poste. Les appels enchaînés forment une **série** qui augmente la paie.

## Où chercher ce métier

Trois commissariats (catégorie « Commissariats » sur la carte) : **Mission Row**, **Sandy Shores** et **Paleto Bay**.

<InteractiveMap height="420px" :markers="[{ point: 'policeMissionRow', label: 'Mission Row' }, { point: 'policeSandyShores', label: 'Sandy Shores' }, { point: 'policePaletoBay', label: 'Paleto Bay' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Police (LSPD)** dans un Pôle Emploi.
2. **Avoir une voiture de patrouille** : la Police Cruiser (Stanier) s'achète au concessionnaire (voir [Véhicules](#véhicules)).
3. **Prendre son service** : au marqueur de service d'un commissariat, appuyez sur **[E]** (la même touche quitte le service).
4. **Attendre un appel** : les appels n'arrivent que si vous êtes au volant d'une voiture de patrouille.

## Les appels

Le central tire un type d'appel parmi ceux débloqués par votre niveau :

| Appel | Niveau | Déroulé |
|---|---|---|
| Individu suspect signalé | 1 | Un suspect à pied. Approchez-vous : il lève les mains ou prend la fuite. |
| Véhicule en fuite | <JobValue job="police" path="pricing.pursuitLevel" /> | Un suspect en voiture. Restez collé à lui pour le forcer à se rendre, ou immobilisez son véhicule. |
| Rixe entre plusieurs individus | <JobValue job="police" path="pricing.multiLevel" /> | 2 à <JobValue job="police" path="pricing.multiMaxSuspects" /> suspects à interpeller. |

Pour chaque appel :

1. **Rendez-vous sur les lieux** (GPS).
2. **Interpellez** : descendez de voiture et appuyez sur **[E]** à côté du suspect pour le menotter.
3. **Remontez dans votre voiture** : les suspects menottés vous suivent et montent à l'arrière.
4. **Ramenez-les au commissariat** : entrez en voiture de patrouille dans la zone verte, **tous les suspects à bord**. L'appel est payé.

<Aside type="note" title="Fuyards">

Un fuyard à pied se rend si vous restez près de lui assez longtemps (jauge « Pression »). En poursuite, la pression monte tant que vous restez à moins de <JobValue job="police" path="pricing.pursuitPressureDistance" /> m du véhicule et redescend quand vous le perdez. Un suspect perdu annule l'appel.

</Aside>

## Série

Chaque appel payé sans quitter le service ajoute 1 à la série (<JobValue job="police" path="pricing.maxStreak" /> au maximum), soit <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> de plus par point. La série repart de zéro quand vous quittez le service ou le métier, ou à la déconnexion.

## Paie

<JobPaySummary job="police" vehicle="none" />

Chaque appel rapporte :

**(tarif de l'appel + <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> × série) × commissariat × niveau × (1 + bonus de l'arbre)**

| Appel | Tarif | XP |
|---|---|---|
| Individu suspect signalé | <JobValue job="police" path="pricing.arrestFare" format="money" /> | <JobValue job="police" path="pricing.arrestXp" /> |
| Véhicule en fuite | <JobValue job="police" path="pricing.pursuitFare" format="money" /> | <JobValue job="police" path="pricing.pursuitXp" /> |
| Rixe entre plusieurs individus | <JobValue job="police" path="pricing.multiBaseFare" format="money" /> + <JobValue job="police" path="pricing.multiFarePerSuspect" format="money" /> par suspect | <JobValue job="police" path="pricing.multiBaseXp" /> + <JobValue job="police" path="pricing.multiXpPerSuspect" /> par suspect |

- **Commissariat** : les appels de Sandy Shores (<JobValue job="police" path="pricing.stationFareMultipliers.SandyShores" format="mult" />) et Paleto Bay (<JobValue job="police" path="pricing.stationFareMultipliers.PaletoBay" format="mult" />) sont plus courts, donc payés un peu moins que ceux de Mission Row (<JobValue job="police" path="pricing.stationFareMultipliers.MissionRow" format="mult" />), pour le même gain horaire.
- L'XP augmente avec les bonus d'XP de l'arbre.

## Arbre de compétences

Un point de compétence par niveau de police. L'arbre s'ouvre depuis un Pôle Emploi (bouton « Arbre de compétences »). Chaque branche se débloque de haut en bas.

<SkillTreeTable tree="police" />

Avec tout l'arbre et une série d'au moins 10, les bonus de paie de l'arbre atteignent +50 %.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier de police. Les véhicules au-delà de la Police Cruiser (Stanier) demandent aussi la compétence indiquée pour être conduits. La voiture ne change pas la paie.

<JobVehicles job="police" :bonus="false" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="police" :hide="['minPursuitMs']" />
