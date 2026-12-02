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

Wenn ein Google-Drive-Remote keine `client_id` hat, meldet sich rclone mit der **gemeinsamen Client-ID von rclone** an. Das Anfragelimit dieser Client-ID teilen sich viele rclone-Nutzer, daher kann ein Remote, das sie verwendet, langsam sein oder mit **403**-Fehlern fehlschlagen. Laut der rclone-Dokumentation wird die gemeinsame Client-ID abgeschaltet, und am 26. November 2026 [kündigte der Autor von rclone im rclone-Forum an](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28), dass Google sie beibehält, aber ab dem 1. April 2027 stark drosselt.

Ist `client_id` leer, zeigt RcloneView in den Dialogen **Add Google Drive** und **Edit Remote** diesen Hinweis:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Diese Anleitung zeigt, wie Sie in der Google Cloud Console eine eigene Client-ID und ein Client-Secret erstellen, sie in RcloneView eintragen und sich erneut anmelden. Die Schritte 1 bis 5 erledigen Sie in der Google Cloud Console, die Schritte 6 und 7 in RcloneView.

Lieber ansehen? Dieses 3-minütige Video zeigt jeden der folgenden Schritte, mit englischen Untertiteln.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

Diese Schritte folgen der rclone-Anleitung [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (die Seite, die der Link **How to create your own client ID** öffnet) und entsprechen der Google Cloud Console mit Stand Dezember 2026. Google ändert seine Konsole gelegentlich; wenn eine Bezeichnung unten nicht mit Ihrer Ansicht übereinstimmt, sehen Sie in der rclone-Anleitung nach.

---

## Schritt 1: Projekt erstellen und die Google Drive API aktivieren

1. Melden Sie sich bei der [Google Cloud Console](https://console.cloud.google.com/) an. Jedes Google-Konto funktioniert; es muss nicht das Konto sein, dem das zu verbindende Google Drive gehört.
2. Öffnen Sie die Projektauswahl oben auf der Seite und erstellen Sie ein neues Projekt (oder wählen Sie ein vorhandenes aus). Geben Sie einen **Project name** ein (z. B. `rcloneview-client-id`) und klicken Sie auf **Create**. Wenn Sie mit einem Google-Workspace-Konto angemeldet sind, wird zusätzlich das Feld **Organization** mit der Domain Ihrer Organisation angezeigt (der Screenshot unten wurde mit einem Workspace-Konto aufgenommen); lassen Sie es unverändert. Bei einem privaten Google-Konto (Gmail) gibt es kein Feld **Organization**; unter **Location** steht **No organization**, und auch das lassen Sie unverändert.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-new-project.png" alt="Google Cloud New Project page with the project name rcloneview-client-id and the Create button" class="img-large img-center" />

3. Vergewissern Sie sich, dass oben auf der Seite das neue Projekt ausgewählt ist. Suchen Sie in der Suchleiste nach **Google Drive API**, öffnen Sie sie und klicken Sie auf **Enable**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

---

## Schritt 2: OAuth-Zustimmungsbildschirm konfigurieren

1. Gehen Sie zu **APIs & Services** › **Credentials** (klicken Sie im linken Bereich auf **Credentials**, nicht auf **Create credentials**, das öffnet einen Assistenten). Ein Banner meldet „Remember to configure the OAuth consent screen“. Klicken Sie auf **Configure consent screen** und dann auf **Get started**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-credentials-configure-consent-screen.png" alt="Credentials page with the banner asking to configure the OAuth consent screen and the Configure consent screen button" class="img-large img-center" />

2. Der Assistent **Project configuration** öffnet sich. Geben Sie unter **1 App Information** einen **App name** ein (z. B. `rclone`), wählen Sie eine **User support email** (Ihre eigene E-Mail-Adresse genügt) und klicken Sie auf **Next**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-app-information.png" alt="Project configuration wizard, App Information step with the App name rclone and a user support email" class="img-large img-center" />

3. Wählen Sie unter **2 Audience** die Option **External** und klicken Sie auf **Next**. Wenn Sie ein Google-Workspace-Konto verwenden und nur Personen in Ihrer Organisation diese Client-ID nutzen, können Sie stattdessen **Internal** wählen; dann brauchen Sie weder Testnutzer noch eine Veröffentlichung (Schritt 4).

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

4. Geben Sie unter **3 Contact Information** eine E-Mail-Adresse ein, unter der Google Sie über das Projekt benachrichtigen kann, und klicken Sie auf **Next**.
5. Aktivieren Sie unter **4 Finish** das Kontrollkästchen **I agree to the Google API Services User Data Policy**, klicken Sie auf **Continue** und anschließend auf **Create**.

---

## Schritt 3: Google-Drive-Bereiche (Scopes) hinzufügen

1. Klicken Sie im linken Bereich auf **Data Access** und dann auf **Add or remove scopes**. Der Bereich **Update selected scopes** öffnet sich.
2. Scrollen Sie nach unten zu **Manually add scopes**, fügen Sie diese drei Bereiche ein (einen pro Zeile oder durch Kommas getrennt) und klicken Sie auf **Add to table**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

3. Die drei Bereiche erscheinen bereits angehakt oben in der Tabelle. Klicken Sie unten im Bereich auf **Update**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-scopes-update.png" alt="Update selected scopes panel with the docs, drive and drive.metadata.readonly scopes checked and the Update button" class="img-large img-center" />

4. Zurück auf der Seite **Data Access** werden die Bereiche unter **Your sensitive scopes** und **Your restricted scopes** aufgeführt. Klicken Sie unten auf der Seite auf **Save**. Erst mit **Save** werden die Bereiche gespeichert.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-save-scopes.png" alt="Data Access page listing the auth/docs scope under sensitive scopes and the auth/drive scopes under restricted scopes, with the Save button" class="img-large img-center" />

---

## Schritt 4: Sich selbst als Testnutzer hinzufügen

Überspringen Sie diesen Schritt, wenn Sie in Schritt 2 **Internal** gewählt haben.

1. Klicken Sie im linken Bereich auf **Audience**. Klicken Sie unter **Test users** auf **+ Add users**.
2. Geben Sie die E-Mail-Adresse des Google-Kontos ein, dem das zu verbindende Google Drive gehört, und klicken Sie auf **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

Der **Publishing status** ist jetzt **Testing**. Die Schaltfläche **Publish app** bleibt ausgegraut („To publish your app, you must complete your configuration on the Branding page“), bis Sie die Seite **Branding** ausgefüllt haben: eine Startseite der Anwendung, einen Link zur Datenschutzerklärung und eine autorisierte Domain (authorized domain). Details finden Sie in der rclone-Anleitung. Sie können die Client-ID auch ohne Veröffentlichung im Status **Testing** verwenden.

:::tip Testing oder veröffentlicht
Sie können die App im Status **Testing** belassen, dann läuft Googles Anmeldefreigabe jedoch nach etwa einer Woche ab und Sie müssen sich erneut anmelden. Wenn Sie die App veröffentlichen, entfällt das. Für die private Nutzung (unter 100 Nutzer) ist eine App-Überprüfung (Verification) durch Google in der Regel nicht erforderlich; Sie sehen bei der Anmeldung lediglich eine „unverified app“-Warnung, die Sie bestätigen können.
:::

---

## Schritt 5: OAuth-Client-ID erstellen

1. Klicken Sie im linken Bereich auf **Clients** und erstellen Sie einen neuen Client. Wählen Sie auf der Seite **Create OAuth client ID** als **Application type** die Option **Desktop app**. Der Standard-**Name** (z. B. `Desktop client 1`) ist in Ordnung. Klicken Sie auf **Create**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-create-oauth-client-desktop-app.png" alt="Create OAuth client ID page with Application type Desktop app, the name Desktop client 1 and the Create button" class="img-large img-center" />

2. Der Dialog **OAuth client created** zeigt Ihre **Client ID** und Ihr **Client secret**. Kopieren Sie beide mit den Kopierschaltflächen und bewahren Sie sie sicher auf, oder klicken Sie auf **Download JSON**. Klicken Sie dann auf **OK**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

:::warning Kopieren Sie das Client-Secret, bevor Sie den Dialog schließen
Nachdem Sie den Dialog **OAuth client created** geschlossen haben, können Sie das Client-Secret nicht mehr anzeigen oder herunterladen. Die Client-ID finden Sie jederzeit wieder unter **Clients**, doch wenn Sie das Secret verlieren, müssen Sie einen neuen Client erstellen. Kopieren Sie das Client-Secret oder klicken Sie auf **Download JSON**, bevor Sie auf **OK** klicken, und geben Sie es nicht weiter.
:::

---

## Schritt 6: Client-ID in RcloneView eintragen

### Für ein bestehendes Google-Drive-Remote

1. Öffnen Sie den Dialog **Edit Remote** des Remotes: Klicken Sie auf der Registerkarte **Remote** auf **Remote Manager** und dann auf der Karte des Google-Drive-Remotes auf **Edit**. Sie können auch auf das **Zahnradsymbol** oben rechts im Explorer-Bereich klicken, der das Remote anzeigt. Siehe [Remote-Einstellungen bearbeiten](/howto/rcloneview-basic/remote-manager#remote-einstellungen-bearbeiten). Der Dialog zeigt den Hinweis zur gemeinsamen Client-ID.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-shared-client-id-notice.png" alt="RcloneView Remote Manager with the Edit Google Drive dialog showing the shared client ID notice and the Show advanced options link" class="img-large img-center" />

2. Klicken Sie auf **`Show advanced options`**. Die Felder **`client_id`** und **`client_secret`** werden angezeigt.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-advanced-options.png" alt="Edit Google Drive dialog with advanced options shown, including the empty client_id and client_secret fields" class="img-large img-center" />

3. Fügen Sie Ihre Client-ID in **`client_id`** und Ihr Client-Secret in **`client_secret`** ein. Sobald `client_id` einen Wert hat, verschwindet der Hinweis zur gemeinsamen Client-ID.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

4. Klicken Sie auf **`Save`** und fahren Sie mit Schritt 7 fort.

### Für ein neues Google-Drive-Remote

1. Klicken Sie im Menü **Remote** auf **`+ New Remote`** und wählen Sie **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Geben Sie einen **Remote name** ein.
3. Klicken Sie auf **`Show advanced options`**. Die Felder `client_id` und `client_secret` befinden sich in den erweiterten Optionen.
4. Fügen Sie Ihre Client-ID in **`client_id`** und Ihr Client-Secret in **`client_secret`** ein.
5. Klicken Sie auf **`Add Remote`** und fahren Sie mit Schritt 7 fort.

---

## Schritt 7: Bei Google anmelden

Eine Google-Anmeldung, die mit der gemeinsamen Client-ID erfolgt ist, gilt nicht für Ihre eigene Client-ID. Das Remote muss sich daher mit der neuen ID erneut anmelden.

1. Wenn Sie auf **`Save`** (bzw. **`Add Remote`**) klicken, öffnet Ihr Browser die Google-Anmeldeseite, wie beim ersten Hinzufügen des Remotes.
2. Melden Sie sich mit dem Konto an, dem das Google Drive gehört (wenn Sie **External** gewählt haben, muss es ein Testnutzer aus Schritt 4 sein), und erlauben Sie den Zugriff.
3. Solange sich die App im Status **Testing** befindet, kann Google eine „unverified app“-Warnung anzeigen. Sie bezieht sich auf die App, die Sie in Schritt 2 erstellt haben. Klicken Sie auf **Advanced** und dann auf **Go to rclone (unsafe)** (Google zeigt den App-Namen an, den Sie in Schritt 2 eingegeben haben).
4. Der Browser zeigt die Erfolgsseite von rclone. Sie können den Browser-Tab schließen und zu RcloneView zurückkehren.

Schlägt das Remote nach dem Speichern weiterhin fehl, fügen Sie ein neues Google-Drive-Remote mit derselben Client-ID und demselben Client-Secret hinzu (siehe „Für ein neues Google-Drive-Remote“ in Schritt 6) und löschen Sie danach das alte Remote im **Remote Manager**.

### Ergebnis prüfen

Öffnen Sie den Dialog **Edit Remote** erneut. Da `client_id` jetzt einen Wert hat, erscheint der Hinweis zur gemeinsamen Client-ID nicht mehr.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

Ihr Remote nutzt jetzt ein eigenes Anfragelimit statt des Limits, das sich viele rclone-Nutzer teilen. Das Durchsuchen von Ordnern ist daher in der Regel schneller und scheitert seltener mit **403**-Fehlern.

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
