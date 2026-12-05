---
title: Camionero
description: Guía del trabajo de camionero en Capitalyx (remolques, cadena industrial, empresa de transporte)
---

El camionero transporta remolques entre **7 hubs**. Cada entrega paga un **flete** (la paga principal del trabajo). La mercancía transportada es tuya: la compras, la transformas en fábrica y la vendes con margen. A partir del nivel 20 también puedes fundar una **empresa de transporte** que genera dinero incluso desconectado.

Todas las materias, recetas y precios de venta están en la página [Camionero: recetas](/es/guides/trucker-recipes/).

## Cómo empezar

1. **Tomar el trabajo**: elige **Camionero** en el Centro de Empleo.
2. **Tener un tractor**: solo el **Hauler**, el **Packer**, el **Phantom** y el **Phantom Custom** pueden tirar de un remolque del trabajo. Se compran en el concesionario.
3. **Ir a una oficina**: cada hub tiene una oficina (blip «Camionero: …» en el mapa). A pie delante de la oficina, pulsa **[E]** para abrir la vista del hub: **Almacén**, **Mercado**, **Fábricas**, **Catálogo** y **Empresa**.

El seguimiento de misión, a la derecha de la pantalla, indica siempre la etapa actual.

### Los tractores

<JobVehicles job="trucker" />

El bono de flete solo se aplica a un tractor **tuyo**, sacado de tu garaje. Cualquier otro tractor del modelo correcto se acepta pero se paga ×1,0. El tractor nunca cambia la XP.

## Los hubs

| Hub | Materias primas a la venta |
|---|---|
| Puerto de Los Santos | — |
| Terminal de Cypress Flats | — |
| Zona industrial de Elysian Island | — |
| Sandy Shores | Petróleo crudo |
| Granjas de Grapeseed | Cereales, Leche |
| Aserradero de Paleto Bay | Troncos |
| Cantera Davis Quartz | Mineral de hierro, Mineral de cobre, Arena |

Cada hub tiene sus fábricas y sus compradores: usa el filtro por hub de la página de [recetas](/es/guides/trucker-recipes/) para ver qué se compra, se fabrica y se vende en un hub.

## El ciclo

1. **Comprar**: en el **Mercado** de un hub de origen, compra materias primas a precio fijo. Van a **tu almacén de ese hub**.
2. **Cargar**: en la pestaña **Almacén**, elige un producto, un número de lotes y un hub de destino. Los lotes salen del almacén y el remolque adecuado al producto (granel, cisterna, plataforma, portacoches…) aparece en el parque del hub (punto GPS). Un solo transporte a la vez.
3. **Enganchar**: al volante de tu tractor, da marcha atrás bajo el remolque. Entonces se muestra la plaza de entrega.
4. **Entregar**: aparca el remolque en la plaza (alinéalo con el rectángulo, la flecha indica la parte delantera) y pulsa **[E]** o desengánchalo. Los lotes llegan a tu almacén del hub de destino y se paga el flete.
5. **Transformar y vender**: al llegar, lanza una producción en una fábrica del hub o vende en el **Mercado**, y carga el siguiente transporte.

### Mercado

- Los precios son **fijos** y propios de cada jugador: no hay demanda compartida.
- Una materia prima solo se compra en su hub de origen y se revende por menos de lo que cuesta (90 %).
- Un producto fabricado se vende en sus hubs compradores, nunca en el hub de su fábrica. Su precio = coste de referencia + **margen**, y el margen sube con tu nivel de camionero y el árbol de habilidades.

### Fábricas

- Las entradas se toman del almacén del hub, los costes se pagan al lanzar.
- Cada receta tiene una duración por lote. Una producción a la vez por receta.
- Una producción terminada se recoge allí mismo y va al almacén del hub.

### Almacenes

