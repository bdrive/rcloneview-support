---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — solution pour rclone et RcloneView"
authors:
  - casey
description: "Corrigez l'erreur iCloud \"Missing PCS cookies from the request\" (HTTP 423) dans rclone et RcloneView : accès web, approbation de la protection avancée des données et reconnexion propre."
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) solution'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud erreur HTTP 423 Locked
  - rclone iclouddrive erreur requestPCS
  - iCloud protection avancée des données rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - le distant iCloud Drive ne fonctionne pas dans RcloneView
  - rclone iCloud réinitialiser trust_token cookies
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — solution pour rclone et RcloneView

:::tip[Réponse rapide]

- Apple a refusé de remettre à rclone les clés supplémentaires dont il a besoin pour lire iCloud Drive. Activez **Access iCloud Data on the Web**, approuvez la demande sur votre iPhone, puis lancez `rclone config reconnect` sur le distant. Si cela échoue, supprimez le distant et recréez-le.
- Jusqu'à cinq étapes dans l'onglet **Terminal** de RcloneView, avec votre iPhone à portée de main. Les changements de réglages Apple peuvent mettre des heures à s'appliquer.
- Chaque étape ici est gratuite. Les exécutions planifiées (PLUS) et RcloneView Email Relay (PLUS) font partie de l'essai gratuit de 14 jours.

:::

Vous avez terminé `rclone config` pour iCloud Drive, le code 2FA a été accepté et le distant apparaît dans RcloneView. Puis le premier listage échoue avec `HTTP error 423 (423 Locked)` et `"errorReason":"Missing PCS cookies from the request"`. Certaines personnes la voient alors qu'elles sont sûres que la protection avancée des données est désactivée. Voici ce que signifie le message et comment le faire disparaître.

<!-- truncate -->

## Ce que signifie « Missing PCS cookies from the request »

