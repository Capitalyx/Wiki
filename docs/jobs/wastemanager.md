---
title: Éboueur
description: Guide du métier d'éboueur sur Capitalyx (tournées de collecte, paie et camions-poubelle)
---

L'éboueur vide les points de collecte de sa tournée à pied, puis ramène le camion-poubelle au dépôt pour être payé.

## Où chercher ce métier

Rendez-vous au **dépôt de la gestion des déchets** (blip « Gestion des déchets »), au sud de Los Santos.

<div class="job-gallery">

![Dépôt des éboueurs](/assets/img/jobs/wastemanager/WasteManagerPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'wastemanager', label: 'Gestion des déchets' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Éboueur** dans un Pôle Emploi.
2. **Avoir un camion-poubelle** : Trashmaster ou Trashmaster (compact) (voir [Véhicules](#véhicules)).
3. **Lancer la tournée** : au volant du camion, sur le marqueur du dépôt, appuyez sur **[E]**. La tournée compte de 4 à <JobValue job="wastemanager" path="pricing.maxPointsPerService" /> points de collecte.

## La tournée

1. Suivez le GPS jusqu'au point de collecte.
2. Descendez du camion et appuyez sur **[E]** sur le point vert pour ramasser les déchets.
3. Passez au point suivant.
4. Une fois tous les points vidés, retournez au dépôt et appuyez sur **[E]** pour terminer le service et être payé.

## Paie

<JobPaySummary job="wastemanager" />

La tournée est payée au dépôt :

**(<JobValue job="wastemanager" path="pricing.payPerPoint" format="money" /> par point collecté × camion + <JobValue job="wastemanager" path="pricing.fullRouteBonus" format="money" /> de bonus si au moins <JobValue job="wastemanager" path="pricing.fullRouteBonusThreshold" /> points) × niveau**

- **XP** : <JobValue job="wastemanager" path="pricing.xpPerPoint" /> XP par point collecté.
- Une tournée sans aucun point collecté ne paie rien.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier d'éboueur.

<JobVehicles job="wastemanager" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="wastemanager" />
