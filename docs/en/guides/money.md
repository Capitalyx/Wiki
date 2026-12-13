---
title: Money
description: Earning money (jobs, real estate, gas station, bakery, trucking company), what costs money, rest zone and casino
---

## Earning money

### Jobs

[Jobs](/en/jobs/) are the main source of income. Every job pays about **$35,000 per hour at level 1** with the entry-level vehicle. Then several bonuses multiply:

- **Job level**: +3% per level, ×3.97 at level 100 (see [Progression](/en/guides/progression/)).
- **Owned vehicle**: ×1.0 to ×1.5 depending on the model, only if it is your vehicle, taken out of your garage (see [Vehicles](/en/guides/vehicles/)).
- **Player axis** and **global tree**: up to +10% (axis) and +8% (tree).
- **Loyalty shop bonuses** and **rest bonus** (see below).

### Rewards and events

<CardGrid>

<Card title="Tutorial" icon="open-book">

The tutorial steps (`/tuto`) pay about $10,000 in total.

</Card>

<Card title="Challenges and achievements" icon="approve-check">

Money and AFK points for each challenge completed and each achievement tier. Details in [Progression](/en/guides/progression/).

</Card>

<Card title="Rush" icon="rocket">

Several times a day, a randomly drawn job pays **+<JobValue job="dynamicEvents" path="jobRush.bonusPct" />%** for <JobValue job="dynamicEvents" path="jobRush.durationMinMinutes" /> to <JobValue job="dynamicEvents" path="jobRush.durationMaxMinutes" /> minutes. The banner shows at the top of the screen.

</Card>

<Card title="Community goal" icon="star">

The whole server must reach a goal (XP or money earned) within a time limit. If it is reached, every participant gets **<JobValue job="dynamicEvents" path="communityGoal.reward.money" format="money" /> + <JobValue job="dynamicEvents" path="communityGoal.reward.points" /> AFK points**.

</Card>

</CardGrid>

Events also show up on the map: **Lost cargo** (<JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMin" format="money" /> to <JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMax" format="money" />, first come, first served) and **Armored truck** (<JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMin" format="money" /> to <JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMax" format="money" />).

### Real estate

**Real estate** tab of the menu (`X` key). You buy properties that produce rent **even while offline**. Rent builds up in the property's register up to a cap; you have to go **on site** to buy, upgrade or collect (the tab's GPS button guides you there).

| Property | Area | Price | Base rent | Total level required |
|----------|------|-------|-----------|----------------------|
| Studio | Vespucci | <JobValue job="realEstate" path="config.properties.studio_vespucci.price" format="money" /> | <JobValue job="realEstate" path="config.properties.studio_vespucci.rentPerHour" format="money" />/h | none |
| House | Mirror Park | <JobValue job="realEstate" path="config.properties.house_mirrorpark.price" format="money" /> | <JobValue job="realEstate" path="config.properties.house_mirrorpark.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.house_mirrorpark.requiredLevel" /> |
| Garage units | La Mesa | <JobValue job="realEstate" path="config.properties.garage_lamesa.price" format="money" /> | <JobValue job="realEstate" path="config.properties.garage_lamesa.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.garage_lamesa.requiredLevel" /> |
| Store | Sandy Shores | <JobValue job="realEstate" path="config.properties.shop_sandy.price" format="money" /> | <JobValue job="realEstate" path="config.properties.shop_sandy.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.shop_sandy.requiredLevel" /> |
| Villa | Vinewood Hills | <JobValue job="realEstate" path="config.properties.villa_vinewood.price" format="money" /> | <JobValue job="realEstate" path="config.properties.villa_vinewood.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.villa_vinewood.requiredLevel" /> |

Two upgrades per property:

- **Rent**: +20% of base rent per level (3 levels, up to <JobValue job="realEstate" path="config.rentMultipliers.3" format="mult" />). Cost: <JobValue job="realEstate" path="config.rentUpgradeCostPct.0" />%, <JobValue job="realEstate" path="config.rentUpgradeCostPct.1" />% then <JobValue job="realEstate" path="config.rentUpgradeCostPct.2" />% of the property price.
- **Safe**: the register holds <JobValue job="realEstate" path="config.safeCapHours.0" /> h of rent, then <JobValue job="realEstate" path="config.safeCapHours.1" /> h, then <JobValue job="realEstate" path="config.safeCapHours.2" /> h. Cost: <JobValue job="realEstate" path="config.safeUpgradeCostPct.0" />% then <JobValue job="realEstate" path="config.safeUpgradeCostPct.1" />% of the property price.

