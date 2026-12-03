---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "\"Need admin approval\" beim Verbinden von OneDrive for Business — Lösung per Administratorzustimmung oder eigener App"
authors:
  - morgan
description: "So beheben Sie \"Need admin approval\" beim Verbinden von OneDrive for Business mit rclone oder RcloneView: Zustimmung des Mandantenadministrators oder eine eigene Entra-App-Registrierung."
keywords:
  - '"Need admin approval" beim Verbinden von OneDrive for Business'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone Administratorzustimmung
  - Microsoft Entra Administratorzustimmung erteilen rclone
  - rclone OneDrive eigene Client-ID Mandant
  - rclone onedrive auth_url token_url Mandanten-ID
  - OneDrive Business App-Registrierung Einzelmandant
  - Workflow für Administratorzustimmung Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Need admin approval" beim Verbinden von OneDrive for Business — Lösung per Administratorzustimmung oder eigener App

:::tip[Kurze Antwort]

- Die Meldung kommt von Ihrem Microsoft-365-Mandanten, nicht von rclone: Benutzer dürfen der App nicht selbst zustimmen. Ein Mandantenadministrator muss der App entweder zustimmen oder die organisationseigene App registrieren und Ihnen deren IDs geben.
- Weg A ist eine Aktion des Administrators plus ein erneuter Versuch. Weg B ist eine kurze App-Registrierung in Microsoft Entra und dann vier Felder unter **Show advanced options** in RcloneView, ohne Terminal.
- Remote hinzufügen, durchsuchen und manuelle Copy- oder Sync-Jobs sind kostenlos. Die Sicherung danach zu planen ist Jobplanung (PLUS).

:::

Sie sind der IT-Administrator oder müssen einen fragen. Ein Kollege fügt ein OneDrive-for-Business-Remote hinzu, der Browser öffnet die Microsoft-Anmeldung, und statt eines Zustimmungsbildschirms erscheint "Need admin approval". Andere Apps mit demselben Konto funktionieren, also sieht es aus, als sei rclone defekt. Ist es nicht: Die Zustimmungsrichtlinie des Mandanten tut ihre Arbeit, und die Lösung liegt im Microsoft Entra Admin Center.

<!-- truncate -->

## Was "Need admin approval" bedeutet

