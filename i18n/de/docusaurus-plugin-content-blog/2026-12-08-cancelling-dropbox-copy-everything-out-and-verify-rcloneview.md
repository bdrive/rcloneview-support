---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "Dropbox kündigen? Erst alles herauskopieren und prüfen, dass nichts fehlt"
authors:
  - robin
description: "Dropbox kündigen? Kopieren Sie mit RcloneView jeden Ordner zu Google Drive oder OneDrive und belegen Sie mit dem kostenlosen Folder Compare, dass nichts fehlt, bevor Sie das Konto schließen."
keywords:
  - "Dropbox kündigen erst alles kopieren und prüfen dass nichts fehlt"
  - "alle Dropbox-Dateien vor der Kündigung kopieren"
  - "Dropbox vor der Kündigung zu Google Drive verschieben"
  - "Dropbox zu OneDrive für kleine Unternehmen"
  - "Dropbox-Migration auf fehlende Dateien prüfen"
  - "Dropbox- und Google-Drive-Ordner vergleichen"
  - "rclone copy Dropbox GUI"
  - "Dropbox verlassen ohne Dateien zu verlieren"
  - "Checkliste Dropbox-Export"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dropbox kündigen? Erst alles herauskopieren und prüfen, dass nichts fehlt

:::tip[Kurze Antwort]

- Kopieren Sie Ihre gesamte Dropbox mit einem Copy-Job zu Google Drive oder OneDrive und führen Sie dann Folder Compare für beide Ordner aus. Zeigt die Zusammenfassung **Left Only 0** und **Different 0**, ist alles angekommen.
- 6 Schritte, kein Terminal: beide Clouds verbinden, Copy-Job anlegen, Vorschau, ausführen, vergleichen, Lücken schließen.
- Remotes, der Copy-Job, Dry Run, Folder Compare und Job History sind kostenlos. Ordner aus dem Vergleich ausschließen erfordert Compare & Filter (PLUS); ein nächtlicher Neustart bis zur Umstellung erfordert Job Scheduling (PLUS).

:::

Sie führen ein kleines Büro, die Dropbox-Verlängerung steht an, und das Team arbeitet bereits in Google Workspace oder Microsoft 365. Niemand im Team ist für IT zuständig, und die eigentliche Sorge ist nicht das Kopieren selbst, sondern drei Monate später festzustellen, dass ein Kundenordner nie angekommen ist.

<!-- truncate -->

## Bevor Sie beginnen

- **RcloneView 1.7 oder neuer** auf einem Windows-, macOS- oder Linux-Computer. Die Dateien laufen Dropbox → dieser Computer → neue Cloud, also lassen Sie ihn während des Kopierens wach und online.
- **Die Dropbox-Anmeldung** des Kontos, dem die Dateien gehören, und die Anmeldung für das Ziel (Google Drive oder OneDrive).
- **Ein Zielordner** in der neuen Cloud, zum Beispiel `Dropbox-Archive` auf oberster Ebene von Google Drive. Liegt die Kopie in einem eigenen Ordner, bleibt die Prüfung in Schritt 5 übersichtlich.
- **Zeit.** Beginnen Sie mindestens eine Woche vor dem Verlängerungsdatum: Ein großes Konto kann Stunden oder Tage dauern, und Sie brauchen Spielraum zum erneuten Ausführen und Prüfen.

## Schritt 1 — Dropbox und die neue Cloud verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **+ New Remote**.
2. Wählen Sie auf der Registerkarte **Provider** **Dropbox** aus. Geben Sie einen Remote-Namen wie `OfficeDropbox` ein. Für ein privates oder Standardkonto sind keine Optionen nötig.
3. Gehen Sie zum Schritt **Save** und klicken Sie auf **Save**. Ein Browserfenster öffnet sich: Melden Sie sich bei Dropbox an und erlauben Sie den Zugriff.
4. Wiederholen Sie das für das Ziel: **Google Drive** (Name `OfficeGDrive`) oder **Microsoft OneDrive**.

