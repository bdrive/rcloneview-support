---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — Solution pour NAS et serveurs"
authors:
  - morgan
description: "SFTP affiche unable to authenticate, no supported methods remain ? Lisez les crochets de l'erreur, puis corrigez le mot de passe ou la clé SSH de votre NAS dans RcloneView."
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'échec de connexion SFTP Synology'
  - 'rclone SFTP key_file'
  - 'mot de passe ou clé SSH pour SFTP sur NAS'
  - 'RcloneView SFTP échec de connexion'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — Solution pour NAS et serveurs

:::tip[Réponse rapide]

- Le serveur a répondu, mais il a refusé votre connexion. Regardez le mot entre crochets après "attempted methods" : `password` signifie qu'il a refusé le mot de passe, `publickey` qu'il a refusé la clé, et `none` seul qu'il n'accepte pas le type de connexion que vous avez configuré.
- Ouvrez **Edit Remote** dans RcloneView, corrigez **user** et **pass** ou passez à un fichier de clé, puis rouvrez le distant. Aucun terminal n'est nécessaire pour corriger un mot de passe.
- Les distants SFTP et la protection contre les échecs de connexion sont gratuits.

:::

Vous connectez votre ordinateur au NAS en SFTP pour copier ses dossiers vers un cloud. L'adresse est bonne, le NAS est allumé, et vous obtenez quand même une longue ligne qui se termine par "no supported methods remain". Réessayer avec les mêmes informations ne sert à rien et, sur un NAS, cela peut faire bloquer votre ordinateur.

<!-- truncate -->

## Ce que signifie "unable to authenticate ... no supported methods remain"

Le message complet ressemble à ceci :

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP fonctionne sur SSH, et cette ligne vient de rclone, le moteur intégré à RcloneView. Votre ordinateur a atteint le serveur : l'hôte et le port mènent donc bien à un service SSH. C'est la connexion au compte qui a échoué : toutes les méthodes que votre distant pouvait proposer ont été épuisées.

