---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur"
authors:
  - kai
description: "Sauvegarde 3-2-1 à la maison avec RcloneView : copiez votre NAS vers Backblaze B2 et une clé USB en une seule tâche depuis votre ordinateur, vérifiez le résultat, puis planifiez-la."
keywords:
  - "sauvegarde 3-2-1 à la maison NAS plus un cloud"
  - sauvegarde 3-2-1 Synology Backblaze B2
  - sauvegarde hors site du NAS vers le cloud
  - sauvegarder le NAS sur un disque USB externe et dans le cloud
  - rclone copier le NAS vers Backblaze B2 GUI
  - sauvegarde d'une source vers plusieurs destinations
  - sauvegarde du NAS domestique depuis l'ordinateur
  - RcloneView tâche de copie 1:N
  - planifier la sauvegarde du NAS vers B2
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur

:::tip[Réponse rapide]

- Gardez les originaux sur votre NAS et lancez depuis votre ordinateur une seule tâche Copy qui écrit le même dossier sur un disque USB et dans un bucket Backblaze B2. Cela fait trois copies, sur deux types de supports, dont une hors site.
- 6 étapes, sans terminal : connecter le NAS, connecter B2, choisir le dossier USB, créer la tâche avec deux destinations, Dry Run, exécuter.
- Les distants, la tâche 1:N, Dry Run et Job History sont gratuits. L'exécuter chaque nuit nécessite Job Scheduling (PLUS).

:::

Vos photos de famille, documents numérisés et médias se trouvent tous sur un seul NAS à la maison. Le RAID couvre un disque en panne, mais pas un incendie, un vol ou un rançongiciel qui chiffre les partages. Vous voulez une copie de plus hors de la maison, sans apprendre la ligne de commande.

<!-- truncate -->

## Avant de commencer

La règle 3-2-1, telle que Backblaze la [décrit](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) (en décembre 2026) : trois copies de vos données, sur deux supports de stockage différents, dont une copie hors site. Ici, cela signifie le NAS (copie 1), un disque USB (copie 2) et Backblaze B2 (copie 3, hors site).

- **Un ordinateur de bureau ou portable** avec RcloneView 1.7 ou ultérieur (Windows, macOS ou Linux). RcloneView est une application de bureau graphique, pas un paquet pour NAS : il s'exécute sur votre ordinateur et accède au NAS par le réseau. Les données transitent NAS → ordinateur → disque USB et B2, l'ordinateur doit donc être allumé pendant une exécution.
- **Un service de fichiers sur le NAS** : SMB, SFTP ou WebDAV activé, et un compte NAS pouvant lire les partages à sauvegarder.
- **Un bucket Backblaze B2** et une clé d'application (Key ID + Application Key). Backblaze explique les clés dans [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys).
- **Un disque USB** branché sur l'ordinateur, avec assez d'espace libre pour les dossiers à sauvegarder.

## Étape 1 — Connecter le NAS

1. Si vous avez un NAS Synology sur le même réseau, RcloneView l'affiche automatiquement (**Auto-detect Synology NAS** dans les General settings). Sélectionnez-le et choisissez une méthode de connexion : **WebDAV**, **SMB**, **FTP** ou **SFTP**.
2. Sinon, cliquez sur **+ New Remote** dans l'onglet **Remote** et choisissez vous-même SMB, SFTP ou WebDAV.
3. Saisissez l'hôte (par exemple `192.168.1.100`) et le port (pour WebDAV, l'URL complète), ainsi que votre **Username** et votre **Password** du NAS. Remplacez le **Remote Name** par un nom clair, comme `HomeNAS`.
4. Cliquez sur **Add Remote**.

