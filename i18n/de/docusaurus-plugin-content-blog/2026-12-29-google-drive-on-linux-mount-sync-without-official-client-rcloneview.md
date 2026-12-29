---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "Google Drive unter Linux 2026: Ohne offiziellen Client einbinden und synchronisieren"
authors:
  - jay
description: "Google Drive unter Linux ohne offiziellen Client: in RcloneView verbinden, im Dateimanager einbinden und einen Ordner für die Offline-Nutzung synchronisieren, Schritt für Schritt."
keywords:
  - "Google Drive unter Linux 2026: ohne offiziellen Client einbinden und synchronisieren"
  - "Google Drive unter Linux"
  - "Google Drive Linux Client"
  - "Google Drive unter Linux einbinden"
  - "Google Drive unter Linux synchronisieren"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "Google Drive Offline-Ordner Linux"
  - "Google Drive eigene Client-ID rclone"
  - "Google Drive automatisch einbinden Linux"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive unter Linux 2026: Ohne offiziellen Client einbinden und synchronisieren

:::tip[Kurze Antwort]

- Google bietet keine Drive-App für den Linux-Desktop an. Verbinden Sie Drive in RcloneView, binden Sie es für alltägliche Dateien als Ordner ein und führen Sie für offline benötigte Ordner einen Synchronisationsjob aus.
- Fünf Schritte. Sie brauchen ein Google-Konto, eine Desktop-Sitzung unter X11 oder Wayland, GTK+ 3 und FUSE. Das Terminal ist nur für die Installation von Paketen nötig.
- Einbinden, Einweg-Synchronisation und Dry Run sind kostenlos. Einbinden beim Start ist Auto mount (PLUS), zeitgesteuerte Synchronisation ist Job Scheduling (PLUS).

:::

Sie sind mit Ihrem Desktop zu Linux gewechselt, aber Ihre Dokumente liegen noch in Google Drive. Für eine einzelne Datei reicht der Browser, doch Sie möchten Drive im Dateimanager und in jedem Speichern-Dialog haben, dazu einen Projektordner, der sich auch im Zug ohne Empfang öffnen lässt.

<!-- truncate -->

## Bevor Sie beginnen

