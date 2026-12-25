---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Synchroniser automatiquement un dossier Android vers le cloud selon un planning — OneDrive, Google Drive ou votre NAS"
authors:
  - steve
description: "Synchroniser automatiquement un dossier Android vers le cloud selon un planning : configurez dans RcloneView Mobile une tâche quotidienne ou hebdomadaire vers OneDrive, Google Drive ou votre NAS."
keywords:
  - Synchroniser automatiquement un dossier Android vers le cloud selon un planning
  - synchroniser un dossier Android avec le cloud
  - synchroniser automatiquement un dossier Android vers OneDrive
  - synchroniser automatiquement un dossier Android vers Google Drive
  - synchroniser un dossier du téléphone vers un NAS Synology
  - synchronisation planifiée de dossiers Android
  - sauvegarde automatique quotidienne d'un dossier Android
  - rclone sync sur Android
  - autorisation Alarmes et rappels Android
  - tâche de synchronisation RcloneView Mobile
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synchroniser automatiquement un dossier Android vers le cloud selon un planning — OneDrive, Google Drive ou votre NAS

:::tip[Réponse rapide]

- Dans RcloneView Mobile, créez une tâche Sync (PLUS) depuis un dossier de **My device** vers votre cloud, puis réglez **When to run?** sur **Run automatically** (PLUS), chaque jour ou chaque semaine à l'heure de votre choix.
- Six étapes. Android doit autoriser trois choses : « All files access », « Alarms & reminders » et une utilisation de la batterie qui n'est pas « Restricted ».
- Connecter le cloud et envoyer des fichiers à la main est gratuit. Les tâches Sync et leur planning nécessitent PLUS.
- Obtenir l'application : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

Vos enregistrements vocaux, reçus numérisés ou exports d'applications s'accumulent dans un dossier de votre téléphone Android. La sauvegarde de la galerie les ignore, car ce ne sont pas des photos. Vous voulez ce dossier dans votre propre cloud chaque nuit, sans faire tourner de serveur et sans avoir à y penser.

<!-- truncate -->

## Avant de commencer

- Un téléphone sous Android 7.0 ou version ultérieure, et RcloneView Mobile 1.2.0 ou version ultérieure.
- Un compte OneDrive ou Google Drive, ou un NAS qui propose SMB, SFTP ou WebDAV.
- Une licence PLUS. C'est la même licence que pour RcloneView Desktop.
- Le nom du dossier, par exemple `Recordings` ou `Documents/Receipts`.
- Une heure où le téléphone est généralement allumé, à la maison et en charge. Les exemples utilisent 22:00.

Pour votre pellicule, utilisez plutôt Media Backup (PLUS). Cette fonction est faite pour les photos et vidéos et ne demande pas de tâche de dossier : [Sauvegarder les photos Android sur OneDrive](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview).

## Configuration

### Étape 1 — Installer l'application et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile). C'est le nom de RcloneView Mobile dans la boutique.
2. Ouvrez **Settings**, puis License Management, et touchez **Register license**. Saisissez votre e-mail et la clé de 16 caractères.
3. Si RcloneView Desktop a déjà PLUS, utilisez plutôt **Import QR from desktop**. La licence et vos connexions cloud arrivent ensemble, et vous pouvez sauter l'étape 2.

Vous devez maintenant voir l'état de votre licence dans **Settings**.

### Étape 2 — Ajouter le cloud

1. Dans l'onglet **Home**, touchez **+** pour ouvrir **Add a cloud**.
2. Choisissez où le dossier doit aller :
   - **OneDrive ou Google Drive :** touchez la carte, donnez-lui un nom et connectez-vous sur la page qui s'ouvre dans l'application.
   - **NAS :** sous « File Servers », touchez SMB, SFTP ou WebDAV et saisissez l'adresse, l'utilisateur et le mot de passe. [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) et [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) expliquent la signification de chaque champ.

Vous devez maintenant voir le cloud sous « My clouds ». Touchez-le une fois pour vérifier que ses dossiers se chargent.

### Étape 3 — Donner à l'application l'accès à votre dossier

1. Dans **Home**, touchez **My device**.
2. Quand l'application demande « All files access », continuez vers la page des paramètres Android et activez l'accès pour RcloneView.
3. Revenez en arrière et trouvez votre dossier.

