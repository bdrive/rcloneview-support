---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "Google Drive sous Linux en 2026 : monter et synchroniser sans client officiel"
authors:
  - jay
description: "Google Drive sous Linux sans client officiel : connectez-le dans RcloneView, montez-le dans votre gestionnaire de fichiers et synchronisez un dossier hors ligne, étape par étape."
keywords:
  - "Google Drive sous Linux en 2026 : monter et synchroniser sans client officiel"
  - "Google Drive sous Linux"
  - "client Google Drive Linux"
  - "monter Google Drive sous Linux"
  - "synchroniser Google Drive sous Linux"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "dossier hors ligne Google Drive Linux"
  - "client ID personnel Google Drive rclone"
  - "montage automatique Google Drive Linux"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive sous Linux en 2026 : monter et synchroniser sans client officiel

:::tip[Réponse rapide]

- Google ne propose pas d'application Drive pour le bureau Linux. Connectez Drive dans RcloneView, montez-le comme dossier pour les fichiers de tous les jours et lancez une tâche de synchronisation pour les dossiers nécessaires hors ligne.
- Cinq étapes. Il vous faut un compte Google, une session de bureau sous X11 ou Wayland, GTK+ 3 et FUSE. Le terminal ne sert qu'à installer des paquets.
- Le montage, la synchronisation à sens unique et Dry Run sont gratuits. Le montage au démarrage est Auto mount (PLUS), et les synchronisations programmées sont Job Scheduling (PLUS).

:::

Vous êtes passé à Linux sur votre ordinateur, mais vos documents sont toujours dans Google Drive. Le navigateur suffit pour un fichier, mais vous voulez Drive dans le gestionnaire de fichiers et dans chaque fenêtre d'enregistrement, plus un dossier de projet qui s'ouvre dans un train sans réseau.

<!-- truncate -->

## Avant de commencer

