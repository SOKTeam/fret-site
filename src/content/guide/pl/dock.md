---
title: Śledzenie paczek na rampie
description: Etapy każdej paczki, bramy, prędkość, godziny pracy rampy.
order: 3
---

**Rampa** to główny ekran Fret: wszystko, co czeka, jest w drodze lub właśnie dotarło. Aktualizuje się na żywo, nie trzeba niczego odświeżać.

## Jak czytać rampę

Tytuł mówi, co jest teraz ważne: „4 paczki w drodze.”, „2 paczki na rampie.”… Pod nim wiersz podaje łączną prędkość, wolne bramy i przewidywaną godzinę ostatniego doręczenia.

Pierwsza sekcja listy, **Przy bramach**, pokazuje bramy rampy: każda brama przewozi jedną paczkę naraz, z postępem i pozostałym czasem. Wolna brama zostaje na liście, przygaszona, i **czeka na paczkę**.

Pozostałe paczki są pogrupowane według etapu:

| Lista | Paczki |
| --- | --- |
| **Na rampie** | Czekają na bramę, są wstrzymane lub czekają na kolejną próbę. |
| **W drodze** | Odebrane, zatrzymane na odprawie, w kontroli lub w trakcie rozpakowywania. |
| **Doręczona** | Dotarły do magazynu. |
| **Rozpakowana** | Doręczone archiwa, których zawartość została wypakowana. |
| **Zwroty** | Martwe linki, uszkodzone paczki i pliki, które już są w magazynie. |

Po kliknięciu bramy lub paczki po prawej pojawia się jej **etykieta**, z numerem, celem, wagą, przewoźnikiem i odcinkiem ostemplowanym ostatnimi etapami.

## Co oznacza każdy etap

| Etap | Co się dzieje |
| --- | --- |
| **Na rampie** | Paczka czeka na wolną bramę. |
| **Odebrana** | Fret szuka najlepszej trasy dla tego pliku. |
| **W drodze** | Plik jest pobierany. |
| **Zatrzymana na odprawie** | Hosting wymusza oczekiwanie: paczka sama wyrusza ponownie o podanej godzinie. |
| **Nieudane doręczenie** | Zawiodła sieć lub serwer: Fret sam próbuje ponownie, w coraz dłuższych odstępach. |
| **Wstrzymana na rampie** | Paczka czeka na coś od Państwa; jej powód mówi, na co. |
| **Kontrola przy odbiorze** | Fret sprawdza rozmiar pliku, który dotarł. |
| **Doręczona** | Plik jest w magazynie. |
| **Zwrot do nadawcy** | Link jest martwy lub dostęp został odmówiony. |
| **Uszkodzona paczka** | Rozmiar nie zgadza się po dotarciu. |

Co zrobić, gdy paczka jest wstrzymana, opisuje strona [Pytania i rozwiązywanie problemów](/pl/guide/faq).

## Działania na paczce

**Otwórz paczkę** pokazuje jej stronę: kawałki pobierane obok siebie, historię podróży i dostępne działania.

| Przycisk | Skutek |
| --- | --- |
| **Wstrzymaj na rampie** | Odkłada paczkę na bok; w drodze zachowuje to, co już odebrała. |
| **Zwolnij** | Odstawia ją na rampę: wznawia tam, gdzie się zatrzymała. |
| **Odeślij na rampę** | Daje jej nową szansę, od razu. |
| **Zdejmij z rampy** | Dla doręczonej paczki: opuszcza rampę, plik zostaje w magazynie. |

Dla całej przesyłki **Przesuń na początek** sprawia, że wyjedzie przed innymi przesyłkami o tym samym priorytecie.

## Zamykanie rampy

**Zamknij rampę**, pod listami, zatrzymuje wszystkie wysyłki: paczki w drodze wracają na rampę, zachowując to, co odebrały, i wznawiają, gdy kliknie się **Otwórz rampę**. Zerwanie, restart czy aktualizacja działają tak samo: nic nie ginie.

## Godziny pracy rampy

W **Ustawienia › Godziny pracy rampy** można zaplanować przedziały na każdy tydzień. Każdy przedział ma dni, godzinę początku i końca oraz działanie:

| Działanie | W trakcie przedziału |
| --- | --- |
| **Przedział nocny** | Mogą wyjeżdżać przesyłki **Nocna**. |
| **Zmniejsz skrajnię** | Prędkość rampy jest ograniczona do wybranej wartości. |
| **Zamknij rampę** | Nic nie wyjeżdża. |

Przedział, który kończy się przed początkiem, trwa przez północ: `22:00 → 06:00` obejmuje noc. Zmiany obowiązują po kliknięciu **Zapisz godziny**.

> **Przykład** Aby w ciągu dnia łącze było wolne: od poniedziałku do piątku, od 08:00 do 19:00, **Zmniejsz skrajnię** do 2 MB/s.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://opalehq.github.io/fret/use/dock/">Rampa</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Godziny pracy rampy</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Stany</a></p></div>
