---
title: Fahrzeuge
description: Garage, Autohaus, Berufsfahrzeuge, Lohnbonus, Kofferraum, Kraftstoff, Reparaturen und Unterhalt
---

## Autohaus

Es gibt zwei Autohäuser (**Capitalyx Motors**): eines für Autos in Los Santos und eines für Hubschrauber am Flughafen von Los Santos. Geh zur Markierung und drücke `E`.

- **Öffentliche Fahrzeuge**: für alle nutzbar.
- **Berufliche Fahrzeuge**: einem Beruf vorbehalten. Um sie zu kaufen, musst du **diesen Beruf ausüben** und das angezeigte **Mindestlevel** haben. Jeder Beruf hat ein Einstiegsfahrzeug ab Level 1, danach werden teurere Modelle mit dem Level freigeschaltet.

Ein Berufsfahrzeug lässt sich nur mit dem passenden Beruf fahren. Manche Fahrzeuge brauchen zusätzlich einen freigeschalteten Knoten im Skillbaum des Berufs.

## Lohnbonus des Fahrzeugs

In den Berufen erhöht ein besseres Fahrzeug den Lohn: **×1,0 bis ×1,5** je nach Modell (siehe die Seite des jeweiligen [Berufs](/de/jobs/)).

- Der Bonus gilt nur für **dein** Fahrzeug, aus **deiner** Garage geholt. Dasselbe Modell, das jemand anderem gehört, zahlt ×1,0.
- Das Fahrzeug erhöht nur den **Lohn**, nie die XP.

## Garage

Die Garagen sind auf der Karte eingezeichnet. Drücke `E` in der Markierung:

- **zu Fuß**: öffnet **Meine Garage**, die Liste deiner Fahrzeuge (Suche, Filter, Favoriten); wähle eines und dann **Aus Garage holen**;
- **am Steuer**: parkt das Fahrzeug ein.

Die Hubschrauber-Garagen (Flughafen von Los Santos, Cayo Perico) sind von den Auto-Garagen getrennt.

<Aside type="note">

Ein Fahrzeug, das schon draußen ist, kann nicht erneut geholt werden, solange es noch in der Stadt existiert: Park es ein oder warte 10 Minuten. Wurde es zerstört oder ist es verschwunden, kannst du es sofort wieder holen.

</Aside>

## Kofferraum

Drücke `B` in der Nähe eines Fahrzeugs, um seinen Kofferraum zu öffnen (Taste änderbar). Zugriff hast du nur auf den Kofferraum:

- **deiner** Fahrzeuge, aus deiner Garage geholt;
- deines **Berufsfahrzeugs** während einer Mission, die es braucht (LKW des Paketboten während einer Tour, LKW des Bergmanns während eines Einsatzes, Transporter der Tankstelle, Lieferwagen der Bäckerei).

Kofferräume anderer Fahrzeuge (NPC, Fahrzeuge anderer Spieler) werden verweigert. Die Kapazität hängt vom Modell ab: standardmäßig 500 kg, bei einigen Nutzfahrzeugen weniger (zum Beispiel 100 kg bei den Lieferwagen).

## Kraftstoff

Fahrzeuge verbrauchen Kraftstoff (Anzeige am Tacho). Zum Tanken an einer **Tankstelle** (Zapfsäule auf der Karte): steig aus, park das Fahrzeug nahe der Säule, drücke `E` zum Tanken und `G` zum Abbrechen. Preis: **2 $ pro % Tankinhalt**, also 200 $ für einen vollen Tank. Du zahlst nur, was tatsächlich getankt wurde.

## Reparaturen

In einer **Werkstatt** (Symbol auf der Karte) bleibst du am Steuer und drückst `E`. Eine Reparatur kostet **1.000 $** und macht das Fahrzeug in wenigen Sekunden wieder wie neu (Karosserie, Motor, Schmutz).

## Rabatte

Kraftstoff, Unterhalt und Reparaturen werden mit der Achse **Fahren** (−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" /> % alle 10 Level) und dem Zweig Ersparnisse des globalen Baums günstiger, bis höchstens −<JobValue job="playerXp" path="config.maxDiscountPct" /> %. Der **Treueshop** bietet eine kostenlose Reparatur und einen Rabatt auf Reparaturen. Siehe [Fortschritt](/de/guides/progression/) und [Geld](/de/guides/money/).

## Täglicher Unterhalt

Einmal pro Tag wird der Unterhalt deiner Fahrzeuge abgebucht: **<JobValue job="upkeep" path="vehicles.dailyPct" /> % des Katalogpreises** jedes eigenen Fahrzeugs, außer dem günstigsten, das kostenlos ist. Beispiel: Mit einem Fahrzeug für 12.000 $ und einem für 60.000 $ zahlst du 600 $ pro Tag. Fahrzeuge zu behalten, die du nicht mehr nutzt, kostet also Geld. Details unter [Geld](/de/guides/money/).

## Umgekipptes Fahrzeug

Liegt dein Fahrzeug auf dem Dach oder auf der Seite, bleib am Steuer und steh still: Unten auf dem Bildschirm erscheint ein Hinweis. Drücke `G`, um es wieder auf die Räder zu stellen (kostenlos, einmal alle 5 Sekunden).

## NPC-Taxi

Kein Fahrzeug zur Hand? Tippe `/taxi` (zu Fuß): Ein Taxi kommt zur nächsten Straße. Steig mit `E` ein, setze einen Wegpunkt auf der Karte, und der Preis wird angezeigt: <JobValue job="taxiRide" path="fares.baseFare" format="money" /> + <JobValue job="taxiRide" path="fares.perKm" format="money" /> pro km Luftlinie, mindestens <JobValue job="taxiRide" path="fares.minFare" format="money" />, bei Abfahrt bezahlt. Während der Fahrt bringt dich `E` direkt ans Ziel. Tippe erneut `/taxi`, um den Ruf abzubrechen.

## Nützliche Befehle

| Befehl | Wirkung |
|--------|---------|
| `/engine` | Motor ein- oder ausschalten |
| `/taxi` | NPC-Taxi rufen oder abbrechen |
