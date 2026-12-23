---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "Ouvrir deux comptes OneDrive personnels sur un seul téléphone sans se déconnecter — avec RcloneView Mobile"
authors:
  - casey
description: "Ouvrez deux comptes OneDrive personnels sur un seul téléphone sans vous déconnecter : ajoutez chacun comme un cloud distinct dans RcloneView Mobile, gratuit sur iPhone et Android."
keywords:
  - "Ouvrir deux comptes OneDrive personnels sur un seul téléphone sans se déconnecter"
  - "deux comptes OneDrive personnels sur un téléphone"
  - "second compte OneDrive personnel Android"
  - "plusieurs comptes OneDrive iPhone"
  - "application OneDrive un seul compte personnel"
  - "changer de compte OneDrive sans se déconnecter"
  - "deux comptes Microsoft sur un téléphone"
  - "deux comptes Google Drive dans une application"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Ouvrir deux comptes OneDrive personnels sur un seul téléphone sans se déconnecter — avec RcloneView Mobile

:::tip[Réponse rapide]

- L'application OneDrive n'accepte qu'un compte personnel à la fois. Dans RcloneView Mobile, ajoutez chaque compte Microsoft comme un cloud distinct, et les deux restent connectés dans l'onglet **Home**.
- Quatre étapes. Préparez les deux adresses e-mail et mots de passe, ainsi que le téléphone ou l'application qui reçoit les codes de sécurité Microsoft.
- Ajouter les deux comptes, parcourir, envoyer et télécharger : c'est Free. Copier directement d'un compte à l'autre est une tâche Sync (PLUS).
- Obtenir l'application : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Un OneDrive contient les photos de famille sur une ancienne adresse Hotmail. L'autre est venu avec le compte Outlook.com que vous utilisez aujourd'hui. Chaque fois qu'il vous faut un fichier de "l'autre", vous vous déconnectez, vous vous connectez, vous attendez un code de sécurité, puis vous recommencez tout pour revenir.

<!-- truncate -->

## Pourquoi l'application OneDrive vous oblige à vous déconnecter

C'est une limite de l'application, pas un défaut de vos comptes. En décembre 2026, les pages de Microsoft pour [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) et [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) indiquent toutes deux que vous ne pouvez ajouter "qu'un seul compte personnel" à l'application OneDrive. Pour ouvrir un autre compte personnel, vous vous déconnectez du compte actuel.

Si vos deux comptes sont un compte personnel et un compte professionnel ou scolaire, vous n'avez pas besoin de ce guide. L'application OneDrive peut contenir les deux et passer de l'un à l'autre.

RcloneView Mobile ne modifie ni l'application OneDrive ni vos comptes. Il se connecte directement à OneDrive et enregistre chaque connexion comme un cloud distinct ; deux comptes personnels sont donc deux entrées dans une liste. Vous pouvez aussi garder l'application OneDrive installée.

## Avant de commencer

- Un iPhone sous iOS 15.0 ou ultérieur, ou un téléphone Android sous Android 7.0 ou ultérieur.
- L'adresse e-mail et le mot de passe des deux comptes Microsoft.
- Un moyen de distinguer les comptes, comme un dossier qui n'existe que dans l'un d'eux.

## Configuration

### Étape 1 — Installer l'application

1. Installez **RcloneView: Photo Backup** depuis Google Play ou l'App Store. C'est le nom de RcloneView Mobile dans les stores.
2. Ouvrez-la et touchez **Add manually**. Il n'y a pas de compte RcloneView à créer.

Vous devriez maintenant voir le sélecteur **Add a cloud**.

### Étape 2 — Ajouter le premier compte OneDrive

1. Saisissez `OneDrive` dans le champ de recherche, ou faites défiler "Frequently used".
2. Touchez OneDrive. Donnez-lui un nom qui identifie le compte, par exemple `OneDrive Family`.
3. Continuez vers la page de connexion de Microsoft, qui s'ouvre dans un navigateur au sein de l'application. Connectez-vous avec le premier compte et acceptez les autorisations.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="Sélecteur Add a cloud de RcloneView Mobile avec un champ de recherche, Import from Desktop, les cartes Frequently used pour Google Drive, Amazon S3, WebDAV et SFTP, et une liste Object Storage" class="img-phone img-center" />

Vous devriez maintenant voir `OneDrive Family` sous "My clouds" dans l'onglet **Home**.

### Étape 3 — Ajouter le second compte

1. Dans **Home**, touchez le bouton **+** pour rouvrir **Add a cloud**.
2. Choisissez de nouveau OneDrive et donnez-lui un autre nom, par exemple `OneDrive Personal`.
3. Avant d'accepter quoi que ce soit sur la page de connexion, regardez quel compte elle affiche. Si elle propose le premier, choisissez d'utiliser un autre compte et saisissez la seconde adresse e-mail.

Vous devriez maintenant voir deux entrées OneDrive sous "My clouds". L'ajout du second n'a pas déconnecté le premier.

