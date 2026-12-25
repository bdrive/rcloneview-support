---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Einen Android-Ordner automatisch nach Zeitplan mit der Cloud synchronisieren — OneDrive, Google Drive oder Ihr NAS"
authors:
  - steve
description: "Einen Android-Ordner automatisch nach Zeitplan mit der Cloud synchronisieren: So richten Sie in RcloneView Mobile einen täglichen oder wöchentlichen Job zu OneDrive, Google Drive oder Ihrem NAS ein."
keywords:
  - Einen Android-Ordner automatisch nach Zeitplan mit der Cloud synchronisieren
  - Android-Ordner mit der Cloud synchronisieren
  - Android-Ordner automatisch mit OneDrive synchronisieren
  - Android-Ordner automatisch mit Google Drive synchronisieren
  - Handyordner mit Synology NAS synchronisieren
  - geplante Ordnersynchronisation Android
  - Android-Ordner täglich automatisch sichern
  - rclone sync auf Android
  - Berechtigung Wecker und Erinnerungen Android
  - RcloneView Mobile Sync-Job
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Einen Android-Ordner automatisch nach Zeitplan mit der Cloud synchronisieren — OneDrive, Google Drive oder Ihr NAS

:::tip[Kurzantwort]

- Erstellen Sie in RcloneView Mobile einen Sync-Job (PLUS) von einem Ordner auf **My device** in Ihre Cloud und stellen Sie **When to run?** auf **Run automatically** (PLUS), täglich oder wöchentlich zu einer Uhrzeit Ihrer Wahl.
- Sechs Schritte. Android muss drei Dinge erlauben: „All files access“, „Alarms & reminders“ und eine Akkunutzung, die nicht auf „Restricted“ steht.
- Die Cloud zu verbinden und Dateien von Hand hochzuladen ist kostenlos. Sync-Jobs und ihr Zeitplan brauchen PLUS.
- App laden: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

Sprachaufnahmen, gescannte Belege oder App-Exporte sammeln sich in einem Ordner auf Ihrem Android-Handy. Das Galerie-Backup ignoriert sie, weil es keine Fotos sind. Sie möchten diesen Ordner jede Nacht in Ihrer eigenen Cloud haben, ohne einen Server zu betreiben und ohne daran denken zu müssen.

<!-- truncate -->

## Bevor Sie beginnen

- Ein Android-Handy mit Android 7.0 oder neuer und RcloneView Mobile 1.2.0 oder neuer.
- Ein OneDrive- oder Google-Drive-Konto oder ein NAS, das SMB, SFTP oder WebDAV anbietet.
- Eine PLUS-Lizenz. Es ist dieselbe Lizenz wie für RcloneView Desktop.
- Der Name des Ordners, zum Beispiel `Recordings` oder `Documents/Receipts`.
- Eine Uhrzeit, zu der das Handy meist eingeschaltet, zu Hause und am Ladegerät ist. Die Beispiele hier verwenden 22:00.

Für Ihre Kamerafotos nehmen Sie stattdessen Media Backup (PLUS). Es ist für Fotos und Videos gemacht und braucht keinen Ordner-Job: [Android-Fotos in OneDrive sichern](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview).

## Einrichten

### Schritt 1 — App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile). So heißt RcloneView Mobile im Store.
2. Öffnen Sie **Settings**, dann License Management, und tippen Sie auf **Register license**. Geben Sie Ihre E-Mail-Adresse und den 16-stelligen Schlüssel ein.
3. Hat RcloneView Desktop bereits PLUS, nutzen Sie stattdessen **Import QR from desktop**. Lizenz und Cloud-Verbindungen kommen zusammen an, und Sie können Schritt 2 überspringen.

Sie sehen jetzt in **Settings** Ihren Lizenzstatus.

### Schritt 2 — Die Cloud hinzufügen

1. Tippen Sie im Tab **Home** auf **+**, um **Add a cloud** zu öffnen.
2. Wählen Sie, wohin der Ordner soll:
   - **OneDrive oder Google Drive:** Tippen Sie auf die Karte, vergeben Sie einen Namen und melden Sie sich auf der Seite an, die sich in der App öffnet.
   - **NAS:** Tippen Sie unter „File Servers“ auf SMB, SFTP oder WebDAV und geben Sie Adresse, Benutzer und Passwort ein. [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) und [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) erklären, was die einzelnen Felder bedeuten.

Sie sehen die Cloud jetzt unter „My clouds“. Tippen Sie sie einmal an, um zu prüfen, ob ihre Ordner geladen werden.

### Schritt 3 — Der App Zugriff auf Ihren Ordner geben

1. Tippen Sie in **Home** auf **My device**.
2. Wenn die App nach „All files access“ fragt, gehen Sie weiter zur Android-Einstellungsseite und schalten Sie den Zugriff für RcloneView ein.
3. Gehen Sie zurück und suchen Sie Ihren Ordner.

