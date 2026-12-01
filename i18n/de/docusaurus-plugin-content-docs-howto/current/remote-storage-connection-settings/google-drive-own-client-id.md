---
sidebar_position: 13
description: Erstellen Sie in der Google Cloud Console eine eigene OAuth-Client-ID für Google Drive und tragen Sie sie in RcloneView ein, damit Ihr Google-Drive-Remote nicht mehr die gemeinsame Client-ID von rclone verwendet.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Eigene Google-Drive-Client-ID verwenden

Wenn ein Google-Drive-Remote keine `client_id` hat, meldet sich rclone mit der **gemeinsamen Client-ID von rclone** an. Das Anfragelimit dieser Client-ID teilen sich viele rclone-Nutzer, daher kann ein Remote, das sie verwendet, langsam sein oder mit **403**-Fehlern fehlschlagen. Laut der rclone-Dokumentation wird die gemeinsame Client-ID außerdem abgeschaltet und funktioniert im Laufe des Jahres 2026 nicht mehr.

Ist `client_id` leer, zeigt RcloneView in den Dialogen **Add Google Drive** und **Edit Remote** diesen Hinweis:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Diese Anleitung zeigt, wie Sie eine eigene Client-ID und ein Client-Secret erstellen, sie in RcloneView eintragen und sich erneut anmelden.

---

## Schritt 1: Client-ID in der Google Cloud Console erstellen

