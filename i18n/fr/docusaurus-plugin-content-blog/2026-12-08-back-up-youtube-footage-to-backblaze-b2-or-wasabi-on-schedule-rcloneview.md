---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "Sauvegarder chaque nuit les rushes de votre chaîne YouTube vers Backblaze B2 ou Wasabi"
authors:
  - alex
description: "Sauvegardez chaque nuit vos rushes YouTube vers Backblaze B2 ou Wasabi avec RcloneView : un job Copy depuis votre disque de montage ou votre NAS, une planification et un e-mail à la fin."
keywords:
  - "sauvegarder chaque nuit les rushes de sa chaîne YouTube vers Backblaze B2 ou Wasabi"
  - "sauvegarder des rushes vidéo vers Backblaze B2"
  - "sauvegarder des séquences vidéo vers Wasabi"
  - "sauvegarde nocturne des rushes pour YouTubeurs"
  - "planification de sauvegarde cloud pour monteurs vidéo"
  - "rushes d'un NAS Synology vers B2"
  - "rclone copy rushes vers stockage objet GUI"
  - "upload concurrency pour gros fichiers vidéo"
  - "notification e-mail de job de sauvegarde SMTP"
  - "libérer le disque de montage après sauvegarde"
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

# Sauvegarder chaque nuit les rushes de votre chaîne YouTube vers Backblaze B2 ou Wasabi

:::tip[Réponse rapide]

- Créez un job Copy depuis votre dossier de rushes (disque de montage ou partage NAS) vers un bucket Backblaze B2 ou Wasabi, planifiez-le chaque nuit et recevez un e-mail quand il se termine.
- 6 étapes, sans terminal : connecter le bucket, (éventuellement) le NAS, créer le job Copy, le prévisualiser et le lancer une fois, le planifier, configurer l'e-mail.
- Le job Copy, Upload concurrency, Dry Run, Job History et l'e-mail via votre propre serveur SMTP sont gratuits. La planification nocturne relève de Job Scheduling (PLUS) ; le RcloneView Email Relay sans configuration est aussi PLUS.

:::

Chaque tournage ajoute quelques centaines de gigaoctets de fichiers caméra à votre disque de montage ou à votre NAS, et la seule copie des rushes du mois dernier est celle que vous vous apprêtez à écraser pour faire de la place. Vous voulez que chaque nouvelle carte déchargée soit dans le cloud au matin, sans avoir à penser à lancer quoi que ce soit.

<!-- truncate -->

## Avant de commencer

- **RcloneView 1.7 ou ultérieur** sur l'ordinateur qui accède aux rushes : votre station de montage, ou tout poste du même réseau que le NAS.
- **Un bucket** Backblaze B2 ou Wasabi, et ses clés :
  - B2 : un **Application Key ID** et une **Application Key** ([Backblaze : Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
  - Wasabi : une **Access Key**, une **Secret Key** et le point de terminaison de la région de votre bucket ([Wasabi : Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key), [URL de service par région](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)).
- **Votre dossier de rushes**, par exemple `D:\Footage\Raw` ou le partage NAS `/video/raw`.
- **Un ordinateur qui reste allumé la nuit.** RcloneView est une application de bureau, pas un service Windows. Un job planifié ne démarre que pendant que RcloneView tourne, depuis sa fenêtre principale ; elle peut rester réduite dans la zone de notification.

## Étape 1 — Connecter Backblaze B2 ou Wasabi

**Backblaze B2 :**

1. Dans l'onglet **Remote**, cliquez sur **+ New Remote**. Tapez `b2` dans la barre **Search Provider** et sélectionnez **Backblaze B2**.
2. Saisissez un **Remote name**, par exemple `B2Footage`.
3. Collez le Key ID dans **account** et l'Application Key dans **key**. Cliquez sur **Add Remote**.

**Wasabi :**

1. Cliquez sur **+ New Remote**, recherchez `Wasabi` et sélectionnez la vignette **Wasabi**.
2. Saisissez un **Remote name** (`WasabiFootage`), l'**Access Key ID**, la **Secret Access Key** et l'**Endpoint** de la région de votre bucket (par exemple `s3.ap-northeast-2.wasabisys.com`). Cliquez sur **Add Remote**.

Vous devriez maintenant voir le distant dans **Remote Manager**, et votre bucket apparaît comme un dossier quand vous l'ouvrez dans un volet Explorer. Écrans pas à pas : [guide Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) et [Utiliser Wasabi avec RcloneView](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi).

## Étape 2 — Connecter le NAS (à ignorer si les rushes sont sur un disque local)

1. Si votre NAS Synology est sur le même réseau, RcloneView le liste automatiquement. Choisissez-le et sélectionnez une méthode de connexion : **WebDAV**, **SMB**, **FTP** ou **SFTP**.
2. Saisissez l'hôte et le port (pour WebDAV, l'URL complète), ainsi que le **Username** et le **Password** du NAS. Renommez le distant, par exemple `StudioNAS`. Cliquez sur **Add Remote**.

Vous devriez maintenant voir vos partages NAS dans un volet Explorer. Un disque local n'a pas besoin de distant : il apparaît parmi vos disques locaux. Voir [Intégration d'un NAS Synology avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) pour chaque méthode.

