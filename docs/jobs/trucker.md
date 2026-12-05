---
title: Routier
description: Guide du métier de routier sur Capitalyx (remorques, chaîne industrielle, société de transport)
---

Le routier transporte des remorques entre **7 hubs**. Chaque livraison paie un **fret** (la paie principale du métier). La marchandise transportée vous appartient : vous l'achetez, la transformez en usine et la revendez avec une marge. À partir du niveau 20, vous pouvez aussi fonder une **société de transport** qui rapporte même hors ligne.

Toutes les matières, recettes et prix de vente sont sur la page [Routier : recettes](/guides/trucker-recipes/).

## Comment commencer

1. **Prendre le métier** : choisissez **Routier** au Pôle Emploi.
2. **Avoir un tracteur** : seuls le **Hauler**, le **Packer**, le **Phantom** et le **Phantom Custom** peuvent tirer une remorque du métier. Ils s'achètent au concessionnaire.
3. **Aller à un bureau** : chaque hub a un bureau (blip « Routier : … » sur la carte). À pied devant le bureau, appuyez sur **[E]** pour ouvrir la vue du hub : **Entrepôt**, **Marché**, **Usines**, **Catalogue** et **Société**.

Le suivi de mission, à droite de l'écran, indique à chaque instant l'étape en cours.

### Les tracteurs

<JobVehicles job="trucker" />

Le bonus de fret ne s'applique qu'à un tracteur **à vous**, sorti de votre garage. Tout autre tracteur du bon modèle est accepté mais payé ×1,0. Le tracteur ne change jamais l'XP.

## Les hubs

| Hub | Matières premières vendues |
|---|---|
| Port de Los Santos | — |
| Terminal de Cypress Flats | — |
| Zone industrielle d'Elysian Island | — |
| Sandy Shores | Pétrole brut |
| Fermes de Grapeseed | Céréales, Lait |
| Scierie de Paleto Bay | Grumes |
| Carrière Davis Quartz | Minerai de fer, Minerai de cuivre, Sable |

Chaque hub a ses usines et ses acheteurs : utilisez le filtre par hub de la page [recettes](/guides/trucker-recipes/) pour voir ce qui s'achète, se fabrique et se vend dans un hub.

## La boucle