- **Aucune application officielle à attendre.** La configuration requise de Google mentionne Drive pour ordinateur sous Windows et macOS, et dit à propos de Linux : "The desktop version isn't available" (la version pour ordinateur n'est pas disponible) ([Aide Google Drive](https://support.google.com/drive/answer/2375082), en décembre 2026).
- **Un bureau Linux 64 bits**, x86_64 ou aarch64, sous X11 ou Wayland, avec GTK+ 3. RcloneView est une application graphique et ne fonctionne pas sur un serveur sans affichage.
- **FUSE pour le montage.** Le paquet `fuse3` est recommandé.
- **RcloneView 1.7 ou version ultérieure.** Il inclut son propre rclone, il n'y a donc rien d'autre à télécharger.
- **Un dossier vide où monter Drive**, par exemple `~/GoogleDrive`.

Le montage et la synchronisation répondent à des besoins différents ; décidez donc dossier par dossier :

| Vous voulez… | Utilisez | Où sont les fichiers |
|---|---|---|
| Ouvrir, modifier et enregistrer des fichiers dans tout Drive | Montage | Dans Google Drive, récupérés à l'ouverture |
| Travailler dans un dossier sans connexion | Tâche de synchronisation, Drive → ordinateur | Une copie complète sur votre disque |
| Garder dans Drive une copie d'un dossier local | Tâche de synchronisation ou de copie, ordinateur → Drive | Sur votre disque et dans Drive |

## Étape 1 — Installer RcloneView

1. Récupérez le paquet adapté à votre système sur la [page de téléchargement](https://rcloneview.com/src/download.html) : `.deb` pour Debian et Ubuntu, `.rpm` pour Fedora et RHEL, ou `.AppImage` pour les autres distributions.
2. Ouvrez un terminal dans votre dossier de téléchargement et exécutez la ligne correspondante :

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. Si `fuse3` manque, installez-le depuis les paquets de votre distribution.

Vous devriez maintenant voir la fenêtre de RcloneView. Il n'existe pas de paquet AUR, Snap, Flathub ni de dépôt apt. La version Linux ne se met pas non plus à jour toute seule : revenez sur la page de téléchargement pour les nouvelles versions.

## Étape 2 — Connecter Google Drive avec votre propre client ID

1. Dans l'onglet **Remote**, cliquez sur **New Remote**, cherchez `google` et sélectionnez **Google Drive**.
2. Saisissez un **Remote name**, par exemple `GDrive`.
3. Lisez l'avis en haut. Sans `client_id`, le distant utilise le client ID partagé de rclone, qui peut être lent ou échouer avec des erreurs 403.
4. Cliquez sur **Show advanced options** et collez vos propres valeurs dans **client_id** et **client_secret**. Vous n'en avez pas encore ? **How to create your own client ID** ouvre les instructions de rclone, et [notre guide](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) montre chaque écran de Google Cloud.
5. Cliquez sur **Add Remote**, connectez-vous à Google dans le navigateur qui s'ouvre et autorisez l'accès.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Fenêtre d'ajout de Google Drive dans RcloneView avec l'avis sur le client ID partagé de rclone, le lien How to create your own client ID, le champ Remote name et Show advanced options" class="img-large img-center" />

Vous devriez maintenant voir vos dossiers Drive dans un volet Explorer. (Les captures viennent de Windows ; la fenêtre a les mêmes champs sous Linux.)

Vous pouvez laisser les deux champs vides et vous connecter quand même, mais n'en faites pas la base de votre usage quotidien. En décembre 2026, la [documentation de rclone](https://rclone.org/drive/#making-your-own-client-id) indique que le client ID partagé est en cours de retrait et demande aux utilisateurs de créer le leur. Un [message de l'auteur de rclone de novembre 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) dit plutôt que Google en limitera fortement le débit à partir du 1er avril 2027.

## Étape 3 — Monter Google Drive comme dossier

1. Dans l'onglet **Remote**, cliquez sur **Mount Manager**, puis sur **New mount**.
2. Sélectionnez `GDrive`. Laissez le chemin vide pour tout Mon Drive, ou cliquez sur **Browse** et choisissez un dossier.
3. Choisissez la carte **Standard**, prévue pour ouvrir et enregistrer des fichiers.
4. Réglez **Mount location** sur votre dossier vide, par exemple `/home/you/GoogleDrive`.
5. Laissez **Cache mode** sur `writes`, la valeur par défaut, et cliquez sur **Save and mount**.

Vous devriez maintenant voir la ligne passer à **Mounted** dans Mount Manager. Cliquez sur **⋯** › **Open folder** pour l'ouvrir dans votre gestionnaire de fichiers. Le [guide du montage](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) présente les autres options.

## Étape 4 — Synchroniser un dossier pour travailler hors ligne

Un montage a besoin d'une connexion. Pour le projet que vous emportez dans le train, gardez une vraie copie sur le disque.

1. Créez pour cela un nouveau dossier vide, par exemple `~/Offline/Thesis`. Une synchronisation aligne la destination sur la source et y supprime les fichiers en trop : n'indiquez donc jamais un dossier qui contient d'autres fichiers.
2. Dans l'onglet **Home**, cliquez sur **Sync**.
3. Dans **Configure Storage**, utilisez les icônes de dossier pour régler **Source** sur le dossier Drive et **Destination** sur le nouveau dossier local.
4. Laissez **Sync direction** sur **Modifying destination only**.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Fenêtre Sync de RcloneView à l'étape Configure Storage avec Google Drive comme source, un deuxième distant comme destination, Modifying destination only sélectionné et un avertissement indiquant qu'une synchronisation peut supprimer des données dans la destination" class="img-large img-center" />

5. Cliquez sur **Next**, puis sur **Dry run**. Vérifiez combien de fichiers seront transférés et supprimés. Lors d'une première exécution vers un dossier vide, rien ne devrait être supprimé.
6. Cliquez sur **Run** dans l'aperçu.
7. Pour réutiliser ces réglages, cliquez sur **Save to Jobs** et donnez un nom comme `thesis-offline`.

Vous devriez maintenant voir les fichiers arriver dans l'onglet **Transfer**. Sur la capture, la destination est un autre cloud ; pour une copie hors ligne, la vôtre est le dossier local.

Les modifications faites dans la copie hors ligne ne remontent pas. La synchronisation suivante les écrase avec la version de Drive : enregistrez donc vos changements via le montage, ou lancez une tâche de copie séparée de votre ordinateur vers Drive. **Bidirection** fusionne les deux côtés, mais c'est une fonction Beta : ne lui confiez pas votre unique copie. [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) compare les types de tâches.

## Étape 5 — Retrouver le montage après un redémarrage

Un montage lancé à la main disparaît après un redémarrage. **Auto mount** (PLUS — inclus dans l'essai gratuit de 14 jours) le relance :

1. Dans **Mount Manager**, ouvrez **⋯** › **Edit** sur la ligne `GDrive` et activez **Auto mount**.
2. Dans **Settings** › **General**, activez **Launch at login**. Ajoutez **Start minimized** si vous voulez seulement l'icône de la zone de notification.

Vous devriez maintenant voir `GDrive` marqué dans la colonne **Auto**. Après votre prochaine ouverture de session, le dossier se remplit une fois RcloneView démarré. Avec la licence gratuite, lancez le montage vous-même depuis le menu **Mount** de l'icône de la zone de notification.

## Vérifier que tout fonctionne

1. Enregistrez un petit fichier texte dans `~/GoogleDrive` depuis n'importe quelle application. Attendez quelques secondes, puis ouvrez drive.google.com : le fichier est là.
2. Ouvrez **Job Manager** et cliquez sur l'icône **History** à côté de votre tâche enregistrée. Après une exécution depuis Job Manager, **Status** affiche **Completed**, avec le nombre de fichiers et la taille totale.
3. Coupez le Wi-Fi et ouvrez un fichier de `~/Offline/Thesis`. Il s'ouvre depuis votre disque.

<RvCta title="Google Drive dans votre gestionnaire de fichiers Linux" subtitle="RcloneView monte Google Drive comme dossier et synchronise les dossiers dont vous avez besoin hors ligne, depuis une seule fenêtre sur votre bureau Linux." bullets={["Paquets natifs .deb, .rpm et AppImage", "Montage manuel et synchronisation à sens unique gratuits", "Auto mount au démarrage (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

- **Actualiser la copie hors ligne à heure fixe.** Modifiez la tâche enregistrée et, à l'étape **Scheduling**, choisissez **Simple** et **Every day**. C'est Job Scheduling (PLUS), qui s'exécute tant que RcloneView est ouvert. Voir [Planification et exécution automatique des tâches](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Garder ce qu'une synchronisation remplacerait.** Activez **Keep old versions** (PLUS) dans **Advanced Settings**. Les fichiers écrasés et supprimés sont déplacés dans un dossier de sauvegarde daté.

## En cas de problème

| Symptôme | Cause | Solution |
|---|---|---|
| Les dossiers se chargent lentement ou renvoient 403 | Le distant utilise encore le client ID partagé de rclone | Ajoutez le vôtre (étape 2). Voir [Google Drive lent ou en erreur 403 avec rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Fonctionne une semaine, puis `invalid_grant` | Votre application Google Cloud est en **Testing**, où une connexion dure 7 jours ([Google](https://support.google.com/cloud/answer/15549945), en décembre 2026) | Reconnectez-vous ou publiez l'application |
| `"fusermount3": executable file not found in $PATH` | `fuse3` est absent | Installez-le et cliquez sur **Remount**. Voir la [solution pour fusermount3](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview) |
| Un document ou une feuille Google fait 0 octet dans le montage | rclone ne peut pas connaître sa taille avant de le télécharger ([documentation de rclone](https://rclone.org/drive/#limitations-of-google-docs)) | Ouvrez-le dans le navigateur |
| Pas d'icône dans la zone de notification | La bibliothèque AppIndicator est absente | Installez `libayatana-appindicator3-1`. Voir [Retrouver l'icône manquante](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview) |

## FAQ

**Les documents Google sont-ils inclus dans le dossier hors ligne ?** Pas par défaut. Les filtres prédéfinis de RcloneView excluent les fichiers Google Docs des tâches de synchronisation. Si vous désactivez ce filtre dans **Filtering Settings**, rclone les exporte en fichiers Office comme `.docx` et `.xlsx`, selon [sa documentation](https://rclone.org/drive/#import-export-of-google-documents).

**J'utilise déjà rclone. Dois-je tout recommencer ?** Non. RcloneView fonctionne avec un `rclone.conf` standard. **Settings** › **Embedded Rclone** › **Local Rclone config location** définit le fichier à lire.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distant Google Drive et avis sur le client ID : gratuit.
- Montage manuel et Mount Manager : gratuit.
- Synchronisation à sens unique, tâches de copie, Dry Run et Job History : gratuit.
- Auto mount, Job Scheduling et **Keep old versions** : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Si les fichiers que vous ouvrez souvent semblent lents, réglez ensuite le cache du montage. [Les réglages de cache qui comptent](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) a été écrit sous Windows, mais les champs sont les mêmes.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Aide Google Drive : configuration requise](https://support.google.com/drive/answer/2375082) · [rclone : Google Drive](https://rclone.org/drive/) · [Forum rclone : action requise pour les utilisateurs de Google Drive](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google : gérer l'audience de l'application](https://support.google.com/cloud/answer/15549945)

---

**Guides associés :**

- [Monter un stockage cloud comme lecteur local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Utiliser votre propre client ID Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Rendre un Google Drive monté proche de Drive pour ordinateur](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy, Sync et Move : les différences expliquées](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Montage automatique au démarrage](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
