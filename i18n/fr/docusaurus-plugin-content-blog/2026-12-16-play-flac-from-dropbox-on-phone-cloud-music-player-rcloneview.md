---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "Lire des FLAC depuis Dropbox ou votre NAS sur votre téléphone sans les télécharger — avec RcloneView Mobile"
authors:
  - alex
description: "Lire des FLAC depuis Dropbox ou votre NAS sur votre téléphone sans les télécharger : RcloneView Mobile diffuse la musique directement depuis le cloud, avec les commandes sur l'écran verrouillé."
keywords:
  - lire des FLAC depuis Dropbox ou votre NAS sur votre téléphone sans télécharger
  - diffuser des FLAC depuis Dropbox sur iPhone
  - diffuser des FLAC depuis un NAS sur Android
  - lecteur de musique cloud FLAC
  - lire de la musique depuis WebDAV sur téléphone
  - app de streaming musical pour Synology NAS
  - RcloneView Mobile streaming
  - lire de la musique sans perte depuis un stockage cloud
  - app lecteur de musique Dropbox
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Lire des FLAC depuis Dropbox ou votre NAS sur votre téléphone sans les télécharger — avec RcloneView Mobile

:::tip[Réponse rapide]

- RcloneView Mobile lit les fichiers FLAC, MP3, M4A, AAC, OGG, Opus et WAV directement depuis Dropbox ou votre NAS (via WebDAV) avec **Streaming** (PLUS). Rien n'est enregistré sur le téléphone, et la lecture continue sur l'écran verrouillé.
- Quatre étapes : activer PLUS, ajouter Dropbox ou le NAS, ouvrir le dossier de musique, toucher une piste. Préparez votre connexion Dropbox ou l'adresse, l'utilisateur et le mot de passe du NAS.
- Ajouter des clouds et les parcourir est gratuit. Streaming est PLUS : un achat intégré sur iPhone ; sur Android, une clé de licence ou l'import QR depuis RcloneView Desktop.

:::

Vos CD numérisés sont stockés en FLAC dans Dropbox ou sur un Synology à la maison, quelques centaines de gigaoctets qui ne tiendront jamais sur le téléphone. Vous voulez choisir un album dans le train et le lire, sans télécharger d'abord chaque fichier puis le supprimer ensuite pour récupérer de la place.

<!-- truncate -->

## Avant de commencer

- Un iPhone sous iOS 15.0 ou ultérieur, ou un téléphone Android sous Android 7.0 ou ultérieur.
- **RcloneView: Photo Backup** (le nom de RcloneView Mobile dans les stores) depuis Google Play ou l'App Store.
- Une licence PLUS : Streaming (PLUS) en a besoin, et l'app n'a pas d'essai intégré.
- Pour Dropbox : votre connexion Dropbox.
- Pour un NAS : une adresse WebDAV, un utilisateur et un mot de passe. Sur un Synology, c'est le paquet WebDAV Server ; son port HTTPS par défaut est 5006 ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), en décembre 2026).
- Votre musique rangée en dossiers par artiste ou par album. L'app n'a pas de recherche dans le cloud, vous naviguerez donc jusqu'à l'album.

## Configuration

### Étape 1 — Activer PLUS

1. Ouvrez **Settings** dans l'app et allez dans License Management.
2. Sur iPhone, achetez « Plus Yearly » ou « Plus Lifetime » dans l'app. Sur Android, utilisez **Register license** avec votre e-mail et la clé de 16 caractères, ou **Import QR from desktop** si RcloneView Desktop sur votre ordinateur a déjà PLUS.

Vous voyez maintenant votre licence dans la zone du compte de **Settings** au lieu de « Using RcloneView for free ».

### Étape 2 — Ajouter Dropbox ou votre NAS

