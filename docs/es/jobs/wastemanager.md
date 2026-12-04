---
title: Recolector de Basura
description: Guía del oficio de recolector de basura en Capitalyx (rutas de recogida, paga y camiones de basura)
---

El recolector vacía a pie los puntos de recogida de su ruta y luego devuelve el camión de basura al depósito para cobrar.

## Dónde encontrar este trabajo

Ve al **depósito de gestión de residuos** (blip «Gestión de Residuos»), en el sur de Los Santos.

<div class="job-gallery">

![Depósito de gestión de residuos](/assets/img/jobs/wastemanager/WasteManagerPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'wastemanager', label: 'Gestión de Residuos' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Recolector de Basura** en un Centro de Empleo.
2. **Tener un camión de basura**: Trashmaster o Trashmaster (compact) (ver [Vehículos](#vehículos)).
3. **Empezar la ruta**: al volante del camión, en el marcador del depósito, pulsa **[E]**. Una ruta tiene de 4 a <JobValue job="wastemanager" path="pricing.maxPointsPerService" /> puntos de recogida.

## La ruta

1. Sigue el GPS hasta el punto de recogida.
2. Baja del camión y pulsa **[E]** en el punto verde para recoger la basura.
3. Pasa al punto siguiente.
4. Cuando todos los puntos estén vacíos, vuelve al depósito y pulsa **[E]** para terminar el servicio y cobrar.

## Paga

<JobPaySummary job="wastemanager" />

La ruta se paga en el depósito:

**(<JobValue job="wastemanager" path="pricing.payPerPoint" format="money" /> por punto recogido × camión + un bono de <JobValue job="wastemanager" path="pricing.fullRouteBonus" format="money" /> con al menos <JobValue job="wastemanager" path="pricing.fullRouteBonusThreshold" /> puntos) × nivel**

- **XP**: <JobValue job="wastemanager" path="pricing.xpPerPoint" /> XP por punto recogido.
- Una ruta sin ningún punto recogido no paga nada.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de recolector de basura.

<JobVehicles job="wastemanager" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="wastemanager" />
