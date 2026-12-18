---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Hochzeiten der letzten Saison mit der Cold-archive-Vorlage vom NAS in Cold Storage verschieben — erst Vorschau, dann verschieben"
authors:
  - tayson
description: "Verschieben Sie die Hochzeiten der letzten Saison mit der Cold-archive-Batch-Vorlage von RcloneView, einer Dry-Run-Vorschau und einer kostenlosen Prüfung vom Synology NAS zu Backblaze B2 oder Wasabi."
keywords:
  - Hochzeiten der letzten Saison mit der Cold-archive-Vorlage vom NAS in Cold Storage verschieben
  - alte Hochzeitsfotos vom NAS in die Cloud archivieren
  - Cold archive Batch-Vorlage RcloneView
  - alte RAW-Dateien von Synology zu Backblaze B2 verschieben
  - alte Hochzeitsordner zu Wasabi verschieben
  - NAS-Speicher freigeben Hochzeitsfotograf
  - rclone move älter als N Tage GUI
  - Batch-Job-Vorlage alte Dateien verschieben
  - Archiv prüfen, bevor vom NAS gelöscht wird
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Hochzeiten der letzten Saison mit der Cold-archive-Vorlage vom NAS in Cold Storage verschieben — erst Vorschau, dann verschieben

:::tip[Kurze Antwort]

- Laden Sie die Vorlage **Cold archive (move old files only)** in einen Batch Job (PLUS), richten Sie den Schritt auf den Ordner der letzten Saison auf dem NAS und auf einen Backblaze-B2- oder Wasabi-Bucket, prüfen Sie ihn mit **Dry Run** und klicken Sie dann auf **Run**.
- Sechs Schritte, kein Terminal. Halten Sie den NAS-Login, die Bucket-Schlüssel und den Pfad des Saisonordners bereit.
- Batch Jobs und ihre Vorlagen sind PLUS (7-Tage-Testversion auf FREE). NAS und Bucket verbinden, Dry Run bei einem Copy-Job, Folder Compare und Job History sind kostenlos, sodass sich dasselbe Archiv auch von Hand erstellen lässt.

:::

Die Saison ist ausgeliefert, die Galerien sind online, und das NAS ist voller RAW-Aufnahmen von Paaren, von denen Sie vielleicht erst bei einer Anfrage für ein Jubiläumsalbum wieder hören. Sie möchten die letzte Saison vom NAS in einen Bucket bringen, den Sie selbst kontrollieren, ohne eine Datei zu verlieren, die dort noch nicht angekommen ist.

<!-- truncate -->

## Was ist neu

RcloneView 1.7 hat Batch Jobs (PLUS — 7-Tage-Testversion mit der FREE-Lizenz) unter Windows, macOS und Linux um Vorlagen erweitert. Eine davon, **Cold archive (move old files only)**, wird auf ihrer Karte mit „Automatically move files older than N days to cheaper storage“ beschrieben und lädt als ein Schritt. Batch Jobs haben in 1.7 den Beta-Status verlassen; endet die Testversion, bleiben Ihre gespeicherten Batch-Jobs erhalten, sind aber gesperrt.

## Bevor Sie beginnen

