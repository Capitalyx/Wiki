---
title: Dinero
description: Ganar dinero (trabajos, inmuebles, gasolinera, panadería, empresa de transporte) y lo que cuesta dinero
---

## Ganar dinero

### Los trabajos

Los [trabajos](/es/jobs/) son la principal fuente de ingresos. Cada trabajo paga unos **35 000 $ por hora en el nivel 1** con el vehículo de gama de entrada. Después se multiplican varias bonificaciones:

- **Nivel del trabajo**: +3 % por nivel, ×3,97 en el nivel 100 (ver [Progresión](/es/guides/progression/)).
- **Vehículo propio**: de ×1,0 a ×1,5 según el modelo, solo si es tu vehículo, sacado de tu garaje (ver [Vehículos](/es/guides/vehicles/)).
- **Eje Jugador** y **árbol global**: hasta +10 % (eje) y +8 % (árbol).
- **Bonificaciones de la tienda de fidelidad** y **bonificación de descanso** (ver más abajo).

### Primas y eventos

<CardGrid>

<Card title="Tutorial" icon="open-book">

Los pasos del tutorial (`/tuto`) pagan unos 10 000 $ en total.

</Card>

<Card title="Desafíos y logros" icon="approve-check">

Dinero y puntos AFK por cada desafío completado y cada nivel de logro. Detalles en [Progresión](/es/guides/progression/).

</Card>

<Card title="Rush" icon="rocket">

Varias veces al día, un trabajo sorteado paga **+<JobValue job="dynamicEvents" path="jobRush.bonusPct" /> %** durante <JobValue job="dynamicEvents" path="jobRush.durationMinMinutes" /> a <JobValue job="dynamicEvents" path="jobRush.durationMaxMinutes" /> minutos. El aviso aparece arriba de la pantalla.

</Card>

<Card title="Objetivo común" icon="star">

Todo el servidor debe alcanzar un objetivo (XP o dinero ganado) en un tiempo limitado. Si se alcanza, cada participante recibe **<JobValue job="dynamicEvents" path="communityGoal.reward.money" format="money" /> + <JobValue job="dynamicEvents" path="communityGoal.reward.points" /> puntos AFK**.

</Card>

</CardGrid>

También aparecen eventos en el mapa: **Cargamento perdido** (<JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMin" format="money" /> a <JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMax" format="money" />, el primero que llegue se lo queda) y **Furgón blindado** (<JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMin" format="money" /> a <JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMax" format="money" />).

### Inmuebles

Pestaña **Inmuebles** del menú (tecla `X`). Compras propiedades que producen un alquiler **incluso sin conexión**. El alquiler se acumula en la caja de la propiedad hasta un tope; hay que ir **al lugar** para comprar, mejorar o cobrar (el botón GPS de la pestaña te guía).

| Propiedad | Zona | Precio | Alquiler base | Nivel total requerido |
|-----------|------|--------|---------------|-----------------------|
| Estudio | Vespucci | <JobValue job="realEstate" path="config.properties.studio_vespucci.price" format="money" /> | <JobValue job="realEstate" path="config.properties.studio_vespucci.rentPerHour" format="money" />/h | ninguno |
| Casa | Mirror Park | <JobValue job="realEstate" path="config.properties.house_mirrorpark.price" format="money" /> | <JobValue job="realEstate" path="config.properties.house_mirrorpark.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.house_mirrorpark.requiredLevel" /> |
| Trasteros de garaje | La Mesa | <JobValue job="realEstate" path="config.properties.garage_lamesa.price" format="money" /> | <JobValue job="realEstate" path="config.properties.garage_lamesa.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.garage_lamesa.requiredLevel" /> |
| Comercio | Sandy Shores | <JobValue job="realEstate" path="config.properties.shop_sandy.price" format="money" /> | <JobValue job="realEstate" path="config.properties.shop_sandy.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.shop_sandy.requiredLevel" /> |
| Villa | Vinewood Hills | <JobValue job="realEstate" path="config.properties.villa_vinewood.price" format="money" /> | <JobValue job="realEstate" path="config.properties.villa_vinewood.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.villa_vinewood.requiredLevel" /> |

