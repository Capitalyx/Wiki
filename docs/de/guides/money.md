---
title: Geld
description: Geld verdienen (Berufe, Immobilien, Tankstelle, Bäckerei, Transportunternehmen), was Geld kostet, Ruhezone und Casino
---

## Geld verdienen

### Berufe

[Berufe](/de/jobs/) sind die wichtigste Einnahmequelle. Jeder Beruf zahlt etwa **35.000 $ pro Stunde auf Level 1** mit dem Einstiegsfahrzeug. Danach multiplizieren sich mehrere Boni:

- **Berufslevel**: +3 % pro Level, ×3,97 auf Level 100 (siehe [Fortschritt](/de/guides/progression/)).
- **Eigenes Fahrzeug**: ×1,0 bis ×1,5 je nach Modell, nur wenn es dein Fahrzeug ist und aus deiner Garage geholt wurde (siehe [Fahrzeuge](/de/guides/vehicles/)).
- **Spieler-Achse** und **globaler Baum**: bis zu +10 % (Achse) und +8 % (Baum).
- **Boni aus dem Treueshop** und **Ruhebonus** (siehe unten).

### Prämien und Events

<CardGrid>

<Card title="Tutorial" icon="open-book">

Die Schritte des Tutorials (`/tuto`) bringen insgesamt etwa 10.000 $.

</Card>

<Card title="Herausforderungen und Erfolge" icon="approve-check">

Geld und AFK-Punkte für jede abgeschlossene Herausforderung und jede Erfolgsstufe. Details unter [Fortschritt](/de/guides/progression/).

</Card>

<Card title="Rush" icon="rocket">

Mehrmals am Tag zahlt ein ausgeloster Beruf <JobValue job="dynamicEvents" path="jobRush.durationMinMinutes" /> bis <JobValue job="dynamicEvents" path="jobRush.durationMaxMinutes" /> Minuten lang **+<JobValue job="dynamicEvents" path="jobRush.bonusPct" /> %**. Das Banner erscheint oben auf dem Bildschirm.

</Card>

<Card title="Gemeinschaftsziel" icon="star">

Der ganze Server muss in begrenzter Zeit ein Ziel erreichen (XP oder verdientes Geld). Wird es erreicht, erhält jeder Teilnehmer **<JobValue job="dynamicEvents" path="communityGoal.reward.money" format="money" /> + <JobValue job="dynamicEvents" path="communityGoal.reward.points" /> AFK-Punkte**.

</Card>

</CardGrid>

Auf der Karte erscheinen außerdem Events: **Verlorene Fracht** (<JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMin" format="money" /> bis <JobValue job="dynamicEvents" path="rewards.supply_drop.moneyMax" format="money" />, wer zuerst kommt, mahlt zuerst) und **Geldtransporter** (<JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMin" format="money" /> bis <JobValue job="dynamicEvents" path="rewards.armored_truck_heist.moneyMax" format="money" />).

### Immobilien

Tab **Immobilien** im Menü (Taste `X`). Du kaufst Objekte, die **auch offline** Miete einbringen. Die Miete sammelt sich bis zu einer Obergrenze in der Kasse des Objekts; zum Kaufen, Verbessern oder Kassieren musst du **vor Ort** sein (die GPS-Schaltfläche des Tabs führt dich hin).

| Objekt | Gegend | Preis | Grundmiete | Benötigtes Gesamtlevel |
|--------|--------|-------|------------|------------------------|
| Studio | Vespucci | <JobValue job="realEstate" path="config.properties.studio_vespucci.price" format="money" /> | <JobValue job="realEstate" path="config.properties.studio_vespucci.rentPerHour" format="money" />/h | keins |
| Haus | Mirror Park | <JobValue job="realEstate" path="config.properties.house_mirrorpark.price" format="money" /> | <JobValue job="realEstate" path="config.properties.house_mirrorpark.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.house_mirrorpark.requiredLevel" /> |
| Garagenboxen | La Mesa | <JobValue job="realEstate" path="config.properties.garage_lamesa.price" format="money" /> | <JobValue job="realEstate" path="config.properties.garage_lamesa.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.garage_lamesa.requiredLevel" /> |
| Laden | Sandy Shores | <JobValue job="realEstate" path="config.properties.shop_sandy.price" format="money" /> | <JobValue job="realEstate" path="config.properties.shop_sandy.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.shop_sandy.requiredLevel" /> |
| Villa | Vinewood Hills | <JobValue job="realEstate" path="config.properties.villa_vinewood.price" format="money" /> | <JobValue job="realEstate" path="config.properties.villa_vinewood.rentPerHour" format="money" />/h | <JobValue job="realEstate" path="config.properties.villa_vinewood.requiredLevel" /> |

