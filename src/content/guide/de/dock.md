---
title: Ihre Pakete an der Rampe verfolgen
description: Die Schritte jedes Pakets, die Tore, die Geschwindigkeit, die Rampenzeiten.
order: 3
---

**Die Rampe** ist der Hauptbildschirm von Fret: alles, was wartet, reist oder gerade angekommen ist. Sie aktualisiert sich live, es gibt nichts neu zu laden.

## Die Rampe lesen

Der Titel sagt, was gerade zählt: „4 Pakete unterwegs.“, „2 Pakete an der Rampe.“… Darunter nennt eine Zeile die Gesamtgeschwindigkeit, die freien Tore und die erwartete Zeit der letzten Ankunft.

Der erste Abschnitt der Liste, **An den Toren**, zeigt die Rampentore: Jedes Tor trägt ein Paket nach dem anderen, mit seinem Fortschritt und der verbleibenden Zeit. Ein freies Tor bleibt blass in der Liste und **wartet auf ein Paket**.

Die anderen Pakete sind nach Schritt geordnet:

| Liste | Pakete |
| --- | --- |
| **An der Rampe** | Warten auf ein Tor, zurückgehalten oder warten auf einen neuen Versuch. |
| **Unterwegs** | Abgeholt, beim Zoll, in der Kontrolle oder beim Auspacken. |
| **Zugestellt** | Im Lager angekommen. |
| **Ausgepackt** | Zugestellte Archive, deren Inhalt entpackt wurde. |
| **Retouren** | Tote Links, beschädigte Pakete und Dateien, die schon im Lager sind. |

Klicken Sie auf ein Tor oder ein Paket: Sein **Etikett** erscheint rechts, mit Nummer, Ziel, Gewicht, Transporteur und einem Abschnitt, auf dem seine letzten Schritte gestempelt sind.

## Was jeder Schritt bedeutet

| Schritt | Was passiert |
| --- | --- |
| **An der Rampe** | Das Paket wartet auf ein freies Tor. |
| **Abgeholt** | Fret sucht die beste Route für diese Datei. |
| **Unterwegs** | Die Datei wird heruntergeladen. |
| **Beim Zoll** | Der Hoster verlangt eine Wartezeit: Das Paket fährt zur angegebenen Zeit von selbst wieder los. |
| **Zustellung verpasst** | Das Netz oder der Server hat versagt: Fret versucht es von selbst erneut, in immer größeren Abständen. |
| **An der Rampe zurückgehalten** | Das Paket wartet auf etwas von Ihnen; sein Grund sagt, worauf. |
| **Eingangskontrolle** | Fret prüft die Größe der angekommenen Datei. |
| **Zugestellt** | Die Datei ist im Lager. |
| **Zurück an Absender** | Der Link ist tot oder der Zugriff wird verweigert. |
| **Beschädigtes Paket** | Die Größe stimmt bei der Ankunft nicht. |

Was zu tun ist, wenn ein Paket zurückgehalten wird, steht in [Fragen und Problemlösung](/de/guide/faq).

## Ein Paket bearbeiten

**Paket öffnen** zeigt seine Seite: seine Stücke, die nebeneinander herunterladen, den Verlauf seiner Reise und seine Aktionen.

| Schaltfläche | Wirkung |
| --- | --- |
| **An der Rampe zurückhalten** | Legt das Paket beiseite; unterwegs behält es, was es schon empfangen hat. |
| **Freigeben** | Stellt es zurück an die Rampe: Es setzt dort wieder an, wo es stehen blieb. |
| **Zurück zur Rampe** | Gibt ihm sofort eine neue Chance. |
| **Von der Rampe nehmen** | Für ein zugestelltes Paket: Es verlässt die Rampe, die Datei bleibt im Lager. |

Für eine ganze Sendung lässt **Nach vorne holen** sie vor den anderen Sendungen derselben Priorität abfahren.

## Die Rampe schließen

**Rampe schließen** unter den Listen stoppt jede Abfahrt: Die Pakete unterwegs gehen zurück an die Rampe und behalten, was sie empfangen haben, und setzen wieder an, wenn Sie auf **Rampe öffnen** klicken. Ein Abbruch, ein Neustart oder ein Update haben dieselbe Wirkung: Nichts geht verloren.

## Rampenzeiten

Unter **Einstellungen › Rampenzeiten** können Sie Zeitfenster für jede Woche planen. Jedes Fenster hat seine Tage, seine Start- und Endzeit und eine Aktion:

| Aktion | Während des Fensters |
| --- | --- |
| **Nachtfenster** | Die Sendungen **Über Nacht** dürfen abfahren. |
| **Lademaß begrenzen** | Die Geschwindigkeit der Rampe wird auf den gewählten Wert begrenzt. |
| **Rampe schließen** | Nichts fährt ab. |

Ein Fenster, das vor seinem Beginn endet, läuft über Mitternacht: `22:00 → 06:00` deckt die Nacht ab. Die Änderungen gelten nach **Zeiten speichern**.

> **Beispiel** Um Ihre Leitung tagsüber frei zu halten: Montag bis Freitag, von 08:00 bis 19:00, **Lademaß begrenzen** auf 2 MB/s.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://opalehq.github.io/fret/use/dock/">Die Rampe</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Rampenzeiten</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Status</a></p></div>
