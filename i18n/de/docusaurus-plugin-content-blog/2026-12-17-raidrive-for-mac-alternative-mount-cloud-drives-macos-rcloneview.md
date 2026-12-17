---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "RaiDrive für Mac? Cloud-Laufwerke stattdessen unter macOS einbinden — Google Drive, OneDrive und Ihr NAS als Ordner"
authors:
  - steve
description: "Kein RaiDrive für Mac? Binden Sie Google Drive, OneDrive und ein SFTP-NAS mit RcloneView unter macOS als Ordner ein, prüfen Sie sie im Mount Manager und binden Sie sie bei der Anmeldung ein."
keywords:
  - RaiDrive für Mac? Cloud-Laufwerke stattdessen unter macOS einbinden
  - RaiDrive für Mac
  - RaiDrive macOS Alternative
  - Google Drive auf dem Mac als Ordner einbinden
  - OneDrive unter macOS einbinden
  - SFTP-NAS auf dem Mac einbinden
  - RcloneView vs RaiDrive Mac
  - Cloud-Laufwerk macOS kostenlos einbinden
  - Mount Manager macOS rclone GUI
tags:
  - RcloneView
  - comparison
  - macos
  - mount
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive für Mac? Cloud-Laufwerke stattdessen unter macOS einbinden — Google Drive, OneDrive und Ihr NAS als Ordner

:::tip[Kurze Antwort]

- Stand Juni 2026 hat RaiDrive keine macOS-App; es ist auf Windows ausgerichtet. Auf dem Mac bindet RcloneView Google Drive, OneDrive, ein SFTP-NAS und 90+ weitere Anbieter als Ordner ein, die Sie im Finder öffnen.
- Pro Laufwerk sind es etwa vier Schritte im **Mount Manager**, ohne Terminal. Behalten Sie RaiDrive auf einem Windows-PC, wenn es dort für Sie funktioniert.
- Manuelle Einbindungen, Mount Manager und einseitige Copy-/Sync-Jobs sind kostenlos. Das Einbinden beim Start ist Auto mount (PLUS), eine nächtliche Sicherung ist Job Scheduling (PLUS).

:::

Sie sind von einem Windows-PC auf einen Mac umgestiegen, oder Sie haben beide auf dem Schreibtisch. Unter Windows hat RaiDrive Ihnen Google Drive und das Büro-NAS als Laufwerke im Datei-Explorer bereitgestellt. Auf dem Mac suchen Sie nach "RaiDrive for Mac" und stellen fest, dass es das nicht gibt. Sie möchten trotzdem dasselbe: Cloud-Ordner, die Sie im Finder öffnen, die nach der Anmeldung bereitstehen, und eine Sicherung, die von selbst läuft.

<!-- truncate -->

## Auf einen Blick

