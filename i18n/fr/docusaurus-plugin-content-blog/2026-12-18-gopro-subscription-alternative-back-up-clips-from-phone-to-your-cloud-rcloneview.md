---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "Alternative à l'abonnement GoPro : sauvegarder les clips de votre téléphone dans votre propre cloud — Google Drive, OneDrive ou Backblaze B2"
authors:
  - kai
description: "Une alternative à l'abonnement GoPro : RcloneView Mobile sauvegarde les clips de caméra d'action de votre téléphone dans Google Drive, OneDrive ou Backblaze B2 et les vérifie."
keywords:
  - Alternative à l'abonnement GoPro sauvegarder les clips de votre téléphone dans votre propre cloud
  - alternative à l'abonnement GoPro
  - sauvegarder les clips GoPro du téléphone vers Google Drive
  - sauvegarder les vidéos de caméra d'action vers OneDrive
  - sauvegarder les vidéos du téléphone vers Backblaze B2
  - sauvegarde des rushs de caméra d'action sans abonnement
  - sauvegarde automatique des vidéos Android iPhone vers votre propre cloud
  - RcloneView Mobile Media Backup vidéos
  - vérifier la sauvegarde des vidéos du téléphone dans le cloud
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Alternative à l'abonnement GoPro : sauvegarder les clips de votre téléphone dans votre propre cloud — Google Drive, OneDrive ou Backblaze B2

:::tip[Réponse rapide]

- Enregistrez les clips depuis l'app de la caméra dans la photothèque de votre téléphone, puis laissez **Media Backup** (PLUS) de RcloneView Mobile copier chaque nouvelle photo et vidéo dans un dossier Google Drive, OneDrive ou Backblaze B2.
- Cinq étapes sur le téléphone : activer PLUS, ajouter le cloud, choisir le dossier, l'organisation et les règles. **Check backup integrity** (PLUS) confirme que chaque clip est arrivé.
- Ajouter des clouds et les parcourir est gratuit. iPhone : achat intégré. Android : une clé de licence, ou l'import par QR depuis RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Vous filmez avec une caméra d'action, vous transférez les meilleurs clips sur votre téléphone via l'app de la caméra, et la seule autre copie se trouve dans un cloud par abonnement que vous pensez résilier. Vous voulez ces clips dans un stockage que vous payez déjà ou que vous contrôlez, envoyés depuis le Wi-Fi d'hôtels et de campings qui coupe au milieu d'un fichier 4K.

<!-- truncate -->

## Avant de commencer

