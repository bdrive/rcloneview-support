---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "3-2-1-Backup zu Hause: Ein NAS plus eine Cloud, eingerichtet vom Desktop aus"
authors:
  - kai
description: "3-2-1-Backup zu Hause mit RcloneView: Kopieren Sie Ihr NAS mit einem Job vom Desktop aus nach Backblaze B2 und auf ein USB-Laufwerk, prüfen Sie das Ergebnis und planen Sie ihn dann."
keywords:
  - "3-2-1-Backup zu Hause NAS plus eine Cloud"
  - 3-2-1-Backup Synology Backblaze B2
  - NAS Offsite-Backup in die Cloud
  - NAS auf externes USB-Laufwerk und Cloud sichern
  - rclone NAS nach Backblaze B2 kopieren GUI
  - eine Quelle mehrere Ziele Backup
  - Heim-NAS-Backup vom Desktop
  - RcloneView 1:N Kopierjob
  - NAS-Backup nach B2 planen
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 3-2-1-Backup zu Hause: Ein NAS plus eine Cloud, eingerichtet vom Desktop aus

:::tip[Kurze Antwort]

- Behalten Sie die Originale auf Ihrem NAS und führen Sie vom Desktop aus einen Copy-Job aus, der denselben Ordner auf ein USB-Laufwerk und in einen Backblaze-B2-Bucket schreibt. Das sind drei Kopien auf zwei Medienarten, eine davon außer Haus.
- 6 Schritte, kein Terminal: NAS verbinden, B2 verbinden, USB-Ordner wählen, Job mit zwei Zielen anlegen, Dry Run, ausführen.
- Remotes, der 1:N-Job, Dry Run und Job History sind kostenlos. Für die nächtliche Ausführung braucht es Job Scheduling (PLUS).

:::

Ihre Familienfotos, gescannten Dokumente und Medien liegen alle auf einem NAS zu Hause. RAID schützt vor einer ausgefallenen Festplatte, aber nicht vor Feuer, Diebstahl oder Ransomware, die die Freigaben verschlüsselt. Sie möchten eine weitere Kopie außer Haus, ohne die Befehlszeile zu lernen.

<!-- truncate -->

## Bevor Sie beginnen

Die 3-2-1-Regel, wie Backblaze sie [beschreibt](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) (Stand Dezember 2026): drei Kopien Ihrer Daten, auf zwei verschiedenen Speichermedien, eine Kopie außer Haus. Hier sind das das NAS (Kopie 1), ein USB-Laufwerk (Kopie 2) und Backblaze B2 (Kopie 3, außer Haus).

- **Ein Desktop-PC oder Laptop** mit RcloneView 1.7 oder neuer (Windows, macOS oder Linux). RcloneView ist eine Desktop-GUI-App, kein NAS-Paket: Es läuft auf Ihrem Computer und erreicht das NAS über das Netzwerk. Die Daten fließen NAS → Computer → USB-Laufwerk und B2, daher muss der Computer während eines Laufs eingeschaltet sein.
- **Ein Dateidienst auf dem NAS**: SMB, SFTP oder WebDAV aktiviert und ein NAS-Konto, das die zu sichernden Freigaben lesen kann.
- **Ein Backblaze-B2-Bucket** und ein Anwendungsschlüssel (Key ID + Application Key). Backblaze erklärt Schlüssel unter [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys).
- **Ein USB-Laufwerk**, am Computer angeschlossen, mit genug freiem Platz für die zu sichernden Ordner.

## Schritt 1 — Das NAS verbinden

1. Wenn ein Synology-NAS im selben Netzwerk ist, listet RcloneView es automatisch auf (**Auto-detect Synology NAS** in den General settings). Wählen Sie es aus und wählen Sie eine Verbindungsmethode: **WebDAV**, **SMB**, **FTP** oder **SFTP**.
2. Andernfalls klicken Sie auf der Registerkarte **Remote** auf **+ New Remote** und wählen selbst SMB, SFTP oder WebDAV.
3. Geben Sie den Host (zum Beispiel `192.168.1.100`) und den Port (bei WebDAV die vollständige URL) sowie Ihren NAS-**Username** und Ihr **Password** ein. Ändern Sie den **Remote Name** in etwas Eindeutiges, etwa `HomeNAS`.
4. Klicken Sie auf **Add Remote**.

Jetzt sollten Sie Ihre NAS-Freigaben sehen, wenn Sie das Remote in einem Explorer-Bereich öffnen. Unser Tutorial [Synology-NAS-Integration mit RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) behandelt jede Verbindungsmethode.

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="RcloneView-Liste der im lokalen Netzwerk erkannten Synology-NAS-Geräte mit Gerätename, IP-Adresse und DSM-Port" class="img-large img-center" />

## Schritt 2 — Backblaze B2 verbinden

