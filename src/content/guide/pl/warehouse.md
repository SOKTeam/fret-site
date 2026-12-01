---
title: Magazyn
description: Gdzie trafiają pliki, jak przesyłki są odkładane i jak je odnaleźć.
order: 7
---

**Magazyn** to dwie rzeczy:

- na dysku: **folder pobierania**, do którego doręczana jest każda paczka;
- w interfejsie: ekran **Magazyn**, czyli **rejestr** przesyłek, które dotarły, i **stan** dysku.

Rampa trzyma to, co w ruchu, magazyn to, co dotarło.

## Gdzie trafiają pliki

Każda przesyłka jest doręczana do folderu wybranego w nowej przesyłce (na przykład `series/doc`) albo do katalogu głównego. Link do folderu odtwarza własne drzewo.

Pobierany plik ma rozszerzenie `.fret`, a przy doręczeniu dostaje swoją prawdziwą nazwę. Plik, który już istnieje, **nigdy nie jest nadpisywany**: paczka jest wtedy oznaczana jako **Już w magazynie**.

## Odkładanie przesyłek

Przesyłka zostaje **odłożona**, czyli opuszcza rampę i trafia do rejestru, gdy **wszystkie** jej paczki są doręczone:

- sama, po czasie wybranym w **Ustawienia › Odkładaj doręczone przesyłki**: domyślnie 1 dzień, od 1 godziny do 7 dni, albo **Nigdy**;
- od razu, przyciskiem **Do magazynu: 2 doręczone przesyłki** na rampie albo **Do magazynu** na stronie jednej z jej paczek.

Przesyłka ze zwrotem do nadawcy lub uszkodzoną paczką zostaje na rampie, żeby była widoczna. Odłożenie niczego nie zmienia na dysku: przesyłka zmienia tylko ekran.

## Rejestr

Odłożone przesyłki są wymienione od najnowszej.

- **Szukaj w rejestrze**: słowo z nazwy przesyłki, paczki lub linku albo numer paczki, na przykład `FR-0042`.
- **Wszyscy przewoźnicy**: pokazuje tylko przesyłki jednego przewoźnika.

Po kliknięciu przesyłki pojawia się jej etykieta, z paczkami i folderem. Można wtedy:

| Działanie | Skutek |
| --- | --- |
| **Rozpakuj ponownie** | Ponownie uruchamia rozpakowywanie jej archiwów, w razie potrzeby z hasłem. |
| **Usuń z rejestru** | Przesyłka znika z rejestru; pliki zostają na dysku. |
| **Usuń pliki** | Kasuje też jej pliki z dysku. Fret prosi o potwierdzenie. |

## Stan dysku

Po prawej stronie ekranu **Twój dysk** pokazuje zajęte i wolne miejsce oraz największe foldery magazynu.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://opalehq.github.io/fret/use/warehouse/">Magazyn</a></p></div>