Zwei Verbesserungen pro Objekt:

- **Miete**: +20 % der Grundmiete pro Stufe (3 Stufen, bis <JobValue job="realEstate" path="config.rentMultipliers.3" format="mult" />). Kosten: <JobValue job="realEstate" path="config.rentUpgradeCostPct.0" /> %, <JobValue job="realEstate" path="config.rentUpgradeCostPct.1" /> % und dann <JobValue job="realEstate" path="config.rentUpgradeCostPct.2" /> % des Objektpreises.
- **Tresor**: Die Kasse fasst <JobValue job="realEstate" path="config.safeCapHours.0" /> h Miete, dann <JobValue job="realEstate" path="config.safeCapHours.1" /> h, dann <JobValue job="realEstate" path="config.safeCapHours.2" /> h. Kosten: <JobValue job="realEstate" path="config.safeUpgradeCostPct.0" /> % und dann <JobValue job="realEstate" path="config.safeUpgradeCostPct.1" /> % des Objektpreises.

<Aside type="caution">

Ist die Kasse voll, sammelt sich keine Miete mehr an. Kassiere, bevor die Obergrenze erreicht ist.

</Aside>

### Tankstelle

Du kannst eine Tankstelle kaufen (**<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**) und sie selbst betreiben: den Tankwagen am Kraftstoffdepot füllen (<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> pro Liter), ihn in den Tank der Tankstelle entleeren, den Betrieb öffnen und Kunden mit der Zapfpistole betanken. Du legst den Verkaufspreis fest (<JobValue job="gasStation" path="economy.minPrice" format="money" /> bis <JobValue job="gasStation" path="economy.maxPrice" format="money" /> pro Liter, Referenz <JobValue job="gasStation" path="economy.referencePrice" format="money" />): Billiger kommen die Kunden öfter, teurer bringt jede Tankfüllung mehr. Die Tankstelle hat auch einen Laden: Du kaufst die Waren zum Großhandelspreis im Lager, bringst sie im Transporter zurück, lagerst sie im Lagerraum, füllst die Regale auf, scannst dann an der Kasse den Einkauf der Kunden und gibst Wechselgeld (genaues Wechselgeld und schneller Service = Trinkgeld).