- **RcloneView 1.7 oder neuer** auf einem Desktop-Computer im Netzwerk des NAS. RcloneView ist eine GUI-App, die das NAS über das Netzwerk erreicht; sie wird nicht auf dem NAS installiert.
- **Der Saisonordner** auf dem NAS, zum Beispiel `photo/Weddings/2025`. Legen Sie jede Saison in einen eigenen Ordner, damit das Archiv eine klare Grenze hat.
- **Ein Bucket** in Backblaze B2 oder Wasabi und seine Schlüssel: eine B2-**Application Key ID** und ein **Application Key** ([Backblaze: App-Schlüssel erstellen](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) oder ein Wasabi-Zugriffsschlüssel und geheimer Schlüssel ([Wasabi: Zugriffsschlüssel erstellen](https://docs.wasabi.com/docs/creating-a-new-access-key)).
- **Ein Blick auf die Datumsangaben.** Prüfen Sie die Spalte **Modified** des Saisonordners in RcloneView. Eine Altersregel beurteilt Dateien nach diesem Datum; hat Ihr Import-Tool die Dateien mit dem Kopiertag versehen, wirken sie neu.
- **Ihre Aufbewahrungsbedingungen.** Wie lange Sie RAW-Dateien aufbewahren, legt Ihr Kundenvertrag fest. Dieser Beitrag verschiebt Dateien; er entscheidet nicht, was gelöscht wird.

## Schritt 1 — Das NAS verbinden

1. Stellen Sie sicher, dass **Auto-detect Synology NAS** in den **General**-Einstellungen aktiviert ist. Ihr NAS erscheint mit Name und IP in der Liste der erkannten Geräte.
2. Wählen Sie es aus und wählen Sie eine Verbindungsmethode: **WebDAV** (Standard), **SMB**, **FTP** oder **SFTP**.
3. Geben Sie URL und Port (WebDAV) oder Host und Port sowie Ihren DSM-**Username** und Ihr **Password** ein. Benennen Sie das Remote um, zum Beispiel in `StudioNAS`, und speichern Sie.

Wenn Sie `StudioNAS` jetzt in einem Explorer-Bereich öffnen, sollten Sie Ihre NAS-Freigaben sehen. Alle Methoden zeigt [Synology-NAS-Integration mit RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer).

## Schritt 2 — Backblaze B2 oder Wasabi verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **+ New Remote**.
2. **B2:** Geben Sie `b2` in **Search Provider** ein, wählen Sie **Backblaze B2**, geben Sie einen **Remote name** wie `B2Archive` ein, fügen Sie die Key ID in **account** und den Application Key in **key** ein und klicken Sie auf **Add Remote**.
3. **Wasabi:** Suchen Sie nach `wasabi`, wählen Sie **S3**, setzen Sie **provider** auf Wasabi, geben Sie **Access Key ID**, **Secret Access Key** und den **endpoint** für die Region Ihres Buckets ein, nennen Sie das Remote `WasabiArchive` und speichern Sie.

Jetzt sollten Sie das Remote im **Remote Manager** sehen, und der Bucket öffnet sich wie ein Ordner. Bildschirme zu jedem Feld: [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) und [AWS S3 und S3-kompatibler Speicher](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Schritt 3 — Die Cold-archive-Vorlage laden

1. Öffnen Sie auf der Registerkarte **Home** das Menü **Job Manager** (▾) und wählen Sie **Add Batch Job**.
2. Geben Sie im Bereich **Templates** links `cold` in **Search templates...** ein oder filtern Sie nach Kategorie.
3. Klicken Sie auf **Cold archive (move old files only)**. Die Karte zeigt „1 steps“.

Jetzt sollten Sie den Batch-Job-Editor mit einem Schritt in der Schrittzeile sehen, gefolgt von **Add step** und **Schedule**.

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="RcloneView-Batch-Job-Editor unter Windows mit dem Templates-Bereich, der Drop folder to Upload and cleanup, Safe Sync, Cleanup history, Cold archive (move old files only), Multi-cloud dual backup und Media server automation auflistet, sowie einem Copy-Folder-Schritt mit den Feldern Source und Destination" class="img-large img-center" />

Im Screenshot ist ein anderer Job geladen (ein Copy-Folder-Schritt); die Karte **Cold archive** ist die vierte in der Liste.

## Schritt 4 — Den Schritt auf die letzte Saison richten

1. Geben Sie einen **Job name** ein, zum Beispiel `weddings-2025-archive`.
2. Klicken Sie auf der Registerkarte **Basic** des Schritts unter **Source** auf **Select** und wählen Sie `StudioNAS` mit dem Pfad `photo/Weddings/2025`.
3. Klicken Sie unter **Destination** auf **Select** und wählen Sie `B2Archive` (oder `WasabiArchive`) mit einem Pfad wie `wedding-archive/2025`.
4. Scrollen Sie unten zu **Expected rclone CLI Preview** und lesen Sie den Befehl. Es ist der rclone-Befehl, den dieser Schritt ausführt, einschließlich der Altersregel, die die Vorlage anwendet. Die rclone-Option für „nur Dateien, die älter sind als“ ist `--min-age` ([rclone-Filterung](https://rclone.org/filtering/)); entspricht das angezeigte Alter nicht Ihren Wünschen, passen Sie es im Schritt an, bevor Sie weitermachen.

Jetzt sollten Sie Quelle, Ziel und Altersregel zusammen in der Vorschauzeile sehen.

## Schritt 5 — Vorschau mit Dry Run

1. Klicken Sie in der Symbolleiste des Editors auf **Dry Run**.
2. Lesen Sie die Liste. Sie sollte nur Dateien der letzten Saison enthalten und nichts aus der laufenden Saison.

Noch wurde nichts verschoben. Ist die Liste falsch, korrigieren Sie den Schritt (siehe Wenn es fehlschlägt) und führen Sie **Dry Run** erneut aus.

## Schritt 6 — Das Verschieben ausführen

1. Klicken Sie auf **Save** und dann auf **Run**. Um während des Uploads weiterzuarbeiten, wählen Sie **Run in background** und verfolgen den Vorgang auf der Registerkarte **Transfer**.
2. Beobachten Sie den Fortschritt, bis der Schritt abgeschlossen ist.

rclones move kopiert jede Datei und löscht das Original nur, wenn die Kopie fehlerfrei war ([rclone move](https://rclone.org/commands/rclone_move/)). Eine fehlgeschlagene Datei bleibt auf dem NAS; mit **Retry Failed Steps** senden Sie sie erneut.

<RvCta title="Eine abgeschlossene Saison in einem Batch archivieren" subtitle="RcloneView lädt die Cold-archive-Vorlage, zeigt den genauen rclone-Befehl und lässt Sie jede Datei prüfen, bevor sie das NAS verlässt." bullets={["Cold-archive-Vorlage (PLUS)", "Dry Run, bevor eine Datei verschoben wird", "Backblaze B2, Wasabi und Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prüfen, ob es funktioniert hat

1. Öffnen Sie `B2Archive:wedding-archive/2025`. Die Ordner der Paare sollten dort sein.
2. Wenn Sie die Karten am Aufnahmetag auch auf ein externes Laufwerk kopieren, öffnen Sie links den 2025-Ordner dieses Laufwerks und rechts das Archiv und klicken Sie auf der Registerkarte **Home** auf **Compare**. **Show left-only files** listet alles auf, was auf dem Laufwerk liegt, aber nie im Bucket angekommen ist; ist die Liste leer, ist das Archiv vollständig. Folder Compare ist kostenlos; siehe [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).
3. Zurück auf dem NAS enthält `photo/Weddings/2025` nur noch, was die Altersregel übrig gelassen hat. Leere Ordner können bleiben: rclones move lässt sie stehen, solange `--delete-empty-src-dirs` nicht gesetzt ist ([rclone move](https://rclone.org/commands/rclone_move/)).

## Weiterführend

Klicken Sie auf **Save as Template**, um diesen Batch in der nächsten Saison mit geänderter Jahreszahl aus **My Templates** wiederzuverwenden. Damit der Batch das Archiv selbst prüft, klicken Sie auf **Add step**, setzen **Operation** auf **Check** und vergleichen den Saisonordner Ihres externen Laufwerks mit dem Archivordner. Seit 1.7 schlägt ein Check-Schritt fehl, wenn sich Dateien unterscheiden ([rclone check](https://rclone.org/commands/rclone_check/) vergleicht Größen und Hashes und ändert keine der beiden Seiten).

## Kein PLUS? Mit kostenlosen Jobs erledigen

1. Klicken Sie auf der Registerkarte **Home** auf **Copy**. Quelle `StudioNAS:photo/Weddings/2025`, Ziel `B2Archive:wedding-archive/2025`, ein **Job Name**, dann **Save to Jobs**.
2. Klicken Sie im **Job Manager** auf **Dry run**, prüfen Sie die Liste und klicken Sie dann in der Vorschau auf **Run**.
3. Führen Sie **Compare** zwischen dem NAS-Ordner und dem Archiv aus. Sobald nichts mehr nur links vorhanden ist, löschen Sie den Saisonordner auf dem NAS selbst.

Copy-Jobs, Dry Run, Folder Compare und Job History sind kostenlos. [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) erklärt jedes Feld.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Dry Run** listet keine Dateien | Die Modified-Daten der Dateien sind neuer als die Altersregel | Spalte **Modified** prüfen; das Alter im Schritt anpassen oder den kostenlosen Weg Copy-dann-Compare nutzen |
| **Dry Run** listet Ordner der laufenden Saison | Der Quell-**Path** liegt zu hoch (zum Beispiel `photo/Weddings`) | Den Pfad auf den Saisonordner selbst setzen |
| **Sign-in failed** beim NAS-Remote | Das DSM-Passwort wurde geändert oder falsch eingegeben | Auf **Edit Remote** klicken, das Passwort korrigieren, dann **Retry** |
| Der B2-Schritt scheitert gleich zu Beginn | Der Application Key hat keinen Zugriff auf diesen Bucket | Einen Schlüssel mit Zugriff auf den Bucket erstellen und das Remote bearbeiten. Siehe [Backblaze-B2-Upload-Fehler beheben](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Der Batch öffnet den Lizenzdialog | Die 7-Tage-Testversion von Batch Jobs ist abgelaufen | PLUS aktivieren, um den gespeicherten Batch zu entsperren, oder den kostenlosen Weg oben nutzen |

## FAQ

**Löscht die Vorlage meine Dateien, wenn der Upload fehlschlägt?** Nein. Eine Datei, deren Kopie fehlschlägt, bleibt an der Quelle; nur erfolgreich kopierte Dateien werden vom NAS entfernt.

## Was kostenlos ist und was PLUS braucht

- Das NAS (automatische Erkennung) und den B2- oder Wasabi-Bucket hinzufügen: kostenlos
- Copy-Job, Dry Run, Folder Compare und Job History: kostenlos
- Batch Jobs, einschließlich der Vorlage **Cold archive**, **Save as Template** und des Check-Schritts: PLUS (7-Tage-Testversion auf FREE; PLUS ist außerdem in der 14-tägigen kostenlosen Testversion bei der Erstinstallation enthalten)

Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Ist die letzte Saison archiviert, geben Sie der laufenden Saison vom ersten Tag an eine Kopie außer Haus: [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) richtet den nächtlichen Job ein. Sie filmen Behind-the-Scenes-Clips mit dem Handy? RcloneView Mobile durchsucht und überträgt kostenlos über 68 Clouds hinweg und bietet mit PLUS Streaming, Synchronisation, Foto-Backup und Speicher freigeben ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753); [was die App kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone move](https://rclone.org/commands/rclone_move/) · [rclone-Filterung](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze: App-Schlüssel erstellen](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: Zugriffsschlüssel erstellen](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**Verwandte Anleitungen:**

- [Synology-NAS-Integration mit RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Integrität von Cloud-Dateien mit den Check- und Compare-Funktionen von RcloneView prüfen](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud, eingerichtet am Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Cloud-Speicher für Hochzeitsfotografen — mit RcloneView sichern und ausliefern](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
