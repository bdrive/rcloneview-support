---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile: Ihr Smartphone mit Ihrer eigenen Cloud sichern, streamen und synchronisieren"
authors:
  - kai
description: "RcloneView Mobile sichert Smartphone-Fotos, streamt Medien und synchronisiert Ordner mit Google Drive, OneDrive, Amazon S3 oder Ihrem NAS — 68 Clouds, kein Konto nötig."
keywords:
  - RcloneView Mobile
  - Smartphone in der eigenen Cloud sichern
  - Smartphone-Fotos in Google Drive sichern
  - Videos aus der Cloud auf dem Smartphone streamen
  - Smartphone mit Amazon S3 synchronisieren
  - Smartphone-Backup auf Synology NAS
  - rclone-App für Android und iPhone
  - RcloneView Photo Backup
  - rclone-Remotes auf das Smartphone importieren
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile: Ihr Smartphone mit Ihrer eigenen Cloud sichern, streamen und synchronisieren

> Legen Sie die Fotos, Videos und Ordner Ihres Smartphones in Speicher ab, für den Sie bereits zahlen und den Sie selbst kontrollieren — ohne Befehle und ohne neues Konto.

Die meisten Backup-Apps für Smartphones drängen Sie in ihre eigene Cloud. RcloneView Mobile geht den umgekehrten Weg: Die App kommuniziert direkt mit 68 Clouds, darunter Google Drive, OneDrive, Amazon S3 und Ihr eigenes NAS, ohne Zwischenserver und ohne Anmeldung. Wenn Sie noch nie ein Cloud-Backup eingerichtet haben, zeigt Ihnen diese Anleitung, was die App kann und wie Ihr erstes Backup in wenigen Minuten läuft.

**RcloneView Mobile herunterladen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## Ihre Cloud auf zwei Wegen verbinden

Beide Wege sind kostenlos. **Add manually** öffnet die Auswahl "Add a cloud", gegliedert in Frequently used, Object Storage, File Servers, Cloud Drives und Wrappers. Google Drive und OneDrive melden sich über einen Browser an; Amazon S3 fragt nach Ihren Zugriffsschlüsseln; ein Synology NAS lässt sich unter File Servers hinzufügen, zum Beispiel über SFTP oder WebDAV.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile auf dem iPhone: die Auswahl „Add a cloud“ mit den Gruppen Frequently used und Object Storage" class="img-phone img-center" />

**Import from Desktop** ist schneller, wenn Sie RcloneView bereits auf einem Computer verwenden. Wählen Sie am Desktop **Send to Mobile**, scannen Sie den QR-Code mit "Start QR Scan" und geben Sie die 6-stellige PIN ein. Der QR-Code ist verschlüsselt und läuft nach 60 Sekunden ab, und nichts läuft über einen Server. Die Anmeldedaten bleiben im iOS Keychain bzw. im Android Keystore.

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="RcloneView Mobile auf dem iPhone: die Schritte für Import from Desktop mit der Schaltfläche Start QR Scan" class="img-phone img-center" />

In der kostenlosen Version können Sie in jeder verbundenen Cloud Dateien durchsuchen, hochladen, herunterladen, umbenennen und löschen.

## Fotos und Videos automatisch sichern

**Media Backup** (PLUS) lädt neue und vorhandene Fotos und Videos in einen von Ihnen gewählten Cloud-Ordner hoch. Die Einrichtung fragt "Where do we back up?" und dann nach der Ordnerstruktur — "Year / Month folders" ist der Standard. Dateien behalten ihr Originalformat (HEIC wird nicht konvertiert), und die App löscht niemals Cloud-Dateien.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Media Backup in RcloneView Mobile auf dem iPhone: Auswahl, wohin Fotos und Videos gesichert werden" class="img-phone img-center" />

Die Standardeinstellungen schonen Ihr Datenvolumen: "Only on Wi-Fi" ist aktiviert und "Minimum battery" liegt bei 30 %. Unter Android läuft das Backup als Vordergrunddienst; auf dem iPhone entscheidet iOS, wann die App im Hintergrund arbeiten darf, daher erfolgt der Großteil des Hochladens, während die App geöffnet ist. Sobald Elemente in der Cloud verifiziert sind, entfernt **Free up space** (PLUS, unter Android ab Android 11+) nur die übereinstimmenden Kopien von Ihrem Smartphone.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Backup-Regeln in RcloneView Mobile auf dem iPhone: Only on Wi-Fi und mindestens 30 % Akku" class="img-phone img-center" />

## Streamen ohne Herunterladen

**Streaming** (PLUS) spielt Videos, Musik und Fotos direkt aus der Cloud ab — ein Urlaubsvideo auf OneDrive oder einen Musikordner auf S3 — ohne Dateien auf dem Smartphone zu speichern. Fortsetzungspunkte, Untertitel und Audio im Hintergrund sind inklusive.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile auf dem iPhone spielt ein Video direkt vom NAS ab, mit Untertitel- und Audiosteuerung" class="img-phone img-center" />

## Ordner synchron halten

Der **Sync tab** (PLUS) führt Ordner-Jobs zwischen Clouds oder zwischen Smartphone und Cloud aus. Wählen Sie **Backup** (das Ziel wird nie gelöscht) oder **Sync** (das Ziel entspricht der Quelle) und prüfen Sie vor dem ersten Lauf "Preview changes". Ein Zeitplan kann "Notify me" verwenden, das eine Erinnerung sendet, die Sie zum Ausführen antippen. "Run automatically" startet den Job von selbst: unter Android zur eingestellten Zeit; auf dem iPhone entscheidet iOS, wann er läuft, und kann er nicht innerhalb einer Stunde laufen, erhalten Sie eine Benachrichtigung, die Sie zum Ausführen antippen.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile auf dem iPhone: Auswahl von Manual only, Notify me oder Run automatically für einen Sync-Job" class="img-phone img-center" />

## Erste Schritte

1. **Installieren Sie RcloneView: Photo Backup** von [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) oder aus dem [App Store](https://apps.apple.com/app/id6773249753).
2. Fügen Sie Ihre Cloud manuell hinzu oder importieren Sie jedes Remote aus RcloneView Desktop mit einem QR-Code — eine PLUS-Lizenz deckt beide Apps ab.
3. Aktivieren Sie PLUS: unter Android mit einem Lizenzschlüssel oder per QR-Import vom Desktop; auf dem iPhone auch in der App.
4. Öffnen Sie Media Backup, wählen Sie den Zielordner und starten Sie Ihr erstes Backup.

Die Erinnerungen auf Ihrem Smartphone landen in einer Cloud Ihrer Wahl, so organisiert, wie Sie es möchten.

---

**Verwandte Anleitungen:**

- [Google Fotos auf einer externen Festplatte oder einem NAS sichern — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Rclone-Konfiguration mit RcloneView sichern, migrieren und verwalten](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [rclone auf einem Synology NAS mit GUI nutzen: Kein SSH erforderlich](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
