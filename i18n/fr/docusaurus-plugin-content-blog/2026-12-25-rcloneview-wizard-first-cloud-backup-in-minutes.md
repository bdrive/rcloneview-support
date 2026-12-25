---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone pour débutants : votre première sauvegarde cloud en quelques minutes avec le Wizard — étape par étape dans RcloneView"
authors:
  - jay
description: "rclone pour débutants : utilisez le Wizard de RcloneView pour connecter Google Drive ou OneDrive, prévisualiser la copie et lancer votre première sauvegarde cloud sans terminal."
keywords:
  - "rclone pour débutants : votre première sauvegarde cloud en quelques minutes avec le Wizard"
  - rclone pour débutants
  - première sauvegarde cloud
  - interface graphique rclone pour débutants
  - rclone sans ligne de commande
  - sauvegarder le dossier Documents sur Google Drive
  - sauvegarder son PC sur OneDrive
  - assistant de configuration rclone
  - RcloneView Wizard
  - aperçu dry run rclone
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone pour débutants : votre première sauvegarde cloud en quelques minutes avec le Wizard — étape par étape dans RcloneView

:::tip[Réponse rapide]

- Ouvrez **Wizard** dans l'onglet **Home**, choisissez **Backup**, connectez-vous à Google Drive ou OneDrive dans votre navigateur, choisissez un dossier et une destination, lisez l'aperçu, puis lancez.
- Six étapes, sans terminal. Gardez sous la main le mot de passe de votre compte cloud et pensez à un dossier. rclone est fourni avec RcloneView, il n'y a donc rien d'autre à installer.
- Le Wizard, l'aperçu et les exécutions répétées sont gratuits. Exécuter la sauvegarde selon un planning relève de Job Scheduling (PLUS).

:::

Vos documents se trouvent sur un seul ordinateur, et vous avez lu que rclone peut les copier vers des dizaines de clouds. Puis vous avez ouvert le manuel. En juin 2026, une personne utilisant Linux [a écrit sur le forum rclone](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) n'avoir réussi à faire fonctionner rclone qu'après deux tentatives infructueuses. Ce guide sauvegarde d'abord un vrai dossier et laisse les options pour plus tard.

<!-- truncate -->

## Nouveautés

Le Wizard est une configuration guidée qui vous mène d'une application vide à une tâche terminée. Il est présent dans RcloneView 1.5 et versions ultérieures sur Windows, macOS et Linux, et s'ouvre de lui-même au premier démarrage de l'application. Les démos interactives sont arrivées avec la version 1.6. À partir de la 1.7, vous pouvez aussi lancer une tâche enregistrée directement depuis son aperçu Dry run.

Six opérations sont proposées : **Mount**, **Secure Your Cloud (Crypt)**, **Backup**, **Sync**, **Compare** et **Browse**. Ce guide utilise **Backup**, une copie à sens unique. Vos originaux restent où ils sont, et rien n'est supprimé à la destination.

## Avant de commencer

