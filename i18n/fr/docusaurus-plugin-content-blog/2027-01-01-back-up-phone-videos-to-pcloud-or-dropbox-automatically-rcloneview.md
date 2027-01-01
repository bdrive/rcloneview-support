---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "Sauvegarder automatiquement les vidéos du téléphone sur pCloud ou Dropbox en Wi-Fi uniquement — avec RcloneView Mobile"
authors:
  - alex
description: "Sauvegardez automatiquement les vidéos du téléphone sur pCloud ou Dropbox en Wi-Fi uniquement. Réglez Media Backup de RcloneView Mobile en cinq étapes et vérifiez chaque clip."
keywords:
  - sauvegarder automatiquement les vidéos du téléphone sur pCloud ou Dropbox en Wi-Fi uniquement
  - sauvegarder les vidéos du téléphone sur pCloud
  - sauvegarder les vidéos du téléphone sur Dropbox
  - sauvegarde vidéo automatique en Wi-Fi uniquement
  - envoyer automatiquement les vidéos iPhone vers Dropbox
  - sauvegarde des vidéos Android sur pCloud
  - sauvegarde des vidéos du téléphone en qualité d'origine
  - sauvegarde des rushes de téléphone pour freelances
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sauvegarder automatiquement les vidéos du téléphone sur pCloud ou Dropbox en Wi-Fi uniquement — avec RcloneView Mobile

:::tip[Réponse rapide]

- Activez **Media Backup** (PLUS) dans RcloneView Mobile, choisissez pCloud ou Dropbox comme destination et laissez **Only on Wi-Fi** activé. Il l'est par défaut.
- Cinq étapes sur le téléphone. Préparez vos identifiants pCloud ou Dropbox et une licence PLUS ; aucun ordinateur n'est nécessaire.
- Ajouter le cloud, le parcourir et envoyer des clips à la main est gratuit. Sur iPhone, iOS décide quand les envois en arrière-plan s'exécutent ; la plupart ont donc lieu quand l'application est ouverte.
- Obtenir l'application : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Vous filmez au téléphone pour le travail : des coulisses, des plans de produits, une courte interview pour la chaîne d'un client. Les fichiers sont lourds, un forfait mobile n'est pas fait pour les envoyer, et ils restent sur le téléphone jusqu'à ce que vous pensiez à les déplacer. Vous voulez chaque clip dans le compte pCloud ou Dropbox que vous utilisez déjà, dans sa qualité d'origine, sans avoir à y penser.

<!-- truncate -->

## Avant de commencer

- **Un téléphone** sous iOS 15 ou version ultérieure, ou Android 7.0 ou version ultérieure.
- **Un compte pCloud ou Dropbox** avec assez de place pour vos vidéos. La première exécution inclut les vidéos déjà présentes sur le téléphone, pas seulement les nouvelles ; comparez donc la taille de votre photothèque avec l'espace libre du cloud.
- **Une licence PLUS.** Media Backup (PLUS) est la fonction qui envoie toute seule.
- **Une décision : pCloud ou Dropbox ?** L'application a une seule destination de sauvegarde ; choisissez donc le compte où vous voulez l'archive. Une seconde copie dans l'autre cloud est possible, et elle est décrite plus bas.

