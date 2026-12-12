---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels vers votre OneDrive personnel (sans téléchargement) — pas à pas"
authors:
  - robin
description: "Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels vers votre OneDrive personnel avec RcloneView : deux distants côte à côte, un Dry run, puis un seul travail Copy. Aucun client de synchronisation."
keywords:
  - 'Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels vers votre OneDrive personnel (sans téléchargement)'
  - copier OneDrive for Business vers OneDrive personnel
  - déplacer des fichiers du OneDrive professionnel vers le OneDrive personnel
  - transférer un compte OneDrive professionnel vers un compte personnel
  - OneDrive entreprise vers OneDrive personnel sans téléchargement
  - garder mes fichiers en quittant mon emploi OneDrive
  - copier entre deux comptes OneDrive
  - rclone copy OneDrive entreprise vers personnel
  - RcloneView OneDrive deux comptes
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Vous quittez votre emploi ? Copiez vos fichiers OneDrive professionnels vers votre OneDrive personnel (sans téléchargement) — pas à pas

:::tip[Réponse rapide]

- Ajoutez votre OneDrive professionnel et votre OneDrive personnel comme deux distants dans RcloneView, vérifiez l'aperçu avec **Dry run**, puis lancez un seul **Copy** du dossier professionnel vers un dossier de votre compte personnel.
- Cinq étapes, environ 15 minutes de configuration plus la durée du transfert. Il vous faut les deux connexions Microsoft, et le compte professionnel doit encore être actif. Aucun terminal, et rien n'est enregistré sur votre disque dur.
- Les deux distants, le travail Copy, Dry run, les filtres et Folder Compare sont gratuits. Une nouvelle exécution chaque nuit jusqu'à votre dernier jour utilise Job Scheduling (PLUS).

:::

Votre préavis a commencé, et votre OneDrive professionnel contient des années de documents personnels : un CV, des certificats de formation, des notes personnelles, peut-être 300 Go. La méthode suggérée par Microsoft consiste à synchroniser les deux comptes sur votre PC et à copier de dossier à dossier, ce qui demande autant d'espace disque libre et beaucoup de patience. Voici comment copier de cloud à cloud depuis une seule fenêtre.

<!-- truncate -->

## Avant de commencer

- **Vérifiez d'abord la politique de données de votre employeur.** Ne copiez que ce qui vous appartient. La page de Microsoft indique que les documents contenant des informations confidentielles ou de la propriété intellectuelle restent la propriété de votre employeur et ne doivent pas être copiés, sauf si ses politiques ou la loi l'autorisent ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31), en décembre 2026). En cas de doute, demandez au service informatique ou aux RH.
- **Faites-le avant votre dernier jour.** Une fois le compte professionnel désactivé, RcloneView ne peut plus s'y connecter.
- **RcloneView 1.7 ou ultérieur** sous Windows, macOS ou Linux, sur un ordinateur qui peut rester allumé pendant le transfert.
- **Un compte Microsoft personnel** avec assez d'espace OneDrive libre pour ce que vous copiez.
- **Sachez comment la copie circule.** Il ne s'agit pas d'une copie côté serveur entre comptes Microsoft. RcloneView lit chaque fichier du compte professionnel et l'envoie vers le compte personnel via la connexion Internet de votre ordinateur. Les fichiers ne sont pas stockés sur votre disque, mais votre connexion transporte les données deux fois (en réception et en envoi).

## Étape 1 — Ajouter votre OneDrive professionnel comme distant