- RcloneView 1.7 ou version ultérieure, depuis la [page de téléchargement](https://rcloneview.com/src/download.html).
- Un compte Google Drive ou OneDrive avec assez d'espace libre.
- Un dossier à sauvegarder. Commencez petit, par exemple avec `Documents/Taxes`.
- Un autre emplacement pour la copie. Si votre dossier Documents est déjà synchronisé avec OneDrive, envoyez cette sauvegarde vers Google Drive.

Le premier écran du Wizard annonce « takes about 3 minutes ». Il s'agit de la configuration ; l'envoi lui-même dépend de votre dossier et de votre connexion.

## Étape 1 — Ouvrir le Wizard et choisir Backup

1. Démarrez RcloneView. Si le Wizard n'est pas déjà ouvert, cliquez sur **Wizard** dans l'onglet **Home**.
2. Sous « What would you like to do? », cliquez sur **Backup**.
3. Cliquez sur **Next**.

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Écran Welcome to RcloneView du Wizard avec six opérations : Mount, Secure Your Cloud (Crypt), Backup, Sync, Compare et Browse, des pastilles Demo et un bouton All demos" class="img-large img-center" />

Vous devez maintenant voir **Select Cloud Provider**. La pastille **Demo** de la carte Backup ouvre une [démonstration de cette opération](https://rcloneview.com/demo/backup-demo) dans votre navigateur.

## Étape 2 — Choisir le cloud qui contiendra la sauvegarde

1. Cliquez sur **Google Drive** ou **Microsoft OneDrive**, ou tapez un nom dans **Search Provider**.
2. Cliquez sur **Next**.
3. Donnez à la connexion un nom court, comme `my-google-drive`. C'est ainsi que le cloud apparaît partout dans RcloneView. rclone appelle une telle connexion un « distant » (remote).

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Étape Select Cloud Provider du Wizard avec un champ de recherche, des onglets de catégories et des cartes de fournisseurs dont Google Drive, Microsoft OneDrive et Dropbox, ainsi qu'un lien Skip remote setup" class="img-large img-center" />

Si vous avez déjà connecté votre cloud, cliquez plutôt sur **Skip remote setup** et passez à l'étape 4.

## Étape 3 — Se connecter et laisser le Wizard vérifier

1. Continuez. Votre navigateur ouvre la page de connexion de Google ou de Microsoft.
2. Connectez-vous avec le compte qui doit contenir la sauvegarde, et autorisez l'accès.
3. Revenez à RcloneView. Le Wizard teste la connexion.

Vous devez maintenant voir les vérifications réussir : se connecter, s'authentifier et lister le dossier racine. Vous saisissez votre mot de passe sur la page du fournisseur, pas dans RcloneView. En savoir plus : [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Étape 4 — Choisir la source et la destination

1. **Source :** choisissez votre disque local, puis ouvrez le dossier à sauvegarder, par exemple `Documents/Taxes`.
2. Cliquez sur **Next**.
3. **Destination :** choisissez le cloud que vous venez de connecter.
4. Ouvrez le dossier qui contiendra la copie, ou créez-en un sur place, par exemple `Backup/Taxes`.
5. Cliquez sur **Next**.

Votre ordinateur doit maintenant être la source et le cloud la destination. Vérifiez deux fois : si les deux sont inversés, la copie part dans le mauvais sens.

Utilisez un dossier de destination distinct pour chaque source. rclone copie [le contenu du dossier source](https://rclone.org/commands/rclone_copy/), pas le dossier lui-même : deux sauvegardes dirigées vers le même endroit se mélangeraient donc.

L'écran suivant propose des filtres de taille de fichier, d'ancienneté et de profondeur de dossier. Gardez les valeurs par défaut et cliquez sur **Next**.

## Étape 5 — Lire l'aperçu

Le Wizard effectue maintenant un vrai dry run. Il liste ce qu'il copierait, et rien n'a encore quitté votre ordinateur. Regardez trois choses :

- **Les fichiers à copier.** Est-ce à peu près le nombre attendu ?
- **Les fichiers à supprimer.** Pour un Backup, ce doit être 0.
- **Les noms.** Les reconnaissez-vous, ou est-ce le mauvais dossier ?

Si quelque chose ne va pas, revenez avec **Back** et corrigez le dossier. Vous pouvez aussi annuler l'aperçu pendant son exécution.

## Étape 6 — Lancer la sauvegarde

1. Cliquez sur **Execute**.
2. Suivez la progression dans l'onglet **Transfer**, en bas de la fenêtre principale.

Vous devez maintenant voir vos fichiers comptés au fur et à mesure de leur arrivée. Le Wizard a aussi enregistré vos réponses comme tâche dans **Job Manager** : vous n'aurez pas à repasser par ces écrans pour ce dossier.

## Vérifier que tout a fonctionné

1. Dans un volet de l'explorateur, ouvrez un nouvel onglet avec **+** et choisissez votre cloud.
2. Allez dans `Backup/Taxes`. Ouvrez le dossier source dans l'autre volet.
3. Comparez les pieds de volet : le nombre de fichiers et la taille totale doivent correspondre. Ils ne couvrent qu'un niveau de dossier ; vérifiez donc les sous-dossiers avec un clic droit > **Get Size** dans les deux volets.
4. Faites un clic droit sur un fichier du dossier cloud, choisissez **Download** et ouvrez-le.

Si la destination contenait déjà d'autres fichiers, son total sera plus élevé. Backup n'y touche pas.

<RvCta title="Terminez votre première sauvegarde aujourd'hui" subtitle="Le Wizard de RcloneView connecte votre cloud, montre ce qui sera copié et enregistre la sauvegarde comme une tâche que vous pouvez relancer." bullets={["Connexion à Google Drive et OneDrive dans le navigateur", "Aperçu avant toute copie", "Gratuit sur Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

### Relancer la semaine prochaine

1. Dans l'onglet **Home**, cliquez sur **Job Manager** et sélectionnez la tâche.
2. Cliquez sur **Dry run** et lisez le résumé.
3. Cliquez sur **Run** dans l'aperçu pour lancer exactement cette tâche.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résumé Dry run dans la boîte de dialogue Sync indiquant 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred, avec See details, Cancel et Run" class="img-large img-center" />

La capture montre ce résumé dans la boîte de dialogue Sync avec un autre cloud. Les fichiers inchangés sont ignorés : une nouvelle exécution ne copie donc que ce qui est nouveau ou modifié. Plus de détails dans [Exécuter et gérer une tâche](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

### La laisser s'exécuter seule

Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) exécute la tâche pour vous :

1. Dans **Job Manager**, sélectionnez la tâche et cliquez sur **Edit Job**.
2. Allez à **Step 4: Scheduling** et utilisez le mode **Simple** pour l'exécuter chaque jour ou chaque semaine.
3. Cliquez sur **Simulate** pour voir les prochaines exécutions, puis sur **Save**.

Vous devez maintenant voir la prochaine exécution sous **Upcoming Schedule**. RcloneView doit être en cours d'exécution à ce moment-là : voir [Planification des tâches et exécution automatique](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

**Edit Job** propose aussi **Keep old versions** (PLUS), sous **Advanced Settings**. Si vous modifiez un fichier, la sauvegarde suivante remplace l'ancienne copie dans le cloud. Avec cette option, l'ancienne copie est d'abord déplacée dans un dossier daté.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| La connexion au compte aboutit, mais la vérification échoue | Vous vous êtes connecté avec un autre compte ou n'avez pas autorisé l'accès | Revenez avec **Back** et reconnectez-vous avec le bon compte |
| Le Wizard refuse le nom de la connexion | Un distant portant ce nom existe déjà | Tapez un nouveau nom, ou utilisez **Skip remote setup** pour vous servir du distant existant |
| Documents, Desktop ou Downloads semble vide sur un Mac | macOS n'a pas donné à RcloneView l'accès à ces dossiers | Suivez [Dossiers locaux invisibles sur Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), puis redémarrez RcloneView |
| Google Drive est lent ou échoue avec une erreur 403 | Le distant utilise l'ID client partagé de rclone, commun à de nombreuses personnes | Ajoutez le vôtre plus tard dans **Edit Remote** : [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| L'aperçu liste bien plus de fichiers que prévu | La source est un dossier trop haut | Revenez avec **Back** et ouvrez le dossier exact |

La ligne sur l'ID client compte si vous prévoyez de rester sur Google Drive. L'auteur de rclone [a annoncé en novembre 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google limitera fortement l'ID partagé à partir du 1er avril 2027.

## FAQ

**rclone n'a-t-il pas sa propre interface graphique ?** Si. La commande [`rclone gui`](https://rclone.org/gui/) ouvre une page web dans votre navigateur, et vous gardez la fenêtre du terminal ouverte pendant son utilisation. RcloneView est une application de bureau indépendante basée sur rclone, avec ce Wizard et les tâches enregistrées dans sa propre fenêtre.

**Faut-il choisir Backup ou Sync ?** Backup. Sync rend la destination identique à la source, ce qui inclut d'y supprimer des fichiers. Voir [Copy, Sync ou Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview).

**Le Wizard peut-il aussi me donner un lecteur cloud qui s'ouvre au démarrage ?** Oui. Choisissez plutôt **Mount**. Le montage est gratuit, et l'interrupteur **Auto mount** (PLUS) de cette étape reconnecte le lecteur au démarrage de RcloneView.

## Ce qui est gratuit et ce qui nécessite PLUS

- Le Wizard, avec les six opérations et les démos : gratuit.
- Dry run, et **Run** depuis son aperçu : gratuit.
- Les tâches enregistrées que vous lancez à la main, et Job History : gratuit.
- Job Scheduling, Keep old versions et Auto mount : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Vous avez un dossier dans le cloud et une tâche capable de recommencer. Ajoutez le dossier suivant avec le Wizard, ou configurez-le dans la fenêtre des tâches : [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [Forum rclone : rendre rclone plus convivial](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [Forum rclone : utilisateurs de Google Drive, action requise](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guides associés :**

- [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Planification des tâches et exécution automatique](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy, Sync ou Move : lequel supprime des fichiers ? (Les bases de la sauvegarde cloud)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Créer votre propre ID client Google Drive pour rclone — étape par étape (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
