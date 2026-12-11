---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Sauvegarder les photos Android sur OneDrive, puis libérer de l'espace sur le téléphone en toute sécurité — seules les copies vérifiées sont supprimées"
authors:
  - casey
description: "Sauvegardez les photos Android sur OneDrive avec RcloneView Mobile, vérifiez chaque élément, puis libérez de l'espace en toute sécurité : seules les photos identiques à leur copie OneDrive sont supprimées."
keywords:
  - Sauvegarder les photos Android sur OneDrive, puis libérer de l'espace sur le téléphone en toute sécurité
  - sauvegarder les photos Android sur OneDrive
  - libérer de l'espace après la sauvegarde Android
  - supprimer du téléphone les photos sauvegardées en toute sécurité
  - application de sauvegarde photo Android OneDrive
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 libérer de l'espace photos
  - stockage du téléphone plein photos OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarder les photos Android sur OneDrive, puis libérer de l'espace sur le téléphone en toute sécurité — seules les copies vérifiées sont supprimées

:::tip[Réponse rapide]

- **Media Backup** (PLUS) de RcloneView Mobile copie vos photos et vidéos Android dans un dossier OneDrive. **Free up space** (PLUS) retire ensuite du téléphone uniquement les éléments identiques à leur copie OneDrive, et les place dans la corbeille pendant 30 jours.
- Sept étapes, toutes sur le téléphone : activer PLUS, ajouter OneDrive, lancer la sauvegarde, lancer la vérification d'intégrité, puis la vérification d'espace et la suppression. Free up space nécessite Android 11 ou version ultérieure.
- Ajouter OneDrive et le parcourir est gratuit. Media Backup et Free up space sont PLUS ; sur Android, l'activation se fait avec une clé de licence ou un import par QR depuis RcloneView Desktop.

:::

Votre téléphone indique que le stockage est presque plein, l'essentiel, c'est la pellicule, et vous payez déjà OneDrive via Microsoft 365. Vous voulez les photos d'abord dans OneDrive, puis hors du téléphone, sans serveur à faire tourner et sans risquer de supprimer une photo qui n'a jamais atteint le cloud.

<!-- truncate -->

## Avant de commencer

- Un téléphone Android. Media Backup (PLUS) fonctionne à partir d'Android 7.0 ; Free up space (PLUS) nécessite Android 11 ou version ultérieure.
- Un compte OneDrive (personnel ou professionnel) avec de la place pour la pellicule, et ses identifiants.
- Une licence PLUS pour les deux fonctions. L'application n'a pas d'essai intégré.
- Du temps et de l'énergie pour la première exécution : elle envoie toute la bibliothèque, lancez-la donc en Wi-Fi avec le chargeur branché.

RcloneView Mobile communique directement avec OneDrive, l'un des 68 clouds qu'elle prend en charge. Rien ne s'exécute entre le téléphone et Microsoft, et il n'y a aucun compte RcloneView à créer.

## Configuration

### Étape 1 — Installer l'application et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis Google Play.
2. Ouvrez **Settings**, puis License Management, et touchez **Register license**. Saisissez votre e-mail et la clé de 16 caractères.

Vous devez maintenant voir « Lifetime License » ou « Subscription · until \{date\} » dans **Settings**, et non « Using RcloneView for free ». Si RcloneView Desktop a déjà PLUS, l'import par QR de l'étape 2 apporte la licence avec lui et vous pouvez sauter cette étape.

### Étape 2 — Ajouter OneDrive

Choisissez l'une des deux méthodes :

