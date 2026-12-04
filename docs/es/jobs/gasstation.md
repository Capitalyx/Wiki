---
title: Gasolinera
description: Guía de la gasolinera en Capitalyx (compra, combustible, clientes en los surtidores, tienda, caja, nivel y mejoras)
---

La gasolinera es un negocio que compras y gestionas tú mismo: la abasteces de combustible, atiendes a los clientes en el surtidor, llevas la tienda y cobras la caja. Nada se vende sin ti: las ventas solo ocurren durante el servicio, en tu presencia.

No es un oficio del Centro de Empleo: la gasolinera se compra y se juega sea cual sea tu oficio. Cada jugador tiene **su propia** gasolinera, en el mismo sitio.

## Dónde encontrarla

- **Gasolinera**: la gasolinera LTD de Grove Street, en el sur de Los Santos.
- **Depósito de combustible**: donde se llena el camión cisterna, al norte.
- **Almacén de mercancía**: el proveedor de la tienda, en La Mesa.

<InteractiveMap height="420px" :markers="[{ point: 'gasStation', label: 'Gasolinera' }, { point: 'gasStationDepot', label: 'Depósito de combustible' }, { point: 'gasStationWarehouse', label: 'Almacén de mercancía' }]" />

## Comprar la gasolinera

En la gasolinera, **[E]** («Gestionar la gasolinera») abre el menú: panel, combustible, tienda y mejoras. La gasolinera cuesta **<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**. Todas las acciones del menú (precio, mejoras, cobro) se hacen allí mismo.

El seguimiento de misión, a la derecha de la pantalla, indica lo siguiente que hay que hacer (cliente esperando, depósito vacío, estantería vacía…).

## El combustible

1. **Sacar el camión cisterna** desde el menú (pestaña Combustible).
2. **Llenarlo en el depósito**: coge la manguera del surtidor del depósito (**[E]**) y luego clic derecho cerca del camión. El combustible se paga a precio de mayorista, **<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> por litro**.
3. **Entregarlo**: aparca el camión cisterna en el punto de entrega de la gasolinera y pulsa **[E]**. El combustible pasa al depósito de la gasolinera.

El camión cisterna lleva <JobValue job="gasStation" path="economy.tankerCapacity" /> L al principio, hasta <JobValue job="gasStation" path="economy.tankerCapacityMax" /> L con la mejora de capacidad del depósito.

## Los clientes en los surtidores

1. **Fijar el precio** en el menú: de <JobValue job="gasStation" path="economy.minPrice" format="money" /> a <JobValue job="gasStation" path="economy.maxPrice" format="money" /> por litro, en pasos de <JobValue job="gasStation" path="economy.priceStep" format="money" />. Al precio de referencia (<JobValue job="gasStation" path="economy.referencePrice" format="money" />), llega un cliente cada <JobValue job="gasStation" path="economy.baseCustomerInterval" /> s más o menos. Cuanto más caro, menos clientes: al doble de precio, vienen unas cuatro veces menos.
2. **Abrir el servicio** desde el menú. El servicio se cierra si te alejas de la gasolinera.
3. **Atender**: un cliente aparca en un surtidor libre. Coge la manguera de un surtidor (**[E]**), acércate a su coche y pulsa **[E]** para llenar el depósito (<JobValue job="gasStation" path="economy.minLiters" /> a <JobValue job="gasStation" path="economy.maxLiters" /> L por cliente). Un indicador encima del coche sigue el llenado.
4. El cliente paga **litros × precio** en la caja de la gasolinera y se va.

Un cliente aparcado espera <JobValue job="gasStation" path="economy.customerTimeout" /> s como máximo y luego se va sin pagar. Si lo atiendes rápido, deja **propina**: <JobValue job="gasStation" path="economy.tipTiers.0.rate" format="pct" /> % si le queda al menos un <JobValue job="gasStation" path="economy.tipTiers.0.minPatience" format="pct" /> % de paciencia, <JobValue job="gasStation" path="economy.tipTiers.1.rate" format="pct" /> % si le queda al menos un <JobValue job="gasStation" path="economy.tipTiers.1.minPatience" format="pct" /> %. Sin combustible en el depósito, no viene ningún cliente.

## La tienda

La mercancía de la tienda son objetos reales, que se mueven a mano en el inventario.

1. **Sacar la furgoneta** desde el menú (pestaña Tienda).
2. **Comprar en el almacén**: abre el proveedor (**[E]**) y arrastra los productos a tus bolsillos. Se pagan a precio de mayorista.
3. **Cargar**: guárdalos en el maletero de la furgoneta.
4. **Guardar en el almacén**: en la gasolinera, vacía el maletero en el **almacén** de la tienda (trastienda).
5. **Reponer la estantería**: pasa los productos del almacén a la **estantería**. Los clientes solo cogen lo que está en la estantería.
6. **Cobrar**: durante el servicio, entra un cliente a la vez en la tienda (más o menos cada <JobValue job="gasStation" path="economy.shopCustomerInterval" /> s). En la caja (**[E]** «Caja de la tienda»), escanea cada producto y luego da el cambio.

<Aside type="caution" title="Dar el cambio">

Cambio exacto: propina según la paciencia del cliente. Falta cambio: sin propina. Sobra cambio: la diferencia se pierde. Un cliente espera <JobValue job="gasStation" path="economy.shopCustomerTimeout" /> s en la caja.

</Aside>

<GasStationTables table="products" />

## La caja

Todas las ventas (surtidores y tienda) van a la caja de la gasolinera. Cóbrala cuando quieras desde el menú, en la gasolinera.

## Nivel de la gasolinera

Cada venta da XP de empresa (<JobValue job="gasStation" path="economy.xpPerSaleDollar" /> XP por $ vendido), con la misma curva que los oficios (nivel 100 como máximo). Cada nivel añade **+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" /> %** a las ventas. Las bonificaciones globales (eje Jugador del perfil, árbol global, Tienda de Fidelidad) también se aplican a las ventas, en el momento de la venta.

El nivel de la gasolinera no cuenta ni en el nivel total ni en las clasificaciones de oficios.

## Mejoras

Se compran en el menú, nivel a nivel. La afluencia y la paciencia cuentan para los clientes de los surtidores y de la tienda.

<GasStationTables table="upgrades" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="gasStation" :hide="['minDeliverySeconds']" />
