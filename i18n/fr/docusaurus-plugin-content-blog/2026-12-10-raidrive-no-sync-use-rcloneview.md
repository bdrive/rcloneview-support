---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive ne synchronise pas : montez et synchronisez vos clouds dans une seule application"
authors:
  - kai
description: "RaiDrive ne synchronise pas, il monte. Découvrez comment RcloneView monte Google Drive comme lettre de lecteur et le synchronise vers OneDrive ou Amazon S3 avec la licence FREE."
keywords:
  - RaiDrive ne synchronise pas
  - alternative à RaiDrive pour la synchronisation
  - monter et synchroniser le stockage cloud dans une seule application
  - RaiDrive vs RcloneView
  - connecter Google Drive comme lettre de lecteur et synchroniser vers OneDrive
  - RaiDrive Amazon S3 lecture seule
  - monter un lecteur cloud gratuitement sous Windows
  - synchroniser Google Drive vers Amazon S3 sous Windows
  - comparer des dossiers cloud sous Windows
  - alternative à RaiDrive pour macOS et Linux
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive ne synchronise pas : montez et synchronisez vos clouds dans une seule application

:::tip[Réponse rapide]

- RaiDrive connecte des clouds comme lecteurs réseau dans l'Explorateur Windows, mais n'a pas de fonction de synchronisation (en juin 2026). Si vous n'avez besoin que de lettres de lecteur pour des clouds grand public, son offre gratuite le fait.
- Si vous voulez aussi garder un dossier à jour avec un autre cloud, RcloneView fait les deux dans une seule fenêtre : montez Google Drive comme lettre de lecteur, synchronisez-le vers OneDrive ou Amazon S3, puis vérifiez le résultat avec Folder Compare. Aucun terminal nécessaire.
- Le montage, la synchronisation unidirectionnelle, Dry Run et Folder Compare de base sont gratuits, y compris l'accès en écriture à Amazon S3. Les exécutions nocturnes nécessitent Job Scheduling (PLUS).

:::

Vous utilisez RaiDrive pour que Google Drive apparaisse comme lettre de lecteur dans l'Explorateur de fichiers, et cette partie fonctionne. Puis vous voulez copier le même dossier chaque semaine vers OneDrive ou un bucket Amazon S3, et vous découvrez qu'il n'y a rien à configurer : RaiDrive monte, il ne synchronise pas. Copier à la main entre deux lettres de lecteur marche une fois, mais la fois suivante vous ne savez pas ce qui a changé.

<!-- truncate -->

## En un coup d'œil

