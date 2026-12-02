---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Eigene Google Drive Client-ID für rclone erstellen — Schritt für Schritt (2026)"
authors:
  - tayson
description: "Eigene Google Drive Client-ID für rclone Schritt für Schritt erstellen: Einrichtung in der Google Cloud, Testnutzer, das 7-Tage-Limit im Status Testing und die Eingabe in RcloneView."
keywords:
  - eigene Google Drive Client-ID für rclone erstellen
  - rclone Google Drive Client-ID
  - rclone client_id client_secret
  - rclone gemeinsame Client-ID eingestellt
  - Google Drive OAuth-Client Desktop-App
  - Google OAuth Testing 7 Tage Token abgelaufen
  - rclone access_denied Testnutzer
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView Google Drive Client-ID
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Eigene Google Drive Client-ID für rclone erstellen — Schritt für Schritt (2026)

:::tip[Kurze Antwort]

- Erstellen Sie in der Google Cloud Console einen OAuth-Client vom Typ **Desktop app**, fügen Sie dessen `client_id` und `client_secret` in Ihr Google-Drive-Remote ein und melden Sie sich erneut bei Google an.
- 8 Schritte: 5 in der Google Cloud Console, 3 in RcloneView, ohne Terminal. Halten Sie ein Google-Konto und RcloneView 1.7 oder neuer bereit.
- Der Teil in RcloneView (der Hinweis zur gemeinsamen Client-ID, New Remote, Edit Remote) ist kostenlos. Job Scheduling (PLUS) hilft später bei Kopiervorgängen, die über das tägliche Upload-Limit von Google hinausgehen.

:::

Sie führen rclone im Terminal aus, und Ihr Google-Drive-Remote hat noch eine leere `client_id`, nutzt also die gemeinsame Client-ID von rclone. Viele Nutzer teilen sich deren Anfragelimit, sodass Auflistungen langsam sein oder mit 403-Fehlern scheitern können, und rclone bittet inzwischen alle, eine eigene zu erstellen. Unten: zuerst die Google Cloud Console, danach dasselbe Remote in RcloneView ohne `rclone config`-Abfragen.

<!-- truncate -->

## Bevor Sie beginnen

