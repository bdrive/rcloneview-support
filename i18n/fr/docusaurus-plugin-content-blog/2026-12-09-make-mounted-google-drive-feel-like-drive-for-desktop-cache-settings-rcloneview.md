---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "Faire qu'un Google Drive monté se comporte comme Drive for Desktop : les réglages de cache qui comptent"
authors:
  - jay
description: "Faire qu'un Google Drive monté sous Windows se comporte comme Drive for Desktop : les quatre réglages de cache RcloneView qui comptent, quoi saisir et comment les vérifier."
keywords:
  - Faire qu'un Google Drive monté se comporte comme Drive for Desktop
  - réglages de cache rclone mount Google Drive
  - monter Google Drive avec une lettre de lecteur Windows
  - vfs cache mode full Google Drive
  - rclone mount comme Google Drive for desktop
  - Google Drive monté lent à ouvrir les fichiers
  - Folder listing cache time Google Drive
  - Maximum cache size rclone mount
  - monter Google Drive automatiquement au démarrage
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Faire qu'un Google Drive monté se comporte comme Drive for Desktop : les réglages de cache qui comptent

:::tip[Réponse rapide]

- Montez Google Drive avec **Cache mode** sur `full`, une **Maximum cache size** adaptée à votre disque, un **Cache retention time** long et un **Folder listing cache time** long. Les fichiers ouverts une fois se rouvrent ensuite depuis le disque local, proche du mode streaming de Drive for desktop.
- Quatre étapes dans RcloneView 1.7 ou ultérieur, sans terminal : connecter Drive, créer le montage, régler quatre champs de cache, enregistrer et monter.
- Le montage et tous les réglages de cache sont gratuits. Monter le lecteur tout seul au démarrage de RcloneView, c'est Auto mount (PLUS).

:::

Vous voulez Google Drive comme lettre de lecteur dans l'Explorateur de fichiers, comme l'affiche Drive for desktop, mais sans cette application. Vous l'avez monté avec les valeurs par défaut, et maintenant un PDF de 30 Mo met longtemps à s'ouvrir à chaque fois, et un fichier qu'un collègue a ajouté sur le web n'apparaît que quelques minutes plus tard. Ce sont les réglages de cache qui décident des deux.

<!-- truncate -->

## Avant de commencer

- **Windows** avec **RcloneView 1.7 ou ultérieur**. Les champs de cache ci-dessous portent ces noms depuis la 1.7.
- **Un distant Google Drive.** Si vous n'en avez pas encore ajouté, l'étape 1 s'en occupe.
- **De l'espace disque libre pour le cache**, idéalement sur un SSD. Prévoyez la taille des dossiers avec lesquels vous travaillez chaque semaine, pas tout le Drive.
- **Environ 10 minutes.**

## Ce que vous pouvez reprendre de Drive for desktop, et ce que vous ne pouvez pas

Google décrit deux modes pour Drive for desktop. En **streaming**, les fichiers restent dans le cloud et le stockage local ne sert qu'aux fichiers sur lesquels vous travaillez et aux fichiers récemment ou fréquemment utilisés. En **mise en miroir**, une copie complète se trouve sur votre ordinateur ([Aide Google Drive : diffuser et mettre en miroir des fichiers](https://support.google.com/drive/answer/13401938), en décembre 2026).

Un montage rclone peut se rapprocher du streaming. Avec le mode de cache `full` de rclone, les données lues sont conservées sur disque, et les fichiers de cache sont des fichiers creux : si une application ne lit que le début d'un fichier, seule cette partie est stockée ([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)). Ce n'est pas un miroir. Un fichier que vous n'avez jamais ouvert n'est pas sur votre disque, et un bénévole du forum rclone l'a dit clairement : un montage [ne peut pas émuler le client Google Drive](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Les réglages ci-dessous donnent l'impression que les fichiers que vous utilisez souvent sont locaux.

## Étape 1 — Connecter Google Drive

1. Dans l'onglet **Remote**, cliquez sur **New Remote** et choisissez **Google Drive**.
2. Connectez-vous à votre compte Google dans le navigateur qui s'ouvre et autorisez l'accès.
3. Si le formulaire indique que l'ID client partagé de rclone peut être lent ou renvoyer 403, suivez **How to create your own client ID**, puis saisissez vos `client_id` et `client_secret` dans le distant.

