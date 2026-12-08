---
title: Vehicles
description: Garage, dealership, job vehicles, pay bonus, trunk, fuel, repairs and upkeep
---

## Dealership

There are two dealerships (**Capitalyx Motors**): one for cars in Los Santos, one for helicopters at Los Santos airport. Walk up to the marker and press `E`.

- **Public Vehicles**: usable by everyone.
- **Professional Vehicles**: reserved for a job. To buy one, you must **work that job** and have the **minimum level** shown. Each job has an entry-level vehicle available from level 1, then more expensive models unlocked with level.

A job vehicle can only be driven with the right job. Some vehicles also need a node unlocked in the job's skill tree.

## Vehicle pay bonus

In jobs, a better vehicle raises your pay: **×1.0 to ×1.5** depending on the model (see each [job](/en/jobs/) page).

- The bonus only applies to **your** vehicle, taken out of **your** garage. The same model owned by someone else pays ×1.0.
- The vehicle only raises **pay**, never XP.

## Garage

Garages are shown on the map. Press `E` in the marker:

- **on foot**: opens **My Garage**, the list of your vehicles (search, filters, favorites); pick one then **Take out**;
- **at the wheel**: stores the vehicle.

Helicopter garages (Los Santos airport, Cayo Perico) are separate from car garages.

<Aside type="note">

A vehicle that is already out cannot be taken out again while it still exists in the city: store it or wait 10 minutes. If it was destroyed or has disappeared, you can take it out again right away.

</Aside>

## Trunk

Press `B` near a vehicle to open its trunk (key can be changed). You can only open the trunk:

- of **your** vehicles, taken out of your garage;
- of your **job vehicle** during a mission that needs it (delivery truck during a route, miner truck during a run, gas station van, bakery van).

Trunks of other vehicles (NPC vehicles, other players' vehicles) are refused. Capacity depends on the model: 500 kg by default, less for some utility vehicles (for example 100 kg for delivery vans).

## Fuel

Vehicles use fuel (gauge on the speedometer). To refuel at a **Fuel Pump**: get out of the vehicle, park it near the pump, press `E` to refuel and `G` to stop. Price: **$2 per % of tank**, so $200 for a full tank. You only pay for what was actually poured.

## Repairs

At a **Repair Shop** (icon on the map), stay at the wheel and press `E`. A repair costs **$1,000** and restores the vehicle (body, engine, dirt) in a few seconds.

## Discounts

Fuel, upkeep and repairs get cheaper with the **Driving** axis (−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" />% every 10 levels) and the Savings branch of the global tree, up to −<JobValue job="playerXp" path="config.maxDiscountPct" />%. The **Loyalty Shop** offers a free repair and a discount on repairs. See [Progression](/en/guides/progression/) and [Money](/en/guides/money/).

## Daily upkeep

Once a day, the upkeep of your vehicles is charged: **<JobValue job="upkeep" path="vehicles.dailyPct" />% of the catalog price** of each owned vehicle, except the cheapest one, which is free. Example: with one vehicle at $12,000 and another at $60,000, you pay $600 per day. Keeping vehicles you no longer use therefore has a cost. Details in [Money](/en/guides/money/).

## Flipped vehicle

If your vehicle is on its roof or on its side, stay at the wheel, stopped: a hint shows at the bottom of the screen. Press `G` to put it back on its wheels (free, once every 5 seconds).

## NPC taxi

With no vehicle at hand, type `/taxi` (on foot): a taxi comes to the nearest road. Get in with `E`, set a waypoint on the map, and the price shows: <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> per km in a straight line, minimum <JobValue job="taxiRide" path="fares.minFare" format="money" />, paid at departure. During the ride, `E` lets you arrive directly. Type `/taxi` again to cancel the call.

## Useful commands

| Command | Effect |
|---------|--------|
| `/engine` | Turn the engine on or off |
| `/taxi` | Call an NPC taxi, or cancel it |
