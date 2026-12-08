---
title: Repartidor
description: Guía del oficio de repartidor en Capitalyx (rutas de paquetes, carga a mano, paga y camiones)
---

El repartidor sale de un centro con su camión, carga él mismo sus paquetes y luego los entrega a mano, un paquete por dirección. Cada paquete entregado se paga al momento.

## Dónde encontrar este trabajo

Dos centros (blip «Centro de Entregas»): el **Terminal**, en la zona portuaria de Los Santos, y **Paleto Bay**.

**Centro del Terminal**

<div class="job-gallery">

![Centro del Terminal](/assets/img/jobs/carrier/TerminalPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierTerminal', label: 'Terminal' }]" />

**Centro de Paleto Bay**

<div class="job-gallery">

![Centro de Paleto Bay](/assets/img/jobs/carrier/PaletoPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierPaleto', label: 'Paleto Bay' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Repartidor** en un Centro de Empleo.
2. **Tener un camión de reparto**: Rumpo, Speedo, Pounder o Mule (ver [Vehículos](#vehículos)).
3. **Empezar una ruta**: al volante del camión, en el punto de salida de un centro, pulsa **[E]**. Una ruta tiene de 2 a 6 entregas.

El seguimiento de misión, a la derecha de la pantalla, indica en todo momento la etapa actual.

## La ruta

1. **Cargar**: baja del camión y ve al **muelle de carga** del centro (punto GPS). Coge tus paquetes (**[E]**): van a tus bolsillos. Luego guárdalos en el **maletero del camión** (tecla **B**). El GPS hacia la primera dirección solo aparece cuando **todos** los paquetes están en el maletero.
2. **Conducir**: sigue el GPS y aparca el camión en la zona de entrega.
3. **Sacar un paquete**: baja, abre el maletero (**B**), arrastra **un** paquete a tus bolsillos, luego ve detrás del camión y pulsa **[E]** para cogerlo en brazos.
4. **Entregar**: lleva el paquete hasta el punto de entrega y pulsa **[E]**. El camión debe seguir aparcado en la dirección. El paquete se retira de tus bolsillos y la entrega se paga.
5. Repite en la dirección siguiente hasta la última. La ruta empieza por la dirección más lejana del centro y luego enlaza cada vez con la más cercana: termina cerca del centro.

<Aside type="note">

Sin paquete encima, no hay pago. Los paquetes restantes (bolsillos y maletero) se retiran al terminar o abandonar la ruta, y al desconectarte.

</Aside>

## Paga

<JobPaySummary job="carrier" />

Cada paquete entregado paga:

**(<JobValue job="carrier" path="pricing.basePay" format="money" /> + <JobValue job="carrier" path="pricing.distanceMultiplier" format="money" /> por km) × camión × nivel**

- **km**: distancia desde el punto anterior (el centro para la primera entrega), estimada por carretera.
- **Fin de ruta**: la última entrega añade <JobValue job="carrier" path="pricing.endOfServiceBonusMultiplier" format="money" /> por km de la ruta completa (esta bonificación paga la vuelta al centro).
- **XP**: <JobValue job="carrier" path="pricing.xpBase" /> XP por paquete, más 10 XP por km.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de repartidor.

<JobVehicles job="carrier" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="carrier" />
