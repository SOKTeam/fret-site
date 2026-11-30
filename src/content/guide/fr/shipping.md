---
title: Expédier des fichiers
description: Coller des liens, vérifier l'envoi avant le départ, choisir son dossier et sa priorité.
order: 2
---

Un **envoi** regroupe des liens qui voyagent ensemble : même dossier, même priorité, même mot de passe. Chaque lien devient un **colis**. Ouvrez l'écran avec **Nouvel envoi**, sous les listes du quai, ou appuyez sur <kbd>N</kbd> depuis n'importe quel écran.

## Coller ses liens

Collez vos liens dans **Liens à expédier**. Le champ accepte n'importe quel texte :

- chaque lien `http` ou `https` devient un colis, dans l'ordre du texte ;
- un lien collé deux fois ne compte qu'une fois ;
- le reste (des mots, d'autres sortes de liens) est ignoré, et Fret indique combien de fragments il a écartés.

Un envoi peut contenir jusqu'à 1 000 liens.

## La vérification avant le départ

Moins d'une seconde après que vous avez fini de taper, Fret interroge le transporteur de chaque lien. Chaque ligne montre le nom du fichier, son transporteur, son poids et sa disponibilité : **Disponible**, **Introuvable** (le colis sera écarté) ou **Au départ** (le lien sera vérifié en partant).

Cette vérification n'est qu'un aperçu : même si elle échoue, vous pouvez expédier.

## Préparer l'envoi

Sous les liens, quatre champs, tous facultatifs :

| Champ | À quoi il sert |
| --- | --- |
| **Nom de l'envoi** | Vide : le nom du fichier pour un seul lien, sinon « Envoi de 3 colis ». |
| **Mot de passe** | Pour les liens protégés (1fichier, MediaFire, WeTransfer, ou via un transitaire) et pour les archives à déballer. |
| **Entrepôt** | Un dossier dans votre dossier de téléchargement, par exemple `séries/doc`. Vide : à la racine. |
| **Priorité** | **Standard**, **Express** ou **De nuit**, voir plus bas. |

À droite, l'**aperçu de l'étiquette** montre l'envoi tel qu'il partira : son dossier, son poids total, ses transporteurs et sa priorité. Cliquez sur **Expédier 3 colis**, ou appuyez sur <kbd>Cmd</kbd> + <kbd>Entrée</kbd> (<kbd>Ctrl</kbd> + <kbd>Entrée</kbd>) dans le champ des liens.

## Les priorités

| Priorité | Quand les colis partent |
| --- | --- |
| **Standard** | À la suite du quai, dans l'ordre des envois. |
| **Express** | Avant tous les autres, à la prochaine porte libre. |
| **De nuit** | Pendant le créneau de nuit des [horaires du quai](/fr/guide/dock). Sans créneau de nuit, après tous les autres. |

Un transfert en cours n'est jamais interrompu pour faire de la place : la priorité décide seulement qui prend la **prochaine** porte libre. Vous pouvez changer la priorité d'un envoi plus tard, depuis la page de n'importe lequel de ses colis.

## Les liens de dossiers

Un lien de dossier MEGA, Google Drive, MediaFire ou Pixeldrain est un **groupage** : au départ, Fret l'ouvre et le remplace par un colis par fichier, dans le même envoi. L'arborescence du dossier est recréée dans l'entrepôt. Un dossier peut contenir jusqu'à 1 000 fichiers.

## Un lien déjà connu

Fret ne télécharge jamais deux fois la même chose. Un lien déjà sur le quai ou déjà livré, ou un fichier qui existe déjà dans le dossier de destination, devient un colis **Déjà en entrepôt**, rangé dans la liste **Retours**. Rien n'est écrasé.

Pour le télécharger de nouveau, supprimez ou renommez d'abord le fichier existant, puis ouvrez le colis et cliquez sur **Renvoyer au quai**.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://sokteam.github.io/fret/use/new-shipment/">Nouvel envoi</a> · <a href="https://sokteam.github.io/fret/use/command-line/">Ligne de commande</a></p></div>
