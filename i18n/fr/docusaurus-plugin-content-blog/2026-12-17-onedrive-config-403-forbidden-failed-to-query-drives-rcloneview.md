---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "OneDrive \"403 Forbidden\" / \"Failed to query available drives\" lors de l'ajout d'un compte — Ajoutez l'ID de lecteur manquant"
authors:
  - jay
description: "Corrigez OneDrive \"403 Forbidden\" / \"Failed to query available drives\" lors de l'ajout d'un compte personnel dans RcloneView ou rclone : ajoutez drive_id et drive_type."
keywords:
  - 'OneDrive "403 Forbidden" / "Failed to query available drives" lors de l''ajout d''un compte'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden compte personnel
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - trouver l'ID de lecteur OneDrive avec Graph Explorer
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - erreur d'ajout d'un distant OneDrive dans RcloneView
  - mettre à jour le rclone intégré de RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "403 Forbidden" / "Failed to query available drives" lors de l'ajout d'un compte — Ajoutez l'ID de lecteur manquant

:::tip[Réponse rapide]

- La connexion a réussi ; c'est l'étape suivante qui a échoué. rclone demande à Microsoft la liste de vos lecteurs, Microsoft répond 403 pour certains comptes personnels, et le distant reste sans `drive_id`.
- Solution : récupérez une fois votre ID de lecteur dans Microsoft Graph Explorer et ajoutez deux lignes (`drive_id`, `drive_type = personal`) au distant. Environ 10 minutes, sans questions de rclone. Mettre à jour le rclone intégré est une seconde option à essayer.
- Ajouter et modifier des distants, parcourir et lancer des tâches Copy manuelles est gratuit. Planifier ensuite la sauvegarde relève de Job Scheduling (PLUS).

:::

Vous utilisez OneDrive pour vos fichiers personnels et un compte professionnel pour tout le reste, et vous voulez les deux dans une seule fenêtre pour déplacer des fichiers de l'un à l'autre sans les télécharger. Vous ajoutez le OneDrive personnel, la page de connexion de Microsoft indique que c'est terminé, puis la configuration du distant s'arrête sur `Failed to query available drives: HTTP error 403 (403 Forbidden)`. Vos fichiers vont bien et votre mot de passe aussi. Un seul appel d'API est refusé, et vous pouvez le contourner.

<!-- truncate -->

## Ce que signifie "Failed to query available drives"

Lorsque vous ajoutez un distant OneDrive, rclone exécute deux étapes. D'abord, il ouvre la connexion OAuth de Microsoft dans votre navigateur et enregistre le jeton reçu. Ensuite, il appelle Microsoft Graph pour lister les lecteurs auxquels votre compte a accès (`/me/drives`), afin d'enregistrer le bon `drive_id` et le bon `drive_type` dans le distant. Le 403 provient de ce second appel.

En août 2026, plusieurs utilisateurs du forum rclone ont [signalé cette erreur](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) en créant un distant OneDrive **personal**, alors que les distants OneDrive for Business fonctionnaient toujours. Un autre utilisateur a [signalé le même 403](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) avec le corps `"message":"Database Is Read Only"` et `"code":"serviceReadOnly"`, et a constaté dans Graph Explorer que `/me/drives` échouait alors que `/me/drive` (votre propre lecteur) fonctionnait. Le mainteneur de rclone a écrit que Microsoft semble avoir changé quelque chose. Une modification de la configuration OneDrive de rclone a été fusionnée dans ce fil.

Un utilisateur du même fil a indiqué que la configuration échouée laissait malgré tout un distant avec un jeton valide, et qu'ajouter `drive_id` et `drive_type = personal` à la main le rendait fonctionnel. C'est la solution ci-dessous.

Le message complet ressemble généralement à ceci :

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Microsoft refuse la liste des lecteurs (`/me/drives`) pour votre compte personnel | L'erreur apparaît juste après une connexion réussie dans le navigateur ; le compte s'ouvre normalement sur onedrive.com | Ajoutez `drive_id` et `drive_type` au distant (étapes 2–4) |
| Même refus, signalé comme `Database Is Read Only` / `serviceReadOnly` | Le corps du 403 contient `serviceReadOnly` | Même solution : l'ID de lecteur obtenu via `/me/drive` fonctionne |
| La configuration s'est arrêtée avant d'enregistrer quoi que ce soit | Dans Remote Manager, aucune carte ne porte le nom de distant saisi | Mettez à jour le rclone intégré et ajoutez de nouveau le distant (étape 5) |
| Vous pensiez qu'un ID client personnel aiderait | Vous avez saisi un `client_id` sous **Show advanced options** et obtenez toujours 403 | Un utilisateur du forum a signalé le même 403 avec son propre ID client. Utilisez plutôt la solution de l'ID de lecteur |

