---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "Handyvideos automatisch nur über WLAN in pCloud oder Dropbox sichern — mit RcloneView Mobile"
authors:
  - alex
description: "Handyvideos automatisch nur über WLAN in pCloud oder Dropbox sichern. Richten Sie Media Backup in RcloneView Mobile in fünf Schritten ein und prüfen Sie, ob jeder Clip ankam."
keywords:
  - Handyvideos automatisch nur über WLAN in pCloud oder Dropbox sichern
  - Handyvideos in pCloud sichern
  - Handyvideos in Dropbox sichern
  - automatisches Video-Backup nur über WLAN
  - iPhone-Videos automatisch in Dropbox hochladen
  - Android-Videos in pCloud sichern
  - Handyvideos in Originalqualität sichern
  - Handyaufnahmen als Freelancer sichern
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Handyvideos automatisch nur über WLAN in pCloud oder Dropbox sichern — mit RcloneView Mobile

:::tip[Kurze Antwort]

- Schalten Sie in RcloneView Mobile **Media Backup** (PLUS) ein, wählen Sie pCloud oder Dropbox als Ziel und lassen Sie **Only on Wi-Fi** eingeschaltet. Das ist die Standardeinstellung.
- Fünf Schritte auf dem Handy. Halten Sie Ihre Zugangsdaten für pCloud oder Dropbox und eine PLUS-Lizenz bereit; ein Computer ist nicht nötig.
- Die Cloud hinzuzufügen, sie zu durchsuchen und Clips von Hand hochzuladen ist kostenlos. Auf dem iPhone entscheidet iOS, wann Uploads im Hintergrund laufen, daher passieren die meisten bei geöffneter App.
- App holen: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Sie filmen beruflich mit dem Handy: Clips hinter den Kulissen, Produktaufnahmen, ein kurzes Interview für den Kanal eines Kunden. Die Dateien sind groß, ein Mobilfunktarif ist nicht der richtige Weg für den Upload, und sie bleiben auf dem Handy, bis Sie ans Verschieben denken. Sie möchten jeden Clip in Originalqualität in dem pCloud- oder Dropbox-Konto haben, das Sie ohnehin nutzen, ohne daran denken zu müssen.

<!-- truncate -->

## Bevor Sie beginnen

- **Ein Handy** mit iOS 15 oder neuer oder Android 7.0 oder neuer.
- **Ein pCloud- oder Dropbox-Konto** mit Platz für Ihre Videos. Der erste Lauf umfasst auch die Videos, die schon auf dem Handy sind, nicht nur neue. Vergleichen Sie also die Größe Ihrer Mediathek mit dem freien Speicher in der Cloud.
- **Eine PLUS-Lizenz.** Media Backup (PLUS) ist die Funktion, die von selbst hochlädt.
- **Eine Entscheidung: pCloud oder Dropbox?** Die App hat ein Backup-Ziel. Wählen Sie also das Konto, in dem das Archiv liegen soll. Eine zweite Kopie in der anderen Cloud ist möglich und wird weiter unten beschrieben.

