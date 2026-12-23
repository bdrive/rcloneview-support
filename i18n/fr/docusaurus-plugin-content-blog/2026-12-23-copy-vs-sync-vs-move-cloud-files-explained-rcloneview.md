---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs Sync vs Move : lequel supprime des fichiers ? (Les bases de la sauvegarde cloud)"
authors:
  - morgan
description: "Copy vs Sync vs Move : Copy ne supprime rien, Sync supprime à la destination, Move supprime à la source. Vérifiez-le d'abord avec un Dry run dans RcloneView."
keywords:
  - "Copy vs Sync vs Move : lequel supprime des fichiers ? (Les bases de la sauvegarde cloud)"
  - "copy ou sync pour une sauvegarde cloud"
  - "la synchronisation supprime-t-elle des fichiers"
  - "rclone copy vs sync"
  - "sync a supprimé mes fichiers"
  - "les bases de la sauvegarde cloud"
  - "sauvegarde de Google Drive vers OneDrive"
  - "rclone move vs copy"
  - "dry run synchronisation cloud"
  - "tâche copy RcloneView"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs Sync vs Move : lequel supprime des fichiers ? (Les bases de la sauvegarde cloud)

:::tip[Réponse rapide]

- **Copy** ne supprime rien. **Sync** supprime à la destination les fichiers absents de la source. **Move** supprime les fichiers de la source une fois qu'ils sont arrivés.
- Pour une sauvegarde, utilisez **Copy**. La procédure ci-dessous compte cinq étapes avec Google Drive et OneDrive, sans terminal, et montre ce que Sync supprimerait avant que quoi que ce soit ne se passe.
- Copy, Sync unidirectionnel et Dry run sont Free. Conserver l'ancienne version de chaque fichier modifié ou supprimé, c'est Keep old versions (PLUS).

:::

Vous voulez une seconde copie de vos photos Google Drive dans OneDrive, et on vous propose trois opérations qui ressemblent toutes à "mettre mes fichiers là-bas". Choisissez la mauvaise, et un ménage d'un côté peut vider la sauvegarde de l'autre. Cette page montre quelle opération supprime quoi, puis vous fait essayer chacune sur un petit dossier.

<!-- truncate -->

## Lequel supprime des fichiers ?

| | Copy | Sync (unidirectionnel) | Move |
|---|---|---|---|
| Nouveaux fichiers à la source | Ajoutés à la destination | Ajoutés à la destination | Ajoutés à la destination |
| Fichiers modifiés à la source | Écrasés à la destination | Écrasés à la destination | Écrasés à la destination |
| Fichiers présents à la destination et pas à la source | Conservés | **Supprimés** | Conservés |
| Fichiers à la source après l'opération | Conservés | Conservés | **Supprimés** |
| À utiliser pour | Les sauvegardes | Un miroir exact | Déplacer des fichiers définitivement |

