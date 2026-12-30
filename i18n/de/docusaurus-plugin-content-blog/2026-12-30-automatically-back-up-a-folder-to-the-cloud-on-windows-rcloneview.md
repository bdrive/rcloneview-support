---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Einen Windows-Ordner automatisch in der Cloud sichern (ohne Skripte für die Aufgabenplanung) — OneDrive, Google Drive oder Backblaze B2"
authors:
  - tayson
description: "Sichern Sie einen Windows-Ordner täglich mit RcloneView auf OneDrive, Google Drive oder Backblaze B2: ein Copy-Job, ein Zeitplan, keine Batchdatei und keine Aufgabenplanung."
keywords:
  - Windows-Ordner automatisch in der Cloud sichern
  - Ordner ohne Aufgabenplanung in der Cloud sichern
  - rclone geplantes Backup Windows GUI
  - automatisches Ordner-Backup Windows 11
  - Bürodateien täglich auf OneDrive sichern
  - Ordner-Backup auf Google Drive unter Windows planen
  - Windows-Ordner auf Backblaze B2 sichern
  - Cloud-Backup für kleine Unternehmen ohne IT-Abteilung
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Einen Windows-Ordner automatisch in der Cloud sichern (ohne Skripte für die Aufgabenplanung) — OneDrive, Google Drive oder Backblaze B2

:::tip[Kurze Antwort]

- Speichern Sie einen **Copy**-Job von Ihrem Ordner zu OneDrive, Google Drive oder Backblaze B2 und stellen Sie ihn im Schritt **Scheduling** des Jobs auf **Every day**. Keine Batchdatei, kein Eintrag in der Aufgabenplanung, kein Terminal.
- Fünf Schritte. Sie brauchen den Ordner, ein Cloud-Konto und einen PC, der zur geplanten Zeit wach ist und auf dem RcloneView läuft.
- Der Copy-Job, Dry Run und Job History sind kostenlos. Der tägliche Zeitplan ist Job Scheduling (PLUS).

:::

Ihr Büro bewahrt Rechnungen, Verträge und Tabellen in einem Ordner auf einem Windows-PC auf, und niemand im Team kümmert sich um die IT. Der übliche Rat lautet: eine Batchdatei, die rclone aufruft, und ein Eintrag in der Aufgabenplanung, der sie startet. Das funktioniert, bis das Skript geändert werden muss oder jemand fragt, ob das Backup gestern Nacht gelaufen ist.

<!-- truncate -->

## Bevor Sie beginnen

- **RcloneView 1.7 oder neuer** auf dem PC, auf dem der Ordner liegt.
- **Der zu schützende Ordner**, zum Beispiel `D:\Office`.
- **Ein Cloud-Ziel:**

| Ziel | Was Sie bereithalten sollten |
|---|---|
| OneDrive | Die Anmeldung für das Microsoft-Konto. Bei einem Geschäftskonto muss eventuell ein Administrator die App genehmigen |
| Google Drive | Die Anmeldung für das Google-Konto. Bei einem täglich laufenden Job vermeiden Sie mit [einer eigenen Client-ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) die Verlangsamungen und 403-Fehler der gemeinsamen ID von rclone |
| Backblaze B2 | Ein Bucket, eine **Application Key ID** und ein **Application Key** |

- **Eine Zeit, zu der der PC an ist.** RcloneView ist eine Desktop-App und kein Windows-Dienst, muss also laufen, wenn ein Backup ansteht. Die Mittagspause ist besser als 2 Uhr nachts, wenn alle um sechs herunterfahren.

## Schritt 1 — Die Cloud verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **+ New Remote**.
2. Wählen Sie den Anbieter:
   - **OneDrive oder Google Drive:** Geben Sie einen **Remote name** ein, etwa `OfficeCloud`, und klicken Sie auf **Add Remote**. Melden Sie sich auf der Browserseite an, die sich öffnet.
   - **Backblaze B2:** Geben Sie `b2` in **Search Provider** ein, wählen Sie **Backblaze B2** und fügen Sie die Key ID in **account** und den Application Key in **key** ein. Klicken Sie auf **Add Remote**.

