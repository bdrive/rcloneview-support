---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "Sauvegarder des données de recherche hors site sur S3 ou Backblaze B2 et vérifier chaque fichier par somme de contrôle — sans ligne de commande"
authors:
  - alex
description: "Sauvegardez vos données de recherche hors site sur Amazon S3 ou Backblaze B2 avec RcloneView, puis vérifiez chaque fichier par somme de contrôle avec Enable checksum et un Folder Compare par hachage."
keywords:
  - sauvegarder des données de recherche hors site sur S3 ou Backblaze B2 et vérifier chaque fichier par somme de contrôle
  - sauvegarde hors site des données de recherche
  - vérifier une sauvegarde par somme de contrôle
  - sauvegarde des données de laboratoire sur Amazon S3
  - sauvegarde des données de recherche sur Backblaze B2
  - vérifier une sauvegarde cloud MD5 SHA1
  - règle 3-2-1 données de recherche
  - comparaison de dossiers par hachage
  - interface graphique sommes de contrôle rclone
  - RcloneView données de recherche
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarder des données de recherche hors site sur S3 ou Backblaze B2 et vérifier chaque fichier par somme de contrôle — sans ligne de commande

:::tip[Réponse rapide]

- Copiez le dossier de données vers un bucket S3 ou B2 avec une tâche Copy où **Enable checksum** est activé, puis lancez **Compare** avec **Use hashes for comparison** pour confirmer que chaque fichier correspond par hachage.
- Quatre étapes, sans terminal. À préparer : le bucket et ses clés d'accès, les données sur un disque local ou un serveur de laboratoire accessible en SFTP, et RcloneView 1.7 ou ultérieur.
- Les tâches Copy, Enable checksum, Folder Compare par hachage, Dry Run et Job History sont gratuits. Les exécutions nocturnes utilisent Job Scheduling (PLUS) ; conserver les versions écrasées utilise Keep old versions (PLUS).

:::

Les sorties des instruments de votre laboratoire, les scripts d'analyse et le jeu de données de l'article de l'an prochain se trouvent sur un poste de travail ou un serveur du laboratoire. Deux guides universitaires de gestion des données donnent le même conseil : trois copies sur deux types de stockage, dont une hors site ([Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/), [University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)). Indiana University ajoute : tester régulièrement que les données peuvent être restaurées. Cet article met en place la copie hors site et la vérification « est-ce vraiment tout là ».

<!-- truncate -->

## Avant de commencer

