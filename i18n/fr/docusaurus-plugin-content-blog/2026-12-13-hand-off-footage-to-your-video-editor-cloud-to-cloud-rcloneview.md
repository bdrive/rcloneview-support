---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "Envoyer les rushes sur le Google Drive de votre monteur sans les télécharger d'abord — copie directe depuis Dropbox ou votre NAS"
authors:
  - jay
description: "Envoyez les rushes sur le Google Drive de votre monteur sans les télécharger d'abord : avec RcloneView, faites glisser les clips de Dropbox ou d'un Synology NAS directement dans le dossier partagé."
keywords:
  - envoyer les rushes sur le Google Drive du monteur vidéo sans les télécharger d'abord
  - envoyer de gros fichiers vidéo sur le Google Drive du monteur
  - copier Dropbox vers Google Drive sans téléchargement
  - partager des rushes avec un monteur vidéo
  - copier du NAS vers un dossier partagé Google Drive
  - Google Drive partagés avec moi envoi rclone
  - transfert de fichiers vidéo de cloud à cloud
  - limite quotidienne d'envoi de 750 Go Google Drive rushes
  - RcloneView glisser-déposer entre clouds
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Envoyer les rushes sur le Google Drive de votre monteur sans les télécharger d'abord — copie directe depuis Dropbox ou votre NAS

:::tip[Réponse rapide]

- Ajoutez dans RcloneView le dossier Google Drive partagé par le monteur comme distant, ouvrez votre Dropbox ou votre NAS dans l'autre volet et faites glisser les clips. RcloneView copie de distant à distant : pas d'aller-retour téléchargement local puis renvoi.
- Six étapes, sans terminal. Il vous faut : que le monteur ait partagé le dossier avec votre compte Google (avec accès en modification), vos identifiants Dropbox ou NAS, et RcloneView 1.7 ou ultérieur.
- La copie par glisser-déposer, l'onglet Transfer et l'arrêt à la limite quotidienne sont gratuits. Renvoyer un dossier « pour le monteur » à intervalles réguliers utilise Job Scheduling (PLUS).

:::

Le tournage est fini, les cartes des caméras A et B sont déjà déchargées sur Dropbox ou sur votre Synology NAS, et le monteur travaille dans son propre Google Drive. La méthode habituelle : télécharger 200 Go de clips sur un portable qui n'a pas la place, les renvoyer, et espérer que l'onglet du navigateur tienne toute la nuit.

<!-- truncate -->

## Avant de commencer

- **Un dossier partagé par le monteur.** Le partage se fait dans Google Drive, pas dans RcloneView : le monteur partage un dossier comme `Incoming – Episode 42` avec le compte Google auquel vous vous connecterez et vous donne l'accès **Editor** ([aide Google sur le partage](https://support.google.com/drive/answer/2494822)). Avec l'accès Viewer, vous voyez le dossier mais ne pouvez rien y copier.
- **Votre source.** Un compte Dropbox, ou un Synology NAS sur le même réseau avec WebDAV, SMB ou SFTP activé dans DSM.
- **RcloneView 1.7 ou ultérieur** sous Windows, macOS ou Linux. L'arrêt à la limite quotidienne décrit plus bas est arrivé avec la 1.7.
- **Temps.** La configuration prend quelques minutes. La copie elle-même dépend de votre bande passante montante : les données passent de la source à Google par la connexion de votre ordinateur, donc gardez l'ordinateur allumé jusqu'à ce que l'onglet Transfer affiche Success.

## Étape 1 — Connecter la source de vos rushes

1. Cliquez sur **+ New Remote**.
2. Pour Dropbox, choisissez **Dropbox** dans l'onglet **Provider**, passez **Options**, cliquez sur **Save** et connectez-vous sur la page du navigateur qui s'ouvre.
3. Pour un Synology NAS, laissez la détection automatique de RcloneView afficher le NAS, choisissez **WebDAV** (par défaut), puis saisissez l'URL, le port, ainsi que votre nom d'utilisateur et mot de passe DSM. Le [tutoriel Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) détaille chaque champ.

Vous devriez maintenant voir le nouveau distant dans un volet de l'Explorer, avec vos dossiers de rushes.

## Étape 2 — Ajouter le dossier du monteur comme distant « Shared with me »

Un dossier qui appartient à quelqu'un d'autre ne se trouve pas dans votre propre My Drive, donc un distant Google Drive normal ne l'affiche pas. Créez plutôt un second distant Google Drive qui lit votre liste « Shared with me ».

