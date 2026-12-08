---
title: Panadería
description: Guía de la panadería en Capitalyx (compra, ingredientes, horneado, escaparate, clientes en el mostrador, pedidos a domicilio, nivel, recetas y mejoras)
---

La panadería es un negocio que compras y gestionas tú mismo: compras los ingredientes, horneas, llenas el escaparate, atiendes a los clientes en el mostrador y entregas los pedidos de los profesionales. Nada se vende sin ti: los clientes solo vienen durante el servicio, en tu presencia.

No es un oficio del Centro de Empleo: la panadería se compra y se juega sea cual sea tu oficio. Cada jugador tiene **su propia** panadería, en el mismo sitio.

<Aside type="caution" title="En pruebas">

La panadería está en pruebas: sus ajustes aún pueden cambiar. Su ubicación, en Little Seoul, no es definitiva.

</Aside>

## Dónde encontrarla

- **Panadería**: en Little Seoul, al oeste de Los Santos.
- **Proveedor de la panadería**: el almacén de La Mesa, donde se compran los ingredientes.

<InteractiveMap height="420px" :markers="[{ point: 'bakery', label: 'Panadería' }, { point: 'bakerySupplier', label: 'Proveedor de la panadería' }]" />

## Comprar la panadería

En la tienda, **[E]** («Gestionar la panadería») abre el menú: pestañas **Obrador**, **Escaparate**, **Pedidos**, **Mejoras** y **Empresa**. La panadería cuesta **<JobValue job="bakery" path="economy.purchasePrice" format="money" />**. La compra, las mejoras y el cobro de la caja se hacen allí mismo.

El seguimiento de misión, a la derecha de la pantalla, indica lo siguiente que hay que hacer (hornada que sacar, cliente en el mostrador, pedido que entregar, almacén vacío…).

## Los ingredientes

Los ingredientes son objetos reales, que se mueven a mano en el inventario. El proveedor y el almacén solo están disponibles una vez comprada la panadería.

<Steps>

1. **Sacar la furgoneta** desde el menú (pestaña Empresa).
2. **Comprar al proveedor**: abre el proveedor (**[E]**) y arrastra los ingredientes a tus bolsillos. Se pagan a precio al por mayor.
3. **Cargar**: guárdalos en el maletero de la furgoneta.
4. **Guardar en el almacén**: en la panadería, sácalos del maletero y déjalos en el **Almacén de la panadería**. Solo acepta ingredientes, hasta su capacidad (en número de ingredientes).

</Steps>

Las hornadas toman los ingredientes **del almacén**, no de tus bolsillos. La furgoneta es tuya mientras exista: su maletero se vacía cuando desaparece.

<BakeryTables table="ingredients" />

## El horneado

En el menú, pestaña **Obrador**: elige un compartimento libre del horno, luego una receta, y **Hornear**. Necesitas los ingredientes en el almacén y sitio suficiente en el escaparate para toda la hornada.

Después ve al horno y saca la hornada con **[E]** («Sacar la hornada») en el momento justo. Un indicador («Horno de la panadería») sigue la cocción:

| Momento en que la sacas | Cocción | Resultado |
|-------------------------|---------|-----------|
| Antes del <JobValue job="bakery" path="economy.underStartPct" format="pct" /> % del tiempo de cocción | Sin hornear | No se puede sacar |
| Hasta el final del tiempo de cocción | Poco hecho | La mitad de la hornada |
| En los <JobValue job="bakery" path="economy.perfectWindow" /> s siguientes | **Perfecto** | Hornada completa **+ 1 pieza**, y <JobValue job="bakery" path="economy.xpPerfectBatch" /> XP de empresa extra |
| Durante los <JobValue job="bakery" path="economy.burnSeconds" /> s siguientes | Demasiado hecho | La mitad de la hornada |
| Después | Quemado | Se pierde todo |

Una hornada quemada hay que sacarla igualmente para liberar el compartimento. Una hornada olvidada se queda en el horno y acaba quemada. Cada hornada sacada da XP de **Fuerza**.

## El escaparate y la frescura

Las hornadas sacadas van directamente al escaparate. El pan no se mantiene fresco mucho tiempo:

