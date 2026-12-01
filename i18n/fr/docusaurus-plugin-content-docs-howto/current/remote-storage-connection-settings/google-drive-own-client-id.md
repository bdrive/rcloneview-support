---
sidebar_position: 13
description: Créez votre propre ID client OAuth Google Drive dans la console Google Cloud et saisissez-le dans RcloneView, pour que votre remote Google Drive n'utilise plus l'ID client partagé de rclone.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Utiliser votre propre ID client Google Drive

Lorsqu'un remote Google Drive n'a pas de `client_id`, rclone se connecte avec l'**ID client partagé de rclone**. De nombreux utilisateurs de rclone se partagent la limite de requêtes de cet ID client ; un remote qui l'utilise peut donc être lent ou échouer avec des erreurs **403**. La documentation de rclone indique aussi que l'ID client partagé est en cours de retrait et cessera de fonctionner au cours de 2026.

Lorsque `client_id` est vide, RcloneView affiche cet avis dans les boîtes de dialogue **Add Google Drive** et **Edit Remote** :

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Ce guide explique comment créer votre propre ID client et secret client, les saisir dans RcloneView, puis vous reconnecter.

---

## Étape 1 : Créer un ID client dans la console Google Cloud

Ces étapes suivent le guide de rclone [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (la page qu'ouvre le lien **How to create your own client ID**). Google modifie sa console de temps en temps ; si un libellé ci-dessous ne correspond pas à ce que vous voyez, consultez le guide de rclone.

1. Connectez-vous à la [Google API Console](https://console.developers.google.com/). N'importe quel compte Google convient ; il ne doit pas forcément s'agir du compte propriétaire du Google Drive à connecter.
2. Sélectionnez un projet ou créez-en un.
3. Sous **ENABLE APIS AND SERVICES**, recherchez « Drive » et activez la **Google Drive API**.
4. Cliquez sur **Credentials** dans le panneau de gauche (pas sur **Create credentials**, qui ouvre un assistant).
5. Si vous n'avez pas encore configuré d'écran de consentement OAuth, cliquez sur **CONFIGURE CONSENT SCREEN**, puis sur **Get started** :
   - Saisissez un **Application name** (par exemple `rclone`) et une **User Support Email** (votre propre adresse convient).
   - Sous **Audience**, sélectionnez **External**. (Les utilisateurs de Google Workspace peuvent choisir **Internal** ; l'usage est alors limité aux utilisateurs de votre organisation.)
   - Saisissez vos coordonnées, acceptez les conditions et cliquez sur **Create**.
6. Ajoutez les champs d'application (scopes). Cliquez sur **Data Access** dans le panneau de gauche, puis sur **Add or remove scopes**, ajoutez ces trois champs (ou collez-les dans **Manually add scopes**) et cliquez sur **Save** :
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. Cliquez sur **Audience**, puis sur **+ Add users**, ajoutez-vous comme utilisateur test et enregistrez.
8. Allez dans **Overview**, cliquez sur **Create OAuth client**, choisissez le type d'application **Desktop app** et cliquez sur **Create**. Le nom par défaut convient.
9. Google affiche un **ID client** et un **secret client**. Copiez-les tous les deux et conservez-les en lieu sûr.
10. Si vous avez choisi **External**, allez dans **Audience** et cliquez sur **PUBLISH APP**. Si le bouton est grisé, Google demande d'abord une page d'accueil et un lien vers une politique de confidentialité sous **Branding** ; consultez le guide de rclone pour les détails. Si vous avez choisi **Internal**, vous pouvez ignorer cette étape.

:::tip Testing ou publiée
Vous pouvez laisser l'application en **Testing**, mais l'autorisation de connexion Google expire alors au bout d'environ une semaine et vous devez vous reconnecter. Publier l'application l'évite. Pour un usage personnel, Google n'exige pas de vérification de l'application ; vous voyez seulement un avertissement « unverified app » lors de la connexion, que vous pouvez accepter.
:::

---

## Étape 2 : Saisir l'ID client dans RcloneView

### Pour un nouveau remote Google Drive

1. Cliquez sur **`+ New Remote`** dans le menu **Remote** et sélectionnez **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Saisissez un **Remote name**.
3. Cliquez sur **`Show advanced options`**. Les champs `client_id` et `client_secret` se trouvent dans les options avancées.
4. Collez votre ID client dans **`client_id`** et votre secret client dans **`client_secret`**.
5. Cliquez sur **`Add Remote`**. Votre navigateur ouvre la page de connexion Google. Connectez-vous et autorisez l'accès ; le remote est ajouté.

### Pour un remote Google Drive existant

1. Ouvrez la boîte de dialogue **Edit Remote** du remote : cliquez sur l'**icône d'engrenage** en haut à droite du volet Explorer qui affiche le remote, ou cliquez sur **Edit** sur la carte du remote dans **Remote Manager**. Voir [Modifier les paramètres du remote](/howto/rcloneview-basic/remote-manager#modifier-les-paramètres-dun-distant).
2. Cliquez sur **`Show advanced options`**.
3. Collez votre ID client dans **`client_id`** et votre secret client dans **`client_secret`**.
4. Cliquez sur **`Save`**.

---

## Étape 3 : Se reconnecter

Une connexion Google effectuée avec l'ID client partagé n'est pas reprise par votre propre ID client ; le remote doit donc se reconnecter avec le nouvel ID.

- Lorsque vous enregistrez un remote Google Drive existant, rclone renouvelle la connexion et votre navigateur ouvre la page de connexion Google, comme lors du premier ajout du remote. Connectez-vous avec le compte propriétaire du Google Drive et autorisez l'accès.
- Si un avertissement « unverified app » s'affiche, il concerne l'application créée à l'étape 1. Vous pouvez l'accepter.
- Si le remote échoue toujours après l'enregistrement, ajoutez un nouveau remote Google Drive avec le même ID client et le même secret client (voir « Pour un nouveau remote Google Drive » à l'étape 2), puis supprimez l'ancien remote dans **Remote Manager**.

Dès que `client_id` contient une valeur, l'avis sur l'ID client partagé n'apparaît plus dans la boîte de dialogue.

:::note Google Photos
Les remotes Google Photos ont eux aussi besoin de leur propre ID client, avec une procédure différente (la Photos Library API et ses champs d'application). Consultez le guide de rclone [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id).
:::

:::info rclone externe
Ce guide suppose le rclone intégré de RcloneView, qui peut ouvrir un navigateur sur votre ordinateur pour la connexion. Pour un rclone exécuté sur un serveur sans navigateur, consultez [Ajouter Google Drive à un Rclone externe sur AWS EC2](/howto/remote-storage-connection-settings/ec2-google-drive-connection).
:::

---

## Guides associés

- [Connexion automatique (OneDrive, Box ...)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [Modifier les paramètres du remote](/howto/rcloneview-basic/remote-manager#modifier-les-paramètres-dun-distant)
- [Google Shared Drive (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
