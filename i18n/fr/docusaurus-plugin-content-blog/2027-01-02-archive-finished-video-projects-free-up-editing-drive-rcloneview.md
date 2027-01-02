---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "Disque de montage plein ? Archivez vos projets vidéo terminés dans le cloud et vérifiez qu'il ne manque rien"
authors:
  - jay
description: "Archivez vos projets vidéo terminés sur Backblaze B2 ou Google Drive avec RcloneView, comparez les deux côtés, puis libérez votre disque de montage sans perdre un seul clip."
keywords:
  - Disque de montage plein ? Archivez vos projets vidéo terminés dans le cloud et vérifiez qu'il ne manque rien
  - archiver des projets vidéo dans le cloud
  - disque de montage plein
  - que faire des rushes après un projet
  - archiver des projets Premiere Pro terminés
  - archive vidéo Backblaze B2
  - archiver des rushes sur Google Drive
  - vérifier la sauvegarde avant de supprimer les rushes
  - comparer un dossier local avec le cloud
  - libérer le SSD de montage
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Disque de montage plein ? Archivez vos projets vidéo terminés dans le cloud et vérifiez qu'il ne manque rien

:::tip[Réponse rapide]

- Copiez le dossier du projet terminé vers Backblaze B2 ou Google Drive, lancez Folder Compare jusqu'à ce qu'il n'y ait plus rien de présent uniquement à gauche ni de différent, testez un clip, puis supprimez le dossier local en dernier.
- Six étapes, sans terminal. Préparez le dossier du projet et vos identifiants cloud ou vos clés B2.
- Copy, Dry Run et Folder Compare sont gratuits. Les envois nocturnes à heure fixe relèvent de Job Scheduling (PLUS).

:::

La vidéo est publiée, le client a validé, et 400 Go de rushes 4K occupent toujours le SSD dont vous avez besoin pour le prochain montage. Vous ne voulez pas les jeter, car le clip que vous supprimez est justement celui qu'on vous réclame en mars. Vous ne voulez pas non plus découvrir à ce moment-là que la moitié du dossier n'a jamais été envoyée.

<!-- truncate -->

## Avant de commencer

- **RcloneView 1.7 ou version ultérieure** sur l'ordinateur de montage (Windows, macOS ou Linux avec un environnement de bureau).
- **Un projet terminé.** Plus aucun rendu ni enregistrement ne doit être en cours dans le dossier.
- **De la place dans l'un de ces clouds** (informations tierces en date de janvier 2027) :

