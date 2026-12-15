---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "Bientôt diplômé ? Déplacez le Google Drive de votre école vers un compte personnel avant sa suppression — Étape par étape"
authors:
  - morgan
description: "Bientôt diplômé ? Copiez le Google Drive de votre école vers un compte Google personnel avec RcloneView avant que l'école ne le supprime : deux distants, un Dry run, une tâche Copy."
keywords:
  - Bientôt diplômé ? Déplacez le Google Drive de votre école vers un compte personnel avant sa suppression
  - déplacer le Google Drive de l'école vers un compte personnel
  - copier le Google Drive de l'université vers un Gmail personnel
  - sauvegarder les fichiers du Google Drive scolaire avant le diplôme
  - transférer Google Drive du compte scolaire vers le compte personnel
  - compte Google Drive étudiant supprimé après le diplôme
  - copier Google Drive entre deux comptes sans téléchargement
  - rclone copier le Google Drive scolaire vers le Drive personnel
  - RcloneView Google Drive deux comptes
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Bientôt diplômé ? Déplacez le Google Drive de votre école vers un compte personnel avant sa suppression — Étape par étape

:::tip[Réponse rapide]

- Connectez le Google Drive de votre école et votre Google Drive personnel comme deux distants dans RcloneView, prévisualisez le transfert avec **Dry run**, puis lancez un **Copy** vers un dossier de votre Drive personnel.
- Six étapes ; la configuration prend environ 15 minutes, puis la copie se déroule seule. Il vous faut les deux connexions Google, un compte scolaire encore actif et assez d'espace libre dans le compte personnel. Pas de terminal, pas de téléchargement sur votre ordinateur portable.
- Les distants, la tâche Copy, Dry run et Folder Compare sont gratuits. Relancer la copie chaque semaine jusqu'à la fermeture du compte utilise Job Scheduling (PLUS).

:::

Votre compte scolaire va bientôt fermer, et son Google Drive contient quatre ans de dissertations, un projet de fin d'études et votre portfolio. La plupart des écoles ferment les comptes étudiants selon un calendrier fixe après votre départ, et les fichiers disparaissent avec eux. Le travail vous appartient ; le compte, non.

<!-- truncate -->

## Quelle méthode vous convient

