---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "Drohnen- oder GoPro-Material über Hotel-WLAN hochladen? Lassen Sie den Job selbst neu versuchen"
authors:
  - robin
description: "Drohnen- oder GoPro-Material über Hotel-WLAN hochladen: mit einem Copy-Job in RcloneView, der es nach einem Abbruch selbst erneut versucht. Mit Wartezeit und zweiter Cloud."
keywords:
  - Drohnen- oder GoPro-Material über Hotel-WLAN hochladen
  - Drohnenaufnahmen in Google Drive hochladen
  - GoPro-Videos auf Reisen in die Cloud hochladen
  - Upload bricht im Hotel-WLAN ständig ab
  - fehlgeschlagenen Cloud-Upload automatisch wiederholen
  - rclone retries-sleep GUI
  - SD-Karte auf SSD und in der Cloud sichern
  - Backup-Workflow für Reisevideos
  - Material in Google Drive und OneDrive kopieren
  - RcloneView Job-Wiederholungen
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Drohnen- oder GoPro-Material über Hotel-WLAN hochladen? Lassen Sie den Job selbst neu versuchen

:::tip[Kurze Antwort]

- Laden Sie mit einem gespeicherten Copy-Job hoch, statt Dateien zu ziehen. Ab RcloneView 1.7 läuft ein fehlgeschlagener Job von selbst erneut, überspringt die bereits kopierten Clips und sendet den Rest.
- 5 Schritte, kein Terminal: Karte auf SSD, Cloud verbinden, Copy-Job erstellen, Wiederholungen und Wartezeit dazwischen festlegen, ausführen. Halten Sie eine portable SSD und Ihre Cloud-Zugangsdaten bereit.
- Copy-Jobs, Wiederholungen, ein zweites Cloud-Ziel, Dry Run und Job History sind kostenlos. Den Upload zu einer festen Uhrzeit zu starten erfordert Job Scheduling (PLUS).

:::

Sie kommen von einem Flugtag zurück, mit vollen Karten, einem Laptop und einer Verbindung, die jedes Mal abbricht, wenn im Gebäude viel los ist. Sie starten den Upload, gehen schlafen und wachen mit einem Job auf, der nach einer Stunde fehlgeschlagen ist. Dabei müssen die Karten für den Dreh morgen leer sein.

<!-- truncate -->

## Was neu ist

Ab Version 1.7 führt RcloneView unter Windows, macOS und Linux einen fehlgeschlagenen Sync- oder Copy-Job von selbst erneut aus. Die Einstellung heißt **Retry the entire operation if it fails this many times** und gilt auch, wenn Sie sie nie anfassen, mit dem Standardwert 3. Während der Job auf den nächsten Versuch wartet, zeigt er `Retrying in {n}s`.

Das Feld gab es schon in älteren Versionen, es bewirkte dort aber nichts. Aktualisieren Sie also zuerst. Für die bidirektionale Synchronisation gelten die Wiederholungen nicht.

Jeder Versuch überspringt die Clips, die vollständig angekommen sind. Ein abgebrochener Clip wird wieder von Anfang an gesendet, nicht ab der Stelle, an der er stehen blieb.

## Bevor Sie beginnen

- **RcloneView 1.7 oder neuer** auf dem Laptop.
- **Eine portable SSD** mit Platz für das Material des Tages und ein Kartenleser.
- **Ein Google-Drive- oder OneDrive-Konto** mit genug freiem Speicher. Verbinden Sie es möglichst vor der Reise.
- **Strom und kein Ruhezustand.** Ein schlafender Laptop lädt nichts hoch. Schließen Sie ihn an und schalten Sie den automatischen Ruhezustand für die Nacht aus.

Formatieren Sie keine Karte, bevor Schritt 1 geprüft ist.

## Schritt 1 — Die Karte auf die SSD kopieren und prüfen

1. Stecken Sie die Karte ein und schließen Sie die SSD an. Öffnen Sie in RcloneView im linken Bereich den Ordner mit den Aufnahmen auf der Karte.
2. Öffnen Sie im rechten Bereich die SSD und legen Sie einen Ordner für den Tag an, zum Beispiel `Footage/2027-01-01-coast`.
3. Wählen Sie links die Clips aus, klicken Sie mit der rechten Maustaste und wählen Sie **Copy**. Klicken Sie dann im rechten Bereich mit der rechten Maustaste und wählen Sie **Paste**. Ziehen Sie die Clips nicht: Karte und SSD gehören beide zu Ihrer lokalen Festplatte, und beim Ziehen innerhalb eines Speichers werden die Dateien von der Karte verschoben.
4. Wenn der Tab **Transfer** die Kopie als abgeschlossen anzeigt, klicken Sie im Tab **Home** auf **Compare**. Die Option **Use hashes for comparison** prüft den Inhalt statt der Größe.
5. Schalten Sie **Show left-only files** und **Show different files** ein.

