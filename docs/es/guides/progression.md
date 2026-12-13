---
title: Progresión
description: Niveles de trabajo, XP global (Jugador, Conducción, Fuerza), árboles de habilidades, desafíos, logros y clasificaciones
---

En Capitalyx todo lo que haces cuenta: cada misión sube tu trabajo, tu XP global, tus desafíos y tus logros. Esta página explica cómo funciona cada progresión y qué te aporta.

## Niveles de trabajo

Cada trabajo tiene su propio nivel, de **1 a 100**. Todos los trabajos usan la misma curva de XP. Tu nivel y tu XP se conservan cuando cambias de trabajo en el **Centro de Empleo**.

| Nivel | XP acumulada necesaria |
|-------|------------------------|
| 2 | 20 |
| 10 | 837 |
| 25 | 4 440 |
| 50 | 14 940 |
| 75 | 30 110 |
| 100 | 49 386 |

Se necesitan unas 30 horas de juego en un trabajo para llegar al nivel 100.

**Bonificación de paga por nivel**: cada nivel por encima del primero añade **+3 %** a la paga del trabajo, es decir **×3,97** en el nivel 100. El nivel también desbloquea los vehículos del trabajo en el concesionario y, según el trabajo, nuevos tipos de misión (ver la página de cada [trabajo](/es/jobs/)).

El **nivel total** es la suma de los niveles de todos tus trabajos. Sirve para las clasificaciones, los logros y la compra de inmuebles (ver [Dinero](/es/guides/money/)).

<Aside type="tip">

El menú `/skills` muestra el nivel y la XP de todos tus trabajos, tu nivel total y tu progresión global.

</Aside>

## XP global: Jugador, Conducción, Fuerza

Además de los trabajos, progresas en tres ejes comunes, cada uno de **1 a 100** con la misma curva que los trabajos. No cuentan en el nivel total.

<CardGrid>

<Card title="Jugador" icon="star">

El **<JobValue job="playerXp" path="config.jobXpShare" format="pct" /> %** de la XP ganada en los trabajos, más **<JobValue job="playerXp" path="config.rewardXp" /> XP** por cada desafío o logro completado.

Cada 10 niveles: **+<JobValue job="playerXp" path="config.playerPayPctPer10" /> %** de paga en todos los trabajos (+10 % en el nivel 100).

</Card>

<Card title="Conducción" icon="rocket">

**<JobValue job="playerXp" path="config.drivingXpPerKm" /> XP por km** recorrido al volante de un coche, una moto o un quad.

Cada 10 niveles: **−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" /> %** en combustible, mantenimiento y reparaciones (−30 % en el nivel 100).

</Card>

<Card title="Fuerza" icon="puzzle">

Las acciones hechas a mano (ver la tabla de abajo).

Cada 10 niveles: **+<JobValue job="playerXp" path="config.strengthCarryKgPer10" /> kg** en los bolsillos y acciones manuales un **<JobValue job="playerXp" path="config.strengthSpeedPctPer10" /> %** más rápidas (+20 kg y −30 % en el nivel 100).

</Card>

</CardGrid>

| Acción manual | XP de Fuerza |
|---------------|--------------|
| Vaciar un punto de recogida (basurero) | <JobValue job="playerXp" path="config.strengthXp.wasteCollect" /> |
| Cargar un paquete en el muelle (repartidor, contado al entregarlo) | <JobValue job="playerXp" path="config.strengthXp.parcelLoaded" /> |
| Entregar un paquete a mano (repartidor) | <JobValue job="playerXp" path="config.strengthXp.parcelDelivered" /> |
| Repostar a un cliente con la manguera (gasolinera) | <JobValue job="playerXp" path="config.strengthXp.pumpRefuel" /> |
| Descargar el camión cisterna en la gasolinera | <JobValue job="playerXp" path="config.strengthXp.tankerUnload" /> |
| Curar y levantar a un paciente (EMS) | <JobValue job="playerXp" path="config.strengthXp.emsHeal" /> |
| Esposar a un sospechoso (policía) | <JobValue job="playerXp" path="config.strengthXp.policeArrest" /> |
| Golpe de pico en una veta (minero) | <JobValue job="playerXp" path="config.strengthXp.minerHit" /> |
| Fundir un mineral a mano en el horno (minero) | <JobValue job="playerXp" path="config.strengthXp.minerSmelt" /> por mineral |
| Sacar una hornada del horno (panadería) | <JobValue job="playerXp" path="config.strengthXp.bakeryBatch" /> |

El **nivel global** es la suma de los tres ejes (de 3 a 300). Cada nivel ganado en cualquier eje da **1 punto** en el árbol global.

## Árboles de habilidades

### Árboles de trabajo

Algunos trabajos tienen un árbol de habilidades (por ejemplo [EMS](/es/jobs/ems/), policía y [camionero](/es/jobs/trucker/)). Ganas **1 punto por nivel de trabajo**. Cada nodo pide un nivel mínimo y puntos; una rama se desbloquea de arriba abajo. Los efectos dependen del trabajo: paga, XP, tiempos de espera, vehículos desbloqueados…

