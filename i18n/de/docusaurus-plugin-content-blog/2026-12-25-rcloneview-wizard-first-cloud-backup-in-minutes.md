---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone für Einsteiger: Ihr erstes Cloud-Backup in Minuten mit dem Wizard — Schritt für Schritt in RcloneView"
authors:
  - jay
description: "rclone für Einsteiger: Verbinden Sie mit dem RcloneView Wizard Google Drive oder OneDrive, sehen Sie die Kopie in der Vorschau und führen Sie Ihr erstes Cloud-Backup ohne Terminal aus."
keywords:
  - "rclone für Einsteiger: Ihr erstes Cloud-Backup in Minuten mit dem Wizard"
  - rclone für Einsteiger
  - erstes Cloud-Backup
  - rclone GUI für Einsteiger
  - rclone ohne Kommandozeile
  - Dokumente-Ordner in Google Drive sichern
  - PC in OneDrive sichern
  - rclone Einrichtungsassistent
  - RcloneView Wizard
  - rclone dry run Vorschau
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone für Einsteiger: Ihr erstes Cloud-Backup in Minuten mit dem Wizard — Schritt für Schritt in RcloneView

:::tip[Kurzantwort]

- Öffnen Sie **Wizard** im Tab **Home**, wählen Sie **Backup**, melden Sie sich im Browser bei Google Drive oder OneDrive an, wählen Sie Ordner und Ziel, lesen Sie die Vorschau und starten Sie.
- Sechs Schritte, kein Terminal. Halten Sie das Passwort Ihres Cloud-Kontos bereit und überlegen Sie sich einen Ordner. rclone ist in RcloneView enthalten, Sie müssen also nichts weiter installieren.
- Der Wizard, die Vorschau und wiederholte Läufe sind kostenlos. Das Backup nach Zeitplan auszuführen ist Job Scheduling (PLUS).

:::

Ihre Dokumente liegen auf einem einzigen Computer, und Sie haben gelesen, dass rclone sie in Dutzende Clouds kopieren kann. Dann haben Sie das Handbuch geöffnet. Im Juni 2026 [schrieb jemand im rclone-Forum](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911), rclone unter Linux erst nach zwei erfolglosen Versuchen zum Laufen gebracht zu haben. Diese Anleitung sichert zuerst einen echten Ordner und hebt die Optionen für später auf.

<!-- truncate -->

## Was ist neu

Der Wizard ist eine geführte Einrichtung, die Sie von der leeren App bis zur fertigen Aufgabe bringt. Er ist ab RcloneView 1.5 unter Windows, macOS und Linux enthalten und öffnet sich beim ersten Start der App von selbst. Die interaktiven Demos kamen mit 1.6. Ab 1.7 können Sie einen gespeicherten Job auch direkt aus seiner Dry-run-Vorschau starten.

Sechs Aufgaben stehen zur Wahl: **Mount**, **Secure Your Cloud (Crypt)**, **Backup**, **Sync**, **Compare** und **Browse**. Diese Anleitung verwendet **Backup**, eine Kopie in eine Richtung. Ihre Originale bleiben, wo sie sind, und am Ziel wird nichts gelöscht.

## Bevor Sie beginnen

