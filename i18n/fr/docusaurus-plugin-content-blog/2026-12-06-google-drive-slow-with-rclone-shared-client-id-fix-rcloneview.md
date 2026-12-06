---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "Google Drive lent ou erreur 403 avec rclone ? Votre Client ID en est probablement la cause — solution pour Plex et Jellyfin"
authors:
  - tayson
description: "Google Drive lent ou en 403 avec rclone sous Plex ou Jellyfin ? Distinguez les deux causes du 403, définissez votre propre client ID dans RcloneView et remontez pour le streaming."
keywords:
  - "Google Drive lent ou 403 avec rclone"
  - rclone client ID partagé lent
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded envoi Google Drive
  - Plex Google Drive montage rclone lent
  - Jellyfin Google Drive rclone 403
  - rclone client_id personnel Google Drive
  - RcloneView montage Media streaming
  - Google Drive limite d'envoi de 750 Go par jour
  - RcloneView client ID Google Drive
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive lent ou erreur 403 avec rclone ? Votre Client ID en est probablement la cause — solution pour Plex et Jellyfin

:::tip[Réponse rapide]

- Si les listes de dossiers rampent ou échouent en 403 pendant que Plex ou Jellyfin analyse un Google Drive monté, le distant utilise presque certainement le client ID partagé de rclone. Donnez-lui vos propres `client_id` et `client_secret`, reconnectez-vous et remontez.
- 5 étapes, sans terminal : une dans la console Google Cloud, quatre dans RcloneView 1.7 ou ultérieur.
- Un 403 qui n'apparaît que lors de gros envois (`userRateLimitExceeded`, ou la limite de 750 Go par jour) est une autre limite ; votre propre client ID ne la lève pas.
- L'avis sur le client ID, Edit Remote et le montage (y compris **Media streaming**) sont gratuits. Auto mount (PLUS) remonte le lecteur après un redémarrage.

:::

Votre vidéothèque se trouve dans Google Drive, montée avec rclone pour que Plex ou Jellyfin puisse la lire. Depuis peu, une analyse de la bibliothèque prend une éternité, les affiches se chargent une à une et le journal du serveur affiche des erreurs 403. Avant de toucher aux réglages du cache, vérifiez avec quel client ID ce distant se connecte.

<!-- truncate -->

## Avant de commencer

- RcloneView 1.7 ou ultérieur sous Windows, macOS ou Linux, avec votre distant Google Drive déjà ajouté.
- Un compte Google pour la console Google Cloud. Il n'a pas besoin d'être propriétaire du Drive.
- Arrêtez l'analyse Plex ou Jellyfin pendant l'opération : le distant doit se reconnecter à Google, et vous remonterez la bibliothèque à l'étape 5.
- Les montages sous Windows nécessitent WinFsp ; sous Linux, FUSE (fuse3 recommandé).

## Étape 1 — Identifier votre 403

