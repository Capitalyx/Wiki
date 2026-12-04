---
title: Taxi Driver
description: Guide to the taxi driver job on Capitalyx (routes, fares, night bonus and taxis)
---

The taxi driver chains fares on a route picked according to his level. Each fare is paid when the customer is dropped off.

## Where to find this job

Go to the **taxi center** ("Taxi" blip), just south of the Casino, east of the city.

<div class="job-gallery">

![Taxi building](/assets/img/jobs/cab/cabbuilding.webp)

</div>

<InteractiveMap :markers="[{ point: 'cab', label: 'Downtown Cab Co.' }]" />

## How to start

1. **Take the job**: pick **Taxi Driver** at a Job Center.
2. **Get a taxi**: buy one at the dealership (see [Vehicles](#vehicles)) and take it out of your garage. There is no rental and no free taxi.
3. **Pick a route**: at the taxi center, each route has its own starting marker. At the wheel of the taxi, press **[E]** on the marker of the route you want.

## The routes

| Route | Required level | Area | Fares per round |
|---|---|---|---|
| 1 | 1 | Casino District, East Los Santos | 1 to 2 |
| 2 | 10 | Downtown, North Los Santos | 3 to 4 |
| 3 | 40 | Del Perro, LSIA, Terminal | 5 to 6 |
| 4 | 60 | Sandy Shores, Paleto Bay, Grapeseed | 7 to 8 |

For each fare: pick up the customer (GPS), stop while they get in, drive them into the arrival zone and stop so they get out. At the end of a round, press **[E]** within a few seconds to restart the same route without going back to the center.

## Pay

<JobPaySummary job="taxi" />

- **Each fare** pays the fixed amount of its route (`Fixed bonus` in the table at the bottom of the page).
- **Last fare of the round**: a random bonus is added (`Random bonus`, min – max).
- **XP**: each fare gives the XP listed for its route.
- Fares grow with the route: about +10% hourly earnings per unlocked route.

<Aside type="tip" title="Night bonus">

From <JobValue job="taxi" path="pricing.nightShift.startHour" />:00 to <JobValue job="taxi" path="pricing.nightShift.endHour" />:00 (in-game time), fares pay <JobValue job="taxi" path="pricing.nightShift.bonusMultiplier" format="mult" />, from taxi **level <JobValue job="taxi" path="pricing.nightShift.minLevel" />**.

</Aside>

## Vehicles

Sold at the dealership. The required level is your taxi level.

<JobVehicles job="taxi" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="taxi" />
