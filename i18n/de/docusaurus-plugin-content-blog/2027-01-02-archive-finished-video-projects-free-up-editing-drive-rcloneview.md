---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "Schnittlaufwerk voll? Fertige Videoprojekte in der Cloud archivieren und prüfen, dass nichts fehlt"
authors:
  - jay
description: "Archivieren Sie fertige Videoprojekte mit RcloneView in Backblaze B2 oder Google Drive, vergleichen Sie beide Seiten und räumen Sie dann das Schnittlaufwerk frei, ohne einen Clip zu verlieren."
keywords:
  - Schnittlaufwerk voll? Fertige Videoprojekte in der Cloud archivieren und prüfen, dass nichts fehlt
  - Videoprojekte in der Cloud archivieren
  - Schnittlaufwerk voll
  - Was tun mit Rohmaterial nach einem Projekt
  - fertige Premiere-Pro-Projekte archivieren
  - Backblaze B2 Videoarchiv
  - Google Drive Rohmaterial archivieren
  - Backup prüfen vor dem Löschen von Filmmaterial
  - lokalen Ordner mit der Cloud vergleichen
  - Schnitt-SSD freiräumen
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Schnittlaufwerk voll? Fertige Videoprojekte in der Cloud archivieren und prüfen, dass nichts fehlt

:::tip[Kurzantwort]

- Kopieren Sie den fertigen Projektordner nach Backblaze B2 oder Google Drive, führen Sie Folder Compare aus, bis nichts mehr nur links vorhanden oder verschieden ist, testen Sie einen Clip und löschen Sie den lokalen Ordner zuletzt.
- Sechs Schritte, kein Terminal. Halten Sie den Projektordner und Ihre Cloud-Anmeldung oder die B2-Schlüssel bereit.
- Copy, Dry Run und Folder Compare sind kostenlos. Uploads zu einer festen Zeit über Nacht sind Job Scheduling (PLUS).

:::

Das Video ist veröffentlicht, der Kunde hat es abgenommen, und 400 GB 4K-Material liegen immer noch auf der SSD, die Sie für den nächsten Schnitt brauchen. Wegwerfen möchten Sie es nicht, denn genau nach dem gelöschten Clip fragt jemand im März. Und Sie möchten auch nicht erst dann feststellen, dass der halbe Ordner nie hochgeladen wurde.

<!-- truncate -->

## Bevor Sie beginnen

- **RcloneView 1.7 oder neuer** auf dem Schnittrechner (Windows, macOS oder Linux mit Desktop).
- **Ein fertiges Projekt.** Es darf nichts mehr in den Ordner gerendert oder gespeichert werden.
- **Platz in einer dieser Clouds** (Angaben zu Drittanbietern: Stand Januar 2027):

