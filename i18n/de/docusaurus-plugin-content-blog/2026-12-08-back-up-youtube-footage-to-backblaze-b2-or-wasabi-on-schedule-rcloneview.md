---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "Rohmaterial Ihres YouTube-Kanals jede Nacht in Backblaze B2 oder Wasabi sichern"
authors:
  - alex
description: "Sichern Sie Ihr YouTube-Rohmaterial jede Nacht mit RcloneView in Backblaze B2 oder Wasabi: ein Copy-Job von Ihrem Schnittlaufwerk oder NAS, ein Zeitplan und eine E-Mail, wenn er fertig ist."
keywords:
  - "Rohmaterial des YouTube-Kanals jede Nacht in Backblaze B2 oder Wasabi sichern"
  - "Rohes Videomaterial in Backblaze B2 sichern"
  - "Videomaterial in Wasabi sichern"
  - "nächtliches Footage-Backup für YouTuber"
  - "Cloud-Backup-Zeitplan für Videoeditoren"
  - "Synology-NAS-Material zu B2"
  - "rclone copy Material in Objektspeicher GUI"
  - "upload concurrency für große Videodateien"
  - "E-Mail-Benachrichtigung für Backup-Jobs SMTP"
  - "Schnittlaufwerk nach dem Backup freiräumen"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Rohmaterial Ihres YouTube-Kanals jede Nacht in Backblaze B2 oder Wasabi sichern

:::tip[Kurze Antwort]

- Legen Sie einen Copy-Job von Ihrem Materialordner (Schnittlaufwerk oder NAS-Freigabe) zu einem Backblaze-B2- oder Wasabi-Bucket an, planen Sie ihn für jede Nacht und erhalten Sie eine E-Mail, wenn er fertig ist.
- 6 Schritte, kein Terminal: Bucket verbinden, (optional) NAS verbinden, Copy-Job anlegen, prüfen und einmal ausführen, planen, E-Mail einrichten.
- Der Copy-Job, Upload concurrency, Dry Run, Job History und E-Mail über Ihren eigenen SMTP-Server sind kostenlos. Der nächtliche Zeitplan ist Job Scheduling (PLUS); das einrichtungsfreie RcloneView Email Relay ist ebenfalls PLUS.

:::

Jeder Dreh fügt Ihrem Schnittlaufwerk oder NAS weitere einige hundert Gigabyte Kameradateien hinzu, und die einzige Kopie des Materials vom letzten Monat ist genau die, die Sie gleich überschreiben, um Platz zu schaffen. Sie möchten jede neu überspielte Karte bis zum Morgen in der Cloud haben, ohne daran denken zu müssen, etwas zu starten.

<!-- truncate -->

## Bevor Sie beginnen

