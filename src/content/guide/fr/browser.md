---
title: Envoyer depuis le navigateur
description: Expédier des liens en un clic depuis un site, avec Click'n'Load, même quand Fret tourne sur un NAS.
order: 5
---

La **collecte** permet aux sites et aux extensions de navigateur d'envoyer leurs liens à Fret en un clic. Elle parle **Click'n'Load**, le même langage que JDownloader et pyLoad : tout ce qui sait leur envoyer des liens sait les envoyer à Fret.

## Comment ça marche

Un bouton Click'n'Load sur une page, ou une extension, envoie ses liens à l'adresse `127.0.0.1:9666`, c'est-à-dire **à l'ordinateur où tourne le navigateur**. Fret écoute ce port et en fait un envoi, avec le nom et le mot de passe donnés par le site.

Par sécurité, l'envoi arrive **en attente** : un panneau **Collecte** apparaît en haut du quai. **Expédier** le fait partir, **Refuser** le supprime.

> **Pourquoi cette confirmation ?** N'importe quelle page que vous visitez peut envoyer des liens à ce port. Sans confirmation, ces liens partiraient aussitôt et rempliraient votre quai. Vous pouvez la couper dans les réglages, mais seulement si vous acceptez ce risque.

## Si Fret tourne sur le même ordinateur

C'est le cas le plus simple : il n'y a rien à faire. Avec Docker, vérifiez seulement que le port `9666` est bien ouvert, comme dans la commande des [Premiers pas](/fr/guide/getting-started).

## Si Fret tourne sur un NAS ou un serveur

Le navigateur envoie les liens à **votre** ordinateur, pas au NAS. Il faut donc que cette adresse mène jusqu'à Fret. Deux façons de faire :

- **une extension qui laisse choisir l'adresse** d'envoi : indiquez-y l'adresse de votre NAS et le port `9666` ;
- **un renvoi de port** depuis votre ordinateur vers le NAS. La page [Collecte](https://opalehq.github.io/fret/use/collection/) de la documentation donne la commande.

## Si rien n'arrive

- Vérifiez que **Collecte (Click'n'Load)** est activée dans **Réglages › Collecte et déballage** : l'adresse d'écoute y est affichée.
- Si JDownloader ou pyLoad tourne sur la même machine, ils occupent déjà le port `9666`, et Fret démarre sans collecte. Fermez-les, puis redémarrez Fret.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://opalehq.github.io/fret/use/collection/">Collecte</a> · <a href="https://opalehq.github.io/fret/operate/configuration/">Configuration</a></p></div>
