---
title: EMS / Paramedic
description: Guide to the paramedic job on Capitalyx (calls, treatment, streak, skill tree and ambulances)
---

The paramedic goes on duty at a hospital, receives calls, treats patients on site and brings them back to the hospital. Chained missions build a **streak** that raises the pay.

## Where to find this job

Five hospitals ("Hospitals" category on the map): Mount Zonah, Pillbox Hill, Central Los Santos, Sandy Shores and Paleto Bay.

<InteractiveMap height="420px" :markers="[{ point: 'emsSandyShores', label: 'Sandy Shores' }, { point: 'emsPaletoBay', label: 'Paleto Bay' }, { point: 'emsCentral', label: 'Central Los Santos' }, { point: 'emsPillboxHill', label: 'Pillbox Hill' }, { point: 'emsMountZonah', label: 'Mount Zonah' }]" />

## How to start

1. **Take the job**: pick **EMS** at a Job Center.
2. **Get an ambulance**: the Ambulance is sold at the dealership (see [Vehicles](#vehicles)).
3. **Go on duty**: at a hospital's duty marker, press **[E]** (the same key takes you off duty).
4. **Wait for a call**: calls only come while you are at the wheel of an ambulance.

## The mission

1. **Reach the patient**: follow the GPS, get out of the ambulance and press **[E]** next to the patient.
2. **Treat**: stay with them during the treatment (<JobValue job="ems" path="pricing.healMs" format="sec" /> s, less with Strength and the tree).
3. **Get back** in the ambulance: the patient gets up and boards in the back.
4. **Bring the patient back**: follow the GPS and drive the ambulance into the hospital's green zone. The mission is paid.

The next patient arrives after <JobValue job="ems" path="pricing.dispatchDelayMinMs" format="sec" /> to <JobValue job="ems" path="pricing.dispatchDelayMaxMs" format="sec" /> s.

## Streak

Each mission paid without going off duty adds 1 to the streak (<JobValue job="ems" path="pricing.maxStreak" /> max). Each point adds <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> to the pay and <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP.

<Aside type="caution">

The streak resets when you go off duty (including to switch hospitals), quit the job or disconnect.

</Aside>

## Pay

<JobPaySummary job="ems" vehicle="none" />

Each mission pays:

**(<JobValue job="ems" path="pricing.baseFare" format="money" /> + <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> × streak) × level × (1 + tree bonus)**

- **XP**: <JobValue job="ems" path="pricing.baseXp" /> XP + <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP per streak point, raised by the tree's XP bonuses.

## Skill tree

One skill point per EMS level. The tree opens from a Job Center ("Skill tree" button). Each branch unlocks from top to bottom.

<SkillTreeTable tree="ems" />

With the full tree and a streak of at least 10, the tree's pay bonuses reach +50%.

## Vehicles

Sold at the dealership. The required level is your EMS level. Vehicles beyond the Ambulance also need the listed skill to be driven. The ambulance does not change pay.

<JobVehicles job="ems" :bonus="false" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="ems" />