Vous devriez maintenant voir le distant Google Drive dans **Remote Manager**. Pour un lecteur que vous utiliserez toute la journée, l'ID client personnel vaut bien dix minutes : [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Étape 2 — Créer le montage

1. Dans l'onglet **Remote**, cliquez sur **Mount Manager**, puis sur **New mount**.
2. Sélectionnez votre distant Google Drive. Laissez le chemin vide pour tout Mon Drive, ou utilisez **Browse** pour choisir un dossier comme `Work`.
3. Choisissez la carte **Standard** ("For opening and saving files, such as documents and photos"). **Media streaming** est destiné à Plex, Jellyfin et aux lecteurs vidéo, et monte en lecture seule.
4. Sous **Basic**, réglez **Mount location** : `Auto`, ou une lettre de lecteur libre comme `G:`. Saisissez un **Volume name** comme `Google Drive`, pour que l'Explorateur de fichiers affiche un nom lisible.

N'enregistrez pas encore. La présentation complète de la fenêtre de montage se trouve dans [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Étape 3 — Régler les quatre champs de cache

Les réglages sont regroupés en **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other**. Un champ vide affiche en gris la valeur propre à rclone. Les valeurs utilisent la syntaxe de rclone, par exemple `24h` ou `20G`.

| Champ (groupe) | Saisir | Pourquoi |
|---|---|---|
| **Cache mode** (Cache) | `full` | La valeur par défaut de RcloneView est `writes`, qui ne met en cache que ce que vous enregistrez. `full` garde aussi ce que vous lisez, donc un PDF rouvert vient du disque |
| **Maximum cache size** (Cache) | ex. `20G` | La valeur par défaut de rclone est sans limite. Choisissez une taille que votre disque peut céder |
| **Cache retention time** (Cache) | ex. `720h` (30 jours) | La valeur par défaut de rclone est `1h` : un fichier inutilisé pendant une heure est supprimé et téléchargé à nouveau la fois suivante |
| **Folder listing cache time** (Folder listing) | ex. `24h` | La valeur par défaut de rclone est `5m`. Plus long signifie que les dossiers s'ouvrent depuis la mémoire au lieu d'interroger Google à chaque fois |

1. Dans **Cache**, réglez **Cache mode** sur `full`.
2. Saisissez **Maximum cache size** et **Cache retention time**.
3. Dans **Folder listing**, saisissez **Folder listing cache time**.

Vous devriez maintenant voir vos valeurs en noir dans ces quatre champs, et les valeurs par défaut grises de rclone partout ailleurs.

