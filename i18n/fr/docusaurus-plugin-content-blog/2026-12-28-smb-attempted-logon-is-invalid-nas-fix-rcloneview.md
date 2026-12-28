---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "SMB \"The attempted logon is invalid\" à la connexion à un NAS — Corriger l'utilisateur, le mot de passe ou le domaine"
authors:
  - robin
description: "SMB \"The attempted logon is invalid\" sur un NAS signifie que le serveur a refusé l'utilisateur, le mot de passe ou le domaine. Trouvez le champ erroné et corrigez-le dans RcloneView."
keywords:
  - 'SMB "The attempted logon is invalid" à la connexion à un NAS'
  - 'couldn''t connect SMB response error'
  - 'erreur d''authentification SMB rclone'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'domaine WORKGROUP rclone SMB'
  - 'échec de connexion SMB Synology'
  - 'partage SMB accessible sous Windows mais pas avec rclone'
  - 'distant SMB RcloneView'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SMB "The attempted logon is invalid" à la connexion à un NAS — Corriger l'utilisateur, le mot de passe ou le domaine

:::tip[Réponse rapide]

- Le NAS a répondu et refusé la connexion. Ouvrez **Edit Remote**, saisissez le compte du NAS dans **user**, retapez son vrai mot de passe dans **pass** et remettez **domain** sur `WORKGROUP`, sauf si votre NAS a rejoint un domaine Windows.
- Quatre étapes. Préparez le nom d'utilisateur et le mot de passe du NAS, ainsi qu'un accès administrateur au cas où le compte lui-même devrait être modifié.
- Tout ce qui suit est gratuit, y compris la protection qui empêche RcloneView de renvoyer un mot de passe refusé.

:::

Vous ajoutez votre NAS à RcloneView pour que ses dossiers aient une deuxième copie dans le cloud. L'adresse est bonne, le partage s'ouvre sans problème sous Windows ou dans le Finder, et pourtant la connexion se termine par une erreur d'ouverture de session. Cela réduit les possibilités : le réseau fonctionne, et l'un des trois champs de connexion ne correspond pas à ce que le NAS attend.

<!-- truncate -->

## Ce que signifie "The attempted logon is invalid"

Le message complet de rclone, le moteur intégré à RcloneView, ressemble à ceci :

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

La seconde moitié est la réponse du serveur lui-même. Microsoft répertorie ce texte sous le statut `0xC000006D`, `STATUS_LOGON_FAILURE` ([valeurs NTSTATUS de Microsoft](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55), en décembre 2026). Inutile donc de vérifier les câbles, les pare-feu et le port 445 : une machine à cette adresse a reçu votre demande de connexion et l'a rejetée.

L'erreur apparaît quand vous ouvrez le distant, ou quand un montage ou une tâche tente de l'utiliser. Dans RcloneView 1.6 ou version ultérieure, le volet affiche alors **Sign-in failed**, la raison et les boutons **Edit Remote** et **Retry**.

Deux messages proches appellent d'autres solutions :

- "The user account has been automatically locked because too many invalid logon attempts…" signifie que le compte est verrouillé. Déverrouillez-le d'abord sur le NAS.
- "The specified share name cannot be found on the remote server" signifie que la connexion a réussi et que le nom de partage dans le chemin est erroné.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| Mot de passe erroné ou périmé | Connectez-vous à la page web du NAS avec le même compte | Retapez-le dans **pass** (Étape 2) |
| **user** est vide ou contient le nom d'utilisateur de votre ordinateur | Regardez le champ **user** ; s'il est vide, rclone utilise le nom d'utilisateur actuel ([rclone SMB](https://rclone.org/smb/)) | Saisissez le nom du compte NAS |
| **domain** ne correspond pas | Cherchez `localhost`, un nom de PC ou un ancien domaine d'entreprise | Mettez `WORKGROUP`, la valeur par défaut de rclone, ou votre véritable domaine Windows |
| Le mot de passe dans `rclone.conf` a été saisi à la main | Vous, ou un script, avez modifié le fichier | Retapez le mot de passe dans le formulaire, pas dans le fichier |
| Le compte n'est pas autorisé à utiliser SMB | La même connexion échoue aussi depuis Windows ou le Finder | Autorisez SMB pour ce compte sur le NAS (Étape 4) |
| Vous avez essayé de vous connecter sans identifiants | **user** et **pass** sont tous deux vides | Utilisez un compte ; pour un accès invité, saisissez `guest` avec un mot de passe vide |