Die Liste sollte nun keine Dateien enthalten. Das bedeutet, dass jeder Clip der Karte auf der SSD ist. Wenn die SSD auf einem Mac nicht erscheint, wechseln Sie zu `/Volumes` ([Anleitung](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Schritt 2 — Google Drive oder OneDrive verbinden

1. Klicken Sie im Tab **Remote** auf **New Remote** und wählen Sie **Google Drive** oder **Microsoft OneDrive**.
2. Geben Sie einen Namen ein, etwa `TripDrive`, und speichern Sie.
3. Melden Sie sich auf der Seite an, die sich im Browser öffnet, und erlauben Sie den Zugriff.

Sie sollten nun die Ordner der Cloud in einem Explorer-Bereich sehen. Einzelheiten stehen in der [Anleitung zur automatischen Anmeldung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

Bei Google Drive zeigt RcloneView einen Hinweis, wenn das Remote keine eigene Client-ID hat, denn die gemeinsame ID von rclone kann langsam sein oder einen 403-Fehler liefern. [Erstellen Sie vor der Reise Ihre eigene](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Schritt 3 — Den Copy-Job erstellen

Wählen Sie **Copy**, nicht **Sync**. Sync gleicht das Ziel an die Quelle an. Sobald Sie die SSD für die nächste Reise leeren, würde ein Sync dieselben Clips auch aus der Cloud löschen. Copy fügt nur hinzu und aktualisiert.

1. Öffnen Sie links den Ordner `Footage` auf der SSD und rechts den Cloud-Ordner für die Reise. So nimmt derselbe Job auch das Material von morgen mit.
2. Klicken Sie im Tab **Home** auf **Copy**.
3. Prüfen Sie unter **Configure Storage** die Angaben **Source** und **Destination**.
4. Optional: Klicken Sie auf **Add Destination** und wählen Sie einen Ordner in einer zweiten Cloud. Das ist kostenlos, aber jeder Clip wird dann einmal pro Cloud hochgeladen. Schließen Sie bei schwacher Verbindung erst eine Cloud ab und fügen Sie die andere zu Hause hinzu.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync-Dialog von RcloneView unter Windows in Schritt 1 Configure Storage, mit den Zeilen Source und Destination, Ordner-Schaltflächen und der Schaltfläche Add Destination" class="img-large img-center" />

Der Screenshot zeigt den Sync-Dialog mit zwei Cloud-Ordnern. In Ihrem Copy-Job ist **Source** der Ordner auf der SSD.

## Schritt 4 — Wiederholungen und Wartezeit festlegen

1. Klicken Sie auf **Next**, um **Advanced Settings** zu öffnen, und scrollen Sie nach unten zu **Error control**.
2. Tragen Sie bei **Retry the entire operation if it fails this many times** für eine Nacht mit schlechtem WLAN `10` ein. Ein leeres Feld verwendet den rclone-Standard 3.
3. Ergänzen Sie unter **Custom Flags** eine Pause zwischen den Versuchen:

```
--retries-sleep 2m
```

4. Senken Sie weiter oben auf derselben Seite **Number of file transfers** auf `1` oder `2`. Dann sind bei einem Abbruch weniger Clips unterwegs, und weniger beginnen von vorn.
5. Klicken Sie auf **Save to Jobs** und benennen Sie den Job, zum Beispiel `trip-upload` (nur Buchstaben, Ziffern, `-` und `_`).

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Advanced Settings von RcloneView unter macOS, bis Error control gescrollt, mit dem Feld Retry the entire operation if it fails this many times und dem rclone-Standard 3, darunter das Feld Custom Flags" class="img-large img-center" />

Standardmäßig lässt rclone keine Pause zwischen den Versuchen ([rclone-Dokumentation](https://rclone.org/docs/#retries-int), Stand Januar 2027). Ein kurzer Ausfall kann daher alle Versuche auf einmal verbrauchen. Zwei Minuten geben der Verbindung Zeit, zurückzukommen.

Sie sollten nun `trip-upload` im **Job Manager** sehen. Die übrigen Felder erklärt [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Schritt 5 — Vorschau, starten und laufen lassen

1. Wählen Sie im **Job Manager** den Job aus und klicken Sie auf **Dry run**. Die Vorschau listet die Clips auf, die kopiert würden. So fällt ein falscher Ordner jetzt auf und nicht erst am Morgen.
2. Klicken Sie in der Vorschau auf **Run**.
3. Öffnen Sie unten den Tab **Transfer** und prüfen Sie, ob der erste Clip übertragen wird.

Sie sollten nun Fortschritt, Dateianzahl und Größe sehen. Nach einem fehlgeschlagenen Versuch steht dort `Retrying in {n}s`. Lassen Sie ihn in Ruhe: Das ✕ daneben bricht den gesamten Lauf ab.

## Prüfen, ob es geklappt hat

1. Öffnen Sie am Morgen den **Job Manager** und klicken Sie neben dem Job auf das Symbol **History**. **Status** sollte **Completed** lauten.
2. Öffnen Sie die Details des Laufs. **Changed Items** führt jeden Clip als **Transferred** oder **Failed** auf.
3. Lautet der Status **Errored**, führen Sie den Job erneut aus. Clips, die schon in der Cloud sind, werden übersprungen.
4. Öffnen Sie zur letzten Kontrolle den SSD-Ordner und den Cloud-Ordner nebeneinander und klicken Sie auf **Compare**. Keine nur links vorhandenen und keine abweichenden Dateien bedeutet, dass der Upload vollständig ist.

Das Material des Tages liegt jetzt auf der SSD und in der Cloud, und die Karte kann formatiert werden.

<RvCta title="Lassen Sie einen fehlgeschlagenen Upload selbst neu versuchen" subtitle="RcloneView führt einen fehlgeschlagenen Copy-Job nach einem WLAN-Abbruch erneut aus und überspringt die bereits angekommenen Clips." bullets={["Job-Wiederholungen funktionieren ab 1.7", "Zwei Clouds mit einem Copy-Job", "Job Scheduling für Uploads über Nacht (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

- **Starten, wenn im Netz wenig los ist.** Mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) klicken Sie auf **Edit Job**, gehen zum Schritt **Scheduling**, schalten **Enable schedule** ein, wählen **Simple** und **Every day** und legen eine ruhige Uhrzeit fest. RcloneView muss zu dieser Zeit laufen. Siehe die [Anleitung zur Zeitplanung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Das Ergebnis aufs Handy bekommen.** Remote Control (PLUS) sendet Statusmeldungen zu Jobs an Telegram, Slack oder Discord. Siehe die [Telegram-Anleitung](https://rcloneview.com/support/tutorials/telegram-remote-control).

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Jeder Versuch scheitert innerhalb weniger Minuten | Das WLAN verlangt eine erneute Anmeldung auf seiner Webseite | Browser öffnen, anmelden und den Job erneut ausführen |
| Der Job endet mit **Errored**, obwohl Wiederholungen eingestellt sind | Der Ausfall dauerte länger als alle Versuche und Pausen zusammen | Die Anzahl der Wiederholungen oder `--retries-sleep` erhöhen und erneut ausführen |
| Derselbe große Clip beginnt jedes Mal von vorn | Die Verbindung hält nie lange genug für diese Datei | **Number of file transfers** auf `1` setzen oder den Clip für eine bessere Verbindung aufheben |
| „Google Drive daily upload limit reached“ | Google erlaubt pro Nutzer 750 GB Uploads innerhalb von 24 Stunden ([Google](https://support.google.com/a/answer/172541), Stand Januar 2027) | RcloneView stoppt den Job. Führen Sie ihn erneut aus, [sobald das Limit zurückgesetzt ist](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |

## FAQ

**Kann ich die Karte formatieren, sobald die Clips auf der SSD sind?** Das geht, aber bis der Upload fertig ist, ist die SSD Ihre einzige Kopie. Wenn Sie Ersatzkarten haben, nehmen Sie am nächsten Tag eine frische und behalten Sie die volle, bis der Job **Completed** anzeigt.

## Was kostenlos ist und was PLUS braucht

- Copy-Jobs, Job-Wiederholungen und eigene Flags: kostenlos
- Ein zweites Ziel im selben Job (1:N): kostenlos
- Dry Run, Job History und Folder Compare: kostenlos
- Job Scheduling: PLUS
- Remote Control (Telegram, Slack, Discord): PLUS

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald das Material in der Cloud ist, können Sie es [an das Google Drive Ihres Editors senden](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview), ohne es noch einmal herunterzuladen.

Für die Clips, die Sie aufs Handy geholt haben, gibt es RcloneView Mobile: Kostenlos durchsuchen und übertragen Sie Dateien in 68 Clouds, PLUS ergänzt Streaming, Synchronisation, Fotosicherung und das Freigeben von Speicherplatz. Lesen Sie, [was die App kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), oder holen Sie sie bei [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone-Dokumentation: retries](https://rclone.org/docs/#retries-int) · [Google Workspace-Admin-Hilfe: Speicher- und Upload-Limits](https://support.google.com/a/answer/172541)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Jobs ausführen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Rohmaterial ins Google Drive deines Videoeditors senden, ohne es vorher herunterzuladen](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Rohmaterial Ihres YouTube-Kanals jede Nacht in Backblaze B2 oder Wasabi sichern](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [GoPro-Abo-Alternative: Die Clips auf Ihrem Handy in Ihrer eigenen Cloud sichern](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
