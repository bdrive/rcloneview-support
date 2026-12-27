---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "Copier des fichiers entre deux comptes Google Drive sur votre téléphone, de cloud à cloud — avec RcloneView Mobile"
authors:
  - casey
description: "Copiez un dossier d'un compte Google Drive vers un autre sur iPhone ou Android avec RcloneView Mobile : ajoutez les deux comptes, vérifiez l'aperçu, lancez la copie."
keywords:
  - copier des fichiers entre deux comptes Google Drive sur téléphone
  - transférer des fichiers entre comptes Google Drive Android
  - transférer des fichiers entre comptes Google Drive iPhone
  - copie de Google Drive vers Google Drive sur téléphone
  - déplacer un dossier Google Drive vers un autre compte
  - deux comptes Google Drive dans une application
  - rclone Android Google Drive vers Google Drive
  - application de transfert de cloud à cloud
  - tâche de synchronisation RcloneView Mobile
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copier des fichiers entre deux comptes Google Drive sur votre téléphone, de cloud à cloud — avec RcloneView Mobile

:::tip[Réponse rapide]

- Ajoutez les deux comptes Google à RcloneView Mobile, puis créez une tâche Sync (PLUS) d'un dossier du premier Drive vers un dossier du second. Choisissez **Backup**, qui ne supprime jamais rien à destination.
- Six étapes, sans ordinateur ni terminal. Préparez les identifiants des deux comptes Google et utilisez le Wi-Fi.
- L'ajout de comptes, la navigation, le téléchargement et l'envoi sont gratuits : quelques fichiers peuvent donc passer sans PLUS.
- Obtenir l'application : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Un compte Google est plein, ou c'est l'ancien que vous quittez, et ses dossiers doivent aller dans l'autre compte. Vous n'avez qu'un téléphone sous la main. Partager chaque fichier et faire des copies à la main convient pour trois documents, pas pour une arborescence contenant des années de numérisations.

<!-- truncate -->

## Configuration

### Étape 1 — Ajouter les deux comptes Google

1. Installez **RcloneView: Photo Backup** depuis Google Play ou l'App Store. C'est le nom de RcloneView Mobile dans les boutiques.
2. Touchez **Add manually**, puis Google Drive dans le sélecteur **Add a cloud**. Nommez-le selon son rôle, par exemple `Drive Old`.
3. Connectez-vous sur la page de Google, qui s'ouvre dans l'application, et autorisez l'accès.
4. Ajoutez de nouveau Google Drive depuis l'onglet **Home**, sous le nom `Drive New`. Avant d'autoriser l'accès, lisez l'adresse affichée sur la page de Google. Ce doit être le second compte.

Vous devriez maintenant voir `Drive Old` et `Drive New` sous « My clouds ». Ouvrez chacun d'eux et cherchez un dossier dont vous savez qu'il lui appartient.

**Si vous utilisez RcloneView Desktop,** il existe une meilleure méthode pour Google Drive. Les distants ajoutés sur le téléphone utilisent l'ID client partagé par tous les utilisateurs de rclone, et l'auteur de rclone [a indiqué sur le forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) en novembre 2026 que son débit de requêtes sera fortement limité à partir du 1er avril 2027. Configurez les deux comptes sur l'ordinateur avec [votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). Ouvrez-y ensuite **Send to Mobile**, touchez « Import from Desktop » sur le téléphone, scannez le QR code et saisissez le code PIN à 6 chiffres.

### Étape 2 — Choisir le dossier source

1. Ouvrez l'onglet **Sync** et démarrez un **New Sync job** (PLUS).
2. Sous **Choose a source**, touchez `Drive Old`.
3. Sous **Source folder**, touchez **Change** et ouvrez le dossier à copier. Tout ce qu'il contient est copié avec lui.
4. Touchez **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="New Sync job dans RcloneView Mobile, étape 1 sur 5, Choose a source : une liste avec My Device et trois clouds de démonstration, dont un sélectionné, et le dossier source /Photos avec un bouton Change" class="img-phone img-center" />

