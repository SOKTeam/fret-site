---
title: Ustawienia
description: Wszystkie ustawienia Fret prostymi słowami. Wszystko działa od razu, bez restartu.
order: 8
---

Ustawienia otwiera się kołem zębatym w prawym górnym rogu. Każda zmiana działa **od razu**, bez ponownego uruchamiania Fret.

## Skrajnia

**Skrajnia** to maksymalna prędkość całej rampy, dzielona między pobierania. Można wybrać proponowaną wartość, **Bez limitu** albo **inna**, by wpisać własną. Trwające pobierania od razu zwalniają lub przyspieszają.

> **Dobrze wiedzieć** Aby zostawić miejsce na łączu, warto wybrać skrajnię nieco poniżej przepustowości. [Godziny pracy rampy](/pl/guide/dock) mogą też obniżać ją tylko o określonych porach.

## Bramy rampy

- **Bramy rampy**: ile paczek podróżuje jednocześnie, od 1 do 12. Domyślnie: 3.
- **Segmenty na paczkę**: na ile kawałków naraz pobierany jest duży plik, od 1 do 16. Domyślnie: 4. Niektóre usługi przyjmują mniej.
- **Rampa otwarta**: wyłączona, nic nie wyjeżdża, a paczki w drodze wracają na rampę, zachowując to, co odebrały.

## Godziny pracy rampy

Tygodniowe przedziały, by zamknąć rampę, zmniejszyć skrajnię lub otworzyć przedział przesyłek **Nocna**. Patrz [Śledzenie paczek na rampie](/pl/guide/dock).

## Odkładaj doręczone przesyłki

Jak długo w pełni doręczona przesyłka zostaje na rampie, zanim trafi do [magazynu](/pl/guide/warehouse): 1 godzina, 6 godzin, 1 dzień (domyślnie), 3 dni, 7 dni albo **Nigdy**.

## Odbiór i rozpakowywanie

- **Odbiór (Click'n'Load)**: przyjmowanie linków ze stron i rozszerzeń. Patrz [Wysyłanie z przeglądarki](/pl/guide/browser).
- **Potwierdzaj odebrane przesyłki**: odebrane przesyłki czekają na rampie na Państwa zgodę. Domyślnie włączone i najlepiej tak zostawić.
- **Automatyczne rozpakowywanie** i **Wyrzucaj kartony**: patrz [Rozpakowywanie](/pl/guide/unpacking).
- **Zapisane hasła**: po jednym w wierszu, próbowane po haśle przesyłki.

## Wygląd

Te ustawienia dotyczą tylko **tej przeglądarki**:

- **Motyw**: **Rampa nocą** (ciemny), **Rampa za dnia** (jasny) lub **Auto**, by podążać za systemem;
- **Język**: domyślnie język przeglądarki.

## Dostęp do rampy

**Zmień hasło**: należy wpisać obecne, a potem nowe, o długości co najmniej 8 znaków. Każde urządzenie musi zalogować się ponownie, również to.

## Tokeny API

Tokeny pozwalają wierszowi poleceń i skryptom korzystać z Fret bez przeglądarki. Proszę nadać tokenowi nazwę, kliknąć **Utwórz**, a potem **Kopiuj**: token jest pokazywany **tylko raz**. **Unieważnij** go usuwa, a skrypty, które go używały, od razu tracą dostęp.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://opalehq.github.io/fret/use/settings/">Ustawienia</a> · <a href="https://opalehq.github.io/fret/operate/configuration/">Konfiguracja</a> · <a href="https://opalehq.github.io/fret/api/">API</a></p></div>