Die Verkäufe gehen in die Kasse der Tankstelle, die vor Ort kassiert wird. Es gibt keine passiven Verkäufe: Du musst im Dienst sein. Jeder Verkauf bringt Unternehmens-XP und erhöht das **Level der Tankstelle** (+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" /> % auf die Verkäufe pro Level, bis Level 100). Verbesserungen (Tankkapazität, Zapfsäulen, Andrang, Geduld, Regale, Lagerraum) werden im Menü der Tankstelle gekauft.

### Bäckerei

<Aside type="caution" title="In der Testphase">

Die Bäckerei wird getestet und ihr Standort (Little Seoul) ist nicht endgültig.

</Aside>

Du kannst eine Bäckerei kaufen (**<JobValue job="bakery" path="economy.purchasePrice" format="money" />**) und selbst betreiben: Zutaten zum Großhandelspreis beim Großhändler kaufen, im Lieferwagen zurückbringen, ins Lager legen, backen und jede Backladung im richtigen Moment herausnehmen (eine perfekte Backladung gibt ein Stück mehr, eine verbrannte ist verloren). Öffne den Betrieb: Kunden kaufen, was in der Theke liegt, und du kassierst sie an der Kasse ab (genaues Wechselgeld und schneller Service = Trinkgeld). Frisches Brot verliert nach <JobValue job="bakery" path="economy.freshMinutes" /> Min. die Hälfte seines Werts und wird danach weggeworfen. Bestellungen von Betrieben, mit dem Lieferwagen geliefert, zahlen ×<JobValue job="bakery" path="economy.orderPriceFactor" /> den Thekenpreis.

Die Verkäufe gehen in die Kasse der Bäckerei, die vor Ort kassiert wird. Das **Level der Bäckerei** (+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" /> % auf die Verkäufe pro Level) schaltet neue Rezepte frei. Details auf der Seite [Bäckerei](/de/jobs/bakery/).

### Transportunternehmen

Ab **[LKW-Fahrer](/de/jobs/trucker/)-Level <JobValue job="truckerCompany" path="config.requiredLevel" />** kannst du ein Transportunternehmen gründen (<JobValue job="truckerCompany" path="config.companyPrice" format="money" />), eine Garage pro Hub kaufen (je <JobValue job="truckerCompany" path="config.slotsPerGarage" /> Fahrerplätze) und NPC-Fahrer einstellen. Sie füllen die Kasse des Unternehmens **auch offline**, bis zu <JobValue job="truckerCompany" path="config.officeCapHours.0" /> h Einnahmen (<JobValue job="truckerCompany" path="config.officeCapHours.1" /> h, dann <JobValue job="truckerCompany" path="config.officeCapHours.2" /> h mit der Büro-Verbesserung). Die Fahrer steigen mit ihren Arbeitsstunden im Level. Kassiert wird im Büro eines Hubs, an dem das Unternehmen eine Garage besitzt. Details auf der Seite [LKW-Fahrer](/de/jobs/trucker/); Rezepte und Preise der Industriekette unter [LKW-Fahrer: Rezepte](/de/guides/trucker-recipes/).

## Ausgaben

| Ausgabe | Kosten | Mögliche Rabatte |
|---------|--------|------------------|
| **Fahrzeugunterhalt** | <JobValue job="upkeep" path="vehicles.dailyPct" /> % des Katalogpreises jedes eigenen Fahrzeugs, **einmal pro Tag**. Dein günstigstes Fahrzeug ist kostenlos. | Fahren, globaler Baum |
| **Kraftstoff** (Tankstelle) | 2 $ pro % Tankinhalt, also 200 $ für einen vollen Tank | Fahren, globaler Baum |
| **Reparatur** (Werkstatt) | 1.000 $ | Fahren, globaler Baum, Treueshop |
| **NPC-Taxi** (`/taxi`) | <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> pro km (Luftlinie), mindestens <JobValue job="taxiRide" path="fares.minFare" format="money" />, bei Abfahrt bezahlt | globaler Baum |
| **Baum zurücksetzen** | <JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> pro Punkt (Beruf), <JobValue job="skilltrees" path="player.resetCostPerPoint" format="money" /> pro Punkt (globaler Baum) | — |
| **Fahrzeuge, Immobilien, Verbesserungen** | angezeigter Preis | — |

Der Unterhalt wird bei deiner ersten Verbindung des Tages abgebucht, oder um Mitternacht, wenn du online bist. Er wird nur einmal berechnet, auch nach mehreren Tagen Abwesenheit. Fehlt dir Geld, wird nur abgebucht, was du hast: nie Schulden.

## Ruhezone und Treueshop

Die **Ruhezone** ist das ganze Apartment oben in den Eclipse Towers. Der Blip „Ruhezone“ markiert den Teleporter auf der Straße: Drücke `E`, um hochzufahren, und `E` am Ankunftspunkt im Apartment, um wieder hinunterzukommen.

- Deine Sitzung startet von selbst, sobald du **zu Fuß** irgendwo im Apartment bist, und endet, wenn du wieder hinuntergehst.
- Im Apartment ist jeder im **Passivmodus**: keine Kollisionen, keine Kämpfe, kein Schaden.
- Das Missionsfeld des HUD (wenn kein Beruf es belegt) zeigt deine Treuepunkte, die heute gezählte Zeit und wann dein Ruhebonus bereit ist.

Die Zeit im Apartment bringt **Treuepunkte** (auch AFK-Punkte genannt):

- **<JobValue job="afk" path="config.pointsPerMinute" /> Punkte pro Minute** in der ersten Stunde des Tages, danach <JobValue job="afk" path="config.diminishing.1" format="pct" /> %, <JobValue job="afk" path="config.diminishing.2" format="pct" /> % und <JobValue job="afk" path="config.diminishing.3" format="pct" /> % dieses Tempos in den folgenden Stunden.
- Höchstens **<JobValue job="afk" path="config.dailyCap" format="hours" /> Stunden** pro Tag, also maximal 1.440 Punkte.
- **Ruhebonus**: Nach mindestens <JobValue job="afk" path="config.reposMinTime" format="minutes" /> Minuten im Apartment bekommst du beim Hinuntergehen **+<JobValue job="afk" path="config.reposXpMult" format="percentOf1" /> % XP und +<JobValue job="afk" path="config.reposSalaryMult" format="percentOf1" /> % Lohn für <JobValue job="afk" path="config.reposBonusDuration" format="minutes" /> Minuten**.

Herausforderungen, Erfolge und das Gemeinschaftsziel bringen ebenfalls Punkte. Ausgegeben werden sie im **Treueshop**, mit der Taste `E` **überall im Apartment**:

| Artikel | Preis | Wirkung |
|---------|-------|---------|
| Job XP Boost | <JobValue job="afk" path="shop.0.cost" /> Pkt. | +<JobValue job="afk" path="shop.0.multiplier" format="percentOf1" /> % XP in allen Berufen für <JobValue job="afk" path="shop.0.duration" format="hours" /> h |
| Gehaltsmultiplikator | <JobValue job="afk" path="shop.1.cost" /> Pkt. | +<JobValue job="afk" path="shop.1.multiplier" format="percentOf1" /> % Geld in allen Berufen für <JobValue job="afk" path="shop.1.duration" format="minutes" /> min |
| Kostenlose Reparatur | <JobValue job="afk" path="shop.2.cost" /> Pkt. | deine nächste Reparatur in der Werkstatt ist kostenlos |
| Kaufrabatt | <JobValue job="afk" path="shop.3.cost" /> Pkt. | −<JobValue job="afk" path="shop.3.multiplier" format="reduction" /> % auf Reparaturen für <JobValue job="afk" path="shop.3.duration" format="hours" /> h |

## Casino

<Aside type="caution" title="Im Test">

Das Casino ist im Test: Die Spielplätze im Inneren sind noch nicht an ihrer endgültigen Stelle.

</Aside>

Das **Casino** (Blip „Casino“) ist ein Zeitvertreib, kein Beruf: Im Schnitt verlierst du bei seinen Spielen Geld. Gespielt wird nur mit Spielgeld.

- **Chips**: an der **Kasse** gekauft (1 $ = 1 Chip), bis zu <JobValue job="casino" path="config.dailyChipPurchase" /> Chips pro Tag. Du tauschst sie jederzeit ohne Gebühr zurück (1 Chip = 1 $). Chips können keinem anderen Spieler gegeben werden.
- **Gewinnlimit**: Sobald du an einem Tag <JobValue job="casino" path="config.dailyNetWinCap" format="money" /> Nettogewinn erreichst, werden Einsätze bis zum nächsten Tag abgelehnt.
- **Ein Platz, ein Spiel**: Mit `E` öffnet jeder Platz nur sein eigenes Spiel. Die Kasse an der Kasse, der Spielautomat, an dem du sitzt, der Roulette- oder Blackjack-Tisch, an dem du spielst, das Rad vor dem Rad.
- **Ton**: Chips, Walzen, Kugel, Karten, Rad und Gewinne haben Soundeffekte. Der Lautsprecher-Knopf im Spielbildschirm schaltet sie stumm.

| Spiel | Einsätze | Regeln |
|-------|----------|--------|
| Spielautomaten | <JobValue job="casino" path="config.slots.minBet" /> bis <JobValue job="casino" path="config.slots.maxBet" /> Chips | 3 Walzen, nur die beste Kombination zahlt; Jackpot: drei Diamanten, ×<JobValue job="casino" path="config.slots.paytable.0.multiplier" /> des Einsatzes |
| Roulette | <JobValue job="casino" path="config.roulette.minBet" /> bis <JobValue job="casino" path="config.roulette.maxBet" /> Chips pro Wette, höchstens <JobValue job="casino" path="config.roulette.maxBets" /> Wetten pro Runde | europäisches Roulette, eine Null |
| Blackjack | <JobValue job="casino" path="config.blackjack.minBet" /> bis <JobValue job="casino" path="config.blackjack.maxBet" /> Chips pro Hand | gegen den Croupier, 6 Decks; der Croupier bleibt bei 17 stehen; Blackjack zahlt 3:2; Verdoppeln auf die ersten 2 Karten; kein Splitten, keine Versicherung |
| Glücksrad des Tages | kostenlos, einmal pro Tag | 2.500 bis 25.000 Chips, ein Berufs-XP-Boost von +<JobValue job="casino" path="config.wheel.xpBoostMult" format="percentOf1" /> % für 30 Min. oder nichts |
