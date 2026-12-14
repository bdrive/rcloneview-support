---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "Stockage iCloud plein ? Sauvegardez plutôt les nouvelles photos de l'iPhone sur votre propre cloud — Google Drive, OneDrive ou Backblaze B2"
authors:
  - kai
description: "Stockage iCloud plein ? Continuez à sauvegarder les nouvelles photos de l'iPhone sur Google Drive, OneDrive ou Backblaze B2 avec RcloneView Mobile au lieu d'acheter plus d'espace iCloud."
keywords:
  - stockage iCloud plein sauvegarder les nouvelles photos de l'iPhone sur votre propre cloud
  - stockage iCloud plein photos qui ne s'envoient pas
  - sauvegarder les photos de l'iPhone sur Google Drive au lieu d'iCloud
  - sauvegarder automatiquement les photos de l'iPhone sur OneDrive
  - sauvegarde des photos de l'iPhone sur Backblaze B2
  - alternative à l'achat de stockage iCloud supplémentaire
  - RcloneView Mobile Media Backup iPhone
  - libérer de l'espace iCloud et iPhone après la sauvegarde
  - sauvegarde des photos de l'iPhone sans iCloud+
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Stockage iCloud plein ? Sauvegardez plutôt les nouvelles photos de l'iPhone sur votre propre cloud — Google Drive, OneDrive ou Backblaze B2

:::tip[Réponse rapide]

- Quand iCloud est plein, les nouvelles photos ne sont plus envoyées vers Photos iCloud. Dirigez **Media Backup** (PLUS) de RcloneView Mobile vers un cloud que vous avez déjà, comme Google Drive, OneDrive ou un bucket Backblaze B2, et chaque nouvelle photo et vidéo y part à la place.
- Six étapes sur l'iPhone, sans ordinateur ni terminal. Plus tard, **Delete backed-up photos from phone** (PLUS) peut supprimer uniquement les photos qui correspondent à leur copie dans le cloud.
- Les deux fonctionnalités nécessitent PLUS (pas d'essai dans l'app). Obtenir l'app : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Votre iPhone ne cesse de signaler que le stockage iCloud est plein, et vous ne voulez pas d'une nouvelle mise à niveau mensuelle juste pour les photos. Pourtant, vous payez déjà de l'espace ailleurs : OneDrive avec un abonnement Microsoft 365, un Google Drive avec de la place libre, ou un bucket Backblaze B2. L'objectif est simple : désormais, les nouvelles photos doivent arriver dans ce cloud, en toute sécurité, sans ordinateur au milieu.

<!-- truncate -->

## Pourquoi les nouvelles photos sont menacées en ce moment

En décembre 2026, la page d'Apple [Gérer votre stockage iCloud](https://support.apple.com/en-us/108922) indique que lorsque votre stockage iCloud est épuisé, votre appareil ne se sauvegarde plus sur iCloud et les nouvelles photos et vidéos ne sont plus envoyées vers Photos iCloud. Chaque photo prise aujourd'hui n'existe que sur le téléphone, jusqu'à ce que quelque chose d'autre la copie.

RcloneView Mobile comble ce vide. C'est une application basée sur rclone qui communique directement avec 68 clouds, sans serveur intermédiaire et sans compte à créer. Cet article met en place la sauvegarde des photos et vidéos de votre iPhone à partir de maintenant. Il n'exporte pas une bibliothèque qui se trouve déjà uniquement dans iCloud.

## Avant de commencer

- Un iPhone sous iOS 15.0 ou ultérieur, le Wi-Fi et un chargeur. La première exécution envoie tout ce qui se trouve sur le téléphone, elle prend donc un moment.
- Une destination avec de l'espace libre :
  - **Google Drive** ou **OneDrive** : vous vous connectez sur une page qui s'ouvre dans l'app.
  - **Backblaze B2** : il vous faut un Application Key ID et une Application Key de votre compte Backblaze ; notre [guide Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) montre où les créer.
- Une licence PLUS : un achat intégré sur l'iPhone, une clé de licence que vous possédez déjà, ou la licence qui arrive avec l'import depuis RcloneView Desktop.

## Configuration

### Étape 1 — Installer l'app et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis l'App Store.
2. Achetez **Plus Yearly** ou **Plus Lifetime** dans l'app, ou enregistrez une clé de licence que vous avez déjà.

