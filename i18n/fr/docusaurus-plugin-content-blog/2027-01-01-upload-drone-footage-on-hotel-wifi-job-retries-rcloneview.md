---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "Envoyer des images de drone ou de GoPro sur le Wi-Fi de l'hôtel ? Laissez la tâche réessayer toute seule"
authors:
  - robin
description: "Envoyez vos images de drone ou de GoPro sur le Wi-Fi de l'hôtel avec une tâche Copy de RcloneView qui réessaie seule après une coupure. Réglez essais, attente et second cloud."
keywords:
  - envoyer des images de drone ou de GoPro sur le Wi-Fi de l'hôtel
  - envoyer des vidéos de drone vers Google Drive
  - envoyer des vidéos GoPro dans le cloud en voyage
  - l'envoi échoue sans cesse sur le Wi-Fi de l'hôtel
  - relancer automatiquement un envoi cloud échoué
  - rclone retries-sleep GUI
  - sauvegarder une carte SD sur SSD et dans le cloud
  - méthode de sauvegarde des vidéos de voyage
  - copier des rushes vers Google Drive et OneDrive
  - nouvelles tentatives des tâches RcloneView
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Envoyer des images de drone ou de GoPro sur le Wi-Fi de l'hôtel ? Laissez la tâche réessayer toute seule

:::tip[Réponse rapide]

- Envoyez avec une tâche Copy enregistrée au lieu de faire glisser les fichiers. Dans RcloneView 1.7 ou version ultérieure, une tâche qui échoue se relance toute seule, ignore les clips déjà copiés et envoie le reste.
- 5 étapes, sans terminal : carte vers SSD, connexion au cloud, création de la tâche Copy, réglage des tentatives et de l'attente entre elles, exécution. Préparez un SSD portable et vos identifiants cloud.
- Les tâches Copy, les nouvelles tentatives, une seconde destination cloud, Dry Run et Job History sont gratuits. Démarrer l'envoi à une heure fixe nécessite Job Scheduling (PLUS).

:::

Vous revenez d'une journée de vol avec des cartes pleines, un ordinateur portable et une connexion qui tombe dès que le bâtiment se remplit. Vous lancez l'envoi, allez dormir, et découvrez au réveil une tâche qui a échoué au bout d'une heure. Pendant ce temps, le tournage de demain a besoin de ces cartes vides.

<!-- truncate -->

## Ce qui est nouveau

Depuis la version 1.7, RcloneView sous Windows, macOS et Linux relance de lui-même une tâche Sync ou Copy qui a échoué. Le réglage s'appelle **Retry the entire operation if it fails this many times**, et il s'applique même si vous n'y touchez jamais, avec une valeur par défaut de 3. Pendant que la tâche attend la tentative suivante, elle affiche `Retrying in {n}s`.

Le champ existait dans les versions antérieures mais n'y faisait rien ; commencez donc par mettre à jour. Les nouvelles tentatives ne s'appliquent pas à la synchronisation bidirectionnelle.

Chaque tentative ignore les clips arrivés en entier. Un clip interrompu est renvoyé depuis le début, pas depuis l'endroit où il s'est arrêté.

## Avant de commencer

- **RcloneView 1.7 ou version ultérieure** sur l'ordinateur portable.
- **Un SSD portable** avec assez de place pour les images du jour, et un lecteur de cartes.
- **Un compte Google Drive ou OneDrive** avec suffisamment d'espace libre. Connectez-le avant le voyage si possible.
- **Le secteur et pas de veille.** Un ordinateur en veille n'envoie rien ; branchez-le et désactivez la mise en veille automatique pour la nuit.

Ne formatez aucune carte tant que l'étape 1 n'est pas vérifiée.

## Étape 1 — Copier la carte sur le SSD et vérifier

1. Insérez la carte et branchez le SSD. Dans RcloneView, ouvrez le dossier d'images de la carte dans le volet de gauche.
2. Dans le volet de droite, ouvrez le SSD et créez un dossier pour la journée, par exemple `Footage/2027-01-01-coast`.
3. Sélectionnez les clips à gauche, faites un clic droit et choisissez **Copy**, puis faites un clic droit dans le volet de droite et choisissez **Paste**. Ne les faites pas glisser : la carte et le SSD appartiennent tous deux à votre disque local, et un glisser-déposer au sein d'un même stockage déplace les fichiers hors de la carte.
4. Quand l'onglet **Transfer** indique que la copie est terminée, cliquez sur **Compare** dans l'onglet **Home**. L'option **Use hashes for comparison** vérifie le contenu plutôt que la taille.
5. Activez **Show left-only files** et **Show different files**.

