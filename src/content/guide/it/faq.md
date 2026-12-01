---
title: Domande e risoluzione dei problemi
description: Risposte alle domande frequenti, e cosa fare quando un pacco non parte o non arriva.
order: 9
---

## In generale

### Fret è gratuito?

Sì. Fret è software libero, il suo codice è aperto, con licenza AGPL-3.0. Non esiste una versione a pagamento né un account da creare.

### Mi serve un servizio debrid?

No. Senza, Fret passa dai Suoi account premium, dalla modalità gratuita degli hoster o dal link diretto. Con AllDebrid o Real-Debrid, apre in più tutti gli hoster del Suo abbonamento.

### Fret gestisce torrent o captcha?

No. Fret si occupa di download diretti: torrent e link magnet non sono previsti, e non risolve i captcha. Un hoster che ne chiede uno, come Rapidgator in modalità gratuita, passa da un account o da uno spedizioniere.

### Possono usarlo più persone?

Fret è fatto per una persona: una sola password protegge tutta la banchina. Più dispositivi possono accedere con quella password.

### Cosa succede se Fret si riavvia nel mezzo di un download?

Non si perde nulla. I pacchi in transito riprendono esattamente da dove erano, purché il server d’origine accetti di inviare il resto del file. Altrimenti il pacco ricomincia da capo, piuttosto che rischiare un file danneggiato.

### Come aggiorno Fret?

Con Docker Compose, due comandi: `docker compose pull`, poi `docker compose up -d`. Le Sue impostazioni e le Sue spedizioni vengono conservate, e i trasferimenti in corso riprendono.

## Un pacco non parte o non arriva

Fret riconosce ogni problema e agisce da solo quando può. Apra il pacco: il suo **motivo** dice cosa succede.

| Cosa vede | Perché | Cosa fare |
| --- | --- | --- |
| **Consegna mancata** | Interruzione di rete o server sovraccarico. | Niente: Fret riprova da solo, a intervalli sempre più lunghi. Dopo 5 tentativi il pacco viene trattenuto; **Sblocca** lo rimette in viaggio. |
| **Fermo in dogana** | L’hoster impone un’attesa in modalità gratuita. | Niente: il pacco riparte da solo all’ora indicata. |
| **Reso al mittente** | Il link è morto, o l’accesso è negato. | Controlli il link. Se torna disponibile, **Rimanda in banchina**. |
| **Trattenuto in banchina**, password | Il link è protetto. | Elimini il pacco e spedisca di nuovo il link con la password giusta. |
| **Trattenuto in banchina**, solo abbonati | Il file richiede un account premium. | Aggiunga un account o uno spedizioniere, poi **Sblocca**. |
| **Trattenuto in banchina**, chiave rifiutata o quota | Il Suo account è stato rifiutato. | Fret ha già provato gli altri percorsi. Corregga l’account in **Vettori**, poi **Sblocca**. |
| **Pacco danneggiato** | La dimensione non corrisponde all’arrivo. | **Rimanda in banchina** lo scarica di nuovo, dall’inizio. |
| **Già in magazzino** | Il file esiste già. | Niente è stato sovrascritto. Per scaricarlo di nuovo, elimini o rinomini quello vecchio, poi **Rimanda in banchina**. |

## Altri problemi

### Non parte niente dalla banchina

Guardi la riga sopra il titolo: **BANCHINA CHIUSA** significa che la banchina è stata chiusa a mano o dagli **orari della banchina**. La riapra con **Apri la banchina**, o controlli le Sue fasce nelle impostazioni. Verifichi anche che le spedizioni **Notturno** non stiano semplicemente aspettando la loro fascia.

### Tutto è lento

Guardi la **sagoma** nelle impostazioni e negli orari della banchina: si applica il limite più basso. In modalità gratuita, un hoster può anche limitare la velocità o accettare un solo pacco alla volta.

### L’interfaccia mostra «Connessione persa»

Fret non risponde più: si sta riavviando, o la rete è caduta. L’interfaccia si riconnette da sola appena torna, e la banchina si ricarica.

### Ho dimenticato la password

La pagina [Troubleshooting](https://opalehq.github.io/fret/operate/troubleshooting/) della documentazione spiega come cancellarla dal server. Fret Le chiede allora una nuova password, come al primo avvio: le Sue spedizioni, i Suoi account e i Suoi token vengono conservati.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://opalehq.github.io/fret/reference/statuses/">Stati</a> · <a href="https://opalehq.github.io/fret/operate/troubleshooting/">Risoluzione dei problemi</a> · <a href="https://opalehq.github.io/fret/operate/upgrading/">Aggiornamento</a></p></div>
