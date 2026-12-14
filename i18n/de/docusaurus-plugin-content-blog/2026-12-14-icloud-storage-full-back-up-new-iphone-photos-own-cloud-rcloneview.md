---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "iCloud-Speicher voll? Neue iPhone-Fotos stattdessen in der eigenen Cloud sichern — Google Drive, OneDrive oder Backblaze B2"
authors:
  - kai
description: "iCloud-Speicher voll? Sichern Sie neue iPhone-Fotos mit RcloneView Mobile weiter in Google Drive, OneDrive oder Backblaze B2, statt mehr iCloud-Speicher zu kaufen."
keywords:
  - iCloud-Speicher voll neue iPhone-Fotos stattdessen in der eigenen Cloud sichern
  - iCloud-Speicher voll Fotos werden nicht hochgeladen
  - iPhone-Fotos in Google Drive statt iCloud sichern
  - iPhone-Fotos automatisch in OneDrive sichern
  - iPhone-Foto-Backup zu Backblaze B2
  - Alternative zum Kauf von mehr iCloud-Speicher
  - RcloneView Mobile Media Backup iPhone
  - nach dem Backup Platz in iCloud und auf dem iPhone schaffen
  - iPhone-Fotos ohne iCloud+ sichern
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud-Speicher voll? Neue iPhone-Fotos stattdessen in der eigenen Cloud sichern — Google Drive, OneDrive oder Backblaze B2

:::tip[Kurze Antwort]

- Wenn iCloud voll ist, werden neue Fotos nicht mehr in iCloud-Fotos hochgeladen. Richten Sie **Media Backup** (PLUS) in RcloneView Mobile auf eine Cloud, die Sie bereits haben, etwa Google Drive, OneDrive oder einen Backblaze-B2-Bucket, dann landet jedes neue Foto und Video dort.
- Sechs Schritte auf dem iPhone, kein Computer und kein Terminal. Später kann **Delete backed-up photos from phone** (PLUS) nur die Fotos entfernen, die ihrer Cloud-Kopie entsprechen.
- Beide Funktionen brauchen PLUS (keine In-App-Testversion). App holen: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Ihr iPhone meldet ständig, dass der iCloud-Speicher voll ist, und Sie möchten nicht schon wieder ein Monats-Upgrade nur für Fotos. Dabei zahlen Sie bereits woanders für Speicher: OneDrive aus einem Microsoft-365-Abo, ein Google Drive mit freiem Platz oder einen Backblaze-B2-Bucket. Das Ziel ist einfach: Neue Fotos sollen ab jetzt sicher in dieser Cloud landen, ohne einen Computer dazwischen.

<!-- truncate -->

## Warum neue Fotos gerade gefährdet sind

