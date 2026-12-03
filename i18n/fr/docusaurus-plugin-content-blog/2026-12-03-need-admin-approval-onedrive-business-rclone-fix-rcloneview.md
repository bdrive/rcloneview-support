---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "\"Need admin approval\" lors de la connexion à OneDrive for Business — Solution par consentement administrateur ou votre propre application"
authors:
  - morgan
description: "Corrigez \"Need admin approval\" lors de la connexion de OneDrive for Business à rclone ou RcloneView : consentement de l'administrateur du locataire, ou votre propre inscription d'application Entra."
keywords:
  - '"Need admin approval" lors de la connexion à OneDrive for Business'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone consentement administrateur
  - Microsoft Entra accorder le consentement administrateur rclone
  - rclone OneDrive ID client propre locataire
  - rclone onedrive auth_url token_url ID de locataire
  - OneDrive Business inscription d'application locataire unique
  - workflow de consentement administrateur Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Need admin approval" lors de la connexion à OneDrive for Business — Solution par consentement administrateur ou votre propre application

:::tip[Réponse rapide]

- Le message vient de votre locataire Microsoft 365, pas de rclone : les utilisateurs ne peuvent pas consentir eux-mêmes à l'application. Un administrateur du locataire doit soit accorder le consentement à l'application, soit inscrire l'application propre à l'organisation et vous en donner les ID.
- La voie A, c'est une action de l'administrateur et une nouvelle tentative. La voie B, c'est une courte inscription d'application dans Microsoft Entra, puis quatre champs dans **Show advanced options** de RcloneView, sans terminal.
- Ajouter le distant, le parcourir et lancer des tâches Copy ou Sync manuelles est gratuit. Planifier ensuite la sauvegarde relève de la planification des tâches (PLUS).

:::

Vous êtes l'administrateur informatique, ou la personne qui doit en solliciter un. Un collègue ajoute un distant OneDrive for Business, le navigateur ouvre la connexion Microsoft et, au lieu d'un écran de consentement, affiche "Need admin approval". Les autres applications du même compte fonctionnent, on croit donc que rclone est en panne. Ce n'est pas le cas : la stratégie de consentement du locataire fait son travail, et la solution se trouve dans le centre d'administration Microsoft Entra.

<!-- truncate -->

## Ce que signifie "Need admin approval"

Quand vous cliquez sur **Add Remote** pour un distant OneDrive, rclone ouvre la connexion OAuth de Microsoft et demande des autorisations Microsoft Graph déléguées. D'après la [documentation OneDrive](https://rclone.org/onedrive/) de rclone, la demande par défaut est `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`. Sans `client_id`, rclone utilise un ID client partagé par tous les utilisateurs de rclone.

