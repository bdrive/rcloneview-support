---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "FLAC aus Dropbox oder vom NAS auf dem Smartphone abspielen, ohne Download — mit RcloneView Mobile"
authors:
  - alex
description: "FLAC aus Dropbox oder vom NAS auf dem Smartphone abspielen, ohne Download: RcloneView Mobile streamt Musik direkt aus der Cloud, mit Steuerung auf dem Sperrbildschirm."
keywords:
  - FLAC aus Dropbox oder vom NAS auf dem Smartphone ohne Download abspielen
  - FLAC aus Dropbox auf dem iPhone streamen
  - FLAC vom NAS auf Android streamen
  - Cloud-Musikplayer FLAC
  - Musik von WebDAV auf dem Smartphone abspielen
  - Synology NAS Musik-Streaming-App
  - RcloneView Mobile Streaming
  - verlustfreie Musik aus Cloud-Speicher abspielen
  - Dropbox Musikplayer-App
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# FLAC aus Dropbox oder vom NAS auf dem Smartphone abspielen, ohne Download — mit RcloneView Mobile

:::tip[Kurze Antwort]

- RcloneView Mobile spielt FLAC, MP3, M4A, AAC, OGG, Opus und WAV mit **Streaming** (PLUS) direkt aus Dropbox oder von Ihrem NAS (über WebDAV) ab. Auf dem Smartphone wird nichts gespeichert, und die Wiedergabe läuft auf dem Sperrbildschirm weiter.
- Vier Schritte: PLUS aktivieren, Dropbox oder das NAS hinzufügen, den Musikordner öffnen, einen Titel antippen. Halten Sie Ihre Dropbox-Anmeldung oder die NAS-Adresse, Benutzer und Passwort bereit.
- Clouds hinzufügen und durchsuchen ist kostenlos. Streaming ist PLUS: ein In-App-Kauf auf dem iPhone; auf Android ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop.

:::

Ihre gerippten CDs liegen als FLAC-Dateien in Dropbox oder auf einer Synology zu Hause, einige hundert Gigabyte, die nie aufs Smartphone passen werden. Sie möchten im Zug ein Album auswählen und abspielen, ohne jede Datei erst herunterzuladen und danach wieder zu löschen, um Platz zu gewinnen.

<!-- truncate -->

## Bevor Sie beginnen

- Ein iPhone mit iOS 15.0 oder neuer oder ein Android-Smartphone mit Android 7.0 oder neuer.
- **RcloneView: Photo Backup** (der Store-Name von RcloneView Mobile) aus Google Play oder dem App Store.
- Eine PLUS-Lizenz: Streaming (PLUS) braucht eine, und die App hat keine In-App-Testversion.
- Für Dropbox: Ihre Dropbox-Anmeldung.
- Für ein NAS: eine WebDAV-Adresse, Benutzer und Passwort. Auf einer Synology ist das das Paket WebDAV Server; sein Standard-HTTPS-Port ist 5006 ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), Stand Dezember 2026).
- Ihre Musik in Ordnern nach Künstler oder Album. Die App hat keine Suche innerhalb der Cloud, Sie navigieren also zum Album.

## Einrichten

### Schritt 1 — PLUS aktivieren

1. Öffnen Sie in der App **Settings** und gehen Sie zu License Management.
2. Kaufen Sie auf dem iPhone „Plus Yearly" oder „Plus Lifetime" in der App. Verwenden Sie auf Android **Register license** mit Ihrer E-Mail und dem 16-stelligen Schlüssel oder **Import QR from desktop**, wenn RcloneView Desktop auf Ihrem Computer bereits PLUS hat.

Sie sehen jetzt Ihre Lizenz im Kontobereich von **Settings** statt „Using RcloneView for free".

### Schritt 2 — Dropbox oder Ihr NAS hinzufügen

1. Tippen Sie auf dem Einführungsbildschirm auf **Add manually** oder öffnen Sie später die Auswahl **Add a cloud** über den Tab **Home**.
2. Für Dropbox wählen Sie es aus der Liste oder geben `Dropbox` ins Suchfeld ein und melden sich an. Die Anmeldung öffnet sich in einem Browser innerhalb der App.
3. Für das NAS wählen Sie **WebDAV** unter „Frequently used". Geben Sie einen **Remote name** wie `Home NAS`, die **Url** (zum Beispiel `https://192.168.1.20:5006`, Ihre NAS-Adresse und der WebDAV-Port), den **User** und das **Pass** ein und tippen Sie dann auf **Save and verify** ([rclone WebDAV](https://rclone.org/webdav/)).

Sie sehen jetzt das neue Remote unter „My clouds" im Tab **Home**.

Sie nutzen Dropbox oder das NAS bereits in RcloneView Desktop? Wählen Sie stattdessen **Import**: Klicken Sie am Computer auf **Send to Mobile**, tippen Sie dann in der App auf **Start QR Scan** und geben Sie die 6-stellige PIN ein. Der QR-Code läuft nach 60 Sekunden ab, und eine Desktop-PLUS-Lizenz wird mit übertragen.

### Schritt 3 — Ihren Musikordner öffnen

1. Tippen Sie im Tab **Home** auf das Remote.
2. Tippen Sie sich bis zum Albumordner durch, zum Beispiel `Music` › `Artist` › `Album`. Wechseln Sie zwischen Liste und Raster und sortieren Sie nach **Name**, um die Titelreihenfolge beizubehalten.

