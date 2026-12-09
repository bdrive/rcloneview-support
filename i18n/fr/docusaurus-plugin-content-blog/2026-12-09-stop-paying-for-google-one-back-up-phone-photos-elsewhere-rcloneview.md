---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Stockage Google plein ? Gardez les nouvelles photos du téléphone sauvegardées dans un autre cloud — OneDrive, Dropbox ou pCloud"
authors:
  - steve
description: "Stockage Google plein ? Gardez les nouvelles photos du téléphone sauvegardées dans OneDrive, Dropbox ou pCloud avec Media Backup de RcloneView Mobile, sur iPhone et Android, étape par étape."
keywords:
  - 'Stockage Google plein ? Sauvegarder les nouvelles photos du téléphone dans un autre cloud'
  - stockage Google plein photos du téléphone
  - sauvegarder les photos du téléphone sur OneDrive au lieu de Google Photos
  - sauvegarde automatique des photos iPhone sur Dropbox
  - sauvegarder les photos Android sur pCloud
  - sauvegarde des photos de famille sans Google One
  - sauvegarde automatique des photos vers un autre cloud
  - RcloneView Mobile Media Backup
  - application RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Stockage Google plein ? Gardez les nouvelles photos du téléphone sauvegardées dans un autre cloud — OneDrive, Dropbox ou pCloud

:::tip[Réponse rapide]

- Dirigez la sauvegarde photo du téléphone vers un cloud où vous avez déjà de la place : **Media Backup** (PLUS) de RcloneView Mobile envoie les photos et vidéos de votre téléphone dans un dossier OneDrive, Dropbox ou pCloud, et continue d'ajouter les nouvelles.
- Six étapes dans l'application sur iPhone ou Android, puis désactivez la sauvegarde dans Google Photos pour que les nouvelles photos ne comptent plus dans le quota de Google. Ayez votre identifiant OneDrive, Dropbox ou pCloud sous la main.
- Ajouter le cloud et parcourir les fichiers est gratuit. Media Backup est PLUS : sur iPhone par achat intégré ; sur Android avec une clé de licence, ou par import QR depuis RcloneView Desktop.
- **Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

