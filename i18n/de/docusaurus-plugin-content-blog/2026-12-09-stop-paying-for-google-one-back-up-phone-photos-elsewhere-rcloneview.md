---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "Google-Speicher voll? Neue Handyfotos in einer anderen Cloud gesichert halten — OneDrive, Dropbox oder pCloud"
authors:
  - steve
description: "Google-Speicher voll? Sichern Sie neue Handyfotos mit RcloneView Mobile Media Backup laufend in OneDrive, Dropbox oder pCloud, auf iPhone und Android, Schritt für Schritt."
keywords:
  - 'Google-Speicher voll? Neue Handyfotos in einer anderen Cloud sichern'
  - Google-Speicher voll Handyfotos
  - Handyfotos in OneDrive statt Google Fotos sichern
  - iPhone-Fotos automatisch in Dropbox sichern
  - Android-Fotos in pCloud sichern
  - Familienfotos ohne Google One sichern
  - automatische Fotosicherung in eine andere Cloud
  - RcloneView Mobile Media Backup
  - RcloneView Photo Backup App
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google-Speicher voll? Neue Handyfotos in einer anderen Cloud gesichert halten — OneDrive, Dropbox oder pCloud

:::tip[Kurze Antwort]

- Richten Sie die Fotosicherung des Handys auf eine Cloud, in der Sie schon Platz haben: **Media Backup** (PLUS) von RcloneView Mobile lädt die Fotos und Videos auf Ihrem Handy in einen OneDrive-, Dropbox- oder pCloud-Ordner hoch und fügt laufend neue hinzu.
- Sechs Schritte in der App auf iPhone oder Android, dann schalten Sie das Backup in Google Fotos aus, damit neue Bilder nicht mehr auf Googles Kontingent zählen. Halten Sie Ihre OneDrive-, Dropbox- oder pCloud-Anmeldung bereit.
- Cloud hinzufügen und Dateien durchsuchen ist kostenlos. Media Backup ist PLUS: iPhone per In-App-Kauf; Android mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop.
- **RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Das Banner „Speicher voll“ taucht immer wieder auf, und die Fotos Ihrer Kinder sind der Grund. Der kostenlose Speicher jedes Google-Kontos wird von Gmail, Google Drive und Google Fotos gemeinsam genutzt ([Google One-Hilfe](https://support.google.com/googleone/answer/9312312), Stand Dezember 2026), also frisst jedes neue Video vom Schultheater auch Platz für Ihre E-Mails. Sie zahlen schon für einen Microsoft 365 Family-Tarif, ein Dropbox- oder pCloud-Konto, und die neuen Fotos sollen lieber dorthin.

<!-- truncate -->

## Was sich ändert und was nicht

- **Es geht um die Fotos und Videos auf Ihrem Handy**: die schon vorhandenen und jedes neue, das Sie aufnehmen.
- **Ihre bestehende Google-Fotos-Mediathek wird nicht verschoben.** Drittanbieter-Apps können sie über Googles API nicht lesen: Seit dem 31. März 2025 verwaltet die Google Photos Library API nur Medien, die die App selbst hochgeladen hat ([Google Photos APIs updates](https://developers.google.com/photos/support/updates), Stand Dezember 2026). Für eine Kopie von allem, was schon in Google Fotos liegt, nutzen Sie Google Takeout, wie in [Google Fotos mit Google Takeout + RcloneView sichern](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

## Bevor Sie beginnen

- Ein Handy mit iOS 15 oder neuer bzw. Android 7.0 oder neuer.
- Ein OneDrive-, Dropbox- oder pCloud-Konto mit Platz für Ihre Fotos, und das Passwort dazu.
- Eine PLUS-Lizenz: Media Backup (PLUS) braucht eine, und die App hat keine In-App-Testversion.
- WLAN und ein Ladegerät in der Nähe für den ersten Lauf: Er lädt alles hoch, was schon auf dem Handy ist.

## Einrichten

### Schritt 1 — App installieren und PLUS holen

1. Installieren Sie **RcloneView: Photo Backup** aus dem App Store oder von Google Play.
2. PLUS holen:
   - **iPhone:** in der App kaufen ("Plus Yearly" oder "Plus Lifetime"). Der Kauf schickt auch einen Lizenzschlüssel an Ihre E-Mail-Adresse, den RcloneView Desktop ebenfalls akzeptiert.
   - **Android:** **Register license** mit Ihrer E-Mail-Adresse und dem 16-stelligen Schlüssel nutzen, oder den QR-Code aus RcloneView Desktop importieren.

Sie sollten jetzt Ihre Lizenz unter **Settings** sehen, zum Beispiel "Lifetime License" oder "Subscription · until \{date\}", statt "Using RcloneView for free".

### Schritt 2 — OneDrive, Dropbox oder pCloud hinzufügen

1. Tippen Sie auf dem ersten Bildschirm auf **Add manually** (oder **Import**, wenn die Cloud schon in RcloneView Desktop ist).
2. Geben Sie unter "Add a cloud" `OneDrive`, `Dropbox` oder `pCloud` ins Suchfeld ein und wählen Sie den Eintrag.
3. Melden Sie sich auf der Seite an, die sich in der App öffnet, und erlauben Sie den Zugriff.

Sie sollten die Cloud jetzt unter "My clouds" auf dem Tab **Home** sehen. Tippen Sie darauf und öffnen Sie einmal einen Ordner, um sicherzugehen, dass die Anmeldung funktioniert.

### Schritt 3 — Media Backup öffnen und Fotozugriff erlauben

1. Tippen Sie auf den Tab **Media Backup** und folgen Sie der Einführung.
2. Erlauben Sie den Zugriff auf Fotos und Videos, wenn das Handy fragt.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Erster Bildschirm von RcloneView Mobile Media Backup: Keep your photos and videos safe, mit Karten für jede Cloud, nur WLAN und kein Löschen von Cloud-Dateien, und einer Start backup-Schaltfläche" class="img-phone img-center" />

Wenn Sie auf dem iPhone nur einige Fotos erlauben, meldet die App "Only the photos you selected will be backed up". Für ein Familienarchiv erlauben Sie den vollen Zugriff, oder tippen später auf "Change selection".

Der nächste Bildschirm sollte jetzt "Where do we back up?" fragen.

### Schritt 4 — Cloud und Ordner wählen

1. Tippen Sie unter "Where do we back up?" auf die Cloud aus Schritt 2.
2. Legen Sie den Sicherungsordner fest. Sichern beide Eltern in dasselbe OneDrive oder Dropbox, geben Sie jedem Handy einen eigenen Ordner, zum Beispiel `photos-mom` und `photos-dad`.
3. Prüfen Sie den vollständigen Pfad in der Vorschauzeile.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Bildschirm Where do we back up? mit Home NAS WebDAV ausgewählt unter SFTP Server, S3 Archive und Encrypted NAS, media-backup als Sicherungsordner und einer Pfadvorschau" class="img-phone img-center" />

Der Screenshot zeigt Demo-Server; Ihre Cloud erscheint in derselben Liste.

Jedes Handy hat ein Sicherungsziel.

### Schritt 5 — Ordnerstruktur wählen

1. Behalten Sie unter "Folder layout" die Voreinstellung **Year / Month folders**.

Jahres- und Monatsordner machen „Weihnachten 2026“ auch Jahre später leicht auffindbar.

### Schritt 6 — Regeln festlegen und starten

1. Lassen Sie unter "Backup rules" **Only on Wi-Fi** eingeschaltet, damit ein Urlaub im Ausland nicht Ihr Datenvolumen verbraucht.
2. Lassen Sie **Minimum battery** auf 30 %.
3. Lassen Sie **Photos** und **Videos** eingeschaltet. Screenshots sind standardmäßig aus; schalten Sie sie nur ein, wenn Sie sie möchten.
4. Tippen Sie auf **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="RcloneView Mobile Bildschirm Backup rules mit Only on Wi-Fi an, Minimum battery 30 Prozent, Photos und Videos an, Screenshots aus und der Start backup-Schaltfläche" class="img-phone img-center" />

Sie sollten jetzt "Looking through your media" sehen, während die App scannt, dann einen Upload-Zähler. Fotos werden im Originalformat hochgeladen: HEIC bleibt HEIC, und bei RAW+JPG-Paaren werden beide hochgeladen.

### Schritt 7 — Google Fotos davon abhalten, den Google-Speicher zu füllen

Tun Sie das erst, wenn die Integritätsprüfung unter „Prüfen, ob es funktioniert hat“ alle Elemente als bestätigt meldet, damit nie eine Lücke entsteht.

1. Öffnen Sie die Google Fotos-App und tippen Sie auf Ihr Profilbild.
2. Tippen Sie auf **Photos settings** › **Backup** und schalten Sie **Backup** aus ([Google Fotos-Hilfe](https://support.google.com/photos/answer/6193313), Schritte für Android, Stand Dezember 2026).

Sie sollten jetzt den Schalter **Backup** in Google Fotos ausgeschaltet sehen; neue Bilder gehen nur noch in Ihre andere Cloud.

## Prüfen, ob es funktioniert hat

1. Tippen Sie auf dem Tab **Media Backup** unter "Check backup integrity" auf **Run check now**. Es vergleicht die Medien auf Ihrem Handy mit den Kopien in der Cloud.
2. Warten Sie auf "All items verified (\{count\})". Steht dort "Missing files detected", lädt die App das Fehlende erneut hoch; führen Sie die Prüfung danach noch einmal aus.
3. Schalten Sie **Monthly auto check** ein.
4. Öffnen Sie die Cloud auf dem Tab **Home** oder auf Ihrem Computer und sehen Sie in einen `Year/Month`-Ordner.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Uploads im Hintergrund | iOS entscheidet, wann die App im Hintergrund laufen darf, daher geschieht der Großteil der Uploads bei geöffneter App. Öffnen Sie sie ab und zu im WLAN | Läuft als Vordergrunddienst. Stellen Sie die Akkunutzung der App auf "Unrestricted", damit der Akkusparmodus des Herstellers sie nicht stoppt |
| Live Photos | Nur das Standbild wird gesichert | — |
| PLUS erhalten | In-App-Kauf | Lizenzschlüssel oder QR-Import aus RcloneView Desktop |
| Free up space (PLUS) | Verfügbar | Android 11 oder neuer |

## Weiter: auch das Handy aufräumen

Sobald die Prüfung alles als bestätigt meldet, entfernt **Free up space** (PLUS, in Media Backup) vom Handy nur Elemente, die ihrer Cloud-Kopie entsprechen. Tippen Sie auf **Start check** und dann auf die Schaltfläche `Remove {count} ({size})`. Entfernte Elemente landen 30 Tage lang unter „Zuletzt gelöscht“ auf dem iPhone bzw. im System-Papierkorb und im **Trash** der App auf Android. Die Kopien in OneDrive, Dropbox oder pCloud werden nie angetastet. Auf einem iPhone mit aktivierten iCloud-Fotos wird ein entferntes Foto auch aus iCloud und von Ihren anderen Apple-Geräten entfernt.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| "Media backup is a PLUS feature" | Keine PLUS-Lizenz auf diesem Handy | PLUS in der App kaufen (iPhone), oder **Register license** / QR vom Desktop importieren (Android) |
| "Backup hasn't progressed for a day" | Kein WLAN, oder Akku unter **Minimum battery** | Mit WLAN verbinden und laden, oder "Backup rules" anpassen |
| Uploads stoppen, wenn die App geschlossen ist (Android) | Der Akkusparmodus schränkt die App ein | Akkunutzung auf "Unrestricted" stellen |
| Uploads kriechen auf dem iPhone | iOS lässt die App nur ab und zu im Hintergrund laufen | Die App im WLAN und beim Laden geöffnet lassen, bis der erste Lauf fertig ist |
| Ein Element scheitert mit einer Anmeldemeldung | Die OneDrive-, Dropbox- oder pCloud-Anmeldung ist abgelaufen | "Re-authenticate" für die Cloud nutzen, dann auf **Retry** tippen |

## FAQ

**Wird dadurch Platz in meinem Google-Konto frei?** Nicht von selbst. Es verhindert, dass neue Fotos hinzukommen, sobald das Google-Fotos-Backup aus ist. Platz wird nur frei, wenn Sie Elemente in Google Fotos löschen, also erstellen Sie zuerst eine Takeout-Kopie.

**Funktioniert es mit 68 Clouds oder nur mit diesen drei?** RcloneView Mobile funktioniert mit 68 Clouds. OneDrive, Dropbox und pCloud sind einfach gängige Wahl für Familien.

## Was kostenlos ist und was PLUS braucht

- OneDrive, Dropbox oder pCloud hinzufügen, Dateien durchsuchen, hoch- und herunterladen: kostenlos.
- Media Backup (automatische Foto- und Videosicherung): PLUS.
- Check backup integrity: PLUS, Teil von Media Backup.
- Free up space: PLUS (unter Android ab Android 11).

iPhone: PLUS in der App kaufen. Android: mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Liegen schon einige Jahre Fotos in Google Fotos? Exportieren Sie sie einmal mit Google Takeout und kopieren Sie sie in dieselbe Cloud, nach [Google Fotos mit Google Takeout + RcloneView sichern](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview). Wenn Sie RcloneView auf einem Computer nutzen, können Sie alle Remotes mit einem QR-Code (**Send to Mobile**) importieren, statt sich auf jedem Handy neu anzumelden, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Google One-Hilfe: So funktioniert Ihr Google-Speicher](https://support.google.com/googleone/answer/9312312) · [Google Fotos-Hilfe: Fotos und Videos sichern](https://support.google.com/photos/answer/6193313) · [Google Photos APIs: Updates](https://developers.google.com/photos/support/updates)

---

**Verwandte Anleitungen:**

- [RcloneView-Lizenztypen](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile: Handy mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google Fotos auf eine externe Festplatte oder ein NAS sichern — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Cloud-Speicher voll? 5 Wege, in mehreren Clouds Platz zu schaffen](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
