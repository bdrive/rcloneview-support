---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "Vous résiliez Dropbox ? Copiez tout d'abord et vérifiez que rien ne manque"
authors:
  - robin
description: "Vous résiliez Dropbox ? Copiez chaque dossier vers Google Drive ou OneDrive avec RcloneView, puis utilisez le Folder Compare gratuit pour prouver que rien ne manque avant de fermer le compte."
keywords:
  - "résilier Dropbox copier tout d'abord et vérifier que rien ne manque"
  - "copier tous les fichiers Dropbox avant de résilier"
  - "déplacer Dropbox vers Google Drive avant de résilier"
  - "Dropbox vers OneDrive pour petite entreprise"
  - "vérifier une migration Dropbox sans fichier manquant"
  - "comparer des dossiers Dropbox et Google Drive"
  - "rclone copy Dropbox GUI"
  - "quitter Dropbox sans perdre de fichiers"
  - "liste de contrôle export Dropbox"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Vous résiliez Dropbox ? Copiez tout d'abord et vérifiez que rien ne manque

:::tip[Réponse rapide]

- Copiez tout votre Dropbox vers Google Drive ou OneDrive avec un seul job Copy, puis lancez Folder Compare sur les deux dossiers. Quand le résumé affiche **Left Only 0** et **Different 0**, tout est arrivé.
- 6 étapes, sans terminal : connecter les deux clouds, créer le job Copy, le prévisualiser, le lancer, comparer, combler les manques.
- Les distants, le job Copy, Dry Run, Folder Compare et Job History sont gratuits. Exclure des dossiers de la vérification nécessite Compare & Filter (PLUS) ; relancer chaque nuit jusqu'à la bascule nécessite Job Scheduling (PLUS).

:::

Vous dirigez un petit bureau, le renouvellement Dropbox approche et l'équipe travaille déjà dans Google Workspace ou Microsoft 365. Personne ne s'occupe de l'informatique, et la vraie crainte n'est pas la copie elle-même : c'est de découvrir trois mois plus tard qu'un dossier client n'a jamais été transféré.

<!-- truncate -->

## Avant de commencer

- **RcloneView 1.7 ou ultérieur** sur un ordinateur Windows, macOS ou Linux. Les fichiers passent par Dropbox → cet ordinateur → le nouveau cloud ; gardez-le donc allumé et connecté pendant la copie.
- **Les identifiants Dropbox** du compte propriétaire des fichiers, et ceux de la destination (Google Drive ou OneDrive).
- **Un dossier cible** dans le nouveau cloud, par exemple `Dropbox-Archive` à la racine de Google Drive. Garder la copie dans son propre dossier rend la vérification de l'étape 5 plus nette.
- **Du temps.** Commencez au moins une semaine avant la date de renouvellement : un gros compte peut prendre des heures ou des jours, et il vous faut de la marge pour relancer et vérifier.

## Étape 1 — Connecter Dropbox et le nouveau cloud

1. Dans l'onglet **Remote**, cliquez sur **+ New Remote**.
2. Dans l'onglet **Provider**, sélectionnez **Dropbox**. Saisissez un nom de distant comme `OfficeDropbox`. Aucun réglage n'est nécessaire pour un compte personnel ou standard.
3. Allez à l'étape **Save** et cliquez sur **Save**. Une fenêtre de navigateur s'ouvre : connectez-vous à Dropbox et autorisez l'accès.
4. Répétez pour la destination : **Google Drive** (nommé `OfficeGDrive`) ou **Microsoft OneDrive**.

