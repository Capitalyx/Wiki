---
title: Progression
description: Job levels, global XP (Player, Driving, Strength), skill trees, challenges, achievements and leaderboards
---

On Capitalyx, everything you do counts: each mission levels up your job, your global XP, your challenges and your achievements. This page explains how each progression works and what it gives you.

## Job levels

Each job has its own level, from **1 to 100**. All jobs use the same XP curve. Your level and XP are kept when you switch jobs at the **Job Center**.

| Level | Total XP required |
|-------|-------------------|
| 2 | 20 |
| 10 | 837 |
| 25 | 4,440 |
| 50 | 14,940 |
| 75 | 30,110 |
| 100 | 49,386 |

It takes about 30 hours of play in a job to reach level 100.

**Level pay bonus**: every level above the first adds **+3%** to that job's pay, i.e. **×3.97** at level 100. Levels also unlock the job's vehicles at the dealership and, depending on the job, new mission types (see each [job](/en/jobs/) page).

Your **total level** is the sum of all your job levels. It is used by leaderboards, achievements and to buy real estate (see [Money](/en/guides/money/)).

<Aside type="tip">

The `/skills` menu shows the level and XP of all your jobs, your total level and your global progression.

</Aside>

## Global XP: Player, Driving, Strength

On top of jobs, you level up three shared axes, each from **1 to 100** on the same curve as jobs. They do not count in the total level.

<CardGrid>

<Card title="Player" icon="star">

**<JobValue job="playerXp" path="config.jobXpShare" format="pct" />%** of the XP earned in jobs, plus **<JobValue job="playerXp" path="config.rewardXp" /> XP** per challenge or achievement completed.

Every 10 levels: **+<JobValue job="playerXp" path="config.playerPayPctPer10" />%** pay in every job (+10% at level 100).

</Card>

<Card title="Driving" icon="rocket">

**<JobValue job="playerXp" path="config.drivingXpPerKm" /> XP per km** driven at the wheel of a car, motorbike or quad.

Every 10 levels: **−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" />%** on fuel, upkeep and repairs (−30% at level 100).

</Card>

<Card title="Strength" icon="puzzle">

Actions done by hand (see the table below).

Every 10 levels: **+<JobValue job="playerXp" path="config.strengthCarryKgPer10" /> kg** in your pockets and manual actions **<JobValue job="playerXp" path="config.strengthSpeedPctPer10" />%** faster (+20 kg and −30% at level 100).

</Card>

</CardGrid>

| Manual action | Strength XP |
|---------------|-------------|
| Empty a collection point (garbage collector) | <JobValue job="playerXp" path="config.strengthXp.wasteCollect" /> |
| Load a parcel at the dock (delivery driver, counted on delivery) | <JobValue job="playerXp" path="config.strengthXp.parcelLoaded" /> |
| Drop off a parcel by hand (delivery driver) | <JobValue job="playerXp" path="config.strengthXp.parcelDelivered" /> |
| Refuel a customer with the nozzle (gas station) | <JobValue job="playerXp" path="config.strengthXp.pumpRefuel" /> |
| Unload the tanker at the station | <JobValue job="playerXp" path="config.strengthXp.tankerUnload" /> |
| Heal and lift a patient (EMS) | <JobValue job="playerXp" path="config.strengthXp.emsHeal" /> |
| Cuff a suspect (police) | <JobValue job="playerXp" path="config.strengthXp.policeArrest" /> |
| Pickaxe hit on a vein (miner) | <JobValue job="playerXp" path="config.strengthXp.minerHit" /> |
| Smelt one ore by hand at the furnace (miner) | <JobValue job="playerXp" path="config.strengthXp.minerSmelt" /> per ore |
| Take a batch out of the oven (bakery) | <JobValue job="playerXp" path="config.strengthXp.bakeryBatch" /> |

Your **global level** is the sum of the three axes (3 to 300). Each level gained on any axis gives **1 point** in the global tree.

## Skill trees

### Job trees

Some jobs have a skill tree (for example [EMS](/en/jobs/ems/), police and [trucker](/en/jobs/trucker/)). You get **1 point per job level**. Each node needs a minimum level and points; a branch unlocks from top to bottom. Effects depend on the job: pay, XP, waiting times, unlocked vehicles…

Open the tree at the **Job Center**, **Skill tree** button. A reset gives back every point spent and costs **<JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> per point** refunded.

