---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "Laptop-SSD voll? Binden Sie Ihre Cloud als Laufwerk ein, statt alles zu synchronisieren"
authors:
  - tayson
description: "Laptop-SSD voll mit synchronisierten Cloud-Dateien? Google Drive, OneDrive oder Dropbox mit RcloneView als Laufwerk einbinden, Cache begrenzen und lokale Kopien sicher entfernen."
keywords:
  - 'Laptop-SSD voll Cloud als Laufwerk einbinden'
  - 'Laptop-Speicher voll Cloud-Synchronisation'
  - 'Cloud-Speicher einbinden statt synchronisieren'
  - 'Google Drive ohne Synchronisation einbinden'
  - 'OneDrive als Laufwerksbuchstaben einbinden'
  - 'Dropbox als Netzlaufwerk einbinden'
  - 'verhindern, dass Cloud-Synchronisation die SSD füllt'
  - 'rclone mount Cache-Größe Laptop'
  - 'RcloneView mount'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Laptop-SSD voll? Binden Sie Ihre Cloud als Laufwerk ein, statt alles zu synchronisieren

:::tip[Kurze Antwort]

- Binden Sie Google Drive, OneDrive oder Dropbox in RcloneView ein. Die Dateien bleiben in der Cloud, Sie öffnen sie über den Datei-Explorer oder den Finder, und auf der Festplatte liegt nur ein Cache, dessen Größe Sie festlegen.
- Fünf Schritte, kein Terminal: Cloud verbinden, Einbindung anlegen, Cache begrenzen, einbinden und dann die alten synchronisierten Kopien in der richtigen Reihenfolge entfernen. Zum Öffnen von Dateien brauchen Sie eine Internetverbindung.
- Das Einbinden und die Cache-Einstellungen sind kostenlos. Das selbstständige erneute Einbinden beim Start heißt Auto mount (PLUS).

:::

Ihr Laptop hat eine SSD mit 256 GB, und die Sync-Ordner von Google Drive, OneDrive und Dropbox haben den größten Teil davon belegt. Pro Woche öffnen Sie vielleicht ein Dutzend dieser Dateien, aber von jeder einzelnen liegt eine vollständige Kopie auf der Festplatte. Sie möchten sie griffbereit haben, nur eben nicht alle doppelt gespeichert.

<!-- truncate -->

## Bevor Sie anfangen

- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux.
- **Ein Mount-Treiber, falls Ihr System einen braucht.** Unter Windows wird WinFsp verwendet; das Mount-Fenster zeigt die Adresse an, falls Sie es noch installieren müssen. Linux braucht FUSE (fuse3 empfohlen) und eine Desktop-Sitzung. macOS nutzt seinen integrierten NFS-Client, dort ist also nichts zu installieren.
- **Einige GB freier Speicherplatz** für den Cache.
- **Eine Liste der Ordner, die Sie offline brauchen.** Diese sollten synchronisiert bleiben. Ein eingebundenes Laufwerk kann ohne Verbindung keine Datei öffnen.

## Synchronisieren, nur online oder einbinden: was Ihre Festplatte belegt

| Methode | Was auf der SSD liegt | Offline nutzbar |
|---|---|---|
| Vollständige Synchronisation, bei Google Drive „Spiegeln“ | Eine vollständige Kopie jeder Datei | Ja |
| Nur online verfügbare Dateien in der App des Cloud-Anbieters | Dateien, die Sie geöffnet haben, bis Sie sie wieder auf „nur online“ setzen | Nur geöffnete Dateien |
| Einbindung mit RcloneView | Ein Cache mit einer Größenbegrenzung, die Sie festlegen | Nein, betrachten Sie sie als online |

Wenn Sie nur eine Cloud nutzen und deren App mögen, reichen nur online verfügbare Dateien vielleicht schon aus (Schritt 5). Eine Einbindung ist sinnvoller, wenn Sie mehrere Clouds haben, für jede eine Cache-Grenze möchten oder lieber nicht drei Sync-Apps laufen lassen.

