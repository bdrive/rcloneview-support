---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "Libérer de l'espace sur l'iPhone sans perdre de photos : ne supprimer que ce qui est vérifié dans votre cloud — avec RcloneView Mobile"
authors:
  - steve
description: "Libérez de l'espace sur l'iPhone sans perdre de photos : RcloneView Mobile sauvegarde vers OneDrive, Dropbox ou S3, puis ne supprime que les photos vérifiées par rapport à leur copie dans le cloud."
keywords:
  - libérer de l'espace sur l'iPhone sans perdre de photos
  - supprimer les photos de l'iPhone après sauvegarde en toute sécurité
  - stockage iPhone plein sauvegarde photos OneDrive
  - sauvegarder les photos de l'iPhone sur Dropbox puis supprimer
  - vérifier la sauvegarde des photos avant de supprimer sur l'iPhone
  - RcloneView Mobile Free up space iPhone
  - sauvegarde des photos iPhone sans abonnement iCloud
  - sauvegarde des photos de famille dans votre propre cloud
  - Suppressions récentes 30 jours sauvegarde iPhone
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Libérer de l'espace sur l'iPhone sans perdre de photos : ne supprimer que ce qui est vérifié dans votre cloud — avec RcloneView Mobile

:::tip[Réponse rapide]

- Sauvegardez la pellicule avec **Media Backup** (PLUS) vers OneDrive, Dropbox ou un bucket S3, puis lancez **Delete backed-up photos from phone** (PLUS) : il ne retire que les éléments identiques à leur copie dans le cloud et les envoie dans « Suppressions récentes » pendant 30 jours.
- Six étapes sur l'iPhone, sans ordinateur. Vérifiez d'abord si Photos iCloud est activé : si c'est le cas, supprimer sur l'iPhone supprime aussi dans iCloud.
- Les deux fonctions nécessitent PLUS : achetez-le dans l'app ou récupérez-le depuis RcloneView Desktop. Obtenir l'app : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

L'iPhone affiche « Stockage presque plein », et presque tout, ce sont cinq ans de photos des enfants : anniversaires, premiers pas, spectacles d'école en 4K. Vous aimeriez mettre ces photos dans un cloud que vous payez déjà, comme OneDrive d'un abonnement Microsoft 365 Famille ou un Dropbox utilisé pour le travail, puis les retirer du téléphone, sans aucun risque qu'une photo supprimée n'ait en fait jamais été envoyée.

<!-- truncate -->

## Avant de commencer

- Un iPhone sous iOS 15.0 ou ultérieur, et un chargeur. La première sauvegarde envoie toute la photothèque.
- Un cloud avec de la place pour les photos. RcloneView Mobile se connecte directement à 68 clouds ; ce guide prend OneDrive, Dropbox ou un bucket Amazon S3 comme exemples. Google Photos ne convient pas comme destination pour cette tâche, car Free up space (PLUS) n'est pas proposé pour les destinations Google Photos.
- Une licence PLUS. Il n'y a pas d'essai dans l'app.
- **Votre réglage Photos iCloud.** Apple indique qu'avec Photos iCloud activé, une photo supprimée sur un appareil est supprimée sur tous les appareils connectés au même compte Apple, en décembre 2026 ([Assistance Apple](https://support.apple.com/en-us/108922)). Ce n'est pas un problème si votre autre cloud devient désormais la maison de ces photos. Si vous voulez garder les copies iCloud, ne retirez rien tant que vous n'avez pas décidé.

## Configuration

### Étape 1 — Obtenir PLUS sur l'iPhone

1. Installez **RcloneView: Photo Backup** depuis l'App Store.
2. Choisissez une façon d'activer PLUS : achetez **Plus Yearly** ou **Plus Lifetime** en achat intégré, enregistrez une clé de licence existante, ou importez la licence avec un QR depuis RcloneView Desktop (étape 2).

Vous devriez maintenant voir votre licence, et non « Using RcloneView for free », dans la zone du compte de **Settings**. Vous avez déjà acheté PLUS sur un autre iPhone ? Utilisez **Restore Purchases**.

