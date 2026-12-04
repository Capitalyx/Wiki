---
title: Conductor de Tren
description: Guía del oficio de conductor de tranvía en Capitalyx (trenes, estaciones, paga)
---

El conductor de tren conduce el tranvía (metro) por su línea, ida y vuelta. Cada estación atendida se paga.

## Dónde encontrar este trabajo

Ve al **depósito del tranvía** (blip «Tranvía/Metro»).

<div class="job-gallery">

![Depósito del tranvía](/assets/img/jobs/trainconductor/TramStationPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'trainconductor', label: 'Tranvía/Metro' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Conductor de Tren** en un Centro de Empleo.
2. **Ir al depósito**: en el marcador del depósito, pulsa **[E]**.
3. **Elegir un tren**: el menú ofrece 4 trenes, desbloqueados por nivel. No hay nada que comprar: el tren aparece en el depósito.

| Tren | Nivel requerido | Vagones | Bono de paga |
|---|---|---|---|
| Tranvía N°1 | 1 | 1 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.28" format="mult" /> |
| Tranvía N°2 | 10 | 3 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.29" format="mult" /> |
| Tranvía N°3 | 25 | 5 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.30" format="mult" /> |
| Tranvía N°4 | 50 | 10 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.31" format="mult" /> |

## La línea

La línea tiene 10 estaciones a la ida y 10 a la vuelta.

1. Avanza hasta la siguiente estación (punto en el mapa).
2. Frena hasta detenerte por completo: las puertas se abren.
3. Espera a que se cierren las puertas antes de salir. La estación se paga.

## Paga

<JobPaySummary job="trainconductor" vehicle="level" />

Cada estación atendida paga **<JobValue job="trainconductor" path="pricing.baseFare" format="money" /> × nivel × tren** y unos <JobValue job="trainconductor" path="pricing.baseXp" /> XP.

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="trainconductor" />
