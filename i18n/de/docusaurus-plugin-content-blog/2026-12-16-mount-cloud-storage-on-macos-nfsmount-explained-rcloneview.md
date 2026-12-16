---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "Cloud-Speicher unter macOS einbinden: nfsmount, FUSE-T und macFUSE erklärt — ohne Kernel-Erweiterung"
authors:
  - robin
description: "Cloud-Speicher unter macOS einbinden: was nfsmount, FUSE-T und macFUSE tun, warum RcloneView Google Drive, OneDrive oder SMB mit nfsmount im Finder einbindet, und die Schritte."
keywords:
  - Cloud-Speicher unter macOS einbinden nfsmount FUSE-T macFUSE erklärt
  - rclone nfsmount macOS
  - rclone mount Mac ohne macFUSE
  - FUSE-T vs macFUSE vs nfsmount
  - Google Drive im Finder einbinden
  - OneDrive auf dem Mac als Ordner einbinden
  - SMB-Freigabe Mac rclone einbinden
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - macOS Cloud-Laufwerk ohne Kernel-Erweiterung
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cloud-Speicher unter macOS einbinden: nfsmount, FUSE-T und macFUSE erklärt — ohne Kernel-Erweiterung

:::tip[Kurze Antwort]

- Unter macOS bindet RcloneView mit **nfsmount** ein: rclone startet einen kleinen NFS-Server auf Ihrem Mac, und der in macOS eingebaute NFS-Client hängt ihn an einen Ordner. Sie installieren weder macFUSE (eine Kernel-Erweiterung) noch FUSE-T.
- Vier Schritte im Mount Manager, ohne Terminal: Remote-Ordner wählen, **Standard** oder **Media streaming** wählen, einen leeren Ordner als Einhängeort wählen, dann **Save and mount**. Sie brauchen macOS 12.7 oder neuer, RcloneView 1.7 oder neuer und ein bereits hinzugefügtes Remote.
- Einbinden, beide Einbindungsarten und der Mount Manager sind kostenlos. Für erneutes Einbinden bei jeder Anmeldung brauchen Sie **Auto mount** (PLUS).

:::

Sie möchten Google Drive, OneDrive oder die SMB-Freigabe im Büro im Finder wie jeden anderen Ordner sehen. Dann suchen Sie nach „rclone mount Mac" und finden drei Antworten: macFUSE installieren, FUSE-T installieren oder nfsmount verwenden, jede mit einem Forenthread voller Beschwerden. Dieser Beitrag erklärt, was jede Variante tut, und richtet die ein, die RcloneView verwendet.

<!-- truncate -->

## nfsmount, FUSE-T und macFUSE: was jedes davon ist

rclone kann ein Remote auf drei Arten an einen Mac-Ordner hängen ([rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/), Stand Dezember 2026):

