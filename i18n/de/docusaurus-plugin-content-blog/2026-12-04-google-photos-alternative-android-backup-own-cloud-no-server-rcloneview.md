---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "Google-Photos-Alternative ohne Server: Android-Fotos in die eigene Cloud sichern — Backblaze B2, OneDrive oder Ihr NAS"
authors:
  - alex
description: "Eine Google-Photos-Alternative ohne Server: RcloneView Mobile sichert Android-Fotos und -Videos automatisch in Backblaze B2, OneDrive oder auf Ihr Synology NAS."
keywords:
  - Google-Photos-Alternative ohne Server
  - Android-Fotos in die eigene Cloud sichern
  - Android-Foto-Backup zu Backblaze B2
  - Android-Foto-Backup auf Synology NAS
  - Android-Fotos in OneDrive sichern
  - selbst gehostetes Foto-Backup ohne Docker
  - automatische Foto-Backup-App Android
  - RcloneView Mobile Media Backup
  - Foto-Backup-Integrität prüfen
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google-Photos-Alternative ohne Server: Android-Fotos in die eigene Cloud sichern — Backblaze B2, OneDrive oder Ihr NAS

:::tip[Kurze Antwort]

- Installieren Sie RcloneView Mobile, fügen Sie Backblaze B2, OneDrive oder Ihr NAS hinzu und schalten Sie **Media Backup** (PLUS) ein: Neue und vorhandene Fotos und Videos auf dem Telefon werden in einen Ordner Ihrer Wahl hochgeladen. Nichts zu hosten, kein Docker, kein Konto.
- Sieben Schritte in der App. Halten Sie Ihre Cloud-Anmeldung oder Schlüssel bereit und planen Sie den ersten Lauf im WLAN.
- Clouds hinzufügen und Dateien durchsuchen ist kostenlos. Media Backup, Check backup integrity und Free up space sind PLUS (Android: ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop).
- **RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Ihr Telefon meldet ständig, dass der Google-Speicher voll ist, und der übliche Ausweg ist eine selbst gehostete Galerie wie Immich, die einen Server braucht, den Sie installieren und am Laufen halten. Sie möchten etwas Kleineres: jedes Foto und Video auf Ihrem Android-Telefon automatisch in einen Speicher kopieren, den Sie bereits kontrollieren, ob ein Backblaze-B2-Bucket, ein OneDrive-Tarif, den Sie ohnehin bezahlen, oder das Synology NAS im Schrank.

<!-- truncate -->

## Bevor Sie beginnen

