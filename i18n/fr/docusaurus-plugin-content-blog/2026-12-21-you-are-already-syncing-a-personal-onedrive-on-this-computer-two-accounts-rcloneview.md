---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — ouvrir quand même un second OneDrive personnel"
authors:
  - jay
description: "Corriger \"You are already syncing a personal OneDrive on this computer\" : ajoutez le second OneDrive personnel à RcloneView comme distant à part et montez-le comme lecteur."
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - ouvrir quand même un second OneDrive personnel'
  - deux comptes OneDrive personnels sur un PC
  - second compte OneDrive personnel Windows
  - OneDrive un seul compte personnel
  - monter le second OneDrive sur une lettre de lecteur
  - ouvrir deux comptes OneDrive en même temps
  - rclone OneDrive monter Windows
  - RcloneView OneDrive monter
  - plusieurs comptes Microsoft OneDrive bureau
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — ouvrir quand même un second OneDrive personnel

:::tip[Réponse rapide]

- L'application OneDrive n'accepte qu'un compte Microsoft personnel par utilisateur. Laissez-la telle quelle, ajoutez le second compte personnel à RcloneView comme distant OneDrive à part et montez-le sur une autre lettre de lecteur.
- Deux parties, une dizaine de clics : une connexion dans le navigateur pour le second compte, puis un montage. Il vous faut le mot de passe du second compte et une lettre de lecteur libre. Pas de terminal.
- Ajouter le distant et le monter à la main sont Free. Le remonter tout seul à chaque démarrage de l'application, c'est Auto mount (PLUS).

:::

Vous avez deux comptes Microsoft personnels : peut-être une ancienne adresse Hotmail avec des années de photos de famille et le compte Outlook.com que vous utilisez aujourd'hui. L'application OneDrive utilise déjà l'un d'eux. Quand vous essayez d'ajouter le second, OneDrive vous arrête avec "You are already syncing a personal OneDrive on this computer", et changer de compte signifie dissocier le premier.

<!-- truncate -->

## Ce que signifie "You are already syncing a personal OneDrive on this computer"

Le message apparaît dans l'application de bureau OneDrive quand vous ouvrez **Settings** > **Account** > **Add an account** et vous connectez avec un second compte Microsoft personnel. Rien n'est cassé. En décembre 2026, la page Microsoft [ajouter un compte](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) indique que vous pouvez avoir plusieurs comptes professionnels ou scolaires, « mais un seul compte OneDrive personnel », sous Windows comme sur Mac.

RcloneView ne modifie ni l'application OneDrive ni cette limite. Il communique avec OneDrive via le backend OneDrive propre à rclone, donc chaque compte ajouté devient un distant séparé avec sa propre connexion. Deux comptes personnels, ce sont deux distants côte à côte, et chacun peut être monté comme son propre lecteur.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| L'application OneDrive contient déjà un compte personnel | OneDrive **Settings** > **Account** affiche un compte personnel | Gardez-le. Ajoutez le second compte à RcloneView et montez-le (étapes ci-dessous) |
| Vous avez besoin des deux comptes en même temps dans l'Explorateur de fichiers | Vous changez d'utilisateur Windows ou d'onglet de navigateur toute la journée | Montez le second compte sur sa propre lettre de lecteur, par exemple `O:` |
| Vous avez besoin des fichiers du second compte hors ligne | Vous travaillez sur un portable loin d'internet | Un montage récupère les fichiers à la demande. Copiez plutôt les dossiers nécessaires vers un dossier local avec une tâche Sync (voir FAQ) |
| Vous n'ouvrez le second compte que de temps en temps | Quelques téléchargements par mois | onedrive.com dans une fenêtre de navigation privée suffit ; aucune configuration nécessaire |

## Corriger étape par étape

Ces étapes suivent nos guides [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) et [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive). Il vous faut RcloneView 1.7 ou ultérieur sous Windows, macOS ou Linux ; les captures viennent de Windows.

### Étape 1 — Déconnecter le navigateur du premier compte

1. Ouvrez votre navigateur par défaut et allez sur onedrive.com.
2. S'il affiche le compte que l'application OneDrive utilise déjà, déconnectez-vous.

Vous devriez maintenant voir la page de connexion Microsoft sans compte prérempli. C'est important, car RcloneView ouvre la connexion dans votre navigateur par défaut, et un navigateur encore connecté peut simplement continuer avec le premier compte.

### Étape 2 — Ajouter le second compte personnel comme nouveau distant

1. Dans RcloneView, ouvrez l'onglet **Remote** et cliquez sur **New Remote**.
2. Choisissez **Microsoft OneDrive** dans la liste des fournisseurs. L'onglet **personal** réduit la liste.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Liste des fournisseurs New Remote de RcloneView sous Windows avec les onglets de catégorie all, personal, s3_compatible, servers, virtual et business" class="img-large img-center" />

3. Dans **Remote name**, saisissez un nom qui distingue les comptes, par exemple `OneDrive-Family`. Laissez **Show advanced options** fermé.
4. Cliquez sur **Add Remote**. Votre navigateur ouvre la page de connexion Microsoft.
5. Connectez-vous avec le **second** compte personnel et acceptez les autorisations.

Vous devriez maintenant voir `OneDrive-Family` ouvert dans un volet de l'explorateur de RcloneView, avec les dossiers du second compte. Le premier compte dans l'application OneDrive n'est pas touché.

### Étape 3 — Monter le second compte sur une lettre de lecteur libre

