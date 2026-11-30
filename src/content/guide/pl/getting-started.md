---
title: Pierwsze kroki
description: Od instalacji do pierwszego doręczonego pliku, w około dziesięć minut.
order: 1
---

## Co jest potrzebne

- **Komputer, który pozostaje włączony** podczas pobierania: serwer, NAS, Raspberry Pi lub Państwa komputer.
- **Docker** na tym komputerze. Na Linuksie wystarczy też sam program.
- **Linki** do plików, które chcą Państwo pobrać.

## Instalacja Fret

Na wybranym komputerze proszę otworzyć terminal i uruchomić to polecenie:

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/sokteam/fret:latest
```

Fret startuje i uruchamia się ponownie sam razem z komputerem. Jeśli NAS ma interfejs do Dockera, można utworzyć kontener tam, bez terminala, z tymi samymi ustawieniami: obraz `ghcr.io/sokteam/fret:latest`, port `8080` i dwa foldery `/data` oraz `/downloads`.

> **Dobrze wiedzieć** Pliki trafiają do folderu zamontowanego pod `/downloads`. Aby znaleźć je bezpośrednio na swoim komputerze, należy zamontować tam jeden ze swoich folderów: strona [Installation](https://sokteam.github.io/fret/guide/installation/) dokumentacji pokazuje, jak to zrobić.

## Otwarcie rampy

W przeglądarce proszę otworzyć `http://localhost:8080` albo adres komputera z dopiskiem `:8080`, jeśli Fret działa gdzie indziej, na przykład `http://192.168.1.20:8080`.

Przy pierwszej wizycie Fret pokazuje ekran **Pierwsze uruchomienie**. Proszę wybrać hasło o długości co najmniej 8 znaków, potwierdzić je i kliknąć **Otwórz rampę**. To hasło jest wymagane na każdym nowym urządzeniu.

Otwiera się **Rampa**: jest pusta i gotowa.

## Dodanie kont

Ten krok jest opcjonalny. Jeśli mają Państwo usługę debrid (AllDebrid, Real-Debrid) lub konto premium w hostingu (1fichier, Rapidgator, Pixeldrain), proszę otworzyć **Przewoźnicy** na górnym pasku i dodać klucz. Fret od razu go sprawdza:

| Stempel | Znaczenie |
| --- | --- |
| **Zatwierdzone** | Klucz jest ważny, Fret będzie go używał. |
| **Odrzucone** | Klucz nie został przyjęty: proszę go sprawdzić i wkleić ponownie. |

Nawet bez konta Fret pobiera już linki bezpośrednie i korzysta z trybu darmowego hostingów, które na to pozwalają.

## Wysłanie pierwszych linków

Proszę kliknąć **Nowa przesyłka** lub nacisnąć <kbd>N</kbd> i wkleić linki w pole **Linki do wysłania**. Można wkleić cały blok tekstu, na przykład wiadomość: Fret zachowuje linki i pomija resztę.

Chwilę później każdy link jest sprawdzony u swojego przewoźnika:

| Stan | Znaczenie |
| --- | --- |
| **Dostępna** | Plik jest dostępny w sieci. |
| **Nie znaleziono** | Link jest martwy: zostanie pominięty w przesyłce. |
| **Przy wysyłce** | Usługa nie podała nic z góry; link zostanie sprawdzony przy wysyłce. |

Pod linkami wszystko jest opcjonalne: nazwa przesyłki, hasło do chronionych linków lub archiwów, folder w magazynie (na przykład `series/doc`) i priorytet. Na koniec proszę kliknąć **Wyślij 3 paczki**: przycisk liczy paczki przesyłki.

## Śledzenie podróży

Wracają Państwo na rampę. Paczki czekają w **Na rampie**, a gdy zwolni się brama, zajmują ją: stają się **Odebrana**, potem **W drodze**, z prędkością i pozostałym czasem.

Po kliknięciu paczki pojawia się jej etykieta, ostemplowana na każdym etapie. **Otwórz paczkę** pokazuje szczegóły, kawałek po kawałku, i historię podróży.

Po dotarciu Fret sprawdza plik (**Kontrola przy odbiorze**), a potem oznacza go jako **Doręczona**. Jeśli to archiwum, zostaje rozpakowane, gdy tylko dotrą wszystkie jego części.

## Gdzie jest plik

Plik znajduje się w folderze pobierania, w katalogu głównym albo w folderze wybranym dla przesyłki.

Gdy wszystkie paczki przesyłki zostaną doręczone, przesyłka opuszcza rampę i trafia do **Magazynu**: 24 godziny po ostatniej paczce albo od razu po kliknięciu **Do magazynu**. Można ją tam w każdej chwili odnaleźć przez wyszukiwanie.

## Co dalej?

- [Wysyłanie plików](/pl/guide/shipping): wszystko, na co pozwala nowa przesyłka, łącznie z priorytetami i linkami do folderów.
- [Przewoźnicy i konta](/pl/guide/carriers): jak Fret wybiera najlepszą trasę dla każdego pliku.
- [Wysyłanie z przeglądarki](/pl/guide/browser): wysyłka jednym kliknięciem ze strony internetowej.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://sokteam.github.io/fret/guide/installation/">Szczegółowa instalacja</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Konfiguracja</a> · <a href="https://sokteam.github.io/fret/guide/installation/#as-a-systemd-service">Usługa systemd</a></p></div>
