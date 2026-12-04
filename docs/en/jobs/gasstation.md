---
title: Gas Station
description: Guide to the gas station on Capitalyx (purchase, fuel, pump customers, shop, register, level and upgrades)
---

The gas station is a business you buy and run yourself: you supply it with fuel, serve customers at the pump, run the shop and collect the register. Nothing sells without you: sales only happen during service, while you are there.

It is not a Job Center job: you buy and play the station whatever your job. Each player has **their own** station, at the same place.

## Where to find it

- **Gas station**: the LTD station on Grove Street, in south Los Santos.
- **Fuel depot**: where you fill the tanker truck, up north.
- **Goods warehouse**: the shop's supplier, in La Mesa.

<InteractiveMap height="420px" :markers="[{ point: 'gasStation', label: 'Gas station' }, { point: 'gasStationDepot', label: 'Fuel depot' }, { point: 'gasStationWarehouse', label: 'Goods warehouse' }]" />

## Buying the station

At the station, **[E]** ("Manage the gas station") opens the menu: dashboard, fuel, shop and upgrades. The station costs **<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**. Every menu action (price, upgrades, collecting) is done on site.

The mission tracker on the right of the screen shows the next thing to do (waiting customer, empty tank, empty shelf…).

## Fuel

1. **Take out the tanker truck** from the menu (Fuel tab).
2. **Fill it at the depot**: take the depot pump's nozzle (**[E]**), then right-click near the truck. The fuel is paid at the wholesale price, **<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> per liter**.
3. **Deliver it**: park the tanker on the station's delivery point and press **[E]**. The fuel goes into the station tank.

The tanker holds <JobValue job="gasStation" path="economy.tankerCapacity" /> L at first, up to <JobValue job="gasStation" path="economy.tankerCapacityMax" /> L with the tank capacity upgrade.

## Pump customers

1. **Set the price** in the menu: from <JobValue job="gasStation" path="economy.minPrice" format="money" /> to <JobValue job="gasStation" path="economy.maxPrice" format="money" /> per liter, in steps of <JobValue job="gasStation" path="economy.priceStep" format="money" />. At the reference price (<JobValue job="gasStation" path="economy.referencePrice" format="money" />), a customer comes about every <JobValue job="gasStation" path="economy.baseCustomerInterval" /> s. The higher the price, the rarer the customers: twice the price, about four times fewer customers.
2. **Open service** from the menu. Service closes if you walk away from the station.
3. **Serve**: a customer parks at a free pump. Take a pump's nozzle (**[E]**), walk up to their car and press **[E]** to fill it (<JobValue job="gasStation" path="economy.minLiters" /> to <JobValue job="gasStation" path="economy.maxLiters" /> L per customer). A gauge above the car tracks the fill.
4. The customer pays **liters × price** into the station register, then leaves.

A parked customer waits <JobValue job="gasStation" path="economy.customerTimeout" /> s at most, then leaves without paying. Served quickly, they leave a **tip**: <JobValue job="gasStation" path="economy.tipTiers.0.rate" format="pct" />% with at least <JobValue job="gasStation" path="economy.tipTiers.0.minPatience" format="pct" />% patience left, <JobValue job="gasStation" path="economy.tipTiers.1.rate" format="pct" />% with at least <JobValue job="gasStation" path="economy.tipTiers.1.minPatience" format="pct" />%. With no fuel in the tank, no customer comes.

## The shop

Shop goods are real items, moved by hand in the inventory.

1. **Take out the van** from the menu (Shop tab).
2. **Buy at the warehouse**: open the supplier (**[E]**) and drag the products into your pockets. They are paid at the wholesale price.
3. **Load**: put them in the van's trunk.
4. **Store them in the stockroom**: at the station, empty the trunk into the shop's **stockroom** (back office).
5. **Stock the shelf**: move products from the stockroom to the **shelf**. Customers only take what is on the shelf.
6. **Check out**: during service, one customer at a time walks into the shop (about every <JobValue job="gasStation" path="economy.shopCustomerInterval" /> s). At the register (**[E]** "Shop register"), scan each product, then give the change.

<Aside type="caution" title="Giving change">

Exact change: tip depending on the customer's patience. Not enough: no tip. Too much: the difference is lost. A customer waits <JobValue job="gasStation" path="economy.shopCustomerTimeout" /> s at the register.

</Aside>

<GasStationTables table="products" />

## The register

Every sale (pumps and shop) goes into the station register. Collect it whenever you want from the menu, at the station.

## Station level

Each sale gives business XP (<JobValue job="gasStation" path="economy.xpPerSaleDollar" /> XP per $ sold), on the same curve as jobs (level 100 max). Each level adds **+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" />%** to sales. Global bonuses (Player axis of the profile, global tree, Loyalty Shop) also apply to sales, at the time of the sale.

The station level counts neither in the total level nor in the job leaderboards.

## Upgrades

Bought in the menu, tier by tier. Traffic and patience apply to both pump and shop customers.

<GasStationTables table="upgrades" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="gasStation" :hide="['minDeliverySeconds']" />
