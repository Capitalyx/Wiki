---
title: Conducteur de Train
description: Guide du métier de conducteur de tram sur Capitalyx (rames, stations, paie)
---

Le conducteur de train conduit le tram (métro) sur sa ligne, aller puis retour. Chaque station desservie est payée.

## Où chercher ce métier

Rendez-vous au **dépôt du tram** (blip « Tram/Metro »).

<div class="job-gallery">

![Dépôt du tram](/assets/img/jobs/trainconductor/TramStationPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'trainconductor', label: 'Tram/Metro' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Conducteur de Train** dans un Pôle Emploi.
2. **Aller au dépôt** : sur le marqueur du dépôt, appuyez sur **[E]**.
3. **Choisir une rame** : le menu propose 4 rames, débloquées par niveau. Aucun véhicule à acheter : la rame apparaît au dépôt.

| Rame | Niveau requis | Wagons | Bonus de paie |
|---|---|---|---|
| Tram N°1 | 1 | 1 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.28" format="mult" /> |
| Tram N°2 | 10 | 3 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.29" format="mult" /> |
| Tram N°3 | 25 | 5 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.30" format="mult" /> |
| Tram N°4 | 50 | 10 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.31" format="mult" /> |

## La ligne

La ligne compte 10 stations à l'aller et 10 au retour.

1. Avancez jusqu'à la station suivante (point sur la carte).
2. Freinez jusqu'à l'arrêt complet : les portes s'ouvrent.
3. Attendez la fermeture des portes avant de repartir. La station est payée.

## Paie

<JobPaySummary job="trainconductor" vehicle="level" />

Chaque station desservie rapporte **<JobValue job="trainconductor" path="pricing.baseFare" format="money" /> × niveau × rame** et environ <JobValue job="trainconductor" path="pricing.baseXp" /> XP.

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="trainconductor" />