## Corriger étape par étape

RcloneView est une application de bureau qui accède au NAS par le réseau. Ces étapes s'effectuent sur votre ordinateur, pas sur le NAS.

### Étape 1 — Ouvrir le distant refusé

1. Dans l'onglet **Remote**, cliquez sur **Remote Manager**.
2. Repérez la carte portant la mention **Sign-in failed**. Si vous avez plusieurs distants NAS, elle indique quelle connexion a été refusée.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager de RcloneView avec les cartes MEGA, Google Drive et Home NAS et leurs anneaux d'utilisation, et Office NAS avec une icône de cadenas et Sign-in failed" class="img-large img-center" />

3. Cliquez sur **Open** pour lire la raison dans le volet Explorer, puis sur **Edit Remote**.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Volet Explorer de RcloneView avec une icône de cadenas, Sign-in failed, la raison du refus de connexion et les boutons Edit Remote et Retry" class="img-large img-center" />

Les captures montrent un distant SFTP. Un distant SMB affiche le même écran, avec le message de connexion ci-dessus à la place du texte SSH.

Vous devriez maintenant voir les paramètres du distant. D'autres façons d'y accéder sont décrites dans [Ajouter et gérer des stockages distants](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).

### Étape 2 — Corriger user, pass et domain

Voici les champs d'un distant SMB, ici dans le formulaire d'un nouveau distant :

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formulaire Add SMB / CIFS de RcloneView avec Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, un champ pass vide, domain WORKGROUP et le bouton Add Remote" class="img-large img-center" />

1. **host** : uniquement l'adresse ou le nom du NAS, par exemple `192.168.1.20`. Omettez `smb://`, les barres obliques inverses et le nom du partage.
2. **port** : `445`, sauf si vous l'avez modifié sur le NAS.
3. **user** : le compte créé sur le NAS, par exemple `backup`. Un nom d'utilisateur Windows ou Mac ne fonctionne que si le NAS possède un compte avec le même nom et le même mot de passe.
4. **pass** : effacez le contenu et saisissez le vrai mot de passe. Ne collez pas la valeur brouillée de `rclone.conf`.
5. **domain** : `WORKGROUP` pour un NAS à la maison ou dans un petit bureau avec des comptes locaux. Si le NAS a rejoint un domaine Windows, saisissez le nom de ce domaine.
6. Cliquez sur **Save**.

Vous devriez être de retour dans RcloneView, avec les identifiants à jour.

