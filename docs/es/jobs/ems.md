---
title: EMS / Paramédico
description: Guía del oficio de paramédico en Capitalyx (avisos, atención, racha, árbol de habilidades y ambulancias)
---

El paramédico entra de servicio en un hospital, recibe avisos, atiende a los pacientes en el lugar y los lleva al hospital. Las misiones encadenadas forman una **racha** que aumenta la paga.

## Dónde encontrar este trabajo

Cinco hospitales (categoría «Hospitales» en el mapa): Mount Zonah, Pillbox Hill, Central Los Santos, Sandy Shores y Paleto Bay.

<InteractiveMap height="420px" :markers="[{ point: 'emsSandyShores', label: 'Sandy Shores' }, { point: 'emsPaletoBay', label: 'Paleto Bay' }, { point: 'emsCentral', label: 'Central Los Santos' }, { point: 'emsPillboxHill', label: 'Pillbox Hill' }, { point: 'emsMountZonah', label: 'Mount Zonah' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **EMS** en un Centro de Empleo.
2. **Tener una ambulancia**: la Ambulance se vende en el concesionario (ver [Vehículos](#vehículos)).
3. **Entrar de servicio**: en el marcador de servicio de un hospital, pulsa **[E]** (la misma tecla te saca del servicio).
4. **Esperar un aviso**: los avisos solo llegan si estás al volante de una ambulancia.

## La misión

1. **Llegar al paciente**: sigue el GPS, baja de la ambulancia y pulsa **[E]** junto al paciente.
2. **Atender**: quédate con él durante la atención (<JobValue job="ems" path="pricing.healMs" format="sec" /> s, menos con la Fuerza y el árbol).
3. **Volver a subir** a la ambulancia: el paciente se levanta y sube atrás.
4. **Llevar al paciente**: sigue el GPS y entra con la ambulancia en la zona verde del hospital. La misión se paga.

El siguiente paciente llega tras <JobValue job="ems" path="pricing.dispatchDelayMinMs" format="sec" /> a <JobValue job="ems" path="pricing.dispatchDelayMaxMs" format="sec" /> s.

## Racha

Cada misión pagada sin salir del servicio suma 1 a la racha (<JobValue job="ems" path="pricing.maxStreak" /> como máximo). Cada punto añade <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> a la paga y <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP.

<Aside type="caution">

La racha vuelve a cero cuando sales del servicio (también para cambiar de hospital), dejas el oficio o te desconectas.

</Aside>

## Paga

<JobPaySummary job="ems" vehicle="none" />

Cada misión paga:

**(<JobValue job="ems" path="pricing.baseFare" format="money" /> + <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> × racha) × nivel × (1 + bono del árbol)**

- **XP**: <JobValue job="ems" path="pricing.baseXp" /> XP + <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP por punto de racha, aumentada por los bonos de XP del árbol.

## Árbol de habilidades

Un punto de habilidad por nivel de EMS. El árbol se abre desde un Centro de Empleo (botón «Árbol de habilidades»). Cada rama se desbloquea de arriba abajo.

<SkillTreeTable tree="ems" />

Con todo el árbol y una racha de al menos 10, los bonos de paga del árbol llegan a +50 %.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de EMS. Los vehículos por encima de la Ambulance también necesitan la habilidad indicada para conducirlos. La ambulancia no cambia la paga.

<JobVehicles job="ems" :bonus="false" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="ems" />