Si vous choisissez Dropbox et que son application de bureau synchronise tout votre compte, les nouvelles vidéos peuvent aussi arriver sur le disque de votre ordinateur. La [synchronisation sélective](https://help.dropbox.com/sync/selective-sync-overview) de Dropbox permet d'exclure le dossier de sauvegarde (en janvier 2027).

## Configuration

### Étape 1 — Installer l'application et activer PLUS

1. Installez **RcloneView: Photo Backup** depuis Google Play ou l'App Store.
2. iPhone : achetez PLUS dans l'application. Android : dans **Settings** › License Management, utilisez **Register license** avec votre e-mail et votre clé de licence, ou **Import QR from desktop**.

Vous devriez maintenant voir l'état de votre licence dans **Settings**.

### Étape 2 — Ajouter pCloud ou Dropbox

1. Touchez **Add manually** sur le premier écran pour ouvrir le sélecteur **Add a cloud**.
2. Saisissez `pCloud` ou `Dropbox` dans le champ de recherche et touchez le résultat.
3. Donnez-lui un nom que vous reconnaîtrez, par exemple `Client Dropbox`.
4. Connectez-vous sur la page qui s'ouvre dans l'application et autorisez l'accès.

Vous devriez maintenant voir le cloud sous « My clouds » dans l'onglet **Home**. Touchez-le une fois pour vérifier que vos dossiers se chargent et qu'il s'agit du bon compte.

### Étape 3 — Choisir où vont les vidéos

1. Ouvrez l'onglet **Media Backup**. Parcourez l'introduction et autorisez l'accès à vos photos et vidéos.
2. Sous « Where do we back up? », touchez votre entrée pCloud ou Dropbox.
3. Dans **Backup folder path**, saisissez un dossier comme `phone-videos`, ou touchez **Browse folders** et choisissez-en un.
4. Lisez la ligne d'aperçu sous le champ, puis touchez **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Écran Where do we back up? de RcloneView Mobile avec quatre clouds de démonstration dont un sélectionné, le champ Backup folder path, le bouton Browse folders, un aperçu du chemin et le bouton Continue" class="img-phone img-center" />

La capture montre des clouds de démonstration ; chez vous, c'est le nom de l'étape 2 qui s'affiche. Vous devriez maintenant voir « Folder layout ».

### Étape 4 — Choisir l'organisation des dossiers

1. Conservez **Year / Month folders**, le réglage recommandé, ou choisissez **Year / Month / Day folders** si vous filmez pour un client différent chaque jour.
2. Touchez **Continue**.

Vous devriez maintenant voir « Backup rules ».

### Étape 5 — Régler Wi-Fi uniquement et vidéos, puis démarrer

1. Laissez **Only on Wi-Fi** activé. Les envois attendent alors tant que le téléphone utilise les données mobiles.
2. Vérifiez **Minimum battery**. La valeur par défaut est 30 %, et la sauvegarde se met en pause sous le niveau choisi. Augmentez-la si vous filmez toute la journée sans chargeur.
3. Sous « Media types », laissez **Videos** activé. Désactivez **Photos** si ce cloud ne doit contenir que des vidéos.
4. Laissez **Screenshots** désactivé, ce qui est le réglage par défaut.
5. Touchez **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Écran Backup rules de RcloneView Mobile avec Only on Wi-Fi activé, Minimum battery à 30 %, Photos et Videos activés, Screenshots désactivé et le bouton Start backup" class="img-phone img-center" />

Vous devriez maintenant voir « Looking through your media » pendant que l'application lit votre photothèque, puis l'envoi lui-même.

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="Écran Media backup de RcloneView Mobile pendant une sauvegarde, avec une barre de progression, les boutons Pause et Open destination, le dossier de destination, les compteurs Done, Pending et Errors, et la règle Only on Wi-Fi cochée" class="img-phone img-center" />

**Pending** compte ce qui attend encore. **Pause** arrête l'envoi jusqu'à ce que vous le repreniez, ce qui est utile quand un appel vidéo a besoin de la bande passante. La première exécution est la plus longue : lancez-la le soir, sur votre propre Wi-Fi, téléphone en charge et application ouverte.

## Vérifier que cela a fonctionné

1. Quand **Pending** et **Errors** affichent tous deux 0, touchez **Open destination**, ou ouvrez le cloud depuis l'onglet **Home**.
2. Allez dans le dossier de l'année et du mois en cours. Votre dernier clip devrait s'y trouver.
3. De retour dans l'onglet **Media Backup**, lancez **Check backup integrity** (PLUS). Cette vérification compare les médias du téléphone avec le cloud.

Vous devriez maintenant voir « All items verified » avec un nombre. Si vous voyez plutôt « Missing files detected », l'application renvoie les éléments manquants.

**Télécharger RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Garder une seconde copie dans l'autre cloud

Le travail de vos clients est mieux protégé dans deux comptes. Media Backup a une seule destination, mais une tâche Sync (PLUS) peut copier le dossier de sauvegarde vers l'autre cloud :

1. Ajoutez le second cloud comme à l'étape 2.
2. Dans l'onglet **Sync**, lancez un **New Sync job**. Choisissez le dossier `phone-videos` comme source et un dossier de l'autre cloud comme destination.
3. Sous « Choose the operation », choisissez **Backup**, qui ne supprime jamais rien à la destination. **Sync** le ferait.
4. Définissez quand l'exécuter, activez **Wi-Fi only** et nommez la tâche.
5. Utilisez **Preview changes** pour voir ce qui sera copié, puis confirmez.

Vous devriez maintenant voir la tâche dans l'onglet **Sync**, avec chaque exécution listée sous « Run history ». L'application n'a pas de serveur intermédiaire ; les vidéos passent donc par la connexion de votre téléphone. C'est pourquoi **Wi-Fi only** compte ici aussi. Sur un iPhone, gardez l'application ouverte pendant l'exécution : sous iOS 26 ou version ultérieure, une exécution lancée dans l'application peut continuer après que vous l'avez quittée, mais sous les versions antérieures elle s'arrête au bout de 30 secondes environ.

## iPhone et Android

| | iPhone | Android |
|---|---|---|
| Envoi en arrière-plan | iOS décide du moment ; la plupart des envois ont lieu application ouverte | Continue, sauf si le gestionnaire de batterie du téléphone l'arrête |
| À régler | Ouvrir régulièrement l'application en Wi-Fi, de préférence en charge | Régler l'utilisation de la batterie de l'application sur **Unrestricted** |
| Accès limité aux photos | Seules les vidéos sélectionnées sont sauvegardées ; utilisez **Change selection** pour en ajouter | — |
| Obtenir PLUS | Achat intégré | Clé de licence, ou import par QR depuis RcloneView Desktop |

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| Rien ne s'envoie hors de chez vous | **Only on Wi-Fi** est activé et le téléphone utilise les données mobiles | C'est normal. L'envoi continue quand le téléphone est en Wi-Fi et que les autres règles sont respectées |
| Rien ne s'envoie en Wi-Fi non plus | La batterie est sous **Minimum battery** | Chargez le téléphone ou abaissez la valeur |
| « Backup hasn't progressed for a day » | Sur iPhone, l'application n'a pas été ouverte ; sur Android, le gestionnaire de batterie l'a arrêtée | Ouvrez l'application en Wi-Fi ; sur Android, réglez aussi **Unrestricted** |
| Des clips figurent sous **Errors** | La connexion est tombée, ou le cloud a refusé le fichier, par exemple parce qu'il est plein | Lisez la raison affichée, corrigez-la et touchez **Retry** |
| Les envois s'arrêtent et le cloud demande une connexion | La connexion à pCloud ou Dropbox a expiré | Touchez **Re-authenticate** et reconnectez-vous |

## FAQ

**Les vidéos sont-elles compressées ou converties ?** Non. Les fichiers sont envoyés dans leur format d'origine.

**Si je supprime un clip du téléphone, disparaît-il de pCloud ou Dropbox ?** Non. La sauvegarde ne fait que copier, et l'application l'indique : « We never delete cloud files ».

**Puis-je sauvegarder uniquement les clips d'un album ?** Il n'y a pas de sélection par album. Utilisez **Exclude from backup** pour les clips que vous ne voulez pas envoyer. Sur iPhone, vous pouvez aussi n'autoriser l'accès qu'aux éléments sélectionnés.

**Puis-je le faire gratuitement ?** À la main, oui. Ouvrez le cloud dans l'onglet **Home**, touchez le bouton d'envoi et choisissez **Photos & videos**. Vous choisissez les clips à chaque fois.

## Ce qui est gratuit et ce qui nécessite PLUS

- Ajouter pCloud ou Dropbox, parcourir et envoyer à la main : gratuit
- Media Backup, y compris les règles de Wi-Fi et de batterie : PLUS
- Check backup integrity : PLUS
- Tâches Sync entre deux clouds : PLUS
- Free up space : PLUS

iPhone : PLUS est un achat intégré. Android : une clé de licence, ou un import par QR depuis RcloneView Desktop. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Quand le téléphone se remplit, **Free up space** (PLUS ; Android 11+ sur Android) ne supprime que les éléments identiques à leur copie dans le cloud. [Voir comment cela fonctionne sur iPhone](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview). Si vous utilisez RcloneView Desktop, un seul QR importe tous ses distants sur le téléphone, et une licence PLUS couvre les deux applications. L'application prend en charge 68 clouds ; vous pouvez donc ajouter le stockage d'un client de la même façon.

**Télécharger RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Sources :** [Aide Dropbox : synchronisation sélective](https://help.dropbox.com/sync/selective-sync-overview)

---

**Guides associés :**

- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Libérer de l'espace sur l'iPhone sans perdre de photos : ne supprimer que ce qui est vérifié dans votre cloud](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Envoyer des photos et des fichiers de votre téléphone vers un NAS ou un bucket S3 (gratuit)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile : sauvegardez, diffusez et synchronisez votre téléphone avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