Sie sehen jetzt den gemeinsamen Speicher des Handys mit Ordnern wie Documents und Download. Ohne diese Berechtigung kann ein Job keinen Ordner auf dem Handy lesen.

## Den geplanten Job erstellen

### Schritt 4 — Quelle, Ziel und Vorgang wählen

1. Öffnen Sie den Tab **Sync** und tippen Sie auf **+**. Die Seiten von **New Sync job** (PLUS) öffnen sich.
2. **Quelle wählen:** Tippen Sie auf **My device** und öffnen Sie den Ordner, zum Beispiel `Recordings`.
3. **Ziel wählen:** Tippen Sie auf Ihre Cloud und öffnen Sie einen Ordner für diesen Job, zum Beispiel `Phone/Recordings`.
4. **Vorgang wählen:** Nehmen Sie **Backup**.

Die beiden Vorgänge behandeln Löschungen unterschiedlich:

| | Backup | Sync |
|---|---|---|
| Neue und geänderte Dateien auf dem Handy | Werden in die Cloud kopiert | Werden in die Cloud kopiert |
| Dateien, die Sie auf dem Handy löschen | Bleiben in der Cloud | **Werden aus der Cloud gelöscht** |
| Richtig, wenn | Sie das Handy später leeren und die Dateien behalten möchten | Der Cloud-Ordner genau dem Handy entsprechen muss |

Bei einem automatischen Job schaut niemand zu, deshalb ist **Backup** die sicherere Wahl. Beide laufen in eine Richtung, von der Quelle zum Ziel. Eine Zwei-Wege-Synchronisation hat die App nicht.

### Schritt 5 — Den Zeitplan festlegen

1. Tippen Sie unter **When to run?** auf **Run automatically** (PLUS). „Notify me“ ist nur eine Erinnerung, die Sie zum Starten antippen.
2. Wählen Sie **Daily** oder **Weekly** und stellen Sie die Uhrzeit ein.
3. Tippen Sie auf **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="New Sync job in RcloneView Mobile, Schritt 4 von 5, When to run, mit Manual only, Notify me und Run automatically; ausgewählt ist Run automatically mit Daily und 22:00" class="img-phone img-center" />

4. Geben Sie unter **Conditions + name** einen Jobnamen ein, etwa `Recordings nightly`.
5. Lassen Sie **Wi-Fi only** eingeschaltet, um mobile Daten zu vermeiden. Schalten Sie **Only when charging** ein, wenn das Handy um diese Zeit lädt.
6. Lesen Sie die **Summary**: Vorgang, Quelle, Ziel und Uhrzeit. Tippen Sie auf **Create job**.

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile, Schritt 5 von 5, Conditions + name, mit Jobname, Wi-Fi only eingeschaltet, Only when charging ausgeschaltet und einer Zusammenfassung mit Backup und Auto, Daily at 22:00" class="img-phone img-center" />

Sie sehen den Job jetzt im Tab **Sync**. Die Screenshots wurden auf einem iPhone mit Demoservern als Quelle und Ziel aufgenommen; bei Ihnen stehen dort **My device** und Ihre Cloud.

### Schritt 6 — Android den pünktlichen Start erlauben

Die beiden folgenden Einstellungen entscheiden, ob der Job von selbst startet oder stumm bleibt.

