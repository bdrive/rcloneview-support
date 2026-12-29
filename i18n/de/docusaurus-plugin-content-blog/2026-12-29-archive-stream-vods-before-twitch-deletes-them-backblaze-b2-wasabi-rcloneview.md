---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Streams behalten, nachdem Twitch die VODs löscht: Lokale Aufnahmen in Backblaze B2 oder Wasabi archivieren"
authors:
  - steve
description: "Twitch löscht VODs nach einer festen Zeit. Archivieren Sie lokale Stream-Aufnahmen mit RcloneView in Backblaze B2 oder Wasabi, prüfen Sie sie und räumen Sie dann das Spielelaufwerk frei."
keywords:
  - "Streams behalten, nachdem Twitch die VODs löscht: lokale Aufnahmen in Backblaze B2 oder Wasabi archivieren"
  - "Twitch-VODs archivieren"
  - "wie lange speichert Twitch VODs"
  - "Stream-Aufnahmen in der Cloud sichern"
  - "Stream-Aufnahmen Backblaze B2 speichern"
  - "Stream-Aufnahmen Wasabi"
  - "Cloudflare R2 Videoarchiv"
  - "Spielelaufwerk von Aufnahmen befreien"
  - "große MKV-Dateien zu B2 hochladen"
  - "Cloud-Backup vor dem Löschen prüfen"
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

# Streams behalten, nachdem Twitch die VODs löscht: Lokale Aufnahmen in Backblaze B2 oder Wasabi archivieren

:::tip[Kurze Antwort]

- Nehmen Sie beim Streamen lokal auf, kopieren Sie den Aufnahmeordner mit einem Kopierjob in einen Backblaze-B2- oder Wasabi-Bucket, prüfen Sie das Ergebnis mit Folder Compare und löschen Sie erst danach die lokalen Dateien.
- Fünf Schritte, kein Terminal. Halten Sie Ihre Bucket-Schlüssel und Ihren Aufnahmeordner bereit. RcloneView lädt Dateien hoch, die bereits auf Ihrer Festplatte liegen; von Twitch lädt es nichts herunter.
- Kopierjob, Upload concurrency, Dry Run und Folder Compare sind kostenlos. Das Hochladen zu einer festen Uhrzeit ist Job Scheduling (PLUS).

:::

Sie gehen an vier Abenden pro Woche live, und jede Sitzung hinterlässt eine weitere riesige Aufnahme auf demselben Laufwerk wie Ihre Spiele. Das Laufwerk ist voll, die VODs vom letzten Monat verschwinden aus Ihrem Kanal, und Sie hätten gern die Originale, wenn Sie endlich das Highlight-Video schneiden.

<!-- truncate -->

## Wie lange Twitch ein VOD aufbewahrt

Wenn **Store past broadcasts** eingeschaltet ist, speichert Twitch jeden Stream für begrenzte Zeit. Die [Anleitung von Streamlabs](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) nennt diese Zeiträume (Stand Dezember 2026):

| Konto | Aufbewahrung des VODs |
|---|---|
| Standardnutzer | 7 Tage |
| Affiliate | 14 Tage |
| Partner, Turbo oder Prime | 60 Tage |

