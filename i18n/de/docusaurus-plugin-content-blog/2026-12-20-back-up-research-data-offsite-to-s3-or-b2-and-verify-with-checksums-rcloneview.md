---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "Forschungsdaten extern auf S3 oder Backblaze B2 sichern und jede Datei per Prüfsumme verifizieren — ohne Kommandozeile"
authors:
  - alex
description: "Sichern Sie Forschungsdaten mit RcloneView extern auf Amazon S3 oder Backblaze B2 und verifizieren Sie danach jede Datei per Prüfsumme mit Enable checksum und einem hashbasierten Folder Compare."
keywords:
  - Forschungsdaten extern auf S3 oder Backblaze B2 sichern und jede Datei per Prüfsumme verifizieren
  - Forschungsdaten Offsite-Backup
  - Backup mit Prüfsummen verifizieren
  - Labordaten Backup Amazon S3
  - Backblaze B2 Backup Forschungsdaten
  - MD5 SHA1 Prüfsumme Cloud-Backup verifizieren
  - 3-2-1-Regel Forschungsdaten
  - Ordnervergleich mit Hashes
  - rclone Prüfsumme GUI
  - RcloneView Forschungsdaten
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Forschungsdaten extern auf S3 oder Backblaze B2 sichern und jede Datei per Prüfsumme verifizieren — ohne Kommandozeile

:::tip[Kurze Antwort]

- Kopieren Sie den Datenordner mit einem Copy-Job, bei dem **Enable checksum** aktiviert ist, in einen S3- oder B2-Bucket, und führen Sie dann **Compare** mit **Use hashes for comparison** aus, um zu bestätigen, dass jede Datei per Hash übereinstimmt.
- Vier Schritte, kein Terminal. Bereithalten: den Bucket und seine Zugangsschlüssel, die Daten auf einer lokalen Festplatte oder einem per SFTP erreichbaren Laborserver und RcloneView 1.7 oder neuer.
- Copy-Jobs, Enable checksum, Folder Compare mit Hashes, Dry Run und Job History sind kostenlos. Nächtliche Läufe nutzen Job Scheduling (PLUS); überschriebene Versionen aufzubewahren nutzt Keep old versions (PLUS).

:::

Die Geräteausgaben Ihres Labors, die Analyseskripte und der Datensatz hinter dem Paper des nächsten Jahres liegen auf einer Workstation oder einem Laborserver. Zwei Datenmanagement-Leitfäden von Universitäten geben denselben Rat: drei Kopien auf zwei Arten von Speicher, eine davon extern ([Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/), [University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)). Die Indiana University ergänzt: regelmäßig testen, ob sich die Daten wiederherstellen lassen. Dieser Beitrag baut die externe Kopie und die Prüfung „ist wirklich alles da“.

<!-- truncate -->

## Bevor Sie beginnen

