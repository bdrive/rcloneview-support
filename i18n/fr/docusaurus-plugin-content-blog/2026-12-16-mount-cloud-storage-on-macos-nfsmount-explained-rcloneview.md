---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "Monter un stockage cloud sur macOS : nfsmount, FUSE-T et macFUSE expliqués — sans extension du noyau"
authors:
  - robin
description: "Monter un stockage cloud sur macOS : ce que font nfsmount, FUSE-T et macFUSE, pourquoi RcloneView monte Google Drive, OneDrive ou SMB dans le Finder avec nfsmount, et les étapes."
keywords:
  - monter un stockage cloud sur macOS nfsmount FUSE-T macFUSE expliqués
  - rclone nfsmount macOS
  - rclone mount Mac sans macFUSE
  - FUSE-T vs macFUSE vs nfsmount
  - monter Google Drive dans le Finder
  - monter OneDrive sur Mac comme dossier
  - monter un partage SMB Mac rclone
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - lecteur cloud macOS sans extension du noyau
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Monter un stockage cloud sur macOS : nfsmount, FUSE-T et macFUSE expliqués — sans extension du noyau

:::tip[Réponse rapide]

- Sur macOS, RcloneView monte avec **nfsmount** : rclone lance un petit serveur NFS sur votre Mac et le client NFS intégré à macOS le rattache à un dossier. Vous n'installez ni macFUSE (une extension du noyau) ni FUSE-T.
- Quatre étapes dans Mount Manager, sans terminal : choisissez le dossier du distant, choisissez **Standard** ou **Media streaming**, choisissez un dossier vide comme emplacement de montage, puis **Save and mount**. Il vous faut macOS 12.7 ou ultérieur, RcloneView 1.7 ou ultérieur et le distant déjà ajouté.
- Le montage, les deux types de montage et Mount Manager sont gratuits. Remonter à chaque connexion nécessite **Auto mount** (PLUS).

:::

Vous voulez que Google Drive, OneDrive ou le partage SMB du bureau apparaisse dans le Finder comme n'importe quel autre dossier. Vous cherchez alors « rclone mount Mac » et trouvez trois réponses : installer macFUSE, installer FUSE-T ou utiliser nfsmount, chacune avec un fil de forum plein de plaintes. Cet article explique ce que fait chacune et configure celle qu'utilise RcloneView.

<!-- truncate -->

## nfsmount, FUSE-T et macFUSE : ce qu'est chacun