## Étape 3 — Créer le job Copy

Utilisez **Copy**, pas **Sync**. Une fois un projet terminé, vous supprimerez les rushes en local pour libérer de la place. Un Sync les supprimerait alors du bucket lors de l'exécution de la nuit suivante. Copy ne fait qu'ajouter et mettre à jour ; le cloud garde donc chaque clip que vous avez sauvegardé.

1. Ouvrez le dossier de rushes dans le volet gauche et le bucket dans le volet droit, par exemple `B2Footage:channel-raw/footage`.
2. Dans l'onglet **Home**, cliquez sur **Copy**. Dans **Configure Storage**, vérifiez la source et la destination, et saisissez un **Job Name** comme `yt-raw-nightly` (lettres, chiffres, `-` et `_` uniquement).
3. Cliquez sur **Next** pour passer à **Advanced Settings**. Repérez **Upload concurrency (backend)**. Ce réglage définit `upload_concurrency` de rclone pour ce job uniquement : le nombre de morceaux (chunks) d'un même fichier envoyés en même temps. Laissez-le vide pour utiliser la valeur par défaut de rclone (4 pour B2, selon la [documentation rclone B2](https://rclone.org/b2/), en décembre 2026). Les morceaux sont gardés en mémoire, jusqu'à **Number of file transfers** × upload concurrency à la fois ; augmentez-le donc prudemment sur une station où vous montez aussi.
4. Cliquez sur **Next** pour passer à **Filtering Settings**. Si vos dossiers de projet contiennent des aperçus de rendu ou des dossiers de cache que votre logiciel de montage régénère de toute façon, ajoutez une règle personnalisée comme `Cache/` pour les ignorer.
5. Cliquez sur **Save to Jobs**.

Vous devriez maintenant voir `yt-raw-nightly` dans **Job Manager**. Chaque champ est expliqué dans [Créer des jobs de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Étape 4 — Prévisualiser et lancer la première copie

1. Dans **Job Manager**, sélectionnez le job et cliquez sur **Dry run**. L'aperçu liste les fichiers qui seraient copiés ; un job Copy ne liste rien à supprimer.
2. Cliquez sur **Run** dans l'aperçu pour lancer exactement ce job.

Vous devriez maintenant voir le transfert dans l'onglet **Transfer**, avec la progression, le nombre de fichiers et la taille. La première exécution envoie toute votre archive et prend le plus de temps. Ensuite, chaque exécution n'envoie que les fichiers nouveaux et modifiés.

## Étape 5 — Le planifier chaque nuit

Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) :

1. Dans **Job Manager**, sélectionnez `yt-raw-nightly` et cliquez sur **Edit Job**. Allez à l'étape **Scheduling**.
2. Activez **Enable schedule**, choisissez **Simple**, puis **Every day**, et réglez l'heure, par exemple `02:00`, quand vous ne montez pas.
3. Cliquez sur **Simulate**. Un calendrier et les prochaines heures d'exécution s'affichent. Vérifiez-les, puis enregistrez.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Étape Scheduling d'Edit Job de RcloneView sous Windows avec Enable schedule activé, mode Simple, tous les jours à 02:00 et le résultat de Simulate avec un calendrier et les 10 prochaines exécutions" class="img-large img-center" />

