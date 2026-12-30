---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "Sauvegarder automatiquement les photos et vidéos de terrain de votre téléphone vers le OneDrive de votre université — et les vérifier"
authors:
  - kai
description: "Sauvegardez les photos et vidéos de terrain de votre téléphone vers le OneDrive de votre université avec RcloneView Mobile : dossiers datés, règles Wi-Fi et contrôle d'intégrité."
keywords:
  - sauvegarder automatiquement les photos et vidéos de terrain du téléphone vers le OneDrive de l'université
  - sauvegarde de photos de terrain
  - sauvegarder les photos du téléphone sur le OneDrive de l'université
  - sauvegarde de données de recherche depuis un téléphone
  - sauvegarde de photos OneDrive compte professionnel ou scolaire
  - photos de terrain dossiers datés sauvegarde cloud
  - vérifier la sauvegarde des photos du téléphone OneDrive
  - Need admin approval OneDrive université
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarder automatiquement les photos et vidéos de terrain de votre téléphone vers le OneDrive de votre université — et les vérifier

:::tip[Réponse rapide]

- Dans RcloneView Mobile, dirigez **Media Backup** (PLUS) vers un dossier du OneDrive de votre université. Les nouvelles photos et vidéos sont envoyées dans des dossiers datés, et **Check backup integrity** (PLUS) compare le téléphone avec le cloud.
- Quatre étapes sur le téléphone, à faire avant le départ : pour un compte universitaire, le service informatique devra peut-être approuver l'app. Sur iPhone, l'essentiel de l'envoi se fait pendant que l'app est ouverte.
- Ajouter OneDrive et le parcourir est gratuit. iPhone : achat intégré. Android : clé de licence, ou import QR depuis RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Vous photographiez des quadrats, des tranchées, des lieux d'entretien ou des relevés d'instruments avec votre téléphone, et pendant plusieurs jours il détient la seule copie. Vous voulez ces fichiers dans le stockage fourni par votre université, classés par date pour correspondre à vos notes de terrain, avec la preuve que rien ne manque avant que le téléphone ne retourne dans une poche mouillée.

<!-- truncate -->

## Avant de partir sur le terrain

- **Consultez votre plan de gestion des données.** Le droit de mettre des photos de terrain dans un cloud dépend de la façon dont votre établissement les classe ; consultez donc d'abord votre plan de gestion des données ou interrogez l'équipe chargée des données de recherche. Soyez particulièrement attentif aux personnes identifiables et aux lieux sensibles : les fichiers sont envoyés dans leur format d'origine et, sur Android, cela inclut la position intégrée.
- **Testez la connexion à OneDrive sur le campus.** De nombreuses universités limitent les apps autorisées à se connecter à un compte professionnel ou scolaire. Si le service informatique doit l'approuver, mieux vaut l'apprendre cette semaine qu'à la station de terrain.
- **Sachez ce qui est sauvegardé.** Media Backup (PLUS) couvre toute la photothèque du téléphone, pas un seul album. Si les photos personnelles doivent rester en dehors, voir « Exclure les photos personnelles » plus bas.
- **Prévoyez à part les enregistrements vocaux.** Ce ne sont ni des photos ni des vidéos, donc Media Backup les ignore. Une méthode manuelle gratuite figure dans la FAQ.
- **Un téléphone** sous iOS 15 ou version ultérieure, ou Android 7.0 ou version ultérieure, et une licence PLUS.

## Configuration

### Étape 1 — Installer l'app et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis Google Play ou l'App Store.
2. Sur iPhone, achetez PLUS dans l'app. Sur Android, ouvrez **Settings** et utilisez **Register license** avec votre e-mail et votre clé de licence, ou récupérez la licence par un import QR depuis RcloneView Desktop.

Vous devriez maintenant voir l'état de votre licence dans **Settings** au lieu de "Using RcloneView for free".

### Étape 2 — Connecter le OneDrive de votre université

1. Touchez **Add manually** et cherchez `OneDrive` dans le sélecteur **Add a cloud**.
2. Donnez-lui un nom impossible à confondre avec un compte privé, par exemple `Uni OneDrive`.
3. Connectez-vous avec votre adresse universitaire sur la page Microsoft qui s'ouvre dans l'app, puis effectuez la vérification habituelle de votre établissement.

