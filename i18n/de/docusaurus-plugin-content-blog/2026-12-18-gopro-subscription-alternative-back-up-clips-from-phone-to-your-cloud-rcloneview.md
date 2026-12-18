---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "GoPro-Abo-Alternative: Die Clips auf Ihrem Handy in Ihrer eigenen Cloud sichern — Google Drive, OneDrive oder Backblaze B2"
authors:
  - kai
description: "Eine GoPro-Abo-Alternative: RcloneView Mobile sichert die Action-Cam-Clips auf Ihrem Handy in Google Drive, OneDrive oder Backblaze B2 und prüft sie."
keywords:
  - GoPro-Abo-Alternative die Clips auf Ihrem Handy in Ihrer eigenen Cloud sichern
  - GoPro-Abo-Alternative
  - GoPro-Clips vom Handy in Google Drive sichern
  - Action-Cam-Videos in OneDrive sichern
  - Handy-Videos in Backblaze B2 sichern
  - Action-Cam-Aufnahmen ohne Abo sichern
  - automatisches Video-Backup Android iPhone eigene Cloud
  - RcloneView Mobile Media Backup Videos
  - Handy-Video-Backup in der Cloud prüfen
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# GoPro-Abo-Alternative: Die Clips auf Ihrem Handy in Ihrer eigenen Cloud sichern — Google Drive, OneDrive oder Backblaze B2

:::tip[Kurze Antwort]

- Speichern Sie die Clips aus der App der Kamera in der Fotomediathek Ihres Handys und lassen Sie dann **Media Backup** (PLUS) in RcloneView Mobile jedes neue Foto und Video in einen Ordner in Google Drive, OneDrive oder Backblaze B2 kopieren.
- Fünf Schritte auf dem Handy: PLUS aktivieren, die Cloud hinzufügen, Ordner, Layout und Regeln wählen. **Check backup integrity** (PLUS) bestätigt, dass jeder Clip angekommen ist.
- Clouds hinzufügen und durchsuchen ist kostenlos. iPhone: In-App-Kauf. Android: ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Sie filmen mit einer Action-Cam, ziehen die besten Clips über die App der Kamera aufs Handy, und die einzige andere Kopie liegt in einer Abo-Cloud, die Sie kündigen möchten. Sie wollen die Clips in einem Speicher haben, den Sie bereits bezahlen oder selbst kontrollieren, hochgeladen über Hotel- und Campingplatz-WLAN, das mitten in einer 4K-Datei abbricht.

<!-- truncate -->

## Bevor Sie beginnen