- Ein Android-Telefon mit Android 7.0 oder neuer. Free up space (PLUS), der optionale letzte Schritt, benötigt Android 11+.
- Ein Ziel und seine Zugangsdaten:
  - **Backblaze B2:** eine Application Key ID und ein Application Key ([so erhalten Sie sie](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
  - **OneDrive:** Ihr Microsoft-Konto; die Anmeldung erfolgt in einem Browser innerhalb der App.
  - **Synology NAS:** SFTP oder WebDAV aktiviert, dazu ein Benutzer und ein Passwort ([SFTP-Einstellungen](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Eine PLUS-Lizenz: Media Backup (PLUS) benötigt eine, und RcloneView Mobile hat keine In-App-Testphase.
- WLAN und ein geladenes Telefon für den ersten Lauf, der alles hochlädt, was bereits auf dem Telefon ist.

Was das nicht tut: Es sichert die Fotos und Videos, die auf Ihrem Telefon gespeichert sind. Fotos, die nur in Google Photos liegen, werden nicht angetastet, und Apps von Drittanbietern können sie nicht über die Google-API herausholen: Seit dem 31. März 2025 verwaltet die Google Photos Library API nur Medien, die die verbundene App selbst hochgeladen hat (Stand Dezember 2026, [Ankündigung von Google](https://developers.google.com/photos/support/updates)). Für den Export dieser Fotos ist Google Takeout der Weg ([Anleitung Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)). Diese Anleitung verbindet kein Google-Photos-Remote.

## Einrichten

### Schritt 1 — App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play.
2. Aktivieren Sie PLUS. Unter Android gibt es keinen Kauf in der App: Verwenden Sie **Register license** (E-Mail plus 16-stelliger Schlüssel) oder **Import QR from desktop**, wenn RcloneView Desktop Ihre PLUS-Lizenz bereits hat.

Jetzt sollten Sie Ihren Lizenzstatus unter **Settings** sehen.

### Schritt 2 — Ihre Cloud hinzufügen

1. Wählen Sie im Einführungsbildschirm **Add manually** (oder **Import**, wenn Ihre Remotes bereits in RcloneView Desktop sind).
2. Geben Sie in "Add a cloud" den Anbieter in das Suchfeld ein, zum Beispiel "B2", "OneDrive" oder "SFTP".
3. Füllen Sie das Formular aus: B2 fragt nach dem Schlüsselpaar; OneDrive öffnet eine Anmeldeseite; SFTP oder WebDAV fragt nach NAS-Adresse, Benutzer und Passwort.

Jetzt sollten Sie die Cloud unter "My clouds" im Tab **Home** sehen. Öffnen Sie sie einmal und durchsuchen Sie einen Ordner, um zu prüfen, dass die Anmeldung funktioniert. Zugangsdaten werden im Android Keystore gespeichert.

### Schritt 3 — Media Backup öffnen und Fotozugriff erlauben

1. Tippen Sie auf den Tab **Media Backup**.
2. Folgen Sie der Einführung und erlauben Sie den Zugriff auf Fotos und Videos, wenn Android fragt.

Jetzt sollten Sie sehen, dass die Einrichtung bei "Where do we back up?" beginnt. Media Backup liest Originale mit erhaltenen Standortdaten.

### Schritt 4 — Das Sicherungsziel wählen

1. Wählen Sie unter "Where do we back up?" die Cloud aus Schritt 2.
2. Legen Sie den Sicherungsordner fest, zum Beispiel `media-backup`, und prüfen Sie die Pfadvorschau.

Jetzt sollten Sie die gewählte Cloud hervorgehoben und den vollständigen Zielpfad darunter sehen.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup: Where do we back up? mit ausgewähltem Home NAS WebDAV, aufgelisteten SFTP Server, S3 Archive und Encrypted NAS sowie media-backup als Sicherungsordner mit Pfadvorschau" class="img-phone img-center" />

Ein Telefon sichert auf ein Ziel. Wenn Sie eine zweite Kopie möchten, sichern Sie hier in eine Cloud und kopieren von dort weiter, zum Beispiel mit einem Cloud-zu-Cloud-Sync-Job (PLUS) im Tab **Sync** der App.

### Schritt 5 — Eine Ordnerstruktur wählen

1. Wählen Sie unter "Folder layout" **Year / Month folders** (Standard), **Year / Month / Day folders** oder **Flat folder**.

Jetzt sollten Sie die gewählte Struktur in der Zusammenfassung sehen. Year / Month hält ein NAS oder einen B2-Bucket auch Jahre später übersichtlich.

### Schritt 6 — Die Sicherungsregeln festlegen

1. Lassen Sie unter "Backup rules" **Only on Wi-Fi** eingeschaltet (Standard), sofern Sie kein unbegrenztes mobiles Datenvolumen haben.
2. Belassen Sie **Minimum battery** bei 30 % oder erhöhen Sie den Wert.
3. Wählen Sie, was einbezogen wird: **Photos** und **Videos** sind eingeschaltet; Screenshots sind standardmäßig aus.

Jetzt sollten Sie vor dem letzten Schritt eine Zusammenfassung der Regeln sehen.

### Schritt 7 — Die Sicherung starten

1. Tippen Sie auf **Start backup**.
2. Warten Sie, während "Looking through your media" die Mediathek durchsucht; danach beginnt der Upload.

Jetzt sollten Sie einen Fortschrittszähler sehen, der mit erledigten Elementen, null ausstehenden und null Fehlern endet.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup abgeschlossen: DONE 48/48 items, mit Done 48, Pending 0 und Errors 0, den Sicherungsregeln und der Karte Check backup integrity" class="img-phone img-center" />

Dateien werden im Originalformat hochgeladen. HEIC bleibt HEIC, und RAW+JPG-Paare werden beide behalten. Die App löscht niemals Cloud-Dateien.

## Unter Android dauerhaft laufen lassen

Android führt Media Backup als Vordergrunddienst aus, sodass es auch bei geschlossener App weiterarbeitet. Die Energiesparfunktionen der Hersteller können es dennoch stoppen. Öffnen Sie die Akkueinstellungen der App und setzen Sie die Akkunutzung auf **Unrestricted**, die Einstellung, die auch die App selbst empfiehlt. Stocken die Uploads einen Tag lang, erinnert die App Sie mit "Backup hasn't progressed for a day".

## Prüfen, ob es funktioniert hat

1. Suchen Sie im Tab **Media Backup** nach "Check backup integrity" (PLUS), das die Medien des Telefons mit der Cloud-Kopie vergleicht, und tippen Sie auf **Run check now**.
2. Warten Sie auf das Ergebnis.

Jetzt sollten Sie "All items verified" mit einer Anzahl sehen. Lautet das Ergebnis "Missing files detected", lädt die Prüfung die fehlenden Elemente für Sie erneut hoch. Schalten Sie **Monthly auto check** ein, damit dies von selbst läuft.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile nach Check backup integrity: eine Snackbar unten zeigt All items verified (48)" class="img-phone img-center" />

Sie können die Cloud auch im Tab **Home** öffnen und die `Year/Month`-Ordner durchsuchen, um die Dateien zu sehen.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone und Android

| | Android | iPhone |
|---|---|---|
| Sicherung im Hintergrund | Vordergrunddienst; Akkunutzung auf "Unrestricted" setzen | iOS entscheidet, wann die App laufen darf, daher erfolgt der Großteil des Uploads bei geöffneter App |
| Free up space | Android 11+ | Verfügbar |
| PLUS erhalten | Lizenzschlüssel oder QR-Import vom Desktop | In-App-Kauf, Lizenzschlüssel oder QR-Import |

## Weiterführend: Speicherplatz auf dem Telefon freigeben

Sobald die Sicherung geprüft ist, entfernt **Free up space** nur die Elemente vom Telefon, die mit ihrer Cloud-Kopie übereinstimmen ("Only items that match their cloud copy are removed"). Tippen Sie auf **Start check**, prüfen Sie die Liste und tippen Sie dann auf `Remove {count} ({size})`. Jedes Element wird zuvor erneut mit der Cloud abgeglichen, und unter Android bleiben entfernte Fotos 30 Tage im Systempapierkorb und im **Trash** der App. Die Cloud-Kopien werden nie angetastet. Wenn Google Photos das Ziel ist, steht die Funktion nicht zur Verfügung.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Die Sicherung stoppt bei ausgeschaltetem Bildschirm | Die Energiesparfunktion schränkt die App ein | Akkunutzung auf **Unrestricted** setzen |
| "Backup hasn't progressed for a day" | Kein WLAN oder Akku unter dem Minimum | Mit WLAN verbinden und laden oder **Backup rules** anpassen |
| Ein Element zeigt einen Fehlergrund | Anmeldung abgelaufen oder Ziel nicht erreichbar | Auf **Retry** tippen; bei abgelaufener Anmeldung die Cloud neu authentifizieren |
| "Media backup is a PLUS feature" | Keine PLUS-Lizenz auf diesem Telefon | **Register license** oder den QR-Code aus RcloneView Desktop importieren |
| "Missing files detected" | Einige Uploads haben die Cloud nie erreicht | Die Integritätsprüfung erneut hochladen lassen und dann noch einmal ausführen |

## FAQ

**Brauche ich einen Server?** Nein. Immich braucht einen Server; RcloneView Mobile spricht direkt mit Ihrer Cloud oder Ihrem NAS — es funktioniert mit 68 Clouds — ohne Zwischenserver und ohne Konto.

**Verschiebt es, was schon in Google Photos liegt?** Nein. Es sichert die Medien auf dem Telefon, neue und vorhandene. Für Fotos, die nur in Google Photos existieren, verwenden Sie Google Takeout.

**Kann ich einige Fotos auslassen?** Ja: Markieren Sie Elemente mit **Exclude from backup**, dann erscheinen sie unter dem Filter "Excluded".

## Was kostenlos ist und was PLUS braucht

- Clouds hinzufügen, QR-Import vom Desktop, Durchsuchen und Übertragungen: kostenlos.
- Media Backup: PLUS.
- Check backup integrity: PLUS (Teil von Media Backup).
- Free up space: PLUS (unter Android ab Android 11+).

iPhone: PLUS als In-App-Kauf erwerben. Android: mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sie nutzen RcloneView bereits am Computer? Importieren Sie alle Ihre Remotes aus RcloneView Desktop mit einem QR-Code (**Send to Mobile**), statt Schlüssel auf dem Telefon einzutippen, und eine PLUS-Lizenz deckt beide Apps ab. Einen Überblick inklusive Streaming und Synchronisation bietet [RcloneView Mobile: Telefon sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Verwandte Anleitungen:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile: Telefon mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google Photos auf eine externe Festplatte oder ein NAS sichern — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → Cloud leicht gemacht: Offsite-Backups und Synchronisation mit RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
