---
title: Wysyłanie z przeglądarki
description: Wysyłka linków jednym kliknięciem ze strony, przez Click’n’Load, także gdy Fret działa na NAS-ie.
order: 5
---

**Odbiór** pozwala stronom internetowym i rozszerzeniom przeglądarki wysyłać linki do Fret jednym kliknięciem. Używa **Click’n’Load**, tego samego języka co JDownloader i pyLoad: wszystko, co potrafi wysłać im linki, potrafi wysłać je do Fret.

## Jak to działa

Przycisk Click’n’Load na stronie lub rozszerzenie wysyła linki na adres `127.0.0.1:9666`, czyli **do komputera, na którym działa przeglądarka**. Fret nasłuchuje na tym porcie i tworzy z nich przesyłkę, z nazwą i hasłem podanymi przez stronę.

Dla bezpieczeństwa przesyłka trafia **do poczekalni**: na górze rampy pojawia się panel **Odbiór**. **Wyślij** ją wypuszcza, **Odrzuć** ją usuwa.

> **Dlaczego to potwierdzenie?** Każda odwiedzana strona może wysyłać linki na ten port. Bez potwierdzenia te linki od razu by wyruszyły i zapełniły rampę. Można je wyłączyć w ustawieniach, ale tylko akceptując to ryzyko.

## Jeśli Fret działa na tym samym komputerze

To najprostszy przypadek: nie trzeba nic robić. Przy Dockerze wystarczy sprawdzić, czy port `9666` jest otwarty, jak w poleceniu z [Pierwszych kroków](/pl/guide/getting-started).

## Jeśli Fret działa na NAS-ie lub serwerze

Przeglądarka wysyła linki do **Państwa** komputera, a nie do NAS-a. Ten adres musi więc prowadzić do Fret. Są dwa sposoby:

- **rozszerzenie, w którym można wybrać adres** docelowy: należy wpisać adres NAS-a i port `9666`;
- **przekierowanie portu** z komputera na NAS. Strona [Collection](https://opalehq.github.io/fret/use/collection/) dokumentacji podaje polecenie.

## Jeśli nic nie dociera

- Proszę sprawdzić, czy **Odbiór (Click'n'Load)** jest włączony w **Ustawienia › Odbiór i rozpakowywanie**: tam widać adres nasłuchu.
- Jeśli na tym samym komputerze działa JDownloader lub pyLoad, zajmują już port `9666`, a Fret startuje bez odbioru. Należy je zamknąć, a potem uruchomić Fret ponownie.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://opalehq.github.io/fret/use/collection/">Odbiór</a> · <a href="https://opalehq.github.io/fret/operate/configuration/">Konfiguracja</a></p></div>
