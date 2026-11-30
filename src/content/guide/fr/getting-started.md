---
title: Premiers pas
description: De l'installation à votre premier fichier livré, en une dizaine de minutes.
order: 1
---

## Ce qu'il vous faut

- **Une machine qui reste allumée** pendant les téléchargements : un serveur, un NAS, un Raspberry Pi ou votre ordinateur.
- **Docker** sur cette machine. Sur Linux, le programme seul suffit aussi.
- **Les liens** des fichiers que vous voulez télécharger.

## Installer Fret

Sur la machine choisie, ouvrez un terminal et lancez cette commande :

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/sokteam/fret:latest
```

Fret démarre, et redémarre tout seul avec la machine. Si votre NAS propose une interface pour Docker, vous pouvez créer le conteneur depuis cette interface, sans terminal, avec les mêmes réglages : l'image `ghcr.io/sokteam/fret:latest`, le port `8080` et les deux dossiers `/data` et `/downloads`.

> **Bon à savoir** Vos fichiers arrivent dans le dossier monté sur `/downloads`. Pour les retrouver directement sur votre machine, montez-y un de vos dossiers : la page [Installation](https://sokteam.github.io/fret/guide/installation/) de la documentation montre comment.

## Ouvrir le quai

Dans votre navigateur, ouvrez `http://localhost:8080`, ou l'adresse de la machine suivie de `:8080` si Fret tourne ailleurs, par exemple `http://192.168.1.20:8080`.

À la première visite, Fret affiche l'écran **Premier lancement**. Choisissez un mot de passe d'au moins 8 caractères, confirmez-le, puis cliquez sur **Ouvrir le quai**. Ce mot de passe vous sera demandé sur chaque nouvel appareil.

Vous arrivez sur **Le quai** : il est vide et prêt.

## Ajouter vos comptes

Cette étape est facultative. Si vous avez un service de débridage (AllDebrid, Real-Debrid) ou un compte premium chez un hébergeur (1fichier, Rapidgator, Pixeldrain), ouvrez **Transporteurs** dans la barre du haut et ajoutez sa clé. Fret la vérifie aussitôt :

| Cachet | Ce qu'il veut dire |
| --- | --- |
| **Agréé** | La clé est valide, Fret s'en servira. |
| **Refusé** | La clé n'a pas été acceptée : vérifiez-la et collez-la de nouveau. |

Sans aucun compte, Fret télécharge déjà les liens directs et le mode gratuit des hébergeurs qui le permettent.

## Expédier vos premiers liens

Cliquez sur **Nouvel envoi**, ou appuyez sur <kbd>N</kbd>, et collez vos liens dans **Liens à expédier**. Vous pouvez coller tout un bloc de texte, un message par exemple : Fret garde les liens et ignore le reste.

Un instant plus tard, chaque lien est vérifié auprès de son transporteur :

| État | Ce qu'il veut dire |
| --- | --- |
| **Disponible** | Le fichier est en ligne. |
| **Introuvable** | Le lien est mort : il sera écarté de l'envoi. |
| **Au départ** | Le service n'a rien dit à l'avance ; le lien sera vérifié au moment de partir. |

Sous les liens, tout est facultatif : le nom de l'envoi, un mot de passe pour les liens ou les archives protégés, un dossier de l'entrepôt (par exemple `séries/doc`) et la priorité. Cliquez enfin sur **Expédier 3 colis** : le bouton compte les colis de votre envoi.

## Suivre le voyage

Vous revenez sur le quai. Vos colis attendent dans **À quai**, puis prennent une porte dès qu'elle se libère : ils passent **Pris en charge**, puis **En transit**, avec leur vitesse et le temps restant.

Cliquez sur un colis : son étiquette s'affiche, tamponnée à chaque étape. **Ouvrir le colis** montre le détail, morceau par morceau, et l'historique de son voyage.

À l'arrivée, Fret vérifie le fichier (**Contrôle à réception**) puis le marque **Livré**. Si c'est une archive, elle est déballée dès que tous ses volumes sont là.

## Retrouver le fichier

Le fichier est dans votre dossier de téléchargement, à la racine ou dans le dossier choisi pour l'envoi.

Quand tous les colis d'un envoi sont livrés, l'envoi quitte le quai pour l'**Entrepôt** : 24 heures après son dernier colis, ou tout de suite si vous cliquez sur **Ranger**. Vous pouvez l'y retrouver à tout moment avec la recherche.

## Et ensuite ?

- [Expédier des fichiers](/fr/guide/shipping) : tout ce que permet un nouvel envoi, priorités et liens de dossiers compris.
- [Transporteurs et comptes](/fr/guide/carriers) : comment Fret choisit la meilleure route pour chaque fichier.
- [Envoyer depuis le navigateur](/fr/guide/browser) : expédier en un clic depuis un site.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://sokteam.github.io/fret/guide/installation/">Installation détaillée</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuration</a> · <a href="https://sokteam.github.io/fret/guide/installation/#as-a-systemd-service">Service systemd</a></p></div>
