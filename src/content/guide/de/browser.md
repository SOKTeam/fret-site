---
title: Aus dem Browser senden
description: Links mit einem Klick von einer Website versenden, mit Click’n’Load, auch wenn Fret auf einem NAS läuft.
order: 5
---

Mit der **Abholung** schicken Websites und Browser-Erweiterungen ihre Links mit einem Klick an Fret. Sie spricht **Click’n’Load**, dieselbe Sprache wie JDownloader und pyLoad: Alles, was ihnen Links schicken kann, kann sie auch an Fret schicken.

## So funktioniert es

Eine Click’n’Load-Schaltfläche auf einer Seite oder eine Erweiterung schickt ihre Links an die Adresse `127.0.0.1:9666`, also **an den Computer, auf dem der Browser läuft**. Fret lauscht auf diesem Port und macht daraus eine Sendung, mit dem Namen und dem Passwort, die die Website mitgibt.

Zur Sicherheit kommt die Sendung **in Wartestellung** an: Oben auf der Rampe erscheint ein Feld **Abholung**. **Versenden** schickt sie los, **Ablehnen** löscht sie.

> **Warum diese Bestätigung?** Jede Seite, die Sie besuchen, kann Links an diesen Port schicken. Ohne Bestätigung würden diese Links sofort abfahren und Ihre Rampe füllen. Sie können sie in den Einstellungen abschalten, aber nur, wenn Sie dieses Risiko akzeptieren.

## Wenn Fret auf demselben Computer läuft

Das ist der einfachste Fall: Es gibt nichts zu tun. Mit Docker prüfen Sie nur, dass der Port `9666` geöffnet ist, wie im Befehl der [Ersten Schritte](/de/guide/getting-started).

## Wenn Fret auf einem NAS oder Server läuft

Der Browser schickt die Links an **Ihren** Computer, nicht an das NAS. Diese Adresse muss also zu Fret führen. Zwei Wege:

- **eine Erweiterung, bei der Sie die Adresse wählen können**, an die sie sendet: Geben Sie die Adresse Ihres NAS und den Port `9666` ein;
- **eine Portweiterleitung** von Ihrem Computer zum NAS. Die Seite [Collection](https://opalehq.github.io/fret/use/collection/) der Dokumentation nennt den Befehl.

## Wenn nichts ankommt

- Prüfen Sie, dass **Abholung (Click'n'Load)** unter **Einstellungen › Abholung und Auspacken** eingeschaltet ist: Dort wird die Empfangsadresse angezeigt.
- Wenn JDownloader oder pyLoad auf demselben Rechner läuft, belegen sie bereits den Port `9666`, und Fret startet ohne Abholung. Schließen Sie sie und starten Sie Fret neu.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://opalehq.github.io/fret/use/collection/">Abholung</a> · <a href="https://opalehq.github.io/fret/operate/configuration/">Konfiguration</a></p></div>
