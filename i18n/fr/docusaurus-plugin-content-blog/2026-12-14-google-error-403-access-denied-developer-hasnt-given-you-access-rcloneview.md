---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google \"Error 403: access_denied\" (application non validée / pas d'accès développeur) avec votre propre client ID — Solution pour Google Drive"
authors:
  - tayson
description: "Corrigez l'erreur Google \"Error 403: access_denied\" quand RcloneView se connecte à Google Drive avec votre propre client ID : ajoutez le compte comme utilisateur test ou publiez l'application."
keywords:
  - 'Google "Error 403: access_denied" application non validée pas d accès développeur propre client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive utilisateur test écran de consentement OAuth
  - Google Drive propre client ID access denied solution
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id erreur de connexion
  - publier une application OAuth Google pour rclone
  - console Google Cloud Audience utilisateurs test
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google "Error 403: access_denied" (application non validée / pas d'accès développeur) avec votre propre client ID — Solution pour Google Drive

:::tip[Réponse rapide]

- Google bloque la connexion parce que le compte Google choisi ne figure pas dans la liste **Test users** de l'application OAuth que vous avez créée, et que cette application est encore en **Testing**.
- Solution : dans la console Google Cloud, ouvrez **Audience**, cliquez sur **+ Add users**, ajoutez l'adresse Gmail ou Workspace exacte propriétaire du Drive, puis reconnectez le distant depuis RcloneView. Quatre étapes, sans terminal.
- Modifier le distant et se connecter est gratuit. Lancer la sauvegarde du Drive selon un horaire utilise Job Scheduling (PLUS).

:::

Vous débutez avec les sauvegardes cloud, vous avez suivi le conseil d'arrêter d'utiliser le client ID partagé de rclone et vous avez créé le vôtre dans la console Google Cloud. Puis RcloneView a ouvert le navigateur, vous avez choisi votre compte Google, et Google a répondu par une page rouge au lieu de l'écran de consentement. Bonne nouvelle : votre Drive et votre distant vont bien. Google vérifie seulement une liste que vous n'avez pas encore remplie.

<!-- truncate -->

## Ce que signifie "Error 403: access_denied"

Le message complet est le suivant :

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

« Le développeur », c'est vous. En créant le client ID, vous avez aussi créé une petite application OAuth sur l'écran de consentement, et son statut de publication commence par **Testing**. En décembre 2026, la page d'aide de Google [Manage App Audience](https://support.google.com/cloud/answer/15549945) indique qu'une application External en Testing ne peut être utilisée que par les utilisateurs test inscrits, jusqu'à 100. Tout autre compte est refusé avec ce 403.

C'est exactement ce qui est arrivé à un utilisateur du forum rclone qui se connectait avec un compte Google One personnel : la personne qui l'a aidé a expliqué que les comptes personnels sont toujours External et qu'une application en Testing exige d'ajouter le compte comme utilisateur test ([fil du forum](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)).

L'erreur apparaît à l'étape de connexion Google, après avoir cliqué sur **Save** ou **Add Remote** dans RcloneView. RcloneView n'a pas d'application Google validée à lui ; la connexion utilise toujours le client ID du distant, ou celui partagé de rclone quand ce champ est vide.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Le compte n'a jamais été ajouté comme utilisateur test | **Audience** affiche **Publishing status** **Testing** et votre adresse manque sous **Test users** | L'ajouter (étape 2) |
| Un autre compte Google a été choisi dans le navigateur | Le sélecteur affichait plusieurs comptes ; celui cliqué n'est pas le propriétaire du Drive | Se reconnecter et choisir l'utilisateur test (étape 3) |
| L'utilisateur test a été ajouté à un autre projet | Le projet sélectionné en haut de la console n'est pas celui dont la liste **Clients** contient votre client ID | Changer de projet, puis y ajouter l'utilisateur (étapes 1–2) |
| Le client ID appartient au projet de quelqu'un d'autre | Vous avez copié un ID d'un ami ou d'un tutoriel | Créer votre propre client (voir le guide à l'étape 1) |

## Corriger pas à pas

### Étape 1 — Trouver le projet du client ID

1. Dans RcloneView, ouvrez l'onglet **Remote**, cliquez sur **Remote Manager**, puis sur **Edit** sur le distant Google Drive.
2. Cliquez sur **Show advanced options** et copiez la valeur de **client_id** (elle se termine par `.apps.googleusercontent.com`).
3. Connectez-vous à la [console Google Cloud](https://console.cloud.google.com/), sélectionnez votre projet en haut et ouvrez **Clients** dans le panneau de gauche.

Vous devriez maintenant voir un client avec le même ID. Si aucun ne correspond, changez de projet jusqu'à le trouver. Si vous n'avez jamais créé de client, suivez d'abord [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) ; il parcourt chaque écran de la console.

### Étape 2 — Voie A : ajouter le propriétaire du Drive comme utilisateur test

1. Dans le même projet, cliquez sur **Audience** dans le panneau de gauche.
2. Sous **Test users**, cliquez sur **+ Add users**.
3. Saisissez l'adresse e-mail du compte Google propriétaire du Drive, exactement comme elle apparaît dans Gmail, puis cliquez sur **Save**.

Vous devriez maintenant voir l'adresse sous **Test users**, tandis que **Publishing status** affiche toujours **Testing**. Notre [guide du client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) montre cette page à son étape 4.

### Étape 3 — Reconnecter le distant depuis RcloneView

1. De retour dans RcloneView, rouvrez **Edit Remote** pour le distant Google Drive et cliquez sur **Save**. Votre navigateur ouvre la page de connexion Google.
2. Choisissez le compte que vous venez d'ajouter. Si le navigateur est connecté à plusieurs comptes Google, vérifiez l'adresse avant de cliquer.
3. Google affiche maintenant un avertissement « unverified app » au lieu du 403. C'est normal pour votre propre application en Testing : cliquez sur **Advanced**, puis sur **Go to rclone (unsafe)** (Google affiche le nom d'application que vous avez choisi), et autorisez l'accès.
4. Quand la page de réussite de rclone apparaît, fermez l'onglet.

Vous ajoutez un nouveau distant au lieu d'en modifier un ? Utilisez **New Remote** dans l'onglet **Remote**, choisissez **Google Drive**, saisissez un **Remote name**, ouvrez **Show advanced options**, collez **client_id** et **client_secret**, puis cliquez sur **Add Remote**. Tant que **client_id** est vide, le formulaire avertit que le client ID partagé de rclone peut être lent ou renvoyer 403 :

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formulaire Add Google Drive de RcloneView en mode sombre avec le nom de distant Team Drive, un avis sur le client ID partagé de rclone et le lien How to create your own client ID" class="img-large img-center" />

### Étape 4 — Voie B : publier l'application à la place (facultatif)

La voie A suffit pour une personne. Publier vaut la peine si vous en avez assez de vous reconnecter chaque semaine, car la page Google [Manage App Audience](https://support.google.com/cloud/answer/15549945) indique, en décembre 2026, que l'autorisation d'un utilisateur test expire sept jours après le consentement.

1. Ouvrez **Branding** et remplissez ce que demande le bouton **Publish app** : une page d'accueil de l'application, un lien vers la politique de confidentialité et un domaine autorisé.
2. Ouvrez **Audience** et cliquez sur **Publish app**.
3. Reconnectez le distant comme à l'étape 3.

Vous devriez maintenant voir un statut de publication en production sur **Audience**. Google affiche toujours l'avertissement « unverified app » à la connexion, que vous pouvez accepter pour votre propre application ; le guide de rclone, [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id), donne les détails.

## Vérifier que c'est corrigé

1. Le distant s'ouvre dans un panneau de l'explorateur et liste les dossiers principaux de votre Drive.
2. Rouvrez **Edit Remote** : avec **client_id** rempli, l'avis sur le client ID partagé a disparu.
3. Copiez un petit dossier sur votre ordinateur et suivez-le dans l'onglet **Transfer** en bas de la fenêtre : il doit se terminer avec une heure dans la colonne **Completed at**.

<RvCta title="Collez votre propre client ID Google, sans invites" subtitle="RcloneView signale les distants Google Drive qui utilisent encore le client ID partagé et vous laisse saisir client_id et client_secret dans un formulaire plutôt que dans les invites de rclone config." bullets={["Avis sur les distants dont client_id est vide", "Edit Remote relance la connexion Google", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## L'éviter la prochaine fois

- **Ajoutez tous les comptes dès le départ.** Si le Drive d'un proche ou d'un second compte Gmail doit utiliser le même client ID, placez chaque adresse sous **Test users** avant la première connexion. L'annonce de rclone, citée sur le [forum rclone](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145), précise qu'un seul client ID et un seul secret suffisent et qu'on peut les ajouter à tous vos distants Google Drive.
- **Anticipez l'expiration de 7 jours.** En Testing, la connexion expire au bout d'une semaine et le distant cesse de se rafraîchir. L'article de suite [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) explique les deux issues.
- **Soyez prévenu d'une sauvegarde échouée.** Dès que la copie du Drive tourne chaque nuit avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), une connexion expirée fait échouer la tâche sans bruit. Les Email Notifications via votre propre serveur SMTP sont gratuites ; RcloneView Email Relay (PLUS) les envoie sans configuration SMTP.
- **Prévisualisez d'abord.** Avant une première grosse copie, lancez **Dry Run** (gratuit) et lisez la liste des fichiers.

## FAQ

**Dois-je faire valider mon application par Google ?** Pas pour votre propre usage. Dans le [fil du forum rclone sur cette erreur](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814), la personne qui aide explique qu'une application en Testing fonctionne dès que votre compte est utilisateur test, et que la longue procédure de validation vient avec le passage de l'application en production. Notre [guide du client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) ajoute que pour un usage personnel, moins de 100 utilisateurs, la validation n'est généralement pas requise : vous acceptez l'avertissement « unverified app » à la connexion.

**J'utilise Google Workspace. Puis-je me passer des utilisateurs test ?** Si toutes les personnes qui se connectent appartiennent à votre organisation, vous pouvez régler l'audience sur **Internal** lors de la configuration de l'écran de consentement ; les applications Internal n'ont pas besoin d'utilisateurs test et n'ont pas de statut Testing.

**La page d'avertissement affichera-t-elle « rclone » ?** Elle affiche l'**App name** saisi sur l'écran de consentement ; si vous avez nommé l'application `rclone`, le lien indique **Go to rclone (unsafe)**.

## Toujours bloqué ?

Activez la journalisation : **Settings** > **Embedded Rclone** > **Enable rclone Logging**, réglez **Log level** sur DEBUG, cliquez sur **Restart Embedded Rclone**, reconnectez-vous, puis cliquez sur **Open log folder**. Retirez le client secret et le jeton du fichier et publiez-le sur le [forum RcloneView](https://forum.rcloneview.com).

## Ce qui est gratuit et ce qui nécessite PLUS

- New Remote, Edit Remote, **Show advanced options** et l'avis sur le client ID partagé : gratuit
- Tâches Copy manuelles, Dry Run et Job History : gratuit
- Email Notifications via votre propre serveur SMTP : gratuit
- Job Scheduling : PLUS
- RcloneView Email Relay : PLUS

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois la connexion rétablie, configurez votre première vraie sauvegarde du Drive : [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) présente les quatre étapes d'une tâche, de la source à la planification.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [forum rclone : fil sur Error 403 access_denied](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**Guides associés :**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — pourquoi les jetons expirent après 7 jours et la solution](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [Google Drive lent ou en 403 avec rclone ? Votre client ID en est probablement la cause](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Google Drive "User rate limit exceeded" après 750 Go : la limite quotidienne d'envoi expliquée](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
