---
title: Mechanic
description: Guide to the mechanic job on Capitalyx (breakdowns, sell or store, resale and tow trucks)
---

The mechanic fetches a broken-down vehicle and brings it back to the garage's deposit. He sells it right away, or keeps it in stock to repair, upgrade and resell it for more.

## Where to find this job

Everything happens at **Benny's** garage: mission start, deposit zone and workshop.

<div class="job-gallery">

![Benny's garage](/assets/img/jobs/mechanic/BennysPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'mechanic', label: 'Benny\'s Original Motor Works' }]" />

## How to start

1. **Take the job**: pick **Mechanic** at a Job Center.
2. **Get a tow truck**: Towtruck or Towtruck (petite) (see [Vehicles](#vehicles)).
3. **Start a mission**: at the wheel of the tow truck, on the garage marker, press **[E]**.

## The tow job

1. **Reach the vehicle**: a broken-down vehicle appears somewhere in the city (Sultan, Banshee, Buffalo, Comet, Elegy or Dominator). Follow the GPS.
2. **Bring it back**: get in it or tow it with the tow truck to the garage's **Deposit Zone**.
3. **Choose** in the menu:
   - **Sell now**: immediate pay.
   - **Store it**: no immediate pay, the vehicle goes to your stock (see below).

Mission XP is given in both cases.

## The mechanic stock

At the garage's **Mechanic workshop**, **[E]** opens your **Mechanic Stock** (<JobValue job="mechanic" path="reward.resale.maxStock" /> vehicles max). Without taking the vehicle out, you can:

- **Repair**: the cost depends on the damage, up to <JobValue job="mechanic" path="reward.resale.repairBaseCost" format="money" /> for a wrecked vehicle.
- **Customize** (paid upgrades): Engine, Brakes, Transmission, Suspension, Armor (4 levels each) and Turbo. Each level adds the same resale bonus but costs more than the previous one.
- **Retrieve** then **Sell**: take the vehicle out and drive it to a **Resale point** (marker), then press **[E]**.

Resale price: **model value × condition × (1 + upgrades) × level**

- **Condition**: from ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMin" /> (body and engine wrecked) to ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMax" /> (repaired).
- **Upgrades**: +<JobValue job="mechanic" path="reward.resale.customizationBonusPerLevel" format="pct" />% per paid upgrade level (Turbo = 1 level), +<JobValue job="mechanic" path="reward.resale.customizationBonusMax" format="pct" />% max. Free customization does not count.
- No tow truck bonus on resale.

## Pay

<JobPaySummary job="mechanic" />

- **Sell now**: <JobValue job="mechanic" path="reward.basePay.min" format="money" /> to <JobValue job="mechanic" path="reward.basePay.max" format="money" /> × tow truck × level.
- **XP**: <JobValue job="mechanic" path="reward.baseXp.min" /> to <JobValue job="mechanic" path="reward.baseXp.max" /> XP per vehicle brought back, sold or stored.

## Vehicles

Sold at the dealership. The required level is your mechanic level.

<JobVehicles job="mechanic" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="mechanic" />
