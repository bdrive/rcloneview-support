---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "Videos vom NAS auf dem Smartphone über WebDAV oder SFTP ansehen — ohne Download, ohne Medienserver"
authors:
  - alex
description: "Videos vom NAS auf dem Smartphone über WebDAV oder SFTP ansehen: NAS in RcloneView Mobile hinzufügen, Ordner öffnen und MKV oder MP4 ohne Download streamen."
keywords:
  - 'Videos vom NAS auf dem Smartphone über WebDAV oder SFTP ansehen'
  - 'NAS-Videos auf das iPhone streamen'
  - 'NAS-Videos auf Android streamen'
  - 'WebDAV-Videoplayer für das Smartphone'
  - 'SFTP-Videoplayer iPhone Android'
  - 'MKV vom Synology NAS auf dem Smartphone abspielen'
  - 'NAS-Videos ohne Plex streamen'
  - 'Synology WebDAV Streaming-App'
  - 'RcloneView Mobile Streaming'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Videos vom NAS auf dem Smartphone über WebDAV oder SFTP ansehen — ohne Download, ohne Medienserver

:::tip[Kurze Antwort]

- Schalten Sie auf dem NAS WebDAV oder SFTP ein, fügen Sie es in RcloneView Mobile hinzu, öffnen Sie den Ordner und tippen Sie auf das Video. **Streaming** (PLUS) spielt es ab, ohne die Datei auf dem Smartphone zu speichern.
- Vier Schritte. Halten Sie Adresse, Port, Benutzernamen und Passwort des NAS bereit. Auf dem NAS müssen Sie außer dessen eigenem WebDAV- oder SFTP-Dienst nichts installieren.
- Das NAS hinzuzufügen und zu durchsuchen ist kostenlos; das Abspielen ohne Download ist PLUS. Die App gibt es bei [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) oder im [App Store](https://apps.apple.com/app/id6773249753).

:::

Ihre Filme und privaten Videos liegen auf dem NAS, und Plex oder Jellyfin bringt sie auf den Fernseher. Manche Dateien haben es aber nie in die Mediathek geschafft: ein Clip, den Sie gestern Abend kopiert haben, Drohnenaufnahmen, ein Ordner mit Rohmaterial. Sie möchten eine davon auf dem Smartphone antippen und ansehen, ohne erst eine Mediathek zu scannen oder 8 GB zu kopieren.

<!-- truncate -->

## Bevor Sie beginnen

- Ein iPhone mit iOS 15.0 oder neuer oder ein Android-Smartphone mit Android 7.0 oder neuer.
- Eine Lizenz für Streaming (PLUS). Ohne sie bietet die App stattdessen **Download and open** an.
- Ein NAS-Benutzer, der den Videoordner lesen darf. Zum Ansehen genügt Nur-Lese-Zugriff.
- Etwa zehn Minuten, die meiste Zeit davon auf der NAS-Seite.

Dies ist ein Dateiplayer, kein Plex- oder Jellyfin-Client: Er spielt die angetippte Datei ab und zeigt weder Poster noch Merklisten. Der Medienserver kann daneben weiterlaufen.

## WebDAV oder SFTP: eines auswählen

Beide funktionieren, und Sie brauchen nur eines. Die Ports sind die Standardwerte von Synology, Stand Dezember 2026.

| | WebDAV | SFTP |
|---|---|---|
| Einschalten (Synology) | WebDAV Server installieren und öffnen, dann **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| Standardport | 5006 (HTTPS), 5005 (HTTP) | 22 |
| Was Sie eingeben | Eine vollständige Adresse mit Port | Host, Port, Benutzer, Passwort |
| Geeignet, wenn | Das NAS einen Hostnamen mit gültigem Zertifikat hat | Sie zu Hause per IP-Adresse verbinden oder kein Zertifikat haben |

SMB ist eine dritte Möglichkeit, wenn es ohnehin schon läuft: Im Pfad steht dann der Freigabename an erster Stelle ([rclone SMB](https://rclone.org/smb/)).

## Einrichten

### Schritt 1 — PLUS aktivieren

1. Öffnen Sie **Settings** und tippen Sie auf das Feld unter **Account**.
2. Wählen Sie auf dem iPhone Plus Yearly oder Plus Lifetime als In-App-Kauf. Geben Sie auf Android einen Lizenzschlüssel ein oder verwenden Sie den QR-Import aus RcloneView Desktop.

Sie sollten jetzt in diesem Feld das Abzeichen **PLUS** sehen.

### Schritt 2 — Das NAS hinzufügen

1. Öffnen Sie auf **Home** die Auswahl **Add a cloud**. Sie listet die 68 Clouds der App auf; geben Sie `WebDAV` oder `SFTP` in das Suchfeld ein.
2. Geben Sie einen **Remote name** ein, den Sie wiedererkennen, etwa `My NAS`.
3. Für WebDAV füllen Sie **Url** mit `https://`, dem Namen des NAS und dem Port aus, zum Beispiel `https://nas.example.com:5006`, danach **User** und **Pass**.
4. Für SFTP geben Sie die Adresse des NAS in das rclone-Feld `host` ein, zum Beispiel `192.168.1.20`, danach `user`, `port` und `pass` ([rclone SFTP](https://rclone.org/sftp/)).
5. Tippen Sie auf **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formular Add WebDAV in RcloneView Mobile, ausgefüllt mit Remote name My NAS, einer Beispiel-Url und User demo, das Feld Pass noch leer, unten die Schaltfläche Save and verify" class="img-phone img-center" />

Sie sollten das NAS jetzt auf **Home** unter "My clouds" sehen.

Wenn RcloneView Desktop Ihr NAS bereits kennt, können Sie sich das Tippen sparen. Klicken Sie dort auf **Send to Mobile**, scannen Sie den QR-Code mit dem Smartphone und geben Sie die 6-stellige PIN ein, bevor der Code nach 60 Sekunden abläuft.

### Schritt 3 — Auf das Video tippen

1. Öffnen Sie das NAS und gehen Sie zum Ordner, zum Beispiel `Videos`.
2. Tippen Sie auf eine Datei. Unterstützt werden MP4, MOV, M4V, MKV, AVI, WebM, TS, M2TS, WMV, FLV und 3GP.

Sie sollten jetzt das Bild sehen, darunter Ordner und Größe der Datei.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile spielt das Drohnenvideo Autumn bog from above.mkv aus dem Ordner Videos eines Remotes namens Home NAS WebDAV ab, mit Suchleiste, Geschwindigkeit 1.0x und den Schaltflächen Subtitles, Audio, Sperren und Vollbild" class="img-phone img-center" />

Der Screenshot verwendet einen Demo-Server. Die Bedienelemente unter dem Bild:

- **Speed**: die Schaltfläche mit der Aufschrift `1.0×`.
- **Subtitles**: eine Untertiteldatei mit dem Video verwenden.
- **Audio**: die Tonspur wechseln, wenn die Datei mehr als eine Sprache enthält.
- **Lock controls** und **Full screen**: die letzten beiden Schaltflächen.

Schließen Sie einen Film mittendrin und tippen Sie ihn später wieder an: Die App bietet "Resume from" mit der Zeit oder "Start over" an.

### Schritt 4 — Festlegen, was bei mobilen Daten passiert

1. Öffnen Sie **Settings** und scrollen Sie zu **Streaming**.
2. Schalten Sie **Play only on Wi-Fi** ein, um Videos über Ihren Datentarif zu verhindern. Ist die Option aus, fragt die App nach, bevor sie über mobile Daten abspielt.
3. Lassen Sie **Auto-play next item** für eine Serie eingeschaltet, oder schalten Sie es aus, um nach jeder Datei anzuhalten.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Settings in RcloneView Mobile mit dem Abschnitt Streaming: Play only on Wi-Fi aus, Auto-play next item ein und Clear resume history" class="img-phone img-center" />

Damit stehen die gewünschten Wiedergaberegeln, bevor Sie das Haus verlassen.

## Prüfen, ob es funktioniert hat

1. Spielen Sie ein Video eine Minute lang ab und ziehen Sie die Suchleiste dann in die Mitte. Die Wiedergabe sollte dort weitergehen.
2. Verlassen Sie das Video und öffnen Sie es erneut. "Resume from" sollte die Zeit anzeigen, an der Sie aufgehört haben.
3. Sehen Sie unter **Download location** nach (**Files app > RcloneView** auf dem iPhone, Download/RcloneView auf Android). Der Film sollte dort nicht liegen: Gestreamte Medien bleiben nur im Arbeitsspeicher.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Unterwegs ansehen

Eine Adresse wie `192.168.1.20` existiert nur in Ihrem Heimnetz. Um von anderswo abzuspielen, braucht das NAS eine von außen erreichbare Adresse. Die [Anleitung zum externen Zugriff](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) von Synology behandelt einen DDNS-Hostnamen, Portweiterleitung und die dazugehörigen Sicherheitseinstellungen. Verwenden Sie dafür WebDAV über HTTPS oder SFTP, kein einfaches HTTP, und geben Sie diesen Hostnamen ein, wenn Sie das NAS hinzufügen. Was dann flüssig läuft, begrenzt die Upload-Geschwindigkeit Ihres Heimanschlusses.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| PLUS erhalten | In-App-Kauf | Lizenzschlüssel oder QR-Import aus RcloneView Desktop |
| Wo **Download** speichert | Files app > RcloneView | Download/RcloneView |

Auf beiden stoppt das Bild, wenn Sie die App verlassen, und der Ton läuft weiter.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Save and verify** schlägt bei WebDAV trotz richtigem Passwort fehl | Die `https://`-Adresse ist eine IP, oder das Zertifikat gilt für einen anderen Namen; rclone prüft sowohl das Zertifikat als auch den Hostnamen ([rclone-Dokumentation](https://rclone.org/docs/#no-check-certificate)) | Den Hostnamen aus dem Zertifikat verwenden oder das NAS über SFTP hinzufügen |
| "Streaming is a PLUS feature" | Keine PLUS-Lizenz auf diesem Smartphone | Aktivieren (Schritt 1) oder auf **Download and open** tippen |
| "This format isn't supported" | Der Player kann diesen Codec nicht verarbeiten | Auf **Download and open in another app** tippen |
| Das Video läuft, aber Sie können nicht vorspringen | Der Server meldet die Dateigröße nicht | Dasselbe NAS über das andere Protokoll hinzufügen |
| Klappt auf dem Sofa, aber nicht im Zug | Adresse im Heimnetz, oder **Play only on Wi-Fi** ist eingeschaltet | Siehe „Unterwegs ansehen“ und Schritt 4 |

## FAQ

**Läuft das Video über Ihre Server?** Nein. Das Smartphone verbindet sich direkt mit Ihrem NAS, ohne Zwischenserver und ohne Konto.

**Kann ich einen Film für einen Flug speichern?** Ja. Tippen Sie unter dem Player oder im Menü der Datei auf **Download**. Das ist kostenlos und braucht Speicherplatz auf dem Smartphone; das Streaming selbst behält keine Offline-Kopie.

## Was kostenlos ist und was PLUS braucht

- Ein NAS über WebDAV, SFTP oder SMB hinzufügen: kostenlos.
- Durchsuchen, **Download** und Öffnen der Datei in einer anderen App: kostenlos.
- Videos, Musik und Fotos streamen: PLUS.

Auf dem iPhone ist PLUS ein In-App-Kauf. Auf Android aktivieren Sie es mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Dasselbe NAS-Remote spielt auch Ihre Musik: [FLAC aus Dropbox oder vom NAS auf dem Smartphone abspielen](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview) behandelt Alben und die Steuerung auf dem Sperrbildschirm. Wenn Sie RcloneView Desktop verwenden, importiert ein QR-Code alle Remotes auf das Smartphone, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: Externer Zugriff](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**Verwandte Anleitungen:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [FLAC aus Dropbox oder vom NAS auf dem Smartphone abspielen](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [Fotos und Dateien vom Smartphone auf ein NAS oder einen S3-Bucket hochladen](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [rclone-Mount für Plex und Jellyfin ohne Ruckeln](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