En décembre 2026, la [vue d'ensemble du consentement](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) de Microsoft décrit des paramètres de locataire qui ne permettent aux utilisateurs de consentir qu'aux applications d'éditeurs vérifiés ou inscrites dans le locataire, et seulement pour les autorisations classées à faible impact par l'administrateur, ou pas du tout. Si l'application ou les autorisations sortent de cette stratégie, l'utilisateur voit "Need admin approval". Si le workflow de consentement administrateur est activé, la page affiche plutôt "Approval required" avec un bouton **Request approval**.

Un utilisateur du forum rclone a [signalé](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092) que les administrateurs de son université lui avaient expliqué qu'un changement côté Microsoft imposait une approbation pour les nouvelles configurations, tandis que les distants approuvés auparavant continuaient de fonctionner. Cela correspond à ce que voient beaucoup d'administrateurs : les distants existants fonctionnent, les nouveaux échouent.

RcloneView ne peut pas contourner une stratégie de locataire et ne fournit pas sa propre inscription d'application Microsoft. La solution relève toujours d'une décision de l'administrateur.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Le consentement des utilisateurs est désactivé pour le locataire | Administrateur : **Entra ID** > **Enterprise apps** > **Consent and permissions** indique que les utilisateurs ne peuvent pas consentir | Voie A : l'administrateur accorde un consentement à l'échelle du locataire, ou voie B |
| Les utilisateurs ne peuvent consentir qu'aux éditeurs vérifiés ou aux applications inscrites dans le locataire | La même page affiche l'option "verified publishers, for selected permissions" | Voie B : une application inscrite dans votre propre locataire |
| Les autorisations demandées ne sont pas classées à faible impact | La stratégie autorise le consentement des utilisateurs, mais seulement pour certaines autorisations | Voie A (l'administrateur consent aux autorisations) ou voie B avec consentement administrateur accordé |
| Votre propre application n'a pas `Sites.Read.All` | Elle n'apparaît pas dans **API permissions** de l'application | Ajoutez-la, ou réglez l'option rclone `disable_site_permission` sur `true` dans **Show advanced options** ([documentation rclone](https://rclone.org/onedrive/)) |

## Résoudre le problème étape par étape

### Étape 1 — Reproduire l'erreur et noter ce qu'affiche la page

1. Dans RcloneView, ouvrez l'onglet **Remote** et cliquez sur **+ New Remote**, puis choisissez **Microsoft OneDrive**.
2. Saisissez un **Remote name**, par exemple `Work OneDrive`.
3. Cliquez sur **Add Remote**. Votre navigateur ouvre la page de connexion Microsoft.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulaire Add Microsoft OneDrive avec le nom de distant Work OneDrive, Show advanced options et les boutons Cancel et Add Remote" class="img-large img-center" />

4. Connectez-vous avec le compte professionnel. Vous voyez alors soit "Need admin approval", soit, si votre locataire utilise le workflow de consentement administrateur, "Approval required". Dans ce second cas, saisissez une justification et cliquez sur **Request approval** ; les réviseurs reçoivent un e-mail.

Envoyez une capture de la page à l'administrateur. Il a besoin du nom d'application qui y figure.

### Étape 2 — Voie A : l'administrateur accorde un consentement à l'échelle du locataire

Ces étapes suivent le guide Microsoft [Accorder le consentement administrateur](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) en décembre 2026. L'administrateur doit avoir au moins le rôle Cloud Application Administrator.

1. Connectez-vous au centre d'administration Microsoft Entra.
2. Allez dans **Entra ID** > **Enterprise apps** > **All applications** et recherchez le nom d'application de l'étape 1. Elle n'apparaît que si elle est déjà provisionnée dans le locataire, par exemple après le consentement d'un utilisateur.
3. Ouvrez l'application, sélectionnez **Permissions** sous **Security**, examinez la liste et cliquez sur **Grant admin consent**.
4. Si une demande est arrivée via le workflow, l'administrateur peut plutôt l'approuver depuis les demandes en attente ([examiner les demandes de consentement administrateur](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)).

Beaucoup d'organisations refusent de consentir à une application dont l'ID client est partagé par tous les utilisateurs de rclone. Si la vôtre refuse, utilisez la voie B.

### Étape 3 — Voie B : inscrire l'application propre à votre organisation

L'administrateur crée une application dans votre propre locataire en suivant les étapes rclone [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) :

1. Dans le portail Azure, ouvrez **App registration** et créez une application. Comme type de compte, choisissez **Accounts in this organizational directory only** (Single tenant).
2. Sous **Redirect URI**, sélectionnez **Web** et saisissez `http://localhost:53682/`. Cliquez sur **Register** et copiez l'**Application (client) ID**.
3. Sous **Certificates & secrets**, cliquez sur **New client secret**, définissez une expiration et copiez immédiatement la **Value** du secret. Vous ne pourrez plus la voir ensuite.
4. Sous **API permissions**, cliquez sur **Add a permission** > **Microsoft Graph** > autorisations déléguées, et ajoutez `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read` et `Sites.Read.All`.
5. Toujours sous **API permissions**, cliquez sur **Grant admin consent** pour que les utilisateurs ne soient plus sollicités.
6. Notez votre ID de locataire (l'ID d'annuaire de votre organisation).

Vous devez maintenant disposer de quatre éléments : ID client, secret client, ID de locataire et le consentement accordé à l'application.

### Étape 4 — Voie B : saisir l'application dans RcloneView

1. Pour un nouveau distant : onglet **Remote** > **+ New Remote** > **Microsoft OneDrive**, saisissez le **Remote name** et cliquez sur **Show advanced options**. Pour un distant existant : onglet **Remote** > **Remote Manager**, cliquez sur **Edit** sur sa carte, puis sur **Show advanced options** (voir [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)).
2. Remplissez les champs :

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Add Microsoft OneDrive avec les options avancées affichées : champs client_id, client_secret, token, auth_url, token_url, client_credentials et region" class="img-large img-center" />

3. Cliquez sur **Add Remote** (pour un distant existant, enregistrez la boîte de dialogue **Edit Remote**) et connectez-vous avec le compte professionnel dans le navigateur.

Vous devez maintenant voir l'écran de consentement de votre propre application, ou aucune invite si l'administrateur a accordé le consentement à l'étape 3, et le nouveau distant s'ouvre dans un volet de l'Explorer.

Le formulaire est le même que celui que remplit `rclone config` ; il écrit donc le même `rclone.conf`. La différence : vous saisissez les valeurs dans des champs nommés au lieu de répondre aux questions dans l'ordre.

## Vérifier que c'est corrigé

1. Dans le volet de l'Explorer, ouvrez le distant OneDrive et parcourez quelques dossiers. La barre de chemin affiche l'espace libre du lecteur.
2. Faites un petit test : dans l'onglet **Home**, cliquez sur **Copy**, choisissez un dossier local comme source et un dossier de test sur OneDrive comme destination, puis cliquez sur **Dry run**. L'aperçu liste ce qui serait transféré. Cliquez sur **Run** pour copier réellement.
3. Surveillez l'onglet **Transferring** en bas de la fenêtre. Une fois la copie terminée, il affiche une heure dans **Completed at**.

<RvCta title="Réglez le consentement une fois, puis automatisez" subtitle="RcloneView transforme l'ID de locataire, l'ID client et le secret en quatre champs de formulaire et exécute vos tâches de sauvegarde OneDrive depuis la même fenêtre." bullets={["Champs avancés pour client_id, auth_url, token_url", "Aperçu Dry run avant chaque copie", "Exécutions nocturnes avec la planification des tâches (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter que cela se reproduise

- **Suivez l'expiration du secret client.** Quand le secret expire, la connexion échoue de nouveau. Notez la date dans le calendrier de l'équipe et renouvelez-le dans **Edit** > **Show advanced options**.
- **Prévisualisez avant de répliquer.** Dry run est gratuit ; utilisez-le chaque fois que vous changez la source ou la destination d'une tâche.
- **Planifiez la sauvegarde.** La planification des tâches (PLUS — incluse dans l'essai gratuit de 14 jours) exécute la tâche chaque jour depuis l'étape **Scheduling** de la boîte de dialogue de la tâche. Voir [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Soyez prévenu en cas d'échec.** Les notifications par e-mail via votre propre serveur SMTP sont gratuites. Le RcloneView Email Relay (PLUS) les envoie sans configuration SMTP.

## FAQ

**Puis-je contourner l'invite sans mon administrateur ?** Pas avec une connexion normale. C'est le locataire qui décide qui peut consentir, et RcloneView ne peut pas le changer.

**Pourquoi les autres applications de mon compte fonctionnent-elles encore ?** Elles ont reçu un consentement auparavant, de vous ou d'un administrateur, ou demandent moins d'autorisations. Le consentement se donne application par application.

**Un administrateur peut-il sauvegarder le OneDrive de chaque utilisateur sans que chacun se connecte ?** rclone prend en charge un flux OAuth d'informations d'identification client avec des autorisations d'application Graph : réglez `client_credentials` sur `true`, saisissez le `tenant` dans les options avancées et fournissez le `drive_id` de chaque utilisateur. La documentation rclone décrit la configuration et avertit que toute personne disposant de l'ID client et du secret peut alors accéder à ces fichiers.

## Toujours bloqué ?

Collectez un journal : **Settings** > **Embedded Rclone** > activez **Enable rclone Logging**, réglez **Log level** sur `DEBUG`, redémarrez le rclone intégré, ajoutez de nouveau le distant, puis utilisez **Open log folder** pour trouver le fichier. Publiez-le, sans les secrets, sur le [forum RcloneView](https://forum.rcloneview.com).

## Ce qui est gratuit et ce qui nécessite PLUS

- New Remote, Edit Remote et les options avancées : gratuit.
- Tâches Copy et Sync lancées à la main, et Dry run : gratuit.
- Notifications par e-mail avec votre propre SMTP : gratuit.
- Planification des tâches : PLUS.
- RcloneView Email Relay : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois le distant connecté, configurez la sauvegarde elle-même : [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) détaille la boîte de dialogue des tâches pas à pas.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sur Windows, macOS et Linux.

**Sources :** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft : Vue d'ensemble du consentement utilisateur et administrateur](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft : Accorder le consentement administrateur à l'échelle du locataire](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft : Configurer le workflow de consentement administrateur](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**Guides associés :**

- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [SharePoint pour les utilisateurs professionnels de Microsoft 365](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [Gérer les fichiers OneDrive et la synchronisation cloud avec RcloneView](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [Synchroniser OneDrive vers AWS S3 — Sauvegarde cloud à cloud en entreprise avec RcloneView](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [Corriger les erreurs de synchronisation des dossiers partagés OneDrive — avec RcloneView](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
