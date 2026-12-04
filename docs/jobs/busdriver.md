---
title: Chauffeur de Bus
description: Guide du métier de chauffeur de bus sur Capitalyx (lignes, arrêts, paie et bus)
---

Le chauffeur de bus dessert une ligne d'arrêt en arrêt et revient à la gare routière. La ligne est payée au terminus, selon sa longueur et son nombre d'arrêts.

## Où chercher ce métier

Rendez-vous à la **gare routière** (blip « Gare Routière »).

<InteractiveMap :markers="[{ point: 'busdriver', label: 'Gare routière' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Conducteur de Bus** dans un Pôle Emploi.
2. **Sortir un bus** : un bus du métier (voir [Véhicules](#véhicules)), acheté au concessionnaire puis sorti de votre garage.
3. **Choisir une ligne** : à la gare routière, chaque ligne a son quai de départ (« Point de départ Ligne 1 » à « 4 »). Au volant du bus, appuyez sur **[E]** sur le quai de la ligne voulue.

Le suivi de mission, à droite de l'écran, indique l'arrêt suivant.

## La ligne

1. Suivez le GPS jusqu'à l'arrêt suivant.
2. Immobilisez complètement le bus dans la zone de l'arrêt.
3. Restez à l'arrêt pendant que les passagers descendent et montent.
4. Le dernier arrêt est le retour à la gare routière : la ligne y est payée.

Si vous quittez le métier ou vous déconnectez en route, la ligne est perdue et rien n'est payé.

## Paie

<JobPaySummary job="bus" />

Une ligne terminée rapporte :

**(<JobValue job="bus" path="pricing.baseFare" format="money" /> + <JobValue job="bus" path="pricing.farePerKm" format="money" /> par km de ligne + <JobValue job="bus" path="pricing.farePerStop" format="money" /> par arrêt) × niveau × bus**

- **XP** : <JobValue job="bus" path="pricing.baseXp" /> XP + <JobValue job="bus" path="pricing.xpPerKm" /> XP par km + <JobValue job="bus" path="pricing.xpPerStop" /> XP par arrêt.
- Les lignes plus longues paient plus, pour un rythme horaire comparable.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier de chauffeur de bus.

<JobVehicles job="bus" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="bus" />
