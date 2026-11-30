---
title: Vettori e account
description: Aggiungere un servizio debrid o un account premium, e capire come Fret sceglie il percorso.
order: 4
---

Fret va a prendere i Suoi file presso due tipi di servizi:

- i **vettori** sono gli hoster stessi: 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer;
- gli **spedizionieri** sono i servizi debrid, AllDebrid e Real-Debrid: con un abbonamento, sbloccano i link di molti hoster e li consegnano a piena velocità.

Qualsiasi altro link `http` o `https` viene scaricato così com’è, come **link diretto**. La schermata **Vettori** li mostra tutti, con lo stato dei Suoi account.

## Come Fret sceglie il percorso

Quando un pacco parte, Fret prova in questo ordine:

1. **i Suoi spedizionieri** che supportano l’hoster del link;
2. **il Suo account premium** presso quell’hoster;
3. **la modalità gratuita** dell’hoster, quando ne ha una;
4. **il link stesso**, quando nessun vettore lo conosce.

Quando un percorso fallisce per colpa dell’account (chiave rifiutata, quota esaurita), Fret passa da solo al successivo. Quando il problema è il file stesso (link morto, password errata), si ferma: un altro percorso otterrebbe la stessa risposta.

## Aggiungere un account

Nella schermata **Vettori**, clicchi sul servizio, inserisca la chiave o le credenziali, poi **Aggiungi**. Fret le verifica subito presso il servizio, poi ogni 12 ore.

| Servizio | Cosa serve | Dove trovarlo |
| --- | --- | --- |
| AllDebrid | Chiave API | Su alldebrid.com, nella sezione «API keys» del Suo account. |
| Real-Debrid | Token API | Su real-debrid.com/apitoken. |
| 1fichier | Chiave API | Nelle impostazioni del Suo account (abbonati). Senza chiave: modalità gratuita. |
| Rapidgator | Nome utente e password | Quelli del Suo account Rapidgator. |
| Pixeldrain | Chiave API, facoltativa | Su pixeldrain.com/user/api_keys. Senza chiave: modalità gratuita. |

MEGA, Google Drive, Dropbox, MediaFire e WeTransfer non richiedono account: Fret scarica i loro link pubblici.

Le Sue chiavi sono cifrate sul server e non vengono mai più mostrate per intero, solo gli ultimi quattro caratteri. **Sostituisci** cambia una chiave, **Rimuovi** la cancella, **Prova** la verifica subito e **Disattiva** la conserva senza usarla.

## Lo stato dei Suoi account

| Timbro | Cosa significa | Usato per scaricare |
| --- | --- | --- |
| **Approvato** | Account premium valido. | Sì |
| **Da verificare** | Salvato, non ancora verificato. | Sì |
| **Non premium** | Chiave valida, ma nessun abbonamento. | No |
| **Scaduto** | L’abbonamento è terminato. | No |
| **Rifiutato** | Il servizio respinge la chiave o la password. | No |
| **Irraggiungibile** | La verifica è fallita (servizio fuori uso, rete). | Se era premium all’ultima verifica |
| **Disattivato** | Messo da parte con **Disattiva**. | No |

Quando un servizio rifiuta la chiave durante un download, l’account diventa subito **Rifiutato**. Quando segnala una quota esaurita, l’account viene messo da parte per un’ora. In entrambi i casi, il pacco passa al percorso successivo.

## Modalità gratuita

Senza abbonamento, alcuni hoster accettano solo pochi pacchi alla volta: uno per 1fichier, MEGA e Rapidgator, due per Pixeldrain. Gli altri loro pacchi aspettano il proprio turno senza bloccare il resto della banchina. Uno spedizioniere approvato o un account premium tolgono questo limite.

Alcuni hoster impongono inoltre un’attesa prima di ogni download gratuito: il pacco resta allora **Fermo in dogana** fino all’ora indicata, poi riparte da solo.

> **Rapidgator** In modalità gratuita, Rapidgator chiede un captcha, che Fret non risolve: i suoi link aspettano un account o uno spedizioniere che lo supporti.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://sokteam.github.io/fret/use/carriers/">Vettori e spedizionieri</a> · <a href="https://sokteam.github.io/fret/reference/services/">Servizi supportati</a></p></div>
