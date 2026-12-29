---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Conservez vos streams après la suppression des VOD par Twitch : archivez vos enregistrements locaux sur Backblaze B2 ou Wasabi"
authors:
  - steve
description: "Twitch supprime les VOD après un certain temps. Archivez vos enregistrements locaux sur Backblaze B2 ou Wasabi avec RcloneView, vérifiez-les, puis libérez votre disque de jeux."
keywords:
  - "Conserver ses streams après la suppression des VOD par Twitch : archiver les enregistrements locaux sur Backblaze B2 ou Wasabi"
  - "archiver des VOD Twitch"
  - "combien de temps Twitch garde les VOD"
  - "sauvegarder des enregistrements de stream dans le cloud"
  - "stocker des enregistrements de stream sur Backblaze B2"
  - "enregistrements de stream Wasabi"
  - "archive vidéo Cloudflare R2"
  - "libérer le disque de jeux des enregistrements"
  - "envoyer de gros fichiers MKV vers B2"
  - "vérifier la sauvegarde cloud avant de supprimer"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Conservez vos streams après la suppression des VOD par Twitch : archivez vos enregistrements locaux sur Backblaze B2 ou Wasabi

:::tip[Réponse rapide]

- Enregistrez en local pendant que vous streamez, copiez le dossier d'enregistrements vers un bucket Backblaze B2 ou Wasabi avec une tâche de copie, vérifiez avec Folder Compare, puis supprimez les fichiers locaux.
- Cinq étapes, sans terminal. Préparez les clés de votre bucket et votre dossier d'enregistrements. RcloneView envoie des fichiers déjà présents sur votre disque ; il ne télécharge rien depuis Twitch.
- La tâche de copie, Upload concurrency, Dry Run et Folder Compare sont gratuits. L'envoi à heure fixe est Job Scheduling (PLUS).

:::

Vous êtes en direct quatre soirs par semaine, et chaque session laisse un énorme enregistrement de plus sur le même disque que vos jeux. Le disque est plein, les VOD du mois dernier disparaissent de votre chaîne, et vous aimeriez avoir les originaux le jour où vous monterez enfin cette vidéo de meilleurs moments.

<!-- truncate -->

## Combien de temps Twitch garde une VOD

Quand **Store past broadcasts** est activé, Twitch conserve chaque stream pendant une durée limitée. Le [guide de Streamlabs](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) donne ces durées (en décembre 2026) :

| Compte | VOD conservée pendant |
|---|---|
| Utilisateur standard | 7 jours |
| Affilié | 14 jours |
| Partenaire, Turbo ou Prime | 60 jours |

