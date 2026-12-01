---
title: Przewoźnicy i konta
description: Dodanie usługi debrid lub konta premium oraz to, jak Fret wybiera trasę.
order: 4
---

Fret odbiera pliki z dwóch rodzajów usług:

- **przewoźnicy** to same hostingi: 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer;
- **spedytorzy** to usługi debrid, AllDebrid i Real-Debrid: w ramach subskrypcji odblokowują linki wielu hostingów i dostarczają je z pełną prędkością.

Każdy inny link `http` lub `https` jest pobierany bez zmian, jako **link bezpośredni**. Ekran **Przewoźnicy** pokazuje je wszystkie, ze stanem Państwa kont.

## Jak Fret wybiera trasę

Gdy paczka wyrusza, Fret próbuje w tej kolejności:

1. **Państwa spedytorów**, którzy obsługują hosting linku;
2. **Państwa konta premium** w tym hostingu;
3. **trybu darmowego** hostingu, jeśli go ma;
4. **samego linku**, gdy żaden przewoźnik go nie zna.

Gdy trasa zawodzi z powodu konta (odrzucony klucz, wyczerpany limit), Fret sam przechodzi do następnej. Gdy problemem jest sam plik (martwy link, błędne hasło), zatrzymuje się: inna trasa dostałaby tę samą odpowiedź.

## Dodanie konta

Na ekranie **Przewoźnicy** proszę kliknąć usługę, wpisać klucz lub dane logowania, a potem **Dodaj**. Fret od razu sprawdza je w usłudze, a następnie co 12 godzin.

| Usługa | Co jest potrzebne | Gdzie to znaleźć |
| --- | --- | --- |
| AllDebrid | Klucz API | Na alldebrid.com, w sekcji „API keys” konta. |
| Real-Debrid | Token API | Na real-debrid.com/apitoken. |
| 1fichier | Klucz API | W ustawieniach konta (dla subskrybentów). Bez klucza: tryb darmowy. |
| Rapidgator | Login i hasło | Te same co do konta Rapidgator. |
| Pixeldrain | Klucz API, opcjonalny | Na pixeldrain.com/user/api_keys. Bez klucza: tryb darmowy. |

MEGA, Google Drive, Dropbox, MediaFire i WeTransfer nie wymagają konta: Fret pobiera ich publiczne linki.

Klucze są szyfrowane na serwerze i nigdy więcej nie są pokazywane w całości, tylko ich cztery ostatnie znaki. **Zastąp** zmienia klucz, **Usuń** go kasuje, **Sprawdź** od razu go testuje, a **Wyłącz** zachowuje go bez używania.

## Stan kont

| Stempel | Znaczenie | Używane do pobierania |
| --- | --- | --- |
| **Zatwierdzone** | Ważne konto premium. | Tak |
| **Do sprawdzenia** | Zapisane, jeszcze niesprawdzone. | Tak |
| **Nie premium** | Ważny klucz, ale bez subskrypcji. | Nie |
| **Wygasło** | Subskrypcja się skończyła. | Nie |
| **Odrzucone** | Usługa odrzuca klucz lub hasło. | Nie |
| **Nieosiągalne** | Sprawdzenie się nie powiodło (usługa nie działa, sieć). | Jeśli przy ostatnim sprawdzeniu było premium |
| **Wyłączone** | Odłożone przyciskiem **Wyłącz**. | Nie |

Gdy usługa odrzuci klucz w trakcie pobierania, konto od razu staje się **Odrzucone**. Gdy zgłosi wyczerpany limit, konto zostaje odłożone na godzinę. W obu przypadkach paczka przechodzi na następną trasę.

## Tryb darmowy

Bez subskrypcji niektóre hostingi przyjmują tylko kilka paczek naraz: jedną dla 1fichier, MEGA i Rapidgator, dwie dla Pixeldrain. Ich pozostałe paczki czekają na swoją kolej, nie blokując reszty rampy. Zatwierdzony spedytor lub konto premium znosi ten limit.

Niektóre hostingi wymuszają też oczekiwanie przed każdym darmowym pobraniem: paczka jest wtedy **Zatrzymana na odprawie** do podanej godziny, a potem sama wyrusza ponownie.

> **Rapidgator** W trybie darmowym Rapidgator wymaga captcha, której Fret nie rozwiązuje: jego linki czekają na konto lub spedytora, który go obsługuje.

<div class="more"><b>Więcej informacji</b><p>Dokumentacja techniczna (po angielsku), ze szczegółami i ustawieniami zaawansowanymi: <a href="https://opalehq.github.io/fret/use/carriers/">Przewoźnicy i spedytorzy</a> · <a href="https://opalehq.github.io/fret/reference/services/">Obsługiwane usługi</a></p></div>
