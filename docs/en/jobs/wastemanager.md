---
title: Waste Manager
description: Guide to the waste manager job on Capitalyx (collection rounds, pay and garbage trucks)
---

The waste manager empties the collection points of his round on foot, then brings the garbage truck back to the depot to get paid.

## Where to find this job

Go to the **waste management depot** ("Waste Management" blip), in south Los Santos.

<div class="job-gallery">

![Waste management depot](/assets/img/jobs/wastemanager/WasteManagerPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'wastemanager', label: 'Waste Management' }]" />

## How to start

1. **Take the job**: pick **Waste Manager** at a Job Center.
2. **Get a garbage truck**: Trashmaster or Trashmaster (compact) (see [Vehicles](#vehicles)).
3. **Start the round**: at the wheel of the truck, on the depot marker, press **[E]**. A round has 4 to <JobValue job="wastemanager" path="pricing.maxPointsPerService" /> collection points.

## The round

1. Follow the GPS to the collection point.
2. Get out of the truck and press **[E]** on the green point to collect the waste.
3. Move on to the next point.
4. Once every point is emptied, go back to the depot and press **[E]** to end the service and get paid.

## Pay

<JobPaySummary job="wastemanager" />

The round is paid at the depot:

**(<JobValue job="wastemanager" path="pricing.payPerPoint" format="money" /> per collected point × truck + a <JobValue job="wastemanager" path="pricing.fullRouteBonus" format="money" /> bonus with at least <JobValue job="wastemanager" path="pricing.fullRouteBonusThreshold" /> points) × level**

- **XP**: <JobValue job="wastemanager" path="pricing.xpPerPoint" /> XP per collected point.
- A round with no collected point pays nothing.

## Vehicles

Sold at the dealership. The required level is your waste manager level.

<JobVehicles job="wastemanager" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="wastemanager" />
