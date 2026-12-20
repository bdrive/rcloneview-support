---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "Livrer les photos de mariage finales dans le dossier Google Drive ou Dropbox du client (uniquement les JPEG) — les RAW restent chez vous"
authors:
  - robin
description: "Livrez les photos de mariage finales dans le dossier Google Drive ou Dropbox du client avec RcloneView : une tâche Copy avec des filtres RAW n'envoie que les JPEG, vérifiée d'abord par Dry Run."
keywords:
  - livrer les photos de mariage finales dans le dossier Google Drive ou Dropbox du client
  - envoyer des photos de mariage sur le Google Drive du client
  - livrer des photos dans le dossier Dropbox du client
  - copier uniquement les fichiers JPEG exclure RAW
  - livraison de photos de mariage depuis un Synology NAS
  - exclure les fichiers CR3 NEF ARW filtre de synchronisation
  - Google Drive partagés avec moi envoyer des photos
  - Dry Run avant de livrer les photos
  - flux de livraison client pour photographes
  - filtres de tâche Copy RcloneView
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Livrer les photos de mariage finales dans le dossier Google Drive ou Dropbox du client (uniquement les JPEG) — les RAW restent chez vous

:::tip[Réponse rapide]

- Lancez une tâche **Copy** depuis votre dossier de mariage retouché vers le dossier Google Drive ou Dropbox partagé du client, avec des filtres personnalisés qui excluent vos extensions RAW (`.CR3`, `.NEF`, `.ARW`…) et les fichiers annexes `.xmp`. Seuls les JPEG partent.
- Quatre étapes, sans terminal. À préparer : le dossier partagé du client (il le partage avec vous dans Google Drive ou Dropbox), votre dossier de retouche sur le NAS ou en local, et RcloneView 1.7 ou ultérieur.
- La tâche Copy, les filtres de l'étape 3 et Dry Run sont gratuits. Enregistrer le jeu de filtres comme tâche réutilisable est aussi gratuit ; l'exécuter selon une planification utilise Job Scheduling (PLUS).

:::

Le mariage a eu lieu il y a trois semaines, la retouche est terminée, et le couple vous a envoyé un lien vers un dossier Google Drive ou Dropbox nommé par exemple `Our Wedding Photos`. Votre dossier Synology NAS pour ce mariage contient 600 JPEG exportés à côté de 2 400 fichiers RAW et de leurs fichiers annexes. Vous voulez ces 600 dans le dossier du client et rien d'autre, sans les glisser par lots dans un envoi via le navigateur.

<!-- truncate -->

## Avant de commencer

