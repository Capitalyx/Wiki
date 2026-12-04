---
title: Taxifahrer
description: Guide zum Beruf Taxifahrer auf Capitalyx (Routen, Fahrten, Nachtbonus und Taxis)
---

Der Taxifahrer reiht Fahrten auf einer Route aneinander, die er nach seinem Level wählt. Jede Fahrt wird beim Absetzen des Kunden bezahlt.

## Wo man diesen Beruf findet

Begib dich zum **Taxizentrum** (Blip „Taxi“), direkt südlich des Casinos im Osten der Stadt.

<div class="job-gallery">

![Taxigebäude](/assets/img/jobs/cab/cabbuilding.webp)

</div>

<InteractiveMap :markers="[{ point: 'cab', label: 'Downtown Cab Co.' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Taxifahrer** in einem Jobcenter.
2. **Ein Taxi haben**: kauf eines im Autohaus (siehe [Fahrzeuge](#fahrzeuge)) und hol es aus deiner Garage. Es gibt weder Miete noch ein geschenktes Taxi.
3. **Eine Route wählen**: im Taxizentrum hat jede Route ihren eigenen Startmarker. Drücke am Steuer des Taxis **[E]** auf dem Marker der gewünschten Route.

## Die Routen

| Route | Benötigtes Level | Gebiet | Fahrten pro Runde |
|---|---|---|---|
| 1 | 1 | Casino-Viertel, Ost Los Santos | 1 bis 2 |
| 2 | 10 | Innenstadt, Nord Los Santos | 3 bis 4 |
| 3 | 40 | Del Perro, LSIA, Terminal | 5 bis 6 |
| 4 | 60 | Sandy Shores, Paleto Bay, Grapeseed | 7 bis 8 |

Bei jeder Fahrt: hol den Kunden ab (GPS), halte an, während er einsteigt, fahr ihn in die Ankunftszone und halte an, damit er aussteigt. Am Ende einer Runde drückst du innerhalb weniger Sekunden **[E]**, um dieselbe Route neu zu starten, ohne zum Zentrum zurückzufahren.

## Lohn

<JobPaySummary job="taxi" />

- **Jede Fahrt** zahlt den festen Betrag ihrer Route (`Fixer Bonus` in der Tabelle unten auf der Seite).
- **Letzte Fahrt der Runde**: ein Zufallsbonus kommt hinzu (`Zufallsbonus`, min. – max.).
- **XP**: jede Fahrt gibt die für ihre Route angegebene XP.
- Der Betrag steigt mit der Route: etwa +10 % Stundenverdienst pro freigeschalteter Route.

<Aside type="tip" title="Nachtbonus">

Von <JobValue job="taxi" path="pricing.nightShift.startHour" /> bis <JobValue job="taxi" path="pricing.nightShift.endHour" /> Uhr (Spielzeit) zahlen Fahrten <JobValue job="taxi" path="pricing.nightShift.bonusMultiplier" format="mult" />, ab Taxi-**Level <JobValue job="taxi" path="pricing.nightShift.minLevel" />**.

</Aside>

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Taxi-Level.

<JobVehicles job="taxi" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="taxi" />
