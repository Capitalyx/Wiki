---
title: Mechaniker
description: Guide zum Beruf Mechaniker auf Capitalyx (Pannen, Verkauf oder Lager, Weiterverkauf und Abschleppwagen)
---

Der Mechaniker holt ein Pannenfahrzeug ab und bringt es zur Abgabezone der Werkstatt. Er verkauft es sofort oder behält es im Lager, um es zu reparieren, aufzuwerten und teurer weiterzuverkaufen.

## Wo man diesen Beruf findet

Alles passiert in der Werkstatt **Benny's**: Missionsstart, Abgabezone und Mechanikerwerkstatt.

<div class="job-gallery">

![Werkstatt Benny's](/assets/img/jobs/mechanic/BennysPhoto.png)

</div>

<InteractiveMap :markers="[{ point: 'mechanic', label: 'Benny\'s Original Motor Works' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Mechaniker** in einem Jobcenter.
2. **Einen Abschleppwagen haben**: Towtruck oder Towtruck (petite) (siehe [Fahrzeuge](#fahrzeuge)).
3. **Eine Mission starten**: am Steuer des Abschleppwagens, auf dem Marker der Werkstatt, drücke **[E]**.

## Der Abschleppeinsatz

1. **Zum Fahrzeug fahren**: irgendwo in der Stadt erscheint ein Pannenfahrzeug (Sultan, Banshee, Buffalo, Comet, Elegy oder Dominator). Folge dem GPS.
2. **Zurückbringen**: steig ein oder schlepp es mit dem Abschleppwagen bis zur **Abgabezone** der Werkstatt.
3. **Im Menü wählen**:
   - **Jetzt verkaufen**: sofortige Bezahlung.
   - **Einlagern**: keine sofortige Bezahlung, das Fahrzeug kommt in dein Lager (siehe unten).

Die Missions-XP gibt es in beiden Fällen.

## Das Mechaniker-Lager

In der **Mechanikerwerkstatt** öffnet **[E]** dein **Mechaniker-Lager** (höchstens <JobValue job="mechanic" path="reward.resale.maxStock" /> Fahrzeuge). Ohne das Fahrzeug herauszuholen, kannst du:

- **Reparieren**: die Kosten hängen vom Schaden ab, bis zu <JobValue job="mechanic" path="reward.resale.repairBaseCost" format="money" /> für ein zerstörtes Fahrzeug.
- **Anpassen** (kostenpflichtige Upgrades): Motor, Bremsen, Getriebe, Federung, Panzerung (je 4 Stufen) und Turbo. Jede Stufe bringt denselben Wiederverkaufsbonus, kostet aber mehr als die vorherige.
- **Abholen** und dann **Verkaufen**: hol das Fahrzeug heraus und fahr es zu einem **Verkaufspunkt** (Marker), dann drücke **[E]**.

Wiederverkaufspreis: **Wert des Modells × Zustand × (1 + Upgrades) × Level**

- **Zustand**: von ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMin" /> (Karosserie und Motor zerstört) bis ×<JobValue job="mechanic" path="reward.resale.conditionMultiplierMax" /> (repariert).
- **Upgrades**: +<JobValue job="mechanic" path="reward.resale.customizationBonusPerLevel" format="pct" /> % pro kostenpflichtiger Upgrade-Stufe (Turbo = 1 Stufe), höchstens +<JobValue job="mechanic" path="reward.resale.customizationBonusMax" format="pct" /> %. Kostenlose Anpassungen zählen nicht.
- Kein Abschleppwagen-Bonus beim Weiterverkauf.

## Lohn

<JobPaySummary job="mechanic" />

- **Jetzt verkaufen**: <JobValue job="mechanic" path="reward.basePay.min" format="money" /> bis <JobValue job="mechanic" path="reward.basePay.max" format="money" /> × Abschleppwagen × Level.
- **XP**: <JobValue job="mechanic" path="reward.baseXp.min" /> bis <JobValue job="mechanic" path="reward.baseXp.max" /> XP pro zurückgebrachtem Fahrzeug, ob verkauft oder eingelagert.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Mechaniker-Level.

<JobVehicles job="mechanic" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="mechanic" />
