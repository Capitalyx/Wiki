---
title: EMS / Ambulancier
description: Guide du métier d'ambulancier sur Capitalyx (appels, soins, série, arbre de compétences et ambulances)
---

L'ambulancier prend son service dans un hôpital, reçoit des appels, soigne les patients sur place et les ramène à l'hôpital. Les missions enchaînées forment une **série** qui augmente la paie.

## Où chercher ce métier

Cinq hôpitaux (catégorie « Hôpitaux » sur la carte) : Mount Zonah, Pillbox Hill, Central Los Santos, Sandy Shores et Paleto Bay.

<InteractiveMap height="420px" :markers="[{ point: 'emsSandyShores', label: 'Sandy Shores' }, { point: 'emsPaletoBay', label: 'Paleto Bay' }, { point: 'emsCentral', label: 'Central Los Santos' }, { point: 'emsPillboxHill', label: 'Pillbox Hill' }, { point: 'emsMountZonah', label: 'Mount Zonah' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **EMS** dans un Pôle Emploi.
2. **Avoir une ambulance** : l'Ambulance s'achète au concessionnaire (voir [Véhicules](#véhicules)).
3. **Prendre son service** : au marqueur de service d'un hôpital, appuyez sur **[E]** (la même touche quitte le service).
4. **Attendre un appel** : les appels n'arrivent que si vous êtes au volant d'une ambulance.

## La mission

1. **Rejoindre le patient** : suivez le GPS, descendez de l'ambulance et appuyez sur **[E]** près du patient.
2. **Soigner** : restez auprès de lui pendant les soins (<JobValue job="ems" path="pricing.healMs" format="sec" /> s, moins avec la Force et l'arbre).
3. **Remonter** dans l'ambulance : le patient se relève et monte à l'arrière.
4. **Ramener le patient** : suivez le GPS et entrez en ambulance dans la zone verte de l'hôpital. La mission est payée.

Le patient suivant arrive après <JobValue job="ems" path="pricing.dispatchDelayMinMs" format="sec" /> à <JobValue job="ems" path="pricing.dispatchDelayMaxMs" format="sec" /> s.

## Série

Chaque mission payée sans quitter le service ajoute 1 à la série (<JobValue job="ems" path="pricing.maxStreak" /> au maximum). Chaque point ajoute <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> à la paie et <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP.

<Aside type="caution">

La série repart de zéro quand vous quittez le service (y compris pour changer d'hôpital), quittez le métier ou vous déconnectez.

</Aside>

## Paie

<JobPaySummary job="ems" vehicle="none" />

Chaque mission rapporte :

**(<JobValue job="ems" path="pricing.baseFare" format="money" /> + <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> × série) × niveau × (1 + bonus de l'arbre)**

- **XP** : <JobValue job="ems" path="pricing.baseXp" /> XP + <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP par point de série, augmentée par les bonus d'XP de l'arbre.

## Arbre de compétences

Un point de compétence par niveau d'EMS. L'arbre s'ouvre depuis un Pôle Emploi (bouton « Arbre de compétences »). Chaque branche se débloque de haut en bas.

<SkillTreeTable tree="ems" />

Avec tout l'arbre et une série d'au moins 10, les bonus de paie de l'arbre atteignent +50 %.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier d'EMS. Les véhicules au-delà de l'Ambulance demandent aussi la compétence indiquée pour être conduits. L'ambulance ne change pas la paie.

<JobVehicles job="ems" :bonus="false" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="ems" />
