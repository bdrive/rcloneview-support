---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs. Sync vs. Move: Was löscht Dateien? (Grundlagen Cloud-Backup)"
authors:
  - morgan
description: "Copy vs. Sync vs. Move: Copy löscht nichts, Sync löscht am Ziel, Move löscht an der Quelle. Sehen Sie es sich vorab mit einem Dry run in RcloneView an."
keywords:
  - "Copy vs. Sync vs. Move: Was löscht Dateien? (Grundlagen Cloud-Backup)"
  - "Copy oder Sync für Cloud-Backup"
  - "löscht Synchronisation Dateien"
  - "rclone copy vs sync"
  - "Sync hat meine Dateien gelöscht"
  - "Grundlagen Cloud-Backup"
  - "Backup von Google Drive nach OneDrive"
  - "rclone move vs copy"
  - "Dry run Cloud-Synchronisation"
  - "RcloneView Copy-Job"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs. Sync vs. Move: Was löscht Dateien? (Grundlagen Cloud-Backup)

:::tip[Kurze Antwort]

- **Copy** löscht nichts. **Sync** löscht am Ziel Dateien, die nicht in der Quelle sind. **Move** löscht die Dateien an der Quelle, sobald sie angekommen sind.
- Verwenden Sie für ein Backup **Copy**. Die Anleitung unten braucht fünf Schritte mit Google Drive und OneDrive, kein Terminal, und zeigt, was Sync löschen würde, bevor etwas passiert.
- Copy, Einweg-Sync und Dry run sind Free. Die alte Version jeder geänderten oder gelöschten Datei behält Keep old versions (PLUS).

:::

Sie möchten eine zweite Kopie Ihrer Google-Drive-Fotos in OneDrive, und angeboten werden drei Vorgänge, die alle nach "leg meine Dateien dort drüben ab" klingen. Wählen Sie den falschen, kann ein Aufräumen auf der einen Seite das Backup auf der anderen leeren. Diese Seite zeigt, welcher Vorgang was löscht, und lässt Sie dann jeden an einem kleinen Ordner ausprobieren.

<!-- truncate -->

## Was löscht Dateien?

| | Copy | Sync (Einweg) | Move |
|---|---|---|---|
| Neue Dateien in der Quelle | Am Ziel hinzugefügt | Am Ziel hinzugefügt | Am Ziel hinzugefügt |
| In der Quelle geänderte Dateien | Am Ziel überschrieben | Am Ziel überschrieben | Am Ziel überschrieben |
| Dateien, die am Ziel und nicht in der Quelle liegen | Bleiben | **Gelöscht** | Bleiben |
| Dateien in der Quelle danach | Bleiben | Bleiben | **Gelöscht** |
| Geeignet für | Backups | Einen exakten Spiegel | Dateien endgültig umziehen |

