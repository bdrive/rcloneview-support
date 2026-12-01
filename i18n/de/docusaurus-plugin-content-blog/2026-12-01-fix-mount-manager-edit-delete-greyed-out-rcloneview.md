---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Edit und Delete im Mount Manager ausgegraut — Mount-Einstellungen in RcloneView ändern"
authors:
  - steve
description: "Edit oder Delete im Mount Manager von RcloneView ausgegraut? Erfahren Sie, warum eingebundene Laufwerke gesperrt sind, wie Sie sicher aushängen und Cache- sowie Laufwerkseinstellungen ändern."
keywords:
  - RcloneView Mount Manager
  - Mount bearbeiten ausgegraut
  - Mount löschen nicht möglich RcloneView
  - Mount-Einstellungen ändern
  - Cloud-Laufwerk aushängen
  - rclone Mount-Einstellungen GUI
  - VFS-Cache-Modus ändern
  - Cloud-Laufwerk Fehlerbehebung
  - Mount Open-Schaltfläche deaktiviert
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Edit und Delete im Mount Manager ausgegraut — Mount-Einstellungen in RcloneView ändern

> Wenn die Schaltfläche Edit oder Delete im Mount Manager nicht reagiert, ist der Mount noch aktiv — hängen Sie ihn zuerst aus, ändern Sie die Einstellungen und binden Sie ihn dann erneut ein.

Sie öffnen den Mount Manager, um den Cache-Modus eines Cloud-Laufwerks umzustellen oder ihm einen anderen Laufwerksbuchstaben zu geben, und die Schaltflächen **Edit** und **Delete** sind deaktiviert. Es ist nichts kaputt: RcloneView sperrt die Konfiguration eines Mounts, solange dieser aktiv ist. Dieser Leitfaden erklärt die Regel, den sicheren Weg zum Übernehmen von Änderungen und den verwandten Fall, in dem **Open** ausgegraut ist. Anders als reine Mount-Tools bietet RcloneView auch Synchronisation und Ordnervergleich — mit der FREE-Lizenz.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Warum die Schaltflächen deaktiviert sind

Der Mount Manager zeigt je nach Status eines Mounts unterschiedliche Aktionen an. Ein Eintrag mit **Mounted** bietet **Unmount** und **Open** (im Dateimanager öffnen). Ein Eintrag mit **Unmounted** bietet **Mount**, **Edit** und **Delete**. Edit und Delete sind also deaktiviert, solange ein Laufwerk eingebunden ist, und Open ist deaktiviert, solange es ausgehängt ist.

Die Sperre verhindert, dass bei einem laufenden Laufwerk Ziel, Cache-Modus oder Remote-Pfad geändert werden, während Dateien geöffnet sind. Stellen Sie sich einen Videoeditor vor, der ein Projekt vom eingebundenen Laufwerk `S:` geöffnet hat: Eine Änderung der Cache-Einstellungen mitten in der Sitzung könnte halb geschriebene Dateien in einem inkonsistenten Zustand hinterlassen.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## Sicher aushängen, dann bearbeiten

1. Schließen Sie alle Dateien und Anwendungen, die das eingebundene Laufwerk verwenden, und lassen Sie ausstehende Uploads abschließen. Im Standard-Cache-Modus **writes** werden kürzlich gespeicherte Dateien möglicherweise noch im Hintergrund hochgeladen — geben Sie ihnen also Zeit, bevor Sie aushängen.
2. Wählen Sie im Mount Manager das Laufwerk aus und klicken Sie auf **Unmount**. Sie können es auch über das Mount-Menü des Symbols in der Taskleiste umschalten.
3. Der Eintrag wird nun als Unmounted angezeigt, und **Edit** sowie **Delete** sind verfügbar.
4. Klicken Sie auf **Edit**, ändern Sie, was nötig ist, und binden Sie das Laufwerk dann mit **Save and mount** mit den neuen Einstellungen wieder ein.

Wenn Unmount fehlschlägt, weil noch eine Datei geöffnet ist, schließen Sie die Anwendung, die sie festhält (auch ein Terminal, das sich im eingebundenen Ordner befindet, zählt dazu), und versuchen Sie es erneut.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## Einstellungen, die Sie bei der Gelegenheit prüfen sollten

Der Bearbeitungsdialog ist ein guter Moment, um die Optionen zu überprüfen, die die meisten Mount-Probleme verursachen:

- **Cache mode** — off, minimal, writes (Standard) oder full. Anwendungen, die wahlfreien Zugriff auf große Dateien benötigen, funktionieren mit full oft besser.
- **Maximum cache size** — standardmäßig leer (rclone-Standard, unbegrenzt). Legen Sie eine Größe wie `10G` fest, wenn der Cache Ihre lokale Festplatte füllt.
- **Folder listing cache time** — steuert, wie lange Ordnerlisten als gültig gelten; verringern Sie den Wert, wenn neue Cloud-Dateien verspätet erscheinen.
- **Read only** — nützlich für Archivlaufwerke, die niemals verändert werden sollen.
- **Mount location** — ein Laufwerksbuchstabe unter Windows oder ein benutzerdefinierter Pfad unter macOS und Linux.
- **Auto mount** — bindet das Laufwerk beim Start erneut ein (PLUS-Lizenz).

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## Wann Delete die richtige Wahl ist

Das Löschen eines Mount-Eintrags entfernt nur die Mount-Konfiguration — nicht das Remote und nicht Ihre Cloud-Dateien. Wenn Sie ein Laufwerk nicht mehr benötigen, hängen Sie es aus und löschen Sie den Eintrag, um den Mount Manager übersichtlich zu halten. Sie können ihn jederzeit über den Remote Explorer neu erstellen.

## Erste Schritte

1. **Laden Sie RcloneView** von [rcloneview.com](https://rcloneview.com/src/download.html) herunter.
2. Öffnen Sie den **Mount Manager** über den Remote-Tab und prüfen Sie den Status des Laufwerks, das Sie ändern möchten.
3. Schließen Sie geöffnete Dateien und führen Sie dann **Unmount** für das Laufwerk aus, um Edit und Delete freizuschalten.
4. Bearbeiten Sie die Einstellungen und klicken Sie auf **Save and mount**, um sie zu übernehmen.

Sobald Sie die Regel für eingebundene und ausgehängte Laufwerke kennen, wird das Ändern der Einstellungen eines Cloud-Laufwerks zur Routine statt zum Rätselraten.

---

**Verwandte Anleitungen:**

- [Konflikte bei Laufwerksbuchstaben beheben — Fehlerbehebung für Cloud-Speicher unter Windows mit RcloneView](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Schreibgeschützter Mount — Cloud-Dateien mit RcloneView vor versehentlichen Änderungen schützen](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [Automatisches Einbinden beim Start — Stets bereite Cloud-Laufwerke mit RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