1. Dans l'onglet **Remote**, cliquez sur **+ New Remote** et choisissez **Microsoft OneDrive**.
2. Saisissez un **Remote name** comme `WorkOneDrive` (sans espaces, c'est plus net dans les noms de travaux).
3. Cliquez sur **Add Remote**. Votre navigateur ouvre la page de connexion de Microsoft.
4. Connectez-vous avec votre compte professionnel et acceptez les autorisations.

Le distant devrait maintenant s'ouvrir dans un volet de l'Explorer avec vos fichiers professionnels. Si Microsoft affiche plutôt « Need admin approval », votre locataire bloque le consentement des utilisateurs ; consultez [la solution pour « Need admin approval »](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). Le [guide Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) détaille le processus OAuth.

## Étape 2 — Ajouter votre OneDrive personnel comme second distant

1. Cliquez à nouveau sur **+ New Remote** et choisissez **Microsoft OneDrive**.
2. Nommez-le `PersonalOneDrive` et cliquez sur **Add Remote**.
3. Sur la page de connexion de Microsoft, choisissez votre compte personnel. Si le navigateur vous connecte directement au compte professionnel, choisissez d'utiliser un autre compte, ou copiez le lien de connexion dans une fenêtre de navigation privée.

Vous devriez maintenant avoir deux distants. Ouvrez le distant professionnel dans le volet de gauche et le distant personnel dans celui de droite, la même vue à deux volets que celle montrée ici avec d'autres clouds :

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView sous Windows en mode sombre avec deux volets de l'Explorer côte à côte, la liste des dossiers racine de Google Drive à gauche et celle de MEGA à droite" class="img-large img-center" />

La barre de chemin du volet de droite affiche l'espace libre de votre OneDrive personnel (« `{size} free` »). Dans le volet de gauche, faites un clic droit sur les dossiers à copier et choisissez **Get Size** pour comparer.

## Étape 3 — Créer un dossier de destination dans votre OneDrive personnel

1. Dans le volet de droite, faites un clic droit et choisissez **New Folder**.
2. Nommez-le d'après l'origine des fichiers, par exemple `From-Contoso-Work`.

Vous devriez maintenant voir le dossier vide dans votre OneDrive personnel. Garder la copie dans son propre dossier évite d'écraser quoi que ce soit dans vos fichiers personnels.

Pour quelques fichiers, vous pouvez vous arrêter ici : faites-les glisser du volet de gauche vers ce dossier. Entre distants différents, le glisser-déposer est une copie, donc les originaux professionnels restent en place ([guide File Management](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)). Pour des dossiers entiers, utilisez un travail Copy (étape 4) : il affiche d'abord un aperçu et garde une trace.

## Étape 4 — Configurer le Copy et le vérifier avec Dry run

1. Dans l'onglet **Home**, cliquez sur **Copy**.
2. Dans **Configure Storage**, choisissez le dossier professionnel comme source (par exemple `WorkOneDrive:Documents/Personal`) et `PersonalOneDrive:From-Contoso-Work` comme destination.
3. Cliquez sur **Next** pour passer à **Advanced Settings** et gardez les valeurs par défaut.
4. Cliquez sur **Next** pour passer à **Filtering Settings**. Dans les filtres personnalisés, excluez tout ce qui appartient à votre employeur, par exemple une règle de dossier comme `Clients/` (tous les dossiers `Clients`) ou un type de fichier comme `.pst`.
5. Cliquez sur **Dry run**.

L'étape **Configure Storage** ressemble à ceci. La capture a été prise dans la boîte de dialogue **Sync** avec Google Drive et MEGA ; la boîte de dialogue **Copy** comporte la même étape, avec vos deux distants OneDrive à leur place.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Étape Configure Storage de RcloneView sous Windows avec Google Drive en Source, MEGA en Destination et, en dessous, le sens de synchronisation et le texte d'avertissement" class="img-large img-center" />

Vous devriez maintenant voir l'aperçu : la liste des fichiers qui seraient copiés et le nombre de fichiers qui seraient supprimés, qui doit être zéro pour un Copy. Parcourez la liste à la recherche de tout élément confidentiel avant de continuer. Utilisez **Copy**, pas **Sync**, pour cette tâche : Sync rend la destination identique à la source et y supprime les fichiers absents de la source.

## Étape 5 — Lancer la copie

1. Dans l'aperçu Dry run, cliquez sur **Run**. Le travail exécuté est exactement celui que vous avez prévisualisé.
2. Suivez l'onglet **Transfer** en bas : progression, vitesse et nombre de fichiers.
3. Pour relancer la même copie plus tard (par exemple après un dernier rangement), enregistrez la configuration comme travail avec **Save to Jobs** et relancez-la depuis **Job Manager**. Une nouvelle exécution ignore les fichiers déjà présents et inchangés.

Vous devriez maintenant voir le transfert se terminer dans l'onglet **Transfer**, avec l'heure de fin dans **Completed at**.

<RvCta title="Copier entre deux comptes OneDrive" subtitle="Ouvrez vos OneDrive professionnel et personnel côte à côte dans RcloneView et copiez des dossiers entiers après un aperçu Dry run, sans client de synchronisation ni espace disque local." bullets={["Deux distants OneDrive dans une fenêtre", "Dry run montre chaque fichier d'abord", "Exécutions nocturnes avec Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Vérifier que cela a fonctionné

1. Dans l'onglet **Home**, cliquez sur **Compare** et comparez le dossier source professionnel avec `PersonalOneDrive:From-Contoso-Work`.
2. Activez **Show left-only files** et **Show different files**. Un résultat vide signifie que tout est arrivé ; les fichiers listés peuvent être copiés avec **Copy right**.
3. Dans **Job Manager**, cliquez sur l'icône **History** à côté du travail : l'exécution affiche **Completed** avec la taille totale et le nombre de fichiers.

Microsoft traite les copies comme de nouveaux fichiers : des informations comme « Date created » et « Modified By » ne sont pas conservées, et tout ce que vous aviez partagé depuis le compte professionnel doit être partagé à nouveau depuis votre compte personnel ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)).

## Aller plus loin

Si vous travaillez encore quelques semaines, planifiez le travail enregistré avec Job Scheduling (PLUS — inclus dans l'essai gratuit de 14 jours) pour récupérer chaque nuit les nouveaux fichiers personnels jusqu'à votre dernier jour. L'étape 4 de la boîte de dialogue du travail règle le mode **Simple**, par exemple **Every day** ; consultez [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Activez les alertes par e-mail dans Settings → **Interfaces & Notifications** avec **Own SMTP Server** (gratuit), ou avec RcloneView Email Relay (PLUS) si vous n'avez pas de serveur SMTP, pour être prévenu d'une nuit en échec.

## En cas d'échec

| Symptôme | Cause | Solution |
|---|---|---|
| « Need admin approval » dans le navigateur lors de l'ajout du distant professionnel | Votre locataire n'autorise pas les utilisateurs à consentir aux applications | Un administrateur doit approuver ; consultez [la solution d'approbation administrateur](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| Le navigateur se connecte au mauvais compte | Le navigateur est déjà connecté au compte professionnel | Choisissez l'autre compte sur la page de Microsoft, ou utilisez une fenêtre privée, puis ajoutez à nouveau le distant |
| Certains fichiers échouent et Job History affiche **Errored** avec des erreurs de longueur de chemin | Le chemin complet dans le OneDrive personnel dépasse la longueur autorisée par OneDrive | Utilisez un nom de dossier de destination plus court ; consultez [erreurs de chemin trop long OneDrive](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| L'exécution ralentit ou signale des erreurs 429 | Microsoft limite le trafic intense | Réduisez **Number of file transfers** dans **Advanced Settings** ; consultez [erreurs de limitation 429 OneDrive](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| Le distant professionnel ne se charge plus après votre dernier jour | Le compte professionnel a été désactivé | Rien à corriger de votre côté ; copiez avant de partir |

## FAQ

**Puis-je déplacer au lieu de copier, pour ne rien laisser au travail ?** Copiez d'abord et vérifiez avec Folder Compare. Supprimer des fichiers d'un compte professionnel est une décision de votre employeur, demandez donc au service informatique avant d'y supprimer quoi que ce soit.

**Puis-je plutôt copier les fichiers vers Google Drive ou une clé USB ?** Oui. Ajoutez ce distant (ou choisissez un dossier local) comme destination à l'étape 4 ; les étapes restent les mêmes.

## Ce qui est gratuit et ce qui nécessite PLUS

- Deux distants OneDrive, l'Explorer et le glisser-déposer : gratuit.
- Travail Copy avec Dry run, filtres et Job History : gratuit.
- Folder Compare : gratuit.
- Notifications par e-mail avec votre propre serveur SMTP : gratuit. RcloneView Email Relay : PLUS.
- Job Scheduling : PLUS.

Les fonctions PLUS sont incluses dans l'essai gratuit de 14 jours. Consultez les [tarifs](https://rcloneview.com/src/pricing.html).

## Étape suivante

Enregistrez la copie comme travail et découvrez le reste de la boîte de dialogue dans [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Télécharger RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratuit sous Windows, macOS et Linux.

**Sources :** [Microsoft Support : copier, transférer ou importer des fichiers vers votre OneDrive personnel](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**Guides associés :**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Corriger les erreurs de chemin trop long OneDrive](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [Notifications de travaux par e-mail SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
