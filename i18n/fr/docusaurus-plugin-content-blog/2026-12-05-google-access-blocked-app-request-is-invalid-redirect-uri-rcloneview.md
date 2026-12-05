---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) avec votre propre client ID — solution pour Google Drive"
authors:
  - steve
description: "Corrigez \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) lorsque RcloneView se connecte à Google Drive avec votre propre client ID."
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) avec votre propre client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ URI de redirection
  - Google Drive client ID personnel application de bureau
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - type de client OAuth dans la console Google Cloud rclone
  - corriger une erreur de connexion Google Drive dans RcloneView
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) avec votre propre client ID — solution pour Google Drive

:::tip[Réponse rapide]

- Google refuse la connexion parce que le client OAuth que vous avez créé n'accepte pas l'adresse vers laquelle rclone renvoie le résultat, `http://127.0.0.1:53682/`. En général, le client a été créé en tant que « Web application » au lieu de **Desktop app**.
- Solution : créez un nouveau client **Desktop app** (ou ajoutez `http://127.0.0.1:53682/` aux URI de redirection autorisés du client Web), collez le nouveau **client_id** et le nouveau **client_secret** dans RcloneView, puis reconnectez-vous. Environ six étapes, sans terminal.
- Ajouter et modifier le distant est gratuit. Une sauvegarde planifiée par-dessus utilise Job Scheduling (PLUS).

:::

Vous avez bien fait : RcloneView vous a averti que votre distant Google Drive utilisait le client ID partagé de rclone, vous avez donc créé le vôtre dans la console Google Cloud. Vous avez collé l'ID et le secret, cliqué sur **Save**, et au lieu de l'écran de consentement de Google, le navigateur affiche « Access blocked: This app's request is invalid » avec « Error 400: redirect_uri_mismatch ». Ni votre Drive ni RcloneView n'ont de problème ; un seul paramètre doit être modifié côté Google.

<!-- truncate -->

## Ce que signifie « Access blocked: This app's request is invalid »

Lorsque vous enregistrez un distant Google Drive, le rclone intégré à RcloneView lance une connexion. Il ouvre la page Google dans votre navigateur et demande à Google de renvoyer le résultat à un petit écouteur sur votre propre ordinateur. rclone affiche cette adresse dans son journal : `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config` ([forum rclone](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852)).

Google compare cette adresse au client OAuth dont vous avez saisi l'ID. En décembre 2026, le [guide OAuth pour les applications de bureau](https://developers.google.com/identity/protocols/oauth2/native-app) de Google indique que l'URI de redirection doit correspondre exactement à l'un des URI de redirection autorisés du client, et que `redirect_uri_mismatch` apparaît aussi lorsque l'URI de redirection n'est pas valide pour le type de client. Une adresse de bouclage comme `http://127.0.0.1:port` est la méthode que Google décrit pour les clients de bureau.

L'erreur concerne donc le client que vous avez créé, jamais vos fichiers Drive. Avec un `client_id` vide, rclone utilise le client ID partagé de rclone, c'est pourquoi le distant se connectait avant votre modification. RcloneView ne fournit pas de client ID Google qui lui soit propre.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Le client a été créé avec le type d'application « Web application » et sans URI de redirection | Console Google Cloud > **Clients** : le type du client est Web application | Créez un client **Desktop app** (étape 3) ou ajoutez l'URI de redirection (étape 4) |
| L'URI de redirection d'un client Web n'est pas exact : `https`, `localhost`, port manquant ou barre oblique finale manquante | L'URI indiqué diffère de `http://127.0.0.1:53682/` | Remplacez-le exactement par `http://127.0.0.1:53682/` (étape 4) |
| Le client ID dans RcloneView appartient à un autre client ou projet | Le `client_id` dans **Show advanced options** ne correspond pas au client modifié | Recopiez **Client ID** et **Client secret** depuis le même client (étape 5) |
| La connexion s'exécute sur une autre machine (rclone sur un serveur) | Vous utilisez un rclone externe, pas celui intégré | Voir la FAQ ci-dessous ; la redirection nécessite un navigateur sur la machine qui exécute rclone |

## Corriger étape par étape