Google Drive renvoie 403 pour deux limites différentes. La [référence des erreurs](https://developers.google.com/workspace/drive/api/guides/handle-errors) de Google (en décembre 2026) les distingue : `rateLimitExceeded` signifie que la limite de débit du *projet* est atteinte, et `userRateLimitExceeded` qu'une limite *par utilisateur* est atteinte.

| Quand cela se produit | Cause probable | Votre propre client ID règle-t-il le problème ? |
|---|---|---|
| Connexion, liste des dossiers, analyse de la bibliothèque, ouverture du montage | Le distant utilise le client ID partagé de rclone, donc le quota de ce « projet » est partagé par tous les utilisateurs de rclone qui ont laissé `client_id` vide | Oui |
| Envoi d'un gros lot de nouveaux médias | `userRateLimitExceeded`, ou la limite d'envoi de 750 Go par jour de votre compte | Non — attendez et relancez |

Pour vérifier le distant :

1. Dans l'onglet **Remote**, cliquez sur **Remote Manager**, puis sur **Edit** sur la carte du distant Google Drive.
2. Regardez le haut de la boîte de dialogue. Un avis indique que le distant utilise le client ID partagé de rclone, qui peut être lent ou renvoyer 403, avec le lien **How to create your own client ID**.

Vous savez maintenant dans quel cas vous êtes. Avis présent et problèmes pendant les analyses : passez à l'étape 2. Pas d'avis et erreurs uniquement lors des envois : allez directement à « En cas d'échec ».

Le même avis apparaît dans la boîte de dialogue **Add Google Drive** lorsque vous créez un distant Google Drive sans client ID :

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Boîte de dialogue Add Google Drive de RcloneView sous Windows avec l'avis indiquant que le distant utilise le client ID partagé de rclone, le lien How to create your own client ID et le nom de distant Team Drive" class="img-large img-center" />

Pourquoi c'est important maintenant : la [documentation](https://rclone.org/drive/#making-your-own-client-id) de rclone indique que le client ID partagé va être retiré, et le 26 novembre 2026 l'auteur de rclone a [annoncé sur le forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google allait plutôt le limiter fortement à partir du 1er avril 2027. Un serveur multimédia qui analyse des milliers de dossiers le ressentira en premier.

## Étape 2 — Créer un client ID dans la console Google Cloud

La procédure complète avec captures d'écran se trouve dans notre guide [Utiliser votre propre Client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). La version courte, avec les libellés de la console en décembre 2026 :

1. Dans la [console Google Cloud](https://console.cloud.google.com/), créez un projet et activez la **Google Drive API**.
2. Sous **APIs & Services** › **Credentials**, cliquez sur **Configure consent screen**, puis sur **Get started**. Saisissez un **App name**, choisissez **External** sous **Audience** et cliquez sur **Create**.
3. Sous **Data Access**, cliquez sur **Add or remove scopes** et ajoutez `https://www.googleapis.com/auth/docs`, `https://www.googleapis.com/auth/drive` et `https://www.googleapis.com/auth/drive.metadata.readonly`. Cliquez sur **Save**.
4. Sous **Audience**, ajoutez le compte Google propriétaire du Drive comme utilisateur test.
5. Sous **Clients**, créez un client avec l'**Application type** **Desktop app**. Copiez le **Client ID** et le **Client secret** avant de cliquer sur **OK** : le secret ne peut plus être affiché ensuite.

Vous devriez maintenant avoir les deux valeurs enregistrées en lieu sûr.

Un serveur multimédia tourne sans surveillance, alors notez l'état de publication. La [documentation de rclone](https://rclone.org/drive/#making-your-own-client-id) indique (en décembre 2026) qu'une application laissée en **Testing** voit ses autorisations de connexion expirer au bout d'une semaine. Pour un serveur qui doit lire pendant des mois, publiez l'application ou prévoyez de vous reconnecter chaque semaine.

## Étape 3 — Coller le client ID dans le distant

1. Ouvrez **Remote Manager** et cliquez de nouveau sur **Edit** sur le distant.
2. Cliquez sur **Show advanced options**.
3. Collez le client ID dans **client_id** et le secret dans **client_secret**.
4. Cliquez sur **Save**.

L'avis sur le client ID partagé disparaît dès que **client_id** contient une valeur. RcloneView écrit les deux valeurs dans votre `rclone.conf`, donc une ligne de commande rclone utilisant le même fichier de configuration les prend aussi en compte.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Boîte de dialogue Edit Google Drive avec client_id et client_secret remplis et sans l'avis sur le client ID partagé" class="img-large img-center" />

## Étape 4 — Se reconnecter à Google

Un jeton émis pour le client ID partagé ne fonctionne pas avec le vôtre.

1. Après **Save**, votre navigateur ouvre la page de connexion Google. Choisissez le compte que vous avez ajouté comme utilisateur test.
2. Google avertit qu'il n'a pas validé l'application ; c'est l'application que vous avez créée à l'étape 2. Cliquez sur **Advanced**, puis sur le lien pour continuer vers votre application, et autorisez l'accès.
3. Fermez l'onglet quand la page de réussite de rclone apparaît.

Vous devriez maintenant pouvoir ouvrir le distant dans un volet Explorer et voir les dossiers de votre bibliothèque. Si l'ancien distant échoue toujours, cliquez sur **+ New Remote** dans l'onglet **Remote**, choisissez **Google Drive** dans la liste des fournisseurs, saisissez un **Remote name**, ouvrez **Show advanced options**, collez les deux mêmes valeurs et cliquez sur **Add Remote**. Supprimez ensuite l'ancien distant.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Boîte de dialogue New Remote de RcloneView sous Windows avec la liste des fournisseurs et ses onglets de catégories" class="img-large img-center" />

## Étape 5 — Remonter la bibliothèque pour le streaming

1. Dans l'onglet **Remote**, cliquez sur **Mount Manager**. Si un ancien montage de ce distant est actif, démontez-le d'abord.
2. Cliquez sur **New mount** et choisissez le distant et le dossier de la bibliothèque (par exemple `/Movies`) avec **Browse**.
3. Choisissez la carte **Media streaming** au lieu de **Standard**. Elle renseigne des valeurs de cache et de lecture anticipée pour Plex, Jellyfin et les lecteurs vidéo, monte en lecture seule et dimensionne le cache maximal selon votre espace disque libre.
4. Vérifiez **Mount location** : une lettre de lecteur sous Windows, un dossier sous macOS et Linux.
5. Cliquez sur **Save and mount**.

Le montage devrait maintenant apparaître comme **Mounted** dans Mount Manager avec l'étiquette « Media streaming ». Pointez votre bibliothèque Plex ou Jellyfin vers cette lettre de lecteur ou ce dossier.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Fenêtre Mount de RcloneView sous Windows avec le type Media streaming sélectionné pour Google Drive /Music, emplacement de montage lecteur M: et le bandeau du client ID partagé encore affiché car le distant n'avait pas encore de client_id" class="img-large img-center" />

*Capture Windows, prise avant de définir le client ID : le montage reçoit la lettre de lecteur M:. Sous macOS et Linux, l'emplacement de montage est un dossier, pas une lettre de lecteur, et macOS utilise toujours nfsmount pour Media streaming.*

## Vérifier que cela a fonctionné

1. Rouvrez **Edit** sur le distant : plus d'avis sur le client ID partagé.
2. Ouvrez le montage dans votre gestionnaire de fichiers et parcourez quelques dossiers.
3. Lancez une analyse de la bibliothèque. Surveillez Mount Manager : la ligne doit rester **Mounted**. Un état **Error** affiche la raison donnée par rclone avec un bouton **Remount**.

<RvCta title="Corrigez le client ID, puis diffusez" subtitle="RcloneView indique quels distants Google Drive utilisent encore le client ID partagé de rclone et monte le distant corrigé avec des valeurs de cache adaptées au streaming." bullets={["Avis sur les distants au client_id vide", "Type de montage Media streaming, gratuit", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

Un serveur multimédia finit par redémarrer, et Plex trouve un dossier vide si le lecteur n'est pas revenu. **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours) remonte la bibliothèque au démarrage de RcloneView ; activez-le dans les réglages du montage, et Mount Manager signale comme **Disconnected** un montage qui devrait être actif mais ne l'est pas.

Si vous copiez aussi régulièrement de nouveaux téléchargements vers Drive, Batch Jobs (PLUS, avec son propre essai de 7 jours) propose un modèle « Media server automation (Plex/Jellyfin) ».

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| `403 User Rate Limit Exceeded` pendant l'envoi | Une limite par utilisateur ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) | Réduisez **Number of file transfers** dans les Advanced Settings de la tâche et relancez plus tard. Voir [Corriger les erreurs 403 de Google Drive](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| « Google Drive daily upload limit reached » | 750 Go par jour et par utilisateur ([Google](https://developers.google.com/workspace/drive/api/guides/limits), indiqué pour les utilisateurs Workspace) | Relancez après 24 heures ; RcloneView ignore les fichiers déjà copiés |
| Fonctionnait une semaine, puis erreurs de connexion | Application en **Testing** : les autorisations expirent après une semaine | Reconnectez-vous ou publiez l'application |
| `redirect_uri_mismatch` dans le navigateur | Le client n'est pas un client **Desktop app** | Voir [Corriger redirect_uri_mismatch](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| La lecture saccade, le disque de cache se remplit | Cache trop grand pour le disque | Voir [Corriger les erreurs de disque plein du cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## FAQ

**Puis-je utiliser un client ID pour plusieurs distants ?** Oui. Chaque distant doit se reconnecter avec lui.

**Pourquoi ne pas simplement augmenter le cache ?** Le cache aide à lire les fichiers déjà ouverts. Une analyse liste les dossiers via l'API, et ces requêtes comptent dans le quota du client ID.

**Media streaming permet-il à Plex d'écrire des fichiers ?** Non. Il monte en lecture seule. Utilisez un montage **Standard** ou une tâche de copie pour les envois.

## Ce qui est gratuit et ce qui nécessite PLUS

- Avis sur le client ID partagé, New Remote et Edit Remote : gratuit.
- Montage, y compris le type **Media streaming**, et Mount Manager : gratuit.
- Auto mount : PLUS.
- Batch Jobs : PLUS, avec un essai de 7 jours.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois le client ID défini et la bibliothèque montée, affinez la lecture : [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) couvre Mount Manager et le menu de la zone de notification.

Vous voulez la même bibliothèque sur votre téléphone ? RcloneView Mobile parcourt et transfère gratuitement sur 68 clouds, et ajoute avec PLUS le streaming, la synchronisation, la sauvegarde des photos et la libération d'espace : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Voir [RcloneView Mobile : sauvegarder, diffuser et synchroniser avec votre propre cloud](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone : Créer votre propre client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API : Résoudre les erreurs](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API : Limites d'utilisation](https://developers.google.com/workspace/drive/api/guides/limits) · [Forum rclone : annonce sur le client ID](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guides associés :**

- [Utiliser votre propre Client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Créer votre propre client ID Google Drive pour rclone — étape par étape](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Corriger la mise en mémoire tampon de Plex avec RcloneView](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [Corriger les erreurs de disque plein du cache VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