La connexion 2FA donne une session à rclone. Lire les fichiers d'iCloud Drive nécessite aussi des cookies PCS d'Apple. Si la protection avancée des données (ADP) est activée, rclone demande ces cookies après la 2FA, et Apple peut exiger que vous l'approuviez d'abord sur un appareil de confiance. Si les cookies n'arrivent jamais, chaque requête reçoit la réponse HTTP 423 « Locked ». La documentation de rclone le formule ainsi : l'erreur, ou une erreur `requestPCS:`, signifie « the ADP approval flow did not complete successfully » ([rclone : dépannage iCloud Drive](https://rclone.org/iclouddrive/#troubleshooting), en décembre 2026).

Côté Apple : avec ADP activée, l'accès à vos données via iCloud.com est désactivé par défaut, et vous devez l'activer ([Apple : présentation de la sécurité des données iCloud](https://support.apple.com/en-us/102651), en décembre 2026).

Dans RcloneView, elle apparaît quand vous ouvrez le distant iCloud Drive dans un volet de l'Explorer, ou quand une tâche qui le lit se termine en **Errored** dans Job History. Dans l'onglet **Terminal**, `rclone lsd icloud:` affiche le message complet.

Gardez à l'esprit qu'iCloud Drive est un backend expérimental dans rclone (Tier 4, [rclone support tiers](https://rclone.org/tiers/)). Il peut cesser de fonctionner ou changer quand Apple modifie son service, et RcloneView n'a pas de formulaire pour lui : le distant se crée avec `rclone config`.

## Causes et solutions

| Cause | Comment vérifier | Solution |
|---|---|---|
| **Access iCloud Data on the Web** est désactivé | iPhone : Réglages > [votre nom] (Compte Apple) > iCloud | L'activer (étape 2) |
| ADP est activée et l'approbation sur l'appareil de confiance a été manquée | L'erreur est apparue juste après la configuration ; aucune demande d'approbation n'a été acceptée sur l'iPhone ou le Mac | Se reconnecter et approuver la demande (étape 3) |
| Le distant a gardé des cookies ou un jeton de confiance périmés | Les étapes 2 et 3 sont faites mais l'erreur persiste | Supprimer et recréer le distant (étape 4) |
| Apple n'a pas encore appliqué un réglage modifié | Vous avez modifié l'accès web ou ADP au cours du dernier jour | Attendre, puis refaire l'étape 3 ou 4 (étape 5) |
| Vous utilisez un ancien rclone | `rclone version` dans le Terminal ; un ancien rclone externe dans **Rclone Connections** | Utiliser le rclone intégré, ou mettre à jour l'externe |

Les conseils sur ADP ont changé avec le temps. En janvier 2025, l'auteur de rclone a répondu sur le forum qu'ADP n'était pas prise en charge et devait être désactivée ([forum rclone](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)). La documentation actuelle de rclone indique qu'ADP est prise en charge avec l'étape d'approbation. Essayez d'abord la voie de l'approbation ; désactiver ADP est la solution de repli.

## Corriger étape par étape

### Étape 1 — Confirmer qu'il s'agit de l'erreur PCS

1. Dans RcloneView, cliquez sur l'onglet **Terminal** en bas.
2. Lancez `rclone listremotes` pour voir le nom exact du distant.
3. Lancez `rclone lsd icloud:` (avec le nom de votre distant).

Vous devriez maintenant voir soit vos dossiers iCloud Drive (rien à corriger), soit le message `423 Locked` / `Missing PCS cookies from the request`. Toute autre erreur, comme un mauvais mot de passe, relève de [Corriger les erreurs de synchronisation iCloud Drive](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview). Le [guide du Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview) présente l'onglet lui-même.

### Étape 2 — Activer l'accès web aux données iCloud

1. Sur votre iPhone, ouvrez **Réglages** et touchez votre nom.
2. Touchez **iCloud**.
3. Activez **Access iCloud Data on the Web**.

Vous devriez maintenant voir l'interrupteur activé. Avec ADP activée, il est désactivé par défaut : vérifiez-le même si vous n'y avez jamais touché.

### Étape 3 — Voie A : se reconnecter et approuver sur l'appareil

1. Gardez votre iPhone (ou un autre appareil Apple de confiance) déverrouillé à côté de vous.
2. Dans le Terminal, lancez :

```
rclone config reconnect icloud:
```

3. Saisissez le code 2FA quand rclone demande `config_2fa`. Tapez `sms` à la place si vous voulez le code par SMS.
4. Si une demande d'approbation apparaît sur l'iPhone ou le Mac, approuvez-la.
5. Relancez `rclone lsd icloud:`.

Vous devriez maintenant voir vos dossiers iCloud Drive de premier niveau. Si le 423 persiste, passez à l'étape 4.

### Étape 4 — Voie B : recréer le distant avec une connexion propre

La documentation de rclone indique qu'un état d'authentification périmé peut survivre à une reconnexion. Videz les champs `cookies` et `trust_token`, ou supprimez et recréez le distant. Le recréer est le plus simple :

1. Dans l'onglet **Remote**, ouvrez **Remote Manager** et supprimez le distant iCloud. Vos fichiers dans iCloud ne sont pas touchés.
2. Dans le Terminal, lancez `rclone config` et choisissez `n` pour un nouveau distant.
3. Utilisez le **même nom** qu'avant (par exemple `icloud`), pour que les tâches enregistrées le retrouvent.
4. À `Storage>`, tapez `iclouddrive`. Laissez `service` sur sa valeur par défaut `drive`. Saisissez votre identifiant Apple et votre mot de passe habituel (rclone n'accepte pas les mots de passe pour app).
5. Saisissez le code 2FA, approuvez toute demande sur votre appareil et confirmez avec `y`.

Vous devriez maintenant revoir le distant dans **Remote Manager**, et `rclone lsd icloud:` liste vos dossiers. Le [guide iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) montre chaque question de `rclone config`.

Si vous essayez **New Remote** pour cela, RcloneView pour macOS (1.7.7) affiche la boîte de dialogue ci-dessous. iCloud Drive se configure plutôt dans le Terminal.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="Boîte de dialogue Add iCloud Drive de RcloneView pour macOS au-dessus de la liste des fournisseurs de New Remote, indiquant qu'iclouddrive ne peut être ajouté que via l'interface en ligne de commande, avec les boutons Use CLI instead et Cancel" class="img-large img-center" />

### Étape 5 — Voie C : laisser du temps à Apple, ou désactiver ADP

1. Si vous venez de modifier **Access iCloud Data on the Web** ou ADP, attendez. L'auteur de rclone a indiqué que le changement « may not take effect immediately », parfois quelques heures ou un jour, et a conseillé de vider la configuration et de se reconnecter jusqu'à ce que cela fonctionne ([réponse sur le forum](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)).
2. Si les voies A et B échouent toujours avec ADP activée, vous pouvez désactiver ADP sur l'iPhone (Réglages > [votre nom] > iCloud > **Advanced Data Protection**) et refaire l'étape 4. ADP étend le chiffrement de bout en bout à davantage de vos données iCloud ([Apple](https://support.apple.com/en-us/102651)) : décidez si vous acceptez ce compromis avant de le changer.

Un utilisateur du forum rclone a signalé le même 423 avec ADP déjà désactivée et l'accès web activé ([fil](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)). Dans ce cas, il reste les étapes 4 et 5 (distant propre, puis du temps).

## Confirmer que c'est corrigé

1. Dans le Terminal, `rclone lsd icloud:` liste vos dossiers sans 423.
2. Ouvrez le distant iCloud dans un volet de l'Explorer et ouvrez deux ou trois dossiers.
3. Lancez la tâche qui avait échoué. Ouvrez **Job Manager**, cliquez sur l'icône **History** à côté et vérifiez que la nouvelle exécution affiche **Completed**.

<RvCta title="Reconnecter iCloud Drive sans quitter l'application" subtitle="RcloneView lance rclone config reconnect dans son propre Terminal, et son Explorer et Job History montrent aussitôt si iCloud Drive répond de nouveau." bullets={["Terminal intégré avec le rclone fourni", "Job History marque Errored les exécutions échouées", "Tâches planifiées avec alertes e-mail (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Éviter que cela se reproduise

- **Laissez l'accès web activé.** Désactiver **Access iCloud Data on the Web** plus tard peut faire revenir l'erreur.
- **Prévoyez une reconnexion mensuelle.** Selon la [documentation de rclone](https://rclone.org/iclouddrive/), le jeton de confiance iCloud est valable 30 jours (en décembre 2026) ; ensuite, relancez `rclone config reconnect icloud:`.
- **Prévisualisez d'abord.** Un **Dry run** gratuit de la tâche liste les fichiers d'iCloud avant toute copie, donc une connexion cassée se voit avant l'exécution réelle.
- **Soyez prévenu le jour même.** Les notifications par e-mail via votre propre serveur SMTP sont gratuites. RcloneView Email Relay (PLUS — inclus dans l'essai gratuit de 14 jours) les envoie sans serveur SMTP. Si la tâche tourne la nuit avec Job Scheduling (PLUS), l'e-mail vous indique que le distant iCloud demande votre attention avant l'exécution suivante.

## Toujours bloqué ?

1. Ouvrez Settings → **Embedded Rclone** et activez **Enable rclone Logging**.
2. Réglez **Log level** sur DEBUG et cliquez sur **Restart Embedded Rclone**.
3. Relancez `rclone lsd icloud:` ou la tâche qui échoue.
4. Cliquez sur **Open log folder**, puis envoyez le journal (sans votre identifiant Apple) à rcloneview@bdrive.com ou publiez-le sur le [forum RcloneView](https://forum.rcloneview.com).

## FAQ

**Mes données iCloud sont-elles en danger si je supprime le distant ?** Non. Supprimer un distant dans Remote Manager ne retire que les paramètres de connexion.

**Cela s'applique-t-il aussi à iCloud Photos ?** Dans RcloneView, iCloud Photos est un distant Beta distinct et en lecture seule. Cet article traite du distant `iclouddrive` pour iCloud Drive.

**Puis-je utiliser un mot de passe pour app pour éviter cela ?** Non. La documentation de rclone indique que seul votre mot de passe habituel de l'identifiant Apple avec la 2FA fonctionne.

## Ce qui est gratuit et ce qui nécessite PLUS

- L'onglet Terminal, Remote Manager et la reconnexion du distant : gratuits.
- Dry Run, Job History et la journalisation rclone : gratuits.
- Notifications par e-mail avec votre propre serveur SMTP : gratuites. RcloneView Email Relay : PLUS.
- Job Scheduling : PLUS.

Les fonctionnalités PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois qu'iCloud Drive répond de nouveau, reprenez la tâche commencée, par exemple sortir les fichiers avec [Migrer iCloud Drive vers Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple : présentation de la sécurité des données iCloud](https://support.apple.com/en-us/102651) · [forum rclone : HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**Guides associés :**

- [iCloud Drive (connexion via la CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Utiliser le Terminal dans RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [Migrer iCloud Drive vers Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [Notifications de tâches par e-mail SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Prévisualiser une synchronisation avec Dry Run avant le transfert](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
