---
title: Minero
description: Guía del oficio de minero en Capitalyx (campañas en la cantera, fundición, venta de lingotes y volquetes)
---

El minero extrae mineral con el pico en la cantera, lo lleva en volquete a la fundición, lo funde en lingotes y vende los lingotes en el mostrador. La venta de lingotes es la única paga del oficio.

## Dónde encontrar este trabajo

- **Cantera Davis Quartz**: las vetas que minar.
- **Fundición de Los Santos**: muelle de entrega, horno, fundición automática y mostrador de venta.

Los dos sitios aparecen en el mapa cuando tienes el oficio.

<InteractiveMap height="420px" :markers="[{ point: 'minerQuarry', label: 'Cantera Davis Quartz' }, { point: 'minerFoundry', label: 'Fundición de Los Santos' }]" />

## Cómo empezar

1. **Coger el oficio**: elige **Minero** en un Centro de Empleo.
2. **Tener un camión de cantera**: Tipper (benne), Tipper (benne lourde) o Rubble (ver [Vehículos](#vehículos)).
3. **Empezar una campaña**: en la cantera, al volante del camión, pulsa **[E]** («Empezar una campaña de minería»).

El seguimiento de misión, a la derecha de la pantalla, indica la etapa actual.

## La campaña

1. **Minar**: a pie, ve a la veta (punto GPS) y pulsa **[E]**. Una campaña tiene <JobValue job="miner" path="pricing.veinsPerRun" /> vetas de <JobValue job="miner" path="pricing.hitsPerVein" /> golpes de pico, y cada golpe da <JobValue job="miner" path="pricing.orePerHit" /> minerales.
2. **Guardar**: el mineral va a tus bolsillos. Cuando estén llenos, guárdalo en el **maletero del camión** (tecla **B**).
3. **Entregar**: con todas las vetas agotadas, conduce el camión hasta el **muelle de la fundición** (punto GPS) y pulsa **[E]**.

El mineral depende de tu nivel de minero:

| Mineral | Nivel | Precio del lingote |
|---|---|---|
| Mineral de hierro | <JobValue job="miner" path="pricing.oreUnlockLevels.iron" /> | <JobValue job="miner" path="pricing.ingotPrices.iron" format="money" /> |
| Mineral de cobre | <JobValue job="miner" path="pricing.oreUnlockLevels.copper" /> | <JobValue job="miner" path="pricing.ingotPrices.copper" format="money" /> |
| Mineral de oro | <JobValue job="miner" path="pricing.oreUnlockLevels.gold" /> | <JobValue job="miner" path="pricing.ingotPrices.gold" format="money" /> |

El hierro sigue siendo el más frecuente. El cobre y el oro salen más raramente, una vez desbloqueados.

<Aside type="note">

Una campaña debe entregarse en la fundición antes de empezar otra. Se conserva si dejas el oficio o te desconectas. El mineral y los lingotes también se conservan, pero no se pueden dar a otro jugador.

</Aside>

## La fundición

Saca el mineral del maletero (**B**) y elige:

| | Horno (**[E]**) | Fundición automática (**[E]**) |
|---|---|---|
| Funcionamiento | A mano, por hornadas de <JobValue job="miner" path="pricing.smeltBatchMax" /> minerales de un mismo metal | Deposita todo el mineral de tus bolsillos, puedes irte |
| Duración | <JobValue job="miner" path="pricing.manualSmeltMsPerOre" format="sec" /> s por mineral (menos con la Fuerza) | <JobValue job="miner" path="pricing.autoSmeltMsPerOre" format="sec" /> s por mineral |
| Rendimiento | 1 mineral = 1 lingote | <JobValue job="miner" path="pricing.autoYieldPct" /> % |
| XP de Fuerza | Sí | No |

La fundición automática guarda hasta <JobValue job="miner" path="pricing.autoMaxQueued" /> lingotes. Los lingotes listos se recogen allí mismo, dentro del límite de peso de tus bolsillos.

**Vender**: en el **mostrador** (**[E]**), todos los lingotes de tus bolsillos se venden de una vez.

## Paga

<JobPaySummary job="miner" />

Cada lingote vendido paga **precio del lingote × nivel × camión** y <JobValue job="miner" path="pricing.xpPerIngot" /> XP.

- **Camión**: el de la última campaña entregada, si es tuyo.
- Fundición automática: algo menos de ganancia (rendimiento reducido), pero quedas libre durante la fundición.

## Vehículos

Se venden en el concesionario. El nivel requerido es tu nivel de minero.

<JobVehicles job="miner" />

## Tarifas y recompensas

Los datos de abajo vienen directamente de la configuración del servidor y se actualizan automáticamente.

<JobPricingTable job="miner" />
