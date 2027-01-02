---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "\"mountpoint path already exists\" lors du montage dans un dossier sous Windows — Solution"
authors:
  - steve
description: "Corrigez \"mountpoint path already exists\" sous Windows : le dossier de montage ne doit pas encore exister. Trouvez ce qui s'y trouve, retirez-le sans risque et remontez dans RcloneView."
keywords:
  - '"mountpoint path already exists" lors du montage dans un dossier sous Windows'
  - mountpoint path already exists
  - rclone mount dans un dossier Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - monter OneDrive dans un dossier
  - monter Dropbox dans un dossier Windows
  - rclone mount dossier sur le lecteur C
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" lors du montage dans un dossier sous Windows — Solution

:::tip[Réponse rapide]

- Sous Windows, le dossier dans lequel vous montez ne doit **pas** exister. Créez le dossier parent (`C:\Clouds`), ne créez pas le dernier dossier (`C:\Clouds\OneDrive`), puis remontez.
- Quatre étapes et deux commandes courtes. Si le dossier contient des fichiers, choisissez un nouveau nom au lieu de le supprimer. Ne supprimez jamais le dossier que synchronise votre application OneDrive ou Dropbox.
- Le montage manuel et Mount Manager sont gratuits. Le montage au démarrage relève d'Auto mount (PLUS).

:::

Vous voulez ouvrir OneDrive ou Dropbox à un chemin comme `C:\Clouds\OneDrive` au lieu d'occuper une lettre de lecteur de plus. Vous avez donc fait ce qui semblait logique : créer d'abord le dossier. Le montage refuse alors de démarrer, et le dossier dont il se plaint est vide.

<!-- truncate -->

## Ce que signifie "mountpoint path already exists"

La ligne complète ressemble à ceci, avec votre propre chemin à la fin :

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

Vous pouvez la rencontrer après `rclone mount` dans un terminal, ou dans le **Mount Manager** de RcloneView, où un montage en échec prend l'état **Error** et affiche la raison donnée par rclone.

Windows et Linux fonctionnent ici de façon opposée. Sous Linux et macOS, rclone monte sur un dossier vide qui existe déjà. Sous Windows, le chemin doit être « un sous-répertoire inexistant d'un répertoire parent ou d'un lecteur existant » ([documentation de rclone mount](https://rclone.org/commands/rclone_mount/), en date de janvier 2027). Le montage crée lui-même le dernier dossier. Si quelque chose porte déjà ce nom, même un dossier vide, rclone s'arrête.

C'est aussi pour cela que le fait que le dossier soit vide n'y change rien. Dans le [fil du forum rclone](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812) consacré à ce message, le dossier de l'utilisateur ne contenait aucune donnée et aucun autre rclone ne tournait. Le conseil donné était de supprimer le dossier et de relancer le montage.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Vous avez créé vous-même le dossier de montage | Il apparaît comme `<DIR>` et il est vide | Supprimez le dossier vide (étape 3) |
| Le dossier contient des fichiers | Il apparaît comme `<DIR>` et il a du contenu | N'y touchez pas et montez sous un nouveau nom (étape 4) |
| Le chemin est votre dossier de synchronisation OneDrive ou Dropbox | C'est le dossier qu'utilise votre application de synchronisation, par exemple `C:\Users\you\OneDrive` | Choisissez un autre chemin. Ne supprimez pas celui-ci |
| Un autre montage utilise le chemin | Il apparaît comme `<JUNCTION>` | Démontez l'autre (étape 2) |
| Un script ou un programme recrée le dossier | Il est revenu après sa suppression | Retirez la ligne `mkdir` du script, ou utilisez un autre chemin |

## Corriger étape par étape

Les exemples utilisent `C:\Clouds` comme dossier parent et `C:\Clouds\OneDrive` comme chemin de montage. Remplacez les deux par les vôtres.

### Étape 1 — Voir ce qui se trouve à cet emplacement

1. Ouvrez le menu Démarrer, tapez `cmd` et ouvrez **Command Prompt** (Invite de commandes).
2. Affichez le contenu du dossier parent, éléments masqués compris :

```bat
dir /a "C:\Clouds"
```

Vous devriez maintenant voir l'un de ces trois cas à côté de `OneDrive` :

- `<DIR>` : un dossier ordinaire bloque l'emplacement. Passez à l'étape 3.
- `<JUNCTION>` : un lien ; c'est ainsi qu'un dossier monté apparaît dans une [liste publiée sur le forum](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812). Passez à l'étape 2.
- Aucune ligne `OneDrive` : le chemin est libre. Passez à l'étape 4.

Si Windows ne trouve pas `C:\Clouds` lui-même, créez-le. Le dossier parent doit exister.

### Étape 2 — Libérer un montage qui utilise encore le dossier

1. Dans RcloneView, ouvrez l'onglet **Remote** et cliquez sur **Mount Manager**.
2. Cherchez le même chemin dans la colonne **Mount point**. Si la ligne indique **Mounted**, fermez les fichiers ouverts depuis cet emplacement et cliquez sur **Unmount**.
3. Si vous avez lancé un montage avec `rclone mount` dans un terminal, allez dans cette fenêtre et appuyez sur `Ctrl+C`.
4. Exécutez à nouveau la commande `dir` de l'étape 1.

Vous ne devriez plus voir de ligne `OneDrive`. S'il reste un simple `<DIR>`, continuez avec l'étape 3.

Ne mettez pas fin à tous les `rclone.exe` que vous trouvez dans le Gestionnaire des tâches. RcloneView exécute son propre rclone, et l'arrêter interrompt vos autres montages et transferts.

### Étape 3 — Supprimer le dossier vide

**Arrêtez-vous si c'est le dossier que synchronise votre application OneDrive ou Dropbox.** Y supprimer un fichier disponible en ligne uniquement le supprime aussi du cloud et de vos autres appareils ([Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows), [Dropbox](https://help.dropbox.com/sync/make-files-online-only)). Passez à l'étape 4 et utilisez un autre chemin.

Sinon, dans **Command Prompt** :

```bat
rmdir "C:\Clouds\OneDrive"
```

Tapez-la exactement ainsi, sans `/s`. Un simple `rmdir` refuse de supprimer un dossier qui contient des fichiers et répond `The directory is not empty` ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)). C'est donc un meilleur choix ici que la touche Suppr. Avec `/s`, le contenu serait supprimé aussi.