Les informations sur le concurrent proviennent de la page de tarifs de RaiDrive, en juin 2026. Les offres et les prix changent ; consultez donc la page [tarifs de RaiDrive](https://www.raidrive.com/pricing) avant de décider.

| | RaiDrive (en juin 2026) | RcloneView |
|---|---|---|
| Plateformes | Axé sur Windows, pas d'application macOS | Windows, macOS et Linux |
| Monter des clouds comme lecteur | Oui (lecteur réseau) | Oui, gratuit (lettre de lecteur sous Windows, dossier sous macOS et Linux) |
| Synchronisation de dossiers | Pas de fonction de synchronisation | Synchronisation unidirectionnelle gratuite ; Bidirection en Beta |
| Offre gratuite | Publicités, jusqu'à 8 lecteurs, support par forum | Pas de publicité ; montage et synchronisation inclus |
| Écriture sur Amazon S3, Azure, Backblaze B2 | Lecture seule dans l'offre gratuite ; écriture à partir de l'offre Team ou via un module payant sur Essential | Lecture/écriture avec la licence FREE |
| Plusieurs comptes d'un même fournisseur à la fois | Impossible | Oui, 1 à 4 panneaux Explorer |
| Contrôle en ligne de commande | Aucun | Moteur rclone avec un onglet Terminal intégré |
| Fournisseurs | Large catalogue | Plus de 90 via rclone |

## Là où RaiDrive est plus fort

RaiDrive est un outil de montage Windows compétent. Les testeurs saluent son streaming de médias depuis le cloud sans téléchargement préalable, et son catalogue de fournisseurs est large. Son offre gratuite écrit sur Google Drive, OneDrive, Dropbox, WebDAV, SFTP et FTP. Si vous voulez seulement une lettre de lecteur pour l'un d'eux sur un PC Windows, l'offre gratuite de RaiDrive suffit.

RcloneView monte avec les options VFS de rclone et propose un type de montage **Media streaming** pour Plex, Jellyfin et les lecteurs vidéo ; mais si le streaming depuis une lettre de lecteur est tout le besoin, les deux outils en sont capables.

## Là où RcloneView s'impose

Le déroulé ci-dessous conserve ce pour quoi vous utilisez RaiDrive — Google Drive comme lettre de lecteur — et ajoute la moitié manquante : une tâche enregistrée qui copie un dossier Google Drive vers OneDrive ou un bucket Amazon S3, prévisualisée avant son exécution. Cela prend quatre étapes et fonctionne avec la licence FREE.

### Étape 1 — Monter Google Drive comme lettre de lecteur

1. Ajoutez votre distant Google Drive si ce n'est pas déjà fait (onglet **Remote** → **New Remote**, puis connexion dans le navigateur).
2. Dans l'onglet **Remote**, cliquez sur **Mount Manager**, puis sur **New mount**.
3. Choisissez le distant Google Drive et un dossier (cliquez sur **Browse** pour le choisir).
4. Choisissez le type de montage : **Standard** pour les documents et photos, **Media streaming** pour les vidéos et la musique.
5. Sous **Mount location**, gardez **Auto** ou choisissez une lettre de lecteur, puis cliquez sur **Save and mount**.

Vous devriez maintenant voir le montage dans **Mount Manager** avec le statut **Mounted**, et la lettre de lecteur dans l'Explorateur de fichiers. La capture a été prise sous Windows ; sous macOS et Linux, le point de montage est un dossier, pas une lettre de lecteur.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager de RcloneView sous Windows avec Google Drive Music monté comme lecteur M: avec l'étiquette Media streaming et un dossier Family Photos de Home NAS monté comme lecteur P:, tous deux avec le statut Mounted" class="img-large img-center" />

La liste complète des options se trouve dans [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Étape 2 — Créer une tâche de synchronisation vers le second cloud

1. Ajoutez le distant de destination : OneDrive se connecte dans le navigateur ; Amazon S3 demande un Access Key ID, une Secret Access Key et une Region ([comment les obtenir](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)).
2. Dans l'onglet **Home**, ouvrez **Job Manager** et cliquez sur **Add Job**.
3. Dans **Configure Storage**, sélectionnez le dossier Google Drive comme source et le dossier OneDrive ou S3 comme destination.
4. Saisissez un **Job Name**, par exemple `gdrive-to-s3` (lettres, chiffres, `-` et `_` uniquement).
5. Gardez la direction **Modifying destination only**. La destination est rendue identique à la source : les fichiers qui n'existent que dans la destination sont supprimés.
6. Passez **Advanced Settings** et **Filtering Settings** avec **Next** (les valeurs par défaut conviennent), puis enregistrez la tâche.

Vous devriez maintenant voir la source et la destination côte à côte dans **Configure Storage**. Sur la capture, la destination est un distant MEGA (affiché avec l'icône étoile d'un distant Alias) ; avec OneDrive ou S3, vous voyez le nom de ce distant.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Boîte de dialogue Sync de RcloneView sous Windows à l'étape 1 Configure Storage avec Google Drive comme source, un distant alias MEGA comme destination et l'avertissement sur la direction de synchronisation" class="img-large img-center" />

### Étape 3 — Prévisualiser avec Dry Run, puis exécuter

1. Dans **Job Manager**, sélectionnez la tâche et cliquez sur **Dry run**.
2. Vérifiez l'aperçu : quels fichiers seront copiés, et lesquels seront supprimés de la destination. Cliquez sur **See details** pour la liste complète.
3. Si la liste est correcte, cliquez sur **Run** dans l'aperçu pour exécuter exactement ce que vous avez prévisualisé.

Vous devriez maintenant voir la progression de la tâche dans l'onglet **Transfer**. Les étapes correspondent à notre guide [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

### Étape 4 — Vérifier les deux côtés avec Folder Compare

1. Ouvrez le dossier Google Drive dans le panneau Explorer de gauche et le dossier de destination dans celui de droite.
2. Cliquez sur **Compare** dans l'onglet **Home**.
3. Cliquez sur **Show left-only files** pour lister ce qui manque encore à droite.
4. Pour combler un manque à la main, sélectionnez les fichiers et cliquez sur **Copy →**.

Vous devriez maintenant voir les fichiers identiques marqués comme tels des deux côtés, et plus rien sous left-only après une synchronisation réussie.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Fenêtre Compare de RcloneView sous Windows avec la racine Google Drive à gauche et un distant alias MEGA à droite ; trois fichiers musicaux et summer_010 à summer_012 marqués Left Only, le reste identique" class="img-large img-center" />

<RvCta title="Gardez votre lettre de lecteur, ajoutez la synchronisation" subtitle="RcloneView monte Google Drive dans l'Explorateur de fichiers et garde une copie dans OneDrive ou Amazon S3 depuis la même fenêtre." bullets={["Montage et synchronisation unidirectionnelle en FREE", "Écriture gratuite sur S3, Azure et B2", "Exécutions nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Changer d'outil

Le passage demande moins d'efforts qu'il n'y paraît, car RcloneView n'a pas besoin des réglages de RaiDrive :

1. **Distants.** Ajoutez chaque cloud une fois dans RcloneView (**New Remote**). Les clouds OAuth se connectent dans le navigateur ; S3, Azure et Backblaze B2 prennent leurs clés.
2. **Lettres de lecteur.** Recréez chaque lecteur RaiDrive comme montage dans **Mount Manager**. Pour qu'ils se montent au démarrage de RcloneView, activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours). Sinon, vous montez à la main ou depuis le menu de la zone de notification.
3. **Évitez deux lecteurs pour un même dossier.** Une fois un dossier monté dans RcloneView, n'utilisez plus son lecteur RaiDrive, pour ne pas modifier un dossier cloud par deux montages en même temps.
4. **Tâches.** Créez les tâches de synchronisation de l'étape 2. Pour les exécuter chaque nuit, ajoutez une planification à l'étape **Scheduling** de la tâche ; Job Scheduling (PLUS) nécessite que RcloneView soit ouvert.

## Choisissez RaiDrive si…

- Vous travaillez uniquement sous Windows.
- Vous n'avez besoin que de lettres de lecteur pour Google Drive, OneDrive, Dropbox, WebDAV, SFTP ou FTP, et les publicités et la limite de 8 lecteurs de l'offre gratuite ne vous dérangent pas.
- Le streaming de médias depuis un lecteur connecté est votre usage principal.

## Choisissez RcloneView si…

- Vous devez copier ou synchroniser un dossier vers un second cloud, le prévisualiser avec Dry Run et le vérifier avec Folder Compare.
- Vous écrivez sur Amazon S3, Azure ou Backblaze B2 et ne voulez pas d'offre payante pour cela.
- Vous utilisez aussi un Mac ou un PC Linux, ou ouvrez deux comptes du même cloud côte à côte.

## FAQ

**RcloneView peut-il synchroniser dans les deux sens comme un client de synchronisation de bureau ?** Son mode bidirectionnel, **Bidirection**, est en Beta et expérimental. Pour une copie de sauvegarde, utilisez **Modifying destination only**, le mode stable et officiel.

**Dois-je désinstaller RaiDrive ?** Non. Les deux peuvent être installés ; ne montez simplement pas le même dossier cloud dans les deux à la fois.

## Ce qui est gratuit et ce qui nécessite PLUS

- Montage et démontage (manuels), le type de montage **Media streaming** et Mount Manager : gratuit.
- Tâches de synchronisation unidirectionnelle, Dry Run, Job History et Folder Compare de base : gratuit.
- Accès en écriture à Amazon S3, Azure et Backblaze B2 : gratuit.
- Auto mount au démarrage et Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Commencez par le montage sur lequel vous comptez déjà dans RaiDrive, puis ajoutez une tâche de synchronisation et prévisualisez-la avec Dry Run ; [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) détaille chaque option de montage.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Tarifs de RaiDrive](https://www.raidrive.com/pricing)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Prévisualiser les changements de synchronisation avec Dry Run avant le transfert](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [Un Google Drive monté qui se comporte comme Drive for desktop : les réglages de cache qui comptent](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Corriger Auto mount qui ne fonctionne pas au démarrage](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
