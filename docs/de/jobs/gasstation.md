---
title: Tankstelle
description: Guide zur Tankstelle auf Capitalyx (Kauf, Kraftstoff, Kunden an den Zapfsäulen, Shop, Kasse, Level und Verbesserungen)
---

Die Tankstelle ist ein Unternehmen, das du kaufst und selbst betreibst: du belieferst sie mit Kraftstoff, bedienst die Kunden an der Zapfsäule, führst den Shop und leerst die Kasse. Ohne dich wird nichts verkauft: Verkäufe gibt es nur während des Betriebs und in deiner Anwesenheit.

Es ist kein Beruf aus dem Jobcenter: die Tankstelle wird unabhängig von deinem Beruf gekauft und gespielt. Jeder Spieler hat **seine eigene** Tankstelle, am selben Ort.

## Wo du sie findest

- **Tankstelle**: die LTD-Tankstelle an der Grove Street, im Süden von Los Santos.
- **Kraftstoffdepot**: hier wird der Tanklaster befüllt, im Norden.
- **Warenlager**: der Lieferant des Shops, in La Mesa.

<InteractiveMap height="420px" :markers="[{ point: 'gasStation', label: 'Tankstelle' }, { point: 'gasStationDepot', label: 'Kraftstoffdepot' }, { point: 'gasStationWarehouse', label: 'Warenlager' }]" />

## Die Tankstelle kaufen

An der Tankstelle öffnet **[E]** („Tankstelle verwalten“) das Menü: Übersicht, Kraftstoff, Shop und Verbesserungen. Die Tankstelle kostet **<JobValue job="gasStation" path="economy.purchasePrice" format="money" />**. Alle Aktionen im Menü (Preis, Verbesserungen, Kassieren) erfolgen vor Ort.

Die Missionsanzeige rechts auf dem Bildschirm zeigt, was als Nächstes zu tun ist (wartender Kunde, leerer Tank, leeres Regal…).

## Kraftstoff

1. **Den Tanklaster holen** über das Menü (Reiter Kraftstoff).
2. **Im Depot befüllen**: nimm die Zapfpistole der Depotsäule (**[E]**) und klicke dann mit der rechten Maustaste neben dem Laster. Der Kraftstoff wird zum Großhandelspreis bezahlt, **<JobValue job="gasStation" path="economy.wholesalePrice" format="money" /> pro Liter**.
3. **Liefern**: parke den Tanklaster auf dem Lieferpunkt der Tankstelle und drücke **[E]**. Der Kraftstoff kommt in den Tank der Tankstelle.

Der Tanklaster fasst anfangs <JobValue job="gasStation" path="economy.tankerCapacity" /> L, mit der Verbesserung der Tankkapazität bis zu <JobValue job="gasStation" path="economy.tankerCapacityMax" /> L.

## Kunden an den Zapfsäulen

1. **Den Preis festlegen** im Menü: von <JobValue job="gasStation" path="economy.minPrice" format="money" /> bis <JobValue job="gasStation" path="economy.maxPrice" format="money" /> pro Liter, in Schritten von <JobValue job="gasStation" path="economy.priceStep" format="money" />. Zum Referenzpreis (<JobValue job="gasStation" path="economy.referencePrice" format="money" />) kommt etwa alle <JobValue job="gasStation" path="economy.baseCustomerInterval" /> s ein Kunde. Je teurer, desto seltener die Kunden: beim doppelten Preis kommen etwa viermal weniger.
2. **Den Betrieb öffnen** über das Menü. Der Betrieb schließt, wenn du dich von der Tankstelle entfernst.
3. **Bedienen**: ein Kunde parkt an einer freien Zapfsäule. Nimm die Zapfpistole einer Säule (**[E]**), geh zu seinem Auto und drücke **[E]**, um zu tanken (<JobValue job="gasStation" path="economy.minLiters" /> bis <JobValue job="gasStation" path="economy.maxLiters" /> L pro Kunde). Eine Anzeige über dem Auto zeigt den Füllstand.
4. Der Kunde zahlt **Liter × Preis** in die Kasse der Tankstelle und fährt weg.

Ein geparkter Kunde wartet höchstens <JobValue job="gasStation" path="economy.customerTimeout" /> s und fährt dann ohne zu zahlen weg. Schnell bedient, gibt er **Trinkgeld**: <JobValue job="gasStation" path="economy.tipTiers.0.rate" format="pct" /> %, wenn ihm noch mindestens <JobValue job="gasStation" path="economy.tipTiers.0.minPatience" format="pct" /> % Geduld bleiben, <JobValue job="gasStation" path="economy.tipTiers.1.rate" format="pct" /> % bei mindestens <JobValue job="gasStation" path="economy.tipTiers.1.minPatience" format="pct" /> %. Ohne Kraftstoff im Tank kommt kein Kunde.

## Der Shop

Die Waren des Shops sind echte Gegenstände, die von Hand im Inventar bewegt werden.

1. **Den Lieferwagen holen** über das Menü (Reiter Shop).
2. **Im Warenlager einkaufen**: öffne den Lieferanten (**[E]**) und zieh die Produkte in deine Taschen. Sie werden zum Großhandelspreis bezahlt.
3. **Beladen**: leg sie in den Kofferraum des Lieferwagens.
4. **Ins Lager räumen**: an der Tankstelle leerst du den Kofferraum in das **Lager** des Shops (Hinterzimmer).
5. **Das Regal auffüllen**: bring Produkte aus dem Lager ins **Regal**. Kunden nehmen nur, was im Regal steht.
6. **Kassieren**: während des Betriebs betritt jeweils ein Kunde den Shop (etwa alle <JobValue job="gasStation" path="economy.shopCustomerInterval" /> s). An der Kasse (**[E]** „Kasse des Shops“) scannst du jedes Produkt und gibst dann das Wechselgeld heraus.

<Aside type="caution" title="Wechselgeld">

Genaues Wechselgeld: Trinkgeld je nach Geduld des Kunden. Zu wenig: kein Trinkgeld. Zu viel: die Differenz ist verloren. Ein Kunde wartet <JobValue job="gasStation" path="economy.shopCustomerTimeout" /> s an der Kasse.

</Aside>

<GasStationTables table="products" />

## Die Kasse

Alle Verkäufe (Zapfsäulen und Shop) landen in der Kasse der Tankstelle. Kassiere sie, wann du willst, über das Menü an der Tankstelle.

## Level der Tankstelle

Jeder Verkauf gibt Firmen-XP (<JobValue job="gasStation" path="economy.xpPerSaleDollar" /> XP pro verkauftem $), auf derselben Kurve wie die Berufe (höchstens Level 100). Jedes Level bringt **+<JobValue job="gasStation" path="economy.levelBonusPerLevel" format="pct" /> %** auf die Verkäufe. Globale Boni (Spieler-Achse des Profils, globaler Baum, Treueshop) gelten ebenfalls für Verkäufe, zum Zeitpunkt des Verkaufs.

Das Level der Tankstelle zählt weder zum Gesamtlevel noch zu den Berufsranglisten.

## Verbesserungen

Werden im Menü gekauft, Stufe für Stufe. Kundenandrang und Geduld gelten für Kunden an den Zapfsäulen und im Shop.

<GasStationTables table="upgrades" />

## Tarife und Belohnungen

Die folgenden Daten stammen direkt aus der Serverkonfiguration und werden automatisch aktualisiert.

<JobPricingTable job="gasStation" :hide="['minDeliverySeconds']" />
