---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "SSD du portable plein ? Montez votre cloud comme un lecteur au lieu de tout synchroniser"
authors:
  - tayson
description: "SSD du portable rempli de fichiers cloud synchronisés ? Montez Google Drive, OneDrive ou Dropbox comme un lecteur avec RcloneView, limitez le cache, puis supprimez les copies locales sans risque."
keywords:
  - 'SSD du portable plein monter le cloud comme un lecteur'
  - 'stockage du portable plein synchronisation cloud'
  - 'monter le stockage cloud au lieu de synchroniser'
  - 'monter Google Drive sans synchroniser'
  - 'monter OneDrive avec une lettre de lecteur'
  - 'monter Dropbox comme lecteur réseau'
  - 'empêcher la synchronisation cloud de remplir le SSD'
  - 'rclone mount taille du cache portable'
  - 'RcloneView monter'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SSD du portable plein ? Montez votre cloud comme un lecteur au lieu de tout synchroniser

:::tip[Réponse rapide]

- Montez Google Drive, OneDrive ou Dropbox dans RcloneView. Les fichiers restent dans le cloud, vous les ouvrez depuis l'Explorateur de fichiers ou le Finder, et le disque ne contient qu'un cache dont vous choisissez la taille.
- Cinq étapes, sans terminal : connecter le cloud, créer le montage, limiter le cache, monter, puis supprimer les anciennes copies synchronisées dans le bon ordre. Il faut une connexion Internet pour ouvrir les fichiers.
- Le montage et les réglages du cache sont gratuits. Le remontage automatique au démarrage, c'est Auto mount (PLUS).

:::

Votre portable a un SSD de 256 Go, et les dossiers synchronisés de Google Drive, OneDrive et Dropbox en ont pris la plus grande partie. Vous ouvrez peut-être une douzaine de ces fichiers par semaine, mais chacun d'eux a une copie complète sur le disque. Vous les voulez à portée de main, mais pas tous stockés en double.

<!-- truncate -->

## Avant de commencer

- **RcloneView 1.7 ou version ultérieure** sous Windows, macOS ou Linux.
- **Un pilote de montage, si votre système en a besoin.** Sous Windows, les montages utilisent WinFsp ; la fenêtre de montage affiche son adresse si vous devez encore l'installer. Linux a besoin de FUSE (fuse3 recommandé) et d'une session de bureau. macOS utilise son client NFS intégré, il n'y a donc rien à ajouter.
- **Quelques Go d'espace libre** pour le cache.
- **Une liste des dossiers dont vous avez besoin hors ligne.** Ceux-là doivent rester synchronisés. Un montage ne peut pas ouvrir un fichier sans connexion.

## Synchronisation, en ligne uniquement ou montage : ce qui occupe votre disque

| Méthode | Ce qui reste sur le SSD | Fonctionne hors ligne |
|---|---|---|
| Synchronisation complète, ou « mise en miroir » dans Google Drive | Une copie complète de chaque fichier | Oui |
| Fichiers en ligne uniquement dans l'application du cloud | Les fichiers que vous avez ouverts, jusqu'à ce que vous les remettiez en ligne uniquement | Fichiers ouverts seulement |
| Montage RcloneView | Un cache avec une limite de taille que vous fixez | Non, considérez-le comme en ligne |

Si vous utilisez un seul cloud et que son application vous convient, les fichiers en ligne uniquement peuvent suffire (étape 5). Un montage est plus adapté si vous avez plusieurs clouds, si vous voulez une limite de cache pour chacun ou si vous préférez ne pas faire tourner trois applications de synchronisation.

