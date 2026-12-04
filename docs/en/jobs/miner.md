---
title: Miner
description: Guide to the miner job on Capitalyx (quarry runs, foundry, ingot sales and dump trucks)
---

The miner digs ore with a pickaxe at the quarry, hauls it in a dump truck to the foundry, smelts it into ingots and sells the ingots at the counter. Selling ingots is the job's only pay.

## Where to find this job

- **Davis Quartz Quarry**: the veins to mine.
- **Los Santos Foundry**: delivery dock, furnace, automatic smelter and sales counter.

Both sites show on the map once you have the job.

<InteractiveMap height="420px" :markers="[{ point: 'minerQuarry', label: 'Davis Quartz Quarry' }, { point: 'minerFoundry', label: 'Los Santos Foundry' }]" />

## How to start

1. **Take the job**: pick **Miner** at a Job Center.
2. **Get a quarry truck**: Tipper (benne), Tipper (benne lourde) or Rubble (see [Vehicles](#vehicles)).
3. **Start a run**: at the quarry, at the wheel of the truck, press **[E]** ("Start a mining run").

The mission tracker on the right of the screen shows the current step.

## The run

1. **Mine**: on foot, go to the vein (GPS point) and press **[E]**. A run has <JobValue job="miner" path="pricing.veinsPerRun" /> veins of <JobValue job="miner" path="pricing.hitsPerVein" /> swings, and each swing gives <JobValue job="miner" path="pricing.orePerHit" /> ore.
2. **Store**: ore goes into your pockets. When they are full, put it in the **truck's trunk** (**B** key).
3. **Deliver**: once every vein is exhausted, drive the truck to the **foundry dock** (GPS point) and press **[E]**.

The ore depends on your miner level:

| Ore | Level | Ingot price |
|---|---|---|
| Iron ore | <JobValue job="miner" path="pricing.oreUnlockLevels.iron" /> | <JobValue job="miner" path="pricing.ingotPrices.iron" format="money" /> |
| Copper ore | <JobValue job="miner" path="pricing.oreUnlockLevels.copper" /> | <JobValue job="miner" path="pricing.ingotPrices.copper" format="money" /> |
| Gold ore | <JobValue job="miner" path="pricing.oreUnlockLevels.gold" /> | <JobValue job="miner" path="pricing.ingotPrices.gold" format="money" /> |

Iron stays the most common. Copper and gold come out more rarely, once unlocked.

<Aside type="note">

A run must be delivered to the foundry before you start another one. It is kept if you quit the job or disconnect. Your ore and ingots are kept too, but cannot be given to another player.

</Aside>

## The foundry

Take the ore out of the trunk (**B**), then choose:

| | Furnace (**[E]**) | Automatic smelter (**[E]**) |
|---|---|---|
| How it works | By hand, in batches of <JobValue job="miner" path="pricing.smeltBatchMax" /> ore of one metal | Drops all the ore in your pockets, you can leave |
| Time | <JobValue job="miner" path="pricing.manualSmeltMsPerOre" format="sec" /> s per ore (less with Strength) | <JobValue job="miner" path="pricing.autoSmeltMsPerOre" format="sec" /> s per ore |
| Yield | 1 ore = 1 ingot | <JobValue job="miner" path="pricing.autoYieldPct" />% |
| Strength XP | Yes | No |

The automatic smelter holds up to <JobValue job="miner" path="pricing.autoMaxQueued" /> ingots. Ready ingots are collected on site, within your pockets' weight limit.

**Sell**: at the **counter** (**[E]**), every ingot in your pockets is sold at once.

## Pay

<JobPaySummary job="miner" />

Each ingot sold pays **ingot price × level × truck** and <JobValue job="miner" path="pricing.xpPerIngot" /> XP.

- **Truck**: the one of the last delivered run, if you own it.
- Automatic smelting: slightly lower earnings (reduced yield), but you are free while it smelts.

## Vehicles

Sold at the dealership. The required level is your miner level.

<JobVehicles job="miner" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="miner" />
