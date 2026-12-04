---
title: Police (LSPD)
description: Guide to the police job on Capitalyx (calls, arrests, pursuits, skill tree and patrol cars)
---

The LSPD officer goes on duty at a police station, answers dispatch calls, arrests suspects and brings them back to the station. Chained calls build a **streak** that raises the pay.

## Where to find this job

Three police stations ("Police stations" category on the map): **Mission Row**, **Sandy Shores** and **Paleto Bay**.

<InteractiveMap height="420px" :markers="[{ point: 'policeMissionRow', label: 'Mission Row' }, { point: 'policeSandyShores', label: 'Sandy Shores' }, { point: 'policePaletoBay', label: 'Paleto Bay' }]" />

## How to start

1. **Take the job**: pick **Police (LSPD)** at a Job Center.
2. **Get a patrol car**: the Police Cruiser (Stanier) is sold at the dealership (see [Vehicles](#vehicles)).
3. **Go on duty**: at a station's duty marker, press **[E]** (the same key takes you off duty).
4. **Wait for a call**: calls only come while you are at the wheel of a patrol car.

## Calls

Dispatch draws a call type among those unlocked by your level:

| Call | Level | What happens |
|---|---|---|
| Suspicious individual reported | 1 | One suspect on foot. Get close: they raise their hands or run away. |
| Fleeing vehicle | <JobValue job="police" path="pricing.pursuitLevel" /> | One suspect in a car. Stay on their tail to make them give up, or disable their vehicle. |
| Fight between several people | <JobValue job="police" path="pricing.multiLevel" /> | 2 to <JobValue job="police" path="pricing.multiMaxSuspects" /> suspects to arrest. |

For each call:

1. **Go to the scene** (GPS).
2. **Arrest**: get out of the car and press **[E]** next to the suspect to cuff them.
3. **Get back in your car**: cuffed suspects follow you and board in the back.
4. **Bring them to the station**: drive the patrol car into the green zone, **every suspect on board**. The call is paid.

<Aside type="note" title="Runners">

A suspect running on foot gives up if you stay close long enough ("Pressure" gauge). In a pursuit, pressure builds while you stay within <JobValue job="police" path="pricing.pursuitPressureDistance" /> m of the vehicle and drops when you lose it. A lost suspect cancels the call.

</Aside>

## Streak

Each call paid without going off duty adds 1 to the streak (<JobValue job="police" path="pricing.maxStreak" /> max), i.e. <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> more per point. The streak resets when you go off duty, quit the job or disconnect.

## Pay

<JobPaySummary job="police" vehicle="none" />

Each call pays:

**(call rate + <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> × streak) × station × level × (1 + tree bonus)**

| Call | Rate | XP |
|---|---|---|
| Suspicious individual reported | <JobValue job="police" path="pricing.arrestFare" format="money" /> | <JobValue job="police" path="pricing.arrestXp" /> |
| Fleeing vehicle | <JobValue job="police" path="pricing.pursuitFare" format="money" /> | <JobValue job="police" path="pricing.pursuitXp" /> |
| Fight between several people | <JobValue job="police" path="pricing.multiBaseFare" format="money" /> + <JobValue job="police" path="pricing.multiFarePerSuspect" format="money" /> per suspect | <JobValue job="police" path="pricing.multiBaseXp" /> + <JobValue job="police" path="pricing.multiXpPerSuspect" /> per suspect |

- **Station**: calls from Sandy Shores (<JobValue job="police" path="pricing.stationFareMultipliers.SandyShores" format="mult" />) and Paleto Bay (<JobValue job="police" path="pricing.stationFareMultipliers.PaletoBay" format="mult" />) are shorter, so they pay a bit less than Mission Row (<JobValue job="police" path="pricing.stationFareMultipliers.MissionRow" format="mult" />), for the same hourly rate.
- XP is raised by the tree's XP bonuses.

## Skill tree

One skill point per police level. The tree opens from a Job Center ("Skill tree" button). Each branch unlocks from top to bottom.

<SkillTreeTable tree="police" />

With the full tree and a streak of at least 10, the tree's pay bonuses reach +50%.

## Vehicles

Sold at the dealership. The required level is your police level. Vehicles beyond the Police Cruiser (Stanier) also need the listed skill to be driven. The car does not change pay.

<JobVehicles job="police" :bonus="false" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="police" :hide="['minPursuitMs']" />