1. **Acheter** : au **Marché** d'un hub source, achetez des matières premières à prix fixe. Elles vont dans **votre entrepôt de ce hub**.
2. **Charger** : dans l'onglet **Entrepôt**, choisissez un produit, un nombre de lots et un hub de destination. Les lots quittent l'entrepôt et la remorque adaptée au produit (vrac, citerne, plateau, porte-voitures…) apparaît au parc du hub (point GPS). Un seul transport à la fois.
3. **Atteler** : au volant de votre tracteur, reculez sous la remorque. La place de livraison s'affiche alors.
4. **Livrer** : garez la remorque sur la place (aligner sur le rectangle, la flèche indique l'avant), puis appuyez sur **[E]** ou dételez-la. Les lots arrivent dans votre entrepôt du hub de destination et le fret est payé.
5. **Transformer et vendre** : à l'arrivée, lancez une production dans une usine du hub ou vendez au **Marché**, puis chargez le transport suivant.

### Marché

- Les prix sont **fixes** et propres à chaque joueur : il n'y a pas de demande partagée.
- Une matière première ne s'achète qu'à son hub source et se revend moins cher qu'à l'achat (90 %).
- Un produit fabriqué se vend aux hubs acheteurs, jamais au hub de son usine. Son prix = coût de référence + **marge**, et la marge augmente avec votre niveau de routier et l'arbre de compétences.

### Usines

- Les entrées sont prises dans l'entrepôt du hub, les frais sont payés au lancement.
- Chaque recette a une durée par lot. Une production à la fois par recette.
- Une production prête se récupère sur place et va dans l'entrepôt du hub.

### Entrepôts

Un entrepôt par hub, à vous seul. Sa capacité s'agrandit au bureau du hub (capacités et prix sur la page [recettes](/guides/trucker-recipes/#entrepots)). Un entrepôt plein bloque les achats jusqu'à une vente ou un chargement.

## Le fret

Le fret d'une livraison se calcule ainsi :

**(tarif de base + tarif par km × km) × remplissage × bonus de niveau × tracteur × stationnement × arbre**

- **km** : distance par la route entre le bureau de départ et la place de livraison.
- **Remplissage** : lots livrés ÷ capacité de base d'une remorque (plafonné à 1). Une remorque à moitié vide paie moitié. Le bonus de capacité de l'arbre permet d'emporter plus de lots sans augmenter le fret.
- **Niveau** : +3 % par niveau de routier (×3,97 au niveau 100).
- **Stationnement** : parfait (à 1,5 m et 10° près) **+10 %**, bon (à 4 m et 25° près) **+4 %**, sinon rien.
- L'XP suit le même calcul (tarif de base et par km propres), sans le tracteur ni le stationnement.

Au niveau 1 avec un Hauler et une remorque pleine, le fret vise environ 35 000 $/h, quelle que soit la distance.

## Dégâts et lots perdus

- Les dégâts de la remorque font perdre des lots : jusqu'à la moitié des lots pour une remorque détruite, **le double** pour une classe **fragile** (Fragile, Porte-voitures).
- **Citerne dangereuse** (Pétrole brut, Carburant) : trop endommagée, toute la cargaison est perdue et le transport échoue.
- La branche **Logistique** de l'arbre réduit ces pertes.

<Aside type="caution" title="Remorque dételée">

Si la remorque se détache en route, une alerte s'affiche et le GPS vous ramène à elle : raccrochez-la. Laissée à plus de 50 m pendant 60 s, la marchandise est perdue. Dételer sur la place de livraison fait partie du stationnement.

</Aside>

## Abandon et déconnexion

- **Abandon** : tapez `/trucker_cancel` deux fois en 10 secondes (ou utilisez le bouton de la vue). Avant l'attelage, les lots sont rendus à l'entrepôt de départ. Après, ils sont perdus.
- **Déconnexion ou changement de métier** : le transport s'arrête, sans fret. Les lots encore intacts reviennent dans l'entrepôt de départ (une citerne dangereuse trop abîmée ne rend rien).
- **Échec** : remorque détruite, laissée trop longtemps ou citerne dangereuse trop endommagée. Les lots sont perdus.
- Un redémarrage du serveur rend le transport en cours à l'entrepôt de départ.

## Arbre de compétences

Un point par niveau de routier. Quatre branches de quatre rangs, plus un palier de prestige.

<SkillTreeTable tree="trucker" />

## Société de transport

Dès le **niveau <JobValue job="truckerCompany" path="config.requiredLevel" />** de routier, l'onglet **Société** du bureau permet de fonder votre société de transport (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />). Des chauffeurs PNJ livrent pour vous et remplissent une caisse, **même quand vous n'êtes pas connecté**.

- **Garages** : un par hub (de 120 000 $ à 200 000 $ selon le hub), <JobValue job="truckerCompany" path="config.slotsPerGarage" /> places de chauffeur chacun, plus les places de la branche Société de l'arbre.
- **Chauffeurs** : on embauche un chauffeur en lui achetant un camion. Le camion fixe son multiplicateur de revenu, et il peut être amélioré plus tard. Licencier un chauffeur ne rembourse rien.

| Camion du chauffeur | Prix | Revenu |
|---|---|---|
| Hauler | <JobValue job="truckerCompany" path="config.trucks.hauler.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.hauler.mult" format="mult" /> |
| Packer | <JobValue job="truckerCompany" path="config.trucks.packer.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.packer.mult" format="mult" /> |
| Phantom | <JobValue job="truckerCompany" path="config.trucks.phantom.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.phantom.mult" format="mult" /> |
| Phantom Custom | <JobValue job="truckerCompany" path="config.trucks.phantom3.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.phantom3.mult" format="mult" /> |

- **Niveau des chauffeurs** : +<JobValue job="truckerCompany" path="config.driverLevelBonusPct" format="pct" /> % de revenu par niveau (un niveau toutes les <JobValue job="truckerCompany" path="config.hoursPerDriverLevel" /> h travaillées, niveau <JobValue job="truckerCompany" path="config.maxDriverLevel" /> maximum). Ils ne travaillent que tant que la caisse n'est pas pleine.
- **Caisse** : elle se remplit jusqu'à <JobValue job="truckerCompany" path="config.officeCapHours.0" /> h de revenu. Les améliorations du bureau la portent à <JobValue job="truckerCompany" path="config.officeCapHours.1" /> h (<JobValue job="truckerCompany" path="config.officeUpgradePrices.0" format="money" />) puis <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h (<JobValue job="truckerCompany" path="config.officeUpgradePrices.1" format="money" />).
- **Encaisser** : en personne, au bureau d'un hub où vous possédez un garage.

## Commande

| Commande | Effet |
|---|---|
| `/trucker_cancel` | Abandonne le transport en cours (à taper deux fois en 10 s) |

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="trucker" :sections="['pricing']" />
