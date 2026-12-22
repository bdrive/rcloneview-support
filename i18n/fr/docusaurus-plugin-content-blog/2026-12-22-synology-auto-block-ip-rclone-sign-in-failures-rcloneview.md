---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology a bloqué votre IP ? Mettez fin aux échecs de connexion rclone répétés — débloquer, corriger, reconnecter"
authors:
  - kai
description: "Synology a bloqué votre IP après des échecs de connexion rclone répétés ? Levez le blocage dans DSM, corrigez le mot de passe dans RcloneView et évitez la récidive."
keywords:
  - Synology a bloqué votre IP ? Mettez fin aux échecs de connexion rclone répétés
  - blocage automatique Synology adresse IP
  - débloquer une adresse IP Synology
  - rclone Synology échec de connexion
  - rclone SFTP unable to authenticate Synology
  - liste d'autorisation Synology IP
  - le NAS bloque l'ordinateur de sauvegarde
  - rclone mauvais mot de passe IP bloquée
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology a bloqué votre IP ? Mettez fin aux échecs de connexion rclone répétés — débloquer, corriger, reconnecter

:::tip[Réponse rapide]

- Mettez en pause tout ce qui utilise encore l'ancien mot de passe, retirez l'adresse IP de votre ordinateur de la liste de blocage dans DSM, puis corrigez le mot de passe dans RcloneView avec **Edit Remote**.
- Cinq étapes, sans terminal. Il vous faut un compte administrateur DSM et un second appareil, car l'ordinateur bloqué ne pourra peut-être pas ouvrir DSM.
- RcloneView 1.6 ou version ultérieure s'arrête après un seul mot de passe refusé sur les distants SFTP, FTP, WebDAV et SMB, et n'ajoute donc pas d'échecs supplémentaires. Cette protection est gratuite.

:::

Vendredi, quelqu'un a changé le mot de passe du Synology du bureau. Lundi, la sauvegarde nocturne a échoué, les dossiers partagés ne s'ouvrent plus depuis le PC de sauvegarde et le NAS semble mort depuis ce seul ordinateur, alors que tous les autres travaillent normalement. Le NAS va bien. Il a vu l'ancien mot de passe trop souvent et a bloqué l'ordinateur qui l'envoyait.

<!-- truncate -->

## Pourquoi un ancien mot de passe fait bloquer un ordinateur

La fonction de blocage automatique de DSM bloque une adresse IP qui dépasse un nombre défini d'échecs de connexion en un nombre défini de minutes. Elle couvre notamment SSH, FTP, SMB, WebDAV et DSM lui-même ([Centre de connaissances Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), en décembre 2026).

