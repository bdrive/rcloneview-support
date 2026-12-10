---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive synchronisiert nicht: Clouds in einer App einbinden und synchronisieren"
authors:
  - kai
description: "RaiDrive synchronisiert nicht — es bindet nur ein. So bindet RcloneView Google Drive als Laufwerksbuchstaben ein und synchronisiert es mit der FREE-Lizenz zu OneDrive oder Amazon S3."
keywords:
  - RaiDrive synchronisiert nicht
  - RaiDrive Sync-Alternative
  - Cloud-Speicher in einer App einbinden und synchronisieren
  - RaiDrive vs RcloneView
  - Google Drive als Laufwerksbuchstaben verbinden und zu OneDrive synchronisieren
  - RaiDrive Amazon S3 schreibgeschützt
  - Cloud-Laufwerk unter Windows kostenlos einbinden
  - Google Drive unter Windows mit Amazon S3 synchronisieren
  - Cloud-Ordner unter Windows vergleichen
  - RaiDrive-Alternative für macOS und Linux
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive synchronisiert nicht: Clouds in einer App einbinden und synchronisieren

:::tip[Kurze Antwort]

- RaiDrive verbindet Clouds als Netzlaufwerke im Windows-Explorer, hat aber keine Sync-Funktion (Stand Juni 2026). Wenn Sie nur Laufwerksbuchstaben für Consumer-Clouds brauchen, erledigt das die kostenlose Stufe.
- Wenn Sie außerdem einen Ordner mit einer anderen Cloud abgleichen möchten, erledigt RcloneView beides in einem Fenster: Google Drive als Laufwerksbuchstaben einbinden, dann zu OneDrive oder Amazon S3 synchronisieren und das Ergebnis mit Folder Compare prüfen. Kein Terminal nötig.
- Einbinden, Einweg-Synchronisation, Dry Run und das einfache Folder Compare sind kostenlos, einschließlich Schreibzugriff auf Amazon S3. Nächtliche Läufe erfordern Job Scheduling (PLUS).

:::

Sie nutzen RaiDrive, damit Google Drive als Laufwerksbuchstabe im Datei-Explorer erscheint, und das funktioniert. Dann möchten Sie denselben Ordner jede Woche nach OneDrive oder in einen Amazon-S3-Bucket kopieren und stellen fest, dass es nichts einzurichten gibt: RaiDrive bindet ein, synchronisiert aber nicht. Von Hand zwischen zwei Laufwerksbuchstaben zu kopieren klappt einmal, aber beim nächsten Mal wissen Sie nicht, was sich geändert hat.

<!-- truncate -->

## Auf einen Blick

