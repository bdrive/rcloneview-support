---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Stockage Google plein ? Déplacez vos fichiers Drive vers un autre cloud et arrêtez de payer pour plus d'espace — copier, vérifier, puis supprimer"
authors:
  - jay
description: "Stockage Google plein ? Déplacez vos fichiers Google Drive vers OneDrive ou pCloud avec RcloneView : copie de cloud à cloud, vérification avec Folder Compare, puis libération de l'espace en toute sécurité."
keywords:
  - "Stockage Google plein ? Déplacez vos fichiers Drive vers un autre cloud et arrêtez de payer pour plus d'espace"
  - déplacer des fichiers Google Drive vers OneDrive
  - déplacer Google Drive vers pCloud
  - libérer du stockage Google sans abonnement supérieur
  - que faire quand le stockage Google Drive est plein
  - copier Google Drive vers un autre cloud sans téléchargement
  - vérifier un transfert cloud avant de supprimer
  - 15 Go de Google Drive partagés avec Gmail et Photos
  - migration Google Drive avec RcloneView
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Stockage Google plein ? Déplacez vos fichiers Drive vers un autre cloud et arrêtez de payer pour plus d'espace — copier, vérifier, puis supprimer

:::tip[Réponse rapide]

- Copiez vos gros dossiers Google Drive directement vers un cloud que vous avez déjà (OneDrive, pCloud, …), vérifiez avec Folder Compare que rien ne manque, puis supprimez-les de Drive et videz la corbeille de Drive.
- Sept étapes dans RcloneView, sans terminal et sans téléchargement préalable sur votre propre disque. Il vous faut le compte du nouveau cloud et assez d'espace libre dessus.
- Explorer, les tâches Copy, Dry Run, Folder Compare et Job History sont gratuits. Planifier une copie de mise à jour relève de Job Scheduling (PLUS).

:::

La bannière « Votre espace de stockage est presque plein » vous suit désormais de Gmail à Drive. Vous payez déjà pour de l'espace ailleurs, un OneDrive inclus avec Microsoft 365 ou un compte pCloud, et vous préférez le remplir plutôt que d'ajouter un autre forfait Google. La solution sûre consiste à déplacer les fichiers Drive et à prouver que chacun est bien arrivé avant de supprimer quoi que ce soit.

<!-- truncate -->

## Avant de commencer