- **Fresco** durante <JobValue job="bakery" path="economy.freshMinutes" /> min tras salir del horno: precio completo.
- **Del día anterior** hasta los <JobValue job="bakery" path="economy.staleMinutes" /> min: <JobValue job="bakery" path="economy.stalePriceFactor" format="pct" /> % del precio. Si queda producto fresco, uno de cada dos clientes lo rechaza y toma uno fresco.
- Después, el lote se **tira**.

Las piezas más antiguas siempre salen primero. Hornea lo que puedas vender.

## Los clientes en el mostrador

1. **Abrir el servicio** desde el menú. El servicio se cierra si te alejas de la tienda.
2. Entra un cliente cada vez, aproximadamente cada <JobValue job="bakery" path="economy.baseCustomerInterval" /> s, y elige una cesta entre lo que hay **en el escaparate**. Escaparate vacío: ningún cliente.
3. **Cobrar**: detrás del mostrador, **[E]** («Caja») abre la caja de la panadería. Escanea cada artículo y luego da el cambio.

Un cliente en el mostrador espera <JobValue job="bakery" path="economy.customerTimeout" /> s como máximo y luego se va sin pagar (las piezas se quedan en el escaparate).

<Aside type="caution" title="Dar el cambio">

Cambio exacto: propina según la paciencia del cliente (<JobValue job="bakery" path="economy.tipTiers.0.rate" format="pct" /> % si le queda al menos un <JobValue job="bakery" path="economy.tipTiers.0.minPatience" format="pct" /> % de paciencia, <JobValue job="bakery" path="economy.tipTiers.1.rate" format="pct" /> % si le queda al menos un <JobValue job="bakery" path="economy.tipTiers.1.minPatience" format="pct" /> %). Demasiado poco: sin propina. Demasiado: la diferencia se pierde.

</Aside>

## Los pedidos a domicilio

Profesionales (cafeterías, hoteles, restaurantes, oficinas…) hacen pedidos, visibles en la pestaña **Pedidos**. El tablón se renueva cada <JobValue job="bakery" path="economy.orderRefreshMinutes" /> min. Un pedido pide 2 o 3 de tus productos desbloqueados, de <JobValue job="bakery" path="economy.orderMinUnits" /> a <JobValue job="bakery" path="economy.orderMaxUnits" /> piezas en total (como máximo tres cuartos de la capacidad de tu escaparate), y paga **×<JobValue job="bakery" path="economy.orderPriceFactor" />** el precio del escaparate.

<Steps>

1. **Aceptar** el pedido: tienes <JobValue job="bakery" path="economy.orderDeadlineMinutes" /> min para entregarlo. Un solo pedido a la vez.
2. **Preparar** en la panadería (pestaña Pedidos): las piezas se toman del escaparate y recibes una **caja de pedido**. Las piezas del día anterior se pagan a mitad de precio.
3. **Cargar** la caja en el maletero de la furgoneta y seguir el GPS hasta el cliente.
4. **Entregar**: saca la caja del maletero, llévala a pie hasta el punto y pulsa **[E]** («Entregar la caja»). La furgoneta debe estar aparcada cerca.

</Steps>

El pago va a la caja de la panadería. Plazo superado, pedido cancelado o desconexión: la caja desaparece y no se reembolsa nada. La caja de pedido no se puede dar a otro jugador.

## La caja

Todas las ventas (mostrador y pedidos) van a la caja de la panadería. Cóbrala cuando quieras desde el menú (**Cobrar**), en la panadería.

## Nivel de la panadería

Cada venta da XP de empresa (<JobValue job="bakery" path="economy.xpPerSaleDollar" /> XP por $ vendido), más una bonificación por cada hornada perfecta, con la misma curva que los oficios (nivel 100 como máximo). Cada nivel añade **+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" /> %** a las ventas y desbloquea nuevas recetas. Las bonificaciones globales (eje Jugador del perfil, árbol global, Tienda de Fidelidad) también se aplican a las ventas, en el momento de la venta.

El nivel de la panadería no cuenta ni en el nivel total ni en las clasificaciones de los oficios.

## Recetas

Precio de una pieza fresca en el escaparate. La hornada es el número de piezas de una cocción correcta (una más si es perfecta).

<BakeryTables table="recipes" />

## Mejoras

Se compran en el menú (pestaña Mejoras), nivel a nivel. Los compartimentos del horno permiten varias hornadas a la vez; el escaparate fija también el tamaño máximo de una cesta; la mejora de pedidos añade ofertas al tablón y aumenta su pago.

<BakeryTables table="upgrades" />