| Methode | Wie der Ordner erscheint | Was Sie installieren | Verwendet von |
|---|---|---|---|
| **nfsmount** | rclone startet einen NFS-Server und bindet ihn mit dem in macOS eingebauten NFS-Client ein ([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | Nichts zusätzlich | RcloneView unter macOS (Standard; die Art Media streaming verwendet es immer) |
| **macFUSE** | Ein klassischer FUSE-Treiber, der eine macOS-Kernel-Erweiterung (kext) lädt | macFUSE und das Zulassen seiner Kernel-Erweiterung | Die rclone-Befehlszeile (`rclone mount`) |
| **FUSE-T** | Ein alternatives FUSE-System, das über einen lokalen NFSv4-Server „einbindet"; kein kext | FUSE-T | Die rclone-Befehlszeile (`rclone mount`) |

Ab macOS 26 kann FUSE-T auch Apples FSKit verwenden. Ein Nutzer im rclone-Forum [beschreibt dieses Setup](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) für die Befehlszeile und berichtete, dass das Aktivieren der Erweiterung in den Systemeinstellungen einige Versuche brauchte.

Was das für Sie bedeutet: Das Einbindungsfenster von RcloneView verwendet weder macFUSE noch FUSE-T noch FSKit. Es verwendet nfsmount, deshalb muss nichts installiert werden und es erscheint keine Sicherheitsabfrage für eine Kernel-Erweiterung. Wenn Sie macFUSE oder FUSE-T bereits für ein anderes Werkzeug installiert haben, können Sie es behalten; RcloneView braucht es nicht.

Zwei nfsmount-Verhaltensweisen sind für die folgenden Schritte wichtig. Ohne VFS-Cache-Modus ist eine NFS-Einbindung unter macOS schreibgeschützt. Mit `writes` werden gespeicherte Dateien zuerst in einen lokalen Cache geschrieben und hochgeladen, nachdem sie geschlossen und einige Sekunden nicht verwendet wurden (rclones `--vfs-write-back`, standardmäßig 5 Sekunden) ([rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/)).

## Bevor Sie beginnen

- macOS 12.7 oder neuer; RcloneView 1.7 oder neuer (Intel oder Apple Silicon, dieselbe App).
- Das Remote in RcloneView hinzugefügt: Google Drive oder OneDrive (Anmeldung im Browser) oder eine SMB-Freigabe (Host, Benutzername und Passwort). Siehe [Remote-Speicher hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).
- Ein leerer Ordner zum Einbinden, zum Beispiel `/Users/Shared/RcloneView/Work`. Ein Ordner außerhalb von Schreibtisch, Dokumente und Downloads vermeidet Datenschutzabfragen von macOS.
- Freier Speicherplatz für den Cache.
- Etwa fünf Minuten.

## Schritt 1 — Eine neue Einbindung im Mount Manager starten

1. Klicken Sie auf den Tab **Remote** und dann auf **Mount Manager**.
2. Klicken Sie auf **New mount**.
3. Wählen Sie das Remote und dann mit **Browse** den Ordner zum Einbinden, zum Beispiel `Work` auf OneDrive oder einen Freigabeordner auf dem SMB-Server.

Sie sehen jetzt das Einbindungsfenster mit ausgefülltem Remote-Pfad und zwei Karten oben. Sie können auch im Explorer beginnen: Ordner auswählen und das Mount-Symbol in der Panel-Symbolleiste anklicken, wie die [Mount-Anleitung](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) zeigt.

## Schritt 2 — Standard oder Media streaming wählen

1. Für Dokumente, Tabellen und Fotos, die Sie bearbeiten, klicken Sie auf **Standard** („For opening and saving files, such as documents and photos").
2. Für eine Musik- oder Videobibliothek, die ein Player nur liest, klicken Sie auf **Media streaming**. Es füllt Cache- und Read-Ahead-Werte aus, bindet schreibgeschützt ein und bemisst den maximalen Cache nach dem freien Speicherplatz.

Sie sehen jetzt Ihre Auswahl hervorgehoben. Unter macOS ist Media streaming fest auf nfsmount eingestellt.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="RcloneView-Einbindungsfenster unter macOS mit ausgewählter Karte Media streaming für einen Google-Drive-Ordner /Music, Einhängeort /Users/Shared/RcloneView/Music, ausgefüllten schreibgeschützten Cache- und Read-Ahead-Werten und einem Hinweis zur gemeinsamen Google Drive client ID" class="img-large img-center" />

Der Hinweisstreifen im Screenshot erscheint bei Google-Drive-Remotes ohne `client_id`: rclones gemeinsame client ID kann langsam sein oder 403 zurückgeben. Der Finder listet Ordner häufig auf, folgen Sie daher zuerst [Eigene Google Drive Client ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Schritt 3 — Einhängeort festlegen und Cache-Modus prüfen

1. Klicken Sie neben **Mount location** auf **Browse** und wählen Sie Ihren leeren Ordner.
2. Lassen Sie **Mount type** auf **nfsmount**.
3. Lassen Sie bei einer Standard-Einbindung **Cache mode** auf **writes** (Standard). Mit off wird die NFS-Einbindung schreibgeschützt.
4. Optional: Geben Sie einen **Volume name** wie `OneDrive Work` ein, um sie im Finder wiederzuerkennen.

Sie sehen jetzt den vollständigen Pfad unter **Mount location**.

## Schritt 4 — Speichern und einbinden

1. Klicken Sie auf **Save and mount**.
2. Klicken Sie im Mount Manager in der neuen Zeile auf **⋯** und dann auf **Open folder**.

Sie sehen jetzt ein Finder-Fenster mit Ihren Cloud-Ordnern im Einhängeort.

## Prüfen, ob es funktioniert hat

1. Im Mount Manager zeigt die Zeile **Mounted**, die Quelle, den Einhängepunkt und die Methode nfsmount. Die Zusammenfassung lautet „\{n\} mounts · \{m\} mounted · 0 need attention".
2. Kopieren Sie bei einer Standard-Einbindung eine kleine Datei im Finder in den Ordner. Warten Sie einige Sekunden, öffnen Sie dann dasselbe Remote in einem RcloneView-Explorer-Bereich und klicken Sie auf Aktualisieren. Die Datei ist da.
3. Verwenden Sie **⋯** → **Copy path**, wenn eine andere App nach dem Ordnerort fragt.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="RcloneView Mount Manager unter macOS mit zwei Zeilen, Google Drive:/Music mit dem Tag Media streaming und Home NAS:/Family Photos, beide Mounted mit nfsmount, und der Zusammenfassung 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="Ihre Cloud im Finder ohne macFUSE" subtitle="RcloneView bindet Google Drive, OneDrive und SMB-Freigaben unter macOS mit nfsmount ein, es gibt also keine Kernel-Erweiterung zu installieren oder zu genehmigen." bullets={["Einbindungsarten Standard und Media streaming", "Mount Manager zeigt Status und Remount", "Auto mount bei der Anmeldung (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

- **Bei jeder Anmeldung einbinden.** Schalten Sie im Einbindungsfenster **Auto mount** ein (PLUS — in der 14-tägigen kostenlosen Testversion enthalten). Fehlt die Einbindung später, zeigt der Mount Manager **Disconnected** („Auto mount is on, but this is not mounted").
- **Per Job statt über den Finder sichern.** Eine Finder-Kopie in eine Einbindung zeigt keinen Upload-Fortschritt, wie Nutzer im [rclone-Forum](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) feststellten. Für ein nächtliches Backup eines lokalen Ordners erstellen Sie im Job Manager einen Copy-Job: Der Tab **Transfer** zeigt den Fortschritt, und Job History speichert jeden Lauf. Job Scheduling (PLUS) führt ihn täglich zu einer festen Zeit aus. Die Anleitung [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) führt durch den Dialog.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Der Finder beendet eine große Kopie sofort, aber die Datei ist noch nicht in der Cloud | Die Datei ging in den VFS-Cache; rclone lädt sie hoch, nachdem sie geschlossen wurde | Vor dem Aushängen oder Beenden warten. Für große Mengen einen Copy-Job verwenden und den Tab **Transfer** beobachten |
| Der Finder meldet, dass Sie nicht in den Ordner speichern können | Die Einbindung ist **Media streaming** (schreibgeschützt) oder **Cache mode** ist off | Eine **Standard**-Einbindung mit **Cache mode** writes verwenden |
| Das Lesen großer Dateien über die Einbindung ist sehr langsam | Ein Nutzer im rclone-Forum [berichtete](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) nach einem macOS-Update über langsames Lesen mit nfsmount | **Media streaming** für die Wiedergabe verwenden; große Dateien per Job statt über den Finder kopieren |
| Einbindung oder Vorschau hängt; iCloud Privat-Relay ist an | Privat-Relay plus ein Remote, das einfaches HTTP verwendet | Settings → Embedded Rclone → **Compatible DNS mode** |
| Status **Error** oder **Sign-in failed** bei der SMB-Freigabe | Die Verbindung brach ab oder das Passwort wurde abgelehnt | Auf **Remount** klicken; bei Anmeldefehlern **Edit Remote** und dann **Retry** |
| „Too many open files" | Das Standardlimit für Dateihandles unter macOS | [Dateihandle-Limit erhöhen](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## FAQ

**Brauche ich macFUSE, um Cloud-Speicher mit RcloneView einzubinden?** Nein. RcloneView bindet mit nfsmount ein, das den bereits in macOS vorhandenen NFS-Client verwendet.

**Kann RcloneView mit FUSE-T oder FSKit einbinden?** Nein. Sein Einbindungsfenster verwendet nfsmount. FUSE-T und FSKit sind Optionen für die rclone-Befehlszeile außerhalb von RcloneView.

**Warum sieht der eingebundene Ordner leer aus?** Der Einhängeort liegt vielleicht in Schreibtisch, Dokumente oder Downloads, die macOS schützt. Gewähren Sie Zugriff wie in [Lokale Ordner auf dem Mac nicht sichtbar](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac) oder binden Sie in `/Users/Shared` ein.

## Was kostenlos ist und was PLUS braucht

- Manuelles Einbinden, Einbindungsarten Standard und Media streaming: kostenlos.
- Mount Manager, **Remount**, **Open folder**, **Copy path**: kostenlos.
- Copy-Jobs, der Transfer-Tab und Job History: kostenlos.
- Auto mount bei der Anmeldung: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn sich das eingebundene Google Drive beim Öffnen von Dateien langsam anfühlt, optimieren Sie als Nächstes den Cache: [Ein eingebundenes Google Drive wie Drive for Desktop nutzen](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview). Sie binden eine Musik- oder Videobibliothek ein? RcloneView Mobile streamt sie auch auf Ihr Smartphone (PLUS) und lässt Sie kostenlos 68 Clouds durchsuchen und übertragen: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [was es kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [rclone-Forum: Einbinden unter macOS Sequoia](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [rclone-Forum: FUSE-T über FSKit](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [rclone-Forum: nfsmount unter macOS langsam](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Ein eingebundenes Google Drive wie Drive for Desktop: Cache-Einstellungen, die zählen](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Auto mount beim Start funktioniert nicht — Cloud-Laufwerke mit RcloneView wiederherstellen](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [rclone-Einbindung für Plex und Jellyfin ohne Ruckeln: Die Media-Streaming-Einbindung](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
