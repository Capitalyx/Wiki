---
title: Polizei (LSPD)
description: Guide zum Beruf Polizist auf Capitalyx (Einsätze, Festnahmen, Verfolgungen, Fähigkeitenbaum und Streifenwagen)
---

Der LSPD-Polizist tritt in einem Polizeirevier den Dienst an, nimmt Einsätze der Zentrale an, nimmt Verdächtige fest und bringt sie zur Wache. Aneinandergereihte Einsätze bilden eine **Serie**, die den Lohn erhöht.

## Wo man diesen Beruf findet

Drei Polizeireviere (Kategorie „Polizeireviere“ auf der Karte): **Mission Row**, **Sandy Shores** und **Paleto Bay**.

<InteractiveMap height="420px" :markers="[{ point: 'policeMissionRow', label: 'Mission Row' }, { point: 'policeSandyShores', label: 'Sandy Shores' }, { point: 'policePaletoBay', label: 'Paleto Bay' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Polizei (LSPD)** in einem Jobcenter.
2. **Einen Streifenwagen haben**: den Police Cruiser (Stanier) gibt es im Autohaus (siehe [Fahrzeuge](#fahrzeuge)).
3. **Dienst antreten**: drücke am Dienstmarker eines Reviers **[E]** (dieselbe Taste beendet den Dienst).
4. **Auf einen Einsatz warten**: Einsätze kommen nur, wenn du am Steuer eines Streifenwagens sitzt.

## Die Einsätze

Die Zentrale zieht einen Einsatztyp unter den durch dein Level freigeschalteten:

| Einsatz | Level | Ablauf |
|---|---|---|
| Verdächtige Person gemeldet | 1 | Ein Verdächtiger zu Fuß. Komm näher: er hebt die Hände oder flieht. |
| Flüchtendes Fahrzeug | <JobValue job="police" path="pricing.pursuitLevel" /> | Ein Verdächtiger im Auto. Bleib dicht an ihm dran, bis er aufgibt, oder setz sein Fahrzeug außer Gefecht. |
| Schlägerei zwischen mehreren Personen | <JobValue job="police" path="pricing.multiLevel" /> | 2 bis <JobValue job="police" path="pricing.multiMaxSuspects" /> Verdächtige festzunehmen. |

Bei jedem Einsatz:

1. **Zum Einsatzort fahren** (GPS).
2. **Festnehmen**: steig aus und drücke **[E]** neben dem Verdächtigen, um ihm Handschellen anzulegen.
3. **Wieder einsteigen**: gefesselte Verdächtige folgen dir und steigen hinten ein.
4. **Zur Wache bringen**: fahr mit dem Streifenwagen in die grüne Zone, **alle Verdächtigen an Bord**. Der Einsatz wird bezahlt.

<Aside type="note" title="Flüchtige">

Ein Flüchtiger zu Fuß gibt auf, wenn du lange genug in seiner Nähe bleibst (Anzeige „Druck“). Bei einer Verfolgung steigt der Druck, solange du weniger als <JobValue job="police" path="pricing.pursuitPressureDistance" /> m vom Fahrzeug entfernt bist, und sinkt, wenn du es verlierst. Ein verlorener Verdächtiger bricht den Einsatz ab.

</Aside>

## Serie

Jeder bezahlte Einsatz ohne Dienstende erhöht die Serie um 1 (höchstens <JobValue job="police" path="pricing.maxStreak" />), also <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> mehr pro Punkt. Die Serie beginnt wieder bei null, wenn du den Dienst beendest, den Beruf verlässt oder die Verbindung trennst.

## Lohn

<JobPaySummary job="police" vehicle="none" />

Jeder Einsatz bringt:

**(Einsatztarif + <JobValue job="police" path="pricing.streakFareBonusPerPoint" format="money" /> × Serie) × Revier × Level × (1 + Baumbonus)**

| Einsatz | Tarif | XP |
|---|---|---|
| Verdächtige Person gemeldet | <JobValue job="police" path="pricing.arrestFare" format="money" /> | <JobValue job="police" path="pricing.arrestXp" /> |
| Flüchtendes Fahrzeug | <JobValue job="police" path="pricing.pursuitFare" format="money" /> | <JobValue job="police" path="pricing.pursuitXp" /> |
| Schlägerei zwischen mehreren Personen | <JobValue job="police" path="pricing.multiBaseFare" format="money" /> + <JobValue job="police" path="pricing.multiFarePerSuspect" format="money" /> pro Verdächtigem | <JobValue job="police" path="pricing.multiBaseXp" /> + <JobValue job="police" path="pricing.multiXpPerSuspect" /> pro Verdächtigem |

- **Revier**: Einsätze aus Sandy Shores (<JobValue job="police" path="pricing.stationFareMultipliers.SandyShores" format="mult" />) und Paleto Bay (<JobValue job="police" path="pricing.stationFareMultipliers.PaletoBay" format="mult" />) sind kürzer und zahlen daher etwas weniger als Mission Row (<JobValue job="police" path="pricing.stationFareMultipliers.MissionRow" format="mult" />), bei gleichem Stundenverdienst.
- Die XP steigt mit den XP-Boni des Baums.

## Fähigkeitenbaum

Ein Fähigkeitspunkt pro Polizei-Level. Der Baum öffnet sich in einem Jobcenter (Schaltfläche „Skillbaum“). Jeder Zweig wird von oben nach unten freigeschaltet.

<SkillTreeTable tree="police" />

Mit vollem Baum und einer Serie von mindestens 10 erreichen die Lohnboni des Baums +50 %.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Polizei-Level. Fahrzeuge über dem Police Cruiser (Stanier) brauchen zum Fahren zusätzlich die angegebene Fähigkeit. Der Wagen ändert den Lohn nicht.

<JobVehicles job="police" :bonus="false" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="police" :hide="['minPursuitMs']" />
