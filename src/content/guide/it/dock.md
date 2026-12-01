---
title: Seguire i pacchi in banchina
description: Le tappe di ogni pacco, le porte, la velocità, gli orari della banchina.
order: 3
---

**La banchina** è la schermata principale di Fret: tutto ciò che aspetta, viaggia o è appena arrivato. Si aggiorna in diretta, non c’è niente da ricaricare.

## Leggere la banchina

Il titolo dice ciò che conta in questo momento: «4 pacchi in transito.», «2 pacchi in banchina.»… Sotto, una riga indica la velocità totale, le porte libere e l’ora prevista dell’ultimo arrivo.

La prima sezione della lista, **Alle porte**, mostra le porte della banchina: ogni porta porta un pacco alla volta, con il suo avanzamento e il tempo rimanente. Una porta libera resta nella lista, attenuata, **in attesa di un pacco**.

Gli altri pacchi sono ordinati per tappa:

| Lista | Pacchi |
| --- | --- |
| **In banchina** | In attesa di una porta, trattenuti, o in attesa di un nuovo tentativo. |
| **In transito** | Ritirati, fermi in dogana, in controllo o in spacchettamento. |
| **Consegnato** | Arrivati in magazzino. |
| **Spacchettato** | Archivi consegnati il cui contenuto è stato estratto. |
| **Resi** | Link morti, pacchi danneggiati e file già in magazzino. |

Clicchi su una porta o su un pacco: la sua **etichetta** compare a destra, con il numero, la destinazione, il peso, il vettore e un tagliando timbrato con le sue ultime tappe.

## Cosa significa ogni tappa

| Tappa | Cosa succede |
| --- | --- |
| **In banchina** | Il pacco aspetta una porta libera. |
| **Ritirato** | Fret cerca il percorso migliore per questo file. |
| **In transito** | Il file è in download. |
| **Fermo in dogana** | L’hoster impone un’attesa: il pacco riparte da solo all’ora indicata. |
| **Consegna mancata** | La rete o il server hanno ceduto: Fret riprova da solo, a intervalli sempre più lunghi. |
| **Trattenuto in banchina** | Il pacco aspetta qualcosa da Lei; il suo motivo dice cosa. |
| **Controllo all’arrivo** | Fret verifica la dimensione del file arrivato. |
| **Consegnato** | Il file è in magazzino. |
| **Reso al mittente** | Il link è morto o l’accesso è negato. |
| **Pacco danneggiato** | La dimensione non corrisponde all’arrivo. |

Cosa fare quando un pacco è trattenuto è spiegato in [Domande e risoluzione dei problemi](/it/guide/faq).

## Agire su un pacco

**Apri il pacco** mostra la sua pagina: i suoi pezzi che scaricano uno accanto all’altro, lo storico del suo viaggio e le sue azioni.

| Pulsante | Effetto |
| --- | --- |
| **Trattieni in banchina** | Mette da parte il pacco; in transito, conserva ciò che ha già ricevuto. |
| **Sblocca** | Lo rimette in banchina: riprende da dove si era fermato. |
| **Rimanda in banchina** | Gli dà una nuova possibilità, subito. |
| **Togli dalla banchina** | Per un pacco consegnato: lascia la banchina, il file resta in magazzino. |

Per un’intera spedizione, **Porta in testa** la fa partire prima delle altre spedizioni con la stessa priorità.

## Chiudere la banchina

**Chiudi la banchina**, sotto le liste, ferma ogni partenza: i pacchi in transito tornano in banchina conservando ciò che hanno ricevuto, e riprendono quando clicca su **Apri la banchina**. Un’interruzione, un riavvio o un aggiornamento hanno lo stesso effetto: non si perde nulla.

## Orari della banchina

In **Impostazioni › Orari della banchina**, può programmare fasce ogni settimana. Ogni fascia ha i suoi giorni, l’ora di inizio e di fine, e un’azione:

| Azione | Durante la fascia |
| --- | --- |
| **Fascia notturna** | Le spedizioni **Notturno** possono partire. |
| **Riduci la sagoma** | La velocità della banchina è limitata al valore scelto. |
| **Chiudi la banchina** | Non parte nulla. |

Una fascia che finisce prima di iniziare scavalca la mezzanotte: `22:00 → 06:00` copre la notte. Le modifiche si applicano dopo **Salva gli orari**.

> **Esempio** Per lasciare libera la connessione durante il giorno: dal lunedì al venerdì, dalle 08:00 alle 19:00, **Riduci la sagoma** a 2 MB/s.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://opalehq.github.io/fret/use/dock/">La banchina</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Orari della banchina</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Stati</a></p></div>