- Ein Google-Konto für das Google-Cloud-Projekt (es muss nicht das Drive besitzen) sowie die E-Mail-Adresse jedes Kontos, dessen Drive Sie verbinden möchten.
- RcloneView 1.7 oder neuer unter Windows, macOS oder Linux. In Schritt 1 erscheint kein Hinweis? Aktualisieren Sie über die [Download-Seite](https://rcloneview.com/src/download.html).
- Remotes auf einem anderen Rechner: **Import remotes from a file…** im Remote Manager (PLUS — in der 14-tägigen kostenlosen Testphase enthalten; Remote Import & Export hat zusätzlich eine eigene 7-tägige Testphase) liest eine kopierte `rclone.conf` ein.

Warum jetzt: Stand Dezember 2026 heißt es in der [Dokumentation](https://rclone.org/drive/#making-your-own-client-id) von rclone, die gemeinsame Client-ID werde eingestellt („is being retired"); am 26. November 2026 [schrieb](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) der Autor von rclone, Google werde sie stattdessen ab dem 1. April 2027 stark drosseln.

Lieber zuschauen? Dieses 3-minütige Video folgt denselben Schritten.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## Schritt 1 — Remotes mit der gemeinsamen Client-ID finden

1. Öffnen Sie den Tab **Remote**, klicken Sie auf **Remote Manager** und dann bei einer Google-Drive-Remote-Karte auf **Edit**.
2. Suchen Sie den Hinweis, dass das Remote keine `client_id` hat und die gemeinsame Client-ID von rclone verwendet, mit dem Link **How to create your own client ID**. **Add Google Drive** zeigt denselben Hinweis für ein neues Remote.
3. Wiederholen Sie das für jedes Google-Drive-Remote. Im Terminal bedeutet dasselbe: `rclone config show gdrive:` enthält keine `client_id`-Zeile.

Jetzt haben Sie Ihre Liste. Eine Client-ID kann für alle Remotes dienen, aber jedes Remote muss sich erneut anmelden ([Ankündigung von rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Der Dialog Add Google Drive in RcloneView mit dem Hinweis, dass das Remote die gemeinsame Client-ID von rclone verwendet, dem Link How to create your own client ID und dem Remote-Namen Team Drive" class="img-large img-center" />

## Schritt 2 — Projekt erstellen und die Google Drive API aktivieren

Die Schritte 2–6 folgen unserer Anleitung [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. Öffnen Sie in der [Google Cloud Console](https://console.cloud.google.com/) die Projektauswahl und erstellen Sie ein Projekt: Geben Sie einen **Project name** wie `rcloneview-client-id` ein und klicken Sie auf **Create**.
2. Suchen Sie bei ausgewähltem Projekt nach **Google Drive API**, öffnen Sie sie und klicken Sie auf **Enable**.

Jetzt sollte die API für das Projekt aktiviert sein.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Detailseite des Produkts Google Drive API mit der Schaltfläche Enable" class="img-large img-center" />

## Schritt 3 — OAuth-Zustimmungsbildschirm konfigurieren

1. Gehen Sie zu **APIs & Services** › **Credentials** (nicht **Create credentials**). Klicken Sie auf **Configure consent screen** und dann auf **Get started**.
2. Geben Sie unter **App Information** einen **App name** wie `rclone` ein, wählen Sie eine **User support email** und klicken Sie auf **Next**.
3. Wählen Sie unter **Audience** die Option **External** und klicken Sie auf **Next**. Ein Google-Workspace-Konto, das nur innerhalb seiner Organisation genutzt wird, kann **Internal** wählen und Schritt 5 überspringen.
4. Geben Sie unter **Contact Information** Ihre E-Mail-Adresse ein und klicken Sie auf **Next**. Aktivieren Sie unter **Finish** das Kontrollkästchen **I agree to the Google API Services User Data Policy**, klicken Sie auf **Continue** und dann auf **Create**.

Jetzt sollten Sie oben links in der Console den Namen Ihrer App sehen.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Assistent zur Projektkonfiguration, Schritt Audience mit den Optionen Internal und External, External ist ausgewählt" class="img-large img-center" />

## Schritt 4 — Die drei Google-Drive-Scopes hinzufügen

1. Klicken Sie auf **Data Access** und dann auf **Add or remove scopes**.
2. Fügen Sie unter **Manually add scopes** die drei folgenden Scopes ein, klicken Sie auf **Add to table** und dann auf **Update**.
3. Klicken Sie unten in **Data Access** auf **Save**. Ohne diesen Klick werden die Scopes nicht gespeichert.

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

Jetzt sollten sie unter **Your sensitive scopes** und **Your restricted scopes** stehen.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Bereich Update selected scopes, in dem die drei Google-Drive-Scopes unter Manually add scopes eingefügt sind" class="img-large img-center" />

## Schritt 5 — Sich selbst als Testnutzer hinzufügen und einen Veröffentlichungsstatus wählen

1. Klicken Sie auf **Audience**. Klicken Sie unter **Test users** auf **+ Add users**.
2. Geben Sie die E-Mail-Adresse jedes Kontos ein, dessen Drive Sie verbinden möchten, und klicken Sie auf **Save**.

Jetzt sollten Sie den **Publishing status** **Testing** und Ihre Adresse in der Liste sehen.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Seite Audience mit dem Publishing status Testing, einer ausgegrauten Schaltfläche Publish app und dem Bereich Add users mit einem Testnutzer und der Schaltfläche Save" class="img-large img-center" />

Stand Dezember 2026 beschreibt die Seite [Manage App Audience](https://support.google.com/cloud/answer/15549945) von Google die beiden Status so:

| | Testing | In production |
|---|---|---|
| Wer sich anmelden kann | Nur eingetragene Testnutzer (bis zu 100) | Jedes Google-Konto |
| Anmeldung gilt | 7 Tage ab der Zustimmung, inklusive Refresh-Token | Kein 7-Tage-Ablauf |
| Warnung bei der Anmeldung | Ja | Ja, bis Google die App verifiziert |
| Voraussetzung | Ein Testnutzer | **Publish app**, nachdem die Seite **Branding** vollständig ausgefüllt ist |

**Publish app** bleibt ausgegraut, bis **Branding** eine Startseite der Anwendung, einen Link zur Datenschutzerklärung und eine autorisierte Domain enthält. Beginnen Sie mit **Testing**, das sofort funktioniert, und veröffentlichen Sie später, falls wöchentliche Anmeldungen stören.

## Schritt 6 — Den Desktop-app-Client erstellen und das Secret speichern

1. Klicken Sie auf **Clients** und erstellen Sie einen Client. Setzen Sie bei **Create OAuth client ID** den **Application type** auf **Desktop app**, behalten Sie den vorgegebenen **Name** bei und klicken Sie auf **Create**.
2. Kopieren Sie in **OAuth client created** die **Client ID** und das **Client secret** oder klicken Sie auf **Download JSON**. Klicken Sie danach auf **OK**.

Jetzt sollten Sie beide Werte außerhalb des Browsers gespeichert haben.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="Dialog OAuth client created mit der Client ID, dem verdeckten Client secret, dem Hinweis, dass das Secret nicht erneut angezeigt werden kann, und den Schaltflächen Download JSON und OK" class="img-large img-center" />

Kopieren Sie, bevor Sie auf **OK** klicken: Stand Dezember 2026 steht auf der Seite [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) von Google, das Secret „will not be visible or accessible again". Ist es verloren, fügen Sie dem Client ein neues Secret hinzu oder erstellen Sie einen neuen Client. Dieselbe Seite nennt, dass Google Clients löscht, die sechs Monate lang unbenutzt bleiben.

## Schritt 7 — Die Client-ID in RcloneView eingeben

Für ein bestehendes Remote ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. Klicken Sie im **Remote Manager** auf der Remote-Karte auf **Edit**.
2. Klicken Sie auf **Show advanced options**.
3. Fügen Sie die Werte in **client_id** und **client_secret** ein und klicken Sie auf **Save**.

Für ein neues Remote: **+ New Remote** › **Google Drive**, geben Sie einen **Remote name** ein, klicken Sie auf **Show advanced options**, fügen Sie beide Werte ein und klicken Sie auf **Add Remote**.

Jetzt sollte der Hinweis verschwinden, sobald **client_id** einen Wert hat.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Dialog Edit Google Drive mit ausgefüllten Feldern client_id und client_secret, der Hinweis zur gemeinsamen Client-ID ist verschwunden" class="img-large img-center" />

## Schritt 8 — Erneut bei Google anmelden

Ein mit der gemeinsamen Client-ID erzeugtes Token wird nicht übernommen.

1. Nach **Save** (oder **Add Remote**) öffnet Ihr Browser die Anmeldeseite von Google.
2. Wählen Sie das Testnutzer-Konto aus Schritt 5.
3. Google warnt, dass es die App nicht verifiziert hat. Das ist die App, die Sie in Schritt 3 erstellt haben ([Unverified apps](https://support.google.com/cloud/answer/7454865), Stand Dezember 2026). Klicken Sie auf **Advanced**, dann auf **Go to rclone (unsafe)** (dort erscheint Ihr **App name**) und erlauben Sie den Zugriff.
4. Wenn die Erfolgsseite von rclone erscheint, schließen Sie den Tab.

Jetzt sollten Sie sehen, dass das Remote in RcloneView funktioniert. Im Terminal erledigt `rclone config reconnect gdrive:` dasselbe ([rclone-Dokumentation](https://rclone.org/commands/rclone_config_reconnect/)). Es klappt immer noch nicht? Fügen Sie ein neues Google-Drive-Remote mit denselben Werten hinzu (Schritt 7) und löschen Sie das alte. Wenn die Anmeldeseite in einem Browser scheitert, [berichtete](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279) ein Forumsnutzer von Erfolg in einem anderen.

## Prüfen, ob es funktioniert hat

1. Öffnen Sie **Edit** am Remote erneut: Der Hinweis ist weg.
2. Öffnen Sie das Remote in einem Explorer-Bereich: Ihre Drive-Ordner werden aufgelistet.
3. Terminal-rclone nutzt eine andere Konfigurationsdatei? **Where are my remotes saved?** im Remote Manager zeigt den Pfad der `rclone.conf` von RcloneView. Mit `--config` auf diesen Pfad listet `rclone config show gdrive:` Ihre `client_id` auf.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Dialog Edit Google Drive nach dem Speichern erneut geöffnet, ohne den Hinweis zur gemeinsamen Client-ID" class="img-large img-center" />

<RvCta title="Client-ID in einem Formular eingeben" subtitle="RcloneView markiert Google-Drive-Remotes, die noch die gemeinsame Client-ID von rclone verwenden, und nimmt Ihre client_id und Ihr client_secret ohne rclone config-Abfragen entgegen." bullets={["Hinweis bei Remotes ohne client_id", "Gespeichert in einer Standard-rclone.conf", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

Ein großer erster Kopiervorgang kann am Upload-Limit von 750 GB pro Tag bei Google stoppen. Es gilt pro Nutzer, daher erhöht Ihre eigene Client-ID es nicht (die Seite [Nutzungslimits](https://developers.google.com/workspace/drive/api/guides/limits) von Google nennt es für Google-Workspace-Nutzer, Stand Dezember 2026). RcloneView beendet den Job mit „Google Drive daily upload limit reached", und ein späterer Lauf überspringt bereits kopierte Dateien. Job Scheduling (PLUS) kann ihn täglich neu starten: Wählen Sie **Every day** im Zeitplan **Simple**.

Zum Abspielen von Medien binden Sie das Remote mit der Art **Media streaming** ein (Einbinden ist kostenlos); das zugehörige Fenster markiert ebenfalls Remotes, die noch die gemeinsame Client-ID nutzen. **Auto mount** (PLUS) bindet es beim Start wieder ein.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Das Fenster Mount von RcloneView unter Windows mit der Art Media streaming für Google Drive /Music, dem Mount-Ort M: und einem Banner, dass das Remote die gemeinsame Client-ID von rclone verwendet" class="img-large img-center" />

*Windows, bevor die Client-ID gesetzt war: Der Mount erhält den Laufwerksbuchstaben M:. Unter macOS und Linux ist der Mount-Ort ein Ordner, kein Laufwerksbuchstabe.*

## Wenn es fehlschlägt

Quellen: die Dokumentation von Google, Stand Dezember 2026, und die verlinkten Forenberichte.

| Symptom | Ursache | Lösung |
|---|---|---|
| `redirect_uri_mismatch` im Browser | Der Client ist kein Client vom Typ **Desktop app**, daher ist die lokale Weiterleitungsadresse von rclone nicht erlaubt ([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | Erstellen Sie einen Client vom Typ **Desktop app** (Schritt 6) |
| `Error 403: access_denied`, "can only be accessed by developer-approved testers" ([Bericht](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | App im Status **Testing**, Konto kein Testnutzer | Fügen Sie das Konto unter **Test users** hinzu (Schritt 5) |
| Eine Woche lang ging es, jetzt `invalid_grant` | Anmeldungen im Status **Testing** laufen nach 7 Tagen ab | Melden Sie sich erneut an (`rclone config reconnect` oder das Remote wie in Schritt 8 neu hinzufügen) oder veröffentlichen Sie die App (Schritt 5). Siehe [Fehler durch abgelaufene OAuth-Token beheben](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced` oder "app is not approved by Advanced Protection" ([Bericht](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Eine Richtlinie des Workspace-Admins oder Advanced Protection, die die meisten Nicht-Google-Apps blockieren kann ([Google](https://support.google.com/cloud/answer/15549945)) | Bitten Sie den Admin, die App zuzulassen, oder nutzen Sie ein anderes Konto |
| `403 User Rate Limit Exceeded` oder "Google Drive daily upload limit reached" | Zwei getrennte Limits: Anfragen pro Nutzer ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) oder 750 GB Uploads pro Tag | Verringern Sie **Number of file transfers**; bei Uploads starten Sie nach 24 Stunden erneut. Siehe [Google-Drive-403-Fehler beheben](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## Was kostenlos ist und was PLUS braucht

- New Remote, Edit Remote und der Hinweis zur gemeinsamen Client-ID: kostenlos.
- **Where are my remotes saved?**: kostenlos.
- Einbinden (Mount), einschließlich **Media streaming**: kostenlos.
- Job Scheduling und Auto mount: PLUS.
- Import remotes from a file: PLUS, mit 7-tägiger Testphase.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Richten Sie den Kopiervorgang oder die Synchronisation ein, für die dieses Remote gedacht ist: [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) führt Sie durch den Job-Dialog, einschließlich Dry Run.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**Verwandte Anleitungen:**

- [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Google-Drive-403-Fehler und Ratenlimits beheben: Ein praktischer Leitfaden mit RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Google Drive unter Windows & macOS mit RcloneView als lokales Laufwerk einbinden](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [Rclone-Konfiguration mit RcloneView sichern, migrieren und verwalten](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
