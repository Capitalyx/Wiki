---
title: Pilote d'Hélicoptère
description: Guide du métier de pilote d'hélicoptère sur Capitalyx (courses en hélicoptère, paie et appareils)
---

Le pilote d'hélicoptère embarque un client sur un toit ou un héliport de la ville et le dépose à un autre. Chaque course est payée à la dépose.

## Où chercher ce métier

Les courses partent de l'**héliport de La Puerta**, près de la marina de Vespucci (blip « Pilote d'hélicoptère »).

<InteractiveMap :markers="[{ point: 'helicopter', label: 'Héliport (Pilote d\'hélicoptère)' }]" />

Les hélicoptères s'achètent au **concessionnaire de l'aéroport** (LSIA) et se rangent dans le garage avions de l'aéroport.

## Comment commencer

1. **Prendre le métier** : choisissez **Pilote d'Hélicoptère** dans un Pôle Emploi.
2. **Avoir un hélicoptère** : achetez-en un au concessionnaire de l'aéroport (voir [Véhicules](#véhicules)), puis sortez-le du garage avions.
3. **Aller à l'héliport** : posez-vous sur le marqueur de l'héliport et appuyez sur **[E]** pour commencer la route N°1.

## La course

1. **Prise en charge** : suivez le GPS jusqu'au client, posez-vous dans la zone verte et appuyez sur **[E]** pour le faire monter.
2. **Dépose** : volez jusqu'à la destination, posez-vous dans la zone et appuyez sur **[E]** pour le faire descendre. La course est payée.
3. **Enchaîner** : juste après, **[E]** lance une nouvelle course sans repasser par l'héliport, **[X]** arrête le service. Sans réponse, le service s'arrête tout seul après quelques secondes.

## Paie

<JobPaySummary job="helicopter" />

Chaque course rapporte **<JobValue job="helicopter" path="pricing.fareUnit" format="money" /> × hélicoptère × niveau**, à ± <JobValue job="helicopter" path="pricing.fareVarianceRange" format="money" /> près, et environ <JobValue job="helicopter" path="pricing.baseXp" /> XP.

## Véhicules

Vendus au concessionnaire de l'aéroport. Le niveau requis est celui du métier de pilote d'hélicoptère.

<JobVehicles job="helicopter" />

## Tarifs et récompenses

Les données ci-dessous proviennent directement de la configuration du serveur et se mettent à jour automatiquement.

<JobPricingTable job="helicopter" />
