---
title: Transporteure und Konten
description: Einen Debrid-Dienst oder ein Premium-Konto hinzufügen und verstehen, wie Fret seine Route wählt.
order: 4
---

Fret holt Ihre Dateien bei zwei Arten von Diensten:

- **Transporteure** sind die Hoster selbst: 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer;
- **Spediteure** sind die Debrid-Dienste AllDebrid und Real-Debrid: Mit einem Abonnement schalten sie die Links vieler Hoster frei und liefern sie mit voller Geschwindigkeit.

Jeder andere `http`- oder `https`-Link wird so heruntergeladen, wie er ist, als **direkter Link**. Der Bildschirm **Transporteure** zeigt sie alle, mit dem Zustand Ihrer Konten.

## Wie Fret die Route wählt

Wenn ein Paket abfährt, probiert Fret in dieser Reihenfolge:

1. **Ihre Spediteure**, die den Hoster des Links unterstützen;
2. **Ihr Premium-Konto** bei diesem Hoster;
3. **den Gratismodus** des Hosters, wenn er einen hat;
4. **den Link selbst**, wenn kein Transporteur ihn kennt.

Scheitert eine Route am Konto (Schlüssel abgelehnt, Kontingent aufgebraucht), nimmt Fret von selbst die nächste. Liegt das Problem an der Datei selbst (toter Link, falsches Passwort), hört es auf: Eine andere Route bekäme dieselbe Antwort.

## Ein Konto hinzufügen

Klicken Sie auf dem Bildschirm **Transporteure** auf den Dienst, geben Sie seinen Schlüssel oder Ihre Zugangsdaten ein und dann **Hinzufügen**. Fret prüft sie sofort beim Dienst, danach alle 12 Stunden.

| Dienst | Was er braucht | Wo Sie es finden |
| --- | --- | --- |
| AllDebrid | API-Schlüssel | Auf alldebrid.com, im Bereich „API keys“ Ihres Kontos. |
| Real-Debrid | API-Token | Auf real-debrid.com/apitoken. |
| 1fichier | API-Schlüssel | In den Einstellungen Ihres Kontos (für Abonnenten). Ohne Schlüssel: Gratismodus. |
| Rapidgator | Benutzername und Passwort | Die Ihres Rapidgator-Kontos. |
| Pixeldrain | API-Schlüssel, optional | Auf pixeldrain.com/user/api_keys. Ohne Schlüssel: Gratismodus. |

MEGA, Google Drive, Dropbox, MediaFire und WeTransfer brauchen kein Konto: Fret lädt ihre öffentlichen Links herunter.

Ihre Schlüssel werden auf dem Server verschlüsselt und nie wieder vollständig angezeigt, nur ihre letzten vier Zeichen. **Ersetzen** ändert einen Schlüssel, **Entfernen** löscht ihn, **Testen** prüft ihn sofort und **Deaktivieren** behält ihn, ohne ihn zu nutzen.

## Der Zustand Ihrer Konten

| Stempel | Bedeutung | Zum Herunterladen genutzt |
| --- | --- | --- |
| **Zugelassen** | Gültiges Premium-Konto. | Ja |
| **Zu prüfen** | Gespeichert, noch nicht geprüft. | Ja |
| **Kein Premium** | Gültiger Schlüssel, aber kein Abonnement. | Nein |
| **Abgelaufen** | Das Abonnement ist beendet. | Nein |
| **Abgelehnt** | Der Dienst weist den Schlüssel oder das Passwort zurück. | Nein |
| **Unerreichbar** | Die Prüfung ist gescheitert (Dienst ausgefallen, Netz). | Wenn es bei der letzten Prüfung Premium war |
| **Deaktiviert** | Mit **Deaktivieren** beiseitegelegt. | Nein |

Lehnt ein Dienst den Schlüssel während eines Downloads ab, wird das Konto sofort **Abgelehnt**. Meldet er ein aufgebrauchtes Kontingent, wird das Konto für eine Stunde beiseitegelegt. In beiden Fällen nimmt das Paket die nächste Route.

## Gratismodus

Ohne Abonnement nehmen manche Hoster nur wenige Pakete gleichzeitig an: eines bei 1fichier, MEGA und Rapidgator, zwei bei Pixeldrain. Ihre anderen Pakete warten, bis sie dran sind, ohne den Rest der Rampe zu blockieren. Ein zugelassener Spediteur oder ein Premium-Konto hebt diese Grenze auf.

Manche Hoster verlangen außerdem vor jedem Gratis-Download eine Wartezeit: Das Paket ist dann **Beim Zoll** bis zur angegebenen Zeit und fährt danach von selbst wieder los.

> **Rapidgator** Im Gratismodus verlangt Rapidgator ein Captcha, das Fret nicht löst: Seine Links warten auf ein Konto oder einen Spediteur, der ihn unterstützt.

<div class="more"><b>Mehr erfahren</b><p>Die technische Dokumentation (auf Englisch), für Details und erweiterte Einstellungen: <a href="https://opalehq.github.io/fret/use/carriers/">Transporteure und Spediteure</a> · <a href="https://opalehq.github.io/fret/reference/services/">Unterstützte Dienste</a></p></div>
