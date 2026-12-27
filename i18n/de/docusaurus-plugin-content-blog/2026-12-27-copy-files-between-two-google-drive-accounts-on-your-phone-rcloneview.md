---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "Dateien zwischen zwei Google-Drive-Konten auf dem Handy kopieren, von Cloud zu Cloud — mit RcloneView Mobile"
authors:
  - casey
description: "Kopieren Sie mit RcloneView Mobile auf iPhone oder Android einen Ordner von einem Google-Drive-Konto in ein anderes: beide Konten hinzufügen, Vorschau prüfen, kopieren."
keywords:
  - Dateien zwischen zwei Google-Drive-Konten auf dem Handy kopieren
  - Dateien zwischen Google-Drive-Konten übertragen Android
  - Dateien zwischen Google-Drive-Konten übertragen iPhone
  - Google Drive zu Google Drive auf dem Handy kopieren
  - Google-Drive-Ordner in ein anderes Konto verschieben
  - zwei Google-Drive-Konten in einer App
  - rclone Android Google Drive zu Google Drive
  - App für Cloud-zu-Cloud-Übertragung
  - RcloneView Mobile Sync-Job
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dateien zwischen zwei Google-Drive-Konten auf dem Handy kopieren, von Cloud zu Cloud — mit RcloneView Mobile

:::tip[Kurzantwort]

- Fügen Sie beide Google-Konten in RcloneView Mobile hinzu und erstellen Sie dann einen Sync-Job (PLUS) von einem Ordner im einen Drive zu einem Ordner im anderen. Wählen Sie **Backup**, das am Ziel niemals etwas löscht.
- Sechs Schritte, kein Computer und kein Terminal. Halten Sie die Anmeldedaten beider Google-Konten bereit und nutzen Sie WLAN.
- Konten hinzufügen, Durchsuchen, Herunterladen und Hochladen sind kostenlos. Eine Handvoll Dateien lässt sich also auch ohne PLUS übertragen.
- App laden: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Ein Google-Konto ist voll, oder es ist das alte, das Sie aufgeben, und seine Ordner gehören in das andere Konto. Dabei haben Sie nur Ihr Handy. Jede Datei freizugeben und von Hand Kopien zu erstellen, geht bei drei Dokumenten, aber nicht bei einem Ordnerbaum mit Scans aus mehreren Jahren.

<!-- truncate -->

## Einrichten

### Schritt 1 — Beide Google-Konten hinzufügen

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play oder dem App Store. So heißt RcloneView Mobile im Store.
2. Tippen Sie auf **Add manually** und dann in der Auswahl **Add a cloud** auf Google Drive. Benennen Sie es nach seiner Rolle, zum Beispiel `Drive Old`.
3. Melden Sie sich auf der Google-Seite an, die sich in der App öffnet, und erlauben Sie den Zugriff.
4. Fügen Sie Google Drive im Tab **Home** noch einmal hinzu, diesmal als `Drive New`. Lesen Sie die Adresse auf der Google-Seite, bevor Sie den Zugriff erlauben. Es muss das zweite Konto sein.

Unter „My clouds“ sollten Sie jetzt `Drive Old` und `Drive New` sehen. Öffnen Sie beide und suchen Sie jeweils einen Ordner, der sicher zu diesem Konto gehört.

**Wenn Sie RcloneView Desktop nutzen,** gibt es für Google Drive einen besseren Weg. Auf dem Handy hinzugefügte Remotes verwenden die Client-ID, die sich alle rclone-Nutzer teilen, und der Autor von rclone [berichtete im rclone-Forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) im November 2026, dass sie ab dem 1. April 2027 stark ratenbegrenzt wird. Richten Sie beide Konten am Desktop mit [Ihrer eigenen Google-Drive-Client-ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) ein. Öffnen Sie dort dann **Send to Mobile**, tippen Sie auf dem Handy auf „Import from Desktop“, scannen Sie den QR-Code und geben Sie die 6-stellige PIN ein.

### Schritt 2 — Den Quellordner wählen

1. Öffnen Sie den Tab **Sync** und starten Sie einen **New Sync job** (PLUS).
2. Tippen Sie unter **Choose a source** auf `Drive Old`.
3. Tippen Sie unter **Source folder** auf **Change** und öffnen Sie den Ordner, den Sie kopieren möchten. Alles darin wird mitkopiert.
4. Tippen Sie auf **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="New Sync job in RcloneView Mobile, Schritt 1 von 5, Choose a source: eine Liste mit My Device und drei Demo-Clouds, eine davon ausgewählt, und der Quellordner /Photos mit der Schaltfläche Change" class="img-phone img-center" />

