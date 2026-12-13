---
title: Benutzeroberfläche
description: HUD, HUD-Editor, Missionsanzeige, X-Menü, Inventar, Kofferraum, Chat und Benachrichtigungen
---

Die angegebenen Tasten sind die Standardbelegung. Du änderst sie unter **Einstellungen → Tastenbelegung → FiveM** (Tasten `X`, `TAB` und `B`).

## Das HUD

| Element | Inhalt |
|---------|--------|
| **Geld und Beruf** | Dein Geld und dein aktueller Beruf (oben rechts) |
| **Aktuelle Mission** | Was jetzt zu tun ist (siehe unten) |
| **Tutorial** | Der aktuelle Tutorial-Schritt |
| **Job-Rush** | Der Beruf, der gerade mehr zahlt |
| **Gemeinschaftsziel** | Fortschritt des Serverziels und dein Anteil |
| **Tankstelle** | Kunden und Tank, solange deine Tankstelle geöffnet ist |
| **Bäckerei-Ofen** | Der Backvorgang, in der Nähe des Ofens deiner Bäckerei |
| **Fahrzeug-Tacho** | Geschwindigkeit, Kraftstoff und Schaden |
| **Zug-Anzeige** | Infos zu Zug oder Straßenbahn im Dienst |
| **XP-Leiste** | Verdiente XP und Levelaufstiege |

### HUD bearbeiten: `/hud_edit`

Der Befehl `/hud_edit` öffnet den Editor:

- zieh jedes Element mit der Maus an seinen Platz;
- klick auf ein Element, um seine **Größe** einzustellen oder es **auszublenden**; auch das Mausrad über einem Element ändert seine Größe;
- Pfeiltasten zur Feinjustierung (Umschalt = ×10);
- **An Auflösung anpassen** skaliert das ganze HUD auf deinen Bildschirm (Referenz 1920×1080);
- **Zurücksetzen** (ein Element) oder **Alles zurücksetzen**;
- **Speichern**, um das Layout zu behalten, **Abbrechen** oder `Esc` zum Verlassen ohne Änderung.

**Chat** und **Minikarte** lassen sich ebenfalls im Editor einstellen (Position, Größe, ausblenden). Ein ausgeblendeter Chat öffnet sich weiterhin mit `T`. Die große Karte und Benachrichtigungen lassen sich nicht verschieben.

Das Layout wird auf deinem PC gespeichert.

## Missionsanzeige

Während eines Berufs zeigt das Feld **Aktuelle Mission** das aktuelle Ziel, ein Detail und einen Fortschrittsbalken (Haltestellen, Pakete, Liter…). Es aktualisiert sich bei jedem Schritt von selbst. `/stopJob` beendet den Dienst und leert das Feld.

In der **Ruhezone** zeigt dasselbe Feld, wenn es frei ist, deine Treuepunkte, die heute gezählte Zeit und wann dein Ruhebonus bereit ist (siehe [Geld](/de/guides/money/#ruhezone-und-treueshop)).

## Das X-Menü

Taste `X`:

| Tab | Inhalt |
|-----|--------|
| **Spieler online** | Wer gerade spielt, mit Beruf und Gesamtlevel |
| **Profil** | Achsen Spieler, Fahren, Stärke, globaler Baum, aktive Boni, Statistiken |
| **Herausforderungen** | Tages- und Wochenherausforderungen |
| **Erfolge** | Dauerhafte Stufen und ihre Belohnungen |
| **Ranglisten** | Wochenverdienst, Vermögen, Gesamtlevel, nach Job |
| **Immobilien** | Deine Objekte, ihre Miete und ihre Kasse |

Details zu jedem Tab unter [Fortschritt](/de/guides/progression/) und [Geld](/de/guides/money/).

Weitere Menüs: `/skills` (Level aller deiner Berufe), das **Jobcenter** (Beruf wählen, Skillbaum öffnen), Garage und Autohaus (siehe [Fahrzeuge](/de/guides/vehicles/)).

## Inventar

Taste `TAB`: **Mein Inventar**.

- **Taschen**: 40 Felder und **50 kg** Grundwert. Die Achse **Stärke** bringt alle 10 Level 2 kg, der globale Baum bis zu 15 kg.
- Klick auf einen Gegenstand, um Details und Aktionen zu sehen (**Benutzen**, **Geben**, **Ablegen**).

| Kürzel | Aktion |
|--------|--------|
| Ziehen | Verschieben |
| Umschalt + Klick | Alles übertragen |
| Strg + Klick | Stapel teilen |
| Doppelklick | Benutzen / nehmen |
| Rechtsklick | Aktionen |
| `Esc` | Schließen |

**Auf dem Boden**: Ein abgelegter Gegenstand erscheint als Tasche. Am selben Ort abgelegte Gegenstände werden zusammengefasst. Zum Aufheben öffnest du das Inventar direkt daneben: Sie erscheinen in der Spalte **Boden**. Eine Ablage, die niemand anrührt, verschwindet nach 15 Minuten.

**Geben**: an einen Spieler in der Nähe. Manche Gegenstände können nicht weitergegeben werden (zum Beispiel Erze und Barren des Bergmanns).

**Kofferraum**: Taste `B` in der Nähe deines Fahrzeugs. Nur deine Fahrzeuge und dein Berufsfahrzeug während einer Mission lassen sich öffnen (siehe [Fahrzeuge](/de/guides/vehicles/#kofferraum)).

**Lieferant**: An manchen Orten (Rampe des Paketboten, Lager der Tankstelle, Bäckerei-Großhändler) öffnet sich eine Spalte **Lieferant**: Zieh einen Artikel in deine Taschen, um ihn zu nehmen oder zu kaufen.

## Chat

Taste `T`. Tabs:

- **Allgemein**: der ganze Server;
- **Jobs**: nur Spieler mit demselben Beruf wie du (auch mit `/job <Nachricht>`);
- **Server**: Ankündigungen des Servers (Levelaufstiege, Events), nur lesen.

Private Nachrichten: `/mp <eindeutige ID> <Nachricht>` öffnet einen **PN**-Tab mit diesem Spieler. `/mpclose` schließt die offene private Unterhaltung.

Deine Discord-Rolle (Staff, Beta-Tester…) erscheint farbig vor deinem Namen.

<Aside type="tip">

Im Chat vervollständigt `Tab` Befehle, mit `↑` `↓` wählst du in der Vorschlagsliste.

</Aside>

## Benachrichtigungen

Meldungen des Spiels (Lohn, Fehler, Belohnungen, Unterhalt…) erscheinen einige Sekunden lang als Benachrichtigungen auf dem Bildschirm. Wichtige Meldungen (Levelaufstieg, Rush, Gemeinschaftsziel) haben zusätzlich ein eigenes HUD-Element.

## Befehle der Oberfläche

| Befehl | Wirkung |
|--------|---------|
| `/hud_edit` | HUD-Layout bearbeiten |
| `/skills` | Level aller deiner Berufe |
| `/tuto` | Tutorial-Einführung erneut öffnen oder GPS des aktuellen Schritts neu setzen |
| `/setLang <fr\|en\|es\|de>` | Sprache ändern |
| `/wiki` | Dieses Wiki öffnen |
| `/discord` | Den Discord öffnen |
