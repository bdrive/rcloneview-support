---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive \"User rate limit exceeded\" après 750 Go : la limite quotidienne d'envoi expliquée — et comment terminer l'envoi"
authors:
  - tayson
description: "\"User rate limit exceeded\" sur Google Drive après 750 Go, c'est la limite quotidienne d'envoi. Découvrez comment RcloneView arrête, reprend et planifie les gros envois de fichiers RAW."
keywords:
  - 'Google Drive "User rate limit exceeded" après 750 Go : la limite quotidienne d''envoi expliquée'
  - limite quotidienne d'envoi de 750 Go sur Google Drive
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 envoi Google Drive
  - limite quotidienne d'envoi Google Drive atteinte
  - rclone limite de 750 Go par jour
  - envoyer une grande photothèque vers Google Drive
  - reprendre l'envoi Google Drive le lendemain rclone
  - planifier une sauvegarde Google Drive avec RcloneView
  - sauvegarder des fichiers RAW sur Google Drive
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "User rate limit exceeded" après 750 Go : la limite quotidienne d'envoi expliquée — et comment terminer l'envoi

:::tip[Réponse rapide]

- Si l'erreur commence après environ 750 Go envoyés dans la journée, vous avez atteint la limite quotidienne d'envoi de Google Drive. Rien ne l'augmente : attendez qu'elle se renouvelle (sous 24 heures), puis relancez la même tâche. Les fichiers déjà copiés sont ignorés.
- RcloneView 1.7 ou ultérieur arrête la tâche avec "Google Drive daily upload limit reached" au lieu de réessayer pendant des jours. Relancer prend un clic ; étaler une grande photothèque sur plusieurs jours se fait avec une planification. Aucun terminal nécessaire.
- La gestion de la limite, les nouvelles tentatives de tâche, Dry Run et Job History sont gratuits. Lancer la tâche chaque nuit nécessite Job Scheduling (PLUS), inclus dans l'essai gratuit de 14 jours.

:::

Vous avez photographié une saison de mariages en RAW, votre NAS contient les originaux et vous voulez une seconde copie dans Google Drive. Le premier envoi de 2 To se passe bien pendant des heures, puis chaque fichier échoue avec `User rate limit exceeded` et la barre de progression ne bouge presque plus. Vous n'avez rien changé et les fichiers ne sont pas en cause : Google applique un plafond quotidien, et vous venez de l'atteindre.

<!-- truncate -->

## Ce que signifie "User rate limit exceeded"

Google renvoie `Error 403: User rate limit exceeded` (reason `userRateLimitExceeded`) dans deux situations différentes, et la solution dépend de celle dans laquelle vous êtes :