So definiert es rclone, die Engine in RcloneView: [copy](https://rclone.org/commands/rclone_copy/) "löscht keine Dateien am Ziel", [sync](https://rclone.org/commands/rclone_sync/) gleicht das Ziel an die Quelle an, "bei Bedarf einschließlich des Löschens von Dateien", und [move](https://rclone.org/commands/rclone_move/) entfernt das Original nach der Übertragung.

Einen Monat später bedeutet das Folgendes. Sie haben `Photos/2025 Summer` von Google Drive nach OneDrive gesichert und danach versehentlich 40 Fotos in Google Drive gelöscht:

- **Copy** erneut ausführen: Die 40 Fotos sind noch in OneDrive.
- **Sync** erneut ausführen: Die 40 Fotos werden auch in OneDrive gelöscht.

Copy hat eine Lücke. Es überschreibt trotzdem. Wurde ein Foto in Google Drive beschädigt oder schlecht bearbeitet, ersetzt das nächste Copy die gute Version in OneDrive. Darum geht es im Abschnitt "Weiterführend".

## Bevor Sie beginnen

- RcloneView 1.7 oder neuer unter Windows, macOS oder Linux.
- Google Drive und OneDrive als Remotes hinzugefügt. Beides ist eine Anmeldung im Browser: [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).
- Ein kleiner Testordner in Google Drive, zum Beispiel `Photos/2025 Summer` mit einem Dutzend Fotos.
- Ein leerer Ordner gleichen Namens in OneDrive, zum Beispiel `Backup/2025 Summer`. rclone überträgt den Inhalt des Quellordners, nicht den Ordner selbst; geben Sie also jedem Backup einen eigenen Ordner.

## Schritt 1 — Beide Ordner nebeneinander öffnen

1. Klicken Sie im linken Explorer-Bereich auf den Tab **+**, öffnen Sie Google Drive und gehen Sie zu `Photos/2025 Summer`.
2. Öffnen Sie im rechten Bereich OneDrive und gehen Sie zu `Backup/2025 Summer`.

Sie sollten jetzt links Ihre Fotos und rechts einen leeren Ordner sehen. Der linke Tab wird zur Quelle, der rechte zum Ziel; prüfen Sie die Seiten, bevor Sie weitermachen.

## Schritt 2 — Mit Copy sichern

1. Klicken Sie im Tab **Home** auf **Copy**.
2. Prüfen Sie unter **Configure Storage**, dass **Source** Google Drive und **Destination** OneDrive ist.
3. Klicken Sie auf **Next**, dann auf **Dry run**. Noch wird nichts übertragen.
4. Lesen Sie die Zusammenfassung. Bei einem Copy sollte die Zahl der zu löschenden Dateien 0 sein.
5. Klicken Sie auf **Run**. Ausgeführt wird genau der Job aus der Vorschau.

Sie sollten jetzt den Job im Tab **Transfer** unten im Fenster sehen und nach dem Abschluss die Fotos im rechten Bereich.

## Schritt 3 — Einen Sync einrichten, aber nicht ausführen

Um den Unterschied zu sehen, geben Sie Sync etwas zum Löschen.

1. Fügen Sie in OneDrive eine beliebige zusätzliche Datei zu `Backup/2025 Summer` hinzu, zum Beispiel `only-in-backup.jpg`.
2. Klicken Sie im Tab **Home** auf **Sync**. Prüfen Sie **Source** und **Destination** erneut.
3. Lassen Sie **Sync direction** auf **Modifying destination only**. Das ist die Einweg-Synchronisation.
4. Lesen Sie den orangefarbenen Hinweis: "Performing a sync operation may delete existing data in the destination folder." (Eine Synchronisation kann vorhandene Daten im Zielordner löschen.)

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync-Dialog bei Configure Storage mit Google Drive als Source, MEGA als Destination, ausgewähltem Modifying destination only und einem orangefarbenen Hinweis, dass eine Synchronisation vorhandene Daten im Zielordner löschen kann" class="img-large img-center" />

Sie sollten jetzt Ihre beiden Ordner im Dialog sehen. Der Screenshot verwendet MEGA als Ziel; bei Ihnen steht OneDrive. Die Anleitung **Remote-Speicher sofort synchronisieren** erklärt [jedes Feld in diesem Dialog](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages).

## Schritt 4 — Die Löschzeile im Dry run lesen

1. Klicken Sie auf **Next**, dann auf **Dry run**.
2. Suchen Sie die Zeile, die mit "will be deleted" endet.
3. Klicken Sie auf **See details**, um die Dateien namentlich aufzulisten.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry-run-Ergebnis mit 7 MB will be transferred, 0 files, 0 dirs will be deleted und 10/10 files will be transferred sowie See details, Cancel und Run" class="img-large img-center" />

Der Lauf im Screenshot hat nichts zu löschen, deshalb steht dort "0 files, 0 dirs will be deleted". Bei Ihnen sollte jetzt 1 Datei stehen: `only-in-backup.jpg`. Das ist der ganze Unterschied zwischen Copy und Sync.

4. Klicken Sie auf **Cancel**, um die Datei zu behalten. Klicken Sie nur dann auf **Run**, wenn OneDrive ein exakter Spiegel sein soll und jeder Name auf dieser Liste verschwinden darf.

## Schritt 5 — Dateien verschieben, auf die vorsichtige Art

Move ist zum Umziehen von Dateien da, nicht zum Sichern: Danach gibt es eine Kopie, am neuen Ort.

- **Direkt:** Klicken Sie mit der rechten Maustaste auf die Dateien und wählen Sie **Cut**, dann klicken Sie im anderen Bereich mit der rechten Maustaste und wählen **Paste**.
- **Mit einer Prüfung dazwischen:** Führen Sie ein **Copy** wie in Schritt 2 aus, vergleichen Sie die beiden Ordner mit **Compare** im Tab **Home**, und löschen Sie die Originale selbst, wenn nichts fehlt.

Sie sollten die Dateien jetzt am Ziel und nicht mehr in der Quelle sehen. Für alles, was Sie nicht ersetzen können, nehmen Sie den zweiten Weg.

Für das Ziehen gilt eine eigene Regel. Zwischen zwei verschiedenen Remotes **kopiert** es. Innerhalb desselben Remotes **verschiebt** es.

## Prüfen, ob es geklappt hat

1. Öffnen Sie den Tab **Transfer**. Das Copy sollte **Success** bei 100% zeigen, mit einer Zeile pro Datei.
2. Vergleichen Sie die Fußzeilen der beiden Bereiche. Dateianzahl und Gesamtgröße sollten nach Ihrem Copy übereinstimmen; die zusätzliche Testdatei aus Schritt 3 macht auf der OneDrive-Seite eine mehr aus.
3. Um später zurückzublicken, speichern Sie den Job mit **Save to Jobs**, führen ihn über **Job Manager** aus und öffnen dort seine **History**. Das Feld **Job Type** sagt Ihnen, ob ein Lauf ein Copy oder ein Sync war.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Google-Drive-Ordner links und Home-NAS-Ordner rechts, beide mit 12 Dateien und 13.7 MB, und ein Copy-Job mit Success bei 100% im Tab Transfer" class="img-large img-center" />

Der Screenshot zeigt ein abgeschlossenes Copy auf ein NAS. Ein Copy nach OneDrive wird genauso aufgelistet.

<RvCta title="Löschungen sehen, bevor sie passieren" subtitle="Zeigen Sie ein Copy oder Sync zwischen zwei Clouds in RcloneView vorab an, lesen Sie die Liste der Dateien, die gelöscht würden, und führen Sie dann genau diesen Job aus." bullets={["Dry run listet Kopien und Löschungen auf", "Run startet den Job aus der Vorschau", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

**Keep old versions** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) schließt die Überschreib-Lücke. Dateien, die ein Lauf überschreiben oder löschen würde, werden stattdessen in einen Ordner mit Zeitstempel verschoben.

1. Öffnen Sie **Copy** oder **Sync** erneut und gehen Sie zu **Advanced Settings**.
2. Schalten Sie **Keep old versions** ein.
3. Prüfen Sie den **Backup folder**. Er darf sich nicht mit dem Zielordner überschneiden.
4. Optional: Schalten Sie **Auto-clean old versions** ein und legen Sie **Versions to keep** fest, zum Beispiel `10`.

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Advanced Settings im Sync-Dialog mit eingeschaltetem Keep old versions, einem Backup folder auf Home NAS, eingeschaltetem Auto-clean old versions und Versions to keep auf 10" class="img-large img-center" />

Sie sollten jetzt unter dem Ordnerfeld einen Beispielpfad mit Datum und Uhrzeit sehen. Nach dem nächsten Lauf, der etwas ändert, liegen die ersetzten Dateien in diesem Ordner.

Sobald das Backup tut, was Sie wollen, kann Job Scheduling (PLUS) den gespeicherten Job täglich oder wöchentlich ausführen, sodass es nicht mehr von Ihrem Gedächtnis abhängt.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| "Mein Copy-Job hat Dateien gelöscht" | Der Job war wahrscheinlich ein Sync. In [einem Thread im rclone-Forum](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702) wies der Entwickler von rclone darauf hin, dass das Protokoll, das ein Nutzer für ein "copy" gepostet hatte, von einem sync stammte | Prüfen Sie **Job Type** in der **History** des Jobs und legen Sie ihn mit **Copy** neu an |
| Der Dry run will weit mehr löschen als erwartet | Die Quelle liegt eine Ebene zu tief, oder das Ziel enthält noch andere Ordner | Klicken Sie auf **Cancel** und geben Sie der Quelle einen eigenen Zielordner |
| Sync lässt alte Dateien liegen: `not deleting files as there were IO errors` | rclone [überspringt Löschungen](https://rclone.org/commands/rclone_sync/), wenn während des Laufs irgendein Fehler auftrat. Ein [Forennutzer](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865) meldete diesen Fehler bei anscheinend nur einer unlesbaren Datei | Suchen Sie die fehlgeschlagene Datei im Tab **Log**, beheben Sie das Problem oder schließen Sie sie aus, und führen Sie den Sync erneut aus |
| Das Backup behält Dateien, die Sie vor langer Zeit gelöscht haben | So ist Copy gedacht | Löschen Sie sie am Ziel von Hand, oder verwenden Sie Sync nach einem Dry run |

## FAQ

**Kann ich Dateien zurückholen, die ein Sync gelöscht hat?** Oft ja, wenn Sie schnell handeln. rclone schickt gelöschte Dateien bei [Google Drive](https://rclone.org/drive/#deleting-files) und [OneDrive](https://rclone.org/onedrive/#deleting-files) standardmäßig in den Papierkorb. Stand Dezember 2026 leert [Google Drive](https://support.google.com/drive/answer/2375102) seinen Papierkorb nach 30 Tagen, und ein privates [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) behält gelöschte Dateien 30 Tage. Andere Speicher haben womöglich gar keinen Papierkorb; betrachten Sie eine Sync-Löschung also als endgültig.

**Was macht Bidirection?** Es führt Änderungen von beiden Seiten zusammen, einschließlich Löschungen. Die bidirektionale Synchronisation ist Beta, verwenden Sie sie also nicht für Ihr einziges Backup.

**Ist Sync je das Richtige für ein Backup?** Für einen Spiegel, der exakt der Quelle entsprechen muss, ja. Kombinieren Sie es mit Keep old versions, oder behalten Sie ein separates Copy.

## Was kostenlos ist und was PLUS braucht

- Copy, Einweg-Sync und Cut/Paste zwischen Clouds: Free.
- Dry run und Run aus der Vorschau: Free.
- Compare und Job History: Free.
- Keep old versions: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Ihr Testordner ist gesichert. Wiederholen Sie Schritt 2 für die Ordner, auf die es ankommt, und speichern Sie jeden als Job: [Synchronisationsjobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) zeigt, wie. Wenn auch Fotos auf Ihrem Smartphone ein Backup brauchen, kann RcloneView Mobile ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)) sie mit Media Backup (PLUS) [in Ihrer eigenen Cloud sichern](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Google-Drive-Hilfe: Dateien in Google Drive löschen](https://support.google.com/drive/answer/2375102)

---

**Verwandte Anleitungen:**

- [Remote-Speicher sofort synchronisieren](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Job ausführen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [3-2-1-Backup zu Hause: Ein NAS plus eine Cloud, eingerichtet vom Desktop aus](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Google-Speicher voll? Drive-Dateien in eine andere Cloud verschieben — kopieren, prüfen, dann löschen](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
