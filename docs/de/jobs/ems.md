---
title: Rettungsdienst (EMS)
description: Guide zum Beruf Rettungsdienst auf Capitalyx (Einsätze, Behandlung, Serie, Fähigkeitenbaum und Rettungswagen)
---

Der Rettungsdienst tritt in einem Krankenhaus den Dienst an, erhält Einsätze, versorgt Patienten vor Ort und bringt sie ins Krankenhaus. Aneinandergereihte Einsätze bilden eine **Serie**, die den Lohn erhöht.

## Wo man diesen Beruf findet

Fünf Krankenhäuser (Kategorie „Krankenhäuser“ auf der Karte): Mount Zonah, Pillbox Hill, Central Los Santos, Sandy Shores und Paleto Bay.

<InteractiveMap height="420px" :markers="[{ point: 'emsSandyShores', label: 'Sandy Shores' }, { point: 'emsPaletoBay', label: 'Paleto Bay' }, { point: 'emsCentral', label: 'Central Los Santos' }, { point: 'emsPillboxHill', label: 'Pillbox Hill' }, { point: 'emsMountZonah', label: 'Mount Zonah' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Rettungsdienst** in einem Jobcenter.
2. **Einen Rettungswagen haben**: die Ambulance gibt es im Autohaus (siehe [Fahrzeuge](#fahrzeuge)).
3. **Dienst antreten**: drücke am Dienstmarker eines Krankenhauses **[E]** (dieselbe Taste beendet den Dienst).
4. **Auf einen Einsatz warten**: Einsätze kommen nur, wenn du am Steuer eines Rettungswagens sitzt.

## Der Einsatz

1. **Zum Patienten fahren**: folge dem GPS, steig aus und drücke **[E]** neben dem Patienten.
2. **Behandeln**: bleib während der Behandlung bei ihm (<JobValue job="ems" path="pricing.healMs" format="sec" /> s, weniger mit Stärke und dem Baum).
3. **Wieder einsteigen**: der Patient steht auf und steigt hinten ein.
4. **Patienten zurückbringen**: folge dem GPS und fahr mit dem Rettungswagen in die grüne Zone des Krankenhauses. Der Einsatz wird bezahlt.

Der nächste Patient kommt nach <JobValue job="ems" path="pricing.dispatchDelayMinMs" format="sec" /> bis <JobValue job="ems" path="pricing.dispatchDelayMaxMs" format="sec" /> s.

## Serie

Jeder bezahlte Einsatz ohne Dienstende erhöht die Serie um 1 (höchstens <JobValue job="ems" path="pricing.maxStreak" />). Jeder Punkt bringt <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> mehr Lohn und <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP.

<Aside type="caution">

Die Serie beginnt wieder bei null, wenn du den Dienst beendest (auch um das Krankenhaus zu wechseln), den Beruf verlässt oder die Verbindung trennst.

</Aside>

## Lohn

<JobPaySummary job="ems" vehicle="none" />

Jeder Einsatz bringt:

**(<JobValue job="ems" path="pricing.baseFare" format="money" /> + <JobValue job="ems" path="pricing.streakFareBonusPerPoint" format="money" /> × Serie) × Level × (1 + Baumbonus)**

- **XP**: <JobValue job="ems" path="pricing.baseXp" /> XP + <JobValue job="ems" path="pricing.streakXpPerPoint" /> XP pro Serienpunkt, erhöht durch die XP-Boni des Baums.

## Fähigkeitenbaum

Ein Fähigkeitspunkt pro Rettungsdienst-Level. Der Baum öffnet sich in einem Jobcenter (Schaltfläche „Skillbaum“). Jeder Zweig wird von oben nach unten freigeschaltet.

<SkillTreeTable tree="ems" />

Mit vollem Baum und einer Serie von mindestens 10 erreichen die Lohnboni des Baums +50 %.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Rettungsdienst-Level. Fahrzeuge über der Ambulance brauchen zum Fahren zusätzlich die angegebene Fähigkeit. Der Rettungswagen ändert den Lohn nicht.

<JobVehicles job="ems" :bonus="false" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="ems" />