Vous devez maintenant voir le stockage partagé du téléphone, avec des dossiers comme Documents et Download. Sans cette autorisation, une tâche ne peut pas lire un dossier du téléphone.

## Créer la tâche planifiée

### Étape 4 — Choisir la source, la destination et l'opération

1. Ouvrez l'onglet **Sync** et touchez **+**. Les écrans **New Sync job** (PLUS) s'ouvrent.
2. **Choisir la source :** touchez **My device** et ouvrez le dossier, par exemple `Recordings`.
3. **Choisir la destination :** touchez votre cloud et ouvrez un dossier créé pour cette tâche, par exemple `Phone/Recordings`.
4. **Choisir l'opération :** prenez **Backup**.

Les deux opérations traitent les suppressions différemment :

| | Backup | Sync |
|---|---|---|
| Fichiers nouveaux et modifiés sur le téléphone | Copiés vers le cloud | Copiés vers le cloud |
| Fichiers que vous supprimez sur le téléphone | Restent dans le cloud | **Supprimés du cloud** |
| À choisir quand | Vous voulez vider le téléphone plus tard et garder les fichiers | Le dossier du cloud doit correspondre exactement au téléphone |

Personne ne surveille une tâche automatique : **Backup** est donc le choix le plus sûr. Les deux vont dans un seul sens, de la source vers la destination. L'application n'a pas de synchronisation bidirectionnelle.

### Étape 5 — Définir le planning

1. Sous **When to run?**, touchez **Run automatically** (PLUS). « Notify me » n'est qu'un rappel que vous touchez pour lancer la tâche.
2. Choisissez **Daily** ou **Weekly**, puis réglez l'heure.
3. Touchez **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="New Sync job dans RcloneView Mobile, étape 4 sur 5, When to run, avec Manual only, Notify me et Run automatically ; Run automatically est sélectionné avec Daily et 22:00" class="img-phone img-center" />

4. Dans **Conditions + name**, saisissez un nom de tâche comme `Recordings nightly`.
5. Laissez **Wi-Fi only** activé pour éviter les données mobiles. Activez **Only when charging** si le téléphone est en charge à cette heure.
6. Lisez le **Summary** : l'opération, la source, la destination et l'heure. Touchez **Create job**.

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile, étape 5 sur 5, Conditions + name, avec un nom de tâche, Wi-Fi only activé, Only when charging désactivé et un résumé indiquant Backup et Auto, Daily at 22:00" class="img-phone img-center" />

Vous devez maintenant voir la tâche dans l'onglet **Sync**. Les captures ont été prises sur un iPhone avec des serveurs de démonstration comme source et destination ; chez vous s'affichent **My device** et votre cloud.

### Étape 6 — Laisser Android la démarrer à l'heure

Les deux réglages ci-dessous déterminent si la tâche démarre d'elle-même ou reste silencieuse.

