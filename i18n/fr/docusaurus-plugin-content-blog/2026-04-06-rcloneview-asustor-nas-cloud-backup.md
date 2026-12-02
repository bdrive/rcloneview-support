---
slug: rcloneview-asustor-nas-cloud-backup
title: "Utiliser RcloneView avec un NAS ASUSTOR pour une sauvegarde cloud automatisée"
authors:
  - tayson
description: "Les NAS ASUSTOR peuvent exécuter rclone dans Docker. Connectez-y RcloneView depuis votre ordinateur pour configurer des sauvegardes cloud planifiées et surveiller les transferts qui s'exécutent sur le NAS."
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Utiliser RcloneView avec un NAS ASUSTOR pour une sauvegarde cloud automatisée

> Votre NAS ASUSTOR fonctionne 24 h/24 — confiez-lui le gros du travail de sauvegarde cloud. Faites tourner rclone sur le NAS et pilotez-le depuis RcloneView sur votre ordinateur, avec des sauvegardes planifiées et une surveillance des transferts en temps réel.

Les NAS ASUSTOR sont équipés de processeurs Intel ou ARM, fonctionnent sous ADM (ASUSTOR Data Master) et prennent en charge Docker via l'application Portainer ou la ligne de commande. RcloneView est une application de bureau pour Windows, macOS et Linux, et non une image Docker : elle ne s'exécute donc pas sur le NAS. Ce qui tourne sur le NAS, c'est rclone seul : lancez le démon de contrôle à distance de rclone dans un conteneur, connectez-y RcloneView, et vos sauvegardes vers Backblaze B2, Google Drive ou S3 s'exécutent sur le NAS tandis que vous les gérez depuis une interface graphique familière à deux volets.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pourquoi exécuter la sauvegarde cloud sur votre NAS

Exécuter la sauvegarde cloud directement sur votre NAS présente plusieurs avantages par rapport à un poste de travail :

- **Les transferts s'exécutent sur le NAS** — une fois une tâche lancée, rclone sur le NAS lit et envoie les données ; votre ordinateur envoie les commandes et affiche la progression.
- **Accès aux données du NAS à la vitesse du LAN** — inutile de rapatrier les fichiers sur un PC via le réseau avant de les envoyer. Le NAS lit directement depuis ses propres disques.
- **Distants enregistrés sur le NAS** — les distants cloud ajoutés pendant la connexion sont enregistrés dans la configuration rclone du NAS.
- **Aucune charge sur le poste de travail** — déchargez sur le NAS le coût CPU et bande passante des gros transferts.

Une seule chose reste sur votre ordinateur : RcloneView lui-même. C'est l'interface depuis laquelle vous gérez les tâches, et c'est lui qui lance les tâches planifiées : laissez-le donc ouvert sur un ordinateur qui reste allumé.

## Compatibilité des NAS ASUSTOR

Exécuter rclone dans Docker nécessite un modèle ASUSTOR avec :

- Processeurs **basés sur Intel** (x86_64) : séries AS31, AS32, AS33, AS52, AS54, AS61, AS62, AS63, AS64, AS65, AS67, Lockerstor, Lockerstor Pro et Flashstor.
- Processeurs **basés sur ARM** : séries Drivestor et Drivestor Pro (variantes ARM AS11, AS33) — vérifiez la prise en charge de Docker pour votre modèle spécifique.
- **ADM 4.0 ou version ultérieure** avec Docker (Portainer) installé depuis App Central.
- **Au moins 2 Go de RAM** recommandés (4 Go+ pour des transferts volumineux concurrents).
- **Un ordinateur Windows, macOS ou Linux** exécutant RcloneView pour gérer le NAS.

## Exécuter rclone sur un ASUSTOR via Docker

RcloneView est une application de bureau pour Windows, macOS et Linux. Elle n'est pas distribuée sous forme d'image Docker : le conteneur que vous exécutez sur le NAS est donc rclone seul, et RcloneView sur votre ordinateur s'y connecte.

### Étape 1 — Installer Docker depuis App Central

1. Ouvrez **App Central** dans votre interface web ADM.
2. Recherchez **Portainer** (ou Docker-CE si disponible).
3. Installez et lancez l'application Portainer.

### Étape 2 — Déployer le conteneur rclone

Créez un nouveau conteneur dans Portainer, ou utilisez SSH pour le déployer en ligne de commande avec l'image officielle de rclone `rclone/rclone`, démarrée en mode contrôle à distance :

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

Mappages de volumes clés :

- `/volume1/Docker/rclone/config` — stocke durablement vos configurations de distants rclone.
- `/volume1` — expose votre volume NAS principal à rclone sous `/data/volume1` pour les opérations de sauvegarde.

Utilisez un mot de passe robuste et ne rendez le port 5572 accessible que depuis votre réseau local.

### Étape 3 — Connecter RcloneView au NAS

Sur votre ordinateur, ouvrez RcloneView et allez dans **Settings > Rclone Connections > New Connection**. Saisissez un nom d'affichage, `http://your-nas-ip:5572` comme adresse distante, ainsi que le nom d'utilisateur et le mot de passe de la commande ci-dessus. Cliquez sur **Test Connection**, enregistrez et connectez-vous.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## Connecter des remotes cloud

Pendant que RcloneView est connecté au NAS, ajoutez vos fournisseurs de stockage cloud :

### Configurations courantes pour la sauvegarde NAS

