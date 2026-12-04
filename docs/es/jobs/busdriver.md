---
title: Conductor de Autobús
description: Guía del oficio de conductor de autobús en Capitalyx (líneas, paradas, paga y autobuses)
---

El conductor de autobús recorre una línea parada a parada y vuelve a la estación de autobuses. La línea se paga en la terminal, según su longitud y su número de paradas.

## Dónde encontrar este trabajo

Ve a la **estación de autobuses** (blip «Estación de Autobuses»).

<InteractiveMap :markers="[{ point: 'busdriver', label: 'Estación de Autobuses' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Conductor de Autobús** en un Centro de Empleo.
2. **Sacar un autobús**: un autobús del oficio (ver [Vehículos](#vehículos)), comprado en el concesionario y sacado de tu garaje.
3. **Elegir una línea**: en la estación, cada línea tiene su andén de salida («Punto de partida Línea 1» a «4»). Al volante del autobús, pulsa **[E]** en el andén de la línea que quieras.

El seguimiento de misión, a la derecha de la pantalla, indica la siguiente parada.

## La línea

1. Sigue el GPS hasta la siguiente parada.
2. Detén por completo el autobús en la zona de la parada.
3. Quédate en la parada mientras los pasajeros bajan y suben.
4. La última parada es la vuelta a la estación: allí se paga la línea.

Si dejas el oficio o te desconectas por el camino, la línea se pierde y no se paga nada.

## Paga

<JobPaySummary job="bus" />

Una línea terminada paga:

**(<JobValue job="bus" path="pricing.baseFare" format="money" /> + <JobValue job="bus" path="pricing.farePerKm" format="money" /> por km de línea + <JobValue job="bus" path="pricing.farePerStop" format="money" /> por parada) × nivel × autobús**

- **XP**: <JobValue job="bus" path="pricing.baseXp" /> XP + <JobValue job="bus" path="pricing.xpPerKm" /> XP por km + <JobValue job="bus" path="pricing.xpPerStop" /> XP por parada.
- Las líneas más largas pagan más, para un ritmo por hora parecido.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de conductor de autobús.

<JobVehicles job="bus" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="bus" />