Sie sollten jetzt bei Schritt 2 von 5 sein. Die Screenshots hier zeigen Demo-Server; in Ihrer Liste stehen die beiden Drive-Namen.

### Schritt 3 — Den Zielordner wählen

1. Tippen Sie unter **Choose a destination** auf `Drive New`. Das Quellkonto ist mit „Same as source — not selectable“ ausgegraut, Sie können es also nicht versehentlich wählen.
2. Tippen Sie unter **Destination folder** auf **Change** und legen Sie einen neuen Ordner an, zum Beispiel `From old account`. Ein eigener Ordner hält die Kopie von den vorhandenen Dateien getrennt.
3. Prüfen Sie die Zeile **Full path** und tippen Sie auf **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="New Sync job in RcloneView Mobile, Schritt 2 von 5, Choose a destination: Die Quell-Cloud ist ausgegraut und nicht wählbar, eine andere Cloud ist ausgewählt, und der vollständige Pfad des Zielordners wird angezeigt" class="img-phone img-center" />

Sie sollten jetzt Schritt 3 sehen, **Choose the operation**.

### Schritt 4 — Backup wählen, nicht Sync

1. Tippen Sie auf **Backup**, markiert mit SAFE und „Same as rclone copy“.
2. Tippen Sie auf **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile, Schritt 3 von 5, Choose the operation: Das mit SAFE markierte Backup ist ausgewählt, und das mit CAUTION markierte Sync warnt, dass in der Quelle fehlende Dateien am Ziel gelöscht werden" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| Neue Dateien in der Quelle | Werden kopiert | Werden kopiert |
| Geänderte Dateien | Überschreiben das Ziel | Überschreiben das Ziel |
| Dateien, die nur am Ziel vorhanden sind | Bleiben erhalten | **Werden gelöscht** |

**Sync** gleicht den Zielordner an die Quelle an. Zeigt es auf einen Ordner mit anderen Dateien, entfernt es diese. Für eine einmalige Kopie zwischen Konten brauchen Sie es nicht.

### Schritt 5 — Festlegen, wann der Job läuft

1. Wählen Sie unter **When to run?** die Option „Manual only“.
2. Benennen Sie den Job auf der letzten Seite und lassen Sie **Wi-Fi only** eingeschaltet.
3. Lesen Sie die Zusammenfassung und tippen Sie auf **Create job**.

Sie sollten den Job jetzt im Tab **Sync** sehen.

## Erst Vorschau, dann ausführen

### Schritt 6 — Die Liste prüfen, bevor etwas kopiert wird

1. Öffnen Sie den Job und verwenden Sie **Preview changes**. Das ist ein Probelauf, der nichts kopiert.
2. Sehen Sie ADD, UPDATE und DELETE durch. Bei einem **Backup** in einen neuen Ordner sollte alles unter ADD stehen und DELETE leer sein.
3. Wenn die Liste stimmt, führen Sie den Job aus. Sie können ihn auch später mit **Run now** starten.
4. Lassen Sie die App bei einer langen Kopie geöffnet und das Handy am Ladegerät.

Sie sollten jetzt den Fortschritt mit einer Dateianzahl und die Schaltfläche **Stop** sehen.

„Von Cloud zu Cloud“ bedeutet, dass Sie die Dateien nicht selbst auf dem Handy speichern und wieder hochladen müssen. Es bedeutet nicht, dass Ihr Handy nichts tut: Rechnen Sie damit, dass die Daten über seine Verbindung laufen, herunter vom einen Konto und hinauf ins andere. Deshalb lohnt es sich, **Wi-Fi only** eingeschaltet zu lassen.

## Prüfen, ob es geklappt hat

1. Lesen Sie nach dem Lauf das Ergebnis: Die Anzahl bei Transferred sollte zur Vorschau passen, und Failed sollte 0 sein.
2. Öffnen Sie unter **Home** `Drive New`, gehen Sie zu `From old account` und öffnen Sie einige Dateien.
3. Verwenden Sie **Preview changes** noch einmal. Wenn sich in der Quelle nichts geändert hat, sollte ADD leer sein oder nur auflisten, was noch fehlt.
4. Lassen Sie die Originale in `Drive Old`, bis Sie das erledigt haben.

**RcloneView Mobile laden** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Was mit Google Docs, Sheets und Slides passiert

