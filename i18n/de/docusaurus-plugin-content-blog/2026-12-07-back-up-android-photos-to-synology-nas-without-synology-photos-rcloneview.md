---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Android-Fotos automatisch auf einem Synology NAS sichern (ohne Synology Photos) — über SMB, SFTP oder WebDAV"
authors:
  - casey
description: "Sichern Sie Android-Fotos automatisch mit RcloneView Mobile über SMB, SFTP oder WebDAV auf einem Synology NAS — ohne Synology Photos, nur mit einem freigegebenen Ordner und der App."
keywords:
  - Android-Fotos automatisch auf einem Synology NAS sichern (ohne Synology Photos)
  - Android-Fotos auf Synology NAS sichern
  - Android-Foto-Backup Synology ohne Synology Photos
  - Android-Foto-Backup über SMB
  - Android-Foto-Backup über SFTP
  - Android-Foto-Backup über WebDAV
  - Synology NAS Foto-Backup App Android
  - RcloneView Mobile Media Backup NAS
  - automatisches Handy-Backup auf das Heim-NAS
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android-Fotos automatisch auf einem Synology NAS sichern (ohne Synology Photos) — über SMB, SFTP oder WebDAV

:::tip[Kurze Antwort]

- RcloneView Mobile verbindet sich über SMB, SFTP oder WebDAV direkt mit einem freigegebenen Ordner auf Ihrem Synology, und **Media Backup** (PLUS) kopiert neue und vorhandene Fotos und Videos im Hintergrund dorthin. Auf dem NAS wird außer dem Dateidienst nichts installiert.
- Sechs Schritte: Benutzer und Ordner in DSM vorbereiten, PLUS aktivieren, das NAS hinzufügen, dann Ordner, Struktur und Regeln wählen. Halten Sie NAS-Adresse, Benutzer und Passwort bereit.
- Das NAS hinzufügen und durchsuchen ist kostenlos. Media Backup ist PLUS; unter Android aktivieren Sie es mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop.

:::

Auf Ihrem Synology liegen bereits die Familiendokumente und alte Laptop-Sicherungen, und Sie möchten auch die Kamerarolle des Handys dort haben, ohne eine Foto-Suite einzurichten. Jedes neue Foto und Video Ihres Android-Handys soll von selbst in einen NAS-Ordner kopiert werden, während das Handy im heimischen WLAN ist.

<!-- truncate -->

## Bevor Sie beginnen

- Ein Android-Handy mit Android 7.0 oder neuer.
- Ein Synology NAS in Ihrem Heimnetz mit seiner lokalen Adresse (zum Beispiel `192.168.1.20`) oder einem Hostnamen.
- Ein DSM-Benutzer, der in einen freigegebenen Ordner schreiben darf. Ein eigener Benutzer und ein Ordner wie `phone-backup` halten die Sicherung vom Rest getrennt.
- Ein in DSM aktivierter Dateidienst: SMB, SFTP oder WebDAV (siehe Tabelle unten).
- Eine PLUS-Lizenz: Media Backup (PLUS) benötigt eine, und die App hat keine In-App-Testversion.
- Der erste Lauf lädt die gesamte Kamerarolle hoch: Starten Sie ihn im WLAN, während das Handy lädt.

Die Sicherung schreibt gewöhnliche Dateien in den freigegebenen Ordner. Sie benötigt weder Synology Photos noch ein anderes Paket auf dem NAS.

## Festlegen, wie das Handy das NAS erreicht

RcloneView Mobile erreicht das NAS über die Protokoll-Backends von rclone, die zu seinen 68 Clouds gehören. Wählen Sie das, was Ihr NAS bereits anbietet.

