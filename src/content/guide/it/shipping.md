---
title: Spedire file
description: Incollare link, controllare la spedizione prima della partenza, sceglierne la cartella e la priorità.
order: 2
---

Una **spedizione** raggruppa link che viaggiano insieme: stessa cartella, stessa priorità, stessa password. Ogni link diventa un **pacco**. Apra la schermata con **Nuova spedizione**, sotto le liste della banchina, o prema <kbd>N</kbd> da qualsiasi schermata.

## Incollare i link

Incolli i Suoi link in **Link da spedire**. Il campo accetta qualsiasi testo:

- ogni link `http` o `https` diventa un pacco, nell’ordine del testo;
- un link incollato due volte conta una volta sola;
- il resto (parole, altri tipi di link) viene ignorato, e Fret dice quanti frammenti ha scartato.

Una spedizione può contenere fino a 1000 link.

## Il controllo prima della partenza

Meno di un secondo dopo che ha smesso di scrivere, Fret interroga il vettore di ogni link. Ogni riga mostra il nome del file, il suo vettore, il suo peso e la sua disponibilità: **Disponibile**, **Introvabile** (il pacco verrà escluso) o **Alla partenza** (il link viene verificato alla partenza).

Questo controllo è solo un’anteprima: anche se fallisce, può spedire.

## Preparare la spedizione

Sotto i link, quattro campi, tutti facoltativi:

| Campo | A cosa serve |
| --- | --- |
| **Nome della spedizione** | Vuoto: il nome del file per un solo link, altrimenti «Spedizione di 3 pacchi». |
| **Password** | Per i link protetti (1fichier, MediaFire, WeTransfer, o tramite uno spedizioniere) e per gli archivi da spacchettare. |
| **Magazzino** | Una cartella dentro la Sua cartella dei download, come `series/doc`. Vuoto: la radice. |
| **Priorità** | **Standard**, **Express** o **Notturno**, vedi sotto. |

A destra, l’**anteprima dell’etichetta** mostra la spedizione così come partirà: la cartella, il peso totale, i vettori e la priorità. Clicchi su **Spedisci 3 pacchi**, o prema <kbd>Cmd</kbd> + <kbd>Enter</kbd> (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>) nel campo dei link.

## Priorità

| Priorità | Quando partono i pacchi |
| --- | --- |
| **Standard** | Al loro turno, nell’ordine delle spedizioni. |
| **Express** | Prima di tutti gli altri, alla prossima porta libera. |
| **Notturno** | Durante la fascia notturna degli [orari della banchina](/it/guide/dock). Senza fascia notturna, dopo tutti gli altri. |

Un trasferimento in corso non viene mai interrotto per fare spazio: la priorità decide solo chi prende la **prossima** porta libera. Può cambiare la priorità di una spedizione più tardi, dalla pagina di uno qualsiasi dei suoi pacchi.

## Link di cartelle

Un link di cartella di MEGA, Google Drive, MediaFire o Pixeldrain è un **collettame**: alla partenza, Fret lo apre e lo sostituisce con un pacco per file, nella stessa spedizione. La struttura della cartella viene ricostruita in magazzino. Una cartella può contenere fino a 1000 file.

## Un link già noto

Fret non scarica mai due volte la stessa cosa. Un link già in banchina o già consegnato, o un file che esiste già nella cartella di destinazione, diventa un pacco **Già in magazzino**, nella lista **Resi**. Niente viene sovrascritto.

Per scaricarlo di nuovo, prima elimini o rinomini il file esistente, poi apra il pacco e clicchi su **Rimanda in banchina**.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://sokteam.github.io/fret/use/new-shipment/">Nuova spedizione</a> · <a href="https://sokteam.github.io/fret/use/command-line/">Riga di comando</a></p></div>
