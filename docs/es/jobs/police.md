---
title: Policía (LSPD)
description: Guía del oficio de policía en Capitalyx (llamadas, arrestos, persecuciones, árbol de habilidades y coches patrulla)
---

El policía del LSPD entra de servicio en una comisaría, atiende las llamadas de la central, arresta a los sospechosos y los lleva a comisaría. Las llamadas encadenadas forman una **racha** que aumenta la paga.

## Dónde encontrar este trabajo

Tres comisarías (categoría «Comisarías» en el mapa): **Mission Row**, **Sandy Shores** y **Paleto Bay**.

<InteractiveMap height="420px" :markers="[{ point: 'policeMissionRow', label: 'Mission Row' }, { point: 'policeSandyShores', label: 'Sandy Shores' }, { point: 'policePaletoBay', label: 'Paleto Bay' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Policía (LSPD)** en un Centro de Empleo.
2. **Tener un coche patrulla**: el Police Cruiser (Stanier) se vende en el concesionario (ver [Vehículos](#vehículos)).
3. **Entrar de servicio**: en el marcador de servicio de una comisaría, pulsa **[E]** (la misma tecla te saca del servicio).
4. **Esperar una llamada**: las llamadas solo llegan si estás al volante de un coche patrulla.

## Las llamadas

La central sortea un tipo de llamada entre los desbloqueados por tu nivel:

| Llamada | Nivel | Desarrollo |
|---|---|---|
| Individuo sospechoso | 1 | Un sospechoso a pie. Acércate: levanta las manos o huye. |
| Vehículo en fuga | <JobValue job="police" path="pricing.pursuitLevel" /> | Un sospechoso en coche. Pégate a él para obligarlo a rendirse, o inmoviliza su vehículo. |
| Pelea entre varias personas | <JobValue job="police" path="pricing.multiLevel" /> | De 2 a <JobValue job="police" path="pricing.multiMaxSuspects" /> sospechosos que arrestar. |

En cada llamada:

1. **Ve al lugar** (GPS).
2. **Arresta**: baja del coche y pulsa **[E]** junto al sospechoso para esposarlo.
3. **Vuelve a tu coche**: los sospechosos esposados te siguen y suben atrás.
4. **Llévalos a comisaría**: entra con el coche patrulla en la zona verde, **con todos los sospechosos a bordo**. La llamada se paga.

<Aside type="note" title="Fugitivos">

Un fugitivo a pie se rinde si te quedas cerca de él el tiempo suficiente (indicador «Presión»). En una persecución, la presión sube mientras te mantienes a menos de <JobValue job="police" path="pricing.pursuitPressureDistance" /> m del vehículo y baja cuando lo pierdes. Un sospechoso perdido anula la llamada.

</Aside>

## Racha

Cada llamada pagada sin salir del servicio suma 1 a la racha (<JobValue job="police" path="pricing.maxStreak" /> como máximo), es decir <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> más por punto. La racha vuelve a cero cuando sales del servicio, dejas el oficio o te desconectas.

## Paga

<JobPaySummary job="police" vehicle="none" />

Cada llamada paga:

**(tarifa de la llamada + <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> × racha) × comisaría × nivel × (1 + bono del árbol)**

| Llamada | Tarifa | XP |
|---|---|---|
| Individuo sospechoso | <JobValue job="police" path="pricing.arrestFare" format="money" /> | <JobValue job="police" path="pricing.arrestXp" /> |
| Vehículo en fuga | <JobValue job="police" path="pricing.pursuitFare" format="money" /> | <JobValue job="police" path="pricing.pursuitXp" /> |
| Pelea entre varias personas | <JobValue job="police" path="pricing.multiBaseFare" format="money" /> + <JobValue job="police" path="pricing.multiFarePerSuspect" format="money" /> por sospechoso | <JobValue job="police" path="pricing.multiBaseXp" /> + <JobValue job="police" path="pricing.multiXpPerSuspect" /> por sospechoso |

- **Comisaría**: las llamadas de Sandy Shores (<JobValue job="police" path="pricing.stationFareMultipliers.SandyShores" format="mult" />) y Paleto Bay (<JobValue job="police" path="pricing.stationFareMultipliers.PaletoBay" format="mult" />) son más cortas, así que pagan algo menos que las de Mission Row (<JobValue job="police" path="pricing.stationFareMultipliers.MissionRow" format="mult" />), para la misma ganancia por hora.
- La XP aumenta con los bonos de XP del árbol.

## Árbol de habilidades

Un punto de habilidad por nivel de policía. El árbol se abre desde un Centro de Empleo (botón «Árbol de habilidades»). Cada rama se desbloquea de arriba abajo.

<SkillTreeTable tree="police" />

Con todo el árbol y una racha de al menos 10, los bonos de paga del árbol llegan a +50 %.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de policía. Los vehículos por encima del Police Cruiser (Stanier) también necesitan la habilidad indicada para conducirlos. El coche no cambia la paga.

<JobVehicles job="police" :bonus="false" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="police" :hide="['minPursuitMs']" />
