---
title: Suivre ses colis sur le quai
description: Les étapes de chaque colis, les portes, la vitesse, les horaires du quai.
order: 3
---

**Le quai** est l'écran principal de Fret : tout ce qui attend, voyage ou vient d'arriver. Il se met à jour en direct, il n'y a rien à rafraîchir.

## Lire le quai

Le titre dit ce qui compte en ce moment : « 4 colis en transit. », « 2 colis à quai. »… Dessous, une ligne donne la vitesse totale, les portes libres et l'heure prévue de la dernière arrivée.

La première section de la liste, **Aux portes**, montre les portes de quai : chaque porte transporte un colis à la fois, avec son avancement et le temps restant. Une porte libre reste dans la liste, en grisé, **en attente d'un colis**.

Les autres colis sont rangés par étape :

| Liste | Colis |
| --- | --- |
| **À quai** | En attente d'une porte, bloqués, ou en attente d'un nouveau passage. |
| **En transit** | Pris en charge, retenus en douane, au contrôle ou en cours de déballage. |
| **Livré** | Arrivés dans l'entrepôt. |
| **Déballé** | Archives livrées dont le contenu a été extrait. |
| **Retours** | Liens morts, colis endommagés, et fichiers déjà en entrepôt. |

Cliquez sur une porte ou un colis : son **étiquette** s'affiche à droite, avec son numéro, sa destination, son poids, son transporteur et un talon tamponné de ses dernières étapes.

## Ce que veut dire chaque étape

| Étape | Ce qui se passe |
| --- | --- |
| **À quai** | Le colis attend une porte libre. |
| **Pris en charge** | Fret cherche la meilleure route pour ce fichier. |
| **En transit** | Le fichier se télécharge. |
| **Retenu en douane** | L'hébergeur impose une attente : le colis repart seul à l'heure donnée. |
| **Avis de passage** | Le réseau ou le serveur a flanché : Fret réessaie tout seul, de plus en plus espacé. |
| **Bloqué au quai** | Le colis attend une action de votre part ; son motif dit laquelle. |
| **Contrôle à réception** | Fret vérifie la taille du fichier arrivé. |
| **Livré** | Le fichier est dans l'entrepôt. |
| **Retour expéditeur** | Le lien est mort ou l'accès est refusé. |
| **Colis endommagé** | La taille ne correspond pas à l'arrivée. |

Ce qu'il faut faire quand un colis est bloqué est détaillé dans [Questions et dépannage](/fr/guide/faq).

## Agir sur un colis

**Ouvrir le colis** affiche sa page : ses morceaux téléchargés côte à côte, l'historique de son voyage et ses actions.

| Bouton | Effet |
| --- | --- |
| **Bloquer au quai** | Met le colis de côté ; en transit, il garde ce qu'il a déjà reçu. |
| **Débloquer** | Le remet à quai : il reprend où il s'était arrêté. |
| **Renvoyer au quai** | Lui donne une nouvelle chance, tout de suite. |
| **Retirer du quai** | Pour un colis livré : il quitte le quai, le fichier reste dans l'entrepôt. |

Pour tout un envoi, **Passer en tête du quai** le fait partir avant les autres envois de même priorité.

## Fermer le quai

**Fermer le quai**, sous les listes, arrête tous les départs : les colis en transit reviennent à quai en gardant ce qu'ils ont reçu, et reprennent quand vous cliquez sur **Ouvrir le quai**. Une coupure, un redémarrage ou une mise à jour ont le même effet : rien n'est perdu.

## Les horaires du quai

Dans **Réglages › Horaires du quai**, vous pouvez prévoir des plages chaque semaine. Chaque plage a ses jours, son heure de début et de fin, et une action :

| Action | Pendant la plage |
| --- | --- |
| **Créneau de nuit** | Les envois **De nuit** peuvent partir. |
| **Limiter le gabarit** | La vitesse du quai est limitée à la valeur choisie. |
| **Fermer le quai** | Rien ne part. |

Une plage qui finit avant son début passe minuit : `22:00 → 06:00` couvre la nuit. Les changements s'appliquent après **Enregistrer les horaires**.

> **Exemple** Pour garder votre connexion libre en journée : du lundi au vendredi, de 08:00 à 19:00, **Limiter le gabarit** à 2 Mo/s.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://opalehq.github.io/fret/use/dock/">Le quai</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Horaires du quai</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Statuts</a></p></div>
