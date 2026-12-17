---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "RaiDrive pour Mac ? Montez plutôt vos lecteurs cloud sur macOS — Google Drive, OneDrive et votre NAS comme dossiers"
authors:
  - steve
description: "Pas de RaiDrive pour Mac ? Montez Google Drive, OneDrive et un NAS SFTP comme dossiers sur macOS avec RcloneView, vérifiez-les dans Mount Manager et montez-les à la connexion."
keywords:
  - RaiDrive pour Mac ? Montez plutôt vos lecteurs cloud sur macOS
  - RaiDrive pour Mac
  - alternative à RaiDrive sur macOS
  - monter Google Drive comme dossier sur Mac
  - monter OneDrive sur macOS
  - monter un NAS SFTP sur Mac
  - RcloneView vs RaiDrive Mac
  - monter un lecteur cloud gratuitement sur macOS
  - Mount Manager macOS rclone GUI
tags:
  - RcloneView
  - comparison
  - macos
  - mount
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive pour Mac ? Montez plutôt vos lecteurs cloud sur macOS — Google Drive, OneDrive et votre NAS comme dossiers

:::tip[Réponse rapide]

- En juin 2026, RaiDrive n'a pas d'application macOS : il est centré sur Windows. Sur un Mac, RcloneView monte Google Drive, OneDrive, un NAS SFTP et plus de 90 autres fournisseurs comme des dossiers que vous ouvrez dans le Finder.
- La configuration demande environ quatre étapes par lecteur dans **Mount Manager**, sans terminal. Gardez RaiDrive sur un PC Windows s'il vous convient déjà là-bas.
- Les montages manuels, Mount Manager et les tâches Copy/Sync unidirectionnelles sont gratuits. Le montage au démarrage relève de Auto mount (PLUS), et une sauvegarde nocturne de Job Scheduling (PLUS).

:::

Vous êtes passé d'un PC Windows à un Mac, ou vous avez les deux sur votre bureau. Sous Windows, RaiDrive vous donnait Google Drive et le NAS du bureau comme lecteurs dans l'Explorateur de fichiers. Sur le Mac, vous cherchez "RaiDrive for Mac" et constatez qu'il n'existe pas. Vous voulez pourtant la même chose : des dossiers cloud à ouvrir dans le Finder, prêts dès la connexion, et une sauvegarde qui s'exécute toute seule.

<!-- truncate -->

## En un coup d'œil

