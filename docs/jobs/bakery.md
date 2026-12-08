---
title: Boulangerie
description: Guide de la boulangerie sur Capitalyx (achat, ingrédients, cuisson, vitrine, clients au comptoir, commandes à livrer, niveau, recettes et améliorations)
---

La boulangerie est un commerce que vous achetez et faites tourner vous-même : vous achetez les ingrédients, vous enfournez, vous remplissez la vitrine, vous servez les clients au comptoir et vous livrez les commandes des pros. Rien ne se vend sans vous : les clients ne viennent que pendant le service, en votre présence.

Ce n'est pas un métier du Pôle Emploi : la boulangerie s'achète et se joue quel que soit votre métier. Chaque joueur a **sa propre** boulangerie, au même endroit.

<Aside type="caution" title="En test">

La boulangerie est en cours de test : les réglages peuvent encore changer. Son emplacement, à Little Seoul, n'est pas définitif.

</Aside>

## Où la trouver

- **Boulangerie** : à Little Seoul, à l'ouest de Los Santos.
- **Fournisseur de la boulangerie** : l'entrepôt de La Mesa, où l'on achète les ingrédients.

<InteractiveMap height="420px" :markers="[{ point: 'bakery', label: 'Boulangerie' }, { point: 'bakerySupplier', label: 'Fournisseur de la boulangerie' }]" />

## Acheter la boulangerie

Dans la boutique, **[E]** (« Gérer la boulangerie ») ouvre le menu : onglets **Fournil**, **Vitrine**, **Commandes**, **Améliorations** et **Entreprise**. La boulangerie coûte **<JobValue job="bakery" path="economy.purchasePrice" format="money" />**. L'achat, les améliorations et l'encaissement se font sur place.

Le suivi de mission, à droite de l'écran, indique la prochaine chose à faire (fournée à sortir, client au comptoir, commande à livrer, réserve vide…).

## Les ingrédients

Les ingrédients sont de vrais objets, déplacés à la main dans l'inventaire. Le fournisseur et la réserve ne sont accessibles qu'une fois la boulangerie achetée.

<Steps>

1. **Sortir la camionnette** depuis le menu (onglet Entreprise).
2. **Acheter chez le fournisseur** : ouvrez le fournisseur (**[E]**) et glissez les ingrédients dans vos poches. Ils sont payés au prix de gros.
3. **Charger** : rangez-les dans le coffre de la camionnette.
4. **Ranger dans la réserve** : à la boulangerie, sortez-les du coffre et déposez-les dans la **réserve de la boulangerie**. Elle n'accepte que les ingrédients, dans la limite de sa capacité (en nombre d'ingrédients).

</Steps>

Les fournées prennent les ingrédients **dans la réserve**, pas dans vos poches. La camionnette est la vôtre tant qu'elle existe : son coffre est vidé quand elle disparaît.

<BakeryTables table="ingredients" />

## La cuisson

Dans le menu, onglet **Fournil** : choisissez un compartiment libre du four, puis une recette, et **Enfourner**. Il faut les ingrédients en réserve et assez de place en vitrine pour toute la fournée.

Ensuite, allez au four et sortez la fournée avec **[E]** (« Sortir la fournée ») au bon moment. Une jauge (« Four de la boulangerie ») suit la cuisson :

| Moment de la sortie | Cuisson | Résultat |
|---------------------|---------|----------|
| Avant <JobValue job="bakery" path="economy.underStartPct" format="pct" /> % du temps de cuisson | Pas cuit | Impossible de la sortir |
| Jusqu'à la fin du temps de cuisson | Pas assez cuit | Moitié de la fournée |
| Dans les <JobValue job="bakery" path="economy.perfectWindow" /> s qui suivent | **Parfait** | Fournée complète **+ 1 pièce**, et <JobValue job="bakery" path="economy.xpPerfectBatch" /> XP d'entreprise en plus |
| Pendant les <JobValue job="bakery" path="economy.burnSeconds" /> s suivantes | Trop cuit | Moitié de la fournée |
| Au-delà | Brûlé | Tout est perdu |

Une fournée brûlée doit quand même être sortie pour libérer le compartiment. Une fournée oubliée reste dans le four et finit brûlée. Chaque fournée sortie donne de l'XP **Force**.

## La vitrine et la fraîcheur

Les fournées sorties vont directement en vitrine. Le pain ne reste pas frais longtemps :

