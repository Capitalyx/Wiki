---
title: Fortschritt
description: Berufslevel, globale XP (Spieler, Fahren, Stärke), Skillbäume, Herausforderungen, Erfolge und Ranglisten
---

Auf Capitalyx zählt alles, was du tust: Jede Mission bringt deinen Beruf, deine globale XP, deine Herausforderungen und deine Erfolge voran. Diese Seite erklärt, wie jeder Fortschritt funktioniert und was er dir bringt.

## Berufslevel

Jeder Beruf hat sein eigenes Level, von **1 bis 100**. Alle Berufe nutzen dieselbe XP-Kurve. Level und XP bleiben erhalten, wenn du den Beruf im **Jobcenter** wechselst.

| Level | Benötigte Gesamt-XP |
|-------|---------------------|
| 2 | 20 |
| 10 | 837 |
| 25 | 4.440 |
| 50 | 14.940 |
| 75 | 30.110 |
| 100 | 49.386 |

Für Level 100 brauchst du in einem Beruf etwa 30 Stunden Spielzeit.

**Lohnbonus durch Level**: Jedes Level über dem ersten bringt **+3 %** Lohn in diesem Beruf, also **×3,97** auf Level 100. Das Level schaltet außerdem die Fahrzeuge des Berufs im Autohaus frei und, je nach Beruf, neue Missionsarten (siehe die Seite des jeweiligen [Berufs](/de/jobs/)).

Das **Gesamtlevel** ist die Summe aller deiner Berufslevel. Es zählt für Ranglisten, Erfolge und den Kauf von Immobilien (siehe [Geld](/de/guides/money/)).

<Aside type="tip">

Das Menü `/skills` zeigt Level und XP aller deiner Berufe, dein Gesamtlevel und deinen globalen Fortschritt.

</Aside>

## Globale XP: Spieler, Fahren, Stärke

Neben den Berufen steigst du auf drei gemeinsamen Achsen auf, jede von **1 bis 100** auf derselben Kurve wie die Berufe. Sie zählen nicht zum Gesamtlevel.

<CardGrid>

<Card title="Spieler" icon="star">

**<JobValue job="playerXp" path="config.jobXpShare" format="pct" /> %** der in Berufen verdienten XP, plus **<JobValue job="playerXp" path="config.rewardXp" /> XP** pro abgeschlossener Herausforderung oder freigeschaltetem Erfolg.

Alle 10 Level: **+<JobValue job="playerXp" path="config.playerPayPctPer10" /> %** Lohn in allen Berufen (+10 % auf Level 100).

</Card>

<Card title="Fahren" icon="rocket">

**<JobValue job="playerXp" path="config.drivingXpPerKm" /> XP pro km** am Steuer eines Autos, Motorrads oder Quads.

Alle 10 Level: **−<JobValue job="playerXp" path="config.drivingDiscountPctPer10" /> %** auf Kraftstoff, Unterhalt und Reparaturen (−30 % auf Level 100).

</Card>

<Card title="Stärke" icon="puzzle">

Von Hand erledigte Aktionen (siehe Tabelle unten).

Alle 10 Level: **+<JobValue job="playerXp" path="config.strengthCarryKgPer10" /> kg** in den Taschen und manuelle Aktionen **<JobValue job="playerXp" path="config.strengthSpeedPctPer10" /> %** schneller (+20 kg und −30 % auf Level 100).

</Card>

</CardGrid>