Deux signalements sur le forum rclone tenaient au mot de passe et au domaine. Un utilisateur a constaté que son mot de passe [n'avait pas été brouillé avec obscure dans le fichier de configuration](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061), la forme dont rclone a besoin. Un autre, parti de `domain = localhost`, pouvait ouvrir le partage sous Windows mais pas dans rclone, et a finalement [signalé un problème de domaine](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320) comme cause.

### Étape 3 — Essayer les mêmes identifiants hors de RcloneView

Si la connexion est toujours refusée, déterminez si le problème vient du compte ou du distant.

- **Windows :** ouvrez l'invite de commandes et exécutez la ligne ci-dessous avec votre adresse, votre partage et votre compte. Le `*` fait demander le mot de passe par Windows ([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29), en décembre 2026).

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS :** dans le Finder, choisissez **Go** > **Connect to Server**, saisissez `smb://192.168.1.20` et connectez-vous avec le même compte ([Apple : se connecter à des serveurs](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac), en décembre 2026).

Saisissez les identifiants plutôt que de vous fier à un partage déjà ouvert : cette fenêtre utilise peut-être un autre compte enregistré.

Si cette connexion fonctionne, revenez à l'Étape 2 et comparez **user** et **domain** lettre par lettre. Si elle échoue aussi, passez à l'Étape 4.

### Étape 4 — Vérifier le compte sur le NAS

Sur un Synology sous DSM 7 (menus en décembre 2026), en tant qu'administrateur :

1. Allez dans **Control Panel** > **File Services** et vérifiez que **Enable SMB service** est coché ([Synology : paramètres SMB](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings)).
2. Allez dans **Control Panel** > **Application Privileges**, sélectionnez SMB et cliquez sur **Edit**. Le compte doit avoir **Allow** ; un **Deny** sur l'utilisateur ou un groupe l'emporte ([Synology : privilèges d'application](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)).
3. Si vous n'êtes pas sûr du mot de passe, définissez-en un nouveau pour ce compte et reprenez l'Étape 2.

Sur un NAS d'une autre marque, vérifiez les trois mêmes points : service SMB activé, compte actif, compte autorisé à utiliser SMB.

## Confirmer que c'est réglé

1. Rouvrez le distant, ou cliquez sur **Retry** si le message est toujours affiché.
2. Le niveau supérieur devrait lister les partages du NAS sous forme de dossiers. Entrez dans l'un d'eux et vérifiez que vous voyez des fichiers.
3. Dans **Remote Manager**, le badge **Sign-in failed** devrait avoir disparu.
4. Copiez un petit fichier du NAS vers un dossier local. Si la connexion fonctionne mais qu'un partage reste fermé, le compte n'a pas les droits sur ce partage.

<RvCta title="Voyez quelle connexion au NAS a été refusée" subtitle="RcloneView indique pourquoi un NAS a refusé votre mot de passe et vous mène aux champs à corriger." bullets={["Une vérification, puis arrêt des reconnexions", "Distants SMB, SFTP, FTP et WebDAV", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter que cela se reproduise

- **Créez un compte NAS réservé aux sauvegardes.** Changer votre propre mot de passe ne casse alors plus le distant.
- **Mettez à jour chaque distant après un changement de mot de passe.** Un même NAS peut avoir un distant SMB et un distant SFTP, chacun avec son propre mot de passe enregistré.
- **Soyez averti quand une exécution échoue.** Si vous copiez le NAS vers un cloud avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), personne ne surveille à 2 h du matin. Activez les notifications par e-mail : votre propre serveur SMTP est gratuit, et RcloneView Email Relay (PLUS) ne demande aucune configuration SMTP.

Si le NAS a cessé de répondre après de nombreux échecs, c'est un autre problème : voir [Synology a bloqué votre IP ?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## Toujours bloqué ?

1. Allez dans Settings > **Embedded Rclone** et cochez **Enable rclone Logging**.
2. Réglez le niveau de journalisation sur **DEBUG** et cliquez sur **Restart Embedded Rclone**. Cela interrompt les montages et les transferts en cours.
3. Ouvrez une fois le distant SMB pour reproduire l'erreur.
4. Cliquez sur **Open log folder** et cherchez la ligne contenant `couldn't connect SMB`.

Publiez cette ligne, le modèle de votre NAS et la valeur de **domain** sur le [forum RcloneView](https://forum.rcloneview.com). Retirez d'abord les noms d'utilisateur et les adresses.

## FAQ

**Le partage s'ouvre sous Windows. Pourquoi pas ici ?** Windows se connecte peut-être avec des identifiants enregistrés ou un autre domaine. Comparez le compte qu'il utilise avec **user** et **domain** dans le distant.

**Puis-je utiliser SFTP ou WebDAV à la place ?** Oui, si le NAS les propose. Les deux sont gratuits dans RcloneView et n'ont pas de champ **domain** à mal remplir : [configuration SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants SMB, SFTP et WebDAV : gratuit.
- Protection contre les échecs de connexion avec **Edit Remote** et **Retry** : gratuit.
- Notifications par e-mail via votre propre serveur SMTP : gratuit.
- Job Scheduling et RcloneView Email Relay : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les partages ouverts, donnez-leur cette deuxième copie : [Sauvegarde 3-2-1 à la maison](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) va du distant NAS à une copie dans le cloud.

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Microsoft : valeurs NTSTATUS](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone : SMB](https://rclone.org/smb/) · [Synology : paramètres SMB](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology : privilèges d'application](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**Guides connexes :**

- [Intégration d'un NAS Synology : détection automatique, configuration et transfert de fichiers](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Ajouter et gérer des stockages distants dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Sauvegarde 3-2-1 à la maison : un NAS plus un cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Monter SFTP et SMB comme disques locaux](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
