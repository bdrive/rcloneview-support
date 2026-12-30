---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Sauvegarder automatiquement un dossier Windows dans le cloud (sans script du Planificateur de tâches) — OneDrive, Google Drive ou Backblaze B2"
authors:
  - tayson
description: "Sauvegardez chaque jour un dossier Windows sur OneDrive, Google Drive ou Backblaze B2 avec RcloneView : une tâche Copy, une planification, sans fichier batch ni Planificateur de tâches."
keywords:
  - sauvegarder automatiquement un dossier Windows dans le cloud
  - sauvegarder un dossier dans le cloud sans le Planificateur de tâches
  - rclone sauvegarde planifiée Windows GUI
  - sauvegarde automatique de dossier Windows 11
  - sauvegarder chaque jour les fichiers du bureau sur OneDrive
  - planifier la sauvegarde d'un dossier vers Google Drive sous Windows
  - sauvegarde d'un dossier Windows sur Backblaze B2
  - sauvegarde cloud pour petite entreprise sans service informatique
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarder automatiquement un dossier Windows dans le cloud (sans script du Planificateur de tâches) — OneDrive, Google Drive ou Backblaze B2

:::tip[Réponse rapide]

- Enregistrez une tâche **Copy** de votre dossier vers OneDrive, Google Drive ou Backblaze B2, puis réglez-la sur **Every day** à l'étape **Scheduling** de la tâche. Pas de fichier batch, pas d'entrée dans le Planificateur de tâches, pas de terminal.
- Cinq étapes. Il vous faut le dossier, un compte cloud et un PC sorti de veille, avec RcloneView lancé, à l'heure prévue.
- La tâche Copy, Dry Run et Job History sont gratuits. La planification quotidienne relève de Job Scheduling (PLUS).

:::

Votre bureau conserve ses factures, ses contrats et ses feuilles de calcul dans un dossier d'un PC Windows, et personne dans l'équipe ne s'occupe de l'informatique. Le conseil habituel : un fichier batch qui appelle rclone, plus une entrée dans le Planificateur de tâches pour le lancer. Cela marche jusqu'au jour où il faut modifier le script, ou jusqu'à ce que quelqu'un demande si la sauvegarde de la nuit dernière a bien eu lieu.

<!-- truncate -->

## Avant de commencer

- **RcloneView 1.7 ou version ultérieure** sur le PC qui contient le dossier.
- **Le dossier à protéger**, par exemple `D:\Office`.
- **Une destination cloud :**

| Destination | Ce qu'il faut préparer |
|---|---|
| OneDrive | Les identifiants du compte Microsoft. Pour un compte professionnel, un administrateur devra peut-être approuver l'app |
| Google Drive | Les identifiants du compte Google. Pour une tâche quotidienne, [votre propre client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) évite les ralentissements et les erreurs 403 de celui que partage rclone |
| Backblaze B2 | Un bucket, un **Application Key ID** et une **Application Key** |

- **Une heure où le PC est allumé.** RcloneView est une app de bureau, pas un service Windows : elle doit être lancée au moment de la sauvegarde. La pause déjeuner vaut mieux que 2 h du matin si tout le monde éteint à dix-huit heures.

## Étape 1 — Connecter le cloud

1. Dans l'onglet **Remote**, cliquez sur **+ New Remote**.
2. Choisissez le fournisseur :
   - **OneDrive ou Google Drive :** saisissez un **Remote name**, par exemple `OfficeCloud`, puis cliquez sur **Add Remote**. Connectez-vous sur la page du navigateur qui s'ouvre.
   - **Backblaze B2 :** tapez `b2` dans **Search Provider**, sélectionnez **Backblaze B2**, puis collez le Key ID dans **account** et l'Application Key dans **key**. Cliquez sur **Add Remote**.

