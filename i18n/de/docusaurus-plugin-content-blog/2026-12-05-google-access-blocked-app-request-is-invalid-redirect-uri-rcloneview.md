---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) mit Ihrer eigenen client ID — Lösung für Google Drive"
authors:
  - steve
description: "Beheben Sie \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch), wenn sich RcloneView mit Ihrer eigenen client ID bei Google Drive anmeldet."
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) mit Ihrer eigenen client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ Weiterleitungs-URI
  - Google Drive eigene client ID Desktop-App
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - Google Cloud Console OAuth-Clienttyp rclone
  - Google-Drive-Anmeldefehler in RcloneView beheben
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) mit Ihrer eigenen client ID — Lösung für Google Drive

:::tip[Kurze Antwort]

- Google lehnt die Anmeldung ab, weil der von Ihnen erstellte OAuth-Client die Adresse nicht akzeptiert, an die rclone zurückleitet: `http://127.0.0.1:53682/`. Meist wurde der Client als „Web application" statt als **Desktop app** angelegt.
- Lösung: Erstellen Sie einen neuen **Desktop app**-Client (oder fügen Sie `http://127.0.0.1:53682/` zu den autorisierten Weiterleitungs-URIs des Web-Clients hinzu), fügen Sie die neue **client_id** und das **client_secret** in RcloneView ein und melden Sie sich erneut an. Etwa sechs Schritte, ohne Terminal.
- Hinzufügen und Bearbeiten des Remotes ist kostenlos. Ein geplantes Backup darauf nutzt Job Scheduling (PLUS).

:::

Sie haben alles richtig gemacht: RcloneView hat gewarnt, dass Ihr Google-Drive-Remote die gemeinsam genutzte client ID von rclone verwendet, also haben Sie in der Google Cloud Console eine eigene erstellt. Sie haben ID und Secret eingefügt, auf **Save** geklickt, und statt Googles Einwilligungsbildschirm zeigt der Browser „Access blocked: This app's request is invalid" mit „Error 400: redirect_uri_mismatch". Mit Ihrem Drive und mit RcloneView ist alles in Ordnung; auf der Google-Seite muss eine Einstellung geändert werden.

<!-- truncate -->

## Was „Access blocked: This app's request is invalid" bedeutet

Wenn Sie ein Google-Drive-Remote speichern, startet das in RcloneView integrierte rclone eine Anmeldung. Es öffnet die Google-Seite in Ihrem Browser und bittet Google, das Ergebnis an einen kleinen Listener auf Ihrem eigenen Computer zurückzusenden. rclone schreibt diese Adresse in sein Protokoll: `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config` ([rclone-Forum](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852)).