Diese Schritte folgen der rclone-Anleitung [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (die Seite, die der Link **How to create your own client ID** öffnet). Google ändert seine Konsole gelegentlich; wenn eine Bezeichnung unten nicht mit Ihrer Ansicht übereinstimmt, sehen Sie in der rclone-Anleitung nach.

1. Melden Sie sich bei der [Google API Console](https://console.developers.google.com/) an. Jedes Google-Konto funktioniert; es muss nicht das Konto sein, dem das zu verbindende Google Drive gehört.
2. Wählen Sie ein Projekt aus oder erstellen Sie ein neues.
3. Suchen Sie unter **ENABLE APIS AND SERVICES** nach „Drive“ und aktivieren Sie die **Google Drive API**.
4. Klicken Sie im linken Bereich auf **Credentials** (nicht auf **Create credentials**, das öffnet einen Assistenten).
5. Wenn Sie noch keinen OAuth-Zustimmungsbildschirm konfiguriert haben, klicken Sie auf **CONFIGURE CONSENT SCREEN** und dann auf **Get started**:
   - Geben Sie einen **Application name** (z. B. `rclone`) und eine **User Support Email** (Ihre eigene E-Mail-Adresse genügt) ein.
   - Wählen Sie unter **Audience** die Option **External**. (Google-Workspace-Nutzer können stattdessen **Internal** wählen; dann ist die Nutzung auf Personen in Ihrer Organisation beschränkt.)
   - Geben Sie Ihre Kontaktdaten ein, stimmen Sie den Bedingungen zu und klicken Sie auf **Create**.
6. Fügen Sie die Bereiche (Scopes) hinzu. Klicken Sie im linken Bereich auf **Data Access**, dann auf **Add or remove scopes**, fügen Sie diese drei Bereiche hinzu (oder fügen Sie sie unter **Manually add scopes** ein) und klicken Sie auf **Save**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. Klicken Sie auf **Audience**, dann auf **+ Add users**, fügen Sie sich selbst als Testnutzer hinzu und speichern Sie.
8. Gehen Sie zu **Overview**, klicken Sie auf **Create OAuth client**, wählen Sie den Anwendungstyp **Desktop app** und klicken Sie auf **Create**. Der Standardname ist in Ordnung.
9. Google zeigt eine **Client-ID** und ein **Client-Secret** an. Kopieren Sie beide und bewahren Sie sie sicher auf.
10. Wenn Sie **External** gewählt haben, gehen Sie zu **Audience** und klicken Sie auf **PUBLISH APP**. Ist die Schaltfläche ausgegraut, verlangt Google zuerst eine Startseite und einen Link zur Datenschutzerklärung unter **Branding**; Details finden Sie in der rclone-Anleitung. Wenn Sie **Internal** gewählt haben, können Sie diesen Schritt überspringen.

:::tip Testing oder veröffentlicht
Sie können die App im Status **Testing** belassen, dann läuft Googles Anmeldefreigabe jedoch nach etwa einer Woche ab und Sie müssen sich erneut anmelden. Wenn Sie die App veröffentlichen, entfällt das. Für die private Nutzung verlangt Google keine App-Überprüfung (Verification); Sie sehen bei der Anmeldung lediglich eine „unverified app“-Warnung, die Sie bestätigen können.
:::

---

## Schritt 2: Client-ID in RcloneView eintragen

### Für ein neues Google-Drive-Remote

1. Klicken Sie im Menü **Remote** auf **`+ New Remote`** und wählen Sie **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Geben Sie einen **Remote name** ein.
3. Klicken Sie auf **`Show advanced options`**. Die Felder `client_id` und `client_secret` befinden sich in den erweiterten Optionen.
4. Fügen Sie Ihre Client-ID in **`client_id`** und Ihr Client-Secret in **`client_secret`** ein.
5. Klicken Sie auf **`Add Remote`**. Ihr Browser öffnet die Google-Anmeldeseite. Melden Sie sich an und erlauben Sie den Zugriff; danach wird das Remote hinzugefügt.

### Für ein bestehendes Google-Drive-Remote

1. Öffnen Sie den Dialog **Edit Remote** des Remotes: Klicken Sie auf das **Zahnradsymbol** oben rechts im Explorer-Bereich, der das Remote anzeigt, oder auf **Edit** auf der Karte des Remotes im **Remote Manager**. Siehe [Remote-Einstellungen bearbeiten](/howto/rcloneview-basic/remote-manager#remote-einstellungen-bearbeiten).
2. Klicken Sie auf **`Show advanced options`**.
3. Fügen Sie Ihre Client-ID in **`client_id`** und Ihr Client-Secret in **`client_secret`** ein.
4. Klicken Sie auf **`Save`**.

---

## Schritt 3: Erneut anmelden

Eine Google-Anmeldung, die mit der gemeinsamen Client-ID erfolgt ist, gilt nicht für Ihre eigene Client-ID. Das Remote muss sich daher mit der neuen ID erneut anmelden.

- Wenn Sie ein bestehendes Google-Drive-Remote speichern, erneuert rclone die Anmeldung, und Ihr Browser öffnet die Google-Anmeldeseite, wie beim ersten Hinzufügen des Remotes. Melden Sie sich mit dem Konto an, dem das Google Drive gehört, und erlauben Sie den Zugriff.
- Wenn eine „unverified app“-Warnung erscheint, bezieht sie sich auf die App, die Sie in Schritt 1 erstellt haben. Sie können sie bestätigen.
- Schlägt das Remote nach dem Speichern weiterhin fehl, fügen Sie ein neues Google-Drive-Remote mit derselben Client-ID und demselben Client-Secret hinzu (siehe „Für ein neues Google-Drive-Remote“ in Schritt 2) und löschen Sie danach das alte Remote im **Remote Manager**.

Sobald `client_id` einen Wert hat, erscheint der Hinweis zur gemeinsamen Client-ID im Dialog nicht mehr.

:::note Google Photos
Auch Google-Photos-Remotes benötigen eine eigene Client-ID, allerdings mit einem anderen Ablauf (die Photos Library API und ihre Bereiche). Siehe die rclone-Anleitung [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id).
:::

:::info Externes rclone
Diese Anleitung setzt das integrierte rclone von RcloneView voraus, das für die Anmeldung einen Browser auf Ihrem Computer öffnen kann. Für ein rclone auf einem Server ohne Browser siehe [Google Drive zu externem Rclone auf AWS EC2 hinzufügen](/howto/remote-storage-connection-settings/ec2-google-drive-connection).
:::

---

## Verwandte Anleitungen

- [Automatische Anmeldung (OneDrive, Box ...)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [Remote-Einstellungen bearbeiten](/howto/rcloneview-basic/remote-manager#remote-einstellungen-bearbeiten)
- [Google Shared Drive (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
