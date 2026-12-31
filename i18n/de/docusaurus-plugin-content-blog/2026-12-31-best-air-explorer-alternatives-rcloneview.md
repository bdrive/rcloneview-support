---
slug: best-air-explorer-alternatives-rcloneview
title: "Air-Explorer-Alternativen: Alle Ihre Clouds unter Windows, Mac und Linux verwalten"
authors:
  - casey
description: "Air-Explorer-Alternativen im Vergleich nach Plattform, Clouds und kostenloser Nutzung, dazu ein RcloneView-Ablauf in fünf Schritten für Kundendateien in Google Drive, OneDrive und MEGA."
keywords:
  - 'Air-Explorer-Alternativen: Alle Ihre Clouds unter Windows, Mac und Linux verwalten'
  - 'Air Explorer Alternative'
  - 'Air Explorer Alternative für Linux'
  - 'Multi-Cloud-Dateimanager'
  - 'Google Drive OneDrive und MEGA in einer App verwalten'
  - 'Dateien von Google Drive nach MEGA kopieren'
  - 'Cloud-Dateimanager für Freiberufler'
  - 'rclone GUI'
  - 'Google Drive mit MEGA synchronisieren'
tags:
  - RcloneView
  - comparison
  - multi-cloud
  - google-drive
  - mega
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Air-Explorer-Alternativen: Alle Ihre Clouds unter Windows, Mac und Linux verwalten

:::tip[Kurze Antwort]

- Bleiben Sie bei Air Explorer, wenn Sie unter Windows oder auf einem Mac arbeiten und nur Dateien zwischen Clouds bewegen möchten.
- Wählen Sie RcloneView, wenn Sie in derselben App auch Linux, eingebundene Laufwerke und Ordnervergleich möchten. Wählen Sie MultCloud, wenn Übertragungen bei ausgeschaltetem Computer weiterlaufen müssen.
- In RcloneView sind Datei-Explorer, Einbinden, Einweg-Synchronisation und einfacher Folder Compare kostenlos. Für zeitgesteuerte Jobs brauchen Sie Job Scheduling (PLUS).

:::

Ein Kunde teilt einen Google-Drive-Ordner, ein anderer besteht auf OneDrive, und Ihr eigenes Archiv liegt in MEGA. Als Freiberufler können Sie es sich nicht aussuchen, also brauchen Sie ein Fenster für alle drei, egal an welchem Computer Sie an diesem Tag arbeiten. Dieser Beitrag vergleicht fünf Optionen und bringt dann einen Kundenordner von Anfang bis Ende durch RcloneView.

<!-- truncate -->

## Auf einen Blick

Die Angaben zu Air Explorer, Air Live Drive und ExpanDrive sind auf dem Stand von Juni 2026, die zu MultCloud und Insync auf dem Stand von Dezember 2026.

