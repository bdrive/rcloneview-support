---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "Stockage iCloud plein sous Windows ou Linux ? Copier les fichiers d'iCloud Drive vers un autre cloud — OneDrive ou Google Drive"
authors:
  - morgan
description: "Stockage iCloud plein et vous travaillez sous Windows ou Linux ? Copiez les fichiers d'iCloud Drive vers OneDrive ou Google Drive avec RcloneView, vérifiez-les, puis libérez iCloud."
keywords:
  - stockage iCloud plein sous Windows ou Linux copier les fichiers d'iCloud Drive vers un autre cloud
  - copier iCloud Drive vers OneDrive
  - copier iCloud Drive vers Google Drive
  - iCloud Drive sous Linux
  - iCloud Drive sous Windows sans iCloud pour Windows
  - distant iclouddrive de rclone
  - libérer du stockage iCloud sans en acheter plus
  - sortir des fichiers d'iCloud Drive
  - configuration 2FA iCloud Drive rclone
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Stockage iCloud plein sous Windows ou Linux ? Copier les fichiers d'iCloud Drive vers un autre cloud — OneDrive ou Google Drive

:::tip[Réponse rapide]

- Connectez iCloud Drive une fois depuis l'onglet **Terminal** de RcloneView (mot de passe de l'identifiant Apple + code 2FA), ajoutez OneDrive ou Google Drive avec une connexion dans le navigateur, puis lancez une tâche **Copy** d'iCloud Drive vers le nouveau cloud.
- Sept étapes, environ 15 minutes de configuration plus la copie elle-même. Gardez votre iPhone à proximité pour le code 2FA ; le backend iCloud Drive de rclone est expérimental.
- Connecter des clouds, Copy, Dry Run, Folder Compare et Job History sont gratuits. Relancer automatiquement la copie chaque semaine nécessite Job Scheduling (PLUS), inclus dans l'essai gratuit de 14 jours.

:::

Votre iPhone indique que le stockage iCloud est plein. Vous avez déjà de la place dans OneDrive ou Google Drive et préférez ne pas acheter un forfait iCloud plus grand. Mais votre ordinateur tourne sous Windows ou Linux, sans glisser-déposer entre iCloud Drive et un autre cloud. Ce guide déplace les fichiers depuis cet ordinateur et les vérifie avant que vous ne supprimiez quoi que ce soit dans iCloud.

<!-- truncate -->

## Avant de commencer

