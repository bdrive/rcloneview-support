---
slug: rcloneview-proxmox-ve-cloud-backup
title: "Exécuter RcloneView sur Proxmox VE — Sauvegarde cloud pour vos machines virtuelles et conteneurs"
authors:
  - tayson
description: "Proxmox VE héberge vos VM et conteneurs. Ajoutez RcloneView pour sauvegarder les données de VM, les bibliothèques d'ISO et la configuration vers le stockage cloud, pour une reprise après sinistre hors site."
keywords:
  - proxmox cloud backup
  - proxmox rclone
  - proxmox offsite backup
  - proxmox ve cloud sync
  - proxmox backup s3
  - proxmox google drive backup
  - proxmox rcloneview
  - proxmox vm backup cloud
  - proxmox disaster recovery
  - proxmox cloud storage
tags:
  - RcloneView
  - platform
  - docker
  - backup
  - disaster-recovery
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Exécuter RcloneView sur Proxmox VE — Sauvegarde cloud pour vos machines virtuelles et conteneurs

> Proxmox VE sauvegarde les VM localement. Mais les sauvegardes locales ne survivent pas à une panne matérielle, un incendie ou un vol. Ajoutez RcloneView pour pousser vos sauvegardes de VM vers le stockage cloud, pour une reprise après sinistre complète.

Proxmox VE est l'un des hyperviseurs open source les plus populaires, exécutant des machines virtuelles et des conteneurs LXC pour les home labs et les environnements de production. Son Proxmox Backup Server intégré gère très bien les sauvegardes locales, mais une sauvegarde uniquement locale reste incomplète. RcloneView ajoute la couche cloud — en poussant les sauvegardes de VM, les bibliothèques d'ISO et les exports de configuration vers S3, B2, Google Drive, ou tout autre fournisseur cloud.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pourquoi une sauvegarde cloud pour Proxmox ?

Les sauvegardes locales de Proxmox protègent contre la corruption de VM et la suppression accidentelle. Les sauvegardes cloud protègent contre :

- **Une panne matérielle** — le serveur entier tombe en panne
- **Un ransomware** — les sauvegardes locales chiffrées en même temps que les VM
- **Un sinistre physique** — incendie, inondation, vol
- **Une panne de site** — datacenter ou home lab hors service

## Options de déploiement

RcloneView est une application de bureau graphique pour Windows, macOS et Linux. Elle a besoin d'un bureau graphique et ne s'exécute donc pas comme conteneur Docker ou LXC sans interface (headless) sur l'hôte Proxmox. Ces configurations fonctionnent à la place :

### rclone dans un conteneur LXC, RcloneView sur votre poste

Créez un petit conteneur LXC ayant accès à votre stockage de sauvegarde, installez-y rclone et lancez le démon de contrôle à distance avec `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Dans RcloneView sur votre ordinateur, ouvrez **Settings > Rclone Connections > New Connection**, saisissez `http://<container-ip>:5572` avec les mêmes nom d'utilisateur et mot de passe, cliquez sur **Test Connection** et enregistrez. Les transferts s'exécutent alors dans le conteneur, à côté de vos sauvegardes. Ne rendez le port 5572 accessible que depuis votre réseau local.

### Une VM Linux avec bureau

Les builds Linux de RcloneView (x86_64 et ARM64) fonctionnent dans une VM dotée d'un environnement de bureau. Créez une VM Linux avec bureau, donnez-lui accès à votre stockage de sauvegarde et utilisez RcloneView via la console Proxmox ou une session de bureau à distance.

### RcloneView sur votre poste de travail

Vous pouvez aussi exécuter RcloneView sur votre propre ordinateur et accéder au stockage de sauvegarde Proxmox comme distant SFTP.

RcloneView lance lui-même les tâches planifiées : quelle que soit la configuration choisie, laissez l'application ouverte pour vos planifications nocturnes.

## Flux de travail clés

### Synchroniser les sauvegardes de VM vers le cloud

Pointez RcloneView vers votre stockage de sauvegarde Proxmox et synchronisez vers le cloud :

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Proxmox backup to cloud" class="img-large img-center" />

### Planifier une sauvegarde hors site nocturne

Une fois que Proxmox a créé les sauvegardes locales, RcloneView les pousse vers le cloud :

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Proxmox cloud backup" class="img-large img-center" />

### Sauvegarder la bibliothèque d'ISO

Votre collection d'ISO et vos modèles de conteneurs sont difficiles à recréer. Sauvegardez-les vers le stockage cloud.

### Vérifier l'intégrité de la sauvegarde

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Proxmox backup" class="img-large img-center" />

### Chiffrer les données sensibles des VM

Les sauvegardes de VM peuvent contenir des données sensibles. Utilisez des remotes crypt pour chiffrer avant l'envoi.

## Stratégie recommandée

| Type de données | Niveau cloud | Rétention |
|-----------|-----------|-----------|
| Sauvegardes de VM (récentes) | S3 / B2 | 7 derniers jours |
| Sauvegardes de VM (archive) | S3 Glacier | 90 derniers jours |
| Bibliothèque d'ISO | B2 | Permanent |
| Configuration Proxmox | Google Drive | 30 derniers jours |

## Pour commencer

1. **Mettez en place RcloneView** — `rclone rcd` dans un conteneur LXC avec RcloneView connecté depuis votre poste, une VM Linux avec bureau, ou SFTP depuis votre poste de travail.
2. **Ajoutez des comptes cloud** comme destinations de sauvegarde.
3. **Créez des tâches de synchronisation** pointant vers votre stockage de sauvegarde.
4. **Planifiez après les sauvegardes locales** terminées.
5. **Vérifiez régulièrement** avec la comparaison de dossiers.

Les sauvegardes locales vous sauvent des erreurs. Les sauvegardes cloud vous sauvent des sinistres.

---

**Guides associés :**

- [Exécuter Rclone dans Docker, configuré avec RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Se protéger contre les ransomwares](https://rcloneview.com/support/blog/protect-cloud-storage-ransomware-backup-rcloneview)
- [Chiffrer les sauvegardes cloud](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
