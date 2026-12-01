---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "Migrer de Jottacloud vers Proton Drive — Transférer des fichiers avec RcloneView"
authors:
  - jay
description: "Migrez de Jottacloud vers Proton Drive avec RcloneView : connectez les deux distants, prévisualisez avec Dry Run, copiez de cloud à cloud et vérifiez chaque dossier avec Folder Compare."
keywords:
  - migrer Jottacloud vers Proton Drive
  - transfert Jottacloud vers Proton Drive
  - migration Jottacloud Proton Drive
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - migration de cloud à cloud
  - déplacer des fichiers depuis Jottacloud
  - migration de stockage cloud respectueux de la vie privée
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Migrer de Jottacloud vers Proton Drive — Transférer des fichiers avec RcloneView

> Déplacez une archive Jottacloud vers Proton Drive de cloud à cloud, avec un aperçu avant toute copie et une vérification dossier par dossier ensuite.

De nombreux utilisateurs de Jottacloud qui décident de tout regrouper sur Proton Drive finissent par tout télécharger sur un ordinateur portable puis tout renvoyer — un processus lent qui s'interrompt au premier aléa réseau. RcloneView connecte Jottacloud et Proton Drive côte à côte et exécute le transfert directement entre les deux, pour planifier, prévisualiser et vérifier le déménagement depuis une seule fenêtre. RcloneView monte ET synchronise plus de 90 fournisseurs depuis une seule fenêtre, sous Windows, macOS et Linux.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Connecter Jottacloud et Proton Drive en tant que distants

Ouvrez l'onglet **Remote** et cliquez sur **New Remote** pour ajouter d'abord Jottacloud, en suivant les instructions pour votre compte. Ajoutez ensuite Proton Drive : il utilise votre adresse e-mail et votre mot de passe Proton, avec un code 2FA facultatif si l'authentification à deux facteurs est activée sur votre compte. La prise en charge de Proton Drive nécessite rclone v1.69 ou ultérieur — le rclone embarqué fourni avec RcloneView répond à cette exigence, et vous pouvez vérifier la version dans la barre inférieure.

> **Mise en garde concernant Proton Drive :** le backend rclone pour Proton Drive est expérimental. Il peut cesser de fonctionner ou changer lorsque Proton met à jour son service : conservez donc une copie séparée de vos fichiers importants et vérifiez les résultats (par exemple avec Compare) avant de vous fier à un transfert.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

Une fois les deux distants enregistrés, ouvrez-les dans deux panneaux Explorer. Utilisez **Get Size** sur vos dossiers Jottacloud de premier niveau pour connaître le volume de données à déplacer, et créez dans Proton Drive un dossier de destination tel que `Jottacloud-Import` afin de séparer le contenu migré de ce qui s'y trouve déjà.

## Prévisualiser le déménagement avec Dry Run

Cliquez sur **Sync** dans l'onglet Home. À l'étape Step 1, choisissez un dossier Jottacloud comme source et le dossier Proton Drive comme destination, et donnez à la tâche un nom clair comme `jotta-to-proton-photos`. Conservez le sens unidirectionnel (« Modifying destination only ») pour que Jottacloud reste intact comme copie de secours.

Avant l'exécution réelle, utilisez **Dry Run**. Il liste les fichiers qui seraient copiés et ceux qui seraient supprimés sur la destination, sans rien modifier. Pour une archive familiale de 300 Go de photos et de documents numérisés, c'est là que vous repérez un dossier inattendu ou un filtre qui exclut trop de choses.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## Ajuster et lancer le transfert

À l'étape Step 2 (Advanced Settings), envisagez de réduire le nombre de transferts de fichiers et d'equality checkers si vous constatez des erreurs ou des ralentissements ; RcloneView suggère 4 equality checkers ou moins pour les backends lents. Laissez **Retry the entire operation if it fails this many times** à sa valeur par défaut de 3 afin qu'une erreur temporaire n'interrompe pas la tâche. L'étape Step 3 vous permet d'ignorer le superflu comme les fichiers `.tmp` ou de limiter les fichiers par taille.

Lancez la tâche et suivez la progression dans l'onglet **Transferring**. Les grandes bibliothèques sont plus faciles à gérer lorsqu'elles sont réparties en plusieurs tâches — une par dossier de premier niveau — afin que chacune se termine et puisse être vérifiée séparément.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Vérifier avec Folder Compare et Job History

Après chaque tâche, ouvrez **Compare** avec le dossier Jottacloud à gauche et le dossier Proton Drive à droite. Filtrez les fichiers présents uniquement à gauche et les fichiers différents pour trouver ce qui n'est pas arrivé, puis utilisez **Copy right** pour combler les manques. **Job History** enregistre l'état, la taille et le nombre de fichiers de chaque exécution, ce qui vous donne un historique de la migration.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## Pour commencer

1. **Téléchargez RcloneView** depuis [rcloneview.com](https://rcloneview.com/src/download.html).
2. Ajoutez Jottacloud et Proton Drive comme distants via **New Remote**.
3. Créez une tâche Sync unidirectionnelle par dossier de premier niveau et prévisualisez-la avec **Dry Run**.
4. Lancez les tâches, puis confirmez les résultats avec **Folder Compare** et **Job History**.

Procédez dossier par dossier et gardez Jottacloud intact jusqu'à ce que chaque comparaison soit sans écart.

---

**Guides associés :**

- [Gérer les fichiers Proton Drive et la synchronisation cloud avec RcloneView](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [Migrer de pCloud vers Proton Drive — Transférer des fichiers avec RcloneView](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Corriger les erreurs de synchronisation Jottacloud — Diagnostiquer et résoudre avec RcloneView](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