1. **Depuis le téléphone :** touchez **Add manually**, recherchez `OneDrive` dans « Add a cloud » et connectez-vous à Microsoft sur la page qui s'ouvre dans l'application.
2. **Depuis RcloneView Desktop :** si OneDrive y est déjà un distant ([comment l'ajouter](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)), cliquez sur **Send to Mobile** dans l'onglet **Remote** du bureau. Sur le téléphone, touchez **Import from Desktop** → **Start QR Scan**, saisissez le code PIN à 6 chiffres, puis **Import**. Le QR expire au bout de 60 secondes.

Vous devez maintenant voir OneDrive sous « My clouds » dans l'onglet **Home**. Ouvrez-le une fois pour confirmer que la connexion fonctionne.

### Étape 3 — Choisir le dossier OneDrive

1. Ouvrez l'onglet **Media Backup**, parcourez l'introduction et autorisez l'accès aux photos et vidéos.
2. Sous « Where do we back up? », sélectionnez votre distant OneDrive.
3. Définissez un dossier de sauvegarde comme `Pictures/phone-backup`, pour que la sauvegarde reste séparée de ce que d'autres appareils déposent dans OneDrive.

Vous devez maintenant voir OneDrive sélectionné et le chemin complet dans l'aperçu.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Écran Where do we back up? de RcloneView Mobile avec le distant de démonstration Home NAS WebDAV sélectionné, d'autres distants de démonstration listés, media-backup comme dossier de sauvegarde et l'aperçu du chemin de destination" class="img-phone img-center" />

La capture a été prise sur iPhone avec des distants de démonstration ; votre liste affiche OneDrive. Un téléphone sauvegarde vers une seule destination.

### Étape 4 — Choisir l'organisation et les règles, puis démarrer

1. Sous « Folder layout », gardez **Year / Month folders** (recommandé).
2. Sous « Backup rules », laissez **Only on Wi-Fi** activé et **Minimum battery** à 30 %. Gardez **Photos** et **Videos** activés.
3. Touchez **Start backup**.

Vous devez maintenant voir « Looking through your media », puis le compteur d'envoi. Les fichiers arrivent dans leur format d'origine : le HEIC reste en HEIC, et les paires RAW+JPG sont envoyées toutes les deux.

Laissez l'application tourner en arrière-plan. Android la maintient active comme service au premier plan, mais l'économiseur de batterie de certains fabricants l'arrête : réglez l'utilisation de la batterie de l'application sur **Unrestricted** lorsque l'application le suggère.

## Vérifier que cela fonctionne

Ne libérez aucun espace avant que cette vérification réussisse.

1. Dans l'onglet **Media Backup**, attendez que le compteur indique que tout est terminé avec 0 erreur.
2. Sous « Check backup integrity », touchez **Run check now**. L'application compare les médias du téléphone avec la copie OneDrive et renvoie tout ce qui manque.
3. Ouvrez OneDrive dans l'onglet **Home** et entrez dans le dossier du mois en cours.

Vous devez maintenant voir « All items verified (\{count\}) ». « Missing files detected » signifie que la vérification a trouvé des manques et les envoie ; relancez-la une fois terminée.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Media Backup de RcloneView Mobile terminé : DONE 48/48 items avec Done 48, Pending 0 et Errors 0, les règles de sauvegarde et la carte Check backup integrity" class="img-phone img-center" />

Activez aussi **Monthly auto check**, pour que la comparaison se répète d'elle-même.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Libérer de l'espace sur le téléphone

### Étape 5 — Lancer la vérification d'espace

1. Dans l'onglet **Media Backup**, ouvrez **Delete backed-up photos from phone**.
2. Touchez **Start check**.

L'application compare de nouveau chaque photo et vidéo à sa copie OneDrive, par le hash du cloud, la taille et la somme de contrôle enregistrée à l'envoi. Seuls les éléments qui passent sont proposés à la suppression.

### Étape 6 — Examiner ce qui sera supprimé

1. Lisez le résumé : combien d'éléments peuvent être supprimés et combien d'espace ils occupent.
2. Regardez les éléments exclus et leurs raisons, par exemple « Edited — the original wasn't backed up » ou « Saved with another original (such as RAW) that wasn't backed up ». Ceux-là restent sur le téléphone.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Examen de la libération d'espace dans RcloneView Mobile : 48 items can be removed, environ 136 Mo, la ligne de vérification Verified by cloud hash 0 · by size 48, une grille mensuelle de photos sélectionnées et le bouton Remove 48 (136 MB)" class="img-phone img-center" />

La ligne « Verified by cloud hash … · by size … » indique comment chaque élément a été comparé. La capture (prise sur iPhone) provient d'un serveur de démonstration qui ne fournit pas de hash, donc les 48 éléments y ont été comparés par la taille.

### Étape 7 — Supprimer et garder le filet de sécurité

1. Touchez `Remove {count} ({size})`.

Vous devez maintenant voir l'espace libre du téléphone augmenter. Les éléments supprimés vont dans la corbeille système d'Android et dans la **Trash** propre à l'application, et restent récupérables pendant 30 jours. Les copies OneDrive ne sont jamais touchées.

## iPhone et Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 ou version ultérieure | Disponible ; avec Photos iCloud activé, la suppression atteint aussi vos autres appareils Apple |
| Où vont les éléments supprimés | Corbeille système et **Trash** de l'application, 30 jours | « Supprimés récemment », 30 jours |
| Sauvegarde en arrière-plan | Service au premier plan ; utilisation de la batterie **Unrestricted** | iOS décide quand l'application s'exécute ; l'essentiel de l'envoi se fait application ouverte |
| Obtenir PLUS | Clé de licence, ou import par QR depuis RcloneView Desktop | Achat intégré, clé de licence ou import par QR |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| « Media backup is a PLUS feature » | Aucune licence PLUS sur le téléphone | Utilisez **Register license**, ou importez le QR depuis RcloneView Desktop |
| La connexion OneDrive professionnelle demande l'approbation d'un administrateur | Votre organisation bloque les applications non approuvées ; l'application se connecte avec le client ID partagé de rclone | Demandez à votre administrateur de l'approuver (Path A dans [« Need admin approval » lors de la connexion à OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)) |
| Des éléments échouent après des semaines sans problème | La connexion OneDrive a expiré | Utilisez « Re-authenticate » sur le cloud, puis **Retry** |
| Les envois s'arrêtent écran éteint | La gestion de la batterie a mis l'application en pause | Réglez l'utilisation de la batterie sur **Unrestricted** |
| Moins d'éléments proposés à la suppression que prévu | Ils ne correspondaient pas à leur copie dans le cloud ou ont été modifiés | Lisez les raisons d'exclusion ; lancez **Run check now** et vérifiez de nouveau |

## FAQ

**Supprimer des photos du téléphone les supprime-t-il de OneDrive ?** Non. Free up space n'agit que sur le téléphone, et Media Backup ne supprime jamais de fichiers dans le cloud.

**J'ai supprimé une photo que je voulais garder sur le téléphone. Puis-je la récupérer ?** Oui, pendant 30 jours depuis la corbeille système ou la **Trash** de l'application. Ensuite, téléchargez-la depuis OneDrive dans le navigateur de fichiers de l'application.

**Dois-je installer un serveur, comme avec une application photo auto-hébergée ?** Non. L'application se connecte directement à OneDrive ; un serveur domestique est facultatif, pas obligatoire.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter OneDrive, import par QR depuis le bureau, parcourir et télécharger : gratuit.
- Media Backup et Check backup integrity : PLUS.
- Free up space : PLUS (Android 11+).

iPhone : achetez PLUS par achat intégré. Android : activez-le avec une clé de licence ou un import par QR depuis RcloneView Desktop. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois la pellicule à l'abri dans OneDrive, découvrez ce que l'application fait d'autre avec ce cloud dans [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud). Vous utilisez déjà RcloneView Desktop ? Importez tous ses distants avec un seul QR, et une licence PLUS couvre les deux applications.

**Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Guides associés :**

- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Stockage Google plein ? Continuez à sauvegarder les nouvelles photos du téléphone dans un autre cloud — OneDrive, Dropbox ou pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud, configurés depuis votre ordinateur](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