Sie sehen jetzt die `.flac`-Dateien des Albums mit ihren Größen.

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="Dateibrowser von RcloneView Mobile im Stammverzeichnis eines WebDAV-NAS-Remotes namens Home NAS WebDAV mit fünf Ordnern: Documents, Encrypted, Music, Photos und Videos" class="img-phone img-center" />

Das Remote im Screenshot ist ein Demo-WebDAV-Server namens Home NAS WebDAV; Ihre Liste zeigt Ihre eigenen NAS- oder Dropbox-Ordner.

### Schritt 4 — Einen Titel antippen und abspielen

1. Tippen Sie auf die erste FLAC-Datei. Die Wiedergabe beginnt, während rclone die Datei aus der Cloud holt; auf den Speicher Ihres Smartphones wird nichts geschrieben.
2. Verwenden Sie **Next track**, **Shuffle** oder **Repeat** (alle oder einen), um den Rest des Ordners abzuspielen.
3. Sperren Sie das Smartphone. Der Ton läuft weiter, und die Steuerung auf dem Sperrbildschirm / Now Playing pausiert und überspringt.

Sie hören jetzt das Album und sehen den Titel auf dem Sperrbildschirm.

**RcloneView Mobile holen** („RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Streaming für mobile Daten einstellen

1. Öffnen Sie **Settings** und scrollen Sie zu **Streaming**.
2. Schalten Sie **Play only on Wi-Fi** ein, wenn ein FLAC-Album über mobile Daten Ihren Tarif aufbrauchen würde. Bleibt es aus, zeigt die App stattdessen eine Warnung zu mobilen Daten.
3. Lassen Sie **Auto-play next item** eingeschaltet, damit der Ordner durchläuft.
4. **Clear resume history** entfernt die gespeicherten Wiedergabepositionen.

Sie sehen jetzt die drei Streaming-Optionen mit Ihren Einstellungen.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Settings-Bildschirm von RcloneView Mobile mit einer PLUS Lifetime License im Kontobereich, Appearance, Language, Clear cache 0 B, Download location Files app > RcloneView und dem Abschnitt Streaming mit Play only on Wi-Fi aus, Auto-play next item an und Clear resume history" class="img-phone img-center" />

FLAC-Dateien sind größer als MP3, daher verbraucht ein verlustfreies Album mehr Daten pro Minute. Ein NAS, das über eine Heimadresse wie `192.168.1.20` erreicht wird, streamt nur in Ihrem WLAN zu Hause.

## Prüfen, ob es funktioniert hat

1. Spielen Sie einen Titel vollständig ab und springen Sie dann mit **Next track** zum nächsten.
2. Sperren Sie das Smartphone, pausieren Sie auf dem Sperrbildschirm und setzen Sie dann fort.
3. Spielen Sie ein zweites Album aus einem anderen Ordner ab, um zu bestätigen, dass die ganze Bibliothek erreichbar ist.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| PLUS erhalten | In-App-Kauf, Lizenzschlüssel oder QR-Import | Lizenzschlüssel oder QR-Import aus RcloneView Desktop (kein In-App-Kauf) |
| Hintergrund-Audio | Läuft weiter mit Steuerung auf dem Sperrbildschirm | Läuft weiter mit Steuerung auf dem Sperrbildschirm |
| Wo **Download** eine Datei speichert | Files app > RcloneView | Download/RcloneView |

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| „Streaming is a PLUS feature" | Keine PLUS-Lizenz auf diesem Smartphone | PLUS aktivieren (Schritt 1) oder **Download and open** verwenden |
| „This format isn't supported" | Der Codec der Datei wird vom Player nicht unterstützt | Auf **Download and open in another app** tippen |
| Das NAS öffnet sich unterwegs nicht | Die WebDAV-**Url** ist eine Adresse im Heimnetz | Vom NAS im WLAN zu Hause abspielen oder Reisealben in Dropbox ablegen |
| Dropbox verlangt eine erneute Anmeldung | Die Anmeldung ist abgelaufen | Am Remote auf **Re-authenticate** tippen |
| Über mobile Daten wird nichts abgespielt | **Play only on Wi-Fi** ist an | In **Settings** › **Streaming** ausschalten |

## FAQ

**Kann ich im Flugzeug offline hören?** Streaming speichert Dateien nicht für die Offline-Nutzung. Öffnen Sie vor der Abreise das ⋯-Menü jeder Datei und tippen Sie auf **Download**; das speichert eine Kopie auf dem Smartphone (kostenlos).

**Liest die App meine Dateien über einen Bdrive-Server?** Nein. Die App spricht direkt mit Dropbox oder Ihrem NAS; es gibt keinen Zwischenserver und kein Konto.

**Kann ich vom selben NAS Videos streamen?** Ja. Streaming (PLUS) spielt auch MP4, MKV, MOV und andere Videoformate ab und zeigt Fotos, ohne sie herunterzuladen.

## Was kostenlos ist und was PLUS braucht

- Dropbox oder ein NAS hinzufügen sowie QR-Import vom Desktop: kostenlos.
- Ordner durchsuchen, **Download**, der Tab **Transfers**: kostenlos.
- Musik, Videos und Fotos streamen: PLUS.

iPhone: PLUS als In-App-Kauf erwerben. Android: mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald die Alben laufen, kann dieselbe App Ihre Kamerarolle mit Media Backup (PLUS) auf das NAS sichern: [Android-Fotos automatisch auf einem Synology NAS sichern](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview).

**RcloneView Mobile holen** („RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Verwandte Anleitungen:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile: Smartphone mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Android-Fotos automatisch auf einem Synology NAS sichern (ohne Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [rclone-Einbindung für Plex und Jellyfin ohne Ruckeln: Die Media-Streaming-Einbindung](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
