---
title: Primi passi
description: Dall’installazione al primo file consegnato, in una decina di minuti.
order: 1
---

## Cosa Le serve

- **Una macchina che resti accesa** mentre scarica: un server, un NAS, un Raspberry Pi o il Suo computer.
- **Docker** su quella macchina. Su Linux funziona anche il solo programma.
- **I link** dei file che vuole scaricare.

## Installare Fret

Sulla macchina scelta, apra un terminale ed esegua questo comando:

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/sokteam/fret:latest
```

Fret si avvia, e si riavvia da solo con la macchina. Se il Suo NAS ha un’interfaccia per Docker, può creare il container lì, senza terminale, con gli stessi parametri: l’immagine `ghcr.io/sokteam/fret:latest`, la porta `8080` e le due cartelle `/data` e `/downloads`.

> **Buono a sapersi** I Suoi file arrivano nella cartella montata su `/downloads`. Per trovarli direttamente sulla Sua macchina, ci monti una delle Sue cartelle: la pagina [Installation](https://sokteam.github.io/fret/guide/installation/) della documentazione mostra come.

## Aprire la banchina

Nel browser, apra `http://localhost:8080`, o l’indirizzo della macchina seguito da `:8080` se Fret funziona altrove, per esempio `http://192.168.1.20:8080`.

Alla prima visita, Fret mostra la schermata **Primo avvio**. Scelga una password di almeno 8 caratteri, la confermi, poi clicchi su **Apri la banchina**. Questa password viene chiesta su ogni nuovo dispositivo.

Arriva su **La banchina**: è vuota e pronta.

## Aggiungere i Suoi account

Questo passaggio è facoltativo. Se ha un servizio debrid (AllDebrid, Real-Debrid) o un account premium presso un hoster (1fichier, Rapidgator, Pixeldrain), apra **Vettori** nella barra in alto e aggiunga la chiave. Fret la verifica subito:

| Timbro | Cosa significa |
| --- | --- |
| **Approvato** | La chiave è valida, Fret la userà. |
| **Rifiutato** | La chiave non è stata accettata: la controlli e la incolli di nuovo. |

Anche senza account, Fret scarica già i link diretti e la modalità gratuita degli hoster che la consentono.

## Spedire i primi link

Clicchi su **Nuova spedizione**, o prema <kbd>N</kbd>, e incolli i Suoi link in **Link da spedire**. Può incollare un intero blocco di testo, un messaggio per esempio: Fret tiene i link e ignora il resto.

Un momento dopo, ogni link è stato verificato presso il suo vettore:

| Stato | Cosa significa |
| --- | --- |
| **Disponibile** | Il file è online. |
| **Introvabile** | Il link è morto: verrà escluso dalla spedizione. |
| **Alla partenza** | Il servizio non ha detto nulla in anticipo; il link verrà verificato alla partenza. |

Sotto i link è tutto facoltativo: il nome della spedizione, una password per link o archivi protetti, una cartella del magazzino (per esempio `series/doc`) e la priorità. Infine clicchi su **Spedisci 3 pacchi**: il pulsante conta i pacchi della Sua spedizione.

## Seguire il viaggio

È di nuovo sulla banchina. I Suoi pacchi aspettano in **In banchina**, poi prendono una porta appena se ne libera una: diventano **Ritirato**, poi **In transito**, con la velocità e il tempo rimanente.

Clicchi su un pacco: compare la sua etichetta, timbrata a ogni tappa. **Apri il pacco** mostra i dettagli, pezzo per pezzo, e lo storico del suo viaggio.

All’arrivo, Fret controlla il file (**Controllo all’arrivo**) poi lo segna come **Consegnato**. Se è un archivio, viene spacchettato appena tutti i suoi volumi sono arrivati.

## Trovare il file

Il file si trova nella Sua cartella dei download, nella radice o nella cartella scelta per la spedizione.

Quando tutti i pacchi di una spedizione sono consegnati, la spedizione lascia la banchina per il **Magazzino**: 24 ore dopo il suo ultimo pacco, o subito se clicca su **Archivia**. La ritrova lì in qualsiasi momento con la ricerca.

## E poi?

- [Spedire file](/it/guide/shipping): tutto ciò che consente una nuova spedizione, priorità e link di cartelle compresi.
- [Vettori e account](/it/guide/carriers): come Fret sceglie il percorso migliore per ogni file.
- [Inviare dal browser](/it/guide/browser): spedire con un clic da un sito web.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://sokteam.github.io/fret/guide/installation/">Installazione dettagliata</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configurazione</a> · <a href="https://sokteam.github.io/fret/guide/installation/#as-a-systemd-service">Servizio systemd</a></p></div>