### Étape 2 — Connecter le cloud familial

1. Dans l'onglet **Home**, ajoutez un cloud avec **Add manually** : recherchez OneDrive ou Dropbox et connectez-vous sur la page qui s'ouvre dans l'app. Pour un bucket S3, renseignez la clé d'accès, la clé secrète et la région.
2. Ou, si le cloud est déjà configuré sur un ordinateur dans RcloneView Desktop, cliquez là-bas sur **Send to Mobile**, puis touchez **Import from Desktop** → **Start QR Scan** sur l'iPhone et saisissez le code PIN à 6 chiffres. Le QR est valable 60 secondes.

Vous devriez maintenant voir le cloud sous « My clouds ». Touchez-le une fois pour vérifier que les dossiers s'ouvrent.

### Étape 3 — Lancer Media Backup

1. Ouvrez l'onglet **Media Backup** (PLUS) et autorisez l'accès aux photos. Si vous choisissez un accès limité, l'app vous indique « Only the photos you selected will be backed up » ; touchez **Change selection** pour l'élargir.
2. Sous « Where do we back up? », choisissez le cloud et un dossier, par ex. `Family/iPhone-Mum`.
3. Gardez l'organisation de dossiers par défaut, **Year / Month folders**.
4. Dans « Backup rules », **Only on Wi-Fi** est activé et **Minimum battery** vaut 30 % par défaut. Les photos et les vidéos sont incluses ; les captures d'écran sont exclues sauf si vous les activez.
5. Touchez **Start backup**.

Vous devriez maintenant voir « Looking through your media », puis le nombre d'éléments augmenter. Les photos HEIC sont envoyées en HEIC, sans conversion. Pour une Live Photo, seule l'image fixe est sauvegardée.

Sur iPhone, iOS décide quand l'app peut travailler en arrière-plan, donc l'essentiel de l'envoi se fait app ouverte. Pour la première exécution, laissez-la ouverte toute la nuit, sur le chargeur et en Wi-Fi.

### Étape 4 — Confirmer que chaque élément est arrivé dans le cloud

1. Dans l'onglet **Media Backup**, faites défiler jusqu'aux réglages de sauvegarde.
2. Touchez **Run check now** sous la vérification d'intégrité. Elle compare les photos de l'iPhone avec les copies du cloud et envoie ce qui manque.
3. Activez **Monthly auto check** pour que la comparaison se répète d'elle-même.

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="Réglages de sauvegarde de RcloneView Mobile sur iPhone : Folder structure sur Year / Month, interrupteur Monthly auto check, Run check now, Delete backed-up photos from phone et Disable backup" class="img-phone img-center" />

Vous devriez maintenant voir « All items verified (\{count\}) ». S'il affiche « Missing files detected », laissez l'envoi se terminer et relancez la vérification.

## Libérer l'espace

### Étape 5 — Lancer la vérification avant de supprimer

1. Dans la même liste de réglages, touchez **Delete backed-up photos from phone**.
2. Lisez l'écran de départ : il indique combien d'éléments sauvegardés seront vérifiés, que chacun est comparé à sa copie dans le cloud et que le cloud n'est pas touché.
3. Touchez **Start check**.

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="Écran de départ de Delete backed-up photos from phone dans RcloneView Mobile : 48 éléments sauvegardés seront comparés à leurs copies dans le cloud, le cloud reste intact, les éléments retirés peuvent être restaurés pendant 30 jours, et un bouton Start check" class="img-phone img-center" />

En coulisses, chaque élément est revérifié par rapport au cloud avec le hachage du cloud, la taille et la somme de contrôle enregistrée lors de l'envoi. Seules les correspondances exactes sont proposées.

### Étape 6 — Examiner, puis retirer