### Étape 4 — Ouvrir les deux

1. Touchez `OneDrive Family` et cherchez le dossier qui n'existe que là.
2. Revenez à **Home**, touchez `OneDrive Personal` et vérifiez que ses propres dossiers s'y trouvent.

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="Onglet Home de RcloneView Mobile avec My device en haut et quatre entrées de démonstration sous My clouds : Home NAS WebDAV, SFTP Server, S3 Archive et Encrypted NAS, et un bouton plus" class="img-phone img-center" />

La capture montre des clouds de démonstration. Le vôtre liste les deux noms OneDrive au même endroit, et pour changer de compte, il suffit de toucher l'autre nom.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Vérifier que cela a fonctionné

1. Fermez complètement l'application et rouvrez-la. Les deux entrées devraient s'ouvrir sans mot de passe.
2. Envoyez un petit fichier de test vers un compte : ouvrez un dossier, touchez le bouton d'envoi et choisissez **Photos & videos**, **Take photo** ou **Files**.
3. Ouvrez l'onglet **Transfers**. Le fichier devrait apparaître sous "Recently completed".
4. Vérifiez que le fichier est dans ce compte et pas dans l'autre.

## Passer un fichier d'un compte à l'autre

**Move** et **Copy** dans l'explorateur de fichiers fonctionnent à l'intérieur d'un seul cloud. Vos deux comptes comptent comme deux clouds ; choisissez donc l'une de ces options :

- **Quelques fichiers, Free :** ouvrez le menu "⋯" du fichier dans le premier compte et touchez **Download**. Ouvrez ensuite le second compte, touchez le bouton d'envoi, choisissez **Files** et sélectionnez le fichier que vous venez d'enregistrer. Il passe par votre téléphone ; il faut donc de l'espace de stockage et deux fois le volume de données.
- **Des dossiers entiers, avec une tâche Sync (PLUS) :** dans l'onglet **Sync**, créez un **New Sync job** avec un OneDrive comme source et l'autre comme destination. Choisissez **Backup**, qui ne supprime jamais à la destination, et utilisez **Preview changes** avant de le lancer. Les fichiers n'ont pas besoin d'être d'abord enregistrés sur le téléphone.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Où **Download** enregistre | App Fichiers > RcloneView | Download/RcloneView |
| "My device" dans l'application | Uniquement le dossier de l'application | Tout le stockage partagé, après avoir accordé "All files access" |
| Où sont conservées les connexions | iOS Keychain | Android Keystore |
| Obtenir PLUS | Achat intégré | Une clé de licence, ou l'import QR depuis RcloneView Desktop |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Les deux entrées affichent les mêmes fichiers | La page de connexion a réutilisé le premier compte | Dans **Home**, ouvrez le menu "⋯", utilisez **Delete** sur la seconde entrée et répétez l'étape 3. Cela retire la connexion ; les fichiers du cloud restent tels quels |
| "Re-authenticate" apparaît sur un compte | Cette connexion a expiré | Touchez-le et connectez-vous avec le même compte. L'autre n'est pas concerné |
| Vous ne trouvez pas un fichier par son nom | L'application n'a pas de recherche à l'intérieur d'un cloud | Ouvrez le dossier et triez par **Name** ou **Date** |
| "Sync is a PLUS feature" | Vous avez ouvert l'onglet **Sync** en Free | Pour quelques fichiers, utilisez **Download**, puis envoyez-les |

## FAQ

**Puis-je ajouter un troisième compte ?** Oui. Répétez l'étape 3 avec un autre nom.

**Est-ce que cela marche pour deux comptes Google Drive ou Dropbox ?** Oui. Choisissez Google Drive ou Dropbox dans **Add a cloud**, une fois par compte. L'application prend en charge 68 clouds, et des services différents figurent dans la même liste.

**Mes fichiers passent-ils par vos serveurs ?** Non. L'application communique directement avec OneDrive, sans serveur intermédiaire.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter les deux comptes OneDrive et les ouvrir côte à côte dans la liste : Free.
- Envoyer, **Download**, renommer, supprimer, et déplacer ou copier au sein d'un compte : Free.
- L'onglet **Transfers** : Free.
- Les tâches Sync entre les deux comptes : PLUS.

iPhone : achetez PLUS en achat intégré. Android : activez-le avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Avec les deux comptes sur le téléphone, faites de même sur votre ordinateur : [ouvrir un second OneDrive personnel sur un PC](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview). Si les deux sont déjà dans RcloneView Desktop, vous pouvez importer tous vos distants sur le téléphone avec un seul QR au lieu de vous reconnecter, et une licence PLUS couvre les deux applications.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Support Microsoft : utiliser OneDrive sur Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Support Microsoft : utiliser OneDrive sur iOS](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**Guides associés :**

- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — ouvrir quand même un second OneDrive personnel](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [Envoyer des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3 (gratuit)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile : sauvegardez, diffusez et synchronisez votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
