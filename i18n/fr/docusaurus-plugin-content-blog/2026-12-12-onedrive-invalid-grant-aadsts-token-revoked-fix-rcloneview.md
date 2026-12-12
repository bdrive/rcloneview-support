---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\" (AADSTS50173 / jeton révoqué) — se reconnecter et éviter que cela se reproduise"
authors:
  - alex
description: "Corriger OneDrive \"invalid_grant\" AADSTS50173 dans rclone et RcloneView : pourquoi Microsoft révoque le jeton, comment reconnecter le distant et éviter que cela se reproduise."
keywords:
  - 'OneDrive "invalid_grant" (AADSTS50173 / jeton révoqué) - se reconnecter et éviter que cela se reproduise'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive jeton d'actualisation révoqué après changement de mot de passe rclone
  - OneDrive jeton expire après 90 jours rclone
  - OneDrive for Business le jeton est sans cesse révoqué
  - reconnecter un distant OneDrive dans RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant" (AADSTS50173 / jeton révoqué) — se reconnecter et éviter que cela se reproduise

:::tip[Réponse rapide]

- Microsoft a révoqué le jeton d'actualisation du distant, le plus souvent parce que votre mot de passe a changé ou qu'un administrateur a révoqué vos sessions. Reconnectez le distant OneDrive ; rclone ne peut pas renouveler seul un jeton révoqué.
- Quatre étapes : confirmer l'erreur, trouver la cause, se reconnecter depuis **Edit Remote**, puis relancer le travail. Aucun terminal nécessaire.
- La reconnexion, Job History et les alertes par e-mail via votre propre serveur SMTP sont gratuits. Les exécutions planifiées (PLUS) et RcloneView Email Relay (PLUS) font partie de l'essai gratuit de 14 jours.

:::

Votre sauvegarde nocturne OneDrive for Business fonctionnait depuis des mois. Puis un matin, le travail a échoué, le distant ne s'ouvre plus et le journal indique `invalid_grant` avec `AADSTS50173`. Vous corrigez, et deux semaines plus tard, cela recommence. Voici ce que Microsoft vous dit, et comment rendre la correction durable.

<!-- truncate -->

## Ce que signifie « invalid_grant » (AADSTS50173)

rclone se connecte à OneDrive avec OAuth. Microsoft émet un jeton d'accès de courte durée et un jeton d'actualisation de plus longue durée, et rclone échange le jeton d'actualisation contre de nouveaux jetons d'accès en arrière-plan. `invalid_grant` est la réponse de Microsoft lorsque ce jeton d'actualisation n'est plus accepté. Le message complet est :

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

La référence des erreurs de Microsoft donne ce texte pour AADSTS50173 ([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes), en décembre 2026). Sa page sur les jetons d'actualisation explique quand ils sont révoqués : un changement de mot de passe par l'utilisateur, une réinitialisation de mot de passe en libre-service, une réinitialisation par un administrateur, ou la révocation de tous les jetons d'actualisation par un administrateur ou par l'utilisateur ([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens), en décembre 2026). rclone ne peut pas contourner cela : le distant doit se reconnecter dans un navigateur.

Dans RcloneView, cela apparaît comme un travail avec le statut **Errored** dans Job History, le message de Microsoft dans l'onglet **Log**, et un distant qui n'affiche plus ses dossiers dans l'Explorer. Dans la sortie de rclone lui-même, cela apparaît souvent sous la forme `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Vous avez changé ou réinitialisé votre mot de passe Microsoft | Les échecs ont commencé juste après le changement ; le message mentionne « changed or reset their password » | Reconnectez-vous (étape 3) après chaque changement de mot de passe |
| Un administrateur a révoqué vos sessions ou réinitialisé votre mot de passe | Demandez au service informatique ; dans le centre d'administration Microsoft Entra, c'est **Revoke sessions** sur votre utilisateur | Reconnectez-vous (étape 3) ; demandez au service informatique si c'était ponctuel |
| Le distant n'a pas été utilisé pendant 90 jours | Job History ne montre aucune exécution réussie depuis environ trois mois | Reconnectez-vous (étape 3) ; utilisez le distant au moins une fois par mois |
| Votre organisation exige désormais la MFA | Le message indique `AADSTS50076` et mentionne l'authentification multifacteur | Reconnectez-vous (étape 3) et terminez la MFA dans le navigateur |
| Votre propre inscription d'application n'a pas `offline_access` | Vous avez défini **client_id** ; le distant échoue environ une heure après chaque connexion | Ajoutez `offline_access` aux autorisations d'API de l'application, puis reconnectez-vous |

