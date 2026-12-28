---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "Regarder les vidéos de votre NAS sur votre téléphone via WebDAV ou SFTP — sans téléchargement ni serveur multimédia"
authors:
  - alex
description: "Regardez les vidéos de votre NAS sur votre téléphone via WebDAV ou SFTP avec RcloneView Mobile : ajoutez le NAS, ouvrez le dossier et lisez MKV ou MP4 sans télécharger."
keywords:
  - 'Regarder les vidéos de votre NAS sur votre téléphone via WebDAV ou SFTP'
  - 'diffuser les vidéos du NAS sur iPhone'
  - 'diffuser les vidéos du NAS sur Android'
  - 'lecteur vidéo WebDAV pour téléphone'
  - 'lecteur vidéo SFTP iPhone Android'
  - 'lire des MKV d''un NAS Synology sur le téléphone'
  - 'streaming vidéo NAS sans Plex'
  - 'app de streaming WebDAV Synology'
  - 'streaming RcloneView Mobile'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Regarder les vidéos de votre NAS sur votre téléphone via WebDAV ou SFTP — sans téléchargement ni serveur multimédia

:::tip[Réponse rapide]

- Activez WebDAV ou SFTP sur le NAS, ajoutez-le à RcloneView Mobile, ouvrez le dossier et touchez la vidéo. **Streaming** (PLUS) la lit sans enregistrer le fichier sur votre téléphone.
- Quatre étapes. Préparez l'adresse, le port, le nom d'utilisateur et le mot de passe du NAS. Rien d'autre à installer sur le NAS que son propre service WebDAV ou SFTP.
- Ajouter le NAS et le parcourir est gratuit ; lire sans télécharger relève de PLUS. Obtenez l'app sur [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) ou l'[App Store](https://apps.apple.com/app/id6773249753).

:::

Vos films et vidéos personnelles sont sur le NAS, et Plex ou Jellyfin les diffuse sur la télévision. Mais certains fichiers ne sont jamais entrés dans la bibliothèque : un clip copié hier soir, des images de drone, un dossier d'enregistrements bruts. Vous voulez en toucher un sur votre téléphone et le regarder, sans analyser une bibliothèque ni copier d'abord 8 Go.

<!-- truncate -->

## Avant de commencer

- Un iPhone avec iOS 15.0 ou version ultérieure, ou un téléphone Android avec Android 7.0 ou version ultérieure.
- Une licence pour Streaming (PLUS). Sans elle, l'app propose **Download and open** à la place.
- Un utilisateur NAS qui peut lire le dossier de vidéos. Un accès en lecture seule suffit pour regarder.
- Une dizaine de minutes, passées surtout du côté du NAS.

C'est un lecteur de fichiers, pas un client Plex ou Jellyfin : il lit le fichier que vous touchez et n'affiche ni affiches ni listes de lecture. Le serveur multimédia peut continuer à tourner à côté.

## WebDAV ou SFTP : choisissez-en un

Les deux fonctionnent, et un seul suffit. Les ports sont les valeurs par défaut de Synology, en décembre 2026.

| | WebDAV | SFTP |
|---|---|---|
| L'activer (Synology) | Installez et ouvrez WebDAV Server, puis **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| Port par défaut | 5006 (HTTPS), 5005 (HTTP) | 22 |
| Ce que vous saisissez | Une adresse complète avec le port | Hôte, port, utilisateur, mot de passe |
| À choisir quand | Le NAS a un nom d'hôte avec un certificat valide | Vous vous connectez par adresse IP à la maison, ou n'avez pas de certificat |

SMB est une troisième option s'il est déjà actif : dans le chemin, le nom du partage vient en premier ([rclone SMB](https://rclone.org/smb/)).

## Configuration

### Étape 1 — Activer PLUS

1. Ouvrez **Settings** et touchez l'encadré sous **Account**.
2. Sur iPhone, choisissez Plus Yearly ou Plus Lifetime en achat intégré. Sur Android, saisissez une clé de licence ou utilisez l'import QR depuis RcloneView Desktop.

Vous devriez maintenant voir un badge **PLUS** dans cet encadré.

### Étape 2 — Ajouter le NAS

1. Sur **Home**, ouvrez le sélecteur **Add a cloud**. Il liste les 68 clouds de l'app ; tapez `WebDAV` ou `SFTP` dans le champ de recherche.
2. Saisissez un **Remote name** que vous reconnaîtrez, par exemple `My NAS`.
3. Pour WebDAV, remplissez **Url** avec `https://`, le nom du NAS et le port, par exemple `https://nas.example.com:5006`, puis **User** et **Pass**.
4. Pour SFTP, saisissez l'adresse du NAS dans le champ `host` de rclone, par exemple `192.168.1.20`, puis `user`, `port` et `pass` ([rclone SFTP](https://rclone.org/sftp/)).
5. Touchez **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulaire Add WebDAV de RcloneView Mobile rempli avec Remote name My NAS, une Url d'exemple et User demo, le champ Pass encore vide et le bouton Save and verify en bas" class="img-phone img-center" />

Vous devriez maintenant voir le NAS sur **Home**, sous "My clouds".

Si RcloneView Desktop connaît déjà votre NAS, vous pouvez éviter la saisie. Cliquez-y sur **Send to Mobile**, scannez le QR avec le téléphone et saisissez le code PIN à 6 chiffres avant que le code n'expire au bout de 60 secondes.

### Étape 3 — Toucher la vidéo

1. Ouvrez le NAS et allez dans le dossier, par exemple `Videos`.
2. Touchez un fichier. MP4, MOV, M4V, MKV, AVI, WebM, TS, M2TS, WMV, FLV et 3GP sont pris en charge.

Vous devriez maintenant voir l'image, avec le dossier et la taille du fichier en dessous.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile lisant la vidéo de drone Autumn bog from above.mkv depuis le dossier Videos d'un distant nommé Home NAS WebDAV, avec une barre de progression, la vitesse 1.0x et les boutons Subtitles, Audio, verrouillage et plein écran" class="img-phone img-center" />

La capture utilise un serveur de démonstration. Les commandes sous l'image :

- **Speed** : le bouton qui indique `1.0×`.
- **Subtitles** : utiliser un fichier de sous-titres avec la vidéo.
- **Audio** : changer de piste quand le fichier contient plusieurs langues.
- **Lock controls** et **Full screen** : les deux derniers boutons.

Fermez un film en cours et touchez-le de nouveau plus tard : l'app propose "Resume from" avec l'heure d'arrêt, ou "Start over".

### Étape 4 — Décider du comportement en données mobiles

1. Ouvrez **Settings** et faites défiler jusqu'à **Streaming**.
2. Activez **Play only on Wi-Fi** pour bloquer la vidéo sur votre forfait de données. Quand l'option est désactivée, l'app demande avant de lire en données mobiles.
3. Laissez **Auto-play next item** activé pour une série, ou désactivez-le pour vous arrêter après chaque fichier.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Settings de RcloneView Mobile avec la section Streaming montrant Play only on Wi-Fi désactivé, Auto-play next item activé et Clear resume history" class="img-phone img-center" />

Vos règles de lecture sont maintenant prêtes avant de quitter la maison.

## Vérifier que cela a fonctionné

1. Lisez une vidéo pendant une minute, puis faites glisser la barre de progression jusqu'au milieu. La lecture devrait reprendre à cet endroit.
2. Quittez la vidéo et rouvrez-la. "Resume from" devrait indiquer le moment où vous vous êtes arrêté.
3. Regardez dans **Download location** (**Files app > RcloneView** sur iPhone, Download/RcloneView sur Android). Le film ne devrait pas s'y trouver : les médias diffusés restent uniquement en mémoire.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Regarder hors de chez vous

Une adresse comme `192.168.1.20` n'existe qu'à l'intérieur de votre réseau domestique. Pour lire depuis un autre endroit, le NAS a besoin d'une adresse joignable de l'extérieur. Le [guide d'accès externe](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) de Synology couvre le nom d'hôte DDNS, la redirection de port et les réglages de sécurité qui vont avec. Utilisez pour cela WebDAV sur HTTPS ou SFTP, pas du HTTP simple, et saisissez ce nom d'hôte quand vous ajoutez le NAS. Le débit montant de votre connexion domestique limite alors ce qui se lit sans à-coups.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Obtenir PLUS | Achat intégré | Clé de licence, ou import QR depuis RcloneView Desktop |
| Où **Download** enregistre | Files app > RcloneView | Download/RcloneView |

