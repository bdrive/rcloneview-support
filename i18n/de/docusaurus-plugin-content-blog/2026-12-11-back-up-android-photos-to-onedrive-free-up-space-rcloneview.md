---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Android-Fotos in OneDrive sichern und dann sicher Speicher auf dem Handy freigeben — nur geprüfte Kopien werden entfernt"
authors:
  - casey
description: "Sichern Sie Android-Fotos mit RcloneView Mobile in OneDrive, prüfen Sie jedes Element und geben Sie dann sicher Speicher frei: Nur Fotos, die mit ihrer OneDrive-Kopie übereinstimmen, werden entfernt."
keywords:
  - Android-Fotos in OneDrive sichern und dann sicher Speicher auf dem Handy freigeben
  - Android-Fotos in OneDrive sichern
  - Handyspeicher nach dem Backup freigeben Android
  - gesicherte Fotos sicher vom Handy löschen
  - Android Foto-Backup OneDrive App
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 Speicher freigeben Fotos
  - Handyspeicher voll Fotos OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Android-Fotos in OneDrive sichern und dann sicher Speicher auf dem Handy freigeben — nur geprüfte Kopien werden entfernt

:::tip[Kurze Antwort]

- **Media Backup** (PLUS) in RcloneView Mobile kopiert Ihre Android-Fotos und -Videos in einen OneDrive-Ordner. **Free up space** (PLUS) entfernt danach nur die Elemente vom Handy, die mit ihrer OneDrive-Kopie übereinstimmen, und legt sie für 30 Tage in den Papierkorb.
- Sieben Schritte, alle auf dem Handy: PLUS aktivieren, OneDrive hinzufügen, das Backup ausführen, die Integritätsprüfung ausführen, dann die Speicherprüfung und das Entfernen. Free up space braucht Android 11 oder neuer.
- OneDrive hinzufügen und durchsuchen ist kostenlos. Media Backup und Free up space sind PLUS; unter Android aktivieren Sie per Lizenzschlüssel oder per QR-Import aus RcloneView Desktop.

:::

Ihr Handy meldet, dass der Speicher fast voll ist, das meiste davon sind Kamerafotos, und für OneDrive zahlen Sie bereits über Microsoft 365. Sie möchten die Fotos zuerst in OneDrive und dann vom Handy haben, ohne einen Server zu betreiben und ohne das Risiko, ein Bild zu löschen, das nie in der Cloud angekommen ist.

<!-- truncate -->

## Bevor Sie beginnen

- Ein Android-Handy. Media Backup (PLUS) läuft ab Android 7.0; Free up space (PLUS) braucht Android 11 oder neuer.
- Ein OneDrive-Konto (privat oder geschäftlich) mit Platz für die Kamerafotos, und die Anmeldedaten dazu.
- Eine PLUS-Lizenz für beide Funktionen. Die App hat keine In-App-Testversion.
- Zeit und Strom für den ersten Lauf: Er lädt die ganze Mediathek hoch, starten Sie ihn also im WLAN mit angeschlossenem Ladegerät.

RcloneView Mobile spricht direkt mit OneDrive, einer der 68 Clouds, die die App unterstützt. Zwischen Handy und Microsoft läuft nichts, und es gibt kein RcloneView-Konto, das Sie anlegen müssten.

## Einrichten

### Schritt 1 — App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play.
2. Öffnen Sie **Settings**, dann License Management, und tippen Sie auf **Register license**. Geben Sie Ihre E-Mail-Adresse und den 16-stelligen Schlüssel ein.

Sie sehen jetzt in **Settings** „Lifetime License“ oder „Subscription · until \{date\}“ statt „Using RcloneView for free“. Hat RcloneView Desktop bereits PLUS, bringt der QR-Import aus Schritt 2 die Lizenz mit, und Sie können diesen Schritt überspringen.

### Schritt 2 — OneDrive hinzufügen

Wählen Sie einen von zwei Wegen:

1. **Auf dem Handy:** Tippen Sie auf **Add manually**, suchen Sie in „Add a cloud“ nach `OneDrive` und melden Sie sich auf der Seite, die sich in der App öffnet, bei Microsoft an.
2. **Aus RcloneView Desktop:** Ist OneDrive dort bereits ein Remote ([so fügen Sie es hinzu](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)), klicken Sie im Tab **Remote** des Desktops auf **Send to Mobile**. Tippen Sie auf dem Handy auf **Import from Desktop** → **Start QR Scan**, geben Sie die 6-stellige PIN ein und dann **Import**. Der QR-Code läuft nach 60 Sekunden ab.

