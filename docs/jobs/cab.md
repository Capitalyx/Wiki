---
title: Chauffeur de Taxi
description: Guide du métier de chauffeur de taxi sur Capitalyx (routes, courses, bonus de nuit et taxis)
---

Le chauffeur de taxi enchaîne des courses sur une route choisie selon son niveau. Chaque course est payée à la dépose du client.

## Où chercher ce métier

Rendez-vous au **centre des taxis** (blip « Taxi »), juste au sud du Casino, à l'est de la ville.

<div class="job-gallery">

![Bâtiment des taxis](/assets/img/jobs/cab/cabbuilding.webp)

</div>

<InteractiveMap :markers="[{ point: 'cab', label: 'Downtown Cab Co.' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Taxi** dans un Pôle Emploi.
2. **Avoir un taxi** : achetez-en un au concessionnaire (voir [Véhicules](#véhicules)) et sortez-le de votre garage. Il n'y a ni location ni taxi offert.
3. **Choisir une route** : au centre des taxis, chaque route a son marqueur de départ. Au volant du taxi, appuyez sur **[E]** sur celui de la route voulue.

## Les routes

| Route | Niveau requis | Zone | Courses par tournée |
|---|---|---|---|
| 1 | 1 | Quartier Casino, est de Los Santos | 1 à 2 |
| 2 | 10 | Centre-ville, nord de Los Santos | 3 à 4 |
| 3 | 40 | Del Perro, LSIA, Terminal | 5 à 6 |
| 4 | 60 | Sandy Shores, Paleto Bay, Grapeseed | 7 à 8 |

Pour chaque course : allez chercher le client (GPS), arrêtez-vous le temps qu'il monte, conduisez-le dans la zone d'arrivée et arrêtez-vous pour qu'il descende. À la fin d'une tournée, appuyez sur **[E]** dans les secondes qui suivent pour relancer la même route sans repasser au centre.

## Paie

<JobPaySummary job="taxi" />

- **Chaque course** paie le montant fixe de sa route (`Bonus fixe` dans le tableau en bas de page).
- **Dernière course de la tournée** : un bonus aléatoire s'ajoute (`Bonus aléatoire`, min. – max.).
- **XP** : chaque course donne l'XP indiquée pour sa route.
- Le montant d'une course croît avec la route : environ +10 % de gain horaire par route débloquée.

<Aside type="tip" title="Bonus de nuit">

De <JobValue job="taxi" path="pricing.nightShift.startHour" /> h à <JobValue job="taxi" path="pricing.nightShift.endHour" /> h (heure du jeu), les courses paient <JobValue job="taxi" path="pricing.nightShift.bonusMultiplier" format="mult" />, à partir du **niveau <JobValue job="taxi" path="pricing.nightShift.minLevel" />** de taxi.

</Aside>

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier de taxi.

<JobVehicles job="taxi" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="taxi" />
