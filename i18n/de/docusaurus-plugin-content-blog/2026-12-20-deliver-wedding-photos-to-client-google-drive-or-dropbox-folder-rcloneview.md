---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "Fertige Hochzeitsfotos in den Google-Drive- oder Dropbox-Ordner des Kunden liefern (nur die JPEGs) — RAW-Dateien bleiben bei Ihnen"
authors:
  - robin
description: "Liefern Sie fertige Hochzeitsfotos mit RcloneView in den Google-Drive- oder Dropbox-Ordner des Kunden: Ein Copy-Job mit RAW-Filtern sendet nur die JPEGs, vorher per Dry Run geprüft."
keywords:
  - fertige Hochzeitsfotos in den Google-Drive- oder Dropbox-Ordner des Kunden liefern
  - Hochzeitsfotos an Kunden-Google-Drive senden
  - Fotos in Dropbox-Ordner des Kunden liefern
  - nur JPEG-Dateien kopieren RAW ausschließen
  - Hochzeitsfotos von Synology NAS liefern
  - CR3 NEF ARW Dateien ausschließen Sync-Filter
  - Google Drive Für mich freigegeben Fotos hochladen
  - Dry Run vor der Fotolieferung
  - Fotografen-Workflow Kundenlieferung
  - RcloneView Copy-Job Filter
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Fertige Hochzeitsfotos in den Google-Drive- oder Dropbox-Ordner des Kunden liefern (nur die JPEGs) — RAW-Dateien bleiben bei Ihnen

:::tip[Kurze Antwort]

- Führen Sie einen **Copy**-Job von Ihrem bearbeiteten Hochzeitsordner in den freigegebenen Google-Drive- oder Dropbox-Ordner des Kunden aus, mit benutzerdefinierten Filtern, die Ihre RAW-Endungen (`.CR3`, `.NEF`, `.ARW`…) und `.xmp`-Sidecars ausschließen. Nur die JPEGs werden übertragen.
- Vier Schritte, kein Terminal. Bereithalten: den freigegebenen Ordner des Kunden (er gibt ihn in Google Drive oder Dropbox für Sie frei), Ihren NAS- oder lokalen Bearbeitungsordner und RcloneView 1.7 oder neuer.
- Copy-Job, Filter aus Schritt 3 und Dry Run sind kostenlos. Das Filterset als wiederverwendbaren Job zu speichern ist ebenfalls kostenlos; zeitgesteuert ausführen erfordert Job Scheduling (PLUS).

:::

Die Hochzeit war vor drei Wochen, die Bearbeitung ist fertig, und das Paar hat Ihnen einen Link zu einem Google-Drive- oder Dropbox-Ordner namens `Our Wedding Photos` geschickt. Ihr Synology-NAS-Ordner für diese Hochzeit enthält 600 exportierte JPEGs neben 2.400 RAW-Dateien und deren Sidecars. Sie möchten die 600 im Ordner des Kunden haben und sonst nichts, ohne sie stapelweise per Browser-Upload hochzuziehen.

<!-- truncate -->

## Bevor Sie beginnen