Wenn Sie für ein OneDrive-Remote auf **Add Remote** klicken, öffnet rclone die OAuth-Anmeldung von Microsoft und fordert delegierte Microsoft-Graph-Berechtigungen an. Laut rclones [OneDrive-Dokumentation](https://rclone.org/onedrive/) lautet die Standardanforderung `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`. Ohne gesetzte `client_id` verwendet rclone eine Client-ID, die sich alle rclone-Benutzer teilen.

Stand Dezember 2026 beschreibt Microsofts [Übersicht zur Zustimmung](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) Mandanteneinstellungen, mit denen Benutzer nur Apps verifizierter Herausgeber oder im Mandanten registrierten Apps zustimmen dürfen, und nur für Berechtigungen, die der Administrator als geringfügig eingestuft hat, oder gar nicht. Liegen App oder Berechtigungen außerhalb dieser Richtlinie, sieht der Benutzer "Need admin approval". Ist der Workflow für Administratorzustimmung aktiv, zeigt die Seite stattdessen "Approval required" mit der Schaltfläche **Request approval**.

Ein Benutzer im rclone-Forum [berichtete](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092), die Administratoren seiner Universität hätten gesagt, eine Änderung auf Microsoft-Seite erfordere für neue Einrichtungen eine Genehmigung, während früher genehmigte Remotes weiter funktionieren. Das deckt sich mit dem, was viele Administratoren sehen: Bestehende Remotes laufen, neue schlagen fehl.

RcloneView kann eine Mandantenrichtlinie nicht umgehen und liefert keine eigene Microsoft-App-Registrierung mit. Die Lösung ist immer eine Entscheidung des Administrators.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Die Benutzerzustimmung ist für den Mandanten deaktiviert | Administrator: **Entra ID** > **Enterprise apps** > **Consent and permissions** zeigt, dass Benutzer nicht zustimmen können | Weg A: Administrator erteilt mandantenweite Zustimmung, oder Weg B |
| Benutzer dürfen nur verifizierten Herausgebern oder im Mandanten registrierten Apps zustimmen | Dieselbe Seite zeigt die Option "verified publishers, for selected permissions" | Weg B: eine im eigenen Mandanten registrierte App |
| Die angeforderten Berechtigungen sind nicht als geringfügig eingestuft | Die Richtlinie erlaubt Benutzerzustimmung, aber nur für ausgewählte Berechtigungen | Weg A (Administrator stimmt den Berechtigungen zu) oder Weg B mit erteilter Administratorzustimmung |
| Der eigenen App fehlt `Sites.Read.All` | Unter **API permissions** der App ist sie nicht aufgeführt | Hinzufügen, oder rclones `disable_site_permission` unter **Show advanced options** auf `true` setzen ([rclone-Dokumentation](https://rclone.org/onedrive/)) |

## Schritt für Schritt beheben

### Schritt 1 — Fehler reproduzieren und notieren, was die Seite anzeigt

1. Öffnen Sie in RcloneView den Tab **Remote**, klicken Sie auf **+ New Remote** und wählen Sie **Microsoft OneDrive**.
2. Geben Sie einen **Remote name** ein, zum Beispiel `Work OneDrive`.
3. Klicken Sie auf **Add Remote**. Ihr Browser öffnet die Anmeldeseite von Microsoft.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formular Add Microsoft OneDrive mit dem Remote-Namen Work OneDrive, Show advanced options sowie den Schaltflächen Cancel und Add Remote" class="img-large img-center" />

4. Melden Sie sich mit dem Arbeitskonto an. Sie sehen nun entweder "Need admin approval" oder, wenn Ihr Mandant den Workflow für Administratorzustimmung nutzt, "Approval required". Im zweiten Fall geben Sie eine Begründung ein und klicken auf **Request approval**; die Prüfer erhalten eine E-Mail.

Senden Sie dem Administrator einen Screenshot der Seite. Er braucht den dort angezeigten App-Namen.

### Schritt 2 — Weg A: Der Administrator erteilt mandantenweite Zustimmung

Diese Schritte folgen Microsofts Anleitung [Administratorzustimmung erteilen](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent), Stand Dezember 2026. Der Administrator braucht mindestens die Rolle Cloud Application Administrator.

1. Melden Sie sich beim Microsoft Entra Admin Center an.
2. Gehen Sie zu **Entra ID** > **Enterprise apps** > **All applications** und suchen Sie den App-Namen aus Schritt 1. Die App erscheint nur, wenn sie im Mandanten bereits bereitgestellt ist, etwa nachdem ein Benutzer zugestimmt hat.
3. Öffnen Sie die App, wählen Sie **Permissions** unter **Security**, prüfen Sie die Liste und klicken Sie auf **Grant admin consent**.
4. Kam eine Anfrage über den Workflow, kann der Administrator sie stattdessen in den ausstehenden Anfragen genehmigen ([Anfragen zur Administratorzustimmung prüfen](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)).

Viele Organisationen stimmen einer App nicht zu, deren Client-ID mit allen rclone-Benutzern geteilt wird. Lehnt Ihre ab, nutzen Sie Weg B.

### Schritt 3 — Weg B: Die eigene App der Organisation registrieren

Der Administrator erstellt nach rclones Anleitung [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/) eine App im eigenen Mandanten:

1. Öffnen Sie im Azure-Portal **App registration** und erstellen Sie eine App. Wählen Sie als Kontotyp **Accounts in this organizational directory only** (Single tenant).
2. Wählen Sie unter **Redirect URI** die Option **Web** und geben Sie `http://localhost:53682/` ein. Klicken Sie auf **Register** und kopieren Sie die **Application (client) ID**.
3. Klicken Sie unter **Certificates & secrets** auf **New client secret**, legen Sie ein Ablaufdatum fest und kopieren Sie sofort den **Value** des Geheimnisses. Später können Sie ihn nicht mehr sehen.
4. Klicken Sie unter **API permissions** auf **Add a permission** > **Microsoft Graph** > delegierte Berechtigungen und fügen Sie `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read` und `Sites.Read.All` hinzu.
5. Klicken Sie, ebenfalls unter **API permissions**, auf **Grant admin consent**, damit Benutzer nicht erneut gefragt werden.
6. Notieren Sie Ihre Mandanten-ID (die Verzeichnis-ID Ihrer Organisation).

Sie sollten nun vier Dinge haben: Client-ID, Client-Geheimnis, Mandanten-ID und die für die App erteilte Zustimmung.

### Schritt 4 — Weg B: Die App in RcloneView eintragen

1. Für ein neues Remote: Tab **Remote** > **+ New Remote** > **Microsoft OneDrive**, **Remote name** eingeben und auf **Show advanced options** klicken. Für ein bestehendes Remote: Tab **Remote** > **Remote Manager**, auf seiner Karte auf **Edit** klicken, dann auf **Show advanced options** (siehe [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)).
2. Füllen Sie die Felder aus:

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Add Microsoft OneDrive mit eingeblendeten erweiterten Optionen: Felder client_id, client_secret, token, auth_url, token_url, client_credentials und region" class="img-large img-center" />

3. Klicken Sie auf **Add Remote** (bei einem bestehenden Remote speichern Sie den Dialog **Edit Remote**) und melden Sie sich im Browser mit dem Arbeitskonto an.

Sie sollten nun den Zustimmungsbildschirm Ihrer eigenen App sehen, oder gar keine Abfrage, wenn der Administrator in Schritt 3 zugestimmt hat, und das neue Remote öffnet sich in einem Explorer-Bereich.

Das Formular ist dasselbe, das `rclone config` ausfüllt, und schreibt daher dieselbe `rclone.conf`. Der Unterschied: Sie tragen die Werte in beschriftete Felder ein, statt Abfragen der Reihe nach zu beantworten.

## Prüfen, ob es behoben ist

1. Öffnen Sie im Explorer-Bereich das OneDrive-Remote und durchsuchen Sie ein paar Ordner. Die Pfadleiste (Breadcrumb) zeigt den freien Speicher des Laufwerks.
2. Führen Sie einen kleinen Test aus: Klicken Sie im Tab **Home** auf **Copy**, wählen Sie einen lokalen Ordner als Quelle und einen Testordner auf OneDrive als Ziel, und klicken Sie auf **Dry run**. Die Vorschau listet, was übertragen würde. Klicken Sie auf **Run**, um tatsächlich zu kopieren.
3. Beobachten Sie den Tab **Transferring** unten im Fenster. Ist die Kopie fertig, zeigt er eine Zeit unter **Completed at**.

<RvCta title="Die Zustimmung einmal klären, dann automatisieren" subtitle="RcloneView macht aus Mandanten-ID, Client-ID und Geheimnis vier Formularfelder und führt Ihre OneDrive-Sicherungsjobs im selben Fenster aus." bullets={["Erweiterte Felder für client_id, auth_url, token_url", "Dry-run-Vorschau vor jeder Kopie", "Nächtliche Läufe mit Jobplanung (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Behalten Sie das Ablaufdatum des Client-Geheimnisses im Blick.** Läuft das Geheimnis ab, schlägt die Anmeldung erneut fehl. Tragen Sie das Datum in den Teamkalender ein und erneuern Sie es unter **Edit** > **Show advanced options**.
- **Vorschau vor dem Spiegeln.** Dry run ist kostenlos; nutzen Sie es jedes Mal, wenn Sie Quelle oder Ziel eines Jobs ändern.
- **Planen Sie die Sicherung.** Die Jobplanung (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt den Job täglich aus, eingestellt im Schritt **Scheduling** des Jobdialogs. Siehe [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Lassen Sie sich bei Fehlern benachrichtigen.** E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos. Das RcloneView Email Relay (PLUS) sendet sie ohne SMTP-Einrichtung.

## FAQ

**Kann ich die Abfrage ohne meinen Administrator umgehen?** Nicht mit einer normalen Anmeldung. Der Mandant entscheidet, wer zustimmen darf, und RcloneView kann das nicht ändern.

**Warum funktionieren andere Apps mit meinem Konto weiterhin?** Ihnen wurde früher zugestimmt, von Ihnen oder einem Administrator, oder sie fordern weniger Berechtigungen an. Die Zustimmung gilt pro App.

**Kann ein Administrator das OneDrive jedes Benutzers sichern, ohne dass sich jeder anmeldet?** rclone unterstützt einen OAuth-Client-Credentials-Flow mit Graph-Anwendungsberechtigungen: Setzen Sie in den erweiterten Optionen `client_credentials` auf `true`, tragen Sie `tenant` ein und geben Sie die `drive_id` jedes Benutzers an. rclones Dokumentation beschreibt die Einrichtung und warnt, dass jeder mit Client-ID und Geheimnis dann auf diese Dateien zugreifen kann.

## Immer noch nicht gelöst?

Sammeln Sie ein Protokoll: **Settings** > **Embedded Rclone** > **Enable rclone Logging** aktivieren, **Log level** auf `DEBUG` setzen, das eingebettete rclone neu starten, das Remote erneut hinzufügen und dann die Datei über **Open log folder** finden. Posten Sie es ohne Geheimnisse im [RcloneView-Forum](https://forum.rcloneview.com).

## Was kostenlos ist und was PLUS braucht

- New Remote, Edit Remote und die erweiterten Optionen: kostenlos.
- Manuell ausgeführte Copy- und Sync-Jobs sowie Dry run: kostenlos.
- E-Mail-Benachrichtigungen über eigenes SMTP: kostenlos.
- Jobplanung: PLUS.
- RcloneView Email Relay: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn das Remote verbunden ist, richten Sie die eigentliche Sicherung ein: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) führt Schritt für Schritt durch den Jobdialog.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft: Übersicht über Benutzer- und Administratorzustimmung](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft: Mandantenweite Administratorzustimmung erteilen](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft: Workflow für Administratorzustimmung konfigurieren](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**Verwandte Anleitungen:**

- [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [SharePoint für Microsoft-365-Geschäftskunden](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [OneDrive-Dateien und Cloud-Synchronisation mit RcloneView verwalten](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [OneDrive mit AWS S3 synchronisieren — Cloud-zu-Cloud-Backup für Unternehmen mit RcloneView](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [Synchronisationsfehler bei freigegebenen OneDrive-Ordnern beheben — mit RcloneView](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
