---
title: Questions et dépannage
description: Les réponses aux questions fréquentes, et que faire quand un colis ne part pas ou n'arrive pas.
order: 9
---

## Général

### Fret est-il gratuit ?

Oui. Fret est libre et son code est ouvert, sous licence AGPL-3.0. Il n'y a ni version payante ni compte à créer.

### Faut-il un service de débridage ?

Non. Sans lui, Fret passe par vos comptes premium, le mode gratuit des hébergeurs ou le lien direct. Avec AllDebrid ou Real-Debrid, il ouvre en plus tous les hébergeurs de votre abonnement.

### Fret gère-t-il les torrents ou les captchas ?

Non. Fret se consacre aux téléchargements directs : les torrents et les liens magnet ne sont pas prévus, et il ne résout pas les captchas. Un hébergeur qui en demande, comme Rapidgator en mode gratuit, passe par un compte ou un transitaire.

### Plusieurs personnes peuvent-elles l'utiliser ?

Fret est pensé pour une personne : un seul mot de passe protège tout le quai. Plusieurs appareils peuvent s'y connecter avec ce mot de passe.

### Que se passe-t-il si Fret redémarre en plein téléchargement ?

Rien n'est perdu. Les colis en transit reprennent exactement où ils en étaient, tant que le serveur d'origine accepte d'envoyer la suite du fichier. Sinon, le colis recommence depuis le début, plutôt que de risquer un fichier abîmé.

### Comment mettre Fret à jour ?

Avec Docker Compose, deux commandes : `docker compose pull`, puis `docker compose up -d`. Vos réglages et vos envois sont gardés, et les transferts en cours reprennent.

## Un colis ne part pas ou n'arrive pas

Fret reconnaît chaque problème et réagit seul quand il le peut. Ouvrez le colis : son **motif** dit ce qui se passe.

| Ce que vous voyez | Pourquoi | Que faire |
| --- | --- | --- |
| **Avis de passage** | Coupure réseau ou serveur surchargé. | Rien : Fret réessaie seul, de plus en plus espacé. Après 5 essais, le colis est bloqué ; **Débloquer** le relance. |
| **Retenu en douane** | L'hébergeur impose une attente en mode gratuit. | Rien : le colis repart seul à l'heure indiquée. |
| **Retour expéditeur** | Le lien est mort, ou l'accès est refusé. | Vérifiez le lien. S'il revient, **Renvoyer au quai**. |
| **Bloqué au quai**, mot de passe | Le lien est protégé. | Supprimez le colis et expédiez le lien de nouveau avec le bon mot de passe. |
| **Bloqué au quai**, réservé aux abonnés | Le fichier demande un compte premium. | Ajoutez un compte ou un transitaire, puis **Débloquer**. |
| **Bloqué au quai**, clé refusée ou quota | Votre compte a été refusé. | Fret a déjà essayé les autres routes. Corrigez le compte dans **Transporteurs**, puis **Débloquer**. |
| **Colis endommagé** | La taille ne correspond pas à l'arrivée. | **Renvoyer au quai** le télécharge de nouveau, depuis le début. |
| **Déjà en entrepôt** | Le fichier existe déjà. | Rien n'a été écrasé. Pour le retélécharger, supprimez ou renommez l'ancien, puis **Renvoyer au quai**. |

## Autres soucis

### Rien ne part du quai

Regardez la ligne au-dessus du titre : **QUAI FERMÉ** veut dire que le quai a été fermé à la main ou par les **horaires du quai**. Rouvrez-le avec **Ouvrir le quai**, ou vérifiez vos plages dans les réglages. Vérifiez aussi que les envois **De nuit** n'attendent pas simplement leur créneau.

### Tout est lent

Regardez le **gabarit** dans les réglages et dans les horaires du quai : la plus basse des limites s'applique. En mode gratuit, un hébergeur peut aussi limiter la vitesse ou n'accepter qu'un colis à la fois.

### L'interface affiche « Liaison perdue »

Fret ne répond plus : il redémarre, ou le réseau a coupé. L'interface se reconnecte seule dès qu'il revient, et le quai se recharge.

### J'ai oublié mon mot de passe

La page [Dépannage](https://sokteam.github.io/fret/operate/troubleshooting/) de la documentation explique comment l'effacer depuis le serveur. Fret vous en demande alors un nouveau, comme au premier lancement : vos envois, vos comptes et vos jetons sont gardés.

<div class="more"><b>Pour aller plus loin</b><p>La documentation technique, pour les détails et les réglages avancés : <a href="https://sokteam.github.io/fret/reference/statuses/">Statuts</a> · <a href="https://sokteam.github.io/fret/operate/troubleshooting/">Dépannage</a> · <a href="https://sokteam.github.io/fret/operate/upgrading/">Mise à jour</a></p></div>
