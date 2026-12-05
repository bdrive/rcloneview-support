---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "Google-Speicher voll? Drive-Dateien in eine andere Cloud verschieben und nicht mehr für mehr Speicher zahlen — kopieren, prüfen, dann löschen"
authors:
  - jay
description: "Google-Speicher voll? Verschieben Sie Google-Drive-Dateien mit RcloneView zu OneDrive oder pCloud: von Cloud zu Cloud kopieren, mit Folder Compare prüfen und dann sicher Platz schaffen."
keywords:
  - "Google-Speicher voll? Drive-Dateien in eine andere Cloud verschieben und nicht mehr für mehr Speicher zahlen"
  - Google-Drive-Dateien zu OneDrive verschieben
  - Google Drive zu pCloud verschieben
  - Google-Speicher freigeben ohne Upgrade
  - Google Drive Speicher voll was tun
  - Google Drive ohne Download in eine andere Cloud kopieren
  - Cloud-Übertragung vor dem Löschen prüfen
  - Google Drive 15 GB geteilt mit Gmail und Photos
  - RcloneView Google Drive Migration
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google-Speicher voll? Drive-Dateien in eine andere Cloud verschieben und nicht mehr für mehr Speicher zahlen — kopieren, prüfen, dann löschen

:::tip[Kurze Antwort]

- Kopieren Sie Ihre großen Google-Drive-Ordner direkt in eine Cloud, die Sie bereits haben (OneDrive, pCloud, …), bestätigen Sie mit Folder Compare, dass nichts fehlt, löschen Sie sie dann aus Drive und leeren Sie den Drive-Papierkorb.
- Sieben Schritte in RcloneView, ohne Terminal und ohne vorherigen Download auf Ihre eigene Festplatte. Sie brauchen das Konto der neuen Cloud und genug freien Platz dort.
- Explorer, Copy-Jobs, Dry Run, Folder Compare und Job History sind kostenlos. Eine geplante Nachkopie ist Job Scheduling (PLUS).

:::

Das Banner „Ihr Speicherplatz ist fast voll" verfolgt Sie inzwischen von Gmail bis Drive. Sie zahlen bereits anderswo für Speicherplatz, ein OneDrive aus Microsoft 365 oder ein pCloud-Konto, und füllen lieber diesen, als noch einen Google-Tarif hinzuzufügen. Der sichere Weg: Drive-Dateien hinüberschieben und nachweisen, dass jede einzelne angekommen ist, bevor irgendetwas gelöscht wird.

<!-- truncate -->

## Bevor Sie beginnen

