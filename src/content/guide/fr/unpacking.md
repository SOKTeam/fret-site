---
title: Le déballage
description: Les archives ouvertes toutes seules, les mots de passe, et que faire quand ça échoue.
order: 6
---

Quand un colis livré est une archive, Fret la **déballe** dans le même dossier, dès que tous ses volumes sont arrivés. Le colis passe alors dans la liste **Déballé** du quai.

## Les archives prises en charge

| Format | Noms reconnus | Avec mot de passe |
| --- | --- | --- |
| ZIP | `nom.zip` | Non : les ZIP chiffrés sont refusés |
| RAR, RAR5 | `nom.rar`, ou en volumes `nom.part1.rar`, `nom.part2.rar`… ou `nom.r00`, `nom.r01`… | Oui |
| 7z | `nom.7z`, ou en volumes `nom.7z.001`, `nom.7z.002`… | Oui |

Une archive en plusieurs volumes est déballée une seule fois, à partir du premier, quand **tous** ses volumes sont livrés. Elle est d'abord ouverte à l'abri, dans un dossier caché, puis posée d'un seul coup : vous ne voyez jamais de fichier à moitié extrait.

## Les mots de passe

Fret essaie, dans l'ordre :

1. le **mot de passe de l'envoi**, donné dans le nouvel envoi ;
2. vos **mots de passe enregistrés**, dans **Réglages › Collecte et déballage**, un par ligne ;
3. aucun mot de passe.

Le premier qui ouvre l'archive l'emporte.

## Les options

Dans **Réglages › Collecte et déballage** :

- **Déballage automatique**, activé par défaut : déballer dès qu'une archive est complète. Désactivé, les archives restent telles quelles jusqu'à ce que vous le demandiez.
- **Jeter les cartons**, désactivé par défaut : supprimer l'archive et ses volumes après un déballage **réussi**. Un déballage raté ne supprime jamais rien.

## Quand le déballage échoue

Le colis reste **Livré**, et sa page affiche **Déballage en attente** avec le motif :

| Motif | Que faire |
| --- | --- |
| Mot de passe manquant ou faux | Tapez-le dans **Mot de passe de l'archive**, puis **Déballer**. |
| Volume manquant | Vérifiez que tous les volumes font partie de l'envoi, puis **Déballer**. |
| ZIP chiffré | Fret ne sait pas l'ouvrir : déballez-le vous-même. |
| Archive abîmée | Le colis passe **Colis endommagé** : **Renvoyer au quai** le télécharge de nouveau. |

Le mot de passe tapé devient celui de l'envoi. La même action existe dans l'entrepôt : **Déballer à nouveau**.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://sokteam.github.io/fret/use/unpacking/">Déballage</a></p></div>
