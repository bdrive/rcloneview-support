---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google \"Error 403: access_denied\" (App nicht verifiziert / kein Entwicklerzugriff) mit eigener Client-ID — Lösung für Google Drive"
authors:
  - tayson
description: "Beheben Sie Google \"Error 403: access_denied\", wenn sich RcloneView mit Ihrer eigenen Client-ID bei Google Drive anmeldet: Konto als Testnutzer hinzufügen oder die App veröffentlichen."
keywords:
  - 'Google "Error 403: access_denied" App nicht verifiziert kein Entwicklerzugriff eigene Client-ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive Testnutzer OAuth-Zustimmungsbildschirm
  - Google Drive eigene Client-ID access denied beheben
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id Anmeldefehler
  - Google-OAuth-App für rclone veröffentlichen
  - Google Cloud Console Audience Testnutzer
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google "Error 403: access_denied" (App nicht verifiziert / kein Entwicklerzugriff) mit eigener Client-ID — Lösung für Google Drive

:::tip[Kurze Antwort]

- Google blockiert die Anmeldung, weil das gewählte Google-Konto nicht in der Liste **Test users** der von Ihnen erstellten OAuth-App steht und diese App noch im Status **Testing** ist.
- Lösung: Öffnen Sie in der Google Cloud Console **Audience**, klicken Sie auf **+ Add users**, fügen Sie genau die Gmail- oder Workspace-Adresse hinzu, der das Drive gehört, und melden Sie das Remote in RcloneView erneut an. Vier Schritte, kein Terminal.
- Remote bearbeiten und anmelden ist kostenlos. Um die Drive-Sicherung nach Zeitplan auszuführen, brauchen Sie Job Scheduling (PLUS).

:::

Sie sind neu bei Cloud-Backups, sind dem Rat gefolgt, nicht mehr die gemeinsame Client-ID von rclone zu verwenden, und haben in der Google Cloud Console eine eigene erstellt. Dann hat RcloneView den Browser geöffnet, Sie haben Ihr Google-Konto gewählt, und Google hat statt des Zustimmungsbildschirms eine rote Seite angezeigt. Die gute Nachricht: Ihr Drive und Ihr Remote sind in Ordnung. Google prüft nur eine Liste, die Sie noch nicht ausgefüllt haben.

<!-- truncate -->

## Was "Error 403: access_denied" bedeutet

Die vollständige Meldung lautet:

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

