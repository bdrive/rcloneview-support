---
slug: run-rcloneview-unraid-server-cloud-sync
title: "Utiliser RcloneView avec Unraid — Sauvegarde cloud et synchronisation multi-cloud pour votre serveur"
authors:
  - tayson
description: "Unraid simplifie les serveurs domestiques et de petites entreprises. Connectez RcloneView à vos partages Unraid pour les synchroniser avec un stockage cloud, pour la sauvegarde hors site et la gestion multi-cloud."
keywords:
  - unraid cloud backup
  - unraid rclone
  - unraid cloud sync
  - unraid rcloneview
  - unraid s3 backup
  - unraid google drive
  - unraid offsite backup
  - unraid docker cloud sync
  - unraid backup solution
  - unraid multi cloud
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

# Utiliser RcloneView avec Unraid — Sauvegarde cloud et synchronisation multi-cloud pour votre serveur

> Unraid est excellent pour le stockage local. Mais les disques de parité ne protègent pas contre les incendies, le vol ou les ransomwares. Ajoutez RcloneView pour sauvegarder vos partages vers le cloud avec un gestionnaire de fichiers visuel.

Unraid est l'une des plateformes serveur les plus populaires pour un usage domestique et les petites entreprises. Son stockage basé sur la parité protège contre les pannes de disque, mais la protection locale ne suffit pas. Pour une véritable sécurité des données, des sauvegardes hors site sont indispensables. RcloneView, une application de bureau qui se connecte à votre serveur Unraid, lui ajoute la gestion cloud visuelle et des sauvegardes planifiées.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pourquoi Unraid + RcloneView ?

Les Community Apps d'Unraid incluent des plugins rclone basiques, mais ils sont souvent limités à la ligne de commande ou à une portée restreinte. RcloneView offre :

- **Navigateur de fichiers visuel** — visualisez vos partages Unraid aux côtés du stockage cloud
- **Plus de 90 fournisseurs cloud** — connectez-vous à n'importe quel cloud depuis votre serveur Unraid
- **Sauvegardes planifiées** — automatisez la protection hors site
- **Comparaison de dossiers** — vérifiez l'intégrité des sauvegardes
- **Sauvegardes chiffrées** — les distants crypt gardent vos données privées

## Comment RcloneView se connecte à Unraid

RcloneView est une application de bureau pour Windows, macOS et Linux. Elle n'est pas distribuée sous forme d'image Docker ni d'application Unraid et ne peut pas s'exécuter sans interface (headless) sur le serveur : connectez-la donc à Unraid de l'une de ces deux façons :

- **Partages comme distants (le plus simple)** — exécutez RcloneView sur votre ordinateur et ajoutez vos partages Unraid comme distant SMB ou SFTP. Rien n'est installé sur le serveur.
- **rclone sur Unraid** — faites tourner rclone seul dans un conteneur Docker sur Unraid (par exemple avec l'image officielle `rclone/rclone`), mappez vos partages en volumes et démarrez-le avec `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Dans RcloneView, ouvrez **Settings > Rclone Connections > New Connection**, saisissez `http://<unraid-ip>:5572` avec les mêmes nom d'utilisateur et mot de passe, cliquez sur **Test Connection** et enregistrez. Les transferts s'exécutent alors sur le serveur. Ne rendez le port 5572 accessible que depuis votre réseau local.

RcloneView lance lui-même les tâches planifiées : laissez-le donc ouvert sur un ordinateur qui reste allumé (il peut rester dans la zone de notification).

## Flux de travail clés

### Sauvegarder des partages vers le cloud

Ouvrez vos partages Unraid dans un panneau et le stockage cloud dans l'autre. Créez des tâches de sauvegarde pour les données critiques :

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Unraid to cloud backup" class="img-large img-center" />

### Planifier des sauvegardes hors site nocturnes

Configurez des sauvegardes automatisées qui s'exécutent chaque nuit pendant que votre serveur est inactif :

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Unraid backups" class="img-large img-center" />

### Vérifier l'intégrité des sauvegardes

La parité protège les données locales. Utilisez la Comparaison de dossiers pour vérifier les sauvegardes cloud :

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Unraid backup" class="img-large img-center" />

### Chiffrer les données sensibles

Utilisez des distants crypt pour chiffrer les sauvegardes avant qu'elles ne soient envoyées vers le cloud. Votre fournisseur cloud ne voit jamais les données non chiffrées.

### Stratégie de sauvegarde multi-cloud

Sauvegardez vers deux fournisseurs pour une protection maximale :

| Partage | Sauvegarde principale | Sauvegarde secondaire |
|-------|---------------|-----------------|
| Documents | Google Drive | Backblaze B2 |
| Média | Backblaze B2 | Wasabi |
| Photos | Google Drive | S3 |
| Appdata | B2 | S3 Glacier |

## Surveillez vos sauvegardes

Consultez l'historique des tâches pour vous assurer que les sauvegardes se terminent avec succès :

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Monitor backup jobs" class="img-large img-center" />

## Pour commencer

1. **Installez RcloneView** sur votre ordinateur Windows, macOS ou Linux.
2. **Connectez vos partages** comme distants SMB ou SFTP, ou connectez-vous à `rclone rcd` sur Unraid via Rclone Connections.
3. **Ajoutez des comptes cloud** dans le gestionnaire de distants.
4. **Créez des tâches de sauvegarde** pour les partages critiques.
5. **Planifiez et vérifiez** avec la Comparaison de dossiers.

La parité protège contre les pannes de disque. Les sauvegardes cloud protègent contre tout le reste.

---

**Guides associés :**

- [Exécuter Rclone dans Docker, configuré avec RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Associer RcloneView à TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Sauvegarder un NAS vers plusieurs clouds](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)

<CloudSupportGrid />
