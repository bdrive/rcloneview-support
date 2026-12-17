---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "OneDrive \"403 Forbidden\" / \"Failed to query available drives\" beim Hinzufügen eines Kontos — die fehlende Laufwerks-ID ergänzen"
authors:
  - jay
description: "OneDrive \"403 Forbidden\" / \"Failed to query available drives\" beim Hinzufügen eines privaten Kontos in RcloneView oder rclone beheben: drive_id und drive_type ergänzen."
keywords:
  - 'OneDrive "403 Forbidden" / "Failed to query available drives" beim Hinzufügen eines Kontos'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden privates Konto
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - OneDrive-Laufwerks-ID mit Graph Explorer finden
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - RcloneView Fehler beim Hinzufügen eines OneDrive-Remotes
  - eingebettetes rclone in RcloneView aktualisieren
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "403 Forbidden" / "Failed to query available drives" beim Hinzufügen eines Kontos — die fehlende Laufwerks-ID ergänzen

:::tip[Kurze Antwort]

- Die Anmeldung hat funktioniert; der Schritt danach ist fehlgeschlagen. rclone fragt Microsoft nach der Liste Ihrer Laufwerke, Microsoft antwortet bei manchen privaten Konten mit 403, und dem Remote fehlt danach die `drive_id`.
- Lösung: Ermitteln Sie Ihre Laufwerks-ID einmal im Microsoft Graph Explorer und ergänzen Sie zwei Zeilen (`drive_id`, `drive_type = personal`) im Remote. Etwa 10 Minuten, keine rclone-Eingabeaufforderungen. Das eingebettete rclone zu aktualisieren ist eine zweite Option, die Sie versuchen können.
- Remotes hinzufügen und bearbeiten, Durchsuchen und manuelle Copy-Jobs sind kostenlos. Die Sicherung danach zu planen ist Job Scheduling (PLUS).

:::

Sie nutzen OneDrive für private Dateien und ein Arbeitskonto für alles andere, und Sie möchten beide in einem Fenster haben, um Dateien ohne Herunterladen zwischen ihnen zu verschieben. Sie fügen das private OneDrive hinzu, die Microsoft-Anmeldeseite meldet Erfolg, und dann bricht die Remote-Einrichtung mit `Failed to query available drives: HTTP error 403 (403 Forbidden)` ab. Ihre Dateien sind in Ordnung, Ihr Passwort auch. Ein einzelner API-Aufruf wird abgelehnt, und das lässt sich umgehen.

<!-- truncate -->

## Was "Failed to query available drives" bedeutet

Wenn Sie ein OneDrive-Remote hinzufügen, durchläuft rclone zwei Phasen. Zuerst öffnet es die OAuth-Anmeldung von Microsoft im Browser und speichert das erhaltene Token. Dann ruft es Microsoft Graph auf, um die Laufwerke aufzulisten, auf die Ihr Konto zugreifen kann (`/me/drives`), damit es die richtige `drive_id` und den richtigen `drive_type` im Remote speichern kann. Der 403 kommt von diesem zweiten Aufruf.

Im August 2026 haben mehrere Nutzer im rclone-Forum [diesen Fehler gemeldet](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161), als sie ein OneDrive-**personal**-Remote erstellten, während OneDrive-for-Business-Remotes weiter funktionierten. Ein anderer Nutzer [meldete denselben 403](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) mit dem Inhalt `"message":"Database Is Read Only"` und `"code":"serviceReadOnly"` und stellte fest, dass `/me/drives` im Graph Explorer fehlschlug, während `/me/drive` (Ihr eigenes Laufwerk) funktionierte. Der rclone-Maintainer schrieb, dass Microsoft offenbar etwas geändert hat. In diesem Thread wurde eine Änderung an der OneDrive-Einrichtung von rclone gemergt.

Ein Nutzer im selben Thread berichtete, dass die fehlgeschlagene Einrichtung trotzdem ein Remote mit gültigem Token hinterließ und dass es funktionierte, nachdem er `drive_id` und `drive_type = personal` von Hand ergänzt hatte. Das ist die Lösung unten.

Die vollständige Meldung sieht meist so aus:

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Microsoft verweigert die Laufwerksliste (`/me/drives`) für Ihr privates Konto | Der Fehler erscheint direkt nach einer erfolgreichen Browser-Anmeldung; das Konto öffnet sich auf onedrive.com normal | `drive_id` und `drive_type` im Remote ergänzen (Schritte 2–4) |
| Dieselbe Ablehnung, gemeldet als `Database Is Read Only` / `serviceReadOnly` | Der 403-Inhalt enthält `serviceReadOnly` | Dieselbe Lösung: Die Laufwerks-ID aus `/me/drive` funktioniert |
| Die Einrichtung brach ab, bevor etwas gespeichert wurde | Im Remote Manager gibt es keine Karte mit dem eingegebenen Remote-Namen | Eingebettetes rclone aktualisieren und das Remote erneut hinzufügen (Schritt 5) |
| Sie dachten, eine eigene Client-ID würde helfen | Sie haben unter **Show advanced options** eine `client_id` eingetragen und erhalten trotzdem 403 | Ein Forumsnutzer meldete denselben 403 mit eigener Client-ID. Verwenden Sie stattdessen die Laufwerks-ID-Lösung |