Ensuite, la VOD est supprimée, et le même guide précise qu'elle est définitivement perdue. Il recommande d'enregistrer en local pendant le stream. Les règles peuvent changer : consultez la [page d'aide de Twitch](https://help.twitch.tv/s/article/video-on-demand) pour votre propre compte.

## Avant de commencer

- **Votre dossier d'enregistrements**, par exemple `D:\Recordings`. Dans Streamlabs Desktop, l'emplacement se trouve sous Settings → Output → Recording. Les VOD enregistrées avec les outils de Twitch peuvent aller dans le même dossier.
- **Un bucket privé et ses clés** chez un fournisseur :

| Fournisseur | Ce qu'il vous faut | Où l'obtenir |
|---|---|---|
| Backblaze B2 | Application Key ID, Application Key | [Clés d'application Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | Clé d'accès, clé secrète, point de terminaison de la région du bucket | [Clés d'accès Wasabi](https://docs.wasabi.com/docs/creating-a-new-access-key), [points de terminaison par région](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | Clé d'accès, clé secrète, point de terminaison du compte | [Guide des identifiants R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 ou version ultérieure** sur le PC de streaming : Windows, macOS ou Linux avec un bureau.
- **Du temps pour le premier envoi.** Un retard accumulé peut prendre de nombreuses heures ; prévoyez-le pour vos jours de repos.

## Étape 1 — Connecter votre bucket

1. Dans l'onglet **Remote**, cliquez sur **New Remote** et cherchez votre fournisseur.
2. Saisissez un **Remote name**, par exemple `StreamArchive`.
3. Renseignez les clés :
   - **Backblaze B2 :** le Key ID va dans **account**, l'Application Key dans **key**. N'utilisez pas l'identifiant de votre compte : la documentation de rclone indique que B2 répond alors par une erreur 401 ([rclone B2](https://rclone.org/b2/)).
   - **Wasabi ou Cloudflare R2 :** la clé d'accès, la clé secrète et le point de terminaison.
4. Cliquez sur **Add Remote**.

Vous devriez maintenant voir votre bucket sous forme de dossier en ouvrant le distant dans un volet Explorer. Les guides [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) et [compatibles S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) montrent les formulaires.

## Étape 2 — Nommer et trier les enregistrements avant l'envoi

Faites-le avant le premier envoi. Une tâche de copie reconnaît les fichiers à leur chemin et à leur nom : si vous renommez un enregistrement plus tard, le fichier entier repart sous le nouveau nom et l'ancien reste dans le bucket.

1. Créez un dossier par mois et déplacez-y les enregistrements.
2. Donnez à chaque fichier un nom que vous pourrez encore rechercher dans un an :

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

Vous devriez maintenant avoir une arborescence agréable à parcourir dans le bucket, car la copie la conserve telle quelle.

## Étape 3 — Créer la tâche de copie

Choisissez **Copy**, pas **Sync**. Vous allez supprimer des enregistrements locaux, et un Sync les supprimerait alors aussi du bucket pour l'aligner.

1. Ouvrez `D:\Recordings` dans un volet et le bucket, par exemple `StreamArchive:my-streams/recordings`, dans l'autre.
2. Dans l'onglet **Home**, cliquez sur **Copy**. Dans **Configure Storage**, vérifiez que **Source** est le dossier local et **Destination** le bucket.
3. Cliquez sur **Next** pour ouvrir **Advanced Settings** et repérez **Upload concurrency (backend)**. Ce réglage fixe, pour cette tâche uniquement, le nombre de morceaux d'un fichier envoyés en même temps. Aidez-vous du tableau ci-dessous.
4. Cliquez sur **Save to Jobs** et nommez la tâche, par exemple `stream-archive`.

Vous devriez maintenant voir `stream-archive` dans **Job Manager**. [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explique les autres champs.

Ces morceaux attendent en mémoire, ce qui compte sur un PC qui fait aussi tourner un jeu. La quantité est **Number of file transfers** × parallélisme d'envoi × taille de morceau. Avec les valeurs par défaut de rclone (en décembre 2026) :

| Backend | Valeurs par défaut | Mémoire pour les gros fichiers, jusqu'à |
|---|---|---|
| Backblaze B2 ([documentation](https://rclone.org/b2/)) | 4 transferts × 4 morceaux × 96 Mio | Environ 1,5 Gio |
| Wasabi, R2 ([documentation S3](https://rclone.org/s3/)) | 4 transferts × 4 morceaux × 5 Mio | Environ 80 Mio, davantage pour les très gros fichiers |

Si le PC saccade, réglez **Number of file transfers** sur `1` ou `2`. S'il vous reste de la mémoire et que votre ligne montante n'est pas saturée, passez **Upload concurrency (backend)** à `8` et voyez si cela aide.

## Étape 4 — Prévisualiser, puis envoyer

1. Arrêtez d'abord votre logiciel d'enregistrement. rclone refuse un fichier qui change pendant sa lecture.
2. Dans **Job Manager**, sélectionnez `stream-archive` et cliquez sur **Dry run**. L'aperçu indique le volume à transférer et le nombre de fichiers. Le nombre de suppressions doit être 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résultat Dry run dans RcloneView indiquant 7 Mo à transférer, 0 fichier et 0 dossier à supprimer, 10 fichiers sur 10, un lien See details et les boutons Cancel et Run" class="img-large img-center" />

3. Cliquez sur **Run**.

Vous devriez maintenant voir chaque enregistrement et sa progression dans l'onglet **Transfer**. La capture montre un petit Sync entre deux clouds ; vos totaux seront bien plus élevés. Si l'envoi est interrompu, relancez la tâche : les fichiers déjà arrivés en entier sont ignorés.

## Étape 5 — Comparer, puis vider le disque de jeux

Une tâche terminée est bon signe. Mais avant de supprimer un original, c'est une comparaison qu'il faut regarder.

1. Ouvrez `D:\Recordings\2026-12` à gauche et le même dossier du bucket à droite.
2. Dans l'onglet **Home**, cliquez sur **Compare**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Fenêtre Compare de RcloneView avec deux dossiers côte à côte, des flèches vertes sur les fichiers présents uniquement à gauche, des signes égal sur les fichiers identiques et les boutons de copie et de suppression au-dessus de la liste" class="img-large img-center" />

3. Une flèche verte signale un enregistrement absent du bucket. Sélectionnez ces fichiers et cliquez sur **Copy →**.
4. Compare rapproche les fichiers par taille. Pour un contrôle plus strict, cochez **Use hashes for comparison**. C'est plus long, car chaque fichier local doit être lu en entier.
5. Quand rien ne manque et que rien ne diffère, sélectionnez les enregistrements à gauche et cliquez sur l'icône de corbeille du côté gauche. Cette suppression est définitive : assurez-vous d'être du côté local.

Vous devriez maintenant avoir récupéré l'espace sur votre disque de jeux, et le bucket contient toujours tous les fichiers. Le [guide de comparaison](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) explique chaque icône.

## Vérifier que tout fonctionne

1. Avant de supprimer, lisez le résumé **Comparison Completed**. Il doit indiquer **Left Only: 0 files** et **Different Files: 0 files**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Résumé Comparison Completed dans RcloneView indiquant Left Only 10 fichiers, Right Only 0 fichier, Different Files 0 fichier et Identical Files 27 fichiers" class="img-large img-center" />

Cet exemple n'est pas prêt pour la suppression : **Left Only: 10 files** signifie que dix fichiers n'ont pas de copie de l'autre côté.

2. Dans **Job Manager**, cliquez sur l'icône **History** à côté de la tâche. **Status** doit afficher **Completed**.
3. Téléchargez un enregistrement du bucket vers un autre dossier et lisez une minute au milieu.

<RvCta title="Sortez les streams terminés de votre disque de jeux" subtitle="RcloneView copie vos enregistrements vers Backblaze B2, Wasabi ou Cloudflare R2 et vous montre ce qui manque avant toute suppression." bullets={["Les tâches de copie ne suppriment jamais de fichiers du bucket", "Folder Compare est gratuit", "Envois à heure fixe (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

- **Envoyez pendant que vous dormez.** Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) exécute la tâche chaque jour à une heure où vous n'êtes jamais en direct. RcloneView doit être lancé à ce moment-là. Le [guide de planification](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) montre les écrans.
- **Soyez prévenu sur Discord.** Remote Control (PLUS) vous envoie les notifications de tâches en message privé Discord. Suivez le [tutoriel Discord](https://rcloneview.com/support/tutorials/discord-remote-control).

## En cas de problème

| Symptôme | Cause | Solution |
|---|---|---|
| `can't copy - source file is being updated` | L'enregistrement est encore en cours d'écriture ([documentation de rclone](https://rclone.org/local/)) | Arrêtez l'enregistrement et relancez la tâche |
| B2 répond par 401 | **account** contient l'identifiant du compte au lieu de l'Application Key ID | Modifiez le distant. Voir [Corriger les erreurs d'envoi Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Le distant Wasabi se connecte, mais le bucket ne s'ouvre pas | Le point de terminaison appartient à une autre région | Saisissez celui de la région du bucket. Voir [Corriger les erreurs de synchronisation Wasabi](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| Le jeu ou le stream saccade pendant un envoi | La tâche utilise la mémoire et votre ligne montante | Envoyez après le stream, ou réduisez **Number of file transfers** |
| Le même enregistrement figure deux fois dans le bucket | Il a été renommé ou déplacé après l'envoi | Supprimez l'ancienne copie du bucket et renommez désormais avant l'envoi (étape 2) |

## FAQ

**RcloneView peut-il enregistrer une VOD directement depuis Twitch ?** Non. Il travaille avec les fichiers de votre disque. Enregistrez en local, ou téléchargez votre propre VOD avec les outils de Twitch avant son expiration, puis archivez ce fichier.

**Puis-je garder l'archive à deux endroits ?** Oui. **Add Destination** dans **Configure Storage** envoie une même tâche vers B2 et Wasabi. C'est gratuit.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants B2, Wasabi et R2 : gratuit.
- Tâche de copie, plusieurs destinations, Upload concurrency, Dry Run et Job History : gratuit.
- Folder Compare, avec ou sans hachages : gratuit.
- Job Scheduling : PLUS.
- Remote Control pour Discord : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Traitez le retard mois par mois : copier, comparer, supprimer. Si vous montez aussi pour YouTube, [cette sauvegarde nocturne des rushes](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview) met en place la planification et un rapport par e-mail.

RcloneView Mobile ouvre le même bucket sur votre téléphone : la version gratuite permet de parcourir 68 clouds et de transférer des fichiers, et PLUS ajoute le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace. Lisez [ce que fait RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), ou installez-le depuis [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Streamlabs : comment regarder d'anciens streams Twitch](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone : Backblaze B2](https://rclone.org/b2/) · [rclone : fournisseurs de stockage S3](https://rclone.org/s3/) · [rclone : système de fichiers local](https://rclone.org/local/)

---

**Guides associés :**

- [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Sauvegarder chaque nuit les rushes de votre chaîne YouTube](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Transmettre vos rushes à votre monteur vidéo](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