Google prüft diese Adresse gegen den OAuth-Client, dessen ID Sie eingegeben haben. Stand Dezember 2026 besagt Googles [OAuth-Leitfaden für Desktop-Apps](https://developers.google.com/identity/protocols/oauth2/native-app), dass die Weiterleitungs-URI exakt mit einer der autorisierten Weiterleitungs-URIs des Clients übereinstimmen muss und dass `redirect_uri_mismatch` auch erscheint, wenn die Weiterleitungs-URI für den Clienttyp nicht gültig ist. Eine Loopback-Adresse wie `http://127.0.0.1:port` ist die Methode, die Google für Desktop-Clients beschreibt.

Der Fehler betrifft also den Client, den Sie erstellt haben, nie Ihre Drive-Dateien. Bei leerer `client_id` verwendet rclone die gemeinsam genutzte client ID von rclone, deshalb hat sich das Remote vor Ihrer Änderung angemeldet. RcloneView liefert keine eigene Google client ID mit.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Der Client wurde mit dem Anwendungstyp „Web application" und ohne Weiterleitungs-URI erstellt | Google Cloud Console > **Clients**: Der Typ des Clients ist Web application | Einen **Desktop app**-Client erstellen (Schritt 3) oder die Weiterleitungs-URI hinzufügen (Schritt 4) |
| Die Weiterleitungs-URI eines Web-Clients ist nicht exakt: `https`, `localhost`, fehlender Port oder fehlender Schrägstrich am Ende | Die eingetragene URI weicht von `http://127.0.0.1:53682/` ab | Auf genau `http://127.0.0.1:53682/` ändern (Schritt 4) |
| Die client ID in RcloneView gehört zu einem anderen Client oder Projekt | Die `client_id` unter **Show advanced options** stimmt nicht mit dem bearbeiteten Client überein | **Client ID** und **Client secret** erneut aus demselben Client kopieren (Schritt 5) |
| Die Anmeldung läuft auf einem anderen Rechner (rclone auf einem Server) | Sie verwenden ein externes rclone, nicht das integrierte | Siehe FAQ unten; die Weiterleitung braucht einen Browser auf dem Rechner, auf dem rclone läuft |

## Schritt für Schritt beheben

### Schritt 1 — Die client ID des Remotes ermitteln

1. Klicken Sie auf der Registerkarte **Remote** auf **Remote Manager** und dann auf **Edit** auf der Karte des Google-Drive-Remotes.
2. Klicken Sie auf **Show advanced options**.
3. Notieren Sie den Wert in **client_id**. Er endet auf `.apps.googleusercontent.com`.

Jetzt kennen Sie die ID, nach der Sie in der Google Cloud Console suchen.

### Schritt 2 — Den Typ des Clients in der Google Cloud Console prüfen

1. Melden Sie sich in der [Google Cloud Console](https://console.cloud.google.com/) an und wählen Sie das Projekt, in dem Sie den Client erstellt haben.
2. Öffnen Sie **Clients** im linken Bereich, die Seite, auf der Sie den Client erstellt haben.
3. Suchen Sie den Client mit dieser ID und öffnen Sie ihn.

Jetzt sehen Sie, ob es ein Desktop-Client oder ein Web-application-Client ist. Ein Web-Client ist die übliche Ursache; dem Nutzer im [ursprünglichen Forenthread](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637) wurde geraten, die Weiterleitungs-URI auf `http://127.0.0.1:53682/` zu setzen.

### Schritt 3 — Weg A: einen Desktop-app-Client erstellen (empfohlen)

Diesen Weg verwenden [rclones Anleitung](https://rclone.org/drive/#making-your-own-client-id) und unsere Anleitung [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. Erstellen Sie unter **Clients** einen neuen Client. Setzen Sie auf der Seite **Create OAuth client ID** den **Application type** auf **Desktop app**. Der vorgegebene **Name** ist in Ordnung.
2. Klicken Sie auf **Create**.
3. Kopieren Sie im Dialog **OAuth client created** die **Client ID** und das **Client secret** oder klicken Sie auf **Download JSON**, dann auf **OK**. Das Secret lässt sich nach dem Schließen des Dialogs nicht mehr anzeigen.

Jetzt sehen Sie den neuen Desktop-Client in der Liste. Löschen Sie den alten Web-Client später, sobald das Remote funktioniert.

### Schritt 4 — Weg B: die Weiterleitungs-URI zum Web-Client hinzufügen

Verwenden Sie diesen Weg, wenn Sie den vorhandenen Web-application-Client behalten möchten.

1. Öffnen Sie den Client und suchen Sie seine autorisierten Weiterleitungs-URIs.
2. Fügen Sie genau diesen Wert hinzu, mit `http`, der IP-Adresse, dem Port und dem Schrägstrich am Ende:

```
http://127.0.0.1:53682/
```

3. Speichern Sie den Client.

Jetzt sehen Sie die URI beim Client eingetragen. ID und Secret bleiben gleich, springen Sie also zu Schritt 6.

### Schritt 5 — Neue ID und Secret in RcloneView einfügen

1. Öffnen Sie erneut den Dialog **Edit Remote** des Remotes (Schritt 1) und klicken Sie auf **Show advanced options**.
2. Ersetzen Sie **client_id** und **client_secret** durch die Werte aus Schritt 3. Kopieren Sie beide aus demselben Client.
3. Klicken Sie auf **Save**.

Sie richten stattdessen ein neues Remote ein? Klicken Sie auf der Registerkarte **Remote** auf **New Remote**, wählen Sie **Google Drive**, geben Sie einen **Remote name** ein und füllen Sie dann dieselben zwei Felder unter **Show advanced options** aus, bevor Sie auf **Add Remote** klicken. Solange `client_id` leer ist, zeigt das Formular den Hinweis zur gemeinsam genutzten client ID:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formular Add Google Drive mit dem Remote-Namen Team Drive, dem Hinweis zur gemeinsam genutzten client ID von rclone und dem Link How to create your own client ID" class="img-large img-center" />

Jetzt öffnet Ihr Browser die Google-Anmeldeseite.

### Schritt 6 — Erneut anmelden

1. Melden Sie sich mit dem Google-Konto an, dem das Drive gehört. Ist die Zielgruppe Ihres Einwilligungsbildschirms External und die App im Status Testing, muss das Konto auf der Liste der Testnutzer der App stehen.
2. Zeigt Google eine Warnung „nicht überprüfte App", klicken Sie auf **Advanced** und dann auf **Go to rclone (unsafe)**; Google zeigt den App-Namen, den Sie gewählt haben.
3. Erlauben Sie den Zugriff.

Jetzt sehen Sie die Erfolgsseite von rclone im Browser. Schließen Sie den Tab und kehren Sie zu RcloneView zurück.

## Bestätigen, dass es behoben ist

- Das Remote öffnet sich in einem Explorer-Bereich und listet Ihre Drive-Ordner.
- Öffnen Sie **Edit Remote** erneut: Mit ausgefüllter `client_id` erscheint der Hinweis zur gemeinsam genutzten client ID nicht mehr.
- Führen Sie einen kleinen Test aus, zum Beispiel ein **Copy** eines Ordners mit vorherigem **Dry run**, und prüfen Sie das Ergebnis in der **Job History**.

<RvCta title="Mit Ihrer eigenen Google client ID anmelden" subtitle="RcloneView zeigt, wenn ein Google-Drive-Remote noch die gemeinsam genutzte client ID verwendet, und nimmt client_id und client_secret in einem Formular entgegen statt über rclone-config-Abfragen." bullets={["Hinweis bei Remotes mit leerer client_id", "client_id und client_secret in den erweiterten Optionen", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Künftig vorbeugen

- **Wählen Sie Desktop app** für rclone-Clients. Googles Leitfaden für Desktop-Apps beschreibt die Loopback-Adresse als Weiterleitungsmethode für diesen Clienttyp, es gibt also keine Weiterleitungs-URI, die man falsch eintippen kann.
- **Achten Sie auf den Ablauf im Status Testing.** Laut rclone-Dokumentation läuft Googles Berechtigung nach etwa einer Woche ab, solange die App im Status Testing bleibt. Ein Remote, das letzte Woche funktionierte und sich jetzt nicht mehr erneuern lässt, braucht eine neue Anmeldung, keinen neuen Client; siehe [Abgelaufene OAuth-Tokens beheben](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview).
- **Erfahren Sie, wann ein Backup stoppt.** Wenn ein Job Scheduling-Job (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) dieses Drive jede Nacht sichert, lässt eine abgelaufene Anmeldung ihn fehlschlagen. Email Notifications über Ihren eigenen SMTP-Server sind kostenlos; das RcloneView Email Relay (PLUS) versendet sie ohne SMTP-Einrichtung.

## FAQ

**Kann ich vorerst zur gemeinsam genutzten client ID zurückkehren?** Ja: Leeren Sie **client_id** und **client_secret** und melden Sie sich erneut an. Am 26. November 2026 [kündigte](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) der Autor von rclone an, dass Google die gemeinsam genutzte client ID beibehält, sie aber ab dem 1. April 2027 stark drosselt. Betrachten Sie das also als Übergangslösung.

**Mein Browser meldet, dass er keine Verbindung zu 127.0.0.1:53682 herstellen kann.** Das ist ein anderes Problem: Der Browser läuft auf einem anderen Rechner als rclone. Einem Nutzer im rclone-Forum wurde geraten, den Browser auf dem Rechner auszuführen, auf dem rclone läuft, oder [rclones Remote-Einrichtung](https://rclone.org/remote_setup/) zu verwenden. Mit dem integrierten rclone von RcloneView öffnet sich der Browser auf Ihrem eigenen Computer.

**Muss das Google-Konto in der Console das Drive besitzen?** Nein. Laut rclones Anleitung kann jedes Google-Konto den Client erstellen; der Eigentümer des Drives meldet sich in Schritt 6 an.

## Immer noch nicht gelöst?

Sammeln Sie ein Protokoll: **Settings** > **Embedded Rclone** > **Enable rclone Logging** einschalten, **Log level** auf `DEBUG` setzen, auf **Restart Embedded Rclone** klicken, die Anmeldung erneut versuchen und die Datei dann über **Open log folder** finden. Veröffentlichen Sie sie ohne client ID und Secret im [RcloneView-Forum](https://forum.rcloneview.com).

## Was kostenlos ist und was PLUS braucht

- New Remote, Edit Remote, **Show advanced options** und der Hinweis zur gemeinsam genutzten client ID: kostenlos.
- Manuell ausgeführte Copy-Jobs, Dry Run und Job History: kostenlos.
- Email Notifications mit eigenem SMTP: kostenlos.
- Job Scheduling: PLUS.
- RcloneView Email Relay: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn Sie Einwilligungsbildschirm und Bereiche noch nicht fertig eingerichtet haben, folgen Sie [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) ab Schritt 2; dort ist jeder Bildschirm der Reihe nach beschrieben.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: OAuth 2.0 für iOS- und Desktop-Apps](https://developers.google.com/identity/protocols/oauth2/native-app) · [rclone-Forum: Hinweis zur Weiterleitungs-URL](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [rclone-Forum: Thread zu Access blocked](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**Verwandte Anleitungen:**

- [Eigene Google Drive Client ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Google-Drive-403-Fehler und Ratenlimits beheben: ein Praxisleitfaden mit RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Google-Drive-Dateien und Cloud-Synchronisation mit RcloneView verwalten](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [Abgelaufene OAuth-Tokens für Cloud-Speicher beheben — mit RcloneView neu verbinden](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