## Schritt für Schritt beheben

### Schritt 1 — Remote hinzufügen und die Fehlerstelle bestätigen

1. Öffnen Sie in RcloneView den Tab **Remote**, klicken Sie auf **+ New Remote** und wählen Sie **Microsoft OneDrive** (siehe [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
2. Geben Sie einen **Remote name** ein, zum Beispiel `Personal OneDrive`. Lassen Sie die erweiterten Felder leer.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formular Add Microsoft OneDrive mit dem Feld für den Remote-Namen, Launch CLI Terminal, Show advanced options sowie den Schaltflächen Cancel und Add Remote" class="img-large img-center" />

3. Klicken Sie auf **Add Remote** und melden Sie sich im Browser mit Ihrem Microsoft-Konto an.

Sie sollten jetzt die 403-Meldung sehen, nachdem der Browser die Anmeldung als abgeschlossen gemeldet hat. Zeigt bereits der Browser einen Fehler, passt dieser Beitrag nicht; siehe FAQ.

### Schritt 2 — Prüfen, ob das Remote gespeichert wurde

1. Öffnen Sie den Tab **Remote** und klicken Sie auf **Remote Manager**.
2. Suchen Sie nach einer Karte mit dem eingegebenen Namen.
3. Optionale Prüfung im Tab **Terminal** unten im Fenster:

```
rclone listremotes
rclone config show "Personal OneDrive"
```

Sie sollten jetzt das Remote mit `type = onedrive` und einer `token`-Zeile sehen, aber ohne `drive_id`. Fehlt das Remote, gehen Sie zu Schritt 5.

### Schritt 3 — Laufwerks-ID im Graph Explorer ermitteln

1. Öffnen Sie den Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) und melden Sie sich mit demselben privaten Microsoft-Konto an.
2. Stellen Sie die Anfrage auf `GET` und die URL auf:

```
https://graph.microsoft.com/v1.0/me/drive
```

3. Klicken Sie auf **Run query**. Wenn der Graph Explorer um Berechtigung zum Lesen Ihrer Dateien bittet, stimmen Sie zu und führen Sie die Abfrage erneut aus.
4. Kopieren Sie den `id`-Wert und notieren Sie den `driveType`-Wert aus der Antwort. Stand Dezember 2026 dokumentiert Microsofts Referenz [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) `/me/drive` als den Aufruf, der das OneDrive des angemeldeten Benutzers zurückgibt.

Sie sollten jetzt etwas wie `"id": "a1b2c3d4e5f6a7b8"` und `"driveType": "personal"` haben.

### Schritt 4 — drive_id und drive_type im Remote ergänzen

`drive_id` und `drive_type` sind OneDrive-Optionen von rclone ([rclone-Dokumentation](https://rclone.org/onedrive/): `drive_type` ist `personal`, `business` oder `documentLibrary`). Die Forumsnutzer haben sie direkt in `rclone.conf` eingetragen.

1. Öffnen Sie im **Remote Manager** das Menü mit dem Tooltip "Back up or restore remotes" und wählen Sie **Where are my remotes saved?**. Es zeigt den Pfad zu `rclone.conf` an und lässt Sie ihn kopieren.
2. Beenden Sie RcloneView, damit nichts in die Datei schreibt, während Sie sie bearbeiten.
3. Öffnen Sie `rclone.conf` in einem Texteditor (TextEdit im Nur-Text-Modus, Notepad oder ein beliebiger Code-Editor) und suchen Sie den Abschnitt Ihres Remotes. Ergänzen Sie darunter zwei Zeilen:

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. Speichern Sie die Datei und starten Sie RcloneView erneut.

Sie sollten jetzt sehen, dass sich das Remote in einem Explorer-Bereich mit Ihren OneDrive-Ordnern öffnet, und die Pfadleiste (Breadcrumb) zeigt den freien Speicher des Laufwerks.

### Schritt 5 — Weg B: eingebettetes rclone aktualisieren und das Remote erneut hinzufügen

Verwenden Sie diesen Weg, wenn kein Remote gespeichert wurde oder Sie die Datei lieber nicht bearbeiten möchten.

1. Prüfen Sie die rclone-Version in der Fußzeile unten im Fenster.
2. Klicken Sie im Tab **Settings** auf **Rclone Connections** und dann neben **Embedded Rclone** auf **Self Update** (siehe [Rclone Connections in RcloneView verwalten](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)). Der Dialog **Update Embedded Rclone** zeigt **Latest stable version** und **Latest beta version**. Klicken Sie auf **Install Stable \{version\}**.
3. Wiederholen Sie Schritt 1.

Jetzt sollte die Einrichtung entweder normal abschließen oder Sie erhalten denselben 403. Ein neueres rclone kann das Ergebnis für Ihr Konto ändern oder auch nicht; betrachten Sie es daher als eine Option zum Ausprobieren, nicht als garantierte Lösung. Erhalten Sie weiterhin den 403, verwenden Sie die Schritte 3 und 4. Unter Linux kann RcloneView das mitgelieferte rclone nicht aktualisieren, nur eine rclone-Binärdatei, die Ihnen gehört.

## Prüfen, ob es behoben ist

1. Durchsuchen Sie einige Ordner des OneDrive-Remotes, darunter einen mit vielen Dateien.
2. Öffnen Sie Ihr Arbeits-Remote im zweiten Bereich. Klicken Sie im Tab **Home** auf **Copy**, wählen Sie einen Testordner im Arbeitskonto als Quelle und einen Ordner im privaten OneDrive als Ziel und führen Sie **Dry run** aus. Die Vorschau listet auf, was kopiert würde; klicken Sie auf **Run**.
3. Beobachten Sie den Tab **Transfer**. Wenn der Job fertig ist, zeigt die Spalte **Completed at**, wann er endete.

<RvCta title="Remote einmal reparieren, dann zwischen Konten kopieren" subtitle="RcloneView zeigt Ihr privates und Ihr Arbeits-OneDrive nebeneinander und kopiert zwischen ihnen, ohne vorher auf Ihren PC herunterzuladen." bullets={["Dieselbe rclone.conf wie die rclone-CLI", "Dry-run-Vorschau vor jeder Kopie", "Nächtliche Läufe mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Bewahren Sie eine Kopie des funktionierenden Remotes auf.** Exportieren Sie es mit **Export remotes to a file…**, Teil von Remote Import & Export (PLUS — in der 14-tägigen kostenlosen Testversion enthalten; diese Funktion hat zusätzlich eine eigene 7-tägige Testphase). Schalten Sie **Leave out passwords and tokens** nur ein, wenn Sie die Datei weitergeben möchten. Wenn Sie das Remote später auf einem anderen PC hinzufügen, importieren Sie die Datei, statt die Einrichtung erneut zu durchlaufen.
- **Vor dem Kopieren eine Vorschau ansehen.** Dry run ist kostenlos; nutzen Sie es, wann immer Sie Quelle oder Ziel eines Jobs ändern.
- **Planen.** Job Scheduling (PLUS) führt die Kopie täglich über den Schritt **Scheduling** des Job-Dialogs aus. Siehe [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Immer noch nicht gelöst?

Sammeln Sie ein Protokoll: **Settings** > **Embedded Rclone** > **Enable rclone Logging** einschalten, **Log level** auf `DEBUG` setzen, auf **Restart Embedded Rclone** klicken, das Remote erneut hinzufügen und dann mit **Open log folder** die Datei finden. Entfernen Sie Tokens und IDs, bevor Sie sie im [RcloneView-Forum](https://forum.rcloneview.com) posten.

## FAQ

**Ist das auch ein Problem bei OneDrive for Business?** Die Forumstester konnten Business-Remotes erstellen, während private fehlschlugen. Business-Konten haben eigene Fehler; siehe den Beitrag zu "Need admin approval" unter den verwandten Anleitungen.

**Werden meine Dateien durch das Bearbeiten von rclone.conf beeinflusst?** Nein. Die Datei speichert nur die Verbindung. Ihre OneDrive-Inhalte werden nicht angetastet.

**Der Browser zeigt einen Fehler und meldet nie eine abgeschlossene Anmeldung.** Dann ist der Token-Schritt fehlgeschlagen, nicht die Laufwerksabfrage. Prüfen Sie das Konto und dann die [invalid_grant-Anleitung](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview).

## Was kostenlos ist und was PLUS braucht

- New Remote, Remote Manager, **Where are my remotes saved?** und das Terminal: kostenlos.
- Manuell gestartete Copy- und Sync-Jobs, Dry run, Job History: kostenlos.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS (7-tägige Testphase mit FREE).
- PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn beide Konten verbunden sind, verschieben Sie Ihre Dateien zwischen ihnen: [Sie wechseln den Job? Kopieren Sie Ihre OneDrive-Arbeitsdateien in Ihr privates OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) führt durch den Job.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone-Forum: OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [rclone-Forum: OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [rclone-OneDrive-Dokumentation](https://rclone.org/onedrive/) · [Microsoft Graph: Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**Verwandte Anleitungen:**

- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Sie wechseln den Job? Kopieren Sie Ihre OneDrive-Arbeitsdateien in Ihr privates OneDrive](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- ["Need admin approval" beim Verbinden von OneDrive for Business — mit Admin-Zustimmung oder eigener App beheben](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [rclone-Remotes auf einen neuen PC übertragen: Remotes importieren / exportieren](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