1. Cliquez sur **+ New Remote** et sélectionnez **Google Drive** dans l'onglet **Provider**.
2. Donnez-lui un nom reconnaissable, par exemple `editor-shared`.
3. Dans l'onglet **Options**, cliquez sur **Show advanced options**, trouvez `shared_with_me` et réglez-le sur **true**.
4. Cliquez sur **Save** et connectez-vous avec le compte Google avec lequel le monteur a partagé le dossier.

Vous devriez maintenant voir le dossier du monteur au premier niveau du nouveau distant. rclone documente cette option à la fois pour lister les éléments partagés et pour y copier ([documentation rclone Google Drive](https://rclone.org/drive/)). Le [guide Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) montre le même écran Advanced Options.

Si New Remote affiche un avis indiquant que l'ID client partagé de rclone peut être lent ou renvoyer 403, suivez **How to create your own client ID** avant d'envoyer une grosse tâche. Notre [guide de l'ID client personnel](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) le détaille pas à pas.

## Étape 3 — Ouvrir la source et la destination côte à côte

1. Dans le volet gauche, ouvrez votre distant Dropbox ou NAS et allez dans le dossier du tournage, par ex. `2026/Episode-42/RAW`.
2. Dans le volet droit, cliquez sur l'onglet **+**, sélectionnez `editor-shared` et ouvrez le dossier de réception du monteur.
3. Si les volets sont empilés dans le mauvais sens, changez-le via **Settings > Layout**.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView sous Windows avec deux volets de l'Explorer côte à côte : la racine d'un Google Drive à gauche et la liste de dossiers d'un second distant à droite" class="img-large img-center" />

Vous devriez maintenant voir vos clips d'un côté et le dossier (probablement vide) du monteur de l'autre.

## Étape 4 — Sélectionner les clips

1. Cliquez sur le premier clip, puis **Shift + Click** sur le dernier pour sélectionner une plage.
2. Utilisez **Ctrl + Click** pour ajouter ou retirer des fichiers isolés, comme une prise corrompue que vous ne voulez pas envoyer.
3. Pour vérifier le total avant de vous lancer, faites un clic droit sur la sélection et choisissez **Get Size**.

Vous devriez maintenant voir les fichiers sélectionnés en surbrillance et, après **Get Size**, le total que recevra le monteur.

## Étape 5 — Les faire glisser dans le dossier du monteur

1. Faites glisser la sélection depuis le volet gauche et déposez-la sur le volet droit.
2. Faire glisser entre deux distants différents est toujours une **Copy** : rien n'est supprimé de Dropbox ni du NAS.
3. Confirmez la boîte de dialogue qui demande si vous voulez vraiment copier les éléments dans le dossier cible.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Boîte de confirmation dans RcloneView indiquant Are you sure you want to copy 6 items to 2025 Summer? avec la case Confirm drag and drop cochée" class="img-large img-center" />

Vous devriez maintenant voir une nouvelle ligne Copy dans l'onglet **Transfer** en bas de la fenêtre. Pour éviter la boîte de dialogue la prochaine fois, décochez **Confirm drag and drop** ; vous pourrez la réactiver dans **Settings > General settings**.

## Étape 6 — Surveiller l'onglet Transfer

L'onglet **Transfer** affiche la progression, la vitesse, le nombre de fichiers et la taille de la copie, ainsi qu'un ✕ pour l'annuler. Des enregistrements d'une heure de quelques gigaoctets chacun prennent du temps, laissez tourner. Si vous annulez par erreur un transfert de l'explorateur, il obtient un bouton **Retry**.

## Vérifier que cela a fonctionné

1. Dans l'onglet **Transfer**, attendez que la ligne Copy affiche **Success** et 100 %.
2. Appuyez sur F5 (Cmd+R sur Mac) dans le volet droit pour recharger le dossier du monteur.
3. Sélectionnez-y les clips copiés, faites un clic droit, choisissez **Get Size** et comparez le total avec le chiffre noté à l'étape 4.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Après une copie par glisser-déposer dans RcloneView : le volet de destination liste les photos copiées et l'onglet Transfer montre une tâche Copy à Success 100 % avec une ligne par fichier" class="img-large img-center" />

Quand les tailles correspondent, prévenez le monteur. Il ouvre le dossier dans son propre Google Drive comme d'habitude ; il n'a pas besoin de RcloneView.

<RvCta title="Remettre les rushes de cloud à cloud" subtitle="Copiez des clips depuis Dropbox ou votre NAS vers le dossier Google Drive partagé d'un monteur en les faisant glisser entre deux volets." bullets={["Glisser entre distants copie, ne déplace jamais", "S'arrête proprement à la limite quotidienne d'envoi de Google", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## La limite quotidienne d'envoi de Google Drive

Google permet à chaque utilisateur d'envoyer et de copier 750 Go vers Drive en 24 heures, en décembre 2026 ([limites de Google Drive](https://support.google.com/a/answer/172541)). La limite s'applique au compte qui effectue la copie, c'est-à-dire le vôtre. Une saison entière de rushes 6K peut la dépasser.

Depuis la version 1.7, RcloneView arrête la tâche à ce moment-là avec « Google Drive daily upload limit reached » au lieu de réessayer pendant des jours. Relancez la même copie après le renouvellement de la limite : les fichiers déjà copiés sont ignorés et seul le reste est envoyé. Aucun réglage ne contourne la limite, alors prévoyez les grosses remises sur deux jours. Notre article sur la [limite de 750 Go](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) donne les détails.

## Aller plus loin

Si vous envoyez de nouveaux éléments au monteur tous les quelques jours, déposez-les dans un dossier `to-editor` sur le NAS et faites de la remise une tâche Copy enregistrée de ce dossier vers `editor-shared` ([Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Exécuter à la main une tâche enregistrée est gratuit, et un **Dry Run** montre d'abord ce qui serait copié. **Job Scheduling** (PLUS — inclus dans l'essai gratuit de 14 jours) l'exécute ensuite toutes les heures ou chaque nuit tout seul, et **Email Notifications** peut vous prévenir quand c'est terminé : avec votre propre serveur SMTP, c'est gratuit, et RcloneView Email Relay (PLUS) ne nécessite aucune configuration de messagerie.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Le dossier du monteur n'apparaît pas dans `editor-shared` | `shared_with_me` n'est pas réglé sur le distant, ou vous vous êtes connecté avec un autre compte Google que celui avec lequel le monteur a partagé | Modifiez le distant, réglez `shared_with_me` sur **true** et réauthentifiez-vous avec le bon compte |
| Le dossier s'affiche, mais les fichiers échouent dans l'onglet Transfer | Vous n'avez que l'accès Viewer | Demandez au monteur de passer votre accès à Editor dans Google Drive, puis refaites le glisser |
| « Google Drive daily upload limit reached » | Vous avez atteint le quota quotidien de 750 Go par utilisateur | Attendez le renouvellement puis relancez la copie ; les fichiers copiés sont ignorés ([détails](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Listage lent ou erreurs 403 sur Google Drive | Le distant utilise l'ID client partagé de rclone | Créez votre propre ID client ([guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| **Sign-in failed** sur le distant NAS | Le NAS a refusé le mot de passe ; RcloneView cesse de réessayer pour éviter un blocage d'IP | Cliquez sur **Edit Remote**, corrigez le mot de passe, puis **Retry** ([erreurs de connexion NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## FAQ

**Dois-je d'abord télécharger les clips sur mon ordinateur ?** Non. RcloneView copie d'un distant à l'autre en une seule étape. Les données passent par la connexion Internet de votre ordinateur, pas par un serveur tiers, donc gardez l'ordinateur en ligne jusqu'à la fin de la copie.

**Le monteur a-t-il besoin d'un compte RcloneView ou de l'application ?** Non. Il partage un dossier depuis Google Drive et y travaille comme d'habitude.

**Puis-je envoyer depuis Dropbox et le NAS en une fois ?** Faites deux glisser-déposer, un par source. Les deux copies apparaissent comme des lignes distinctes dans l'onglet Transfer.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajout de distants, Explorer à deux volets et copie par glisser-déposer entre distants : gratuit
- Onglet Transfer, Retry sur les transferts annulés et arrêt à la limite quotidienne : gratuit
- Tâches Copy enregistrées lancées à la main, et Dry Run : gratuit
- Job Scheduling : PLUS
- Email Notifications : gratuit avec votre propre serveur SMTP ; RcloneView Email Relay est PLUS

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Pour une remise récurrente, enregistrez la copie comme tâche avec [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs). Vous tournez des plans de coupe au téléphone ? RcloneView Mobile vous permet de parcourir et transférer entre 68 clouds gratuitement, et ajoute le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace avec PLUS : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — voir [RcloneView Mobile pour votre téléphone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Limites de stockage et d'envoi de Google Drive](https://support.google.com/a/answer/172541) · [Partager des fichiers depuis Google Drive](https://support.google.com/drive/answer/2494822) · [Backend Google Drive de rclone (`shared_with_me`)](https://rclone.org/drive/)

---

**Guides associés :**

- [Gestion de fichiers avec RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Intégration facile d'un Synology NAS avec RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Sauvegarder chaque nuit les rushes de votre chaîne YouTube sur Backblaze B2 ou Wasabi](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Gérer « Partagés avec moi » de Google Drive — synchroniser et sauvegarder avec RcloneView](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [La limite quotidienne d'envoi de Google Drive expliquée](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
