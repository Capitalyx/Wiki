---
title: Mecánico
description: Guía del oficio de mecánico en Capitalyx (averías, venta o almacén, reventa y grúas)
---

El mecánico va a buscar un vehículo averiado y lo lleva al depósito del taller. Lo vende enseguida, o lo guarda en su almacén para repararlo, mejorarlo y revenderlo más caro.

## Dónde encontrar este trabajo

Todo pasa en el taller **Benny's**: inicio de misión, zona de depósito y taller.

<div class="job-gallery">

![Taller Benny's](/assets/img/jobs/mechanic/BennysPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'mechanic', label: 'Benny\'s Original Motor Works' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Mecánico** en un Centro de Empleo.
2. **Tener una grúa**: Towtruck o Towtruck (petite) (ver [Vehículos](#vehículos)).
3. **Empezar una misión**: al volante de la grúa, en el marcador del taller, pulsa **[E]**.

## El remolque

1. **Llegar al vehículo**: aparece un vehículo averiado en algún lugar de la ciudad (Sultan, Banshee, Buffalo, Comet, Elegy o Dominator). Sigue el GPS.
2. **Traerlo**: súbete o remólcalo con la grúa hasta la **Zona de Depósito** del taller.
3. **Elegir** en el menú:
   - **Vender ahora**: paga inmediata.
   - **Almacenar**: sin paga inmediata, el vehículo va a tu almacén (ver abajo).

La XP de la misión se da en ambos casos.

## El almacén del mecánico

En el **Taller del mecánico**, **[E]** abre tu **Almacén del Mecánico** (<JobValue job="mechanic" path="reward.resale.maxStock" /> vehículos como máximo). Sin sacar el vehículo, puedes:

- **Reparar**: el coste depende de los daños, hasta <JobValue job="mechanic" path="reward.resale.repairBaseCost" format="money" /> para un vehículo destrozado.
- **Personalizar** (mejoras de pago): Motor, Frenos, Transmisión, Suspensión, Blindaje (4 niveles cada una) y Turbo. Cada nivel añade el mismo bono de reventa pero cuesta más que el anterior.
- **Sacar** y luego **Vender**: saca el vehículo y llévalo a un **Punto de reventa** (marcador), luego pulsa **[E]**.

Precio de reventa: **valor del modelo × estado × (1 + mejoras) × nivel**

- **Estado**: de ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMin" /> (carrocería y motor destrozados) a ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMax" /> (reparado).
- **Mejoras**: +<JobValue job="mechanic" path="reward.resale.customizationBonusPerLevel" format="pct" /> % por nivel de mejora de pago (Turbo = 1 nivel), +<JobValue job="mechanic" path="reward.resale.customizationBonusMax" format="pct" /> % como máximo. La personalización gratuita no cuenta.
- Sin bono de grúa en la reventa.

## Paga

<JobPaySummary job="mechanic" />

- **Vender ahora**: de <JobValue job="mechanic" path="reward.basePay.min" format="money" /> a <JobValue job="mechanic" path="reward.basePay.max" format="money" /> × grúa × nivel.
- **XP**: de <JobValue job="mechanic" path="reward.baseXp.min" /> a <JobValue job="mechanic" path="reward.baseXp.max" /> XP por vehículo traído, vendido o almacenado.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de mecánico.

<JobVehicles job="mechanic" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="mechanic" />