Pourquoi un long temps de listage des dossiers est sans risque sur Google Drive : les modifications faites via le montage apparaissent immédiatement, et pour les distants qui prennent en charge l'interrogation périodique, rclone récupère les modifications faites ailleurs dans son intervalle d'interrogation, `--poll-interval`, par défaut `1m` ([documentation rclone mount](https://rclone.org/commands/rclone_mount/), en décembre 2026). Sur le forum rclone, un bénévole note que Google Drive est un distant à interrogation et [suggère un temps de listage bien plus long](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) que 24 heures pour les montages Drive. Si vous gardez une petite taille, les fichiers sortent simplement plus tôt du cache. Rien n'est perdu dans Drive.

## Étape 4 — Enregistrer et monter

1. Cliquez sur **Save and mount**.
2. Laissez la fenêtre ouverte sur la liste de **Mount Manager**.

Vous devriez maintenant voir la nouvelle ligne avec **Status** `Mounted`, la lettre de lecteur sous **Mount point**, et la ligne de résumé qui la compte comme montée.

## Vérifier que ça a marché

1. Dans **Mount Manager**, vérifiez que la ligne indique **Mounted**. Utilisez le menu ⋯ → **Open folder** pour y accéder.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager sous Windows listant un montage Google Drive:/Music sur M: avec l'étiquette Media streaming et un montage Home NAS Family Photos sur P:, tous deux à l'état Mounted" class="img-large img-center" />

Votre montage Standard apparaît de la même façon, sans l'étiquette **Media streaming**.

2. Dans l'Explorateur de fichiers, le montage est un lecteur normal avec votre **Volume name**, et les dossiers de photos affichent des miniatures comme sur un disque local.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Explorateur de fichiers Windows affichant un lecteur monté par RcloneView, Home NAS Family Photos (P:), ouvert sur le dossier 2025 Summer avec douze grandes miniatures de photos" class="img-large img-center" />

3. Ouvrez un gros PDF, fermez-le et rouvrez-le. La deuxième ouverture lit depuis le cache au lieu de télécharger à nouveau.
4. Ajoutez un fichier dans Google Drive sur le web. Il devrait apparaître dans l'Explorateur de fichiers dans l'intervalle d'interrogation de rclone (une minute par défaut), sans attendre le temps de listage des dossiers.

<RvCta title="Google Drive en lettre de lecteur, réglé par vous" subtitle="RcloneView présente chaque option de cache rclone d'un montage Google Drive dans des champs nommés, pour régler le mode, la taille et la rétention du cache sans écrire de commandes de montage." bullets={["Montage manuel et champs de cache gratuits", "Mount Manager affiche l'état et les erreurs", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin — G: prêt à la connexion

Drive for desktop démarre avec Windows. Pour la même sensation, activez **Launch at login** dans **General settings**, puis ouvrez le montage avec **Edit** depuis le menu ⋯ et activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours). RcloneView monte alors `G:` tout seul à chaque démarrage. Activez aussi **Open in file manager after mounting** si vous voulez que le lecteur s'ouvre à l'écran. Plus d'infos : [Montage automatique au démarrage](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

Si un montage avec **Auto mount** activé n'est pas monté, Mount Manager le marque **Disconnected** : "Auto mount is on, but this is not mounted".

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Les gros fichiers sont lents à s'ouvrir à chaque fois | **Cache mode** est `writes` ou `off`, ou **Cache retention time** est encore à `1h` | Réglez `full` et une rétention plus longue, puis remontez. Voir [Corriger l'ouverture lente des fichiers sur les montages cloud](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Le lecteur système se remplit | Aucune **Maximum cache size** définie en mode `full` | Saisissez une taille comme `20G`. Voir [Corriger les erreurs de disque plein du cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Les dossiers s'ouvrent lentement, ou Drive renvoie 403 | L'ID client partagé de rclone est limité | Créez votre propre ID client. Voir [Google Drive lent ou 403 avec rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Un fichier modifié sur le web paraît encore ancien après quelques minutes | L'interrogation est désactivée (flags personnalisés avec `--poll-interval 0`), donc seul **Folder listing cache time** actualise la liste | Supprimez ce flag, ou raccourcissez **Folder listing cache time** et remontez. Voir [Corriger un montage qui affiche des fichiers obsolètes](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| État **Error** dans Mount Manager | rclone n'a pas pu monter, par exemple la lettre de lecteur est prise | Lisez la raison affichée à côté de l'état, corrigez avec **Edit**, puis cliquez sur **Remount** |

## FAQ

**Puis-je avoir tous les fichiers hors ligne, comme en mise en miroir ?** Pas avec un montage. Si vous avez besoin de tout le Drive sur disque, copiez-le dans un dossier local avec une tâche Copy ou Sync unidirectionnelle, et gardez le montage pour parcourir.

**Puis-je garder deux comptes Google montés ?** Oui, un montage par distant, chacun avec sa propre lettre de lecteur et ses propres réglages de cache.

**Le cache compte-t-il dans mon espace de stockage Google ?** Non. C'est une copie locale sur votre disque.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distant Google Drive et ID client personnel : gratuit.
- Montage, Mount Manager et tous les champs de cache : gratuit.
- Launch at login et Open in file manager after mounting : gratuit.
- Auto mount au démarrage : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Utilisez le lecteur pendant une semaine, puis regardez quelle part du cache vous remplissez réellement et ajustez **Maximum cache size**. Si les vidéos du même Drive saccadent, ajoutez un second montage de ce dossier avec la carte **Media streaming**, comme dans [Réglages du cache VFS pour Plex](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Aide Google Drive : diffuser et mettre en miroir des fichiers avec Drive for desktop](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [Forum rclone : réglages pour qu'un Google Drive monté se comporte comme l'application de Google](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [Forum rclone : flags de montage pour les distants Google Drive](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Montage automatique au démarrage — des lecteurs cloud toujours prêts dans RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Corriger un montage qui affiche des fichiers obsolètes — Dir Cache Time expliqué](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [Corriger les erreurs de disque plein du cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