1. **Alarms & reminders.** Autorisez-le pour RcloneView. En décembre 2026, la documentation d'Android situe l'interrupteur dans [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms). Il a été introduit avec Android 12 et, depuis Android 14, il est désactivé par défaut pour la plupart des applications nouvellement installées. Sans lui, vous recevez une notification avec **Run** au lieu d'une exécution automatique.
2. **Utilisation de la batterie.** Ouvrez les réglages de batterie de l'application et vérifiez qu'elle n'est pas sur **Restricted**. En décembre 2026, la [documentation d'Android](https://developer.android.com/topic/performance/background-optimization) indique que ce réglage « empêche totalement une application de s'exécuter en arrière-plan ».

Les noms des menus varient selon le fabricant. Si vous ne trouvez pas une page, cherchez son nom dans les paramètres du téléphone.

## Vérifier que tout a fonctionné

N'attendez pas 22:00 pour le savoir.

1. Dans l'onglet **Sync**, ouvrez la tâche et utilisez **Preview changes**. Les onglets ADD, UPDATE et DELETE listent ce qui se passerait. Pour un **Backup**, DELETE doit être vide.
2. Lancez la tâche maintenant. Vous pouvez quitter l'application ; la tâche continue.
3. Ouvrez le dossier de destination dans **Home** et cherchez vos fichiers.
4. Le lendemain matin, ouvrez **Run history**. L'exécution de la nuit doit figurer sous Success, et vous devez avoir une notification avec le résultat.

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="Onglet Sync de RcloneView Mobile avec Next auto run à 22:00 et deux tâches, l'une marquée Backup avec Auto, Daily at 22:00 et l'autre marquée Sync avec Manual" class="img-phone img-center" />

La carte « Next auto run », en haut de l'onglet **Sync**, indique quelle tâche démarre ensuite et quand.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Tenir compte des limites

- **Une exécution manquée n'est pas rattrapée.** Si le téléphone était éteint à 22:00, la tâche attend sa prochaine heure planifiée. Lancez-la à la main si vous ne pouvez pas attendre.
- **Six heures par jour.** En décembre 2026, [Android 15 et versions ultérieures](https://developer.android.com/develop/background-work/services/fgs/timeout) laissent ce type de transfert en arrière-plan fonctionner 6 heures sur 24. L'application signale ensuite « Stopped at the system's daily limit (6 hours) ». Faites une très grosse première copie à la main, sur plusieurs soirées si besoin. Les fichiers déjà arrivés et inchangés sont ignorés la fois suivante.
- **Tout le dossier part.** Il n'y a pas de filtres sur le téléphone : faites donc pointer la tâche vers un dossier qui ne contient que ce que vous voulez.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Une notification avec **Run** apparaît, mais rien n'a été exécuté | « Alarms & reminders » n'est pas autorisé | Activez-le (étape 6) |
| Rien ne se passe à l'heure prévue | L'utilisation de la batterie est « Restricted », ou le téléphone était éteint | Changez le réglage de batterie ; lancez la tâche une fois à la main |
| Le dossier source ne peut pas être lu | « All files access » est désactivé | Activez-le (étape 3) et relancez |
| « Stopped at the system's daily limit (6 hours) » | Trop de données pour une journée | Relancez le lendemain, ou répartissez le dossier en deux tâches |
| La tâche NAS échoue hors de chez vous | L'adresse du NAS ne fonctionne que sur votre réseau domestique | Choisissez une heure où vous êtes à la maison |
| « Re-authenticate » apparaît sur le cloud | La connexion a expiré | Touchez-le et reconnectez-vous |

## FAQ

**Est-ce que cela fonctionne pareil sur iPhone ?** Non. Sur iPhone, iOS décide du moment où une tâche automatique s'exécute : il n'y a donc pas d'heure exacte, et si elle ne peut pas s'exécuter dans l'heure, vous recevez une notification à toucher. « My device » n'y désigne que le dossier propre à l'application.

**Une seule tâche peut-elle envoyer le dossier vers deux clouds ?** Créez deux tâches avec la même source, une par cloud, et donnez-leur des heures différentes.

**Mes fichiers passent-ils par votre serveur ?** Non. L'application communique directement avec votre cloud ou votre NAS, quel que soit celui de ses 68 clouds que vous utilisez, et il n'y a pas de compte RcloneView.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter des clouds, à la main ou par QR depuis RcloneView Desktop : gratuit.
- Parcourir **My device** et vos clouds, et envoyer des fichiers à la main : gratuit.
- L'onglet **Transfers** avec **Retry** : gratuit.
- Tâches Sync, **Preview changes** et **Run automatically** : PLUS.
- Media Backup : PLUS.

Sur Android, activez PLUS avec une clé de licence ou par import QR depuis RcloneView Desktop. Sur iPhone, c'est un achat intégré. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Un dossier quitte désormais le téléphone chaque nuit. Faites de même pour vos photos : [Sauvegarder automatiquement les photos Android sur un NAS Synology](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview). Si vous utilisez aussi RcloneView Desktop, un seul QR importe tous ses distants sur le téléphone, et une seule licence PLUS couvre les deux applications.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Android : la planification d'alarmes exactes est refusée par défaut](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android : optimisation en arrière-plan](https://developer.android.com/topic/performance/background-optimization) · [Android : délais d'expiration des services de premier plan](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**Guides associés :**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Intégrer facilement un NAS Synology avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Sauvegarder automatiquement les photos Android sur un NAS Synology (sans Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Envoyer photos et fichiers du téléphone vers un NAS ou un bucket S3 (gratuit)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy, Sync ou Move : lequel supprime des fichiers ? (Les bases de la sauvegarde cloud)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
