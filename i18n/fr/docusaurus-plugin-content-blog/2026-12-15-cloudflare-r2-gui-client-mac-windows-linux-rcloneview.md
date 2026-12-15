---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Client GUI Cloudflare R2 pour Mac, Windows et Linux — Parcourir, monter et envoyer vers vos buckets"
authors:
  - casey
description: "Utilisez RcloneView comme client GUI Cloudflare R2 sous Mac, Windows et Linux : connexion avec un jeton d'API, navigation dans les buckets, montage en lecteur et réglage des gros envois."
keywords:
  - Client GUI Cloudflare R2 pour Mac, Windows et Linux
  - client GUI Cloudflare R2
  - application de bureau Cloudflare R2
  - parcourir un bucket Cloudflare R2
  - monter Cloudflare R2 comme lecteur
  - gestionnaire de fichiers Cloudflare R2
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - envoyer de gros fichiers vers Cloudflare R2
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Client GUI Cloudflare R2 pour Mac, Windows et Linux — Parcourir, monter et envoyer vers vos buckets

:::tip[Réponse rapide]

- RcloneView se connecte à Cloudflare R2 via le backend S3 de rclone : saisissez dans un formulaire l'Access Key ID et le Secret Access Key d'un jeton d'API R2 ainsi que le point de terminaison de votre compte, et vos buckets s'ouvrent dans un explorateur de fichiers.
- Cinq étapes, environ 10 minutes, sous Windows, macOS ou Linux. Il vous faut un compte Cloudflare avec R2, un jeton d'API et votre Account ID. Pas de terminal ni d'invites `rclone config`.
- Parcourir, envoyer, monter un bucket et régler les envois par tâche sont gratuits. Le montage automatique au démarrage (PLUS) et les envois planifiés avec Job Scheduling (PLUS) sont les options payantes.

:::

Vous envoyez des ressources statiques, des checkpoints de modèles ou des dumps de base de données nocturnes vers R2, et le tableau de bord Cloudflare convient pour un fichier mais se montre lent pour un dossier de 4 000. La CLI fonctionne, mais vous voulez simplement voir le bucket, glisser des fichiers dedans et dehors, et ouvrir un objet sans écrire d'options.

<!-- truncate -->

## Avant de commencer

- **Un compte Cloudflare avec R2 activé** et au moins un bucket.
- **Votre Account ID**, affiché dans l'onglet **Settings** du bucket, sous **S3 API**, dans le tableau de bord Cloudflare.
- **RcloneView 1.7 ou ultérieur.** Windows : programme d'installation x64. macOS : 12.7 ou ultérieur, Intel et Apple Silicon. Linux : x86_64 ou aarch64 avec un bureau (X11 ou Wayland) et GTK 3. Le montage sous Linux nécessite FUSE (fuse3 recommandé).
- **Environ 10 minutes.** L'essentiel sert à créer le jeton à l'étape 1.

## Étape 1 — Créer un jeton d'API R2

1. Dans le tableau de bord Cloudflare, ouvrez **R2 Object Storage** → **Overview** et cliquez sur **Manage** à côté de **API Tokens**.
2. Cliquez sur **Create API Token** et donnez-lui un nom comme `rcloneview-laptop`.
3. Choisissez une autorisation. **Admin Read & Write** permet de lister et de créer des buckets. **Object Read & Write** limite le jeton à la lecture, l'écriture et le listage des objets dans les buckets que vous choisissez ([documentation Cloudflare R2](https://developers.cloudflare.com/r2/api/tokens/), en décembre 2026).
4. Cliquez sur **Create API Token** et copiez l'**Access Key ID** et le **Secret Access Key**. Le secret n'est affiché qu'une seule fois.

