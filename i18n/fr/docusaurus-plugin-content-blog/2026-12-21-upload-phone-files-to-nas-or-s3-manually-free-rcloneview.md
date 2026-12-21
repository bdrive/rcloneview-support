---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "Envoyer des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3 (gratuit) — Étape par étape avec RcloneView Mobile"
authors:
  - steve
description: "Envoyez gratuitement des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3 avec RcloneView Mobile : ajoutez le stockage, choisissez les fichiers, suivez-les dans Transfers."
keywords:
  - Envoyer des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3 (gratuit)
  - envoyer des photos du téléphone vers un NAS
  - envoyer des fichiers de l'iPhone vers un bucket S3
  - application Android pour envoyer vers un bucket S3
  - envoyer des photos du téléphone vers un Synology NAS en WebDAV
  - envoyer des photos vers Wasabi depuis le téléphone
  - application gratuite d'envoi S3 iPhone Android
  - RcloneView Mobile envoi
  - application de transfert de fichiers du téléphone vers le NAS
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Envoyer des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3 (gratuit) — Étape par étape avec RcloneView Mobile

:::tip[Réponse rapide]

- Ajoutez votre NAS (WebDAV, SFTP ou SMB) ou votre bucket S3 (Amazon S3, Wasabi et autres stockages compatibles S3) à RcloneView Mobile, ouvrez le dossier de destination, touchez l'envoi et choisissez **Photos & videos**, **Take photo** ou **Files**.
- Cinq étapes. Ayez sous la main l'adresse, l'utilisateur et le mot de passe du NAS, ou la clé d'accès, la clé secrète et l'endpoint du bucket. Pas de compte, pas de serveur intermédiaire.
- Les envois manuels et l'onglet **Transfers** avec **Retry** sont Free. La sauvegarde automatique de toute la pellicule, c'est Media Backup (PLUS).

:::

Vous photographiez sur le terrain et choisissez vos meilleures images sur le téléphone : quelques photos, quelques clips, peut-être des fichiers RAW passés de l'appareil photo à l'app Fichiers. Vous voulez ces originaux sur votre propre NAS à la maison et dans un bucket S3 hors site, deux copies sous votre contrôle, sans application d'abonnement juste pour les déplacer.

<!-- truncate -->

## Avant de commencer

- Un iPhone sous iOS 15.0 ou ultérieur, ou un téléphone Android sous Android 7.0 ou ultérieur.
- **Pour le NAS :** un service de fichiers accessible depuis le téléphone, et un utilisateur ayant le droit d'écriture sur un dossier partagé. Sur un Synology, ce peut être le paquet [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), SFTP ou SMB.
- **Pour le bucket :** un ID de clé d'accès et une clé d'accès secrète autorisés à écrire dans le bucket, ainsi que la région et l'endpoint du bucket.
- Environ cinq minutes pour la première configuration. Ensuite, chaque envoi tient en trois touches.

## Configuration

### Étape 1 — Installer RcloneView Mobile

1. Installez **RcloneView: Photo Backup** depuis Google Play ou l'App Store.
2. Ouvrez-la. Pas d'inscription : l'écran d'accueil propose **Import**, **Add manually** et **Maybe later**.

Vous devriez maintenant voir l'écran d'accueil "Your desktop, in your hand.".

Vous utilisez déjà RcloneView Desktop avec le NAS et le bucket ? Touchez **Import**, puis sur l'ordinateur cliquez sur **Send to Mobile** dans l'onglet **Remote**, scannez le QR et saisissez le code PIN à 6 chiffres. Le QR expire après 60 secondes. Les deux distants arrivent d'un coup, et vous pouvez passer à l'étape 4.

### Étape 2 — Ajouter le NAS

1. Touchez **Add manually**. Le sélecteur **Add a cloud** couvre les 68 clouds de l'application et s'ouvre avec les groupes "Frequently used", "Object Storage", "File Servers", "Cloud Drives" et "Wrappers".
2. Sous "File Servers", touchez le protocole que propose votre NAS. Ici, WebDAV.
3. Remplissez le formulaire :
   - **Remote name :** `My NAS`
   - **Url :** l'adresse de votre NAS avec `https://` et le port défini dans le paquet WebDAV Server, sous la forme `https://nas.example.com:port`
   - **User** et **Pass :** l'utilisateur du NAS autorisé à écrire dans le dossier partagé
4. Touchez **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulaire Add WebDAV de RcloneView Mobile avec Remote name My NAS, l'Url https://nas.example.com/webdav, User demo, le champ Pass vide, Advanced settings et le bouton Save and verify" class="img-phone img-center" />

Vous devriez maintenant voir `My NAS` sous "My clouds" dans l'onglet **Home**. Le mot de passe est rangé dans le trousseau iOS ou l'Android Keystore ; l'application ne garde aucun fichier rclone.conf sur le téléphone.

