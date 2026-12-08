---
title: Lieferfahrer
description: Guide zum Beruf Lieferfahrer auf Capitalyx (Pakettouren, Beladen von Hand, Lohn und Lkw)
---

Der Lieferfahrer startet mit seinem Lkw an einem Zentrum, belädt ihn selbst mit seinen Paketen und liefert sie dann von Hand aus, ein Paket pro Adresse. Jedes gelieferte Paket wird sofort bezahlt.

## Wo man diesen Beruf findet

Zwei Zentren (Blip „Lieferzentrum“): das **Terminal** im Hafengebiet von Los Santos und **Paleto Bay**.

**Zentrum Terminal**

<div class="job-gallery">

![Zentrum Terminal](/assets/img/jobs/carrier/TerminalPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierTerminal', label: 'Terminal' }]" />

**Zentrum Paleto Bay**

<div class="job-gallery">

![Zentrum Paleto Bay](/assets/img/jobs/carrier/PaletoPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'carrierPaleto', label: 'Paleto Bay' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Lieferfahrer** in einem Jobcenter.
2. **Einen Lieferwagen haben**: Rumpo, Speedo, Pounder oder Mule (siehe [Fahrzeuge](#fahrzeuge)).
3. **Eine Tour starten**: am Steuer des Lkw, auf dem Startpunkt eines Zentrums, drücke **[E]**. Eine Tour hat 2 bis 6 Lieferungen.

Die Missionsanzeige rechts auf dem Bildschirm zeigt jederzeit den aktuellen Schritt.

## Die Tour

1. **Beladen**: steig aus und geh zur **Laderampe** des Zentrums (GPS-Punkt). Nimm deine Pakete (**[E]**): sie landen in deinen Taschen. Leg sie dann in den **Kofferraum des Lkw** (Taste **B**). Das GPS zur ersten Adresse erscheint erst, wenn **alle** Pakete im Kofferraum sind.
2. **Fahren**: folge dem GPS und parke den Lkw in der Lieferzone.
3. **Ein Paket herausnehmen**: steig aus, öffne den Kofferraum (**B**), zieh **ein** Paket in deine Taschen, geh dann hinter den Lkw und drücke **[E]**, um es in die Hand zu nehmen.
4. **Liefern**: trag das Paket zum Ablagepunkt und drücke **[E]**. Der Lkw muss an der Adresse geparkt bleiben. Das Paket wird aus deinen Taschen entfernt und die Lieferung bezahlt.
5. Wiederhole das an der nächsten Adresse bis zur letzten. Die Tour beginnt mit der vom Zentrum am weitesten entfernten Adresse und geht dann jeweils zur nächstgelegenen: sie endet nahe am Zentrum.

<Aside type="note">

Ohne Paket bei dir gibt es keine Bezahlung. Übrige Pakete (Taschen und Kofferraum) werden am Ende oder beim Abbruch der Tour sowie beim Verbindungsabbruch entfernt.

</Aside>

## Lohn

<JobPaySummary job="carrier" />

Jedes gelieferte Paket bringt:

**(<JobValue job="carrier" path="pricing.basePay" format="money" /> + <JobValue job="carrier" path="pricing.distanceMultiplier" format="money" /> pro km) × Lkw × Level**

- **km**: Entfernung vom vorherigen Punkt (bei der ersten Lieferung vom Zentrum), geschätzt über die Straße.
- **Tourende**: die letzte Lieferung bringt zusätzlich <JobValue job="carrier" path="pricing.endOfServiceBonusMultiplier" format="money" /> pro km der gesamten Tour (dieser Bonus bezahlt die Rückfahrt zum Zentrum).
- **XP**: <JobValue job="carrier" path="pricing.xpBase" /> XP pro Paket, plus 10 XP pro km.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Lieferfahrer-Level.

<JobVehicles job="carrier" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="carrier" />