rclone peut placer un distant dans un dossier du Mac de trois façons ([documentation rclone mount](https://rclone.org/commands/rclone_mount/), en décembre 2026) :

| Méthode | Comment le dossier apparaît | Ce que vous installez | Utilisé par |
|---|---|---|---|
| **nfsmount** | rclone démarre un serveur NFS et le monte avec le client NFS intégré à macOS ([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | Rien de plus | RcloneView sur macOS (par défaut ; le type Media streaming l'utilise toujours) |
| **macFUSE** | Un pilote FUSE classique qui charge une extension du noyau macOS (kext) | macFUSE, et l'autorisation de son extension du noyau | La ligne de commande rclone (`rclone mount`) |
| **FUSE-T** | Un système FUSE alternatif qui « monte » via un serveur NFSv4 local ; pas de kext | FUSE-T | La ligne de commande rclone (`rclone mount`) |

Sur macOS 26 et ultérieur, FUSE-T peut aussi utiliser FSKit d'Apple. Un utilisateur du forum rclone [décrit cette configuration](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) pour la ligne de commande et a signalé qu'activer l'extension dans les Réglages Système a demandé plusieurs essais.

Ce que cela signifie pour vous : la fenêtre de montage de RcloneView n'utilise ni macFUSE, ni FUSE-T, ni FSKit. Elle utilise nfsmount, c'est pourquoi rien n'est à installer et aucune alerte de sécurité pour une extension du noyau n'apparaît. Si vous avez déjà installé macFUSE ou FUSE-T pour un autre outil, vous pouvez le garder ; RcloneView n'en a pas besoin.

Deux comportements de nfsmount comptent pour les étapes ci-dessous. Sans mode de cache VFS, un montage NFS sur macOS est en lecture seule. Avec `writes`, les fichiers que vous enregistrez sont d'abord écrits dans un cache local, puis téléversés une fois fermés et inutilisés pendant quelques secondes (`--vfs-write-back` de rclone, 5 secondes par défaut) ([documentation rclone mount](https://rclone.org/commands/rclone_mount/)).

## Avant de commencer

- macOS 12.7 ou ultérieur ; RcloneView 1.7 ou ultérieur (Intel ou Apple Silicon, même app).
- Le distant ajouté dans RcloneView : Google Drive ou OneDrive (connexion dans le navigateur), ou un partage SMB (hôte, nom d'utilisateur et mot de passe). Voir [Ajouter et gérer des stockages distants](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).
- Un dossier vide où monter, par exemple `/Users/Shared/RcloneView/Work`. Un dossier hors de Bureau, Documents et Téléchargements évite les demandes de confidentialité de macOS.
- De l'espace disque libre pour le cache.
- Environ cinq minutes.

## Étape 1 — Démarrer un nouveau montage dans Mount Manager

1. Cliquez sur l'onglet **Remote**, puis sur **Mount Manager**.
2. Cliquez sur **New mount**.
3. Sélectionnez le distant, puis utilisez **Browse** pour choisir le dossier à monter, par exemple `Work` sur OneDrive ou un dossier partagé sur le serveur SMB.

Vous voyez maintenant la fenêtre de montage avec le chemin du distant rempli et deux cartes en haut. Vous pouvez aussi partir de l'explorateur : sélectionnez un dossier et cliquez sur l'icône Mount de la barre d'outils du panneau, comme le montre le [guide de montage](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Étape 2 — Choisir Standard ou Media streaming

1. Pour les documents, feuilles de calcul et photos que vous modifiez, cliquez sur **Standard** (« For opening and saving files, such as documents and photos »).
2. Pour une bibliothèque musicale ou vidéo qu'un lecteur ne fait que lire, cliquez sur **Media streaming**. Il remplit les valeurs de cache et de lecture anticipée, monte en lecture seule et dimensionne le cache maximal selon l'espace disque libre.

Vous voyez maintenant votre choix mis en évidence. Sur macOS, Media streaming est verrouillé sur nfsmount.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="Fenêtre de montage RcloneView sur macOS avec la carte Media streaming sélectionnée pour un dossier Google Drive /Music, emplacement de montage /Users/Shared/RcloneView/Music, valeurs de cache en lecture seule et de lecture anticipée remplies, et un avis sur le client ID Google Drive partagé" class="img-large img-center" />

Le bandeau de la capture apparaît sur les distants Google Drive sans `client_id` : le client ID partagé de rclone peut être lent ou renvoyer 403. Le Finder liste souvent les dossiers, suivez donc d'abord [Utiliser votre propre Client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Étape 3 — Définir l'emplacement de montage et vérifier le mode de cache

1. À côté de **Mount location**, cliquez sur **Browse** et choisissez votre dossier vide.
2. Laissez **Mount type** sur **nfsmount**.
3. Pour un montage Standard, gardez **Cache mode** sur **writes** (par défaut). Le régler sur off rend le montage NFS en lecture seule.
4. Facultatif : saisissez un **Volume name**, comme `OneDrive Work`, pour le reconnaître dans le Finder.

Vous voyez maintenant le chemin complet sous **Mount location**.

## Étape 4 — Enregistrer et monter

1. Cliquez sur **Save and mount**.
2. Dans Mount Manager, cliquez sur **⋯** sur la nouvelle ligne, puis sur **Open folder**.

Vous voyez maintenant une fenêtre du Finder avec vos dossiers cloud dans l'emplacement de montage.

## Vérifier que cela a fonctionné

1. Dans Mount Manager, la ligne affiche **Mounted**, la source, le point de montage et la méthode nfsmount. La ligne de résumé indique « \{n\} mounts · \{m\} mounted · 0 need attention ».
2. Sur un montage Standard, copiez un petit fichier dans le dossier depuis le Finder. Attendez quelques secondes, puis ouvrez le même distant dans un volet de l'explorateur RcloneView et cliquez sur Actualiser. Le fichier est là.
3. Utilisez **⋯** → **Copy path** quand une autre app demande l'emplacement du dossier.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager de RcloneView sur macOS avec deux lignes, Google Drive:/Music étiqueté Media streaming et Home NAS:/Family Photos, toutes deux Mounted avec nfsmount, et le résumé 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="Votre cloud dans le Finder sans macFUSE" subtitle="RcloneView monte Google Drive, OneDrive et les partages SMB sur macOS avec nfsmount, il n'y a donc aucune extension du noyau à installer ou à approuver." bullets={["Types de montage Standard et Media streaming", "Mount Manager affiche l'état et Remount", "Auto mount à la connexion (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

- **Monter à chaque connexion.** Activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours) dans la fenêtre de montage. Si le montage manque plus tard, Mount Manager affiche **Disconnected** (« Auto mount is on, but this is not mounted »).
- **Sauvegarder via une tâche plutôt que le Finder.** Une copie par le Finder dans un montage n'affiche aucune progression de téléversement, comme l'ont constaté des utilisateurs du [forum rclone](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600). Pour une sauvegarde nocturne d'un dossier local, créez une tâche Copy dans Job Manager : l'onglet **Transfer** affiche la progression et Job History conserve chaque exécution. Job Scheduling (PLUS) l'exécute chaque jour à heure fixe. Le guide [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) parcourt la boîte de dialogue.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Le Finder termine une grosse copie instantanément, mais le fichier n'est pas encore dans le cloud | Le fichier est allé dans le cache VFS ; rclone le téléverse une fois fermé | Attendez avant de démonter ou de quitter. Pour de gros lots, utilisez une tâche Copy et surveillez l'onglet **Transfer** |
| Le Finder dit que vous ne pouvez pas enregistrer dans le dossier | Le montage est **Media streaming** (lecture seule), ou **Cache mode** est sur off | Utilisez un montage **Standard** avec **Cache mode** writes |
| Lire de gros fichiers via le montage est très lent | Un utilisateur du forum rclone a [signalé](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) des lectures lentes via nfsmount après une mise à jour de macOS | Utilisez **Media streaming** pour la lecture ; copiez les gros fichiers avec une tâche plutôt que via le Finder |
| Le montage ou l'aperçu se bloque ; le relais privé iCloud est activé | Le relais privé plus un distant qui utilise du HTTP simple | Settings → Embedded Rclone → **Compatible DNS mode** |
| État **Error**, ou **Sign-in failed** sur le partage SMB | La connexion a été coupée, ou le mot de passe a été refusé | Cliquez sur **Remount** ; en cas d'échec de connexion, utilisez **Edit Remote**, puis **Retry** |
| « Too many open files » | La limite par défaut de descripteurs de fichiers de macOS | [Augmenter la limite de descripteurs de fichiers](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## FAQ

**Ai-je besoin de macFUSE pour monter un stockage cloud avec RcloneView ?** Non. RcloneView monte avec nfsmount, qui utilise le client NFS déjà présent dans macOS.

**RcloneView peut-il monter avec FUSE-T ou FSKit ?** Non. Sa fenêtre de montage utilise nfsmount. FUSE-T et FSKit sont des options pour la ligne de commande rclone, en dehors de RcloneView.

**Pourquoi le dossier monté semble-t-il vide ?** L'emplacement de montage est peut-être dans Bureau, Documents ou Téléchargements, que macOS protège. Accordez l'accès comme dans [Dossiers locaux invisibles sur Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), ou montez dans `/Users/Shared`.

## Ce qui est gratuit et ce qui nécessite PLUS

- Montage manuel, types de montage Standard et Media streaming : gratuit.
- Mount Manager, **Remount**, **Open folder**, **Copy path** : gratuit.
- Tâches Copy, l'onglet Transfer et Job History : gratuit.
- Auto mount à la connexion : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Si le Google Drive monté semble lent à l'ouverture des fichiers, réglez ensuite le cache : [Faire qu'un Google Drive monté ressemble à Drive for Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview). Vous montez une bibliothèque musicale ou vidéo ? RcloneView Mobile la diffuse aussi sur votre téléphone (PLUS) et vous permet de parcourir et transférer entre 68 clouds gratuitement : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [ce qu'il fait](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [documentation rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [forum rclone : montage sur macOS Sequoia](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [forum rclone : FUSE-T via FSKit](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [forum rclone : nfsmount lent sur macOS](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Faire qu'un Google Drive monté ressemble à Drive for Desktop : les réglages de cache qui comptent](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Corriger Auto mount qui ne fonctionne pas au démarrage — restaurer les lecteurs cloud avec RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Montage rclone pour Plex et Jellyfin sans saccades : le montage Media Streaming](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
