---
title: Zugführer
description: Guide zum Beruf Straßenbahnfahrer auf Capitalyx (Züge, Stationen, Lohn)
---

Der Zugführer fährt die Straßenbahn (U-Bahn) auf ihrer Linie, hin und zurück. Jede bediente Station wird bezahlt.

## Wo man diesen Beruf findet

Begib dich zum **Straßenbahndepot** (Blip „Straßenbahn/U-Bahn“).

<div class="job-gallery">

![Straßenbahndepot](/assets/img/jobs/trainconductor/TramStationPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'trainconductor', label: 'Straßenbahn/U-Bahn' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Zugführer** in einem Jobcenter.
2. **Zum Depot gehen**: drücke auf dem Marker des Depots **[E]**.
3. **Einen Zug wählen**: das Menü bietet 4 Züge, nach Level freigeschaltet. Nichts zu kaufen: der Zug erscheint im Depot.

| Zug | Benötigtes Level | Wagen | Lohnbonus |
|---|---|---|---|
| Straßenbahn Nr. 1 | 1 | 1 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.28" format="mult" /> |
| Straßenbahn Nr. 2 | 10 | 3 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.29" format="mult" /> |
| Straßenbahn Nr. 3 | 25 | 5 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.30" format="mult" /> |
| Straßenbahn Nr. 4 | 50 | 10 | <JobValue job="trainconductor" path="pricing.vehicleMultipliers.31" format="mult" /> |

## Die Linie

Die Linie hat 10 Stationen auf der Hinfahrt und 10 auf der Rückfahrt.

1. Fahr zur nächsten Station (Punkt auf der Karte).
2. Bremse bis zum vollständigen Halt: die Türen öffnen sich.
3. Warte, bis die Türen schließen, bevor du weiterfährst. Die Station wird bezahlt.

## Lohn

<JobPaySummary job="trainconductor" vehicle="level" />

Jede bediente Station bringt **<JobValue job="trainconductor" path="pricing.baseFare" format="money" /> × Level × Zug** und etwa <JobValue job="trainconductor" path="pricing.baseXp" /> XP.

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="trainconductor" />