Die Angaben zum Mitbewerber stammen von der Preisseite von RaiDrive, Stand Juni 2026. Stufen und Preise ändern sich; prüfen Sie daher die Seite [RaiDrive-Preise](https://www.raidrive.com/pricing), bevor Sie sich entscheiden.

| | RaiDrive (Stand Juni 2026) | RcloneView |
|---|---|---|
| Plattformen | Auf Windows ausgerichtet, keine macOS-App | Windows, macOS und Linux |
| Clouds als Laufwerk einbinden | Ja (Netzlaufwerk) | Ja, kostenlos (Laufwerksbuchstabe unter Windows, Ordner unter macOS und Linux) |
| Ordner-Synchronisation | Keine Sync-Funktion | Einweg-Synchronisation kostenlos; Bidirection in Beta |
| Kostenlose Stufe | Werbung, bis zu 8 Laufwerke, Forum-Support | Keine Werbung; Einbinden und Synchronisation enthalten |
| Schreibzugriff auf Amazon S3, Azure, Backblaze B2 | In der kostenlosen Stufe schreibgeschützt; beschreibbar ab der Team-Stufe oder als kostenpflichtiges Add-on bei Essential | Lesen/Schreiben mit der FREE-Lizenz |
| Mehrere Konten eines Anbieters gleichzeitig | Nicht möglich | Ja, 1–4 Explorer-Bereiche |
| Steuerung per Kommandozeile | Keine | rclone-Engine mit eingebautem Terminal-Tab |
| Anbieter | Breiter Katalog | 90+ über rclone |

## Wo RaiDrive stärker ist

RaiDrive ist ein leistungsfähiges Einbindungswerkzeug für Windows. Rezensenten loben das Medien-Streaming aus der Cloud ohne vorheriges Herunterladen, und der Anbieterkatalog ist breit. Die kostenlose Stufe schreibt auf Google Drive, OneDrive, Dropbox, WebDAV, SFTP und FTP. Wenn Sie nur einen Laufwerksbuchstaben für einen dieser Dienste auf einem Windows-PC wollen, deckt das die kostenlose Stufe von RaiDrive ab.

RcloneView bindet mit den VFS-Optionen von rclone ein und bietet die Einbindungsart **Media streaming** für Plex, Jellyfin und Videoplayer; wenn Streaming von einem Laufwerksbuchstaben aber die ganze Aufgabe ist, schaffen das beide Werkzeuge.

## Wo RcloneView passt

Der folgende Ablauf behält bei, wofür Sie RaiDrive nutzen — Google Drive als Laufwerksbuchstabe — und ergänzt die fehlende Hälfte: einen gespeicherten Job, der einen Google-Drive-Ordner nach OneDrive oder in einen Amazon-S3-Bucket kopiert und vor dem Lauf eine Vorschau zeigt. Es sind vier Schritte, und es funktioniert mit der FREE-Lizenz.

### Schritt 1 — Google Drive als Laufwerksbuchstaben einbinden

1. Fügen Sie Ihr Google-Drive-Remote hinzu, falls noch nicht geschehen (Tab **Remote** → **New Remote**, dann im Browser anmelden).
2. Klicken Sie auf dem Tab **Remote** auf **Mount Manager** und dann auf **New mount**.
3. Wählen Sie das Google-Drive-Remote und einen Ordner (klicken Sie auf **Browse**, um einen auszuwählen).
4. Wählen Sie die Einbindungsart: **Standard** für Dokumente und Fotos, **Media streaming** für Videos und Musik.
5. Behalten Sie unter **Mount location** die Einstellung **Auto** bei oder wählen Sie einen Laufwerksbuchstaben, dann klicken Sie auf **Save and mount**.

Sie sollten jetzt die Einbindung in **Mount Manager** mit dem Status **Mounted** sehen und den Laufwerksbuchstaben im Datei-Explorer. Der Screenshot wurde unter Windows aufgenommen; unter macOS und Linux ist der Einhängepunkt ein Ordner, kein Laufwerksbuchstabe.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager unter Windows: Google Drive Music als Laufwerk M: mit dem Tag Media streaming und ein Home-NAS-Ordner Family Photos als Laufwerk P:, beide mit dem Status Mounted" class="img-large img-center" />

Die vollständige Optionsliste finden Sie in [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Schritt 2 — Einen Sync-Job zur zweiten Cloud anlegen

1. Fügen Sie das Ziel-Remote hinzu: OneDrive meldet sich im Browser an; Amazon S3 braucht Access Key ID, Secret Access Key und Region ([so erhalten Sie sie](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)).
2. Öffnen Sie auf dem Tab **Home** den **Job Manager** und klicken Sie auf **Add Job**.
3. Wählen Sie in **Configure Storage** den Google-Drive-Ordner als Quelle und den OneDrive- oder S3-Ordner als Ziel.
4. Geben Sie einen **Job Name** ein, zum Beispiel `gdrive-to-s3` (nur Buchstaben, Ziffern, `-` und `_`).
5. Behalten Sie die Richtung **Modifying destination only** bei. Das Ziel wird identisch mit der Quelle gemacht; Dateien, die nur im Ziel existieren, werden gelöscht.
6. Klicken Sie mit **Next** durch **Advanced Settings** und **Filtering Settings** (die Standards passen) und speichern Sie den Job.

Sie sollten jetzt Quelle und Ziel nebeneinander in **Configure Storage** sehen. Im Screenshot ist das Ziel ein MEGA-Remote (mit dem Sternsymbol eines Alias-Remotes); bei OneDrive oder S3 sehen Sie stattdessen den Namen dieses Remotes.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView Sync-Dialog unter Windows bei Schritt 1 Configure Storage mit Google Drive als Quelle, einem MEGA-Alias-Remote als Ziel und dem Hinweis zur Sync-Richtung" class="img-large img-center" />

### Schritt 3 — Mit Dry Run prüfen, dann ausführen

1. Wählen Sie in **Job Manager** den Job aus und klicken Sie auf **Dry run**.
2. Prüfen Sie die Vorschau: welche Dateien kopiert und welche im Ziel gelöscht werden. Klicken Sie auf **See details** für die vollständige Liste.
3. Wenn die Liste stimmt, klicken Sie in der Vorschau auf **Run**, um genau das auszuführen, was Sie sich angesehen haben.

Sie sollten jetzt den Fortschritt des Jobs im Tab **Transfer** sehen. Die Schritte entsprechen unserer Anleitung [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

### Schritt 4 — Beide Seiten mit Folder Compare prüfen

1. Öffnen Sie den Google-Drive-Ordner im linken Explorer-Bereich und den Zielordner im rechten Bereich.
2. Klicken Sie auf dem Tab **Home** auf **Compare**.
3. Klicken Sie auf **Show left-only files**, um alles aufzulisten, was rechts noch fehlt.
4. Um eine Lücke von Hand zu schließen, wählen Sie die Dateien aus und klicken auf **Copy →**.

Sie sollten jetzt übereinstimmende Dateien auf beiden Seiten als gleich markiert sehen, und nach einer erfolgreichen Synchronisation bleibt unter left-only nichts übrig.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView Compare-Fenster unter Windows mit dem Google-Drive-Stamm links und einem MEGA-Alias-Remote rechts; drei Musikdateien und summer_010 bis summer_012 sind als Left Only markiert, der Rest ist identisch" class="img-large img-center" />

<RvCta title="Laufwerksbuchstabe behalten, Sync ergänzen" subtitle="RcloneView bindet Google Drive im Datei-Explorer ein und hält aus demselben Fenster eine Kopie in OneDrive oder Amazon S3." bullets={["Einbinden und Einweg-Sync mit FREE", "Kostenlos auf S3, Azure und B2 schreiben", "Nächtliche Läufe mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Umsteigen

Der Umstieg ist weniger Aufwand, als er klingt, denn RcloneView braucht die Einstellungen von RaiDrive nicht:

1. **Remotes.** Fügen Sie jede Cloud einmal in RcloneView hinzu (**New Remote**). OAuth-Clouds melden sich im Browser an; S3, Azure und Backblaze B2 brauchen ihre Schlüssel.
2. **Laufwerksbuchstaben.** Legen Sie jedes RaiDrive-Laufwerk als Einbindung in **Mount Manager** neu an. Damit sie beim Start von RcloneView eingebunden werden, schalten Sie **Auto mount** ein (PLUS — in der 14-tägigen kostenlosen Testversion enthalten). Ohne diese Funktion binden Sie von Hand oder über das Tray-Menü ein.
3. **Zwei Laufwerke für einen Ordner vermeiden.** Sobald ein Ordner in RcloneView eingebunden ist, verwenden Sie sein RaiDrive-Laufwerk nicht mehr, damit Sie nicht einen Cloud-Ordner gleichzeitig über zwei Einbindungen bearbeiten.
4. **Jobs.** Legen Sie die Sync-Jobs aus Schritt 2 an. Um sie jede Nacht laufen zu lassen, fügen Sie im Schritt **Scheduling** des Jobs einen Zeitplan hinzu; Job Scheduling (PLUS) setzt voraus, dass RcloneView läuft.

## Wählen Sie RaiDrive, wenn …

- Sie nur unter Windows arbeiten.
- Sie nur Laufwerksbuchstaben für Google Drive, OneDrive, Dropbox, WebDAV, SFTP oder FTP brauchen und Sie die Werbung und das Limit von 8 Laufwerken der kostenlosen Stufe nicht stören.
- Medien-Streaming von einem verbundenen Laufwerk Ihr Hauptzweck ist.

## Wählen Sie RcloneView, wenn …

- Sie einen Ordner in eine zweite Cloud kopieren oder synchronisieren, mit Dry Run prüfen und mit Folder Compare kontrollieren müssen.
- Sie auf Amazon S3, Azure oder Backblaze B2 schreiben und dafür keine bezahlte Stufe wollen.
- Sie auch einen Mac oder Linux-PC nutzen oder zwei Konten derselben Cloud nebeneinander öffnen.

## FAQ

**Kann RcloneView wie ein Desktop-Sync-Client in beide Richtungen synchronisieren?** Der Zwei-Wege-Modus **Bidirection** ist Beta und experimentell. Für eine Sicherungskopie verwenden Sie **Modifying destination only**, den stabilen, offiziellen Modus.

**Muss ich RaiDrive deinstallieren?** Nein. Beide können installiert sein; binden Sie nur nicht denselben Cloud-Ordner gleichzeitig in beiden ein.

## Was kostenlos ist und was PLUS braucht

- Einbinden und Aushängen (manuell), die Einbindungsart **Media streaming** und Mount Manager: kostenlos.
- Einweg-Sync-Jobs, Dry Run, Job History und das einfache Folder Compare: kostenlos.
- Schreibzugriff auf Amazon S3, Azure und Backblaze B2: kostenlos.
- Auto mount beim Start und Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Beginnen Sie mit der Einbindung, auf die Sie sich in RaiDrive schon verlassen, fügen Sie dann einen Sync-Job hinzu und prüfen Sie ihn mit Dry Run; [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) erklärt jede Einbindungsoption.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [RaiDrive-Preise](https://www.raidrive.com/pricing)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Sync-Änderungen vor der Übertragung mit Dry Run prüfen](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [Ein eingebundenes Google Drive wie Drive for desktop: Die wichtigen Cache-Einstellungen](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Auto mount funktioniert beim Start nicht — so beheben Sie es](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
