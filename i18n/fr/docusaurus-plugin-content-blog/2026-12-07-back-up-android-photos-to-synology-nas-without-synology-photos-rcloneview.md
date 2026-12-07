---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Sauvegarder automatiquement les photos Android sur un NAS Synology (sans Synology Photos) — via SMB, SFTP ou WebDAV"
authors:
  - casey
description: "Sauvegardez automatiquement les photos Android sur un NAS Synology avec RcloneView Mobile via SMB, SFTP ou WebDAV — sans Synology Photos, juste un dossier partagé et l'application."
keywords:
  - Sauvegarder automatiquement les photos Android sur un NAS Synology (sans Synology Photos)
  - sauvegarde photos Android sur NAS Synology
  - sauvegarde photos Android Synology sans Synology Photos
  - sauvegarde photos Android via SMB
  - sauvegarde photos Android via SFTP
  - sauvegarde photos Android via WebDAV
  - application Android sauvegarde photos NAS Synology
  - RcloneView Mobile Media Backup NAS
  - sauvegarde automatique du téléphone sur le NAS de la maison
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarder automatiquement les photos Android sur un NAS Synology (sans Synology Photos) — via SMB, SFTP ou WebDAV

:::tip[Réponse rapide]

- RcloneView Mobile se connecte directement à un dossier partagé de votre Synology via SMB, SFTP ou WebDAV, et **Media Backup** (PLUS) y copie en arrière-plan les photos et vidéos nouvelles et existantes. Rien n'est installé sur le NAS en dehors du service de fichiers.
- Six étapes : préparer un utilisateur et un dossier dans DSM, activer PLUS, ajouter le NAS, puis choisir le dossier, l'organisation et les règles. Gardez sous la main l'adresse du NAS, l'utilisateur et le mot de passe.
- Ajouter le NAS et le parcourir est gratuit. Media Backup est PLUS ; sur Android, vous l'activez avec une clé de licence, ou par import QR depuis RcloneView Desktop.

:::

Votre Synology contient déjà les documents de la famille et les anciennes sauvegardes du portable, et vous voulez y mettre aussi la pellicule du téléphone, sans installer de suite photo. Chaque nouvelle photo et vidéo de votre téléphone Android doit être copiée d'elle-même dans un dossier du NAS pendant que le téléphone est sur le Wi-Fi de la maison.

<!-- truncate -->

## Avant de commencer

- Un téléphone Android sous Android 7.0 ou version ultérieure.
- Un NAS Synology sur votre réseau domestique, avec son adresse locale (par exemple `192.168.1.20`) ou un nom d'hôte.
- Un utilisateur DSM pouvant écrire dans un dossier partagé. Un utilisateur dédié et un dossier comme `phone-backup` séparent la sauvegarde du reste.
- Un service de fichiers activé dans DSM : SMB, SFTP ou WebDAV (voir le tableau ci-dessous).
- Une licence PLUS : Media Backup (PLUS) en a besoin, et l'application n'a pas d'essai intégré.
- La première exécution envoie toute la pellicule : lancez-la en Wi-Fi, téléphone en charge.

La sauvegarde écrit des fichiers ordinaires dans le dossier partagé. Elle ne nécessite ni Synology Photos ni aucun autre paquet sur le NAS.

## Choisir comment le téléphone atteint le NAS

RcloneView Mobile atteint le NAS via les backends de protocole de rclone, qui font partie de ses 68 clouds. Choisissez celui que votre NAS propose déjà.