Vous devriez maintenant voir votre type de licence dans la zone du compte de **Settings** au lieu de "Using RcloneView for free".

### Étape 2 — Connecter le cloud qui recevra les photos

1. Dans l'onglet **Home**, choisissez **Add manually** et recherchez votre cloud ("Search — S3, SFTP, Drive…").
2. Pour Google Drive ou OneDrive, connectez-vous et autorisez l'accès. Pour Backblaze B2, collez le key ID et l'application key.
3. Déjà configuré sur un ordinateur ? Dans RcloneView Desktop, cliquez sur **Send to Mobile**, puis sur l'iPhone touchez **Import from Desktop** → **Start QR Scan** et saisissez le code PIN à 6 chiffres. Une licence PLUS de bureau arrive avec l'import.

Vous devriez maintenant voir le cloud sous "My clouds". Ouvrez-le une fois pour vérifier que ses dossiers se chargent.

Une remarque pour Google Drive : l'app se connecte avec le client Google partagé de rclone et, en décembre 2026, [la documentation Google Drive de rclone](https://rclone.org/drive/#making-your-own-client-id) indique que ce client partagé va être retiré ; ne comptez donc pas sur une connexion Google valable à long terme. OneDrive ou B2 évitent cette question.

### Étape 3 — Ouvrir Media Backup

1. Touchez l'onglet **Media Backup** (PLUS).
2. Lisez le premier écran, puis touchez **Start backup** et autorisez l'accès aux photos.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Onglet Media Backup de RcloneView Mobile sur iPhone : Keep your photos and videos safe, avec des cartes pour n'importe quel cloud, l'envoi uniquement en Wi-Fi et la non-suppression des fichiers du cloud, et un bouton Start backup" class="img-phone img-center" />

Si vous n'accordez qu'un accès limité, l'app indique "Only the photos you selected will be backed up" ; touchez **Change selection** pour en inclure davantage.

### Étape 4 — Choisir où vont les photos

1. Sous "Where do we back up?", touchez le cloud de l'étape 2.
2. Saisissez un dossier de sauvegarde, par exemple `media-backup` ou `Photos/iPhone`.
3. Vérifiez l'aperçu du chemin en bas, puis continuez.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Écran Where do we back up? de RcloneView Mobile listant les clouds connectés, l'un sélectionné, le dossier de sauvegarde media-backup et un aperçu du chemin de destination" class="img-phone img-center" />

Vous devriez voir vos propres clouds dans cette liste ; la capture montre des serveurs de démonstration. Une tâche de sauvegarde correspond à une destination, choisissez donc le cloud en qui vous avez le plus confiance.

### Étape 5 — Définir l'organisation des dossiers et les règles

1. Sous "Folder layout", gardez **Year / Month folders** (par défaut) pour que chaque mois ait son dossier.
2. Sous "Backup rules", laissez **Only on Wi-Fi** activé et **Minimum battery** à 30 %, sauf raison de les modifier.
3. Les photos et vidéos sont incluses. Activez les captures d'écran seulement si vous les voulez aussi.
4. Touchez **Start backup**.

Vous devriez maintenant voir "Looking through your media", puis un compteur qui augmente au fil des envois. Les fichiers HEIC arrivent en HEIC, sans conversion. Pour une Live Photo, seule l'image fixe est envoyée.

### Étape 6 — Laisser la première exécution se terminer

Sur iPhone, c'est iOS qui décide quand une app peut travailler en arrière-plan ; la sauvegarde en arrière-plan n'a donc lieu que de temps en temps. Laissez RcloneView Mobile ouverte sur le chargeur pendant le premier envoi ; ensuite, les nouvelles photos suivent chaque fois que l'app obtient du temps.

Quand le compteur cesse d'augmenter, faites défiler jusqu'aux réglages de sauvegarde et touchez **Run check now**. Vous devriez voir "All items verified (\{count\})". "Missing files detected" signifie que la vérification a trouvé des éléments qui ne sont pas encore dans le cloud et les envoie à nouveau : laissez l'app ouverte en Wi-Fi et refaites la vérification plus tard.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Faire de la place dans iCloud et sur l'iPhone