- **Backblaze B2** — économique pour les sauvegardes NAS volumineuses à 6 $/To/mois.
- **Wasabi** — stockage compatible S3 à tarif fixe, sans frais de sortie.
- **Google Drive** — synchronisez les dossiers importants entre le NAS et Drive.
- **Amazon S3** — durabilité de niveau entreprise avec des classes de stockage flexibles.
- **SFTP** — sauvegardez vers un serveur distant ou un second NAS.

Chaque distant est enregistré dans la configuration rclone du NAS. Les services compatibles S3 n'ont besoin que de clés API. Pour les fournisseurs OAuth comme Google Drive et OneDrive, le NAS n'a pas de navigateur pour l'étape de connexion : suivez [Ajouter Google Drive à un Rclone externe sans navigateur](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) et ajoutez plutôt un jeton.

## Planifier des sauvegardes automatisées

Exécuter rclone sur votre NAS signifie que les sauvegardes elles-mêmes s'y exécutent, au plus près des données. Voici comment les configurer :

### Créer une tâche de sauvegarde

1. Ouvrez l'explorateur à deux volets dans RcloneView.
2. Définissez le volet gauche sur le dossier du NAS tel que le conteneur rclone le voit (par ex. `/data/volume1/Photos`).
3. Définissez le volet droit sur votre remote cloud (par exemple, `backblaze-b2:nas-backup/photos/`).
4. Choisissez **Sync** pour refléter le dossier NAS vers le cloud, ou **Copy** pour ajouter de nouveaux fichiers sans supprimer les suppressions.
5. Enregistrez l'opération en tant que tâche nommée.

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### Planifier la tâche

Configurez la tâche pour qu'elle s'exécute automatiquement (la planification des tâches est une fonctionnalité PLUS, et RcloneView lance lui-même les tâches planifiées : laissez-le donc ouvert, par exemple dans la zone de notification) :

- **Tous les jours à 2h00** — sauvegardez pendant les heures de faible utilisation pour éviter d'impacter les performances du NAS.
- **Synchronisation complète hebdomadaire** — une synchronisation complète le week-end lorsque la demande de bande passante est la plus faible.
- **À la demande** — déclenchez une sauvegarde manuellement avant d'effectuer des modifications importantes.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## Monter un stockage cloud

Le montage fonctionne sur l'ordinateur où RcloneView s'exécute : avec le rclone intégré, Mount Manager monte un distant comme lecteur ou dossier local sur cet ordinateur. C'est utile pour :

- **Accéder aux fichiers archivés** sans les télécharger manuellement.
- **Diffuser des médias** depuis le stockage cloud avec le type de montage Media streaming.
- **Ouvrir des fichiers cloud** directement dans vos applications de bureau.

Ce guide ne couvre pas le montage d'un stockage cloud dans le système de fichiers du NAS pour les applications du NAS.

## Surveiller les transferts

Lorsque des tâches de sauvegarde sont en cours d'exécution, la surveillance des transferts de RcloneView affiche la progression en temps réel :

- Fichiers en cours de transfert
- Vitesse de transfert et temps estimé (ETA)
- Erreurs et nouvelles tentatives
- Nombre de fichiers terminés

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

Vérifiez l'historique des tâches pour confirmer que les sauvegardes planifiées se sont terminées avec succès. Si une tâche échoue (panne réseau, expiration des identifiants), RcloneView journalise l'erreur pour le dépannage.

## Bonnes pratiques pour les sauvegardes NAS ASUSTOR

- **Commencez par vos données les plus critiques** — photos, documents et bases de données en premier. Les bibliothèques multimédias peuvent suivre.
- **Utilisez des limites de bande passante** pendant les heures ouvrées pour éviter de saturer votre connexion internet : définissez `--bwlimit 10M` dans les options de la tâche.
- **Activez le versioning** sur votre stockage cloud pour vous protéger contre les rançongiciels ou les écrasements accidentels.
- **Sauvegardez votre configuration rclone** — le dossier `/volume1/Docker/rclone/config` du NAS contient vos identifiants cloud. Copiez-le vers un second emplacement.
- **Surveillez l'état de santé des disques** — la sauvegarde cloud ne sert à rien si le disque du NAS tombe en panne avant l'exécution de la sauvegarde. Utilisez les alertes du gestionnaire de stockage d'ADM.

## Pour commencer

1. **Installez Portainer** depuis l'App Central d'ASUSTOR.
2. **Déployez le conteneur rclone** (`rclone/rclone` exécutant `rclone rcd`) avec les mappages de volumes indiqués ci-dessus.
3. **Connectez RcloneView** sur votre ordinateur via Settings > Rclone Connections.
4. **Ajoutez vos distants cloud** — Backblaze B2, S3, Google Drive ou tout autre fournisseur pris en charge.
5. **Créez et planifiez des tâches de sauvegarde** pour vos partages NAS les plus importants.
6. **Consultez l'historique des tâches chaque semaine** pour vérifier que tout fonctionne correctement.

Votre NAS ASUSTOR protège déjà vos données localement grâce au RAID. Faire tourner rclone sur le NAS avec RcloneView comme panneau de contrôle ajoute une véritable protection hors site, les transferts s'exécutant sur le NAS lui-même.

---

**Guides connexes :**

- [Pont Cloud-vers-NAS : sauvegarder vers Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [Utiliser RcloneView avec TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [Automatiser les sauvegardes cloud quotidiennes](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
