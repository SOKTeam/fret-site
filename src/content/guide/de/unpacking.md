---
title: Auspacken
description: Archive, die sich von selbst öffnen, Passwörter, und was zu tun ist, wenn es scheitert.
order: 6
---

Ist ein zugestelltes Paket ein Archiv, **packt** Fret es im selben Ordner **aus**, sobald alle seine Teile angekommen sind. Das Paket wandert dann in die Liste **Ausgepackt** der Rampe.

## Unterstützte Archive

| Format | Erkannte Namen | Mit Passwort |
| --- | --- | --- |
| ZIP | `name.zip` | Nein: Verschlüsselte ZIP-Dateien werden abgelehnt |
| RAR, RAR5 | `name.rar`, oder in Teilen `name.part1.rar`, `name.part2.rar`… oder `name.r00`, `name.r01`… | Ja |
| 7z | `name.7z`, oder in Teilen `name.7z.001`, `name.7z.002`… | Ja |

Ein Archiv in mehreren Teilen wird einmal ausgepackt, ab dem ersten Teil, wenn **alle** seine Teile zugestellt sind. Es wird zuerst außer Sichtweite in einem versteckten Ordner geöffnet und dann auf einmal abgelegt: Sie sehen nie eine halb entpackte Datei.

## Passwörter

Fret probiert der Reihe nach:

1. das **Passwort der Sendung**, angegeben in der neuen Sendung;
2. Ihre **gespeicherten Passwörter**, unter **Einstellungen › Abholung und Auspacken**, eines pro Zeile;
3. gar kein Passwort.

Das erste, das das Archiv öffnet, gewinnt.

## Optionen

Unter **Einstellungen › Abholung und Auspacken**:

- **Automatisch auspacken**, standardmäßig an: auspacken, sobald ein Archiv vollständig ist. Aus: Die Archive bleiben, wie sie sind, bis Sie es verlangen.
- **Kartons entsorgen**, standardmäßig aus: das Archiv und seine Teile nach einem **erfolgreichen** Auspacken löschen. Ein gescheitertes Auspacken löscht nie etwas.

## Wenn das Auspacken scheitert

Das Paket bleibt **Zugestellt**, und seine Seite zeigt **Auspacken ausstehend** mit dem Grund:

| Grund | Was zu tun ist |
| --- | --- |
| Fehlendes oder falsches Passwort | Geben Sie es in **Archivpasswort** ein, dann **Auspacken**. |
| Fehlender Teil | Prüfen Sie, dass jeder Teil zur Sendung gehört, dann **Auspacken**. |
| Verschlüsseltes ZIP | Fret kann es nicht öffnen: Packen Sie es selbst aus. |
| Beschädigtes Archiv | Das Paket wird als **Beschädigtes Paket** markiert: **Zurück zur Rampe** lädt es erneut herunter. |

Das eingegebene Passwort wird zum Passwort der Sendung. Dieselbe Aktion gibt es im Lager: **Erneut auspacken**.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://sokteam.github.io/fret/use/unpacking/">Auspacken</a></p></div>