Un outil de sauvegarde peut atteindre ce nombre sans que personne ne touche au clavier. Par défaut, rclone tente 3 fois une synchronisation qui échoue ([documentation rclone](https://rclone.org/docs/)), et un script ou une tâche planifiée relance le tout plus tard.

RcloneView procède autrement depuis la version 1.6 : il vérifie une seule fois une connexion par mot de passe et, si le NAS la refuse, il cesse de se connecter et vous prévient. Depuis la version 1.7, les montages et les tâches lancés depuis Mount Manager ou une fenêtre de tâche proposent les mêmes boutons **Edit Remote** et **Retry**.

## Avant de commencer

- **Un compte administrateur DSM**, ou la personne qui en possède un.
- **Un second appareil** avec une autre adresse IP, par exemple un autre PC du bureau, pour ouvrir DSM.
- **Le nom d'utilisateur et le mot de passe actuels du NAS** pour votre sauvegarde.
- **L'adresse IP de l'ordinateur bloqué**, indiquée dans ses paramètres réseau. Si vous vous connectez par internet, le NAS voit plutôt l'adresse publique de votre bureau ou de votre domicile.
- **RcloneView 1.7 ou version ultérieure** sur un ordinateur Windows, macOS ou Linux. C'est une application de bureau qui accède au NAS par le réseau ; elle ne s'installe pas sur le Synology.

## Étape 1 — Arrêter tout ce qui utilise encore l'ancien mot de passe

Si vous débloquez d'abord, la tentative suivante peut vous remettre aussitôt sur la liste.

1. Dans RcloneView, annulez toute tâche en cours pour ce NAS dans l'onglet **Transfer**.
2. Dans l'onglet **Remote**, ouvrez **Mount Manager** et démontez les lecteurs qui pointent vers le NAS.
3. Mettez en pause les scripts rclone, les tâches planifiées et les autres outils de synchronisation du même ordinateur qui se connectent au NAS.
4. Si le blocage porte sur une adresse publique, faites de même sur chaque appareil qui utilise cette connexion. Ils partagent une seule adresse, donc n'importe lequel peut le déclencher.

Plus rien sur cet ordinateur ne devrait maintenant essayer de joindre le NAS.

## Étape 2 — Retirer votre adresse IP de la liste de blocage de DSM

Ces étapes suivent la page d'aide de Synology pour DSM 7 :

1. Depuis le second appareil, connectez-vous à DSM en tant qu'administrateur.
2. Allez dans **Control Panel** > **Security** > **Protection**.
3. Cliquez sur **Allow/Block List** et ouvrez l'onglet **Block List**.
4. Sélectionnez l'adresse IP de votre ordinateur et cliquez sur **Remove**.

Votre adresse ne devrait plus figurer dans la liste. Regardez aussi **Enable block expiration** : avec une valeur dans **Unblock after (days)**, un futur blocage se lève de lui-même après ce nombre de jours.

Si votre adresse n'était pas dans la liste, le blocage automatique n'est pas en cause. Consultez plutôt [Corriger les erreurs SFTP de connexion refusée et de délai dépassé](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Étape 3 — Trouver le distant dont le mot de passe est refusé

1. Dans RcloneView, cliquez sur **Remote Manager** dans l'onglet **Remote**.
2. Cherchez une carte qui indique **Sign-in failed** à la place du graphique de stockage.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager de RcloneView avec trois distants fonctionnels affichant des graphiques de stockage et le distant SFTP Office NAS affichant une icône de cadenas et Sign-in failed" class="img-large img-center" />

3. Cliquez sur **Open** sur cette carte pour lire la raison. Le volet de l'Explorer affiche le message de rclone, avec **Edit Remote** et **Retry** en dessous.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Volet de l'Explorer de RcloneView pour Office NAS affichant Sign-in failed, le message ssh: unable to authenticate, attempted methods none password et les boutons Edit Remote et Retry" class="img-large img-center" />

Il s'agit d'un exemple SFTP ; la formulation varie selon le protocole et le serveur. "Unable to authenticate" signifie que le NAS a répondu et refusé le mot de passe. Un délai dépassé signifie qu'il n'a pas répondu du tout, ce à quoi peut ressembler une adresse bloquée : un utilisateur du forum rclone [n'a signalé que des erreurs de délai dépassé](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) après le blocage de son IP par son hébergeur.

Ne cliquez pas encore sur **Retry**. Avec le même mot de passe erroné, ce serait un échec de connexion de plus.

## Étape 4 — Corriger le mot de passe

1. Cliquez sur **Edit Remote** (ou sur **Edit** sur la carte dans **Remote Manager**).
2. Vérifiez **user**. Ce doit être le nom du compte NAS, pas le nom d'utilisateur de votre ordinateur.
3. Saisissez le nouveau mot de passe dans **pass**.
4. Comparez **host** et **port** au tableau ci-dessous, puis cliquez sur **Save**.

| Connexion | Que saisir | Port habituel |
|---|---|---|
| SFTP | **host** : l'adresse du NAS, par exemple `192.168.1.20` | 22 |
| SMB / CIFS | **host** : l'adresse du NAS ; **domain** : `WORKGROUP`, sauf si votre bureau en utilise un autre | 445 |
| WebDAV | **url** : l'adresse complète avec son port, par exemple `https://abc.synology.me:5006` | Dans l'URL |

Si DSM utilise un autre port, saisissez celui-là. Le formulaire **Add SFTP** comporte les mêmes champs :

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formulaire Add SFTP de RcloneView avec Remote name Synology SFTP, host 192.168.1.20, port 22, user demo et un champ pass vide" class="img-large img-center" />

Rouvrez le distant, ou cliquez sur **Retry** si le message est toujours affiché. Vous devriez maintenant voir les dossiers du NAS. Répétez l'opération pour chaque distant portant le badge **Sign-in failed** : un même NAS a souvent un distant SFTP et un distant SMB, chacun avec son propre mot de passe enregistré. Détail des champs : [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp), [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav).

## Étape 5 — Éviter un nouveau blocage de l'ordinateur de sauvegarde

Choisissez ce qui convient à votre bureau :

- **Ajoutez l'ordinateur à la liste d'autorisation.** Dans la même fenêtre DSM, ouvrez l'onglet **Allow List**, cliquez sur **Create** > **Add IP address** et saisissez son adresse. Ne le faites que pour un ordinateur de confiance doté d'une adresse fixe.
- **Utilisez SMB au sein du bureau.** Selon Synology, les clients SMB effectuent d'eux-mêmes des tentatives de connexion ; le blocage automatique ignore donc les premiers échecs SMB de chaque adresse et ne bloque que les adresses publiques ([même page](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)). Pour l'ajouter, cliquez sur **New Remote**, choisissez **SMB / CIFS**, remplissez le formulaire et cliquez sur **Add Remote** :

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formulaire Add SMB / CIFS de RcloneView avec Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, un champ pass vide et domain WORKGROUP" class="img-large img-center" />

- **Donnez aux sauvegardes leur propre compte NAS,** afin que le changement de mot de passe d'un collègue ne les affecte pas.

Laissez le blocage automatique activé : il empêche des inconnus de deviner les mots de passe.

## Vérifier que cela a fonctionné

1. Ouvrez le distant dans l'Explorer et entrez dans un dossier partagé. Les fichiers devraient s'afficher.
2. Dans **Remote Manager**, la carte ne devrait plus indiquer **Sign-in failed**.
3. Cliquez sur **Job Manager**, sélectionnez votre tâche de sauvegarde et cliquez sur **Run**. Cliquez ensuite sur son icône **History** : la dernière exécution devrait indiquer **Completed**.
4. Réactivez vos scripts et autres outils de synchronisation un par un, avec le nouveau mot de passe. Revérifiez la liste de blocage de DSM le lendemain.

<RvCta title="Qu'un ancien mot de passe ne vous bloque plus" subtitle="RcloneView vérifie une fois le mot de passe du NAS, s'arrête s'il est refusé et vous montre quel distant corriger." bullets={["Fonctionne avec SFTP, FTP, WebDAV et SMB", "Badge Sign-in failed dans Remote Manager", "Sauvegardes nocturnes du NAS : Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

L'échec d'une sauvegarde nocturne peut passer inaperçu pendant des jours. Pour le remarquer plus tôt :

- Exécutez la sauvegarde du NAS avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), afin que chaque exécution soit consignée dans Job History. RcloneView doit être en cours d'exécution à ce moment-là ; voir [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- Recevez les résultats des tâches sur votre téléphone ou dans votre boîte de réception. L'e-mail via votre propre serveur SMTP est gratuit ; Remote Control (PLUS) signale l'état des tâches dans Slack, Discord ou Telegram.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| De nouveau **Sign-in failed** après la saisie du nouveau mot de passe | Le nom d'utilisateur est erroné, ou le compte n'a pas accès à ce service | Vérifiez **user**, puis demandez à l'administrateur si le compte peut utiliser SFTP, SMB ou WebDAV |
| De nouveau bloqué en quelques minutes | Un autre programme ou appareil envoie encore l'ancien mot de passe | Répétez l'étape 1, y compris pour les appareils qui partagent une adresse publique |
| Délais dépassés, mais votre adresse n'est pas dans la liste de blocage | Le service est désactivé, ou un pare-feu ou un mauvais port fait obstacle | Voir [Corriger les erreurs de détection et de connexion d'un NAS Synology](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| L'adresse est autorisée, mais le compte est refusé | La protection des comptes de DSM, distincte, bloque les clients non approuvés après des échecs de connexion ([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | Un administrateur peut la lever sous **Manage Protected Accounts** dans l'onglet **Account** |
| Un serveur autre que votre NAS vous bloque alors que le mot de passe est correct | Trop de requêtes, et non des échecs de connexion | Ajoutez `--tpslimit 1` à **Global Rclone Flags** dans Settings → **Embedded Rclone**. L'[utilisateur du forum cité plus haut](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) n'a plus signalé de blocage avec cette option, mais elle ralentit aussi les autres distants |

## FAQ

**La protection couvre-t-elle les commandes rclone que je lance dans un script ?** Non. Elle fait partie de RcloneView ; mettez donc à jour le mot de passe du script avant de le réactiver.

**Une clé SSH éviterait-elle le problème ?** Pour SFTP, une clé remplace le mot de passe ; un changement de mot de passe ne met donc plus le distant hors service. Les options de clé se trouvent sous **Show advanced options** ; [Corriger les erreurs d'authentification SFTP par clé publique](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview) traite des erreurs courantes.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants SFTP, SMB et WebDAV : gratuit.
- Protection contre les échecs de connexion avec **Edit Remote** et **Retry** : gratuit.
- Exécution manuelle des tâches, Job History et e-mail via votre propre serveur SMTP : gratuit.
- Job Scheduling : PLUS.
- Remote Control (Slack, Discord, Telegram) : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Passez maintenant en revue la sauvegarde elle-même : [Intégration d'un NAS Synology](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) va de la connexion du NAS à la copie de ses dossiers vers un cloud.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Synology : Protection (blocage automatique)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology : Compte](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology : spécifications de sécurité et de protection de la connexion](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone : options globales et nouvelles tentatives](https://rclone.org/docs/)

---

**Guides associés :**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Sauvegarder votre NAS vers plusieurs clouds](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [Notifications de tâches par e-mail SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
