---
title: Pytania i rozwiązywanie problemów
description: Odpowiedzi na częste pytania oraz co zrobić, gdy paczka nie wyjeżdża lub nie dociera.
order: 9
---

## Ogólne

### Czy Fret jest darmowy?

Tak. Fret to wolne oprogramowanie z otwartym kodem, na licencji AGPL-3.0. Nie ma wersji płatnej ani konta do założenia.

### Czy potrzebna jest usługa debrid?

Nie. Bez niej Fret korzysta z kont premium, trybu darmowego hostingów lub linku bezpośredniego. Z AllDebrid lub Real-Debrid otwiera dodatkowo wszystkie hostingi z subskrypcji.

### Czy Fret obsługuje torrenty lub captcha?

Nie. Fret służy do pobierania bezpośredniego: torrenty i linki magnet nie są planowane, a captcha nie są rozwiązywane. Hosting, który jej wymaga, jak Rapidgator w trybie darmowym, idzie przez konto lub spedytora.

### Czy może z niego korzystać kilka osób?

Fret jest stworzony dla jednej osoby: jedno hasło chroni całą rampę. Kilka urządzeń może zalogować się tym hasłem.

### Co się stanie, jeśli Fret uruchomi się ponownie w trakcie pobierania?

Nic nie ginie. Paczki w drodze wznawiają dokładnie tam, gdzie były, o ile serwer źródłowy zgodzi się wysłać resztę pliku. W przeciwnym razie paczka zaczyna od nowa, zamiast ryzykować uszkodzony plik.

### Jak zaktualizować Fret?

Przy Docker Compose dwoma poleceniami: `docker compose pull`, a potem `docker compose up -d`. Ustawienia i przesyłki zostają zachowane, a trwające transfery są wznawiane.

## Paczka nie wyjeżdża lub nie dociera

Fret rozpoznaje każdy problem i sam działa, gdy może. Proszę otworzyć paczkę: jej **powód** mówi, co się dzieje.

| Co widać | Dlaczego | Co zrobić |
| --- | --- | --- |
| **Nieudane doręczenie** | Zerwanie sieci lub przeciążony serwer. | Nic: Fret sam próbuje ponownie, w coraz dłuższych odstępach. Po 5 próbach paczka jest wstrzymywana; **Zwolnij** uruchamia ją ponownie. |
| **Zatrzymana na odprawie** | Hosting wymusza oczekiwanie w trybie darmowym. | Nic: paczka sama wyrusza ponownie o podanej godzinie. |
| **Zwrot do nadawcy** | Link jest martwy lub dostęp został odmówiony. | Sprawdzić link. Jeśli znów działa, **Odeślij na rampę**. |
| **Wstrzymana na rampie**, hasło | Link jest chroniony. | Usunąć paczkę i wysłać link ponownie z właściwym hasłem. |
| **Wstrzymana na rampie**, tylko dla subskrybentów | Plik wymaga konta premium. | Dodać konto lub spedytora, potem **Zwolnij**. |
| **Wstrzymana na rampie**, klucz odrzucony lub limit | Konto zostało odrzucone. | Fret już próbował innych tras. Poprawić konto w **Przewoźnicy**, potem **Zwolnij**. |
| **Uszkodzona paczka** | Rozmiar nie zgadza się po dotarciu. | **Odeślij na rampę** pobiera ją ponownie, od początku. |
| **Już w magazynie** | Plik już istnieje. | Nic nie zostało nadpisane. Aby pobrać go ponownie, usunąć stary plik lub zmienić jego nazwę, potem **Odeślij na rampę**. |

## Inne problemy

### Nic nie wyjeżdża z rampy

Proszę spojrzeć na wiersz nad tytułem: **RAMPA ZAMKNIĘTA** oznacza, że rampę zamknięto ręcznie lub przez **godziny pracy rampy**. Można ją otworzyć przyciskiem **Otwórz rampę** albo sprawdzić przedziały w ustawieniach. Warto też sprawdzić, czy przesyłki **Nocna** nie czekają po prostu na swój przedział.

### Wszystko działa wolno

Proszę sprawdzić **skrajnię** w ustawieniach i w godzinach pracy rampy: obowiązuje najniższy z limitów. W trybie darmowym hosting może też ograniczać prędkość lub przyjmować tylko jedną paczkę naraz.

### Interfejs pokazuje „Utracono połączenie”

Fret przestał odpowiadać: uruchamia się ponownie albo zerwała się sieć. Interfejs sam łączy się ponownie, gdy tylko Fret wróci, a rampa się przeładowuje.

### Nie pamiętam hasła

Strona [Troubleshooting](https://sokteam.github.io/fret/operate/troubleshooting/) dokumentacji wyjaśnia, jak usunąć je z serwera. Fret poprosi wtedy o nowe, jak przy pierwszym uruchomieniu: przesyłki, konta i tokeny zostają zachowane.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://sokteam.github.io/fret/reference/statuses/">Stany</a> · <a href="https://sokteam.github.io/fret/operate/troubleshooting/">Rozwiązywanie problemów</a> · <a href="https://sokteam.github.io/fret/operate/upgrading/">Aktualizacja</a></p></div>
