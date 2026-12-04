---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "Déplacer vos distants rclone vers un nouveau PC : importer / exporter les distants — étape par étape"
authors:
  - robin
description: "Déplacez vos distants rclone vers un nouveau PC avec l'import / export de distants de RcloneView : lire un rclone.conf, régler les conflits de noms et ne se reconnecter que là où c'est nécessaire."
keywords:
  - déplacer ses distants rclone vers un nouveau PC
  - rclone importer exporter distants
  - transférer la configuration rclone sur une autre machine
  - copier rclone.conf sur un nouvel ordinateur
  - RcloneView Import remotes from a file
  - distants rclone nouveau portable Google Drive OneDrive S3
  - exporter les distants rclone sans mots de passe ni jetons
  - emplacement du fichier de configuration rclone
  - empty token found rclone config reconnect
  - RcloneView Remote Manager import
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Déplacer vos distants rclone vers un nouveau PC : importer / exporter les distants — étape par étape

:::tip[Réponse rapide]

- Récupérez le `rclone.conf` de l'ancienne machine (exportez-le depuis RcloneView, ou copiez le fichier qu'utilise la CLI rclone), puis sur le nouveau PC ouvrez **Remote Manager** et choisissez **Import remotes from a file…**.
- Quatre étapes, aucun terminal sur le nouveau PC. Il vous faut RcloneView 1.7 ou ultérieur et un accès aux fichiers de l'ancienne machine.
- L'import et l'export font partie de Remote Import & Export (PLUS, avec son propre essai de 7 jours). **Undo a recent import** et **Where are my remotes saved?** sont gratuits.

:::

Vous utilisez rclone en ligne de commande depuis des années : un distant Google Drive avec votre propre ID client, un distant OneDrive pour le travail, un bucket Amazon S3 pour les archives. Un nouveau PC est maintenant sur votre bureau, et vous préférez ne pas refaire `rclone config` trois fois, ni découvrir plus tard qu'un fichier copié vous laisse avec « empty token found ». Ce guide déplace tous les distants en une fois et montre exactement où une connexion reste nécessaire.

<!-- truncate -->

## Nouveautés