Ein Nutzer im rclone-Forum wollte, dass ein eingebundenes Google Drive wie der Client von Google alles auf der Festplatte behält, und erfuhr, dass [ein Mount das nicht kann](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Auf einem vollen Laptop ist genau das der Sinn der Sache.

## Schritt 1 — Ihre Clouds verbinden

1. Klicken Sie auf dem Tab **Remote** auf **New Remote**.
2. Wählen Sie **Google Drive**, **Microsoft OneDrive** oder **Dropbox** und vergeben Sie einen Namen.
3. Melden Sie sich im sich öffnenden Browserfenster bei Ihrem Konto an und erlauben Sie den Zugriff.

Jetzt sollten Sie jede Cloud im **Remote Manager** sehen. Die [Anleitung zur automatischen Anmeldung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) zeigt die Anmeldebildschirme. Für ein Google Drive, das Sie täglich nutzen, [erstellen Sie eine eigene Client-ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), denn die gemeinsame von rclone kann langsam sein.

## Schritt 2 — Die Einbindung anlegen

1. Klicken Sie auf dem Tab **Remote** auf **Mount Manager** und dann auf **New mount**.
2. Wählen Sie den Remote aus. Lassen Sie den Pfad für die gesamte Cloud leer oder wählen Sie mit **Browse** einen einzelnen Ordner.
3. Wählen Sie die Karte **Standard**, die zum Öffnen und Speichern von Dokumenten und Fotos gedacht ist. **Media streaming** bindet schreibgeschützt ein, also lassen Sie es hier weg.
4. Legen Sie unter **Basic** den Wert **Mount location** fest. Unter Windows behalten Sie `Auto` bei oder wählen einen freien Laufwerksbuchstaben.
5. Geben Sie einen **Volume name** ein, zum Beispiel `Work Drive`.

Jetzt sollten Remote und Speicherort ausgefüllt sein. Speichern Sie noch nicht.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Mount-Fenster von RcloneView unter Windows mit geöffneter Liste Mount location: Auto, freie Laufwerksbuchstaben, C: und D: als lokale Laufwerke markiert und M: bereits durch eine Google-Drive-Einbindung belegt" class="img-large img-center" />

*Windows-Ansicht. Unter macOS und Linux ist der Einbindungsort ein Ordner statt eines Laufwerksbuchstabens: Wählen Sie mit **Browse** einen leeren aus.*

Die [Mount-Anleitung](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) behandelt die übrigen Optionen.

## Schritt 3 — Den Cache begrenzen, damit die Einbindung klein bleibt

Auch eine Einbindung belegt etwas Speicherplatz. Diese drei Felder in der Gruppe **Cache** bestimmen, wie viel.

| Feld | Bei fast voller SSD | Wirkung |
|---|---|---|
| **Cache mode** | `writes` (Standard in RcloneView) | Dateien, die Sie nur lesen, kommen direkt aus der Cloud. Dateien, die Sie bearbeiten oder speichern, laufen vor dem Upload über die Festplatte |
| **Maximum cache size** | `5G` | Ohne Wert setzt rclone keine Grenze |
| **Cache retention time** | Leer lassen (Standard von rclone ist `1h`) | Eine Datei im Cache, die so lange niemand angerührt hat, wird entfernt |

1. Öffnen Sie die Gruppe **Cache** und prüfen Sie, ob **Cache mode** auf `writes` steht.
2. Geben Sie bei **Maximum cache size** den Wert `5G` ein.

Jetzt sollten Sie Ihre Größe im Feld sehen und in den leeren Feldern die Standardwerte von rclone in Grau.

Die Grenze ist keine harte Wand. rclone prüft sie in Abständen und kann eine geöffnete Datei nicht aus dem Cache entfernen ([rclone mount: VFS-Datei-Caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching), Stand Dezember 2026). Lassen Sie etwas Reserve.

## Schritt 4 — Einbinden und mit einer echten Datei testen

1. Klicken Sie auf **Save and mount**.
2. Prüfen Sie im **Mount Manager** den **Status** der Zeile.
3. Öffnen Sie das Menü ⋯ und klicken Sie auf **Open folder**.
4. Öffnen Sie ein Dokument aus der Einbindung, ändern Sie ein Wort, speichern und schließen Sie es.
5. Sehen Sie sich dieselbe Datei auf der Website des Cloud-Anbieters an.

Jetzt sollten Sie **Mounted** in der Liste und Ihre Änderung online sehen. rclone lädt eine Datei hoch, sobald sie geschlossen ist und einige Sekunden in Ruhe gelassen wurde, geben Sie ihr also einen Moment.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager von RcloneView unter Windows mit einem Google-Drive-Ordner Music auf M: und einem Home-NAS-Ordner Family Photos auf P:, beide mit dem Status Mounted" class="img-large img-center" />

*Windows-Ansicht. Unter macOS und Linux zeigt die Spalte **Mount point** einen Ordnerpfad.*

Wiederholen Sie die Schritte 1 bis 4 für jede Cloud, die Ihre Festplatte füllt.

## Schritt 5 — Die synchronisierten Kopien in der richtigen Reihenfolge entfernen

:::danger[Löschen Sie keine Dateien aus einem Ordner, der noch synchronisiert wird]
Solange die Sync-App verbunden ist, wird eine in ihrem Ordner gelöschte Datei auch in der Cloud gelöscht. Dasselbe gilt für das eingebundene Laufwerk: Es zeigt die echten Cloud-Dateien.
:::

1. Lassen Sie jede Sync-App fertig werden. Ihr Status sollte nichts Ausstehendes anzeigen.
2. Öffnen Sie die Website des Cloud-Anbieters und prüfen Sie, ob Ihre neuesten Dateien dort sind.
3. Wählen Sie für jede Cloud eine Spalte:

| Cloud | App behalten, Platz freigeben | App nicht mehr nutzen |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**, Drive for desktop beenden, dann den alten gespiegelten Ordner löschen ([Google](https://support.google.com/drive/answer/13401938)) | Genauso vorgehen und Drive for desktop danach geschlossen lassen |
| OneDrive | Rechtsklick auf einen Ordner > **Free up space** ([Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) | OneDrive-Einstellungen > **Account** > **Unlink this PC** (**Unlink this Mac** unter macOS) ([Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)), dann den lokalen Ordner löschen |
| Dropbox | Rechtsklick auf einen Ordner > **Make online-only** ([Dropbox](https://help.dropbox.com/sync/make-files-online-only)) | App deinstallieren; der Ordner bleibt dabei auf der Festplatte, löschen Sie ihn danach ([Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)) |

*Menüs der Anbieter, Stand Dezember 2026.*

**Prüfen Sie das, bevor Sie einen OneDrive-Ordner löschen.** Wenn OneDrive Ihren Desktop, Ihre Dokumente oder Bilder sichert, liegen diese Dateien im OneDrive-Ordner. Wenn Sie die Sicherung beenden, fragt Windows, ob sie nur in OneDrive oder nur auf Ihrem PC bleiben sollen; auf einem Mac bleiben sie im OneDrive-Ordner ([Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)). Verschieben Sie zuerst heraus, was auf dem Laptop bleiben soll, oder nutzen Sie **Free up space** und behalten Sie die App.

Jetzt sollten Sie nach dem Leeren des Papierkorbs mehr freien Speicherplatz sehen, und jede Datei sollte weiterhin auf der Website des Cloud-Anbieters vorhanden sein.

## Prüfen, ob es funktioniert hat

1. Öffnen Sie das eingebundene Laufwerk im Datei-Explorer oder Finder und sehen Sie sich einige Ordner an.
2. Prüfen Sie den freien Speicherplatz Ihrer Systemfestplatte jetzt und noch einmal nach ein paar Tagen. Wenn er stetig schrumpft, verringern Sie **Maximum cache size**.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Windows-Datei-Explorer mit einem von RcloneView eingebundenen Laufwerk, Home NAS Family Photos (P:), das zwölf Foto-Miniaturansichten im Ordner 2025 Summer zeigt" class="img-large img-center" />

*Ein eingebundener NAS-Ordner im Windows-Datei-Explorer; eine Cloud-Einbindung öffnet sich genauso. Unter macOS und Linux öffnet sie sich als Ordner.*

<RvCta title="Ihre Clouds als Laufwerke, nicht als Kopien" subtitle="RcloneView bindet Google Drive, OneDrive und Dropbox aus einem Fenster ein und lässt Sie für jede eine eigene Cache-Grenze festlegen." bullets={["Manuelles Einbinden ist kostenlos", "Cache-Größenlimit für jede Einbindung", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Noch ein Schritt — Laufwerke nach einem Neustart bereithaben

Eine manuelle Einbindung muss nach einem Neustart erneut gestartet werden, über den **Mount Manager** oder das Tray-Symbol. So sparen Sie sich das:

1. Aktivieren Sie in **General settings** die Option **Launch at login**.
2. Trennen Sie das Laufwerk im **Mount Manager**, öffnen Sie das Menü ⋯ und klicken Sie auf **Edit**.
3. Aktivieren Sie **Auto mount** (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) und speichern Sie.

Nach der nächsten Anmeldung sollte das Laufwerk wieder da sein. Falls nicht, markiert der Mount Manager die Zeile als **Disconnected**.

Sind die synchronisierten Kopien weg, liegt in der Cloud womöglich die letzte Kopie Ihrer Dateien. Sichern Sie sie mit einem **Copy**-Job auf eine externe Festplatte oder in eine zweite Cloud: kostenlos, wenn Sie ihn selbst starten, oder wöchentlich mit Job Scheduling (PLUS).

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Die Festplatte füllt sich wieder | **Maximum cache size** ist leer, oder **Cache mode** steht auf `full` mit hoher Grenze | Kleinere Größe festlegen und neu einbinden. Siehe [Fehler durch vollen VFS-Cache beheben](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Eine PDF mit 30 MB öffnet sich jedes Mal langsam | Im Modus `writes` kommt jeder Lesevorgang aus der Cloud | Nutzen Sie `full` mit einer Größenbegrenzung; dieser Modus behält auch, was Sie lesen. Siehe [Langsames Öffnen von Dateien beheben](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Dateien lassen sich im Zug oder Flugzeug nicht öffnen | Die Einbindung hat keine Verbindung | Halten Sie diese Ordner synchronisiert oder kopieren Sie sie vor der Abreise auf die Festplatte |
| Der Status zeigt **Error** | rclone konnte nicht einbinden, zum Beispiel weil der Laufwerksbuchstabe belegt ist | Lesen Sie den Grund in der Zeile, beheben Sie ihn mit **Edit** und klicken Sie dann auf **Remount** |
| Eine Änderung ist noch nicht online | Der Laptop ging in den Ruhezustand oder RcloneView wurde geschlossen, bevor der Upload fertig war | Binden Sie das Laufwerk mit denselben Einstellungen erneut ein; rclone setzt ausstehende Uploads fort |

## FAQ

**Kann ich von der Einbindung Programme starten oder Videos bearbeiten?** Dokumente und Fotos eignen sich gut dafür. Bei Videoprojekten und Datenbanken kopieren Sie die Arbeitsdateien auf die SSD und legen sie zurück, wenn Sie fertig sind.

## Was kostenlos ist und was PLUS braucht

- Clouds verbinden, manuelles Einbinden und Mount Manager: kostenlos.
- Einstellungen für Cache-Modus, Größe und Aufbewahrungszeit: kostenlos.
- Auto mount beim Start: PLUS.
- Copy-Jobs, die Sie selbst starten: kostenlos. Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Beginnen Sie mit der Cloud, die am meisten Platz belegt, nutzen Sie ihre Einbindung ein paar Tage und entfernen Sie dann deren lokale Kopie. Wenn Sie dauerhaft dabei bleiben möchten, folgen Sie [Automatisches Einbinden beim Start](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Google-Drive-Hilfe: Dateien streamen und spiegeln](https://support.google.com/drive/answer/13401938) · [Microsoft: OneDrive-Dateien bei Bedarf](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox: nur online verfügbare Dateien](https://help.dropbox.com/sync/make-files-online-only)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Automatisches Einbinden beim Start — stets verfügbare Cloud-Laufwerke in RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Ein eingebundenes Google Drive wie Drive for Desktop nutzen: Cache-Einstellungen, auf die es ankommt](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Fehler durch vollen VFS-Cache beheben](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
