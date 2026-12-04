---
title: Busfahrer
description: Guide zum Beruf Busfahrer auf Capitalyx (Linien, Haltestellen, Lohn und Busse)
---

Der Busfahrer fährt eine Linie Halt für Halt ab und kehrt zum Busbahnhof zurück. Die Linie wird an der Endhaltestelle bezahlt, nach ihrer Länge und der Anzahl der Haltestellen.

## Wo man diesen Beruf findet

Begib dich zum **Busbahnhof** (Blip „Busbahnhof“).

<InteractiveMap :markers="[{ point: 'busdriver', label: 'Busbahnhof' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Busfahrer** in einem Jobcenter.
2. **Einen Bus holen**: einen Bus des Berufs (siehe [Fahrzeuge](#fahrzeuge)), im Autohaus gekauft und aus deiner Garage geholt.
3. **Eine Linie wählen**: am Busbahnhof hat jede Linie ihren eigenen Startbereich („Startpunkt Linie 1“ bis „4“). Drücke am Steuer des Busses **[E]** im Bereich der gewünschten Linie.

Die Missionsanzeige rechts auf dem Bildschirm zeigt die nächste Haltestelle.

## Die Linie

1. Folge dem GPS zur nächsten Haltestelle.
2. Bring den Bus in der Haltestellenzone vollständig zum Stehen.
3. Bleib an der Haltestelle, während Fahrgäste aus- und einsteigen.
4. Die letzte Haltestelle ist wieder der Busbahnhof: dort wird die Linie bezahlt.

Wenn du unterwegs den Beruf verlässt oder die Verbindung trennst, ist die Linie verloren und es wird nichts bezahlt.

## Lohn

<JobPaySummary job="bus" />

Eine abgeschlossene Linie bringt:

**(<JobValue job="bus" path="pricing.baseFare" format="money" /> + <JobValue job="bus" path="pricing.farePerKm" format="money" /> pro km Linie + <JobValue job="bus" path="pricing.farePerStop" format="money" /> pro Haltestelle) × Level × Bus**

- **XP**: <JobValue job="bus" path="pricing.baseXp" /> XP + <JobValue job="bus" path="pricing.xpPerKm" /> XP pro km + <JobValue job="bus" path="pricing.xpPerStop" /> XP pro Haltestelle.
- Längere Linien zahlen mehr, bei ähnlichem Stundenlohn.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Busfahrer-Level.

<JobVehicles job="bus" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="bus" />
