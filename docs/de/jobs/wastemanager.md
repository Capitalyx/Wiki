---
title: Müllmann
description: Guide zum Beruf Müllmann auf Capitalyx (Sammeltouren, Lohn und Müllwagen)
---

Der Müllmann leert die Sammelpunkte seiner Tour zu Fuß und bringt den Müllwagen dann zum Depot zurück, um bezahlt zu werden.

## Wo man diesen Beruf findet

Begib dich zum **Depot der Abfallwirtschaft** (Blip „Abfallwirtschaft“) im Süden von Los Santos.

<div class="job-gallery">

![Depot der Abfallwirtschaft](/assets/img/jobs/wastemanager/WasteManagerPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'wastemanager', label: 'Abfallwirtschaft' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Müllmann** in einem Jobcenter.
2. **Einen Müllwagen haben**: Trashmaster oder Trashmaster (compact) (siehe [Fahrzeuge](#fahrzeuge)).
3. **Die Tour starten**: am Steuer des Müllwagens, auf dem Marker des Depots, drücke **[E]**. Eine Tour hat 4 bis <JobValue job="wastemanager" path="pricing.maxPointsPerService" /> Sammelpunkte.

## Die Tour

1. Folge dem GPS zum Sammelpunkt.
2. Steig aus und drücke **[E]** auf dem grünen Punkt, um den Müll einzusammeln.
3. Fahr zum nächsten Punkt.
4. Sind alle Punkte geleert, fahr zurück zum Depot und drücke **[E]**, um den Dienst zu beenden und bezahlt zu werden.

## Lohn

<JobPaySummary job="wastemanager" />

Die Tour wird im Depot bezahlt:

**(<JobValue job="wastemanager" path="pricing.payPerPoint" format="money" /> pro geleertem Punkt × Müllwagen + <JobValue job="wastemanager" path="pricing.fullRouteBonus" format="money" /> Bonus ab <JobValue job="wastemanager" path="pricing.fullRouteBonusThreshold" /> Punkten) × Level**

- **XP**: <JobValue job="wastemanager" path="pricing.xpPerPoint" /> XP pro geleertem Punkt.
- Eine Tour ohne geleerten Punkt bringt nichts.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Müllmann-Level.

<JobVehicles job="wastemanager" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="wastemanager" />