- **Wissen, was zählt.** Stand Dezember 2026 teilen sich laut Google Gmail, Google Drive und Google Photos den Speicher jedes Kontos (bis zu 15 GB im kostenlosen Tarif) ([Google One-Hilfe](https://support.google.com/googleone/answer/9312312)). Dieser Beitrag verschiebt **Drive-Dateien**. Photos und Gmail brauchen ihre eigene Bereinigung.
- **Google Photos gehört nicht dazu.** RcloneView kann die vorhandene Photos-Mediathek nicht lesen (Googles API zeigt einer Drittanbieter-App nur die Elemente, die sie selbst hochgeladen hat, und ein Google-Photos-Remote braucht Ihre eigene OAuth client ID). Um Fotos zu exportieren, verwenden Sie Google Takeout; siehe [Google Photos auf eine externe Festplatte oder ein NAS sichern](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).
- **Das Zielkonto**: OneDrive oder pCloud, mit mehr freiem Platz als die Ordner, die Sie verschieben wollen.
- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux.
- **Zeit**: etwa 15 Minuten Einrichtung. Die Kopie selbst läuft zwischen den beiden Clouds und dauert so lange, wie Ihre Daten es erfordern.

Ein realistischer Fall: eine freiberufliche Designerin bei 14,6 GB von 15 GB, mit 9 GB abgeschlossener Kundenprojekte in `Drive/Clients/Archive`. Diese Projekte gehen zu pCloud; die laufende Arbeit bleibt in Drive.

## Schritt 1 — Die Ordner finden, die den Platz belegen

1. Öffnen Sie (im Browser) die Speicherseite von Google Drive, um zu sehen, wie viel auf Drive und wie viel auf Gmail oder Photos entfällt.
2. Öffnen Sie in RcloneView Ihr Google-Drive-Remote in einem Explorer-Bereich (Schritt 2 verbindet es, falls noch nicht geschehen).
3. Klicken Sie mit der rechten Maustaste auf einen groß wirkenden Ordner und wählen Sie **Get Size**.

Jetzt sehen Sie die Gesamtgröße dieses Ordners. Wiederholen Sie das für die Ordner der obersten Ebene und notieren Sie die zwei oder drei größten. Diese verschieben Sie.

## Schritt 2 — Google Drive und die neue Cloud verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote**, wählen Sie **Google Drive**, geben Sie einen **Remote name** wie `gdrive` ein und klicken Sie auf **Add Remote**. Ihr Browser öffnet die Google-Anmeldung; erlauben Sie den Zugriff.
2. Wiederholen Sie das für das Ziel: Wählen Sie **Microsoft OneDrive** oder **pCloud**. Beide melden sich ebenfalls über den Browser an.

Die Schritt-für-Schritt-Version mit Bildschirmfotos finden Sie in [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login). Wenn das Google-Drive-Formular einen Hinweis zur gemeinsam genutzten client ID zeigt, funktioniert das Remote trotzdem; bei großen Verschiebungen vermeidet [Ihre eigene client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) langsame Auflistungen und 403-Fehler.

Jetzt sehen Sie beide Remotes als Karten in einem leeren Explorer-Bereich.

## Schritt 3 — Beide Clouds nebeneinander öffnen

1. Klicken Sie im linken Bereich auf **+** in der Kopfzeile des Bereichs und wählen Sie Ihr Google-Drive-Remote.
2. Klicken Sie im rechten Bereich auf **+** und wählen Sie das Ziel-Remote.
3. Klicken Sie im rechten Bereich mit der rechten Maustaste, wählen Sie **New Folder**, nennen Sie ihn `From-Google-Drive` und öffnen Sie ihn.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Zwei Explorer-Bereiche: links die Stammordner von Google Drive, rechts die Stammordner eines zweiten Cloud-Remotes" class="img-large img-center" />

Das Bildschirmfoto verwendet ein anderes Ziel-Remote; OneDrive oder pCloud sehen genauso aus. Die Pfadleiste des rechten Bereichs zeigt den freien Platz des Ziels („`{free} free`"); vergleichen Sie ihn mit Schritt 1.

Jetzt sehen Sie links Google Drive und rechts den leeren Ordner `From-Google-Drive`.

## Schritt 4 — Einen Copy-Job einrichten, keinen Sync

Warum Copy: Eine einseitige **Sync** gleicht das Ziel an die Quelle an, sodass ein erneuter Lauf nach Schritt 7 die verschobenen Dateien auch aus der neuen Cloud löschen würde. **Copy** löscht am Ziel nie etwas.

1. Wählen Sie im linken Bereich den zu verschiebenden Ordner (zum Beispiel `Clients/Archive`). Bleiben Sie im rechten Bereich in `From-Google-Drive`.
2. Klicken Sie auf der Registerkarte **Home** auf **Copy**. Der Schritt **Configure Storage** öffnet sich mit beiden ausgefüllten Pfaden.
3. Geben Sie einen **Job name** aus Buchstaben, Ziffern, `-` oder `_` ein, zum Beispiel `gdrive-archive-to-pcloud`.
4. Klicken Sie sich mit **Next** durch **Advanced Settings** und **Filtering Settings**; die Standardwerte passen für diese Verschiebung.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Schritt Configure Storage des Job-Dialogs mit Google Drive als Quelle und einem zweiten Cloud-Remote als Ziel, mit Richtungs- und Warnhinweisen" class="img-large img-center" />

Das Bildschirmfoto zeigt denselben Schritt **Configure Storage**, geöffnet über **Sync**; der Copy-Dialog hat dasselbe Layout. Google Docs, Sheets und Slides sind keine gewöhnlichen Dateien: rclone exportiert sie standardmäßig als `.docx`, `.xlsx` und `.pptx` ([rclone-Dokumentation zu Google Drive](https://rclone.org/drive/#import-export-of-google-documents)).

Jetzt sehen Sie die Einstellungen des Jobs, bereit zum Start.

## Schritt 5 — Mit Dry Run vorab prüfen, dann ausführen

1. Klicken Sie auf **Dry run**. Noch wird nichts kopiert; RcloneView listet auf, was übertragen und gelöscht würde.
2. Prüfen Sie die Zusammenfassung: Die übertragene Größe sollte nahe an der Größe aus Schritt 1 liegen, und es sollte **0 files deleted** dastehen.
3. Klicken Sie in der Vorschau auf **Run**. Es wird genau der Job ausgeführt, den Sie geprüft haben.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry-run-Ergebnis mit der zu übertragenden Größe, 0 files deleted, einer Dateianzahl von 10/10 sowie den Schaltflächen Run und Cancel" class="img-large img-center" />

Jetzt sehen Sie den Job unten auf der Registerkarte **Transfer** mit Fortschritt, Geschwindigkeit und Dateianzahl. Die Kopie läuft von Cloud zu Cloud; Ihre eigene Festplatte bleibt außen vor. Um den Job für später aufzubewahren, klicken Sie im Dialog auf **Save to Jobs** und führen ihn erneut über **Job Manager** aus. Mehr dazu: [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

## Schritt 6 — Prüfen, ob es funktioniert hat

Tun Sie das, bevor Sie auch nur eine Datei löschen.

1. Lassen Sie links den Google-Drive-Ordner und rechts den kopierten Ordner geöffnet.
2. Klicken Sie auf der Registerkarte **Home** auf **Compare**.
3. Lesen Sie die Zusammenfassung **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Zusammenfassung Comparison Completed mit Left Only 10, Right Only 0, Different 0 und Identical 27" class="img-large img-center" />

Das Ziel ist **Left Only 0**. Im Bildschirmfoto gibt es 10 Dateien links, aber nicht rechts: Sie sind nicht angekommen. Klicken Sie auf **Show left-only files**, um sie aufzulisten, wählen Sie sie aus und klicken Sie auf **Copy →**. Kopierte Dateien werden zu **equal**. Führen Sie Compare dann erneut aus.

Öffnen Sie außerdem die **Job History** des Jobs: Der Status sollte **Completed** sein, nicht **Errored**, und **Changed Items** listet jede übertragene Datei auf. Die vollständige Compare-Anleitung finden Sie in [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

<RvCta title="Drive in Ihre andere Cloud kopieren und prüfen" subtitle="RcloneView kopiert Google-Drive-Ordner direkt zu OneDrive oder pCloud und zeigt in Folder Compare, welche Dateien nicht angekommen sind." bullets={["Dry Run, bevor etwas verschoben wird", "Nur links vorhandene Dateien in Compare aufgelistet", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Schritt 7 — Aus Drive löschen und den Papierkorb leeren

1. Klicken Sie im linken Bereich mit der rechten Maustaste auf den verschobenen Ordner, wählen Sie **Delete** und bestätigen Sie. Oder löschen Sie ihn auf der Google-Drive-Website.
2. Öffnen Sie Google Drive im Browser und leeren Sie den Papierkorb. rclone verschiebt gelöschte Drive-Dateien standardmäßig in den Papierkorb ([rclone-Dokumentation](https://rclone.org/drive/#deleting-files)), und Google nennt das Leeren des Papierkorbs als kurzfristige Lösung für ein volles Konto ([Google Drive-Hilfe](https://support.google.com/drive/answer/6374270)).

Jetzt sehen Sie den freigegebenen Platz auf Googles Speicherseite; laut Google wird der Wert nach kurzer Zeit aktualisiert.

## Weiterführend

- **Während des Wechsels aktuell halten.** Wenn Sie noch einige Wochen in den Drive-Ordner speichern, führt Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) denselben Copy-Job täglich aus, eingerichtet im Schritt **Scheduling**. Siehe [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Einen Ordner von der Prüfung ausnehmen.** Wenn Sie bewusst einen Unterordner in Drive behalten, schließt Folder Compare with Filter (PLUS) ihn aus, sodass die Zusammenfassung nur die verschobenen Dateien zählt.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Das Auflisten von Google Drive ist langsam, oder der Job stoppt mit **403**-Fehlern | Das Remote verwendet die gemeinsam genutzte client ID von rclone | Eigene client ID erstellen: [Schritt-für-Schritt-Beitrag](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Google-Docs-Dateien erscheinen unter **Show different files** | rclone kann die Größe eines Google-Dokuments vor dem Export nicht kennen ([rclone-Dokumentation](https://rclone.org/drive/#limitations-of-google-docs)) | Öffnen Sie einige der kopierten `.docx`- / `.xlsx`-Dateien am Ziel, um zu bestätigen, dass sie vollständig sind |
| Der Speicher ist nach dem Löschen immer noch voll | Die Dateien liegen im Drive-Papierkorb, oder Gmail und Photos belegen den Rest | Papierkorb leeren; Aufschlüsselung auf Googles Speicherseite prüfen |
| Dateien, die andere mit Ihnen geteilt haben, wurden nicht kopiert | Sie liegen unter „Für mich freigegeben", nicht in „Meine Ablage", und zählen zum Speicher des Eigentümers, nicht zu Ihrem | Nichts freizugeben; kopieren Sie sie, wenn Sie eine eigene Kopie möchten |
| Der Job stoppt mittendrin mit Fehlern am Ziel | Am Ziel ist der Platz ausgegangen | Vergleichen Sie den Wert „`{free} free`" mit Schritt 1; verschieben Sie einen Ordner nach dem anderen |

## FAQ

**Kann ich Google Photos auf dieselbe Weise verschieben?** Nein. Verwenden Sie für die vorhandene Mediathek Google Takeout und kopieren Sie dann den Export: [Google Photos auf eine externe Festplatte oder ein NAS sichern](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

**Was, wenn ich das Konto einfach über dem Limit lasse?** Stand Dezember 2026 sagt Google, dass Sie bei überschrittenem Kontingent nicht in Drive hochladen und keine Gmail-Nachrichten senden oder empfangen können und dass Inhalte nach zwei Jahren über dem Kontingent gelöscht werden können ([Google One-Hilfe](https://support.google.com/googleone/answer/9312312)).

## Was kostenlos ist und was PLUS braucht

- Explorer, New Remote und Get Size: kostenlos.
- Manuell ausgeführte Copy-Jobs, Dry Run und Job History: kostenlos.
- Folder Compare: kostenlos. Folder Compare with Filter: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn der Platz zurück ist, entscheiden Sie, was in Drive bleibt und was in der neuen Cloud liegt. Ist die neue Cloud OneDrive, behandelt [So migrieren Sie von Google Drive zu OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) den Umzug des restlichen Kontos.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [Google One-Hilfe: So funktioniert Ihr Google-Speicher](https://support.google.com/googleone/answer/9312312) · [Google Drive-Hilfe: Speicherplatz verwalten](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Eigene Google-Drive-client-ID für rclone erstellen — Schritt für Schritt (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Google Drive zu pCloud migrieren — Dateien mit RcloneView übertragen](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Dry-Run-Vorschau — Cloud-Synchronisation in RcloneView testen, bevor Änderungen übernommen werden](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