Voici comment rclone, le moteur de RcloneView, les définit : [copy](https://rclone.org/commands/rclone_copy/) "ne supprime pas de fichiers à la destination", [sync](https://rclone.org/commands/rclone_sync/) rend la destination identique à la source, "y compris en supprimant des fichiers si nécessaire", et [move](https://rclone.org/commands/rclone_move/) retire l'original après l'avoir transféré.

Voici ce que cela donne un mois plus tard. Vous avez sauvegardé `Photos/2025 Summer` de Google Drive vers OneDrive, puis supprimé par erreur 40 photos de Google Drive :

- Vous relancez **Copy** : les 40 photos sont toujours dans OneDrive.
- Vous relancez **Sync** : les 40 photos sont supprimées de OneDrive aussi.

Copy a une faille. Il écrase quand même. Si une photo a été endommagée ou mal retouchée dans Google Drive, le Copy suivant remplace la bonne version dans OneDrive. La section "Pour aller plus loin" traite ce point.

## Avant de commencer

- RcloneView 1.7 ou ultérieur sous Windows, macOS ou Linux.
- Google Drive et OneDrive ajoutés comme distants. Chacun demande une connexion dans le navigateur : [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).
- Un petit dossier de test dans Google Drive, par exemple `Photos/2025 Summer` avec une douzaine de photos.
- Un dossier vide du même nom dans OneDrive, par exemple `Backup/2025 Summer`. rclone transfère le contenu du dossier source, pas le dossier lui-même ; donnez donc à chaque sauvegarde son propre dossier.

## Étape 1 — Ouvrir les deux dossiers côte à côte

1. Dans le volet gauche de l'explorateur, cliquez sur l'onglet **+**, ouvrez Google Drive et allez dans `Photos/2025 Summer`.
2. Dans le volet droit, ouvrez OneDrive et allez dans `Backup/2025 Summer`.

Vous devriez maintenant voir vos photos à gauche et un dossier vide à droite. L'onglet de gauche devient la source et celui de droite la destination ; vérifiez les côtés avant de continuer.

## Étape 2 — Sauvegarder avec Copy

1. Dans l'onglet **Home**, cliquez sur **Copy**.
2. Dans **Configure Storage**, vérifiez que **Source** est Google Drive et que **Destination** est OneDrive.
3. Cliquez sur **Next**, puis sur **Dry run**. Rien n'est encore transféré.
4. Lisez le résumé. Pour un Copy, le nombre de fichiers à supprimer devrait être 0.
5. Cliquez sur **Run**. C'est exactement la tâche prévisualisée qui s'exécute.

Vous devriez maintenant voir la tâche dans l'onglet **Transfer** en bas de la fenêtre, et les photos dans le volet droit une fois terminée.

## Étape 3 — Préparer un Sync, sans le lancer

Pour voir la différence, donnez à Sync quelque chose à supprimer.

1. Dans OneDrive, ajoutez n'importe quel fichier supplémentaire à `Backup/2025 Summer`, par exemple `only-in-backup.jpg`.
2. Dans l'onglet **Home**, cliquez sur **Sync**. Vérifiez à nouveau **Source** et **Destination**.
3. Laissez **Sync direction** sur **Modifying destination only**. C'est la synchronisation unidirectionnelle.
4. Lisez l'avertissement orange : "Performing a sync operation may delete existing data in the destination folder." (Une synchronisation peut supprimer des données existantes dans le dossier de destination.)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Boîte de dialogue Sync à l'étape Configure Storage avec Google Drive comme Source, MEGA comme Destination, Modifying destination only sélectionné et un avertissement orange indiquant qu'une synchronisation peut supprimer des données existantes dans le dossier de destination" class="img-large img-center" />

Vous devriez maintenant voir vos deux dossiers dans la boîte de dialogue. La capture utilise MEGA comme destination ; la vôtre indique OneDrive. Le guide **Synchroniser des stockages distants instantanément** explique [chaque champ de cette boîte de dialogue](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages).

## Étape 4 — Lire la ligne de suppression du Dry run

1. Cliquez sur **Next**, puis sur **Dry run**.
2. Repérez la ligne qui se termine par "will be deleted".
3. Cliquez sur **See details** pour lister les fichiers par nom.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résultat du Dry run indiquant 7 MB will be transferred, 0 files, 0 dirs will be deleted et 10/10 files will be transferred, avec See details, Cancel et Run" class="img-large img-center" />

L'exécution de la capture n'a rien à supprimer, d'où "0 files, 0 dirs will be deleted". Vous devriez maintenant voir 1 fichier dans la vôtre : `only-in-backup.jpg`. C'est toute la différence entre Copy et Sync.

4. Cliquez sur **Cancel** pour garder le fichier. Ne cliquez sur **Run** que si vous voulez que OneDrive soit un miroir exact et que tous les noms de cette liste peuvent disparaître.

## Étape 5 — Déplacer des fichiers, prudemment

Move sert à déplacer des fichiers, pas à les sauvegarder : ensuite, il n'y a plus qu'une copie, au nouvel emplacement.

- **Directement :** faites un clic droit sur les fichiers et choisissez **Cut**, puis un clic droit dans l'autre volet et choisissez **Paste**.
- **Avec une vérification entre les deux :** lancez un **Copy** comme à l'étape 2, comparez les deux dossiers avec **Compare** dans l'onglet **Home**, et supprimez vous-même les originaux quand rien ne manque.

Vous devriez maintenant voir les fichiers à la destination et plus à la source. Pour tout ce que vous ne pouvez pas remplacer, prenez la seconde voie.

Le glisser-déposer suit sa propre règle. Entre deux distants différents, il **copie**. À l'intérieur du même distant, il **déplace**.

## Vérifier que cela a fonctionné

1. Ouvrez l'onglet **Transfer**. Le Copy devrait afficher **Success** à 100%, avec une ligne par fichier.
2. Comparez les pieds de page des deux volets. Le nombre de fichiers et la taille totale devraient concorder après votre Copy ; le fichier de test de l'étape 3 en ajoute un du côté OneDrive.
3. Pour y revenir plus tard, enregistrez la tâche avec **Save to Jobs**, lancez-la depuis **Job Manager** et ouvrez-y son **History**. Le champ **Job Type** vous dit si une exécution était un Copy ou un Sync.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Dossier Google Drive à gauche et dossier Home NAS à droite, tous deux avec 12 fichiers et 13.7 MB, et une tâche Copy marquée Success à 100% dans l'onglet Transfer" class="img-large img-center" />

La capture montre un Copy terminé vers un NAS. Un Copy vers OneDrive apparaît de la même façon.

<RvCta title="Voyez les suppressions avant qu'elles n'aient lieu" subtitle="Prévisualisez un Copy ou un Sync entre deux clouds dans RcloneView, lisez la liste des fichiers qui seraient supprimés, puis lancez exactement cette tâche." bullets={["Dry run liste les copies et les suppressions", "Run lance la tâche prévisualisée", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Pour aller plus loin

**Keep old versions** (PLUS — inclus dans l'essai gratuit de 14 jours) comble la faille de l'écrasement. Les fichiers qu'une exécution écraserait ou supprimerait sont déplacés dans un dossier horodaté.

1. Ouvrez à nouveau **Copy** ou **Sync** et allez dans **Advanced Settings**.
2. Activez **Keep old versions**.
3. Vérifiez le **Backup folder**. Il ne doit pas chevaucher le dossier de destination.
4. Facultatif : activez **Auto-clean old versions** et réglez **Versions to keep**, par exemple `10`.

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Advanced Settings dans la boîte de dialogue Sync avec Keep old versions activé, un Backup folder sur Home NAS, Auto-clean old versions activé et Versions to keep réglé sur 10" class="img-large img-center" />

Vous devriez maintenant voir un exemple de chemin avec la date et l'heure sous le champ du dossier. Après la prochaine exécution qui modifie quelque chose, les fichiers remplacés se trouvent dans ce dossier.

Une fois que la sauvegarde fait ce que vous voulez, Job Scheduling (PLUS) peut lancer la tâche enregistrée chaque jour ou chaque semaine, pour qu'elle ne dépende plus de votre mémoire.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| "Ma tâche copy a supprimé des fichiers" | La tâche était probablement un Sync. Dans [un fil du forum rclone](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702), le développeur de rclone a fait remarquer que le journal publié par un utilisateur pour un "copy" provenait d'un sync | Vérifiez **Job Type** dans l'**History** de la tâche, puis recréez-la avec **Copy** |
| Le Dry run veut supprimer bien plus que prévu | La source est un niveau trop profond, ou la destination contient aussi d'autres dossiers | Cliquez sur **Cancel** et donnez à la source son propre dossier de destination |
| Sync laisse d'anciens fichiers en place : `not deleting files as there were IO errors` | rclone [ignore les suppressions](https://rclone.org/commands/rclone_sync/) dès qu'une erreur s'est produite pendant l'exécution. Un [utilisateur du forum](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865) a signalé cette erreur avec ce qui semblait être un seul fichier illisible | Trouvez le fichier en échec dans l'onglet **Log**, corrigez-le ou excluez-le, puis relancez le Sync |
| La sauvegarde garde des fichiers que vous avez supprimés il y a longtemps | C'est le fonctionnement prévu de Copy | Supprimez-les à la main à la destination, ou utilisez Sync après un Dry run |

## FAQ

**Puis-je récupérer des fichiers supprimés par un Sync ?** Souvent, si vous agissez vite. Par défaut, rclone envoie les fichiers supprimés dans la corbeille de [Google Drive](https://rclone.org/drive/#deleting-files) et de [OneDrive](https://rclone.org/onedrive/#deleting-files). En décembre 2026, [Google Drive](https://support.google.com/drive/answer/2375102) vide sa corbeille au bout de 30 jours, et un [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) personnel conserve les fichiers supprimés pendant 30 jours. D'autres stockages n'ont peut-être pas de corbeille du tout ; considérez donc une suppression par Sync comme définitive.

**Que fait Bidirection ?** Il fusionne les changements des deux côtés, suppressions comprises. La synchronisation bidirectionnelle est en Beta, ne l'utilisez donc pas pour votre unique sauvegarde.

**Sync convient-il parfois à une sauvegarde ?** Pour un miroir qui doit correspondre exactement à la source, oui. Associez-le à Keep old versions, ou gardez un Copy séparé.

## Ce qui est gratuit et ce qui nécessite PLUS

- Copy, Sync unidirectionnel et Cut/Paste entre clouds : Free.
- Dry run, et Run depuis son aperçu : Free.
- Compare et Job History : Free.
- Keep old versions : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Votre dossier de test est sauvegardé ; répétez l'étape 2 pour les dossiers importants et enregistrez chacun comme tâche : [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) montre comment. Si les photos de votre téléphone ont aussi besoin d'une sauvegarde, RcloneView Mobile ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)) peut [les sauvegarder dans votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) avec Media Backup (PLUS).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Aide Google Drive : supprimer des fichiers dans Google Drive](https://support.google.com/drive/answer/2375102)

---

**Guides associés :**

- [Synchroniser des stockages distants instantanément](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Exécuter et gérer un job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Stockage Google plein ? Déplacez vos fichiers Drive vers un autre cloud — copier, vérifier, puis supprimer](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
