---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Créer votre propre ID client Google Drive pour rclone — étape par étape (2026)"
authors:
  - tayson
description: "Créez votre propre ID client Google Drive pour rclone étape par étape : configuration de Google Cloud, utilisateurs de test, limite de 7 jours en mode Testing et saisie dans RcloneView."
keywords:
  - créer votre propre ID client Google Drive pour rclone
  - ID client Google Drive rclone
  - rclone client_id client_secret
  - ID client partagé rclone supprimé
  - client OAuth Google Drive application de bureau
  - Google OAuth Testing 7 jours jeton expiré
  - rclone access_denied utilisateur de test
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView ID client Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Créer votre propre ID client Google Drive pour rclone — étape par étape (2026)

:::tip[Réponse rapide]

- Créez un client OAuth de type **Desktop app** dans la console Google Cloud, collez son `client_id` et son `client_secret` dans votre distant Google Drive, puis reconnectez-vous à Google.
- 8 étapes : 5 dans la console Google Cloud, 3 dans RcloneView, sans terminal. Prévoyez un compte Google et RcloneView 1.7 ou version ultérieure.
- La partie RcloneView (l'avis sur l'ID client partagé, New Remote, Edit Remote) est gratuite. Job Scheduling (PLUS) aide ensuite pour les copies qui dépassent la limite quotidienne d'envoi de Google.

:::

Vous lancez rclone depuis le terminal et votre distant Google Drive a encore un `client_id` vide : il utilise donc l'ID client partagé de rclone. De nombreux utilisateurs en partagent la limite de requêtes, si bien que les listages peuvent être lents ou échouer avec des erreurs 403, et rclone demande désormais à chacun de créer le sien. Ci-dessous : d'abord la console Google Cloud, puis le même distant dans RcloneView, sans les invites de `rclone config`.

<!-- truncate -->

## Avant de commencer