- **RcloneView 1.7 oder neuer** auf dem Computer, der das Material erreicht: Ihre Schnitt-Workstation oder ein beliebiger Desktop im selben Netzwerk wie das NAS.
- **Ein Bucket** in Backblaze B2 oder Wasabi und seine Schlüssel:
  - B2: eine **Application Key ID** und ein **Application Key** ([Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
  - Wasabi: ein **Access Key**, ein **Secret Key** und der Endpunkt der Region Ihres Buckets ([Wasabi: Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key), [Service-URLs nach Region](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)).
- **Ihr Materialordner**, zum Beispiel `D:\Footage\Raw` oder die NAS-Freigabe `/video/raw`.
- **Ein Computer, der nachts eingeschaltet bleibt.** RcloneView ist eine Desktop-App, kein Windows-Dienst. Ein geplanter Job startet nur, während RcloneView läuft, aus seinem Hauptfenster; die App kann minimiert im Infobereich liegen.

## Schritt 1 — Backblaze B2 oder Wasabi verbinden

**Backblaze B2:**

1. Klicken Sie auf der Registerkarte **Remote** auf **+ New Remote**. Geben Sie `b2` in die Leiste **Search Provider** ein und wählen Sie **Backblaze B2**.
2. Geben Sie einen **Remote name** ein, etwa `B2Footage`.
3. Fügen Sie die Key ID in **account** und den Application Key in **key** ein. Klicken Sie auf **Add Remote**.

**Wasabi:**

1. Klicken Sie auf **+ New Remote**, suchen Sie nach `Wasabi` und wählen Sie die Kachel **Wasabi**.
2. Geben Sie einen **Remote name** (`WasabiFootage`), die **Access Key ID**, den **Secret Access Key** und den **Endpoint** der Region Ihres Buckets ein (zum Beispiel `s3.ap-northeast-2.wasabisys.com`). Klicken Sie auf **Add Remote**.

Jetzt sehen Sie das Remote im **Remote Manager**, und Ihr Bucket erscheint als Ordner, wenn Sie es in einem Explorer-Bereich öffnen. Schritt-für-Schritt-Bildschirme: [Backblaze-B2-Leitfaden](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) und [Wasabi mit RcloneView verwenden](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi).

## Schritt 2 — Das NAS verbinden (überspringen, wenn das Material auf einem lokalen Laufwerk liegt)

1. Wenn Ihr Synology-NAS im selben Netzwerk ist, listet RcloneView es automatisch auf. Wählen Sie es aus und wählen Sie eine Verbindungsmethode: **WebDAV**, **SMB**, **FTP** oder **SFTP**.
2. Geben Sie Host und Port (bei WebDAV die vollständige URL) sowie **Username** und **Password** des NAS ein. Benennen Sie das Remote um, zum Beispiel `StudioNAS`. Klicken Sie auf **Add Remote**.

Jetzt sehen Sie Ihre NAS-Freigaben in einem Explorer-Bereich. Ein lokales Laufwerk braucht kein Remote: Es erscheint unter Ihren lokalen Datenträgern. Jede Methode wird unter [Synology-NAS-Integration mit RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) beschrieben.

## Schritt 3 — Den Copy-Job anlegen

Verwenden Sie **Copy**, nicht **Sync**. Nach Abschluss eines Projekts löschen Sie Rohclips lokal, um Platz zu schaffen. Ein Sync würde sie dann beim Lauf in der nächsten Nacht auch aus dem Bucket löschen. Copy fügt nur hinzu und aktualisiert, sodass die Cloud jeden Clip behält, den Sie je gesichert haben.

1. Öffnen Sie den Materialordner im linken Bereich und den Bucket im rechten, zum Beispiel `B2Footage:channel-raw/footage`.
2. Klicken Sie auf der Registerkarte **Home** auf **Copy**. Prüfen Sie unter **Configure Storage** Quelle und Ziel und geben Sie einen **Job Name** wie `yt-raw-nightly` ein (nur Buchstaben, Ziffern, `-` und `_`).
3. Klicken Sie auf **Next** zu **Advanced Settings**. Suchen Sie **Upload concurrency (backend)**. Es setzt rclones `upload_concurrency` nur für diesen Job: die Anzahl der Teile (Chunks) derselben Datei, die gleichzeitig hochgeladen werden. Lassen Sie es leer, um rclones Standard zu verwenden (4 für B2 laut der [rclone-B2-Dokumentation](https://rclone.org/b2/), Stand Dezember 2026). Chunks werden im Arbeitsspeicher gehalten, bis zu **Number of file transfers** × upload concurrency gleichzeitig; erhöhen Sie den Wert daher vorsichtig auf einer Workstation, auf der Sie auch schneiden.
4. Klicken Sie auf **Next** zu **Filtering Settings**. Wenn Ihre Projektordner Render-Vorschauen oder Cache-Ordner enthalten, die Ihr Schnittprogramm ohnehin neu erzeugt, fügen Sie eine eigene Regel wie `Cache/` hinzu, um sie zu überspringen.
5. Klicken Sie auf **Save to Jobs**.

Jetzt sehen Sie `yt-raw-nightly` im **Job Manager**. Jedes Feld wird unter [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) erklärt.

## Schritt 4 — Vorschau und erste Kopie ausführen

1. Wählen Sie den Job im **Job Manager** aus und klicken Sie auf **Dry run**. Die Vorschau listet die Dateien auf, die kopiert würden; ein Copy-Job listet nichts zum Löschen auf.
2. Klicken Sie in der Vorschau auf **Run**, um genau diesen Job zu starten.

Jetzt sehen Sie die Übertragung auf der Registerkarte **Transfer**, mit Fortschritt, Dateianzahl und Größe. Der erste Lauf lädt Ihr gesamtes Archiv hoch und dauert am längsten. Danach sendet jeder Lauf nur neue und geänderte Dateien.

## Schritt 5 — Für jede Nacht planen

Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten):

1. Wählen Sie im **Job Manager** `yt-raw-nightly` aus und klicken Sie auf **Edit Job**. Gehen Sie zum Schritt **Scheduling**.
2. Schalten Sie **Enable schedule** ein, wählen Sie **Simple**, dann **Every day**, und stellen Sie die Uhrzeit ein, zum Beispiel `02:00`, wenn Sie nicht schneiden.
3. Klicken Sie auf **Simulate**. Ein Kalender und die nächsten Ausführungszeiten erscheinen. Prüfen Sie sie und speichern Sie dann.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="RcloneView-Schritt Scheduling unter Edit Job unter Windows mit eingeschaltetem Enable schedule, Modus Simple, täglich um 02:00 und dem Simulate-Ergebnis mit Kalender und den nächsten 10 Ausführungszeiten" class="img-large img-center" />

Jetzt sehen Sie den nächsten Lauf unter **Upcoming Schedule** im **Job Manager**. Nur an Werktagen? Wählen Sie **Advanced** und verwenden Sie die crontab-Felder, wie der [Leitfaden zur Job-Planung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) zeigt.

## Schritt 6 — Eine E-Mail erhalten, wenn der Job endet

E-Mail über Ihren eigenen SMTP-Server ist kostenlos.

1. Öffnen Sie **Settings** › **Interfaces & Notifications** › **Email notifications** und schalten Sie **Send email when job completes** ein.
2. Lassen Sie **Own SMTP Server** ausgewählt. Füllen Sie **SMTP host**, **Port** (587), **Username**, **From email address** und **Password / App key** aus.
3. Fügen Sie Ihre Adresse unter **Notification recipients** hinzu.
4. Optional: Setzen Sie **Only send email for jobs larger than**, damit ruhige Nächte ohne neues Material keine E-Mail auslösen.

Jetzt erhalten Sie pro Lauf eine E-Mail. Wenn Sie keine eigenen SMTP-Einstellungen pflegen möchten, sendet das RcloneView Email Relay (PLUS) dieselben E-Mails ohne Einrichtung. Mehr dazu: [E-Mail-Benachrichtigungen für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

<RvCta title="Ihr Rohmaterial bis zum Morgen in der Cloud" subtitle="RcloneView kopiert jede Nacht neue Clips von Ihrem Schnittlaufwerk oder NAS zu Backblaze B2 oder Wasabi und schickt Ihnen das Ergebnis per E-Mail." bullets={["Copy löscht nie Clips aus dem Bucket", "Nächtliche Läufe mit Job Scheduling (PLUS)", "E-Mail über Ihren eigenen SMTP, kostenlos"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prüfen, ob es funktioniert hat

1. Öffnen Sie am nächsten Morgen den **Job Manager** und klicken Sie auf das Symbol **History** neben `yt-raw-nightly`.
2. Die neueste Zeile sollte **Execution Type** **Scheduled** und **Status** **Completed** zeigen. **Files** und **Total Size** zeigen, was gesendet wurde; eine Nacht ohne neues Material zeigt 0 Dateien.
3. Öffnen Sie die Details des Laufs: **Changed Items** listet jeden Clip als **Transferred** oder **Failed**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneView-Job-Verlaufsfenster unter Windows mit einem manuellen Lauf als completed und den Datumsfilter-Schaltflächen" class="img-large img-center" />

Der Screenshot zeigt einen manuellen Lauf; geplante Läufe erscheinen in derselben Liste mit **Scheduled** als Ausführungstyp.

## Weiterführend

Bevor Sie die Rohclips eines abgeschlossenen Projekts vom Schnittlaufwerk löschen, belegen Sie, dass sie im Bucket sind. Öffnen Sie links den Projektordner und rechts denselben Ordner im Bucket, klicken Sie auf der Registerkarte **Home** auf **Compare** und warten Sie auf die Zusammenfassung. **Left Only 0** bedeutet, dass jeder Clip in der Cloud ist. Folder Compare ist kostenlos; siehe [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Kein geplanter Lauf im Verlauf | Computer im Ruhezustand oder RcloneView zu dieser Zeit geschlossen | Lassen Sie die App im Infobereich laufen und verhindern Sie den Ruhezustand zu dieser Stunde. Siehe [Geplanter Sync läuft nicht](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| B2-Lauf endet mit **Errored** | Der Application Key hat keinen Zugriff auf diesen Bucket | Prüfen Sie den Bucket-Zugriff des Schlüssels. Siehe [Backblaze-B2-Upload-Fehler beheben](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Wasabi-Remote öffnet den Bucket nicht | Endpunkt passt nicht zur Region des Buckets | Bearbeiten Sie das Remote und verwenden Sie die Service-URL dieser Region aus der Wasabi-Liste |
| Die Workstation wird während eines Laufs langsam | Viele große Chunks gleichzeitig im Arbeitsspeicher | Senken Sie **Upload concurrency (backend)** oder **Number of file transfers** für diesen Job |
| Keine E-Mail kommt an | Falscher SMTP-Host, Port, Benutzername oder Passwort, oder der Größenschwellenwert hat einen kleinen Lauf übersprungen | Prüfen Sie die SMTP-Felder und **Only send email for jobs larger than** erneut |

## FAQ

**Ist B2 dasselbe wie Backblazes Computer-Backup?** Nein. B2 ist Objektspeicher, den Sie selbst kontrollieren: Sie wählen den Bucket, die Ordnerstruktur und was kopiert wird.

**Kann das NAS den Job selbst ausführen?** Nicht mit RcloneView: Es ist eine GUI-Desktop-App und kann nicht als Dienst laufen. Lassen Sie es auf einem Desktop laufen, der das NAS erreicht.

**Kann ich Material an B2 und ein zweites Laufwerk senden?** Ja. **Add Destination** auf der Seite **Configure Storage** gibt einem Copy-Job mehrere Ziele (kostenlos).

## Was kostenlos ist und was PLUS braucht

- B2-, Wasabi- und NAS-Remotes: kostenlos.
- Copy-Job, Upload concurrency, Dry Run, Job History und Folder Compare: kostenlos.
- E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server: kostenlos.
- Job Scheduling (der nächtliche Lauf): PLUS.
- RcloneView Email Relay: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald der nächtliche Job eine Woche lang fehlerfrei läuft, testen Sie eine Wiederherstellung: Kopieren Sie einen Clip aus dem Bucket zurück in einen Testordner und spielen Sie ihn ab. Für eine zweite Kopie zu Hause siehe [3-2-1-Backup mit einem NAS plus einer Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview).

Filmen Sie auch mit dem Smartphone? RcloneView Mobile funktioniert mit denselben Buckets: Free ermöglicht Durchsuchen und Übertragen über 68 Clouds, und PLUS ergänzt Streaming, Sync, Foto-Backup und Speicher freigeben. Siehe [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) oder laden Sie es bei [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: Backblaze B2](https://rclone.org/b2/) · [Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: Service-URLs nach Region](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Verwandte Anleitungen:**

- [Job-Planung und automatische Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [E-Mail-Benachrichtigungen für Jobs mit Ihrem eigenen SMTP-Server](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Geplanter Sync läuft nicht – Lösung](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