Laut Apples Seite [iCloud-Speicher verwalten](https://support.apple.com/en-us/108922) (Stand Dezember 2026) sichert Ihr Gerät nicht mehr in iCloud, wenn der iCloud-Speicher voll ist, und neue Fotos und Videos werden nicht mehr in iCloud-Fotos hochgeladen. Jedes Bild, das Sie heute aufnehmen, existiert nur auf dem Telefon, bis etwas anderes es kopiert.

RcloneView Mobile schließt diese Lücke. Es ist eine auf rclone basierende App, die direkt mit 68 Clouds spricht, ohne Zwischenserver und ohne Konto, das Sie anlegen müssen. Dieser Beitrag richtet die Sicherung der Fotos und Videos auf Ihrem iPhone ab jetzt ein. Er exportiert keine Mediathek, die bereits nur in iCloud liegt.

## Bevor Sie beginnen

- Ein iPhone mit iOS 15.0 oder neuer, WLAN und ein Ladegerät. Der erste Durchlauf lädt alles auf dem Telefon hoch und dauert daher eine Weile.
- Ein Ziel mit freiem Speicher:
  - **Google Drive** oder **OneDrive**: Sie melden sich auf einer Seite an, die sich in der App öffnet.
  - **Backblaze B2**: Sie brauchen eine Application Key ID und einen Application Key aus Ihrem Backblaze-Konto; unsere [Backblaze-B2-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) zeigt, wo Sie sie erstellen.
- Eine PLUS-Lizenz: ein In-App-Kauf auf dem iPhone, ein Lizenzschlüssel, den Sie bereits besitzen, oder die Lizenz, die beim Import aus RcloneView Desktop mitkommt.

## Einrichten

### Schritt 1 — App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus dem App Store.
2. Kaufen Sie **Plus Yearly** oder **Plus Lifetime** in der App, oder registrieren Sie einen vorhandenen Lizenzschlüssel.

Im Kontobereich von **Settings** sollte jetzt Ihr Lizenztyp statt "Using RcloneView for free" stehen.

### Schritt 2 — Die Cloud verbinden, die die Fotos aufnimmt

1. Wählen Sie im Tab **Home** **Add manually** und suchen Sie Ihre Cloud ("Search — S3, SFTP, Drive…").
2. Bei Google Drive oder OneDrive melden Sie sich an und erlauben den Zugriff. Bei Backblaze B2 fügen Sie die Key ID und den Application Key ein.
3. Schon auf einem Computer eingerichtet? Klicken Sie in RcloneView Desktop auf **Send to Mobile**, tippen Sie dann auf dem iPhone auf **Import from Desktop** → **Start QR Scan** und geben Sie die 6-stellige PIN ein. Eine Desktop-PLUS-Lizenz kommt mit dem Import mit.

Sie sollten die Cloud jetzt unter "My clouds" sehen. Öffnen Sie sie einmal, um sicherzugehen, dass die Ordner laden.

Ein Hinweis zu Google Drive: Die App meldet sich mit dem gemeinsamen Google-Client von rclone an, und laut [rclones Google-Drive-Dokumentation](https://rclone.org/drive/#making-your-own-client-id) (Stand Dezember 2026) wird dieser gemeinsame Client eingestellt. Verlassen Sie sich also nicht darauf, dass die Google-Anmeldung langfristig gültig bleibt. Mit OneDrive oder B2 stellt sich diese Frage nicht.

### Schritt 3 — Media Backup öffnen

1. Tippen Sie auf den Tab **Media Backup** (PLUS).
2. Lesen Sie den ersten Bildschirm, tippen Sie dann auf **Start backup** und erlauben Sie den Fotozugriff.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Tab Media Backup von RcloneView Mobile auf dem iPhone: Keep your photos and videos safe, mit Karten für jede Cloud, Uploads nur über WLAN und das Nie-Löschen von Cloud-Dateien, und eine Schaltfläche Start backup" class="img-phone img-center" />

Wenn Sie nur eingeschränkten Zugriff gewähren, meldet die App "Only the photos you selected will be backed up"; tippen Sie auf **Change selection**, um mehr einzubeziehen.

### Schritt 4 — Wählen, wohin die Fotos gehen

1. Tippen Sie unter "Where do we back up?" auf die Cloud aus Schritt 2.
2. Geben Sie einen Backup-Ordner ein, zum Beispiel `media-backup` oder `Photos/iPhone`.
3. Prüfen Sie die Pfadvorschau unten und fahren Sie fort.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Bildschirm Where do we back up? in RcloneView Mobile mit den verbundenen Clouds, eine davon ausgewählt, dem Backup-Ordner media-backup und einer Vorschau des Zielpfads" class="img-phone img-center" />

In dieser Liste sollten Sie Ihre eigenen Clouds sehen; der Screenshot zeigt Demo-Server. Ein Backup-Job bedeutet ein Ziel, wählen Sie also die Cloud, der Sie am meisten vertrauen.

### Schritt 5 — Ordnerstruktur und Regeln festlegen

1. Behalten Sie unter "Folder layout" **Year / Month folders** (Standard), damit jeder Monat seinen eigenen Ordner bekommt.
2. Lassen Sie unter "Backup rules" **Only on Wi-Fi** eingeschaltet und **Minimum battery** auf 30 %, sofern Sie keinen Grund zur Änderung haben.
3. Fotos und Videos sind enthalten. Schalten Sie Bildschirmfotos nur ein, wenn Sie diese auch möchten.
4. Tippen Sie auf **Start backup**.

Sie sollten jetzt "Looking through your media" sehen und dann einen Zähler, der mit jeder hochgeladenen Datei steigt. HEIC-Dateien kommen als HEIC an, unkonvertiert. Bei einem Live Photo wird nur das Standbild hochgeladen.

### Schritt 6 — Den ersten Durchlauf abschließen lassen

Auf dem iPhone entscheidet iOS, wann eine App im Hintergrund arbeiten darf, daher läuft die Hintergrundsicherung nur ab und zu. Lassen Sie RcloneView Mobile für den ersten Upload geöffnet am Ladegerät; danach folgen neue Fotos, sobald die App Zeit bekommt.

Wenn der Zähler nicht mehr steigt, scrollen Sie zu den Backup-Einstellungen und tippen Sie auf **Run check now**. Sie sollten "All items verified (\{count\})" sehen. "Missing files detected" bedeutet, dass die Prüfung Elemente gefunden hat, die noch nicht in der Cloud sind, und sie erneut hochlädt: Lassen Sie die App im WLAN geöffnet und wiederholen Sie die Prüfung später.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Platz in iCloud und auf dem iPhone schaffen

Die Sicherung allein beseitigt das Risiko, gibt aber keinen iCloud-Speicher zurück. Wenn iCloud-Fotos aktiviert ist, löscht laut Apples [Speicherseite](https://support.apple.com/en-us/108922) das Löschen eines Fotos auf einem Gerät es auf allen Geräten, die mit demselben Apple Account angemeldet sind, und Objekte in "Zuletzt gelöscht" zählen nicht zum iCloud-Speicher. Der nächste Schritt schafft also gleichzeitig Platz in iCloud und auf dem Telefon; sprechen Sie deshalb zuerst mit allen, die diesen Apple Account mitnutzen.

1. Tippen Sie in den Backup-Einstellungen auf **Delete backed-up photos from phone** (PLUS).
2. Tippen Sie auf **Start check**. Jedes Element wird mit seiner Cloud-Kopie verglichen, und nur exakte Übereinstimmungen werden angeboten.
3. Prüfen Sie das Ergebnis und die Gründe für ausgelassene Elemente, und tippen Sie dann auf `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Prüfergebnis von RcloneView Mobile auf dem iPhone: 48 Elemente können entfernt werden, etwa 136 MB, Fotos nach Monat gruppiert und alle ausgewählt, und eine Schaltfläche Remove 48 (136 MB)" class="img-phone img-center" />

Achten Sie auf "Original is only in iCloud". Das vollständige Original dieser Fotos liegt nicht auf dem iPhone, daher lässt die App sie in Ruhe. Entfernte Elemente bleiben normalerweise 30 Tage im Album "Zuletzt gelöscht" der Fotos-App, und die Cloud-Kopien werden nie angetastet. Eine Ausnahme nennt dieselbe Apple-Seite: Solange Sie Ihr iCloud-Speicherlimit überschreiten, werden gelöschte Fotos und Videos sofort entfernt und landen nicht in "Zuletzt gelöscht". Prüfen Sie den Ergebnisbildschirm also sorgfältig, bevor Sie auf Remove tippen.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Hintergrundsicherung | Gelegentlich: iOS wählt die Momente | Vordergrunddienst, der weiterläuft |
| Delete backed-up photos from phone | Verfügbar | Android 11 oder neuer |
| PLUS aktivieren | In-App-Kauf, Lizenzschlüssel oder QR-Import aus Desktop | Ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| "Media backup is a PLUS feature" | PLUS ist auf diesem iPhone nicht aktiv | In der App kaufen, Schlüssel registrieren oder aus Desktop importieren |
| Der Zähler bewegt sich über Nacht kaum | Die App war geschlossen, daher hat iOS sie nur kurz laufen lassen | App am Ladegerät und im WLAN öffnen |
| "Backup hasn't progressed for a day" | Wartet auf WLAN oder Akku, oder Elemente schlagen wiederholt fehl | Backup-Regeln prüfen, angezeigten Grund lesen, auf **Retry** tippen |
| Google Drive verlangt eine erneute Anmeldung | Die Google-Anmeldung ist abgelaufen | Bei der Cloud auf **Re-authenticate** tippen |
| Die meisten Fotos zeigen "Original is only in iCloud" | Die vollständigen Originale liegen in iCloud, nicht auf dem iPhone | Erwartet: Diese bleiben auf dem Telefon und in iCloud |

## FAQ

**Kopiert das meine alte iCloud-Mediathek nach Google Drive?** Nein. Es sichert die Fotos und Videos auf dem iPhone. Elemente, deren Original nur in iCloud liegt, werden beim Aufräumen nicht entfernt.

**Kann ich gleichzeitig in Google Drive und OneDrive sichern?** Nein: Ein Backup-Job bedeutet ein Ziel. Wählen Sie eine Cloud für Media Backup.

## Was kostenlos ist und was PLUS braucht

- Google Drive, OneDrive oder Backblaze B2 hinzufügen, Dateien durchsuchen, hoch- und herunterladen: kostenlos
- Import aus Desktop per QR: kostenlos
- Media Backup mit Integritätsprüfung: PLUS
- Delete backed-up photos from phone: PLUS

Auf dem iPhone kaufen Sie PLUS in der App; auf Android aktivieren Sie es mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald die Sicherung läuft, lesen Sie [iPhone-Speicher freigeben, ohne Fotos zu verlieren](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview) für einen genaueren Blick auf den Aufräumschritt. Wenn Sie auch RcloneView Desktop nutzen, können Sie alle seine Remotes mit einem QR-Code importieren, und eine PLUS-Lizenz deckt beide Apps ab.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Apple Support — iCloud-Speicher auf deinem Apple-Gerät verwalten](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**Verwandte Anleitungen:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [iPhone-Speicher freigeben, ohne Fotos zu verlieren: Nur löschen, was in Ihrer Cloud verifiziert ist](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile: das Telefon mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud, eingerichtet vom Desktop aus](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
