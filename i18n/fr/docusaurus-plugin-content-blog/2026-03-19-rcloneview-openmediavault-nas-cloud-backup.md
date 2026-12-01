---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "Utiliser RcloneView avec OpenMediaVault — Sauvegarde cloud pour votre NAS DIY"
authors:
  - tayson
description: "OpenMediaVault transforme n'importe quel PC en NAS. Connectez RcloneView à vos partages OMV pour les synchroniser avec un stockage cloud, pour la sauvegarde hors site et la gestion multi-cloud."
keywords:
  - openmediavault cloud backup
  - openmediavault rclone
  - omv cloud sync
  - openmediavault s3 backup
  - omv rcloneview
  - openmediavault offsite backup
  - omv google drive
  - openmediavault docker rclone
  - diy nas cloud backup
  - omv backup solution
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Utiliser RcloneView avec OpenMediaVault — Sauvegarde cloud pour votre NAS DIY

> OpenMediaVault (OMV) vous offre un NAS puissant sur du matériel économique. Mais le stockage local seul n'est pas sûr. Ajoutez RcloneView pour envoyer les données de votre NAS vers le cloud en cas de sinistre.

OpenMediaVault est le système NAS de référence pour les bricoleurs — exécutez-le sur un vieux PC, un Raspberry Pi, ou du matériel dédié. Il fournit du RAID, du partage SMB/NFS, et une interface web. Ce qu'il ne fournit pas, c'est la sauvegarde cloud. RcloneView comble ce manque depuis votre poste, en se connectant à vos partages OMV et en les synchronisant vers plus de 70 fournisseurs cloud.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pourquoi OMV + RcloneView ?

Les fonctionnalités intégrées d'OMV gèrent bien le stockage local, mais l'intégration cloud est limitée. RcloneView ajoute :

- **Plus de 70 fournisseurs cloud** — Google Drive, S3, B2, Wasabi, et plus
- **Gestion visuelle des fichiers** — parcourez le NAS aux côtés du stockage cloud
- **Sauvegardes planifiées** — protection hors site automatisée
- **Vérification** — la comparaison de dossiers confirme l'intégrité de la sauvegarde
- **Chiffrement** — des distants crypt pour des sauvegardes privées

## Comment connecter RcloneView à OMV

RcloneView est une application de bureau pour Windows, macOS et Linux, et non une image Docker : elle ne s'exécute donc pas dans OMV lui-même. Choisissez l'une de ces deux configurations :

- **Partages comme distants (le plus simple)** — exécutez RcloneView sur votre ordinateur et ajoutez vos dossiers partagés OMV comme distant SMB ou SFTP.
- **rclone sur OMV** — OMV prend en charge Docker via le plugin omv-extras. Exécutez l'image officielle de rclone `rclone/rclone` avec vos dossiers partagés montés en volumes et démarrez-la avec `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Ajoutez-la ensuite dans RcloneView via **Settings > Rclone Connections > New Connection** avec `http://<omv-ip>:5572` et les mêmes nom d'utilisateur et mot de passe, cliquez sur **Test Connection** et enregistrez. Les transferts s'exécutent alors sur le NAS. Ne rendez le port 5572 accessible que depuis votre réseau local.

RcloneView lance lui-même les tâches planifiées : laissez-le donc ouvert sur un ordinateur qui reste allumé.

## Flux de travail clés

### Sauvegarder les partages vers le cloud

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### Planifier des sauvegardes hors site nocturnes

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### Vérifier l'intégrité de la sauvegarde

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### Chiffrer les données sensibles

Utilisez des distants crypt pour chiffrer les sauvegardes avant qu'elles ne quittent votre réseau.

## Configuration recommandée

| Partage OMV | Destination de sauvegarde | Planification |
|-----------|-------------------|----------|
| Documents | Google Drive | Toutes les 6 heures |
| Photos | Backblaze B2 | Chaque nuit |
| Média | Wasabi | Chaque nuit |
| Configuration système | B2 | Hebdomadaire |

## Pour commencer

1. **Installez RcloneView** sur votre ordinateur Windows, macOS ou Linux.
2. **Connectez vos partages OMV** comme distants SMB ou SFTP — ou exécutez `rclone rcd` avec l'image Docker de rclone sur OMV (Docker via omv-extras) et ajoutez-le dans Rclone Connections.
3. **Ajoutez des comptes cloud** et créez des tâches de sauvegarde.
4. **Planifiez et vérifiez**.

NAS DIY, sauvegarde cloud de qualité professionnelle.

---

**Guides associés :**

- [Exécuter Rclone dans Docker, configuré avec RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Associer RcloneView à TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Utiliser RcloneView avec Unraid](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
