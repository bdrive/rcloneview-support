---
slug: migrate-seafile-to-koofr-rcloneview
title: "Migrer de Seafile vers Koofr — Transférer vos fichiers avec RcloneView"
authors:
  - robin
description: "Déplacez les bibliothèques d'un serveur Seafile vers Koofr avec RcloneView. Connectez les deux distants, prévisualisez avec Dry Run, copiez de cloud à cloud et vérifiez avec Folder Compare."
keywords:
  - migrer seafile vers koofr
  - transfert seafile vers koofr
  - déplacer des fichiers depuis seafile
  - outil de migration seafile
  - migration koofr
  - migration auto-hébergé vers le cloud
  - transfert de cloud à cloud
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Migrer de Seafile vers Koofr — Transférer vos fichiers avec RcloneView

> Mettez à la retraite un serveur Seafile auto-hébergé en copiant ses bibliothèques vers Koofr grâce à une tâche que vous pouvez prévisualiser, surveiller et vérifier depuis une seule fenêtre.

Exploiter Seafile vous-même vous donne le contrôle, mais cela implique aussi d'appliquer les correctifs du serveur, de surveiller les disques et de tester les sauvegardes. Beaucoup de petites équipes arrivent au point où un service hébergé comme Koofr devient plus pertinent. Seafile n'offre pas d'export intégré vers un autre cloud ; la méthode habituelle consiste donc à tout télécharger sur un poste de travail puis à tout renvoyer. RcloneView se connecte aux deux services en même temps et copie les fichiers entre eux via rclone, si bien que la migration s'exécute comme une seule tâche de cloud à cloud.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Connecter Seafile et Koofr comme distants

Ouvrez l'onglet Remote et cliquez sur **New Remote**. Choisissez Seafile et saisissez l'adresse de votre serveur ainsi que les identifiants de votre compte. Ajoutez ensuite Koofr avec les informations de votre compte Koofr. RcloneView embarque un binaire rclone, vous n'avez donc pas besoin d'installer rclone séparément.

Ouvrez deux panneaux Explorer côte à côte, avec Seafile à gauche et Koofr à droite. Chaque bibliothèque Seafile apparaît comme un dossier de premier niveau. Faites un clic droit sur une bibliothèque et choisissez **Get Size** pour comparer sa taille totale à l'espace libre de votre compte Koofr avant de commencer.

<img src="/support/images/en/blog/new-remote.png" alt="Ajouter les distants Seafile et Koofr dans RcloneView" class="img-large img-center" />

## Planifier la tâche de copie et la prévisualiser avec Dry Run

Pour une migration, utilisez une tâche **Copy**. Elle ajoute des fichiers sur Koofr et n'y supprime jamais rien. Choisissez **Sync** uniquement si Koofr doit refléter Seafile à l'identique, suppressions comprises.

Dans Job Manager, définissez une bibliothèque Seafile comme source et un dossier Koofr comme destination. Activez **Create empty directories** si votre équipe utilise une arborescence de dossiers vides comme modèle. À l'étape Step 3, les filtres évitent d'encombrer le nouveau compte. Une règle personnalisée comme `.git/` ignore les dossiers de dépôts, et **Max file age** laisse de côté les archives obsolètes.

Exécutez un **Dry Run** avant le transfert réel. Prenons un cabinet de conseil en ingénierie disposant de 400 GB répartis dans une douzaine de bibliothèques Seafile. Le Dry Run liste chaque fichier que la tâche copierait, ce qui permet à l'équipe de confirmer l'organisation des dossiers avant de s'engager dans des heures de transfert.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Copie de cloud à cloud de Seafile vers Koofr dans RcloneView" class="img-large img-center" />

## Lancer le transfert et suivre sa progression

Démarrez la tâche et suivez-la dans l'onglet Transferring, qui affiche la progression, la vitesse et le nombre de fichiers. Créez une tâche par bibliothèque. Si une exécution rencontre une erreur, vous relancez uniquement cette bibliothèque sans toucher aux autres. Job History enregistre le statut, la taille totale et le nombre de fichiers de chaque exécution, ce qui vous fournit un journal de migration à partager avec l'équipe.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Surveiller un transfert de Seafile vers Koofr dans RcloneView" class="img-large img-center" />

## Vérifier avec Folder Compare avant d'arrêter Seafile

Avant de mettre le serveur hors service, ouvrez **Compare** avec la bibliothèque Seafile d'un côté et le dossier Koofr de l'autre. Filtrez les fichiers présents uniquement à gauche et les fichiers différents pour repérer ce qui n'est pas arrivé, puis utilisez **Copy right** pour combler les manques. Si des personnes ont continué à travailler dans Seafile pendant le déménagement, relancez la tâche Copy. Seuls les fichiers nouveaux ou modifiés sont transférés.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparer les dossiers Seafile et Koofr après la migration dans RcloneView" class="img-large img-center" />

## Pour commencer

1. **Téléchargez RcloneView** depuis [rcloneview.com](https://rcloneview.com/src/download.html).
2. Ajoutez votre serveur Seafile et votre compte Koofr comme distants.
3. Créez une tâche Copy par bibliothèque Seafile et vérifiez chacune avec Dry Run.
4. Exécutez les tâches, puis confirmez les résultats avec Folder Compare avant d'arrêter Seafile.

La copie, la comparaison et la synchronisation sont toutes incluses dans la licence FREE, vous pouvez donc exécuter et vérifier l'ensemble de la migration avant de mettre le serveur hors ligne.

---

**Guides associés :**

- [Gérer le stockage Seafile — Synchroniser et sauvegarder vos fichiers avec RcloneView](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Gérer le stockage Koofr — Synchroniser et sauvegarder vos fichiers avec RcloneView](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [Migrer de Box vers Koofr — Transférer vos fichiers avec RcloneView](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