### Global tree

Open the global tree from the **Profile** tab of the menu (`X` key), **Global tree** button. Its bonuses apply to every job.

<SkillTreeTable tree="player" />

<Aside>

Discounts (Driving tiers + tree) are capped at **<JobValue job="playerXp" path="config.maxDiscountPct" />%**, manual action speed-up at **<JobValue job="playerXp" path="config.maxSpeedPct" />%**. The **Active bonuses** strip of the tree and of the profile shows the values really applied, caps included.

</Aside>

## Challenges

**Challenges** tab of the menu (`X` key). They complete by themselves as you play: the reward is paid as soon as the goal is reached.

- **Daily challenges**: <JobValue job="challenges" path="config.dailyCount" /> challenges, renewed every day at midnight (server time).
- **Weekly challenges**: <JobValue job="challenges" path="config.weeklyCount" /> challenges, renewed on Monday at midnight.

Challenges are the same for every player during a given period.

| Challenge | Daily: goal | Daily: reward | Weekly: goal | Weekly: reward |
|-----------|-------------|---------------|--------------|----------------|
| Paid missions (any job) | <JobValue job="challenges" path="config.templates.daily.missions.target" /> | <JobValue job="challenges" path="config.templates.daily.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.missions.points" /> AFK pts | <JobValue job="challenges" path="config.templates.weekly.missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.missions.points" /> AFK pts |
| Missions in a randomly drawn job | <JobValue job="challenges" path="config.templates.daily.job_missions.target" /> | <JobValue job="challenges" path="config.templates.daily.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.job_missions.points" /> AFK pts | <JobValue job="challenges" path="config.templates.weekly.job_missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.job_missions.points" /> AFK pts |
| Money earned farming | <JobValue job="challenges" path="config.templates.daily.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.daily.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.earnings.points" /> AFK pts | <JobValue job="challenges" path="config.templates.weekly.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.weekly.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.earnings.points" /> AFK pts |
| Job levels gained | <JobValue job="challenges" path="config.templates.daily.levels.target" /> | <JobValue job="challenges" path="config.templates.daily.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.levels.points" /> AFK pts | <JobValue job="challenges" path="config.templates.weekly.levels.target" /> | <JobValue job="challenges" path="config.templates.weekly.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.levels.points" /> AFK pts |

<Aside type="note">

A mission does not count the same in every job: each payout is weighted by the length of the mission. A full bus line counts as several missions, a tram station or a parcel as a fraction.

</Aside>

## Achievements

**Achievements** tab of the menu. These are permanent tiers; each tier unlocked pays money and AFK points.

| Family | Tiers |
|--------|-------|
| **Missions completed** (paid missions) | 1, 10, 100, 500, 1,000, 5,000 |
| **Money earned** farming | $100,000, $1M, $10M, $100M |
| **Expert** (best level in one job) | 10, 25, 50, 100 |
| **Total level** | 25, 100, 250 |
| **Versatile** (jobs at level 10 or more) | 2, 4, 6 |
| **Challenges completed** | 1, 10, 50, 200 |
| **Collector** (vehicles bought) | 1, 5, 15 |

Rewards range from $2,000 + 50 AFK points (first tier) to $1,000,000 + 3,000 AFK points (last tiers of missions and money earned). The amount of each tier is shown in the tab.

## Leaderboards

**Leaderboards** tab of the menu: the top 10 of each board and your own rank. Updated every 5 minutes. Only players are ranked: staff accounts do not appear, neither in game nor on Discord.

- **Weekly earnings**: money earned since Monday.
- **Fortune**: money owned.
- **Total level**: sum of job levels.
- **By job**: level in each job.

## Profile and statistics

The **Profile** tab of the menu (`X` key) shows your three axes (level, XP, bonus), your global level, your points to spend and the **Global tree** button. The **Show my bonuses and stats** button displays:

- your **active bonuses** (pay, XP, discounts, carry weight, action speed, rewards);
- your **statistics**: playtime, km driven (by vehicle type), missions, total earnings;
- your **records**: biggest mission, longest session, peak money;
- the **last 7 days** (earnings and playtime per day);
- a **by job** table (missions, time on duty, earnings, $/h, best mission);
- **counters** (parcels delivered, garbage collected, patients healed, challenges completed…).