## Corriger étape par étape

### Étape 1 — Ajouter le distant et confirmer où il échoue

1. Dans RcloneView, ouvrez l'onglet **Remote**, cliquez sur **+ New Remote**, puis choisissez **Microsoft OneDrive** (voir [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
2. Saisissez un **Remote name**, par exemple `Personal OneDrive`. Laissez les champs avancés vides.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulaire Add Microsoft OneDrive avec le champ du nom du distant, Launch CLI Terminal, Show advanced options et les boutons Cancel et Add Remote" class="img-large img-center" />

3. Cliquez sur **Add Remote** et connectez-vous à votre compte Microsoft dans le navigateur.

Vous devriez maintenant voir le message 403 après que le navigateur a indiqué que la connexion est terminée. Si c'est le navigateur lui-même qui affiche une erreur, cet article ne s'applique pas ; consultez la FAQ.

### Étape 2 — Vérifier que le distant a été enregistré

1. Ouvrez l'onglet **Remote** et cliquez sur **Remote Manager**.
2. Cherchez une carte portant le nom saisi.
3. Vérification facultative dans l'onglet **Terminal** en bas de la fenêtre :

```
rclone listremotes
rclone config show "Personal OneDrive"
```

Vous devriez maintenant voir le distant avec `type = onedrive` et une ligne `token`, mais sans `drive_id`. Si le distant est absent, passez à l'étape 5.

### Étape 3 — Récupérer votre ID de lecteur dans Graph Explorer

1. Ouvrez Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) et connectez-vous avec le même compte Microsoft personnel.
2. Réglez la requête sur `GET` et l'URL sur :

```
https://graph.microsoft.com/v1.0/me/drive
```

3. Cliquez sur **Run query**. Si Graph Explorer demande l'autorisation de lire vos fichiers, acceptez et relancez-la.
4. Copiez la valeur `id` et notez la valeur `driveType` de la réponse. En décembre 2026, la référence [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) de Microsoft documente `/me/drive` comme l'appel qui renvoie le OneDrive de l'utilisateur connecté.

Vous devriez maintenant avoir quelque chose comme `"id": "a1b2c3d4e5f6a7b8"` et `"driveType": "personal"`.

### Étape 4 — Ajouter drive_id et drive_type au distant