| Protokoll | In DSM aktivieren | Was das App-Formular abfragt |
|---|---|---|
| SMB | Den SMB-Dienst ([Synology: Windows/macOS-Dateidienst](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)). Wenn Ihre Computer die NAS-Freigaben bereits öffnen, ist er aktiv | `host`, `user`, `pass`; der Freigabename ist der erste Ordner des Pfads ([rclone SMB](https://rclone.org/smb/)) |
| SFTP | Den SFTP-Dienst ([Synology: SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`, `user`, `pass` und `port`, falls Sie ihn geändert haben ([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | Das Paket WebDAV Server ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**, **User**, **Pass** ([rclone WebDAV](https://rclone.org/webdav/)) |

Eine lokale Adresse wie `192.168.1.20` erreicht das NAS nur aus Ihrem Heimnetz. Uploads von unterwegs schlagen fehl und warten auf **Retry** – passend für ein Handy, das jeden Abend nach Hause kommt.

## Einrichten

### Schritt 1 — Benutzer und Ordner auf dem NAS vorbereiten

1. Erstellen Sie in DSM den freigegebenen Ordner für die Sicherung, zum Beispiel `phone-backup`.
2. Geben Sie Ihrem DSM-Benutzer Lese-/Schreibrechte darauf.
3. Aktivieren Sie den oben gewählten Dateidienst.

Sie sollten `phone-backup` jetzt von einem Computer aus mit dem Passwort dieses Benutzers öffnen können.

### Schritt 2 — App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play.
2. Öffnen Sie in **Settings** License Management und verwenden Sie **Register license** (Ihre E-Mail-Adresse und der 16-stellige Schlüssel). Hat RcloneView Desktop auf Ihrem Computer bereits PLUS, bringt **Import QR from desktop** die Lizenz zusammen mit Ihren Remotes mit.

In **Settings** sehen Sie jetzt Ihre Lizenz statt "Using RcloneView for free".

### Schritt 3 — Das NAS hinzufügen

1. Tippen Sie im Einführungsbildschirm auf **Add manually** oder öffnen Sie später die Auswahl **Add a cloud**.
2. Sehen Sie unter "File Servers" nach oder geben Sie `WebDAV`, `SFTP` oder `SMB` in das Suchfeld ein.
3. Geben Sie dem Remote einen Namen, zum Beispiel `My NAS`, und füllen Sie die Felder aus der Tabelle aus. Bei WebDAV ist die **Url** Ihre NAS-Adresse mit dem Port des WebDAV Servers und `https://`.
4. Tippen Sie auf **Save and verify**.

Sie sehen jetzt `My NAS` unter "My clouds" im Tab **Home**. Öffnen Sie es und navigieren Sie zu `phone-backup`, um zu prüfen, dass der Benutzer den Ordner sieht.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="RcloneView-Mobile-Formular Add WebDAV mit dem Remote-Namen My NAS, der Url https://nas.example.com/webdav, dem Benutzer demo, einem leeren Pass-Feld, Advanced settings und dem Button Save and verify" class="img-phone img-center" />

Die Adresse im Screenshot ist ein Beispiel. Das Passwort wird im Android Keystore gespeichert.

Haben Sie das NAS schon in RcloneView Desktop? Wählen Sie stattdessen **Import**, scannen Sie den QR-Code von **Send to Mobile** und geben Sie die 6-stellige PIN ein. So müssen Sie Adresse und Passwort nicht eintippen.

### Schritt 4 — Media Backup auf den NAS-Ordner richten

1. Tippen Sie auf den Tab **Media Backup**, gehen Sie durch die Einführung und erlauben Sie den Zugriff auf Fotos und Videos.
2. Wählen Sie unter "Where do we back up?" `My NAS`.
3. Legen Sie den Sicherungsordner in Ihrer Freigabe fest, zum Beispiel `phone-backup/media-backup` (bei SMB steht der Freigabename vorne).

Sie sehen jetzt das NAS ausgewählt und den vollständigen Zielpfad in der Vorschau.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView-Mobile-Bildschirm Where do we back up? mit ausgewähltem Remote Home NAS WebDAV, außerdem aufgelistet SFTP Server, S3 Archive und Encrypted NAS, media-backup als Sicherungsordner und eine Pfadvorschau" class="img-phone img-center" />

Der Screenshot zeigt ein Demo-Remote namens Home NAS WebDAV; in Ihrer Liste steht `My NAS`. Ein Handy hat ein Sicherungsziel. Wählen Sie hier das NAS und kopieren Sie vom NAS weiter, wenn Sie eine zweite Kopie möchten (siehe Weiterführend).

### Schritt 5 — Die Ordnerstruktur wählen

1. Lassen Sie unter "Folder layout" **Year / Month folders** eingestellt.

Die Struktur erscheint jetzt in der Zusammenfassung; auf dem NAS entstehen Ordner im Stil `2026/12`.

### Schritt 6 — Sicherungsregeln festlegen und starten

1. Lassen Sie unter "Backup rules" **Only on Wi-Fi** eingeschaltet und **Minimum battery** auf 30 %.
2. Lassen Sie **Photos** und **Videos** eingeschaltet; schalten Sie Screenshots ein, wenn Sie sie möchten.
3. Tippen Sie auf **Start backup**.

Sie sehen jetzt "Looking through your media", während die App die Mediathek durchsucht, gefolgt von der Anzahl der Uploads.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView-Mobile-Bildschirm Backup rules mit Only on Wi-Fi an, Minimum battery 30 %, Photos und Videos an, Screenshots aus und dem Button Start backup" class="img-phone img-center" />

Die Dateien landen im Originalformat auf dem NAS: HEIC wird nicht umgewandelt, und RAW+JPG-Paare werden beide hochgeladen.

## Im Hintergrund weiterlaufen lassen

Unter Android läuft Media Backup nach dem Verlassen der App als Vordergrunddienst weiter. Die Akkuverwaltung des Herstellers kann ihn trotzdem stoppen; stellen Sie die Akkunutzung der App daher wie von der App empfohlen auf **Unrestricted**. Wenn sich einen Tag lang nichts bewegt, erhalten Sie die Erinnerung "Backup hasn't progressed for a day".

## Prüfen, ob es funktioniert hat

1. Öffnen Sie im Tab **Home** `My NAS` und navigieren Sie in die Ordner `Year / Month`. Die neuesten Fotos sollten dort sein.
2. Tippen Sie im Tab **Media Backup** unter "Check backup integrity" auf **Run check now**. Die App vergleicht die Medien des Handys mit der Kopie auf dem NAS.
3. Schalten Sie **Monthly auto check** ein, damit sich der Vergleich von selbst wiederholt.

Sie sollten jetzt `All items verified ({count})` sehen. "Missing files detected" bedeutet, dass einige Elemente nie angekommen sind; die Prüfung lädt sie erneut hoch.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone und Android

| | Android | iPhone |
|---|---|---|
| Hintergrundsicherung | Vordergrunddienst; Akkunutzung auf **Unrestricted** stellen | iOS entscheidet, wann die App laufen darf, daher erfolgen die meisten Uploads bei geöffneter App |
| Fotozugriff | Liest Originale mit Standortdaten | "Only the photos you selected will be backed up", wenn Sie eingeschränkten Zugriff gewährt haben |
| PLUS erhalten | Lizenzschlüssel oder QR-Import aus RcloneView Desktop | In-App-Kauf, Lizenzschlüssel oder QR-Import |

## Weiterführend

- **Free up space** (PLUS, in Media Backup) entfernt Fotos vom Handy erst, wenn jedes mit seiner NAS-Kopie übereinstimmt. Android 11+ ist erforderlich. Tippen Sie auf **Start check** und dann auf `Remove {count} ({size})`; entfernte Elemente bleiben 30 Tage im System-Papierkorb und im **Trash** der App.
- **Eine externe Kopie:** Ein Sync-Job (PLUS) im Tab **Sync** kann `phone-backup` vom NAS in eine Cloud wie Backblaze B2 kopieren. Wählen Sie **Backup** als Vorgang, damit am Ziel nichts gelöscht wird.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Save and verify** schlägt fehl | Falsche Adresse, falscher Port oder falsches Passwort, oder der Dateidienst ist aus | Den Dienst in DSM prüfen und sich mit demselben Benutzer von einem Computer anmelden |
| Uploads schlagen unterwegs fehl | Die NAS-Adresse ist eine Heimnetz-Adresse | Zu Hause auf **Retry** tippen oder **Only on Wi-Fi** eingeschaltet lassen und aufholen lassen |
| Uploads stoppen bei ausgeschaltetem Bildschirm | Die Akkuverwaltung hat die App pausiert | Akkunutzung auf **Unrestricted** stellen |
| "Media backup is a PLUS feature" | Keine PLUS-Lizenz auf dem Handy | **Register license** oder den QR-Code aus RcloneView Desktop importieren |
| Fehlergrund bei einigen Elementen | Dem Benutzer fehlt die Schreibberechtigung für den Ordner | Dem DSM-Benutzer Lese-/Schreibrechte auf die Freigabe geben, dann auf **Retry** tippen |

## FAQ

**Wenn ich ein Foto auf dem Handy lösche, verschwindet es dann vom NAS?** Nein. Media Backup kopiert nur ("We never delete cloud files").

**Bleiben Live Photos erhalten?** Nur das Standbild wird gesichert.

## Was kostenlos ist und was PLUS braucht

- Das NAS hinzufügen, QR-Import vom Desktop und Dateien durchsuchen: kostenlos.
- Media Backup und Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).
- Sync-Jobs im Tab Sync: PLUS.

iPhone: PLUS als In-App-Kauf erwerben. Android: mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sind die Fotos auf dem NAS, legen Sie eine Kopie außer Haus an: [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) richtet das von Ihrem Computer aus ein.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Verwandte Anleitungen:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud, eingerichtet vom Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile: Handy mit Ihrer eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → Cloud leicht gemacht: externe Backups und Synchronisation mit RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