RcloneView 1.7 ou ultérieur, sous Windows, macOS et Linux, ajoute Remote Import & Export (PLUS — inclus dans l'essai gratuit de 14 jours, avec son propre essai de 7 jours en FREE) : un menu dans **Remote Manager** avec l'infobulle « Back up or restore remotes ». Il lit n'importe quel fichier de configuration rclone, le compare aux distants que vous avez déjà et vous laisse décider, distant par distant, de ce qui se passe. Il écrit aussi vos distants dans un fichier, éventuellement sans mots de passe ni jetons. Comme RcloneView utilise le même format `rclone.conf` que la CLI rclone, un fichier provenant d'une machine qui n'utilise que la CLI s'importe aussi bien qu'un fichier exporté depuis RcloneView.

## Avant de commencer

- RcloneView 1.7 ou ultérieur installé sur le nouveau PC ([page de téléchargement](https://rcloneview.com/src/download.html)).
- Un accès à l'ancienne machine, ou une copie de son `rclone.conf` sur une clé USB ou dans un dossier accessible.
- Le nouveau PC connecté à l'**Embedded Rclone** (par défaut). L'import n'est pas disponible tant que RcloneView est connecté à un rclone externe.
- Si l'ancienne configuration est chiffrée par un mot de passe de configuration, prévoir de le retirer d'abord (voir l'étape 1).
- Une dizaine de minutes, plus une connexion dans le navigateur pour chaque distant OAuth que vous choisissez de réautoriser.

## Étape 1 — Récupérer le rclone.conf de l'ancienne machine

Choisissez le chemin qui correspond à l'ancienne machine.

**Chemin A — l'ancienne machine utilise RcloneView 1.7 ou ultérieur**

1. Ouvrez l'onglet **Remote** et cliquez sur **Remote Manager**.
2. Cliquez sur le bouton de menu avec l'infobulle « Back up or restore remotes » et choisissez **Export remotes to a file…**.
3. Décidez pour **Leave out passwords and tokens**. Activée, la boîte de dialogue marque le fichier « Safe to share », mais chaque distant OAuth devra se reconnecter sur le nouveau PC. Désactivée, le fichier contient des jetons valides : traitez-le comme un mot de passe et supprimez-le une fois le déplacement terminé.
4. Enregistrez le fichier à un endroit que le nouveau PC peut lire.

Vous devriez maintenant voir le fichier exporté dans le dossier choisi.

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="RcloneView sous Windows : la fenêtre Export remotes au-dessus de Remote Manager, avec Leave out passwords and tokens activé et marqué Safe to share" class="img-large img-center" />

**Chemin B — l'ancienne machine n'a que la CLI rclone**

1. Sur l'ancienne machine, exécutez `rclone config file`. Comme l'explique la [documentation de rclone](https://rclone.org/docs/#config-string), la commande affiche l'emplacement de votre fichier de configuration.
2. Copiez ce `rclone.conf` sur une clé USB ou dans un dossier partagé.
3. Si la configuration a un mot de passe de configuration (rclone le demande avant chaque commande), retirez-le d'abord dans `rclone config` avec `s) Set configuration password`, puis copiez à nouveau. RcloneView refuse les fichiers de configuration chiffrés à l'import.

Vous devriez maintenant avoir un `rclone.conf` en texte brut qui commence par des lignes comme `[gdrive]` et `type = drive`.

## Étape 2 — Ouvrir l'import sur le nouveau PC

1. Dans RcloneView sur le nouveau PC, ouvrez l'onglet **Remote** et cliquez sur **Remote Manager**.
2. Cliquez sur le bouton de menu avec l'infobulle « Back up or restore remotes ».
3. Choisissez **Import remotes from a file…** et sélectionnez le `rclone.conf` de l'étape 1.

Vous devriez maintenant voir une liste qui classe chaque distant du fichier comme nouveau, identique ou « Same name, different settings ».

## Étape 3 — Régler les conflits de noms

Sur un nouveau PC vierge, tous les distants apparaissent comme nouveaux : il n'y a rien à décider. Si vous avez déjà ajouté un ou deux distants à la main, certains noms seront en conflit.

1. Pour chaque distant marqué « Same name, different settings », cliquez sur **See what's different**. La comparaison masque les secrets et peut donc être affichée sur un écran partagé.
2. Choisissez l'une des trois réponses :
   - **Keep mine** — garder le distant de ce PC tel quel.
   - **Use imported** — le remplacer par la version du fichier.
   - **Keep both** — garder le vôtre et ajouter l'importé à côté.
3. Confirmez l'import.

Vous devriez maintenant voir les distants importés sous forme de cartes dans **Remote Manager**, prêts à s'ouvrir dans un volet de l'explorateur.

## Étape 4 — Se reconnecter là où les jetons ont été omis

Les distants dont les identifiants étaient dans le fichier s'ouvrent tout de suite. Pour les autres :

1. Dans **Remote Manager**, cliquez sur **Edit** sur la carte Google Drive ou OneDrive.
2. Réauthentifiez le distant et terminez la connexion dans le navigateur pour ce compte. Pour Google Drive, conservez le `client_id` et le `client_secret` apportés par le fichier afin de rester sur votre propre ID client. Si le distant n'en a pas, RcloneView affiche un avis avec le lien **How to create your own client ID**.
3. Pour Amazon S3, vérifiez les champs **Access Key ID** et **Secret Access Key** et renseignez ce qui est vide.

Vous devriez maintenant pouvoir ouvrir chaque distant et lister ses dossiers.

## Vérifier que cela a fonctionné

- Ouvrez chaque distant dans un volet de l'explorateur. Une liste de dossiers signifie que les identifiants fonctionnent.
- Vous ne savez pas quel fichier RcloneView utilise ? Dans le même menu, **Where are my remotes saved?** (gratuit) affiche le chemin du `rclone.conf` et le copie.
- Vous avez importé le mauvais fichier ? **Undo a recent import** (gratuit) restaure l'instantané que RcloneView a gardé dans le stockage sécurisé avant l'import.

<RvCta title="Déplacez tous les distants en un seul import" subtitle="RcloneView lit le rclone.conf que vous avez déjà, montre ce qui diffère et vous laisse garder, remplacer ou dupliquer chaque distant sans les questions de rclone config." bullets={["Import remotes from a file (PLUS)", "Undo a recent import est gratuit", "Le même rclone.conf que la CLI rclone"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

Les distants ne sont que la moitié d'une configuration. Les tâches enregistrées sont stockées à part : déplacez-les ensuite. Dans **Job Manager**, **Export** sur l'ancienne machine enregistre vos tâches dans un fichier `rclone_jobs_~.json` et **Import** sur le nouveau PC les charge. C'est Job Import & Export (PLUS, également avec un essai de 7 jours ; gratuit avant la 1.7). Si les noms des distants sont arrivés inchangés, les tâches importées pointent vers les bons distants.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| L'import refuse le fichier | La configuration est chiffrée par un mot de passe de configuration | Retirez le mot de passe sur l'ancienne machine, copiez à nouveau. Voir [Corriger les erreurs de mot de passe de configuration rclone](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| L'import n'est pas disponible dans le menu | RcloneView est connecté à un rclone externe | Revenez à l'Embedded Rclone dans **Settings** > **Rclone Connections** |
| `empty token found - please run "rclone config reconnect gdrive:"` | Le jeton a été omis du fichier, ou jamais écrit | Cliquez sur **Edit** sur le distant et reconnectez-vous (étape 4) |
| La connexion Google échoue sur un ancien distant | Le distant utilise un ID client ancien ou supprimé | Créez un nouvel ID client : [guide étape par étape](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Un distant importé a remplacé celui que vous vouliez | **Use imported** a été choisi lors d'un conflit | **Undo a recent import**, puis importez à nouveau et choisissez **Keep both** |

## FAQ

**Puis-je simplement copier rclone.conf à sa place ?** Oui. La réponse du forum rclone est exactement celle-là : installer rclone, exécuter `rclone config file` et placer l'ancien fichier à ce chemin ([fil](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)). L'import ajoute ce qui manque à une simple copie : une comparaison avec les distants existants, des choix par distant et une annulation.

**Un jeton copié continuera-t-il de fonctionner ?** Pas toujours. Un utilisateur du forum rclone a [signalé](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) qu'un distant Google Drive copié ne fonctionnait pas sur la nouvelle machine, et la solution proposée était `rclone config reconnect`. Si un distant échoue après le déplacement, reconnectez-vous depuis **Edit**.

## Ce qui est gratuit et ce qui nécessite PLUS

- Import remotes from a file / Export remotes to a file : PLUS (Remote Import & Export, essai de 7 jours).
- Undo a recent import et Where are my remotes saved? : gratuits.
- Remote Manager, Edit Remote et la navigation dans les distants : gratuits.
- Job Import & Export : PLUS (essai de 7 jours).
- Send to Mobile : gratuit.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les distants en place, sauvegardez la nouvelle configuration elle-même : [Sauvegarder, restaurer et migrer la configuration de RcloneView](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview) explique comment garder une copie pour le prochain déménagement.

Votre téléphone peut utiliser les mêmes distants : **Send to Mobile** dans l'onglet **Remote** les transmet à RcloneView Mobile par code QR, où l'app gratuite permet de parcourir et transférer entre 68 clouds et où PLUS ajoute le streaming, la synchronisation, la sauvegarde des photos et la libération d'espace. Obtenez-la sur [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) ou l'[App Store](https://apps.apple.com/app/id6773249753), et découvrez [ce que fait RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone : emplacement du fichier de configuration](https://rclone.org/docs/#config-string) · [forum rclone : Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [forum rclone : How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**Guides associés :**

- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Utiliser un fichier de configuration rclone chiffré](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [Sauvegarder, restaurer et migrer la configuration de RcloneView — guide complet](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [Créer votre propre ID client Google Drive pour rclone — étape par étape (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