Vous devriez maintenant voir `Uni OneDrive` sous "My clouds" dans l'onglet **Home**. Ouvrez-le et vérifiez que vous reconnaissez les dossiers.

Si Microsoft affiche plutôt "Need admin approval" ou "Approval required", arrêtez-vous là. C'est votre université qui décide quelles apps les utilisateurs peuvent autoriser, comme l'explique la [présentation du consentement](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) de Microsoft (en décembre 2026), et aucun réglage de l'app n'y change rien. Envoyez au service informatique une capture d'écran avec [cette explication du message](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). En cas de refus, demandez quel stockage est pris en charge : l'app communique directement avec 68 clouds, dont Google Drive et des serveurs SFTP comme une machine du laboratoire.

### Étape 3 — Choisir le dossier et l'organisation par date

1. Ouvrez l'onglet **Media Backup**, suivez l'introduction et autorisez l'accès à vos photos et vidéos.
2. Sous "Where do we back up?", sélectionnez `Uni OneDrive`.
3. Dans **Backup folder path**, saisissez un dossier de projet comme `Fieldwork/phone-photos`, ou touchez **Browse folders** pour en choisir un. Touchez **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Écran Where do we back up? de RcloneView Mobile avec un distant WebDAV de démonstration sélectionné, trois autres distants de démonstration, le champ Backup folder path réglé sur media-backup, Browse folders, un aperçu du chemin et le bouton Continue" class="img-phone img-center" />

L'aperçu sous le champ du chemin montre où iront les fichiers, avec votre distant à la place de ceux de démonstration de la capture. L'app n'a qu'une seule destination de sauvegarde ; choisissez donc le compte qui doit conserver les archives du projet.

4. Sous "Folder layout", choisissez **Year / Month / Day folders** et touchez **Continue**.

Vous devriez maintenant voir l'écran "Backup rules". Avec un dossier par jour, les photos se rapprochent vite d'une page datée du carnet.

### Étape 4 — Définir les règles et démarrer

1. Sous "Backup rules", laissez **Only on Wi-Fi** activé (réglage par défaut) si les données mobiles sont rares ou chères.
2. Réglez **Minimum battery**. La valeur par défaut est 30 % ; augmentez-la si le téléphone vous sert aussi de GPS.
3. Laissez **Photos** et **Videos** activés. N'activez **Screenshots** que si vous capturez ainsi des relevés d'app ou des cartes.
4. Touchez **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Écran Backup rules de RcloneView Mobile avec Only on Wi-Fi activé, Minimum battery à 30 %, Photos et Videos activés, Screenshots désactivé et le bouton Start backup" class="img-phone img-center" />

Vous devriez maintenant voir "Looking through your media", puis la progression de l'envoi. Les photos existantes sont incluses ; laissez donc cette première exécution se terminer chez vous, pour ne garder que les nouveaux fichiers pendant le voyage.

## Sur le terrain

Attendez-vous à ce que la sauvegarde patiente. Avec une connexion instable, elle se met en pause et reprend quand les règles sont remplies ; il se peut qu'elle ne se termine qu'à votre retour en ville. Tant que le contrôle ci-dessous n'est pas réussi, considérez le téléphone comme la seule copie.

- **Chaque soir :** connectez-vous au Wi-Fi de la station ou de l'auberge, branchez le téléphone et ouvrez l'app.
- **Sur iPhone :** laissez l'app ouverte pendant l'envoi. C'est iOS qui décide quand les apps peuvent travailler en arrière-plan.
- **Sur Android :** réglez l'utilisation de la batterie de l'app sur **Unrestricted**, pour que le gestionnaire de batterie du téléphone n'arrête pas la sauvegarde.
- **Après plusieurs jours hors ligne :** vous verrez peut-être "Backup hasn't progressed for a day". C'est un rappel, pas une perte de données.

## Vérifier que cela a fonctionné