Sie sehen jetzt OneDrive unter „My clouds“ im Tab **Home**. Öffnen Sie es einmal, um zu prüfen, ob die Anmeldung funktioniert.

### Schritt 3 — OneDrive-Ordner wählen

1. Öffnen Sie den Tab **Media Backup**, gehen Sie durch die Einführung und erlauben Sie den Zugriff auf Fotos und Videos.
2. Wählen Sie unter „Where do we back up?“ Ihr OneDrive-Remote.
3. Legen Sie einen Backup-Ordner fest, etwa `Pictures/phone-backup`, damit das Backup getrennt von dem bleibt, was andere Geräte in OneDrive ablegen.

Sie sehen jetzt OneDrive ausgewählt und den vollständigen Pfad in der Vorschau.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Bildschirm Where do we back up? mit dem ausgewählten Demo-Remote Home NAS WebDAV, weiteren Demo-Remotes, media-backup als Backup-Ordner und der Vorschau des Zielpfads" class="img-phone img-center" />

Der Screenshot wurde auf einem iPhone mit Demo-Remotes aufgenommen; in Ihrer Liste steht OneDrive. Ein Handy sichert in genau ein Ziel.

### Schritt 4 — Ordnerstruktur und Regeln wählen, dann starten

1. Lassen Sie unter „Folder layout“ **Year / Month folders** (empfohlen) stehen.
2. Lassen Sie unter „Backup rules“ **Only on Wi-Fi** eingeschaltet und **Minimum battery** auf 30 %. Lassen Sie **Photos** und **Videos** eingeschaltet.
3. Tippen Sie auf **Start backup**.

Sie sehen jetzt „Looking through your media“, dann den Upload-Zähler. Die Dateien kommen im Originalformat an: HEIC bleibt HEIC, und bei RAW+JPG-Paaren werden beide hochgeladen.

Lassen Sie die App im Hintergrund laufen. Android hält sie als Vordergrunddienst am Laufen, aber die Akkusparfunktionen mancher Hersteller stoppen sie: Stellen Sie die Akkunutzung der App auf **Unrestricted**, wenn die App es vorschlägt.

## Prüfen, ob es funktioniert hat

Geben Sie keinen Speicher frei, bevor diese Prüfung bestanden ist.

1. Warten Sie im Tab **Media Backup**, bis der Zähler alles als erledigt mit 0 Fehlern anzeigt.
2. Tippen Sie unter „Check backup integrity“ auf **Run check now**. Die App vergleicht die Medien auf dem Handy mit der OneDrive-Kopie und lädt Fehlendes erneut hoch.
3. Öffnen Sie OneDrive im Tab **Home** und gehen Sie in den Ordner dieses Monats.

Sie sehen jetzt „All items verified (\{count\})“. „Missing files detected“ bedeutet, dass die Prüfung Lücken gefunden hat und sie hochlädt; führen Sie sie danach noch einmal aus.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup abgeschlossen: DONE 48/48 items mit Done 48, Pending 0 und Errors 0, die Backup-Regeln und die Karte Check backup integrity" class="img-phone img-center" />

Schalten Sie auch **Monthly auto check** ein, damit sich der Vergleich von selbst wiederholt.

**RcloneView Mobile holen** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Speicher auf dem Handy freigeben

### Schritt 5 — Speicherprüfung ausführen

1. Öffnen Sie im Tab **Media Backup** den Punkt **Delete backed-up photos from phone**.
2. Tippen Sie auf **Start check**.

Die App gleicht jedes Foto und Video erneut mit seiner OneDrive-Kopie ab: über den Hash der Cloud, die Größe und die beim Hochladen gespeicherte Prüfsumme. Nur Elemente, die bestehen, werden zum Entfernen angeboten.

### Schritt 6 — Prüfen, was entfernt wird

1. Lesen Sie die Zusammenfassung: wie viele Elemente entfernt werden können und wie viel Speicher sie belegen.
2. Sehen Sie sich die ausgeschlossenen Elemente und ihre Gründe an, zum Beispiel „Edited — the original wasn't backed up“ oder „Saved with another original (such as RAW) that wasn't backed up“. Diese bleiben auf dem Handy.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="RcloneView Mobile Übersicht zum Freigeben von Speicher: 48 items can be removed, etwa 136 MB, die Prüfzeile Verified by cloud hash 0 · by size 48, ein Monatsraster ausgewählter Fotos und die Schaltfläche Remove 48 (136 MB)" class="img-phone img-center" />