rclone peut se connecter avec un mot de passe, un fichier de clé ou un ssh-agent ([documentation SFTP de rclone](https://rclone.org/sftp/), en décembre 2026). Les crochets indiquent ce qu'il a essayé. Nous avons vérifié chaque cas avec rclone 1.76 sur des serveurs de test :

| Entre les crochets | Ce qui s'est passé | Aller à |
|---|---|---|
| `[none password]`, parfois suivi de `keyboard-interactive` | Un mot de passe a été envoyé et refusé | Étapes 2 et 3 |
| `[none publickey]` | Une clé a été proposée et refusée | Étape 4 |
| `[none]` | Le serveur n'accepte pas le type configuré, par exemple un mot de passe sur un serveur qui n'admet que les clés | Étape 4 |

`none` est toujours présent. C'est la première requête, celle qui demande au serveur ce qu'il accepte.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Mot de passe erroné ou ancien | Connectez-vous à la page web du NAS avec le même compte | Ressaisissez-le dans **pass** (étape 2) |
| Nom d'utilisateur erroné | **user** affiche le nom d'utilisateur de votre ordinateur | Saisissez le nom du compte du NAS (étape 2) |
| Le compte n'a pas le droit d'utiliser SFTP | D'autres comptes se connectent | Autorisez-le sur le NAS (étape 3) |
| Le serveur n'accepte que les clés | Les crochets affichent `[none]` | Ajoutez un fichier de clé (étape 4) |
| Le serveur ne connaît pas votre clé | Les crochets affichent `[none publickey]` | Enregistrez la clé publique pour ce compte (étape 4) |
| Mot de passe collé tel quel dans `rclone.conf` ou un fichier Docker | Le distant n'a pas été créé dans un formulaire | Saisissez-le dans **Edit Remote**, ou passez-le d'abord par `rclone obscure` |
| Le serveur n'autorise que certains réseaux | Cela fonctionne depuis un réseau et pas depuis un autre | Demandez à l'administrateur d'autoriser votre adresse |

Les deux dernières viennent de cas réels. Le propriétaire d'un Synology avait [encodé le mot de passe en base64](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016) pour un volume Docker, et on lui a conseillé d'utiliser plutôt `rclone obscure`. Dans un autre fil, un utilisateur du forum rclone a signalé que [l'autorisation de son réseau côté serveur SFTP](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976) avait fait disparaître l'erreur, alors que le journal mettait en cause le mot de passe.

## Corriger étape par étape

Il vous faut le nom du compte du NAS ou du serveur, son mot de passe ou sa clé privée, et RcloneView 1.7 ou ultérieur sur votre propre ordinateur. RcloneView est une application de bureau qui se connecte par le réseau ; ne l'installez pas sur le NAS.

### Étape 1 — Lire le message, sans cliquer tout de suite sur Retry

1. Ouvrez le distant SFTP dans un volet de l'Explorer. Un mot de passe refusé affiche **Sign-in failed**, avec le message de rclone en dessous.
2. Notez le mot entre crochets.

Vous devriez maintenant voir **Edit Remote** et **Retry** sous le message.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Volet Explorer de RcloneView pour le distant SFTP Office NAS avec Sign-in failed, le message ssh: unable to authenticate, attempted methods none password, no supported methods remain, et les boutons Edit Remote et Retry" class="img-large img-center" />

Chaque nouvel essai avec le même mot de passe est un échec de connexion de plus. La fonction de blocage automatique (Auto Block) de Synology bloque une adresse IP après un trop grand nombre d'échecs ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), en décembre 2026). RcloneView 1.6 et versions ultérieures vérifie un mot de passe une seule fois et s'arrête s'il est refusé. D'autres outils du même ordinateur peuvent continuer d'essayer : mettez-les en pause.

### Étape 2 — Corriger le nom d'utilisateur et le mot de passe

1. Cliquez sur **Edit Remote**.
2. Vérifiez **user**. rclone y met par défaut le nom d'utilisateur de votre ordinateur, qui n'est souvent pas le compte du NAS.
3. Videz **pass** et tapez le mot de passe à la main. Un mot de passe copié peut comporter une espace à la fin.
4. Vérifiez **host** et **port**. La valeur par défaut de SFTP est `22`, mais le NAS peut utiliser un autre port.
5. Enregistrez la modification et rouvrez le distant.

Vous devriez maintenant voir les dossiers du NAS. Les champs sont les mêmes que dans le formulaire **Add SFTP** :

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formulaire Add SFTP de RcloneView avec Remote name Synology SFTP, host 192.168.1.20, port 22, user demo, un champ pass vide décrit par SSH password, leave blank to use ssh-agent, et le lien Show advanced options" class="img-large img-center" />

Pour une nouvelle connexion, suivez le [guide de configuration SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

### Étape 3 — Autoriser le compte à utiliser SFTP sur le NAS

Si le mot de passe fonctionne sur la page web du NAS mais pas ici, vérifiez les droits du compte. Sous Synology DSM 7 :

1. Allez dans **Control Panel** > **File Services** > **FTP** et trouvez la section SFTP. **Enable SFTP service** doit être coché, et le port doit correspondre à celui de votre distant.
2. Allez dans **Control Panel** > **User & Group**, sélectionnez le compte et cliquez sur **Edit**.
3. Vérifiez que le compte n'est pas désactivé et que ses autorisations d'applications permettent SFTP. Si le compte appartient à plusieurs groupes, cherchez un refus (Deny) : [chez Synology, le refus l'emporte sur l'autorisation](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create).

Vous devriez maintenant pouvoir ouvrir le distant avec **Retry**. Sur un serveur Linux, interrogez l'administrateur sur `PasswordAuthentication` et `AllowUsers`. La première option active ou désactive les connexions par mot de passe, la seconde limite qui peut se connecter ([manuel de sshd_config](https://man.openbsd.org/sshd_config)).

### Étape 4 — Autre solution : se connecter avec une clé

À utiliser lorsque les crochets affichent `[none]` ou `[none publickey]`.

1. Assurez-vous que la clé **publique** (le fichier `.pub`) est enregistrée sur le serveur pour le compte indiqué dans **user**. Le [tutoriel de Synology sur les paires de clés](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers) le montre pour un compte administrateur. Cette opération utilise un terminal.
2. Dans **Edit Remote**, videz **pass** et cliquez sur **Show advanced options**.
3. Dans `key_file`, saisissez le chemin complet de la clé **privée**, par exemple `C:\Users\you\.ssh\id_rsa` ou `~/.ssh/id_rsa`.
4. Enregistrez la modification et rouvrez le distant.

Vous devriez maintenant voir vos dossiers. Si le message devient "no key found", le chemin pointe vers le fichier `.pub` ou vers un fichier qui n'est pas une clé.

Si votre clé a une phrase secrète, saisissez-la dans `key_file_pass`. La [documentation de rclone](https://rclone.org/sftp/) (en décembre 2026) indique que les clés protégées par une phrase secrète au nouveau format OpenSSH ne sont pas utilisables, mais l'une d'elles s'est bien ouverte lors de notre test avec rclone 1.76. Si la vôtre est refusée, chargez-la dans le ssh-agent de votre ordinateur et laissez **pass** et `key_file` vides. Sous Windows, le seul agent pris en charge par rclone est Pageant, de PuTTY.

## Confirmer que c'est réglé

1. Ouvrez le distant et entrez dans un dossier partagé. Les fichiers devraient être listés.
2. Dans l'onglet **Remote**, ouvrez **Remote Manager**. Un distant dont le mot de passe est refusé porte le badge **Sign-in failed** là où les autres affichent leur stockage. Le vôtre ne devrait plus l'avoir.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager de RcloneView, où MEGA, Google Drive et Home NAS affichent des anneaux d'utilisation du stockage et où le distant SFTP Office NAS affiche un cadenas et Sign-in failed, le badge à repérer" class="img-large img-center" />

3. Copiez un petit fichier vers le NAS, puis dans l'autre sens. Cela prouve que le compte peut écrire et pas seulement lire.

<RvCta title="Voyez pourquoi votre NAS a refusé la connexion" subtitle="RcloneView affiche le message de rclone à côté d'un bouton Edit Remote et s'arrête après un mot de passe refusé." bullets={["Distants SFTP, FTP, WebDAV et SMB", "Fichier de clé ou mot de passe dans un seul formulaire", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter que cela se reproduise

- **Créez un compte NAS réservé à la copie.** Changer votre propre mot de passe ne bloquera alors plus le distant.
- **Mettez à jour chaque distant après un changement de mot de passe.** Un distant SFTP et un distant SMB du même NAS conservent chacun leur propre copie.
- **Soyez averti en cas d'échec.** Si vous copiez le NAS la nuit avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), activez aussi les notifications par e-mail. Elles sont gratuites avec votre propre serveur SMTP. Remote Control (PLUS) envoie l'état des tâches vers Slack, Discord ou Telegram.

## Toujours bloqué ?

1. Dans les paramètres, ouvrez **Embedded Rclone** et cochez **Enable rclone Logging**.
2. Réglez **Log level** sur **DEBUG** et redémarrez le rclone intégré.
3. Ouvrez le distant une fois, puis cliquez sur **Open log folder**.
4. Retirez les noms d'hôte et d'utilisateur, puis publiez les lignes autour de "handshake failed" sur [forum.rcloneview.com](https://forum.rcloneview.com).

Demandez aussi le journal du serveur lui-même. Il indique en général pourquoi il a refusé la connexion, ce que le client ne voit jamais.

## FAQ

**La même connexion fonctionne dans WinSCP. Pourquoi pas ici ?** Comparez ce que chaque application envoie : le nom d'utilisateur, le port, et si WinSCP utilise une clé enregistrée. Vérifiez aussi que les deux tournent sur le même ordinateur, car un serveur qui n'autorise que certaines adresses traite deux machines différemment.

**Je suis connecté, mais les commandes rclone échouent bizarrement sur mon Synology. Pourquoi ?** Commencez le chemin par une barre oblique, comme dans `rclone lsd "Synology SFTP:/"`. La [documentation de rclone](https://rclone.org/sftp/) cite Synology comme un serveur qui a besoin du `/` initial.

**"connection refused" est-il le même problème ?** Non. Dans ce cas, la connexion au compte n'a même pas commencé. Voir [Corriger les erreurs SFTP de connexion refusée et d'expiration](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants SFTP avec mot de passe ou clé : gratuit.
- Protection contre les échecs de connexion, **Edit Remote** et **Retry** : gratuit.
- Notifications par e-mail via votre propre serveur SMTP : gratuit.
- Job Scheduling : PLUS.
- Remote Control (Slack, Discord, Telegram) : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Le NAS est connecté, profitez-en : [Intégration du NAS Synology](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) montre comment copier ses dossiers vers un cloud.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources (en décembre 2026) :** [rclone : SFTP](https://rclone.org/sftp/) · [Synology : SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology : Protection (blocage automatique)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH : sshd_config](https://man.openbsd.org/sshd_config)

---

**Guides associés :**

- [Configuration d'un distant SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology a bloqué votre IP ? Débloquer, corriger, reconnecter](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [Sauvegarde 3-2-1 à la maison : un NAS et un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