La règle des 90 jours vient de la [documentation OneDrive de rclone](https://rclone.org/onedrive/) (« If you don't use rclone for 90 days the refresh token will expire »), qui décrit aussi le cas MFA `AADSTS50076`. La liste des autorisations de votre propre application, dont `offline_access`, figure sur la même page. Microsoft explique pourquoi c'est important : une application doit demander l'étendue `offline_access` pour recevoir des jetons d'actualisation, et un jeton d'accès seul est valide environ une heure ([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc), en décembre 2026). Sur le forum rclone, un utilisateur d'un OneDrive universitaire voyait son jeton révoqué presque tous les jours ; l'auteur de rclone a pointé le texte AADSTS50173 et suggéré de demander à l'université sa politique en matière de jetons ([fil du forum](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479)). Un autre utilisateur a signalé l'échec au bout d'une heure avec une application qu'il avait lui-même inscrite ([fil du forum](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582)).

## Corriger pas à pas

### Étape 1 — Confirmer qu'il s'agit du jeton et non du réseau

1. Dans **Job Manager**, cliquez sur l'icône **History** à côté du travail en échec ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Vérifiez que l'exécution affiche **Errored**.
3. Ouvrez l'onglet **Log** en bas et cherchez `invalid_grant` et un code `AADSTS`.

Vous devriez maintenant connaître le code : `AADSTS50173` (révoqué) ou `AADSTS50076` (MFA). Les deux se corrigent en se reconnectant. Un délai d'attente dépassé ou une erreur DNS signale plutôt un problème réseau, pas celui-ci.

### Étape 2 — Trouver la cause avant de corriger

1. Réfléchissez : avez-vous changé votre mot de passe Microsoft, ou le service informatique l'a-t-il réinitialisé, peu avant le premier échec ?
2. Si vous avez défini votre propre **client_id**, vérifiez si les échecs commencent environ une heure après chaque connexion. Si c'est le cas, ouvrez l'inscription de votre application dans Microsoft Entra, allez dans **API permissions** et ajoutez `offline_access` (Microsoft Graph, déléguée).
3. Si aucun des deux ne s'applique et que cela se reproduit, demandez au service informatique si une stratégie révoque les sessions de votre compte.

Vous devriez maintenant savoir si une reconnexion suffit, ou si l'inscription d'application ou le service informatique doit d'abord changer quelque chose.

### Étape 3 — Reconnecter le distant

1. Dans l'onglet **Remote**, cliquez sur **Remote Manager**, puis sur **Edit** sur la carte du distant OneDrive. Vous pouvez aussi cliquer sur le **gear icon** d'un volet de l'Explorer qui affiche le distant ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)).
2. Si vous utilisez votre propre application, cliquez sur **Show advanced options** et vérifiez que **client_id** et **client_secret** contiennent toujours vos valeurs.
3. Cliquez sur **Save**. Votre navigateur ouvre la page de connexion de Microsoft.
4. Connectez-vous avec le compte propriétaire de ce OneDrive, avec votre nouveau mot de passe, et terminez la MFA si elle est demandée.
5. Lorsque le navigateur affiche la page de réussite de rclone, fermez l'onglet et revenez à RcloneView.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Boîte de dialogue Add Microsoft OneDrive de RcloneView sous macOS avec les options avancées ouvertes : le champ client_id avec l'indication Leave blank normally, client_secret, token, auth_url, token_url, client_credentials à false, region global et Hide advanced options" class="img-large img-center" />

Le formulaire OneDrive, montré ci-dessus lors de l'ajout d'un distant, possède les mêmes champs avancés dans **Edit Remote**. Avec l'application par défaut de rclone, laissez **client_id** vide.

Vous devriez maintenant revoir les dossiers du distant dans l'Explorer. Si le distant échoue encore, supprimez-le dans **Remote Manager** et ajoutez-le à nouveau sous le même nom (**+ New Remote** → **Microsoft OneDrive** → **Add Remote**), pour que les travaux enregistrés qui utilisent ce nom de distant continuent de fonctionner.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulaire Add Microsoft OneDrive de RcloneView sous macOS avec le champ Remote name réglé sur Work OneDrive, Launch CLI Terminal, Show advanced options et les boutons Cancel et Add Remote" class="img-large img-center" />

Vous préférez la ligne de commande ? L'onglet **Terminal** exécute rclone directement, donc `rclone config reconnect WorkOneDrive:` (avec le nom de votre distant) fait la même chose ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

### Étape 4 — Relancer le travail en échec

1. Dans **Job Manager**, sélectionnez le travail et cliquez sur **Run**.
2. Suivez l'onglet **Transfer** jusqu'à la fin.

Vous devriez maintenant voir une nouvelle exécution avec le statut **Completed** dans l'historique du travail. Les fichiers copiés avant l'échec sont ignorés, la relance ne transfère donc que ce qui manquait.

## Confirmer que c'est corrigé

1. Parcourez deux ou trois dossiers du distant dans l'Explorer.
2. Vérifiez que la dernière exécution dans Job History affiche **Completed**.
3. Si vous avez ajouté `offline_access` à l'étape 2, attendez plus d'une heure et parcourez à nouveau le distant. Il devrait toujours se charger sans nouvelle connexion.

<RvCta title="Reconnecter OneDrive depuis un formulaire" subtitle="RcloneView relance la connexion Microsoft depuis Edit Remote et affiche les exécutions en échec dans Job History, pour repérer et corriger un jeton révoqué sans les invites de rclone config." bullets={["Reconnexion depuis Edit Remote", "Exécutions Errored listées dans Job History", "Alertes par e-mail avec votre propre SMTP"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter que cela se reproduise

- **Faites d'un changement de mot de passe un rappel.** Chaque changement ou réinitialisation de mot de passe révoque le jeton. Reconnectez le distant le jour même.
- **Utilisez le distant au moins une fois par mois.** Un distant inutilisé pendant 90 jours perd son jeton d'actualisation. Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) lance la sauvegarde chaque nuit, ce qui maintient aussi le jeton en usage. Les travaux planifiés s'exécutent depuis la fenêtre principale de RcloneView, gardez donc l'application ouverte (elle peut rester dans la zone de notification).
- **Soyez prévenu en cas d'échec.** Dans Settings → **Interfaces & Notifications** → **Email notifications**, activez **Send email when job completes**, laissez **Email Service Type** sur **Own SMTP Server** (gratuit) et ajoutez votre adresse sous **Notification recipients**. Pas de serveur SMTP ? RcloneView Email Relay (PLUS) envoie l'e-mail sans serveur. Les e-mails des exécutions planifiées nécessitent Job Scheduling.
- **Application personnelle ? Gardez `offline_access`.** Sans elle, il n'y a pas de jeton d'actualisation et le distant échoue toutes les heures.

## Toujours bloqué ?

Collectez un journal et demandez de l'aide :

1. Ouvrez Settings → **Embedded Rclone** et activez **Enable rclone Logging**.
2. Réglez **Log level** sur DEBUG.
3. Cliquez sur **Restart Embedded Rclone**.
4. Relancez le travail en échec.
5. Cliquez sur **Open log folder** pour trouver le fichier, puis envoyez-le, sans jetons ni mots de passe, à rcloneview@bdrive.com ou publiez-le sur le [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Copier mon rclone.conf sur un second ordinateur provoque-t-il ce problème ?** Pas à lui seul. Microsoft indique que les jetons d'actualisation se remplacent eux-mêmes à chaque utilisation et que les anciens ne sont pas révoqués lorsqu'ils sont utilisés ([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)). Les révocations proviennent des événements de mot de passe et d'administration listés plus haut.

**Vais-je perdre des fichiers ou des réglages de travaux ?** Non. La reconnexion remplace uniquement le jeton. Vos fichiers restent dans OneDrive et vos travaux pointent toujours vers le même nom de distant.

## Ce qui est gratuit et ce qui nécessite PLUS

- Edit Remote, Remote Manager et la reconnexion : gratuit.
- Job History, l'onglet Log et l'onglet Terminal : gratuit.
- Notifications par e-mail avec votre propre serveur SMTP : gratuit. RcloneView Email Relay : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Configurez l'alerte par e-mail dès maintenant, pour que le prochain jeton révoqué arrive dans votre boîte de réception le matin même : [Notifications de travaux par e-mail SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Codes d'erreur d'authentification et d'autorisation Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Jetons d'actualisation dans la plateforme d'identités Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Étendues et autorisations dans la plateforme d'identités Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**Guides associés :**

- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Notifications de travaux par e-mail SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Corriger les erreurs de limitation 429 OneDrive](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
