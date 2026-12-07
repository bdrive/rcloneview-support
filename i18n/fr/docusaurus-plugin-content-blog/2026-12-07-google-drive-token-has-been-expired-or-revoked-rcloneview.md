---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — pourquoi les jetons expirent après 7 jours et la solution"
authors:
  - morgan
description: "Corrigez l'erreur Google Drive \"Token has been expired or revoked\" dans rclone et RcloneView : pourquoi une application OAuth en Testing expire après 7 jours, et comment la publier et se reconnecter."
keywords:
  - 'Google Drive "Token has been expired or revoked" - pourquoi les jetons expirent après 7 jours et la solution'
  - '"Token has been expired or revoked" rclone'
  - jeton Google Drive rclone expire tous les 7 jours
  - rclone invalid_grant Google Drive
  - statut de publication Testing application OAuth Google
  - publier une application OAuth Google Cloud pour rclone
  - rclone config reconnect Google Drive
  - jeton expiré avec client ID personnel rclone
  - reconnecter un distant Google Drive RcloneView
  - refresh token Google Drive révoqué rclone
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — pourquoi les jetons expirent après 7 jours et la solution

:::tip[Réponse rapide]

- Si vous avez créé votre propre client ID Google Drive et laissé l'application OAuth en **Testing**, Google fait expirer sa connexion au bout de 7 jours. Publiez l'application dans la console Google Cloud, puis reconnectez le distant.
- Cinq étapes : vérifier le distant, vérifier le statut de publication, publier (ou accepter une reconnexion hebdomadaire), puis se reconnecter depuis **Edit Remote**. Aucun terminal nécessaire.
- La reconnexion, l'avis sur le client ID et les notifications par e-mail via votre propre serveur SMTP sont gratuits. Les tâches planifiées (PLUS) et le RcloneView Email Relay (PLUS) sont inclus dans l'essai gratuit de 14 jours.

:::

Vous avez suivi le conseil, créé votre propre client ID Google Drive pour rclone, et tout fonctionnait. Une semaine plus tard, la copie nocturne échoue, `rclone lsd` renvoie une erreur et le journal indique `Token has been expired or revoked`. Vous n'avez rien changé : pourquoi le jeton a-t-il expiré, et comment éviter que cela se reproduise chaque lundi ?

<!-- truncate -->

## Ce que signifie "Token has been expired or revoked"

rclone se connecte à Google Drive via OAuth. Google lui remet un access token de courte durée et un refresh token de longue durée, et rclone échange discrètement le refresh token contre de nouveaux access tokens. Cette erreur est la réponse de Google lorsque ce refresh token n'est plus valide. rclone ne peut pas la corriger seul : le distant doit se reconnecter dans un navigateur.

Le cycle de 7 jours a une cause bien documentée. La documentation OAuth de Google indique qu'un projet « dont l'écran de consentement OAuth est configuré pour un type d'utilisateur externe avec le statut de publication 'Testing' reçoit un refresh token qui expire au bout de 7 jours » ([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration), en décembre 2026). La documentation Drive de rclone le dit clairement : en Testing, « toutes les autorisations expirent au bout d'une semaine » ([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)).

Dans RcloneView, cela apparaît comme une tâche qui se termine avec le statut **Errored** dans Job History, et comme le message de Google dans l'onglet **Log**. Le même distant ne se charge plus non plus dans l'explorateur.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| L'application OAuth de votre client ID est **External** et toujours en **Testing** | Console Google Cloud → **Audience** affiche **Publishing status** Testing ; l'échec survient environ une semaine après la dernière connexion | Publier l'application (étape 3), puis se reconnecter (étape 5) |
| Vous avez retiré l'accès de l'application dans votre compte Google | L'application ne figure plus dans la liste des applications tierces ayant accès à votre compte Google | Se reconnecter (étape 5) |
| Le distant n'a pas été utilisé pendant six mois | Job History n'affiche aucune exécution réussie depuis des mois | Se reconnecter (étape 5) |
| Plus de 100 connexions d'un même compte Google sur un même client ID | Vous avez connecté le même compte sur de nombreux PC ou distants ; Google supprime le plus ancien jeton sans prévenir | Se reconnecter sur la machine en échec et réutiliser un distant au lieu d'en créer de nouveaux |
| Un administrateur Google Workspace a restreint l'accès | La connexion dans le navigateur s'arrête sur `admin_policy_enforced` | Demander à l'administrateur d'autoriser l'application ; rien de votre côté ne peut le contourner |