- RcloneView 1.7 oder neuer von der [Download-Seite](https://rcloneview.com/src/download.html).
- Ein Google-Drive- oder OneDrive-Konto mit genügend freiem Speicher.
- Ein Ordner, den Sie sichern möchten. Fangen Sie klein an, zum Beispiel mit `Documents/Taxes`.
- Ein anderer Ort für die Kopie. Wird Ihr Dokumente-Ordner bereits mit OneDrive synchronisiert, senden Sie dieses Backup an Google Drive.

Auf der ersten Seite des Wizard steht „takes about 3 minutes“. Das gilt für die Einrichtung; das Hochladen selbst hängt von Ihrem Ordner und Ihrer Verbindung ab.

## Schritt 1 — Den Wizard öffnen und Backup wählen

1. Starten Sie RcloneView. Ist der Wizard noch nicht offen, klicken Sie im Tab **Home** auf **Wizard**.
2. Klicken Sie unter „What would you like to do?“ auf **Backup**.
3. Klicken Sie auf **Next**.

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Seite Welcome to RcloneView des Wizard mit sechs Aufgaben: Mount, Secure Your Cloud (Crypt), Backup, Sync, Compare und Browse, dazu Demo-Chips und eine Schaltfläche All demos" class="img-large img-center" />

Sie sehen jetzt **Select Cloud Provider**. Der Chip **Demo** auf der Backup-Karte öffnet eine [Vorführung dieser Aufgabe](https://rcloneview.com/demo/backup-demo) in Ihrem Browser.

## Schritt 2 — Die Cloud für das Backup wählen

1. Klicken Sie auf **Google Drive** oder **Microsoft OneDrive**, oder geben Sie einen Namen in **Search Provider** ein.
2. Klicken Sie auf **Next**.
3. Geben Sie der Verbindung einen kurzen Namen, etwa `my-google-drive`. So erscheint die Cloud überall in RcloneView. rclone nennt eine solche Verbindung „Remote“.

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Schritt Select Cloud Provider des Wizard mit Suchfeld, Kategorie-Tabs und Anbieterkarten wie Google Drive, Microsoft OneDrive und Dropbox sowie dem Link Skip remote setup" class="img-large img-center" />

Haben Sie Ihre Cloud schon früher verbunden, klicken Sie stattdessen auf **Skip remote setup** und gehen Sie zu Schritt 4.

## Schritt 3 — Anmelden und vom Wizard prüfen lassen

1. Gehen Sie weiter. Ihr Browser öffnet die Anmeldeseite von Google oder Microsoft.
2. Melden Sie sich mit dem Konto an, in dem das Backup liegen soll, und erlauben Sie den Zugriff.
3. Kehren Sie zu RcloneView zurück. Der Wizard testet die Verbindung.

Sie sehen jetzt, dass die Prüfungen bestanden sind: verbinden, authentifizieren und den obersten Ordner auflisten. Ihr Passwort geben Sie auf der Seite des Anbieters ein, nicht in RcloneView. Mehr dazu: [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Schritt 4 — Quelle und Ziel wählen

1. **Quelle:** Wählen Sie Ihre lokale Festplatte und öffnen Sie den Ordner, den Sie sichern möchten, zum Beispiel `Documents/Taxes`.
2. Klicken Sie auf **Next**.
3. **Ziel:** Wählen Sie die Cloud, die Sie gerade verbunden haben.
4. Öffnen Sie den Ordner, der die Kopie aufnehmen soll, oder legen Sie dort einen an, zum Beispiel `Backup/Taxes`.
5. Klicken Sie auf **Next**.

Jetzt sollte Ihr Computer die Quelle und die Cloud das Ziel sein. Prüfen Sie das zweimal: Sind beide vertauscht, läuft die Kopie in die falsche Richtung.

Verwenden Sie für jede Quelle einen eigenen Zielordner. rclone kopiert [den Inhalt des Quellordners](https://rclone.org/commands/rclone_copy/), nicht den Ordner selbst, deshalb würden sich zwei Backups mit demselben Ziel vermischen.

Die nächste Seite bietet Filter für Dateigröße, Alter und Ordnertiefe. Lassen Sie die Standardwerte und klicken Sie auf **Next**.

## Schritt 5 — Die Vorschau lesen

Der Wizard führt jetzt einen echten Dry run aus. Er listet auf, was er kopieren würde; noch hat nichts Ihren Computer verlassen. Achten Sie auf drei Dinge:

- **Die zu kopierenden Dateien.** Sind es ungefähr so viele, wie Sie erwartet haben?
- **Die zu löschenden Dateien.** Bei einem Backup sollte hier 0 stehen.
- **Die Namen.** Erkennen Sie sie, oder ist es der falsche Ordner?

Stimmt etwas nicht, gehen Sie mit **Back** zurück und korrigieren Sie den Ordner. Sie können die Vorschau auch abbrechen, während sie läuft.

## Schritt 6 — Das Backup ausführen

1. Klicken Sie auf **Execute**.
2. Verfolgen Sie den Fortschritt im Tab **Transfer** unten im Hauptfenster.

Sie sehen jetzt, wie Ihre Dateien beim Eintreffen gezählt werden. Der Wizard hat Ihre Angaben außerdem als Job im **Job Manager** gespeichert, sodass Sie diese Seiten für diesen Ordner nicht noch einmal durchgehen müssen.

## Prüfen, ob es geklappt hat

1. Öffnen Sie in einem Explorer-Bereich mit **+** einen neuen Tab und wählen Sie Ihre Cloud.
2. Gehen Sie zu `Backup/Taxes`. Öffnen Sie im anderen Bereich den Quellordner.
3. Vergleichen Sie die Fußzeilen: Dateianzahl und Gesamtgröße sollten übereinstimmen. Sie erfassen nur eine Ordnerebene; prüfen Sie Unterordner daher in beiden Bereichen per Rechtsklick > **Get Size**.
4. Klicken Sie mit der rechten Maustaste auf eine Datei im Cloud-Ordner, wählen Sie **Download** und öffnen Sie sie.

Lagen am Ziel bereits andere Dateien, ist die Anzahl dort höher. Backup lässt diese unangetastet.

<RvCta title="Schließen Sie Ihr erstes Backup heute ab" subtitle="Der RcloneView Wizard verbindet Ihre Cloud, zeigt, was kopiert wird, und speichert das Backup als Job, den Sie erneut ausführen können." bullets={["Anmeldung im Browser für Google Drive und OneDrive", "Vorschau, bevor etwas kopiert wird", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiter gehen

### Nächste Woche erneut ausführen

1. Klicken Sie im Tab **Home** auf **Job Manager** und wählen Sie den Job aus.
2. Klicken Sie auf **Dry run** und lesen Sie die Zusammenfassung.
3. Klicken Sie in der Vorschau auf **Run**, um genau diesen Job zu starten.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry-run-Zusammenfassung im Sync-Dialog mit 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred sowie See details, Cancel und Run" class="img-large img-center" />

Der Screenshot zeigt diese Zusammenfassung im Sync-Dialog mit einer anderen Cloud. Unveränderte Dateien werden übersprungen, ein erneuter Lauf kopiert also nur Neues oder Bearbeitetes. Mehr in [Jobs ausführen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

### Von selbst laufen lassen

Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt den Job für Sie aus:

1. Wählen Sie im **Job Manager** den Job aus und klicken Sie auf **Edit Job**.
2. Gehen Sie zu **Step 4: Scheduling** und stellen Sie im Modus **Simple** einen täglichen oder wöchentlichen Lauf ein.
3. Klicken Sie auf **Simulate**, um die nächsten Laufzeiten zu sehen, dann auf **Save**.

Sie sehen den nächsten Lauf jetzt unter **Upcoming Schedule**. RcloneView muss zu diesem Zeitpunkt laufen: siehe [Jobs planen und automatisch ausführen](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

**Edit Job** bietet unter **Advanced Settings** auch **Keep old versions** (PLUS). Bearbeiten Sie eine Datei, ersetzt das nächste Backup die ältere Kopie in der Cloud. Ist diese Option an, wird die ältere Kopie zuerst in einen datierten Ordner verschoben.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Die Anmeldung wird abgeschlossen, aber die Verbindungsprüfung schlägt fehl | Sie haben sich mit einem anderen Konto angemeldet oder den Zugriff nicht erlaubt | Mit **Back** zurückgehen und mit dem richtigen Konto erneut anmelden |
| Der Wizard akzeptiert den Verbindungsnamen nicht | Ein Remote mit diesem Namen existiert bereits | Einen neuen Namen eingeben oder mit **Skip remote setup** das vorhandene verwenden |
| Documents, Desktop oder Downloads wirken auf einem Mac leer | macOS hat RcloneView keinen Zugriff auf diese Ordner gegeben | [Lokale Ordner auf dem Mac nicht sichtbar](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac) befolgen, dann RcloneView neu starten |
| Google Drive ist langsam oder schlägt mit Fehler 403 fehl | Das Remote nutzt die gemeinsame Client-ID von rclone, die sich viele teilen | Später in **Edit Remote** eine eigene hinzufügen: [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| Die Vorschau listet weit mehr auf als erwartet | Die Quelle liegt eine Ordnerebene zu hoch | Mit **Back** zurückgehen und genau den richtigen Ordner öffnen |

Die Zeile zur Client-ID ist wichtig, wenn Sie bei Google Drive bleiben möchten. Der Autor von rclone [schrieb im November 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28), dass Google die gemeinsame ID ab dem 1. April 2027 stark drosseln wird.

## FAQ

**Hat rclone nicht eine eigene GUI?** Ja. Der Befehl [`rclone gui`](https://rclone.org/gui/) öffnet eine Webseite in Ihrem Browser, und Sie lassen das Terminalfenster geöffnet, solange Sie sie nutzen. RcloneView ist eine unabhängige, auf rclone aufbauende Desktop-App mit diesem Wizard und gespeicherten Jobs im eigenen Fenster.

**Soll ich Backup oder Sync wählen?** Backup. Sync gleicht das Ziel an die Quelle an, und dazu gehört auch, dort Dateien zu löschen. Siehe [Copy, Sync oder Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview).

**Kann mir der Wizard auch ein Cloud-Laufwerk einrichten, das beim Start geöffnet wird?** Ja. Wählen Sie stattdessen **Mount**. Das Einbinden ist kostenlos, und der Schalter **Auto mount** (PLUS) in diesem Schritt verbindet das Laufwerk erneut, wenn RcloneView startet.

## Was kostenlos ist und was PLUS braucht

- Der Wizard mit allen sechs Aufgaben und den Demos: kostenlos.
- Dry run und **Run** aus der Vorschau: kostenlos.
- Gespeicherte Jobs, die Sie von Hand starten, und Job History: kostenlos.
- Job Scheduling, Keep old versions und Auto mount: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sie haben einen Ordner in der Cloud und einen Job, der das wiederholen kann. Fügen Sie den nächsten Ordner mit dem Wizard hinzu, oder richten Sie ihn im Job-Fenster ein: [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [rclone-Forum: rclone benutzerfreundlicher machen](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [rclone-Forum: Google-Drive-Nutzer müssen handeln](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Jobs planen und automatisch ausführen](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy, Sync oder Move: Was löscht Dateien? (Grundlagen des Cloud-Backups)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud, vom Desktop aus eingerichtet](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Eigene Google-Drive-Client-ID für rclone erstellen — Schritt für Schritt (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