- **Es gibt keine offizielle App, auf die Sie warten könnten.** Googles Systemanforderungen führen Drive for Desktop für Windows und macOS auf und sagen zu Linux: "The desktop version isn't available" (die Desktop-Version ist nicht verfügbar) ([Google Drive-Hilfe](https://support.google.com/drive/answer/2375082), Stand Dezember 2026).
- **Ein 64-Bit-Linux-Desktop**, x86_64 oder aarch64, mit X11 oder Wayland und GTK+ 3. RcloneView ist eine grafische App und läuft nicht auf einem Server ohne Anzeige.
- **FUSE zum Einbinden.** Empfohlen wird das Paket `fuse3`.
- **RcloneView 1.7 oder neuer.** Es bringt sein eigenes rclone mit, Sie müssen also nichts weiter herunterladen.
- **Ein leerer Ordner zum Einbinden**, zum Beispiel `~/GoogleDrive`.

Einbinden und Synchronisieren lösen unterschiedliche Probleme, entscheiden Sie also je Ordner:

| Sie möchten… | Verwenden Sie | Wo die Dateien liegen |
|---|---|---|
| Dateien im gesamten Drive öffnen, bearbeiten und speichern | Einbinden (Mount) | In Google Drive, beim Öffnen abgerufen |
| Ohne Verbindung in einem Ordner arbeiten | Synchronisationsjob, Drive → Computer | Eine vollständige Kopie auf Ihrer Festplatte |
| Eine Kopie eines lokalen Ordners in Drive aufbewahren | Synchronisations- oder Kopierjob, Computer → Drive | Auf Ihrer Festplatte und in Drive |

## Schritt 1 — RcloneView installieren

1. Holen Sie sich das Paket für Ihr System von der [Downloadseite](https://rcloneview.com/src/download.html): `.deb` für Debian und Ubuntu, `.rpm` für Fedora und RHEL oder `.AppImage` für andere Distributionen.
2. Öffnen Sie ein Terminal in Ihrem Download-Ordner und führen Sie die passende Zeile aus:

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. Installieren Sie `fuse3` aus den Paketen Ihrer Distribution, falls es fehlt.

Sie sollten jetzt das RcloneView-Fenster sehen. Es gibt kein Paket im AUR, bei Snap, auf Flathub oder in einem apt-Repository. Die Linux-Version aktualisiert sich auch nicht selbst; neue Versionen erhalten Sie also wieder auf der Downloadseite.

## Schritt 2 — Google Drive mit eigener Client-ID verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote**, suchen Sie nach `google` und wählen Sie **Google Drive**.
2. Geben Sie einen **Remote name** ein, etwa `GDrive`.
3. Lesen Sie den Hinweis oben. Ohne `client_id` verwendet das Remote die gemeinsame Client-ID von rclone, was langsam sein oder mit 403-Fehlern scheitern kann.
4. Klicken Sie auf **Show advanced options** und fügen Sie Ihre eigenen Werte in **client_id** und **client_secret** ein. Noch keine Werte? **How to create your own client ID** öffnet die Anleitung von rclone, und [unsere Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) zeigt jeden Bildschirm der Google Cloud.
5. Klicken Sie auf **Add Remote**, melden Sie sich im sich öffnenden Browser bei Google an und erlauben Sie den Zugriff.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Dialog zum Hinzufügen von Google Drive in RcloneView mit dem Hinweis zur gemeinsamen Client-ID von rclone, dem Link How to create your own client ID, dem Feld Remote name und Show advanced options" class="img-large img-center" />

Sie sollten jetzt Ihre Drive-Ordner in einem Explorer-Bereich sehen. (Die Screenshots hier stammen von Windows; der Dialog hat unter Linux dieselben Felder.)

Sie können beide Felder leer lassen und trotzdem eine Verbindung herstellen, aber bauen Sie Ihren Alltag nicht darauf auf. Stand Dezember 2026 heißt es in der [rclone-Dokumentation](https://rclone.org/drive/#making-your-own-client-id), dass die gemeinsame Client-ID eingestellt wird, und Nutzer werden aufgefordert, eine eigene zu erstellen. Ein [Beitrag des rclone-Autors vom November 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) sagt dagegen, dass Google sie stattdessen ab dem 1. April 2027 stark drosseln wird.

## Schritt 3 — Google Drive als Ordner einbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **Mount Manager** und dann auf **New mount**.
2. Wählen Sie `GDrive`. Lassen Sie den Pfad für die gesamte Ablage leer oder klicken Sie auf **Browse** und wählen Sie einen Ordner.
3. Wählen Sie die Karte **Standard**, die zum Öffnen und Speichern von Dateien gedacht ist.
4. Setzen Sie **Mount location** auf Ihren leeren Ordner, etwa `/home/you/GoogleDrive`.
5. Lassen Sie **Cache mode** auf dem Standardwert `writes` und klicken Sie auf **Save and mount**.

Sie sollten jetzt sehen, dass die Zeile im Mount Manager zu **Mounted** wechselt. Mit **⋯** › **Open folder** springen Sie im Dateimanager dorthin. Die [Anleitung zum Einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) behandelt die übrigen Optionen.

## Schritt 4 — Einen Ordner für die Offline-Arbeit synchronisieren

Ein eingebundenes Laufwerk braucht eine Verbindung. Behalten Sie für das Projekt, das Sie im Zug dabeihaben, eine echte Kopie auf der Festplatte.

1. Legen Sie dafür einen neuen, leeren Ordner an, etwa `~/Offline/Thesis`. Eine Synchronisation gleicht das Ziel an die Quelle an und löscht dort überzählige Dateien; geben Sie also nie einen Ordner an, in dem andere Dateien liegen.
2. Klicken Sie auf der Registerkarte **Home** auf **Sync**.
3. Legen Sie in **Configure Storage** über die Ordnersymbole **Source** auf den Drive-Ordner und **Destination** auf den neuen lokalen Ordner fest.
4. Lassen Sie **Sync direction** auf **Modifying destination only**.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync-Dialog von RcloneView bei Configure Storage mit Google Drive als Quelle, einem zweiten Remote als Ziel, ausgewähltem Modifying destination only und einer Warnung, dass eine Synchronisation Daten im Ziel löschen kann" class="img-large img-center" />

5. Klicken Sie auf **Next** und dann auf **Dry run**. Prüfen Sie, wie viele Dateien übertragen und gelöscht werden. Beim ersten Lauf in einen leeren Ordner sollte nichts gelöscht werden.
6. Klicken Sie in der Vorschau auf **Run**.
7. Um die Einstellungen wiederzuverwenden, klicken Sie auf **Save to Jobs** und vergeben Sie einen Namen wie `thesis-offline`.

Sie sollten jetzt auf der Registerkarte **Transfer** sehen, wie die Dateien ankommen. Im Screenshot ist das Ziel eine andere Cloud; bei einer Offline-Kopie ist es Ihr lokaler Ordner.

Änderungen in der Offline-Kopie wandern nicht zurück. Die nächste Synchronisation überschreibt sie mit der Version aus Drive. Speichern Sie Änderungen daher über das eingebundene Laufwerk oder führen Sie einen separaten Kopierjob vom Computer zu Drive aus. **Bidirection** führt beide Seiten zusammen, ist aber Beta; vertrauen Sie ihm also nicht Ihre einzige Kopie an. [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) vergleicht die Jobtypen.

## Schritt 5 — Das Laufwerk nach einem Neustart wiederherstellen

Ein von Hand gestarteter Mount ist nach einem Neustart weg. **Auto mount** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) startet ihn wieder:

1. Öffnen Sie im **Mount Manager** in der Zeile `GDrive` **⋯** › **Edit** und schalten Sie **Auto mount** ein.
2. Schalten Sie unter **Settings** › **General** die Option **Launch at login** ein. Nehmen Sie **Start minimized** dazu, wenn Sie nur das Tray-Symbol möchten.

Sie sollten jetzt `GDrive` in der Spalte **Auto** markiert sehen. Nach der nächsten Anmeldung füllt sich der Ordner, sobald RcloneView gestartet ist. Mit der kostenlosen Lizenz starten Sie den Mount selbst über das Menü **Mount** des Tray-Symbols.

## Prüfen, ob es funktioniert hat

1. Speichern Sie aus einer beliebigen App eine kleine Textdatei in `~/GoogleDrive`. Warten Sie ein paar Sekunden und öffnen Sie dann drive.google.com: Die Datei ist da.
2. Öffnen Sie den **Job Manager** und klicken Sie auf das Symbol **History** neben Ihrem gespeicherten Job. Nach einem Lauf aus dem Job Manager steht **Status** auf **Completed**, mit Dateianzahl und Gesamtgröße.
3. Schalten Sie das WLAN aus und öffnen Sie eine Datei aus `~/Offline/Thesis`. Sie wird von Ihrer Festplatte geöffnet.

<RvCta title="Google Drive in Ihrem Linux-Dateimanager" subtitle="RcloneView bindet Google Drive als Ordner ein und synchronisiert die Ordner, die Sie offline brauchen, in einem Fenster auf Ihrem Linux-Desktop." bullets={["Native Pakete als .deb, .rpm und AppImage", "Manuelles Einbinden und Einweg-Synchronisation sind kostenlos", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführendes

- **Die Offline-Kopie zeitgesteuert auffrischen.** Bearbeiten Sie den gespeicherten Job und wählen Sie im Schritt **Scheduling** die Optionen **Simple** und **Every day**. Das ist Job Scheduling (PLUS) und läuft, solange RcloneView geöffnet ist. Siehe [Jobplanung und automatische Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Behalten, was eine Synchronisation ersetzen würde.** Schalten Sie **Keep old versions** (PLUS) in **Advanced Settings** ein. Überschriebene und gelöschte Dateien wandern in einen datierten Backup-Ordner.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Ordner laden langsam oder liefern 403 | Das Remote nutzt noch die gemeinsame Client-ID von rclone | Eigene ID eintragen (Schritt 2). Siehe [Google Drive mit rclone langsam oder 403](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Funktioniert eine Woche, dann `invalid_grant` | Ihre Google-Cloud-App steht auf **Testing**; dort gilt eine Anmeldung 7 Tage ([Google](https://support.google.com/cloud/answer/15549945), Stand Dezember 2026) | Erneut anmelden oder die App veröffentlichen |
| `"fusermount3": executable file not found in $PATH` | `fuse3` fehlt | Installieren und auf **Remount** klicken. Siehe die [fusermount3-Lösung](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview) |
| Ein Google-Dokument oder eine Tabelle hat im Mount 0 Byte | rclone kann die Größe vor dem Herunterladen nicht kennen ([rclone-Dokumentation](https://rclone.org/drive/#limitations-of-google-docs)) | Im Browser öffnen |
| Kein Tray-Symbol | Die AppIndicator-Bibliothek fehlt | `libayatana-appindicator3-1` installieren. Siehe [Fehlendes Tray-Symbol beheben](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview) |

## FAQ

**Sind Google-Dokumente im Offline-Ordner enthalten?** Standardmäßig nicht. Die vordefinierten Filter von RcloneView lassen Google-Docs-Dateien aus Synchronisationsjobs heraus. Wenn Sie diesen Filter in **Filtering Settings** abwählen, exportiert rclone sie laut [seiner Dokumentation](https://rclone.org/drive/#import-export-of-google-documents) als Office-Dateien wie `.docx` und `.xlsx`.

**Ich nutze rclone bereits. Muss ich von vorn anfangen?** Nein. RcloneView arbeitet mit einer normalen `rclone.conf`. **Settings** › **Embedded Rclone** › **Local Rclone config location** legt fest, welche Datei gelesen wird.

## Was kostenlos ist und was PLUS erfordert

- Google-Drive-Remote und der Hinweis zur Client-ID: kostenlos.
- Manuelles Einbinden und Mount Manager: kostenlos.
- Einweg-Synchronisation, Kopierjobs, Dry Run und Job History: kostenlos.
- Auto mount, Job Scheduling und **Keep old versions**: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn sich oft geöffnete Dateien langsam anfühlen, stellen Sie als Nächstes den Cache des Mounts ein. [Cache-Einstellungen, auf die es ankommt](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) wurde unter Windows geschrieben, die Felder sind aber dieselben.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google Drive-Hilfe: Systemanforderungen](https://support.google.com/drive/answer/2375082) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone-Forum: Handlungsbedarf für Google-Drive-Nutzer](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google: App-Zielgruppe verwalten](https://support.google.com/cloud/answer/15549945)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Eingebundenes Google Drive wie Drive for Desktop nutzen](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy, Sync und Move im Vergleich](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Automatisches Einbinden beim Start](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
