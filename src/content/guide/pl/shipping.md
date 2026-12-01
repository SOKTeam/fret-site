---
title: Wysyłanie plików
description: Wklejanie linków, sprawdzenie przesyłki przed wysyłką, wybór folderu i priorytetu.
order: 2
---

**Przesyłka** łączy linki, które podróżują razem: ten sam folder, ten sam priorytet, to samo hasło. Każdy link staje się **paczką**. Ekran otwiera się przyciskiem **Nowa przesyłka** pod listami rampy albo klawiszem <kbd>N</kbd> z dowolnego ekranu.

## Wklejanie linków

Proszę wkleić linki w pole **Linki do wysłania**. Pole przyjmuje dowolny tekst:

- każdy link `http` lub `https` staje się paczką, w kolejności tekstu;
- link wklejony dwa razy liczy się tylko raz;
- reszta (słowa, inne rodzaje linków) jest pomijana, a Fret podaje, ile fragmentów pominął.

Przesyłka może zawierać do 1000 linków.

## Sprawdzenie przed wysyłką

Niecałą sekundę po zakończeniu pisania Fret pyta przewoźnika każdego linku. Każdy wiersz pokazuje nazwę pliku, przewoźnika, wagę i dostępność: **Dostępna**, **Nie znaleziono** (paczka zostanie pominięta) lub **Przy wysyłce** (link jest sprawdzany przy wysyłce).

To sprawdzenie jest tylko podglądem: nawet jeśli się nie uda, można wysłać.

## Przygotowanie przesyłki

Pod linkami są cztery pola, wszystkie opcjonalne:

| Pole | Do czego służy |
| --- | --- |
| **Nazwa przesyłki** | Puste: nazwa pliku przy jednym linku, w przeciwnym razie „Przesyłka z 3 paczkami”. |
| **Hasło** | Do chronionych linków (1fichier, MediaFire, WeTransfer lub przez spedytora) i do archiwów do rozpakowania. |
| **Magazyn** | Folder wewnątrz folderu pobierania, na przykład `series/doc`. Puste: katalog główny. |
| **Priorytet** | **Standard**, **Ekspres** lub **Nocna**, patrz niżej. |

Po prawej **podgląd etykiety** pokazuje przesyłkę tak, jak wyjedzie: folder, łączną wagę, przewoźników i priorytet. Proszę kliknąć **Wyślij 3 paczki** albo nacisnąć <kbd>Cmd</kbd> + <kbd>Enter</kbd> (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>) w polu linków.

## Priorytety

| Priorytet | Kiedy paczki wyjeżdżają |
| --- | --- |
| **Standard** | Po kolei, w kolejności przesyłek. |
| **Ekspres** | Przed wszystkimi innymi, przy następnej wolnej bramie. |
| **Nocna** | W przedziale nocnym [godzin pracy rampy](/pl/guide/dock). Bez przedziału nocnego, po wszystkich innych. |

Trwający transfer nigdy nie jest przerywany, by zrobić miejsce: priorytet decyduje tylko o tym, kto zajmie **następną** wolną bramę. Priorytet przesyłki można zmienić później, na stronie dowolnej z jej paczek.

## Linki do folderów

Link do folderu z MEGA, Google Drive, MediaFire lub Pixeldrain to **przesyłka zbiorcza**: przy wysyłce Fret ją otwiera i zastępuje jedną paczką na plik, w tej samej przesyłce. Drzewo folderu jest odtwarzane w magazynie. Folder może zawierać do 1000 plików.

## Link już znany

Fret nigdy nie pobiera dwa razy tego samego. Link, który jest już na rampie lub został już doręczony, albo plik, który już istnieje w folderze docelowym, staje się paczką **Już w magazynie** na liście **Zwroty**. Nic nie zostaje nadpisane.

Aby pobrać go ponownie, należy najpierw usunąć istniejący plik lub zmienić jego nazwę, a potem otworzyć paczkę i kliknąć **Odeślij na rampę**.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://opalehq.github.io/fret/use/new-shipment/">Nowa przesyłka</a> · <a href="https://opalehq.github.io/fret/use/command-line/">Wiersz poleceń</a></p></div>
