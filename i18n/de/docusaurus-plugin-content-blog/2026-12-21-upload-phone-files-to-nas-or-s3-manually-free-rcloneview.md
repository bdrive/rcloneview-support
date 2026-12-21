---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "Fotos und Dateien vom Smartphone auf ein NAS oder einen S3-Bucket hochladen (kostenlos) — Schritt für Schritt mit RcloneView Mobile"
authors:
  - steve
description: "Laden Sie Fotos und Dateien vom Smartphone kostenlos mit RcloneView Mobile auf ein NAS oder einen S3-Bucket hoch: Speicher hinzufügen, Dateien wählen, in Transfers verfolgen."
keywords:
  - Fotos und Dateien vom Smartphone auf ein NAS oder einen S3-Bucket hochladen (kostenlos)
  - Fotos vom Handy auf NAS hochladen
  - Dateien vom iPhone in S3-Bucket hochladen
  - Android-App Upload in S3-Bucket
  - Handyfotos per WebDAV auf Synology NAS hochladen
  - Fotos vom Handy zu Wasabi hochladen
  - kostenlose S3-Upload-App iPhone Android
  - RcloneView Mobile Upload
  - App für Dateiübertragung vom Handy zum NAS
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Fotos und Dateien vom Smartphone auf ein NAS oder einen S3-Bucket hochladen (kostenlos) — Schritt für Schritt mit RcloneView Mobile

:::tip[Kurze Antwort]

- Fügen Sie Ihr NAS (WebDAV, SFTP oder SMB) oder Ihren S3-Bucket (Amazon S3, Wasabi und andere S3-kompatible Speicher) in RcloneView Mobile hinzu, öffnen Sie den Zielordner, tippen Sie auf Hochladen und wählen Sie **Photos & videos**, **Take photo** oder **Files**.
- Fünf Schritte. Halten Sie NAS-Adresse, Benutzer und Passwort bereit, oder Access Key, Secret Key und Endpoint des Buckets. Kein Konto, kein Server dazwischen.
- Manuelle Uploads und der Tab **Transfers** mit **Retry** sind Free. Das automatische Backup der ganzen Kamerarolle ist Media Backup (PLUS).

:::

Sie fotografieren vor Ort und wählen Ihre besten Aufnahmen auf dem Smartphone aus: ein paar Fotos, einige Clips, vielleicht RAW-Dateien, die von der Kamera in die Dateien-App gekommen sind. Diese Originale sollen auf Ihr eigenes NAS zu Hause und in einen S3-Bucket außer Haus, zwei Kopien unter Ihrer Kontrolle, und Sie wollen keine Abo-App, nur um sie dorthin zu bringen.

<!-- truncate -->

## Bevor Sie beginnen

- Ein iPhone mit iOS 15.0 oder neuer, oder ein Android-Smartphone mit Android 7.0 oder neuer.
- **Für das NAS:** ein Dateidienst, den das Smartphone erreicht, und ein Benutzer mit Schreibrecht auf einen freigegebenen Ordner. Auf einer Synology kann das das Paket [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), SFTP oder SMB sein.
- **Für den Bucket:** eine Access Key ID und ein Secret Access Key mit Schreibrecht auf den Bucket, dazu Region und Endpoint des Buckets.
- Etwa fünf Minuten für die erste Einrichtung. Danach ist jeder Upload drei Fingertipps.

## Einrichten

### Schritt 1 — RcloneView Mobile installieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play oder dem App Store.
2. Öffnen Sie die App. Es gibt keine Registrierung: Der Einstiegsbildschirm bietet **Import**, **Add manually** und **Maybe later**.

Sie sollten jetzt den Einstiegsbildschirm "Your desktop, in your hand." sehen.

Nutzen Sie bereits RcloneView Desktop mit dem NAS und dem Bucket? Tippen Sie auf **Import**, klicken Sie dann am Computer im Tab **Remote** auf **Send to Mobile**, scannen Sie den QR-Code und geben Sie die 6-stellige PIN ein. Der QR-Code läuft nach 60 Sekunden ab. Beide Remotes kommen auf einmal an, und Sie können zu Schritt 4 springen.

### Schritt 2 — Das NAS hinzufügen