La liste ne devrait maintenant contenir aucun fichier, ce qui signifie que tous les clips de la carte sont sur le SSD. Sur un Mac, si le SSD n'apparaît pas, allez dans `/Volumes` ([guide](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Étape 2 — Connecter Google Drive ou OneDrive

1. Dans l'onglet **Remote**, cliquez sur **New Remote** et sélectionnez **Google Drive** ou **Microsoft OneDrive**.
2. Saisissez un nom, comme `TripDrive`, et enregistrez.
3. Connectez-vous sur la page qui s'ouvre dans votre navigateur et autorisez l'accès.

Vous devriez maintenant voir les dossiers du cloud dans un volet de l'explorateur. Le [guide de connexion automatique](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) donne les détails.

Pour Google Drive, RcloneView affiche un avertissement si le distant n'a pas son propre identifiant client, car celui que rclone partage peut être lent ou renvoyer une erreur 403. Avant le voyage, [créez le vôtre](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Étape 3 — Créer la tâche Copy

Choisissez **Copy**, pas **Sync**. Sync aligne la destination sur la source ; une fois le SSD vidé pour le prochain voyage, un Sync supprimerait donc les mêmes clips du cloud. Copy ne fait qu'ajouter et mettre à jour.

1. Ouvrez à gauche le dossier `Footage` du SSD et à droite le dossier cloud du voyage. La même tâche prendra ainsi aussi les images de demain.
2. Dans l'onglet **Home**, cliquez sur **Copy**.
3. Sous **Configure Storage**, vérifiez **Source** et **Destination**.
4. Facultatif : cliquez sur **Add Destination** et choisissez un dossier dans un second cloud. C'est gratuit, mais chaque clip est alors envoyé une fois par cloud. Sur une connexion faible, terminez d'abord un cloud et ajoutez l'autre à la maison.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Boîte de dialogue Sync de RcloneView sous Windows à l'étape 1 Configure Storage, avec les lignes Source et Destination, les boutons de dossier et le bouton Add Destination" class="img-large img-center" />

La capture montre la boîte de dialogue Sync avec deux dossiers cloud. Dans votre tâche Copy, **Source** est le dossier du SSD.

## Étape 4 — Régler les tentatives et l'attente

1. Cliquez sur **Next** pour ouvrir **Advanced Settings** et descendez jusqu'à **Error control**.
2. Dans **Retry the entire operation if it fails this many times**, saisissez `10` pour une nuit de mauvais Wi-Fi. Un champ vide utilise la valeur par défaut de rclone, 3.
3. Dans **Custom Flags**, ajoutez une pause entre les tentatives :

```
--retries-sleep 2m
```

4. Plus haut sur la même page, abaissez **Number of file transfers** à `1` ou `2`. Moins de clips sont alors en cours d'envoi quand la connexion tombe, et moins de clips recommencent.
5. Cliquez sur **Save to Jobs** et nommez la tâche, par exemple `trip-upload` (lettres, chiffres, `-` et `_` uniquement).

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Advanced Settings de RcloneView sous macOS, défilé jusqu'à Error control, avec le champ Retry the entire operation if it fails this many times affichant la valeur par défaut 3 de rclone et la zone Custom Flags en dessous" class="img-large img-center" />