1. Regardez le résumé : le nombre d'éléments et l'espace qu'ils occupent, regroupés par mois.
2. Vérifiez les éléments écartés et pourquoi. « Original is only in iCloud » signifie que l'original complet n'est pas sur l'iPhone, donc l'app ne le propose pas au retrait. « Edited — the original wasn't backed up » garde vos photos retouchées sur le téléphone. Les Live Photos sont écartées par défaut ; les inclure supprime la partie animée.
3. Touchez `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Résultat de la vérification dans RcloneView Mobile : 48 éléments pouvant être retirés, environ 136 MB, photos regroupées par mois et toutes sélectionnées, avec un bouton Remove 48 (136 MB)" class="img-phone img-center" />

## Vérifier que cela a fonctionné

1. Regardez à nouveau l'espace libre de l'iPhone dans l'app Réglages d'iOS.
2. Ouvrez l'album **Suppressions récentes** de l'app Photos : les éléments retirés y attendent 30 jours.
3. Dans RcloneView Mobile, ouvrez le cloud dans l'onglet **Home** et entrez dans le dossier de ce mois. Les copies sont toutes là ; Free up space ne supprime jamais de fichiers du cloud.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Free up space | Disponible | Android 11 ou ultérieur |
| Où vont les éléments retirés | « Suppressions récentes » de Photos, 30 jours | Corbeille du système plus la **Trash** propre à l'app, 30 jours |
| Sauvegarde en arrière-plan | Quand iOS le permet ; surtout app ouverte | Continue de tourner comme service de premier plan |
| Obtenir PLUS | Achat intégré, une clé de licence, ou import par QR depuis Desktop | Une clé de licence, ou import par QR depuis RcloneView Desktop |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| « Media backup is a PLUS feature » | Pas de PLUS sur cet iPhone | Achetez dans l'app, utilisez **Restore Purchases** ou importez depuis Desktop |
| La sauvegarde avance à peine pendant la nuit | L'app était fermée ; iOS ne l'exécute qu'occasionnellement en arrière-plan | Laissez-la ouverte sur le chargeur et en Wi-Fi |
| « Backup hasn't progressed for a day » | La sauvegarde attend le Wi-Fi ou la batterie, ou des éléments échouent sans cesse | Vérifiez les règles de sauvegarde, lisez la raison de l'échec, puis touchez **Retry** |
| Beaucoup de photos listées comme « Original is only in iCloud » | Les originaux sont dans iCloud, pas sur l'iPhone | Rien à corriger : elles ne sont pas retirées, donc rien n'est perdu |
| Moins d'éléments proposés que prévu | Certains ne correspondent pas encore à leur copie dans le cloud | **Run check now**, puis de nouveau **Start check** |

## FAQ

**Cela va-t-il supprimer les photos de mon cloud ?** Non. La sauvegarde ne fait que copier, et les copies du cloud ne sont jamais touchées quand vous libérez de l'espace.

**L'iPhone de mon conjoint partage le même compte iCloud. Que se passe-t-il ?** Avec Photos iCloud activé, les photos retirées disparaissent de tous les appareils de ce compte Apple, alors mettez-vous d'accord avant.

**Puis-je choisir seulement certains albums ?** Il n'y a pas de sélection par album. Avec un accès limité aux photos, seules les photos sélectionnées sont sauvegardées.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajout de OneDrive, Dropbox ou S3, import par QR depuis Desktop, navigation et téléchargement : gratuit
- Media Backup avec la vérification d'intégrité : PLUS
- Delete backed-up photos from phone (Free up space) : PLUS

Sur iPhone, PLUS est un achat intégré ; sur Android, vous l'activez avec une clé de licence ou un import par QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Protégez aussi la copie du cloud : [Sauvegarde 3-2-1 à la maison](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) montre comment placer une deuxième copie sur un NAS depuis votre ordinateur. Si vous utilisez aussi RcloneView Desktop, importez tous ses distants avec un seul QR, et une seule licence PLUS couvre les deux apps.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Assistance Apple — supprimer des photos avec Photos iCloud activé](https://support.apple.com/en-us/108922)

---

**Guides associés :**

- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Stockage Google plein ? Gardez les nouvelles photos du téléphone sauvegardées dans un autre cloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