Vous devriez maintenant voir les partages de votre NAS en ouvrant le distant dans un volet Explorer. Notre tutoriel [Intégration d'un NAS Synology avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) couvre chaque méthode de connexion.

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="Liste RcloneView des NAS Synology détectés sur le réseau local, avec le nom de l'appareil, l'adresse IP et le port DSM" class="img-large img-center" />

## Étape 2 — Connecter Backblaze B2

1. Cliquez sur **+ New Remote** et tapez `b2` dans la barre de recherche. Sélectionnez **Backblaze B2**.
2. Saisissez un **Remote name** (par exemple `B2Offsite`).
3. Collez le Key ID dans **account** et l'Application Key dans **key**.
4. Cliquez sur **Add Remote**.

Vous devriez maintenant voir votre bucket en ouvrant `B2Offsite` dans un volet Explorer. Détails : [Guide Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="Formulaire de distant Backblaze B2 de RcloneView avec les champs Remote name, account et key et le bouton Add Remote" class="img-large img-center" />

## Étape 3 — Choisir le dossier sur le disque USB

1. Ouvrez un deuxième volet Explorer et choisissez vos disques locaux.
2. Ouvrez le disque USB et créez un dossier pour la sauvegarde, par exemple `NAS-Backup` (clic droit › **New Folder**).

Vous devriez maintenant voir le dossier vide dans le volet. Sous macOS, si le disque n'apparaît pas, parcourez `/Volumes` et créez un distant Alias vers celui-ci (voir [SSD externe sous macOS](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Étape 4 — Créer une tâche Copy avec deux destinations

Utilisez **Copy**, pas **Sync**. Une synchronisation unidirectionnelle rend chaque destination identique au NAS : un fichier supprimé ou chiffré sur le NAS est alors supprimé ou écrasé dans la sauvegarde à l'exécution suivante. Copy ne fait qu'ajouter et mettre à jour ; il ne supprime jamais de fichiers de la destination.

1. Dans l'onglet **Home**, cliquez sur **Copy**. La boîte de dialogue de la tâche s'ouvre sur **Configure Storage**.
2. Sélectionnez la source : `HomeNAS` et le partage à protéger, par exemple `/photo`.
3. Sélectionnez la première destination : `B2Offsite` et un dossier dans votre bucket, par exemple `home-nas/photo`.
4. Cliquez sur **Add Destination** et sélectionnez le dossier USB de l'étape 3.
5. Saisissez un **Job Name** composé uniquement de lettres, chiffres, `-` ou `_`, par exemple `nas-photo-321`.
6. Cliquez sur **Next** pour passer **Advanced Settings** et **Filtering Settings** ; les valeurs par défaut conviennent pour une première exécution. Cliquez sur **Save to Jobs**.

Vous devriez maintenant voir `nas-photo-321` dans Job Manager. Une source vers plusieurs destinations (1:N) est gratuit, et chaque destination reçoit le même contenu.

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="Boîte de dialogue de tâche RcloneView, étape Configure Storage sous macOS, avec une source, deux destinations et le bouton Add Destination ; cet exemple utilise Google Drive:Photos comme source et Home NAS:Backups et MEGA:Photos comme destinations" class="img-large img-center" />

*Exemple tiré de la boîte de dialogue Sync avec des dossiers de démonstration. La tâche Copy utilise la même étape Configure Storage ; votre source est le partage du NAS, et vos destinations sont B2 et le dossier USB.*

## Étape 5 — Prévisualiser avec Dry run

1. Dans **Job Manager**, sélectionnez la tâche et cliquez sur **Dry run** (voir [Exécuter et gérer les tâches](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Lisez l'aperçu : la liste des fichiers qui seront copiés vers chaque destination. Une tâche Copy ne liste rien à supprimer.
3. Si la liste est correcte, cliquez sur **Run** dans l'aperçu. Cela exécute exactement la tâche prévisualisée.

Vous devriez maintenant voir la tâche s'exécuter dans l'onglet **Transfer** en bas, avec la progression, le nombre de fichiers et la taille. La première exécution copie tout et prend le plus de temps ; les suivantes ne copient que les fichiers nouveaux et modifiés.

## Étape 6 — Vérifier que cela a fonctionné

1. Dans **Job Manager**, cliquez sur l'icône **History** à côté de la tâche. Avec plusieurs destinations, chaque destination a son propre onglet. Le **Status** de l'exécution doit être **Completed**, avec **Files** et **Total Size** renseignés.
2. Ouvrez les détails de la tâche : **Changed Items** liste chaque fichier avec l'action **Transferred** (ou **Failed**).
3. Parcourez `B2Offsite` et le dossier USB dans des volets Explorer et ouvrez quelques fichiers.

Si l'état est **Errored**, les détails indiquent quels fichiers ont échoué. Relancez la tâche : les fichiers déjà copiés sont ignorés.

<RvCta title="Une tâche, trois copies de votre NAS" subtitle="RcloneView copie un partage du NAS vers un disque USB et un bucket Backblaze B2 en une seule tâche depuis votre ordinateur, avec un aperçu avant toute écriture." bullets={["Une source, plusieurs destinations, gratuit", "Aperçu Dry Run avant chaque exécution", "Exécutions nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

Une sauvegarde qu'il faut penser à lancer finit par être oubliée. Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) exécute la tâche à votre place :

1. Dans Job Manager, modifiez `nas-photo-321` et allez à l'étape **Scheduling**.
2. Choisissez **Simple** et **Every day**, ou choisissez **Advanced** pour fixer une heure précise avec les champs crontab (par exemple Minute `0` et Hour `2` pour 2 h 00 chaque nuit, quand l'ordinateur est allumé mais inutilisé).
3. Cliquez sur **Simulate** pour voir les prochaines exécutions, puis enregistrez.

Les tâches planifiées s'exécutent depuis la fenêtre principale de RcloneView : laissez donc l'application ouverte (elle peut rester dans la zone de notification) et empêchez l'ordinateur de se mettre en veille à cette heure-là.

Copy conserve chaque fichier, mais un fichier écrasé sur le NAS remplace l'ancienne version dans la sauvegarde. **Keep old versions** (PLUS) dans **Advanced Settings** déplace le fichier remplacé vers un dossier de sauvegarde horodaté, et **Versions to keep** limite le nombre de ces dossiers conservés. Le dossier de sauvegarde ne doit pas chevaucher la destination. Voir [Sauvegardes versionnées avec backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview).

Pour être prévenu en cas d'échec, les notifications par e-mail via votre propre serveur SMTP sont gratuites ; voir [Notifications de tâches par e-mail](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| **Sign-in failed** sur le distant du NAS | Mauvais mot de passe du NAS ; RcloneView cesse de réessayer pour que le NAS ne bloque pas votre IP | Cliquez sur **Edit Remote**, corrigez le mot de passe, puis **Retry** |
| Le NAS n'est pas dans la liste détectée | Le NAS se trouve sur un VLAN ou un autre segment réseau, où la détection automatique peut ne pas le trouver | Ajoutez le distant par IP avec **+ New Remote**. Voir [Corriger les erreurs de détection d'un NAS Synology](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| Disque USB absent sous macOS | Autorisations de fichiers macOS, ou le volume n'est pas listé | Parcourez `/Volumes` et créez un distant Alias |
| L'exécution B2 se termine en **Errored** | Clé sans accès au bucket, ou plafond (cap) du bucket | Vérifiez l'accès de la clé au bucket. Voir [Corriger les erreurs d'envoi vers Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| L'exécution nocturne n'a pas eu lieu | Ordinateur en veille, ou application fermée | Voir [Corriger une synchronisation planifiée qui ne s'exécute pas](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## FAQ

**Puis-je plutôt installer RcloneView sur le NAS ?** Non. RcloneView est une application de bureau graphique et ne peut pas fonctionner sans affichage. Pour un serveur, exécutez rclone lui-même sur celui-ci et connectez-y RcloneView via **Rclone Connections** dans l'onglet Settings.

**Pourquoi pas une tâche Sync avec deux destinations ?** Sync reproduit les suppressions. Pour une sauvegarde, Copy est le choix le plus sûr ; ajoutez **Keep old versions** si vous voulez aussi les anciennes versions des fichiers.

**Puis-je sauvegarder plusieurs partages ?** Oui. Créez une tâche Copy par partage, ou choisissez un dossier parent comme source.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants NAS et Backblaze B2, Explorer : gratuit.
- Tâche Copy avec plusieurs destinations (1:N), Dry Run, Job History : gratuit.
- Notifications par e-mail avec votre propre serveur SMTP : gratuit.
- Job Scheduling : PLUS.
- Keep old versions (Backup Versioning) : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Entraînez-vous à restaurer avant d'en avoir besoin : copiez un dossier de B2 vers un dossier de test. [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) parcourt chaque page de la boîte de dialogue de tâche.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Backblaze : La stratégie de sauvegarde 3-2-1](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze : Créer et gérer des App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Guides associés :**

- [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Planification des tâches et exécution automatique](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Sauvegardes versionnées avec backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [Corriger une synchronisation planifiée qui ne s'exécute pas](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