Vous devriez maintenant voir la prochaine exécution sous **Upcoming Schedule** dans **Job Manager**. Seulement en semaine ? Choisissez **Advanced** et utilisez les champs crontab, comme le montre le [guide de planification des jobs](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Étape 6 — Recevoir un e-mail à la fin du job

L'e-mail via votre propre serveur SMTP est gratuit.

1. Ouvrez **Settings** › **Interfaces & Notifications** › **Email notifications** et activez **Send email when job completes**.
2. Laissez **Own SMTP Server** sélectionné. Renseignez **SMTP host**, **Port** (587), **Username**, **From email address** et **Password / App key**.
3. Ajoutez votre adresse sous **Notification recipients**.
4. Facultatif : réglez **Only send email for jobs larger than** pour que les nuits calmes sans nouveaux rushes ne vous envoient pas d'e-mail.

Vous devriez maintenant recevoir un e-mail par exécution. Si vous préférez ne pas gérer vos propres réglages SMTP, le RcloneView Email Relay (PLUS) envoie les mêmes e-mails sans configuration. Plus de détails : [Notifications de jobs par e-mail](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

<RvCta title="Vos rushes dans le cloud au matin" subtitle="RcloneView copie chaque nuit les nouveaux clips de votre disque de montage ou de votre NAS vers Backblaze B2 ou Wasabi et vous envoie le résultat par e-mail." bullets={["Copy ne supprime jamais de clips du bucket", "Exécutions nocturnes avec Job Scheduling (PLUS)", "E-mail via votre propre SMTP, gratuit"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Vérifier que cela a fonctionné

1. Le lendemain matin, ouvrez **Job Manager** et cliquez sur l'icône **History** à côté de `yt-raw-nightly`.
2. La ligne la plus récente doit afficher **Execution Type** **Scheduled** et **Status** **Completed**. **Files** et **Total Size** indiquent ce qui a été envoyé ; une nuit sans nouveaux rushes affiche 0 fichier.
3. Ouvrez les détails de l'exécution : **Changed Items** liste chaque clip comme **Transferred** ou **Failed**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Fenêtre d'historique des jobs de RcloneView sous Windows avec une exécution manuelle marquée completed et les boutons de filtre par date" class="img-large img-center" />

La capture montre une exécution manuelle ; les exécutions planifiées apparaissent dans la même liste avec **Scheduled** comme type d'exécution.

## Aller plus loin

Avant de supprimer du disque de montage les rushes d'un projet terminé, prouvez qu'ils sont dans le bucket. Ouvrez le dossier du projet à gauche et le même dossier du bucket à droite, cliquez sur **Compare** dans l'onglet **Home** et attendez le résumé. **Left Only 0** signifie que chaque clip est dans le cloud. Folder Compare est gratuit ; voir [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Aucune exécution planifiée dans l'historique | Ordinateur en veille ou RcloneView fermé à cette heure-là | Laissez l'application tourner dans la zone de notification et empêchez la veille à cette heure. Voir [Corriger une synchronisation planifiée qui ne s'exécute pas](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| L'exécution B2 se termine en **Errored** | La clé d'application n'a pas accès à ce bucket | Vérifiez l'accès de la clé au bucket. Voir [Corriger les erreurs d'envoi vers Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Le distant Wasabi n'ouvre pas le bucket | Le point de terminaison ne correspond pas à la région du bucket | Modifiez le distant et utilisez l'URL de service de cette région dans la liste Wasabi |
| La station ralentit pendant une exécution | Beaucoup de gros morceaux en mémoire en même temps | Réduisez **Upload concurrency (backend)** ou **Number of file transfers** pour ce job |
| Aucun e-mail n'arrive | Hôte, port, nom d'utilisateur ou mot de passe SMTP erroné, ou le seuil de taille a ignoré une petite exécution | Revérifiez les champs SMTP et **Only send email for jobs larger than** |

## FAQ

**B2 est-il la même chose que la sauvegarde d'ordinateur de Backblaze ?** Non. B2 est un stockage objet que vous contrôlez : vous choisissez le bucket, l'organisation des dossiers et ce qui est copié.

**Le NAS peut-il exécuter le job tout seul ?** Pas avec RcloneView : c'est une application de bureau graphique qui ne peut pas tourner comme service. Laissez-la tourner sur un poste qui accède au NAS.

**Puis-je envoyer les rushes vers B2 et un second disque ?** Oui. **Add Destination** sur la page **Configure Storage** donne plusieurs destinations à un job Copy (gratuit).

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants B2, Wasabi et NAS : gratuits.
- Job Copy, Upload concurrency, Dry Run, Job History et Folder Compare : gratuits.
- Notifications par e-mail via votre propre serveur SMTP : gratuites.
- Job Scheduling (l'exécution nocturne) : PLUS.
- RcloneView Email Relay : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois que le job nocturne est au vert depuis une semaine, testez une restauration : copiez un clip du bucket vers un dossier de test et lisez-le. Pour une seconde copie à la maison, voir [Sauvegarde 3-2-1 avec un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview).

Vous filmez aussi avec votre téléphone ? RcloneView Mobile fonctionne avec les mêmes buckets : Free permet de parcourir et transférer entre 68 clouds, et PLUS ajoute le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace. Voir [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) ou téléchargez-le sur [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [rclone : Backblaze B2](https://rclone.org/b2/) · [Backblaze : Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi : URL de service par région](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Guides associés :**

- [Planification des jobs et exécution automatique](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Créer des jobs de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Notifications de jobs par e-mail avec votre propre serveur SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Corriger une synchronisation planifiée qui ne s'exécute pas](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