| Manuelle Aktion | Stärke-XP |
|-----------------|-----------|
| Sammelpunkt leeren (Müllabfuhr) | <JobValue job="playerXp" path="config.strengthXp.wasteCollect" /> |
| Paket an der Rampe laden (Paketbote, bei Zustellung gezählt) | <JobValue job="playerXp" path="config.strengthXp.parcelLoaded" /> |
| Paket von Hand zustellen (Paketbote) | <JobValue job="playerXp" path="config.strengthXp.parcelDelivered" /> |
| Kunden mit der Zapfpistole betanken (Tankstelle) | <JobValue job="playerXp" path="config.strengthXp.pumpRefuel" /> |
| Tankwagen an der Tankstelle entladen | <JobValue job="playerXp" path="config.strengthXp.tankerUnload" /> |
| Patienten behandeln und aufhelfen (EMS) | <JobValue job="playerXp" path="config.strengthXp.emsHeal" /> |
| Verdächtigen fesseln (Polizei) | <JobValue job="playerXp" path="config.strengthXp.policeArrest" /> |
| Spitzhackenschlag auf eine Ader (Bergmann) | <JobValue job="playerXp" path="config.strengthXp.minerHit" /> |
| Ein Erz von Hand im Ofen schmelzen (Bergmann) | <JobValue job="playerXp" path="config.strengthXp.minerSmelt" /> pro Erz |
| Eine Backladung aus dem Ofen nehmen (Bäckerei) | <JobValue job="playerXp" path="config.strengthXp.bakeryBatch" /> |

Dein **globales Level** ist die Summe der drei Achsen (3 bis 300). Jedes auf einer beliebigen Achse gewonnene Level bringt **1 Punkt** im globalen Baum.

## Skillbäume

### Berufsbäume

Einige Berufe haben einen Skillbaum (zum Beispiel [EMS](/de/jobs/ems/), Polizei und [LKW-Fahrer](/de/jobs/trucker/)). Du bekommst **1 Punkt pro Berufslevel**. Jeder Knoten braucht ein Mindestlevel und Punkte; ein Zweig wird von oben nach unten freigeschaltet. Die Effekte hängen vom Beruf ab: Lohn, XP, Wartezeiten, freigeschaltete Fahrzeuge…

Der Baum wird im **Jobcenter** über die Schaltfläche **Skillbaum** geöffnet. Ein Zurücksetzen gibt alle investierten Punkte zurück und kostet **<JobValue job="skilltrees" path="police.resetCostPerPoint" format="money" /> pro zurückerstattetem Punkt**.

### Globaler Baum

Der globale Baum wird im Tab **Profil** des Menüs (Taste `X`) über **Globaler Baum** geöffnet. Seine Boni gelten für alle Berufe.

<SkillTreeTable tree="player" />

<Aside>

Rabatte (Fahren-Stufen + Baum) sind auf **<JobValue job="playerXp" path="config.maxDiscountPct" /> %** begrenzt, die Beschleunigung manueller Aktionen auf **<JobValue job="playerXp" path="config.maxSpeedPct" /> %**. Die Leiste **Aktive Boni** im Baum und im Profil zeigt die tatsächlich angewendeten Werte, Obergrenzen eingerechnet.

</Aside>

## Herausforderungen

Tab **Herausforderungen** im Menü (Taste `X`). Sie werden beim Spielen automatisch abgeschlossen: Die Belohnung wird ausgezahlt, sobald das Ziel erreicht ist.

- **Tagesherausforderungen**: <JobValue job="challenges" path="config.dailyCount" /> Herausforderungen, jeden Tag um Mitternacht (Serverzeit) erneuert.
- **Wochenherausforderungen**: <JobValue job="challenges" path="config.weeklyCount" /> Herausforderungen, montags um Mitternacht erneuert.

Die Herausforderungen sind in einem Zeitraum für alle Spieler gleich.

