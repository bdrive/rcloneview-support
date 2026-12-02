---
slug: email-smtp-job-notifications-rcloneview
title: "Notifications par e-mail SMTP — Restez informé du statut de vos synchronisations dans RcloneView"
authors:
  - tayson
description: "Configurez des notifications par e-mail gratuites dans RcloneView avec votre propre serveur SMTP pour recevoir des alertes de fin de tâche de synchronisation, prévenir plusieurs destinataires et surveiller par e-mail les tâches de sauvegarde sans surveillance."
keywords:
  - notifications e-mail RcloneView
  - notification de synchronisation SMTP
  - alerte e-mail de synchronisation cloud
  - notification de tâche SMTP
  - e-mail de surveillance de sauvegarde
  - notifications e-mail gratuites RcloneView
  - alerte de fin de synchronisation
  - notification e-mail rclone
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Notifications par e-mail SMTP — Restez informé du statut de vos synchronisations dans RcloneView

> RcloneView peut vous envoyer par e-mail le résultat de chaque tâche de synchronisation via votre propre serveur SMTP — gratuitement, quelle que soit la licence —, afin que votre équipe sache toujours quand une sauvegarde se termine — ou échoue — sans avoir à vérifier manuellement.

Exécuter des tâches de synchronisation et de sauvegarde cloud selon un planning ne représente que la moitié de l'équation d'automatisation. L'autre moitié consiste à connaître le résultat sans avoir à ouvrir l'application et à vérifier manuellement l'historique des tâches. RcloneView envoie gratuitement des notifications par e-mail via votre propre serveur SMTP, en délivrant les messages de statut de synchronisation directement dans votre boîte de réception dès qu'une tâche se termine ; les utilisateurs PLUS peuvent aussi utiliser le service RcloneView Email Relay, qui ne nécessite aucune configuration SMTP. Cela rend la surveillance des sauvegardes sans surveillance pratique, aussi bien pour les particuliers que pour les équipes.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Configuration du SMTP dans RcloneView

Pour configurer les notifications par e-mail, ouvrez **Settings**, sélectionnez l'onglet **Interfaces & Notifications** et faites défiler jusqu'à **Email notifications**. Activez **Send email when job completes**, puis choisissez un **Email Service Type** : **Own SMTP Server** (par défaut, gratuit pour tous les utilisateurs) ou **RcloneView Email Relay Service** (PLUS uniquement, aucun paramètre SMTP requis). Pour votre propre serveur, remplissez les **SMTP Settings** :

- **SMTP host** : Le serveur de messagerie sortant de votre fournisseur d'e-mail (par exemple, `smtp.gmail.com` pour Gmail ou le serveur Exchange/SMTP de votre organisation).
- **Port** : Généralement le port **587** pour STARTTLS (recommandé) ou le port 465 pour SSL. Évitez le port 25 dans la plupart des environnements grand public et cloud, car il est fréquemment bloqué.
- **Username** et **Password / App key** : Votre identifiant de messagerie et son mot de passe, ou un mot de passe spécifique à l'application. Pour Gmail, utilisez un mot de passe d'application si la validation en deux étapes (2FA) est activée sur votre compte.
- **From email address** : L'adresse d'expéditeur qui apparaîtra sur les e-mails de notification.

Après avoir saisi les détails, cliquez sur **Send test email** pour envoyer un e-mail de test et confirmer que la connexion SMTP fonctionne avant de vous y fier pour des notifications en production.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## Ajout de destinataires et d'un seuil de taille

Sous les paramètres SMTP, ajoutez les personnes à prévenir dans **Notification recipients**. Vous pouvez ajouter plusieurs adresses : saisissez-en une, puis appuyez sur Entrée ou cliquez sur Add. La liste des destinataires est globale, et non propre à chaque tâche : dès qu'une tâche se termine, chaque adresse de la liste reçoit l'e-mail de résultat, avec un objet tel que « [RcloneView] SUCCESS — … » (ou FAILED, PARTIAL, CANCELLED).

Vous pouvez aussi définir **Only send email for jobs larger than** avec une taille en Mo ou Go ; les tâches plus petites que cette taille ne déclenchent pas d'e-mail. Comme la liste des destinataires, ce seuil s'applique à toutes les tâches. Cela est utile pour les tâches qui s'exécutent fréquemment et se terminent souvent sans changement : vous ne recevez une notification que lorsque quelque chose de significatif s'est réellement produit, ce qui réduit la fatigue liée aux alertes.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## Cas d'usage des notifications par e-mail

La **surveillance des sauvegardes sans surveillance** est le cas d'usage principal. Si vous planifiez une sauvegarde nocturne de vos fichiers locaux vers Backblaze B2, configurez une notification par e-mail vers votre adresse personnelle. Si la tâche échoue — en raison d'une panne réseau, d'un problème d'identifiants ou d'un disque plein — vous recevez un e-mail d'échec le matin plutôt que de découvrir le problème des semaines plus tard, lors d'une tentative de récupération.

La **sensibilisation de l'équipe** est tout aussi précieuse. Lorsqu'une tâche de synchronisation cloud partagée se termine — par exemple, une synchronisation hebdomadaire d'un dossier de projet partagé vers Amazon S3 — notifier toute l'équipe confirme que la synchronisation est à jour sans que personne n'ait besoin de se connecter à RcloneView. Ajoutez l'adresse de chaque membre de l'équipe, ou une boîte partagée de l'équipe, à la liste des destinataires afin que tout le monde voie les mêmes résultats.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## Pour commencer

1. **Téléchargez RcloneView** depuis [rcloneview.com](https://rcloneview.com/src/download.html). Les notifications par e-mail via votre propre serveur SMTP fonctionnent avec la licence Free ; le service Email Relay et la planification des tâches nécessitent PLUS (inclus dans l'essai gratuit de 14 jours).
2. Ouvrez **Settings** → **Interfaces & Notifications**, activez **Send email when job completes** et laissez **Own SMTP Server** sélectionné.
3. Saisissez votre hôte SMTP, le port 587, le nom d'utilisateur, l'adresse d'expéditeur et le mot de passe ou la clé d'application, puis cliquez sur **Send test email** pour vérifier la connexion.
4. Ajoutez les adresses à prévenir dans **Notification recipients**.
5. Définissez éventuellement **Only send email for jobs larger than** afin que les notifications ne se déclenchent que lorsqu'une quantité importante de données est déplacée.

Les notifications par e-mail de RcloneView — gratuites avec votre propre serveur SMTP — bouclent la surveillance automatisée des sauvegardes, vous offrant la tranquillité d'esprit de savoir que vos tâches de synchronisation cloud s'exécutent avec succès, ou vous alertant immédiatement lorsque ce n'est pas le cas.

---

**Guides associés :**

- [Alertes de notification pour la fin de synchronisation avec RcloneView](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [Automatiser les sauvegardes cloud quotidiennes avec RcloneView](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [Contrôle à distance de RcloneView via Telegram](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