- **Les clips doivent être dans la photothèque du téléphone.** Media Backup (PLUS) lit Photos sur iPhone et la galerie sur Android. Enregistrez ou exportez chaque clip à cet endroit depuis l'app GoPro Quik (ou l'app de DJI). RcloneView ne se connecte ni à la caméra ni au cloud de GoPro et ne peut rien importer depuis eux.
- **Vous quittez l'abonnement ?** Consultez les conditions de GoPro avant de résilier, pour savoir ce que deviennent les vidéos stockées dans leur cloud.
- **Un téléphone** sous iOS 15 ou ultérieur, ou Android 7.0 ou ultérieur.
- **Un compte cloud :** Google Drive, OneDrive ou un bucket Backblaze B2 avec un **Application Key ID** et une **Application Key** ([Backblaze : créer des clés d'application](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
- **Une licence PLUS.** Media Backup en a besoin, et l'app n'a pas d'essai intégré.

## Configuration

### Étape 1 — Installer l'app et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis Google Play ou l'App Store.
2. iPhone : achetez PLUS dans l'app (« Plus Yearly » ou « Plus Lifetime »). Android : ouvrez **Settings** › License Management et utilisez **Register license** (e-mail et clé de 16 caractères) ou **Import QR from desktop**.

Vous devriez maintenant voir votre licence au lieu de « Using RcloneView for free » dans **Settings**.

### Étape 2 — Ajouter votre cloud

1. Sur l'écran d'accueil, touchez **Add manually**, ou ouvrez le sélecteur **Add a cloud** depuis **Home**.
2. **Google Drive ou OneDrive :** tapez son nom dans le champ de recherche, sélectionnez-le et connectez-vous dans le navigateur intégré.
3. **Backblaze B2 :** recherchez `b2`, sélectionnez-le et saisissez le Key ID dans `account` et l'Application Key dans `key` ([rclone B2](https://rclone.org/b2/)).
4. Nommez le distant, par exemple `ClipsB2`, et enregistrez.

Vous devriez maintenant voir le cloud sous « My clouds » dans l'onglet **Home**. L'app communique directement avec 68 clouds, sans serveur intermédiaire. Déjà configuré dans RcloneView Desktop ? Touchez plutôt **Import**, scannez le QR **Send to Mobile** et saisissez le code PIN à 6 chiffres ; pas besoin de vous reconnecter.

Sur le téléphone, Google Drive se connecte via le client OAuth partagé de rclone : nous ne pouvons donc pas promettre combien de temps cette connexion restera stable. Pour une archive à laquelle vous ne voulez plus penser, B2 utilise des clés.

### Étape 3 — Choisir le dossier de destination

1. Ouvrez l'onglet **Media Backup**, parcourez l'introduction et autorisez l'accès aux photos et vidéos.
2. Sous « Where do we back up? », choisissez votre cloud et saisissez un dossier, par exemple `action-cam`.

Vous devriez maintenant voir le cloud et le dossier sélectionnés. Il y a une seule destination de sauvegarde par téléphone : choisissez le cloud que vous voulez garder.

### Étape 4 — Choisir l'organisation des dossiers

1. Sous « Folder layout », gardez **Year / Month folders**.

Vous devriez maintenant voir l'organisation dans le récapitulatif. Un voyage en juillet atterrit dans `2026/07`.

### Étape 5 — Définir les règles et démarrer

1. Sous « Backup rules », laissez **Only on Wi-Fi** activé (par défaut), pour que les clips 4K ne touchent jamais à vos données mobiles.
2. Laissez **Minimum battery** à 30 %.
3. Laissez **Videos** activé. Désactivez **Photos** si vous ne voulez que les clips ; les captures d'écran sont désactivées par défaut.
4. Touchez **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Écran Backup rules de RcloneView Mobile avec Only on Wi-Fi activé, Minimum battery 30 %, Photos et Videos activés, Screenshots désactivé et le bouton Start backup" class="img-phone img-center" />

Vous devriez maintenant voir « Looking through your media » pendant que l'app analyse la photothèque, puis le nombre d'envois. Les clips nouveaux et existants sont envoyés dans leur format d'origine.

## Envoyer de gros clips sur le Wi-Fi de voyage

- **Envois échoués :** Media Backup indique la raison de chaque échec en termes simples, avec **Retry**. Touchez-le une fois sur un meilleur Wi-Fi.
- **Pause :** vous pouvez mettre la sauvegarde en pause à tout moment, même pendant qu'elle attend le Wi-Fi ou la charge.
- **Blocage :** si rien n'avance pendant une journée, vous recevez « Backup hasn't progressed for a day ».
- **Android :** la sauvegarde continue en arrière-plan. Si le gestionnaire de batterie du fabricant l'arrête, réglez l'utilisation de la batterie de l'app sur **Unrestricted**.
- **iPhone :** iOS décide quand l'app peut travailler en arrière-plan, donc la plupart des envois se font app ouverte. En voyage, ouvrez l'app sur le Wi-Fi pendant que le téléphone charge la nuit.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Écran Media backup de RcloneView Mobile affichant DONE 48 of 48 items, un dossier de destination avec Year / Month folders et Photos + Videos, Done 48, Pending 0, Errors 0, les règles de sauvegarde et la carte Check backup integrity" class="img-phone img-center" />

La capture utilise une destination WebDAV de démonstration ; la vôtre affiche votre cloud et votre dossier. **Done**, **Pending** et **Errors** indiquent d'un coup d'œil si des clips sont encore en attente.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Vérifier que cela a fonctionné

1. Dans l'onglet **Home**, ouvrez votre cloud et allez dans `action-cam/2026/…`. Vos clips devraient s'y trouver.
2. Dans l'onglet **Media Backup**, touchez **Check backup integrity** (PLUS), puis **Run check now**. L'app compare les médias du téléphone avec le cloud.
3. Activez **Monthly auto check**.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Écran Media backup de RcloneView Mobile avec le message All items verified (48) après une vérification d'intégrité" class="img-phone img-center" />

Vous devriez maintenant voir « All items verified (N) ». « Missing files detected » signifie que certains clips ne sont jamais arrivés ; la vérification les renvoie.

## iPhone et Android

| | Android | iPhone |
|---|---|---|
| Sauvegarde en arrière-plan | Continue de tourner ; réglez l'utilisation de la batterie sur **Unrestricted** | Opportuniste ; la plupart des envois se font app ouverte |
| Accès aux photos | Lit les originaux avec les données de localisation | « Only the photos you selected will be backed up » si vous avez accordé un accès limité |
| Obtenir PLUS | Clé de licence, ou import par QR depuis RcloneView Desktop | Achat intégré, clé de licence ou import par QR |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Un clip n'apparaît jamais dans la sauvegarde | Il n'est encore que dans l'app de la caméra, pas dans la photothèque | Enregistrez-le dans Photos ou la galerie du téléphone, puis attendez la prochaine analyse |
| « Media backup is a PLUS feature » | Pas de licence PLUS sur le téléphone | Activez PLUS (étape 1) |
| Les envois attendent pendant des heures | **Only on Wi-Fi** est activé et le téléphone est sur les données mobiles, ou la batterie est sous 30 % | Connectez-vous au Wi-Fi et chargez ; sur iPhone, gardez l'app ouverte |
| Éléments en échec dans Media Backup | Le Wi-Fi a coupé pendant l'envoi | Touchez **Retry** sur une connexion stable |
| Les envois vers Google Drive s'arrêtent avec un message de connexion | La connexion a expiré | Touchez **Re-authenticate** sur le distant |

## FAQ

**Si je supprime un clip sur le téléphone, est-il supprimé du cloud ?** Non. Media Backup ne fait que copier : « We never delete cloud files ».

**Puis-je ensuite retirer les clips de mon téléphone ?** Oui, avec **Free up space** (PLUS) dans Media Backup. Il ne supprime que les éléments identiques à leur copie dans le cloud, et ils restent 30 jours dans la corbeille du téléphone. Avec Photos iCloud activé, la suppression atteint aussi iCloud. Sur Android, il faut Android 11+.

## Ce qui est gratuit et ce qui demande PLUS

- Ajouter Google Drive, OneDrive ou B2, l'import par QR depuis l'ordinateur, la navigation et les transferts : gratuit
- Media Backup : PLUS
- Check backup integrity : PLUS
- Free up space : PLUS (Android 11+ sur Android)

iPhone : achetez PLUS par achat intégré. Android : une clé de licence, ou l'import par QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Vous montez aussi sur ordinateur ? RcloneView Desktop envoie tous ses distants au téléphone avec un seul QR, et une seule licence PLUS couvre les deux apps. Voir [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [rclone B2](https://rclone.org/b2/) · [Backblaze : créer des clés d'application](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Guides associés :**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Libérer de l'espace sur l'iPhone sans perdre de photos : ne supprimer que ce qui est vérifié dans votre cloud](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Sauvegarder les photos Android vers OneDrive, puis libérer de l'espace sur le téléphone en toute sécurité](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [Envoyer les rushs vers le Google Drive de votre monteur sans les télécharger d'abord](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