Sur les deux, l'image s'arrête quand vous quittez l'app et le son continue.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| **Save and verify** échoue en WebDAV avec un mot de passe correct | L'adresse `https://` est une IP, ou le certificat est établi pour un autre nom ; rclone vérifie à la fois le certificat et le nom d'hôte ([documentation rclone](https://rclone.org/docs/#no-check-certificate)) | Utilisez le nom d'hôte du certificat, ou ajoutez le NAS via SFTP |
| "Streaming is a PLUS feature" | Pas de licence PLUS sur ce téléphone | Activez-la (Étape 1), ou touchez **Download and open** |
| "This format isn't supported" | Le lecteur ne gère pas ce codec | Touchez **Download and open in another app** |
| La vidéo se lit, mais impossible d'avancer | Le serveur n'indique pas la taille du fichier | Ajoutez le même NAS avec l'autre protocole |
| Fonctionne sur le canapé, pas dans le train | Adresse du réseau domestique, ou **Play only on Wi-Fi** est activé | Voir « Regarder hors de chez vous » et l'Étape 4 |

## FAQ

**La vidéo passe-t-elle par vos serveurs ?** Non. Le téléphone se connecte directement à votre NAS, sans serveur intermédiaire ni compte.

**Puis-je enregistrer un film pour un vol ?** Oui. Touchez **Download** sous le lecteur ou dans le menu du fichier. C'est gratuit et demande de l'espace sur le téléphone ; le streaming lui-même ne conserve aucune copie hors ligne.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter un NAS via WebDAV, SFTP ou SMB : gratuit.
- Parcourir, **Download** et ouvrir le fichier dans une autre app : gratuit.
- Diffuser vidéos, musique et photos : PLUS.

Sur iPhone, PLUS est un achat intégré. Sur Android, activez-le avec une clé de licence ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Le même distant NAS lit aussi votre musique : [Lire des FLAC depuis Dropbox ou votre NAS sur votre téléphone](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview) couvre les albums et les commandes de l'écran verrouillé. Si vous utilisez RcloneView Desktop, un seul QR importe tous ses distants sur le téléphone, et une seule licence PLUS couvre les deux apps.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Synology : WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology : SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology : accès externe](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone : SFTP](https://rclone.org/sftp/)

---

**Guides connexes :**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Lire des FLAC depuis Dropbox ou votre NAS sur votre téléphone](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [Envoyer des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Montage rclone pour Plex et Jellyfin sans saccades](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