Un almacén por hub, solo tuyo. Se amplía en la oficina del hub (capacidades y precios en la página de [recetas](/es/guides/trucker-recipes/#entrepots)). Un almacén lleno bloquea las compras hasta una venta o una carga.

## El flete

El flete de una entrega se calcula así:

**(tarifa base + tarifa por km × km) × llenado × bono de nivel × tractor × aparcamiento × árbol**

- **km**: distancia por carretera entre la oficina de salida y la plaza de entrega.
- **Llenado**: lotes entregados ÷ capacidad base de un remolque (máximo 1). Un remolque medio vacío paga la mitad. El bono de capacidad del árbol permite llevar más lotes sin aumentar el flete.
- **Nivel**: +3 % por nivel de camionero (×3,97 en el nivel 100).
- **Aparcamiento**: perfecto (a menos de 1,5 m y 10°) **+10 %**, bueno (a menos de 4 m y 25°) **+4 %**, si no, nada.
- La XP sigue el mismo cálculo (con sus propios valores base y por km), sin el tractor ni el aparcamiento.

En el nivel 1 con un Hauler y un remolque lleno, el flete apunta a unos 35 000 $/h, sea cual sea la distancia.

## Daños y lotes perdidos

- Los daños del remolque hacen perder lotes: hasta la mitad de los lotes con un remolque destrozado, **el doble** para una clase **frágil** (Frágil, Portacoches).
- **Cisterna peligrosa** (Petróleo crudo, Combustible): demasiado dañada, se pierde toda la carga y el transporte fracasa.
- La rama **Logística** del árbol reduce estas pérdidas.

<Aside type="caution" title="Remolque desenganchado">

Si el remolque se suelta por el camino, aparece una alerta y el GPS te lleva hasta él: vuelve a engancharlo. Si lo dejas a más de 50 m durante 60 s, la mercancía se pierde. Desengancharlo en la plaza de entrega forma parte del aparcamiento.

</Aside>

## Abandono y desconexión

- **Abandonar**: escribe `/trucker_cancel` dos veces en 10 segundos (o usa el botón de la vista). Antes de enganchar, los lotes vuelven al almacén de salida. Después, se pierden.
- **Desconexión o cambio de trabajo**: el transporte se detiene, sin flete. Los lotes aún intactos vuelven al almacén de salida (una cisterna peligrosa demasiado dañada no devuelve nada).
- **Fracaso**: remolque destruido, abandonado demasiado tiempo o cisterna peligrosa demasiado dañada. Los lotes se pierden.
- Un reinicio del servidor devuelve el transporte en curso al almacén de salida.

## Árbol de habilidades

Un punto por nivel de camionero. Cuatro ramas de cuatro rangos, más un nivel de prestigio.

<SkillTreeTable tree="trucker" />

## Empresa de transporte

Desde el **nivel <JobValue job="truckerCompany" path="config.requiredLevel" />** de camionero, la pestaña **Empresa** de la oficina permite fundar tu empresa de transporte (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />). Conductores PNJ entregan por ti y llenan una caja, **incluso cuando no estás conectado**.

- **Garajes**: uno por hub (de 120 000 $ a 200 000 $ según el hub), <JobValue job="truckerCompany" path="config.slotsPerGarage" /> plazas de conductor cada uno, más las plazas de la rama Empresa del árbol.
- **Conductores**: se contrata a un conductor comprándole un camión. El camión fija su multiplicador de ingresos y se puede mejorar más tarde. Despedir a un conductor no reembolsa nada.

| Camión del conductor | Precio | Ingresos |
|---|---|---|
| Hauler | <JobValue job="truckerCompany" path="config.trucks.hauler.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.hauler.mult" format="mult" /> |
| Packer | <JobValue job="truckerCompany" path="config.trucks.packer.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.packer.mult" format="mult" /> |
| Phantom | <JobValue job="truckerCompany" path="config.trucks.phantom.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.phantom.mult" format="mult" /> |
| Phantom Custom | <JobValue job="truckerCompany" path="config.trucks.phantom3.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.phantom3.mult" format="mult" /> |

- **Nivel de los conductores**: +<JobValue job="truckerCompany" path="config.driverLevelBonusPct" format="pct" /> % de ingresos por nivel (un nivel cada <JobValue job="truckerCompany" path="config.hoursPerDriverLevel" /> h trabajadas, nivel <JobValue job="truckerCompany" path="config.maxDriverLevel" /> como máximo). Solo trabajan mientras la caja no está llena.
- **Caja**: se llena hasta <JobValue job="truckerCompany" path="config.officeCapHours.0" /> h de ingresos. Las mejoras de la oficina la llevan a <JobValue job="truckerCompany" path="config.officeCapHours.1" /> h (<JobValue job="truckerCompany" path="config.officeUpgradePrices.0" format="money" />) y luego a <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h (<JobValue job="truckerCompany" path="config.officeUpgradePrices.1" format="money" />).
- **Cobrar**: en persona, en la oficina de un hub donde tengas un garaje.

## Comando

| Comando | Efecto |
|---|---|
| `/trucker_cancel` | Abandona el transporte en curso (escríbelo dos veces en 10 s) |

## Tarifas y recompensas

Los datos siguientes provienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="trucker" :sections="['pricing']" />
