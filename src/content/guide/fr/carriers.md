---
title: Transporteurs et comptes
description: Ajouter un service de débridage ou un compte premium, et comprendre comment Fret choisit sa route.
order: 4
---

Fret va chercher vos fichiers auprès de deux sortes de services :

- **les transporteurs**, ce sont les hébergeurs eux-mêmes : 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer ;
- **les transitaires**, ce sont les services de débridage, AllDebrid et Real-Debrid : avec un abonnement, ils ouvrent les liens de nombreux hébergeurs et les livrent à pleine vitesse.

Tout autre lien `http` ou `https` est téléchargé tel quel, comme **lien direct**. L'écran **Transporteurs** les montre tous, avec l'état de vos comptes.

## Comment Fret choisit la route

Quand un colis part, Fret essaie dans cet ordre :

1. **vos transitaires** qui prennent en charge l'hébergeur du lien ;
2. **votre compte premium** chez cet hébergeur ;
3. **le mode gratuit** de l'hébergeur, s'il en a un ;
4. **le lien lui-même**, si aucun transporteur ne le connaît.

Si une route échoue à cause du compte (clé refusée, quota épuisé), Fret passe seul à la suivante. Si c'est le fichier qui pose problème (lien mort, mauvais mot de passe), il s'arrête : une autre route recevrait la même réponse.

## Ajouter un compte

Sur l'écran **Transporteurs**, cliquez sur le service, saisissez sa clé ou ses identifiants, puis **Ajouter**. Fret les vérifie aussitôt auprès du service, puis toutes les 12 heures.

| Service | Ce qu'il faut | Où le trouver |
| --- | --- | --- |
| AllDebrid | Clé d'API | Sur alldebrid.com, rubrique « Clés API » de votre compte. |
| Real-Debrid | Jeton | Sur real-debrid.com/apitoken. |
| 1fichier | Clé d'API | Dans les réglages de votre compte (abonnés). Sans clé : mode gratuit. |
| Rapidgator | Identifiant et mot de passe | Ceux de votre compte Rapidgator. |
| Pixeldrain | Clé d'API, facultative | Sur pixeldrain.com/user/api_keys. Sans clé : mode gratuit. |

MEGA, Google Drive, Dropbox, MediaFire et WeTransfer n'ont besoin d'aucun compte : Fret télécharge leurs liens publics.

Vos clés sont chiffrées sur le serveur et ne sont plus jamais affichées en entier, seulement leurs quatre derniers caractères. **Remplacer** change une clé, **Retirer** l'efface, **Tester** la vérifie tout de suite et **Désactiver** la garde sans l'utiliser.

## L'état de vos comptes

| Cachet | Ce qu'il veut dire | Utilisé pour télécharger |
| --- | --- | --- |
| **Agréé** | Compte premium valide. | Oui |
| **À vérifier** | Enregistré, pas encore vérifié. | Oui |
| **Non premium** | Clé valide, mais sans abonnement. | Non |
| **Expiré** | L'abonnement est terminé. | Non |
| **Refusé** | Le service rejette la clé ou le mot de passe. | Non |
| **Injoignable** | La vérification a échoué (service en panne, réseau). | S'il était premium à la dernière vérification |
| **Désactivé** | Mis de côté avec **Désactiver**. | Non |

Si un service refuse la clé pendant un téléchargement, le compte passe **Refusé** aussitôt. S'il annonce un quota épuisé, le compte est mis de côté pendant une heure. Dans les deux cas, le colis passe à la route suivante.

## Le mode gratuit

Sans abonnement, certains hébergeurs n'acceptent que quelques colis à la fois : un seul pour 1fichier, MEGA et Rapidgator, deux pour Pixeldrain. Leurs autres colis attendent leur tour sans bloquer le reste du quai. Un transitaire agréé ou un compte premium lève cette limite.

Certains hébergeurs imposent aussi une attente avant chaque téléchargement gratuit : le colis est alors **Retenu en douane** jusqu'à l'heure indiquée, puis repart seul.

> **Rapidgator** En mode gratuit, Rapidgator demande un captcha, que Fret ne résout pas : ses liens attendent un compte ou un transitaire qui le prend en charge.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://opalehq.github.io/fret/use/carriers/">Transporteurs et transitaires</a> · <a href="https://opalehq.github.io/fret/reference/services/">Services pris en charge</a></p></div>