| Herausforderung | Tag: Ziel | Tag: Belohnung | Woche: Ziel | Woche: Belohnung |
|-----------------|-----------|----------------|-------------|------------------|
| Bezahlte Missionen (alle Berufe) | <JobValue job="challenges" path="config.templates.daily.missions.target" /> | <JobValue job="challenges" path="config.templates.daily.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.missions.points" /> AFK-Pkt. | <JobValue job="challenges" path="config.templates.weekly.missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.missions.points" /> AFK-Pkt. |
| Missionen in einem ausgelosten Beruf | <JobValue job="challenges" path="config.templates.daily.job_missions.target" /> | <JobValue job="challenges" path="config.templates.daily.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.job_missions.points" /> AFK-Pkt. | <JobValue job="challenges" path="config.templates.weekly.job_missions.target" /> | <JobValue job="challenges" path="config.templates.weekly.job_missions.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.job_missions.points" /> AFK-Pkt. |
| Beim Farmen verdientes Geld | <JobValue job="challenges" path="config.templates.daily.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.daily.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.earnings.points" /> AFK-Pkt. | <JobValue job="challenges" path="config.templates.weekly.earnings.target" format="money" /> | <JobValue job="challenges" path="config.templates.weekly.earnings.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.earnings.points" /> AFK-Pkt. |
| Gewonnene Berufslevel | <JobValue job="challenges" path="config.templates.daily.levels.target" /> | <JobValue job="challenges" path="config.templates.daily.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.daily.levels.points" /> AFK-Pkt. | <JobValue job="challenges" path="config.templates.weekly.levels.target" /> | <JobValue job="challenges" path="config.templates.weekly.levels.money" format="money" /> + <JobValue job="challenges" path="config.templates.weekly.levels.points" /> AFK-Pkt. |

<Aside type="note">

Eine Mission zählt nicht in jedem Beruf gleich: Jede Auszahlung wird nach der Dauer der Mission gewichtet. Eine komplette Buslinie zählt als mehrere Missionen, eine Straßenbahnstation oder ein Paket als Bruchteil.

</Aside>

## Erfolge

Tab **Erfolge** im Menü. Das sind dauerhafte Stufen; jede freigeschaltete Stufe zahlt Geld und AFK-Punkte.

| Familie | Stufen |
|---------|--------|
| **Abgeschlossene Missionen** (bezahlte Missionen) | 1, 10, 100, 500, 1.000, 5.000 |
| **Verdientes Geld** beim Farmen | 100.000 $, 1 Mio. $, 10 Mio. $, 100 Mio. $ |
| **Experte** (bestes Level in einem Beruf) | 10, 25, 50, 100 |
| **Gesamtlevel** | 25, 100, 250 |
| **Vielseitig** (Berufe auf Level 10 oder höher) | 2, 4, 6 |
| **Abgeschlossene Herausforderungen** | 1, 10, 50, 200 |
| **Sammler** (gekaufte Fahrzeuge) | 1, 5, 15 |

Die Belohnungen reichen von 2.000 $ + 50 AFK-Punkten (erste Stufe) bis 1.000.000 $ + 3.000 AFK-Punkten (letzte Stufen bei Missionen und verdientem Geld). Der Betrag jeder Stufe steht im Tab.

## Ranglisten

Tab **Ranglisten** im Menü: die Top 10 jeder Rangliste und deine eigene Position. Alle 5 Minuten aktualisiert. Nur Spieler werden gewertet: Staff-Konten erscheinen nicht, weder im Spiel noch auf Discord.

- **Wochenverdienst**: seit Montag verdientes Geld.
- **Vermögen**: Geld im Besitz.
- **Gesamtlevel**: Summe der Berufslevel.
- **Nach Job**: Level in jedem Beruf.

## Profil und Statistiken

Der Tab **Profil** im Menü (Taste `X`) zeigt deine drei Achsen (Level, XP, Bonus), dein globales Level, deine freien Punkte und die Schaltfläche **Globaler Baum**. Die Schaltfläche **Meine Boni und Statistiken anzeigen** zeigt:

- die **aktiven Boni** (Lohn, XP, Rabatte, Tragkraft, Aktionstempo, Belohnungen);
- deine **Statistiken**: Spielzeit, Km am Steuer (nach Fahrzeugtyp), Missionen, Gesamteinnahmen;
- deine **Rekorde**: größte Mission, längste Sitzung, höchster Kontostand;
- die **letzten 7 Tage** (Einnahmen und Spielzeit pro Tag);
- eine Tabelle **nach Beruf** (Missionen, Dienstzeit, Einnahmen, $/h, beste Mission);
- **Zähler** (zugestellte Pakete, eingesammelter Müll, behandelte Patienten, abgeschlossene Herausforderungen…).