Le nouveau distant devrait maintenant s'ouvrir dans un volet de l'Explorer. Les guides montrent les écrans des deux méthodes : [connexion par navigateur](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) et [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

## Étape 2 — Créer la tâche Copy

Choisissez **Copy** plutôt que **Sync**. Sync rend la destination identique à la source : un fichier supprimé par erreur au bureau disparaît donc aussi du dossier cloud à l'exécution suivante. [La commande copy de rclone](https://rclone.org/commands/rclone_copy/) ne supprime aucun fichier de la destination.

1. Dans le volet gauche, ouvrez le dossier à sauvegarder. Dans le volet droit, ouvrez le cloud et le dossier qui recevra la sauvegarde, par exemple `OfficeCloud:Backup/Office`. Dans un distant B2, le premier niveau de dossier est le bucket.
2. Dans l'onglet **Home**, cliquez sur **Copy**.
3. À l'étape **Configure Storage**, vérifiez que le dossier Windows est la source et le dossier cloud la destination.
4. Saisissez un **Job Name**, par exemple `office-daily`. Seuls les lettres, les chiffres, `-` et `_` sont autorisés.
5. Cliquez sur **Next**. Laissez **Advanced Settings** aux valeurs par défaut.
6. À l'étape **Filtering Settings**, ajoutez ce que vous ne voulez pas envoyer. La règle personnalisée `.tmp`, par exemple, ignore les fichiers temporaires.
7. Cliquez sur **Save to Jobs**.

Vous devriez maintenant voir `office-daily` dans **Job Manager**, dans l'onglet **Home**, avec **Unscheduled** sous **Upcoming Schedule**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Fenêtre Jobs de RcloneView sous Windows listant une tâche Sync et une tâche Copy avec les colonnes Job Type, Details, Upcoming Schedule (toutes deux Unscheduled), Last execution, Created At et History, et les boutons Add Job, Edit Job, Dry run et Run" class="img-large img-center" />

Les tâches de la capture partent de Google Drive ; la vôtre affiche votre dossier Windows à gauche de la flèche.

## Étape 3 — Prévisualiser, puis lancer une fois à la main

Une planification répète tout ce que fait la tâche, erreurs comprises. Lancez-la une fois pendant que vous regardez.

1. Dans **Job Manager**, sélectionnez `office-daily` et cliquez sur **Dry run**.
2. Lisez la liste des fichiers qui seraient copiés. Si elle est vide ou montre les mauvais fichiers, cliquez sur **Edit Job** et corrigez les dossiers.
3. Cliquez sur **Run** dans l'aperçu pour lancer cette même tâche.

Vous devriez maintenant voir les fichiers défiler dans l'onglet **Transfer**, en bas de la fenêtre. Cette première exécution envoie tout le dossier : prévoyez un après-midi s'il est volumineux. Les suivantes ignorent les fichiers déjà identiques dans le cloud.

## Étape 4 — Planifier chaque jour

C'est Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), qui remplace l'entrée du Planificateur de tâches.

1. Dans **Job Manager**, sélectionnez la tâche, cliquez sur **Edit Job** et allez à **Scheduling**.
2. Cochez **Enable schedule** et laissez **Simple** sélectionné.
3. Réglez **Repeat** sur **Every day** et choisissez l'heure à côté de **At**, par exemple `12:30`.
4. Cliquez sur **Simulate**. Un calendrier et les 10 prochaines exécutions s'affichent.
5. Cliquez sur **Save**.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Fenêtre Edit Job de RcloneView sous Windows à l'étape Scheduling : Enable schedule coché, Simple sélectionné, Repeat Every day à 02:00, le bouton Simulate, un calendrier de trois mois et les 10 premières exécutions" class="img-large img-center" />

Vous devriez maintenant voir la prochaine exécution sous **Upcoming Schedule**. Pour les jours ouvrés seulement, passez à **Advanced** et saisissez Minute `30`, Hour `12` et Day of Week `1-5` (0 correspond au dimanche). Le [guide de planification des tâches](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) explique chaque champ.

## Étape 5 — Garder RcloneView lancé

C'est la partie que Windows prend en charge pour un script et que vous devez régler ici vous-même, une seule fois.

1. Ouvrez l'onglet **Settings**, cliquez sur **General settings** et activez **Launch at login**. RcloneView démarre alors dès que quelqu'un ouvre une session Windows.
2. Activez **Start minimized** pour qu'elle reste dans la zone de notification au lieu de s'ouvrir sur le bureau.
3. Dans Windows 11, allez dans **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts** et augmentez **Make my device sleep after** pour que le PC ne soit pas en veille à l'heure de la sauvegarde ([page de Microsoft sur les paramètres d'alimentation](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734), en décembre 2026).

Après la prochaine ouverture de session, vous devriez voir l'icône de RcloneView dans la zone de notification. Les tâches planifiées ne s'exécutent que depuis la fenêtre principale de RcloneView ; vérifiez donc **Quit on close** sur la même page de paramètres : si l'option est activée, fermer cette fenêtre quitte l'app, et la planification avec elle.

## Vérifier que cela a fonctionné

Une fois la première heure planifiée passée :

1. Ouvrez **Job Manager** et cliquez sur l'icône **History** sur la ligne de la tâche.
2. Regardez la ligne la plus récente. **Execution Type** doit indiquer **Scheduled**, et **Status** doit être terminé (completed).
3. Comparez **Files** et **Total Size** avec ce qui a changé ce jour-là. Zéro fichier est normal si personne n'a rien modifié.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Fenêtre d'historique d'une tâche RcloneView sous Windows avec une exécution Manual marquée completed, 0 B et 0 fichier, et les filtres Today, Yesterday, Last week et Last month" class="img-large img-center" />

