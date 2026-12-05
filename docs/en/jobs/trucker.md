---
title: Trucker
description: Guide to the trucker job on Capitalyx (trailers, industrial chain, trucking company)
---

The trucker hauls trailers between **7 hubs**. Every delivery pays **freight** (the job's main pay). The goods you haul belong to you: you buy them, process them in factories and sell them at a margin. From level 20 you can also found a **trucking company** that earns money even while you are offline.

Every raw material, recipe and sale price is listed on the [Trucker: recipes](/en/guides/trucker-recipes/) page.

## How to start

1. **Take the job**: pick **Trucker** at the Job Center.
2. **Get a tractor**: only the **Hauler**, **Packer**, **Phantom** and **Phantom Custom** can pull a job trailer. They are sold at the dealership.
3. **Go to an office**: each hub has an office ("Trucker: …" blip on the map). On foot in front of the office, press **[E]** to open the hub view: **Warehouse**, **Market**, **Factories**, **Catalog** and **Company**.

The mission tracker on the right of the screen always shows the current step.

### Tractors

<JobVehicles job="trucker" />

The freight bonus only applies to a tractor **you own**, taken out of your garage. Any other tractor of the right model is accepted but paid ×1.0. The tractor never changes XP.

## Hubs

| Hub | Raw materials sold |
|---|---|
| Port of Los Santos | — |
| Cypress Flats terminal | — |
| Elysian Island industrial | — |
| Sandy Shores | Crude oil |
| Grapeseed farms | Grain, Milk |
| Paleto Bay sawmill | Logs |
| Davis Quartz quarry | Iron ore, Copper ore, Sand |

Each hub has its own factories and buyers: use the hub filter on the [recipes](/en/guides/trucker-recipes/) page to see what is bought, made and sold at a hub.

## The loop

1. **Buy**: at the **Market** of a source hub, buy raw materials at a fixed price. They go into **your warehouse at that hub**.
2. **Load**: in the **Warehouse** tab, pick a product, a number of lots and a destination hub. The lots leave the warehouse and the trailer matching the product (bulk, tanker, flatbed, car carrier…) appears at the hub's trailer park (GPS point). One haul at a time.
3. **Hitch**: at the wheel of your tractor, back up under the trailer. The delivery bay is then shown.
4. **Deliver**: park the trailer on the bay (line it up with the rectangle, the arrow shows the front), then press **[E]** or detach it. The lots arrive in your warehouse at the destination hub and the freight is paid.
5. **Process and sell**: on arrival, start a production in one of the hub's factories or sell at the **Market**, then load the next haul.

### Market

- Prices are **fixed** and per player: there is no shared demand.
- A raw material can only be bought at its source hub and resells for less than it costs (90%).
- A manufactured product sells at its buyer hubs, never at the hub of its factory. Its price = reference cost + **margin**, and the margin grows with your trucker level and the skill tree.

### Factories

- Inputs are taken from the hub's warehouse, fees are paid at launch.
- Each recipe has a duration per lot. One production at a time per recipe.
- A finished production is collected on site and goes into the hub's warehouse.

### Warehouses

One warehouse per hub, yours alone. It can be expanded at the hub office (capacities and prices on the [recipes](/en/guides/trucker-recipes/#entrepots) page). A full warehouse blocks purchases until you sell or load.

## Freight

The freight of a delivery is computed as follows:

**(base fare + rate per km × km) × fill × level bonus × tractor × parking × tree**

- **km**: road distance from the departure office to the delivery bay.
- **Fill**: lots delivered ÷ base trailer capacity (capped at 1). A half-empty trailer pays half. The tree's capacity bonus lets you carry more lots without raising the freight.
- **Level**: +3% per trucker level (×3.97 at level 100).
- **Parking**: perfect (within 1.5 m and 10°) **+10%**, good (within 4 m and 25°) **+4%**, otherwise nothing.
- XP follows the same formula (with its own base and per-km values), without the tractor or parking.

At level 1 with a Hauler and a full trailer, freight targets about $35,000/h, whatever the distance.

## Damage and lost lots

- Trailer damage costs lots: up to half the lots for a wrecked trailer, **twice as much** for a **fragile** class (Fragile, Car carrier).
- **Hazardous tanker** (Crude oil, Fuel): if it is too damaged, the whole load is lost and the haul fails.
- The **Logistics** branch of the tree reduces these losses.

<Aside type="caution" title="Detached trailer">

If the trailer comes loose on the road, an alert shows up and the GPS takes you back to it: hitch it again. Left more than 50 m away for 60 s, the goods are lost. Detaching on the delivery bay is part of parking.

</Aside>

## Cancelling and disconnecting

- **Cancel**: type `/trucker_cancel` twice within 10 seconds (or use the button in the view). Before hitching, the lots go back to the departure warehouse. After, they are lost.
- **Disconnect or job change**: the haul stops, with no freight. Lots still intact go back to the departure warehouse (a badly damaged hazardous tanker returns nothing).
- **Failure**: trailer destroyed, left too long, or hazardous tanker too damaged. The lots are lost.
- A server restart returns the current haul to the departure warehouse.

## Skill tree

One point per trucker level. Four branches of four ranks, plus a prestige tier.

<SkillTreeTable tree="trucker" />

## Trucking company

From trucker **level <JobValue job="truckerCompany" path="config.requiredLevel" />**, the **Company** tab of the office lets you found your trucking company (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />). NPC drivers deliver for you and fill a register, **even while you are offline**.

- **Garages**: one per hub ($120,000 to $200,000 depending on the hub), <JobValue job="truckerCompany" path="config.slotsPerGarage" /> driver slots each, plus the slots from the Company branch of the tree.
- **Drivers**: you hire a driver by buying them a truck. The truck sets their income multiplier and can be upgraded later. Firing a driver refunds nothing.

| Driver's truck | Price | Income |
|---|---|---|
| Hauler | <JobValue job="truckerCompany" path="config.trucks.hauler.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.hauler.mult" format="mult" /> |
| Packer | <JobValue job="truckerCompany" path="config.trucks.packer.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.packer.mult" format="mult" /> |
| Phantom | <JobValue job="truckerCompany" path="config.trucks.phantom.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.phantom.mult" format="mult" /> |
| Phantom Custom | <JobValue job="truckerCompany" path="config.trucks.phantom3.price" format="money" /> | <JobValue job="truckerCompany" path="config.trucks.phantom3.mult" format="mult" /> |

- **Driver level**: +<JobValue job="truckerCompany" path="config.driverLevelBonusPct" format="pct" />% income per level (one level every <JobValue job="truckerCompany" path="config.hoursPerDriverLevel" /> hours worked, level <JobValue job="truckerCompany" path="config.maxDriverLevel" /> max). They only work while the register is not full.
- **Register**: it fills up to <JobValue job="truckerCompany" path="config.officeCapHours.0" /> hours of income. Office upgrades raise it to <JobValue job="truckerCompany" path="config.officeCapHours.1" /> h (<JobValue job="truckerCompany" path="config.officeUpgradePrices.0" format="money" />) then <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h (<JobValue job="truckerCompany" path="config.officeUpgradePrices.1" format="money" />).
- **Collect**: in person, at the office of a hub where you own a garage.

## Command

| Command | Effect |
|---|---|
| `/trucker_cancel` | Cancels the current haul (type it twice within 10 s) |

## Pay and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="trucker" :sections="['pricing']" />