| | Backblaze B2 | Google Drive |
|---|---|---|
| Ce qu'il vous faut | Un bucket, un Application Key ID et une Application Key ([Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) | Un compte Google avec assez d'espace libre |
| Bon à savoir | Vous gérez vous-même les buckets et les clés | Chaque utilisateur peut envoyer 750 Go en 24 heures, et un fichier peut atteindre 5 To ([Google](https://support.google.com/a/answer/172541)) |
| Idéal pour | Une archive à long terme que vous ouvrez rarement | Des projets partagés avec un client ou un autre monteur |

Un retard de 3 To consomme donc quatre quotas d'envoi quotidiens sur Google Drive, quelle que soit votre connexion.

## Étape 1 — Rassembler tout le projet dans un dossier

Une comparaison peut prouver qu'un dossier est bien arrivé. Elle ne peut pas vous dire que la musique se trouvait depuis le début dans **Downloads**.

1. Ouvrez le projet dans votre logiciel de montage et cherchez les médias stockés hors du dossier du projet : musique, logos, voix off, clips de banque d'images, LUT. Copiez ces fichiers dans le dossier et reliez-les.
2. Supprimez ce que le logiciel peut recréer, comme les proxys, les aperçus de rendu et les fichiers de cache. Gardez les originaux de la caméra, le fichier de projet et l'export final.
3. Fermez le logiciel et donnez au dossier un nom que vous pourrez rechercher plus tard :

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

Vous devriez maintenant avoir un seul dossier, qui s'ouvre sans média manquant. Ce nettoyage avant l'envoi compte pour l'étape 4 : tout ce qui reste dans le dossier doit aussi se trouver dans le cloud.

## Étape 2 — Connecter le cloud

1. Dans l'onglet **Remote**, cliquez sur **New Remote**.
2. **Backblaze B2 :** choisissez **Backblaze B2**, saisissez un **Remote name** tel que `ProjectArchive`, mettez le Key ID dans **account** et l'Application Key dans **key**, puis cliquez sur **Add Remote**. Le [guide Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) montre le formulaire.
3. **Google Drive :** choisissez **Google Drive** et connectez-vous quand le navigateur s'ouvre. Si le formulaire vous avertit au sujet du client ID partagé de rclone, [créez le vôtre](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) avant d'envoyer plusieurs téraoctets.

Vous devriez maintenant pouvoir ouvrir le distant dans un volet de l'Explorer.

## Étape 3 — Copier le projet, avec un aperçu d'abord

Utilisez **Copy**, pas **Sync** ni un déplacement. Sync répercute aussi les suppressions : si vous videz plus tard le dossier local et relancez la synchronisation, l'archive sera vidée elle aussi.

1. Ouvrez le dossier du projet dans le volet de gauche. Dans le volet de droite, ouvrez l'emplacement de destination, par exemple `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`. S'il n'existe pas encore, utilisez **New Folder** dans le menu contextuel.
2. Dans l'onglet **Home**, cliquez sur **Copy**. Dans **Configure Storage**, vérifiez que **Source** est le disque de montage et **Destination** le dossier cloud.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Fenêtre Sync de RcloneView à l'étape Configure Storage avec Source, Destination, Add Destination et un avertissement orange indiquant qu'une synchronisation peut supprimer des données existantes dans le dossier de destination" class="img-large img-center" />

*Voici la fenêtre **Sync** entre deux clouds. Si vous voyez cet avertissement orange pendant l'archivage, fermez la fenêtre et cliquez plutôt sur **Copy**.*

3. Cliquez sur **Next** pour atteindre **Advanced Settings**, puis sur **Dry run**.
4. Lisez le résultat. La taille du transfert doit être proche de celle du dossier du projet, et le nombre de fichiers à supprimer doit être de 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résultat du Dry run dans RcloneView avec la quantité à transférer, 0 fichier et 0 répertoire à supprimer, le nombre de fichiers, un lien See details et les boutons Cancel et Run" class="img-large img-center" />

5. Cliquez sur **Run**.

Vous devriez maintenant voir les clips dans l'onglet **Transfer**. Si l'envoi est interrompu, relancez la même copie : les fichiers terminés sont ignorés.

## Étape 4 — Comparer les deux dossiers

« Completed » vous dit que la tâche est terminée. Folder Compare vous montre les deux côtés, fichier par fichier.

1. Gardez le dossier local du projet à gauche et le dossier cloud à droite, puis cliquez sur **Compare** dans l'onglet **Home**.
2. Lisez le récapitulatif **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Fenêtre Comparison Completed de RcloneView indiquant Left Only 10 files, Right Only 0 files, Different Files 0 files, Identical Files 27 files" class="img-large img-center" />

**Left Only** et **Different Files** doivent tous deux être à 0. L'exemple ci-dessus échoue : dix fichiers existent du côté gauche et nulle part ailleurs.

3. Pour trouver les fichiers manquants, cliquez sur l'icône **Show left-only files** à côté de **Display**. Sélectionnez-les et cliquez sur **Copy →**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Fenêtre Compare de RcloneView avec des flèches vertes à côté de fichiers de musique et de photos sans équivalent à droite, et la case Use hashes for comparison en haut" class="img-large img-center" />

4. Cliquez sur **Reload** et relisez les chiffres.

Par défaut, Folder Compare vérifie les noms et les **tailles**, pas le contenu. Pour des images que vous ne pouvez pas retourner, cochez aussi **Use hashes for comparison**. Votre ordinateur doit alors lire chaque fichier local : laissez-le travailler pendant le déjeuner. Cela fonctionne avec les deux clouds présentés ici, car rclone prend en charge SHA1 sur B2 et MD5 sur Google Drive ([rclone overview](https://rclone.org/overview/)).

Vous devriez maintenant voir 0 fichier présent uniquement à gauche et 0 fichier différent. Le [guide Compare](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) explique les autres icônes.

## Étape 5 — Récupérer un clip

1. Créez un dossier en dehors du projet, par exemple `E:\RestoreTest`, et ouvrez-le dans le volet de gauche.
2. Faites-y glisser un gros fichier de caméra et le fichier de projet depuis le volet du cloud. Un glisser-déposer entre distants différents effectue une copie : l'archive reste donc complète.
3. Lisez le clip, puis vérifiez que le fichier de projet s'ouvre.

Vous devriez maintenant savoir comment se passe une restauration, avant d'en avoir besoin.

## Étape 6 — Libérer le disque de montage

Ne continuez que si l'étape 4 s'est terminée avec 0 fichier présent uniquement à gauche et 0 fichier différent.

1. Dans le volet local, faites un clic droit sur le dossier du projet. Relisez le chemin : il doit s'agir du disque de montage, pas du cloud.
2. Cliquez sur **Delete** et confirmez.

Vous devriez maintenant voir l'espace libre augmenter dans la barre de chemin. Si vous supprimez plutôt depuis l'Explorateur de fichiers ou le Finder, videz la corbeille pour récupérer l'espace.

<RvCta title="Archivez le projet, puis prouvez qu'il est arrivé" subtitle="RcloneView copie un projet terminé vers Backblaze B2 ou Google Drive et liste tout fichier manquant avant que vous supprimiez l'original." bullets={["Dry Run montre d'abord la copie", "Folder Compare par taille ou par hash, gratuit", "Envois nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Vérifier que tout a fonctionné

- Le dossier cloud s'ouvre dans RcloneView et affiche les mêmes sous-dossiers qu'à l'étape 1.
- La copie porte la mention **Success** dans l'onglet **Transfer**, et le filtre **Failed/Canceled** n'y affiche rien la concernant.
- Votre disque de montage a retrouvé son espace, et le clip de test se lit.

Ajoutez une ligne à un tableur ou à un fichier texte avec le nom du projet, la date, le client et le chemin dans le cloud. Dans deux ans, cette liste sera plus rapide à consulter que les dossiers.

## Aller plus loin

- **Envoyez un retard pendant la nuit.** Utilisez **Save to Jobs** dans la fenêtre Copy, puis définissez une heure avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours). Pour une archive de plusieurs téraoctets sur Google Drive, chaque exécution quotidienne reprend là où la limite a arrêté la précédente. RcloneView doit être ouvert à cette heure-là ; consultez le [guide de planification](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Gardez les proxys sur le disque, mais hors de la comparaison.** Folder Compare with Filter (PLUS) ignore des dossiers selon des règles. Ajoutez `Proxies/` et ils ne compteront plus comme présents uniquement à gauche.

## En cas de problème

| Symptôme | Cause | Solution |
|---|---|---|
| **Left Only** n'est pas à 0 après la copie | Certains fichiers ont échoué ou ont été ajoutés plus tard | Copiez-les depuis la fenêtre Compare, puis cliquez sur **Reload** |
| **Different Files** n'est pas à 0 | Le projet a été enregistré ou exporté à nouveau après l'envoi | Fermez le logiciel de montage, relancez la copie, comparez à nouveau |
| **Google Drive daily upload limit reached** | Vous avez dépassé environ 750 Go en une journée | Relancez la copie le lendemain. [Comment fonctionne la limite](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | Un rendu ou un export écrit encore dans le fichier ([documentation rclone](https://rclone.org/local/)) | Attendez qu'il se termine, puis relancez la copie |
| B2 répond par une erreur 401 | L'ID de compte a été saisi à la place de l'Application Key ID ([documentation rclone](https://rclone.org/b2/)) | Modifiez le distant et mettez le Key ID dans **account** |

## FAQ

**Puis-je rouvrir un projet directement depuis le cloud ?** Prévoyez de le recopier d'abord sur un disque local. Le montage de fichiers volumineux par Internet dépend de votre connexion, et cette méthode ne s'appuie pas dessus.

**Vaut-il mieux supprimer les anciens rushes ?** Triez-les selon qui pourrait les demander. Les travaux pour des clients et le B-roll réutilisable vont dans l'archive. Les prises ratées d'un projet que personne ne rouvrira peuvent partir avant l'envoi.

**Une seule copie dans le cloud suffit-elle ?** Dès que vous supprimez le dossier local, c'est votre unique copie. Pour un travail impossible à refaire, cliquez sur **Add Destination** dans **Configure Storage** et envoyez-le aussi vers un second cloud ou un disque externe dans la même exécution. Comparez chaque destination avant de supprimer.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants Backblaze B2 et Google Drive : gratuit.
- Copy, plusieurs destinations et Dry Run : gratuit.
- Folder Compare par taille ou par hash : gratuit.
- Job Scheduling : PLUS.
- Folder Compare with Filter : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Archivez aujourd'hui votre plus gros projet terminé, puis protégez celui que vous montez en ce moment : [sauvegardez les nouveaux rushes chaque nuit](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview).

Pour retrouver un clip archivé depuis votre téléphone, utilisez RcloneView Mobile : la version gratuite permet de parcourir 68 clouds et de transférer des fichiers ; PLUS ajoute le streaming, la synchronisation, la sauvegarde des photos et la libération d'espace. Découvrez [ce que fait l'application](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), ou téléchargez-la sur [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Google : limites de stockage et d'envoi](https://support.google.com/a/answer/172541) · [Backblaze : clés d'application](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone : vue d'ensemble des systèmes de stockage cloud](https://rclone.org/overview/) · [rclone : Backblaze B2](https://rclone.org/b2/)

---

**Guides associés :**

- [Comparer le contenu des dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Synchroniser instantanément des stockages distants](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Sauvegarder chaque nuit les rushes de votre chaîne YouTube](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Envoyer des rushes vers le Google Drive de votre monteur vidéo](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [La limite d'envoi quotidienne de 750 Go de Google Drive expliquée](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