<Aside type="caution">

When the register is full, rent stops building up. Collect before reaching the cap.

</Aside>

### Gas station

You can buy a gas station (**<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**) and run it yourself: fill the tanker at the fuel depot (<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> per liter), empty it into the station tank, open the service and refuel customers with the nozzle. You set the selling price (<JobValue job="gasStation" path="economy.minPrice" format="money" /> to <JobValue job="gasStation" path="economy.maxPrice" format="money" /> per liter, reference <JobValue job="gasStation" path="economy.referencePrice" format="money" />): cheaper brings customers more often; more expensive makes each fill-up pay more. The station also has a shop: you buy goods at wholesale price at the warehouse, bring them back in the van, store them in the stockroom, stock the shelves, then scan customers' baskets at the register and give change (exact change and fast service = tip).

Sales go into the station register, collected on site. There are no passive sales: you have to be on duty. Each sale gives business XP and raises the **station level** (+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" />% on sales per level, up to level 100). Upgrades (tank capacity, pumps, traffic, patience, shelves, stockroom) are bought from the station menu.

### Bakery

<Aside type="caution" title="In testing">

The bakery is in testing and its location (Little Seoul) is not final.

</Aside>

You can buy a bakery (**<JobValue job="bakery" path="economy.purchasePrice" format="money" />**) and run it yourself: buy the ingredients at wholesale price from the supplier, bring them back in the van, store them in the stockroom, bake, then take each batch out at the right moment (a perfect batch gives one extra piece, a burnt one is lost). Open service: customers buy what is on display and you check them out at the counter (exact change and fast service = tip). Fresh bread loses half its value after <JobValue job="bakery" path="economy.freshMinutes" /> min, then it is thrown away. Orders from businesses, delivered with the van, pay ×<JobValue job="bakery" path="economy.orderPriceFactor" /> the display price.

Sales go into the bakery register, collected on site. The **bakery level** (+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" />% on sales per level) unlocks new recipes. Details on the [Bakery](/en/jobs/bakery/) page.

### Trucking company

From **[trucker](/en/jobs/trucker/) level <JobValue job="truckerCompany" path="config.requiredLevel" />**, you can found a trucking company (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />), buy one garage per hub (<JobValue job="truckerCompany" path="config.slotsPerGarage" /> driver slots each) and hire NPC drivers. They fill the company register **even while offline**, up to <JobValue job="truckerCompany" path="config.officeCapHours.0" /> h of income (<JobValue job="truckerCompany" path="config.officeCapHours.1" /> h then <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h with the office upgrade). Drivers level up with their hours of work. You collect at the office of a hub where the company owns a garage. Details on the [Trucker](/en/jobs/trucker/) page; recipes and prices of the industrial chain in [Trucker: recipes](/en/guides/trucker-recipes/).

## Expenses

| Expense | Cost | Possible discounts |
|---------|------|--------------------|
| **Vehicle upkeep** | <JobValue job="upkeep" path="vehicles.dailyPct" />% of the catalog price of each owned vehicle, **once a day**. Your cheapest vehicle is free. | Driving, global tree |
| **Fuel** (fuel pump) | $2 per % of tank, so $200 for a full tank | Driving, global tree |
| **Repair** (repair shop) | $1,000 | Driving, global tree, loyalty shop |
| **NPC taxi** (`/taxi`) | <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> per km (straight line), minimum <JobValue job="taxiRide" path="fares.minFare" format="money" />, paid at departure | global tree |
| **Tree reset** | <JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> per point (job), <JobValue job="skilltrees" path="player.resetCostPerPoint" format="money" /> per point (global tree) | — |
| **Vehicles, properties, upgrades** | listed price | — |

Upkeep is charged at your first login of the day, or at midnight if you are online. It is only counted once, even after several days away. If you are short of money, only what you have is taken: never any debt.

## Rest zone and loyalty shop

The **Rest Zone** is the whole apartment at the top of the Eclipse Towers. The "Rest Zone" blip marks the teleport in the street: press `E` to go up, then `E` at the arrival point, inside the apartment, to go back down.

- Your session starts on its own as soon as you are **on foot** anywhere in the apartment, and ends when you go back down.
- Inside the apartment, everyone is in **passive mode**: no collisions, no fighting, no damage.
- The HUD mission panel (when no job is using it) shows your loyalty points, the time counted today and when your rest bonus is ready.

Time spent in the apartment earns **loyalty points** (also called AFK points):

- **<JobValue job="afk" path="config.pointsPerMinute" /> points per minute** during the first hour of the day, then <JobValue job="afk" path="config.diminishing.1" format="pct" />%, <JobValue job="afk" path="config.diminishing.2" format="pct" />% and <JobValue job="afk" path="config.diminishing.3" format="pct" />% of that rate in the following hours.
- **<JobValue job="afk" path="config.dailyCap" format="hours" /> hours** maximum per day, so 1,440 points at most.
- **Rest bonus**: after at least <JobValue job="afk" path="config.reposMinTime" format="minutes" /> minutes in the apartment, when you go back down you get **+<JobValue job="afk" path="config.reposXpMult" format="percentOf1" />% XP and +<JobValue job="afk" path="config.reposSalaryMult" format="percentOf1" />% pay for <JobValue job="afk" path="config.reposBonusDuration" format="minutes" /> minutes**.

Challenges, achievements and the community goal also give points. Spend them at the **Loyalty Shop**, with the `E` key **anywhere in the apartment**:

| Item | Price | Effect |
|------|-------|--------|
| Job XP Boost | <JobValue job="afk" path="shop.0.cost" /> pts | +<JobValue job="afk" path="shop.0.multiplier" format="percentOf1" />% XP on all jobs for <JobValue job="afk" path="shop.0.duration" format="hours" /> h |
| Salary Multiplier | <JobValue job="afk" path="shop.1.cost" /> pts | +<JobValue job="afk" path="shop.1.multiplier" format="percentOf1" />% money on all jobs for <JobValue job="afk" path="shop.1.duration" format="minutes" /> min |
| Free Repair | <JobValue job="afk" path="shop.2.cost" /> pts | your next repair at the repair shop is free |
| Purchase Discount | <JobValue job="afk" path="shop.3.cost" /> pts | −<JobValue job="afk" path="shop.3.multiplier" format="reduction" />% on repairs for <JobValue job="afk" path="shop.3.duration" format="hours" /> h |

## Casino

<Aside type="caution" title="In testing">

The casino is in testing: the spots inside are not in their final places yet.

</Aside>

The **Casino** ("Casino" blip) is a pastime, not a job: on average, its games lose money. You only play with in-game money.

- **Chips**: bought at the **Cashier** ($1 = 1 chip), up to <JobValue job="casino" path="config.dailyChipPurchase" /> chips per day. Cash them back whenever you like, at no cost (1 chip = $1). Chips cannot be given to another player.
- **Win cap**: once you reach <JobValue job="casino" path="config.dailyNetWinCap" format="money" /> of net winnings in a day, bets are refused until the next day.
- **One spot, one game**: with `E`, each spot only opens its own game. The cashier at the cashier, the slot machine you sit at, the roulette or blackjack table you play at, the wheel in front of the wheel.
- **Sound**: chips, reels, the ball, cards, the wheel and wins all have sound effects. The speaker button on the game screen mutes them.

| Game | Bets | Rules |
|------|------|-------|
| Slot machines | <JobValue job="casino" path="config.slots.minBet" /> to <JobValue job="casino" path="config.slots.maxBet" /> chips | 3 reels, only the best combination pays; jackpot: three diamonds, ×<JobValue job="casino" path="config.slots.paytable.0.multiplier" /> the bet |
| Roulette | <JobValue job="casino" path="config.roulette.minBet" /> to <JobValue job="casino" path="config.roulette.maxBet" /> chips per bet, <JobValue job="casino" path="config.roulette.maxBets" /> bets per spin at most | European roulette, single zero |
| Blackjack | <JobValue job="casino" path="config.blackjack.minBet" /> to <JobValue job="casino" path="config.blackjack.maxBet" /> chips per hand | against the dealer, 6 decks; the dealer stands on 17; blackjack pays 3:2; double down on your first 2 cards; no split, no insurance |
| Daily wheel | free, once per day | 2,500 to 25,000 chips, a +<JobValue job="casino" path="config.wheel.xpBoostMult" format="percentOf1" />% job XP boost for 30 min, or nothing |