- Un compte Google pour le projet Google Cloud (il n'a pas besoin de posséder le Drive) et l'adresse e-mail de chaque compte dont vous connecterez le Drive.
- RcloneView 1.7 ou version ultérieure sous Windows, macOS ou Linux. Aucun avis à l'étape 1 ? Mettez à jour depuis la [page de téléchargement](https://rcloneview.com/src/download.html).
- Distants sur une autre machine : **Import remotes from a file…** dans Remote Manager (PLUS — inclus dans l'essai gratuit de 14 jours ; Remote Import & Export a aussi son propre essai de 7 jours) lit un `rclone.conf` copié.

Pourquoi maintenant : en décembre 2026, la [documentation](https://rclone.org/drive/#making-your-own-client-id) de rclone indique que l'ID client partagé est en cours de retrait (« is being retired ») ; le 26 novembre 2026, l'auteur de rclone a [indiqué](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google le limiterait à la place très fortement à partir du 1er avril 2027.

Vous préférez regarder ? Cette vidéo de 3 minutes suit les mêmes étapes.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## Étape 1 — Repérer les distants qui utilisent l'ID client partagé

1. Ouvrez l'onglet **Remote**, cliquez sur **Remote Manager**, puis sur **Edit** sur la carte d'un distant Google Drive.
2. Cherchez l'avis indiquant que le distant n'a pas de `client_id` et utilise l'ID client partagé de rclone, avec le lien **How to create your own client ID**. **Add Google Drive** affiche le même avis pour un nouveau distant.
3. Répétez l'opération pour chaque distant Google Drive. Dans un terminal, une sortie de `rclone config show gdrive:` sans ligne `client_id` signifie la même chose.

Vous avez maintenant votre liste. Un seul ID client peut servir à tous les distants, mais chacun doit se reconnecter ([annonce de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Boîte de dialogue Add Google Drive de RcloneView avec l'avis indiquant que le distant utilise l'ID client partagé de rclone, le lien How to create your own client ID et le nom de distant Team Drive" class="img-large img-center" />

## Étape 2 — Créer un projet et activer l'API Google Drive

Les étapes 2 à 6 suivent notre guide [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. Dans la [console Google Cloud](https://console.cloud.google.com/), ouvrez le sélecteur de projet et créez un projet : saisissez un **Project name** tel que `rcloneview-client-id` et cliquez sur **Create**.
2. Le projet étant sélectionné, recherchez **Google Drive API**, ouvrez-la et cliquez sur **Enable**.

Vous devriez maintenant voir l'API activée pour le projet.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Page de détails du produit Google Drive API avec le bouton Enable" class="img-large img-center" />

## Étape 3 — Configurer l'écran de consentement OAuth

1. Allez dans **APIs & Services** › **Credentials** (et non **Create credentials**). Cliquez sur **Configure consent screen**, puis sur **Get started**.
2. Sous **App Information**, saisissez un **App name** tel que `rclone`, choisissez un **User support email** et cliquez sur **Next**.
3. Sous **Audience**, sélectionnez **External** et cliquez sur **Next**. Un compte Google Workspace utilisé uniquement au sein de son organisation peut choisir **Internal** et passer l'étape 5.
4. Sous **Contact Information**, saisissez votre adresse e-mail et cliquez sur **Next**. Sous **Finish**, cochez **I agree to the Google API Services User Data Policy**, cliquez sur **Continue**, puis sur **Create**.

Vous devriez maintenant voir le nom de votre application en haut à gauche de la console.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Assistant de configuration du projet, étape Audience avec les options Internal et External, External étant sélectionnée" class="img-large img-center" />

## Étape 4 — Ajouter les trois portées (scopes) Google Drive

1. Cliquez sur **Data Access**, puis sur **Add or remove scopes**.
2. Sous **Manually add scopes**, collez les trois portées ci-dessous, cliquez sur **Add to table**, puis sur **Update**.
3. Cliquez sur **Save** en bas de **Data Access**. Sans cela, les portées ne sont pas enregistrées.

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

Vous devriez maintenant les voir sous **Your sensitive scopes** et **Your restricted scopes**.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Panneau Update selected scopes avec les trois portées Google Drive collées dans Manually add scopes" class="img-large img-center" />

## Étape 5 — Vous ajouter comme utilisateur de test et choisir un état de publication

1. Cliquez sur **Audience**. Sous **Test users**, cliquez sur **+ Add users**.
2. Saisissez l'adresse e-mail de chaque compte dont vous connecterez le Drive, puis cliquez sur **Save**.

Vous devriez maintenant voir **Publishing status** **Testing** et votre adresse dans la liste.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Page Audience avec Publishing status Testing, un bouton Publish app grisé et le panneau Add users avec un utilisateur de test et le bouton Save" class="img-large img-center" />

En décembre 2026, la page [Manage App Audience](https://support.google.com/cloud/answer/15549945) de Google décrit ainsi les deux états :

| | Testing | In production |
|---|---|---|
| Qui peut se connecter | Uniquement les utilisateurs de test listés (jusqu'à 100) | Tout compte Google |
| Durée de la connexion | 7 jours à partir du consentement, jeton d'actualisation inclus | Pas d'expiration à 7 jours |
| Avertissement à la connexion | Oui | Oui, tant que Google n'a pas vérifié l'application |
| Prérequis | Un utilisateur de test | **Publish app**, une fois la page **Branding** complétée |

**Publish app** reste grisé tant que **Branding** n'a pas de page d'accueil de l'application, de lien vers la politique de confidentialité et de domaine autorisé. Commencez en **Testing**, qui fonctionne tout de suite, et publiez plus tard si les connexions hebdomadaires vous gênent.

## Étape 6 — Créer le client Desktop app et enregistrer le secret

1. Cliquez sur **Clients** et créez un client. Dans **Create OAuth client ID**, définissez **Application type** sur **Desktop app**, gardez le **Name** par défaut et cliquez sur **Create**.
2. Dans **OAuth client created**, copiez le **Client ID** et le **Client secret**, ou cliquez sur **Download JSON**. Cliquez ensuite sur **OK**.

Vous devriez maintenant avoir les deux valeurs enregistrées en dehors du navigateur.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="Boîte de dialogue OAuth client created avec le Client ID, le Client secret masqué, l'avertissement indiquant que le secret ne peut plus être consulté, et les boutons Download JSON et OK" class="img-large img-center" />

Copiez avant de cliquer sur **OK** : en décembre 2026, la page [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) de Google indique que le secret « will not be visible or accessible again ». S'il est perdu, ajoutez un nouveau secret au client ou créez un nouveau client. La même page précise que Google supprime les clients inutilisés pendant six mois.

## Étape 7 — Saisir l'ID client dans RcloneView

Pour un distant existant ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)) :

1. Cliquez sur **Edit** sur la carte du distant dans **Remote Manager**.
2. Cliquez sur **Show advanced options**.
3. Collez les valeurs dans **client_id** et **client_secret**, puis cliquez sur **Save**.

Pour un nouveau distant : **+ New Remote** › **Google Drive**, saisissez un **Remote name**, cliquez sur **Show advanced options**, collez les deux valeurs et cliquez sur **Add Remote**.

Vous devriez maintenant voir l'avis disparaître dès que **client_id** a une valeur.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Boîte de dialogue Edit Google Drive avec client_id et client_secret renseignés et sans l'avis sur l'ID client partagé" class="img-large img-center" />

## Étape 8 — Se reconnecter à Google

Un jeton créé avec l'ID client partagé n'est pas repris.

1. Après **Save** (ou **Add Remote**), votre navigateur ouvre la page de connexion de Google.
2. Choisissez le compte utilisateur de test de l'étape 5.
3. Google avertit qu'il n'a pas vérifié l'application. Il s'agit de l'application que vous avez créée à l'étape 3 ([Unverified apps](https://support.google.com/cloud/answer/7454865), en décembre 2026). Cliquez sur **Advanced**, puis sur **Go to rclone (unsafe)** (votre **App name** s'y affiche) et autorisez l'accès.
4. Lorsque la page de réussite de rclone s'affiche, fermez l'onglet.

Vous devriez maintenant voir le distant fonctionner dans RcloneView. Dans un terminal, `rclone config reconnect gdrive:` fait la même chose ([documentation de rclone](https://rclone.org/commands/rclone_config_reconnect/)). Cela échoue encore ? Ajoutez un nouveau distant Google Drive avec les mêmes valeurs (étape 7) et supprimez l'ancien. Si la page de connexion échoue dans un navigateur, un utilisateur du forum a [signalé](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279) que cela avait fonctionné dans un autre.

## Vérifier que cela a fonctionné

1. Rouvrez **Edit** sur le distant : l'avis a disparu.
2. Ouvrez le distant dans un volet Explorer : vos dossiers Drive s'affichent.
3. Le rclone du terminal utilise un autre fichier de configuration ? **Where are my remotes saved?** dans Remote Manager affiche le chemin du `rclone.conf` de RcloneView. Avec `--config` pointant vers ce chemin, `rclone config show gdrive:` affiche votre `client_id`.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Boîte de dialogue Edit Google Drive rouverte après l'enregistrement, sans l'avis sur l'ID client partagé" class="img-large img-center" />

<RvCta title="Saisissez votre ID client dans un formulaire" subtitle="RcloneView signale les distants Google Drive qui utilisent encore l'ID client partagé de rclone et accepte votre client_id et votre client_secret sans les invites de rclone config." bullets={["Avis sur les distants sans client_id", "Stocké dans un fichier rclone.conf standard", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Pour aller plus loin

Une grande première copie peut s'arrêter à la limite d'envoi de 750 Go par jour de Google. Elle est comptée par utilisateur, donc votre propre ID client ne la relève pas (la page des [limites d'utilisation](https://developers.google.com/workspace/drive/api/guides/limits) de Google l'indique pour les utilisateurs de Google Workspace, en décembre 2026). RcloneView arrête la tâche avec « Google Drive daily upload limit reached », et une exécution ultérieure ignore les fichiers déjà copiés. Job Scheduling (PLUS) peut la relancer chaque jour : choisissez **Every day** dans la planification **Simple**.

Pour lire des médias, montez le distant avec le type **Media streaming** (le montage est gratuit) ; sa fenêtre signale aussi les distants qui utilisent encore l'ID client partagé. **Auto mount** (PLUS) le remonte au démarrage.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Fenêtre Mount de RcloneView sous Windows avec le type Media streaming sélectionné pour Google Drive /Music, l'emplacement de montage M: et une bannière indiquant que le distant utilise l'ID client partagé de rclone" class="img-large img-center" />

*Windows, avant la définition de l'ID client : le montage reçoit la lettre de lecteur M:. Sous macOS et Linux, l'emplacement de montage est un dossier, pas une lettre de lecteur.*

## En cas d'échec

Sources : la documentation de Google en décembre 2026 et les rapports du forum cités.

| Symptôme | Cause | Solution |
|---|---|---|
| `redirect_uri_mismatch` dans le navigateur | Le client n'est pas un client **Desktop app**, donc l'adresse de redirection locale de rclone n'est pas autorisée ([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | Créez un client **Desktop app** (étape 6) |
| `Error 403: access_denied`, "can only be accessed by developer-approved testers" ([rapport](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | Application en **Testing**, compte non listé comme utilisateur de test | Ajoutez le compte sous **Test users** (étape 5) |
| Fonctionnait depuis une semaine, maintenant `invalid_grant` | Les connexions en **Testing** expirent après 7 jours | Reconnectez-vous (`rclone config reconnect`, ou rajoutez le distant comme à l'étape 8) ou publiez l'application (étape 5). Voir [Corriger les erreurs de jeton OAuth expiré](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced`, ou "app is not approved by Advanced Protection" ([rapport](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Une politique d'administrateur Workspace, ou Advanced Protection, qui peut bloquer la plupart des applications non Google ([Google](https://support.google.com/cloud/answer/15549945)) | Demandez à l'administrateur d'autoriser l'application, ou utilisez un autre compte |
| `403 User Rate Limit Exceeded`, ou "Google Drive daily upload limit reached" | Deux limites distinctes : requêtes par utilisateur ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) ou 750 Go/jour d'envoi | Réduisez **Number of file transfers** ; pour les envois, relancez après 24 heures. Voir [Corriger les erreurs 403 de Google Drive](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## Ce qui est gratuit et ce qui nécessite PLUS

- New Remote, Edit Remote et l'avis sur l'ID client partagé : gratuit.
- **Where are my remotes saved?** : gratuit.
- Montage, y compris **Media streaming** : gratuit.
- Job Scheduling et Auto mount : PLUS.
- Import remotes from a file : PLUS, avec un essai de 7 jours.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Configurez la copie ou la synchronisation à laquelle ce distant est destiné : [Créer des tâches de synchronisation](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) présente la boîte de dialogue des tâches, Dry Run compris.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**Guides associés :**

- [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Corriger les erreurs 403 et les limites de débit de Google Drive : guide pratique avec RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Monter Google Drive comme lecteur local sous Windows et macOS avec RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [Comment sauvegarder, migrer et gérer votre configuration Rclone avec RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
