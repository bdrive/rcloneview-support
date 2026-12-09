---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "Eingebundenes Google Drive wie Drive for Desktop nutzen: die Cache-Einstellungen, auf die es ankommt"
authors:
  - jay
description: "Eingebundenes Google Drive unter Windows wie Drive for Desktop nutzen: die vier wichtigen RcloneView-Cache-Einstellungen, was Sie eintragen und wie Sie es prüfen."
keywords:
  - Eingebundenes Google Drive wie Drive for Desktop nutzen
  - rclone mount Google Drive Cache-Einstellungen
  - Google Drive mount Windows Laufwerksbuchstabe
  - vfs cache mode full Google Drive
  - rclone mount wie Google Drive for desktop
  - Google Drive mount öffnet Dateien langsam
  - Folder listing cache time Google Drive
  - Maximum cache size rclone mount
  - Google Drive beim Start automatisch einbinden
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Eingebundenes Google Drive wie Drive for Desktop nutzen: die Cache-Einstellungen, auf die es ankommt

:::tip[Kurze Antwort]

- Binden Sie Google Drive mit **Cache mode** `full`, einer zur Festplatte passenden **Maximum cache size**, einer langen **Cache retention time** und einer langen **Folder listing cache time** ein. Einmal geöffnete Dateien öffnen sich danach von der lokalen Festplatte, ähnlich dem Streaming-Modus von Drive for desktop.
- Vier Schritte in RcloneView 1.7 oder neuer, ohne Terminal: Drive verbinden, Mount anlegen, vier Cache-Felder setzen, speichern und einbinden.
- Das Einbinden und alle Cache-Einstellungen sind kostenlos. Das Laufwerk beim Start von RcloneView selbst einzubinden ist Auto mount (PLUS).

:::

Sie möchten Google Drive als Laufwerksbuchstaben im Datei-Explorer, so wie Drive for desktop es anzeigt, aber ohne diese App. Mit Standardwerten eingebunden braucht ein 30-MB-PDF bei jedem Öffnen lange, und eine Datei, die ein Kollege im Web hinzugefügt hat, erscheint erst Minuten später. Beides entscheiden die Cache-Einstellungen.

<!-- truncate -->

## Bevor Sie beginnen

- **Windows** mit **RcloneView 1.7 oder neuer**. Die Cache-Felder unten tragen ab 1.7 diese Namen.
- **Ein Google-Drive-Remote.** Falls Sie noch keines angelegt haben, deckt Schritt 1 das ab.
- **Freier Speicherplatz für den Cache**, am besten auf einer SSD. Planen Sie die Größe der Ordner ein, mit denen Sie jede Woche arbeiten, nicht das ganze Drive.
- **Etwa 10 Minuten.**

## Was Sie von Drive for desktop übernehmen können und was nicht

