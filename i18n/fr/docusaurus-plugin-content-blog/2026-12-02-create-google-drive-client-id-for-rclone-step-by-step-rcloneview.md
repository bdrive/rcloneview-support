---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Créer votre propre ID client Google Drive pour rclone — étape par étape (2026)"
authors:
  - tayson
description: "Créez étape par étape votre propre ID client Google Drive pour rclone, puis collez-le dans New Remote ou Edit Remote de RcloneView pour éviter les listages lents et les erreurs 403."
keywords:
  - créer votre propre ID client Google Drive pour rclone
  - ID client Google Drive rclone
  - rclone client_id client_secret
  - client OAuth Google Drive rclone
  - rclone Google Drive 403
  - ID client partagé rclone lent
  - identifiants API Google Drive rclone
  - configuration Google Drive RcloneView
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Créer votre propre ID client Google Drive pour rclone — étape par étape (2026)

> Un ID client OAuth personnel donne à votre distant Google Drive son propre quota d'API au lieu de le partager avec tous les autres utilisateurs de rclone.

Si vous utilisez déjà rclone en ligne de commande, vous avez probablement vu des listages Google Drive se traîner ou échouer avec des erreurs 403. La cause habituelle est l'ID client partagé de rclone, dont le quota d'API est partagé par tous les utilisateurs qui n'ont pas configuré le leur. RcloneView utilise le même moteur rclone et le même `rclone.conf` : la solution est donc identique. Créez votre propre ID client une fois, puis saisissez-le dans le distant. RcloneView monte ET synchronise plus de 90 fournisseurs depuis une seule fenêtre, sous Windows, macOS et Linux — et il vous prévient lorsqu'un distant Drive utilise encore l'ID partagé.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pourquoi RcloneView signale un client_id vide

Dans les versions actuelles de RcloneView (1.7 ou ultérieure — mettez à jour si vous ne voyez pas l'avis), lorsque le champ `client_id` d'un distant Google Drive est vide, **New Remote** et **Edit Remote** affichent un avis : l'ID client partagé de rclone peut être lent ou renvoyer 403. À côté se trouve le lien **How to create your own client ID**, qui ouvre le guide officiel de rclone à l'adresse `rclone.org/drive/#making-your-own-client-id`. RcloneView ne fournit pas son propre ID client vérifié — les identifiants que vous créez appartiennent à votre compte Google.

L'avis apparaît aussi sur les montages Google Drive créés avec le type **Media streaming**, où les listages lents se manifestent d'abord par une lecture saccadée.

<img src="/support/images/en/blog/new-remote.png" alt="Boîte de dialogue New Remote de RcloneView pour ajouter un distant Google Drive" class="img-large img-center" />

## Étape par étape dans Google Cloud Console

Le guide rclone fait référence ; voici les grandes lignes :

1. Connectez-vous à Google Cloud Console et créez un nouveau projet (ou choisissez-en un existant).
2. Activez la **Google Drive API** pour ce projet.
3. Configurez l'écran de consentement OAuth, ajoutez votre propre compte Google comme utilisateur et ajoutez les champs d'application Drive dont rclone a besoin.
4. Créez un **OAuth client ID** de type **Desktop app**.
5. Copiez le **client ID** et le **client secret**.

Google modifie souvent ces écrans : suivez donc la formulation actuelle du guide rclone plutôt qu'une ancienne capture d'écran.

## Coller les identifiants dans RcloneView

Ouvrez **Remote Manager**, choisissez votre distant Google Drive et cliquez sur **Edit**, ou créez-en un nouveau avec **New Remote**. Saisissez les valeurs dans `client_id` et `client_secret`, enregistrez, puis authentifiez-vous à nouveau dans la fenêtre du navigateur. L'avis disparaît dès que `client_id` est renseigné.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Google Drive et un autre cloud ouverts côte à côte dans les panneaux de l'explorateur RcloneView" class="img-large img-center" />

Vous ne savez pas quel fichier de configuration RcloneView modifie ? **Where are my remotes saved?** dans Remote Manager affiche gratuitement le chemin du `rclone.conf`. Pour reprendre des distants depuis une machine CLI, **Import remotes from a file** (PLUS — inclus dans l'essai gratuit de 14 jours ; Remote Import & Export dispose aussi de son propre essai de 7 jours) compare chaque distant et vous laisse choisir entre Keep mine, Use imported ou Keep both.

## Exécuter de gros travaux Drive en toute sécurité

Un ID client personnel supprime le goulot d'étranglement du quota partagé, mais la limite d'envoi de Google d'environ 750 Go par jour s'applique toujours. RcloneView arrête le travail avec « Google Drive daily upload limit reached » au lieu de réessayer pendant des jours ; une nouvelle exécution ultérieure ignore les fichiers déjà copiés. **Job Scheduling** (PLUS) peut relancer la copie chaque jour jusqu'à ce qu'elle soit terminée, tandis que les exécutions manuelles et **Dry Run** restent gratuites.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Étape de planification de travail RcloneView pour un travail de copie Google Drive récurrent" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Monter un dossier Google Drive depuis l'explorateur de distants de RcloneView" class="img-large img-center" />

## Pour commencer

1. **Téléchargez RcloneView** depuis [rcloneview.com](https://rcloneview.com/src/download.html).
2. Créez un client OAuth de type Desktop app dans Google Cloud Console en suivant le guide rclone.
3. Collez `client_id` et `client_secret` dans New Remote ou Edit Remote, puis authentifiez-vous à nouveau.
4. Parcourez le lecteur, lancez un Dry Run, puis démarrez votre travail de copie ou de synchronisation.

Une courte configuration dans Google Cloud Console vous donne un distant Drive qui répond avec son propre quota.

---

**Guides associés :**

- [Corriger les erreurs 403 et les limites de débit de Google Drive : guide pratique avec RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Comment sauvegarder, migrer et gérer votre configuration Rclone avec RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Monter Google Drive comme lecteur local sous Windows et macOS avec RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
