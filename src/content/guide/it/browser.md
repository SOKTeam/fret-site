---
title: Inviare dal browser
description: Spedire link con un clic da un sito web, con Click’n’Load, anche quando Fret funziona su un NAS.
order: 5
---

Il **Ritiro** permette ai siti web e alle estensioni del browser di inviare i loro link a Fret con un clic. Parla **Click’n’Load**, la stessa lingua di JDownloader e pyLoad: tutto ciò che può inviare link a loro può inviarli a Fret.

## Come funziona

Un pulsante Click’n’Load su una pagina, o un’estensione, invia i suoi link all’indirizzo `127.0.0.1:9666`, cioè **al computer su cui funziona il browser**. Fret ascolta su questa porta e ne fa una spedizione, con il nome e la password forniti dal sito.

Per sicurezza, la spedizione arriva **in attesa**: in cima alla banchina compare un riquadro **Ritiro**. **Spedisci** la fa partire, **Rifiuta** la elimina.

> **Perché questa conferma?** Qualsiasi pagina che visita può inviare link a questa porta. Senza conferma, quei link partirebbero subito e riempirebbero la Sua banchina. Può disattivarla nelle impostazioni, ma solo se accetta questo rischio.

## Se Fret funziona sullo stesso computer

È il caso più semplice: non c’è niente da fare. Con Docker, basta verificare che la porta `9666` sia aperta, come nel comando dei [Primi passi](/it/guide/getting-started).

## Se Fret funziona su un NAS o un server

Il browser invia i link al **Suo** computer, non al NAS. Quell’indirizzo deve quindi portare a Fret. Due modi:

- **un’estensione che permette di scegliere l’indirizzo** a cui invia: inserisca l’indirizzo del Suo NAS e la porta `9666`;
- **un inoltro di porta** dal Suo computer al NAS. La pagina [Collection](https://sokteam.github.io/fret/use/collection/) della documentazione fornisce il comando.

## Se non arriva nulla

- Verifichi che **Ritiro (Click'n'Load)** sia attivo in **Impostazioni › Ritiro e spacchettamento**: lì è indicato l’indirizzo di ascolto.
- Se JDownloader o pyLoad funzionano sulla stessa macchina, usano già la porta `9666`, e Fret si avvia senza ritiro. Li chiuda, poi riavvii Fret.

<div class="more"><b>Per saperne di più</b><p>La documentazione tecnica (in inglese), per i dettagli e le impostazioni avanzate: <a href="https://sokteam.github.io/fret/use/collection/">Ritiro</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configurazione</a></p></div>
