---
title: Fragen und Problemlösung
description: Antworten auf häufige Fragen, und was zu tun ist, wenn ein Paket nicht abfährt oder nicht ankommt.
order: 9
---

## Allgemein

### Ist Fret kostenlos?

Ja. Fret ist freie Software, sein Code ist offen, unter der Lizenz AGPL-3.0. Es gibt keine kostenpflichtige Version und kein Konto zu erstellen.

### Brauche ich einen Debrid-Dienst?

Nein. Ohne einen nutzt Fret Ihre Premium-Konten, den Gratismodus der Hoster oder den direkten Link. Mit AllDebrid oder Real-Debrid öffnet es zusätzlich alle Hoster Ihres Abonnements.

### Kann Fret Torrents oder Captchas?

Nein. Fret ist für direkte Downloads gemacht: Torrents und Magnet-Links sind nicht geplant, und es löst keine Captchas. Ein Hoster, der eines verlangt, wie Rapidgator im Gratismodus, läuft über ein Konto oder einen Spediteur.

### Können mehrere Personen es nutzen?

Fret ist für eine Person gemacht: Ein einziges Passwort schützt die ganze Rampe. Mehrere Geräte können sich mit diesem Passwort anmelden.

### Was passiert, wenn Fret mitten in einem Download neu startet?

Nichts geht verloren. Die Pakete unterwegs setzen genau dort wieder an, wo sie waren, solange der ursprüngliche Server bereit ist, den Rest der Datei zu schicken. Andernfalls beginnt das Paket von vorn, statt eine beschädigte Datei zu riskieren.

### Wie aktualisiere ich Fret?

Mit Docker Compose in zwei Befehlen: `docker compose pull`, dann `docker compose up -d`. Ihre Einstellungen und Sendungen bleiben erhalten, und die laufenden Übertragungen setzen wieder an.

## Ein Paket fährt nicht ab oder kommt nicht an

Fret erkennt jedes Problem und handelt von selbst, wenn es kann. Öffnen Sie das Paket: Sein **Grund** sagt, was los ist.

| Was Sie sehen | Warum | Was zu tun ist |
| --- | --- | --- |
| **Zustellung verpasst** | Netzabbruch oder ausgelasteter Server. | Nichts: Fret versucht es von selbst erneut, in immer größeren Abständen. Nach 5 Versuchen wird das Paket zurückgehalten; **Freigeben** startet es neu. |
| **Beim Zoll** | Der Hoster verlangt im Gratismodus eine Wartezeit. | Nichts: Das Paket fährt zur angegebenen Zeit von selbst wieder los. |
| **Zurück an Absender** | Der Link ist tot, oder der Zugriff wird verweigert. | Prüfen Sie den Link. Ist er wieder da, **Zurück zur Rampe**. |
| **An der Rampe zurückgehalten**, Passwort | Der Link ist geschützt. | Löschen Sie das Paket und versenden Sie den Link erneut mit dem richtigen Passwort. |
| **An der Rampe zurückgehalten**, nur für Abonnenten | Die Datei braucht ein Premium-Konto. | Fügen Sie ein Konto oder einen Spediteur hinzu, dann **Freigeben**. |
| **An der Rampe zurückgehalten**, Schlüssel abgelehnt oder Kontingent | Ihr Konto wurde abgelehnt. | Fret hat die anderen Routen schon probiert. Korrigieren Sie das Konto unter **Transporteure**, dann **Freigeben**. |
| **Beschädigtes Paket** | Die Größe stimmt bei der Ankunft nicht. | **Zurück zur Rampe** lädt es erneut herunter, von vorn. |
| **Schon im Lager** | Die Datei existiert bereits. | Nichts wurde überschrieben. Um sie erneut herunterzuladen, löschen oder benennen Sie die alte um, dann **Zurück zur Rampe**. |

## Andere Probleme

### Nichts verlässt die Rampe

Sehen Sie auf die Zeile über dem Titel: **RAMPE GESCHLOSSEN** bedeutet, dass die Rampe von Hand oder durch die **Rampenzeiten** geschlossen wurde. Öffnen Sie sie wieder mit **Rampe öffnen**, oder prüfen Sie Ihre Zeitfenster in den Einstellungen. Prüfen Sie auch, ob Sendungen **Über Nacht** nicht einfach auf ihr Fenster warten.

### Alles ist langsam

Sehen Sie sich das **Lademaß** in den Einstellungen und in den Rampenzeiten an: Es gilt die niedrigste Grenze. Im Gratismodus kann ein Hoster außerdem die Geschwindigkeit begrenzen oder nur ein Paket gleichzeitig annehmen.

### Die Oberfläche zeigt „Verbindung verloren“

Fret antwortet nicht mehr: Es startet neu, oder das Netz ist weg. Die Oberfläche verbindet sich von selbst wieder, sobald es zurück ist, und die Rampe lädt neu.

### Ich habe mein Passwort vergessen

Die Seite [Troubleshooting](https://opalehq.github.io/fret/operate/troubleshooting/) der Dokumentation erklärt, wie Sie es auf dem Server löschen. Fret fragt Sie dann nach einem neuen, wie beim ersten Start: Ihre Sendungen, Ihre Konten und Ihre Tokens bleiben erhalten.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://opalehq.github.io/fret/reference/statuses/">Status</a> · <a href="https://opalehq.github.io/fret/operate/troubleshooting/">Problemlösung</a> · <a href="https://opalehq.github.io/fret/operate/upgrading/">Aktualisieren</a></p></div>