| Protocole | À activer dans DSM | Ce que demande le formulaire de l'application |
|---|---|---|
| SMB | Le service SMB ([Synology : service de fichiers Windows/macOS](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)). Si vos ordinateurs ouvrent déjà les partages du NAS, il est actif | `host`, `user`, `pass` ; le nom du partage est le premier dossier du chemin ([rclone SMB](https://rclone.org/smb/)) |
| SFTP | Le service SFTP ([Synology : SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`, `user`, `pass`, et `port` si vous l'avez modifié ([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | Le paquet WebDAV Server ([Synology : WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**, **User**, **Pass** ([rclone WebDAV](https://rclone.org/webdav/)) |

Une adresse locale comme `192.168.1.20` n'atteint le NAS que depuis votre réseau domestique. Les envois faits ailleurs échouent et attendent **Retry**, ce qui convient à un téléphone qui rentre à la maison chaque soir.

## Configuration

### Étape 1 — Préparer l'utilisateur et le dossier sur le NAS

1. Dans DSM, créez le dossier partagé pour la sauvegarde, par exemple `phone-backup`.
2. Donnez à votre utilisateur DSM les droits de lecture/écriture sur ce dossier.
3. Activez le service de fichiers choisi ci-dessus.

Vous devriez maintenant pouvoir ouvrir `phone-backup` depuis un ordinateur avec le mot de passe de cet utilisateur.

### Étape 2 — Installer l'application et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis Google Play.
2. Dans **Settings**, ouvrez License Management et utilisez **Register license** (votre e-mail et la clé de 16 caractères). Si RcloneView Desktop sur votre ordinateur a déjà PLUS, **Import QR from desktop** apporte la licence avec vos distants.

Vous devriez maintenant voir votre licence, et non "Using RcloneView for free", dans **Settings**.

### Étape 3 — Ajouter le NAS

1. Sur l'écran d'accueil, touchez **Add manually**, ou ouvrez plus tard le sélecteur **Add a cloud**.
2. Regardez sous "File Servers", ou tapez `WebDAV`, `SFTP` ou `SMB` dans le champ de recherche.
3. Nommez le distant, par exemple `My NAS`, et remplissez les champs du tableau. Pour WebDAV, l'**Url** est l'adresse de votre NAS avec le port de WebDAV Server et `https://`.
4. Touchez **Save and verify**.

Vous devriez maintenant voir `My NAS` sous "My clouds" dans l'onglet **Home**. Ouvrez-le et naviguez jusqu'à `phone-backup` pour confirmer que l'utilisateur voit le dossier.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulaire Add WebDAV de RcloneView Mobile avec le nom de distant My NAS, l'Url https://nas.example.com/webdav, l'utilisateur demo, un champ Pass vide, Advanced settings et le bouton Save and verify" class="img-phone img-center" />

L'adresse de la capture est un exemple. Le mot de passe est stocké dans l'Android Keystore.

Le NAS est déjà dans RcloneView Desktop ? Choisissez plutôt **Import**, scannez le QR de **Send to Mobile** et saisissez le code PIN à 6 chiffres. Vous n'avez pas à taper l'adresse ni le mot de passe.

### Étape 4 — Diriger Media Backup vers le dossier du NAS

1. Touchez l'onglet **Media Backup**, parcourez l'introduction et autorisez l'accès aux photos et vidéos.
2. Sous "Where do we back up?", sélectionnez `My NAS`.
3. Définissez le dossier de sauvegarde dans votre partage, par exemple `phone-backup/media-backup` (avec SMB, le nom du partage vient en premier).

Vous devriez maintenant voir le NAS sélectionné et le chemin de destination complet dans l'aperçu.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Écran Where do we back up? de RcloneView Mobile avec le distant Home NAS WebDAV sélectionné, SFTP Server, S3 Archive et Encrypted NAS également listés, media-backup comme dossier de sauvegarde et un aperçu du chemin" class="img-phone img-center" />

La capture utilise un distant de démonstration nommé Home NAS WebDAV ; votre liste affiche `My NAS`. Un téléphone a une seule destination de sauvegarde. Choisissez ici le NAS, et copiez depuis le NAS lorsque vous voulez une deuxième copie (voir Aller plus loin).

### Étape 5 — Choisir l'organisation des dossiers

1. Sous "Folder layout", gardez **Year / Month folders**.

Vous devriez maintenant voir l'organisation dans le résumé ; le NAS reçoit des dossiers du type `2026/12`.

### Étape 6 — Définir les règles de sauvegarde et démarrer

1. Sous "Backup rules", laissez **Only on Wi-Fi** activé et **Minimum battery** à 30 %.
2. Gardez **Photos** et **Videos** activés ; activez les captures d'écran si vous les voulez.
3. Touchez **Start backup**.

Vous devriez maintenant voir "Looking through your media" pendant que l'application parcourt la bibliothèque, puis le nombre d'envois.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Écran Backup rules de RcloneView Mobile avec Only on Wi-Fi activé, Minimum battery 30 %, Photos et Videos activés, Screenshots désactivé et le bouton Start backup" class="img-phone img-center" />

Les fichiers arrivent sur le NAS dans leur format d'origine : le HEIC n'est pas converti et les paires RAW+JPG sont toutes deux envoyées.

## La laisser tourner en arrière-plan

Sur Android, Media Backup s'exécute comme service de premier plan après que vous avez quitté l'application. La gestion de batterie du fabricant peut tout de même l'arrêter : réglez donc l'utilisation de la batterie de l'application sur **Unrestricted**, comme l'application le suggère. Si rien ne bouge pendant une journée, vous recevez le rappel "Backup hasn't progressed for a day".

## Vérifier que cela a fonctionné

1. Dans l'onglet **Home**, ouvrez `My NAS` et entrez dans les dossiers `Year / Month`. Les photos les plus récentes devraient s'y trouver.
2. Dans l'onglet **Media Backup**, touchez **Run check now** sous "Check backup integrity". L'application compare les médias du téléphone avec la copie sur le NAS.
3. Activez **Monthly auto check** pour que la comparaison se répète d'elle-même.

Vous devriez maintenant voir `All items verified ({count})`. "Missing files detected" signifie que certains éléments ne sont jamais arrivés ; la vérification les renvoie.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone et Android

| | Android | iPhone |
|---|---|---|
| Sauvegarde en arrière-plan | Service de premier plan ; réglez l'utilisation de la batterie sur **Unrestricted** | iOS décide quand l'application peut s'exécuter, donc la plupart des envois ont lieu application ouverte |
| Accès aux photos | Lit les originaux avec les données de localisation | "Only the photos you selected will be backed up" si vous avez accordé un accès limité |
| Obtenir PLUS | Clé de licence, ou import QR depuis RcloneView Desktop | Achat intégré, clé de licence ou import QR |

## Aller plus loin

- **Free up space** (PLUS, dans Media Backup) supprime les photos du téléphone seulement après que chacune correspond à sa copie sur le NAS. Android 11+ est requis. Touchez **Start check**, puis `Remove {count} ({size})` ; les éléments supprimés restent 30 jours dans la corbeille du système et dans la **Trash** de l'application.
- **Une copie hors site :** une tâche Sync (PLUS) dans l'onglet **Sync** peut copier `phone-backup` du NAS vers un cloud comme Backblaze B2. Choisissez **Backup** comme opération pour que rien ne soit supprimé à la destination.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| **Save and verify** échoue | Adresse, port ou mot de passe erroné, ou service de fichiers désactivé | Vérifiez le service dans DSM et connectez-vous depuis un ordinateur avec le même utilisateur |
| Les envois échouent hors de chez vous | L'adresse du NAS est une adresse du réseau domestique | Touchez **Retry** à la maison, ou laissez **Only on Wi-Fi** activé et laissez-la rattraper son retard |
| Les envois s'arrêtent écran éteint | La gestion de batterie a mis l'application en pause | Réglez l'utilisation de la batterie sur **Unrestricted** |
| "Media backup is a PLUS feature" | Pas de licence PLUS sur le téléphone | **Register license**, ou importez le QR depuis RcloneView Desktop |
| Un motif d'échec sur certains éléments | L'utilisateur n'a pas le droit d'écriture sur le dossier | Donnez à l'utilisateur DSM la lecture/écriture sur le partage, puis touchez **Retry** |

## FAQ

**Si je supprime une photo sur le téléphone, disparaît-elle du NAS ?** Non. Media Backup ne fait que copier ("We never delete cloud files").

**Les Live Photos sont-elles conservées ?** Seule l'image fixe est sauvegardée.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter le NAS, l'import QR depuis le bureau et la navigation dans les fichiers : gratuits.
- Media Backup et Check backup integrity : PLUS.
- Free up space : PLUS (Android 11+).
- Tâches Sync dans l'onglet Sync : PLUS.

iPhone : achetez PLUS par achat intégré. Android : activez-le avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les photos sur le NAS, donnez-leur une copie hors de la maison : [Sauvegarde 3-2-1 à la maison : un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) la met en place depuis votre ordinateur.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology : WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Guides associés :**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Sauvegarde 3-2-1 à la maison : un NAS et un cloud, configurés depuis votre bureau](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → cloud, en toute simplicité : sauvegardes hors site et synchronisation avec RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