El árbol se abre desde el **Centro de Empleo**, botón **Árbol de habilidades**. Restablecerlo devuelve todos los puntos invertidos y cuesta **<JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> por punto** devuelto.

### Árbol global

El árbol global se abre desde la pestaña **Perfil** del menú (tecla `X`), botón **Árbol global**. Sus bonificaciones valen para todos los trabajos.

<SkillTreeTable tree="player" />

<Aside>

Los descuentos (tramos de Conducción + árbol) tienen un tope del **<JobValue job="playerXp" path="config.maxDiscountPct" /> %**, la aceleración de las acciones manuales del **<JobValue job="playerXp" path="config.maxSpeedPct" /> %**. La franja **Bonificaciones activas** del árbol y del perfil muestra los valores realmente aplicados, topes incluidos.

</Aside>

## Desafíos

Pestaña **Desafíos** del menú (tecla `X`). Se completan solos jugando: la recompensa se paga en cuanto se alcanza el objetivo.

- **Desafíos del día**: <JobValue job="challenges" path="config.dailyCount" /> desafíos, renovados cada día a medianoche (hora del servidor).
- **Desafíos de la semana**: <JobValue job="challenges" path="config.weeklyCount" /> desafíos, renovados el lunes a medianoche.

Los desafíos son los mismos para todos los jugadores durante un mismo periodo.

| Desafío | Día: objetivo | Día: recompensa | Semana: objetivo | Semana: recompensa |
|---------|---------------|-----------------|------------------|--------------------|
| Misiones pagadas (cualquier trabajo) | <JobValue job="challenges" path="config.templates.daily.missions.target" /> | <JobValue job="challenges" path="config.templates.daily.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.missions.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.missions.points" /> pts AFK |
| Misiones en un trabajo sorteado | <JobValue job="challenges" path="config.templates.daily.job_missions.target" /> | <JobValue job="challenges" path="config.templates.daily.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.job_missions.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.job_missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.job_missions.points" /> pts AFK |
| Dinero ganado farmeando | <JobValue job="challenges" path="config.templates.daily.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.daily.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.earnings.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.weekly.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.earnings.points" /> pts AFK |
| Niveles de trabajo ganados | <JobValue job="challenges" path="config.templates.daily.levels.target" /> | <JobValue job="challenges" path="config.templates.daily.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.levels.points" /> pts AFK | <JobValue job="challenges" path="config.templates.weekly.levels.target" /> | <JobValue job="challenges" path="config.templates.weekly.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.levels.points" /> pts AFK |

<Aside type="note">

Una misión no cuenta igual en todos los trabajos: cada paga se pondera según la duración de la misión. Una línea de autobús completa cuenta como varias misiones, una estación de tranvía o un paquete como una fracción.

</Aside>

## Logros

Pestaña **Logros** del menú. Son niveles permanentes; cada nivel desbloqueado paga dinero y puntos AFK.

| Familia | Niveles |
|---------|---------|
| **Misiones completadas** (misiones pagadas) | 1, 10, 100, 500, 1 000, 5 000 |
| **Dinero ganado** farmeando | 100 000 $, 1 M$, 10 M$, 100 M$ |
| **Experto** (mejor nivel en un trabajo) | 10, 25, 50, 100 |
| **Nivel total** | 25, 100, 250 |
| **Polivalente** (trabajos en nivel 10 o más) | 2, 4, 6 |
| **Desafíos completados** | 1, 10, 50, 200 |
| **Coleccionista** (vehículos comprados) | 1, 5, 15 |

Las recompensas van de 2 000 $ + 50 puntos AFK (primer nivel) a 1 000 000 $ + 3 000 puntos AFK (últimos niveles de misiones y de dinero ganado). El importe de cada nivel se muestra en la pestaña.

## Clasificaciones

Pestaña **Clasificaciones** del menú: el top 10 de cada clasificación y tu posición. Se actualiza cada 5 minutos. Solo se clasifica a los jugadores: las cuentas del staff no aparecen, ni en el juego ni en Discord.

- **Ganancias semanales**: dinero ganado desde el lunes.
- **Fortuna**: dinero que tienes.
- **Nivel total**: suma de los niveles de trabajo.
- **Por trabajo**: nivel en cada trabajo.

## Perfil y estadísticas

La pestaña **Perfil** del menú (tecla `X`) muestra tus tres ejes (nivel, XP, bonificación), tu nivel global, tus puntos por gastar y el botón **Árbol global**. El botón **Ver mis bonificaciones y estadísticas** muestra:

- las **bonificaciones activas** (paga, XP, descuentos, carga, velocidad de las acciones, recompensas);
- tus **estadísticas**: tiempo de juego, km al volante (por tipo de vehículo), misiones, ganancias totales;
- tus **récords**: mayor misión, sesión más larga, dinero máximo;
- los **últimos 7 días** (ganancias y tiempo de juego por día);
- una tabla **por trabajo** (misiones, tiempo de servicio, ganancias, $/h, mejor misión);
- **contadores** (paquetes entregados, basura recogida, pacientes curados, desafíos completados…).
