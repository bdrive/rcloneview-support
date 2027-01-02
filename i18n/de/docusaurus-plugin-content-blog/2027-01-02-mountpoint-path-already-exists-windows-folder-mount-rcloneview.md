---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "\"mountpoint path already exists\" beim Einbinden in einen Ordner unter Windows — Lösung"
authors:
  - steve
description: "So beheben Sie \"mountpoint path already exists\" unter Windows: Der Mount-Ordner darf noch nicht existieren. Finden Sie heraus, was dort liegt, entfernen Sie es gefahrlos und binden Sie in RcloneView erneut ein."
keywords:
  - '"mountpoint path already exists" beim Einbinden in einen Ordner unter Windows'
  - mountpoint path already exists
  - rclone mount in Ordner Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - OneDrive in einen Ordner einbinden
  - Dropbox in einen Ordner einbinden Windows
  - rclone mount Ordner auf Laufwerk C
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" beim Einbinden in einen Ordner unter Windows — Lösung

:::tip[Kurzantwort]

- Unter Windows darf der Ordner, in den Sie einbinden, **nicht** existieren. Erstellen Sie den übergeordneten Ordner (`C:\Clouds`), lassen Sie den letzten Ordner (`C:\Clouds\OneDrive`) weg und binden Sie erneut ein.
- Vier Schritte und zwei kurze Befehle. Enthält der Ordner Dateien, wählen Sie einen neuen Namen, statt ihn zu löschen. Löschen Sie niemals den Ordner, den Ihre OneDrive- oder Dropbox-App synchronisiert.
- Einbinden von Hand und Mount Manager sind kostenlos. Das Einbinden beim Start ist Auto mount (PLUS).

:::

Sie möchten OneDrive oder Dropbox unter einem Pfad wie `C:\Clouds\OneDrive` öffnen, statt einen weiteren Laufwerksbuchstaben zu belegen. Also haben Sie das Naheliegende getan und zuerst den Ordner angelegt. Jetzt startet der Mount nicht, und der Ordner, über den er sich beschwert, ist leer.

<!-- truncate -->

## Was "mountpoint path already exists" bedeutet

Die vollständige Zeile sieht so aus, mit Ihrem eigenen Pfad am Ende:

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

Sie kann nach `rclone mount` in einem Terminal erscheinen oder im **Mount Manager** von RcloneView, wo ein fehlgeschlagener Mount den Status **Error** erhält und der von rclone gemeldete Grund angezeigt wird.

Windows und Linux arbeiten hier genau umgekehrt. Unter Linux und macOS bindet rclone in einen leeren Ordner ein, der bereits existiert. Unter Windows muss der Pfad „ein nicht vorhandenes Unterverzeichnis eines vorhandenen übergeordneten Verzeichnisses oder Laufwerks“ sein ([rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/), Stand Januar 2027). Den letzten Ordner legt der Mount selbst an. Gibt es unter diesem Namen schon etwas, und sei es ein leerer Ordner, bricht rclone ab.

Deshalb hilft es auch nicht, dass der Ordner leer ist. Im [rclone-Forenthread](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812) zu dieser Meldung enthielt der Ordner des Nutzers keine Daten, und es lief kein anderes rclone. Der Rat lautete, den Ordner zu löschen und den Mount erneut zu starten.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Sie haben den Mount-Ordner selbst angelegt | Er wird als `<DIR>` aufgeführt und ist leer | Den leeren Ordner entfernen (Schritt 3) |
| Im Ordner liegen Dateien | Er wird als `<DIR>` aufgeführt und hat Inhalt | In Ruhe lassen und unter einem neuen Namen einbinden (Schritt 4) |
| Der Pfad ist Ihr OneDrive- oder Dropbox-Synchronisationsordner | Es ist der Ordner, den Ihre Sync-App verwendet, etwa `C:\Users\you\OneDrive` | Einen anderen Pfad wählen. Diesen Ordner nicht löschen |
| Ein anderer Mount verwendet den Pfad | Er wird als `<JUNCTION>` aufgeführt | Den anderen Mount trennen (Schritt 2) |
| Ein Skript oder Programm legt den Ordner neu an | Nach dem Entfernen ist er wieder da | Die Zeile mit `mkdir` aus dem Skript entfernen oder einen anderen Pfad verwenden |

## Schritt für Schritt beheben

Die Beispiele verwenden `C:\Clouds` als übergeordneten Ordner und `C:\Clouds\OneDrive` als Mount-Pfad. Ersetzen Sie beide durch Ihre eigenen.

### Schritt 1 — Nachsehen, was unter dem Pfad liegt

1. Öffnen Sie das Startmenü, geben Sie `cmd` ein und öffnen Sie **Command Prompt** (Eingabeaufforderung).
2. Listen Sie den übergeordneten Ordner samt ausgeblendeter Elemente auf:

```bat
dir /a "C:\Clouds"
```

Sie sollten jetzt neben `OneDrive` eine von drei Angaben sehen:

- `<DIR>`: Ein gewöhnlicher Ordner ist im Weg. Weiter mit Schritt 3.
- `<JUNCTION>`: eine Verknüpfung; so erscheint ein eingebundener Ordner in einer [im Forum geposteten Auflistung](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812). Weiter mit Schritt 2.
- Gar keine Zeile mit `OneDrive`: Der Pfad ist frei. Weiter mit Schritt 4.

Wenn Windows schon `C:\Clouds` nicht findet, legen Sie den Ordner an. Der übergeordnete Ordner muss vorhanden sein.

### Schritt 2 — Einen Mount trennen, der den Ordner noch verwendet

1. Öffnen Sie in RcloneView den Tab **Remote** und klicken Sie auf **Mount Manager**.
2. Suchen Sie in der Spalte **Mount point** nach demselben Pfad. Steht in der Zeile **Mounted**, schließen Sie alle von dort geöffneten Dateien und klicken Sie auf **Unmount**.
3. Wenn Sie einen Mount mit `rclone mount` in einem Terminal gestartet haben, wechseln Sie in dieses Fenster und drücken Sie `Ctrl+C`.
4. Führen Sie den Befehl `dir` aus Schritt 1 erneut aus.

Sie sollten jetzt keine Zeile mit `OneDrive` mehr sehen. Bleibt ein normales `<DIR>` übrig, fahren Sie mit Schritt 3 fort.

Beenden Sie nicht jede `rclone.exe`, die Sie im Task-Manager finden. RcloneView führt ein eigenes rclone aus, und wenn Sie es stoppen, enden auch Ihre anderen Mounts und Übertragungen.

### Schritt 3 — Den leeren Ordner entfernen

**Hören Sie hier auf, wenn es der Ordner ist, den Ihre OneDrive- oder Dropbox-App synchronisiert.** Wenn Sie dort eine Nur-online-Datei löschen, wird sie auch in der Cloud und auf Ihren anderen Geräten gelöscht ([Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows), [Dropbox](https://help.dropbox.com/sync/make-files-online-only)). Gehen Sie zu Schritt 4 und verwenden Sie einen anderen Pfad.

Andernfalls geben Sie in **Command Prompt** ein:

```bat
rmdir "C:\Clouds\OneDrive"
```

Tippen Sie es genau so ein, ohne `/s`. Ein einfaches `rmdir` weigert sich, einen Ordner mit Dateien zu löschen, und antwortet mit `The directory is not empty` ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)). Deshalb ist es hier die bessere Wahl als die Entf-Taste. Mit `/s` würde auch der Inhalt gelöscht.

Sie sollten jetzt keine Meldung erhalten, und der Ordner ist weg. Wenn Sie "not empty" sehen, behalten Sie den Ordner und verwenden Sie im nächsten Schritt einen neuen Namen.

### Schritt 4 — In einen Pfad einbinden, den es noch nicht gibt

1. Öffnen Sie im **Mount Manager** das Menü **⋯** der fehlgeschlagenen Zeile und klicken Sie auf **Edit**. Beim ersten Mount klicken Sie stattdessen auf **New mount**.
2. Wählen Sie **Standard**. Wählen Sie dann das **Remote** und einen **Remote path**, wenn Sie nur einen einzelnen Ordner daraus möchten.
3. Aktivieren Sie unter **Mount location** die Option **Mount to local path** und geben Sie den vollständigen Pfad ein, zum Beispiel `C:\Clouds\OneDrive`. Legen Sie den letzten Ordner nicht an.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Mount-Fenster von RcloneView unter Windows, Abschnitt Basic, mit Remote, Remote path, Mount location auf Laufwerk M: und daneben dem nicht aktivierten Kontrollkästchen Mount to local path" class="img-large img-center" />

*Der Screenshot zeigt einen Media-streaming-Mount auf dem Laufwerksbuchstaben M:. Für einen Ordner-Mount aktivieren Sie **Mount to local path** neben dem Laufwerksbuchstaben.*

