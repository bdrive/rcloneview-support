---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "rclone-Mount für Plex und Jellyfin ohne Ruckeln: der Media-streaming-Mount — Google Drive, B2 oder SFTP"
authors:
  - morgan
description: "Richten Sie in RcloneView einen rclone-Mount für Plex und Jellyfin mit der Mount-Art Media streaming ein: Cache- und Read-ahead-Werte vorausgefüllt, schreibgeschützt, keine Flags zum Eintippen."
keywords:
  - rclone-Mount für Plex und Jellyfin ohne Ruckeln
  - Media streaming Mount RcloneView
  - rclone Mount Plex ruckelt
  - rclone Mount Jellyfin puffert
  - Plex Google Drive Mount-Einstellungen
  - Jellyfin Backblaze B2 Mount
  - SFTP-Mount für die Plex-Bibliothek
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - schreibgeschützter Cloud-Mount für Medienserver
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone-Mount für Plex und Jellyfin ohne Ruckeln: der Media-streaming-Mount — Google Drive, B2 oder SFTP

:::tip[Kurze Antwort]

- Wählen Sie in RcloneView 1.7 oder neuer beim Anlegen eines Mounts **Media streaming**. Das füllt Cache- und Read-ahead-Werte für Videoplayer aus und bindet den Ordner schreibgeschützt ein, sodass Sie keine VFS-Flags von Hand abstimmen.
- Vier Schritte im Mount Manager, ohne Terminal: Remote-Ordner wählen, **Media streaming** wählen, Einhängeort festlegen, dann **Save and mount**. Das Remote (Google Drive, Backblaze B2 oder SFTP) sollte bereits angelegt sein.
- Der Mount und der Mount Manager sind kostenlos. Für das erneute Einbinden bei jedem Start brauchen Sie **Auto mount** (PLUS).

:::

Ihre Film- und Serienbibliothek liegt in Google Drive, in einem Backblaze-B2-Bucket oder auf einem Rechner, den Sie per SFTP erreichen, und Plex oder Jellyfin liest sie über einen rclone-Mount. Folgen springen, halten zum Puffern an oder brauchen eine halbe Minute zum Starten, und jeder Forenthread antwortet mit einer anderen Liste von `--vfs-*`-Flags.

<!-- truncate -->

## Was ist neu

In RcloneView 1.7 oder neuer unter Windows, macOS und Linux öffnet sich das Fenster für neue und bearbeitete Mounts mit zwei Karten. **Standard** ist „For opening and saving files, such as documents and photos“. **Media streaming** füllt Cache- und Read-ahead-Werte aus, „so Plex, Jellyfin and video players can read videos without stuttering“. Außerdem bindet es schreibgeschützt ein und bemisst die maximale Cache-Größe nach dem freien Speicherplatz Ihrer Festplatte. Der Mount Manager kennzeichnet diese Mounts mit dem Tag „Media streaming“. Beide Karten sind unter Windows, macOS und Linux kostenlos.

Die Voreinstellung ändert den Lesepfad. rclone liest `--buffer-size` plus `--vfs-read-ahead` Bytes vor dem Player voraus, das Erste im Arbeitsspeicher, das Zweite auf der Festplatte ([rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/), Stand Dezember 2026). Die Karte Media streaming füllt die Cache- und Read-ahead-Werte für Sie aus. Was jeder Cache-Modus macht, lesen Sie in [Plex-Leistung mit dem VFS-Cache von RcloneView optimieren](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview); dieser Beitrag behandelt nur die Einrichtung.

## Bevor Sie beginnen

