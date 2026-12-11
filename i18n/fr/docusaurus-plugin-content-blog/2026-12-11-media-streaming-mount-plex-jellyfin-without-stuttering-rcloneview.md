---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "Montage rclone pour Plex et Jellyfin sans saccades : le montage Media streaming — Google Drive, B2 ou SFTP"
authors:
  - morgan
description: "Configurez un montage rclone pour Plex et Jellyfin dans RcloneView avec le type de montage Media streaming : cache et lecture anticipée préremplis, lecture seule, aucun flag à taper."
keywords:
  - montage rclone pour Plex et Jellyfin sans saccades
  - montage Media streaming RcloneView
  - montage rclone Plex saccades
  - montage rclone Jellyfin mise en mémoire tampon
  - réglages de montage Google Drive pour Plex
  - montage Backblaze B2 pour Jellyfin
  - montage SFTP pour la bibliothèque Plex
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - montage cloud en lecture seule pour serveur multimédia
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Montage rclone pour Plex et Jellyfin sans saccades : le montage Media streaming — Google Drive, B2 ou SFTP

:::tip[Réponse rapide]

- Dans RcloneView 1.7 ou version ultérieure, choisissez **Media streaming** lorsque vous créez un montage. Il remplit les valeurs de cache et de lecture anticipée pour les lecteurs vidéo et monte le dossier en lecture seule : vous n'avez pas à régler les flags VFS à la main.
- Quatre étapes dans Mount Manager, sans terminal : choisir le dossier du distant, choisir **Media streaming**, définir l'emplacement du montage, puis **Save and mount**. Le distant (Google Drive, Backblaze B2 ou SFTP) doit déjà être ajouté.
- Le montage et Mount Manager sont gratuits. Remonter à chaque démarrage nécessite **Auto mount** (PLUS).

:::

Votre bibliothèque de films et de séries est dans Google Drive, dans un bucket Backblaze B2 ou sur une machine accessible en SFTP, et Plex ou Jellyfin la lit via un montage rclone. Les épisodes sautent, s'arrêtent pour charger ou mettent une demi-minute à démarrer, et chaque fil de forum répond avec une liste différente de flags `--vfs-*`.

<!-- truncate -->

## Nouveautés

Dans RcloneView 1.7 ou version ultérieure sous Windows, macOS et Linux, la fenêtre de création et de modification d'un montage s'ouvre sur deux cartes. **Standard** correspond à « For opening and saving files, such as documents and photos ». **Media streaming** remplit les valeurs de cache et de lecture anticipée « so Plex, Jellyfin and video players can read videos without stuttering ». Il monte aussi en lecture seule et dimensionne le cache maximal d'après l'espace libre du disque. Mount Manager signale ces montages par l'étiquette « Media streaming ». Les deux cartes sont gratuites sous Windows, macOS et Linux.

Ce que change le préréglage, c'est le chemin de lecture. rclone lit en avance sur le lecteur `--buffer-size` plus `--vfs-read-ahead` octets, le premier en mémoire, le second sur disque ([documentation de rclone mount](https://rclone.org/commands/rclone_mount/), en décembre 2026). La carte Media streaming remplit pour vous les valeurs de cache et de lecture anticipée. Pour le rôle de chaque mode de cache, lisez [Optimiser les performances de Plex avec le cache VFS de RcloneView](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview) ; cet article ne couvre que la configuration.

## Avant de commencer