- **Die Clips müssen in der Fotomediathek des Handys sein.** Media Backup (PLUS) liest die Fotos-App auf dem iPhone und die Galerie auf Android. Speichern oder exportieren Sie jeden Clip dorthin aus der GoPro-Quik-App (oder der App von DJI). RcloneView verbindet sich weder mit der Kamera noch mit der GoPro-Cloud und kann nichts von dort importieren.
- **Sie kündigen das Abo?** Prüfen Sie vor der Kündigung die Bedingungen von GoPro, damit Sie wissen, was mit den dort gespeicherten Aufnahmen passiert.
- **Ein Handy** mit iOS 15 oder neuer oder Android 7.0 oder neuer.
- **Ein Cloud-Konto:** Google Drive, OneDrive oder ein Backblaze-B2-Bucket mit **Application Key ID** und **Application Key** ([Backblaze: App-Schlüssel erstellen](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
- **Eine PLUS-Lizenz.** Media Backup braucht sie, und die App hat keine In-App-Testversion.

## Einrichten

### Schritt 1 — Die App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play oder dem App Store.
2. iPhone: Kaufen Sie PLUS in der App („Plus Yearly“ oder „Plus Lifetime“). Android: Öffnen Sie **Settings** › License Management und nutzen Sie **Register license** (E-Mail und 16-stelliger Schlüssel) oder **Import QR from desktop**.

Jetzt sollten Sie in **Settings** Ihre Lizenz statt „Using RcloneView for free“ sehen.

### Schritt 2 — Ihre Cloud hinzufügen

1. Tippen Sie auf dem Onboarding-Bildschirm auf **Add manually** oder öffnen Sie die Auswahl **Add a cloud** über **Home**.
2. **Google Drive oder OneDrive:** Geben Sie den Namen ins Suchfeld ein, wählen Sie den Dienst aus und melden Sie sich im In-App-Browser an.
3. **Backblaze B2:** Suchen Sie nach `b2`, wählen Sie es aus und geben Sie die Key ID in `account` und den Application Key in `key` ein ([rclone B2](https://rclone.org/b2/)).
4. Benennen Sie das Remote, zum Beispiel `ClipsB2`, und speichern Sie.

Jetzt sollten Sie die Cloud unter „My clouds“ auf der Registerkarte **Home** sehen. Die App spricht direkt mit 68 Clouds, ohne Server dazwischen. Schon in RcloneView Desktop eingerichtet? Tippen Sie stattdessen auf **Import**, scannen Sie den **Send to Mobile**-QR-Code und geben Sie die 6-stellige PIN ein; keine erneute Anmeldung.

Google Drive auf dem Handy meldet sich über rclones gemeinsamen OAuth-Client an, daher können wir nicht versprechen, wie lange diese Anmeldung stabil bleibt. Für ein Archiv, um das Sie sich nicht kümmern wollen, nutzt B2 stattdessen Schlüssel.

### Schritt 3 — Den Zielordner wählen

1. Öffnen Sie die Registerkarte **Media Backup**, gehen Sie durch die Einführung und erlauben Sie den Zugriff auf Fotos und Videos.
2. Wählen Sie unter „Where do we back up?“ Ihre Cloud und geben Sie einen Ordner ein, zum Beispiel `action-cam`.

Jetzt sollten Sie Cloud und Ordner ausgewählt sehen. Es gibt ein Sicherungsziel pro Handy, wählen Sie also die Cloud, die Sie behalten möchten.

### Schritt 4 — Das Ordnerlayout wählen

1. Behalten Sie unter „Folder layout“ **Year / Month folders** bei.

Jetzt sollten Sie das Layout in der Übersicht sehen. Eine Reise im Juli landet in `2026/07`.

### Schritt 5 — Regeln festlegen und starten

1. Lassen Sie unter „Backup rules“ **Only on Wi-Fi** eingeschaltet (Standard), damit 4K-Clips nie Ihre mobilen Daten verbrauchen.
2. Lassen Sie **Minimum battery** auf 30 %.
3. Lassen Sie **Videos** eingeschaltet. Schalten Sie **Photos** aus, wenn Sie nur Clips möchten; Screenshots sind standardmäßig aus.
4. Tippen Sie auf **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Backup-rules-Bildschirm von RcloneView Mobile mit eingeschaltetem Only on Wi-Fi, Minimum battery 30 %, eingeschalteten Photos und Videos, ausgeschalteten Screenshots und der Schaltfläche Start backup" class="img-phone img-center" />

Jetzt sollten Sie „Looking through your media“ sehen, während die App die Mediathek durchsucht, und danach die Anzahl der Uploads. Neue und vorhandene Clips werden in ihrem Originalformat hochgeladen.

## Große Clips über Reise-WLAN hochladen

- **Fehlgeschlagene Uploads:** Media Backup zeigt den Grund für jeden Fehler in einfachen Worten, mit **Retry**. Tippen Sie darauf, sobald Sie besseres WLAN haben.
- **Pause:** Sie können die Sicherung jederzeit pausieren, auch während sie auf WLAN oder Laden wartet.
- **Stillstand:** Bewegt sich einen Tag lang nichts, erhalten Sie „Backup hasn't progressed for a day“.
- **Android:** Die Sicherung läuft im Hintergrund weiter. Wenn der Akkumanager des Herstellers sie stoppt, stellen Sie die Akkunutzung der App auf **Unrestricted**.
- **iPhone:** iOS entscheidet, wann die App im Hintergrund arbeiten darf, daher passiert der Großteil der Uploads bei geöffneter App. Öffnen Sie die App auf Reisen im WLAN, während das Handy über Nacht lädt.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Media-backup-Bildschirm von RcloneView Mobile mit DONE 48 of 48 items, einem Zielordner mit Year / Month folders und Photos + Videos, Done 48, Pending 0, Errors 0, den Sicherungsregeln und der Karte Check backup integrity" class="img-phone img-center" />

Der Screenshot verwendet ein Demo-WebDAV-Ziel; bei Ihnen stehen dort Ihre Cloud und Ihr Ordner. **Done**, **Pending** und **Errors** zeigen auf einen Blick, ob noch Clips in der Warteschlange sind.

**RcloneView Mobile herunterladen** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Prüfen, ob es funktioniert hat

1. Öffnen Sie auf der Registerkarte **Home** Ihre Cloud und gehen Sie in `action-cam/2026/…`. Ihre Clips sollten dort sein.
2. Tippen Sie auf der Registerkarte **Media Backup** auf **Check backup integrity** (PLUS) und dann auf **Run check now**. Die App vergleicht die Medien des Handys mit der Cloud.
3. Schalten Sie **Monthly auto check** ein.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Media-backup-Bildschirm von RcloneView Mobile mit der Meldung All items verified (48) nach einer Integritätsprüfung" class="img-phone img-center" />

Jetzt sollten Sie „All items verified (N)“ sehen. „Missing files detected“ bedeutet, dass einige Clips nie angekommen sind; die Prüfung lädt sie erneut hoch.

## iPhone und Android

| | Android | iPhone |
|---|---|---|
| Hintergrund-Backup | Läuft weiter; Akkunutzung auf **Unrestricted** stellen | Gelegenheitsabhängig; der Großteil der Uploads passiert bei geöffneter App |
| Fotozugriff | Liest Originale mit Standortdaten | „Only the photos you selected will be backed up“, wenn Sie eingeschränkten Zugriff erteilt haben |
| PLUS erhalten | Lizenzschlüssel oder QR-Import aus RcloneView Desktop | In-App-Kauf, Lizenzschlüssel oder QR-Import |

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Ein Clip erscheint nie in der Sicherung | Er ist noch nur in der App der Kamera, nicht in der Fotomediathek | In Fotos oder der Galerie des Handys speichern, dann auf den nächsten Scan warten |
| „Media backup is a PLUS feature“ | Keine PLUS-Lizenz auf dem Handy | PLUS aktivieren (Schritt 1) |
| Uploads warten stundenlang | **Only on Wi-Fi** ist an und das Handy nutzt mobile Daten, oder der Akku liegt unter 30 % | WLAN verbinden und laden; auf dem iPhone die App geöffnet lassen |
| Fehlgeschlagene Elemente in Media Backup | Das WLAN ist mitten im Upload abgebrochen | Bei stabiler Verbindung auf **Retry** tippen |
| Google-Drive-Uploads stoppen mit einer Anmeldemeldung | Die Anmeldung ist abgelaufen | Beim Remote auf **Re-authenticate** tippen |

## FAQ

**Wird ein Clip, den ich auf dem Handy lösche, auch aus der Cloud entfernt?** Nein. Media Backup kopiert nur: „We never delete cloud files“.

**Kann ich die Clips danach vom Handy löschen?** Ja, mit **Free up space** (PLUS) in Media Backup. Es entfernt nur Elemente, die ihrer Cloud-Kopie entsprechen, und sie bleiben 30 Tage im Papierkorb des Handys. Ist iCloud-Fotos aktiviert, erreicht das Löschen auch iCloud. Auf Android braucht es Android 11+.

## Was kostenlos ist und was PLUS braucht

- Google Drive, OneDrive oder B2 hinzufügen, QR-Import vom Desktop, Durchsuchen und Übertragungen: kostenlos
- Media Backup: PLUS
- Check backup integrity: PLUS
- Free up space: PLUS (auf Android Android 11+)

iPhone: PLUS als In-App-Kauf erwerben. Android: ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sie schneiden auch am Computer? RcloneView Desktop sendet alle seine Remotes mit einem QR-Code ans Handy, und eine PLUS-Lizenz deckt beide Apps ab. Siehe [RcloneView Mobile: Handy sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**RcloneView Mobile herunterladen** („RcloneView: Photo Backup“): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [rclone B2](https://rclone.org/b2/) · [Backblaze: App-Schlüssel erstellen](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Verwandte Anleitungen:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [iPhone-Speicher freigeben, ohne Fotos zu verlieren: nur löschen, was in Ihrer Cloud geprüft ist](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Android-Fotos in OneDrive sichern und dann sicher Speicher auf dem Handy freigeben](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [Rohmaterial an das Google Drive Ihres Videoeditors senden, ohne es vorher herunterzuladen](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
