---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Edit et Delete grisés dans Mount Manager — Modifier les paramètres de montage dans RcloneView"
authors:
  - steve
description: "Edit ou Delete grisé dans le Mount Manager de RcloneView ? Découvrez pourquoi les lecteurs montés sont verrouillés, comment les démonter en toute sécurité et modifier le cache et le lecteur."
keywords:
  - RcloneView Mount Manager
  - modifier montage grisé
  - impossible de supprimer un montage RcloneView
  - modifier les paramètres de montage
  - démonter un lecteur cloud
  - paramètres de montage rclone GUI
  - changer le mode de cache VFS
  - dépannage lecteur cloud
  - bouton Open de montage désactivé
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Edit et Delete grisés dans Mount Manager — Modifier les paramètres de montage dans RcloneView

> Si le bouton Edit ou Delete ne répond pas dans Mount Manager, le montage est toujours actif : démontez-le d'abord, modifiez les paramètres, puis montez-le à nouveau.

Vous ouvrez Mount Manager pour changer le mode de cache d'un lecteur cloud ou lui attribuer une autre lettre de lecteur, et les boutons **Edit** et **Delete** sont désactivés. Rien n'est cassé : RcloneView verrouille la configuration d'un montage tant que ce montage est actif. Ce guide explique la règle, la manière sûre d'appliquer les modifications et le cas voisin où **Open** est grisé. Contrairement aux outils qui se limitent au montage, RcloneView permet aussi la synchronisation et la comparaison de dossiers — avec la licence FREE.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Pourquoi les boutons sont désactivés

Mount Manager affiche des actions différentes selon l'état de chaque montage. Une entrée **Mounted** propose **Unmount** et **Open** (ouvrir dans l'explorateur de fichiers). Une entrée **Unmounted** propose **Mount**, **Edit** et **Delete**. Edit et Delete sont donc désactivés tant qu'un lecteur est monté, et Open est désactivé tant qu'il est démonté.

Ce verrouillage empêche qu'un lecteur en cours d'utilisation voie sa cible, son mode de cache ou son chemin distant modifiés alors que des fichiers sont ouverts. Imaginez un monteur vidéo dont le projet est ouvert depuis le lecteur monté `S:` : modifier les paramètres de cache en pleine session pourrait laisser des fichiers à moitié écrits dans un état incohérent.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## Démonter en toute sécurité, puis modifier

1. Fermez les fichiers et applications qui utilisent le lecteur monté, et laissez les envois en attente se terminer. Avec le mode de cache par défaut **writes**, des fichiers enregistrés récemment peuvent encore être en cours d'envoi en arrière-plan : laissez-leur le temps de se terminer avant de démonter.
2. Dans Mount Manager, sélectionnez le lecteur et cliquez sur **Unmount**. Vous pouvez aussi le basculer depuis le menu Mount de l'icône de la barre d'état système.
3. L'entrée apparaît désormais comme Unmounted, et **Edit** et **Delete** deviennent disponibles.
4. Cliquez sur **Edit**, modifiez ce dont vous avez besoin, puis cliquez sur **Save and mount** pour remonter le lecteur avec les nouveaux paramètres.

Si Unmount échoue parce qu'un fichier est encore ouvert, fermez l'application qui le retient (un terminal positionné dans le dossier monté compte aussi) et réessayez.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## Paramètres à revoir au passage

La boîte de dialogue de modification est le bon moment pour vérifier les options à l'origine de la plupart des problèmes de montage :

- **Cache mode** — off, minimal, writes (par défaut) ou full. Les applications qui ont besoin d'un accès aléatoire à de gros fichiers fonctionnent souvent mieux avec full.
- **Maximum cache size** — vide par défaut (valeur par défaut de rclone, illimité). Définissez une taille comme `10G` si le cache remplit votre disque local.
- **Folder listing cache time** — détermine combien de temps les listes de dossiers sont considérées comme valides ; réduisez-le si les nouveaux fichiers cloud apparaissent en retard.
- **Read only** — utile pour les lecteurs d'archives qui ne doivent jamais être modifiés.
- **Mount location** — une lettre de lecteur sous Windows, ou un chemin personnalisé sous macOS et Linux.
- **Auto mount** — remonte le lecteur au démarrage (licence PLUS).

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## Quand Delete est le bon choix

Supprimer une entrée de montage ne supprime que la configuration du montage — ni le distant, ni vos fichiers cloud. Si vous n'avez plus besoin d'un lecteur, démontez-le et supprimez l'entrée pour garder Mount Manager bien rangé. Vous pouvez le recréer à tout moment depuis le Remote Explorer.

## Pour commencer

1. **Téléchargez RcloneView** depuis [rcloneview.com](https://rcloneview.com/src/download.html).
2. Ouvrez **Mount Manager** depuis l'onglet Remote et vérifiez l'état du lecteur à modifier.
3. Fermez les fichiers ouverts, puis faites **Unmount** sur le lecteur pour déverrouiller Edit et Delete.
4. Modifiez les paramètres et cliquez sur **Save and mount** pour les appliquer.

Une fois la règle monté/démonté comprise, modifier les paramètres d'un lecteur cloud devient une tâche de routine plutôt qu'une affaire de tâtonnements.

---

**Guides associés :**

- [Résoudre les conflits de lettre de lecteur au montage — Dépannage du stockage cloud sous Windows avec RcloneView](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Montage en lecture seule — Protégez vos fichiers cloud des modifications accidentelles avec RcloneView](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [Montage automatique au démarrage — Des lecteurs cloud toujours prêts avec RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