- RcloneView 1.7 oder neuer, installiert auf demselben Computer, auf dem Plex Media Server oder Jellyfin läuft. Der Mount ist ein lokaler Ordner oder Laufwerksbuchstabe, daher muss der Medienserver direkt daneben laufen. RcloneView ist eine Desktop-App und braucht einen Bildschirm; auf einem Headless-Server verwenden Sie dort stattdessen die rclone-Kommandozeile.
- Das Remote mit Ihrer Bibliothek, bereits angelegt: Google Drive (Anmeldung im Browser), Backblaze B2 (Application Key ID und Application Key, siehe die [Backblaze-B2-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)) oder SFTP (Host und SSH-Anmeldung, siehe die [SFTP-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Freier Speicherplatz für den Cache. Die Voreinstellung bemisst den Cache danach, eine fast volle Systemplatte lässt also wenig Raum.
- Etwa fünf Minuten.

## Schritt 1 — Mount Manager öffnen und einen neuen Mount anlegen

1. Klicken Sie auf den Tab **Remote** und dann auf **Mount Manager**.
2. Klicken Sie auf **New mount**.
3. Wählen Sie das Remote und dann mit **Browse** den Bibliotheksordner, zum Beispiel `Movies` oder `Music`.

Sie sehen jetzt das Mount-Fenster mit ausgefülltem Remote-Pfad. Sie können auch im Explorer beginnen: Ordner auswählen und in der Panel-Werkzeugleiste auf das Mount-Symbol klicken, wie die [Mount-Anleitung](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) zeigt.

## Schritt 2 — Media streaming wählen

1. Klicken Sie oben im Fenster auf die Karte **Media streaming**.
2. Lassen Sie die Cache- und Read-ahead-Felder so, wie die Voreinstellung sie ausgefüllt hat. Ein leeres Feld zeigt rclones eigenen Wert in Grau; Sie müssen nichts eintippen.

Sie sehen jetzt **Media streaming** ausgewählt und **Read only** eingeschaltet.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="RcloneView-Mount-Fenster unter macOS mit der Art Media streaming für Plex und Jellyfin, schreibgeschützt mit ausgefüllten Cache- und Read-ahead-Werten, Google Drive /Music mit dem Einhängeort /Users/Shared/RcloneView/Music und ein Hinweis zur gemeinsamen Client-ID" class="img-large img-center" />

Google-Drive-Remotes mit leerer `client_id` zeigen den Hinweis aus dem Screenshot: rclones gemeinsame Client-ID kann langsam sein oder 403 zurückgeben. Eine Medienbibliothek listet viele Ordner auf, folgen Sie daher [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), bevor Sie Plex auf den Mount zeigen lassen.

## Schritt 3 — Einhängeort festlegen

1. Lassen Sie unter **Mount location** unter Windows **Auto** für einen Laufwerksbuchstaben stehen oder wählen Sie einen aus der Liste. Unter macOS und Linux klicken Sie auf **Browse** und wählen einen leeren Ordner wie `/Users/Shared/RcloneView/Movies`.
2. Für eine SFTP-Bibliothek, die neue Dateien erhält, setzen Sie in den Mount-Einstellungen **Refresh new files**, damit neue Folgen ohne erneutes Einbinden erscheinen. Unter Windows ist das nicht verfügbar, wenn cmount als separater Prozess läuft.

Sie sehen jetzt unter **Mount location** den echten Pfad (unter Windows auch den Laufwerksnamen im Explorer). Unter macOS verwendet Media streaming immer nfsmount, Sie müssen also nichts weiter installieren.

## Schritt 4 — Speichern und einbinden

1. Klicken Sie auf **Save and mount**.

Sie sehen jetzt die Zeile im Mount Manager mit dem Status **Mounted** und dem Tag „Media streaming“.

## Prüfen, ob es funktioniert hat

1. Lesen Sie im Mount Manager die Zusammenfassung: „\{n\} mounts · \{m\} mounted · 0 need attention“.
2. Klicken Sie in der Zeile auf **⋯** und dann auf **Open folder**. Ihre Bibliotheksordner öffnen sich im Finder oder im Datei-Explorer.
3. Verwenden Sie **⋯** → **Copy path** und fügen Sie den Pfad in die Ordnerliste Ihrer Plex- oder Jellyfin-Bibliothek ein.
4. Spielen Sie eine lange Datei von Anfang bis Ende ab und springen Sie einmal vor.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="RcloneView Mount Manager unter macOS mit Google Drive:/Music samt Tag Media streaming, eingebunden unter /Users/Shared/RcloneView/Music, und Home NAS:/Family Photos, beide Mounted mit nfsmount, und der Zusammenfassung 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

Fällt ein Mount weg, wechselt sein Status zu **Error** mit rclones Begründung und der Uhrzeit, und die Schaltfläche **Remount** stellt ihn wieder her.

<RvCta title="Medienbibliothek für Plex einbinden" subtitle="Wenn Sie Media streaming wählen, füllt RcloneView Cache- und Read-ahead-Werte für die Videowiedergabe aus, sodass die Bibliothek ohne handgeschriebene VFS-Flags eingebunden wird." bullets={["Mount-Art Media streaming, schreibgeschützt", "Mount Manager zeigt Status und Remount", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

- **Die Bibliothek bereitstellen, bevor der Medienserver startet.** Schalten Sie im Mount-Fenster **Auto mount** ein (PLUS — in der 14-tägigen kostenlosen Testversion enthalten). Der Mount Manager zeigt dann **Disconnected** („Auto mount is on, but this is not mounted“), sobald der Mount fehlt, sodass ein über Nacht neu gestarteter Server leicht auffällt. [Auto Mount beim Start](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) führt Sie durch die Einrichtung.
- **Server auf einen anderen PC umziehen?** Öffnen Sie im Remote Manager das Menü mit dem Tooltip „Back up or restore remotes“ und verwenden Sie **Export remotes to a file…** (Remote Import & Export (PLUS), 7-tägige Testphase), dann auf dem neuen Rechner **Import remotes from a file…**. Halten Sie diese Datei privat, sofern Sie nicht **Leave out passwords and tokens** angehakt haben.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Plex kann keine Dateien hinzufügen oder Medien löschen | Der Media-streaming-Mount ist bewusst schreibgeschützt | Dateien über den Explorer oder einen Sync-Job hinzufügen, oder einen zweiten **Standard**-Mount zum Schreiben anlegen |
| Status **Error** im Mount Manager | Die Verbindung ist abgebrochen; rclones Begründung wird angezeigt | Auf **Remount** klicken; bei SFTP mit **Sign-in failed** **Edit Remote**, dann **Retry** verwenden |
| Google-Drive-Auflistung ist langsam oder liefert 403 | Das Remote nutzt rclones gemeinsame Client-ID | [Eigene Client-ID erstellen](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) und in Edit Remote eintragen |
| Plex zeigt nach einem Neustart eine leere Bibliothek | Der Mount war beim Serverstart nicht eingebunden | Im Mount Manager einbinden und neu scannen; oder Auto mount (PLUS) einschalten |
| Ruckeln nur auf einem Gerät | Möglicherweise nicht der Mount: In einem [rclone-Forenthread](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) zeigte das Log Wiedergabe aus dem Cache, und der Verfasser vermutete danach den Browser-Player | Dieselbe Datei auf einem zweiten Player testen, bevor Sie Mount-Einstellungen ändern |

## FAQ

**Es puffert immer noch. Liegt es am Mount?** Prüfen Sie zuerst, wo die Zeit verloren geht. In einem [rclone-Forenthread](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367) zeigte das Log, dass die Datei bereits im Cache lag, wodurch sich das Problem auf den Server, das Netzwerk zum Player oder das Transcoding verlagerte. Fragen Sie, ob Plex direkt abspielt oder transcodiert und ob Server und Player weit voneinander entfernt sind.

**Kann ich die Werte ändern, die die Voreinstellung ausgefüllt hat?** Ja. Die Einstellungen sind in Basic, Cache, Playback, Folder listing, Writing, Permissions und Other gruppiert, und jedes Feld bleibt bearbeitbar.

**Funktioniert es auch mit Jellyfin und anderen Playern?** Ja. Der Mount ist ein gewöhnlicher Ordner oder ein Laufwerk, sodass jeder Medienserver auf diesem Computer ihn lesen kann.

## Was kostenlos ist und was PLUS braucht

- Mount-Art Media streaming und manuelles Einbinden: kostenlos.
- Mount Manager, **Remount**, **Open folder** und **Copy path**: kostenlos.
- Auto mount beim Start: PLUS.
- Remote Import & Export: PLUS (7-tägige Testphase).

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald die Wiedergabe stabil läuft, stimmen Sie den Cache mit [Plex-Leistung mit dem VFS-Cache von RcloneView optimieren](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview) auf Ihre Festplatte und Bibliotheksgröße ab. Dieselbe Bibliothek auch auf dem Handy? RcloneView Mobile streamt Videos aus Ihrer Cloud (PLUS) und lässt Sie kostenlos in 68 Clouds browsen und übertragen: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [was die App kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/) · [rclone-Forum: VFS-Mount ruckelt bei der Plex-Wiedergabe](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [rclone-Forum: viel Puffern mit Plex über rclone-Mount](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Plex-Leistung mit dem VFS-Cache von RcloneView optimieren — flüssige Cloud-Wiedergabe](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [Auto Mount beim Start — stets bereite Cloud-Laufwerke in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Auto Mount beim Start funktioniert nicht — Cloud-Laufwerke mit RcloneView wiederherstellen](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