1. Dans le volet `OneDrive-Family`, ouvrez le dossier que vous voulez comme niveau supérieur du lecteur, ou restez à la racine pour tout le compte.
2. Cliquez sur l'icône **Mount folder** dans la barre d'outils du volet. La fenêtre de montage s'ouvre avec le chemin du distant renseigné.
3. Choisissez la carte **Standard** ("For opening and saving files, such as documents and photos").
4. Ouvrez **Mount location** et choisissez une lettre inutilisée, par exemple `O:`. Les lettres déjà prises par des disques locaux et d'autres montages sont signalées dans la liste.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Liste déroulante Mount location sous Windows avec les lettres de lecteur, C: et D: comme lecteurs locaux et M: déjà utilisée par un montage Google Drive" class="img-large img-center" />

5. Dans **Volume name**, saisissez `OneDrive Family` pour que l'Explorateur de fichiers affiche un libellé lisible.
6. Cliquez sur **Save and mount**.

Vous devriez maintenant voir `O:` dans l'Explorateur de fichiers à côté de votre dossier OneDrive habituel. Sous macOS et Linux, **Mount location** est un chemin de dossier au lieu d'une lettre ; utilisez **Browse** pour choisir un dossier vide.

Laissez **Cache mode** sur sa valeur par défaut, `writes`. Les fichiers que vous ouvrez sont récupérés depuis le cloud à la demande, et ceux que vous enregistrez sont d'abord écrits dans un cache local puis envoyés.

## Vérifier que c'est corrigé

1. Ouvrez l'onglet **Remote** et cliquez sur **Mount Manager**.
2. Trouvez la ligne de `OneDrive-Family`. Son **Status** doit indiquer **Mounted** et **Mount point** doit afficher `O:`.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager sous Windows avec deux lignes à l'état Mounted : Google Drive:/Music sur M: avec l'étiquette Media streaming, et Home NAS:/Family Photos sur P:" class="img-large img-center" />

La capture montre deux autres distants ; votre liste affiche `OneDrive-Family` sur `O:`.

3. Ouvrez `O:` dans l'Explorateur de fichiers et ouvrez une photo ou un document. Il doit s'ouvrir après un court téléchargement.
4. Enregistrez un petit fichier de test dans `O:`, puis vérifiez onedrive.com en étant connecté au second compte. Le fichier doit y apparaître.

Les deux comptes personnels sont maintenant ouverts sur le même ordinateur : le premier dans l'application OneDrive, le second en tant que `O:`.

<RvCta title="Deux OneDrive personnels sur un PC" subtitle="Ajoutez chaque compte Microsoft comme distant à part dans RcloneView et montez le second sur une lettre de lecteur, sans toucher à l'application OneDrive." bullets={["Connexion OneDrive dans votre navigateur", "Montage manuel sur n'importe quelle lettre libre", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter le problème la prochaine fois

Un montage manuel disparaît après un redémarrage jusqu'à ce que vous le remontiez depuis **Mount Manager** ou l'icône de la barre d'état. Pour que `O:` revienne tout seul, activez **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours) pour ce montage :

1. Dans **Mount Manager**, ouvrez le menu ⋯ de la ligne `OneDrive-Family` et choisissez **Edit**.
2. Activez **Auto mount** et cliquez sur **Save**.

La ligne doit maintenant être cochée dans la colonne **Auto**. Si RcloneView démarre et que le montage manque, Mount Manager le marque **Disconnected** ("Auto mount is on, but this is not mounted") pour que vous le repériez. Activez **Launch at login** dans les paramètres généraux pour que l'application, et le montage avec elle, démarre quand vous ouvrez votre session Windows.

## FAQ

**Est-ce que cela synchronise les fichiers du second compte sur mon PC comme l'application OneDrive ?** Non. Un montage n'est pas une synchronisation hors ligne : les fichiers restent dans le cloud et se téléchargent quand vous les ouvrez. Pour une copie hors ligne de quelques dossiers, créez une tâche Sync unidirectionnelle (Free) de `OneDrive-Family` vers un dossier local. Exécuter cette tâche selon un horaire, c'est Job Scheduling (PLUS).

**Puis-je ajouter un troisième ou un quatrième compte personnel ?** Oui. Chaque compte est un distant de plus avec son propre nom et sa propre lettre de lecteur.

**Puis-je copier des fichiers entre les deux comptes ?** Oui. Ouvrez les deux distants dans deux volets et faites glisser les fichiers, ou créez une tâche Copy.

## Toujours bloqué ?

Si la connexion ou le montage échoue, collectez un journal :

1. Ouvrez **Settings** > **Embedded Rclone** et cochez **Enable rclone Logging**.
2. Réglez **Log level** sur **DEBUG**, puis cliquez sur **Restart Embedded Rclone**.
3. Refaites l'étape qui a échoué.
4. Cliquez sur **Open log folder** et envoyez le fichier journal le plus récent à rcloneview@bdrive.com, ou publiez les lignes d'erreur sur le [forum RcloneView](https://forum.rcloneview.com).

## Ce qui est gratuit et ce qui demande PLUS

- New Remote avec connexion OneDrive dans le navigateur : Free.
- Montage manuel, Mount Manager et le menu de montage de la barre d'état : Free.
- Tâches Sync unidirectionnelles et Copy, lancées à la main : Free.
- Auto mount au démarrage : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Avec les deux comptes ouverts, vous pouvez déplacer des fichiers de l'un à l'autre, dossier par dossier. [Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) montre comment renommer ou modifier les distants plus tard.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Support Microsoft : ajouter un compte dans Microsoft OneDrive](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [Backend OneDrive de rclone](https://rclone.org/onedrive/)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Connexion automatique (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Déplacer les fichiers d'un compte OneDrive professionnel vers votre OneDrive personnel](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [Corriger Auto mount qui ne fonctionne pas au démarrage](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Un Google Drive monté comme Drive for Desktop : réglages du cache](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