La capture montre une exécution manuelle ; une exécution planifiée apparaît dans le même tableau. Cette liste remplace aussi le fichier journal qu'écrirait un script : **Yesterday** et **Last week** la restreignent quand quelqu'un pose la question.

Testez ensuite une restauration. Ouvrez le dossier cloud, faites un clic droit sur un document, choisissez **Download** et ouvrez la copie.

<RvCta title="Une sauvegarde quotidienne, aucun script à maintenir" subtitle="RcloneView réunit dans une seule tâche le dossier, la destination, la planification et l'historique de la sauvegarde de votre bureau." bullets={["Dry Run montre les fichiers avant l'envoi", "Exécution quotidienne avec Job Scheduling (PLUS)", "Job History consigne chaque exécution"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

- **Gardez la version d'hier.** Une tâche Copy écrase dans le cloud un fichier modifié. Activez **Keep old versions** (PLUS) dans **Advanced Settings** : le fichier remplacé est alors déplacé dans un dossier de sauvegarde horodaté. Choisissez un dossier de sauvegarde situé hors de la destination.
- **Recevez un e-mail après chaque exécution.** L'e-mail via votre propre serveur SMTP est gratuit ; le RcloneView Email Relay (PLUS) ne demande aucune information SMTP. Consultez [les notifications de tâches par e-mail](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).
- **Ajoutez un deuxième cloud.** **Add Destination**, à l'étape **Configure Storage**, envoie le même dossier à deux endroits, gratuitement.

## En cas de problème

| Symptôme | Cause | Solution |
|---|---|---|
| Aucune ligne **Scheduled** dans l'historique | Le PC était éteint ou en veille, aucune session n'était ouverte, ou RcloneView était fermé | Refaites l'étape 5, ou déplacez l'exécution aux heures de travail. Autres vérifications dans [Corriger une synchronisation planifiée qui ne s'exécute pas](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | Le fichier a changé pendant l'envoi ; rclone interrompt volontairement ce fichier ([documentation rclone](https://rclone.org/local/)) | Fermez le programme qui y écrit, ou planifiez l'exécution à un moment plus calme |
| "Need admin approval" lors de l'ajout de OneDrive | Les réglages Microsoft 365 de l'entreprise bloquent les nouvelles apps | Demandez à l'administrateur ; voir [les deux façons de régler le problème](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | Le premier envoi a atteint la limite de Google, environ 750 Go par jour ([documentation rclone](https://rclone.org/drive/), en décembre 2026) | Relancez la tâche le lendemain ; les fichiers déjà copiés sont ignorés |

## FAQ

**Peut-elle s'exécuter toutes les 5 minutes ?** Oui, **Simple** propose aussi **Every X minutes**. Un script a besoin d'un garde-fou pour qu'une deuxième copie ne démarre pas pendant que la première tourne encore. Ici, regardez **Time Spent** dans l'historique et choisissez un intervalle nettement supérieur. Pour des documents de bureau, toutes les heures suffit en général.

**S'exécute-t-elle quand aucune session Windows n'est ouverte ?** Non. RcloneView est une app de bureau et a besoin d'une session ouverte. Si le PC redémarre pendant la nuit, la planification reprend quand quelqu'un ouvre une session et que **Launch at login** lance l'app.

**J'ai déjà un script rclone. Dois-je tout recommencer ?** Non. RcloneView repose sur rclone. Recréez la source et la destination du script sous forme de tâche, comparez le résultat avec **Dry run**, puis désactivez l'ancienne entrée du Planificateur de tâches pour que les deux ne se chevauchent pas.

## Ce qui est gratuit et ce qui nécessite PLUS

- Connexions cloud, tâche Copy et Dry Run : gratuit
- Job History et e-mail via votre propre serveur SMTP : gratuit
- Job Scheduling : PLUS
- Keep old versions et le RcloneView Email Relay : PLUS

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Consultez l'historique une fois par semaine le premier mois. Quand tout se déroule régulièrement sans erreur, ajoutez aussi une copie sur place : [la sauvegarde 3-2-1 avec un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) montre comment assembler le tout.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone : système de fichiers local](https://rclone.org/local/) · [rclone : Google Drive](https://rclone.org/drive/) · [Microsoft : paramètres d'alimentation dans Windows 11](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**Guides associés :**

- [Planification des tâches et exécution automatique](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Exécuter et gérer une tâche](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Notifications de tâches par e-mail avec votre propre serveur SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
