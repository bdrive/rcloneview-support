---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "De Workspace à votre Google Drive personnel : copiez vos fichiers avant la fermeture de votre compte — pas à pas"
authors:
  - tayson
description: "De Workspace à votre Google Drive personnel avec RcloneView : copiez les fichiers autorisés vers votre Drive et un disque externe avant la fermeture du compte."
keywords:
  - "De Workspace à Google Drive personnel : copier ses fichiers avant la fermeture du compte"
  - Google Workspace vers Google Drive personnel
  - transférer un compte Google Drive professionnel vers un Gmail personnel
  - fichiers Google Drive départ de l'entreprise
  - copier des fichiers Google Workspace vers un compte personnel
  - impossible de transférer la propriété hors de l'organisation Google Drive
  - déplacer des fichiers entre deux comptes Google Drive
  - copier Google Drive vers deux destinations
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# De Workspace à votre Google Drive personnel : copiez vos fichiers avant la fermeture de votre compte — pas à pas

:::tip[Réponse rapide]

- Google ne permet pas de céder la propriété d'un fichier professionnel à un compte personnel. Faites donc des copies : ajoutez les deux comptes Google à RcloneView, puis utilisez **Copy** pour envoyer les dossiers que vous pouvez garder vers votre Drive personnel et, si vous voulez une seconde copie, vers un disque externe dans la même exécution.
- Six étapes, sans terminal. Il vous faut l'accord de votre employeur, un compte professionnel auquel vous pouvez encore vous connecter et un administrateur Workspace qui n'a pas bloqué les applications tierces.
- Les distants, la copie vers plusieurs destinations, Dry run et Folder Compare sont gratuits. Pour répéter la copie selon une planification jusqu'à votre dernier jour, il faut Job Scheduling (PLUS).

:::

Vous avez remis votre démission et, quelque part dans votre Drive professionnel, se trouvent des éléments qui vous appartiennent : bulletins de paie, certificats, lettres de recommandation, réalisations de portfolio que votre responsable vous a autorisé à garder. Quand le service informatique fermera le compte, votre accès disparaîtra avec lui.

<!-- truncate -->

## Pourquoi vous ne pouvez pas simplement changer le propriétaire