1. Sur l'écran d'accueil, touchez **Add manually**, ou ouvrez plus tard le sélecteur **Add a cloud** depuis l'onglet **Home**.
2. Pour Dropbox, choisissez-le dans la liste ou tapez `Dropbox` dans la zone de recherche, puis connectez-vous. La connexion s'ouvre dans un navigateur intégré à l'app.
3. Pour le NAS, choisissez **WebDAV** sous « Frequently used ». Saisissez un **Remote name** comme `Home NAS`, l'**Url** (par exemple `https://192.168.1.20:5006`, l'adresse de votre NAS et le port WebDAV), le **User** et le **Pass**, puis touchez **Save and verify** ([rclone WebDAV](https://rclone.org/webdav/)).

Vous voyez maintenant le nouveau distant sous « My clouds » dans l'onglet **Home**.

Vous utilisez déjà Dropbox ou le NAS dans RcloneView Desktop ? Choisissez plutôt **Import** : sur l'ordinateur, cliquez sur **Send to Mobile**, puis dans l'app touchez **Start QR Scan** et saisissez le PIN à 6 chiffres. Le QR expire au bout de 60 secondes, et une licence PLUS du bureau est transmise avec lui.

### Étape 3 — Ouvrir votre dossier de musique

1. Dans l'onglet **Home**, touchez le distant.
2. Descendez jusqu'au dossier de l'album, par exemple `Music` › `Artist` › `Album`. Passez de la liste à la grille, et triez par **Name** pour garder l'ordre des pistes.

Vous voyez maintenant les fichiers `.flac` de l'album avec leur taille.

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="Navigateur de fichiers de RcloneView Mobile à la racine d'un distant NAS WebDAV nommé Home NAS WebDAV, avec cinq dossiers : Documents, Encrypted, Music, Photos et Videos" class="img-phone img-center" />

Le distant de la capture est un serveur WebDAV de démonstration nommé Home NAS WebDAV ; votre liste affiche vos propres dossiers NAS ou Dropbox.

### Étape 4 — Toucher une piste et lire

1. Touchez le premier fichier FLAC. La lecture démarre pendant que rclone récupère le fichier depuis le cloud ; rien n'est écrit dans le stockage du téléphone.
2. Utilisez **Next track**, **Shuffle** ou **Repeat** (toutes ou une seule) pour lire le reste du dossier.
3. Verrouillez le téléphone. L'audio continue, et les commandes de l'écran verrouillé / Now Playing mettent en pause et passent à la suite.

Vous entendez maintenant l'album et voyez la piste sur l'écran verrouillé.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Régler le streaming pour les données mobiles

1. Ouvrez **Settings** et faites défiler jusqu'à **Streaming**.
2. Activez **Play only on Wi-Fi** si un album FLAC en données mobiles épuiserait votre forfait. Si vous le laissez désactivé, l'app affiche à la place un avertissement sur les données cellulaires.
3. Laissez **Auto-play next item** activé pour que le dossier soit lu en entier.
4. **Clear resume history** supprime les positions de lecture enregistrées.

Vous voyez maintenant les trois options Streaming avec vos choix.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Écran Settings de RcloneView Mobile avec une PLUS Lifetime License dans la zone du compte, Appearance, Language, Clear cache 0 B, Download location Files app > RcloneView et la section Streaming avec Play only on Wi-Fi désactivé, Auto-play next item activé et Clear resume history" class="img-phone img-center" />

Les fichiers FLAC sont plus volumineux que les MP3, donc un album sans perte consomme plus de données par minute. Un NAS joint par une adresse domestique comme `192.168.1.20` ne diffuse que sur le Wi-Fi de la maison.

## Vérifier que cela a fonctionné

1. Écoutez une piste en entier, puis passez à la suivante avec **Next track**.
2. Verrouillez le téléphone, mettez en pause depuis l'écran verrouillé, puis reprenez.
3. Lisez un deuxième album d'un autre dossier pour confirmer que toute la bibliothèque est accessible.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Obtenir PLUS | Achat intégré, clé de licence ou import QR | Clé de licence, ou import QR depuis RcloneView Desktop (pas d'achat intégré) |
| Audio en arrière-plan | Continue avec les commandes de l'écran verrouillé | Continue avec les commandes de l'écran verrouillé |
| Où **Download** enregistre un fichier | Files app > RcloneView | Download/RcloneView |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| « Streaming is a PLUS feature » | Pas de licence PLUS sur ce téléphone | Activez PLUS (Étape 1), ou utilisez **Download and open** |
| « This format isn't supported » | Le lecteur ne prend pas en charge le codec du fichier | Touchez **Download and open in another app** |
| Le NAS ne s'ouvre pas hors de chez vous | L'**Url** WebDAV est une adresse du réseau domestique | Lisez depuis le NAS sur le Wi-Fi de la maison, ou gardez les albums de voyage dans Dropbox |
| Dropbox vous demande de vous reconnecter | La connexion a expiré | Touchez **Re-authenticate** sur le distant |
| Rien ne se lit en données mobiles | **Play only on Wi-Fi** est activé | Désactivez-le dans **Settings** › **Streaming** |

## FAQ

**Puis-je écouter hors ligne en avion ?** Streaming ne met pas les fichiers en cache pour un usage hors ligne. Avant de partir, ouvrez le menu ⋯ de chaque fichier et touchez **Download**, qui enregistre une copie sur le téléphone (gratuit).

**L'app lit-elle mes fichiers depuis un serveur Bdrive ?** Non. L'app communique directement avec Dropbox ou votre NAS ; il n'y a ni serveur intermédiaire ni compte.

**Puis-je diffuser des vidéos depuis le même NAS ?** Oui. Streaming (PLUS) lit aussi les formats MP4, MKV, MOV et d'autres formats vidéo, et affiche les photos sans les télécharger.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter Dropbox ou un NAS, et l'import QR depuis le bureau : gratuit.
- Parcourir les dossiers, **Download**, l'onglet **Transfers** : gratuit.
- Diffuser musique, vidéos et photos : PLUS.

iPhone : achetez PLUS par achat intégré. Android : activez-le avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les albums lus, la même app peut sauvegarder votre pellicule sur le NAS avec Media Backup (PLUS) : [Sauvegarder automatiquement les photos Android sur un Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview).

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Guides associés :**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Sauvegarder automatiquement les photos Android sur un Synology NAS (sans Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Montage rclone pour Plex et Jellyfin sans saccades : le montage Media Streaming](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
