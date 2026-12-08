---
title: Vehículos
description: Garaje, concesionario, vehículos de trabajo, bonificación de paga, maletero, combustible, reparaciones y mantenimiento
---

## Concesionario

Hay dos concesionarios (**Capitalyx Motors**): uno de coches en Los Santos y otro de helicópteros en el aeropuerto de Los Santos. Acércate al marcador y pulsa `E`.

- **Vehículos Públicos**: los puede usar todo el mundo.
- **Vehículos Profesionales**: reservados a un trabajo. Para comprarlos hay que **ejercer ese trabajo** y tener el **nivel mínimo** indicado. Cada trabajo tiene un vehículo de gama de entrada disponible desde el nivel 1, y luego modelos más caros que se desbloquean con el nivel.

Un vehículo de trabajo solo se conduce con el trabajo correcto. Algunos vehículos piden además un nodo desbloqueado en el árbol de habilidades del trabajo.

## Bonificación de paga del vehículo

En los trabajos, un mejor vehículo aumenta la paga: de **×1,0 a ×1,5** según el modelo (ver la página de cada [trabajo](/es/jobs/)).

- La bonificación solo se aplica a **tu** vehículo, sacado de **tu** garaje. El mismo modelo de otra persona paga ×1,0.
- El vehículo solo aumenta la **paga**, nunca la XP.

## Garaje

Los garajes aparecen en el mapa. Pulsa `E` en el marcador:

- **a pie**: abre **Mi Garaje**, la lista de tus vehículos (búsqueda, filtros, favoritos); elige uno y pulsa **Sacar del garaje**;
- **al volante**: guarda el vehículo.

Los garajes de helicópteros (aeropuerto de Los Santos, Cayo Perico) están separados de los de coches.

<Aside type="note">

Un vehículo que ya está fuera no se puede volver a sacar mientras siga existiendo en la ciudad: guárdalo o espera 10 minutos. Si fue destruido o ha desaparecido, puedes sacarlo enseguida.

</Aside>

## Maletero

Pulsa `B` cerca de un vehículo para abrir su maletero (tecla configurable). Solo tienes acceso al maletero:

- de **tus** vehículos, sacados de tu garaje;
- de tu **vehículo de trabajo** durante una misión que lo necesita (camión del repartidor durante una ruta, camión del minero durante una campaña, furgoneta de la gasolinera, furgoneta de la panadería).

Los maleteros de otros vehículos (PNJ, vehículos de otros jugadores) se rechazan. La capacidad depende del modelo: 500 kg por defecto, menos en algunos utilitarios (por ejemplo 100 kg en las furgonetas de reparto).

## Combustible

Los vehículos consumen combustible (indicador en el velocímetro). Para repostar en una **Bomba de combustible**: baja del vehículo, aparca cerca del surtidor, pulsa `E` para repostar y `G` para parar. Precio: **2 $ por % de depósito**, es decir 200 $ el depósito lleno. Solo pagas lo que se ha echado.

## Reparaciones

En un **Taller de reparación** (icono en el mapa), quédate al volante y pulsa `E`. La reparación cuesta **1 000 $** y deja el vehículo como nuevo (carrocería, motor, suciedad) en unos segundos.

## Descuentos

El combustible, el mantenimiento y las reparaciones bajan con el eje **Conducción** (−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" /> % cada 10 niveles) y la rama Ahorro del árbol global, con un máximo de −<JobValue job="playerXp" path="config.maxDiscountPct" /> %. La **Tienda de Fidelidad** ofrece una reparación gratuita y un descuento en reparaciones. Ver [Progresión](/es/guides/progression/) y [Dinero](/es/guides/money/).

## Mantenimiento diario

Una vez al día se cobra el mantenimiento de tus vehículos: **<JobValue job="upkeep" path="vehicles.dailyPct" /> % del precio de catálogo** de cada vehículo que tienes, salvo el más barato, que es gratis. Ejemplo: con un vehículo de 12 000 $ y otro de 60 000 $, pagas 600 $ al día. Guardar vehículos que ya no usas tiene, por tanto, un coste. Detalles en [Dinero](/es/guides/money/).

## Vehículo volcado

Si tu vehículo está boca abajo o de lado, quédate al volante, parado: aparece una ayuda abajo de la pantalla. Pulsa `G` para ponerlo de nuevo sobre sus ruedas (gratis, una vez cada 5 segundos).

## Taxi PNJ

Sin vehículo a mano, escribe `/taxi` (a pie): un taxi viene hasta la carretera más cercana. Sube con `E`, pon un punto en el mapa y se muestra el precio: <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> por km en línea recta, mínimo <JobValue job="taxiRide" path="fares.minFare" format="money" />, pagado al salir. Durante el trayecto, `E` te permite llegar directamente. Vuelve a escribir `/taxi` para cancelar la llamada.

## Comandos útiles

| Comando | Efecto |
|---------|--------|
| `/engine` | Encender o apagar el motor |
| `/taxi` | Llamar a un taxi PNJ, o cancelarlo |