Vous devriez maintenant être à l'étape 2 sur 5. Les captures montrent des serveurs de démonstration ; votre liste affiche les noms des deux Drive.

### Étape 3 — Choisir le dossier de destination

1. Sous **Choose a destination**, touchez `Drive New`. Le compte source est grisé avec la mention « Same as source — not selectable » : vous ne pouvez pas le choisir par erreur.
2. Sous **Destination folder**, touchez **Change** et créez un dossier, par exemple `From old account`. Un dossier distinct sépare la copie de ce qui s'y trouve déjà.
3. Vérifiez la ligne **Full path**, puis touchez **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="New Sync job dans RcloneView Mobile, étape 2 sur 5, Choose a destination : le cloud source est grisé et non sélectionnable, un autre cloud est sélectionné et le chemin complet du dossier de destination est affiché" class="img-phone img-center" />

Vous devriez maintenant voir l'étape 3, **Choose the operation**.

### Étape 4 — Choisir Backup, pas Sync

1. Touchez **Backup**, marqué SAFE et « Same as rclone copy ».
2. Touchez **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile, étape 3 sur 5, Choose the operation : Backup, marqué SAFE, est sélectionné, et Sync, marqué CAUTION, avertit que les fichiers absents de la source sont supprimés de la destination" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| Nouveaux fichiers dans la source | Copiés | Copiés |
| Fichiers modifiés | Écrasent la destination | Écrasent la destination |
| Fichiers présents uniquement à destination | Conservés | **Supprimés** |

**Sync** rend le dossier de destination identique à la source. S'il pointe vers un dossier contenant d'autres fichiers, il les supprime. Pour une copie unique entre comptes, vous n'en avez pas besoin.

### Étape 5 — Définir le moment de l'exécution

1. Sous **When to run?**, choisissez « Manual only ».
2. Sur le dernier écran, nommez la tâche et laissez **Wi-Fi only** activé.
3. Lisez le récapitulatif et touchez **Create job**.

Vous devriez maintenant voir la tâche dans l'onglet **Sync**.

## Prévisualiser, puis lancer

### Étape 6 — Vérifier la liste avant toute copie

1. Ouvrez la tâche et utilisez **Preview changes**. C'est un essai qui ne copie rien.
2. Parcourez ADD, UPDATE et DELETE. Pour un **Backup** vers un nouveau dossier, tout devrait se trouver sous ADD et DELETE devrait être vide.
3. Si la liste est correcte, lancez la tâche. Vous pouvez aussi la démarrer plus tard avec **Run now**.
4. Pour une longue copie, gardez l'application ouverte et le téléphone branché à son chargeur.

Vous devriez maintenant voir la progression avec un nombre de fichiers et un bouton **Stop**.

« De cloud à cloud » signifie que vous n'avez pas à enregistrer les fichiers sur le téléphone puis à les renvoyer vous-même. Cela ne veut pas dire que le téléphone ne fait rien : attendez-vous à ce que les données passent par sa connexion, en descendant d'un compte et en montant vers l'autre. C'est pourquoi il vaut mieux laisser **Wi-Fi only** activé.

## Vérifier que tout a fonctionné

1. À la fin de l'exécution, lisez le résultat : le nombre Transferred devrait correspondre à l'aperçu, et Failed devrait être à 0.
2. Dans **Home**, ouvrez `Drive New`, allez dans `From old account` et ouvrez quelques fichiers.
3. Utilisez **Preview changes** encore une fois. Si rien n'a changé dans la source, ADD devrait être vide ou n'afficher que ce qui reste à copier.
4. Laissez les originaux dans `Drive Old` tant que vous n'avez pas fait ces vérifications.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Que deviennent Google Docs, Sheets et Slides

