---
title: Bäckerei
description: Leitfaden zur Bäckerei auf Capitalyx (Kauf, Zutaten, Backen, Theke, Kunden an der Kasse, Lieferaufträge, Level, Rezepte und Verbesserungen)
---

Die Bäckerei ist ein Geschäft, das du kaufst und selbst betreibst: du kaufst die Zutaten, backst, füllst die Theke, bedienst die Kunden an der Kasse und lieferst Bestellungen an Betriebe. Ohne dich wird nichts verkauft: Kunden kommen nur während des Betriebs und in deiner Anwesenheit.

Es ist kein Beruf aus dem Jobcenter: die Bäckerei wird unabhängig von deinem Beruf gekauft und gespielt. Jeder Spieler hat **seine eigene** Bäckerei, am selben Ort.

<Aside type="caution" title="In der Testphase">

Die Bäckerei wird getestet: ihre Einstellungen können sich noch ändern. Ihr Standort in Little Seoul ist nicht endgültig.

</Aside>

## Wo du sie findest

- **Bäckerei**: in Little Seoul, im Westen von Los Santos.
- **Bäckerei-Großhändler**: das Lager in La Mesa, wo du die Zutaten kaufst.

<InteractiveMap height="420px" :markers="[{ point: 'bakery', label: 'Bäckerei' }, { point: 'bakerySupplier', label: 'Bäckerei-Großhändler' }]" />

## Die Bäckerei kaufen

Im Laden öffnet **[E]** („Bäckerei verwalten“) das Menü: Reiter **Backstube**, **Theke**, **Bestellungen**, **Verbesserungen** und **Unternehmen**. Die Bäckerei kostet **<JobValue job="bakery" path="economy.purchasePrice" format="money" />**. Kauf, Verbesserungen und Leeren der Kasse erfolgen vor Ort.

Die Missionsanzeige rechts auf dem Bildschirm zeigt, was als Nächstes zu tun ist (Backladung herausnehmen, Kunde an der Kasse, Bestellung liefern, leeres Lager…).

## Die Zutaten

Die Zutaten sind echte Gegenstände, die von Hand im Inventar bewegt werden. Großhändler und Lager sind erst nach dem Kauf der Bäckerei zugänglich.

<Steps>

1. **Lieferwagen holen** über das Menü (Reiter Unternehmen).
2. **Beim Großhändler kaufen**: öffne den Großhändler (**[E]**) und ziehe die Zutaten in deine Taschen. Sie werden zum Großhandelspreis bezahlt.
3. **Laden**: lege sie in den Kofferraum des Lieferwagens.
4. **Ins Lager bringen**: an der Bäckerei nimmst du sie aus dem Kofferraum und legst sie ins **Lager der Bäckerei**. Es nimmt nur Zutaten an, bis zu seiner Kapazität (Anzahl Zutaten).

</Steps>

Backladungen nehmen die Zutaten **aus dem Lager**, nicht aus deinen Taschen. Der Lieferwagen gehört dir, solange er existiert: sein Kofferraum wird geleert, wenn er verschwindet.

<BakeryTables table="ingredients" />

## Das Backen

Im Menü, Reiter **Backstube**: wähle ein freies Ofenfach, dann ein Rezept, und **Backen**. Du brauchst die Zutaten im Lager und genug Platz in der Theke für die ganze Backladung.

Geh dann zum Ofen und nimm die Backladung im richtigen Moment mit **[E]** („Backladung herausnehmen“) heraus. Eine Anzeige („Bäckerei-Ofen“) verfolgt das Backen:

| Zeitpunkt des Herausnehmens | Backgrad | Ergebnis |
|-----------------------------|----------|----------|
| Vor <JobValue job="bakery" path="economy.underStartPct" format="pct" /> % der Backzeit | Nicht gebacken | Kann nicht herausgenommen werden |
| Bis zum Ende der Backzeit | Zu hell | Halbe Backladung |
| In den <JobValue job="bakery" path="economy.perfectWindow" /> s danach | **Perfekt** | Volle Backladung **+ 1 Stück** und <JobValue job="bakery" path="economy.xpPerfectBatch" /> zusätzliche Firmen-XP |
| In den folgenden <JobValue job="bakery" path="economy.burnSeconds" /> s | Zu dunkel | Halbe Backladung |
| Danach | Verbrannt | Alles verloren |

Eine verbrannte Backladung muss trotzdem herausgenommen werden, um das Fach freizugeben. Eine vergessene Backladung bleibt im Ofen und verbrennt. Jede herausgenommene Backladung gibt **Kraft**-XP.

## Die Theke und die Frische

Herausgenommene Backladungen kommen direkt in die Theke. Brot bleibt nicht lange frisch:

- **Frisch** für <JobValue job="bakery" path="economy.freshMinutes" /> Min. nach dem Ofen: voller Preis.
- **Vom Vortag** bis <JobValue job="bakery" path="economy.staleMinutes" /> Min.: <JobValue job="bakery" path="economy.stalePriceFactor" format="pct" /> % des Preises. Ist noch Frisches da, lehnt jeder zweite Kunde es ab und nimmt stattdessen Frisches.
- Danach wird die Ware **weggeworfen**.

