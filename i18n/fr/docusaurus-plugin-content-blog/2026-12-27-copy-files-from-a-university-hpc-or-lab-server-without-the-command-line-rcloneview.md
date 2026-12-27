---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "Copier des fichiers depuis le cluster HPC de votre université ou un serveur de labo sans ligne de commande — avec RcloneView"
authors:
  - morgan
description: "Copiez des fichiers d'un cluster HPC universitaire ou d'un serveur de labo vers votre portable ou OneDrive avec RcloneView : SFTP ou SMB, clé SSH, glisser-déposer."
keywords:
  - copier des fichiers depuis le cluster HPC de votre université ou un serveur de labo sans ligne de commande
  - télécharger des fichiers d'un cluster HPC vers un portable
  - transfert de fichiers HPC avec interface graphique
  - client SFTP pour chercheurs
  - copier les fichiers d'un serveur de labo vers OneDrive
  - connexion SFTP par clé SSH avec interface graphique
  - nœud de transfert de données de cluster SFTP
  - copie de fichiers d'un partage SMB de labo
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copier des fichiers depuis le cluster HPC de votre université ou un serveur de labo sans ligne de commande — avec RcloneView

:::tip[Réponse rapide]

- Ajoutez le nœud de transfert de fichiers du cluster à RcloneView comme distant SFTP (ou un partage de labo en SMB), ouvrez-le à côté de votre disque ou de OneDrive et faites glisser les résultats.
- Quatre étapes. À préparer : le nom d'hôte de transfert, le port, votre nom d'utilisateur et une clé SSH enregistrée auprès du cluster. La copie elle-même ne demande aucun terminal.
- La connexion, la navigation, l'aperçu et le glisser-déposer sont gratuits. Pour répéter la copie de façon planifiée, il faut Job Scheduling (PLUS).

:::

Votre calcul s'est terminé dans la nuit et 40 Go de résultats attendent dans un dossier du cluster. Il vous faut les graphiques sur votre portable avant la réunion de groupe, et les sorties brutes dans le OneDrive de l'université. Le guide du cluster répond par `scp` et `rsync`, mais vous préférez voir les deux dossiers et faire glisser.

<!-- truncate -->

## Avant de commencer

- **L'hôte de transfert, pas le nœud de connexion.** De nombreux clusters ont des machines distinctes pour déplacer les fichiers. Le centre de calcul pour la recherche de l'USC, par exemple, demande à ses utilisateurs de se connecter à `hpc-transfer1.usc.edu` ou `hpc-transfer2.usc.edu` ([guide du CARC](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui), en décembre 2026). Cherchez « transferring data » dans le guide de votre cluster et notez l'hôte et le port.
- **Une clé SSH acceptée par le cluster.** Le guide de votre cluster explique comment en créer une et l'enregistrer. Cela se fait en général une seule fois et peut nécessiter une commande.
- **Un accès VPN,** si le serveur n'est pas joignable hors du campus.
- **L'autorisation de déplacer les données.** Le guide de l'USC demande d'exclure autant que possible les informations confidentielles. Vérifiez les règles applicables à vos données avant de les mettre sur un portable ou dans un cloud.
- **RcloneView 1.7 ou ultérieur** sur votre ordinateur Windows, macOS ou Linux. C'est une application de bureau qui se connecte au cluster de l'extérieur : rien n'est installé sur le cluster.

### Mot de passe, clé ou Duo ?

Utilisez une clé si vous le pouvez. Certains clusters demandent un second facteur comme Duo à chaque connexion. Un outil de transfert peut ouvrir plusieurs connexions, et une invite interactive peut ne jamais vous parvenir. Le guide de l'USC indique que Duo y est obligatoire ; vérifiez donc si votre cluster propose la connexion par clé pour SFTP et s'il affiche encore une invite ensuite.

## Étape 1 — Ajouter le serveur comme distant

**Pour un cluster ou un serveur de labo Linux (SFTP) :**

1. Dans l'onglet **Remote**, cliquez sur **+ New Remote** et choisissez **SFTP**.
2. **Remote name:** un nom que vous reconnaîtrez, comme `Cluster`.
3. **host:** le nœud de transfert, par exemple `transfer.hpc.example.edu`. **port:** `22`, sauf indication contraire dans votre guide.
4. **user:** votre nom d'utilisateur sur le cluster. Il peut être différent de votre adresse e-mail.
5. Laissez **pass** vide. Cliquez sur **Show advanced options** et saisissez le chemin de votre clé privée dans `key_file`, par exemple `C:\Users\you\.ssh\id_ed25519` ou `~/.ssh/id_ed25519`. Choisissez la clé privée, pas le fichier `.pub`.
6. Cliquez sur **Add Remote**.

