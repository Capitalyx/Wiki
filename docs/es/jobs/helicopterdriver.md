---
title: Piloto de Helicóptero
description: Guía del oficio de piloto de helicóptero en Capitalyx (vuelos con clientes, paga y aparatos)
---

El piloto de helicóptero recoge a un cliente en una azotea o un helipuerto de la ciudad y lo deja en otro. Cada vuelo se paga al dejar al cliente.

## Dónde encontrar este trabajo

Los vuelos salen del **helipuerto de La Puerta**, cerca del puerto deportivo de Vespucci (blip «Piloto de Helicópteros»).

<InteractiveMap :markers="[{ point: 'helicopter', label: 'Helipuerto (Piloto de Helicópteros)' }]" />

Los helicópteros se compran en el **concesionario del aeropuerto** (LSIA) y se guardan en el garaje de aviones del aeropuerto.

## Cómo empezar

1. **Coger el oficio**: elige **Piloto de Helicóptero** en un Centro de Empleo.
2. **Tener un helicóptero**: compra uno en el concesionario del aeropuerto (ver [Vehículos](#vehículos)) y sácalo del garaje de aviones.
3. **Ir al helipuerto**: aterriza en el marcador del helipuerto y pulsa **[E]** para empezar la ruta N°1.

## El vuelo

1. **Recogida**: sigue el GPS hasta el cliente, aterriza en la zona verde y pulsa **[E]** para que suba.
2. **Destino**: vuela hasta el destino, aterriza en la zona y pulsa **[E]** para que baje. El vuelo se paga.
3. **Encadenar**: justo después, **[E]** lanza un nuevo vuelo sin volver al helipuerto, **[X]** termina el servicio. Sin respuesta, el servicio termina solo al cabo de unos segundos.

## Paga

<JobPaySummary job="helicopter" />

Cada vuelo paga **<JobValue job="helicopter" path="pricing.fareUnit" format="money" /> × helicóptero × nivel**, con un margen de ± <JobValue job="helicopter" path="pricing.fareVarianceRange" format="money" />, y unos <JobValue job="helicopter" path="pricing.baseXp" /> XP.

## Vehículos

Se venden en el concesionario del aeropuerto. El nivel requerido es tu nivel de piloto de helicóptero.

<JobVehicles job="helicopter" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="helicopter" />