1. **Alarms & reminders.** Erlauben Sie dies für RcloneView. Laut Android-Dokumentation (Stand Dezember 2026) finden Sie den Schalter unter [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms). Er wurde mit Android 12 eingeführt und ist seit Android 14 bei den meisten neu installierten Apps standardmäßig aus. Ohne ihn erhalten Sie statt eines automatischen Laufs eine Benachrichtigung mit **Run**.
2. **Akkunutzung.** Öffnen Sie die Akkueinstellungen der App und stellen Sie sicher, dass sie nicht auf **Restricted** steht. Laut [Android-Dokumentation](https://developer.android.com/topic/performance/background-optimization) (Stand Dezember 2026) verhindert diese Einstellung „vollständig, dass eine App im Hintergrund läuft“.

Die Menünamen unterscheiden sich je nach Handyhersteller. Finden Sie eine Seite nicht, suchen Sie in den Handyeinstellungen nach ihrem Namen.

## Prüfen, ob es geklappt hat

Warten Sie nicht bis 22:00, um es herauszufinden.

1. Öffnen Sie im Tab **Sync** den Job und nutzen Sie **Preview changes**. Die Tabs ADD, UPDATE und DELETE listen auf, was passieren würde. Bei einem **Backup** sollte DELETE leer sein.
2. Führen Sie den Job jetzt aus. Sie können die App verlassen; der Job läuft weiter.
3. Öffnen Sie in **Home** den Zielordner und suchen Sie Ihre Dateien.
4. Öffnen Sie am nächsten Morgen **Run history**. Der nächtliche Lauf sollte unter Success stehen, und Sie sollten eine Benachrichtigung mit dem Ergebnis haben.

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="Tab Sync in RcloneView Mobile mit Next auto run um 22:00 und zwei Jobs, einer als Backup mit Auto, Daily at 22:00 und einer als Sync mit Manual gekennzeichnet" class="img-phone img-center" />

Die Karte „Next auto run“ oben im Tab **Sync** zeigt, welcher Job als Nächstes startet und wann.

**RcloneView Mobile laden** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Mit den Grenzen planen

- **Ein verpasster Lauf wird nicht nachgeholt.** War das Handy um 22:00 ausgeschaltet, wartet der Job auf den nächsten geplanten Zeitpunkt. Starten Sie ihn von Hand, wenn Sie nicht warten können.
- **Sechs Stunden pro Tag.** Stand Dezember 2026 lassen [Android 15 und neuer](https://developer.android.com/develop/background-work/services/fgs/timeout) diese Art von Hintergrundübertragung innerhalb von 24 Stunden 6 Stunden lang laufen. Danach meldet die App „Stopped at the system's daily limit (6 hours)“. Machen Sie eine sehr große erste Kopie von Hand, bei Bedarf über mehrere Abende. Dateien, die bereits angekommen und unverändert sind, werden beim nächsten Mal übersprungen.
- **Der ganze Ordner wird übertragen.** Auf dem Handy gibt es keine Filter, also richten Sie den Job auf einen Ordner, der nur enthält, was Sie möchten.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Eine Benachrichtigung mit **Run** erscheint, aber nichts lief | „Alarms & reminders“ ist nicht erlaubt | Einschalten (Schritt 6) |
| Zur eingestellten Zeit passiert gar nichts | Die Akkunutzung steht auf „Restricted“, oder das Handy war aus | Akkueinstellung ändern; den Job einmal von Hand ausführen |
| Der Quellordner kann nicht gelesen werden | „All files access“ ist aus | Einschalten (Schritt 3) und erneut ausführen |
| „Stopped at the system's daily limit (6 hours)“ | Zu viele Daten für einen Tag | Am nächsten Tag erneut ausführen oder den Ordner auf zwei Jobs aufteilen |
| Der NAS-Job schlägt unterwegs fehl | Die NAS-Adresse funktioniert nur in Ihrem Heimnetz | Eine Uhrzeit wählen, zu der Sie zu Hause sind |
| „Re-authenticate“ erscheint bei der Cloud | Die Anmeldung ist abgelaufen | Antippen und erneut anmelden |

## FAQ

**Funktioniert das auf einem iPhone genauso?** Nein. Auf dem iPhone entscheidet iOS, wann ein automatischer Job läuft. Es gibt also keine genaue Uhrzeit, und wenn er nicht innerhalb einer Stunde laufen kann, erhalten Sie eine Benachrichtigung zum Antippen. „My device“ ist dort nur der eigene Ordner der App.

**Kann ein Job den Ordner in zwei Clouds senden?** Erstellen Sie zwei Jobs mit derselben Quelle, einen pro Cloud, und geben Sie ihnen verschiedene Uhrzeiten.

**Laufen meine Dateien über Ihren Server?** Nein. Die App spricht direkt mit Ihrer Cloud oder Ihrem NAS, egal welche der 68 Clouds Sie nutzen, und es gibt kein RcloneView-Konto.

## Was kostenlos ist und was PLUS braucht

- Clouds hinzufügen, von Hand oder per QR aus RcloneView Desktop: kostenlos.
- **My device** und Ihre Clouds durchsuchen und von Hand hochladen: kostenlos.
- Der Tab **Transfers** mit **Retry**: kostenlos.
- Sync-Jobs, **Preview changes** und **Run automatically**: PLUS.
- Media Backup: PLUS.

Unter Android aktivieren Sie PLUS mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop. Auf dem iPhone ist es ein In-App-Kauf. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Ein Ordner wandert jetzt jede Nacht vom Handy in die Cloud. Machen Sie dasselbe für Ihre Bilder: [Android-Fotos automatisch auf ein Synology NAS sichern](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview). Nutzen Sie auch RcloneView Desktop, importiert ein QR alle seine Remotes auf das Handy, und eine PLUS-Lizenz deckt beide Apps ab.

**RcloneView Mobile laden** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Android: Exakte Alarme sind standardmäßig nicht erlaubt](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android: Hintergrundoptimierung](https://developer.android.com/topic/performance/background-optimization) · [Android: Zeitlimits für Vordergrunddienste](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**Verwandte Anleitungen:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Synology NAS mühelos in RcloneView einbinden](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Android-Fotos automatisch auf ein Synology NAS sichern (ohne Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Fotos und Dateien vom Handy auf ein NAS oder in einen S3-Bucket hochladen (kostenlos)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy, Sync oder Move: Was löscht Dateien? (Grundlagen des Cloud-Backups)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
