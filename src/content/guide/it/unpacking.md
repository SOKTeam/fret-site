---
title: Spacchettamento
description: Archivi che si aprono da soli, password, e cosa fare quando fallisce.
order: 6
---

Quando un pacco consegnato è un archivio, Fret lo **spacchetta** nella stessa cartella, appena tutti i suoi volumi sono arrivati. Il pacco passa allora nella lista **Spacchettato** della banchina.

## Archivi supportati

| Formato | Nomi riconosciuti | Con password |
| --- | --- | --- |
| ZIP | `nome.zip` | No: gli ZIP cifrati vengono rifiutati |
| RAR, RAR5 | `nome.rar`, o in volumi `nome.part1.rar`, `nome.part2.rar`… o `nome.r00`, `nome.r01`… | Sì |
| 7z | `nome.7z`, o in volumi `nome.7z.001`, `nome.7z.002`… | Sì |

Un archivio in più volumi viene spacchettato una sola volta, dal primo, quando **tutti** i suoi volumi sono consegnati. Prima viene aperto al riparo dalla vista, in una cartella nascosta, poi depositato in una volta: non vedrà mai un file estratto a metà.

## Password

Fret prova, in ordine:

1. la **password della spedizione**, indicata nella nuova spedizione;
2. le Sue **password salvate**, in **Impostazioni › Ritiro e spacchettamento**, una per riga;
3. nessuna password.

Vince la prima che apre l’archivio.

## Opzioni

In **Impostazioni › Ritiro e spacchettamento**:

- **Spacchettamento automatico**, attivo per impostazione predefinita: spacchettare appena un archivio è completo. Disattivato, gli archivi restano come sono finché non lo chiede Lei.
- **Butta le scatole**, disattivato per impostazione predefinita: eliminare l’archivio e i suoi volumi dopo uno spacchettamento **riuscito**. Uno spacchettamento fallito non elimina mai nulla.

## Quando lo spacchettamento fallisce

Il pacco resta **Consegnato**, e la sua pagina mostra **Spacchettamento in sospeso** con il motivo:

| Motivo | Cosa fare |
| --- | --- |
| Password mancante o errata | La scriva in **Password dell’archivio**, poi **Spacchetta**. |
| Volume mancante | Verifichi che ogni volume faccia parte della spedizione, poi **Spacchetta**. |
| ZIP cifrato | Fret non può aprirlo: lo spacchetti Lei. |
| Archivio danneggiato | Il pacco diventa **Pacco danneggiato**: **Rimanda in banchina** lo scarica di nuovo. |

La password che scrive diventa la password della spedizione. La stessa azione esiste in magazzino: **Spacchetta di nuovo**.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://sokteam.github.io/fret/use/unpacking/">Spacchettamento</a></p></div>