Jetzt sehen Sie beide Remotes im **Remote Manager**, und jedes öffnet sich in einem Explorer-Bereich. Wenn Sie Dropbox for Business nutzen, setzen Sie `dropbox_business` unter **Advanced Options** auf der Registerkarte **Options** auf `true`, wie es der [Auto-Login-Leitfaden](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) zeigt.

## Schritt 2 — Einen Copy-Job von Dropbox zum Archivordner anlegen

Verwenden Sie **Copy**, nicht **Sync**. Copy fügt im Ziel nur Dateien hinzu und aktualisiert sie. Das ist während des Übergangs wichtig: Räumt jemand am Abend vor der Umstellung Dropbox auf, würde ein Sync diese Löschungen in Ihr Archiv übernehmen.

1. Öffnen Sie `OfficeDropbox` im linken Bereich und `OfficeGDrive:Dropbox-Archive` im rechten.
2. Klicken Sie auf der Registerkarte **Home** auf **Copy**. Der Job-Dialog öffnet sich bei **Configure Storage** mit beiden Ordnern ausgefüllt.
3. Prüfen Sie Quelle (das Dropbox-Stammverzeichnis oder der Teamordner, den Sie verlassen) und Ziel.
4. Geben Sie einen **Job Name** nur mit Buchstaben, Ziffern, `-` oder `_` ein, zum Beispiel `dropbox-exit`.
5. Klicken Sie auf **Next**. Lassen Sie unter **Advanced Settings** beim ersten Lauf die Standardwerte. Klicken Sie mit **Next** an **Filtering Settings** vorbei und dann auf **Save to Jobs**.

Jetzt sehen Sie `dropbox-exit` im **Job Manager**. Der Leitfaden [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) erklärt jedes Feld auf diesen Seiten.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView-Job-Dialog unter Windows im Schritt Configure Storage, mit Google Drive als Quelle, einem Alias-Remote als Ziel und der Richtungseinstellung samt Warnhinweis" class="img-large img-center" />

*Demo-Remotes abgebildet. Ihr Copy-Job nutzt dieselbe Seite Configure Storage, mit Dropbox links und Ihrem Archivordner rechts.*

## Schritt 3 — Mit Dry run prüfen, dann ausführen

1. Wählen Sie im **Job Manager** `dropbox-exit` aus und klicken Sie auf **Dry run**.
2. Lesen Sie die Vorschau: die Liste der Dateien, die kopiert würden. Ein Copy-Job listet nichts zum Löschen auf. Klicken Sie auf **See details**, wenn Sie die vollständige Dateiliste sehen möchten.
3. Wenn alles passt, klicken Sie in der Vorschau auf **Run**. Es wird genau der Job ausgeführt, den Sie geprüft haben.

Jetzt sehen Sie den Job auf der Registerkarte **Transfer**, mit Fortschritt, Dateianzahl und Größe. Wenn Sie zu Google Drive kopieren und der Job mit **Google Drive daily upload limit reached** stoppt, ist das Googles tägliches Upload-Limit (etwa 750 GB). Führen Sie den Job am nächsten Tag erneut aus: Bereits kopierte Dateien werden übersprungen.

## Schritt 4 — Das Ergebnis in der Job History lesen

1. Klicken Sie im **Job Manager** auf das Symbol **History** neben dem Job.
2. Prüfen Sie den letzten Lauf: **Status** sollte **Completed** sein, mit ausgefüllten Werten für **Files** und **Total Size**.
3. Öffnen Sie die Details des Laufs. **Changed Items** listet jede Datei mit ihrer Aktion auf. Achten Sie auf Zeilen mit **Failed**.

Der Status **Completed** bedeutet, dass der Job beendet wurde, nicht, dass jeder wichtige Ordner im Archiv ist. Das prüft der nächste Schritt.

## Schritt 5 — Dropbox mit dem Archiv vergleichen

Folder Compare ist kostenlos und prüft das Ergebnis von außen, statt dem Bericht des Jobs zu vertrauen.