Das sind keine gewöhnlichen Dateien, deshalb kommen sie nicht so an, wie sie waren. Stand Dezember 2026 heißt es auf der [Google-Drive-Seite von rclone](https://rclone.org/drive/), dass sie standardmäßig als `.docx`, `.xlsx` und `.pptx` exportiert und beim Hochladen nicht zurückkonvertiert werden. Im neuen Konto erhalten Sie Office-Dateien. Ein Dokument, das ein Google-Dokument bleiben muss, geben Sie für das andere Konto frei und [erstellen dort eine Kopie](https://support.google.com/docs/answer/49114).

## Ein paar Dateien, ohne PLUS

**Copy** und **Move** bleiben im Dateibrowser innerhalb einer Cloud und funktionieren deshalb nicht zwischen Konten. Für ein paar Dateien:

1. Öffnen Sie in `Drive Old` das Menü „⋯“ der Datei und tippen Sie auf **Download**.
2. Starten Sie in `Drive New` einen Upload, wählen Sie **Files** und dann die heruntergeladene Datei.

Das belegt Platz auf Ihrem Handy, ist aber kostenlos.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| App während eines selbst gestarteten Laufs verlassen | Läuft ab iOS 26 weiter und erscheint als Live Activity; iOS kann ihn trotzdem beenden. Unter iOS 26 etwa 30 Sekunden | Läuft im Hintergrund weiter |
| „Run automatically“ (PLUS), falls Sie Wiederholungen möchten | iOS entscheidet, wann; keine genaue Uhrzeit. Kann der Job nicht innerhalb einer Stunde laufen, erhalten Sie eine Benachrichtigung zum Antippen | Läuft zur eingestellten Zeit, sobald „Alarms & reminders“ erlaubt ist |
| Wo **Download** speichert | Files-App > RcloneView | Download/RcloneView |
| So erhalten Sie PLUS | In-App-Kauf | Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

„Notify me“ ist auf beiden nur eine Erinnerung: Sie tippen darauf, um den Job zu starten.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Beide Einträge zeigen dieselben Dateien | Die Google-Seite hat Sie wieder mit dem ersten Konto angemeldet | Löschen Sie den zweiten Eintrag über sein Menü „⋯“ (Ihre Dateien bleiben in der Cloud) und wiederholen Sie Schritt 1 |
| „Sync is a PLUS feature“ | Die App läuft in der kostenlosen Version | Aktivieren Sie PLUS oder nutzen Sie den Weg über Herunterladen und Hochladen |
| Das Kopieren ist langsam, oder Google meldet ein Ratenlimit | Die gemeinsame Client-ID ist ausgelastet, oder es sind viele kleine Dateien | Warten Sie und führen Sie den Job erneut aus, oder importieren Sie Remotes mit eigener Client-ID ([warum es langsam ist](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)) |
| Eine sehr große Kopie bricht mittendrin ab | Die Google-Workspace-Limits erlauben pro Nutzer [750 GB an Uploads und Kopien in 24 Stunden](https://support.google.com/a/answer/172541) (Stand Dezember 2026), oder das neue Konto ist voll | Prüfen Sie den freien Speicher und führen Sie den Job am nächsten Tag erneut aus. Bereits kopierte Dateien werden übersprungen |
| „Re-authenticate“ erscheint | Die Anmeldung dieses Kontos ist abgelaufen | Tippen Sie darauf und melden Sie sich mit demselben Konto an |

## Was kostenlos ist und was PLUS braucht

- Beide Google-Konten hinzufügen, von Hand oder per QR: kostenlos
- Durchsuchen, Herunterladen und Hochladen: kostenlos
- Sync-Jobs mit **Backup**, **Sync** und **Preview changes**: PLUS

iPhone: PLUS als In-App-Kauf erwerben. Android: Lizenzschlüssel verwenden oder per QR aus RcloneView Desktop importieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn Sie das alte Konto endgültig aufgeben, arbeiten Sie die Anleitung [Schul-Google-Drive in ein privates Konto umziehen](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview) durch; ihre Prüfungen gelten für jedes Konto, das Sie bald verlieren. Wenn Sie auch RcloneView Desktop nutzen, importiert ein QR-Code alle Remotes auf das Handy, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile laden** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [rclone-Backend für Google Drive](https://rclone.org/drive/) · [Google: Speicher- und Upload-Limits](https://support.google.com/a/answer/172541) · [rclone-Forum: Ankündigung zur Google-Drive-Client-ID](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Verwandte Anleitungen:**

- [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Schulabschluss? Schul-Google-Drive in ein privates Konto umziehen](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [Zwei Google-Drive-Konten am Computer synchronisieren](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy, Sync und Move im Vergleich: Was löscht Dateien?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
