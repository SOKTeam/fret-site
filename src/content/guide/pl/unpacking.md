---
title: Rozpakowywanie
description: Archiwa otwierane automatycznie, hasła i co zrobić, gdy coś się nie uda.
order: 6
---

Gdy doręczona paczka jest archiwum, Fret je **rozpakowuje** w tym samym folderze, gdy tylko dotrą wszystkie jego części. Paczka przechodzi wtedy na listę **Rozpakowana** na rampie.

## Obsługiwane archiwa

| Format | Rozpoznawane nazwy | Z hasłem |
| --- | --- | --- |
| ZIP | `nazwa.zip` | Nie: zaszyfrowane pliki ZIP są odrzucane |
| RAR, RAR5 | `nazwa.rar` lub w częściach `nazwa.part1.rar`, `nazwa.part2.rar`… albo `nazwa.r00`, `nazwa.r01`… | Tak |
| 7z | `nazwa.7z` lub w częściach `nazwa.7z.001`, `nazwa.7z.002`… | Tak |

Archiwum wieloczęściowe jest rozpakowywane raz, od pierwszej części, gdy **wszystkie** jego części zostaną doręczone. Najpierw otwiera się je z dala od oczu, w ukrytym folderze, a potem odkłada naraz: nigdy nie widać pliku wypakowanego do połowy.

## Hasła

Fret próbuje po kolei:

1. **hasła przesyłki**, podanego w nowej przesyłce;
2. **zapisanych haseł**, w **Ustawienia › Odbiór i rozpakowywanie**, po jednym w wierszu;
3. braku hasła.

Wygrywa pierwsze, które otworzy archiwum.

## Opcje

W **Ustawienia › Odbiór i rozpakowywanie**:

- **Automatyczne rozpakowywanie**, domyślnie włączone: rozpakowuje, gdy tylko archiwum jest kompletne. Wyłączone: archiwa zostają bez zmian, dopóki Państwo o to nie poproszą.
- **Wyrzucaj kartony**, domyślnie wyłączone: usuwa archiwum i jego części po **udanym** rozpakowaniu. Nieudane rozpakowanie nigdy niczego nie usuwa.

## Gdy rozpakowanie się nie uda

Paczka pozostaje **Doręczona**, a jej strona pokazuje **Rozpakowanie w toku** z powodem:

| Powód | Co zrobić |
| --- | --- |
| Brak hasła lub błędne hasło | Wpisać je w **Hasło do archiwum**, potem **Rozpakuj**. |
| Brakująca część | Sprawdzić, czy każda część należy do przesyłki, potem **Rozpakuj**. |
| Zaszyfrowany ZIP | Fret nie może go otworzyć: trzeba rozpakować go samodzielnie. |
| Uszkodzone archiwum | Paczka staje się **Uszkodzona paczka**: **Odeślij na rampę** pobiera ją ponownie. |

Wpisane hasło staje się hasłem przesyłki. To samo działanie istnieje w magazynie: **Rozpakuj ponownie**.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://sokteam.github.io/fret/use/unpacking/">Rozpakowywanie</a></p></div>
