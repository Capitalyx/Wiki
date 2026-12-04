---
title: Hubschrauberpilot
description: Guide zum Beruf Hubschrauberpilot auf Capitalyx (Kundenflüge, Lohn und Maschinen)
---

Der Hubschrauberpilot nimmt einen Kunden auf einem Dach oder Hubschrauberlandeplatz der Stadt auf und setzt ihn an einem anderen ab. Jeder Flug wird beim Absetzen bezahlt.

## Wo man diesen Beruf findet

Die Flüge starten am **Heliport La Puerta**, nahe dem Yachthafen von Vespucci (Blip „Hubschrauberpilot“).

<InteractiveMap :markers="[{ point: 'helicopter', label: 'Heliport (Hubschrauberpilot)' }]" />

Hubschrauber gibt es im **Autohaus am Flughafen** (LSIA), abgestellt werden sie in der Flugzeuggarage des Flughafens.

## So fängst du an

1. **Beruf annehmen**: wähle **Hubschrauberpilot** in einem Jobcenter.
2. **Einen Hubschrauber haben**: kauf einen im Autohaus am Flughafen (siehe [Fahrzeuge](#fahrzeuge)) und hol ihn aus der Flugzeuggarage.
3. **Zum Heliport fliegen**: lande auf dem Marker des Heliports und drücke **[E]**, um Route Nr. 1 zu starten.

## Der Flug

1. **Abholung**: folge dem GPS zum Kunden, lande in der grünen Zone und drücke **[E]**, damit er einsteigt.
2. **Absetzen**: flieg zum Ziel, lande in der Zone und drücke **[E]**, damit er aussteigt. Der Flug wird bezahlt.
3. **Weitermachen**: direkt danach startet **[E]** einen neuen Flug, ohne zum Heliport zurückzufliegen, **[X]** beendet den Dienst. Ohne Antwort endet der Dienst nach einigen Sekunden von selbst.

## Lohn

<JobPaySummary job="helicopter" />

Jeder Flug bringt **<JobValue job="helicopter" path="pricing.fareUnit" format="money" /> × Hubschrauber × Level**, auf ± <JobValue job="helicopter" path="pricing.fareVarianceRange" format="money" /> genau, und etwa <JobValue job="helicopter" path="pricing.baseXp" /> XP.

## Fahrzeuge

Erhältlich im Autohaus am Flughafen. Das benötigte Level ist dein Hubschrauberpilot-Level.

<JobVehicles job="helicopter" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="helicopter" />
