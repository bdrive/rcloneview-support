---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Déplacer les mariages de la saison passée de votre NAS vers un stockage à froid avec le modèle Cold archive — d'abord l'aperçu, ensuite le déplacement"
authors:
  - tayson
description: "Déplacez les mariages de la saison passée de votre Synology NAS vers Backblaze B2 ou Wasabi avec le modèle de lot Cold archive de RcloneView, un aperçu Dry Run et une vérification gratuite."
keywords:
  - Déplacer les mariages de la saison passée de votre NAS vers un stockage à froid avec le modèle Cold archive
  - archiver d'anciennes photos de mariage du NAS vers le cloud
  - modèle de lot Cold archive RcloneView
  - déplacer d'anciens fichiers RAW de Synology vers Backblaze B2
  - déplacer d'anciens dossiers de mariage vers Wasabi
  - libérer de l'espace sur le NAS photographe de mariage
  - rclone move fichiers de plus de N jours GUI
  - modèle de tâche par lot pour déplacer les anciens fichiers
  - vérifier l'archive avant de supprimer du NAS
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Déplacer les mariages de la saison passée de votre NAS vers un stockage à froid avec le modèle Cold archive — d'abord l'aperçu, ensuite le déplacement

:::tip[Réponse rapide]

- Chargez le modèle **Cold archive (move old files only)** dans un Batch Job (PLUS), pointez son étape vers le dossier de la saison passée sur le NAS et vers un bucket Backblaze B2 ou Wasabi, prévisualisez avec **Dry Run**, puis cliquez sur **Run**.
- Six étapes, sans terminal. Ayez sous la main l'identifiant du NAS, les clés du bucket et le chemin du dossier de la saison.
- Batch Jobs et ses modèles sont PLUS (essai de 7 jours sur FREE). Connecter le NAS et le bucket, Dry Run sur une tâche Copy, Folder Compare et Job History sont gratuits : la même archive peut donc aussi se faire à la main.

:::

La saison est livrée, les galeries sont en ligne, et le NAS est plein de RAW de couples dont vous n'aurez peut-être plus de nouvelles avant une demande d'album d'anniversaire. Vous voulez sortir la saison passée du NAS et la placer dans un bucket que vous contrôlez, sans perdre un seul fichier qui n'y serait pas encore arrivé.

<!-- truncate -->

## Nouveautés

RcloneView 1.7 a ajouté des modèles à Batch Jobs (PLUS — essai de 7 jours avec la licence FREE) sur Windows, macOS et Linux. L'un d'eux, **Cold archive (move old files only)**, est décrit sur sa carte par « Automatically move files older than N days to cheaper storage » et se charge en une seule étape. Batch Jobs est sorti de la Beta en 1.7 ; si l'essai se termine, vos tâches par lot enregistrées sont conservées mais verrouillées.

## Avant de commencer

