---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Corriger l'icône de la barre d'état système absente sous Linux — Rétablir l'accès en arrière-plan dans RcloneView"
authors:
  - alex
description: "L'icône de RcloneView n'apparaît pas dans la barre d'état sous Linux ? Vérifiez la bibliothèque AppIndicator, la prise en charge de la barre d'état par votre bureau et le réglage Start minimized pour retrouver l'icône et vos montages."
keywords:
  - icône barre d'état rcloneview absente linux
  - icône barre d'état système ne s'affiche pas linux
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui barre d'état système linux
  - correction icône barre d'état appindicator
  - dépannage rcloneview linux
  - synchronisation cloud en arrière-plan linux
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Corriger l'icône de la barre d'état système absente sous Linux — Rétablir l'accès en arrière-plan dans RcloneView

> Lorsque l'icône de RcloneView n'apparaît pas dans la barre d'état sous Linux, la cause est presque toujours une bibliothèque d'indicateurs manquante, un bureau sans prise en charge de la barre d'état, ou une combinaison de réglages qui masque la fenêtre.

L'icône de RcloneView dans la barre d'état système joue un rôle important. Depuis celle-ci, vous pouvez consulter les lecteurs montés, activer ou désactiver des montages, lancer un nouveau montage et rouvrir la fenêtre principale pendant que les tâches continuent en arrière-plan. Sous Linux, les icônes de la barre d'état reposent sur la pile AppIndicator et sur D-Bus plutôt que sur une API universelle ; une nouvelle installation sur un bureau minimal n'affiche donc parfois aucune icône. Les correctifs ci-dessous prennent quelques minutes et ne touchent ni à vos distants ni à vos tâches.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Installer la bibliothèque AppIndicator dont RcloneView a besoin

RcloneView est une application de bureau Flutter. Sous Linux, elle nécessite GTK+ 3.0, un serveur d'affichage X11 ou Wayland en cours d'exécution et une bibliothèque d'indicateurs pour la barre d'état : **libayatana-appindicator3-1** ou **libappindicator3-1**. Sans l'une d'elles, la fenêtre principale peut toujours s'ouvrir, mais l'icône n'a nulle part où s'enregistrer.

Installez l'un de ces paquets avec le gestionnaire de paquets de votre distribution, puis quittez complètement RcloneView et relancez-le. Les paquets .deb et .rpm de [rcloneview.com](https://rcloneview.com/src/download.html) s'installent directement, sans passer par un dépôt de paquets ; une dépendance peut donc manquer sur un système allégé même si l'application elle-même s'est installée correctement. La base testée de RcloneView est Ubuntu 22.04 LTS. Sur d'autres distributions, vérifiez le nom du paquet d'indicateurs dans les dépôts de votre distribution.

<img src="/support/images/en/blog/new-remote.png" alt="Fenêtre principale de RcloneView sur un bureau Linux" class="img-large img-center" />

## Vérifier que votre bureau affiche réellement les icônes de la barre d'état

Certains environnements de bureau et gestionnaires de fenêtres n'affichent pas les icônes AppIndicator par défaut et nécessitent d'abord l'activation d'une extension de barre d'état, d'une applet de panneau ou d'un module de barre d'état. Si les icônes d'autres applications manquent aussi, le problème vient de la session de bureau, et non de RcloneView. Activez la prise en charge des indicateurs ou du status-notifier de votre environnement, déconnectez-vous puis reconnectez-vous, et relancez RcloneView.

Un test rapide : si la fenêtre principale s'ouvre et que vous pouvez utiliser les montages depuis **Mount Manager**, l'application elle-même fonctionne et seule la barre d'état manque.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Gérer les montages depuis Mount Manager lorsque l'icône de la barre d'état est indisponible" class="img-large img-center" />

## Attention au piège de « Start minimized »

Dans Settings > General, **Start minimized** lance RcloneView directement dans la barre d'état, et **Launch at login** le démarre automatiquement à la connexion. Si l'icône ne peut pas apparaître, ces deux réglages combinés donnent l'impression que l'application ne s'est jamais lancée, car elle tourne sans fenêtre ni icône. Lancez RcloneView depuis le menu des applications. Si aucune fenêtre n'apparaît, désactivez **Start minimized** jusqu'à ce que la barre d'état fonctionne. De même, tant que la barre d'état est absente, activez **Quit on close** pour que le bouton de fermeture quitte réellement l'application au lieu de la cacher là où vous ne pouvez pas l'atteindre.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Consulter Job History pour confirmer que les tâches en arrière-plan ont été exécutées dans RcloneView" class="img-large img-center" />

## Vérifier que les tâches en arrière-plan continuent de s'exécuter

Les tâches continuent de s'exécuter, que l'icône s'affiche ou non. Ouvrez **Job History** pour confirmer que les exécutions récentes se sont terminées avec le statut Completed. Si vous avez besoin de journaux pour une demande d'assistance, activez la journalisation de rclone dans Settings > Embedded Rclone et réglez le niveau de journalisation sur DEBUG.

## Pour commencer

1. **Téléchargez RcloneView** depuis [rcloneview.com](https://rcloneview.com/src/download.html).
2. Installez libayatana-appindicator3-1 ou libappindicator3-1 et vérifiez qu'une session de bureau GTK+ 3 est en cours d'exécution.
3. Activez la prise en charge de la barre d'état ou des indicateurs de votre bureau, puis relancez RcloneView.
4. Ne réactivez **Start minimized** qu'après l'apparition de l'icône dans la barre d'état.

RcloneView monte et synchronise plus de 90 fournisseurs depuis une seule fenêtre sous Windows, macOS et Linux, et la barre d'état garde tout cela à portée d'un clic.

---

**Guides associés :**

- [Barre d'état système et synchronisation en arrière-plan — Garder les tâches cloud actives dans RcloneView](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [RcloneView sur Debian Linux — Synchronisation et sauvegarde du stockage cloud](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [Installer et utiliser RcloneView sur Linux Mint pour la synchronisation cloud](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