Ce ne sont pas des fichiers ordinaires : ils n'arrivent donc pas tels qu'ils sont partis. En décembre 2026, la [page Google Drive de rclone](https://rclone.org/drive/) indique qu'ils sont exportés par défaut en `.docx`, `.xlsx` et `.pptx`, sans reconversion à l'envoi. Dans le nouveau compte, vous obtenez des fichiers Office. Pour un document qui doit rester un document Google, partagez-le avec l'autre compte et [faites-y une copie](https://support.google.com/docs/answer/49114).

## Quelques fichiers, sans PLUS

**Copy** et **Move**, dans le navigateur de fichiers, restent à l'intérieur d'un même cloud : ils ne peuvent pas passer d'un compte à l'autre. Pour quelques fichiers :

1. Dans `Drive Old`, ouvrez le menu « ⋯ » du fichier et touchez **Download**.
2. Dans `Drive New`, démarrez un envoi, choisissez **Files** et sélectionnez le fichier téléchargé.

Cela occupe de la place sur votre téléphone, mais c'est gratuit.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Quitter l'application pendant une exécution que vous avez lancée | Continue sur iOS 26 ou ultérieur, sous forme de Live Activity ; iOS peut tout de même y mettre fin. Avant iOS 26, environ 30 secondes | Continue en arrière-plan |
| « Run automatically » (PLUS), si vous voulez des répétitions | iOS décide du moment ; pas d'heure exacte. Si l'exécution n'est pas possible dans l'heure, vous recevez une notification à toucher | S'exécute à l'heure définie une fois « Alarms & reminders » autorisé |
| Où **Download** enregistre | App Files > RcloneView | Download/RcloneView |
| Obtenir PLUS | Achat intégré | Une clé de licence, ou un import QR depuis RcloneView Desktop |

« Notify me » est un rappel sur les deux : vous le touchez pour démarrer la tâche.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Les deux entrées affichent les mêmes fichiers | La page de Google vous a reconnecté avec le premier compte | Supprimez la seconde entrée depuis son menu « ⋯ » (vos fichiers restent dans le cloud) et recommencez l'étape 1 |
| « Sync is a PLUS feature » | L'application est en version gratuite | Activez PLUS, ou passez par le téléchargement puis l'envoi |
| La copie est lente, ou Google signale une limite de requêtes | L'ID client partagé est saturé, ou il y a beaucoup de petits fichiers | Patientez et relancez la tâche, ou importez des distants avec votre propre ID client ([pourquoi c'est lent](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)) |
| Une très grosse copie s'arrête en cours de route | Les limites de Google Workspace accordent à chaque utilisateur [750 Go d'envois et de copies en 24 heures](https://support.google.com/a/answer/172541) (en décembre 2026), ou le nouveau compte est plein | Vérifiez l'espace libre, puis relancez la tâche le lendemain. Les fichiers déjà copiés sont ignorés |
| « Re-authenticate » apparaît | La connexion de ce compte a expiré | Touchez-le et connectez-vous avec le même compte |

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajout des deux comptes Google, à la main ou par QR : gratuit
- Navigation, téléchargement et envoi : gratuit
- Tâches Sync avec **Backup**, **Sync** et **Preview changes** : PLUS

iPhone : achetez PLUS via un achat intégré. Android : utilisez une clé de licence ou un import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Si vous quittez définitivement l'ancien compte, suivez le guide pour [transférer un Google Drive scolaire vers un compte personnel](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview) ; ses vérifications valent pour tout compte que vous êtes sur le point de perdre. Si vous utilisez aussi RcloneView Desktop, un seul QR importe tous ses distants sur le téléphone, et une licence PLUS couvre les deux applications.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Backend Google Drive de rclone](https://rclone.org/drive/) · [Google : limites de stockage et d'envoi](https://support.google.com/a/answer/172541) · [Forum rclone : annonce sur l'ID client Google Drive](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guides associés :**

- [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Diplômé ? Transférez votre Google Drive scolaire vers un compte personnel](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [Synchroniser deux comptes Google Drive sur un ordinateur](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy, Sync ou Move : lequel supprime des fichiers ?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
