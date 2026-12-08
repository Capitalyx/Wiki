---
title: Véhicules
description: Garage, concessionnaire, véhicules de métier, bonus de paie, coffre, carburant, réparations et entretien
---

## Concessionnaire

Il y a deux concessionnaires (**Capitalyx Motors**) : un pour les voitures à Los Santos, un pour les hélicoptères à l'aéroport de Los Santos. Approchez-vous du marqueur et appuyez sur `E`.

- **Véhicules Publics** : utilisables par tout le monde.
- **Véhicules Professionnels** : réservés à un métier. Pour les acheter, il faut **exercer ce métier** et avoir le **niveau minimum** affiché. Chaque métier a un véhicule d'entrée de gamme disponible dès le niveau 1, puis des modèles plus chers débloqués avec le niveau.

Un véhicule de métier ne se conduit qu'avec le bon métier. Certains véhicules demandent aussi un nœud débloqué dans l'arbre de compétences du métier.

## Bonus de paie du véhicule

Dans les métiers, un meilleur véhicule augmente la paie : de **×1,0 à ×1,5** selon le modèle (voir la page de chaque [métier](/jobs/)).

- Le bonus ne s'applique qu'à **votre** véhicule, sorti de **votre** garage. Le même modèle appartenant à quelqu'un d'autre paie ×1,0.
- Le véhicule augmente uniquement la **paie**, jamais l'XP.

## Garage

Les garages sont indiqués sur la carte. Appuyez sur `E` dans le marqueur :

- **à pied** : ouvre **Mon Garage**, la liste de vos véhicules (recherche, filtres, favoris) ; choisissez-en un puis **Sortir du garage** ;
- **au volant** : range le véhicule.

Les garages d'hélicoptères (aéroport de Los Santos, Cayo Perico) sont séparés des garages de voitures.

<Aside type="note">

Un véhicule déjà sorti ne peut pas être ressorti tant qu'il existe encore en ville : rangez-le ou attendez 10 minutes. S'il a été détruit ou a disparu, vous pouvez le ressortir tout de suite.

</Aside>

## Coffre

Touche `B` près d'un véhicule pour ouvrir son coffre (touche modifiable). Vous n'avez accès qu'au coffre :

- de **vos** véhicules, sortis de votre garage ;
- de votre **véhicule de métier** pendant une mission qui en a besoin (camion du livreur pendant une tournée, camion du mineur pendant une campagne, camionnette de la station-service, camionnette de la boulangerie).

Les coffres des autres véhicules (PNJ, véhicules d'autres joueurs) sont refusés. La capacité dépend du modèle : 500 kg par défaut, moins pour certains utilitaires (par exemple 100 kg pour les camionnettes de livraison).

## Carburant

Les véhicules consomment du carburant (jauge sur le compteur). Pour faire le plein à une **Pompe à essence** : descendez du véhicule, garez-le près de la pompe, appuyez sur `E` pour remplir et `G` pour arrêter. Prix : **2 $ par % de réservoir**, soit 200 $ le plein complet. Vous ne payez que ce qui a été versé.

## Réparations

Dans un **Atelier de réparation** (icône sur la carte), restez au volant et appuyez sur `E`. La réparation coûte **1 000 $** et remet le véhicule à neuf (carrosserie, moteur, saleté) en quelques secondes.

## Réductions

Le carburant, l'entretien et les réparations baissent avec l'axe **Conduite** (−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" /> % tous les 10 niveaux) et la filière Économies de l'arbre global, dans la limite de −<JobValue job="playerXp" path="config.maxDiscountPct" /> %. La **Boutique Fidélité** propose une réparation gratuite et une réduction sur les réparations. Voir [Progression](/guides/progression/) et [Argent](/guides/money/).

## Entretien quotidien

Une fois par jour, l'entretien de vos véhicules est prélevé : **<JobValue job="upkeep" path="vehicles.dailyPct" /> % du prix catalogue** de chaque véhicule possédé, sauf le moins cher, qui est gratuit. Exemple : avec un véhicule à 12 000 $ et un autre à 60 000 $, vous payez 600 $ par jour. Garder des véhicules dont vous ne vous servez plus a donc un coût. Détails dans [Argent](/guides/money/).

## Véhicule retourné

Si votre véhicule est sur le toit ou sur le côté, restez au volant, arrêté : une aide apparaît en bas de l'écran. Appuyez sur `G` pour le remettre sur ses roues (gratuit, une fois toutes les 5 secondes).

## Taxi PNJ

Sans véhicule sous la main, tapez `/taxi` (à pied) : un taxi vient jusqu'à la route la plus proche. Montez avec `E`, placez un point sur la carte, et le prix s'affiche : <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> par km à vol d'oiseau, minimum <JobValue job="taxiRide" path="fares.minFare" format="money" />, payé au départ. Pendant le trajet, `E` permet d'arriver directement. Retapez `/taxi` pour annuler l'appel.

## Commandes utiles

| Commande | Effet |
|----------|-------|
| `/engine` | Allumer ou éteindre le moteur |
| `/taxi` | Appeler un taxi PNJ, ou l'annuler |
