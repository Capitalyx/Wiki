---
title: Train Conductor
description: Guide to the tram conductor job on Capitalyx (trains, stations, pay)
---

The train conductor drives the tram (metro) on its line, outbound then back. Every station served is paid.

## Where to find this job

Go to the **tram depot** ("Tram/Metro" blip).

<div class="job-gallery">

![Tram depot](/assets/img/jobs/trainconductor/TramStationPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'trainconductor', label: 'Tram/Metro' }]" />

## How to start

1. **Take the job**: pick **Train Conductor** at a Job Center.
2. **Go to the depot**: on the depot marker, press **[E]**.
3. **Pick a train**: the menu offers 4 trains, unlocked by level. Nothing to buy: the train spawns at the depot.

| Train | Required level | Cars | Pay bonus |
|---|---|---|---|
| Tram #1 | 1 | 1 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.28" format="mult" /> |
| Tram #2 | 10 | 3 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.29" format="mult" /> |
| Tram #3 | 25 | 5 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.30" format="mult" /> |
| Tram #4 | 50 | 10 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.31" format="mult" /> |

## The line

The line has 10 stations outbound and 10 on the way back.

1. Move on to the next station (point on the map).
2. Brake to a full stop: the doors open.
3. Wait for the doors to close before leaving. The station is paid.

## Pay

<JobPaySummary job="trainconductor" vehicle="level" />

Each station served pays **<JobValue job="trainconductor" path="pricing.baseFare" format="money" /> × level × train** and about <JobValue job="trainconductor" path="pricing.baseXp" /> XP.

## Pricing and rewards

The data below comes straight from the server configuration and updates automatically.

<JobPricingTable job="trainconductor" />