1. Klicken Sie auf **+ New Remote** und geben Sie `b2` in die Suchleiste ein. Wählen Sie **Backblaze B2**.
2. Geben Sie einen **Remote name** ein (zum Beispiel `B2Offsite`).
3. Fügen Sie die Key ID in **account** und den Application Key in **key** ein.
4. Klicken Sie auf **Add Remote**.

Jetzt sollten Sie Ihren Bucket sehen, wenn Sie `B2Offsite` in einem Explorer-Bereich öffnen. Details: [Backblaze-B2-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="RcloneView-Formular für ein Backblaze-B2-Remote mit den Feldern Remote name, account und key und der Schaltfläche Add Remote" class="img-large img-center" />

## Schritt 3 — Den Ordner auf dem USB-Laufwerk wählen

1. Öffnen Sie einen zweiten Explorer-Bereich und wählen Sie Ihre lokalen Datenträger.
2. Öffnen Sie das USB-Laufwerk und legen Sie einen Ordner für das Backup an, etwa `NAS-Backup` (Rechtsklick › **New Folder**).

Jetzt sollten Sie den leeren Ordner im Bereich sehen. Wenn das Laufwerk unter macOS nicht erscheint, durchsuchen Sie `/Volumes` und legen Sie ein Alias-Remote dafür an (siehe [Externe SSD unter macOS](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Schritt 4 — Einen Copy-Job mit zwei Zielen anlegen

Verwenden Sie **Copy**, nicht **Sync**. Eine Einweg-Synchronisation gleicht jedes Ziel an das NAS an, sodass eine auf dem NAS gelöschte oder verschlüsselte Datei beim nächsten Lauf auch im Backup gelöscht oder überschrieben wird. Copy fügt nur hinzu und aktualisiert; es entfernt nie Dateien aus dem Ziel.

1. Klicken Sie auf der Registerkarte **Home** auf **Copy**. Der Job-Dialog öffnet sich bei **Configure Storage**.
2. Wählen Sie die Quelle: `HomeNAS` und die zu schützende Freigabe, zum Beispiel `/photo`.
3. Wählen Sie das erste Ziel: `B2Offsite` und einen Ordner in Ihrem Bucket, zum Beispiel `home-nas/photo`.
4. Klicken Sie auf **Add Destination** und wählen Sie den USB-Ordner aus Schritt 3.
5. Geben Sie einen **Job Name** nur mit Buchstaben, Ziffern, `-` oder `_` ein, zum Beispiel `nas-photo-321`.
6. Klicken Sie mit **Next** durch **Advanced Settings** und **Filtering Settings**; für den ersten Lauf passen die Standardwerte. Klicken Sie auf **Save to Jobs**.

Jetzt sollten Sie `nas-photo-321` im Job Manager sehen. Eine Quelle an mehrere Ziele (1:N) ist kostenlos, und jedes Ziel erhält denselben Inhalt.

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="RcloneView-Job-Dialog, Schritt Configure Storage unter macOS, mit einer Quelle und zwei Zielen und der Schaltfläche Add Destination; dieses Beispiel nutzt Google Drive:Photos als Quelle sowie Home NAS:Backups und MEGA:Photos als Ziele" class="img-large img-center" />

*Beispiel aus dem Sync-Dialog mit Demo-Ordnern. Der Copy-Job nutzt denselben Schritt Configure Storage; Ihre Quelle ist die NAS-Freigabe, Ihre Ziele sind B2 und der USB-Ordner.*

## Schritt 5 — Mit Dry run eine Vorschau anzeigen

1. Wählen Sie im **Job Manager** den Job aus und klicken Sie auf **Dry run** (siehe [Jobs ausführen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Lesen Sie die Vorschau: die Liste der Dateien, die in jedes Ziel kopiert werden. Ein Copy-Job listet nichts zum Löschen auf.
3. Wenn die Liste stimmt, klicken Sie in der Vorschau auf **Run**. Es wird genau der Job ausgeführt, den Sie in der Vorschau gesehen haben.

Jetzt sollten Sie den Job unten auf der Registerkarte **Transfer** laufen sehen, mit Fortschritt, Dateianzahl und Größe. Der erste Lauf kopiert alles und dauert am längsten; spätere Läufe kopieren nur neue und geänderte Dateien.

## Schritt 6 — Prüfen, ob es funktioniert hat

1. Klicken Sie im **Job Manager** auf das Symbol **History** neben dem Job. Bei mehreren Zielen hat jedes Ziel eine eigene Registerkarte. Der **Status** des Laufs sollte **Completed** sein, mit ausgefüllten Werten für **Files** und **Total Size**.
2. Öffnen Sie die Job-Details: **Changed Items** listet jede Datei mit der Aktion **Transferred** (oder **Failed**).
3. Durchsuchen Sie `B2Offsite` und den USB-Ordner in Explorer-Bereichen und öffnen Sie ein paar Dateien.

Lautet der Status **Errored**, zeigen die Details, welche Dateien fehlgeschlagen sind. Führen Sie den Job erneut aus: Bereits kopierte Dateien werden übersprungen.

<RvCta title="Ein Job, drei Kopien Ihres NAS" subtitle="RcloneView kopiert eine NAS-Freigabe mit einem Job vom Desktop aus auf ein USB-Laufwerk und in einen Backblaze-B2-Bucket, mit einer Vorschau, bevor etwas geschrieben wird." bullets={["Eine Quelle, mehrere Ziele, kostenlos", "Dry-Run-Vorschau vor jedem Lauf", "Nächtliche Läufe mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

Ein Backup, an das man denken muss, wird irgendwann ausgelassen. Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt den Job für Sie aus:

1. Bearbeiten Sie im Job Manager `nas-photo-321` und gehen Sie zum Schritt **Scheduling**.
2. Wählen Sie **Simple** und **Every day**, oder wählen Sie **Advanced**, um mit den Crontab-Feldern eine genaue Uhrzeit festzulegen (zum Beispiel Minute `0` und Hour `2` für jede Nacht um 2:00 Uhr, wenn der Computer an, aber unbenutzt ist).
3. Klicken Sie auf **Simulate**, um die nächsten Ausführungszeiten zu sehen, und speichern Sie.

Geplante Jobs laufen aus dem Hauptfenster von RcloneView, lassen Sie die App also laufen (sie kann im System Tray bleiben) und verhindern Sie, dass der Computer zu dieser Zeit in den Ruhezustand geht.

Copy behält jede Datei, aber eine auf dem NAS überschriebene Datei ersetzt auch im Backup die alte Version. **Keep old versions** (PLUS) in den **Advanced Settings** verschiebt die ersetzte Datei in einen Backup-Ordner mit Zeitstempel, und **Versions to keep** begrenzt, wie viele dieser Ordner erhalten bleiben. Der Backup-Ordner darf sich nicht mit dem Ziel überschneiden. Siehe [Versionierte Backups mit backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview).

Um zu erfahren, wenn ein Lauf fehlschlägt: E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos; siehe [E-Mail-Benachrichtigungen für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Sign-in failed** beim NAS-Remote | Falsches NAS-Passwort; RcloneView stoppt die Wiederholungen, damit das NAS Ihre IP nicht sperrt | Klicken Sie auf **Edit Remote**, korrigieren Sie das Passwort, dann **Retry** |
| Das NAS ist nicht in der Erkennungsliste | Das NAS ist in einem VLAN oder einem anderen Netzwerksegment, wo die automatische Erkennung es möglicherweise nicht findet | Fügen Sie das Remote per IP mit **+ New Remote** hinzu. Siehe [Synology-NAS-Erkennungsfehler beheben](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| USB-Laufwerk fehlt unter macOS | macOS-Dateiberechtigungen, oder das Volume wird nicht aufgeführt | Durchsuchen Sie `/Volumes` und legen Sie ein Alias-Remote an |
| B2-Lauf endet mit **Errored** | Schlüssel ohne Zugriff auf den Bucket, oder eine Bucket-Obergrenze (Cap) | Prüfen Sie den Bucket-Zugriff des Schlüssels. Siehe [Backblaze-B2-Upload-Fehler beheben](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Der nächtliche Lauf fand nicht statt | Computer im Ruhezustand, oder die App war geschlossen | Siehe [Geplante Synchronisation läuft nicht](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## FAQ

**Kann ich RcloneView stattdessen auf dem NAS installieren?** Nein. RcloneView ist eine GUI-Desktop-App und kann nicht headless laufen. Für einen Server führen Sie dort rclone selbst aus und verbinden RcloneView über **Rclone Connections** auf der Registerkarte Settings damit.

**Warum kein Sync-Job mit zwei Zielen?** Sync spiegelt Löschungen. Für ein Backup ist Copy die sicherere Wahl; fügen Sie **Keep old versions** hinzu, wenn Sie auch alte Dateiversionen möchten.

**Kann ich mehrere Freigaben sichern?** Ja. Legen Sie einen Copy-Job pro Freigabe an oder wählen Sie einen übergeordneten Ordner als Quelle.

## Was kostenlos ist und was PLUS braucht

- NAS- und Backblaze-B2-Remotes, Explorer: kostenlos.
- Copy-Job mit mehreren Zielen (1:N), Dry Run, Job History: kostenlos.
- E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server: kostenlos.
- Job Scheduling: PLUS.
- Keep old versions (Backup Versioning): PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Üben Sie eine Wiederherstellung, bevor Sie sie brauchen: Kopieren Sie einen Ordner aus B2 in einen Testordner zurück. [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) führt durch jede Seite des Job-Dialogs.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Backblaze: Die 3-2-1-Backup-Strategie](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze: App Keys erstellen und verwalten](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Job-Planung und automatische Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Versionierte Backups mit backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [Geplante Synchronisation läuft nicht](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