Vous ne devriez recevoir aucun message, et le dossier a disparu. Si vous voyez "not empty", gardez le dossier et utilisez un nouveau nom à l'étape suivante.

### Étape 4 — Monter vers un chemin qui n'existe pas encore

1. Dans **Mount Manager**, ouvrez le menu **⋯** de la ligne en échec et cliquez sur **Edit**. Pour un premier montage, cliquez plutôt sur **New mount**.
2. Choisissez **Standard**. Sélectionnez ensuite le **Remote**, et un **Remote path** si vous ne voulez qu'un seul de ses dossiers.
3. Sous **Mount location**, cochez **Mount to local path** et saisissez le chemin complet, par exemple `C:\Clouds\OneDrive`. Ne créez pas ce dernier dossier.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Fenêtre Mount de RcloneView sous Windows, section Basic, avec Remote, Remote path, Mount location réglé sur le lecteur M: et, à côté, la case Mount to local path non cochée" class="img-large img-center" />

*La capture montre un montage Media streaming sur la lettre de lecteur M:. Pour un montage dans un dossier, cochez **Mount to local path** à côté de la lettre de lecteur.*

4. Laissez **Network drive** désactivé. rclone prend en charge le mode lecteur réseau avec une lettre de lecteur, pas avec un chemin de dossier ([documentation rclone](https://rclone.org/commands/rclone_mount/)).
5. Cliquez sur **Save and mount**.

Vous devriez maintenant voir la ligne passer à **Mounted**. Les autres champs sont expliqués dans [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

**Vous n'avez pas besoin d'un chemin de dossier ?** Laissez **Mount to local path** décoché et **Mount location** sur `Auto`. Vous obtenez une lettre de lecteur libre, et cette erreur ne peut plus venir d'un dossier. Si ce sont les lettres elles-mêmes qui entrent en conflit, consultez [Résoudre les conflits de lettres de lecteur des montages](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview).

## Vérifier que c'est corrigé

1. Dans **Mount Manager**, **Status** indique **Mounted**, **Mount point** affiche le chemin de votre dossier, et la ligne du bas se termine par "0 need attention".

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager de RcloneView sous Windows avec deux lignes à l'état Mounted, les colonnes Source, Mount point, Method et Auto, et le récapitulatif 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

*Ces deux montages utilisent des lettres de lecteur. Avec un montage dans un dossier, la colonne **Mount point** affiche le chemin à la place.*

2. Ouvrez le menu **⋯** et cliquez sur **Open folder**. L'Explorateur de fichiers affiche vos fichiers OneDrive ou Dropbox.
3. Démontez puis remontez une fois de plus. Si le deuxième essai fonctionne aussi, rien ne recrée le dossier à votre insu.

<RvCta title="Montez OneDrive ou Dropbox dans un dossier" subtitle="RcloneView vous laisse saisir le chemin du dossier dans un formulaire, et Mount Manager affiche la raison donnée par rclone quand un montage échoue." bullets={["Chemin de dossier ou lettre de lecteur", "Raison de l'erreur et bouton Remount", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Si un autre message apparaît

| Message ou symptôme | Cause | Solution |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | Le même problème, signalé avec une [ancienne version de rclone](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) | Suivez les étapes 1 à 4 |
| `--allow-non-empty flag does nothing on Windows` | L'option a été copiée depuis un guide pour Linux. Elle n'est [pas prise en charge sous Windows](https://rclone.org/commands/rclone_mount/) | Retirez-la. Elle ne peut pas faire utiliser un dossier existant à rclone |
| Le montage échoue alors que le dernier dossier n'existe plus | Le dossier parent ou son lecteur est absent | Créez le dossier parent, ou reconnectez le lecteur |
| **Sign-in failed** | Le mot de passe d'un distant SFTP, FTP, WebDAV ou SMB a été refusé | Cliquez sur **Edit Remote**, corrigez-le, puis sur **Retry** |

## Éviter que cela se reproduise

- **Gardez un seul dossier parent pour les montages.** Créez `C:\Clouds` une fois et n'y créez jamais rien à la main.
- **Donnez à chaque montage son propre nom**, par exemple `C:\Clouds\OneDrive` et `C:\Clouds\Dropbox`. Deux montages ne peuvent pas partager un chemin.
- **Évitez les dossiers de synchronisation.** Si l'application OneDrive ou Dropbox est installée, ne montez rien dans le dossier qu'elle gère.
- **Laissez RcloneView lancer le montage.** Les fichiers batch qui exécutent `mkdir` avant `rclone mount` font revenir cette erreur à chaque ouverture de session. Modifiez le montage et activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours), puis activez **Launch at login** dans les paramètres **General**.

## Toujours bloqué ?

1. Allez dans Settings → **Embedded Rclone** et cochez **Enable rclone Logging**.
2. Réglez **Log level** sur **DEBUG** et cliquez sur **Restart Embedded Rclone**. Cela arrête les montages et transferts en cours.
3. Réessayez le montage, puis cliquez sur **Open log folder** et cherchez les lignes contenant "mountpoint".

Publiez ces lignes et le résultat de `dir /a` pour le dossier parent sur [forum.rcloneview.com](https://forum.rcloneview.com). Retirez d'abord les noms et les jetons.

## FAQ

**Supprimer le dossier vide effacera-t-il mes fichiers dans le cloud ?** Un dossier vide que vous avez créé pour le montage n'a aucun lien avec le cloud. Avant de supprimer quoi que ce soit, vérifiez que rien n'y est monté et que ce n'est pas le dossier de votre application de synchronisation.

**Puis-je monter plusieurs clouds sous un même dossier ?** Oui. Ajoutez un montage par cloud et donnez à chacun son propre nom de sous-dossier sous le même dossier parent.

## Ce qui est gratuit et ce qui nécessite PLUS

- Montage manuel, dans un dossier ou sur une lettre de lecteur : gratuit.
- Mount Manager avec les raisons d'erreur et **Remount** : gratuit.
- Journalisation de rclone : gratuit.
- Auto mount au démarrage : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Si les fichiers s'ouvrent lentement depuis le nouveau dossier, passez ensuite en revue [les réglages du mode de cache](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [documentation de rclone mount](https://rclone.org/commands/rclone_mount/) · [Microsoft : rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft : Fichiers à la demande OneDrive](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox : fichiers en ligne uniquement](https://help.dropbox.com/sync/make-files-online-only)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Résoudre les conflits de lettres de lecteur des montages sous Windows](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Résoudre Auto Mount qui ne fonctionne pas au démarrage](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Résoudre l'ouverture lente des fichiers sur les montages cloud](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
