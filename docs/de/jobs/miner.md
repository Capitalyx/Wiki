---
title: Bergarbeiter
description: Guide zum Beruf Bergarbeiter auf Capitalyx (Abbau im Steinbruch, Gießerei, Barrenverkauf und Kipper)
---

Der Bergarbeiter baut im Steinbruch mit der Spitzhacke Erz ab, bringt es mit dem Kipper zur Gießerei, schmilzt es zu Barren und verkauft die Barren an der Theke. Der Barrenverkauf ist der einzige Lohn dieses Berufs.

## Wo man diesen Beruf findet

- **Steinbruch Davis Quartz**: die Erzadern.
- **Gießerei Los Santos**: Anlieferungsrampe, Ofen, automatische Schmelze und Verkaufstheke.

Beide Orte erscheinen auf der Karte, sobald du den Beruf hast.

<InteractiveMap height="420px" :markers="[{ point: 'minerQuarry', label: 'Steinbruch Davis Quartz' }, { point: 'minerFoundry', label: 'Gießerei Los Santos' }]" />

## So fängst du an

1. **Beruf annehmen**: wähle **Bergarbeiter** in einem Jobcenter.
2. **Einen Steinbruch-Lkw haben**: Tipper (benne), Tipper (benne lourde) oder Rubble (siehe [Fahrzeuge](#fahrzeuge)).
3. **Eine Abbau-Tour starten**: im Steinbruch, am Steuer des Lkw, drücke **[E]** („Bergbauschicht starten“).

Die Missionsanzeige rechts auf dem Bildschirm zeigt den aktuellen Schritt.

## Die Abbau-Tour

1. **Abbauen**: geh zu Fuß zur Ader (GPS-Punkt) und drücke **[E]**. Eine Tour hat <JobValue job="miner" path="pricing.veinsPerRun" /> Adern mit je <JobValue job="miner" path="pricing.hitsPerVein" /> Schlägen, und jeder Schlag gibt <JobValue job="miner" path="pricing.orePerHit" /> Erz.
2. **Verstauen**: das Erz landet in deinen Taschen. Wenn sie voll sind, leg es in den **Kofferraum des Lkw** (Taste **B**).
3. **Abliefern**: sind alle Adern erschöpft, fahr den Lkw zur **Rampe der Gießerei** (GPS-Punkt) und drücke **[E]**.

Das Erz hängt von deinem Bergarbeiter-Level ab:

| Erz | Level | Barrenpreis |
|---|---|---|
| Eisenerz | <JobValue job="miner" path="pricing.oreUnlockLevels.iron" /> | <JobValue job="miner" path="pricing.ingotPrices.iron" format="money" /> |
| Kupfererz | <JobValue job="miner" path="pricing.oreUnlockLevels.copper" /> | <JobValue job="miner" path="pricing.ingotPrices.copper" format="money" /> |
| Golderz | <JobValue job="miner" path="pricing.oreUnlockLevels.gold" /> | <JobValue job="miner" path="pricing.ingotPrices.gold" format="money" /> |

Eisen bleibt am häufigsten. Kupfer und Gold kommen seltener, sobald sie freigeschaltet sind.

<Aside type="note">

Eine Tour muss in der Gießerei abgeliefert werden, bevor du eine neue startest. Sie bleibt erhalten, wenn du den Beruf verlässt oder die Verbindung trennst. Erz und Barren bleiben dir ebenfalls, können aber keinem anderen Spieler gegeben werden.

</Aside>

## Die Gießerei

Nimm das Erz aus dem Kofferraum (**B**) und wähle:

| | Ofen (**[E]**) | Automatische Schmelze (**[E]**) |
|---|---|---|
| Funktionsweise | Von Hand, in Chargen von <JobValue job="miner" path="pricing.smeltBatchMax" /> Erz eines Metalls | Legt das ganze Erz aus deinen Taschen ein, du kannst gehen |
| Dauer | <JobValue job="miner" path="pricing.manualSmeltMsPerOre" format="sec" /> s pro Erz (weniger mit Stärke) | <JobValue job="miner" path="pricing.autoSmeltMsPerOre" format="sec" /> s pro Erz |
| Ausbeute | 1 Erz = 1 Barren | <JobValue job="miner" path="pricing.autoYieldPct" /> % |
| Stärke-XP | Ja | Nein |

Die automatische Schmelze hält bis zu <JobValue job="miner" path="pricing.autoMaxQueued" /> Barren bereit. Fertige Barren holst du vor Ort ab, im Rahmen des Gewichtslimits deiner Taschen.

**Verkaufen**: an der **Theke** (**[E]**) werden alle Barren in deinen Taschen auf einmal verkauft.

## Lohn

<JobPaySummary job="miner" />

Jeder verkaufte Barren bringt **Barrenpreis × Level × Lkw** und <JobValue job="miner" path="pricing.xpPerIngot" /> XP.

- **Lkw**: der der zuletzt abgelieferten Tour, wenn er dir gehört.
- Automatische Schmelze: etwas weniger Verdienst (geringere Ausbeute), dafür bist du während des Schmelzens frei.

## Fahrzeuge

Erhältlich im Autohaus. Das benötigte Level ist dein Bergarbeiter-Level.

<JobVehicles job="miner" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="miner" />
