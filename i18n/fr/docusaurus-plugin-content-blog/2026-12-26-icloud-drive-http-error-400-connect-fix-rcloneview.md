---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "iCloud Drive « HTTP error 400 » lors de la connexion de rclone — que faire"
authors:
  - kai
description: "iCloud Drive « HTTP error 400 » ou « Invalid Session Token » dans rclone et RcloneView : vérifiez la version de rclone, reconnectez-vous et voyez ce qui marche selon les utilisateurs."
keywords:
  - 'iCloud Drive « HTTP error 400 » lors de la connexion de rclone'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'erreur rclone config reconnect icloud'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'contournement user-agent rclone iCloud'
  - 'rclone iCloud pas de demande 2FA'
  - 'configurer iCloud Drive dans RcloneView'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud Drive « HTTP error 400 » lors de la connexion de rclone — que faire

:::tip[Réponse rapide]

- Si le message indique `Invalid Session Token`, vérifiez votre version de rclone. rclone a remplacé sa connexion iCloud dans la v1.74.0, et les signalements de ce message viennent de versions plus anciennes. Mettez à jour, puis recréez le distant.
- Si vous êtes en v1.74 ou plus récent et obtenez toujours un 400, réessayez avec un distant neuf. Aucun correctif confirmé n'existe pour ce cas ; vous trouverez donc aussi une solution sur Mac qui évite la connexion.
- Jusqu'à cinq étapes dans l'onglet Terminal de RcloneView, avec votre iPhone ou un autre appareil de confiance à proximité. Toutes les étapes sont gratuites.

:::

Vous avez saisi votre identifiant Apple et votre mot de passe dans `rclone config` sur votre Mac et, au lieu de demander un code 2FA, rclone s'est arrêté avec `HTTP error 400 (400 Bad Request)`. Ou bien le distant a fonctionné pendant un mois et refuse maintenant de se reconnecter. Votre mot de passe est peut-être correct : certaines personnes touchées pouvaient toujours se connecter à iCloud.com.

<!-- truncate -->

