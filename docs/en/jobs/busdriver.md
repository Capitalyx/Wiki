---
title: Bus Driver
description: Guide to the bus driver job on Capitalyx (lines, stops, pay and buses)
---

The bus driver serves a line stop by stop and comes back to the bus station. The line is paid at the terminus, based on its length and number of stops.

## Where to find this job

Go to the **bus station** ("Bus Station" blip).

<InteractiveMap :markers="[{ point: 'busdriver', label: 'Bus Station' }]" />

## How to start

1. **Take the job**: pick **Bus Driver** at a Job Center.
2. **Take out a bus**: a job bus (see [Vehicles](#vehicles)), bought at the dealership and taken out of your garage.
3. **Pick a line**: at the bus station, each line has its own starting bay ("Route 1 Starting Point" to "4"). At the wheel of the bus, press **[E]** on the bay of the line you want.

The mission tracker on the right of the screen shows the next stop.

## The line

1. Follow the GPS to the next stop.
2. Bring the bus to a full stop inside the stop zone.
3. Stay at the stop while passengers get off and on.
4. The last stop is back at the bus station: the line is paid there.

If you quit the job or disconnect on the way, the line is lost and nothing is paid.

## Pay

<JobPaySummary job="bus" />

A finished line pays:

**(<JobValue job="bus" path="pricing.baseFare" format="money" /> + <JobValue job="bus" path="pricing.farePerKm" format="money" /> per km of line + <JobValue job="bus" path="pricing.farePerStop" format="money" /> per stop) × level × bus**

- **XP**: <JobValue job="bus" path="pricing.baseXp" /> XP + <JobValue job="bus" path="pricing.xpPerKm" /> XP per km + <JobValue job="bus" path="pricing.xpPerStop" /> XP per stop.
- Longer lines pay more, for a similar hourly rate.

## Vehicles

Sold at the dealership. The required level is your bus driver level.

<JobVehicles job="bus" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="bus" />