Vous devriez maintenant voir les deux distants dans **Remote Manager**, et chacun s'ouvre dans un volet Explorer. Si vous utilisez Dropbox for Business, réglez `dropbox_business` sur `true` dans **Advanced Options** de l'onglet **Options**, comme le montre le [guide Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Étape 2 — Créer un job Copy de Dropbox vers le dossier d'archive

Utilisez **Copy**, pas **Sync**. Copy ne fait qu'ajouter et mettre à jour des fichiers dans la destination. C'est important pendant la transition : si quelqu'un fait du ménage dans Dropbox la veille de la bascule, un Sync reproduirait ces suppressions dans votre archive.

1. Ouvrez `OfficeDropbox` dans le volet gauche et `OfficeGDrive:Dropbox-Archive` dans le volet droit.
2. Dans l'onglet **Home**, cliquez sur **Copy**. La boîte de dialogue du job s'ouvre sur **Configure Storage** avec les deux dossiers renseignés.
3. Vérifiez la source (la racine Dropbox, ou le dossier d'équipe que vous quittez) et la destination.
4. Saisissez un **Job Name** avec uniquement des lettres, des chiffres, `-` ou `_`, par exemple `dropbox-exit`.
5. Cliquez sur **Next**. Dans **Advanced Settings**, gardez les valeurs par défaut pour le premier lancement. Cliquez sur **Next** pour passer **Filtering Settings**, puis sur **Save to Jobs**.

Vous devriez maintenant voir `dropbox-exit` dans **Job Manager**. Le guide [Créer des jobs de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explique chaque champ de ces pages.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Boîte de dialogue de job RcloneView sous Windows à l'étape Configure Storage, avec Google Drive comme source, un distant alias comme destination et le réglage de direction avec son avertissement" class="img-large img-center" />

*Distants de démonstration. Votre job Copy utilise la même page Configure Storage, avec Dropbox à gauche et votre dossier d'archive à droite.*

## Étape 3 — Prévisualiser avec Dry run, puis lancer

1. Dans **Job Manager**, sélectionnez `dropbox-exit` et cliquez sur **Dry run**.
2. Lisez l'aperçu : la liste des fichiers qui seraient copiés. Un job Copy ne liste rien à supprimer. Cliquez sur **See details** pour voir la liste complète des fichiers.
3. Si tout est correct, cliquez sur **Run** dans l'aperçu. Il exécute exactement le job que vous avez prévisualisé.

Vous devriez maintenant voir le job dans l'onglet **Transfer**, avec la progression, le nombre de fichiers et la taille. Si vous copiez vers Google Drive et que le job s'arrête avec **Google Drive daily upload limit reached**, c'est la limite quotidienne d'envoi de Google (environ 750 Go). Relancez le job le lendemain : les fichiers déjà copiés sont ignorés.

## Étape 4 — Lire le résultat dans Job History

1. Dans **Job Manager**, cliquez sur l'icône **History** à côté du job.
2. Vérifiez la dernière exécution : **Status** doit être **Completed**, avec **Files** et **Total Size** renseignés.
3. Ouvrez les détails de l'exécution. **Changed Items** liste chaque fichier avec son action. Cherchez les lignes marquées **Failed**.

Un statut **Completed** signifie que le job est terminé, pas que chaque dossier important se trouve dans l'archive. L'étape suivante le vérifie.

## Étape 5 — Comparer Dropbox avec l'archive

Folder Compare est gratuit et vérifie le résultat de l'extérieur au lieu de se fier au rapport du job.

1. Ouvrez `OfficeDropbox` à gauche et `OfficeGDrive:Dropbox-Archive` à droite, au même niveau que celui que vous avez copié.
2. Dans l'onglet **Home**, cliquez sur **Compare**.
3. Attendez le résumé **Comparison Completed**. Il compte les fichiers **Left Only**, **Right Only**, **Different** et **Identical**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Résumé Comparison Completed de RcloneView : Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Lisez-le ainsi :

- **Left Only** = fichiers encore uniquement dans Dropbox. C'est ce nombre qui doit atteindre 0.
- **Different** = le fichier existe des deux côtés, mais la taille diffère.
- **Right Only** = fichiers uniquement dans l'archive. C'est normal si vous y avez ajouté des fichiers vous-même.

La comparaison vérifie les noms et les tailles. D'après le [tableau récapitulatif](https://rclone.org/overview/) de rclone (en décembre 2026), Dropbox et Google Drive (ou OneDrive) stockent des types de hachage différents ; une comparaison par hachage entre eux n'a donc rien à faire correspondre.

Dans l'exemple ci-dessus, 10 fichiers manquent encore à droite.

## Étape 6 — Combler les manques et comparer à nouveau

1. Dans la vue Compare, cliquez sur **Show left-only files** et **Show different files** pour masquer tout ce qui correspond déjà.
2. Sélectionnez les fichiers (Ctrl+clic ou Maj+clic), puis cliquez sur **Copy →** pour les copier vers l'archive. Les fichiers copiés sont marqués comme identiques.
3. Relancez **Compare**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Vue Compare de RcloneView avec trois fichiers Music et les fichiers summer_010 à summer_012 marqués Left Only par des flèches vertes, le reste identique" class="img-large img-center" />

Vous devriez maintenant voir **Left Only 0** et **Different 0**. S'il manque beaucoup de fichiers, relancer le job `dropbox-exit` est plus rapide que de les sélectionner à la main. Consultez [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) pour chaque bouton de cette vue.

<RvCta title="Quittez Dropbox avec une preuve, pas un espoir" subtitle="RcloneView copie votre Dropbox vers Google Drive ou OneDrive en un seul job, puis compare les deux côtés, pour que vous voyiez un zéro avant de résilier." bullets={["Job Copy avec aperçu Dry Run, gratuit", "Folder Compare compte les fichiers manquants, gratuit", "Exclure des dossiers de la vérification (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Vérifier que cela a fonctionné

Avant de résilier, vous voulez voir trois choses à l'écran :

1. **Job History** : la dernière exécution de `dropbox-exit` est **Completed**, sans ligne **Failed** dans **Changed Items**.
2. **Résumé de Compare** : **Left Only 0** et **Different 0** pour les dossiers que vous avez déplacés.
3. **Contrôle ponctuel** : ouvrez quelques fichiers de l'archive depuis un volet Explorer, surtout des récents et des volumineux.

Lancez le job et la comparaison une dernière fois le jour de la bascule, après que l'équipe a cessé d'enregistrer dans Dropbox. Les exécutions suivantes ne copient que les fichiers nouveaux et modifiés, donc ce dernier passage est court.

## Aller plus loin

Certains dossiers sont laissés de côté exprès : un ancien dossier personnel, une zone de brouillon. Ils apparaîtront comme **Left Only** à chaque comparaison. Compare & Filter (PLUS — inclus dans l'essai gratuit de 14 jours) permet de les exclure pour que le résumé ne compte que ce que vous vouliez déplacer :

1. Dans l'écran Compare, cliquez sur l'icône **Filter**.
2. Saisissez la règle de dossier, par exemple `Old-Scratch/`, et cliquez sur **Add**. Elle apparaît dans la catégorie **Others**.
3. Cochez-la, cliquez sur **OK** et relancez la comparaison.

Si la transition dure quelques semaines, Job Scheduling (PLUS) peut relancer `dropbox-exit` chaque nuit pour garder l'archive à jour jusqu'à la bascule : modifiez le job, allez à l'étape **Scheduling**, choisissez **Simple** et **Every day**, puis cliquez sur **Simulate** pour vérifier les horaires. RcloneView doit être en cours d'exécution pour qu'un job planifié démarre.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Avis `too_many_requests` dans le journal et job lent | Dropbox refuse trop de requêtes ou d'écritures à la fois, et rclone attend 15 ou parfois 300 secondes avant de continuer ([documentation rclone Dropbox](https://rclone.org/dropbox/)) | Réduisez **Number of file transfers** dans **Advanced Settings** et relancez. Voir [Corriger les erreurs de limite de débit Dropbox](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Les documents Dropbox Paper apparaissent en **Different** ou arrivent en `.html` / `.md` | rclone exporte les documents Paper dans un autre format (`--dropbox-export-formats`, par défaut `html,md`) | C'est attendu. Ouvrez les fichiers exportés pour confirmer que le contenu est là |
| Des fichiers partagés avec vous manquent | Les fichiers partagés avec vous un par un ne sont pas dans vos propres dossiers ; rclone ne les atteint qu'en mode `shared_files`, en lecture seule | Demandez les fichiers au propriétaire, ou ajoutez le dossier partagé à votre Dropbox avant de copier |
| **Google Drive daily upload limit reached** | La limite quotidienne d'envoi de Google sur la destination | Relancez le job le lendemain ; les fichiers copiés sont ignorés |
| Le job est **Errored** | Certains fichiers ont échoué (réseau, renommés pendant la copie) | Ouvrez **Changed Items**, relancez le job puis comparez à nouveau |

## FAQ

**Dois-je installer l'application de bureau Dropbox ?** Non. RcloneView se connecte à Dropbox via le navigateur et lit les fichiers directement dans le cloud ; rien ne doit d'abord être synchronisé sur votre disque.

**Puis-je aussi garder une copie sur un disque externe ?** Oui. **Add Destination** sur la page **Configure Storage** donne au job Copy une seconde destination (gratuit). Comparez chacune séparément avec Dropbox.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants Dropbox, Google Drive et OneDrive : gratuits.
- Job Copy, Dry Run et Job History : gratuits.
- Folder Compare et la copie des fichiers manquants depuis cette vue : gratuits.
- Compare & Filter (exclure des dossiers de la vérification) : PLUS.
- Job Scheduling (relances nocturnes jusqu'à la bascule) : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois que la comparaison affiche zéro, orientez l'équipe vers le nouveau dossier et gardez l'archive en lecture seule pendant un temps. Si vous voulez aussi une seconde copie indépendante, [Vérifier l'intégrité des fichiers cloud](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview) montre comment la comparer de la même façon.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [rclone : backend Dropbox](https://rclone.org/dropbox/) · [rclone : vue d'ensemble des systèmes de stockage cloud](https://rclone.org/overview/)

---

**Guides associés :**

- [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Créer des jobs de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Corriger les erreurs de limite de débit et d'API Dropbox](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [Vérifier l'intégrité des fichiers cloud](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Migrer Dropbox Business vers Google Workspace](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