"Der Entwickler" sind Sie. Als Sie die Client-ID erstellt haben, haben Sie auf dem Zustimmungsbildschirm auch eine kleine OAuth-App angelegt, deren Veröffentlichungsstatus mit **Testing** beginnt. Laut Googles Hilfeseite [Manage App Audience](https://support.google.com/cloud/answer/15549945) (Stand Dezember 2026) kann eine External-App im Status Testing nur von den dafür eingetragenen Testnutzern verwendet werden, höchstens 100. Jedes andere Konto wird mit diesem 403 abgewiesen.

Genau das ist einem Nutzer im rclone-Forum passiert, der sich mit einem privaten Google-One-Konto angemeldet hat: Der Helfer erklärte, dass private Konten immer External sind und eine App im Status Testing das Konto als Testnutzer braucht ([Forenthread](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)).

Der Fehler erscheint beim Google-Anmeldeschritt, nachdem Sie in RcloneView auf **Save** oder **Add Remote** geklickt haben. RcloneView selbst hat keine verifizierte Google-App; die Anmeldung verwendet immer die Client-ID im Remote oder, wenn dieses Feld leer ist, die gemeinsame von rclone.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Das Konto wurde nie als Testnutzer hinzugefügt | **Audience** zeigt **Publishing status** **Testing**, und Ihre Adresse fehlt unter **Test users** | Hinzufügen (Schritt 2) |
| Im Browser wurde ein anderes Google-Konto gewählt | Die Kontoauswahl zeigte mehrere Konten; das angeklickte ist nicht der Drive-Eigentümer | Erneut anmelden und den Testnutzer wählen (Schritt 3) |
| Der Testnutzer wurde in einem anderen Projekt hinzugefügt | Das oben in der Console gewählte Projekt ist nicht das, dessen Liste **Clients** Ihre Client-ID enthält | Projekt wechseln und den Nutzer dort hinzufügen (Schritte 1–2) |
| Die Client-ID gehört zum Projekt einer anderen Person | Sie haben eine ID von einem Freund oder aus einem Tutorial kopiert | Eigenen Client erstellen (siehe Anleitung in Schritt 1) |

## Schritt für Schritt beheben

### Schritt 1 — Das Projekt hinter der Client-ID finden

1. Öffnen Sie in RcloneView den Tab **Remote**, klicken Sie auf **Remote Manager** und dann beim Google-Drive-Remote auf **Edit**.
2. Klicken Sie auf **Show advanced options** und kopieren Sie den Wert in **client_id** (er endet auf `.apps.googleusercontent.com`).
3. Melden Sie sich in der [Google Cloud Console](https://console.cloud.google.com/) an, wählen Sie oben Ihr Projekt und öffnen Sie im linken Bereich **Clients**.

Sie sollten jetzt einen Client mit derselben ID sehen. Wenn keiner passt, wechseln Sie das Projekt, bis es passt. Wenn Sie noch nie einen Client erstellt haben, folgen Sie zuerst [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id); die Anleitung führt durch jeden Console-Bildschirm.

### Schritt 2 — Weg A: Den Drive-Eigentümer als Testnutzer hinzufügen

1. Klicken Sie im selben Projekt im linken Bereich auf **Audience**.
2. Klicken Sie unter **Test users** auf **+ Add users**.
3. Geben Sie die E-Mail-Adresse des Google-Kontos ein, dem das Drive gehört, genau wie sie in Gmail erscheint, und klicken Sie auf **Save**.

Sie sollten die Adresse jetzt unter **Test users** sehen, während **Publishing status** weiterhin **Testing** anzeigt. Unsere [Client-ID-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) zeigt diese Seite in Schritt 4.

### Schritt 3 — Das Remote in RcloneView erneut anmelden

1. Öffnen Sie in RcloneView erneut **Edit Remote** für das Google-Drive-Remote und klicken Sie auf **Save**. Ihr Browser öffnet die Google-Anmeldeseite.
2. Wählen Sie das soeben hinzugefügte Konto. Wenn der Browser bei mehreren Google-Konten angemeldet ist, prüfen Sie die Adresse, bevor Sie klicken.
3. Google zeigt jetzt statt des 403 eine Warnung "unverified app". Das ist bei Ihrer eigenen Testing-App zu erwarten: Klicken Sie auf **Advanced**, dann auf **Go to rclone (unsafe)** (Google zeigt den von Ihnen gewählten App-Namen), und erlauben Sie den Zugriff.
4. Wenn die Erfolgsseite von rclone erscheint, schließen Sie den Tab.

Sie fügen ein neues Remote hinzu, statt eines zu bearbeiten? Verwenden Sie **New Remote** im Tab **Remote**, wählen Sie **Google Drive**, geben Sie einen **Remote name** ein, öffnen Sie **Show advanced options**, fügen Sie **client_id** und **client_secret** ein und klicken Sie auf **Add Remote**. Solange **client_id** leer ist, warnt das Formular, dass die gemeinsame Client-ID von rclone langsam sein oder 403 zurückgeben kann:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView-Formular Add Google Drive im Dunkelmodus mit dem Remote-Namen Team Drive, einem Hinweis auf die gemeinsame Client-ID von rclone und dem Link How to create your own client ID" class="img-large img-center" />

### Schritt 4 — Weg B: Stattdessen die App veröffentlichen (optional)

Für eine Person reicht Weg A. Veröffentlichen lohnt sich, wenn Sie es leid sind, sich jede Woche neu anzumelden, denn laut Googles Seite [Manage App Audience](https://support.google.com/cloud/answer/15549945) (Stand Dezember 2026) läuft die Autorisierung eines Testnutzers sieben Tage nach der Zustimmung ab.

1. Öffnen Sie **Branding** und füllen Sie aus, was die Schaltfläche **Publish app** verlangt: eine Startseite der Anwendung, einen Link zur Datenschutzerklärung und eine autorisierte Domain.
2. Öffnen Sie **Audience** und klicken Sie auf **Publish app**.
3. Melden Sie das Remote wie in Schritt 3 erneut an.

Sie sollten jetzt unter **Audience** einen Produktions-Veröffentlichungsstatus sehen. Google zeigt bei der Anmeldung weiterhin die Warnung "unverified app", die Sie für Ihre eigene App akzeptieren können; die rclone-Anleitung [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) beschreibt die Details.

## Prüfen, ob es behoben ist

1. Das Remote öffnet sich in einem Explorer-Bereich und listet die obersten Ordner Ihres Drive auf.
2. Öffnen Sie **Edit Remote** noch einmal: Mit ausgefüllter **client_id** ist der Hinweis zur gemeinsamen Client-ID verschwunden.
3. Kopieren Sie einen kleinen Ordner auf Ihren Computer und verfolgen Sie ihn im Tab **Transfer** unten im Fenster: Er sollte mit einer Uhrzeit in der Spalte **Completed at** abschließen.

<RvCta title="Eigene Google-Client-ID einfügen, ohne Eingabeaufforderungen" subtitle="RcloneView markiert Google-Drive-Remotes, die noch die gemeinsame Client-ID nutzen, und lässt Sie client_id und client_secret in einem Formular statt in rclone-config-Abfragen eingeben." bullets={["Hinweis bei Remotes mit leerer client_id", "Edit Remote öffnet die Google-Anmeldung erneut", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vermeiden

- **Alle Konten vorab hinzufügen.** Wenn auch das Drive Ihres Partners oder eines zweiten Gmail-Kontos dieselbe Client-ID nutzen soll, tragen Sie jede Adresse vor der ersten Anmeldung unter **Test users** ein. Die rclone-Ankündigung, zitiert im [rclone-Forum](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145), sagt, dass Sie nur eine Client-ID und ein Secret brauchen und sie allen Ihren Google-Drive-Remotes hinzufügen können.
- **Den 7-Tage-Ablauf einplanen.** Im Status Testing verfällt die Anmeldung nach einer Woche, und das Remote wird nicht mehr aktualisiert. Der Folgebeitrag [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) erklärt beide Auswege.
- **Von einer fehlgeschlagenen Sicherung erfahren.** Sobald die Drive-Kopie jede Nacht mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) läuft, lässt eine abgelaufene Anmeldung den Job unbemerkt scheitern. Email Notifications über Ihren eigenen SMTP-Server sind kostenlos; das RcloneView Email Relay (PLUS) versendet sie ohne SMTP-Einrichtung.
- **Zuerst eine Vorschau.** Führen Sie vor einer großen ersten Kopie **Dry Run** (kostenlos) aus und lesen Sie die Dateiliste.

## FAQ

**Muss ich meine App von Google verifizieren lassen?** Nicht für die eigene Nutzung. Im [rclone-Forenthread zu diesem Fehler](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814) erklärt der Helfer, dass eine Testing-App funktioniert, sobald Ihr Konto Testnutzer ist, und dass der lange Verifizierungsprozess mit dem Umstellen der App auf Produktion einhergeht. Unsere [Client-ID-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) ergänzt, dass für die private Nutzung mit weniger als 100 Nutzern meist keine Verifizierung nötig ist: Sie akzeptieren bei der Anmeldung die Warnung "unverified app".

**Ich nutze Google Workspace. Kann ich die Testnutzer überspringen?** Wenn alle, die sich anmelden, zu Ihrer Organisation gehören, können Sie die Zielgruppe beim Einrichten des Zustimmungsbildschirms auf **Internal** setzen; Internal-Apps brauchen keine Testnutzer und haben keinen Testing-Status.

**Steht auf der Warnseite "rclone"?** Sie zeigt den **App name**, den Sie auf dem Zustimmungsbildschirm eingegeben haben. Wenn Sie die App `rclone` genannt haben, lautet der Link **Go to rclone (unsafe)**.

## Immer noch Probleme?

Aktivieren Sie die Protokollierung: **Settings** > **Embedded Rclone** > **Enable rclone Logging**, setzen Sie **Log level** auf DEBUG, klicken Sie auf **Restart Embedded Rclone**, melden Sie sich erneut an und klicken Sie dann auf **Open log folder**. Entfernen Sie Client-Secret und Token aus der Datei und posten Sie sie im [RcloneView-Forum](https://forum.rcloneview.com).

## Was kostenlos ist und was PLUS braucht

- New Remote, Edit Remote, **Show advanced options** und der Hinweis zur gemeinsamen Client-ID: kostenlos
- Manuelle Copy-Jobs, Dry Run und Job History: kostenlos
- Email Notifications über Ihren eigenen SMTP-Server: kostenlos
- Job Scheduling: PLUS
- RcloneView Email Relay: PLUS

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn die Anmeldung funktioniert, richten Sie die erste echte Sicherung Ihres Drive ein: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) zeigt die vier Job-Schritte von der Quelle bis zum Zeitplan.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [rclone-Forum: Thread zu Error 403 access_denied](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**Verwandte Anleitungen:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked" — warum Tokens nach 7 Tagen ablaufen und die Lösung](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [Google Drive langsam oder 403 mit rclone? Wahrscheinlich liegt es an Ihrer Client-ID](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Google Drive "User rate limit exceeded" nach 750 GB: das tägliche Upload-Limit erklärt](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