- **Der Ordner des Kunden.** Die Freigabe wird in Google Drive oder Dropbox eingestellt, nicht in RcloneView: Der Kunde gibt den Ordner für das Konto frei, mit dem Sie sich anmelden, und erteilt Ihnen Bearbeitungsrechte ([Google-Drive-Freigabe](https://support.google.com/drive/answer/2494822), [Dropbox-Freigabe](https://help.dropbox.com/share/share-with-others)). Ablaufdatum des Links und wer den Ordner sehen kann, werden ebenfalls dort festgelegt.
- **Ihr Bearbeitungsordner.** Auf einem Synology NAS (verbunden über WebDAV, SMB oder SFTP) oder auf Ihrer lokalen Festplatte, z. B. `Weddings/2026-11-29-Kim-Lee`.
- **Ihre RAW-Endungen.** Öffnen Sie den Ordner im Explorer von RcloneView und notieren Sie genau, wie die Endungen geschrieben sind. Canon `.CR3`, Nikon `.NEF`, Sony `.ARW`, Fujifilm `.RAF`, DNG-Exporte und Lightroom-`.xmp`-Sidecars sind die übliche Auswahl. Groß-/Kleinschreibung zählt (siehe Schritt 3).
- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux. Einen Job direkt aus der Dry-Run-Vorschau auszuführen, kam mit 1.7.
- **Zeit.** Etwa zehn Minuten Einrichtung; der Upload dauert dann so lange, wie Ihre Verbindung allein für die JPEGs braucht.

## Schritt 1 — NAS und Ordner des Kunden verbinden

1. Klicken Sie auf **+ New Remote**. Fügen Sie das NAS als **WebDAV**-, SMB- oder SFTP-Remote hinzu; das [Synology-NAS-Tutorial](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) listet jedes Feld. Überspringen Sie dies, wenn Ihre Bearbeitungen auf einer lokalen Festplatte liegen.
2. **Kunde mit Google Drive:** Klicken Sie erneut auf **+ New Remote**, wählen Sie **Google Drive** auf dem Tab **Provider**, nennen Sie es `client-shared`, klicken Sie auf dem Tab **Options** auf **Show advanced options** und setzen Sie `shared_with_me` auf **true**. Ein Ordner, den jemand für Sie freigibt, liegt unter „Für mich freigegeben“, nicht in Ihrer Ablage, und diese Option macht ihn sichtbar ([Auto-Login-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [rclone-Google-Drive-Doku](https://rclone.org/drive/)).
3. **Kunde mit Dropbox:** Nehmen Sie zuerst die Einladung des Kunden in Dropbox an. Ein freigegebener Ordner, dem Sie beigetreten sind, erscheint in Ihrer eigenen Dropbox, daher listet Ihr normales **Dropbox**-Remote ihn.
4. Klicken Sie auf **Save** und melden Sie sich auf der sich öffnenden Browserseite an.

Sie sollten den Ordner des Kunden jetzt oben in `client-shared` oder zwischen Ihren Dropbox-Ordnern sehen.

## Schritt 2 — Beide Ordner nebeneinander ansehen

1. Öffnen Sie im linken Bereich das NAS-Remote und den Hochzeitsordner.
2. Öffnen Sie im rechten Bereich `client-shared` (oder Dropbox) und den Ordner des Kunden.
3. Erkennen Sie in der Spalte **Type**, welche Dateien JPEGs und welche RAW sind, und notieren Sie die JPEG-Anzahl eines Exportordners (die Fußzeile zeigt Dateianzahl und Gesamtgröße). Sie prüfen sie am Ende.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView unter Windows mit zwei Explorer-Bereichen: links ein Google-Drive-Ordner Photos/2025 Summer mit 12 Fotos, rechts ein Home-NAS-Ordner Family Photos/2025 Summer mit 6 Fotos" class="img-large img-center" />

Sie sollten jetzt auf einer Seite den gemischten Hochzeitsordner und auf der anderen den leeren (oder teilweise gefüllten) Ordner des Kunden sehen.

## Schritt 3 — Einen Copy-Job erstellen, der RAW-Dateien auslässt

1. Klicken Sie bei links ausgewähltem Hochzeitsordner und rechts ausgewähltem Kundenordner auf **Copy** im Tab **Home**.
2. **Configure Storage:** Prüfen Sie Quelle und Ziel und benennen Sie den Job nur mit Buchstaben, Ziffern, `-` und `_`, etwa `Kim-Lee-delivery`. Ein **Copy** fügt dem Kundenordner Dateien hinzu und löscht nie etwas, das schon dort liegt – genau richtig für einen Ordner, den auch der Kunde nutzt.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Schritt Configure Storage des RcloneView-Jobdialogs unter Windows, gezeigt für einen Sync-Job, mit Google-Drive-Quelle, einem Alias-Remote namens MEGA als Ziel und dem Richtungshinweis" class="img-large img-center" />

Der Screenshot zeigt diesen Schritt für einen Sync-Job; **Copy** öffnet denselben vierstufigen Dialog.

3. **Advanced Settings:** Lassen Sie die Standardwerte.
4. **Filtering Settings:** Fügen Sie unter den benutzerdefinierten Filtern eine Regel pro RAW-Endung hinzu:

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

Jede Regel schließt Dateien mit dieser Endung aus, so wie das `.iso`-Beispiel der Anleitung jede `.iso`-Datei ausschließt ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). rclone-Filtermuster unterscheiden standardmäßig Groß- und Kleinschreibung, daher erfasst `.CR3` kein `.cr3`; fügen Sie beide Schreibweisen hinzu, wenn Ihr Ordner sie mischt ([rclone-Filterung](https://rclone.org/filtering/)). Speichern Sie das Regelset als Filtervorlage, damit die nächste Hochzeit nur einen Klick braucht.

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="Schritt Filtering Settings eines Jobs in RcloneView mit Feldern für Dateigröße, Dateialter und Ordnertiefe, vordefinierten Filtern und benutzerdefinierten Filterregeln" class="img-large img-center" />

Sie sollten Ihre RAW-Regeln jetzt unter den benutzerdefinierten Filtern sehen. Für eine einmalige Lieferung überspringen Sie den letzten Schritt des Dialogs.

## Schritt 4 — Dry run, dann aus der Vorschau ausführen

1. Klicken Sie auf **Dry run**. Es wird nichts hochgeladen; RcloneView listet auf, was der Job kopieren würde.
2. Lesen Sie die Zusammenfassung: Die Dateianzahl sollte der JPEG-Anzahl aus Schritt 2 entsprechen und die Größe der der JPEGs, nicht der des ganzen Shootings. Klicken Sie auf **See details** und scrollen Sie: Kein `.CR3` oder `.xmp` sollte erscheinen.
3. Wenn die Zahlen stimmen, klicken Sie in der Vorschau auf **Run**. Es wird genau der gerade angezeigte Job ausgeführt.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="RcloneView-Dry-run-Ergebnis mit On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files sowie den Schaltflächen Run und Cancel" class="img-large img-center" />

Sie sollten die Kopie jetzt im Tab **Transfer** laufen sehen, mit einer Dateianzahl nahe der JPEG-Anzahl.

Zeigt der Dry run RAW-Dateien, fehlt eine Regel oder die Schreibweise stimmt nicht. Klicken Sie auf **Cancel**, korrigieren Sie Schritt 3 und führen Sie den Dry run erneut aus.

## Prüfen, ob es funktioniert hat

1. Warten Sie im Tab **Transfer**, bis der Job fertig ist.
2. Laden Sie den Kundenordner im rechten Bereich neu (F5 oder Cmd+R auf dem Mac) und vergleichen Sie Elementanzahl und Gesamtgröße mit Ihrer JPEG-Anzahl. Rechtsklick und **Get Size** liefert die Summe.
3. Öffnen Sie den Verlauf des Jobs im **Job Manager** (das Symbol **History** neben dem Job). Die Liste **Changed Items** des Laufs zeigt jede Datei als Transferred und eine Failed-Zeile, falls etwas nicht angekommen ist ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).

<RvCta title="JPEGs senden, RAWs behalten" subtitle="Kopieren Sie nur die Lieferdateien von Ihrem NAS in den freigegebenen Google-Drive- oder Dropbox-Ordner eines Kunden, vorher mit Dry Run." bullets={["Ausschlussregeln pro Dateiendung", "Dry Run, dann Run aus der Vorschau", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

Sagen Sie dem Paar dann, dass die Fotos da sind. Es öffnet den Ordner wie gewohnt in Google Drive oder Dropbox und braucht RcloneView nicht. Behalten Sie Ihre eigene Archivkopie der RAWs und JPEGs auf dem NAS; den Kundenordner darf der Kunde umsortieren oder löschen.

## Weitergehen

Wenn Sie in Runden liefern (erst eine Vorschau, später das komplette Set), klicken Sie statt eines einmaligen Laufs auf **Save to Jobs** und führen `Kim-Lee-delivery` im **Job Manager** erneut aus, wann immer Sie mehr exportieren. Ein Copy sendet nur, was im Kundenordner noch fehlt. Bei einer langen Bearbeitung, in der Sie jeden Abend ein paar Dutzend Bilder exportieren, kann **Job Scheduling** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) den Job jede Nacht ausführen, und **Email Notifications** können Ihnen nach Abschluss eine Mail senden: kostenlos mit Ihrem eigenen SMTP-Server oder über das RcloneView Email Relay (PLUS) ohne Mail-Einrichtung. Um den Lieferjob auf einem neuen PC wiederzuverwenden, überträgt **Job Import & Export** (PLUS, 7-tägige Testversion) ihn als Datei.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Der Kundenordner erscheint nicht in `client-shared` | `shared_with_me` ist nicht gesetzt, oder Sie haben sich mit einem anderen Google-Konto angemeldet als dem, für das der Kunde freigegeben hat | Remote bearbeiten, `shared_with_me` auf **true** setzen, mit dem richtigen Konto neu anmelden |
| Dry run listet `.CR3`- oder `.xmp`-Dateien | Eine Regel fehlt oder hat die falsche Schreibweise | Die im Explorer gezeigte genaue Schreibweise hinzufügen, dann erneut Dry run ([Filter schließen keine Dateien aus](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)) |
| Dateien schlagen im Transfer-Tab mit Berechtigungsfehlern fehl | Der Kunde hat Ihnen nur Lesezugriff gegeben | Den Kunden bitten, Ihren Zugriff in Google Drive oder Dropbox auf Bearbeiten zu ändern |
| Dropbox zeigt den Kundenordner nicht | Die Einladung wurde nicht angenommen | In Dropbox annehmen, dann das Remote neu laden |
| "Google Drive daily upload limit reached" | Google stoppt Uploads pro Konto bei etwa 750 GB pro Tag | Job später erneut ausführen; bereits kopierte Dateien werden übersprungen ([Details](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |

## FAQ

**Löscht der Job etwas im Kundenordner?** Nein. Ein Copy-Job fügt Dateien nur hinzu und aktualisiert sie. Ein einseitiger Sync würde Dateien entfernen, die der Kunde hinzugefügt hat; deshalb verwendet dieser Beitrag Copy.

**Muss ich die Bearbeitungen zuerst auf meinen Computer herunterladen?** Nein. Der Job liest vom NAS und schreibt in einem Durchgang in den Cloud-Ordner.

## Was kostenlos ist und was PLUS braucht

- Remotes, Explorer mit zwei Bereichen und manuell ausgeführter Copy-Job: kostenlos
- Filter aus Schritt 3 und Filtervorlagen: kostenlos
- Dry Run und Run aus der Vorschau, Job History mit Changed Items: kostenlos
- Job Scheduling und Job Import & Export: PLUS
- Email Notifications: kostenlos mit eigenem SMTP; RcloneView Email Relay ist PLUS

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten (Job Import & Export hat zusätzlich eine eigene 7-tägige Testversion). Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Speichern Sie Filtervorlage und Lieferjob jetzt, damit die nächste Hochzeit nur eine neue Quelle und ein neues Ziel braucht. Die Anleitung [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) beschreibt das Speichern und Bearbeiten von Jobs. Schicken Ihnen Kunden Handyfotos vom Tag? Mit RcloneView Mobile können Sie kostenlos über 68 Clouds hinweg browsen und übertragen; PLUS ergänzt Streaming, Synchronisation, Fotosicherung und Speicherplatz freigeben: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — siehe [RcloneView Mobile für Ihr Smartphone](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [Dateien in Google Drive freigeben](https://support.google.com/drive/answer/2494822) · [Dropbox: Dateien und Ordner freigeben](https://help.dropbox.com/share/share-with-others) · [rclone-Filterung (Groß-/Kleinschreibung)](https://rclone.org/filtering/) · [rclone-Google-Drive-Backend (`shared_with_me`)](https://rclone.org/drive/)

---

**Verwandte Anleitungen:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Mühelose Synology-NAS-Integration mit RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Hochzeiten der letzten Saison vom NAS in Cold Storage verschieben](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Sync-Filter schließen keine Dateien aus – so beheben Sie das](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