1. Öffnen Sie `OfficeDropbox` links und `OfficeGDrive:Dropbox-Archive` rechts, auf derselben Ebene, die Sie kopiert haben.
2. Klicken Sie auf der Registerkarte **Home** auf **Compare**.
3. Warten Sie auf die Zusammenfassung **Comparison Completed**. Sie zählt die Dateien unter **Left Only**, **Right Only**, **Different** und **Identical**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView-Zusammenfassung Comparison Completed: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

So lesen Sie sie:

- **Left Only** = Dateien, die noch nur in Dropbox liegen. Diese Zahl muss 0 erreichen.
- **Different** = Die Datei existiert auf beiden Seiten, aber die Größe unterscheidet sich.
- **Right Only** = Dateien nur im Archiv. Das ist normal, wenn Sie dort selbst Dateien hinzugefügt haben.

Der Vergleich prüft Namen und Größen. Laut der [Übersichtstabelle](https://rclone.org/overview/) von rclone (Stand Dezember 2026) speichern Dropbox und Google Drive (oder OneDrive) unterschiedliche Hash-Typen, sodass ein Hash-Vergleich zwischen ihnen nichts zum Abgleichen hat.

Im Beispiel oben fehlen rechts noch 10 Dateien.

## Schritt 6 — Lücken schließen und erneut vergleichen

1. Klicken Sie in der Compare-Ansicht auf **Show left-only files** und **Show different files**, um alles auszublenden, was bereits übereinstimmt.
2. Wählen Sie die Dateien aus (Strg+Klick oder Umschalt+Klick) und klicken Sie auf **Copy →**, um sie ins Archiv zu kopieren. Kopierte Dateien werden als gleich markiert.
3. Führen Sie **Compare** erneut aus.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView-Compare-Ansicht mit drei Music-Dateien und den Dateien summer_010 bis summer_012 als Left Only mit grünen Pfeilen markiert, der Rest identisch" class="img-large img-center" />

Jetzt sehen Sie **Left Only 0** und **Different 0**. Bei vielen fehlenden Dateien ist es schneller, den Job `dropbox-exit` erneut auszuführen, als sie einzeln auszuwählen. Unter [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) finden Sie jede Schaltfläche dieser Ansicht.

<RvCta title="Dropbox mit Beweis verlassen, nicht mit Hoffnung" subtitle="RcloneView kopiert Ihre Dropbox mit einem Job zu Google Drive oder OneDrive und vergleicht dann beide Seiten, sodass Sie vor der Kündigung eine Null sehen." bullets={["Copy-Job mit Dry-Run-Vorschau, kostenlos", "Folder Compare zählt fehlende Dateien, kostenlos", "Ordner aus dem Vergleich ausschließen (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prüfen, ob es funktioniert hat

Bevor Sie kündigen, sollten Sie drei Dinge auf dem Bildschirm sehen:

1. **Job History**: Der letzte Lauf von `dropbox-exit` ist **Completed**, ohne **Failed**-Zeilen in **Changed Items**.
2. **Compare-Zusammenfassung**: **Left Only 0** und **Different 0** für die Ordner, die Sie verschoben haben.
3. **Stichprobe**: Öffnen Sie einige Dateien im Archiv aus einem Explorer-Bereich, besonders aktuelle und große.

Führen Sie Job und Vergleich am Tag der Umstellung ein letztes Mal aus, nachdem das Team aufgehört hat, in Dropbox zu speichern. Spätere Läufe kopieren nur neue und geänderte Dateien, daher ist dieser letzte Durchgang kurz.

## Weiterführend

Manche Ordner lassen Sie bewusst zurück: einen alten persönlichen Ordner, einen Ablagebereich. Sie erscheinen in jedem Vergleich als **Left Only**. Mit Compare & Filter (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) schließen Sie sie aus, sodass die Zusammenfassung nur zählt, was Sie verschieben wollten:

1. Klicken Sie im Compare-Bildschirm auf das Symbol **Filter**.
2. Geben Sie die Ordnerregel ein, zum Beispiel `Old-Scratch/`, und klicken Sie auf **Add**. Sie erscheint in der Kategorie **Others**.
3. Haken Sie sie an, klicken Sie auf **OK** und führen Sie den Vergleich erneut aus.

Dauert der Übergang einige Wochen, kann Job Scheduling (PLUS) `dropbox-exit` jede Nacht erneut ausführen, sodass das Archiv bis zur Umstellung aktuell bleibt: Bearbeiten Sie den Job, gehen Sie zum Schritt **Scheduling**, wählen Sie **Simple** und **Every day** und klicken Sie auf **Simulate**, um die Zeiten zu prüfen. RcloneView muss laufen, damit ein geplanter Job startet.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| `too_many_requests`-Hinweise im Log und ein langsamer Job | Dropbox lehnt zu viele gleichzeitige Anfragen oder Schreibvorgänge ab, und rclone wartet 15 oder manchmal 300 Sekunden, bevor es weitermacht ([rclone-Dropbox-Dokumentation](https://rclone.org/dropbox/)) | Senken Sie **Number of file transfers** unter **Advanced Settings** und führen Sie den Job erneut aus. Siehe [Dropbox-Ratenlimit-Fehler beheben](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Dropbox-Paper-Dokumente erscheinen als **Different** oder kommen als `.html` / `.md` an | rclone exportiert Paper-Dokumente in einem anderen Format (`--dropbox-export-formats`, Standard `html,md`) | Erwartet. Öffnen Sie die exportierten Dateien, um zu prüfen, dass der Inhalt da ist |
| Mit Ihnen geteilte Dateien fehlen | Einzeln mit Ihnen geteilte Dateien liegen nicht in Ihren eigenen Ordnern; rclone erreicht sie nur im schreibgeschützten Modus `shared_files` | Bitten Sie den Eigentümer um die Dateien oder fügen Sie den geteilten Ordner vor dem Kopieren zu Ihrer Dropbox hinzu |
| **Google Drive daily upload limit reached** | Googles tägliches Upload-Limit auf dem Ziel | Führen Sie den Job am nächsten Tag erneut aus; kopierte Dateien werden übersprungen |
| Der Job ist **Errored** | Einige Dateien sind fehlgeschlagen (Netzwerk, während des Kopierens umbenannt) | Öffnen Sie **Changed Items**, führen Sie den Job erneut aus und vergleichen Sie erneut |

## FAQ

**Muss die Dropbox-Desktop-App installiert sein?** Nein. RcloneView meldet sich über den Browser bei Dropbox an und liest die Dateien direkt aus der Cloud, sodass zuvor nichts auf Ihre Festplatte synchronisiert werden muss.

**Kann ich zusätzlich eine Kopie auf einer externen Festplatte behalten?** Ja. **Add Destination** auf der Seite **Configure Storage** gibt dem Copy-Job ein zweites Ziel (kostenlos). Vergleichen Sie jedes Ziel separat mit Dropbox.

## Was kostenlos ist und was PLUS braucht

- Dropbox-, Google-Drive- und OneDrive-Remotes: kostenlos.
- Copy-Job, Dry Run und Job History: kostenlos.
- Folder Compare und das Kopieren fehlender Dateien daraus: kostenlos.
- Compare & Filter (Ordner aus dem Vergleich ausschließen): PLUS.
- Job Scheduling (nächtliche Läufe bis zur Umstellung): PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald der Vergleich null zeigt, schicken Sie das Team zum neuen Ordner und halten Sie das Archiv eine Weile schreibgeschützt. Wenn Sie zusätzlich eine zweite, unabhängige Kopie möchten, zeigt [Cloud-Dateiintegrität prüfen](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview), wie Sie sie auf dieselbe Weise vergleichen.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: Dropbox-Backend](https://rclone.org/dropbox/) · [rclone: Übersicht der Cloud-Speichersysteme](https://rclone.org/overview/)

---

**Verwandte Anleitungen:**

- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Dropbox-Ratenlimit- und API-Fehler beheben](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [Cloud-Dateiintegrität prüfen](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Dropbox Business zu Google Workspace migrieren](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