Die Angaben zu RaiDrive stammen von RaiDrives [Preisseite](https://www.raidrive.com/pricing) und unserer Wettbewerbsrecherche, Stand Juni 2026. Tarife ändern sich, prüfen Sie die Seite also, bevor Sie sich entscheiden.

| | RaiDrive (Stand Juni 2026) | RcloneView |
|---|---|---|
| macOS-App | Nein — auf Windows ausgerichtet | Ja: eine Universal-.dmg für Intel und Apple Silicon, macOS 12.7 oder neuer |
| Clouds einbinden | Netzlaufwerk unter Windows | Ordner an einem frei gewählten Pfad unter macOS (nfsmount), kostenlos |
| Ordner-Synchronisation | Keine Sync-Funktion | Einseitige Synchronisation und Copy-Jobs, kostenlos |
| Kostenloser Tarif | Werbung, bis zu 8 Laufwerke, Forum-Support | Keine Werbung |
| Beschreibbar im kostenlosen Tarif | Google Drive, OneDrive, Dropbox, Naver MYBOX, WebDAV, SFTP, FTP; der Rest schreibgeschützt | Lesen/Schreiben, auch Amazon S3, Azure und Backblaze B2 |
| Zwei Konten eines Anbieters gleichzeitig | Nicht möglich | Ja, 1–4 Explorer-Bereiche |
| Kommandozeile | Keine | Integrierter rclone-Tab Terminal |

## Wo RaiDrive stärker ist

RaiDrive ist ein leistungsfähiges Windows-Einbindungstool mit breitem Anbieterkatalog, und Rezensenten loben das Streaming von Medien aus der Cloud ohne vorheriges Herunterladen. Wenn Ihr Windows-PC nur Laufwerksbuchstaben für Google Drive, OneDrive, Dropbox, WebDAV, SFTP oder FTP braucht, schreibt der kostenlose Tarif auf alle davon. Es gibt keinen Grund, es auf diesem PC zu ersetzen.

Die Lücke ist der Mac. Dabei hilft der Rest dieses Beitrags.

## Wo RcloneView passt: Ihre RaiDrive-Laufwerke auf dem Mac neu aufbauen

Das Beispiel ist ein kleines Designstudio: Google Drive für Kundenordner, OneDrive für die Buchhaltungsdateien und ein per SFTP erreichbares NAS für das Fotoarchiv. Jedes davon wird ein Ordner unter `/Users/Shared/RcloneView/`.

### Schritt 1 — RcloneView installieren und Remotes hinzufügen

1. Laden Sie die .dmg von [rcloneview.com](https://rcloneview.com/src/download.html) herunter und öffnen Sie `RcloneView-{version}.dmg`, um die App zu installieren.
2. Klicken Sie im Tab **Remote** auf **New Remote** und wählen Sie den Anbieter. Für Google Drive und Microsoft OneDrive geben Sie einen **Remote name** ein und klicken auf **Add Remote**; Sie melden sich im Browser an ([Auto-Login-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
3. Für das NAS wählen Sie **SFTP** und geben Host und SSH-Anmeldung ein, wie in der [SFTP-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) beschrieben.

Sie sollten jetzt sehen, dass sich jedes neue Remote in einem Explorer-Bereich öffnet. Sie können zwei Remotes nebeneinander öffnen, sogar zwei Konten derselben Cloud.

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView unter macOS mit zwei Explorer-Bereichen: links ein Clients-Ordner in Google Drive, rechts der Clients-Ordner einer zweiten Cloud, jeweils mit drei Kundenordnern" class="img-large img-center" />

### Schritt 2 — Eine Einbindung im Mount Manager anlegen

1. Klicken Sie im Tab **Remote** auf **Mount Manager** und dann auf **New mount**.
2. Wählen Sie das Remote und klicken Sie auf **Browse**, um den einzubindenden Ordner auszuwählen, zum Beispiel `Clients` in Google Drive.
3. Wählen Sie die Art der Einbindung: **Standard** ("For opening and saving files, such as documents and photos") oder **Media streaming** für Videos und Musik. Eine Media-streaming-Einbindung ist schreibgeschützt.

Sie sollten jetzt den Remote-Pfad ausgefüllt und die Einstellungen unter den beiden Karten sehen. Sie können auch in einem geöffneten Explorer-Bereich beginnen: Ordner auswählen und auf das Mount-Symbol in der Symbolleiste des Bereichs klicken.

### Schritt 3 — Einbindungsort festlegen und speichern

1. Klicken Sie unter **Mount location** auf **Browse** und wählen Sie einen leeren Ordner, zum Beispiel `/Users/Shared/RcloneView/Clients`.
2. Lassen Sie **Mount type** auf nfsmount, dem macOS-Standard, und **Cache mode** auf **writes** (Standard). Leere Felder zeigen die rclone-eigenen Werte in Grau.
3. Schalten Sie **Open in file manager after mounting** ein, wenn der Finder den Ordner für Sie öffnen soll.
4. Klicken Sie auf **Save and mount**.

Sie sollten jetzt den eingebundenen Ordner unter diesem Pfad im Finder sehen, mit Ihren Google-Drive-Ordnern darin; ist **Open in file manager after mounting** eingeschaltet, öffnet der Finder ihn für Sie. Wiederholen Sie die Schritte 2 und 3 für OneDrive und das NAS. Die vollständige Optionsliste steht in [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Schritt 4 — Alle Einbindungen in einer Tabelle prüfen

1. Öffnen Sie den **Mount Manager** erneut. Die Spalten sind **Status / Source / Mount point / Method / Auto**.
2. Lesen Sie die Zusammenfassungszeile, zum Beispiel "2 mounts · 2 mounted · 0 need attention".
3. Verwenden Sie das ⋯-Menü einer Zeile für **Open folder**, **Copy path**, **Edit**, **Duplicate** oder **Delete**.

Sie sollten jetzt jedes Laufwerk mit dem Status **Mounted** und der Methode nfsmount sehen. Im Screenshot verwendet ein Google-Drive-Ordner `Music` die Art **Media streaming**, und ein SFTP-Remote namens `Home NAS` (`Home NAS:/Family Photos`) ist daneben eingebunden.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager unter macOS mit Google Drive Music samt Media-streaming-Kennzeichnung, eingebunden unter /Users/Shared/RcloneView/Music, und daneben dem SFTP-Remote Home NAS Family Photos, beide Mounted mit nfsmount, sowie der Zeile 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

Zeigt eine Zeile **Error**, nennt sie den Grund von rclone und eine Schaltfläche **Remount**. Lehnt das NAS Ihr Passwort ab, hört RcloneView mit Wiederholungsversuchen auf und bietet **Edit Remote** und **Retry** an, damit das NAS Ihre IP nach wiederholten fehlgeschlagenen Anmeldungen nicht sperrt.

<RvCta title="Ihre Cloud-Laufwerke, wieder auf dem Mac" subtitle="RcloneView bindet Google Drive, OneDrive und Ihr NAS als Finder-Ordner ein und zeigt den Status jeder Einbindung in einer Tabelle." bullets={["Manuelle Einbindungen unter macOS kostenlos", "Universal-Build für Intel und Apple Silicon", "Einbinden beim Start mit Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### Schritt 5 — Bei der Anmeldung einbinden und nach Zeitplan sichern

1. Schalten Sie unter **Settings** > **General** die Option **Launch at login** ein (kostenlos).
2. Wählen Sie im **Mount Manager** bei jeder Zeile **Edit** und schalten Sie **Auto mount** ein (PLUS — in der 14-tägigen kostenlosen Testversion enthalten). Ohne diese Option binden Sie von Hand ein, über den Mount Manager oder das Menü **Mount** des RcloneView-Tray-Symbols.
3. Für die Sicherung öffnen Sie **Home** > **Job Manager** > **Add Job**. Wählen Sie einen lokalen Ordner wie `Documents/Invoices` als Quelle und das OneDrive-Remote als Ziel und klicken Sie dann auf **Dry run**, um die Dateien in der Vorschau zu sehen.
4. Wählen Sie im Schritt **Scheduling** des Jobs **Simple** > **Every day**. Dieser Schritt ist Job Scheduling (PLUS). Geplante Jobs laufen nur aus dem Hauptfenster von RcloneView, lassen Sie die App also geöffnet.

Sie sollten jetzt im Mount Manager bei jeder Einbindung **Auto** markiert sehen, und die Läufe des Jobs erscheinen in der Job History als Scheduled. Wirkt ein lokaler Ordner in RcloneView leer, erteilen Sie den Zugriff unter **Privacy & Security** ([Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)).

## Umsteigen

- **Von Windows zum Mac:** Fügen Sie jede Cloud einmal auf dem Mac hinzu (Schritt 1). Wenn Sie RcloneView auch auf dem Windows-PC nutzen, übertragen Sie sie in einem Rutsch mit **Export remotes to a file…** dort und **Import remotes from a file…** auf dem Mac. Das ist Remote Import & Export (PLUS; mit eigener 7-tägiger Testphase).
- **Aus Laufwerksbuchstaben werden Pfade.** Auf dem Mac ist eine Einbindung ein Ordner am gewählten Pfad, nicht `G:`. Wählen Sie einen festen Pfad wie `/Users/Shared/RcloneView/Clients`, damit Apps und Verknüpfungen ihn weiterhin finden.
- **Behalten Sie beide, wenn Sie beide nutzen.** RaiDrive kann auf dem Windows-PC bleiben. Vermeiden Sie es, denselben Cloud-Ordner von zwei Rechnern einzubinden und dieselbe Datei auf beiden gleichzeitig zu bearbeiten.

## Wählen Sie RaiDrive, wenn …

- Ihre gesamte Arbeit auf Windows-PCs stattfindet.
- Sie Laufwerksbuchstaben nur für Google Drive, OneDrive, Dropbox, WebDAV, SFTP oder FTP brauchen und die Werbung und das 8-Laufwerke-Limit des kostenlosen Tarifs für Sie in Ordnung sind.
- Medien-Streaming von einem verbundenen Laufwerk unter Windows der Hauptzweck ist.

## Wählen Sie RcloneView, wenn …

- Sie auf einem Mac arbeiten oder zwischen Mac, Windows und Linux wechseln.
- Sie neben Ihren Einbindungen auch einen Copy- oder Sync-Job möchten, mit Vorschau per Dry Run.
- Sie auf Amazon S3, Azure oder Backblaze B2 schreiben oder zwei Konten derselben Cloud nebeneinander öffnen.

## FAQ

**Wie bindet RcloneView unter macOS ein?** Standardmäßig mit rclones nfsmount; Media-streaming-Einbindungen verwenden es immer. Unser [nfsmount-Erklärbeitrag](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview) erläutert die Details.

**Gibt es andere Einbindungstools für den Mac?** Stand Juni 2026 laufen CloudMounter und Mountain Duck unter macOS und Windows und können nur einbinden. Siehe unsere Vergleiche zu CloudMounter und Mountain Duck unter den verwandten Anleitungen.

## Was kostenlos ist und was PLUS braucht

- Manuelles Einbinden und Aushängen, Mount Manager, die Art **Media streaming**: kostenlos.
- Einseitige Copy- und Sync-Jobs, Dry Run, Job History: kostenlos.
- Auto mount beim Start: PLUS.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS (7-tägige Testphase mit FREE).
- PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Binden Sie zuerst den Ordner ein, den Sie am häufigsten öffnen, und fügen Sie Auto mount hinzu, sobald alles so funktioniert, wie Sie es möchten. Wenn Einbindungen nach einem Neustart nicht zurückkommen, führt [Auto Mount funktioniert beim Start nicht — so beheben Sie es](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview) durch die Prüfungen.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [RaiDrive-Preise](https://www.raidrive.com/pricing)

---

**Verwandte Anleitungen:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Cloud-Speicher unter macOS einbinden: nfsmount, FUSE-T und macFUSE erklärt](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter: Multi-Cloud-Einbindung und Dateiverwaltung im Vergleich](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — Cloud-Speicher-Einbindung und Übertragung im Vergleich](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