Les règles des six mois et des 100 jetons proviennent de la même [page Google](https://developers.google.com/identity/protocols/oauth2#expiration) ; le cas de l'administrateur est signalé dans le fil du forum rclone [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080).

## Correction pas à pas

### Étape 1 — Vérifier quel client ID le distant utilise

1. Dans l'onglet **Remote**, cliquez sur **Remote Manager**.
2. Cliquez sur **Edit** sur la carte du distant Google Drive (ou sur la **gear icon** du volet de l'explorateur qui affiche le distant). Voir [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings).
3. Cliquez sur **Show advanced options** et regardez **client_id**.

Vous voyez maintenant l'un de deux cas. Un avis indiquant que le client ID partagé de rclone peut être lent ou renvoyer 403, avec le lien **How to create your own client ID**, signifie que `client_id` est vide. Dans ce cas, la règle des 7 jours en Testing n'est pas votre cause : passez en revue les autres lignes du tableau, puis allez à l'étape 5. Si `client_id` contient une valeur se terminant par `.apps.googleusercontent.com`, passez à l'étape 2.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Boîte de dialogue Add Google Drive de RcloneView sous Windows en mode sombre avec l'avis sur le client ID partagé de rclone, le lien How to create your own client ID et le nom de distant Team Drive" class="img-large img-center" />

Le même avis apparaît dans **Add Google Drive** (ci-dessus) et dans **Edit Remote** chaque fois que `client_id` est vide.

### Étape 2 — Vérifier le statut de publication dans Google Cloud

1. Ouvrez la [console Google Cloud](https://console.cloud.google.com/) et sélectionnez le projet qui contient votre client ID.
2. Cliquez sur **Audience** dans le volet de gauche.

Vous voyez maintenant **Publishing status**. **Testing** avec votre compte sous **Test users** confirme l'expiration à 7 jours. Si le type d'utilisateur est **Internal** (Google Workspace), il n'y a pas de statut de publication et cette cause ne s'applique pas.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Page Audience de Google Cloud avec Publishing status Testing, le bouton Publish app grisé et le panneau Add users avec un utilisateur test" class="img-large img-center" />

### Étape 3 — Voie A : publier l'application

1. Sur la page **Audience**, cliquez sur **Publish app** et confirmez.
2. Si **Publish app** est grisé ("To publish your app, you must complete your configuration on the Branding page"), ouvrez **Branding**, renseignez la page d'accueil de l'application, le lien vers la politique de confidentialité et un domaine autorisé, enregistrez et revenez à **Audience**.

Vous voyez maintenant **Publishing status** In production. Pour un usage personnel de moins de 100 utilisateurs, la validation de l'application par Google n'est généralement pas requise ; un avertissement "unverified app" s'affiche à la connexion, que vous pouvez accepter ([documentation Drive de rclone](https://rclone.org/drive/#making-your-own-client-id)). Le jeton dont vous disposez a été émis en Testing : reconnectez-vous à l'étape 5 pour en obtenir un sans la limite de 7 jours.

### Étape 4 — Voie B : rester en Testing et se reconnecter chaque semaine

Si vous ne pouvez pas remplir la page Branding, laissez l'application en **Testing** et répétez l'étape 5 environ une fois par semaine. Sur le forum rclone, alors que les vérifications Branding bloquaient la publication, un utilisateur a conseillé de rester en Testing avec votre propre compte sous **Test users** ([fil du forum](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)).

Vous connaissez maintenant votre rythme : la voie A une fois, la voie B chaque semaine.

### Étape 5 — Reconnecter le distant

1. Ouvrez à nouveau **Edit Remote** pour le distant Google Drive (étape 1).
2. Cliquez sur **Save**. Votre navigateur ouvre la page de connexion de Google.
3. Connectez-vous avec le compte Google propriétaire du Drive. Si vous avez choisi **External**, il doit figurer sous **Test users**.
4. Si Google affiche l'avertissement "unverified app", cliquez sur **Advanced**, puis sur **Go to rclone (unsafe)** (Google affiche ici le nom de votre propre application).
5. Lorsque le navigateur affiche la page de réussite de rclone, fermez l'onglet et revenez à RcloneView.

Les dossiers du distant se chargent à nouveau dans l'explorateur. Si le distant échoue encore, ajoutez un nouveau distant Google Drive avec le même client ID et le même secret, puis supprimez l'ancien dans **Remote Manager**, comme le décrit le [guide du client ID personnel](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

Vous préférez la ligne de commande ? L'onglet **Terminal** exécute rclone directement, donc `rclone config reconnect gdrive:` (avec le nom de votre distant) effectue la même reconnexion ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

## Vérifier que c'est corrigé

1. Ouvrez le distant dans un volet de l'explorateur et parcourez deux ou trois dossiers.
2. Lancez la tâche qui a échoué. Dans Job History, la nouvelle exécution doit afficher **Completed**.
3. Si vous avez publié à l'étape 3, le vrai test aura lieu la semaine prochaine : la tâche continue de s'exécuter après le 7e jour sans nouvelle connexion.

<RvCta title="Reconnectez Google Drive depuis un formulaire" subtitle="RcloneView signale les distants Google Drive sans client ID personnel et relance la connexion Google depuis Edit Remote, sans les invites de rclone config." bullets={["Avis sur les distants dont client_id est vide", "Job History marque les exécutions en échec comme Errored", "Exécutions planifiées avec alertes par e-mail (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## L'éviter la prochaine fois

- **Publiez l'application** (étape 3). Cela supprime l'expiration hebdomadaire à la source.
- **Soyez prévenu le jour même.** Les notifications par e-mail via votre propre serveur SMTP sont gratuites et envoient un e-mail à la fin d'une tâche : une exécution en échec arrive dans votre boîte de réception au lieu d'être découverte une semaine plus tard. Pas de serveur SMTP ? Le RcloneView Email Relay (PLUS — inclus dans l'essai gratuit de 14 jours) envoie l'e-mail sans serveur.
- **Exécutez-la selon un planning.** Job Scheduling (PLUS) lance la sauvegarde chaque nuit ; les e-mails des exécutions planifiées en ont besoin. Remote Control (PLUS) peut publier l'état de la tâche sur Slack, Discord ou Telegram.

Vous utilisez le client ID partagé ? L'auteur de rclone a indiqué le 26 novembre 2026 que Google conservera le client ID intégré de rclone, mais le limitera fortement à partir du 1er avril 2027 ([forum rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)). Créer votre propre client ID et le publier règle les deux problèmes.

## Toujours bloqué ?

Collectez un journal et demandez de l'aide :

1. Ouvrez Settings → **Embedded Rclone** et activez **Enable rclone Logging**.
2. Réglez **Log level** sur DEBUG.
3. Cliquez sur **Restart Embedded Rclone**.
4. Relancez la tâche en échec.
5. Cliquez sur **Open log folder** pour trouver le fichier, puis envoyez-le à rcloneview@bdrive.com ou publiez-le (sans secrets) sur le [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Mes données chiffrées sont-elles perdues si le jeton a expiré sous un distant Crypt ?** Non. Le distant Crypt enveloppe le distant Google Drive ; dès que le distant Drive est reconnecté, la vue Crypt fonctionne avec les mêmes mots de passe.

**La solution fonctionne-t-elle avec un compte du Programme de protection avancée (Advanced Protection) de Google ?** Peut-être pas. Un utilisateur du forum rclone a signalé que la protection avancée bloquait un client ID non validé avec `Error 400: policy_enforced`, en Testing comme en production ([signalement](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

## Ce qui est gratuit et ce qui nécessite PLUS

- Edit Remote, la reconnexion et l'avis sur le client ID partagé : gratuits.
- Job History, l'onglet Log et l'onglet Terminal : gratuits.
- Notifications par e-mail via votre propre serveur SMTP : gratuites. RcloneView Email Relay : PLUS.
- Job Scheduling et Remote Control (Slack, Discord, Telegram) : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Si vous n'avez pas encore créé votre propre client ID, ou souhaitez le refaire en tant qu'application publiée, suivez pas à pas [Utiliser votre propre client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [forum rclone : Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guides associés :**

- [Utiliser votre propre client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Créer votre propre client ID Google Drive pour rclone — pas à pas](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Notifications de tâches par e-mail SMTP — restez informé de l'état de la synchronisation](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