1. **La limite quotidienne d'envoi.** L'aide administrateur de Google indique que chaque utilisateur « peut importer et copier 750 Go dans Drive en 24 heures », que les utilisateurs qui l'atteignent « ne peuvent plus importer ni copier de fichiers tant que la limite n'est pas renouvelée », et que « seul le premier fichier qui dépasse la limite termine son importation » ([Aide Google Workspace Admin : Limites de stockage et d'importation](https://support.google.com/a/answer/172541), en décembre 2026). La documentation Drive de rclone décrit la même limite de 750 Gio par jour ([rclone: Google Drive](https://rclone.org/drive/)).
2. **Trop de requêtes API.** Un distant qui utilise l'ID client partagé de rclone partage son quota de requêtes avec de nombreux autres utilisateurs de rclone ; il peut donc atteindre des limites de débit quel que soit le volume.

Dans le [fil du forum rclone](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956) à l'origine de cette recherche, la copie d'un utilisateur s'est arrêtée avec exactement ce message, et la vitesse de transfert est restée à zéro même après avoir ralenti rclone. Un membre expérimenté du forum a pointé le quota quotidien d'envoi de 750 Go et ajouté que Google ne l'augmente pas sur demande : il faut attendre qu'il se renouvelle.

Avant 1.7, une tâche qui atteignait la limite pouvait continuer à réessayer longtemps après. Depuis la version 1.7, RcloneView reconnaît la limite quotidienne de Google, arrête la tâche et affiche la boîte de dialogue **Google Drive daily upload limit reached**, qui explique que relancer la tâche plus tard ignore les fichiers déjà copiés.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Limite quotidienne d'envoi de 750 Go atteinte | L'erreur a commencé après un gros envoi ; les fichiers transférés sur les dernières 24 heures totalisent environ 750 Go ; RcloneView affiche **Google Drive daily upload limit reached** | Attendre jusqu'à 24 heures, puis relancer la même tâche (étapes 1–3). Pour une grande photothèque, la lancer une fois par jour (étape 4) |
| Limite de débit API sur l'ID client partagé de rclone | L'erreur apparaît tôt, à faible volume ; **Edit Remote** affiche l'avertissement sur l'ID client partagé de rclone | Créer votre propre ID client ([guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)), puis relancer la tâche |
| Le même compte Google envoie aussi depuis ailleurs | Un autre PC, Drive for desktop ou une sauvegarde de téléphone envoie vers le même compte le même jour | Les 750 Go sont par utilisateur : mettez en pause les autres envois ou comptez-les dans votre plan quotidien |
| Un seul fichier plus gros que le reste de la limite du jour | Une énorme vidéo ou archive dans la file | Seul le premier fichier qui dépasse la limite se termine ; laissez la tâche s'arrêter, la prochaine exécution reprend avec les fichiers restants |

## Corriger étape par étape

Les étapes suivent la tâche d'une photographe qui copie un dossier NAS de fichiers RAW vers Google Drive. Les libellés viennent de notre guide [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

### Étape 1 — Lire le message d'arrêt et noter l'heure

1. Quand la tâche s'arrête, lisez la boîte de dialogue. **Google Drive daily upload limit reached** confirme la cause 1 du tableau.
2. Notez l'heure. La limite se renouvelle sous 24 heures ; prévoyez donc la prochaine exécution demain à la même heure ou plus tard.
3. Ne relancez pas la tâche tout de suite. D'autres tentatives contre une limite épuisée ne déplacent aucune donnée.

Vous devriez maintenant voir la tâche arrêtée, avec les fichiers envoyés jusqu'ici déjà dans Google Drive.

### Étape 2 — Vérifier le réglage de nouvelles tentatives de la tâche

Depuis 1.7, le réglage de nouvelles tentatives relance réellement une tâche Sync ou Copy en échec. Cela aide pour les erreurs réseau brèves, pas pour la limite quotidienne ; gardez donc la valeur par défaut.

1. Ouvrez **Job Manager** dans l'onglet **Home**, sélectionnez la tâche et cliquez sur **Edit Job**.
2. Cliquez sur **Next** pour atteindre **Advanced Settings** et faites défiler jusqu'à **Error control**.
3. Laissez **Retry the entire operation if it fails this many times** vide pour utiliser la valeur par défaut de rclone, 3, ou saisissez un nombre.
4. Cliquez sur **Save**.

Vous devriez maintenant voir le champ comme sur la capture : vide, avec la valeur par défaut 3 de rclone en gris.

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Boîte de dialogue Sync de RcloneView sous macOS, étape Advanced Settings, avec Detect renamed files et Keep old versions désactivés et le champ Retry the entire operation if it fails this many times de Error control vide avec la valeur par défaut 3 de rclone" class="img-large img-center" />

### Étape 3 — Relancer la tâche une fois la limite renouvelée

1. Le lendemain, ouvrez **Job Manager**, sélectionnez la même tâche et cliquez sur **Dry run**.
2. Vérifiez l'aperçu : les fichiers déjà arrivés dans Google Drive ne sont pas listés pour la copie, seulement le reste.
3. Cliquez sur **Run** dans l'aperçu pour lancer exactement la tâche prévisualisée.

Vous devriez maintenant voir dans l'onglet **Transfer** le transfert reprendre là où la dernière exécution s'est arrêtée. Pour une photothèque de 2 To, cela fait trois ou quatre exécutions, une par jour.

### Étape 4 — Étaler une grande photothèque sur plusieurs jours avec une planification

Pour une archive de plusieurs téraoctets, laissez RcloneView lancer la tâche chaque nuit.

1. Dans **Job Manager**, sélectionnez la tâche et cliquez sur **Edit Job**, puis allez à l'étape **Scheduling**. Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) exécute les tâches enregistrées selon un horaire.
2. Activez **Enable schedule** et choisissez **Simple**.
3. Choisissez **Every day** et une heure où personne n'a besoin de la bande passante montante, par exemple 02:00.
4. Cliquez sur **Simulate** pour voir les prochaines exécutions, puis sur **Save**.

Vous devriez maintenant voir un calendrier des prochaines exécutions, comme sur la capture (prise sur une autre tâche, Summer Photos Backup).

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="Étape Scheduling de Edit Job dans RcloneView sous macOS avec Enable schedule activé, le mode Simple réglé sur Every day à 02:00 et le résultat de Simulate montrant un calendrier de trois mois et les dix prochaines exécutions" class="img-large img-center" />

Chaque exécution nocturne envoie jusqu'à atteindre la limite ou terminer, puis la nuit suivante continue. RcloneView doit être ouvert pour les tâches planifiées, qui s'exécutent depuis la fenêtre principale. Voir [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

Pas de PLUS ? Découpez plutôt la photothèque : une tâche enregistrée par dossier d'année (2023, 2024, 2025), chacune sous 750 Go, et lancez-en une par jour à la main.

<RvCta title="Terminer un envoi Google Drive sur plusieurs jours" subtitle="RcloneView s'arrête à la limite quotidienne d'envoi de Google au lieu de réessayer pendant des jours, et l'exécution suivante ignore les fichiers déjà copiés." bullets={["S'arrête avec une boîte de dialogue de limite quotidienne", "Dry Run montre ce qui reste", "Exécutions nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Vérifier que c'est corrigé

1. Ouvrez **Job Manager** et cliquez sur l'icône d'historique à côté de la tâche.
2. Regardez la dernière exécution dans Job History. Ses détails listent les **Changed Items** avec l'Action **Transferred**.
3. Quand une exécution n'a plus rien à copier, un **Dry run** de la tâche ne liste aucun fichier à transférer. Votre archive RAW existe maintenant deux fois : sur le NAS et dans Google Drive.

## L'éviter la prochaine fois

- **Prévoir le premier envoi.** Divisez la taille de la photothèque par environ 700 Go pour estimer le nombre de jours, et dites à vos clients ou à votre équipe quand la seconde copie sera complète.
- **Utiliser votre propre ID client.** Cela supprime la cause 2 du tableau ; suivez [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).
- **Être prévenu à la fin d'une exécution.** Les Email Notifications via votre propre serveur SMTP sont gratuites. Sans serveur SMTP, RcloneView Email Relay (PLUS) les envoie ; les e-mails des exécutions planifiées nécessitent Job Scheduling.
- **Garder des changements quotidiens réduits.** Après le premier envoi, les exécutions nocturnes ne copient que les nouvelles séances.

## Toujours bloqué ?

Si l'erreur apparaît à faible volume ou si la tâche ne s'arrête jamais avec la boîte de dialogue de limite quotidienne, collectez un journal :

1. Ouvrez Settings → **Embedded Rclone** et activez **Enable rclone Logging**.
2. Réglez **Log level** sur DEBUG.
3. Cliquez sur **Restart Embedded Rclone**.
4. Relancez la tâche jusqu'à ce que l'erreur apparaisse.
5. Cliquez sur **Open log folder**, puis envoyez le fichier à rcloneview@bdrive.com ou publiez-le, sans secrets, sur le [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Puis-je demander à Google d'augmenter la limite de 750 Go ?** Non. Dans le fil du forum, la réponse était que Google ne la modifie pas sur demande ; la limite se renouvelle simplement.

**Le téléchargement depuis Google Drive compte-t-il ?** La limite de 750 Go concerne l'envoi et la copie vers Drive. Télécharger vers votre NAS est l'autre sens et n'en fait pas partie.

## Ce qui est gratuit et ce qui nécessite PLUS

- Arrêt à la limite quotidienne d'envoi de Google Drive et fichiers copiés ignorés à l'exécution suivante : gratuit.
- **Retry the entire operation if it fails this many times**, Dry Run et Job History : gratuit.
- Email Notifications via votre propre serveur SMTP : gratuit. RcloneView Email Relay : PLUS.
- Job Scheduling (exécutions nocturnes) : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Réglez la tâche pour qu'elle s'exécute chaque nuit et laissez-la avancer dans l'archive ; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) couvre les options de planification et la vérification des exécutions planifiées.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

Si vous photographiez aussi avec votre téléphone, RcloneView Mobile parcourt et transfère gratuitement entre 68 clouds, et ajoute avec PLUS le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Lisez [comment RcloneView Mobile sauvegarde votre téléphone dans votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Sources :** [Aide Google Workspace Admin : Limites de stockage et d'importation](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [Forum rclone : Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**Guides associés :**

- [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Planification des tâches et exécution automatisée](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Google Drive lent ou en 403 avec rclone ? C'est probablement votre ID client](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Notifications de tâches par e-mail SMTP — restez informé de l'état de la synchronisation](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