Vous devriez maintenant avoir trois valeurs : Access Key ID, Secret Access Key et le point de terminaison `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. Les buckets créés dans la juridiction UE utilisent plutôt `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com` ([emplacement des données Cloudflare R2](https://developers.cloudflare.com/r2/reference/data-location/), en décembre 2026). Le [guide des identifiants Cloudflare R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) montre chaque écran du tableau de bord.

## Étape 2 — Ajouter le distant R2 dans RcloneView

1. Dans l'onglet **Remote**, cliquez sur **New Remote** et choisissez **Cloudflare R2**. Le formulaire **Add Cloudflare R2** s'ouvre avec **provider** déjà réglé sur **Cloudflare**.
2. Saisissez un **Remote name**, par exemple `R2`.
3. Collez la clé dans **access_key_id** et le secret dans **secret_access_key**.
4. Saisissez le point de terminaison de votre compte dans **endpoint**.

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="Formulaire Add Cloudflare R2 dans RcloneView sous macOS avec Remote name Cloudflare R2, provider Cloudflare, champs access_key_id et secret_access_key vides, la liste déroulante endpoint, Show advanced options et les boutons Cancel et Add Remote" class="img-large img-center" />

5. Si votre jeton utilise **Object Read & Write**, cliquez sur **Show advanced options** et réglez l'option rclone `no_check_bucket` sur `true`. La documentation de rclone indique que les jetons au niveau objet peuvent en avoir besoin pour que les envois fonctionnent ([documentation S3 de rclone](https://rclone.org/s3/)). La liste avancée contient aussi les autres options du backend S3 de rclone, comme `upload_concurrency` (4 par défaut) et `force_path_style` :

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="Formulaire Add Cloudflare R2 avec les options avancées affichées, défilé jusqu'à upload_concurrency avec sa valeur par défaut de 4, entre role_external_id et force_path_style réglé sur true" class="img-large img-center" />

6. Cliquez sur **Add Remote**.

Vous devriez maintenant voir le nouveau distant ouvert dans un volet de l'Explorer, listant vos buckets. RcloneView écrit le distant dans le même `rclone.conf` que lit la CLI rclone, donc `rclone lsf R2:` dans un terminal le voit aussi. Pour le formulaire S3 général, voir [AWS S3 et compatibles S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Étape 3 — Parcourir les buckets et déplacer des fichiers

1. Ouvrez `R2` dans le volet gauche et un dossier local (ou un autre cloud) dans le volet droit.
2. Double-cliquez sur un bucket pour l'ouvrir. Avec un jeton **Object Read & Write**, la liste des buckets peut rester vide car le jeton ne peut pas lister les buckets ; tapez `R2:your-bucket` dans la barre de chemin et appuyez sur Entrée.
3. Glissez des fichiers du volet droit vers le bucket. Entre des distants différents, le glisser-déposer copie, donc les fichiers source restent en place.
4. Faites un clic droit sur un objet pour **Download**, **Rename**, **Delete** ou **Get Size**. Faites un clic droit sur la barre de chemin et choisissez **Copy Full Path (with Remote)** pour copier `R2:bucket/path` à utiliser avec la CLI.

La disposition à deux volets ressemble à ceci ; ici Google Drive est à gauche et un distant alias MEGA à droite, et c'est pareil avec R2 et votre disque local :

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView sous macOS en mode sombre avec deux volets de l'Explorer : le dossier Clients de Google Drive à gauche et le dossier Clients de MEGA à droite, chacun avec trois dossiers clients" class="img-large img-center" />

Vous devriez maintenant voir les objets envoyés dans la liste du bucket avec leur taille et leur date de modification. Sélectionner une seule image ou un seul PDF ouvre un panneau d'aperçu. Le [guide de gestion des fichiers](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage) couvre toutes les actions du clic droit.

## Étape 4 — Monter un bucket comme lecteur

1. Ouvrez le bucket dans l'Explorer et cliquez sur l'icône **Mount** dans la barre d'outils du volet.
2. Choisissez **Standard** ("For opening and saving files, such as documents and photos").
3. Réglez **Mount location** : **Auto** ou une lettre de lecteur sous Windows ; un chemin de dossier sous macOS et Linux (utilisez **Browse**).
4. Cliquez sur **Save and mount**.

Vous devriez maintenant voir le bucket dans l'Explorateur de fichiers, le Finder ou votre gestionnaire de fichiers Linux, et **Mount Manager** l'affiche comme **Mounted**. Le mode de cache par défaut, **writes**, permet aux éditeurs d'enregistrer normalement. Le montage manuel est gratuit ; le [guide de montage](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) explique chaque option.

<RvCta title="Vos buckets R2 dans un explorateur de fichiers" subtitle="Connectez Cloudflare R2 avec un formulaire de jeton, glissez des fichiers dedans et dehors, et montez un bucket comme lecteur sous Windows, macOS ou Linux." bullets={["Le même rclone.conf que la CLI rclone", "Le montage manuel est gratuit", "Montage automatique au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Étape 5 — Envoyer de gros dossiers avec une tâche Copy

Glisser suffit pour quelques fichiers. Pour un dossier de version ou une sauvegarde de 40 Go, utilisez une tâche afin d'obtenir un aperçu, des nouvelles tentatives et un historique.

1. Dans l'onglet **Home**, cliquez sur **Copy**.
2. Dans **Configure Storage**, choisissez le dossier local comme source et `R2:your-bucket/backups` comme destination.
3. Dans **Advanced Settings**, réglez **Upload concurrency** si besoin. Ce réglage définit l'`upload_concurrency` de rclone pour cette tâche uniquement, vous pouvez donc le baisser sur une connexion instable sans modifier le distant. **Retry the entire operation if it fails this many times** vaut 3 par défaut.
4. Cliquez sur **Dry run**, vérifiez la liste, puis cliquez sur **Run**.

Vous devriez maintenant voir la tâche dans l'onglet **Transfer** avec la progression, la vitesse et le nombre de fichiers, puis une heure **Completed at** à la fin.

## Vérifier que cela a fonctionné

1. Placez le dossier source local dans le volet gauche et la destination R2 dans le volet droit.
2. Dans l'onglet **Home**, cliquez sur **Compare**, puis activez **Show left-only files** et **Show different files**.
3. Une liste vide signifie que chaque fichier est arrivé avec la même taille. Dans **Job Manager**, l'historique de la tâche indique **Completed** avec la taille totale et le nombre de fichiers.

## Aller plus loin

Rendez l'envoi nocturne avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) : enregistrez la tâche avec **Save to Jobs**, puis choisissez le mode **Simple** → **Every day** à l'étape 4 de la boîte de dialogue de la tâche ([Planification des tâches et exécution automatisée](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)). Activez Auto mount (PLUS) dans les réglages de montage pour que le bucket soit monté à chaque démarrage de RcloneView.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| `SignatureDoesNotMatch ... status code: 403` sur les gros fichiers alors que les petits s'envoient bien | Les envois multipart échouent en cours de route | Baissez **Upload concurrency** dans la tâche et relancez. Sur le forum rclone, [un utilisateur a signalé](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778) que passer du Wi-Fi à une connexion filaire avait réglé le problème. Plus de détails dans [Corriger les erreurs d'envoi Cloudflare R2](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| Le distant s'ouvre mais n'affiche aucun bucket, ou une erreur d'accès | Le jeton est **Object Read & Write** et ne peut pas lister les buckets | Tapez `R2:your-bucket` dans la barre de chemin (étape 3) |
| La navigation fonctionne mais les envois échouent avec une erreur d'accès | Jeton au niveau objet sans `no_check_bucket` | Modifiez le distant, **Show advanced options**, réglez `no_check_bucket` sur `true` |
| Un bucket visible dans le tableau de bord est introuvable | Le bucket est dans la juridiction UE | Changez **endpoint** pour l'adresse `.eu.r2.cloudflarestorage.com` |
| Le montage échoue sous Linux | FUSE est absent | Installez fuse3 depuis votre distribution, puis montez à nouveau |

## FAQ

**Puis-je l'utiliser sur un serveur sans interface graphique ?** Non. RcloneView est une GUI de bureau. Sur un serveur, exécutez rclone lui-même et connectez-y RcloneView depuis votre bureau via **Rclone Connections**.

**Cela fonctionne-t-il aussi avec Amazon S3 ou Backblaze B2 ?** Oui. Ajoutez chacun comme distant distinct et copiez d'un volet à l'autre, comme dans [Centraliser S3, Wasabi et Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview).

## Ce qui est gratuit et ce qui nécessite PLUS

- Distant R2, Explorer, glisser-déposer, aperçu : gratuit.
- Montage manuel et Mount Manager : gratuit.
- Tâches Copy avec Dry run, **Upload concurrency** et Folder Compare : gratuit.
- Montage automatique au démarrage : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Vous quittez un autre stockage objet ? [Migrer Amazon S3 vers Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) utilise le distant que vous venez d'ajouter comme destination.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Cloudflare R2 : jetons d'API](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2 : emplacement des données](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2 : rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone : Amazon S3 (section Cloudflare R2)](https://rclone.org/s3/)

---

**Guides associés :**

- [Obtenir les identifiants et le point de terminaison Cloudflare R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Corriger les erreurs d'envoi Cloudflare R2](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Migrer Amazon S3 vers Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [Centraliser S3, Wasabi et Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