1. Tippen Sie auf **Add manually**. Die Auswahl **Add a cloud** umfasst die 68 Clouds der App und öffnet sich mit den Gruppen "Frequently used", "Object Storage", "File Servers", "Cloud Drives" und "Wrappers".
2. Tippen Sie unter "File Servers" auf das Protokoll, das Ihr NAS anbietet. Hier wird WebDAV verwendet.
3. Füllen Sie das Formular aus:
   - **Remote name:** `My NAS`
   - **Url:** Ihre NAS-Adresse mit `https://` und dem im WebDAV-Server-Paket eingestellten Port, in der Form `https://nas.example.com:port`
   - **User** und **Pass:** der NAS-Benutzer, der in den freigegebenen Ordner schreiben darf
4. Tippen Sie auf **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView Mobile Formular Add WebDAV mit Remote name My NAS, der Url https://nas.example.com/webdav, User demo, leerem Pass-Feld, Advanced settings und der Schaltfläche Save and verify" class="img-phone img-center" />

Sie sollten jetzt `My NAS` unter "My clouds" im Tab **Home** sehen. Das Passwort landet im iOS-Schlüsselbund bzw. im Android Keystore; die App legt keine rclone.conf-Datei auf dem Smartphone ab.

Bei SFTP fragt das Formular nach rclones `host`, `user` und `pass`; bei SMB ist der Freigabename der erste Ordner des Pfads ([rclone SFTP](https://rclone.org/sftp/), [rclone SMB](https://rclone.org/smb/)).

### Schritt 3 — Den S3-Bucket hinzufügen

1. Öffnen Sie die Auswahl **Add a cloud** erneut und tippen Sie `S3` in das Suchfeld, oder schauen Sie unter "Object Storage".
2. Tippen Sie auf die Karte Ihres Anbieters, zum Beispiel Amazon S3 oder Wasabi.
3. Füllen Sie die Felder aus, die das Formular zeigt. Es sind rclones S3-Optionen ([rclone S3](https://rclone.org/s3/)): `access_key_id`, `secret_access_key`, `region` und bei Wasabi der `endpoint` der Region Ihres Buckets. Stand Dezember 2026 nennt Wasabis [Liste der Service-URLs](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) `s3.wasabisys.com` für US East 1.
4. Geben Sie einen Namen ein, zum Beispiel `Offsite Bucket`, und speichern Sie.

Sie sollten jetzt `Offsite Bucket` neben `My NAS` im Tab **Home** sehen. Öffnen Sie es: Ihre Buckets erscheinen als oberste Ordner.

### Schritt 4 — Den Zielordner öffnen

1. Tippen Sie unter **Home** auf `My NAS` und navigieren Sie zum Ordner für dieses Shooting, zum Beispiel `Photos/2026 Summer`.
2. Wenn er noch nicht existiert, verwenden Sie **New folder**.

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="RcloneView Mobile Dateibrowser in Home NAS WebDAV, Photos, 2026 Summer mit den jpg-Dateien IMG_2041 bis IMG_2049, Größen, Datumsangaben und der Upload-Schaltfläche" class="img-phone img-center" />

Sie sollten jetzt den Inhalt des Ordners mit Größen und Datumsangaben sehen. Der Screenshot verwendet ein Demo-Remote namens Home NAS WebDAV.

### Schritt 5 — Die Dateien hochladen

1. Tippen Sie auf die Upload-Schaltfläche. Ein Blatt zeigt den Zielordner und drei Quellen.
2. Wählen Sie die Quelle:
   - **Photos & videos** — Aufnahmen und Clips aus der Fotomediathek wählen.
   - **Take photo** — jetzt fotografieren und das Bild direkt in diesen Ordner hochladen.
   - **Files** — Dokumente oder RAW-Dateien aus der Dateien-App (iPhone) oder der Dateiauswahl (Android) wählen.

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="RcloneView Mobile Upload-Blatt für das Ziel Home NAS WebDAV, Documents, mit den Optionen Photos and videos, Take photo und Files" class="img-phone img-center" />

3. Wählen Sie die Dateien aus und bestätigen Sie.

Sie sollten die Uploads jetzt im Tab **Transfers** unter "Preparing" und "In progress" sehen, danach unter "Recently completed". Wenn ein Name im Ordner schon existiert, behält **Add numbers and continue** beide Dateien.

### Die zweite Kopie anlegen

Wiederholen Sie die Schritte 4 und 5 mit `Offsite Bucket`. Laden Sie ein zweites Mal vom Smartphone hoch: **Move** und **Copy** im Dateibrowser funktionieren nur innerhalb einer Cloud und können den NAS-Ordner daher nicht in den Bucket kopieren.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Prüfen, ob es geklappt hat

1. Öffnen Sie `My NAS` und den Shooting-Ordner. Jede Datei sollte mit Größe und Datum aufgeführt sein.
2. Öffnen Sie den Tab **Transfers**. Unter "Failed" sollte nichts übrig sein. **Transfer history** behält den Verlauf, auch nachdem Sie die App geschlossen haben.
3. Für eine Datei, die Sie mit einem Editor teilen möchten, tippen Sie darauf, wählen **Get info** und **Copy path**.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Upload-Quellen | **Photos & videos**, **Take photo**, **Files** | Gleich |
| "My device" in der App | Nur der eigene Ordner der App: Dateien > Auf meinem iPhone > RcloneView | Der gesamte gemeinsame Speicher, nachdem "All files access" erteilt wurde |
| Wo **Download** speichert | Dateien-App > RcloneView | Download/RcloneView |
| PLUS erhalten | In-App-Kauf | Ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Save and verify** schlägt für das NAS fehl | Falsche URL, falscher Port, Benutzer oder Passwort, oder der WebDAV/SFTP/SMB-Dienst ist aus | Öffnen Sie dieselbe Adresse mit demselben Benutzer an einem Computer, korrigieren Sie das Formular und prüfen Sie erneut |
| Uploads landen unterwegs unter "Failed" | Die NAS-Adresse funktioniert nur im Heimnetz | Tippen Sie auf **Retry all**, wenn Sie wieder im Heim-WLAN sind |
| Der Bucket bleibt leer oder meldet beim Öffnen Fehler | Falsche `region` oder falscher `endpoint`, oder ein Schlüssel ohne Schreibrecht | Kopieren Sie den Endpoint aus der Regionsliste Ihres Anbieters und prüfen Sie die Rechte des Schlüssels |
| "Re-authenticate" erscheint | Eine Cloud-Anmeldung ist abgelaufen | Tippen Sie darauf und melden Sie sich erneut an; die Einstellungen Ihres Remotes bleiben erhalten |
| "Media backup is a PLUS feature" | Sie haben den Tab **Media Backup** (PLUS) mit Free geöffnet | Der manuelle Upload aus dem Dateibrowser bleibt Free; Media Backup (PLUS) braucht eine PLUS-Lizenz |

## Weitergehen

Manuelles Hochladen passt zu einem ausgewählten Shooting. Wenn jedes neue Foto und Video das Smartphone von selbst verlassen soll, ist das **Media Backup** (PLUS): Es kopiert neue und vorhandene Einträge der Kamerarolle in einen gewählten Ordner, löscht nie Cloud-Dateien und sichert beide Dateien eines RAW+JPG-Paars. Ein Sync-Job (PLUS) im Tab **Sync** kann diesen Ordner danach vom NAS in den Bucket kopieren, von Cloud zu Cloud.

## Was kostenlos ist und was PLUS braucht

- Ein NAS oder einen S3-Bucket hinzufügen sowie QR-Import aus RcloneView Desktop: Free.
- Durchsuchen, hochladen, herunterladen, **New folder**, umbenennen, verschieben und kopieren innerhalb einer Cloud: Free.
- Der Tab **Transfers**, **Retry** und **Transfer history**: Free.
- Media Backup und Sync-Jobs: PLUS.

iPhone: PLUS per In-App-Kauf erwerben. Android: mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn das Shooting auf dem NAS und im Bucket liegt, lesen Sie [RcloneView Mobile: Smartphone mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), um zu sehen, was die App sonst noch mit denselben zwei Remotes kann. Sie nutzen schon RcloneView Desktop? Importieren Sie alle Remotes mit einem QR-Code aufs Smartphone, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [Wasabi Service-URLs](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Verwandte Anleitungen:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 und S3-kompatible Speicher](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Android-Fotos automatisch auf ein Synology NAS sichern](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile: Smartphone mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
