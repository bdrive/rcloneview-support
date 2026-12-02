---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile : sauvegardez, diffusez et synchronisez votre téléphone avec votre propre cloud"
authors:
  - kai
description: "RcloneView Mobile sauvegarde les photos du téléphone, diffuse vos médias et synchronise des dossiers avec Google Drive, OneDrive, Amazon S3 ou votre NAS — 68 clouds, sans compte."
keywords:
  - RcloneView Mobile
  - sauvegarder son téléphone sur son propre cloud
  - sauvegarde des photos du téléphone sur Google Drive
  - diffuser des vidéos du cloud sur le téléphone
  - synchroniser le téléphone avec Amazon S3
  - sauvegarde du téléphone sur un Synology NAS
  - application rclone pour Android et iPhone
  - RcloneView Photo Backup
  - importer des distants rclone sur le téléphone
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile : sauvegardez, diffusez et synchronisez votre téléphone avec votre propre cloud

> Placez les photos, vidéos et dossiers de votre téléphone dans un stockage que vous payez déjà et que vous contrôlez — sans commandes et sans nouveau compte.

La plupart des applications de sauvegarde pour téléphone vous poussent vers leur propre cloud. RcloneView Mobile fonctionne à l'inverse : l'application communique directement avec 68 clouds, dont Google Drive, OneDrive, Amazon S3 et votre propre NAS, sans serveur intermédiaire et sans connexion. Si vous n'avez jamais configuré de sauvegarde cloud, ce guide vous montre ce que fait l'application et comment lancer votre première sauvegarde en quelques minutes.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## Connecter votre cloud de deux façons

Les deux options sont gratuites. **Add manually** ouvre le sélecteur "Add a cloud", organisé en Frequently used, Object Storage, File Servers, Cloud Drives et Wrappers. Google Drive et OneDrive se connectent via un navigateur ; Amazon S3 demande vos clés d'accès ; un Synology NAS peut être ajouté depuis File Servers, par exemple via SFTP ou WebDAV.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile sur iPhone : le sélecteur Add a cloud avec les groupes Frequently used et Object Storage" class="img-phone img-center" />

**Import from Desktop** est plus rapide si vous utilisez déjà RcloneView sur un ordinateur. Choisissez **Send to Mobile** sur le bureau, scannez le code QR avec "Start QR Scan" et saisissez le code PIN à 6 chiffres. Le QR est chiffré et expire au bout de 60 secondes, et rien ne transite par un serveur. Les identifiants restent dans le Keychain iOS ou le Keystore Android.

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="RcloneView Mobile sur iPhone : les étapes d'Import from Desktop avec le bouton Start QR Scan" class="img-phone img-center" />

Avec la version gratuite, vous pouvez parcourir, envoyer, télécharger, renommer et supprimer des fichiers dans chaque cloud connecté.

## Sauvegarder automatiquement photos et vidéos

**Media Backup** (PLUS) envoie les photos et vidéos nouvelles et existantes vers un dossier cloud de votre choix. La configuration demande "Where do we back up?", puis la structure des dossiers — "Year / Month folders" est la valeur par défaut. Les fichiers conservent leur format d'origine (le HEIC n'est pas converti), et l'application ne supprime jamais de fichiers dans le cloud.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Media Backup de RcloneView Mobile sur iPhone : choisir où sauvegarder photos et vidéos" class="img-phone img-center" />

Les réglages par défaut protègent votre forfait de données : "Only on Wi-Fi" est activé et "Minimum battery" est à 30 %. Sur Android, la sauvegarde s'exécute en tant que service de premier plan ; sur iPhone, iOS décide quand l'application peut travailler en arrière-plan, de sorte que la majeure partie de l'envoi se fait lorsque l'application est ouverte. Une fois les éléments vérifiés dans le cloud, **Free up space** (PLUS, Android 11+ sur Android) supprime du téléphone uniquement les copies correspondantes.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Règles de sauvegarde de RcloneView Mobile sur iPhone : Only on Wi-Fi et batterie minimale de 30 %" class="img-phone img-center" />

## Diffuser sans télécharger

**Streaming** (PLUS) lit vidéos, musique et photos directement depuis le cloud — une vidéo de vacances sur OneDrive ou un dossier de musique sur S3 — sans enregistrer de fichiers sur le téléphone. Points de reprise, sous-titres et audio en arrière-plan sont inclus.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile sur iPhone lisant une vidéo directement depuis un NAS, avec les commandes de sous-titres et d'audio" class="img-phone img-center" />

## Garder les dossiers synchronisés

Le **Sync tab** (PLUS) exécute des travaux sur des dossiers entre clouds ou entre le téléphone et le cloud. Choisissez **Backup** (la destination n'est jamais supprimée) ou **Sync** (la destination correspond à la source), et vérifiez "Preview changes" avant la première exécution. Une planification peut utiliser "Notify me", qui envoie un rappel sur lequel vous appuyez pour lancer le travail. "Run automatically" lance le travail de lui-même : sur Android à l'heure prévue ; sur iPhone, iOS décide du moment, et s'il ne peut pas s'exécuter dans l'heure, vous recevez une notification sur laquelle appuyer pour le lancer.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile sur iPhone : choisir Manual only, Notify me ou Run automatically pour un travail Sync" class="img-phone img-center" />

## Pour commencer

1. **Installez RcloneView: Photo Backup** depuis [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) ou l'[App Store](https://apps.apple.com/app/id6773249753).
2. Ajoutez votre cloud manuellement, ou importez tous les distants de RcloneView Desktop avec un seul QR — une licence PLUS couvre les deux applications.
3. Activez PLUS : sur Android avec une clé de licence ou un import QR depuis le bureau ; sur iPhone, également dans l'application.
4. Ouvrez Media Backup, choisissez le dossier de destination et lancez votre première sauvegarde.

Les souvenirs de votre téléphone se retrouvent dans le cloud de votre choix, organisés comme vous le souhaitez.

---

**Guides associés :**

- [Comment sauvegarder Google Photos sur un disque externe ou un NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Comment sauvegarder, migrer et gérer votre configuration Rclone avec RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Utiliser rclone sur un Synology NAS avec une interface graphique : sans SSH](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