- **RcloneView 1.7 ou ultérieur** sur un ordinateur de bureau du réseau du NAS. RcloneView est une application graphique qui accède au NAS par le réseau ; elle ne s'installe pas sur le NAS.
- **Le dossier de la saison** sur le NAS, par exemple `photo/Weddings/2025`. Gardez chaque saison dans son propre dossier pour que l'archive ait une limite nette.
- **Un bucket** chez Backblaze B2 ou Wasabi et ses clés : un **Application Key ID** et une **Application Key** B2 ([Backblaze : créer des clés d'application](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)), ou une clé d'accès et une clé secrète Wasabi ([Wasabi : créer une clé d'accès](https://docs.wasabi.com/docs/creating-a-new-access-key)).
- **Un coup d'œil aux dates.** Vérifiez la colonne **Modified** du dossier de la saison dans RcloneView. Une règle d'âge juge les fichiers d'après cette date ; si votre outil d'import a daté les fichiers du jour de la copie, ils paraissent récents.
- **Vos conditions de conservation.** La durée de conservation des RAW est fixée par votre contrat client. Cet article déplace des fichiers ; il ne décide pas de ce qu'il faut supprimer.

## Étape 1 — Connecter le NAS

1. Vérifiez que **Auto-detect Synology NAS** est activé dans les paramètres **General**. Votre NAS apparaît dans la liste des appareils détectés avec son nom et son IP.
2. Sélectionnez-le et choisissez une méthode de connexion : **WebDAV** (par défaut), **SMB**, **FTP** ou **SFTP**.
3. Saisissez l'URL et le port (WebDAV) ou l'hôte et le port, ainsi que votre **Username** et votre **Password** DSM. Renommez le distant, par exemple `StudioNAS`, et enregistrez.

Vous devriez maintenant voir les partages du NAS en ouvrant `StudioNAS` dans un volet de l'Explorer. Toutes les méthodes sont présentées dans [Intégration du Synology NAS avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer).

## Étape 2 — Connecter Backblaze B2 ou Wasabi

1. Dans l'onglet **Remote**, cliquez sur **+ New Remote**.
2. **B2 :** tapez `b2` dans **Search Provider**, sélectionnez **Backblaze B2**, saisissez un **Remote name** comme `B2Archive`, collez le Key ID dans **account** et l'Application Key dans **key**, puis cliquez sur **Add Remote**.
3. **Wasabi :** recherchez `wasabi`, sélectionnez **S3**, réglez **provider** sur Wasabi, saisissez l'**Access Key ID**, la **Secret Access Key** et l'**endpoint** de la région de votre bucket, nommez le distant `WasabiArchive` et enregistrez.

Vous devriez maintenant voir le distant dans **Remote Manager**, et le bucket s'ouvre comme un dossier. Écrans de chaque champ : [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) et [AWS S3 et compatibles S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Étape 3 — Charger le modèle Cold archive

1. Dans l'onglet **Home**, ouvrez le menu **Job Manager** (▾) et choisissez **Add Batch Job**.
2. Dans le panneau **Templates** à gauche, tapez `cold` dans **Search templates...**, ou filtrez par catégorie.
3. Cliquez sur **Cold archive (move old files only)**. La carte affiche « 1 steps ».

Vous devriez maintenant voir l'éditeur de Batch Job avec une étape dans la ligne des étapes, suivie de **Add step** et **Schedule**.

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Éditeur de Batch Job de RcloneView sous Windows avec le panneau Templates listant Drop folder to Upload and cleanup, Safe Sync, Cleanup history, Cold archive (move old files only), Multi-cloud dual backup et Media server automation, et une étape Copy Folder avec les champs Source et Destination" class="img-large img-center" />

La capture montre une autre tâche chargée (une étape Copy Folder) ; la carte **Cold archive** est la quatrième de la liste.

## Étape 4 — Pointer l'étape vers la saison passée

1. Saisissez un **Job name**, par exemple `weddings-2025-archive`.
2. Dans l'onglet **Basic** de l'étape, cliquez sur **Select** sous **Source** et choisissez `StudioNAS` avec le chemin `photo/Weddings/2025`.
3. Cliquez sur **Select** sous **Destination** et choisissez `B2Archive` (ou `WasabiArchive`) avec un chemin comme `wedding-archive/2025`.
4. Faites défiler jusqu'à **Expected rclone CLI Preview** en bas et lisez la commande. C'est la commande rclone que cette étape exécutera, y compris la règle d'âge appliquée par le modèle. L'option rclone pour « seulement les fichiers plus anciens que » est `--min-age` ([filtrage rclone](https://rclone.org/filtering/)) ; si l'âge affiché ne vous convient pas, ajustez-le dans l'étape avant de continuer.

Vous devriez maintenant voir la source, la destination et la règle d'âge ensemble dans la ligne d'aperçu.

## Étape 5 — Prévisualiser avec Dry Run

1. Cliquez sur **Dry Run** dans la barre d'outils de l'éditeur.
2. Lisez la liste. Elle ne doit contenir que des fichiers de la saison passée, et rien du travail de cette saison.

Rien n'a encore été déplacé. Si la liste est fausse, corrigez l'étape (voir En cas d'échec) et relancez **Dry Run**.

## Étape 6 — Lancer le déplacement

1. Cliquez sur **Save**, puis sur **Run**. Pour continuer à travailler pendant l'envoi, choisissez **Run in background** et suivez-le dans l'onglet **Transfer**.
2. Suivez la progression jusqu'à la fin de l'étape.

Le move de rclone copie chaque fichier et ne supprime l'original que si la copie s'est faite sans erreur ([rclone move](https://rclone.org/commands/rclone_move/)). Un fichier en échec reste sur le NAS ; utilisez **Retry Failed Steps** pour le renvoyer.

<RvCta title="Archiver une saison terminée en un seul lot" subtitle="RcloneView charge le modèle Cold archive, affiche la commande rclone exacte et vous laisse prévisualiser chaque fichier avant qu'il quitte le NAS." bullets={["Modèle Cold archive (PLUS)", "Dry Run avant tout déplacement de fichier", "Backblaze B2, Wasabi et Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Vérifier que cela a fonctionné

1. Ouvrez `B2Archive:wedding-archive/2025`. Les dossiers des couples doivent s'y trouver.
2. Si vous videz aussi vos cartes sur un disque externe le jour du reportage, ouvrez le dossier 2025 de ce disque à gauche et l'archive à droite, puis cliquez sur **Compare** dans l'onglet **Home**. **Show left-only files** liste tout ce qui est sur le disque et n'a jamais atteint le bucket ; s'il n'y a rien, l'archive est complète. Folder Compare est gratuit ; voir [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).
3. De retour sur le NAS, `photo/Weddings/2025` ne contient plus que ce que la règle d'âge a laissé. Des dossiers vides peuvent rester : le move de rclone les laisse sauf si `--delete-empty-src-dirs` est défini ([rclone move](https://rclone.org/commands/rclone_move/)).

## Aller plus loin

Cliquez sur **Save as Template** pour réutiliser ce lot la saison prochaine depuis **My Templates** en changeant l'année. Pour que le lot vérifie lui-même l'archive, cliquez sur **Add step**, réglez **Operation** sur **Check** et comparez le dossier de la saison de votre disque externe avec le dossier d'archive. Depuis 1.7, une étape Check échoue lorsque des fichiers diffèrent ([rclone check](https://rclone.org/commands/rclone_check/) compare tailles et hachages et ne modifie jamais aucun des deux côtés).

## Pas de PLUS ? Faites-le avec des tâches gratuites

1. Dans l'onglet **Home**, cliquez sur **Copy**. Source `StudioNAS:photo/Weddings/2025`, destination `B2Archive:wedding-archive/2025`, un **Job Name**, puis **Save to Jobs**.
2. Dans **Job Manager**, cliquez sur **Dry run**, vérifiez la liste, puis cliquez sur **Run** depuis l'aperçu.
3. Lancez **Compare** entre le dossier du NAS et l'archive. Quand plus rien n'est uniquement à gauche, supprimez vous-même le dossier de la saison sur le NAS.

Les tâches Copy, Dry Run, Folder Compare et Job History sont gratuits. [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explique chaque champ.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| **Dry Run** ne liste aucun fichier | Les dates Modified des fichiers sont plus récentes que la règle d'âge | Vérifiez la colonne **Modified** ; ajustez l'âge dans l'étape ou utilisez la méthode gratuite Copy puis Compare |
| **Dry Run** liste des dossiers de cette saison | La **Path** source est trop haute (par exemple `photo/Weddings`) | Réglez le chemin sur le dossier de la saison lui-même |
| **Sign-in failed** sur le distant du NAS | Le mot de passe DSM a changé ou a été mal saisi | Cliquez sur **Edit Remote**, corrigez le mot de passe, puis **Retry** |
| L'étape B2 échoue dès le départ | La clé d'application n'a pas accès à ce bucket | Créez une clé ayant accès au bucket et modifiez le distant. Voir [Corriger les erreurs d'envoi vers Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Le lot ouvre la boîte de dialogue de licence | L'essai de 7 jours de Batch Jobs est terminé | Activez PLUS pour déverrouiller le lot enregistré, ou utilisez la méthode gratuite ci-dessus |

## FAQ

**Le modèle supprimera-t-il mes fichiers si l'envoi échoue ?** Non. Un fichier dont la copie échoue reste à la source ; seuls les fichiers copiés avec succès sont retirés du NAS.

## Ce qui est gratuit et ce qui demande PLUS

- Ajouter le NAS (détection automatique) et le bucket B2 ou Wasabi : gratuit
- Tâche Copy, Dry Run, Folder Compare et Job History : gratuit
- Batch Jobs, y compris le modèle **Cold archive**, **Save as Template** et l'étape Check : PLUS (essai de 7 jours sur FREE ; PLUS est aussi inclus dans l'essai gratuit de 14 jours à la première installation)

Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

La saison passée archivée, donnez à la saison en cours une copie hors site dès le premier jour : [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) met en place la tâche nocturne. Vous filmez des coulisses au téléphone ? RcloneView Mobile parcourt et transfère gratuitement entre 68 clouds, et ajoute avec PLUS le streaming, la synchronisation, la sauvegarde des photos et la libération d'espace ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) ; [ce qu'elle fait](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [rclone move](https://rclone.org/commands/rclone_move/) · [filtrage rclone](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze : créer des clés d'application](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi : créer une clé d'accès](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**Guides associés :**

- [Intégration du Synology NAS avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Vérifier l'intégrité des fichiers cloud avec les fonctions Check et Compare de RcloneView](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurée depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Stockage cloud pour photographes de mariage — sauvegarder et livrer avec RcloneView](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
