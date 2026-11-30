---
title: Dateien versenden
description: Links einfügen, die Sendung vor der Abfahrt prüfen, ihren Ordner und ihre Priorität wählen.
order: 2
---

Eine **Sendung** fasst Links zusammen, die gemeinsam reisen: derselbe Ordner, dieselbe Priorität, dasselbe Passwort. Jeder Link wird zu einem **Paket**. Öffnen Sie den Bildschirm mit **Neue Sendung** unter den Listen der Rampe, oder drücken Sie <kbd>N</kbd> auf jedem Bildschirm.

## Links einfügen

Fügen Sie Ihre Links in **Zu versendende Links** ein. Das Feld nimmt jeden Text an:

- jeder `http`- oder `https`-Link wird zu einem Paket, in der Reihenfolge des Textes;
- ein doppelt eingefügter Link zählt nur einmal;
- der Rest (Wörter, andere Arten von Links) wird ignoriert, und Fret sagt, wie viele Fragmente es weggelassen hat.

Eine Sendung kann bis zu 1.000 Links enthalten.

## Die Prüfung vor der Abfahrt

Weniger als eine Sekunde, nachdem Sie aufgehört haben zu tippen, fragt Fret den Transporteur jedes Links. Jede Zeile zeigt den Dateinamen, den Transporteur, das Gewicht und die Verfügbarkeit: **Verfügbar**, **Nicht gefunden** (das Paket bleibt zurück) oder **Bei Abfahrt** (der Link wird bei der Abfahrt geprüft).

Diese Prüfung ist nur eine Vorschau: Auch wenn sie scheitert, können Sie versenden.

## Die Sendung vorbereiten

Unter den Links stehen vier Felder, alle optional:

| Feld | Wofür |
| --- | --- |
| **Name der Sendung** | Leer: der Dateiname bei einem einzelnen Link, sonst „Sendung mit 3 Paketen“. |
| **Passwort** | Für geschützte Links (1fichier, MediaFire, WeTransfer oder über einen Spediteur) und für auszupackende Archive. |
| **Lager** | Ein Ordner in Ihrem Download-Ordner, etwa `series/doc`. Leer: das Stammverzeichnis. |
| **Priorität** | **Standard**, **Express** oder **Über Nacht**, siehe unten. |

Rechts zeigt die **Etikett-Vorschau** die Sendung so, wie sie abfährt: ihr Ordner, ihr Gesamtgewicht, ihre Transporteure und ihre Priorität. Klicken Sie auf **3 Pakete versenden**, oder drücken Sie im Linkfeld <kbd>Cmd</kbd> + <kbd>Enter</kbd> (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>).

## Prioritäten

| Priorität | Wann die Pakete abfahren |
| --- | --- |
| **Standard** | Der Reihe nach, in der Reihenfolge der Sendungen. |
| **Express** | Vor allen anderen, am nächsten freien Tor. |
| **Über Nacht** | Im Nachtfenster der [Rampenzeiten](/de/guide/dock). Ohne Nachtfenster nach allen anderen. |

Eine laufende Übertragung wird nie angehalten, um Platz zu machen: Die Priorität entscheidet nur, wer das **nächste** freie Tor nimmt. Sie können die Priorität einer Sendung später ändern, von der Seite eines ihrer Pakete aus.

## Ordnerlinks

Ein Ordnerlink von MEGA, Google Drive, MediaFire oder Pixeldrain ist eine **Sammelsendung**: Bei der Abfahrt öffnet Fret ihn und ersetzt ihn durch ein Paket pro Datei, in derselben Sendung. Die Ordnerstruktur wird im Lager nachgebaut. Ein Ordner kann bis zu 1.000 Dateien enthalten.

## Ein bereits bekannter Link

Fret lädt nie zweimal dasselbe herunter. Ein Link, der schon an der Rampe ist oder schon zugestellt wurde, oder eine Datei, die im Zielordner bereits existiert, wird zu einem Paket **Schon im Lager** in der Liste **Retouren**. Nichts wird überschrieben.

Um sie erneut herunterzuladen, löschen oder benennen Sie zuerst die vorhandene Datei um, öffnen Sie dann das Paket und klicken Sie auf **Zurück zur Rampe**.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://sokteam.github.io/fret/use/new-shipment/">Neue Sendung</a> · <a href="https://sokteam.github.io/fret/use/command-line/">Kommandozeile</a></p></div>
