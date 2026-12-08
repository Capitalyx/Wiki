---
title: Livreur
description: Guide du métier de livreur sur Capitalyx (tournées de colis, chargement à la main, paie et camions)
---

Le livreur part d'un hub avec son camion, charge lui-même ses colis, puis les livre à la main, un colis par adresse. Chaque colis livré est payé tout de suite.

## Où chercher ce métier

Deux hubs (blip « Hub Livreur ») : le **Terminal**, dans la zone portuaire de Los Santos, et **Paleto Bay**.

**Hub du Terminal**

<div class="job-gallery">

![Hub du Terminal](/assets/img/jobs/carrier/TerminalPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierTerminal', label: 'Terminal' }]" />

**Hub de Paleto Bay**

<div class="job-gallery">

![Hub de Paleto Bay](/assets/img/jobs/carrier/PaletoPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierPaleto', label: 'Paleto Bay' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Livreur** dans un Pôle Emploi.
2. **Avoir un camion de livraison** : Rumpo, Speedo, Pounder ou Mule (voir [Véhicules](#véhicules)).
3. **Lancer une tournée** : au volant du camion, sur le point de départ d'un hub, appuyez sur **[E]**. La tournée compte de 2 à 6 livraisons.

Le suivi de mission, à droite de l'écran, indique à chaque instant l'étape en cours.

## La tournée

1. **Charger** : descendez du camion et allez au **quai de chargement** du hub (point GPS). Prenez vos colis (**[E]**) : ils vont dans vos poches. Rangez-les ensuite dans le **coffre du camion** (touche **B**). Le GPS vers la première adresse ne s'affiche qu'une fois **tous** les colis dans le coffre.
2. **Conduire** : suivez le GPS et garez le camion dans la zone de livraison.
3. **Sortir un colis** : descendez, ouvrez le coffre (**B**), glissez **un** colis dans vos poches, puis allez derrière le camion et appuyez sur **[E]** pour le prendre en main.
4. **Livrer** : portez le colis jusqu'au point de dépôt et appuyez sur **[E]**. Le camion doit rester garé à l'adresse. Le colis est retiré de vos poches et la livraison est payée.
5. Recommencez à l'adresse suivante jusqu'à la dernière. La tournée commence par l'adresse la plus éloignée du hub, puis enchaîne à chaque fois la plus proche : elle finit près du hub.

<Aside type="note">

Sans colis sur vous, pas de paiement. Les colis restants (poches et coffre) sont retirés à la fin ou à l'abandon de la tournée, et à la déconnexion.

</Aside>

## Paie

<JobPaySummary job="carrier" />

Chaque colis livré rapporte :

**(<JobValue job="carrier" path="pricing.basePay" format="money" /> + <JobValue job="carrier" path="pricing.distanceMultiplier" format="money" /> par km) × camion × niveau**

- **km** : distance depuis le point précédent (le hub pour la première livraison), estimée par la route.
- **Fin de tournée** : la dernière livraison ajoute <JobValue job="carrier" path="pricing.endOfServiceBonusMultiplier" format="money" /> par km de la tournée complète (ce bonus paie le retour au hub).
- **XP** : <JobValue job="carrier" path="pricing.xpBase" /> XP par colis, plus 10 XP par km.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier de livreur.

<JobVehicles job="carrier" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="carrier" />
