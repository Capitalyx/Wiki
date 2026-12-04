---
title: Helicopter Pilot
description: Guide to the helicopter pilot job on Capitalyx (helicopter rides, pay and aircraft)
---

The helicopter pilot picks up a customer on a rooftop or helipad in the city and drops them at another one. Each ride is paid at drop-off.

## Where to find this job

Rides start from the **La Puerta heliport**, near the Vespucci marina ("Helicopter Pilot" blip).

<InteractiveMap :markers="[{ point: 'helicopter', label: 'Heliport (Helicopter Pilot)' }]" />

Helicopters are sold at the **airport dealership** (LSIA) and stored in the airport's aircraft garage.

## How to start

1. **Take the job**: pick **Helicopter Pilot** at a Job Center.
2. **Get a helicopter**: buy one at the airport dealership (see [Vehicles](#vehicles)), then take it out of the aircraft garage.
3. **Go to the heliport**: land on the heliport marker and press **[E]** to start route #1.

## The ride

1. **Pickup**: follow the GPS to the customer, land in the green zone and press **[E]** to let them board.
2. **Drop-off**: fly to the destination, land in the zone and press **[E]** to let them off. The ride is paid.
3. **Chain**: right after, **[E]** starts a new ride without going back to the heliport, **[X]** ends the service. Without an answer, the service ends on its own after a few seconds.

## Pay

<JobPaySummary job="helicopter" />

Each ride pays **<JobValue job="helicopter" path="pricing.fareUnit" format="money" /> × helicopter × level**, give or take <JobValue job="helicopter" path="pricing.fareVarianceRange" format="money" />, and about <JobValue job="helicopter" path="pricing.baseXp" /> XP.

## Vehicles

Sold at the airport dealership. The required level is your helicopter pilot level.

<JobVehicles job="helicopter" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="helicopter" />
