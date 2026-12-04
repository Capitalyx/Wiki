---
title: Mécanicien
description: Guide du métier de mécanicien sur Capitalyx (dépannages, vente ou stock, revente et dépanneuses)
---

Le mécanicien va chercher un véhicule en panne et le ramène au dépôt du garage. Il le vend tout de suite, ou le garde en stock pour le réparer, l'améliorer et le revendre plus cher.

## Où chercher ce métier

Tout se passe au garage **Benny's** : début de mission, zone de dépôt et atelier.

<div class="job-gallery">

![Garage Benny's](/assets/img/jobs/mechanic/BennysPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'mechanic', label: 'Benny\'s Original Motor Works' }]" />

## Comment commencer

1. **Prendre le métier** : choisissez **Mécanicien** dans un Pôle Emploi.
2. **Avoir une dépanneuse** : Towtruck ou Towtruck (petite) (voir [Véhicules](#véhicules)).
3. **Démarrer une mission** : au volant de la dépanneuse, sur le marqueur du garage, appuyez sur **[E]**.

## Le dépannage

1. **Rejoindre le véhicule** : un véhicule en panne apparaît quelque part en ville (Sultan, Banshee, Buffalo, Comet, Elegy ou Dominator). Suivez le GPS.
2. **Le ramener** : montez dedans ou remorquez-le avec la dépanneuse jusqu'à la **zone de dépôt** du garage.
3. **Choisir** dans le menu :
   - **Vendre maintenant** : paie immédiate.
   - **Stocker** : pas de paie immédiate, le véhicule rejoint votre stock (voir ci-dessous).

L'XP de la mission est donnée dans les deux cas.

## Le stock mécano

À l'**atelier mécano** du garage, **[E]** ouvre votre **Stock Mécano** (<JobValue job="mechanic" path="reward.resale.maxStock" /> véhicules au maximum). Sans sortir le véhicule, vous pouvez :

- **Réparer** : le coût dépend des dégâts, jusqu'à <JobValue job="mechanic" path="reward.resale.repairBaseCost" format="money" /> pour un véhicule détruit.
- **Personnaliser** (améliorations payantes) : Moteur, Freins, Transmission, Suspension, Blindage (4 niveaux chacun) et Turbo. Chaque niveau ajoute le même bonus de revente mais coûte plus cher que le précédent.
- **Sortir** puis **Vendre** : sortez le véhicule et conduisez-le jusqu'à un **point de revente** (marqueur), puis appuyez sur **[E]**.

Prix de revente : **valeur du modèle × état × (1 + améliorations) × niveau**

- **État** : de ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMin" /> (carrosserie et moteur détruits) à ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMax" /> (réparé).
- **Améliorations** : +<JobValue job="mechanic" path="reward.resale.customizationBonusPerLevel" format="pct" /> % par niveau d'amélioration payante (Turbo = 1 niveau), +<JobValue job="mechanic" path="reward.resale.customizationBonusMax" format="pct" /> % au maximum. La personnalisation gratuite ne compte pas.
- Pas de bonus de dépanneuse sur la revente.

## Paie

<JobPaySummary job="mechanic" />

- **Vendre maintenant** : <JobValue job="mechanic" path="reward.basePay.min" format="money" /> à <JobValue job="mechanic" path="reward.basePay.max" format="money" /> × dépanneuse × niveau.
- **XP** : <JobValue job="mechanic" path="reward.baseXp.min" /> à <JobValue job="mechanic" path="reward.baseXp.max" /> XP par véhicule ramené, vendu ou stocké.

## Véhicules

Vendus au concessionnaire. Le niveau requis est celui du métier de mécanicien.

<JobVehicles job="mechanic" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="mechanic" />