- **Freigabe für den Speicher.** Der externe Speicherort muss zur Sicherheitseinstufung Ihrer Daten passen und ein von Ihrer Einrichtung genehmigter Dienst sein. Fragen Sie Ihr Forschungsdatenbüro oder die IT-Sicherheit, bevor Sie sensible Daten hochladen. Dieser Beitrag macht keine Compliance-Aussage zu S3 oder B2.
- **Ein Bucket und Schlüssel.** Amazon S3: eine Access Key ID, ein Secret Access Key und die Region des Buckets ([AWS-Schlüsselanleitung](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)). Backblaze B2: eine Application Key ID und ein Application Key ([B2-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
- **Die Quelle.** Ein Ordner auf Ihrer Workstation, eine externe Festplatte oder ein Laborserver, mit dem Sie sich über **SFTP** verbinden ([SFTP-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux. Job-Wiederholungen und Run aus dem Dry Run funktionieren ab 1.7.
- **Zeit.** Etwa 15 Minuten Einrichtung. Der erste Upload eines großen Datensatzes kann Stunden oder Tage dauern; die Hash-Prüfung danach liest jede Datei erneut.

## Warum Prüfsummen auf beiden Seiten denselben Hash brauchen

Eine Prüfsummenkontrolle funktioniert nur, wenn beide Enden denselben **Typ** von Hash liefern können. rclone sagt es direkt: Um Prüfsummen zwischen zwei Speichersystemen zu verifizieren, „they must support a common hash type“ ([rclone overview](https://rclone.org/overview/)). Stand Dezember 2026 listet diese Tabelle:

| Speicher | Hash, den rclone lesen kann |
|---|---|
| Lokale Festplatte | Alle Typen |
| SFTP-Server | MD5, SHA-1 (wenn der Server es erlaubt) |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| SMB-Freigabe | Keiner |

Lokale Festplatte oder SFTP und S3 teilen MD5; lokale Festplatte oder SFTP und B2 teilen SHA-1. Eine SMB-Freigabe hat keinen Hash, daher kann ein Hash-Vergleich von SMB aus nichts beweisen; kopieren Sie stattdessen per SFTP vom Laborserver oder von einer lokalen Festplatte. Bei großen Dateien speichert rclone den Hash beim Upload als zusätzliche Metadaten: `X-Amz-Meta-Md5chksum` auf S3 ([rclone S3](https://rclone.org/s3/)) und `large_file_sha1` auf B2 ([rclone B2](https://rclone.org/b2/)). Objekte, die jemand mit einem anderen Tool hochgeladen hat, haben ihn eventuell nicht; sichern Sie daher mit demselben Tool, mit dem Sie verifizieren.

## Schritt 1 — Den Bucket als Remote hinzufügen

1. Klicken Sie auf **+ New Remote**.
2. Wählen Sie **Amazon S3** (oder **Backblaze B2**) auf dem Tab **Provider**.
3. Geben Sie auf dem Tab **Options** die Schlüssel (und bei S3 die Region) ein, benennen Sie das Remote z. B. `lab-offsite` und klicken Sie auf **Save**.
4. Liegen die Daten auf einem Laborserver, fügen Sie ihn auf dieselbe Weise als **SFTP**-Remote hinzu.

Sie sollten `lab-offsite` jetzt in einem Explorer-Bereich sehen, mit Ihrem Bucket in der Liste. Erstellen Sie darin einen Ordner wie `lab-backup/2026`.

## Schritt 2 — Einen Copy-Job mit Enable checksum erstellen

1. Öffnen Sie den Datenordner im linken und `lab-backup/2026` im rechten Bereich.
2. Klicken Sie auf **Copy** im Tab **Home**. Ein Copy löscht nie etwas im Bucket.
3. **Configure Storage:** Benennen Sie den Job `lab-offsite-copy` (nur Buchstaben, Ziffern, `-` und `_`).
4. **Advanced Settings:** Aktivieren Sie **Enable checksum**. rclone vergleicht Dateien dann per Hash und Größe statt per Änderungszeit und Größe. Lassen Sie **Retry the entire operation if it fails this many times** auf dem Standardwert 3.

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="Schritt Advanced Settings eines RcloneView-Jobs mit Übertragungsanzahlen, der Option Enable checksum und der Anzahl der Wiederholungen" class="img-large img-center" />

5. **Filtering Settings:** Schließen Sie temporäre Daten aus, die Sie extern nicht brauchen, z. B. einen `tmp/`-Ordner. Lassen Sie das Feld leer, um alles zu sichern ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)).
6. Klicken Sie auf **Save to Jobs**.

Sie sollten `lab-offsite-copy` jetzt im **Job Manager** sehen.

## Schritt 3 — Dry run, dann ausführen

1. Wählen Sie im **Job Manager** den Job aus und klicken Sie auf **Dry run**. Prüfen Sie, ob Dateianzahl und Größe zum Datenordner passen.
2. Klicken Sie in der Vorschau auf **Run**, um die echte Kopie zu starten.

Sie sollten jetzt Fortschritt, Geschwindigkeit und Dateianzahl im Tab **Transfer** sehen. Lassen Sie den Computer wach, bis es fertig ist.

## Schritt 4 — Jede Datei per Hash-Vergleich verifizieren

Wenn die Kopie fertig ist, prüfen Sie sie unabhängig vom Job:

1. Behalten Sie den Datenordner links und `lab-backup/2026` rechts.
2. Klicken Sie auf **Compare** im Tab **Home**, mit aktiviertem **Use hashes for comparison**, sodass Dateien per Hash statt per Größe verglichen werden ([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
3. Lesen Sie die Zusammenfassung **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView-Zusammenfassung Comparison Completed unter Windows: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Das gewünschte Ergebnis: **Left Only 0** und **Different 0**, wobei jede Datei als identisch gezählt wird. Im Beispiel oben gibt es 10 Dateien nur links, sie haben das Ziel also noch nicht erreicht.

4. Gibt es Dateien nur links oder abweichende Dateien, klicken Sie auf **Show left-only files** und **Show different files**, um sie aufzulisten, und führen Sie den Job erneut aus.

## Prüfen, ob es funktioniert hat

1. Öffnen Sie den **Job Manager** und klicken Sie auf das Symbol **History** neben `lab-offsite-copy`.
2. Der letzte Lauf sollte **Completed** anzeigen. Öffnen Sie seine Details: **Changed Items** listet jede Datei als Transferred, und eventuelle Failed-Zeilen sind die zu untersuchenden ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
3. Führen Sie den Job noch einmal aus. Wenn sich nichts geändert hat, überträgt der Lauf 0 Dateien.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Job-history-Fenster in RcloneView für einen Backup-Job mit einem Manual-Lauf als completed markiert, 0 B und 0 files, sowie Datumsfilter-Schaltflächen" class="img-large img-center" />

4. Machen Sie einen Wiederherstellungstest: Kopieren Sie einen Unterordner aus dem Bucket in einen leeren lokalen Ordner und öffnen Sie einige Dateien.

<RvCta title="Externes Forschungs-Backup, per Hash geprüft" subtitle="Kopieren Sie Labordaten auf S3 oder Backblaze B2 und bestätigen Sie jede Datei mit einem hashbasierten Folder Compare, ohne rclone-Befehle zu schreiben." bullets={["Enable checksum ist bei jedem Job kostenlos", "Vergleich per Hash, nicht nur per Größe", "Nächtliche Läufe mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weitergehen

Ein Backup, bei dem Sie daran denken müssen, auf Run zu klicken, gerät in einem vollen Semester ins Hintertreffen. **Job Scheduling** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt `lab-offsite-copy` aus Schritt 4 des Jobdialogs jede Nacht aus, und **Simulate** zeigt die nächsten Ausführungszeiten. Wenn Sie auf einen einseitigen Sync umstellen, damit der Bucket Umbenennungen und Aufräumarbeiten spiegelt, aktivieren Sie **Keep old versions** (PLUS): Dateien, die überschrieben oder gelöscht würden, wandern in einen Backup-Ordner mit Zeitstempel, und **Versions to keep** entfernt alte. Für eine unbeaufsichtigte Hash-Prüfung nach jedem Lauf kann ein **Batch Jobs**-Workflow (PLUS, 7-tägige Testversion) einen Copy-Folder-Schritt mit einem **Check**-Schritt verketten, der fehlschlägt, wenn Dateien abweichen.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Compare zeigt Dateien nach der Kopie als abweichend | Die Quelle hat sich während der Kopie geändert, oder die Seiten teilen keinen Hash-Typ | Job erneut ausführen, dann erneut vergleichen; von SFTP oder lokaler Festplatte kopieren, nicht von SMB |
| Hash-Vergleich läuft, beweist aber nichts | Die Quelle ist eine SMB-Freigabe (kein Hash) | Laborserver als SFTP hinzufügen oder von einer lokalen Festplatte kopieren |
| Zugriff verweigert beim Auflisten oder Schreiben des Buckets | Dem Schlüssel fehlt die Berechtigung für diesen Bucket, oder die Region ist falsch | Berechtigungen oder Region korrigieren und das Remote bearbeiten ([S3-Zugriffsfehler](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)) |
| Job History zeigt **Errored** | Netzwerkabbrüche bei einem langen Upload | Der Job wiederholt den ganzen Lauf bis zu 3-mal; erneut ausführen, dann werden nur fehlende Dateien gesendet |
| Einige Dateien erscheinen als **Failed** in Changed Items | Berechtigungen oder unlesbare Dateien an der Quelle | Prüfen, ob Ihr Konto diese Dateien an der Quelle lesen kann, dann den Job erneut ausführen ([B2-Fehler](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)) |

## FAQ

**Verlangsamt Enable checksum das Backup?** Es liest und vergleicht die Hashes jeder Datei; rechnen Sie bei großen Datensätzen damit, dass die Prüfphase länger dauert als ein Lauf, der nur die Größe vergleicht.

**Ist eine Hash-Übereinstimmung eine Integritätsgarantie?** Sie bestätigt, dass die Bucket-Kopie zum Zeitpunkt der Prüfung per diesem Hash mit der Quelle übereinstimmt, sofern beide Seiten einen Hash-Typ teilen. Sie ersetzt weder einen Wiederherstellungstest noch die Aufbewahrungsregeln Ihrer Einrichtung.

**Kann ich stattdessen OneDrive verwenden?** Wenn Ihre Einrichtung OneDrive genehmigt, gelten dieselben Schritte. Prüfen Sie in der Overview-Tabelle von rclone, welchen Hash-Typ beide Seiten teilen, bevor Sie sich auf den Vergleich verlassen.

## Was kostenlos ist und was PLUS braucht

- Manuell ausgeführte Copy- und Sync-Jobs mit Enable checksum: kostenlos
- Folder Compare mit Use hashes for comparison: kostenlos
- Dry Run und Job History mit Changed Items: kostenlos
- Job Scheduling und Keep old versions: PLUS
- Batch Jobs (mit dem Check-Schritt): PLUS, mit 7-tägiger Testversion

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald der erste Hash-Vergleich sauber ist, planen Sie den Job, damit die externe Kopie aktuell bleibt; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) führt durch den Planer.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone overview (Hash-Typen)](https://rclone.org/overview/) · [rclone-Backend Amazon S3](https://rclone.org/s3/) · [rclone-Backend Backblaze B2](https://rclone.org/b2/)

---

**Verwandte Anleitungen:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 und S3-kompatibler Speicher](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Prüfsummenfehler bei der Cloud-Synchronisation in RcloneView beheben](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [Integrität von Cloud-Dateien mit Check und Compare in RcloneView prüfen](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
