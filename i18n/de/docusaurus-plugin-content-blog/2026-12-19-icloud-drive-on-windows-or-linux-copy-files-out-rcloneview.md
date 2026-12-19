---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "iCloud-Speicher voll unter Windows oder Linux? iCloud-Drive-Dateien in eine andere Cloud kopieren — OneDrive oder Google Drive"
authors:
  - morgan
description: "iCloud-Speicher voll und Sie arbeiten mit Windows oder Linux? Kopieren Sie iCloud-Drive-Dateien mit RcloneView zu OneDrive oder Google Drive, prüfen Sie sie und geben Sie dann iCloud frei."
keywords:
  - iCloud-Speicher voll unter Windows oder Linux iCloud-Drive-Dateien in eine andere Cloud kopieren
  - iCloud Drive zu OneDrive kopieren
  - iCloud Drive zu Google Drive kopieren
  - iCloud Drive unter Linux
  - iCloud Drive unter Windows ohne iCloud für Windows
  - rclone iclouddrive Remote
  - iCloud-Speicher freigeben ohne mehr zu kaufen
  - Dateien aus iCloud Drive verschieben
  - iCloud Drive rclone 2FA einrichten
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud-Speicher voll unter Windows oder Linux? iCloud-Drive-Dateien in eine andere Cloud kopieren — OneDrive oder Google Drive

:::tip[Kurze Antwort]

- Verbinden Sie iCloud Drive einmal über den Tab **Terminal** in RcloneView (Apple-ID-Passwort + 2FA-Code), fügen Sie OneDrive oder Google Drive per Browser-Anmeldung hinzu und starten Sie dann einen **Copy**-Job von iCloud Drive zur neuen Cloud.
- Sieben Schritte, etwa 15 Minuten Einrichtung plus die Kopie selbst. Sie brauchen Ihr iPhone in Reichweite für den 2FA-Code; das iCloud-Drive-Backend von rclone ist experimentell.
- Clouds verbinden, Copy, Dry Run, Folder Compare und Job History sind kostenlos. Die Kopie jede Woche automatisch erneut auszuführen erfordert Job Scheduling (PLUS), enthalten in der 14-tägigen kostenlosen Testversion.

:::

Ihr iPhone meldet, dass der iCloud-Speicher voll ist. In OneDrive oder Google Drive haben Sie bereits Platz und möchten keinen größeren iCloud-Tarif kaufen. Aber Ihr Computer läuft mit Windows oder Linux, und es gibt kein Drag-and-drop zwischen iCloud Drive und einer anderen Cloud. Diese Anleitung verschiebt die Dateien von diesem Computer aus und prüft sie, bevor Sie in iCloud etwas löschen.

<!-- truncate -->

## Bevor Sie beginnen

