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

Lorsqu'un remote Google Drive n'a pas de `client_id`, rclone se connecte avec l'**ID client partagé de rclone**. De nombreux utilisateurs de rclone se partagent la limite de requêtes de cet ID client ; un remote qui l'utilise peut donc être lent ou échouer avec des erreurs **403**. La documentation de rclone indique que l'ID client partagé est en cours de retrait, et le 26 novembre 2026 l'auteur de rclone [a annoncé sur le forum de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google le conservera, mais le limitera très fortement à partir du 1er avril 2027.

Lorsque `client_id` est vide, RcloneView affiche cet avis dans les boîtes de dialogue **Add Google Drive** et **Edit Remote** :

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Ce guide explique comment créer votre propre ID client et secret client dans la console Google Cloud, les saisir dans RcloneView, puis vous reconnecter. Les étapes 1 à 5 se déroulent dans la console Google Cloud, les étapes 6 et 7 dans RcloneView.

Vous préférez une vidéo ? Cette vidéo de 3 minutes suit chacune des étapes ci-dessous, avec des sous-titres en anglais.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

Ces étapes suivent le guide de rclone [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (la page qu'ouvre le lien **How to create your own client ID**) et correspondent à la console Google Cloud de décembre 2026. Google modifie sa console de temps en temps ; si un libellé ci-dessous ne correspond pas à ce que vous voyez, consultez le guide de rclone.

---

## Étape 1 : Créer un projet et activer la Google Drive API

1. Connectez-vous à la [console Google Cloud](https://console.cloud.google.com/). N'importe quel compte Google convient ; il ne doit pas forcément s'agir du compte propriétaire du Google Drive à connecter.
2. Ouvrez le sélecteur de projet en haut de la page et créez un nouveau projet (ou sélectionnez-en un existant). Saisissez un **Project name** (par exemple `rcloneview-client-id`) et cliquez sur **Create**. Si vous êtes connecté avec un compte Google Workspace, un champ **Organization** s'affiche également avec le domaine de votre organisation (la capture ci-dessous a été prise avec un compte Workspace) ; laissez-le tel quel. Avec un compte Google personnel (Gmail), il n'y a pas de champ **Organization** ; **Location** affiche **No organization**, et vous pouvez également le laisser tel quel.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-new-project.png" alt="Google Cloud New Project page with the project name rcloneview-client-id and the Create button" class="img-large img-center" />

3. Vérifiez que le nouveau projet est sélectionné en haut de la page. Recherchez **Google Drive API** dans la barre de recherche, ouvrez-la et cliquez sur **Enable**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

---

## Étape 2 : Configurer l'écran de consentement OAuth

1. Allez dans **APIs & Services** › **Credentials** (cliquez sur **Credentials** dans le panneau de gauche, pas sur **Create credentials**, qui ouvre un assistant). Une bannière indique « Remember to configure the OAuth consent screen ». Cliquez sur **Configure consent screen**, puis sur **Get started**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-credentials-configure-consent-screen.png" alt="Credentials page with the banner asking to configure the OAuth consent screen and the Configure consent screen button" class="img-large img-center" />

2. L'assistant **Project configuration** s'ouvre. Sous **1 App Information**, saisissez un **App name** (par exemple `rclone`), choisissez une **User support email** (votre propre adresse convient) et cliquez sur **Next**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-app-information.png" alt="Project configuration wizard, App Information step with the App name rclone and a user support email" class="img-large img-center" />

3. Sous **2 Audience**, sélectionnez **External** et cliquez sur **Next**. Si vous utilisez un compte Google Workspace et que seules les personnes de votre organisation utiliseront cet ID client, vous pouvez sélectionner **Internal** ; vous n'avez alors besoin ni d'utilisateurs test ni de publication (étape 4).

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

4. Sous **3 Contact Information**, saisissez une adresse e-mail à laquelle Google peut vous informer au sujet du projet, puis cliquez sur **Next**.
5. Sous **4 Finish**, cochez **I agree to the Google API Services User Data Policy**, cliquez sur **Continue**, puis sur **Create**.

---

## Étape 3 : Ajouter les champs d'application (scopes) Google Drive

1. Cliquez sur **Data Access** dans le panneau de gauche, puis sur **Add or remove scopes**. Le panneau **Update selected scopes** s'ouvre.
2. Faites défiler jusqu'à **Manually add scopes**, collez ces trois champs d'application (un par ligne ou séparés par des virgules), puis cliquez sur **Add to table** :
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

3. Les trois champs d'application apparaissent en haut du tableau, déjà cochés. Cliquez sur **Update** en bas du panneau.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-scopes-update.png" alt="Update selected scopes panel with the docs, drive and drive.metadata.readonly scopes checked and the Update button" class="img-large img-center" />

4. De retour sur la page **Data Access**, les champs d'application sont listés sous **Your sensitive scopes** et **Your restricted scopes**. Cliquez sur **Save** en bas de la page. Les champs d'application ne sont enregistrés qu'après avoir cliqué sur **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-save-scopes.png" alt="Data Access page listing the auth/docs scope under sensitive scopes and the auth/drive scopes under restricted scopes, with the Save button" class="img-large img-center" />

---

## Étape 4 : Vous ajouter comme utilisateur test

Ignorez cette étape si vous avez sélectionné **Internal** à l'étape 2.

1. Cliquez sur **Audience** dans le panneau de gauche. Sous **Test users**, cliquez sur **+ Add users**.
2. Saisissez l'adresse e-mail du compte Google propriétaire du Google Drive à connecter, puis cliquez sur **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

Le **Publishing status** est maintenant **Testing**. Le bouton **Publish app** reste grisé (« To publish your app, you must complete your configuration on the Branding page ») tant que vous n'avez pas complété la page **Branding** : une page d'accueil de l'application, un lien vers une politique de confidentialité et un domaine autorisé (authorized domain). Consultez le guide de rclone pour les détails. Vous pouvez utiliser l'ID client en **Testing** sans publier l'application.

:::tip Testing ou publiée
Vous pouvez laisser l'application en **Testing**, mais l'autorisation de connexion Google expire alors au bout d'environ une semaine et vous devez vous reconnecter. Publier l'application l'évite. Pour un usage personnel (moins de 100 utilisateurs), Google n'exige généralement pas de vérification de l'application ; vous voyez seulement un avertissement « unverified app » lors de la connexion, que vous pouvez accepter.
:::

---

## Étape 5 : Créer l'ID client OAuth

1. Cliquez sur **Clients** dans le panneau de gauche et créez un nouveau client. Sur la page **Create OAuth client ID**, choisissez **Desktop app** comme **Application type**. Le **Name** par défaut (par exemple `Desktop client 1`) convient. Cliquez sur **Create**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-create-oauth-client-desktop-app.png" alt="Create OAuth client ID page with Application type Desktop app, the name Desktop client 1 and the Create button" class="img-large img-center" />

2. La boîte de dialogue **OAuth client created** affiche votre **Client ID** et votre **Client secret**. Copiez-les tous les deux avec les boutons de copie et conservez-les en lieu sûr, ou cliquez sur **Download JSON**. Cliquez ensuite sur **OK**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

:::warning Copiez le secret client avant de fermer la boîte de dialogue
Une fois la boîte de dialogue **OAuth client created** fermée, vous ne pouvez plus afficher ni télécharger le secret client. Vous retrouverez toujours l'ID client sous **Clients**, mais si vous perdez le secret, vous devrez créer un nouveau client. Copiez le secret client ou cliquez sur **Download JSON** avant de cliquer sur **OK**, et ne le communiquez à personne.
:::

---

## Étape 6 : Saisir l'ID client dans RcloneView

### Pour un remote Google Drive existant

1. Ouvrez la boîte de dialogue **Edit Remote** du remote : dans l'onglet **Remote**, cliquez sur **Remote Manager**, puis sur **Edit** sur la carte du remote Google Drive. Vous pouvez aussi cliquer sur l'**icône d'engrenage** en haut à droite du volet Explorer qui affiche le remote. Voir [Modifier les paramètres du remote](/howto/rcloneview-basic/remote-manager#modifier-les-paramètres-dun-distant). La boîte de dialogue affiche l'avis sur l'ID client partagé.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-shared-client-id-notice.png" alt="RcloneView Remote Manager with the Edit Google Drive dialog showing the shared client ID notice and the Show advanced options link" class="img-large img-center" />

2. Cliquez sur **`Show advanced options`**. Les champs **`client_id`** et **`client_secret`** apparaissent.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-advanced-options.png" alt="Edit Google Drive dialog with advanced options shown, including the empty client_id and client_secret fields" class="img-large img-center" />

3. Collez votre ID client dans **`client_id`** et votre secret client dans **`client_secret`**. Dès que `client_id` contient une valeur, l'avis sur l'ID client partagé disparaît.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

4. Cliquez sur **`Save`** et passez à l'étape 7.

### Pour un nouveau remote Google Drive

1. Cliquez sur **`+ New Remote`** dans le menu **Remote** et sélectionnez **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Saisissez un **Remote name**.
3. Cliquez sur **`Show advanced options`**. Les champs `client_id` et `client_secret` se trouvent dans les options avancées.
4. Collez votre ID client dans **`client_id`** et votre secret client dans **`client_secret`**.
5. Cliquez sur **`Add Remote`** et passez à l'étape 7.

---

## Étape 7 : Se connecter à Google

Une connexion Google effectuée avec l'ID client partagé n'est pas reprise par votre propre ID client ; le remote doit donc se reconnecter avec le nouvel ID.

1. Lorsque vous cliquez sur **`Save`** (ou **`Add Remote`**), votre navigateur ouvre la page de connexion Google, comme lors du premier ajout du remote.
2. Connectez-vous avec le compte propriétaire du Google Drive (si vous avez sélectionné **External**, il doit s'agir d'un utilisateur test ajouté à l'étape 4) et autorisez l'accès.
3. Tant que l'application est en **Testing**, Google peut afficher un avertissement « unverified app ». Il concerne l'application créée à l'étape 2. Cliquez sur **Advanced**, puis sur **Go to rclone (unsafe)** (Google affiche le nom d'application saisi à l'étape 2).
4. Le navigateur affiche la page de réussite de rclone. Vous pouvez fermer l'onglet du navigateur et revenir à RcloneView.

Si le remote échoue toujours après l'enregistrement, ajoutez un nouveau remote Google Drive avec le même ID client et le même secret client (voir « Pour un nouveau remote Google Drive » à l'étape 6), puis supprimez l'ancien remote dans **Remote Manager**.

### Vérifier le résultat

Rouvrez la boîte de dialogue **Edit Remote**. Comme `client_id` contient désormais une valeur, l'avis sur l'ID client partagé n'apparaît plus.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

Votre remote utilise maintenant sa propre limite de requêtes au lieu de celle que partagent de nombreux utilisateurs de rclone ; la navigation dans les dossiers est donc généralement plus rapide et échoue moins souvent avec des erreurs **403**.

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