Der neue Remote sollte sich jetzt in einem Explorer-Bereich öffnen. Die Anleitungen zeigen die Bildschirme für beide Wege: [Anmeldung im Browser](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) und [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

## Schritt 2 — Den Copy-Job erstellen

Wählen Sie **Copy** statt **Sync**. Sync macht das Ziel mit der Quelle identisch, sodass eine im Büro versehentlich gelöschte Datei beim nächsten Durchgang auch aus dem Cloud-Ordner verschwindet. [copy von rclone](https://rclone.org/commands/rclone_copy/) löscht keine Dateien am Ziel.

1. Öffnen Sie im linken Bereich den zu sichernden Ordner. Öffnen Sie im rechten Bereich die Cloud und den Ordner, der das Backup aufnehmen soll, zum Beispiel `OfficeCloud:Backup/Office`. Bei einem B2-Remote ist die erste Ordnerebene der Bucket.
2. Klicken Sie auf der Registerkarte **Home** auf **Copy**.
3. Prüfen Sie bei **Configure Storage**, dass der Windows-Ordner die Quelle und der Cloud-Ordner das Ziel ist.
4. Geben Sie einen **Job Name** ein, etwa `office-daily`. Erlaubt sind nur Buchstaben, Ziffern, `-` und `_`.
5. Klicken Sie auf **Next**. Lassen Sie **Advanced Settings** auf den Standardwerten.
6. Fügen Sie bei **Filtering Settings** alles hinzu, was nicht hochgeladen werden soll. Die eigene Regel `.tmp` überspringt zum Beispiel temporäre Dateien.
7. Klicken Sie auf **Save to Jobs**.

Sie sollten `office-daily` jetzt im **Job Manager** auf der Registerkarte **Home** sehen, mit **Unscheduled** unter **Upcoming Schedule**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Fenster Jobs von RcloneView unter Windows mit einem Sync-Job und einem Copy-Job, den Spalten Job Type, Details, Upcoming Schedule (beide Unscheduled), Last execution, Created At und History sowie den Schaltflächen Add Job, Edit Job, Dry run und Run" class="img-large img-center" />

Die Jobs im Screenshot gehen von Google Drive aus; bei Ihnen steht links vom Pfeil Ihr Windows-Ordner.

## Schritt 3 — Vorschau ansehen, dann einmal von Hand ausführen

Ein Zeitplan wiederholt alles, was der Job tut, auch einen Fehler. Führen Sie ihn einmal aus, während Sie zusehen.

1. Wählen Sie im **Job Manager** `office-daily` aus und klicken Sie auf **Dry run**.
2. Lesen Sie die Liste der Dateien, die kopiert würden. Ist sie leer oder zeigt sie die falschen Dateien, klicken Sie auf **Edit Job** und korrigieren Sie die Ordner.
3. Klicken Sie in der Vorschau auf **Run**, um genau diesen Job zu starten.

Sie sollten jetzt auf der Registerkarte **Transfer** unten im Fenster sehen, wie die Dateien übertragen werden. Dieser erste Durchgang lädt den ganzen Ordner hoch; planen Sie bei einem großen Ordner einen Nachmittag ein. Spätere Durchgänge überspringen Dateien, die in der Cloud bereits identisch vorliegen.

## Schritt 4 — Für jeden Tag einplanen

Das ist Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten), und es ersetzt den Eintrag in der Aufgabenplanung.

1. Wählen Sie im **Job Manager** den Job aus, klicken Sie auf **Edit Job** und gehen Sie zu **Scheduling**.
2. Setzen Sie das Häkchen bei **Enable schedule** und lassen Sie **Simple** ausgewählt.
3. Stellen Sie **Repeat** auf **Every day** und wählen Sie neben **At** die Uhrzeit, zum Beispiel `12:30`.
4. Klicken Sie auf **Simulate**. Ein Kalender und die nächsten 10 Ausführungszeiten erscheinen.
5. Klicken Sie auf **Save**.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Fenster Edit Job von RcloneView unter Windows im Schritt Scheduling: Enable schedule angehakt, Simple ausgewählt, Repeat Every day um 02:00, die Schaltfläche Simulate, ein Dreimonatskalender und die ersten 10 Ausführungszeiten" class="img-large img-center" />

Unter **Upcoming Schedule** sollte jetzt die nächste Ausführungszeit stehen. Nur für Arbeitstage wechseln Sie zu **Advanced** und geben Minute `30`, Hour `12` und Day of Week `1-5` ein (0 ist Sonntag). Die [Anleitung zur Jobplanung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) erklärt jedes Feld.

## Schritt 5 — RcloneView laufen lassen

Diesen Teil nimmt Windows einem Skriptnutzer ab; hier müssen Sie ihn selbst einstellen, einmalig.

1. Öffnen Sie die Registerkarte **Settings**, klicken Sie auf **General settings** und schalten Sie **Launch at login** ein. RcloneView startet dann, sobald sich jemand bei Windows anmeldet.
2. Schalten Sie **Start minimized** ein, damit es im Infobereich sitzt, statt sich auf dem Desktop zu öffnen.
3. Gehen Sie in Windows 11 zu **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts** und erhöhen Sie **Make my device sleep after**, damit der PC zur Backup-Zeit noch wach ist ([Microsofts Seite zu den Energieeinstellungen](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734), Stand Dezember 2026).

Nach der nächsten Anmeldung sollten Sie das RcloneView-Symbol im Infobereich sehen. Geplante Jobs laufen nur im Hauptfenster von RcloneView. Prüfen Sie deshalb **Quit on close** auf derselben Einstellungsseite: Ist es eingeschaltet, beendet das Schließen dieses Fensters die App und damit auch den Zeitplan.

## Prüfen, ob es funktioniert hat

Nachdem der erste geplante Zeitpunkt verstrichen ist:

1. Öffnen Sie den **Job Manager** und klicken Sie in der Zeile des Jobs auf das Symbol **History**.
2. Sehen Sie sich die neueste Zeile an. **Execution Type** sollte **Scheduled** lauten und **Status** abgeschlossen (completed) sein.
3. Vergleichen Sie **Files** und **Total Size** mit dem, was sich an diesem Tag geändert hat. Null Dateien sind normal, wenn niemand etwas bearbeitet hat.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Fenster mit dem Jobverlauf von RcloneView unter Windows mit einem als completed markierten Durchgang vom Typ Manual, 0 B und 0 Dateien sowie den Filtern Today, Yesterday, Last week und Last month" class="img-large img-center" />

Der Screenshot zeigt einen manuellen Durchgang; ein geplanter erscheint in derselben Tabelle. Diese Liste ersetzt auch die Protokolldatei, die ein Skript schreiben würde: Mit **Yesterday** und **Last week** grenzen Sie sie ein, wenn jemand nachfragt.

Testen Sie danach eine Wiederherstellung. Öffnen Sie den Cloud-Ordner, klicken Sie mit der rechten Maustaste auf ein Dokument, wählen Sie **Download** und öffnen Sie die Kopie.

<RvCta title="Ein tägliches Backup, kein Skript zu pflegen" subtitle="RcloneView hält Ordner, Ziel, Zeitplan und Ausführungsverlauf Ihres Büro-Backups in einem Job zusammen." bullets={["Dry Run zeigt Dateien vor dem Upload", "Tägliche Ausführung mit Job Scheduling (PLUS)", "Job History zeichnet jeden Durchgang auf"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführendes

- **Behalten Sie die Version von gestern.** Ein Copy-Job überschreibt eine geänderte Datei in der Cloud. Schalten Sie **Keep old versions** (PLUS) in **Advanced Settings** ein, dann wandert die ersetzte Datei stattdessen in einen Backup-Ordner mit Zeitstempel. Wählen Sie einen Backup-Ordner außerhalb des Ziels.
- **Erhalten Sie nach jedem Durchgang eine E-Mail.** E-Mails über Ihren eigenen SMTP-Server sind kostenlos; das RcloneView Email Relay (PLUS) braucht keine SMTP-Daten. Siehe [E-Mail-Benachrichtigungen für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).
- **Fügen Sie eine zweite Cloud hinzu.** **Add Destination** bei **Configure Storage** schickt denselben Ordner an zwei Orte, kostenlos.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Keine Zeile **Scheduled** im Verlauf | Der PC war aus oder im Energiesparmodus, niemand war angemeldet, oder RcloneView war geschlossen | Wiederholen Sie Schritt 5 oder verlegen Sie die Ausführung in die Arbeitszeit. Weitere Prüfungen in [Geplante Synchronisation läuft nicht: so beheben Sie es](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | Die Datei änderte sich während des Uploads; rclone bricht diese Datei absichtlich ab ([rclone-Dokumentation](https://rclone.org/local/)) | Schließen Sie das Programm, das in die Datei schreibt, oder planen Sie die Ausführung für eine ruhigere Zeit |
| "Need admin approval" beim Hinzufügen von OneDrive | Die Microsoft-365-Einstellungen der Firma blockieren neue Apps | Fragen Sie den Administrator; siehe [die zwei Lösungswege](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | Der erste Upload hat Googles Grenze von etwa 750 GB pro Tag erreicht ([rclone-Dokumentation](https://rclone.org/drive/), Stand Dezember 2026) | Führen Sie den Job am nächsten Tag erneut aus; bereits kopierte Dateien werden übersprungen |

## FAQ

**Kann es alle 5 Minuten laufen?** Ja, **Simple** bietet auch **Every X minutes**. Ein Skript braucht eine Sperre, damit keine zweite Kopie startet, während die erste noch läuft. Prüfen Sie hier **Time Spent** im Verlauf und wählen Sie ein Intervall, das deutlich darüber liegt. Für Bürodokumente reicht meist stündlich.

**Läuft es, wenn niemand bei Windows angemeldet ist?** Nein. RcloneView ist eine Desktop-App und braucht eine angemeldete Sitzung. Startet der PC über Nacht neu, läuft der Zeitplan weiter, sobald sich jemand anmeldet und **Launch at login** die App startet.

**Ich habe schon ein rclone-Skript. Muss ich von vorn anfangen?** Nein. RcloneView baut auf rclone auf. Legen Sie Quelle und Ziel des Skripts als Job neu an, vergleichen Sie das Ergebnis mit **Dry run** und deaktivieren Sie dann den alten Eintrag in der Aufgabenplanung, damit sich beide nicht überschneiden.

## Was kostenlos ist und was PLUS braucht

- Cloud-Verbindungen, der Copy-Job und Dry Run: kostenlos
- Job History und E-Mail über Ihren eigenen SMTP-Server: kostenlos
- Job Scheduling: PLUS
- Keep old versions und das RcloneView Email Relay: PLUS

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sehen Sie im ersten Monat einmal pro Woche in den Verlauf. Wenn alles dauerhaft fehlerfrei läuft, ergänzen Sie eine Kopie vor Ort: [3-2-1-Backup mit einem NAS und einer Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) zeigt, wie die Teile zusammenpassen.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone: lokales Dateisystem](https://rclone.org/local/) · [rclone: Google Drive](https://rclone.org/drive/) · [Microsoft: Energieeinstellungen in Windows 11](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**Verwandte Anleitungen:**

- [Jobplanung und automatische Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Jobs ausführen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [E-Mail-Benachrichtigungen für Jobs über den eigenen SMTP-Server](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS und eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