Wenn Sie Dropbox wählen und die Desktop-App Ihr ganzes Konto synchronisiert, können neue Videos auch auf dem Laufwerk Ihres Computers landen. Mit der [selektiven Synchronisierung](https://help.dropbox.com/sync/selective-sync-overview) von Dropbox lassen Sie den Backup-Ordner aus (Stand Januar 2027).

## Einrichten

### Schritt 1 — Die App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play oder dem App Store.
2. iPhone: Kaufen Sie PLUS in der App. Android: Nutzen Sie unter **Settings** › License Management entweder **Register license** mit Ihrer E-Mail-Adresse und dem Lizenzschlüssel oder **Import QR from desktop**.

Sie sollten nun Ihren Lizenzstatus in **Settings** sehen.

### Schritt 2 — pCloud oder Dropbox hinzufügen

1. Tippen Sie auf dem ersten Bildschirm auf **Add manually**, um die Auswahl **Add a cloud** zu öffnen.
2. Geben Sie `pCloud` oder `Dropbox` in das Suchfeld ein und tippen Sie auf den Eintrag.
3. Vergeben Sie einen Namen, den Sie wiedererkennen, zum Beispiel `Client Dropbox`.
4. Melden Sie sich auf der Seite an, die sich in der App öffnet, und erlauben Sie den Zugriff.

Sie sollten die Cloud nun im Tab **Home** unter „My clouds“ sehen. Tippen Sie sie einmal an, um zu prüfen, ob Ihre Ordner laden und es das richtige Konto ist.

### Schritt 3 — Wählen, wohin die Videos kommen

1. Öffnen Sie den Tab **Media Backup**. Gehen Sie durch die Einführung und erlauben Sie den Zugriff auf Ihre Fotos und Videos.
2. Tippen Sie unter „Where do we back up?“ auf Ihren Eintrag für pCloud oder Dropbox.
3. Geben Sie in **Backup folder path** einen Ordner wie `phone-videos` ein oder tippen Sie auf **Browse folders** und wählen Sie einen aus.
4. Lesen Sie die Vorschauzeile unter dem Feld und tippen Sie dann auf **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Bildschirm Where do we back up? in RcloneView Mobile mit vier Demo-Clouds, von denen eine ausgewählt ist, dem Feld Backup folder path, der Schaltfläche Browse folders, einer Pfadvorschau und der Schaltfläche Continue" class="img-phone img-center" />

Der Screenshot listet Demo-Clouds auf; bei Ihnen steht der Name aus Schritt 2. Sie sollten nun „Folder layout“ sehen.

### Schritt 4 — Das Ordnerlayout wählen

1. Behalten Sie die empfohlene Einstellung **Year / Month folders** bei oder wählen Sie **Year / Month / Day folders**, wenn Sie jeden Tag für einen anderen Kunden filmen.
2. Tippen Sie auf **Continue**.

Sie sollten nun „Backup rules“ sehen.

### Schritt 5 — Nur WLAN und Videos einstellen, dann starten

1. Lassen Sie **Only on Wi-Fi** eingeschaltet. Uploads warten dann, solange das Handy mobile Daten nutzt.
2. Prüfen Sie **Minimum battery**. Der Standardwert ist 30 %, und unter dem eingestellten Wert pausiert das Backup. Erhöhen Sie ihn, wenn Sie den ganzen Tag ohne Ladegerät filmen.
3. Lassen Sie unter „Media types“ **Videos** eingeschaltet. Schalten Sie **Photos** aus, wenn diese Cloud nur Videos enthalten soll.
4. Lassen Sie **Screenshots** ausgeschaltet, das ist der Standard.
5. Tippen Sie auf **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Bildschirm Backup rules in RcloneView Mobile mit eingeschaltetem Only on Wi-Fi, Minimum battery bei 30 %, Photos und Videos ein, Screenshots aus und der Schaltfläche Start backup" class="img-phone img-center" />

Sie sollten nun „Looking through your media“ sehen, während die App Ihre Mediathek liest, und danach den eigentlichen Upload.

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="Bildschirm Media backup in RcloneView Mobile während eines Backups, mit Fortschrittsbalken, den Schaltflächen Pause und Open destination, dem Zielordner, den Zählern Done, Pending und Errors und der abgehakten Regel Only on Wi-Fi" class="img-phone img-center" />

**Pending** zählt, was noch wartet. **Pause** hält den Upload an, bis Sie ihn fortsetzen. Das ist nützlich, wenn ein Videoanruf die Bandbreite braucht. Der erste Lauf dauert am längsten: Starten Sie ihn abends, im eigenen WLAN, mit dem Handy am Ladegerät und geöffneter App.

## Prüfen, ob es geklappt hat

1. Wenn **Pending** und **Errors** beide 0 zeigen, tippen Sie auf **Open destination** oder öffnen Sie die Cloud im Tab **Home**.
2. Gehen Sie in den Ordner für das aktuelle Jahr und den aktuellen Monat. Ihr neuester Clip sollte dort liegen.
3. Führen Sie im Tab **Media Backup** die Prüfung **Check backup integrity** (PLUS) aus. Sie vergleicht die Medien auf dem Handy mit der Cloud.

Sie sollten nun „All items verified“ mit einer Anzahl sehen. Erscheint stattdessen „Missing files detected“, lädt die App die fehlenden Elemente erneut hoch.

**RcloneView Mobile herunterladen** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Eine zweite Kopie in der anderen Cloud aufbewahren

Kundenarbeit ist in zwei Konten besser aufgehoben. Media Backup hat ein Ziel, aber ein Sync-Job (PLUS) kann den Backup-Ordner in die andere Cloud weiterkopieren:

1. Fügen Sie die zweite Cloud wie in Schritt 2 hinzu.
2. Starten Sie im Tab **Sync** einen **New Sync job**. Wählen Sie den Ordner `phone-videos` als Quelle und einen Ordner in der anderen Cloud als Ziel.
3. Wählen Sie unter „Choose the operation“ die Option **Backup**, die am Ziel nie etwas löscht. **Sync** würde das tun.
4. Legen Sie fest, wann der Job läuft, schalten Sie **Wi-Fi only** ein und benennen Sie den Job.
5. Sehen Sie mit **Preview changes** nach, was kopiert wird, und bestätigen Sie.

Sie sollten den Job nun im Tab **Sync** sehen, und jeder Lauf steht unter „Run history“. Die App hat keinen Server in der Mitte, daher laufen die Videos unterwegs über die Verbindung Ihres Handys. Deshalb ist **Wi-Fi only** auch hier wichtig. Lassen Sie die App auf einem iPhone während des Laufs geöffnet: Ab iOS 26 kann ein in der App gestarteter Lauf weitergehen, nachdem Sie die App verlassen haben, auf älteren Versionen stoppt er nach etwa 30 Sekunden.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Upload im Hintergrund | iOS entscheidet, wann; die meisten Uploads passieren bei geöffneter App | Läuft weiter, sofern die Akkuverwaltung des Handys ihn nicht stoppt |
| Was Sie einstellen | Die App regelmäßig im WLAN öffnen, am besten beim Laden | Die Akkunutzung der App auf **Unrestricted** setzen |
| Eingeschränkter Fotozugriff | Nur die ausgewählten Videos werden gesichert; mit **Change selection** fügen Sie weitere hinzu | — |
| PLUS erhalten | In-App-Kauf | Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Unterwegs wird nichts hochgeladen | **Only on Wi-Fi** ist eingeschaltet und das Handy nutzt mobile Daten | So vorgesehen. Es geht weiter, sobald das Handy im WLAN ist und die übrigen Regeln erfüllt sind |
| Auch im WLAN wird nichts hochgeladen | Der Akkustand liegt unter **Minimum battery** | Das Handy laden oder den Wert senken |
| „Backup hasn't progressed for a day“ | Auf dem iPhone wurde die App nicht geöffnet; auf Android hat die Akkuverwaltung sie gestoppt | Die App im WLAN öffnen; auf Android zusätzlich **Unrestricted** einstellen |
| Clips stehen unter **Errors** | Die Verbindung brach ab, oder die Cloud hat die Datei abgelehnt, zum Beispiel weil sie voll ist | Den angezeigten Grund lesen, beheben und auf **Retry** tippen |
| Uploads stoppen und die Cloud verlangt eine Anmeldung | Die Anmeldung bei pCloud oder Dropbox ist abgelaufen | Auf **Re-authenticate** tippen und erneut anmelden |

## FAQ

**Werden die Videos komprimiert oder umgewandelt?** Nein. Die Dateien werden in ihrem Originalformat hochgeladen.

**Wenn ich einen Clip vom Handy lösche, verschwindet er dann aus pCloud oder Dropbox?** Nein. Das Backup kopiert nur, und die App sagt es selbst: „We never delete cloud files“.

**Kann ich nur die Clips aus einem Album sichern?** Eine Albumauswahl gibt es nicht. Nutzen Sie **Exclude from backup** für Clips, die nicht hochgeladen werden sollen. Auf dem iPhone können Sie der App auch nur Zugriff auf ausgewählte Elemente geben.

**Geht das kostenlos?** Von Hand ja. Öffnen Sie die Cloud im Tab **Home**, tippen Sie auf die Upload-Schaltfläche und wählen Sie **Photos & videos**. Die Clips wählen Sie jedes Mal selbst aus.

## Was kostenlos ist und was PLUS braucht

- pCloud oder Dropbox hinzufügen, durchsuchen und manuell hochladen: kostenlos
- Media Backup einschließlich der Regeln für WLAN und Akku: PLUS
- Check backup integrity: PLUS
- Sync-Jobs zwischen zwei Clouds: PLUS
- Free up space: PLUS

iPhone: PLUS ist ein In-App-Kauf. Android: ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn das Handy voll wird, entfernt **Free up space** (PLUS; auf Android: Android 11+) nur die Elemente, die ihrer Cloud-Kopie entsprechen. [So funktioniert es auf dem iPhone](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview). Wenn Sie RcloneView Desktop nutzen, importiert ein QR-Code alle seine Remotes auf das Handy, und eine PLUS-Lizenz deckt beide Apps ab. Die App arbeitet mit 68 Clouds, sodass Sie den Speicher eines Kunden auf dieselbe Weise hinzufügen können.

**RcloneView Mobile herunterladen** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Dropbox-Hilfe: selektive Synchronisierung](https://help.dropbox.com/sync/selective-sync-overview)

---

**Verwandte Anleitungen:**

- [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [iPhone-Speicher freigeben, ohne Fotos zu verlieren: Nur löschen, was in deiner Cloud geprüft ist](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Fotos und Dateien vom Smartphone auf ein NAS oder einen S3-Bucket hochladen (kostenlos)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: Ihr Smartphone mit Ihrer eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