Google beschreibt zwei Modi für Drive for desktop. Beim **Streaming** liegen die Dateien in der Cloud, und lokaler Speicher wird nur für Dateien genutzt, an denen Sie arbeiten, sowie für kürzlich oder häufig genutzte Dateien. Beim **Spiegeln** liegt eine vollständige Kopie auf Ihrem Computer ([Google Drive-Hilfe: Dateien streamen und spiegeln](https://support.google.com/drive/answer/13401938), Stand Dezember 2026).

Ein rclone-Mount kann dem Streaming nahekommen. Im Cache-Modus `full` von rclone bleiben gelesene Daten auf der Festplatte, und die Cache-Dateien sind Sparse-Dateien: Liest eine App nur den Anfang einer Datei, wird nur dieser Teil gespeichert ([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)). Es ist kein Spiegel. Eine Datei, die Sie nie geöffnet haben, liegt nicht auf Ihrer Festplatte, und ein Helfer im rclone-Forum hat es klar gesagt: Ein Mount [kann den Google-Drive-Client nicht nachbilden](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Die Einstellungen unten lassen häufig genutzte Dateien lokal wirken.

## Schritt 1 — Google Drive verbinden

1. Klicken Sie auf dem Tab **Remote** auf **New Remote** und wählen Sie **Google Drive**.
2. Melden Sie sich im geöffneten Browser bei Ihrem Google-Konto an und erlauben Sie den Zugriff.
3. Zeigt das Formular einen Hinweis, dass die gemeinsame Client-ID von rclone langsam sein oder 403 zurückgeben kann, folgen Sie **How to create your own client ID** und tragen Sie anschließend Ihre `client_id` und Ihr `client_secret` im Remote ein.

Sie sollten das Google-Drive-Remote jetzt im **Remote Manager** sehen. Für ein Laufwerk, das Sie den ganzen Tag nutzen, lohnen sich die zehn Minuten für eine eigene Client-ID: [Eigene Google Drive Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Schritt 2 — Den Mount anlegen

1. Klicken Sie auf dem Tab **Remote** auf **Mount Manager** und dann auf **New mount**.
2. Wählen Sie Ihr Google-Drive-Remote. Lassen Sie den Pfad für die gesamte Ablage „Meine Ablage“ leer, oder wählen Sie mit **Browse** einen Ordner wie `Work`.
3. Wählen Sie die Karte **Standard** ("For opening and saving files, such as documents and photos"). **Media streaming** ist für Plex, Jellyfin und Videoplayer gedacht und bindet schreibgeschützt ein.
4. Setzen Sie unter **Basic** die **Mount location**: `Auto` oder einen freien Laufwerksbuchstaben wie `G:`. Geben Sie einen **Volume name** wie `Google Drive` ein, damit der Datei-Explorer einen lesbaren Namen anzeigt.

Noch nicht speichern. Die vollständige Anleitung zum Mount-Fenster finden Sie unter [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Schritt 3 — Die vier Cache-Felder setzen

Die Einstellungen sind in **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other** gruppiert. Ein leeres Feld zeigt den Wert von rclone in Grau. Werte verwenden die rclone-Syntax, zum Beispiel `24h` oder `20G`.

| Feld (Gruppe) | Eintragen | Warum |
|---|---|---|
| **Cache mode** (Cache) | `full` | Der Standard in RcloneView ist `writes`, der nur Gespeichertes zwischenspeichert. `full` behält auch Gelesenes, sodass ein erneut geöffnetes PDF von der Festplatte kommt |
| **Maximum cache size** (Cache) | z. B. `20G` | Der Standard von rclone ist unbegrenzt. Wählen Sie eine Größe, die Ihre Festplatte entbehren kann |
| **Cache retention time** (Cache) | z. B. `720h` (30 Tage) | Der Standard von rclone ist `1h`: Eine Stunde lang ungenutzte Dateien werden verworfen und beim nächsten Mal erneut heruntergeladen |
| **Folder listing cache time** (Folder listing) | z. B. `24h` | Der Standard von rclone ist `5m`. Länger bedeutet, dass Ordner aus dem Arbeitsspeicher geöffnet werden, statt jedes Mal Google zu fragen |

1. Setzen Sie unter **Cache** den **Cache mode** auf `full`.
2. Tragen Sie **Maximum cache size** und **Cache retention time** ein.
3. Tragen Sie unter **Folder listing** die **Folder listing cache time** ein.

Sie sollten jetzt Ihre Werte in Schwarz in diesen vier Feldern sehen und überall sonst die grauen Standardwerte von rclone.

Warum eine lange Ordnerlisten-Zeit bei Google Drive sicher ist: Änderungen über den Mount erscheinen sofort, und bei Remotes, die Polling unterstützen, übernimmt rclone anderswo gemachte Änderungen innerhalb seines Polling-Intervalls `--poll-interval`, Standard `1m` ([rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/), Stand Dezember 2026). Im rclone-Forum weist ein Helfer darauf hin, dass Google Drive ein Polling-Remote ist, und [empfiehlt eine weit längere Listen-Zeit](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) als 24 Stunden für Drive-Mounts. Halten Sie die Größe klein, fallen Dateien einfach früher aus dem Cache. In Drive geht nichts verloren.

## Schritt 4 — Speichern und einbinden

1. Klicken Sie auf **Save and mount**.
2. Lassen Sie das Fenster auf der Liste im **Mount Manager** geöffnet.

Sie sollten jetzt die neue Zeile mit **Status** `Mounted` sehen, den Laufwerksbuchstaben unter **Mount point** und die Zusammenfassungszeile, die den Mount als eingebunden zählt.

## Prüfen, ob es funktioniert hat

1. Bestätigen Sie im **Mount Manager**, dass die Zeile **Mounted** anzeigt. Über das ⋯-Menü → **Open folder** springen Sie direkt hin.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager unter Windows mit einem Google Drive:/Music-Mount auf M: mit dem Tag Media streaming und einem Home NAS Family Photos-Mount auf P:, beide mit Status Mounted" class="img-large img-center" />

Ihr Standard-Mount erscheint genauso, nur ohne das Tag **Media streaming**.

2. Im Datei-Explorer ist der Mount ein normales Laufwerk mit Ihrem **Volume name**, und Fotoordner zeigen Miniaturansichten wie auf einer lokalen Festplatte.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows Datei-Explorer mit einem von RcloneView eingebundenen Laufwerk, Home NAS Family Photos (P:), geöffnet im Ordner 2025 Summer mit zwölf großen Foto-Miniaturansichten" class="img-large img-center" />

3. Öffnen Sie ein großes PDF, schließen Sie es und öffnen Sie es erneut. Beim zweiten Öffnen wird aus dem Cache gelesen, statt erneut herunterzuladen.
4. Fügen Sie im Web eine Datei zu Google Drive hinzu. Sie sollte innerhalb des Polling-Intervalls von rclone (standardmäßig eine Minute) im Datei-Explorer erscheinen, ohne auf die Ordnerlisten-Zeit zu warten.

<RvCta title="Google Drive als Laufwerksbuchstabe, den Sie abstimmen" subtitle="RcloneView zeigt jede rclone-Cache-Option eines Google-Drive-Mounts in beschrifteten Feldern, sodass Sie Cache-Modus, Größe und Aufbewahrung ohne Mount-Befehle festlegen." bullets={["Manuelles Einbinden und Cache-Felder sind kostenlos", "Mount Manager zeigt Status und Fehler", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiter — G: bei der Anmeldung bereit

Drive for desktop startet mit Windows. Für dasselbe Gefühl aktivieren Sie **Launch at login** in den **General settings**, öffnen dann den Mount mit **Edit** im ⋯-Menü und aktivieren **Auto mount** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten). RcloneView bindet `G:` dann bei jedem Start selbst ein. Aktivieren Sie auch **Open in file manager after mounting**, wenn das Laufwerk auf dem Bildschirm aufgehen soll. Mehr dazu: [Automatisches Einbinden beim Start](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

Ist ein Mount mit aktivem **Auto mount** nicht eingebunden, markiert Mount Manager ihn als **Disconnected**: "Auto mount is on, but this is not mounted".

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Große Dateien öffnen sich jedes Mal langsam | **Cache mode** ist `writes` oder `off`, oder **Cache retention time** steht noch auf `1h` | `full` und eine längere Aufbewahrung setzen, dann neu einbinden. Siehe [Langsames Öffnen von Dateien auf Cloud-Mounts beheben](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Das Systemlaufwerk läuft voll | Keine **Maximum cache size** im Modus `full` gesetzt | Eine Größe wie `20G` eintragen. Siehe [VFS-Cache-Fehler bei voller Festplatte beheben](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Ordner öffnen langsam, oder Drive gibt 403 zurück | Die gemeinsame Client-ID von rclone wird gedrosselt | Eigene Client-ID erstellen. Siehe [Google Drive langsam oder 403 mit rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Eine im Web bearbeitete Datei sieht nach Minuten noch alt aus | Polling ist aus (benutzerdefinierte Flags setzen `--poll-interval 0`), daher aktualisiert nur die **Folder listing cache time** die Liste | Das Flag entfernen oder die **Folder listing cache time** verkürzen und neu einbinden. Siehe [Mount zeigt veraltete Dateien – Lösung](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| Status **Error** im Mount Manager | rclone konnte nicht einbinden, zum Beispiel ist der Laufwerksbuchstabe belegt | Den Grund neben dem Status lesen, mit **Edit** beheben, dann auf **Remount** klicken |

## FAQ

**Kann ich wie beim Spiegeln alle Dateien offline haben?** Nicht mit einem Mount. Wenn Sie das ganze Drive auf der Festplatte brauchen, kopieren Sie es mit einem Copy- oder einseitigen Sync-Job in einen lokalen Ordner und nutzen den Mount zum Durchsuchen.

**Kann ich zwei Google-Konten eingebunden lassen?** Ja, ein Mount pro Remote, jeweils mit eigenem Laufwerksbuchstaben und eigenen Cache-Einstellungen.

**Zählt der Cache zu meinem Google-Speicherplatz?** Nein. Er ist eine lokale Kopie auf Ihrer Festplatte.

## Was kostenlos ist und was PLUS braucht

- Google-Drive-Remote und eigene Client-ID: kostenlos.
- Einbinden, Mount Manager und alle Cache-Felder: kostenlos.
- Launch at login und Open in file manager after mounting: kostenlos.
- Auto mount beim Start: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Nutzen Sie das Laufwerk eine Woche lang, sehen Sie dann nach, wie viel vom Cache Sie tatsächlich füllen, und passen Sie die **Maximum cache size** an. Ruckeln Videos aus demselben Drive, binden Sie diesen Ordner ein zweites Mal mit der Karte **Media streaming** ein, wie in [Plex VFS-Cache-Einstellungen](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google Drive-Hilfe: Dateien mit Drive for desktop streamen und spiegeln](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone-Forum: Einstellungen, damit ein eingebundenes Google Drive sich wie Googles App verhält](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [rclone-Forum: Mount-Flags für Google-Drive-Remotes](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Eigene Google Drive Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Automatisches Einbinden beim Start — stets bereite Cloud-Laufwerke in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Mount zeigt veraltete Dateien — Dir Cache Time erklärt](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [VFS-Cache-Fehler bei voller Festplatte beheben](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