- **Autorisation du stockage.** L'emplacement hors site doit correspondre à la classification de sécurité de vos données et être un service approuvé par votre établissement. Consultez votre service des données de recherche ou la sécurité informatique avant d'envoyer quoi que ce soit de sensible. Cet article ne fait aucune affirmation de conformité concernant S3 ou B2.
- **Un bucket et des clés.** Amazon S3 : un Access Key ID, une Secret Access Key et la région du bucket ([guide des clés AWS](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)). Backblaze B2 : un Application Key ID et une Application Key ([guide B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
- **La source.** Un dossier sur votre poste, un disque externe, ou un serveur de laboratoire auquel vous vous connectez en **SFTP** ([guide SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- **RcloneView 1.7 ou ultérieur** sur Windows, macOS ou Linux. Les nouvelles tentatives de tâches et Run depuis le Dry Run fonctionnent à partir de la 1.7.
- **Durée.** Environ 15 minutes de configuration. Le premier envoi d'un gros jeu de données peut prendre des heures ou des jours ; la vérification par hachage relit ensuite chaque fichier.

## Pourquoi les sommes de contrôle exigent le même hachage des deux côtés

Une vérification de somme de contrôle ne fonctionne que si les deux extrémités peuvent fournir le **même type** de hachage. rclone le dit directement : pour vérifier les sommes de contrôle entre deux systèmes de stockage, « they must support a common hash type » ([rclone overview](https://rclone.org/overview/)). En décembre 2026, ce tableau indique :

| Stockage | Hachage que rclone peut lire |
|---|---|
| Disque local | Tous les types |
| Serveur SFTP | MD5, SHA-1 (si le serveur l'autorise) |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| Partage SMB | Aucun |

Disque local ou SFTP et S3 partagent MD5 ; disque local ou SFTP et B2 partagent SHA-1. Un partage SMB n'a pas de hachage, donc une comparaison par hachage depuis SMB ne prouve rien ; copiez plutôt depuis le serveur du laboratoire en SFTP, ou depuis un disque local. Pour les gros fichiers, rclone enregistre le hachage comme métadonnée supplémentaire lors de l'envoi : `X-Amz-Meta-Md5chksum` sur S3 ([rclone S3](https://rclone.org/s3/)) et `large_file_sha1` sur B2 ([rclone B2](https://rclone.org/b2/)). Les objets envoyés par quelqu'un avec un autre outil peuvent ne pas l'avoir ; sauvegardez donc avec le même outil que celui qui vérifie.

## Étape 1 — Ajouter le bucket comme distant

1. Cliquez sur **+ New Remote**.
2. Choisissez **Amazon S3** (ou **Backblaze B2**) dans l'onglet **Provider**.
3. Saisissez les clés (et la région pour S3) dans l'onglet **Options**, nommez le distant, par ex. `lab-offsite`, puis cliquez sur **Save**.
4. Si les données sont sur un serveur de laboratoire, ajoutez-le de la même manière comme distant **SFTP**.

Vous devriez maintenant voir `lab-offsite` dans un volet Explorer, avec votre bucket listé. Créez-y un dossier comme `lab-backup/2026`.

## Étape 2 — Créer une tâche Copy avec Enable checksum

1. Ouvrez le dossier de données dans le volet de gauche et `lab-backup/2026` dans celui de droite.
2. Cliquez sur **Copy** dans l'onglet **Home**. Un Copy ne supprime jamais rien dans le bucket.
3. **Configure Storage :** nommez la tâche `lab-offsite-copy` (lettres, chiffres, `-` et `_` uniquement).
4. **Advanced Settings :** cochez **Enable checksum**. rclone compare alors les fichiers par hachage et taille au lieu de la date de modification et de la taille. Laissez **Retry the entire operation if it fails this many times** à sa valeur par défaut de 3.

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="Étape Advanced Settings d'une tâche RcloneView avec les nombres de transferts, l'option Enable checksum et le nombre de nouvelles tentatives" class="img-large img-center" />

5. **Filtering Settings :** excluez les données temporaires dont vous n'avez pas besoin hors site, par ex. un dossier `tmp/`. Laissez vide pour tout sauvegarder ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)).
6. Cliquez sur **Save to Jobs**.

Vous devriez maintenant voir `lab-offsite-copy` dans **Job Manager**.

## Étape 3 — Dry run, puis exécuter

1. Dans **Job Manager**, sélectionnez la tâche et cliquez sur **Dry run**. Vérifiez que le nombre de fichiers et la taille correspondent au dossier de données.
2. Cliquez sur **Run** dans l'aperçu pour lancer la vraie copie.

Vous devriez maintenant voir la progression, la vitesse et le nombre de fichiers dans l'onglet **Transfer**. Gardez l'ordinateur éveillé jusqu'à la fin.

## Étape 4 — Vérifier chaque fichier par une comparaison de hachages

Une fois la copie terminée, vérifiez-la indépendamment de la tâche :

1. Gardez le dossier de données à gauche et `lab-backup/2026` à droite.
2. Cliquez sur **Compare** dans l'onglet **Home** avec **Use hashes for comparison** activé, afin que les fichiers soient comparés par hachage plutôt que par taille ([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
3. Lisez le résumé **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Résumé Comparison Completed de RcloneView sous Windows : Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Le résultat attendu : **Left Only 0** et **Different 0**, chaque fichier étant compté comme identique. Dans l'exemple ci-dessus, 10 fichiers n'existent qu'à gauche ; ils ne sont donc pas encore arrivés à destination.

4. Si des fichiers sont uniquement à gauche ou différents, cliquez sur **Show left-only files** et **Show different files** pour les lister, puis relancez la tâche.

## Vérifier que cela a fonctionné

1. Ouvrez **Job Manager** et cliquez sur l'icône **History** à côté de `lab-offsite-copy`.
2. La dernière exécution doit indiquer **Completed**. Ouvrez ses détails : **Changed Items** liste chaque fichier comme Transferred, et les éventuelles lignes Failed sont celles à examiner ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
3. Relancez la tâche une fois. Si rien n'a changé, l'exécution transfère 0 fichier.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Fenêtre Job history de RcloneView pour une tâche de sauvegarde avec une exécution Manual marquée completed, 0 B et 0 files, et des boutons de filtre par date" class="img-large img-center" />

4. Faites un test de restauration : copiez un sous-dossier du bucket vers un dossier local vide et ouvrez quelques fichiers.

<RvCta title="Sauvegarde de recherche hors site, vérifiée par hachage" subtitle="Copiez les données du laboratoire vers S3 ou Backblaze B2 et confirmez chaque fichier avec un Folder Compare par hachage, sans écrire de commandes rclone." bullets={["Enable checksum gratuit sur chaque tâche", "Comparaison par hachage, pas seulement par taille", "Exécutions nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

Une sauvegarde qui dépend de votre mémoire pour cliquer sur Run finira par être oubliée pendant un semestre chargé. **Job Scheduling** (PLUS — inclus dans l'essai gratuit de 14 jours) lance `lab-offsite-copy` chaque nuit depuis l'étape 4 de la boîte de dialogue de la tâche, et **Simulate** affiche les prochaines heures d'exécution. Si vous passez à un Sync unidirectionnel pour que le bucket reflète les renommages et nettoyages, activez **Keep old versions** (PLUS) : les fichiers qui seraient écrasés ou supprimés sont déplacés vers un dossier de sauvegarde horodaté, et **Versions to keep** élimine les anciens. Pour une vérification par hachage sans surveillance après chaque exécution, un flux **Batch Jobs** (PLUS, essai de 7 jours) peut enchaîner une étape Copy Folder et une étape **Check**, qui échoue lorsque des fichiers diffèrent.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Compare affiche des fichiers différents après la copie | La source a changé pendant la copie, ou les deux côtés ne partagent aucun type de hachage | Relancez la tâche, puis comparez à nouveau ; copiez depuis SFTP ou un disque local, pas depuis SMB |
| La comparaison par hachage s'exécute mais ne prouve rien | La source est un partage SMB (pas de hachage) | Ajoutez le serveur du laboratoire en SFTP, ou copiez depuis un disque local |
| Accès refusé lors du listage ou de l'écriture du bucket | La clé n'a pas l'autorisation pour ce bucket, ou la région est erronée | Corrigez les autorisations de la clé ou la région et modifiez le distant ([erreurs d'accès S3](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)) |
| Job History affiche **Errored** | Coupures réseau pendant un long envoi | La tâche relance toute l'exécution jusqu'à 3 fois ; relancez-la et seuls les fichiers manquants sont envoyés |
| Certains fichiers apparaissent en **Failed** dans Changed Items | Autorisations ou fichiers illisibles sur la source | Vérifiez que votre compte peut lire ces fichiers sur la source, puis relancez la tâche ([erreurs B2](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)) |

## FAQ

**Enable checksum ralentit-il la sauvegarde ?** Il lit et compare les hachages de chaque fichier ; attendez-vous donc à ce que la phase de vérification soit plus longue qu'une exécution limitée à la taille sur les gros jeux de données.

**Une correspondance de hachage garantit-elle l'intégrité ?** Elle confirme que la copie du bucket correspond à la source par ce hachage au moment de la vérification, lorsque les deux côtés partagent un type de hachage. Elle ne remplace ni un test de restauration ni les règles de conservation de votre établissement.

**Puis-je utiliser OneDrive à la place ?** Si votre établissement approuve OneDrive, les mêmes étapes s'appliquent. Vérifiez dans le tableau overview de rclone quel type de hachage les deux côtés partagent avant de vous fier à la comparaison.

## Ce qui est gratuit et ce qui nécessite PLUS

- Tâches Copy et Sync lancées à la main, avec Enable checksum : gratuit
- Folder Compare avec Use hashes for comparison : gratuit
- Dry Run et Job History avec Changed Items : gratuit
- Job Scheduling et Keep old versions : PLUS
- Batch Jobs (avec l'étape Check) : PLUS, avec un essai de 7 jours

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Dès que la première comparaison par hachage est propre, planifiez la tâche pour que la copie hors site reste à jour ; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) présente le planificateur pas à pas.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [rclone overview (types de hachage)](https://rclone.org/overview/) · [Backend Amazon S3 de rclone](https://rclone.org/s3/) · [Backend Backblaze B2 de rclone](https://rclone.org/b2/)

---

**Guides associés :**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 et stockage compatible S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Corriger les erreurs de somme de contrôle lors de la synchronisation dans RcloneView](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [Vérifier l'intégrité des fichiers cloud avec Check et Compare dans RcloneView](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