- **Le dossier du client.** Le partage se règle dans Google Drive ou Dropbox, pas dans RcloneView : le client partage le dossier avec le compte que vous utiliserez et vous donne un accès en modification ([partage Google Drive](https://support.google.com/drive/answer/2494822), [partage Dropbox](https://help.dropbox.com/share/share-with-others)). L'expiration du lien et les autres personnes qui voient le dossier se règlent aussi là.
- **Votre dossier de retouche.** Sur un Synology NAS (connecté en WebDAV, SMB ou SFTP) ou sur votre disque local, par ex. `Weddings/2026-11-29-Kim-Lee`.
- **Vos extensions RAW.** Ouvrez le dossier dans l'Explorer de RcloneView et notez exactement comment les extensions sont écrites. Canon `.CR3`, Nikon `.NEF`, Sony `.ARW`, Fujifilm `.RAF`, les exports DNG et les fichiers annexes `.xmp` de Lightroom forment l'ensemble habituel. La casse compte (voir l'étape 3).
- **RcloneView 1.7 ou ultérieur** sur Windows, macOS ou Linux. Lancer une tâche directement depuis l'aperçu Dry Run est arrivé avec la 1.7.
- **Durée.** Environ dix minutes de configuration ; l'envoi prend ensuite le temps que votre connexion met pour les seuls JPEG.

## Étape 1 — Connecter le NAS et le dossier du client

1. Cliquez sur **+ New Remote**. Ajoutez le NAS comme distant **WebDAV**, SMB ou SFTP ; le [tutoriel Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) détaille chaque champ. Passez cette étape si vos retouches sont sur un disque local.
2. **Client Google Drive :** cliquez de nouveau sur **+ New Remote**, choisissez **Google Drive** dans l'onglet **Provider**, nommez-le `client-shared`, puis dans l'onglet **Options** cliquez sur **Show advanced options** et réglez `shared_with_me` sur **true**. Un dossier qu'on partage avec vous se trouve dans « Partagés avec moi », pas dans votre Drive, et c'est cette option qui le rend visible ([guide Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [documentation rclone Google Drive](https://rclone.org/drive/)).
3. **Client Dropbox :** acceptez d'abord l'invitation du client dans Dropbox. Un dossier partagé que vous avez rejoint apparaît dans votre propre Dropbox, donc votre distant **Dropbox** habituel l'affiche.
4. Cliquez sur **Save** et connectez-vous sur la page du navigateur qui s'ouvre.

Vous devriez maintenant voir le dossier du client en haut de `client-shared`, ou parmi vos dossiers Dropbox.

## Étape 2 — Afficher les deux dossiers côte à côte

1. Dans le volet de gauche, ouvrez le distant du NAS et le dossier du mariage.
2. Dans le volet de droite, ouvrez `client-shared` (ou Dropbox) et le dossier du client.
3. Utilisez la colonne **Type** pour voir quels fichiers sont des JPEG et lesquels sont des RAW, et notez le nombre de JPEG d'un dossier d'exports (le pied de page affiche le nombre de fichiers et la taille totale). Vous le vérifierez à la fin.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView sous Windows avec deux volets Explorer : à gauche un dossier Google Drive Photos/2025 Summer avec 12 photos, à droite un dossier Home NAS Family Photos/2025 Summer avec 6 photos" class="img-large img-center" />

Vous devriez maintenant voir le dossier mixte du mariage d'un côté et le dossier vide (ou partiellement rempli) du client de l'autre.

## Étape 3 — Créer une tâche Copy qui laisse de côté les RAW

1. Avec le dossier du mariage sélectionné à gauche et celui du client à droite, cliquez sur **Copy** dans l'onglet **Home**.
2. **Configure Storage :** vérifiez la source et la destination, et nommez la tâche uniquement avec des lettres, des chiffres, `-` et `_`, par exemple `Kim-Lee-delivery`. Un **Copy** ajoute des fichiers au dossier du client et ne supprime jamais ce qui s'y trouve déjà, ce qu'il faut dans un dossier que le client utilise aussi.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Étape Configure Storage de la boîte de dialogue des tâches RcloneView sous Windows, montrée pour une tâche Sync, avec une source Google Drive, un distant alias nommé MEGA en destination et l'avertissement de direction" class="img-large img-center" />

La capture montre cette étape pour une tâche Sync ; **Copy** ouvre la même boîte de dialogue en quatre étapes.

3. **Advanced Settings :** laissez les valeurs par défaut.
4. **Filtering Settings :** dans les filtres personnalisés, ajoutez une règle par extension RAW :

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

Chaque règle exclut les fichiers ayant cette extension, de la même manière que l'exemple `.iso` du guide exclut tous les fichiers `.iso` ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Les motifs de filtre rclone sont sensibles à la casse par défaut, donc `.CR3` n'attrape pas `.cr3` ; ajoutez les deux graphies si votre dossier les mélange ([filtrage rclone](https://rclone.org/filtering/)). Enregistrez le jeu de règles comme préréglage de filtre pour que le prochain mariage ne demande qu'un clic.

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="Étape Filtering Settings d'une tâche dans RcloneView avec les champs de taille de fichier, d'âge de fichier et de profondeur de dossier, les filtres prédéfinis et les règles de filtre personnalisées" class="img-large img-center" />

Vous devriez maintenant voir vos règles RAW dans les filtres personnalisés. Pour une livraison ponctuelle, sautez la dernière étape de la boîte de dialogue.

## Étape 4 — Dry run, puis exécuter depuis l'aperçu

1. Cliquez sur **Dry run**. Rien n'est envoyé ; RcloneView liste ce que la tâche copierait.
2. Lisez la ligne de résumé : le nombre de fichiers doit correspondre au nombre de JPEG de l'étape 2, et la taille à celle des JPEG, pas de toute la séance. Cliquez sur **See details** et faites défiler : aucun `.CR3` ni `.xmp` ne doit apparaître.
3. Si les chiffres sont bons, cliquez sur **Run** dans l'aperçu. La tâche exécutée est exactement celle que vous venez de prévisualiser.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résultat du Dry run dans RcloneView indiquant On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files, avec les boutons Run et Cancel" class="img-large img-center" />

Vous devriez maintenant voir la copie en cours dans l'onglet **Transfer**, avec un nombre de fichiers proche du nombre de JPEG.

Si le dry run affiche des fichiers RAW, une règle manque ou la casse est fausse. Cliquez sur **Cancel**, corrigez l'étape 3 et relancez le dry run.

## Vérifier que cela a fonctionné

1. Attendez la fin de la tâche dans l'onglet **Transfer**.
2. Rechargez le dossier du client dans le volet de droite (F5, ou Cmd+R sur Mac) et comparez le nombre d'éléments et la taille totale avec votre nombre de JPEG. Clic droit puis **Get Size** donne le total.
3. Ouvrez l'historique de la tâche dans **Job Manager** (l'icône **History** à côté de la tâche). La liste **Changed Items** de l'exécution affiche chaque fichier comme Transferred, et une ligne Failed si quelque chose n'est pas passé ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).

<RvCta title="Envoyez les JPEG, gardez les RAW" subtitle="Copiez uniquement les fichiers à livrer depuis votre NAS vers le dossier Google Drive ou Dropbox partagé d'un client, avec un Dry Run d'abord." bullets={["Règles d'exclusion par extension", "Dry Run puis Run depuis l'aperçu", "Gratuit sur Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

Prévenez ensuite le couple que ses photos sont arrivées. Il ouvre le dossier dans Google Drive ou Dropbox comme d'habitude et n'a pas besoin de RcloneView. Gardez votre propre copie d'archive des RAW et des JPEG sur le NAS ; le dossier du client lui appartient, il peut le réorganiser ou le supprimer.

## Aller plus loin

Si vous livrez en plusieurs fois (un aperçu d'abord, l'ensemble complet ensuite), cliquez sur **Save to Jobs** au lieu d'une exécution ponctuelle, puis relancez `Kim-Lee-delivery` depuis **Job Manager** à chaque nouvel export. Un Copy n'envoie que ce que le dossier du client n'a pas encore. Pour une longue retouche où vous exportez quelques dizaines d'images chaque soir, **Job Scheduling** (PLUS — inclus dans l'essai gratuit de 14 jours) peut lancer la tâche chaque nuit, et **Email Notifications** peut vous envoyer un e-mail à la fin : gratuit avec votre propre serveur SMTP, ou via le RcloneView Email Relay (PLUS) sans configuration de messagerie. Pour réutiliser la tâche de livraison sur un nouveau PC, **Job Import & Export** (PLUS, essai de 7 jours) la transfère sous forme de fichier.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Le dossier du client n'apparaît pas dans `client-shared` | `shared_with_me` n'est pas activé, ou vous vous êtes connecté avec un autre compte Google que celui avec lequel le client a partagé | Modifiez le distant, réglez `shared_with_me` sur **true**, reconnectez-vous avec le bon compte |
| Le dry run liste des fichiers `.CR3` ou `.xmp` | Une règle manque ou a la mauvaise casse | Ajoutez la graphie exacte affichée dans l'Explorer, puis relancez le dry run ([filtres qui n'excluent pas les fichiers](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)) |
| Des fichiers échouent dans l'onglet Transfer avec des erreurs d'autorisation | Le client vous a donné un accès en lecture seule | Demandez au client de passer votre accès en modification dans Google Drive ou Dropbox |
| Dropbox n'affiche pas le dossier du client | L'invitation n'a pas été acceptée | Acceptez-la dans Dropbox, puis rechargez le distant |
| "Google Drive daily upload limit reached" | Google arrête les envois par compte à environ 750 Go par jour | Relancez la tâche plus tard ; les fichiers déjà copiés sont ignorés ([détails](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |

## FAQ

**La tâche va-t-elle supprimer quelque chose dans le dossier du client ?** Non. Une tâche Copy ne fait qu'ajouter et mettre à jour des fichiers. Un Sync unidirectionnel supprimerait les fichiers ajoutés par le client, c'est pourquoi cet article utilise Copy.

**Dois-je d'abord télécharger les retouches sur mon ordinateur ?** Non. La tâche lit depuis le NAS et écrit dans le dossier cloud en un seul passage.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants, Explorer à deux volets et tâche Copy lancée à la main : gratuit
- Filtres de l'étape 3 et préréglages de filtre : gratuit
- Dry Run et Run depuis l'aperçu, Job History avec Changed Items : gratuit
- Job Scheduling et Job Import & Export : PLUS
- Email Notifications : gratuit avec votre propre SMTP ; RcloneView Email Relay est PLUS

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours (Job Import & Export a aussi son propre essai de 7 jours). Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Enregistrez dès maintenant le préréglage de filtre et la tâche de livraison, pour que le prochain mariage ne demande qu'une nouvelle source et une nouvelle destination. Le guide [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explique comment enregistrer et modifier des tâches. Vos clients vous envoient des photos prises au téléphone le jour J ? RcloneView Mobile permet de parcourir et transférer gratuitement sur 68 clouds, et ajoute le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace avec PLUS : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — voir [RcloneView Mobile pour votre téléphone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [Partager des fichiers depuis Google Drive](https://support.google.com/drive/answer/2494822) · [Dropbox : partager des fichiers et dossiers](https://help.dropbox.com/share/share-with-others) · [Filtrage rclone (sensibilité à la casse)](https://rclone.org/filtering/) · [Backend Google Drive de rclone (`shared_with_me`)](https://rclone.org/drive/)

---

**Guides associés :**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Intégration facile d'un Synology NAS avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Déplacer les mariages de la saison passée du NAS vers un stockage à froid](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Corriger les filtres de synchronisation qui n'excluent pas les fichiers](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