- **Le mot de passe de votre identifiant Apple et un iPhone, iPad ou Mac connecté à ce compte.** rclone se connecte avec votre mot de passe habituel de l'identifiant Apple plus un code 2FA. Il n'accepte pas les mots de passe pour app ([documentation rclone sur iCloud Drive](https://rclone.org/iclouddrive/), en décembre 2026).
- **"Access iCloud Data on the Web" activé.** Sur l'iPhone, ouvrez Réglages > [votre nom] (Compte Apple) > iCloud et cochez **Access iCloud Data on the Web**. Si vous utilisez la protection avancée des données, lisez la note de l'étape 2.
- **Un compte OneDrive ou Google Drive avec assez d'espace libre** pour ce que vous déplacez.
- **RcloneView 1.7 ou ultérieur** sous Windows (x64) ou Linux (x86_64 ou ARM64). Sous Linux, RcloneView a besoin d'une session de bureau (X11 ou Wayland) et de GTK+ 3.
- **Une idée de ce qu'il faut déplacer.** Dans notre exemple, les dossiers `Scans` et `Kids School` d'une famille occupent 140 Go d'un forfait de 200 Go et partent vers OneDrive.

:::caution iCloud Drive est un backend rclone expérimental
rclone classe iCloud Drive en Tier 4, « experimental » ([rclone support tiers](https://rclone.org/tiers/), en décembre 2026) : il peut cesser de fonctionner ou changer quand Apple modifie son service. Vérifiez la copie (étape 7) avant de supprimer quoi que ce soit. Le backend nécessite rclone v1.69 ou ultérieur ; RcloneView en embarque une version plus récente.
:::

## Étape 1 — Ouvrir l'onglet Terminal

La connexion Apple demande un code 2FA pendant la configuration, donc le distant iCloud Drive se crée avec `rclone config` plutôt qu'avec un formulaire ([guide iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)). Le Terminal intégré de RcloneView l'exécute ; aucune installation séparée de rclone.

1. Lancez RcloneView.
2. Cliquez sur l'onglet **Terminal** en bas de la fenêtre.

Vous devriez maintenant voir une invite de commande dans RcloneView. Taper `rclone` suivi d'un espace affiche les commandes disponibles.

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="Fenêtre RcloneView avec l'onglet Terminal sélectionné dans le panneau inférieur" class="img-large img-center" />

## Étape 2 — Créer le distant iCloud Drive

1. Dans le Terminal, tapez `rclone config` et appuyez sur Entrée.
2. Tapez `n` pour **New remote** et donnez-lui un nom court, par exemple `icloud`.
3. À `Storage>`, tapez `iclouddrive`.
4. Si rclone demande `service`, appuyez sur Entrée pour garder la valeur par défaut `drive` (iCloud Drive).
5. À `apple_id>`, saisissez l'adresse e-mail de votre identifiant Apple. Choisissez `y` pour taper votre propre mot de passe et saisissez-le deux fois.
6. À `Edit advanced config?`, répondez `n`.
7. À `config_2fa>`, saisissez le code à six chiffres affiché par votre iPhone. Vous pouvez taper `sms` à la place pour recevoir le code par SMS.
8. Confirmez avec `y`, puis `q` pour quitter le menu.

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

Vérifiez tout de suite :

```
rclone lsd icloud:
```

Vous devriez maintenant voir la liste de vos dossiers iCloud Drive de premier niveau.

**Protection avancée des données (ADP) activée ?** La documentation de rclone indique qu'ADP est prise en charge, mais Apple peut vous demander d'approuver la connexion sur un appareil de confiance après l'étape 2FA. Approuvez-la. Si `rclone lsd` échoue avec « Missing PCS cookies from the request », cette approbation n'a pas abouti : activez **Access iCloud Data on the Web**, approuvez la demande et lancez `rclone config reconnect icloud:`.

## Étape 3 — Vérifier le distant dans RcloneView

1. Dans l'onglet **Remote**, cliquez sur **Remote Manager**.
2. Cherchez le distant `icloud` dans la liste.

Vous devriez maintenant le voir à côté de vos autres distants. Ouvrez-le dans un volet de l'Explorer comme n'importe quel autre cloud et parcourez un ou deux dossiers.

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="Remote Manager de RcloneView affichant le distant iCloud Drive créé avec rclone config" class="img-large img-center" />

## Étape 4 — Ajouter OneDrive ou Google Drive

1. Cliquez sur **+ New Remote**.
2. Dans l'onglet **Provider**, choisissez **Microsoft OneDrive** ou **Google Drive**.
3. Saisissez un nom (par exemple `onedrive`), passez **Options** et cliquez sur **Save**.
4. Connectez-vous à votre compte dans la fenêtre du navigateur qui s'ouvre et autorisez l'accès.

Vous devriez maintenant voir les dossiers du nouveau distant dans un volet de l'Explorer. Voir [Connexion automatique (OneDrive, Box …)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) pour le déroulé complet.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Boîte de dialogue New Remote de RcloneView sous Windows avec la liste des fournisseurs cloud et les onglets de catégorie all, personal, s3_compatible, servers, virtual et business" class="img-large img-center" />

Pour Google Drive, RcloneView affiche un avertissement lorsque le distant utilise l'ID client partagé de rclone. Pour un gros transfert, suivez d'abord [Utiliser votre propre ID client Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Étape 5 — Créer une tâche Copy, pas un Sync

Utilisez **Copy** pour ce déplacement. Copy ne fait qu'ajouter des fichiers à la destination. Une synchronisation à sens unique (Sync) aligne la destination sur la source, et supprime donc les fichiers de destination absents d'iCloud.

La boîte de dialogue **Sync** le signale dès sa première étape :

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Boîte de dialogue Sync de RcloneView sous Windows à l'étape Configure Storage, avec Google Drive en source, un alias MEGA en destination et l'avertissement qu'une synchronisation peut supprimer des données existantes dans le dossier de destination" class="img-large img-center" />

1. Ouvrez `icloud:` dans le volet gauche de l'Explorer et le dossier de destination (par exemple `onedrive:iCloud-Archive`) dans le volet droit.
2. Dans l'onglet **Home**, cliquez sur **Copy**.
3. Dans **Configure Storage**, vérifiez les dossiers source et destination et saisissez un **Job Name** comme `icloud-to-onedrive` (lettres, chiffres, `-` et `_` uniquement).
4. Vous voulez aussi une deuxième copie dans Google Drive ? Cliquez sur **Add Destination** et choisissez un dossier Google Drive. Cette copie 1:N est gratuite.
5. Laissez **Advanced Settings** sur les valeurs par défaut. Dans **Filtering Settings**, vous pouvez ignorer les grosses vidéos avec **Max file size** si elles vont ailleurs.

Vous devriez maintenant voir les deux dossiers renseignés à l'étape **Configure Storage**.

## Étape 6 — Prévisualiser avec Dry Run, puis lancer

1. Cliquez sur **Dry run**. RcloneView liste ce qui serait copié sans rien déplacer.
2. Cliquez sur **See details** et vérifiez la liste : les bons dossiers, rien d'inattendu.
3. Cliquez sur **Run** dans l'aperçu. La tâche prévisualisée est exécutée telle quelle.
4. Cliquez sur **Save to Jobs** si vous voulez la relancer plus tard depuis **Job Manager**.

Vous devriez maintenant voir la progression de la copie dans l'onglet **Transfer** en bas. Chaque fichier transite par votre ordinateur, alors gardez-le éveillé et en ligne jusqu'à la fin de la tâche.

<RvCta title="Sortir des fichiers d'iCloud Drive depuis un PC Windows" subtitle="RcloneView exécute la connexion iCloud Drive dans son propre Terminal, puis copie, prévisualise et vérifie les fichiers dans une fenêtre au lieu de commandes rclone." bullets={["Terminal intégré pour rclone config", "Aperçu Dry Run avant toute copie", "Relance hebdomadaire avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Étape 7 — Vérifier que tout a fonctionné

Ne supprimez rien dans iCloud tant que les trois vérifications ne sont pas réussies.

1. **Job History** : ouvrez **Job Manager**, cliquez sur l'icône **History** à côté de `icloud-to-onedrive` et vérifiez que le **Status** de l'exécution est **Completed** et que le nombre de **Files** semble correct.
2. **Folder Compare** : ouvrez `icloud:Scans` à gauche et `onedrive:iCloud-Archive/Scans` à droite, puis cliquez sur **Compare** dans l'onglet **Home**. Activez **Show left-only files** et **Show different files**. Une liste vide signifie que tout est arrivé. Si des fichiers apparaissent, sélectionnez-les et cliquez sur **Copy →**.
3. **Contrôle ponctuel** : ouvrez quelques fichiers dans l'application web OneDrive, surtout les gros PDF et les fichiers les plus récents.

Libérez ensuite l'espace : supprimez les dossiers déplacés d'iCloud Drive sur votre iPhone (app Fichiers) ou sur iCloud.com.

## Aller plus loin

De nouveaux fichiers continuent d'arriver dans iCloud Drive depuis l'iPhone. Activez Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) à l'étape **Scheduling** de la tâche enregistrée : le mode **Simple** avec **Every week** relance le Copy, qui ne copie que les fichiers nouveaux ou modifiés. RcloneView doit être ouvert à ce moment-là. Pour recevoir un e-mail après chaque exécution sans serveur SMTP, ajoutez RcloneView Email Relay (PLUS) ; avec votre propre serveur SMTP, les notifications par e-mail sont gratuites.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | L'approbation de la protection avancée des données n'a pas abouti, ou l'accès web est désactivé | Activez **Access iCloud Data on the Web**, approuvez la demande sur l'iPhone, lancez `rclone config reconnect icloud:` |
| `rclone config` ne propose pas `iclouddrive` | RcloneView est connecté à un rclone externe antérieur à v1.69 | Mettez à jour ce rclone, ou revenez au rclone intégré dans l'onglet Settings → **Rclone Connections** |
| La connexion échoue alors que le mot de passe est bon | Un mot de passe pour app a été utilisé | Utilisez votre mot de passe habituel de l'identifiant Apple plus le code 2FA |
| Le distant ne fonctionne plus quelques semaines plus tard | Le jeton de confiance est valable 30 jours, selon la [documentation de rclone](https://rclone.org/iclouddrive/) (en décembre 2026) | Lancez `rclone config reconnect icloud:` dans le Terminal et saisissez un nouveau code 2FA |
| « Google Drive daily upload limit reached » | La limite d'envoi de Google de 750 Go par jour ([Google](https://support.google.com/a/answer/172541), en décembre 2026) | Relancez la tâche le lendemain. Les fichiers déjà copiés sont ignorés |

Pour d'autres erreurs iCloud Drive, consultez [Corriger les erreurs de synchronisation iCloud Drive](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview).

## FAQ

**Puis-je le faire aussi sur un Mac ?** Oui, les étapes sont les mêmes dans RcloneView pour macOS.

**Les photos de mon iPhone seront-elles copiées ?** Pas via ce distant. iCloud Drive et iCloud Photos sont des services différents, et iCloud Photos est un distant Beta distinct et en lecture seule dans RcloneView. Pour les nouvelles photos, voir Étape suivante.

## Ce qui est gratuit et ce qui nécessite PLUS

- New Remote, l'onglet Terminal et Remote Manager : gratuits.
- Tâches Copy, destinations 1:N, Dry Run et Job History : gratuits.
- Folder Compare (de base) : gratuit.
- Job Scheduling : PLUS.
- Notifications par e-mail avec votre propre serveur SMTP : gratuites. RcloneView Email Relay : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les fichiers d'iCloud Drive sortis, ce sont les nouvelles photos de l'iPhone qui rempliront iCloud. RcloneView Mobile peut les sauvegarder directement dans votre propre cloud : parcourir et transférer entre 68 clouds est gratuit ; le streaming, la synchronisation, la sauvegarde de photos et la libération d'espace sont PLUS. **Obtenir RcloneView Mobile** (« RcloneView: Photo Backup ») : [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Voir [RcloneView Mobile : sauvegarder, diffuser et synchroniser votre téléphone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**Guides associés :**

- [iCloud Drive (connexion via la CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Créer des tâches Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Stockage iCloud plein ? Sauvegardez plutôt les nouvelles photos de l'iPhone dans votre propre cloud](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [Contrôler et vérifier l'intégrité des fichiers cloud](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Notifications de tâches par e-mail SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