Par défaut, rclone ne laisse aucun délai entre les tentatives ([documentation rclone](https://rclone.org/docs/#retries-int), en janvier 2027) ; une courte coupure peut donc les épuiser toutes d'un coup. Deux minutes laissent à la connexion le temps de revenir.

Vous devriez maintenant voir `trip-upload` dans **Job Manager**. Les autres champs sont expliqués dans [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Étape 5 — Prévisualiser, lancer et laisser faire

1. Dans **Job Manager**, sélectionnez la tâche et cliquez sur **Dry run**. L'aperçu liste les clips qui seraient copiés ; un mauvais dossier se voit donc maintenant et non au matin.
2. Cliquez sur **Run** dans l'aperçu.
3. Ouvrez l'onglet **Transfer** en bas et vérifiez que le premier clip avance.

Vous devriez maintenant voir la progression, le nombre de fichiers et la taille. Après une tentative échouée, la tâche indique `Retrying in {n}s`. N'y touchez pas : le ✕ à côté annule toute l'exécution.

## Vérifier que cela a fonctionné

1. Le matin, ouvrez **Job Manager** et cliquez sur l'icône **History** à côté de la tâche. **Status** devrait être **Completed**.
2. Ouvrez les détails de l'exécution. **Changed Items** liste chaque clip comme **Transferred** ou **Failed**.
3. Si l'état est **Errored**, relancez la tâche. Les clips déjà présents dans le cloud sont ignorés.
4. Pour une dernière vérification, ouvrez côte à côte le dossier du SSD et celui du cloud, puis cliquez sur **Compare**. L'absence de fichiers présents seulement à gauche ou différents signifie que l'envoi est complet.

Les images du jour sont maintenant sur le SSD et dans le cloud, et la carte peut être formatée.

<RvCta title="Laissez un envoi échoué réessayer tout seul" subtitle="RcloneView relance une tâche Copy échouée après une coupure du Wi-Fi et ignore les clips déjà arrivés." bullets={["Les nouvelles tentatives fonctionnent à partir de la 1.7", "Deux clouds avec une seule tâche Copy", "Job Scheduling pour les envois de nuit (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

- **Démarrer quand le réseau est calme.** Avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), cliquez sur **Edit Job**, allez à l'étape **Scheduling**, activez **Enable schedule**, choisissez **Simple** et **Every day**, puis une heure creuse. RcloneView doit être en cours d'exécution à ce moment-là. Voir le [guide de planification](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Recevoir le résultat sur votre téléphone.** Remote Control (PLUS) envoie des messages d'état des tâches vers Telegram, Slack ou Discord. Voir le [guide Telegram](https://rcloneview.com/support/tutorials/telegram-remote-control).

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Toutes les tentatives échouent en quelques minutes | Le Wi-Fi vous demande de vous reconnecter sur sa page web | Ouvrez un navigateur, connectez-vous, puis relancez la tâche |
| La tâche se termine en **Errored** malgré les tentatives réglées | La coupure a duré plus longtemps que toutes les tentatives et pauses réunies | Augmentez le nombre de tentatives ou `--retries-sleep`, puis relancez |
| Le même gros clip recommence à chaque fois | La connexion ne tient jamais assez longtemps pour ce fichier | Réglez **Number of file transfers** sur `1`, ou gardez ce clip pour une meilleure connexion |
| « Google Drive daily upload limit reached » | Google autorise 750 Go d'envois par utilisateur en 24 heures ([Google](https://support.google.com/a/answer/172541), en janvier 2027) | RcloneView arrête la tâche. Relancez-la [une fois la limite réinitialisée](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |

## FAQ

**Puis-je formater la carte une fois les clips sur le SSD ?** Oui, mais le SSD est alors votre seule copie jusqu'à la fin de l'envoi. Si vous avez des cartes de rechange, utilisez-en une neuve le lendemain et gardez la carte pleine jusqu'à ce que la tâche affiche **Completed**.

## Ce qui est gratuit et ce qui nécessite PLUS

- Tâches Copy, nouvelles tentatives et options personnalisées : gratuit
- Une seconde destination dans la même tâche (1:N) : gratuit
- Dry Run, Job History et Folder Compare : gratuit
- Job Scheduling : PLUS
- Remote Control (Telegram, Slack, Discord) : PLUS

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les images dans le cloud, vous pouvez [les envoyer sur le Google Drive de votre monteur](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview) sans les télécharger à nouveau.

Pour les clips récupérés sur votre téléphone, il y a RcloneView Mobile : la version gratuite permet de parcourir et de transférer dans 68 clouds, et PLUS ajoute le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace. Découvrez [ce que fait l'application](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) ou obtenez-la sur [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [documentation rclone : retries](https://rclone.org/docs/#retries-int) · [Aide Administrateur Google Workspace : limites de stockage et d'envoi](https://support.google.com/a/answer/172541)

---

**Guides associés :**

- [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Exécuter et gérer les tâches](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Envoyer les rushes sur le Google Drive de votre monteur sans les télécharger d'abord](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Sauvegarder chaque nuit les rushes de votre chaîne YouTube vers Backblaze B2 ou Wasabi](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Alternative à l'abonnement GoPro : sauvegarder les clips de votre téléphone dans votre propre cloud](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