| | Hauptaufgabe | Läuft auf | Kostenmodell |
|---|---|---|---|
| **[Air Explorer](https://www.airexplorer.net)** | Überträgt Dateien zwischen Clouds | Schwerpunkt Windows, mit macOS-Version | Freemium, kostenpflichtige Pro-Version |
| **RcloneView** | Datei-Explorer, Einweg-Synchronisation, Folder Compare und Einbinden, über 90 Dienste | Windows, macOS, Linux | FREE-Lizenz ohne Werbung; einige Funktionen brauchen PLUS |
| **[MultCloud](https://www.multcloud.com)** | Übertragung und Synchronisation zwischen Clouds auf eigenen Servern | Webbasiert, keine Installation | Kostenlose Stufe mit monatlichem Datenkontingent |
| **[Insync](https://www.insynchq.com/pricing)** | Desktop-Synchronisation für Google Drive, OneDrive und Dropbox | Windows, macOS, Linux | Einmalzahlung pro Cloud-Konto im Desktop-Tarif |
| **[ExpanDrive](https://www.expandrive.com)** | Bindet Clouds als Laufwerke ein, mit gewissen Synchronisationsmöglichkeiten | Windows, macOS, Linux | Kostenlos für private Nutzung |

Für unser Beispiel fallen zwei Zeilen früh weg. Insync deckt drei Clouds ab, und MEGA gehört nicht dazu. ExpanDrive ist auf Laufwerke ausgelegt; prüfen Sie also zuerst, ob die Synchronisationsoptionen für wiederholte Kundenkopien reichen.

Wenn Sie Ihre Clouds als Laufwerksbuchstaben möchten, hat der Anbieter von Air Explorer dafür eine eigene App, [Air Live Drive](https://www.airlivedrive.com). Auch sie ist Freemium. In RcloneView ist das Einbinden enthalten.

## Wo Air Explorer stärker ist

- **Es konzentriert sich auf eine Aufgabe.** Air Explorer ist ein Übertragungsmanager. RcloneView bringt zusätzlich Laufwerke, Jobs, Vergleich und ein Terminal mit, also auch mehr Menüs zum Lernen.
- **Vielleicht ist es schon eingerichtet.** Wenn Sie unter Windows arbeiten, Ihre Konten verbunden sind und die kostenlose Version für Ihre Übertragungen reicht, bringt ein Wechsel wenig.

MultCloud hat eine andere Stärke: Übertragungen laufen auf dessen Servern und gehen auch bei ausgeschaltetem Gerät weiter. Bei RcloneView kopiert Ihr eigener Computer, er muss also eingeschaltet bleiben.

## Wo RcloneView passt

Das Szenario: Eine freiberufliche Person im Design arbeitet in einem `Clients`-Ordner auf Google Drive, hat einen Kunden auf OneDrive und bewahrt eine zweite Kopie von allem in MEGA auf.

### Schritt 1 — Ihre drei Clouds hinzufügen

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote** und wählen Sie **Google Drive**. Geben Sie einen **Remote name** ein, klicken Sie auf **Add Remote** und melden Sie sich im Browserfenster an, das sich öffnet.
2. Machen Sie dasselbe für **Microsoft OneDrive**.
3. Geben Sie bei **Mega** die E-Mail-Adresse des Kontos in **user** und das Passwort in **pass** ein und klicken Sie auf **Add Remote**.

Im **Remote Manager** sollten jetzt alle drei stehen. Zwei Google-Konten sind kein Problem: Fügen Sie jedes als eigenen Remote hinzu. Einzelheiten finden Sie in der [Anleitung zum Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) und in der [Mega-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/mega).

### Schritt 2 — Zwei Clouds nebeneinander öffnen

1. Klicken Sie im linken Bereich auf die Registerkarte **+** und wählen Sie Google Drive.
2. Klicken Sie im rechten Bereich auf **+** und wählen Sie MEGA.
3. Um gleichzeitig OneDrive zu sehen, öffnen Sie die Registerkarte **Settings** und erhöhen Sie **View count**. Bis zu vier Bereiche sind möglich.

Sie sollten jetzt beide Ordnerbäume sehen, oben jeweils mit dem freien Speicher der Cloud.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView unter Windows mit Google-Drive-Ordnern im linken und MEGA-Ordnern im rechten Bereich, jeweils mit Ordnerbaum und freiem Speicher" class="img-large img-center" />

### Schritt 3 — Dateien von einer Cloud in die andere ziehen

1. Wählen Sie die Dateien aus. Strg + Klick wählt einzelne Dateien, Umschalt + Klick einen Bereich.
2. Ziehen Sie sie in den anderen Bereich.
3. Prüfen Sie die Liste im Bestätigungsfenster und klicken Sie auf **OK**.

Auf der Registerkarte **Transfer** sollte jetzt der Kopiervorgang stehen.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Bestätigungsfenster von RcloneView mit der Frage Are you sure you want to copy 6 items to 2025 Summer, sechs aufgelisteten Fotos und aktiviertem Confirm drag and drop" class="img-large img-center" />

*Hier wird von Google Drive auf ein NAS gezogen. Zwischen zwei Clouds sieht das Fenster genauso aus.*

Beim Ziehen zwischen zwei Remotes werden Dateien **kopiert**. Beim Ziehen innerhalb eines Remotes werden sie **verschoben**, also schauen Sie genau hin, wenn beide Bereiche dieselbe Cloud zeigen. Mehr dazu unter [Dateiverwaltung mit RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage).

### Schritt 4 — Die wiederholte Kopie zum Job machen

1. Öffnen Sie links den Ordner `Clients` auf Google Drive und rechts das Gegenstück in MEGA.
2. Klicken Sie auf der Registerkarte **Home** auf **Sync**. Prüfen Sie **Source** und **Destination** und lassen Sie **Modifying destination only** ausgewählt.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync-Dialog von RcloneView bei Configure Storage mit Google Drive als Quelle, MEGA als Ziel, ausgewähltem Modifying destination only und der Warnung, dass eine Synchronisation vorhandene Daten im Ziel löschen kann" class="img-large img-center" />

3. Klicken Sie auf **Next** und lassen Sie die Einstellungen, wie sie sind. Klicken Sie dann auf **Dry run** und lesen Sie, was kopiert und gelöscht würde.
4. Wenn die Liste stimmt, klicken Sie auf **Run**. Um den Job für das nächste Mal zu behalten, klicken Sie auf **Save to Jobs** und geben Sie ihm einen Namen.

Der Job sollte jetzt auf der Registerkarte **Transfer** stehen, ein gespeicherter Job im **Job Manager**.

Nehmen Sie die Warnung im Dialog ernst. Sync gleicht das Ziel an die Quelle an; ein Projekt, das Sie in Google Drive löschen, verschwindet beim nächsten Lauf also auch aus MEGA. Wenn MEGA Ihr Archiv ist, verwenden Sie stattdessen **Copy** auf der Registerkarte **Home**. Copy löscht nie Dateien im Ziel.

### Schritt 5 — Prüfen, ob beide Seiten übereinstimmen

1. Lassen Sie dieselben zwei Ordner geöffnet und klicken Sie auf der Registerkarte **Home** auf **Compare**.
2. Mit **Show left-only files** listen Sie alles auf, was nicht angekommen ist.

Es sollte jetzt keine Dateien geben, die nur links stehen. Google Docs und Google Sheets fehlen eventuell mit Absicht: Sehen Sie sich in den **Filtering Settings** des Jobs den Eintrag **Google Docs** unter **Predefined filters** an.

<RvCta title="Drei Kunden-Clouds in einem Fenster" subtitle="Durchsuchen Sie Google Drive, OneDrive und MEGA nebeneinander, kopieren Sie zwischen ihnen und prüfen Sie, dass nichts fehlt." bullets={["Über 90 Speicherdienste", "Dry run vor jeder Synchronisation", "Nächtliche Kopien mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### Optional — Jede Nacht laufen lassen

Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) führt den gespeicherten Job für Sie aus.

1. Wählen Sie im **Job Manager** den Job aus, klicken Sie auf **Edit Job** und gehen Sie zu **Scheduling**.
2. Aktivieren Sie **Enable schedule**, bleiben Sie bei **Simple** und stellen Sie **Repeat** auf **Every day**, zu einer Uhrzeit, zu der Ihr Computer eingeschaltet ist.
3. Klicken Sie auf **Simulate**, prüfen Sie die Termine und klicken Sie auf **Save**.

Unter **Upcoming Schedule** sollte jetzt der nächste Lauf stehen. RcloneView muss zu diesem Zeitpunkt laufen.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Fenster Edit Job von RcloneView bei Scheduling mit aktiviertem Enable schedule, Modus Simple, Every day um 02:00 und den nächsten zehn Läufen nach Simulate" class="img-large img-center" />

Ist der Job eine Synchronisation, ziehen Sie **Keep old versions** (PLUS) in den **Advanced Settings** in Betracht. Dateien, die überschrieben oder gelöscht würden, landen dann in einem datierten Backup-Ordner.

## Von Air Explorer wechseln

- **Konten:** Fügen Sie jede Cloud erneut als Remote hinzu. Halten Sie Ihr MEGA-Passwort bereit; Google Drive und OneDrive brauchen eine neue Anmeldung im Browser.
- **Wiederholte Übertragungen:** Notieren Sie jeweils Quelle und Ziel und bauen Sie sie wie in Schritt 4 nach. Machen Sie vor dem ersten echten Lauf einen **Dry run**.
- **Überschneidung:** Pausieren Sie die alte Übertragung, bevor der neue Job denselben Ordner anfasst, damit nicht zwei Apps gleichzeitig hineinschreiben.
- **Linux:** Laden Sie `.deb`, `.rpm` oder `.AppImage` von der [Download-Seite](https://rcloneview.com/src/download.html) herunter. Sie brauchen eine Desktop-Sitzung (X11 oder Wayland) mit GTK+ 3 und zum Einbinden von Laufwerken FUSE.

## Wann Air Explorer, wann RcloneView?

**Wählen Sie Air Explorer, wenn:**

- Sie unter Windows oder macOS arbeiten und ein Werkzeug möchten, das sich auf Übertragungen konzentriert.
- die unterstützten Clouds und die kostenlose Version Ihre Kunden bereits abdecken.

**Wählen Sie RcloneView, wenn:**

- Sie zwischen Windows, Mac und Linux wechseln und überall dieselbe App möchten.
- Sie ohne zweites Programm übertragen, synchronisieren, vergleichen und einbinden möchten.
- Kunden Ihnen weniger verbreiteten Speicher geben, etwa S3-kompatible Buckets, SFTP oder WebDAV.

## Was kostenlos ist und was PLUS braucht

- Explorer mit bis zu vier Bereichen sowie Drag-and-drop: kostenlos.
- Von Hand gestartete Sync- und Copy-Jobs mit Dry run: kostenlos.
- Folder Compare und manuelles Einbinden: kostenlos.
- Job Scheduling: PLUS.
- Keep old versions: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Bevor Sie für jeden Kunden Jobs speichern, legen Sie fest, welche davon Dateien löschen dürfen: [Copy, Sync und Move im Vergleich](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) erklärt den Unterschied mit Beispielen.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Air Explorer](https://www.airexplorer.net) · [Air Live Drive](https://www.airlivedrive.com) · [MultCloud: Übertragungen zwischen Clouds](https://www.multcloud.com/features/transfer-data-across-clouds.html) · [Insync-Preisseite](https://www.insynchq.com/pricing) · [ExpanDrive](https://www.expandrive.com)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Filmmaterial an den Videoschnitt übergeben, von Cloud zu Cloud](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Copy, Sync und Move im Vergleich: Cloud-Dateien erklärt](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