Danach wird das VOD gelöscht, und laut derselben Anleitung ist es endgültig weg. Sie empfiehlt, beim Streamen lokal aufzunehmen. Regeln können sich ändern; sehen Sie für Ihr eigenes Konto auf der [Hilfeseite von Twitch](https://help.twitch.tv/s/article/video-on-demand) nach.

## Bevor Sie beginnen

- **Ihr Aufnahmeordner**, zum Beispiel `D:\Recordings`. In Streamlabs Desktop finden Sie den Speicherort unter Settings → Output → Recording. VODs, die Sie mit den eigenen Werkzeugen von Twitch gespeichert haben, können in denselben Ordner.
- **Ein privater Bucket und seine Schlüssel** von einem Anbieter:

| Anbieter | Was Sie brauchen | Wo Sie es bekommen |
|---|---|---|
| Backblaze B2 | Application Key ID, Application Key | [Backblaze-App-Schlüssel](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | Zugriffsschlüssel, geheimer Schlüssel, Endpunkt der Region des Buckets | [Wasabi-Zugriffsschlüssel](https://docs.wasabi.com/docs/creating-a-new-access-key), [Endpunkte der Regionen](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | Zugriffsschlüssel, geheimer Schlüssel, Endpunkt des Kontos | [Anleitung zu R2-Zugangsdaten](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 oder neuer** auf dem Streaming-PC: Windows, macOS oder Linux mit Desktop.
- **Zeit für den ersten Upload.** Ein Rückstand kann viele Stunden dauern; planen Sie ihn für freie Tage ein.

## Schritt 1 — Ihren Bucket verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote** und suchen Sie nach Ihrem Anbieter.
2. Geben Sie einen **Remote name** ein, etwa `StreamArchive`.
3. Tragen Sie die Schlüssel ein:
   - **Backblaze B2:** Die Key ID gehört in **account**, der Application Key in **key**. Verwenden Sie nicht Ihre Konto-ID: Laut rclone-Dokumentation antwortet B2 dann mit einem 401-Fehler ([rclone B2](https://rclone.org/b2/)).
   - **Wasabi oder Cloudflare R2:** Zugriffsschlüssel, geheimer Schlüssel und Endpunkt.
4. Klicken Sie auf **Add Remote**.

Sie sollten jetzt Ihren Bucket als Ordner sehen, wenn Sie das Remote in einem Explorer-Bereich öffnen. Die Anleitungen zu [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) und [S3-kompatiblen Anbietern](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) zeigen die Formulare.

## Schritt 2 — Aufnahmen vor dem Hochladen benennen und sortieren

Tun Sie das vor dem ersten Upload. Ein Kopierjob erkennt Dateien an Pfad und Name: Benennen Sie eine Aufnahme später um, wird die ganze Datei unter dem neuen Namen erneut hochgeladen, während die alte im Bucket bleibt.

1. Legen Sie einen Ordner pro Monat an und verschieben Sie die Aufnahmen dorthin.
2. Geben Sie jeder Datei einen Namen, nach dem Sie auch in einem Jahr noch suchen können:

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

Sie sollten jetzt eine Ordnerstruktur haben, in der Sie auch im Bucket gern stöbern, denn die Kopie behält sie unverändert bei.

## Schritt 3 — Den Kopierjob erstellen

Wählen Sie **Copy**, nicht **Sync**. Sie werden lokale Aufnahmen löschen, und ein Sync würde sie dann passend dazu auch im Bucket löschen.

1. Öffnen Sie `D:\Recordings` in einem Bereich und den Bucket, zum Beispiel `StreamArchive:my-streams/recordings`, im anderen.
2. Klicken Sie auf der Registerkarte **Home** auf **Copy**. Prüfen Sie in **Configure Storage**, dass **Source** der lokale Ordner und **Destination** der Bucket ist.
3. Klicken Sie auf **Next**, um **Advanced Settings** zu öffnen, und suchen Sie **Upload concurrency (backend)**. Damit legen Sie nur für diesen Job fest, wie viele Teile einer Datei gleichzeitig hochgeladen werden. Orientieren Sie sich an der Tabelle unten.
4. Klicken Sie auf **Save to Jobs** und benennen Sie den Job, zum Beispiel `stream-archive`.

Sie sollten jetzt `stream-archive` im **Job Manager** sehen. [Synchronisationsjobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) erklärt die übrigen Felder.

Diese Teile warten im Arbeitsspeicher, was auf einem PC, auf dem auch ein Spiel läuft, wichtig ist. Der Bedarf beträgt **Number of file transfers** × Upload-Parallelität × Chunk-Größe. Mit den Standardwerten von rclone (Stand Dezember 2026):

| Backend | Standardwerte | Arbeitsspeicher bei großen Dateien, bis zu |
|---|---|---|
| Backblaze B2 ([Dokumentation](https://rclone.org/b2/)) | 4 Übertragungen × 4 Teile × 96 MiB | Etwa 1,5 GiB |
| Wasabi, R2 ([S3-Dokumentation](https://rclone.org/s3/)) | 4 Übertragungen × 4 Teile × 5 MiB | Etwa 80 MiB, bei sehr großen Dateien mehr |

Wenn der PC ruckelt, setzen Sie **Number of file transfers** auf `1` oder `2`. Haben Sie Arbeitsspeicher übrig und ist die Upload-Leitung nicht ausgelastet, erhöhen Sie **Upload concurrency (backend)** auf `8` und prüfen Sie, ob es hilft.

## Schritt 4 — Erst Vorschau, dann Upload

1. Beenden Sie zuerst Ihre Aufnahmesoftware. rclone verweigert eine Datei, die sich während des Lesens ändert.
2. Wählen Sie im **Job Manager** `stream-archive` aus und klicken Sie auf **Dry run**. Die Vorschau zeigt die zu übertragende Menge und die Anzahl der Dateien. Die Zahl der Löschungen sollte 0 sein.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Ergebnis des Dry run in RcloneView mit 7 MB zu übertragen, 0 Dateien und 0 Verzeichnissen zu löschen, 10 von 10 Dateien, dem Link See details und den Schaltflächen Cancel und Run" class="img-large img-center" />

3. Klicken Sie auf **Run**.

Sie sollten jetzt jede Aufnahme mit ihrem Fortschritt auf der Registerkarte **Transfer** sehen. Der Screenshot zeigt einen kleinen Sync zwischen zwei Clouds; Ihre Summen werden weit größer sein. Wird der Upload unterbrochen, starten Sie den Job erneut: Bereits vollständig angekommene Dateien werden übersprungen.

## Schritt 5 — Vergleichen, dann das Spielelaufwerk leeren

Ein abgeschlossener Job ist ein gutes Zeichen. Bevor Sie ein Original löschen, sollten Sie aber einen Vergleich gesehen haben.

1. Öffnen Sie links `D:\Recordings\2026-12` und rechts denselben Ordner im Bucket.
2. Klicken Sie auf der Registerkarte **Home** auf **Compare**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Compare-Fenster von RcloneView mit zwei Ordnern nebeneinander, grünen Pfeilen für Dateien, die nur links vorhanden sind, Gleichheitszeichen bei übereinstimmenden Dateien und den Schaltflächen zum Kopieren und Löschen über der Liste" class="img-large img-center" />

3. Ein grüner Pfeil kennzeichnet eine Aufnahme, die im Bucket fehlt. Wählen Sie diese Dateien aus und klicken Sie auf **Copy →**.
4. Compare gleicht Dateien nach Größe ab. Für eine strengere Prüfung aktivieren Sie **Use hashes for comparison**. Das dauert länger, weil jede lokale Datei vollständig gelesen werden muss.
5. Wenn nichts fehlt oder abweicht, wählen Sie links die Aufnahmen aus und klicken Sie auf das Papierkorbsymbol auf der linken Seite. Dieses Löschen ist endgültig; vergewissern Sie sich also, dass Sie auf der lokalen Seite sind.

Sie sollten jetzt den Platz auf Ihrem Spielelaufwerk zurückhaben, und der Bucket enthält weiterhin jede Datei. Die [Anleitung zum Vergleich](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) erklärt jedes Symbol.

## Prüfen, ob es funktioniert hat

1. Lesen Sie vor dem Löschen die Zusammenfassung **Comparison Completed**. Dort sollte **Left Only: 0 files** und **Different Files: 0 files** stehen.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Zusammenfassung Comparison Completed in RcloneView mit Left Only 10 Dateien, Right Only 0 Dateien, Different Files 0 Dateien und Identical Files 27 Dateien" class="img-large img-center" />

Dieses Beispiel ist noch nicht bereit zum Löschen: **Left Only: 10 files** bedeutet, dass zehn Dateien auf der anderen Seite keine Kopie haben.

2. Klicken Sie im **Job Manager** auf das Symbol **History** neben dem Job. **Status** sollte **Completed** lauten.
3. Laden Sie eine Aufnahme aus dem Bucket in einen anderen Ordner herunter und spielen Sie eine Minute aus der Mitte ab.

<RvCta title="Fertige Streams vom Spielelaufwerk auslagern" subtitle="RcloneView kopiert Ihre Aufnahmen zu Backblaze B2, Wasabi oder Cloudflare R2 und zeigt Ihnen, was fehlt, bevor Sie etwas löschen." bullets={["Kopierjobs löschen nie Dateien aus dem Bucket", "Folder Compare ist kostenlos", "Uploads zu einer festen Uhrzeit (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführendes

- **Hochladen, während Sie schlafen.** Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt den Job täglich zu einer Stunde aus, in der Sie nie live sind. RcloneView muss zu dieser Zeit laufen. Die [Anleitung zur Planung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) zeigt die Bildschirme.
- **Auf Discord benachrichtigt werden.** Remote Control (PLUS) schickt Ihnen Job-Benachrichtigungen als Discord-Direktnachricht. Folgen Sie dem [Discord-Tutorial](https://rcloneview.com/support/tutorials/discord-remote-control).

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| `can't copy - source file is being updated` | Die Aufnahme wird noch geschrieben ([rclone-Dokumentation](https://rclone.org/local/)) | Aufnahme beenden und den Job erneut starten |
| B2 antwortet mit 401 | In **account** steht die Konto-ID statt der Application Key ID | Das Remote bearbeiten. Siehe [Upload-Fehler bei Backblaze B2 beheben](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| Das Wasabi-Remote verbindet sich, aber der Bucket lässt sich nicht öffnen | Der Endpunkt gehört zu einer anderen Region | Den Endpunkt der Region des Buckets eintragen. Siehe [Wasabi-Synchronisationsfehler beheben](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| Spiel oder Stream ruckelt während eines Uploads | Der Job nutzt Arbeitsspeicher und Ihre Upload-Leitung | Nach dem Stream hochladen oder **Number of file transfers** senken |
| Dieselbe Aufnahme liegt zweimal im Bucket | Sie wurde nach dem Upload umbenannt oder verschoben | Die alte Kopie im Bucket löschen und künftig vor dem Hochladen umbenennen (Schritt 2) |

## FAQ

**Kann RcloneView ein VOD direkt von Twitch speichern?** Nein. Es arbeitet mit Dateien auf Ihrer Festplatte. Nehmen Sie lokal auf oder laden Sie Ihr eigenes VOD mit den Werkzeugen von Twitch herunter, bevor es abläuft, und archivieren Sie dann diese Datei.

**Kann ich das Archiv an zwei Orten aufbewahren?** Ja. **Add Destination** in **Configure Storage** schickt einen Job an B2 und Wasabi. Das ist kostenlos.

## Was kostenlos ist und was PLUS erfordert

- Remotes für B2, Wasabi und R2: kostenlos.
- Kopierjob, mehrere Ziele, Upload concurrency, Dry Run und Job History: kostenlos.
- Folder Compare, mit oder ohne Hashes: kostenlos.
- Job Scheduling: PLUS.
- Remote Control für Discord: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Arbeiten Sie den Rückstand Monat für Monat ab: kopieren, vergleichen, löschen. Wenn Sie auch für YouTube schneiden, richtet [dieses nächtliche Backup des Rohmaterials](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview) den Zeitplan und einen E-Mail-Bericht ein.

RcloneView Mobile öffnet denselben Bucket auf Ihrem Smartphone: Kostenlos können Sie in 68 Clouds stöbern und Dateien übertragen, PLUS ergänzt Streaming, Synchronisation, Foto-Backup und das Freigeben von Speicherplatz. Lesen Sie, [was RcloneView Mobile kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), oder holen Sie es sich bei [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Streamlabs: Alte Twitch-Streams ansehen](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone: Backblaze B2](https://rclone.org/b2/) · [rclone: S3-Speicheranbieter](https://rclone.org/s3/) · [rclone: Lokales Dateisystem](https://rclone.org/local/)

---

**Verwandte Anleitungen:**

- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Synchronisationsjobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Das Rohmaterial Ihres YouTube-Kanals jede Nacht sichern](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Filmmaterial an Ihren Videoeditor übergeben](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
