---
title: Conductor de Taxi
description: Guía del oficio de taxista en Capitalyx (rutas, carreras, bonus nocturno y taxis)
---

El taxista encadena carreras en una ruta elegida según su nivel. Cada carrera se paga al dejar al cliente.

## Dónde encontrar este trabajo

Ve al **centro de taxis** (blip «Taxi»), justo al sur del Casino, al este de la ciudad.

<div class="job-gallery">

![Edificio de taxis](/assets/img/jobs/cab/cabbuilding.webp)

</div>

<InteractiveMap :markers="[{ point: 'cab', label: 'Downtown Cab Co.' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Taxi** en un Centro de Empleo.
2. **Tener un taxi**: compra uno en el concesionario (ver [Vehículos](#vehículos)) y sácalo de tu garaje. No hay alquiler ni taxi regalado.
3. **Elegir una ruta**: en el centro de taxis, cada ruta tiene su marcador de salida. Al volante del taxi, pulsa **[E]** en el de la ruta que quieras.

## Las rutas

| Ruta | Nivel requerido | Zona | Carreras por ronda |
|---|---|---|---|
| 1 | 1 | Distrito Casino, Este Los Santos | 1 a 2 |
| 2 | 10 | Centro, Norte Los Santos | 3 a 4 |
| 3 | 40 | Del Perro, LSIA, Terminal | 5 a 6 |
| 4 | 60 | Sandy Shores, Paleto Bay, Grapeseed | 7 a 8 |

En cada carrera: recoge al cliente (GPS), detente mientras sube, llévalo a la zona de llegada y detente para que baje. Al final de una ronda, pulsa **[E]** en los segundos siguientes para repetir la misma ruta sin volver al centro.

## Paga

<JobPaySummary job="taxi" />

- **Cada carrera** paga el importe fijo de su ruta (`Bono fijo` en la tabla al final de la página).
- **Última carrera de la ronda**: se añade un bono aleatorio (`Bono aleatorio`, mín. – máx.).
- **XP**: cada carrera da la XP indicada para su ruta.
- El importe crece con la ruta: unos +10 % de ganancia por hora por cada ruta desbloqueada.

<Aside type="tip" title="Bonus nocturno">

De <JobValue job="taxi" path="pricing.nightShift.startHour" /> h a <JobValue job="taxi" path="pricing.nightShift.endHour" /> h (hora del juego), las carreras pagan <JobValue job="taxi" path="pricing.nightShift.bonusMultiplier" format="mult" />, a partir del **nivel <JobValue job="taxi" path="pricing.nightShift.minLevel" />** de taxi.

</Aside>

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de taxi.

<JobVehicles job="taxi" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="taxi" />