Dos mejoras por propiedad:

- **Alquiler**: +20 % del alquiler base por nivel (3 niveles, hasta <JobValue job="realEstate" path="config.rentMultipliers.3" format="mult" />). Coste: <JobValue job="realEstate" path="config.rentUpgradeCostPct.0" /> %, <JobValue job="realEstate" path="config.rentUpgradeCostPct.1" /> % y luego <JobValue job="realEstate" path="config.rentUpgradeCostPct.2" /> % del precio de la propiedad.
- **Caja fuerte**: la caja guarda <JobValue job="realEstate" path="config.safeCapHours.0" /> h de alquiler, luego <JobValue job="realEstate" path="config.safeCapHours.1" /> h, luego <JobValue job="realEstate" path="config.safeCapHours.2" /> h. Coste: <JobValue job="realEstate" path="config.safeUpgradeCostPct.0" /> % y luego <JobValue job="realEstate" path="config.safeUpgradeCostPct.1" /> % del precio de la propiedad.

<Aside type="caution">

Cuando la caja está llena, el alquiler deja de acumularse. Cobra antes de llegar al tope.

</Aside>

### Gasolinera

Puedes comprar una gasolinera (**<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**) y llevarla tú mismo: llenar el camión cisterna en el depósito de combustible (<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> el litro), vaciarlo en la cisterna de la gasolinera, abrir el servicio y repostar a los clientes con la manguera. Tú fijas el precio de venta (de <JobValue job="gasStation" path="economy.minPrice" format="money" /> a <JobValue job="gasStation" path="economy.maxPrice" format="money" /> el litro, referencia <JobValue job="gasStation" path="economy.referencePrice" format="money" />): más barato, los clientes vienen más a menudo; más caro, cada repostaje deja más. La gasolinera también tiene una tienda: compras los artículos a precio de mayorista en el almacén, los traes en la furgoneta, los guardas en la reserva, llenas los estantes y luego escaneas la cesta de los clientes en la caja y devuelves el cambio (cambio exacto y servicio rápido = propina).