| Méthode | Ce que dit Google | Adaptée à cette tâche ? |
|---|---|---|
| **Transférer la propriété** dans la boîte de partage de Drive | Avec un compte professionnel ou scolaire, vous ne pouvez transférer la propriété qu'à une personne de votre organisation ([Aide Google Drive](https://support.google.com/drive/answer/2494892)) | Non, une adresse Gmail est en dehors |
| Votre administrateur déplace les fichiers | Les administrateurs peuvent réattribuer les fichiers d'une personne qui part à un autre utilisateur de l'organisation, mais pas à un compte externe ([Aide Google Workspace](https://support.google.com/a/answer/1247799)) | Non, mais c'est ainsi que votre équipe conserve ses fichiers |
| Google Takeout | Exporte vos données sous forme d'archive ([Aide Compte Google](https://support.google.com/accounts/answer/3024190)) | Oui, si décompresser l'archive et la renvoyer en ligne ne vous dérange pas |
| Copier d'un compte à l'autre | Vous obtenez de nouveaux fichiers qui appartiennent à votre compte personnel | Oui, avec les étapes ci-dessous |

Informations valables en décembre 2026.

## Avant de commencer

- **Obtenez l'autorisation.** Respectez la politique de l'entreprise et interrogez les RH par écrit si un dossier prête à discussion. Les données clients, le code source et les documents internes restent normalement dans l'entreprise.
- **Listez les dossiers que vous pouvez emporter**, par exemple `Personal/Payslips` et `Portfolio-approved`.
- **Vérifiez votre espace.** Un compte Google comprend jusqu'à 15 Go, partagés entre Gmail, Drive et Photos ([Aide Google One](https://support.google.com/googleone/answer/9312312), en décembre 2026).
- **Munissez-vous de RcloneView 1.7 ou version ultérieure** sous Windows, macOS ou Linux, sur un ordinateur que vous avez le droit d'utiliser pour cela.

Terminez quelques jours en avance, afin d'avoir le temps de vérifier la copie ou de demander de l'aide au service informatique. Les fichiers passent par la connexion internet de votre ordinateur : RcloneView lit depuis un compte et envoie vers l'autre.

## Étape 1 — Connecter le compte professionnel en lecture seule

1. Dans l'onglet **Remote**, cliquez sur **New Remote** et choisissez **Google Drive**.
2. Saisissez un **Remote name**, par exemple `WorkDrive`.
3. Cliquez sur **Show advanced options** et réglez l'option `scope` de rclone sur `drive.readonly`. rclone la décrit comme un accès en lecture seule aux métadonnées et au contenu des fichiers ([documentation rclone](https://rclone.org/drive/)) : rien de ce que vous faites dans RcloneView ne peut donc modifier ou supprimer un fichier de l'entreprise.
4. Cliquez sur **Add Remote**, connectez-vous avec votre compte professionnel dans le navigateur et autorisez l'accès.

Votre Drive professionnel devrait maintenant apparaître dans un volet de l'Explorer.

**Si Google refuse la connexion,** votre administrateur a probablement restreint les applications tierces. Les administrateurs Workspace peuvent bloquer l'accès des applications aux données Drive et personnaliser le message affiché ([Aide Google Workspace](https://support.google.com/a/answer/7281227)). Demandez au service informatique d'approuver l'application ou de vous remettre les fichiers.

La boîte de dialogue peut aussi signaler que le distant utilise l'ID client partagé de rclone. Vous pouvez laisser `client_id` vide pour une petite copie ; pour une grande, [créez votre propre ID client](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Étape 2 — Connecter votre compte personnel

1. Cliquez à nouveau sur **New Remote**, choisissez **Google Drive** et nommez-le `MyDrive`.
2. Ne touchez pas aux options avancées ; ce distant doit pouvoir écrire des fichiers.
3. Cliquez sur **Add Remote** et choisissez votre adresse Gmail personnelle dans le navigateur. Si le navigateur ouvre directement le compte professionnel, changez de compte sur la page de Google avant d'autoriser l'accès.

Vous devriez maintenant avoir deux distants. Le [guide Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) décrit la connexion en détail.

## Étape 3 — Ouvrir les deux côte à côte et vérifier la taille

1. Ouvrez `WorkDrive` dans le volet gauche et `MyDrive` dans le volet droit.
2. Dans le volet gauche, faites un clic droit sur chaque dossier de votre liste et choisissez **Get Size**.
3. Comparez le total avec l'espace libre affiché dans la barre de chemin du volet droit.
4. Dans le volet droit, faites un clic droit, choisissez **New Folder** et donnez-lui un nom, par exemple `From-Work-2026`.

La disposition ressemble à ceci, ici avec Google Drive à gauche et MEGA à droite :

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView sous Windows avec des dossiers Google Drive dans le volet gauche et des dossiers MEGA dans le volet droit, chaque barre de chemin affichant l'espace libre" class="img-large img-center" />

rclone ne peut pas lire à l'avance la taille des fichiers Google Docs, Sheets et Slides ([documentation rclone](https://rclone.org/drive/)) : gardez donc un peu de marge.

## Étape 4 — Configurer une copie vers deux destinations

1. Dans l'onglet **Home**, cliquez sur **Copy**.
2. Dans **Configure Storage**, cliquez sur l'icône de dossier à côté de **Source** et choisissez un dossier de votre liste, par exemple `WorkDrive:Personal`.
3. Réglez **Destination** sur `MyDrive:From-Work-2026/Personal`.
4. Facultatif : cliquez sur **Add Destination** et choisissez un dossier sur un disque externe. Une seule exécution remplit alors les deux emplacements.
5. Cliquez sur **Next**.

Voici l'étape **Configure Storage** de la boîte de dialogue **Sync**, avec **Add Destination** sous la destination. Choisissez **Copy** pour cette tâche : l'avertissement orange concerne Sync, qui aligne la destination sur la source et peut y supprimer des fichiers.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Boîte de dialogue Sync de RcloneView à l'étape Configure Storage avec Google Drive comme Source, MEGA comme Destination, le bouton Add Destination et un avertissement indiquant qu'une synchronisation peut supprimer des données dans la destination" class="img-large img-center" />

## Étape 5 — Vérifier les filtres, puis lancer un Dry run

1. Dans **Advanced Settings**, gardez les valeurs par défaut et cliquez sur **Next**.
2. Dans **Filtering Settings**, regardez le filtre prédéfini **Google Docs**. S'il est coché, ces fichiers sont exclus ; décochez-le pour les inclure.
3. Pour exclure un sous-dossier qui appartient à l'entreprise, ajoutez une règle personnalisée comme `Clients/`, qui exclut tous les dossiers portant ce nom.
4. Cliquez sur **Dry run**, puis sur **See details**, et vérifiez que la liste ne contient rien qui doive rester dans l'entreprise.

Vous devriez maintenant voir un résumé comme celui-ci : la quantité à transférer et 0 fichier à supprimer.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Résultat du Dry run dans RcloneView indiquant que 7 MB seront transférés, 0 fichier et 0 dossier supprimés, 10 fichiers sur 10, avec See details, Cancel et Run" class="img-large img-center" />

Les fichiers Google Docs, Sheets et Slides sont exportés au passage, par défaut aux formats `docx`, `xlsx` et `pptx` ([documentation rclone](https://rclone.org/drive/)). Vous obtenez des fichiers modifiables, mais sans les fils de commentaires ni l'historique des versions des originaux.

## Étape 6 — Lancer la copie

1. Dans le résultat du Dry run, cliquez sur **Run**. La tâche que vous venez de prévisualiser s'exécute.
2. Surveillez l'onglet **Transfer** jusqu'à ce que l'entrée affiche une heure sous **Completed at**.
3. Répétez les étapes 4 et 5 pour le dossier suivant de votre liste, ou cliquez sur **Save to Jobs** dans la boîte de dialogue pour conserver la configuration en vue d'une seconde exécution.

Les dossiers devraient maintenant apparaître dans votre Drive personnel.

## Vérifier que cela a fonctionné

1. Ouvrez le dossier professionnel à gauche et sa copie à droite, puis cliquez sur **Compare** dans l'onglet **Home**.
2. Activez **Show left-only files**. Tout ce qui s'affiche n'est pas arrivé : sélectionnez-le et cliquez sur **Copy right**.
3. Les fichiers Google exportés peuvent apparaître comme des différences, car leur format a changé. Ouvrez-en deux ou trois pour vous assurer qu'ils se lisent correctement.
4. Faites de même pour le disque externe.

<RvCta title="Emportez vos propres fichiers" subtitle="Ouvrez vos Google Drive professionnel et personnel dans une seule fenêtre, prévisualisez la liste et copiez vers votre Drive et un disque externe en une seule exécution." bullets={["Deux comptes Google côte à côte", "Plusieurs destinations en une seule copie", "Répéter jusqu'à votre départ : Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

S'il vous reste des semaines et que des fichiers autorisés changent encore, enregistrez la copie comme tâche et laissez Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) l'exécuter : à l'étape de planification de la tâche, choisissez **Simple** et **Every week**. RcloneView doit être en cours d'exécution à ce moment-là ([guide de planification](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)).

Une copie répétée remplace les anciennes versions dans votre Drive personnel. Pour les conserver, activez **Keep old versions** (PLUS) dans **Advanced Settings** ; les fichiers remplacés sont déplacés vers un dossier de sauvegarde daté.

Votre dernier jour, ouvrez **Remote Manager** et cliquez sur **Delete** pour `WorkDrive`. Cela supprime la connexion, pas les fichiers.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Google bloque la connexion du compte professionnel | Votre administrateur restreint les applications tierces | Demandez au service informatique de l'approuver ou de vous remettre les fichiers |
| Des fichiers Docs et Sheets manquent dans la copie | Le filtre prédéfini **Google Docs** était coché | Décochez-le et relancez |
| Les envois s'arrêtent parce que le Drive personnel est plein | Le quota gratuit est épuisé | Envoyez les gros dossiers vers le disque externe ou consultez [Stockage Google plein](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) |
| "Google Drive daily upload limit reached" | Google autorise 750 Go d'envois par utilisateur en 24 heures ([Aide Google Workspace](https://support.google.com/a/answer/172541), en décembre 2026) | Relancez la tâche un jour plus tard ; les fichiers déjà copiés sont ignorés |

## FAQ

**Mon employeur peut-il voir que j'ai fait cela ?** Partez du principe que oui. La console d'administration de Google répertorie les applications tierces qui ont accédé aux données de l'organisation ([Aide Google Workspace](https://support.google.com/a/answer/7281227)).

**Et les Drive partagés ?** Les fichiers qui s'y trouvent appartiennent à l'organisation ; ce guide n'y touche donc pas.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants Google Drive, Explorer à deux volets et **Get Size** : gratuit.
- Copie vers plusieurs destinations, filtres et Dry run : gratuit.
- Folder Compare et Job History : gratuit.
- Job Scheduling : PLUS.
- Keep old versions : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Pour que votre Drive personnel reste sauvegardé ailleurs, configurez une tâche réutilisable avec [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Aide Google Drive : désigner une autre personne comme propriétaire de votre fichier](https://support.google.com/drive/answer/2494892) · [Aide Google Workspace : transférer des fichiers Drive à un nouveau propriétaire en tant qu'administrateur](https://support.google.com/a/answer/1247799) · [Aide Google Workspace : contrôler quelles applications accèdent aux données](https://support.google.com/a/answer/7281227) · [rclone : Google Drive](https://rclone.org/drive/)

---

**Guides associés :**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Stockage Google plein ? Déplacez vos fichiers Drive vers un autre cloud](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