4. Lassen Sie **Network drive** ausgeschaltet. rclone unterstützt den Netzlaufwerkmodus mit einem Laufwerksbuchstaben, nicht mit einem Ordnerpfad ([rclone-Dokumentation](https://rclone.org/commands/rclone_mount/)).
5. Klicken Sie auf **Save and mount**.

Sie sollten jetzt sehen, wie die Zeile zu **Mounted** wechselt. Die übrigen Felder erklärt [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

**Brauchen Sie gar keinen Ordnerpfad?** Lassen Sie **Mount to local path** deaktiviert und **Mount location** auf `Auto`. Sie erhalten einen freien Laufwerksbuchstaben, und dieser Fehler kann nicht durch einen Ordner entstehen. Wenn die Buchstaben selbst kollidieren, lesen Sie [Konflikte bei Laufwerksbuchstaben von Mounts beheben](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview).

## Prüfen, ob es behoben ist

1. Im **Mount Manager** steht **Status** auf **Mounted**, **Mount point** zeigt Ihren Ordnerpfad, und die Zeile unten endet mit "0 need attention".

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager von RcloneView unter Windows mit zwei Zeilen im Status Mounted, den Spalten Source, Mount point, Method und Auto und der Zusammenfassung 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

*Diese beiden Mounts verwenden Laufwerksbuchstaben. Bei einem Ordner-Mount steht in der Spalte **Mount point** stattdessen der Pfad.*

2. Öffnen Sie das Menü **⋯** und klicken Sie auf **Open folder**. Der Datei-Explorer zeigt Ihre OneDrive- oder Dropbox-Dateien.
3. Trennen Sie den Mount und binden Sie ihn noch einmal ein. Klappt auch der zweite Versuch, legt nichts den Ordner hinter Ihrem Rücken neu an.

<RvCta title="OneDrive oder Dropbox in einen Ordner einbinden" subtitle="In RcloneView geben Sie den Ordnerpfad in ein Formular ein, und der Mount Manager zeigt den von rclone gemeldeten Grund, wenn ein Mount fehlschlägt." bullets={["Ordnerpfad oder Laufwerksbuchstabe", "Fehlergrund und Schaltfläche Remount", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Wenn eine andere Meldung erscheint

| Meldung oder Symptom | Ursache | Lösung |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | Dasselbe Problem, gemeldet mit einer [älteren rclone-Version](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) | Schritte 1 bis 4 ausführen |
| `--allow-non-empty flag does nothing on Windows` | Das Flag wurde aus einer Linux-Anleitung übernommen. Es wird [unter Windows nicht unterstützt](https://rclone.org/commands/rclone_mount/) | Entfernen Sie es. Es kann rclone nicht dazu bringen, einen vorhandenen Ordner zu verwenden |
| Der Mount schlägt fehl, obwohl der letzte Ordner weg ist | Der übergeordnete Ordner oder sein Laufwerk fehlt | Den übergeordneten Ordner anlegen oder das Laufwerk wieder anschließen |
| **Sign-in failed** | Das Passwort eines SFTP-, FTP-, WebDAV- oder SMB-Remotes wurde abgelehnt | Auf **Edit Remote** klicken, korrigieren, dann **Retry** |

## Beim nächsten Mal vorbeugen

- **Verwenden Sie einen festen übergeordneten Ordner für Mounts.** Legen Sie `C:\Clouds` einmal an und erstellen Sie darin nie etwas von Hand.
- **Geben Sie jedem Mount einen eigenen Namen**, etwa `C:\Clouds\OneDrive` und `C:\Clouds\Dropbox`. Zwei Mounts können sich keinen Pfad teilen.
- **Halten Sie sich von Sync-Ordnern fern.** Wenn die OneDrive- oder Dropbox-App installiert ist, binden Sie nichts in dem Ordner ein, den sie verwaltet.
- **Lassen Sie RcloneView den Mount starten.** Batchdateien, die `mkdir` vor `rclone mount` ausführen, bringen diesen Fehler bei jeder Anmeldung zurück. Bearbeiten Sie den Mount und schalten Sie **Auto mount** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) ein, dann **Launch at login** in den Einstellungen unter **General**.

## Immer noch kein Erfolg?

1. Öffnen Sie Settings → **Embedded Rclone** und aktivieren Sie **Enable rclone Logging**.
2. Stellen Sie **Log level** auf **DEBUG** und klicken Sie auf **Restart Embedded Rclone**. Das beendet laufende Mounts und Übertragungen.
3. Versuchen Sie den Mount erneut, klicken Sie dann auf **Open log folder** und suchen Sie die Zeilen mit "mountpoint".

Posten Sie diese Zeilen und die Ausgabe von `dir /a` für den übergeordneten Ordner auf [forum.rcloneview.com](https://forum.rcloneview.com). Entfernen Sie vorher Namen und Tokens.

## FAQ

**Löscht das Entfernen des leeren Ordners meine Cloud-Dateien?** Ein leerer Ordner, den Sie für den Mount angelegt haben, hat keine Verbindung zur Cloud. Vergewissern Sie sich vor dem Entfernen, dass dort nichts eingebunden ist und dass es nicht der Ordner Ihrer Sync-App ist.

**Kann ich mehrere Clouds unter einem Ordner einbinden?** Ja. Fügen Sie pro Cloud einen Mount hinzu und geben Sie jedem einen eigenen Unterordnernamen unter demselben übergeordneten Ordner.

## Was kostenlos ist und was PLUS braucht

- Einbinden von Hand, in einen Ordner oder auf einen Laufwerksbuchstaben: kostenlos.
- Mount Manager mit Fehlergründen und **Remount**: kostenlos.
- rclone-Protokollierung: kostenlos.
- Auto mount beim Start: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn sich Dateien aus dem neuen Ordner nur langsam öffnen, gehen Sie als Nächstes [die Einstellungen zum Cache-Modus](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) durch.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone-mount-Dokumentation](https://rclone.org/commands/rclone_mount/) · [Microsoft: rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft: OneDrive-Dateien bei Bedarf](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox: Nur-online-Dateien](https://help.dropbox.com/sync/make-files-online-only)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Konflikte bei Laufwerksbuchstaben von Mounts unter Windows beheben](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Auto Mount funktioniert beim Start nicht: Lösung](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Langsames Öffnen von Dateien auf Cloud-Mounts beheben](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
