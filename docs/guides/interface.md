---
title: Interface
description: HUD, éditeur de HUD, suivi de mission, menu X, inventaire, coffre, chat et notifications
---

Les touches indiquées sont celles par défaut. Elles se changent dans **Paramètres → Configuration des touches → FiveM** (touches `X`, `TAB` et `B`).

## Le HUD

| Élément | Contenu |
|---------|---------|
| **Argent et métier** | Votre argent et votre métier actuel (en haut à droite) |
| **Mission en cours** | Ce qu'il faut faire maintenant (voir plus bas) |
| **Tutoriel** | L'étape du tutoriel en cours |
| **Rush de métier** | Le métier qui paie plus en ce moment |
| **Objectif commun** | La progression de l'objectif du serveur et votre part |
| **Station-service** | Les clients et la citerne quand votre station est en service |
| **Four de la boulangerie** | La cuisson de la fournée, près du four de votre boulangerie |
| **Compteur du véhicule** | Vitesse, carburant et dégâts |
| **Tableau de bord train** | Infos du train ou du tram en service |
| **Barre d'XP** | L'XP gagnée et les montées de niveau |

### Éditer le HUD : `/hud_edit`

La commande `/hud_edit` ouvre l'éditeur :

- glissez chaque élément à la souris pour le placer ;
- cliquez sur un élément pour régler sa **Taille**, ou le **Masquer** ; la molette de la souris au-dessus d'un élément change aussi sa taille ;
- flèches du clavier pour ajuster finement (Maj = ×10) ;
- **Adapter à la résolution** agrandit ou réduit tout le HUD selon votre écran (référence 1920×1080) ;
- **Réinitialiser** (un élément) ou **Tout réinitialiser** ;
- **Enregistrer** pour garder la disposition, **Annuler** ou `Échap` pour quitter sans rien changer.

Le **Chat** et la **Minimap** se règlent aussi dans l'éditeur (position, taille, masquer). Un chat masqué s'ouvre toujours avec `T`. La grande carte et les notifications ne se déplacent pas.

La disposition est enregistrée sur votre PC.

## Suivi de mission

Pendant un métier, le panneau **Mission en cours** affiche l'objectif actuel, un détail et une barre de progression (arrêts, colis, litres…). Il se met à jour tout seul à chaque étape. `/stopJob` arrête le service et vide le panneau.

Dans la **Zone de Repos**, s'il est libre, le même panneau affiche vos points de fidélité, le temps compté aujourd'hui et quand votre bonus repos est prêt (voir [Argent](/guides/money/#zone-de-repos-et-boutique-fidélité)).

## Le menu X

Touche `X` :

| Onglet | Contenu |
|--------|---------|
| **Joueurs en ligne** | Qui joue en ce moment, avec son métier et son niveau total |
| **Profil** | Axes Joueur, Conduite, Force, arbre global, bonus actifs, statistiques |
| **Défis** | Défis du jour et de la semaine |
| **Succès** | Paliers permanents et leurs récompenses |
| **Classements** | Gains de la semaine, fortune, niveau total, par métier |
| **Immobilier** | Vos biens, leur loyer et leur caisse |

Voir [Progression](/guides/progression/) et [Argent](/guides/money/) pour le détail de chaque onglet.

Autres menus : `/skills` (niveaux de tous vos métiers), le **Pôle Emploi** (choisir un métier, ouvrir son arbre de compétences), le garage et le concessionnaire (voir [Véhicules](/guides/vehicles/)).

## Inventaire

Touche `TAB` : **Mon inventaire**.

- **Poches** : 40 cases et **50 kg** de base. L'axe **Force** ajoute 2 kg tous les 10 niveaux, l'arbre global jusqu'à 15 kg.
- Cliquez sur un objet pour voir ses détails et ses actions (**Utiliser**, **Donner**, **Poser au sol**).

| Raccourci | Action |
|-----------|--------|
| Glisser | Déplacer |
| Maj + clic | Tout transférer |
| Ctrl + clic | Diviser une pile |
| Double-clic | Utiliser / prendre |
| Clic droit | Actions |
| `Échap` | Fermer |

**Au sol** : un objet posé apparaît sous forme de sac. Les objets posés au même endroit se regroupent. Pour les ramasser, ouvrez l'inventaire juste à côté : ils apparaissent dans la colonne **Sol**. Un dépôt auquel personne ne touche disparaît au bout de 15 minutes.

**Donner** : à un joueur proche. Certains objets ne peuvent pas être donnés (minerais et lingots du mineur, par exemple).

**Coffre** : touche `B` près de votre véhicule. Seuls vos véhicules et votre véhicule de métier en mission sont accessibles (voir [Véhicules](/guides/vehicles/#coffre)).

**Fournisseur** : certains lieux (quai du livreur, entrepôt de la station-service, fournisseur de la boulangerie) ouvrent une colonne **Fournisseur** : glissez un article dans vos poches pour le prendre ou l'acheter.

## Chat

Touche `T`. Onglets :

- **Général** : tout le serveur ;
- **Jobs** : seulement les joueurs qui ont le même métier que vous (aussi avec `/job <message>`) ;
- **Serveur** : annonces du serveur (montées de niveau, événements), en lecture seule.

Messages privés : `/mp <ID unique> <message>` ouvre un onglet **MP** avec ce joueur. `/mpclose` ferme la conversation privée ouverte.

Votre rôle Discord (staff, bêta-testeur…) s'affiche en couleur devant votre nom.

<Aside type="tip">

Dans le chat, `Tab` complète les commandes et `↑` `↓` choisissent dans la liste de suggestions.

</Aside>

## Notifications

Les messages du jeu (paie, erreurs, récompenses, entretien…) s'affichent en notifications à l'écran pendant quelques secondes. Les messages importants (montée de niveau, rush, objectif commun) ont aussi leur élément de HUD.

## Commandes de l'interface

| Commande | Effet |
|----------|-------|
| `/hud_edit` | Éditer la disposition du HUD |
| `/skills` | Niveaux de tous vos métiers |
| `/tuto` | Rouvrir l'intro du tutoriel, ou remettre le GPS de l'étape en cours |
| `/setLang <fr\|en\|es\|de>` | Changer la langue |
| `/wiki` | Ouvrir ce wiki |
| `/discord` | Ouvrir le Discord |