| | Backblaze B2 | Google Drive |
|---|---|---|
| Was Sie brauchen | Einen Bucket, eine Application Key ID und einen Application Key ([Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) | Ein Google-Konto mit genügend freiem Speicherplatz |
| Gut zu wissen | Buckets und Schlüssel verwalten Sie selbst | Jeder Nutzer kann innerhalb von 24 Stunden 750 GB hochladen, und eine Datei darf bis zu 5 TB groß sein ([Google](https://support.google.com/a/answer/172541)) |
| Passt gut für | Ein Langzeitarchiv, das Sie selten öffnen | Projekte, die Sie mit Kunden oder Mitbearbeitern teilen |

Ein Rückstand von 3 TB braucht bei Google Drive daher vier Tageskontingente auf, egal wie schnell Ihre Verbindung ist.

## Schritt 1 — Das ganze Projekt in einen Ordner legen

Ein Vergleich kann beweisen, dass ein Ordner angekommen ist. Er kann Ihnen nicht sagen, dass die Musikspur die ganze Zeit in **Downloads** lag.

1. Öffnen Sie das Projekt im Schnittprogramm und suchen Sie nach Medien, die außerhalb des Projektordners liegen: Musik, Logos, Sprecheraufnahmen, Stock-Clips, LUTs. Kopieren Sie diese Dateien in den Ordner und verknüpfen Sie sie neu.
2. Löschen Sie, was das Schnittprogramm neu erzeugen kann, etwa Proxys, Rendervorschauen und Cache-Dateien. Behalten Sie die Kameraoriginale, die Projektdatei und den finalen Export.
3. Schließen Sie das Schnittprogramm und geben Sie dem Ordner einen Namen, nach dem Sie später suchen können:

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

Sie sollten jetzt einen Ordner haben, der sich ohne fehlende Medien öffnen lässt. Das Aufräumen vor dem Upload zahlt sich in Schritt 4 aus: Alles, was noch darin liegt, muss auch in der Cloud sein.

## Schritt 2 — Die Cloud verbinden

1. Klicken Sie auf dem Tab **Remote** auf **New Remote**.
2. **Backblaze B2:** Wählen Sie **Backblaze B2**, geben Sie einen **Remote name** wie `ProjectArchive` ein, tragen Sie die Key ID bei **account** und den Application Key bei **key** ein und klicken Sie auf **Add Remote**. Die [Backblaze-B2-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) zeigt das Formular.
3. **Google Drive:** Wählen Sie **Google Drive** und melden Sie sich an, sobald sich der Browser öffnet. Wenn das Formular vor der gemeinsam genutzten Client-ID von rclone warnt, [erstellen Sie eine eigene](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), bevor Sie mehrere Terabyte hochladen.

Sie sollten das Remote jetzt in einem Explorer-Bereich öffnen können.

## Schritt 3 — Das Projekt kopieren, zuerst mit Vorschau

Verwenden Sie **Copy**, nicht **Sync** und auch kein Verschieben. Sync überträgt auch Löschungen: Wenn Sie den lokalen Ordner später leeren und erneut synchronisieren, wäre auch das Archiv leer.

1. Öffnen Sie den Projektordner im linken Bereich. Öffnen Sie im rechten Bereich den Zielort, zum Beispiel `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`. Falls er noch nicht existiert, verwenden Sie **New Folder** im Kontextmenü.
2. Klicken Sie auf dem Tab **Home** auf **Copy**. Prüfen Sie unter **Configure Storage**, dass **Source** das Schnittlaufwerk und **Destination** der Cloud-Ordner ist.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync-Fenster von RcloneView bei Configure Storage mit Source, Destination, Add Destination und einer orangefarbenen Warnung, dass eine Synchronisation vorhandene Daten im Zielordner löschen kann" class="img-large img-center" />

*Das ist das Fenster **Sync** zwischen zwei Clouds. Wenn Sie beim Archivieren diese orangefarbene Warnung sehen, schließen Sie das Fenster und klicken Sie stattdessen auf **Copy**.*

3. Klicken Sie auf **Next**, um zu **Advanced Settings** zu gelangen, und dann auf **Dry run**.
4. Lesen Sie das Ergebnis. Die Übertragungsgröße sollte ungefähr der Größe Ihres Projektordners entsprechen, und die Zahl der zu löschenden Dateien sollte 0 sein.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Ergebnis des Dry run in RcloneView mit der zu übertragenden Datenmenge, 0 zu löschenden Dateien und 0 Verzeichnissen, der Dateianzahl, einem Link See details und den Schaltflächen Cancel und Run" class="img-large img-center" />

5. Klicken Sie auf **Run**.

Sie sollten die Clips jetzt auf dem Tab **Transfer** sehen. Wenn der Upload abbricht, starten Sie dieselbe Kopie erneut: Fertige Dateien werden übersprungen.

## Schritt 4 — Die beiden Ordner vergleichen

„Completed“ sagt Ihnen, dass der Job beendet ist. Folder Compare zeigt Ihnen beide Seiten, Datei für Datei.

1. Lassen Sie den lokalen Projektordner links und den Cloud-Ordner rechts und klicken Sie auf dem Tab **Home** auf **Compare**.
2. Lesen Sie die Zusammenfassung **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Fenster Comparison Completed in RcloneView mit Left Only 10 files, Right Only 0 files, Different Files 0 files, Identical Files 27 files" class="img-large img-center" />

**Left Only** und **Different Files** müssen beide 0 sein. Das Beispiel oben fällt durch: Zehn Dateien gibt es nur auf der linken Seite und sonst nirgends.

3. Um die fehlenden Dateien zu finden, klicken Sie neben **Display** auf das Symbol **Show left-only files**. Wählen Sie die Dateien aus und klicken Sie auf **Copy →**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Compare-Fenster von RcloneView mit grünen Pfeilen neben Musik- und Fotodateien, die rechts keine Entsprechung haben, und dem Kontrollkästchen Use hashes for comparison oben" class="img-large img-center" />

4. Klicken Sie auf **Reload** und lesen Sie die Zahlen noch einmal.

Standardmäßig prüft Folder Compare Namen und **Größen**, nicht die Inhalte. Aktivieren Sie bei Material, das Sie nicht noch einmal drehen können, zusätzlich **Use hashes for comparison**. Ihr Rechner muss dann jede lokale Datei lesen, lassen Sie ihn also über die Mittagspause laufen. Das funktioniert hier mit beiden Clouds, weil rclone bei B2 SHA1 und bei Google Drive MD5 unterstützt ([rclone overview](https://rclone.org/overview/)).

Sie sollten jetzt 0 nur links vorhandene und 0 unterschiedliche Dateien sehen. Die [Compare-Anleitung](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) erklärt die übrigen Symbole.

## Schritt 5 — Einen Clip zurückholen

1. Erstellen Sie außerhalb des Projekts einen Ordner, etwa `E:\RestoreTest`, und öffnen Sie ihn im linken Bereich.
2. Ziehen Sie eine große Kameradatei und die Projektdatei aus dem Cloud-Bereich hinein. Beim Ziehen zwischen verschiedenen Remotes wird kopiert, das Archiv bleibt also vollständig.
3. Spielen Sie den Clip ab und prüfen Sie dann, ob sich die Projektdatei öffnen lässt.

Sie sollten jetzt wissen, wie eine Wiederherstellung abläuft, bevor Sie eine brauchen.

## Schritt 6 — Das Schnittlaufwerk freiräumen

Machen Sie nur weiter, wenn Schritt 4 mit 0 nur links vorhandenen und 0 unterschiedlichen Dateien geendet hat.

1. Klicken Sie im lokalen Bereich mit der rechten Maustaste auf den Projektordner. Lesen Sie den Pfad noch einmal: Es muss das Schnittlaufwerk sein, nicht die Cloud.
2. Klicken Sie auf **Delete** und bestätigen Sie.

Sie sollten jetzt sehen, dass der freie Speicherplatz in der Pfadleiste steigt. Wenn Sie stattdessen im Datei-Explorer oder Finder löschen, leeren Sie den Papierkorb, um den Platz zurückzubekommen.

<RvCta title="Projekt archivieren und belegen, dass es angekommen ist" subtitle="RcloneView kopiert ein fertiges Projekt nach Backblaze B2 oder Google Drive und listet jede fehlende Datei auf, bevor Sie das Original löschen." bullets={["Dry Run zeigt die Kopie vorab", "Folder Compare nach Größe oder Hash, kostenlos", "Uploads über Nacht mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prüfen, ob es geklappt hat

- Der Cloud-Ordner lässt sich in RcloneView öffnen und zeigt dieselben Unterordner wie in Schritt 1.
- Die Kopie ist auf dem Tab **Transfer** als **Success** markiert, und der Filter **Failed/Canceled** dort zeigt nichts davon an.
- Ihr Schnittlaufwerk zeigt den freien Platz wieder an, und der Testclip läuft.

Ergänzen Sie in einer Tabelle oder Textdatei eine Zeile mit Projektname, Datum, Kunde und Cloud-Pfad. In zwei Jahren sind Sie mit dieser Liste schneller als beim Durchsuchen der Ordner.

## Noch einen Schritt weiter

- **Einen Rückstand nachts hochladen.** Verwenden Sie im Copy-Fenster **Save to Jobs** und legen Sie dann mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) eine Uhrzeit fest. Bei einem Archiv von mehreren Terabyte in Google Drive macht jeder tägliche Lauf dort weiter, wo das Limit den letzten gestoppt hat. RcloneView muss zu dieser Zeit laufen; siehe die [Anleitung zur Zeitplanung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Proxys auf dem Laufwerk behalten, aber aus dem Vergleich heraushalten.** Folder Compare with Filter (PLUS) überspringt Ordner nach Regeln. Fügen Sie `Proxies/` hinzu, und sie zählen nicht mehr als nur links vorhanden.

## Wenn etwas nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Left Only** ist nach der Kopie nicht 0 | Einige Dateien sind fehlgeschlagen oder kamen später hinzu | Kopieren Sie sie aus dem Compare-Fenster und klicken Sie dann auf **Reload** |
| **Different Files** ist nicht 0 | Das Projekt wurde nach dem Upload erneut gespeichert oder exportiert | Schnittprogramm schließen, Kopie erneut ausführen, erneut vergleichen |
| **Google Drive daily upload limit reached** | Sie haben an einem Tag etwa 750 GB überschritten | Führen Sie die Kopie am nächsten Tag erneut aus. [So funktioniert das Limit](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | Ein Render- oder Exportvorgang schreibt noch in die Datei ([rclone-Dokumentation](https://rclone.org/local/)) | Warten Sie, bis er fertig ist, und führen Sie die Kopie dann erneut aus |
| B2 antwortet mit einem 401-Fehler | Statt der Application Key ID wurde die Konto-ID eingegeben ([rclone-Dokumentation](https://rclone.org/b2/)) | Bearbeiten Sie das Remote und tragen Sie die Key ID bei **account** ein |

## FAQ

**Kann ich ein Projekt direkt aus der Cloud wieder öffnen?** Planen Sie ein, es zuerst auf ein lokales Laufwerk zurückzukopieren. Großes Material über das Internet zu schneiden hängt von Ihrer Verbindung ab, und dieser Ablauf ist nicht darauf angewiesen.

**Sollte ich altes Material stattdessen löschen?** Sortieren Sie danach, wer danach fragen könnte. Kundenarbeiten und wiederverwendbares B-Roll gehören ins Archiv. Misslungene Takes aus einem Projekt, das niemand mehr öffnet, können vor dem Upload weg.

**Reicht eine Kopie in der Cloud?** Sobald Sie den lokalen Ordner löschen, ist sie Ihre einzige Kopie. Klicken Sie bei Arbeiten, die Sie nicht wiederholen können, unter **Configure Storage** auf **Add Destination** und senden Sie sie im selben Lauf an eine zweite Cloud oder ein externes Laufwerk. Vergleichen Sie jedes Ziel, bevor Sie löschen.

## Was kostenlos ist und was PLUS braucht

- Remotes für Backblaze B2 und Google Drive: kostenlos.
- Copy, mehrere Ziele und Dry Run: kostenlos.
- Folder Compare nach Größe oder Hash: kostenlos.
- Job Scheduling: PLUS.
- Folder Compare with Filter: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Archivieren Sie heute Ihr größtes fertiges Projekt und schützen Sie dann das, an dem Sie gerade arbeiten: [neues Material jede Nacht sichern](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview).

Um einen archivierten Clip auf dem Smartphone nachzuschlagen, verwenden Sie RcloneView Mobile: Kostenlos können Sie 68 Clouds durchsuchen und Dateien übertragen; PLUS ergänzt Streaming, Synchronisation, Foto-Backup und das Freigeben von Speicherplatz. Sehen Sie sich an, [was die App kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), oder laden Sie sie bei [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google: Speicher- und Uploadlimits](https://support.google.com/a/answer/172541) · [Backblaze: App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone: Übersicht der Cloud-Speichersysteme](https://rclone.org/overview/) · [rclone: Backblaze B2](https://rclone.org/b2/)

---

**Verwandte Anleitungen:**

- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Remote-Speicher sofort synchronisieren](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Das Rohmaterial Ihres YouTube-Kanals jede Nacht sichern](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Rohmaterial an das Google Drive Ihres Videoeditors senden](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Das tägliche Uploadlimit von 750 GB bei Google Drive erklärt](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