### Étape 1 — Trouver le client ID utilisé par le distant

1. Dans l'onglet **Remote**, cliquez sur **Remote Manager**, puis sur **Edit** sur la carte du distant Google Drive.
2. Cliquez sur **Show advanced options**.
3. Notez la valeur de **client_id**. Elle se termine par `.apps.googleusercontent.com`.

Vous avez maintenant l'ID à rechercher dans la console Google Cloud.

### Étape 2 — Vérifier le type du client dans la console Google Cloud

1. Connectez-vous à la [console Google Cloud](https://console.cloud.google.com/) et sélectionnez le projet dans lequel vous avez créé le client.
2. Ouvrez **Clients** dans le panneau de gauche, la page où vous avez créé le client.
3. Trouvez le client portant cet ID et ouvrez-le.

Vous voyez maintenant s'il s'agit d'un client Desktop ou d'un client Web application. Un client Web est la cause habituelle ; dans le [fil de discussion d'origine](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637), l'utilisateur s'est vu conseiller de définir l'URI de redirection sur `http://127.0.0.1:53682/`.

### Étape 3 — Option A : créer un client Desktop app (recommandé)

C'est ce qu'utilisent le [guide de rclone](https://rclone.org/drive/#making-your-own-client-id) et notre guide [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. Dans **Clients**, créez un nouveau client. Sur la page **Create OAuth client ID**, définissez **Application type** sur **Desktop app**. Le **Name** par défaut convient.
2. Cliquez sur **Create**.
3. Dans la boîte de dialogue **OAuth client created**, copiez **Client ID** et **Client secret**, ou cliquez sur **Download JSON**, puis cliquez sur **OK**. Le secret ne peut plus être affiché une fois la boîte de dialogue fermée.

Vous voyez maintenant le nouveau client Desktop dans la liste. Supprimez l'ancien client Web plus tard, une fois que le distant fonctionne.

### Étape 4 — Option B : ajouter l'URI de redirection au client Web

Utilisez cette option si vous voulez conserver le client Web application existant.

1. Ouvrez le client et trouvez ses URI de redirection autorisés.
2. Ajoutez exactement cette valeur, avec `http`, l'adresse IP, le port et la barre oblique finale :

```
http://127.0.0.1:53682/
```

3. Enregistrez le client.

Vous voyez maintenant l'URI listé sur le client. Son ID et son secret restent les mêmes, passez donc à l'étape 6.

### Étape 5 — Coller le nouvel ID et le nouveau secret dans RcloneView

1. Rouvrez la boîte de dialogue **Edit Remote** du distant (étape 1) et cliquez sur **Show advanced options**.
2. Remplacez **client_id** et **client_secret** par les valeurs de l'étape 3. Copiez les deux depuis le même client.
3. Cliquez sur **Save**.

Vous configurez plutôt un nouveau distant ? Cliquez sur **New Remote** dans l'onglet **Remote**, choisissez **Google Drive**, saisissez un **Remote name**, puis remplissez les deux mêmes champs sous **Show advanced options** avant de cliquer sur **Add Remote**. Tant que `client_id` est vide, le formulaire affiche l'avis sur le client ID partagé :

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formulaire Add Google Drive avec le nom de distant Team Drive, l'avis sur le client ID partagé de rclone et le lien How to create your own client ID" class="img-large img-center" />

Votre navigateur ouvre maintenant la page de connexion Google.

### Étape 6 — Se reconnecter

1. Connectez-vous avec le compte Google propriétaire du Drive. Si l'audience de votre écran de consentement est External et que l'application est en Testing, le compte doit figurer dans la liste des utilisateurs test de l'application.
2. Si Google affiche un avertissement « application non validée », cliquez sur **Advanced**, puis sur **Go to rclone (unsafe)** ; Google affiche le nom d'application que vous avez choisi.
3. Autorisez l'accès.

Vous voyez maintenant la page de réussite de rclone dans le navigateur. Fermez l'onglet et revenez à RcloneView.

## Confirmer que c'est corrigé

- Le distant s'ouvre dans un volet Explorer et liste vos dossiers Drive.
- Rouvrez **Edit Remote** : avec `client_id` renseigné, l'avis sur le client ID partagé n'apparaît plus.
- Faites un petit test, par exemple un **Copy** d'un dossier avec d'abord un **Dry run**, et vérifiez le résultat dans **Job History**.

<RvCta title="Connectez-vous avec votre propre client ID Google" subtitle="RcloneView signale quand un distant Google Drive utilise encore le client ID partagé et prend client_id et client_secret dans un formulaire, pas dans les invites de rclone config." bullets={["Avis sur les distants avec un client_id vide", "client_id et client_secret dans les options avancées", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## L'éviter la prochaine fois

- **Choisissez Desktop app** pour les clients rclone. Le guide de Google pour les applications de bureau décrit l'adresse de bouclage comme la méthode de redirection de ce type de client ; il n'y a donc aucun URI de redirection à mal saisir.
- **Surveillez l'expiration en mode Testing.** La documentation de rclone indique que tant que l'application reste en Testing, l'autorisation de Google expire au bout d'environ une semaine. Un distant qui fonctionnait la semaine dernière et ne parvient plus à se renouveler a besoin d'une nouvelle connexion, pas d'un nouveau client ; consultez [Corriger les jetons OAuth expirés](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview).
- **Sachez quand une sauvegarde s'arrête.** Si une tâche Job Scheduling (PLUS — incluse dans l'essai gratuit de 14 jours) sauvegarde ce Drive chaque nuit, une connexion expirée la fait échouer. Les Email Notifications via votre propre serveur SMTP sont gratuites ; RcloneView Email Relay (PLUS) les envoie sans configuration SMTP.

## FAQ

**Puis-je revenir au client ID partagé pour l'instant ?** Oui : effacez **client_id** et **client_secret**, puis reconnectez-vous. Le 26 novembre 2026, l'auteur de rclone a [annoncé](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google conservera le client ID partagé mais le limitera fortement à partir du 1er avril 2027 ; considérez donc cela comme temporaire.

**Mon navigateur indique qu'il ne peut pas se connecter à 127.0.0.1:53682.** C'est un autre problème : le navigateur s'exécute sur une autre machine que rclone. Sur le forum rclone, il a été conseillé à un utilisateur d'exécuter le navigateur sur la machine où tourne rclone, ou d'utiliser la [configuration à distance de rclone](https://rclone.org/remote_setup/). Avec le rclone intégré à RcloneView, le navigateur s'ouvre sur votre propre ordinateur.

**Le compte Google de la console doit-il être propriétaire du Drive ?** Non. Le guide de rclone indique que n'importe quel compte Google peut créer le client ; le propriétaire du Drive se connecte à l'étape 6.

## Toujours bloqué ?

Collectez un journal : **Settings** > **Embedded Rclone** > activez **Enable rclone Logging**, réglez **Log level** sur `DEBUG`, cliquez sur **Restart Embedded Rclone**, réessayez la connexion, puis utilisez **Open log folder** pour trouver le fichier. Publiez-le, sans le client ID ni le secret, sur le [forum RcloneView](https://forum.rcloneview.com).

## Ce qui est gratuit et ce qui nécessite PLUS

- New Remote, Edit Remote, **Show advanced options** et l'avis sur le client ID partagé : gratuits.
- Tâches Copy lancées manuellement, Dry Run et Job History : gratuits.
- Email Notifications avec votre propre SMTP : gratuites.
- Job Scheduling : PLUS.
- RcloneView Email Relay : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Si vous n'avez pas encore terminé l'écran de consentement et les champs d'application, suivez [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) à partir de l'étape 2 ; il couvre chaque écran dans l'ordre.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone : Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google : OAuth 2.0 pour les applications iOS et de bureau](https://developers.google.com/identity/protocols/oauth2/native-app) · [forum rclone : avis sur l'URL de redirection](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [forum rclone : fil Access blocked](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**Guides associés :**

- [Utiliser votre propre Client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Corriger les erreurs 403 et les limites de débit de Google Drive : guide pratique avec RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Gérer les fichiers Google Drive et la synchronisation cloud avec RcloneView](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [Corriger les jetons OAuth expirés du stockage cloud — se reconnecter avec RcloneView](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