La bannière « stockage plein » revient sans cesse, et les photos de vos enfants en sont la cause. Le stockage gratuit de chaque compte Google est partagé entre Gmail, Google Drive et Google Photos ([Aide Google One](https://support.google.com/googleone/answer/9312312), en décembre 2026), donc chaque nouvelle vidéo du spectacle de l'école grignote aussi la place de vos e-mails. Vous payez déjà un forfait Microsoft 365 Famille, un compte Dropbox ou pCloud, et vous préféreriez que les nouvelles photos y aillent.

<!-- truncate -->

## Ce qui change, et ce qui ne change pas

- **Cela concerne les photos et vidéos de votre téléphone** : celles qui y sont déjà et chaque nouvelle que vous prenez.
- **Cela ne déplace pas votre bibliothèque Google Photos existante.** Les applications tierces ne peuvent pas la lire via l'API de Google : depuis le 31 mars 2025, la Google Photos Library API ne gère que les contenus que l'application a elle-même importés ([Google Photos APIs updates](https://developers.google.com/photos/support/updates), en décembre 2026). Pour obtenir une copie de tout ce qui est déjà dans Google Photos, utilisez Google Takeout, comme dans [Sauvegarder Google Photos avec Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

## Avant de commencer

- Un téléphone sous iOS 15 ou ultérieur, ou Android 7.0 ou ultérieur.
- Un compte OneDrive, Dropbox ou pCloud avec de la place pour vos photos, et son mot de passe.
- Une licence PLUS : Media Backup (PLUS) en a besoin, et l'application n'a pas d'essai intégré.
- Du Wi-Fi et un chargeur à proximité pour la première exécution : elle envoie tout ce qui est déjà sur le téléphone.

## Configuration

### Étape 1 — Installer l'application et obtenir PLUS

1. Installez **RcloneView: Photo Backup** depuis l'App Store ou Google Play.
2. Obtenez PLUS :
   - **iPhone :** achetez-le dans l'application ("Plus Yearly" ou "Plus Lifetime"). L'achat envoie aussi une clé de licence à votre adresse e-mail, que RcloneView Desktop accepte également.
   - **Android :** utilisez **Register license** avec votre e-mail et la clé de 16 caractères, ou importez le QR depuis RcloneView Desktop.

Vous devriez maintenant voir votre licence dans **Settings**, par exemple "Lifetime License" ou "Subscription · until \{date\}", au lieu de "Using RcloneView for free".

### Étape 2 — Ajouter OneDrive, Dropbox ou pCloud

1. Sur le premier écran, touchez **Add manually** (ou **Import** si le cloud est déjà dans RcloneView Desktop).
2. Dans "Add a cloud", tapez `OneDrive`, `Dropbox` ou `pCloud` dans le champ de recherche et choisissez-le.
3. Connectez-vous sur la page qui s'ouvre dans l'application et autorisez l'accès.

Vous devriez maintenant voir le cloud sous "My clouds" dans l'onglet **Home**. Touchez-le et ouvrez un dossier une fois, pour vérifier que la connexion fonctionne.

### Étape 3 — Ouvrir Media Backup et autoriser l'accès aux photos

1. Touchez l'onglet **Media Backup** et suivez l'introduction.
2. Autorisez l'accès aux photos et vidéos quand le téléphone le demande.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Premier écran Media Backup de RcloneView Mobile : Keep your photos and videos safe, avec des cartes pour n'importe quel cloud, Wi-Fi uniquement et ne jamais supprimer les fichiers du cloud, et un bouton Start backup" class="img-phone img-center" />

Sur iPhone, si vous n'autorisez que certaines photos, l'application indique "Only the photos you selected will be backed up". Pour une archive familiale, autorisez l'accès complet, ou touchez "Change selection" plus tard.

L'écran suivant devrait maintenant demander "Where do we back up?".

### Étape 4 — Choisir le cloud et un dossier

1. Sous "Where do we back up?", touchez le cloud de l'étape 2.
2. Définissez le dossier de sauvegarde. Si les deux parents sauvegardent dans le même OneDrive ou Dropbox, donnez à chaque téléphone son propre dossier, par exemple `photos-mom` et `photos-dad`.
3. Vérifiez le chemin complet dans la ligne d'aperçu.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Écran Where do we back up? de RcloneView Mobile avec Home NAS WebDAV sélectionné parmi SFTP Server, S3 Archive et Encrypted NAS, media-backup saisi comme dossier de sauvegarde et un aperçu du chemin" class="img-phone img-center" />

La capture montre des serveurs de démonstration ; votre cloud apparaît dans la même liste.

Chaque téléphone a une seule destination de sauvegarde.

### Étape 5 — Choisir l'organisation des dossiers

1. Sous "Folder layout", gardez **Year / Month folders**, la valeur par défaut.

Des dossiers par année et par mois permettent de retrouver facilement « Noël 2026 » des années plus tard.

### Étape 6 — Définir les règles et démarrer

1. Sous "Backup rules", laissez **Only on Wi-Fi** activé, pour qu'un séjour à l'étranger n'épuise pas votre forfait de données.
2. Laissez **Minimum battery** à 30 %.
3. Laissez **Photos** et **Videos** activés. Les captures d'écran sont désactivées par défaut ; activez-les seulement si vous les voulez.
4. Touchez **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Écran Backup rules de RcloneView Mobile avec Only on Wi-Fi activé, Minimum battery à 30 pour cent, Photos et Videos activés, Screenshots désactivé, et le bouton Start backup" class="img-phone img-center" />

Vous devriez maintenant voir "Looking through your media" pendant que l'application analyse, puis un compteur d'envois. Les photos sont envoyées dans leur format d'origine : le HEIC reste en HEIC, et les paires RAW+JPG sont envoyées toutes les deux.

### Étape 7 — Empêcher Google Photos de remplir le stockage Google

Ne faites cela qu'après que la vérification d'intégrité de « Vérifier que ça a marché » indique que tous les éléments sont vérifiés, pour qu'il n'y ait jamais de trou.

1. Ouvrez l'application Google Photos et touchez votre photo de profil.
2. Touchez **Photos settings** › **Backup**, et désactivez **Backup** ([Aide Google Photos](https://support.google.com/photos/answer/6193313), étapes pour Android, en décembre 2026).

Vous devriez maintenant voir l'interrupteur **Backup** désactivé dans Google Photos ; les nouvelles photos ne vont plus que vers votre autre cloud.

## Vérifier que ça a marché

1. Dans l'onglet **Media Backup**, touchez **Run check now** sous "Check backup integrity". Cela compare les contenus de votre téléphone avec les copies dans le cloud.
2. Attendez "All items verified (\{count\})". S'il indique "Missing files detected", l'application renvoie ce qui manque ; relancez la vérification ensuite.
3. Activez **Monthly auto check**.
4. Ouvrez le cloud dans l'onglet **Home**, ou sur votre ordinateur, et regardez dans un dossier `Year/Month`.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Envois en arrière-plan | iOS décide quand l'application peut s'exécuter en arrière-plan, donc l'essentiel des envois a lieu quand l'application est ouverte. Ouvrez-la de temps en temps en Wi-Fi | S'exécute comme service de premier plan. Réglez l'utilisation de la batterie de l'application sur "Unrestricted" pour que l'économiseur de batterie du fabricant ne l'arrête pas |
| Live Photos | Seule l'image fixe est sauvegardée | — |
| Obtenir PLUS | Achat intégré | Clé de licence, ou import QR depuis RcloneView Desktop |
| Free up space (PLUS) | Disponible | Android 11 ou ultérieur |

## Aller plus loin : libérer aussi le téléphone

Une fois que la vérification indique que tout est vérifié, **Free up space** (PLUS, dans Media Backup) ne supprime du téléphone que les éléments identiques à leur copie dans le cloud. Touchez **Start check**, puis le bouton `Remove {count} ({size})`. Les éléments supprimés vont dans « Supprimés récemment » sur iPhone, ou dans la corbeille du système et la **Trash** de l'application sur Android, pendant 30 jours. Les copies dans OneDrive, Dropbox ou pCloud ne sont jamais touchées. Sur un iPhone avec Photos iCloud activé, supprimer une photo la supprime aussi d'iCloud et de vos autres appareils Apple.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| "Media backup is a PLUS feature" | Pas de licence PLUS sur ce téléphone | Achetez PLUS dans l'application (iPhone), ou **Register license** / importez le QR depuis le bureau (Android) |
| "Backup hasn't progressed for a day" | Pas de Wi-Fi, ou batterie sous **Minimum battery** | Connectez-vous au Wi-Fi et rechargez, ou ajustez "Backup rules" |
| Les envois s'arrêtent quand l'application est fermée (Android) | L'économiseur de batterie restreint l'application | Réglez l'utilisation de la batterie sur "Unrestricted" |
| Les envois rampent sur iPhone | iOS ne laisse l'application s'exécuter en arrière-plan que de temps en temps | Laissez l'application ouverte en Wi-Fi et en charge jusqu'à la fin de la première exécution |
| Un élément échoue avec un message de connexion | La connexion OneDrive, Dropbox ou pCloud a expiré | Utilisez "Re-authenticate" sur le cloud, puis touchez **Retry** |

## FAQ

**Est-ce que cela libère de la place dans mon compte Google ?** Pas à lui seul. Cela empêche les nouvelles photos de s'y ajouter une fois la sauvegarde Google Photos désactivée. La place ne revient que lorsque vous supprimez des éléments de Google Photos, alors faites d'abord une copie avec Takeout.

**Est-ce que ça marche avec 68 clouds ou seulement ces trois-là ?** RcloneView Mobile fonctionne avec 68 clouds. OneDrive, Dropbox et pCloud sont simplement des choix courants pour les familles.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter OneDrive, Dropbox ou pCloud, parcourir, envoyer et télécharger des fichiers : gratuit.
- Media Backup (sauvegarde automatique des photos et vidéos) : PLUS.
- Check backup integrity : PLUS, inclus dans Media Backup.
- Free up space : PLUS (Android 11 ou ultérieur sur Android).

iPhone : achetez PLUS dans l'application. Android : activez avec une clé de licence, ou par import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Vous avez déjà quelques années de photos dans Google Photos ? Exportez-les une fois avec Google Takeout et copiez-les dans le même cloud, en suivant [Sauvegarder Google Photos avec Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview). Si vous utilisez RcloneView sur un ordinateur, vous pouvez importer tous ses distants avec un seul QR (**Send to Mobile**) au lieu de vous reconnecter sur chaque téléphone, et une seule licence PLUS couvre les deux applications.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Aide Google One : fonctionnement de votre espace de stockage Google](https://support.google.com/googleone/answer/9312312) · [Aide Google Photos : sauvegarder des photos et des vidéos](https://support.google.com/photos/answer/6193313) · [Google Photos APIs : mises à jour](https://developers.google.com/photos/support/updates)

---

**Guides associés :**

- [Types de licence RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Sauvegarder Google Photos sur un disque externe ou un NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Stockage cloud plein ? 5 façons de libérer de l'espace sur plusieurs clouds](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