`drive_id` et `drive_type` sont des options OneDrive de rclone ([documentation rclone](https://rclone.org/onedrive/) : `drive_type` vaut `personal`, `business` ou `documentLibrary`). Les utilisateurs du forum les ont ajoutées directement dans `rclone.conf`.

1. Dans **Remote Manager**, ouvrez le menu dont l'info-bulle est "Back up or restore remotes" et choisissez **Where are my remotes saved?**. Il affiche le chemin de `rclone.conf` et permet de le copier.
2. Quittez RcloneView, pour que rien n'écrive dans le fichier pendant que vous le modifiez.
3. Ouvrez `rclone.conf` dans un éditeur de texte (TextEdit en mode texte brut, le Bloc-notes ou n'importe quel éditeur de code) et trouvez la section de votre distant. Ajoutez-y deux lignes :

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. Enregistrez le fichier et relancez RcloneView.

Vous devriez maintenant voir le distant s'ouvrir dans un volet de l'Explorer avec vos dossiers OneDrive, et la barre de chemin (breadcrumb) indique l'espace libre du lecteur.

### Étape 5 — Voie B : mettre à jour le rclone intégré et ajouter de nouveau le distant

Utilisez cette voie si aucun distant n'a été enregistré, ou si vous préférez ne pas modifier le fichier.

1. Vérifiez la version de rclone dans le pied de la fenêtre.
2. Dans l'onglet **Settings**, cliquez sur **Rclone Connections**, puis sur **Self Update** à côté de **Embedded Rclone** (voir [Gérer les Rclone Connections dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)). La boîte de dialogue **Update Embedded Rclone** affiche **Latest stable version** et **Latest beta version**. Cliquez sur **Install Stable \{version\}**.
3. Répétez l'étape 1.

La configuration se termine alors normalement, ou vous obtenez le même 403. Un rclone plus récent peut changer ou non le résultat pour votre compte : considérez-le comme une option à essayer, pas comme une solution garantie. Si le 403 persiste, utilisez les étapes 3 et 4. Sous Linux, RcloneView ne peut pas mettre à jour le rclone fourni, seulement un binaire rclone qui vous appartient.

## Vérifier que c'est corrigé

1. Parcourez quelques dossiers du distant OneDrive, dont un contenant beaucoup de fichiers.
2. Ouvrez votre distant professionnel dans le second volet. Dans l'onglet **Home**, cliquez sur **Copy**, choisissez un dossier de test du compte professionnel comme source et un dossier du OneDrive personnel comme destination, puis lancez **Dry run**. L'aperçu liste ce qui serait copié ; cliquez sur **Run**.
3. Surveillez l'onglet **Transfer**. Une fois la tâche terminée, la colonne **Completed at** indique l'heure de fin.

<RvCta title="Réparez le distant une fois, puis copiez entre vos comptes" subtitle="RcloneView affiche vos OneDrive personnel et professionnel côte à côte et copie de l'un à l'autre sans passer par un téléchargement sur votre PC." bullets={["Le même rclone.conf que la CLI rclone", "Aperçu Dry run avant chaque copie", "Exécutions nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter que cela se reproduise

- **Gardez une copie du distant qui fonctionne.** Exportez-le avec **Export remotes to a file…**, qui fait partie de Remote Import & Export (PLUS — inclus dans l'essai gratuit de 14 jours ; cette fonction a aussi son propre essai de 7 jours). N'activez **Leave out passwords and tokens** que si vous comptez partager le fichier. Si vous ajoutez plus tard le distant sur un autre PC, importez le fichier au lieu de refaire la configuration.
- **Prévisualisez avant de copier.** Dry run est gratuit ; utilisez-le chaque fois que vous changez la source ou la destination d'une tâche.
- **Planifiez-la.** Job Scheduling (PLUS) exécute la copie chaque jour depuis l'étape **Scheduling** de la boîte de dialogue de la tâche. Voir [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Toujours bloqué ?

Collectez un journal : **Settings** > **Embedded Rclone** > activez **Enable rclone Logging**, réglez **Log level** sur `DEBUG`, cliquez sur **Restart Embedded Rclone**, ajoutez de nouveau le distant, puis utilisez **Open log folder** pour trouver le fichier. Supprimez les jetons et les ID avant de le publier sur le [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Est-ce aussi un problème avec OneDrive for Business ?** Les testeurs du forum pouvaient créer des distants Business alors que les distants personnels échouaient. Les comptes Business ont leurs propres erreurs ; consultez l'article sur "Need admin approval" dans les guides associés.

**Modifier rclone.conf affecte-t-il mes fichiers ?** Non. Le fichier ne stocke que la connexion. Le contenu de votre OneDrive n'est pas touché.

**Le navigateur affiche une erreur et n'indique jamais que la connexion est terminée.** Dans ce cas, c'est l'étape du jeton qui a échoué, pas la requête des lecteurs. Vérifiez le compte, puis le [guide invalid_grant](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview).

## Ce qui est gratuit et ce qui nécessite PLUS

- New Remote, Remote Manager, **Where are my remotes saved?** et le Terminal : gratuits.
- Tâches Copy et Sync lancées à la main, Dry run, Job History : gratuits.
- Job Scheduling : PLUS.
- Remote Import & Export : PLUS (essai de 7 jours avec FREE).
- Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les deux comptes connectés, déplacez vos fichiers de l'un à l'autre : [Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels vers votre OneDrive personnel](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) détaille la tâche.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Forum rclone : OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [Forum rclone : OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [Documentation OneDrive de rclone](https://rclone.org/onedrive/) · [Microsoft Graph : Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**Guides associés :**

- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels vers votre OneDrive personnel](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- ["Need admin approval" lors de la connexion à OneDrive for Business — Corrigez avec le consentement administrateur ou votre propre application](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Transférer vos distants rclone vers un nouveau PC : importer / exporter des distants](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
