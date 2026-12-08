---
title: Bakery
description: Guide to the bakery on Capitalyx (purchase, ingredients, baking, display, counter customers, delivery orders, level, recipes and upgrades)
---

The bakery is a business you buy and run yourself: you buy the ingredients, bake, fill the display, serve customers at the counter and deliver orders to businesses. Nothing sells without you: customers only come during service, while you are there.

It is not a Job Center job: you buy and play the bakery whatever your job. Each player has **their own** bakery, at the same place.

<Aside type="caution" title="In testing">

The bakery is being tested: its settings may still change. Its location, in Little Seoul, is not final.

</Aside>

## Where to find it

- **Bakery**: in Little Seoul, west Los Santos.
- **Bakery supplier**: the La Mesa warehouse, where you buy the ingredients.

<InteractiveMap height="420px" :markers="[{ point: 'bakery', label: 'Bakery' }, { point: 'bakerySupplier', label: 'Bakery supplier' }]" />

## Buying the bakery

In the shop, **[E]** ("Manage the bakery") opens the menu: tabs **Bakehouse**, **Display**, **Orders**, **Upgrades** and **Business**. The bakery costs **<JobValue job="bakery" path="economy.purchasePrice" format="money" />**. Purchase, upgrades and collecting the register are done on site.

The mission panel, on the right of the screen, shows the next thing to do (batch to take out, customer at the counter, order to deliver, empty stockroom…).

## Ingredients

Ingredients are real items, moved by hand in the inventory. The supplier and the stockroom are only available once you own the bakery.

<Steps>

1. **Take out the van** from the menu (Business tab).
2. **Buy from the supplier**: open the supplier (**[E]**) and drag the ingredients into your pockets. They are paid at wholesale price.
3. **Load**: put them in the van's trunk.
4. **Store in the stockroom**: at the bakery, take them out of the trunk and drop them into the **Bakery stockroom**. It only accepts ingredients, up to its capacity (a number of ingredients).

</Steps>

Batches take their ingredients **from the stockroom**, not from your pockets. The van is yours as long as it exists: its trunk is emptied when it disappears.

<BakeryTables table="ingredients" />

## Baking

In the menu, **Bakehouse** tab: pick a free oven compartment, then a recipe, and **Bake**. You need the ingredients in the stockroom and enough room in the display for the whole batch.

Then go to the oven and take the batch out with **[E]** ("Take the batch out") at the right moment. A gauge ("Bakery oven") follows the baking:

| When you take it out | Baking | Result |
|----------------------|--------|--------|
| Before <JobValue job="bakery" path="economy.underStartPct" format="pct" />% of the baking time | Not baked | Cannot be taken out |
| Until the end of the baking time | Underbaked | Half the batch |
| Within the next <JobValue job="bakery" path="economy.perfectWindow" /> s | **Perfect** | Full batch **+ 1 piece**, and <JobValue job="bakery" path="economy.xpPerfectBatch" /> extra business XP |
| During the following <JobValue job="bakery" path="economy.burnSeconds" /> s | Overbaked | Half the batch |
| After that | Burnt | Everything is lost |

A burnt batch still has to be taken out to free the compartment. A forgotten batch stays in the oven and ends up burnt. Each batch taken out gives **Strength** XP.

## Display and freshness

Batches taken out go straight to the display. Bread doesn't stay fresh for long:

- **Fresh** for <JobValue job="bakery" path="economy.freshMinutes" /> min after leaving the oven: full price.
- **Day-old** until <JobValue job="bakery" path="economy.staleMinutes" /> min: <JobValue job="bakery" path="economy.stalePriceFactor" format="pct" />% of the price. If fresh pieces are left, one customer in two refuses it and takes a fresh one instead.
- After that, the lot is **thrown away**.

The oldest pieces always go first. Bake what you can sell.

## Counter customers

1. **Open service** from the menu. Service closes if you walk away from the shop.
2. One customer at a time comes in, about every <JobValue job="bakery" path="economy.baseCustomerInterval" /> s, and picks a basket from what is **on display**. Empty display: no customers.
3. **Check out**: behind the counter, **[E]** ("Register") opens the bakery register. Scan each item, then give the change.

A customer at the counter waits <JobValue job="bakery" path="economy.customerTimeout" /> s at most, then leaves without paying (the pieces stay on display).

<Aside type="caution" title="Giving change">

Exact change: tip depending on the customer's patience (<JobValue job="bakery" path="economy.tipTiers.0.rate" format="pct" />% if they have at least <JobValue job="bakery" path="economy.tipTiers.0.minPatience" format="pct" />% patience left, <JobValue job="bakery" path="economy.tipTiers.1.rate" format="pct" />% if they have at least <JobValue job="bakery" path="economy.tipTiers.1.minPatience" format="pct" />% left). Too little: no tip. Too much: the difference is lost.

</Aside>

## Delivery orders

Businesses (cafés, hotels, restaurants, offices…) place orders, shown in the **Orders** tab. The board refreshes every <JobValue job="bakery" path="economy.orderRefreshMinutes" /> min. An order asks for 2 or 3 of your unlocked products, <JobValue job="bakery" path="economy.orderMinUnits" /> to <JobValue job="bakery" path="economy.orderMaxUnits" /> pieces in total (at most three quarters of your display capacity), and pays **×<JobValue job="bakery" path="economy.orderPriceFactor" />** the display price.

<Steps>

1. **Accept** the order: you have <JobValue job="bakery" path="economy.orderDeadlineMinutes" /> min to deliver it. One order at a time.
2. **Prepare** it at the bakery (Orders tab): the pieces are taken from the display and you get an **order crate**. Day-old pieces are paid half price.
3. **Load** the crate into the van's trunk and follow the GPS to the customer.
4. **Deliver**: take the crate out of the trunk, carry it on foot to the point and press **[E]** ("Deliver the crate"). The van must be parked nearby.

</Steps>

The pay goes into the bakery register. Deadline missed, order cancelled or disconnection: the crate disappears and nothing is refunded. The order crate cannot be given to another player.

## The register

All sales (counter and orders) go into the bakery register. Collect it whenever you want from the menu (**Collect**), at the bakery.

## Bakery level

Each sale gives business XP (<JobValue job="bakery" path="economy.xpPerSaleDollar" /> XP per $ sold), plus a bonus for each perfect batch, on the same curve as jobs (level 100 max). Each level adds **+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" />%** to sales and unlocks new recipes. Global bonuses (Player axis of the profile, global tree, Loyalty Shop) also apply to sales, at the time of the sale.

The bakery level counts neither in the total level nor in the job leaderboards.

## Recipes

Price of one fresh piece on display. The batch is the number of pieces from a successful bake (one more if it is perfect).

<BakeryTables table="recipes" />

## Upgrades

Bought in the menu (Upgrades tab), level by level. Oven compartments let you bake several batches at once; the display also sets the maximum basket size; the orders upgrade adds offers to the board and raises their pay.

<BakeryTables table="upgrades" />