Si votre clé a une phrase secrète : en décembre 2026, la [page SFTP de rclone](https://rclone.org/sftp/) indique qu'une clé protégée par une phrase secrète au format OpenSSH récent ne peut être chargée que par un ssh-agent. Dans ce cas, chargez la clé dans l'agent de votre ordinateur et laissez `key_file` et **pass** vides.

**Pour un partage de labo de type Windows (SMB) :**

1. Cliquez sur **+ New Remote** et choisissez **SMB / CIFS**.
2. Renseignez **host**, **user** et **pass**. Laissez **port** à `445`.
3. Remplacez `WORKGROUP` dans **domain** par le domaine de votre université si le service informatique vous en a donné un.
4. Cliquez sur **Add Remote**.

Le serveur devrait maintenant s'ouvrir dans un volet de l'Explorer. Un distant SFTP démarre dans votre répertoire personnel ; un distant SMB démarre sur la liste de ses partages. Le [guide SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) décrit les champs de base.

## Étape 2 — Ouvrir l'emplacement de destination

1. Gardez le serveur dans le volet droit et allez dans votre dossier de résultats.
2. **Vers votre ordinateur :** dans le volet gauche, ouvrez l'onglet **Local Disk** et choisissez un dossier.
3. **Vers OneDrive :** dans le volet gauche, cliquez sur **+**, puis sur **New Remote**, et choisissez **Microsoft OneDrive**. Saisissez un nom et cliquez sur **Add Remote**. Une fenêtre de navigateur s'ouvre ; connectez-vous avec votre compte universitaire.
4. Créez un dossier pour cette exécution : faites un clic droit et choisissez **New Folder**.

Vous devriez maintenant voir les deux emplacements côte à côte, avec l'espace libre en haut d'un volet lorsque le stockage le communique.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView sous Windows avec deux volets Explorer : un dossier Google Drive de 12 photos à gauche et un dossier de serveur SFTP de 6 photos à droite, chacun avec une arborescence et l'espace libre" class="img-large img-center" />

La capture utilise un serveur SFTP de démonstration et Google Drive. Un cluster et OneDrive occupent les deux mêmes volets.

Si OneDrive affiche un message d'approbation au lieu de vous connecter, votre université restreint les applications externes : voir [« Need admin approval » lors de la connexion à OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview).

## Étape 3 — Prévisualiser et sélectionner

1. Cliquez sur une image ou un PDF dans le volet du serveur. Un aperçu s'ouvre à côté de la liste, pour les fichiers jusqu'à 50 Mo.
2. Sélectionnez les fichiers à copier. **Ctrl + Click** choisit des fichiers un par un et **Shift + Click** une plage.
3. Pour un dossier entier, faites un clic droit dessus et choisissez **Get Size** avant d'y consacrer le disque de votre portable.

Votre sélection devrait maintenant être cochée dans la liste.

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView avec une image sélectionnée sur un serveur SFTP et son aperçu ouvert au bord droit de la fenêtre" class="img-large img-center" />

## Étape 4 — Faire glisser les fichiers

1. Faites glisser la sélection du volet du serveur vers le volet de destination.
2. Confirmez la copie si une fenêtre le demande.
3. Suivez-la dans l'onglet **Transfer**, en bas.

Entre deux distants différents, le glissement **copie** et les originaux restent sur le serveur. À l'intérieur d'un même distant, il **déplace** les fichiers : soyez prudent lorsque les deux volets affichent le cluster.

Vous devriez maintenant voir une entrée **Copy** dans l'onglet **Transfer**, avec une ligne par fichier.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView après une copie par glisser-déposer : les deux volets affichent 12 fichiers, et l'onglet Transfer contient une tâche Copy marquée Success à 100 % avec une ligne par fichier" class="img-large img-center" />

La capture montre l'autre sens, de Google Drive vers le serveur de démonstration. Cela fonctionne de la même façon : faites glisser des fichiers d'entrée ou des scripts de votre ordinateur vers le volet du serveur.

Quand vous copiez du cluster vers OneDrive, c'est votre ordinateur qui travaille. Gardez-le allumé, et connecté au VPN si nécessaire, jusqu'à la fin de la copie.

## Vérifier que tout a fonctionné

1. L'onglet **Transfer** devrait afficher **Success** et 100 %. Le filtre **Failed/Canceled** devrait être vide.
2. Comparez le nombre de fichiers et la taille totale au bas des deux volets.
3. Pour un gros dossier, ouvrez le même dossier des deux côtés et cliquez sur **Compare** dans l'onglet **Home**. **Show left-only files** et **Show right-only files** listent ce qui manque d'un côté ([Comparer le contenu des dossiers](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
4. Faites-le avant de nettoyer l'espace temporaire (scratch) du cluster.

<RvCta title="Votre cluster et votre portable, côte à côte" subtitle="Connectez un nœud de transfert en SFTP, prévisualisez les résultats et faites-les glisser vers votre disque ou OneDrive." bullets={["Connexion par clé SSH depuis un formulaire", "Glisser-déposer entre serveurs et clouds", "Gratuit sous Windows, macOS et Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Aller plus loin

Si de nouveaux résultats arrivent chaque jour dans le même dossier, enregistrez la copie comme tâche. Ouvrez les deux dossiers, cliquez sur **Copy** dans l'onglet **Home**, nommez la tâche et cliquez sur **Save to Jobs**. Vous pouvez la lancer à la main gratuitement, et les fichiers déjà présents et inchangés sont ignorés.

Pour qu'elle s'exécute sans vous, ajoutez **Job Scheduling** (PLUS — inclus dans l'essai gratuit de 14 jours) à l'étape de planification de la tâche. RcloneView doit être en cours d'exécution à ce moment-là et la connexion doit fonctionner sans invite, une raison de plus d'utiliser une clé. Si vos scripts écrasent des fichiers du même nom, **Keep old versions** (PLUS) déplace la copie précédente dans un dossier daté au lieu de la remplacer.

Vérifiez que votre cluster autorise les transferts sans surveillance avant de planifier quoi que ce soit.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| **Sign-in failed**, avec « ssh: unable to authenticate » et « no supported methods remain » | Nom d'utilisateur ou mot de passe erroné, clé non enregistrée, ou serveur qui exige un second facteur | Cliquez sur **Edit Remote** et vérifiez `user` et `key_file`. Si le cluster exige Duo, demandez à son support un accès SFTP par clé ([autres solutions pour les clés](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)) |
| La connexion expire | Vous êtes hors campus sans le VPN, ou l'hôte ou le port est incorrect | Connectez le VPN et utilisez le nœud de transfert documenté ([solutions aux délais d'attente](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)) |
| La clé fonctionne ailleurs, mais pas ici | Elle a une phrase secrète et utilise le format OpenSSH récent | Chargez-la dans un ssh-agent et laissez `key_file` vide |
| Vous voyez votre dossier personnel, mais pas celui du projet | Les espaces de projet et temporaires se trouvent souvent hors de votre répertoire personnel | Demandez le chemin complet et saisissez-le dans la Path Bar ; s'il ne s'ouvre pas, demandez au support un lien dans votre dossier personnel |
| Quelques fichiers échouent, les autres arrivent | Votre compte ne peut pas les lire sur le serveur | Demandez l'accès en lecture au propriétaire, puis copiez à nouveau ces fichiers |

RcloneView 1.6 et ultérieur vérifie un mot de passe une seule fois et s'arrête lorsque le serveur le refuse. Il ne réessaie pas en boucle : une faute de frappe n'épuise donc pas vos tentatives et ne verrouille pas le compte. Corrigez la saisie avant de cliquer sur **Retry**.

## FAQ

**Puis-je plutôt installer RcloneView sur le cluster ?** Non. C'est une application de bureau qui a besoin d'un écran. Exécutez-la sur votre propre ordinateur et connectez-vous.

**Vérifie-t-il que je parle au vrai serveur ?** Pas par défaut. rclone ne valide pas la clé d'hôte du serveur, sauf si vous définissez son option `known_hosts_file`, comme l'explique [sa documentation](https://rclone.org/sftp/). Définissez-la si votre politique de sécurité l'exige.

**Puis-je copier directement d'un serveur à un autre ?** Oui. Ouvrez chacun comme distant et faites glisser d'un volet à l'autre. Les données passent par votre ordinateur.

## Ce qui est gratuit et ce qui nécessite PLUS

- Distants SFTP, SMB et OneDrive : gratuit
- Explorer, aperçu des fichiers et glisser-déposer : gratuit
- Folder Compare et tâches Copy lancées à la main : gratuit
- Job Scheduling : PLUS
- Keep old versions : PLUS

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Voir les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Une fois les résultats sortis du cluster, donnez-leur un second emplacement : [sauvegarder les données de recherche hors site et les vérifier avec des sommes de contrôle](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [USC CARC : transférer des données avec une interface graphique](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [Backend SFTP de rclone](https://rclone.org/sftp/) · [Backend SMB de rclone](https://rclone.org/smb/)

---

**Guides associés :**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Gestion des fichiers avec RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Sauvegarder les données de recherche hors site sur S3 ou Backblaze B2 et vérifier chaque fichier avec des sommes de contrôle](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy, Sync ou Move : lequel supprime des fichiers ?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