Les informations sur RaiDrive proviennent de sa [page de tarifs](https://www.raidrive.com/pricing) et de notre veille concurrentielle, en juin 2026. Les offres changent : consultez la page avant de décider.

| | RaiDrive (en juin 2026) | RcloneView |
|---|---|---|
| Application macOS | Non — centré sur Windows | Oui : un seul .dmg Universal pour Intel et Apple Silicon, macOS 12.7 ou ultérieur |
| Monter des clouds | Lecteur réseau sous Windows | Dossier au chemin de votre choix sur macOS (nfsmount), gratuit |
| Synchronisation de dossiers | Pas de fonction de synchronisation | Synchronisation unidirectionnelle et tâches Copy, gratuites |
| Offre gratuite | Publicités, jusqu'à 8 lecteurs, support sur le forum | Pas de publicité |
| Accessible en écriture avec l'offre gratuite | Google Drive, OneDrive, Dropbox, Naver MYBOX, WebDAV, SFTP, FTP ; le reste en lecture seule | Lecture/écriture, y compris Amazon S3, Azure et Backblaze B2 |
| Deux comptes d'un même fournisseur en même temps | Impossible | Oui, 1 à 4 volets Explorer |
| Ligne de commande | Aucune | Onglet Terminal rclone intégré |

## Là où RaiDrive est plus fort

RaiDrive est un outil de montage Windows compétent, avec un large catalogue de fournisseurs, et les testeurs saluent son streaming de médias depuis le cloud sans téléchargement préalable. Si votre PC Windows n'a besoin de lettres de lecteur que pour Google Drive, OneDrive, Dropbox, WebDAV, SFTP ou FTP, son offre gratuite écrit sur tous ces services. Rien ne justifie de le remplacer sur ce PC.

Le manque, c'est le Mac. C'est là que la suite de cet article vous aide.

## Là où RcloneView s'intègre : vos lecteurs RaiDrive reconstruits sur un Mac

L'exemple est un petit studio de design : Google Drive pour les dossiers clients, OneDrive pour les fichiers comptables et un NAS accessible en SFTP pour l'archive photo. Chacun devient un dossier sous `/Users/Shared/RcloneView/`.

### Étape 1 — Installer RcloneView et ajouter vos distants

1. Téléchargez le .dmg depuis [rcloneview.com](https://rcloneview.com/src/download.html) et ouvrez `RcloneView-{version}.dmg` pour installer l'application.
2. Dans l'onglet **Remote**, cliquez sur **New Remote** et choisissez le fournisseur. Pour Google Drive et Microsoft OneDrive, saisissez un **Remote name** et cliquez sur **Add Remote** ; vous vous connectez dans le navigateur ([guide Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
3. Pour le NAS, choisissez **SFTP** et saisissez l'hôte et les identifiants SSH, comme dans le [guide SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

Vous devriez maintenant voir chaque nouveau distant s'ouvrir dans un volet de l'Explorer. Vous pouvez ouvrir deux distants côte à côte, même deux comptes du même cloud.

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView sur macOS avec deux volets Explorer : à gauche un dossier Clients de Google Drive, à droite le dossier Clients d'un second cloud, chacun avec trois dossiers clients" class="img-large img-center" />

### Étape 2 — Créer un montage dans Mount Manager

1. Dans l'onglet **Remote**, cliquez sur **Mount Manager**, puis sur **New mount**.
2. Sélectionnez le distant, puis cliquez sur **Browse** pour choisir le dossier à monter, par exemple `Clients` sur Google Drive.
3. Choisissez le type de montage : **Standard** ("For opening and saving files, such as documents and photos") ou **Media streaming** pour les vidéos et la musique. Un montage Media streaming est en lecture seule.

Vous devriez maintenant voir le chemin du distant renseigné et les réglages sous les deux cartes. Vous pouvez aussi partir d'un volet Explorer ouvert : sélectionnez le dossier et cliquez sur l'icône Mount de la barre d'outils du volet.

### Étape 3 — Définir l'emplacement du montage et enregistrer

1. Sous **Mount location**, cliquez sur **Browse** et choisissez un dossier vide, par exemple `/Users/Shared/RcloneView/Clients`.
2. Laissez **Mount type** sur nfsmount, la valeur par défaut de macOS, et **Cache mode** sur **writes** (par défaut). Les champs vides affichent en gris les valeurs propres à rclone.
3. Activez **Open in file manager after mounting** si vous voulez que le Finder ouvre le dossier pour vous.
4. Cliquez sur **Save and mount**.

Vous devriez maintenant voir le dossier monté à ce chemin dans le Finder, avec vos dossiers Google Drive à l'intérieur ; si **Open in file manager after mounting** est activé, le Finder l'ouvre pour vous. Répétez les étapes 2 et 3 pour OneDrive et le NAS. La liste complète des options se trouve dans [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Étape 4 — Vérifier tous les montages dans un seul tableau

1. Rouvrez **Mount Manager**. Les colonnes sont **Status / Source / Mount point / Method / Auto**.
2. Lisez la ligne de synthèse, par exemple "2 mounts · 2 mounted · 0 need attention".
3. Utilisez le menu ⋯ d'une ligne pour **Open folder**, **Copy path**, **Edit**, **Duplicate** ou **Delete**.

Vous devriez maintenant voir chaque lecteur avec l'état **Mounted** et la méthode nfsmount. Sur la capture, un dossier `Music` de Google Drive utilise le type **Media streaming**, et un distant SFTP nommé `Home NAS` (`Home NAS:/Family Photos`) est monté à côté.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager sur macOS listant Google Drive Music avec l'étiquette Media streaming monté sur /Users/Shared/RcloneView/Music et, à côté, Family Photos du distant SFTP Home NAS, tous deux Mounted avec nfsmount, avec la ligne 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

Si une ligne affiche **Error**, elle indique la raison donnée par rclone et un bouton **Remount**. Si le NAS refuse votre mot de passe, RcloneView cesse de réessayer et propose **Edit Remote** et **Retry**, afin que le NAS ne bloque pas votre IP après des échecs de connexion répétés.

<RvCta title="Vos lecteurs cloud, de retour sur votre Mac" subtitle="RcloneView monte Google Drive, OneDrive et votre NAS comme dossiers du Finder et affiche l'état de chaque montage dans un seul tableau." bullets={["Montages manuels gratuits sur macOS", "Version Universal pour Intel et Apple Silicon", "Montage au démarrage avec Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### Étape 5 — Monter à la connexion et sauvegarder selon un planning

1. Dans **Settings** > **General**, activez **Launch at login** (gratuit).
2. Dans **Mount Manager**, choisissez **Edit** sur chaque ligne et activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours). Sans cela, vous montez à la main depuis Mount Manager ou depuis le menu **Mount** de l'icône RcloneView dans la barre des menus.
3. Pour la sauvegarde, ouvrez **Home** > **Job Manager** > **Add Job**. Choisissez un dossier local, comme `Documents/Invoices`, comme source et le distant OneDrive comme destination, puis cliquez sur **Dry run** pour prévisualiser les fichiers.
4. À l'étape **Scheduling** de la tâche, choisissez **Simple** > **Every day**. Cette étape relève de Job Scheduling (PLUS). Les tâches planifiées ne s'exécutent que depuis la fenêtre principale de RcloneView ; laissez donc l'application ouverte.

Vous devriez maintenant voir **Auto** coché pour chaque montage dans Mount Manager, et les exécutions de la tâche listées comme Scheduled dans Job History. Si un dossier local semble vide dans RcloneView, accordez l'accès dans **Privacy & Security** ([Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)).

## Changer de machine

- **De Windows à Mac :** ajoutez chaque cloud une fois sur le Mac (étape 1). Si vous utilisez aussi RcloneView sur le PC Windows, **Export remotes to a file…** là-bas et **Import remotes from a file…** sur le Mac les transfèrent d'un coup. Il s'agit de Remote Import & Export (PLUS ; avec aussi son propre essai de 7 jours).
- **Les lettres de lecteur deviennent des chemins.** Sur un Mac, un montage est un dossier au chemin choisi, pas `G:`. Choisissez un chemin fixe comme `/Users/Shared/RcloneView/Clients` pour que les applications et les raccourcis le retrouvent toujours.
- **Gardez les deux si vous utilisez les deux.** RaiDrive peut rester sur le PC Windows. Évitez de monter le même dossier cloud depuis deux machines et de modifier le même fichier sur les deux en même temps.

## Choisissez RaiDrive si…

- Tout votre travail se fait sur des PC Windows.
- Vous n'avez besoin de lettres de lecteur que pour Google Drive, OneDrive, Dropbox, WebDAV, SFTP ou FTP, et les publicités et la limite de 8 lecteurs de l'offre gratuite vous conviennent.
- Le streaming de médias depuis un lecteur mappé sous Windows est l'usage principal.

## Choisissez RcloneView si…

- Vous travaillez sur un Mac, ou passez d'un Mac à Windows et Linux.
- Vous voulez aussi une tâche Copy ou Sync à côté de vos montages, prévisualisée avec Dry Run.
- Vous écrivez sur Amazon S3, Azure ou Backblaze B2, ou ouvrez deux comptes du même cloud côte à côte.

## FAQ

**Comment RcloneView monte-t-il sur macOS ?** Avec nfsmount de rclone par défaut ; les montages Media streaming l'utilisent toujours. Notre [article sur nfsmount](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview) donne les détails.

**Existe-t-il d'autres outils de montage pour Mac ?** En juin 2026, CloudMounter et Mountain Duck fonctionnent sur macOS et Windows et se limitent au montage. Voir nos comparatifs CloudMounter et Mountain Duck dans les guides associés.

## Ce qui est gratuit et ce qui nécessite PLUS

- Montage et démontage manuels, Mount Manager, le type **Media streaming** : gratuits.
- Tâches Copy et Sync unidirectionnelles, Dry Run, Job History : gratuits.
- Auto mount au démarrage : PLUS.
- Job Scheduling : PLUS.
- Remote Import & Export : PLUS (essai de 7 jours avec FREE).
- Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Montez le dossier que vous ouvrez le plus, puis ajoutez Auto mount une fois que tout fonctionne comme vous le souhaitez. Si les montages ne reviennent pas après un redémarrage, [Corriger Auto Mount qui ne fonctionne pas au démarrage](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview) passe en revue les vérifications.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Tarifs RaiDrive](https://www.raidrive.com/pricing)

---

**Guides associés :**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Monter un stockage cloud sur macOS : nfsmount, FUSE-T et macFUSE expliqués](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter : montage multi-cloud et gestion de fichiers comparés](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — Comparatif du montage et du transfert de stockage cloud](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