Las ventas van a la caja de la gasolinera, que se cobra en el lugar. No hay ventas pasivas: hay que estar de servicio. Cada venta da XP de empresa y sube el **nivel de la gasolinera** (+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" /> % sobre las ventas por nivel, hasta el nivel 100). Las mejoras (capacidad de la cisterna, surtidores, afluencia, paciencia, estantes, reserva) se pagan desde el menú de la gasolinera.

### Panadería

<Aside type="caution" title="En pruebas">

La panadería está en pruebas y su ubicación (Little Seoul) no es definitiva.

</Aside>

Puedes comprar una panadería (**<JobValue job="bakery" path="economy.purchasePrice" format="money" />**) y llevarla tú mismo: comprar los ingredientes a precio al por mayor al proveedor, traerlos en la furgoneta, guardarlos en el almacén, hornear y sacar cada hornada en el momento justo (una hornada perfecta da una pieza más, una quemada se pierde). Abre el servicio: los clientes compran lo que hay en el escaparate y tú les cobras en el mostrador (cambio exacto y servicio rápido = propina). El pan fresco pierde la mitad de su valor a los <JobValue job="bakery" path="economy.freshMinutes" /> min y luego se tira. Los pedidos de profesionales, entregados con la furgoneta, pagan ×<JobValue job="bakery" path="economy.orderPriceFactor" /> el precio del escaparate.

Las ventas van a la caja de la panadería, que se cobra en el lugar. El **nivel de la panadería** (+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" /> % en las ventas por nivel) desbloquea nuevas recetas. Detalles en la página [Panadería](/es/jobs/bakery/).

### Empresa de transporte

Desde el **nivel <JobValue job="truckerCompany" path="config.requiredLevel" /> de [camionero](/es/jobs/trucker/)** puedes fundar una empresa de transporte (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />), comprar un garaje por hub (<JobValue job="truckerCompany" path="config.slotsPerGarage" /> plazas de conductor cada uno) y contratar conductores PNJ. Llenan la caja de la empresa **incluso sin conexión**, hasta <JobValue job="truckerCompany" path="config.officeCapHours.0" /> h de ingresos (<JobValue job="truckerCompany" path="config.officeCapHours.1" /> h y luego <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h con la mejora de la oficina). Los conductores suben de nivel con sus horas de trabajo. Se cobra en la oficina de un hub donde la empresa tenga un garaje. Detalles en la página [Camionero](/es/jobs/trucker/); recetas y precios de la cadena industrial en [Camionero: recetas](/es/guides/trucker-recipes/).

## Gastos

| Gasto | Coste | Descuentos posibles |
|-------|-------|---------------------|
| **Mantenimiento de vehículos** | <JobValue job="upkeep" path="vehicles.dailyPct" /> % del precio de catálogo de cada vehículo que tienes, **una vez al día**. Tu vehículo más barato es gratis. | Conducción, árbol global |
| **Combustible** (bomba de combustible) | 2 $ por % de depósito, es decir 200 $ el depósito lleno | Conducción, árbol global |
| **Reparación** (taller de reparación) | 1 000 $ | Conducción, árbol global, tienda de fidelidad |
| **Taxi PNJ** (`/taxi`) | <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> por km (en línea recta), mínimo <JobValue job="taxiRide" path="fares.minFare" format="money" />, pagado al salir | árbol global |
| **Restablecer un árbol** | <JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> por punto (trabajo), <JobValue job="skilltrees" path="player.resetCostPerPoint" format="money" /> por punto (árbol global) | — |
| **Vehículos, inmuebles, mejoras** | precio indicado | — |

El mantenimiento se cobra en tu primera conexión del día, o a medianoche si estás conectado. Solo se cuenta una vez, aunque hayas estado varios días fuera. Si te falta dinero, solo se cobra lo que tienes: nunca hay deuda.

## Zona de descanso y tienda de fidelidad

La **Zona de Descanso** (icono en el mapa) permite ganar **puntos de fidelidad** (también llamados puntos AFK) quedándote en la zona.

- **<JobValue job="afk" path="config.pointsPerMinute" /> puntos por minuto** durante la primera hora del día, luego el <JobValue job="afk" path="config.diminishing.1" format="pct" /> %, <JobValue job="afk" path="config.diminishing.2" format="pct" /> % y <JobValue job="afk" path="config.diminishing.3" format="pct" /> % de ese ritmo en las horas siguientes.
- **<JobValue job="afk" path="config.dailyCap" format="hours" /> horas** como máximo al día, es decir 1 440 puntos como mucho.
- **Bonificación de descanso**: tras al menos <JobValue job="afk" path="config.reposMinTime" format="minutes" /> minutos en la zona, al salir recibes **+<JobValue job="afk" path="config.reposXpMult" format="percentOf1" /> % de XP y +<JobValue job="afk" path="config.reposSalaryMult" format="percentOf1" /> % de paga durante <JobValue job="afk" path="config.reposBonusDuration" format="minutes" /> minutos**.

Los desafíos, los logros y el objetivo común también dan puntos. Se gastan en la **Tienda de Fidelidad**, en la zona (tecla `E`):

| Artículo | Precio | Efecto |
|----------|--------|--------|
| Boost XP Trabajo | <JobValue job="afk" path="shop.0.cost" /> pts | +<JobValue job="afk" path="shop.0.multiplier" format="percentOf1" /> % de XP en todos los trabajos durante <JobValue job="afk" path="shop.0.duration" format="hours" /> h |
| Multiplicador Salario | <JobValue job="afk" path="shop.1.cost" /> pts | +<JobValue job="afk" path="shop.1.multiplier" format="percentOf1" /> % de dinero en todos los trabajos durante <JobValue job="afk" path="shop.1.duration" format="minutes" /> min |
| Reparacion Gratuita | <JobValue job="afk" path="shop.2.cost" /> pts | la próxima reparación en el taller es gratis |
| Descuento Compras | <JobValue job="afk" path="shop.3.cost" /> pts | −<JobValue job="afk" path="shop.3.multiplier" format="reduction" /> % en las reparaciones durante <JobValue job="afk" path="shop.3.duration" format="hours" /> h |