Die ältesten Stücke gehen immer zuerst weg. Back, was du verkaufen kannst.

## Kunden an der Kasse

1. **Betrieb öffnen** über das Menü. Der Betrieb schließt, wenn du dich vom Laden entfernst.
2. Es kommt immer ein Kunde nach dem anderen, etwa alle <JobValue job="bakery" path="economy.baseCustomerInterval" /> s, und nimmt einen Warenkorb aus dem, was **in der Theke** liegt. Leere Theke: keine Kunden.
3. **Kassieren**: hinter der Theke öffnet **[E]** („Kasse“) die Kasse der Bäckerei. Scanne jeden Artikel und gib dann das Wechselgeld heraus.

Ein Kunde an der Kasse wartet höchstens <JobValue job="bakery" path="economy.customerTimeout" /> s und geht dann, ohne zu zahlen (die Stücke bleiben in der Theke).

<Aside type="caution" title="Wechselgeld">

Genaues Wechselgeld: Trinkgeld je nach Geduld des Kunden (<JobValue job="bakery" path="economy.tipTiers.0.rate" format="pct" /> %, wenn er noch mindestens <JobValue job="bakery" path="economy.tipTiers.0.minPatience" format="pct" /> % Geduld hat, <JobValue job="bakery" path="economy.tipTiers.1.rate" format="pct" /> % ab <JobValue job="bakery" path="economy.tipTiers.1.minPatience" format="pct" /> %). Zu wenig: kein Trinkgeld. Zu viel: die Differenz ist verloren.

</Aside>

## Lieferaufträge

Betriebe (Cafés, Hotels, Restaurants, Büros…) geben Bestellungen auf, sichtbar im Reiter **Bestellungen**. Das Brett wird alle <JobValue job="bakery" path="economy.orderRefreshMinutes" /> Min. erneuert. Eine Bestellung verlangt 2 oder 3 deiner freigeschalteten Produkte, insgesamt <JobValue job="bakery" path="economy.orderMinUnits" /> bis <JobValue job="bakery" path="economy.orderMaxUnits" /> Stück (höchstens drei Viertel der Kapazität deiner Theke), und zahlt **×<JobValue job="bakery" path="economy.orderPriceFactor" />** den Thekenpreis.

<Steps>

1. **Annehmen**: du hast <JobValue job="bakery" path="economy.orderDeadlineMinutes" /> Min. für die Lieferung. Immer nur eine Bestellung.
2. **Vorbereiten** an der Bäckerei (Reiter Bestellungen): die Stücke werden aus der Theke genommen und du bekommst eine **Bestellkiste**. Stücke vom Vortag werden zum halben Preis bezahlt.
3. **Laden**: lege die Kiste in den Kofferraum des Lieferwagens und folge dem GPS zum Kunden.
4. **Liefern**: nimm die Kiste aus dem Kofferraum, trage sie zu Fuß zum Punkt und drücke **[E]** („Kiste abliefern“). Der Lieferwagen muss in der Nähe stehen.

</Steps>

Die Bezahlung geht in die Kasse der Bäckerei. Frist überschritten, Bestellung abgebrochen oder Verbindung getrennt: die Kiste verschwindet, nichts wird erstattet. Die Bestellkiste kann keinem anderen Spieler gegeben werden.

## Die Kasse

Alle Verkäufe (Theke und Bestellungen) gehen in die Kasse der Bäckerei. Leere sie wann du willst über das Menü (**Kassieren**), an der Bäckerei.

## Level der Bäckerei

Jeder Verkauf gibt Firmen-XP (<JobValue job="bakery" path="economy.xpPerSaleDollar" /> XP pro verkauftem $), dazu einen Bonus für jede perfekte Backladung, auf derselben Kurve wie die Berufe (höchstens Level 100). Jedes Level bringt **+<JobValue job="bakery" path="economy.levelBonusPerLevel" format="pct" /> %** auf die Verkäufe und schaltet neue Rezepte frei. Globale Boni (Spieler-Achse des Profils, globaler Baum, Treueshop) gelten ebenfalls für Verkäufe, zum Zeitpunkt des Verkaufs.

Das Level der Bäckerei zählt weder zum Gesamtlevel noch zu den Ranglisten der Berufe.

## Rezepte

Preis eines frischen Stücks in der Theke. Die Backladung ist die Anzahl Stücke eines gelungenen Backvorgangs (eins mehr, wenn er perfekt ist).

<BakeryTables table="recipes" />

## Verbesserungen

Werden im Menü gekauft (Reiter Verbesserungen), Stufe für Stufe. Ofenfächer erlauben mehrere Backladungen gleichzeitig; die Theke legt auch die maximale Größe eines Warenkorbs fest; die Bestellungs-Verbesserung bringt mehr Angebote aufs Brett und erhöht ihre Bezahlung.

<BakeryTables table="upgrades" />