- **Sachez ce qui compte.** En décembre 2026, Google indique que le stockage de chaque compte (jusqu'à 15 Go dans l'offre gratuite) est partagé entre Gmail, Google Drive et Google Photos ([Aide Google One](https://support.google.com/googleone/answer/9312312)). Cet article déplace des **fichiers Drive**. Photos et Gmail nécessitent leur propre nettoyage.
- **Google Photos n'est pas concerné.** RcloneView ne peut pas lire la bibliothèque Photos existante (l'API de Google ne montre à une application tierce que les éléments qu'elle a elle-même importés, et un distant Google Photos nécessite votre propre OAuth client ID). Pour exporter vos photos, utilisez Google Takeout ; consultez [Comment sauvegarder Google Photos sur un disque externe ou un NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).
- **Le compte de destination** : OneDrive ou pCloud, avec plus d'espace libre que les dossiers que vous prévoyez de déplacer.
- **RcloneView 1.7 ou version ultérieure** sous Windows, macOS ou Linux.
- **Temps** : environ 15 minutes de configuration. La copie elle-même s'effectue entre les deux clouds et dure le temps qu'exigent vos données.

Un cas réaliste : une graphiste indépendante à 14,6 Go sur 15 Go, avec 9 Go de projets clients terminés dans `Drive/Clients/Archive`. Ces projets partent vers pCloud ; le travail en cours reste sur Drive.

## Étape 1 — Trouver les dossiers qui occupent l'espace

1. Ouvrez la page Stockage de Google Drive (dans votre navigateur) pour voir la part de Drive et celle de Gmail ou Photos.
2. Dans RcloneView, ouvrez votre distant Google Drive dans un volet Explorer (l'étape 2 le connecte si ce n'est pas encore fait).
3. Faites un clic droit sur un dossier qui semble volumineux et choisissez **Get Size**.

Vous devriez maintenant voir la taille totale de ce dossier. Répétez pour les dossiers de premier niveau et notez les deux ou trois plus gros. Ce sont eux que vous déplacez.

## Étape 2 — Connecter Google Drive et le nouveau cloud

1. Dans l'onglet **Remote**, cliquez sur **New Remote**, choisissez **Google Drive**, saisissez un **Remote name** tel que `gdrive`, puis cliquez sur **Add Remote**. Votre navigateur ouvre la connexion Google ; autorisez l'accès.
2. Répétez pour la destination : choisissez **Microsoft OneDrive** ou **pCloud**. Les deux se connectent aussi via le navigateur.

La version pas à pas avec captures se trouve dans [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login). Si le formulaire Google Drive affiche un avis sur le client ID partagé, le distant fonctionne quand même ; pour de gros déplacements, [votre propre client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) évite les listages lents et les erreurs 403.

Vous devriez maintenant voir les deux distants sous forme de cartes dans un volet Explorer vide.

## Étape 3 — Ouvrir les deux clouds côte à côte

1. Dans le volet gauche, cliquez sur **+** dans l'en-tête du volet et choisissez votre distant Google Drive.
2. Dans le volet droit, cliquez sur **+** et choisissez le distant de destination.
3. Dans le volet droit, faites un clic droit, choisissez **New Folder**, nommez-le `From-Google-Drive` et ouvrez-le.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Deux volets Explorer : les dossiers racine de Google Drive à gauche et ceux d'un second distant cloud à droite" class="img-large img-center" />

La capture utilise un autre distant de destination ; OneDrive ou pCloud ont le même aspect. La barre de chemin du volet droit affiche l'espace libre de la destination (« `{free} free` ») ; comparez-le avec l'étape 1.

Vous devriez maintenant voir Google Drive à gauche et le dossier vide `From-Google-Drive` à droite.

## Étape 4 — Configurer une tâche Copy, pas une Sync

Pourquoi Copy : une **Sync** unidirectionnelle aligne la destination sur la source, donc après l'étape 7 une nouvelle exécution supprimerait aussi les fichiers déplacés du nouveau cloud. **Copy** ne supprime jamais rien à la destination.

1. Dans le volet gauche, sélectionnez le dossier à déplacer (par exemple `Clients/Archive`). Dans le volet droit, restez dans `From-Google-Drive`.
2. Dans l'onglet **Home**, cliquez sur **Copy**. L'étape **Configure Storage** s'ouvre avec les deux chemins déjà renseignés.
3. Saisissez un **Job name** composé de lettres, de chiffres, de `-` ou de `_`, par exemple `gdrive-archive-to-pcloud`.
4. Cliquez sur **Next** dans **Advanced Settings** et **Filtering Settings** ; les valeurs par défaut conviennent pour ce déplacement.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Étape Configure Storage de la boîte de dialogue de tâche avec Google Drive comme source et un second distant cloud comme destination, avec le texte de direction et d'avertissement" class="img-large img-center" />

La capture montre la même étape **Configure Storage** ouverte depuis **Sync** ; la boîte de dialogue Copy utilise la même disposition. Google Docs, Sheets et Slides ne sont pas des fichiers ordinaires : rclone les exporte par défaut en `.docx`, `.xlsx` et `.pptx` ([documentation rclone sur Google Drive](https://rclone.org/drive/#import-export-of-google-documents)).

Vous devriez maintenant voir les paramètres de la tâche, prête à être lancée.

## Étape 5 — Prévisualiser avec Dry Run, puis lancer

1. Cliquez sur **Dry run**. Rien n'est encore copié ; RcloneView liste ce qui serait transféré et supprimé.
2. Vérifiez le résumé : la taille transférée doit être proche de celle de l'étape 1, avec **0 files deleted**.
3. Cliquez sur **Run** dans l'aperçu. Exactement la tâche que vous avez prévisualisée est exécutée.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résultat du Dry run avec la taille à transférer, 0 files deleted, un compte de 10 fichiers sur 10 et les boutons Run et Cancel" class="img-large img-center" />

Vous devriez maintenant voir la tâche dans l'onglet **Transfer** en bas, avec la progression, la vitesse et le nombre de fichiers. La copie se fait de cloud à cloud ; votre propre disque n'intervient pas. Pour conserver la tâche, cliquez sur **Save to Jobs** dans la boîte de dialogue et relancez-la depuis **Job Manager**. Plus de détails : [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

## Étape 6 — Vérifier que cela a fonctionné

Faites-le avant de supprimer le moindre fichier.

1. Laissez le dossier Google Drive ouvert à gauche et le dossier copié ouvert à droite.
2. Dans l'onglet **Home**, cliquez sur **Compare**.
3. Lisez le résumé **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Résumé Comparison Completed avec Left Only 10, Right Only 0, Different 0 et Identical 27" class="img-large img-center" />

L'objectif est **Left Only 0**. Sur la capture, 10 fichiers existent à gauche mais pas à droite : ils ne sont pas arrivés. Cliquez sur **Show left-only files** pour les lister, sélectionnez-les et cliquez sur **Copy →**. Les fichiers copiés passent à **equal**. Relancez ensuite Compare.

Ouvrez aussi le **Job History** de la tâche : le statut doit être **Completed**, et non **Errored**, et **Changed Items** liste chaque fichier transféré. Le guide complet de Compare se trouve dans [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

<RvCta title="Copiez Drive vers votre autre cloud, puis vérifiez" subtitle="RcloneView copie les dossiers Google Drive directement vers OneDrive ou pCloud et montre dans Folder Compare les fichiers qui ne sont pas arrivés." bullets={["Dry Run avant tout déplacement", "Fichiers présents seulement à gauche listés dans Compare", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Étape 7 — Supprimer de Drive et vider la corbeille

1. Dans le volet gauche, faites un clic droit sur le dossier déplacé, choisissez **Delete** et confirmez. Ou supprimez-le sur le site web de Google Drive.
2. Ouvrez Google Drive dans votre navigateur et videz la corbeille. rclone envoie par défaut les fichiers Drive supprimés dans la corbeille ([documentation rclone](https://rclone.org/drive/#deleting-files)), et Google présente le vidage de la corbeille comme solution à court terme pour un compte plein ([Aide Google Drive](https://support.google.com/drive/answer/6374270)).

Vous devriez maintenant voir l'espace libéré sur la page de stockage de Google ; Google indique que le chiffre se met à jour après un court délai.

## Aller plus loin

- **Restez à jour pendant la transition.** Si vous continuez à enregistrer dans le dossier Drive pendant quelques semaines, Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) exécute chaque jour la même tâche Copy depuis l'étape **Scheduling**. Consultez [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Exclure un dossier de la vérification.** Si vous gardez volontairement un sous-dossier sur Drive, Folder Compare with Filter (PLUS) l'exclut afin que le résumé ne compte que les fichiers déplacés.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Le listage de Google Drive est lent, ou la tâche s'arrête avec des erreurs **403** | Le distant utilise le client ID partagé de rclone | Créez votre propre client ID : [article pas à pas](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Des fichiers Google Docs apparaissent sous **Show different files** | rclone ne peut pas connaître la taille d'un document Google avant de l'exporter ([documentation rclone](https://rclone.org/drive/#limitations-of-google-docs)) | Ouvrez quelques fichiers `.docx` / `.xlsx` copiés à la destination pour confirmer qu'ils sont complets |
| Le stockage est toujours plein après la suppression | Les fichiers sont dans la corbeille de Drive, ou Gmail et Photos utilisent le reste | Videz la corbeille ; consultez la répartition sur la page de stockage de Google |
| Les fichiers que d'autres ont partagés avec vous n'ont pas été copiés | Ils se trouvent dans « Partagés avec moi », pas dans « Mon Drive », et comptent dans le stockage du propriétaire, pas dans le vôtre | Rien à libérer ; copiez-les si vous voulez votre propre copie |
| La tâche s'arrête en cours de route avec des erreurs à la destination | La destination manque d'espace | Comparez le chiffre « `{free} free` » avec l'étape 1 ; déplacez un dossier à la fois |

## FAQ

**Puis-je déplacer Google Photos de la même façon ?** Non. Utilisez Google Takeout pour la bibliothèque existante, puis copiez l'export : [Sauvegarder Google Photos sur un disque externe ou un NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

**Et si je laisse simplement le compte au-dessus de sa limite ?** En décembre 2026, Google indique qu'au-delà du quota vous ne pouvez plus importer de fichiers dans Drive ni envoyer et recevoir d'e-mails Gmail, et que le contenu peut être supprimé après deux ans au-dessus du quota ([Aide Google One](https://support.google.com/googleone/answer/9312312)).

## Ce qui est gratuit et ce qui nécessite PLUS

- Explorer, New Remote et Get Size : gratuits.
- Tâches Copy lancées manuellement, Dry Run et Job History : gratuits.
- Folder Compare : gratuit. Folder Compare with Filter : PLUS.
- Job Scheduling : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois l'espace récupéré, décidez de ce qui reste sur Drive et de ce qui vit sur le nouveau cloud. Si le nouveau cloud est OneDrive, [Comment migrer de Google Drive vers OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) explique comment déplacer le reste du compte.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Aide Google One : fonctionnement de votre espace de stockage Google](https://support.google.com/googleone/answer/9312312) · [Aide Google Drive : gérer votre espace de stockage](https://support.google.com/drive/answer/6374270) · [rclone : Google Drive](https://rclone.org/drive/)

---

**Guides associés :**

- [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Créer votre propre client ID Google Drive pour rclone — pas à pas (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Migrer Google Drive vers pCloud — transférer des fichiers avec RcloneView](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Aperçu Dry Run — tester la synchronisation cloud avant d'appliquer les changements dans RcloneView](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