Die Zeile „Verified by cloud hash … · by size …“ zeigt, wie jedes Element abgeglichen wurde. Der Screenshot (auf einem iPhone aufgenommen) stammt von einem Demo-Server, der keinen Hash liefert, deshalb wurden dort alle 48 Elemente über die Größe abgeglichen.

### Schritt 7 — Entfernen und das Sicherheitsnetz behalten

1. Tippen Sie auf `Remove {count} ({size})`.

Sie sehen jetzt, wie der freie Speicher des Handys steigt. Entfernte Elemente landen im Android-Systempapierkorb und im eigenen **Trash** der App und bleiben 30 Tage lang wiederherstellbar. Die OneDrive-Kopien werden nie angetastet.

## iPhone und Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 oder neuer | Verfügbar; mit eingeschalteten iCloud-Fotos erreicht das Löschen auch Ihre anderen Apple-Geräte |
| Wohin entfernte Elemente gehen | Systempapierkorb und In-App-**Trash**, 30 Tage | „Zuletzt gelöscht“, 30 Tage |
| Hintergrund-Backup | Vordergrunddienst; Akkunutzung **Unrestricted** | iOS entscheidet, wann die App läuft; das meiste wird bei geöffneter App hochgeladen |
| PLUS erhalten | Lizenzschlüssel oder QR-Import aus RcloneView Desktop | In-App-Kauf, Lizenzschlüssel oder QR-Import |

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| „Media backup is a PLUS feature“ | Keine PLUS-Lizenz auf dem Handy | **Register license** verwenden oder den QR-Code aus RcloneView Desktop importieren |
| Anmeldung bei geschäftlichem OneDrive verlangt Administratorgenehmigung | Ihre Organisation blockiert nicht genehmigte Apps; die App meldet sich mit rclones gemeinsamer Client-ID an | Bitten Sie Ihren Administrator um Genehmigung (Path A in [„Need admin approval“ beim Verbinden von OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)) |
| Elemente schlagen nach Wochen ohne Probleme fehl | Die OneDrive-Anmeldung ist abgelaufen | „Re-authenticate“ an der Cloud verwenden, dann **Retry** |
| Uploads stoppen bei ausgeschaltetem Bildschirm | Die Akkuverwaltung hat die App pausiert | Akkunutzung auf **Unrestricted** stellen |
| Weniger Elemente zum Entfernen angeboten als erwartet | Sie stimmten nicht mit ihrer Cloud-Kopie überein oder wurden bearbeitet | Die Ausschlussgründe lesen; **Run check now** ausführen und erneut prüfen |

## FAQ

**Löscht das Entfernen von Fotos auf dem Handy sie auch aus OneDrive?** Nein. Free up space betrifft nur das Handy, und Media Backup löscht nie Dateien in der Cloud.

**Ich habe ein Foto entfernt, das ich auf dem Handy behalten wollte. Bekomme ich es zurück?** Ja, 30 Tage lang aus dem Systempapierkorb oder dem In-App-**Trash**. Danach laden Sie es im Dateibrowser der App aus OneDrive herunter.

**Muss ich einen Server einrichten, wie bei einer selbst gehosteten Foto-App?** Nein. Die App verbindet sich direkt mit OneDrive; ein Heimserver ist optional, nicht erforderlich.

## Was kostenlos ist und was PLUS braucht

- OneDrive hinzufügen, QR-Import vom Desktop, Durchsuchen und Herunterladen: kostenlos.
- Media Backup und Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).

iPhone: PLUS per In-App-Kauf erwerben. Android: per Lizenzschlüssel oder QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn die Kamerafotos sicher in OneDrive liegen, sehen Sie in [RcloneView Mobile: Handy mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud), was die App sonst noch mit dieser Cloud kann. Sie nutzen bereits RcloneView Desktop? Importieren Sie alle Remotes mit einem QR-Code, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile holen** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Verwandte Anleitungen:**

- [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: Handy mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google-Speicher voll? Neue Handyfotos in einer anderen Cloud sichern — OneDrive, Dropbox oder pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud, eingerichtet vom Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
