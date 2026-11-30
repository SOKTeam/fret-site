---
title: Erste Schritte
description: Von der Installation bis zur ersten zugestellten Datei, in etwa zehn Minuten.
order: 1
---

## Was Sie brauchen

- **Einen Rechner, der eingeschaltet bleibt**, solange er herunterlädt: ein Server, ein NAS, ein Raspberry Pi oder Ihr Computer.
- **Docker** auf diesem Rechner. Unter Linux geht es auch mit dem Programm allein.
- **Die Links** der Dateien, die Sie herunterladen möchten.

## Fret installieren

Öffnen Sie auf dem gewählten Rechner ein Terminal und führen Sie diesen Befehl aus:

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/sokteam/fret:latest
```

Fret startet und startet mit dem Rechner von selbst neu. Hat Ihr NAS eine Oberfläche für Docker, können Sie den Container dort anlegen, ohne Terminal, mit denselben Angaben: das Image `ghcr.io/sokteam/fret:latest`, der Port `8080` und die beiden Ordner `/data` und `/downloads`.

> **Gut zu wissen** Ihre Dateien kommen in dem Ordner an, der unter `/downloads` eingebunden ist. Um sie direkt auf Ihrem Rechner zu finden, binden Sie dort einen Ihrer Ordner ein: Die Seite [Installation](https://sokteam.github.io/fret/guide/installation/) der Dokumentation zeigt, wie.

## Die Rampe öffnen

Öffnen Sie in Ihrem Browser `http://localhost:8080`, oder die Adresse des Rechners gefolgt von `:8080`, wenn Fret anderswo läuft, zum Beispiel `http://192.168.1.20:8080`.

Beim ersten Besuch zeigt Fret den Bildschirm **Erster Start**. Wählen Sie ein Passwort mit mindestens 8 Zeichen, bestätigen Sie es und klicken Sie auf **Rampe öffnen**. Dieses Passwort wird auf jedem neuen Gerät abgefragt.

Sie landen auf **Die Rampe**: Sie ist leer und bereit.

## Ihre Konten hinzufügen

Dieser Schritt ist optional. Wenn Sie einen Debrid-Dienst (AllDebrid, Real-Debrid) oder ein Premium-Konto bei einem Hoster (1fichier, Rapidgator, Pixeldrain) haben, öffnen Sie **Transporteure** in der oberen Leiste und fügen Sie den Schlüssel hinzu. Fret prüft ihn sofort:

| Stempel | Bedeutung |
| --- | --- |
| **Zugelassen** | Der Schlüssel ist gültig, Fret wird ihn nutzen. |
| **Abgelehnt** | Der Schlüssel wurde nicht angenommen: Prüfen Sie ihn und fügen Sie ihn erneut ein. |

Auch ohne Konto lädt Fret bereits direkte Links und den Gratismodus der Hoster, die ihn erlauben.

## Die ersten Links versenden

Klicken Sie auf **Neue Sendung** oder drücken Sie <kbd>N</kbd>, und fügen Sie Ihre Links in **Zu versendende Links** ein. Sie können einen ganzen Textblock einfügen, etwa eine Nachricht: Fret behält die Links und ignoriert den Rest.

Einen Moment später ist jeder Link bei seinem Transporteur geprüft:

| Zustand | Bedeutung |
| --- | --- |
| **Verfügbar** | Die Datei ist online. |
| **Nicht gefunden** | Der Link ist tot: Er bleibt aus der Sendung heraus. |
| **Bei Abfahrt** | Der Dienst hat vorab nichts gesagt; der Link wird bei der Abfahrt geprüft. |

Unter den Links ist alles optional: der Name der Sendung, ein Passwort für geschützte Links oder Archive, ein Ordner im Lager (zum Beispiel `series/doc`) und die Priorität. Klicken Sie zum Schluss auf **3 Pakete versenden**: Die Schaltfläche zählt die Pakete Ihrer Sendung.

## Die Reise verfolgen

Sie sind zurück an der Rampe. Ihre Pakete warten in **An der Rampe** und nehmen dann ein Tor, sobald eines frei ist: Sie werden **Abgeholt**, dann **Unterwegs**, mit ihrer Geschwindigkeit und der verbleibenden Zeit.

Klicken Sie auf ein Paket: Sein Etikett erscheint, bei jedem Schritt gestempelt. **Paket öffnen** zeigt die Details, Stück für Stück, und den Verlauf seiner Reise.

Bei der Ankunft prüft Fret die Datei (**Eingangskontrolle**) und markiert sie dann als **Zugestellt**. Ist es ein Archiv, wird es ausgepackt, sobald alle seine Teile da sind.

## Die Datei finden

Die Datei liegt in Ihrem Download-Ordner, im Stammverzeichnis oder in dem Ordner, der für die Sendung gewählt wurde.

Wenn alle Pakete einer Sendung zugestellt sind, verlässt die Sendung die Rampe und geht ins **Lager**: 24 Stunden nach ihrem letzten Paket, oder sofort, wenn Sie auf **Einlagern** klicken. Dort finden Sie sie jederzeit über die Suche wieder.

## Wie geht es weiter?

- [Dateien versenden](/de/guide/shipping): alles, was eine neue Sendung erlaubt, Prioritäten und Ordnerlinks inklusive.
- [Transporteure und Konten](/de/guide/carriers): wie Fret für jede Datei die beste Route wählt.
- [Aus dem Browser senden](/de/guide/browser): mit einem Klick von einer Website versenden.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://sokteam.github.io/fret/guide/installation/">Ausführliche Installation</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Konfiguration</a> · <a href="https://sokteam.github.io/fret/guide/installation/#as-a-systemd-service">systemd-Dienst</a></p></div>
