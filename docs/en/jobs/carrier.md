---
title: Delivery Driver
description: Guide to the delivery driver job on Capitalyx (parcel routes, loading by hand, pay and trucks)
---

The delivery driver leaves a hub in his truck, loads his parcels himself, then hand-delivers them, one parcel per address. Every delivered parcel is paid right away.

## Where to find this job

Two hubs ("Delivery Hub" blip): the **Terminal**, in the Los Santos port area, and **Paleto Bay**.

**Terminal hub**

<div class="job-gallery">

![Terminal hub](/assets/img/jobs/carrier/TerminalPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierTerminal', label: 'Terminal' }]" />

**Paleto Bay hub**

<div class="job-gallery">

![Paleto Bay hub](/assets/img/jobs/carrier/PaletoPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierPaleto', label: 'Paleto Bay' }]" />

## How to start

1. **Take the job**: pick **Delivery Driver** at a Job Center.
2. **Get a delivery truck**: Rumpo, Speedo, Pounder or Mule (see [Vehicles](#vehicles)).
3. **Start a route**: at the wheel of the truck, on a hub's starting point, press **[E]**. A route has 2 to 6 deliveries.

The mission tracker on the right of the screen always shows the current step.

## The route

1. **Load**: get out of the truck and go to the hub's **loading dock** (GPS point). Take your parcels (**[E]**): they go into your pockets. Then put them in the **truck's trunk** (**B** key). The GPS to the first address only shows once **every** parcel is in the trunk.
2. **Drive**: follow the GPS and park the truck in the delivery zone.
3. **Take a parcel out**: get out, open the trunk (**B**), drag **one** parcel into your pockets, then go behind the truck and press **[E]** to pick it up.
4. **Deliver**: carry the parcel to the drop-off point and press **[E]**. The truck must stay parked at the address. The parcel is removed from your pockets and the delivery is paid.
5. Repeat at the next address until the last one. The route starts with the address farthest from the hub, then always chains to the nearest one: it ends close to the hub.

<Aside type="note">

No parcel on you, no pay. Leftover parcels (pockets and trunk) are removed when the route ends or is cancelled, and when you disconnect.

</Aside>

## Pay

<JobPaySummary job="carrier" />

Each delivered parcel pays:

**(<JobValue job="carrier" path="pricing.basePay" format="money" /> + <JobValue job="carrier" path="pricing.distanceMultiplier" format="money" /> per km) × truck × level**

- **km**: distance from the previous point (the hub for the first delivery), estimated by road.
- **End of route**: the last delivery adds <JobValue job="carrier" path="pricing.endOfServiceBonusMultiplier" format="money" /> per km of the whole route (this bonus pays the trip back to the hub).
- **XP**: <JobValue job="carrier" path="pricing.xpBase" /> XP per parcel, plus 10 XP per km.

## Vehicles

Sold at the dealership. The required level is your delivery driver level.

<JobVehicles job="carrier" />

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="carrier" />