- **Frais** pendant <JobValue job="bakery" path="economy.freshMinutes" /> min après la sortie du four : prix plein.
- **De la veille** jusqu'à <JobValue job="bakery" path="economy.staleMinutes" /> min : <JobValue job="bakery" path="economy.stalePriceFactor" format="pct" /> % du prix. S'il reste du frais, un client sur deux le refuse et prend du frais à la place.
- Au-delà, le lot est **jeté**.

Les pièces les plus anciennes partent toujours en premier. Enfournez ce que vous pouvez vendre.

## Les clients au comptoir

1. **Ouvrir le service** depuis le menu. Le service se ferme si vous vous éloignez de la boutique.
2. Un client à la fois entre, environ toutes les <JobValue job="bakery" path="economy.baseCustomerInterval" /> s. Il prend un panier dans ce qui est **en vitrine**. Vitrine vide : aucun client.
3. **Encaisser** : derrière le comptoir, **[E]** (« Caisse ») ouvre la caisse de la boulangerie. Scannez chaque article, puis rendez la monnaie.

Un client au comptoir attend <JobValue job="bakery" path="economy.customerTimeout" /> s au plus, puis repart sans payer (les pièces restent en vitrine).

<Aside type="caution" title="Rendre la monnaie">

Monnaie exacte : pourboire selon la patience du client (<JobValue job="bakery" path="economy.tipTiers.0.rate" format="pct" /> % s'il lui reste au moins <JobValue job="bakery" path="economy.tipTiers.0.minPatience" format="pct" /> % de patience, <JobValue job="bakery" path="economy.tipTiers.1.rate" format="pct" /> % s'il lui en reste au moins <JobValue job="bakery" path="economy.tipTiers.1.minPatience" format="pct" /> %). Pas assez : pas de pourboire. Trop : la différence est perdue.

</Aside>

## Les commandes à livrer

Des pros (cafés, hôtels, restaurants, bureaux…) passent des commandes, visibles dans l'onglet **Commandes**. Le tableau se renouvelle toutes les <JobValue job="bakery" path="economy.orderRefreshMinutes" /> min. Une commande demande 2 ou 3 de vos produits débloqués, de <JobValue job="bakery" path="economy.orderMinUnits" /> à <JobValue job="bakery" path="economy.orderMaxUnits" /> pièces en tout (au plus les trois quarts de la capacité de votre vitrine), et paie **×<JobValue job="bakery" path="economy.orderPriceFactor" />** le prix de la vitrine.

<Steps>

1. **Accepter** la commande : vous avez <JobValue job="bakery" path="economy.orderDeadlineMinutes" /> min pour la livrer. Une seule commande à la fois.
2. **Préparer** à la boulangerie (onglet Commandes) : les pièces sont prises dans la vitrine et vous recevez une **caisse de commande**. Les pièces de la veille sont payées moitié prix.
3. **Charger** la caisse dans le coffre de la camionnette et suivre le GPS jusqu'au client.
4. **Livrer** : sortez la caisse du coffre, portez-la à pied jusqu'au point et appuyez sur **[E]** (« Livrer la caisse »). La camionnette doit être garée à proximité.

</Steps>

La paie va dans la caisse de la boulangerie. Délai dépassé, commande annulée ou déconnexion : la caisse disparaît et rien n'est remboursé. La caisse de commande ne peut pas être donnée à un autre joueur.

## La caisse

Toutes les ventes (comptoir et commandes) vont dans la caisse de la boulangerie. Encaissez-la quand vous voulez depuis le menu (**Encaisser**), à la boulangerie.

## Niveau de la boulangerie

Chaque vente donne de l'XP d'entreprise (<JobValue job="bakery" path="economy.xpPerSaleDollar" /> XP par $ vendu), plus un bonus pour chaque fournée parfaite, sur la même courbe que les métiers (niveau 100 au maximum). Chaque niveau ajoute **+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" /> %** aux ventes et débloque de nouvelles recettes. Les bonus globaux (axe Joueur du profil, arbre global, Boutique Fidélité) s'appliquent aussi aux ventes, au moment de la vente.

Le niveau de la boulangerie ne compte ni dans le niveau total ni dans les classements des métiers.

## Recettes

Prix d'une pièce fraîche en vitrine. La fournée est le nombre de pièces d'une cuisson réussie (une de plus si elle est parfaite).

<BakeryTables table="recipes" />

## Améliorations

Achetées dans le menu (onglet Améliorations), palier par palier. Les compartiments du four permettent plusieurs fournées en même temps ; la vitrine fixe aussi la taille maximale d'un panier ; l'amélioration des commandes ajoute des offres au tableau et augmente leur paie.

<BakeryTables table="upgrades" />