- RcloneView 1.7 ou version ultérieure, installé sur l'ordinateur qui exécute Plex Media Server ou Jellyfin. Le montage est un dossier local ou une lettre de lecteur, le serveur multimédia doit donc se trouver sur la même machine. RcloneView est une application de bureau et nécessite un écran ; sur un serveur sans interface graphique, utilisez plutôt la ligne de commande rclone sur ce serveur.
- Le distant qui contient votre bibliothèque, déjà ajouté : Google Drive (connexion dans le navigateur), Backblaze B2 (Application Key ID et Application Key, voir le [guide Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)) ou SFTP (hôte et connexion SSH, voir le [guide SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- De l'espace disque libre pour le cache. Le préréglage dimensionne le cache d'après celui-ci : un disque système presque plein laisse peu de place.
- Environ cinq minutes.

## Étape 1 — Ouvrir Mount Manager et créer un montage

1. Cliquez sur l'onglet **Remote**, puis sur **Mount Manager**.
2. Cliquez sur **New mount**.
3. Sélectionnez le distant, puis utilisez **Browse** pour choisir le dossier de la bibliothèque, par exemple `Movies` ou `Music`.

Vous devez maintenant voir la fenêtre de montage avec le chemin du distant rempli. Vous pouvez aussi partir de l'explorateur : sélectionnez le dossier et cliquez sur l'icône Mount de la barre d'outils du panneau, comme le montre le [guide de montage](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Étape 2 — Choisir Media streaming

1. En haut de la fenêtre, cliquez sur la carte **Media streaming**.
2. Laissez les champs de cache et de lecture anticipée tels que le préréglage les a remplis. Un champ vide affiche en gris la valeur propre à rclone ; vous n'avez rien à taper.

Vous devez maintenant voir **Media streaming** sélectionné et **Read only** activé.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="Fenêtre de montage RcloneView sous macOS avec le type Media streaming sélectionné pour Plex et Jellyfin, en lecture seule avec cache et lecture anticipée remplis, Google Drive /Music avec l'emplacement de montage /Users/Shared/RcloneView/Music et un avis sur le client ID partagé" class="img-large img-center" />

Les distants Google Drive dont le `client_id` est vide affichent l'avis visible sur la capture : le client ID partagé de rclone peut être lent ou renvoyer 403. Une bibliothèque multimédia liste beaucoup de dossiers, suivez donc [Utiliser votre propre Client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) avant de pointer Plex vers le montage.

## Étape 3 — Définir l'emplacement du montage

1. Dans **Mount location**, gardez **Auto** pour une lettre de lecteur sous Windows, ou choisissez-en une dans la liste. Sous macOS et Linux, cliquez sur **Browse** et choisissez un dossier vide comme `/Users/Shared/RcloneView/Movies`.
2. Pour une bibliothèque SFTP qui reçoit de nouveaux fichiers, réglez **Refresh new files** dans les paramètres du montage, afin que les nouveaux épisodes apparaissent sans remonter. Sous Windows, cette option n'est pas disponible lorsque cmount s'exécute comme processus séparé.

Vous devez maintenant voir le chemin réel (et sous Windows le nom du lecteur dans l'Explorateur) sous **Mount location**. Sous macOS, Media streaming utilise toujours nfsmount : rien d'autre n'est à installer.

## Étape 4 — Enregistrer et monter

1. Cliquez sur **Save and mount**.

Vous devez maintenant voir la ligne dans Mount Manager avec l'état **Mounted** et l'étiquette « Media streaming ».

## Vérifier que cela fonctionne

1. Dans Mount Manager, lisez la ligne de résumé : « \{n\} mounts · \{m\} mounted · 0 need attention ».
2. Cliquez sur **⋯** sur la ligne, puis sur **Open folder**. Les dossiers de votre bibliothèque s'ouvrent dans le Finder ou l'Explorateur de fichiers.
3. Utilisez **⋯** → **Copy path** et collez ce chemin dans la liste des dossiers de votre bibliothèque Plex ou Jellyfin.
4. Lisez un long fichier du début à la fin, puis avancez une fois.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager de RcloneView sous macOS listant Google Drive:/Music avec l'étiquette Media streaming monté sur /Users/Shared/RcloneView/Music et Home NAS:/Family Photos, tous deux Mounted avec nfsmount, et le résumé 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

Si un montage tombe, son état passe à **Error** avec la raison donnée par rclone et l'heure, et un bouton **Remount** le rétablit.

<RvCta title="Montez votre bibliothèque multimédia pour Plex" subtitle="RcloneView remplit les valeurs de cache et de lecture anticipée pour la lecture vidéo lorsque vous choisissez Media streaming, la bibliothèque se monte donc sans flags VFS écrits à la main." bullets={["Type de montage Media streaming, lecture seule", "Mount Manager affiche l'état et Remount", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

- **Avoir la bibliothèque prête avant le démarrage du serveur multimédia.** Activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours) dans la fenêtre de montage. Mount Manager affiche alors **Disconnected** (« Auto mount is on, but this is not mounted ») dès qu'il manque, ce qui permet de repérer facilement un serveur redémarré pendant la nuit. [Auto Mount au démarrage](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) détaille la procédure.
- **Vous déplacez le serveur vers un autre PC ?** Dans Remote Manager, ouvrez le menu dont l'info-bulle est « Back up or restore remotes » et utilisez **Export remotes to a file…** (Remote Import & Export (PLUS), essai de 7 jours), puis **Import remotes from a file…** sur la nouvelle machine. Gardez ce fichier privé, sauf si vous cochez **Leave out passwords and tokens**.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Plex ne peut ni ajouter de fichiers ni supprimer de médias | Le montage Media streaming est en lecture seule par conception | Ajoutez les fichiers avec l'explorateur ou une tâche de synchronisation, ou créez un second montage **Standard** pour l'écriture |
| État **Error** dans Mount Manager | La connexion a été coupée ; la raison de rclone est affichée | Cliquez sur **Remount** ; pour SFTP avec **Sign-in failed**, utilisez **Edit Remote**, puis **Retry** |
| Le listage Google Drive est lent ou renvoie 403 | Le distant utilise le client ID partagé de rclone | [Créez votre propre client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) et saisissez-le dans Edit Remote |
| Plex affiche une bibliothèque vide après un redémarrage | Le montage n'était pas monté au démarrage du serveur | Montez depuis Mount Manager, puis relancez l'analyse ; ou activez Auto mount (PLUS) |
| Les saccades n'apparaissent que sur un appareil | Peut-être pas le montage : dans un [fil du forum rclone](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148), le journal montrait une lecture depuis le cache et l'auteur a ensuite soupçonné le lecteur du navigateur | Testez le même fichier sur un second lecteur avant de modifier les réglages du montage |

## FAQ

**Ça charge toujours. Le montage est-il en cause ?** Vérifiez d'abord où passe le temps. Dans un [fil du forum rclone](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367), le journal montrait que le fichier était déjà dans le cache, ce qui déplaçait le problème vers le serveur, le réseau jusqu'au lecteur ou le transcodage. Demandez-vous si Plex lit en direct ou transcode, et si le serveur et le lecteur sont éloignés.

**Puis-je modifier les valeurs remplies par le préréglage ?** Oui. Les paramètres sont regroupés en Basic, Cache, Playback, Folder listing, Writing, Permissions et Other, et chaque champ reste modifiable.

**Cela fonctionne-t-il aussi avec Jellyfin et d'autres lecteurs ?** Oui. Le montage est un dossier ou un lecteur ordinaire : n'importe quel serveur multimédia de cet ordinateur peut le lire.

## Ce qui est gratuit et ce qui nécessite PLUS

- Type de montage Media streaming et montage manuel : gratuit.
- Mount Manager, **Remount**, **Open folder** et **Copy path** : gratuit.
- Auto mount au démarrage : PLUS.
- Remote Import & Export : PLUS (essai de 7 jours).

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois la lecture stable, ajustez le cache à votre disque et à la taille de la bibliothèque avec [Optimiser les performances de Plex avec le cache VFS de RcloneView](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview). Vous voulez la même bibliothèque sur votre téléphone ? RcloneView Mobile diffuse les vidéos de votre cloud (PLUS) et vous permet de parcourir et transférer entre 68 clouds gratuitement : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [ce que fait l'application](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [documentation de rclone mount](https://rclone.org/commands/rclone_mount/) · [forum rclone : saccades du montage VFS pendant la lecture Plex](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [forum rclone : mise en mémoire tampon fréquente avec Plex via un montage rclone](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Optimiser les performances de Plex avec le cache VFS de RcloneView — lecture cloud fluide](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [Auto Mount au démarrage — des lecteurs cloud toujours prêts dans RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Corriger Auto Mount qui ne fonctionne pas au démarrage — restaurer les lecteurs cloud avec RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