Pour SFTP, le formulaire demande les options rclone `host`, `user` et `pass` ; pour SMB, le nom du partage est le premier dossier du chemin ([rclone SFTP](https://rclone.org/sftp/), [rclone SMB](https://rclone.org/smb/)).

### Étape 3 — Ajouter le bucket S3

1. Rouvrez le sélecteur **Add a cloud** et tapez `S3` dans le champ de recherche, ou regardez sous "Object Storage".
2. Touchez la carte de votre fournisseur, par exemple Amazon S3 ou Wasabi.
3. Remplissez les champs affichés par le formulaire. Ce sont les options S3 de rclone ([rclone S3](https://rclone.org/s3/)) : `access_key_id`, `secret_access_key`, `region` et, pour Wasabi, l'`endpoint` de la région de votre bucket. En décembre 2026, la [liste des URL de service](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) de Wasabi indique `s3.wasabisys.com` pour US East 1.
4. Donnez-lui un nom, par exemple `Offsite Bucket`, et enregistrez.

Vous devriez maintenant voir `Offsite Bucket` à côté de `My NAS` dans l'onglet **Home**. Ouvrez-le : vos buckets apparaissent comme dossiers de premier niveau.

### Étape 4 — Ouvrir le dossier de destination

1. Dans **Home**, touchez `My NAS` et allez jusqu'au dossier de cette séance, par exemple `Photos/2026 Summer`.
2. S'il n'existe pas encore, utilisez **New folder**.

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="Navigateur de fichiers de RcloneView Mobile dans Home NAS WebDAV, Photos, 2026 Summer, listant les fichiers jpg IMG_2041 à IMG_2049 avec tailles, dates et le bouton d'envoi" class="img-phone img-center" />

Vous devriez maintenant voir le contenu du dossier avec tailles et dates. La capture utilise un distant de démonstration nommé Home NAS WebDAV.

### Étape 5 — Envoyer les fichiers

1. Touchez le bouton d'envoi. Une feuille affiche le dossier de destination et trois sources.
2. Choisissez la source :
   - **Photos & videos** — choisissez des images et des clips dans la photothèque.
   - **Take photo** — prenez une photo maintenant et envoyez-la directement dans ce dossier.
   - **Files** — choisissez des documents ou des fichiers RAW dans l'app Fichiers (iPhone) ou le sélecteur de fichiers (Android).

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="Feuille d'envoi de RcloneView Mobile pour la destination Home NAS WebDAV, Documents, avec les options Photos and videos, Take photo et Files" class="img-phone img-center" />

3. Sélectionnez les fichiers et confirmez.

Vous devriez maintenant voir les envois dans l'onglet **Transfers** sous "Preparing" et "In progress", puis sous "Recently completed". Si un nom existe déjà dans le dossier, **Add numbers and continue** conserve les deux fichiers.

### Faire la seconde copie

Répétez les étapes 4 et 5 avec `Offsite Bucket`. Envoyez depuis le téléphone une seconde fois : **Move** et **Copy** dans le navigateur de fichiers ne fonctionnent qu'à l'intérieur d'un même cloud, ils ne peuvent donc pas copier le dossier du NAS vers le bucket.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Vérifier que ça a marché

1. Ouvrez `My NAS` et le dossier de la séance. Chaque fichier doit apparaître avec sa taille et sa date.
2. Ouvrez l'onglet **Transfers**. Rien ne doit rester sous "Failed". **Transfer history** garde l'historique après la fermeture de l'application.
3. Pour un fichier à partager avec un monteur ou un retoucheur, touchez-le, choisissez **Get info** puis **Copy path**.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Sources d'envoi | **Photos & videos**, **Take photo**, **Files** | Identique |
| "My device" dans l'application | Seulement le dossier propre à l'application : Fichiers > Sur mon iPhone > RcloneView | Tout le stockage partagé une fois "All files access" accordé |
| Où **Download** enregistre | App Fichiers > RcloneView | Download/RcloneView |
| Obtenir PLUS | Achat intégré | Une clé de licence, ou import par QR depuis RcloneView Desktop |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| **Save and verify** échoue pour le NAS | URL, port, utilisateur ou mot de passe erronés, ou service WebDAV/SFTP/SMB désactivé | Ouvrez la même adresse depuis un ordinateur avec le même utilisateur, corrigez le formulaire et vérifiez à nouveau |
| Les envois finissent sous "Failed" hors de chez vous | L'adresse du NAS ne fonctionne que sur votre réseau domestique | Touchez **Retry all** une fois revenu sur le Wi-Fi de la maison |
| Le bucket reste vide ou renvoie une erreur à l'ouverture | `region` ou `endpoint` erronés, ou clé sans droit d'écriture | Copiez l'endpoint depuis la liste des régions de votre fournisseur et vérifiez les droits de la clé |
| "Re-authenticate" apparaît | Une connexion cloud a expiré | Touchez-le et reconnectez-vous ; les réglages du distant sont conservés |
| "Media backup is a PLUS feature" | Vous avez ouvert l'onglet **Media Backup** (PLUS) en Free | L'envoi manuel depuis le navigateur de fichiers reste Free ; Media Backup (PLUS) demande une licence PLUS |

## Aller plus loin

L'envoi manuel convient à une séance triée. Si vous voulez que chaque nouvelle photo et vidéo quitte le téléphone toute seule, c'est **Media Backup** (PLUS) : il copie les éléments nouveaux et existants de la pellicule vers un dossier choisi, ne supprime jamais de fichiers dans le cloud et sauvegarde les deux fichiers d'une paire RAW+JPG. Une tâche Sync (PLUS) dans l'onglet **Sync** peut ensuite copier ce dossier du NAS vers le bucket, de cloud à cloud.

## Ce qui est gratuit et ce qui demande PLUS

- Ajouter un NAS ou un bucket S3, et l'import par QR depuis RcloneView Desktop : Free.
- Parcourir, envoyer, télécharger, **New folder**, renommer, déplacer et copier à l'intérieur d'un même cloud : Free.
- L'onglet **Transfers**, **Retry** et **Transfer history** : Free.
- Media Backup et les tâches Sync : PLUS.

iPhone : achetez PLUS via un achat intégré. Android : activez-le avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Avec la séance sur le NAS et dans le bucket, lisez [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) pour voir ce que l'application peut faire d'autre avec les deux mêmes distants. Vous utilisez déjà RcloneView Desktop ? Importez tous ses distants sur le téléphone avec un seul QR, et une seule licence PLUS couvre les deux applications.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology : WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [URL de service Wasabi](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Guides associés :**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 et stockages compatibles S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Sauvegarder automatiquement les photos Android sur un Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