1. Dans l'onglet **Media Backup**, vérifiez que **Pending** et **Errors** sont tous deux à 0.
2. Dans le même onglet, touchez **Check backup integrity** (PLUS). L'app compare les médias du téléphone avec le cloud. Le même contrôle se trouve dans "Backup settings" sous le nom **Run check now**.
3. Dans l'onglet **Home**, ouvrez `Uni OneDrive` et regardez le dossier d'un jour dont vous vous souvenez.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Écran Media backup de RcloneView Mobile après un contrôle d'intégrité : 48 éléments sur 48 terminés, Pending 0, Errors 0 et le message All items verified (48)" class="img-phone img-center" />

Vous devriez maintenant voir "All items verified" avec le nombre d'éléments. Si "Missing files detected" s'affiche, l'app renvoie ces éléments ; restez en Wi-Fi et refaites le contrôle ensuite. Pour les longs projets, activez **Monthly auto check** dans "Backup settings".

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Exclure les photos personnelles

- **iPhone :** quand iOS demande l'accès aux photos, n'autorisez que les photos sélectionnées. L'app indique alors "Only the photos you selected will be backed up", et **Change selection** permet d'en ajouter. Vous devez ajouter vous-même les photos de terrain de chaque jour.
- **Sur les deux téléphones :** utilisez **Exclude from backup** sur les éléments que vous ne voulez pas envoyer.
- **Appareil dédié :** avec un téléphone de projet sans contenu privé, la question ne se pose pas.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Sauvegarde en arrière-plan | Quand iOS l'autorise ; l'essentiel de l'envoi se fait avec l'app ouverte | Continue de tourner ; sur certains téléphones, la batterie doit être réglée sur **Unrestricted** |
| Live Photos | Seule l'image fixe est sauvegardée | — |
| Obtenir PLUS | Achat intégré | Clé de licence, ou import QR depuis RcloneView Desktop |

## En cas de problème

| Symptôme | Cause | Solution |
|---|---|---|
| "Need admin approval" à la connexion | L'université limite les apps autorisées à se connecter | Demandez l'approbation au service informatique, ou utilisez un stockage qu'il prend en charge |
| Rien n'est envoyé au campement | Pas de Wi-Fi, ou batterie sous votre minimum | Rechargez et connectez-vous à un Wi-Fi. Ne désactivez **Only on Wi-Fi** que si votre forfait de données le permet |
| L'envoi s'arrête avec un message de connexion | La session universitaire a expiré | Touchez **Re-authenticate** et reconnectez-vous |
| Des éléments figurent sous **Errors** | La connexion a été coupée, ou le cloud a refusé le fichier | Lisez la raison affichée, puis touchez **Retry** |

## FAQ

**Comment sauvegarder des enregistrements d'entretiens ?** Enregistrez-les ou exportez-les dans les fichiers du téléphone, ouvrez le dossier du projet dans `Uni OneDrive` depuis l'onglet **Home**, et envoyez-les avec **Files**. C'est gratuit, mais manuel.

**Si je supprime une photo du téléphone, disparaît-elle de OneDrive ?** Non. L'app précise "We never delete cloud files".

**Une seule copie dans OneDrive suffit-elle ?** Pas pour des données que vous ne pouvez pas recueillir à nouveau. Gardez une deuxième copie à un endroit qui ne dépend pas du même compte, comme un serveur du laboratoire ou un autre cloud ; le lien sous « Étape suivante » présente une méthode.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter OneDrive, le parcourir et envoyer des fichiers à la main : gratuit
- Media Backup : PLUS
- Check backup integrity : PLUS

iPhone : PLUS est un achat intégré. Android : clé de licence, ou import QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

De retour à votre bureau, faites la deuxième copie : [sauvegarder des données de recherche hors site et les vérifier par sommes de contrôle](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview). Si vous y utilisez RcloneView Desktop, un seul QR transfère tous ses distants sur le téléphone, et une licence PLUS couvre les deux apps.

**Obtenir RcloneView Mobile** ("RcloneView: Photo Backup") : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Microsoft : consentement de l'utilisateur et de l'administrateur](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**Guides associés :**

- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["Need admin approval" lors de la connexion à OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Sauvegarder des données de recherche hors site et les vérifier par sommes de contrôle](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copier des fichiers d'un HPC universitaire ou d'un serveur de laboratoire sans ligne de commande](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