- **Ihr Apple-ID-Passwort und ein damit angemeldetes iPhone, iPad oder ein Mac.** rclone meldet sich mit Ihrem normalen Apple-ID-Passwort plus 2FA-Code an. App-spezifische Passwörter werden nicht akzeptiert ([rclone-Dokumentation zu iCloud Drive](https://rclone.org/iclouddrive/), Stand Dezember 2026).
- **"Access iCloud Data on the Web" eingeschaltet.** Öffnen Sie auf dem iPhone Einstellungen > [Ihr Name] (Apple Account) > iCloud und prüfen Sie **Access iCloud Data on the Web**. Wenn Sie den erweiterten Datenschutz verwenden, lesen Sie den Hinweis in Schritt 2.
- **Ein OneDrive- oder Google-Drive-Konto mit genug freiem Platz** für das, was Sie verschieben.
- **RcloneView 1.7 oder neuer** unter Windows (x64) oder Linux (x86_64 oder ARM64). Unter Linux braucht RcloneView eine Desktop-Sitzung (X11 oder Wayland) und GTK+ 3.
- **Eine Vorstellung davon, was verschoben werden soll.** In unserem Beispiel belegen die Ordner `Scans` und `Kids School` einer Familie 140 GB eines 200-GB-Tarifs und gehen zu OneDrive.

:::caution iCloud Drive ist ein experimentelles rclone-Backend
rclone führt iCloud Drive in Tier 4, "experimental" ([rclone support tiers](https://rclone.org/tiers/), Stand Dezember 2026): Es kann ausfallen oder sich ändern, wenn Apple seinen Dienst ändert. Prüfen Sie die Kopie (Schritt 7), bevor Sie etwas löschen. Das Backend benötigt rclone v1.69 oder neuer; RcloneView bringt eine neuere Version mit.
:::

## Schritt 1 — Den Tab Terminal öffnen

Die Apple-Anmeldung fragt während der Einrichtung nach einem 2FA-Code, daher wird das iCloud-Drive-Remote mit `rclone config` statt über ein Formular erstellt ([iCloud-Drive-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)). Das integrierte Terminal von RcloneView führt es aus; eine separate rclone-Installation ist nicht nötig.

1. Starten Sie RcloneView.
2. Klicken Sie unten im Fenster auf den Tab **Terminal**.

Sie sehen jetzt eine Eingabeaufforderung in RcloneView. Wenn Sie `rclone` und ein Leerzeichen eingeben, werden die verfügbaren Befehle aufgelistet.

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="RcloneView-Fenster mit ausgewähltem Terminal-Tab im unteren Bereich" class="img-large img-center" />

## Schritt 2 — Das iCloud-Drive-Remote erstellen

1. Geben Sie im Terminal `rclone config` ein und drücken Sie Enter.
2. Geben Sie `n` für **New remote** ein und vergeben Sie einen kurzen Namen, zum Beispiel `icloud`.
3. Geben Sie bei `Storage>` `iclouddrive` ein.
4. Falls rclone nach `service` fragt, drücken Sie Enter, um den Standard `drive` (iCloud Drive) zu behalten.
5. Geben Sie bei `apple_id>` die E-Mail-Adresse Ihrer Apple-ID ein. Wählen Sie `y`, um Ihr eigenes Passwort einzugeben, und geben Sie es zweimal ein.
6. Antworten Sie bei `Edit advanced config?` mit `n`.
7. Geben Sie bei `config_2fa>` den sechsstelligen Code ein, den Ihr iPhone anzeigt. Sie können stattdessen `sms` eingeben, um den Code per SMS zu erhalten.
8. Bestätigen Sie mit `y` und verlassen Sie das Menü mit `q`.

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

Gleich prüfen:

```
rclone lsd icloud:
```

Sie sehen jetzt Ihre iCloud-Drive-Ordner der obersten Ebene.

**Erweiterter Datenschutz eingeschaltet?** Laut rclone-Dokumentation wird ADP unterstützt, aber Apple kann nach dem 2FA-Schritt verlangen, dass Sie die Anmeldung auf einem vertrauenswürdigen Gerät bestätigen. Bestätigen Sie sie. Schlägt `rclone lsd` mit "Missing PCS cookies from the request" fehl, wurde diese Bestätigung nicht abgeschlossen: Schalten Sie **Access iCloud Data on the Web** ein, bestätigen Sie die Abfrage und führen Sie `rclone config reconnect icloud:` aus.

## Schritt 3 — Das Remote in RcloneView prüfen

1. Klicken Sie im Tab **Remote** auf **Remote Manager**.
2. Suchen Sie das Remote `icloud` in der Liste.

Sie sehen es jetzt neben Ihren anderen Remotes. Öffnen Sie es wie jede andere Cloud in einem Explorer-Bereich und sehen Sie sich ein oder zwei Ordner an.

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="RcloneView Remote Manager mit dem per rclone config erstellten iCloud-Drive-Remote" class="img-large img-center" />

## Schritt 4 — OneDrive oder Google Drive hinzufügen

1. Klicken Sie auf **+ New Remote**.
2. Wählen Sie im Tab **Provider** **Microsoft OneDrive** oder **Google Drive**.
3. Geben Sie einen Namen ein (zum Beispiel `onedrive`), überspringen Sie **Options** und klicken Sie auf **Save**.
4. Melden Sie sich im sich öffnenden Browserfenster bei Ihrem Konto an und erlauben Sie den Zugriff.

Sie sehen jetzt die Ordner des neuen Remotes in einem Explorer-Bereich. Den vollständigen Ablauf zeigt [Automatische Anmeldung (OneDrive, Box …)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="RcloneView-Dialog New Remote unter Windows mit der Liste der Cloud-Anbieter und den Kategorie-Tabs all, personal, s3_compatible, servers, virtual und business" class="img-large img-center" />

Bei Google Drive zeigt RcloneView einen Hinweis, wenn das Remote die gemeinsame Client-ID von rclone verwendet. Für eine große Übertragung folgen Sie zuerst [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Schritt 5 — Einen Copy-Job einrichten, keinen Sync

Verwenden Sie für diese Übertragung **Copy**. Copy fügt dem Ziel nur Dateien hinzu. Eine Einweg-Synchronisation (Sync) gleicht das Ziel an die Quelle an und löscht daher Zieldateien, die nicht in iCloud sind.

Der **Sync**-Dialog warnt im ersten Schritt davor:

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView-Sync-Dialog unter Windows im Schritt Configure Storage mit Google Drive als Quelle, einem MEGA-Alias als Ziel und der Warnung, dass eine Synchronisation vorhandene Daten im Zielordner löschen kann" class="img-large img-center" />

1. Öffnen Sie `icloud:` im linken Explorer-Bereich und den Zielordner (zum Beispiel `onedrive:iCloud-Archive`) im rechten.
2. Klicken Sie im Tab **Home** auf **Copy**.
3. Prüfen Sie unter **Configure Storage** Quell- und Zielordner und geben Sie einen **Job Name** wie `icloud-to-onedrive` ein (nur Buchstaben, Ziffern, `-` und `_`).
4. Möchten Sie zusätzlich eine zweite Kopie in Google Drive? Klicken Sie auf **Add Destination** und wählen Sie einen Google-Drive-Ordner. Diese 1:N-Kopie ist kostenlos.
5. Lassen Sie **Advanced Settings** auf den Standardwerten. Unter **Filtering Settings** können Sie große Videodateien mit **Max file size** überspringen, wenn sie woanders hingehen.

Sie sehen jetzt beide Ordner im Schritt **Configure Storage** eingetragen.

## Schritt 6 — Mit Dry Run prüfen, dann ausführen

1. Klicken Sie auf **Dry run**. RcloneView listet auf, was kopiert würde, ohne etwas zu verschieben.
2. Klicken Sie auf **See details** und prüfen Sie die Liste: die richtigen Ordner, nichts Unerwartetes.
3. Klicken Sie in der Vorschau auf **Run**. Es wird genau der Job ausgeführt, den Sie in der Vorschau gesehen haben.
4. Klicken Sie auf **Save to Jobs**, wenn Sie ihn später über **Job Manager** erneut ausführen möchten.

Sie sehen jetzt den Fortschritt der Kopie unten im Tab **Transfer**. Jede Datei läuft über Ihren Computer, also halten Sie ihn wach und online, bis der Job endet.

<RvCta title="iCloud-Drive-Dateien von einem Windows-PC verschieben" subtitle="RcloneView führt die iCloud-Drive-Anmeldung im eigenen Terminal aus und kopiert, prüft und kontrolliert die Dateien dann in einem Fenster statt mit rclone-Befehlen." bullets={["Integriertes Terminal für rclone config", "Dry-Run-Vorschau vor jeder Kopie", "Wöchentliche Wiederholung mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Schritt 7 — Prüfen, ob es funktioniert hat

Löschen Sie nichts in iCloud, bevor alle drei Prüfungen bestanden sind.

1. **Job History**: Öffnen Sie **Job Manager**, klicken Sie auf das Symbol **History** neben `icloud-to-onedrive` und prüfen Sie, dass der **Status** des Laufs **Completed** ist und die Anzahl unter **Files** stimmt.
2. **Folder Compare**: Öffnen Sie links `icloud:Scans` und rechts `onedrive:iCloud-Archive/Scans` und klicken Sie im Tab **Home** auf **Compare**. Schalten Sie **Show left-only files** und **Show different files** ein. Eine leere Liste bedeutet, dass alles angekommen ist. Erscheinen Dateien, markieren Sie sie und klicken Sie auf **Copy →**.
3. **Stichprobe**: Öffnen Sie einige Dateien in der OneDrive-Web-App, vor allem große PDFs und die neuesten Dateien.

Dann geben Sie den Platz frei: Löschen Sie die verschobenen Ordner aus iCloud Drive auf Ihrem iPhone (App Dateien) oder auf iCloud.com.

## Weiterführend

Vom iPhone kommen ständig neue Dateien in iCloud Drive. Schalten Sie im Schritt **Scheduling** des gespeicherten Jobs Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) ein: Im Modus **Simple** mit **Every week** wird der Copy-Job erneut ausgeführt und kopiert nur neue oder geänderte Dateien. RcloneView muss zu diesem Zeitpunkt geöffnet sein. Für eine E-Mail nach jedem Lauf ohne SMTP-Server fügen Sie das RcloneView Email Relay (PLUS) hinzu; mit Ihrem eigenen SMTP-Server sind E-Mail-Benachrichtigungen kostenlos.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | Die Bestätigung für den erweiterten Datenschutz wurde nicht abgeschlossen, oder der Webzugriff ist aus | **Access iCloud Data on the Web** einschalten, die Abfrage auf dem iPhone bestätigen, `rclone config reconnect icloud:` ausführen |
| `rclone config` listet `iclouddrive` nicht | RcloneView ist mit einem externen rclone älter als v1.69 verbunden | Dieses rclone aktualisieren oder im Tab Settings → **Rclone Connections** zurück zum eingebetteten rclone wechseln |
| Anmeldung schlägt fehl, obwohl das Passwort stimmt | Ein app-spezifisches Passwort wurde verwendet | Normales Apple-ID-Passwort plus 2FA-Code verwenden |
| Das Remote funktioniert nach einigen Wochen nicht mehr | Das Vertrauens-Token ist laut [rclone-Dokumentation](https://rclone.org/iclouddrive/) 30 Tage gültig (Stand Dezember 2026) | Im Terminal `rclone config reconnect icloud:` ausführen und einen neuen 2FA-Code eingeben |
| "Google Drive daily upload limit reached" | Googles Upload-Limit von 750 GB pro Tag ([Google](https://support.google.com/a/answer/172541), Stand Dezember 2026) | Den Job am nächsten Tag erneut ausführen. Bereits kopierte Dateien werden übersprungen |

Weitere iCloud-Drive-Fehler finden Sie unter [iCloud-Drive-Synchronisationsfehler beheben](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview).

## FAQ

**Geht das auch auf einem Mac?** Ja, die Schritte sind in RcloneView für macOS dieselben.

**Kommen meine iPhone-Fotos mit?** Nicht über dieses Remote. iCloud Drive und iCloud Photos sind verschiedene Dienste, und iCloud Photos ist in RcloneView ein separates, schreibgeschütztes Beta-Remote. Für neue Fotos siehe Nächster Schritt.

## Was kostenlos ist und was PLUS braucht

- New Remote, der Tab Terminal und Remote Manager: kostenlos.
- Copy-Jobs, 1:N-Ziele, Dry Run und Job History: kostenlos.
- Folder Compare (Basis): kostenlos.
- Job Scheduling: PLUS.
- E-Mail-Benachrichtigungen mit eigenem SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald die iCloud-Drive-Dateien draußen sind, füllen als Nächstes die neuen Fotos des iPhones die iCloud. RcloneView Mobile kann sie direkt in Ihre eigene Cloud sichern: Durchsuchen und Übertragen über 68 Clouds ist kostenlos; Streaming, Synchronisation, Fotosicherung und Speicher freigeben sind PLUS. **RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Siehe [RcloneView Mobile: Smartphone sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**Verwandte Anleitungen:**

- [iCloud Drive (Verbindung über die CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [iCloud-Speicher voll? Neue iPhone-Fotos stattdessen in der eigenen Cloud sichern](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [Integrität von Cloud-Dateien prüfen und verifizieren](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Job-Benachrichtigungen per E-Mail (SMTP)](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