Google propose son propre outil pour cela. Si votre école l'a activé, **Transfer your content** copie les fichiers Drive dont vous êtes propriétaire (et Gmail) vers un compte Google personnel ; Google indique que cela peut prendre jusqu'à une semaine ([Aide Compte Google](https://support.google.com/accounts/answer/6386856), en décembre 2026). Si votre école ne l'a pas activé, il n'est pas disponible.

Utilisez RcloneView lorsque cet outil est désactivé, lorsque vous voulez choisir des dossiers, ou lorsque vous voulez aussi une copie sur une clé USB.

## Avant de commencer

- **Vérifiez votre date limite** sur la page informatique de votre école et commencez au moins deux semaines avant : les gros Drive prennent du temps et Google limite les envois quotidiens par compte.
- **Vérifiez le règlement de votre école.** Les données de recherche ou les fichiers appartenant à un laboratoire ne sont peut-être pas à vous. Demandez en cas de doute.
- **Connaissez votre espace.** Un compte Google personnel inclut jusqu'à 15 Go, partagés entre Gmail, Google Drive et Google Photos ([Aide Google One](https://support.google.com/googleone/answer/9312312), en décembre 2026). Si votre Drive scolaire est plus grand, copiez seulement ce dont vous avez besoin, ou copiez le reste sur un disque externe (l'étape 4 montre comment).
- **RcloneView 1.7 ou ultérieur** sous Windows, macOS ou Linux, sur un ordinateur qui peut rester allumé pendant la copie.
- **Comment les données circulent.** RcloneView lit chaque fichier du Drive scolaire et l'envoie vers le Drive personnel via votre connexion. Rien n'est enregistré sur votre disque.

## Étape 1 — Connecter le Google Drive de votre école

1. Dans l'onglet **Remote**, cliquez sur **New Remote** et choisissez **Google Drive**.
2. Saisissez un **Remote name**, par exemple `SchoolDrive`.
3. Cliquez sur **Add Remote**. Votre navigateur ouvre la page de connexion Google.
4. Connectez-vous avec votre compte scolaire (souvent via la page de connexion de l'école) et autorisez l'accès.

Vous devriez maintenant voir le **My Drive** de votre école ouvert dans un volet de l'Explorer. Si Google affiche une page indiquant que l'application est bloquée, l'administrateur Google Workspace de votre école restreint les applications tierces autorisées à ouvrir les données Drive ([Aide Administrateur Google Workspace](https://support.google.com/a/answer/7281227)). Seule l'école peut lever ce blocage ; demandez au service informatique, ou rabattez-vous sur l'outil de transfert de Google ou sur un téléchargement.

Si la boîte de dialogue avertit que l'ID client partagé de rclone peut être lent ou renvoyer 403, vous pouvez continuer ; si la copie rencontre ensuite des erreurs 403, consultez [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Étape 2 — Connecter votre Google Drive personnel

1. Cliquez de nouveau sur **New Remote**, choisissez **Google Drive** et nommez-le `PersonalDrive`.
2. Cliquez sur **Add Remote**. Dans le sélecteur de comptes Google, choisissez votre compte Gmail personnel. Si le navigateur ouvre directement le compte scolaire, choisissez d'utiliser un autre compte, ou collez le lien de connexion dans une fenêtre privée.

Vous devriez maintenant avoir les deux distants. Ouvrez `SchoolDrive` dans le volet gauche et `PersonalDrive` dans le volet droit. Ici, Google Drive est à gauche et un distant alias MEGA à droite :

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView sous Windows en mode sombre avec deux volets de l'Explorer : à gauche la liste des dossiers racine de Google Drive, à droite la liste des dossiers racine de MEGA" class="img-large img-center" />

La barre de chemin du volet droit indique l'espace libre du compte personnel (`{free} free`). Dans le volet gauche, faites un clic droit sur les dossiers que vous comptez copier et choisissez **Get Size**. S'ils ne tiennent pas, laissez-en de côté.

## Étape 3 — Créer un dossier d'arrivée dans votre Drive personnel

1. Dans le volet droit, faites un clic droit et choisissez **New Folder**.
2. Nommez-le d'après sa provenance, par exemple `School-Drive-2026`.

Vous devriez maintenant voir le dossier vide. Un dossier distinct garde les fichiers scolaires à part et simplifie la vérification de l'étape 6.

## Étape 4 — Configurer le Copy et lancer un Dry run

1. Dans l'onglet **Home**, cliquez sur **Copy**.
2. Dans **Configure Storage**, choisissez `SchoolDrive:` (ou un seul dossier qu'il contient) comme source et `PersonalDrive:School-Drive-2026` comme destination. Utilisez un nom de tâche comme `school-to-personal`.
3. Facultatif : cliquez sur **Add Destination** et ajoutez un dossier sur un disque externe. Les mêmes fichiers vont aux deux endroits en une seule exécution (1:N, gratuit).
4. Cliquez deux fois sur **Next** pour atteindre **Filtering Settings**. Si **Google Docs** est coché parmi les filtres prédéfinis, décochez-le, sinon vos Docs, Sheets et Slides seront ignorés.
5. Cliquez sur **Dry run**.

L'étape **Configure Storage** ressemble à ceci. La capture provient de la boîte de dialogue **Sync** avec Google Drive comme source et MEGA comme destination ; la boîte de dialogue **Copy** comporte la même étape.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Étape Configure Storage de RcloneView sous Windows avec Google Drive en Source et MEGA en Destination, avec les options de direction et un texte d'avertissement en dessous" class="img-large img-center" />

Vous devriez maintenant voir l'aperçu listant chaque fichier qui serait copié, et zéro fichier à supprimer. Choisissez **Copy**, pas **Sync** : Sync fait correspondre la destination à la source et peut y supprimer des fichiers.

À savoir avant de lancer : Google Docs, Sheets et Slides ne peuvent pas passer d'un compte à l'autre en tant que fichiers Google lors d'une simple copie. rclone les exporte, par défaut en `docx`, `xlsx` et `pptx` ([documentation rclone sur Google Drive](https://rclone.org/drive/)). Ils arrivent sous forme de fichiers Office que vous pouvez toujours ouvrir et modifier dans Google Docs depuis votre Drive personnel, mais les commentaires et l'historique des versions restent derrière.

## Étape 5 — Lancer la copie

1. Dans l'aperçu du Dry run, cliquez sur **Run**. La tâche exacte que vous avez prévisualisée s'exécute.
2. Suivez la progression dans l'onglet **Transfer** en bas.
3. Cliquez sur **Save to Jobs** si vous voulez relancer la même copie plus tard depuis **Job Manager**. Une deuxième exécution ne copie que les fichiers nouveaux ou modifiés.

Vous devriez maintenant voir la tâche se terminer dans l'onglet **Transfer** avec une heure **Completed at**.

<RvCta title="Gardez vos travaux scolaires après le diplôme" subtitle="Copiez le Google Drive de votre école directement dans votre compte Google personnel, avec d'abord un aperçu Dry run, sans téléchargement ni renvoi manuel." bullets={["Deux comptes Google dans une fenêtre", "Dry run liste d'abord chaque fichier", "Relances hebdomadaires avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Étape 6 — Vérifier que cela a fonctionné

1. Sélectionnez le dossier source de l'école dans le volet gauche et `PersonalDrive:School-Drive-2026` dans le volet droit.
2. Dans l'onglet **Home**, cliquez sur **Compare**.
3. Lorsque le résumé apparaît, activez **Show left-only files**. Tout ce qui est listé n'est pas arrivé ; sélectionnez-le et cliquez sur **Copy right**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Résumé Comparison Completed de RcloneView sous Windows indiquant Left Only 10, Right Only 0, Different 0 et Identical 27" class="img-large img-center" />

Un résultat comme celui-ci (10 fichiers uniquement à gauche) signifie que ces fichiers doivent encore être copiés. Les Docs, Sheets et Slides peuvent être signalés car les fichiers exportés diffèrent des originaux ; ouvrez-en un dans votre Drive personnel pour confirmer qu'il est arrivé. **Job History** dans **Job Manager** affiche aussi l'exécution comme **Completed** avec sa taille totale et son nombre de fichiers.

## Les fichiers que d'autres ont partagés avec vous

Les fichiers de **Shared with me** appartiennent à quelqu'un d'autre, donc la copie ci-dessus les ignore. Pour garder ceux que vous pouvez conserver, ajoutez un troisième distant Google Drive : dans **New Remote**, cliquez sur **Show advanced options**, réglez `shared_with_me` sur **true**, connectez-vous avec le compte scolaire et copiez les fichiers nécessaires. [Gérer Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) vous guide pas à pas.

## Aller plus loin

Vous copiez en avril mais êtes diplômé en juin ? Planifiez la tâche enregistrée avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) pour récupérer chaque semaine les nouveaux travaux : mode **Simple**, **Every week** à l'étape 4 de la boîte de dialogue de la tâche. Voir [Planification des tâches et exécution automatisée](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Les alertes e-mail avec votre propre serveur SMTP sont gratuites ; RcloneView Email Relay (PLUS) les envoie sans serveur.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Google indique que l'application est bloquée lors de la connexion avec le compte scolaire | Votre école restreint l'accès tiers à Drive | Demandez au service informatique de l'autoriser, ou utilisez **Transfer your content** de Google s'il est activé |
| Le deuxième distant ouvre à nouveau votre Drive scolaire | Le navigateur a réutilisé la connexion scolaire | Choisissez un autre compte sur la page Google, ou connectez-vous depuis une fenêtre privée |
| Les envois échouent avec une erreur de quota de stockage | Le stockage du compte personnel est plein | Copiez moins de dossiers, ou envoyez les gros dossiers vers un disque externe avec **Add Destination** |
| "Google Drive daily upload limit reached" | La limite quotidienne d'envoi de Google pour un compte | Relancez la tâche le lendemain ; les fichiers déjà copiés sont ignorés ([limite quotidienne expliquée](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Nombreuses erreurs 403 pendant la copie | Limites de débit de l'ID client partagé de rclone | [Créez votre propre ID client](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) et relancez |

## FAQ

**Et mes photos dans le Google Photos de l'école ?** RcloneView ne peut pas lire une bibliothèque Google Photos existante : Google ne laisse les applications tierces voir que les photos qu'elles ont elles-mêmes envoyées, et un distant Google Photos nécessite votre propre ID client OAuth. Exportez plutôt la bibliothèque avec Google Takeout ; [ce guide Takeout](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview) en montre les étapes.

**Mes paramètres de partage suivront-ils ?** Non. Les copies sont de nouveaux fichiers appartenant à votre compte personnel ; partagez-les de nouveau si nécessaire.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants Google Drive, l'Explorer et **Get Size** : gratuit.
- Tâche Copy avec Dry run, filtres et destinations 1:N : gratuit.
- Folder Compare et Job History : gratuit.
- Notifications e-mail avec votre propre serveur SMTP : gratuit. RcloneView Email Relay : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Découvrez le reste de la boîte de dialogue des tâches, y compris la relance d'une tâche enregistrée, dans [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Aide Compte Google : Copier le contenu de votre compte scolaire vers un autre compte](https://support.google.com/accounts/answer/6386856) · [Aide Google One : Fonctionnement de votre espace de stockage Google](https://support.google.com/googleone/answer/9312312) · [Aide Administrateur Google Workspace : Contrôler les applications qui accèdent aux données Google Workspace](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Guides associés :**

- [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Comparer le contenu de dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Gérer Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Limite quotidienne d'envoi Google Drive atteinte](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [Créer un ID client Google Drive pour rclone](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
