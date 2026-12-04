---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "Alternative à Google Photos sans serveur : sauvegarder les photos Android dans votre propre cloud — Backblaze B2, OneDrive ou votre NAS"
authors:
  - alex
description: "Une alternative à Google Photos sans serveur : RcloneView Mobile sauvegarde automatiquement les photos et vidéos Android sur Backblaze B2, OneDrive ou votre NAS Synology."
keywords:
  - alternative à Google Photos sans serveur
  - sauvegarder les photos Android dans son propre cloud
  - sauvegarde des photos Android sur Backblaze B2
  - sauvegarde des photos Android sur un NAS Synology
  - sauvegarder les photos Android sur OneDrive
  - sauvegarde photo auto-hébergée sans Docker
  - application de sauvegarde automatique de photos Android
  - RcloneView Mobile Media Backup
  - vérifier l'intégrité de la sauvegarde photo
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Alternative à Google Photos sans serveur : sauvegarder les photos Android dans votre propre cloud — Backblaze B2, OneDrive ou votre NAS

:::tip[Réponse rapide]

- Installez RcloneView Mobile, ajoutez Backblaze B2, OneDrive ou votre NAS, puis activez **Media Backup** (PLUS) : les photos et vidéos nouvelles et existantes du téléphone sont envoyées dans un dossier de votre choix. Rien à héberger, pas de Docker, pas de compte.
- Sept étapes dans l'application. Préparez vos identifiants ou clés cloud, et prévoyez la première exécution en Wi-Fi.
- Ajouter des clouds et parcourir les fichiers est gratuit. Media Backup, Check backup integrity et Free up space sont PLUS (Android : une clé de licence, ou l'import QR depuis RcloneView Desktop).
- **Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Votre téléphone répète que le stockage Google est plein, et l'échappatoire habituelle est une galerie auto-hébergée comme Immich, qui nécessite un serveur à installer et à maintenir en marche. Vous voulez quelque chose de plus léger : chaque photo et vidéo de votre téléphone Android copiée automatiquement vers un stockage que vous contrôlez déjà, qu'il s'agisse d'un bucket Backblaze B2, d'un forfait OneDrive que vous payez de toute façon ou du NAS Synology dans le placard.

<!-- truncate -->

## Avant de commencer

- Un téléphone Android sous Android 7.0 ou ultérieur. Free up space (PLUS), la dernière étape facultative, nécessite Android 11+.
- Une destination et ses identifiants :
  - **Backblaze B2 :** un Application Key ID et une Application Key ([comment les obtenir](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
  - **OneDrive :** votre compte Microsoft ; la connexion se fait dans un navigateur intégré à l'application.
  - **NAS Synology :** SFTP ou WebDAV activé, plus un utilisateur et un mot de passe ([paramètres SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Une licence PLUS : Media Backup (PLUS) en a besoin, et RcloneView Mobile n'a pas d'essai intégré à l'application.
- Du Wi-Fi et un téléphone chargé pour la première exécution, qui envoie tout ce qui se trouve déjà sur le téléphone.

Ce que cela ne fait pas : la sauvegarde porte sur les photos et vidéos stockées sur votre téléphone. Les photos présentes uniquement dans Google Photos ne sont pas touchées, et les applications tierces ne peuvent pas les récupérer via l'API de Google : depuis le 31 mars 2025, la Google Photos Library API ne gère que les médias envoyés par l'application connectée elle-même (en décembre 2026, [annonce de Google](https://developers.google.com/photos/support/updates)). Pour les exporter, utilisez Google Takeout ([guide Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)). Ce guide ne connecte aucun distant Google Photos.

## Mise en place

### Étape 1 — Installer l'application et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis Google Play.
2. Activez PLUS. Sur Android, il n'y a pas d'achat dans l'application : utilisez **Register license** (adresse e-mail plus la clé de 16 caractères), ou **Import QR from desktop** si RcloneView Desktop possède déjà votre licence PLUS.

Vous devriez maintenant voir l'état de votre licence dans **Settings**.

### Étape 2 — Ajouter votre cloud

1. Sur l'écran d'accueil, choisissez **Add manually** (ou **Import** si vos distants sont déjà dans RcloneView Desktop).
2. Dans « Add a cloud », tapez le fournisseur dans la zone de recherche, par exemple « B2 », « OneDrive » ou « SFTP ».
3. Remplissez le formulaire : B2 demande la paire de clés ; OneDrive ouvre une page de connexion ; SFTP ou WebDAV demande l'adresse du NAS, l'utilisateur et le mot de passe.

Vous devriez maintenant voir le cloud sous « My clouds » dans l'onglet **Home**. Ouvrez-le une fois et parcourez un dossier pour confirmer que la connexion fonctionne. Les identifiants sont conservés dans l'Android Keystore.

### Étape 3 — Ouvrir Media Backup et autoriser l'accès aux photos

1. Touchez l'onglet **Media Backup**.
2. Suivez l'introduction et accordez l'accès aux photos et vidéos lorsque Android le demande.

Vous devriez maintenant voir la configuration commencer à « Where do we back up? ». Media Backup lit les originaux avec leurs données de localisation intactes.

### Étape 4 — Choisir où sauvegarder

1. Sous « Where do we back up? », choisissez le cloud de l'étape 2.
2. Définissez le dossier de sauvegarde, par exemple `media-backup`, et vérifiez l'aperçu du chemin.

Vous devriez maintenant voir le cloud choisi en surbrillance et le chemin de destination complet en dessous.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup : Where do we back up? avec Home NAS WebDAV sélectionné, SFTP Server, S3 Archive et Encrypted NAS listés, et media-backup comme dossier de sauvegarde avec un aperçu du chemin" class="img-phone img-center" />

Un téléphone sauvegarde vers une seule destination. Si vous voulez une deuxième copie, sauvegardez ici vers un cloud puis copiez à partir de celui-ci, par exemple avec une tâche Sync de cloud à cloud (PLUS) dans l'onglet **Sync** de l'application.

### Étape 5 — Choisir une organisation des dossiers

1. Sous « Folder layout », choisissez **Year / Month folders** (par défaut), **Year / Month / Day folders** ou **Flat folder**.

Vous devriez maintenant voir l'organisation choisie dans le résumé. Year / Month garde un NAS ou un bucket B2 facile à parcourir des années plus tard.

### Étape 6 — Définir les règles de sauvegarde

1. Sous « Backup rules », laissez **Only on Wi-Fi** activé (par défaut), sauf si vous avez des données mobiles illimitées.
2. Gardez **Minimum battery** à 30 % ou augmentez-le.
3. Choisissez ce qui est inclus : **Photos** et **Videos** sont activés ; les captures d'écran sont désactivées par défaut.

Vous devriez maintenant voir un résumé des règles avant l'étape finale.

### Étape 7 — Lancer la sauvegarde

1. Touchez **Start backup**.
2. Patientez pendant que « Looking through your media » parcourt la bibliothèque, puis l'envoi commence.

Vous devriez maintenant voir un compteur de progression qui se termine avec les éléments traités, zéro en attente et zéro erreur.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup terminé : DONE 48/48 items, avec Done 48, Pending 0 et Errors 0, les règles de sauvegarde et la carte Check backup integrity" class="img-phone img-center" />

Les fichiers sont envoyés dans leur format d'origine. Le HEIC reste en HEIC, et les paires RAW+JPG sont conservées toutes les deux. L'application ne supprime jamais de fichiers dans le cloud.

## Le garder actif sur Android

Android exécute Media Backup comme service de premier plan ; il continue donc de fonctionner lorsque l'application est fermée. Les économiseurs de batterie des fabricants peuvent toutefois l'arrêter. Ouvrez les paramètres de batterie de l'application et réglez l'utilisation de la batterie sur **Unrestricted**, le réglage que l'application suggère elle-même. Si les envois restent bloqués pendant une journée, l'application vous le rappelle avec « Backup hasn't progressed for a day ».

## Vérifier que cela a fonctionné

1. Dans l'onglet **Media Backup**, repérez « Check backup integrity » (PLUS), qui compare les médias du téléphone avec la copie dans le cloud, et touchez **Run check now**.
2. Attendez le résultat.

Vous devriez maintenant voir « All items verified » avec un nombre. Si le résultat est « Missing files detected », la vérification renvoie elle-même les éléments manquants. Activez **Monthly auto check** pour qu'elle s'exécute toute seule.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile après Check backup integrity : une barre de notification en bas indique All items verified (48)" class="img-phone img-center" />

Vous pouvez aussi ouvrir le cloud depuis l'onglet **Home** et parcourir les dossiers `Year/Month` pour voir les fichiers.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone et Android

| | Android | iPhone |
|---|---|---|
| Sauvegarde en arrière-plan | Service de premier plan ; régler l'utilisation de la batterie sur « Unrestricted » | iOS décide quand l'application peut s'exécuter, donc la plupart des envois se font quand l'application est ouverte |
| Free up space | Android 11+ | Disponible |
| Obtenir PLUS | Clé de licence, ou import QR depuis l'ordinateur | Achat intégré, clé de licence ou import QR |

## Aller plus loin : libérer de l'espace sur le téléphone

Une fois la sauvegarde vérifiée, **Free up space** ne retire du téléphone que les éléments identiques à leur copie dans le cloud (« Only items that match their cloud copy are removed »). Touchez **Start check**, vérifiez la liste, puis touchez `Remove {count} ({size})`. Chaque élément est d'abord revérifié avec le cloud, et sur Android les photos retirées restent 30 jours dans la corbeille du système et dans la **Trash** de l'application. Les copies dans le cloud ne sont jamais touchées. La fonction n'est pas disponible lorsque Google Photos est la destination.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| La sauvegarde s'arrête écran éteint | L'économiseur de batterie restreint l'application | Régler l'utilisation de la batterie sur **Unrestricted** |
| « Backup hasn't progressed for a day » | Pas de Wi-Fi, ou batterie sous le minimum | Se connecter au Wi-Fi et recharger, ou ajuster **Backup rules** |
| Un élément affiche une raison d'échec | Connexion expirée ou destination injoignable | Toucher **Retry** ; si la connexion a expiré, réauthentifier le cloud |
| « Media backup is a PLUS feature » | Pas de licence PLUS sur ce téléphone | **Register license**, ou importer le QR depuis RcloneView Desktop |
| « Missing files detected » | Certains envois ne sont jamais arrivés dans le cloud | Laisser la vérification d'intégrité les renvoyer, puis la relancer |

## FAQ

**Ai-je besoin d'un serveur ?** Non. Immich a besoin d'un serveur ; RcloneView Mobile communique directement avec votre cloud ou votre NAS — il fonctionne avec 68 clouds — sans serveur intermédiaire et sans compte.

**Déplace-t-il ce qui est déjà dans Google Photos ?** Non. Il sauvegarde les médias du téléphone, nouveaux et existants. Pour les photos qui n'existent que dans Google Photos, utilisez Google Takeout.

**Puis-je ignorer certaines photos ?** Oui : marquez les éléments avec **Exclude from backup** et ils apparaissent sous le filtre « Excluded ».

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajout de clouds, import QR depuis l'ordinateur, navigation et transferts : gratuits.
- Media Backup : PLUS.
- Check backup integrity : PLUS (fait partie de Media Backup).
- Free up space : PLUS (Android 11+ sur Android).

iPhone : achetez PLUS par achat intégré. Android : activez-le avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Vous utilisez déjà RcloneView sur un ordinateur ? Importez tous vos distants depuis RcloneView Desktop avec un seul QR (**Send to Mobile**) au lieu de saisir des clés sur le téléphone, et une seule licence PLUS couvre les deux applications. Pour une vue d'ensemble incluant le streaming et la synchronisation, lisez [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Guides associés :**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Comment sauvegarder Google Photos sur un disque externe ou un NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → cloud en toute simplicité : sauvegardes hors site et synchronisation avec RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