La sauvegarde seule supprime le risque ; elle ne rend pas d'espace iCloud. Si Photos iCloud est activé, la [page de stockage](https://support.apple.com/en-us/108922) d'Apple indique que supprimer une photo sur un appareil la supprime sur tous les appareils connectés avec le même compte Apple, et que les éléments de « Suppressions récentes » ne comptent pas dans le stockage iCloud. L'étape suivante libère donc de l'espace dans iCloud et sur le téléphone en même temps ; vérifiez d'abord avec toute personne qui partage ce compte Apple.

1. Dans les réglages de sauvegarde, touchez **Delete backed-up photos from phone** (PLUS).
2. Touchez **Start check**. Chaque élément est comparé à sa copie dans le cloud, et seules les correspondances exactes sont proposées.
3. Examinez le résultat et les raisons des éléments écartés, puis touchez `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Résultat de la vérification de RcloneView Mobile sur iPhone : 48 éléments peuvent être supprimés, environ 136 Mo, photos groupées par mois et toutes sélectionnées, et un bouton Remove 48 (136 MB)" class="img-phone img-center" />

Surveillez "Original is only in iCloud". L'original complet de ces photos n'est pas sur l'iPhone, l'app les laisse donc tranquilles. Les éléments supprimés restent normalement 30 jours dans l'album « Suppressions récentes » de l'app Photos, et les copies dans le cloud ne sont jamais touchées. Une exception, d'après la même page d'Apple : tant que vous dépassez votre limite de stockage iCloud, les photos et vidéos supprimées sont effacées immédiatement et ne passent pas par « Suppressions récentes » ; lisez donc attentivement l'écran de résultat avant de toucher Remove.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Sauvegarde en arrière-plan | Opportuniste : iOS choisit les moments | Service de premier plan qui continue de tourner |
| Delete backed-up photos from phone | Disponible | Android 11 ou ultérieur |
| Activer PLUS | Achat intégré, clé de licence ou import par QR depuis Desktop | Une clé de licence, ou import par QR depuis RcloneView Desktop |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| "Media backup is a PLUS feature" | PLUS n'est pas actif sur cet iPhone | Acheter dans l'app, enregistrer votre clé ou importer depuis Desktop |
| Le compteur bouge à peine pendant la nuit | L'app était fermée, iOS ne l'a donc exécutée que brièvement | Ouvrir l'app sur le chargeur et en Wi-Fi |
| "Backup hasn't progressed for a day" | En attente du Wi-Fi ou de la batterie, ou des éléments échouent sans cesse | Vérifier les règles de sauvegarde, lire la raison affichée, toucher **Retry** |
| Google Drive demande de se reconnecter | La connexion Google a expiré | Toucher **Re-authenticate** sur le cloud |
| La plupart des photos affichent "Original is only in iCloud" | Les originaux complets sont dans iCloud, pas sur l'iPhone | Normal : elles restent sur le téléphone et dans iCloud |

## FAQ

**Cela copiera-t-il mon ancienne bibliothèque iCloud vers Google Drive ?** Non. Cela sauvegarde les photos et vidéos présentes sur l'iPhone. Les éléments dont l'original se trouve uniquement dans iCloud ne sont pas supprimés à l'étape de nettoyage.

**Puis-je sauvegarder sur Google Drive et OneDrive en même temps ?** Non : une tâche de sauvegarde correspond à une destination. Choisissez un cloud pour Media Backup.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter Google Drive, OneDrive ou Backblaze B2, parcourir, envoyer et télécharger des fichiers : gratuit
- Import depuis Desktop par QR : gratuit
- Media Backup avec la vérification d'intégrité : PLUS
- Delete backed-up photos from phone : PLUS

Sur iPhone, vous achetez PLUS dans l'app ; sur Android, vous l'activez avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois la sauvegarde lancée, lisez [Libérer de l'espace sur l'iPhone sans perdre de photos](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview) pour examiner de plus près l'étape de nettoyage. Si vous utilisez aussi RcloneView Desktop, vous pouvez importer tous ses distants avec un seul QR, et une licence PLUS couvre les deux apps.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Assistance Apple — Gérer votre stockage iCloud sur votre appareil Apple](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**Guides associés :**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Libérer de l'espace sur l'iPhone sans perdre de photos : ne supprimer que ce qui est vérifié dans votre cloud](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile : sauvegardez, diffusez et synchronisez votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