Un utilisateur du forum rclone voulait qu'un Google Drive monté garde tout sur le disque, comme le client de Google, et on lui a répondu qu'[un montage ne peut pas faire cela](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Sur un portable plein, c'est justement le but.

## Étape 1 — Connecter vos clouds

1. Dans l'onglet **Remote**, cliquez sur **New Remote**.
2. Choisissez **Google Drive**, **Microsoft OneDrive** ou **Dropbox** et donnez-lui un nom.
3. Connectez-vous à votre compte dans la fenêtre du navigateur qui s'ouvre et autorisez l'accès.

Vous devriez maintenant voir chaque cloud dans **Remote Manager**. Le [guide de connexion automatique](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) montre les écrans de connexion. Pour un Google Drive utilisé tous les jours, [créez votre propre ID client](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), car celui que rclone partage peut être lent.

## Étape 2 — Créer le montage

1. Dans l'onglet **Remote**, cliquez sur **Mount Manager**, puis sur **New mount**.
2. Sélectionnez le distant. Laissez le chemin vide pour tout le cloud, ou utilisez **Browse** pour choisir un seul dossier.
3. Choisissez la carte **Standard**, prévue pour ouvrir et enregistrer des documents et des photos. **Media streaming** monte en lecture seule, laissez-la donc de côté ici.
4. Sous **Basic**, réglez **Mount location**. Sous Windows, gardez `Auto` ou choisissez une lettre de lecteur libre.
5. Saisissez un **Volume name**, par exemple `Work Drive`.

Vous devriez maintenant voir le distant et l'emplacement renseignés. N'enregistrez pas encore.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Fenêtre Mount de RcloneView sous Windows avec la liste Mount location ouverte, montrant Auto, les lettres de lecteur libres, C: et D: signalés comme lecteurs locaux et M: déjà utilisé par un montage Google Drive" class="img-large img-center" />

*Écran Windows. Sous macOS et Linux, l'emplacement du montage est un dossier et non une lettre de lecteur : utilisez **Browse** pour en choisir un vide.*

Le [guide de montage](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) présente les autres options.

## Étape 3 — Limiter le cache pour que le montage reste léger

Un montage utilise quand même un peu de disque. Ces trois champs du groupe **Cache** déterminent combien.

| Champ | Pour un SSD presque plein | Effet |
|---|---|---|
| **Cache mode** | `writes` (valeur par défaut de RcloneView) | Les fichiers que vous ne faites que lire viennent directement du cloud. Ceux que vous modifiez ou enregistrez passent par le disque avant l'envoi |
| **Maximum cache size** | `5G` | Sans valeur, rclone ne fixe aucune limite |
| **Cache retention time** | Laisser vide (la valeur par défaut de rclone est `1h`) | Un fichier en cache auquel personne n'a touché pendant cette durée est supprimé |

1. Ouvrez le groupe **Cache** et vérifiez que **Cache mode** est sur `writes`.
2. Saisissez `5G` dans **Maximum cache size**.

Vous devriez maintenant voir votre taille dans le champ et, dans les champs vides, les valeurs par défaut de rclone en gris.

La limite n'est pas un mur infranchissable. rclone la vérifie à intervalles réguliers et ne peut pas évincer un fichier ouvert ([rclone mount : mise en cache des fichiers VFS](https://rclone.org/commands/rclone_mount/#vfs-file-caching), en décembre 2026). Gardez un peu de marge.

## Étape 4 — Monter et tester avec un vrai fichier

1. Cliquez sur **Save and mount**.
2. Dans **Mount Manager**, vérifiez le **Status** de la ligne.
3. Ouvrez le menu ⋯ et cliquez sur **Open folder**.
4. Ouvrez un document depuis le montage, changez un mot, enregistrez et fermez-le.
5. Regardez le même fichier sur le site web du cloud.

Vous devriez maintenant voir **Mounted** dans la liste et votre modification en ligne. rclone envoie un fichier une fois qu'il est fermé et que personne n'y a touché pendant quelques secondes ; laissez-lui donc un instant.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager de RcloneView sous Windows avec un dossier Music de Google Drive monté sur M: et un dossier Family Photos de Home NAS monté sur P:, tous deux avec le statut Mounted" class="img-large img-center" />

*Écran Windows. Sous macOS et Linux, la colonne **Mount point** affiche un chemin de dossier.*

Répétez les étapes 1 à 4 pour chaque cloud qui remplit votre disque.

## Étape 5 — Supprimer les copies synchronisées dans le bon ordre

:::danger[Ne supprimez pas de fichiers d'un dossier encore en cours de synchronisation]
Tant que l'application de synchronisation est connectée, supprimer un fichier dans son dossier le supprime aussi dans le cloud. Il en va de même pour le lecteur monté : il affiche les vrais fichiers du cloud.
:::

1. Laissez chaque application de synchronisation terminer. Son statut ne doit rien indiquer en attente.
2. Ouvrez le site web du cloud et vérifiez que vos fichiers récents s'y trouvent.
3. Choisissez une colonne pour chaque cloud :

| Cloud | Garder l'application, libérer l'espace | Ne plus utiliser l'application |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**, quittez Drive for desktop, puis supprimez l'ancien dossier en miroir ([Google](https://support.google.com/drive/answer/13401938)) | Faites de même, puis laissez Drive for desktop fermé |
| OneDrive | Clic droit sur un dossier > **Free up space** ([Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) | Paramètres OneDrive > **Account** > **Unlink this PC** (**Unlink this Mac** sous macOS) ([Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)), puis supprimez le dossier local |
| Dropbox | Clic droit sur un dossier > **Make online-only** ([Dropbox](https://help.dropbox.com/sync/make-files-online-only)) | Désinstallez l'application, ce qui laisse le dossier sur le disque, puis supprimez-le ([Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)) |

*Menus des fournisseurs en décembre 2026.*

**Vérifiez ceci avant de supprimer un dossier OneDrive.** Si OneDrive sauvegarde votre Bureau, vos Documents ou vos Images, ces fichiers se trouvent dans le dossier OneDrive. Quand vous arrêtez la sauvegarde, Windows demande s'il faut les garder uniquement dans OneDrive ou uniquement sur votre PC ; sur un Mac, ils restent dans le dossier OneDrive ([Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)). Sortez d'abord ce que vous voulez garder sur le portable, ou utilisez **Free up space** et conservez l'application.

Vous devriez maintenant voir plus d'espace libre une fois la corbeille vidée, avec tous vos fichiers toujours présents sur le site web du cloud.

## Vérifier que cela a fonctionné

1. Ouvrez le lecteur monté dans l'Explorateur de fichiers ou le Finder et parcourez quelques dossiers.
2. Vérifiez l'espace libre de votre disque système maintenant, puis de nouveau dans quelques jours. S'il diminue régulièrement, réduisez **Maximum cache size**.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Explorateur de fichiers Windows ouvert sur un lecteur monté par RcloneView, Home NAS Family Photos (P:), affichant douze miniatures de photos dans le dossier 2025 Summer" class="img-large img-center" />

*Un dossier de NAS monté dans l'Explorateur de fichiers Windows ; un montage cloud s'ouvre de la même façon. Sous macOS et Linux, il s'ouvre comme un dossier.*

<RvCta title="Vos clouds en lecteurs, pas en copies" subtitle="RcloneView monte Google Drive, OneDrive et Dropbox depuis une seule fenêtre et vous permet de fixer une limite de cache distincte pour chacun." bullets={["Montage manuel gratuit", "Limite de taille du cache pour chaque montage", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin — retrouver les lecteurs après un redémarrage

Un montage manuel doit être relancé après un redémarrage, depuis **Mount Manager** ou l'icône de la zone de notification. Pour éviter cela :

1. Dans **General settings**, activez **Launch at login**.
2. Dans **Mount Manager**, démontez le lecteur, ouvrez le menu ⋯ et cliquez sur **Edit**.
3. Activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours) et enregistrez.

Vous devriez maintenant voir le lecteur revenir à la prochaine ouverture de session. Sinon, Mount Manager marque la ligne **Disconnected**.

Une fois les copies synchronisées supprimées, le cloud détient peut-être la dernière copie de vos fichiers. Sauvegardez-la avec une tâche **Copy** vers un disque externe ou un second cloud : gratuit si vous la lancez vous-même, ou chaque semaine avec Job Scheduling (PLUS).

## En cas de problème

| Symptôme | Cause | Solution |
|---|---|---|
| Le disque se remplit à nouveau | **Maximum cache size** est vide, ou **Cache mode** est sur `full` avec une limite élevée | Fixez une taille plus petite et remontez. Voir [Corriger les erreurs de disque plein du cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Un PDF de 30 Mo s'ouvre lentement à chaque fois | En mode `writes`, chaque lecture vient du cloud | Utilisez `full`, qui garde aussi ce que vous lisez, avec une limite de taille. Voir [Corriger l'ouverture lente des fichiers](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Les fichiers ne s'ouvrent pas dans un train ou un avion | Le montage n'a pas de connexion | Gardez ces dossiers synchronisés, ou copiez-les sur le disque avant de partir |
| Le statut affiche **Error** | rclone n'a pas pu monter, par exemple parce que la lettre de lecteur est déjà prise | Lisez la raison dans la ligne, corrigez-la avec **Edit**, puis cliquez sur **Remount** |
| Une modification n'est pas encore en ligne | Le portable s'est mis en veille ou RcloneView s'est fermé avant la fin de l'envoi | Remontez le lecteur avec les mêmes réglages ; rclone reprend les envois en attente |

## FAQ

**Puis-je exécuter des programmes ou monter des vidéos depuis le lecteur ?** Il convient bien aux documents et aux photos. Pour les projets vidéo et les bases de données, copiez les fichiers de travail sur le SSD et remettez-les en place quand vous avez terminé.

## Ce qui est gratuit et ce qui nécessite PLUS

- Connexion des clouds, montage manuel et Mount Manager : gratuit.
- Réglages du mode, de la taille et de la durée de conservation du cache : gratuit.
- Auto mount au démarrage : PLUS.
- Tâches Copy que vous lancez vous-même : gratuit. Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Commencez par le cloud qui prend le plus de place, utilisez son montage pendant quelques jours, puis supprimez sa copie locale. Quand vous serez prêt à adopter ce fonctionnement pour de bon, suivez [Montage automatique au démarrage](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Aide Google Drive : diffuser et mettre en miroir des fichiers](https://support.google.com/drive/answer/13401938) · [Microsoft : Fichiers à la demande OneDrive](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox : fichiers en ligne uniquement](https://help.dropbox.com/sync/make-files-online-only)

---

**Guides associés :**

- [Monter le stockage cloud comme un lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Montage automatique au démarrage — des lecteurs cloud toujours prêts dans RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Utiliser un Google Drive monté comme Drive for Desktop : les réglages de cache qui comptent](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Corriger les erreurs de disque plein du cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