:::caution[iCloud Drive est un backend rclone expérimental]
rclone le classe en Tier 4, « Experimental » ([niveaux de prise en charge de rclone](https://rclone.org/tiers/), en décembre 2026). Il peut cesser de fonctionner ou changer chaque fois qu'Apple modifie sa connexion. Les solutions ci-dessous sont celles que documente le journal des modifications et que rapportent les utilisateurs, pas des garanties.
:::

## Ce que signifie « HTTP error 400 »

Le serveur de connexion d'Apple a rejeté la requête de rclone avant la fin de l'authentification. C'est pourquoi il n'y a souvent aucune demande 2FA. L'erreur apparaît quand vous créez le distant avec `rclone config`, ou quand vous lancez `rclone config reconnect` après la fin de l'ancienne session. Deux versions du message circulent :

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

Celle-ci remplit un [fil de 60 messages sur le forum rclone](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019), de juillet 2025 à février 2026, sous macOS, Linux et Windows. Les numéros de version qui y sont publiés vont de v1.70 à v1.72.

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

Celle-ci, abrégée ici, vient du code de connexion plus récent. Un utilisateur [l'a signalée en décembre 2026](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580) avec rclone v1.76.0 sur un Mac à puce Apple.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| rclone est antérieur à la v1.74.0 et utilise l'ancienne connexion | Le message indique `Invalid Session Token` ; `rclone version` affiche v1.73 ou moins | Mettez rclone à jour (étapes 1 et 2) |
| La session enregistrée est terminée | Le distant a environ un mois ; le jeton de confiance dure 30 jours | Reconnectez-vous (étape 3) |
| D'anciennes données de connexion restent dans le distant | La reconnexion donne la même erreur | Recréez le distant (étape 4) |
| Apple refuse la première requête de la nouvelle connexion | `authSRPInit` et `-900007` en v1.74 ou plus récent | Attendez et réessayez, ou contournez la connexion (étapes 4 et 5) |
| Mot de passe pour application | Vous avez généré ce mot de passe pour une seule application sur la page du compte Apple | Utilisez le mot de passe habituel de votre identifiant Apple. La [documentation de rclone](https://rclone.org/iclouddrive/) indique que les mots de passe pour application ne sont pas acceptés |

## Corriger étape par étape

### Étape 1 — Vérifier quel rclone est utilisé

1. Regardez le pied de la fenêtre RcloneView. Il affiche le rclone connecté, par exemple `rclone v1.76.0`.
2. Cliquez sur l'onglet **Terminal** en bas et exécutez :

```
rclone version
```

Vous devriez maintenant voir v1.74.0 ou plus aux deux endroits. iCloud Drive existe depuis la v1.69, mais le [journal des modifications de rclone](https://rclone.org/changelog/) mentionne « Replace plaintext signin with SRP authentication » sous la v1.74.0 (mai 2026). Les versions suivantes ont corrigé d'autres points : l'approbation avec Advanced Data Protection en v1.74.3, et des codes 2FA valides qui échouaient avec un 409 en v1.75.0.

Si les numéros diffèrent, ou si vous avez obtenu le 400 dans une autre application de terminal, le Mac possède un second rclone, peut-être plus ancien.

### Étape 2 — Mettre rclone à jour s'il est ancien

1. Mettez à jour RcloneView lui-même : onglet **Help** → **Check for Updates**. Les versions actuelles intègrent rclone v1.76.0.
2. Pour ne mettre à jour que rclone, ouvrez **Settings** → **Rclone Connections**, cliquez sur **Self Update** pour la connexion intégrée, puis sur **Install Stable**. Le [guide des connexions](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) montre l'écran. Sous Linux, le rclone intégré ne peut pas être remplacé ainsi ; téléchargez plutôt un nouveau paquet RcloneView.
3. Exécutez de nouveau `rclone version`.

Vous devriez maintenant voir le nouveau numéro. Si vous étiez déjà en v1.74 ou plus récent, passez à l'étape 3.

### Étape 3 — Voie A : reconnecter un distant existant

Vous créez le distant pour la première fois ? Allez à l'étape 4.

1. Sur votre iPhone, ouvrez Réglages > Compte Apple > iCloud et activez **Access iCloud Data on the Web** (accéder aux données iCloud sur le web). rclone en a besoin.
2. Dans le Terminal, exécutez `rclone listremotes` pour obtenir le nom exact du distant.
3. Exécutez ceci avec votre nom suivi de deux-points :

```
rclone config reconnect icloud:
```

4. Saisissez le code à l'invite `config_2fa>`. Aucun appareil Apple sous la main ? Tapez `sms` pour le recevoir par SMS.

La commande devrait maintenant se terminer sans erreur. Plusieurs utilisateurs mentionnent une seconde fenêtre 2FA sur le téléphone ; chez eux, c'est le premier code qui a fonctionné.

### Étape 4 — Voie B : recréer le distant

La documentation de rclone suggère d'effacer les anciennes données de connexion, ou de supprimer et recréer le distant, lorsqu'un état obsolète subsiste.

1. Dans l'onglet **Remote**, ouvrez **Remote Manager** et supprimez le distant iCloud. Cela retire la connexion, pas vos fichiers.
2. Si vous partez de **New Remote** → **iCloud Drive** sur un Mac, RcloneView 1.7.7 vous invite à utiliser la ligne de commande :

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView sous macOS avec la boîte de dialogue Add iCloud Drive, qui indique que iclouddrive ne peut être ajouté que par l'interface en ligne de commande et propose les boutons Use CLI instead et Cancel" class="img-large img-center" />

3. Dans l'onglet **Terminal**, exécutez `rclone config` et tapez `n`.
4. Saisissez le même nom qu'avant, pour que les tâches enregistrées correspondent toujours. À l'invite `Storage>`, tapez `iclouddrive`.
5. Gardez `drive` à l'invite `service>`. Saisissez votre identifiant Apple, répondez `y` pour taper votre propre mot de passe, puis entrez votre mot de passe habituel.
6. Répondez `n` à la configuration avancée, saisissez le code 2FA et confirmez avec `y`. Tapez `q` pour quitter la configuration.

Vous devriez maintenant voir le distant dans **Remote Manager**. Le [guide iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) détaille chaque invite.

Toujours `-900007` ? Laissez passer un moment et relancez. Chez l'utilisateur du signalement de décembre, deux tentatives sur le même Mac ont échoué à deux endroits différents ; un seul échec ne vous apprend donc pas grand-chose.

### Étape 5 — Voie C : contourner la connexion sur un Mac

Votre Mac a déjà iCloud Drive dans le Finder. Si votre but est de transférer des fichiers vers un autre cloud ou un NAS, vous pouvez vous passer du backend rclone :

1. Dans le Finder, ouvrez **iCloud Drive** et copiez le dossier voulu dans un dossier ordinaire, par exemple `~/icloud-export`. Assurez-vous que le Mac a assez de place.
2. Attendez que le Finder ait fini de copier.
3. Dans RcloneView, ouvrez ce dossier local dans un volet et la destination dans l'autre.
4. Dans l'onglet **Home**, cliquez sur **Copy**, lancez un **Dry run**, puis **Run**.

Vous devriez maintenant voir les fichiers arriver dans l'onglet **Transfer**. Si le dossier local semble vide, macOS bloque l'accès : voir [Dossiers locaux invisibles sur Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac).

## Contournements qui ne servent plus

- **`--user-agent` avec une chaîne aléatoire.** Des utilisateurs l'ont confirmé en septembre 2025. En novembre 2025, la personne qui l'avait publié a écrit qu'Apple semble désormais le bloquer, et les réponses suivantes vont dans le même sens.
- **Compiler rclone depuis les sources.** Cela a aidé certaines personnes et pas d'autres, et concernait des versions antérieures à la nouvelle connexion.
- **Des scripts qui copient les cookies de votre navigateur.** Des utilisateurs ont signalé des succès jusqu'en février 2026. Ces scripts confient votre session iCloud active à du code tiers ; essayez donc un rclone à jour avant d'en envisager un.

## Vérifier que c'est corrigé

1. Dans le Terminal, exécutez `rclone lsd icloud:`. La commande devrait lister vos dossiers iCloud Drive de premier niveau.
2. Ouvrez le distant dans un volet Explorer et entrez dans deux ou trois dossiers.
3. Lancez la tâche qui avait échoué. **Job History** devrait afficher **Completed**.

Si la liste échoue plutôt avec `Missing PCS cookies`, le 400 est résolu et vous avez un autre problème : [corriger l'erreur de cookies PCS](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview).

<RvCta title="Testez la connexion iCloud dans une seule fenêtre" subtitle="RcloneView affiche la version de rclone dans son pied de page et exécute rclone config dans son propre Terminal : vous pouvez vérifier, reconnecter et parcourir iCloud Drive au même endroit." bullets={["Terminal intégré pour rclone config", "Version de rclone affichée dans le pied de page", "Alertes par e-mail via notre relais (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter le problème la prochaine fois

- **Prévoyez une connexion mensuelle.** Le jeton de confiance est valable 30 jours ([documentation de rclone](https://rclone.org/iclouddrive/), en décembre 2026). Notez `rclone config reconnect icloud:` dans votre agenda avant qu'il n'expire.
- **Soyez averti quand une exécution échoue.** Si vous copiez iCloud Drive chaque nuit avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours), une session expirée arrête la sauvegarde. Les notifications par e-mail via votre propre serveur SMTP sont gratuites ; le RcloneView Email Relay (PLUS) ne nécessite aucun serveur.

## Toujours bloqué ?

1. Ouvrez **Settings** → **Embedded Rclone** et activez **Enable rclone Logging**.
2. Réglez **Log level** sur DEBUG et cliquez sur **Restart Embedded Rclone**.
3. Rouvrez le distant iCloud pour que l'erreur soit enregistrée. Pour un échec pendant la configuration, exécutez `rclone config -vv` dans le Terminal et copiez les dernières lignes.
4. Cliquez sur **Open log folder**. Retirez du texte votre identifiant Apple, les cookies et les jetons, puis publiez-le sur le [forum RcloneView](https://forum.rcloneview.com) avec votre version de rclone.

## FAQ

**Apple bloque-t-il mon compte ?** Les signalements ne vont pas dans ce sens. Les utilisateurs qui ont vérifié pouvaient se connecter à iCloud.com alors que rclone était refusé.

**J'obtiens HTTP error 302 avec `iCloud.com.cn`. Est-ce la même chose ?** Non. Cette réponse concerne les comptes de Chine continentale. En octobre 2025, un bénévole du forum a confirmé que rclone ne les prenait pas en charge.

## Ce qui est gratuit et ce qui nécessite PLUS

- Onglet Terminal, Remote Manager et mises à jour de rclone : gratuit.
- Tâches Copy, Dry Run et Job History : gratuit.
- Notifications par e-mail avec votre propre serveur SMTP : gratuit. RcloneView Email Relay : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Dès que `rclone lsd icloud:` liste vos dossiers, faites une seconde copie tant que la session est récente : [Migrer iCloud Drive vers Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone : iCloud Drive](https://rclone.org/iclouddrive/) · [journal des modifications de rclone](https://rclone.org/changelog/) · [forum rclone : iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [forum rclone : échec de connexion en v1.76.0](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**Guides associés :**

- [iCloud Drive (connexion avec la CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Utiliser le Terminal dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud « Missing PCS cookies from the request » (HTTP 423) — solution](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [Migrer iCloud Drive vers Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
