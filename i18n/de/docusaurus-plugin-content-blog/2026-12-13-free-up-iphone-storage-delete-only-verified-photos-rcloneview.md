---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "iPhone-Speicher freigeben, ohne Fotos zu verlieren: Nur löschen, was in deiner Cloud geprüft ist — mit RcloneView Mobile"
authors:
  - steve
description: "iPhone-Speicher freigeben, ohne Fotos zu verlieren: RcloneView Mobile sichert nach OneDrive, Dropbox oder S3 und entfernt dann nur Fotos, die mit ihrer Cloud-Kopie abgeglichen sind."
keywords:
  - iPhone-Speicher freigeben ohne Fotos zu verlieren
  - Fotos nach dem Backup sicher vom iPhone löschen
  - iPhone-Speicher voll Fotos Backup OneDrive
  - iPhone-Fotos in Dropbox sichern und löschen
  - Foto-Backup vor dem Löschen auf dem iPhone prüfen
  - RcloneView Mobile Free up space iPhone
  - iPhone-Fotos ohne iCloud-Abo sichern
  - Familienfotos in der eigenen Cloud sichern
  - Zuletzt gelöscht 30 Tage iPhone Backup
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iPhone-Speicher freigeben, ohne Fotos zu verlieren: Nur löschen, was in deiner Cloud geprüft ist — mit RcloneView Mobile

:::tip[Kurze Antwort]

- Sichere die Aufnahmen mit **Media Backup** (PLUS) nach OneDrive, Dropbox oder in einen S3-Bucket und führe dann **Delete backed-up photos from phone** (PLUS) aus: Es entfernt nur Elemente, die ihrer Cloud-Kopie entsprechen, und legt sie für 30 Tage in „Zuletzt gelöscht“.
- Sechs Schritte auf dem iPhone, kein Computer nötig. Prüfe zuerst, ob iCloud-Fotos aktiviert ist: Dann löscht das Löschen auf dem iPhone auch in iCloud.
- Beide Funktionen brauchen PLUS: Kaufe es in der App oder übernimm es aus RcloneView Desktop. Hier erhältlich: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Das iPhone meldet „Speicher fast voll“, und fast alles davon sind fünf Jahre Kinderfotos: Geburtstage, erste Schritte, Schulaufführungen in 4K. Du möchtest diese Bilder in einer Cloud haben, für die du ohnehin zahlst, etwa OneDrive aus einem Microsoft-365-Familienabo oder eine Dropbox für die Arbeit, und dann vom Handy entfernen, ohne Gefahr, dass ein gelöschtes Foto nie hochgeladen wurde.

<!-- truncate -->

## Bevor du beginnst

- Ein iPhone mit iOS 15.0 oder neuer und ein Ladegerät. Das erste Backup lädt die gesamte Mediathek hoch.
- Eine Cloud mit Platz für die Fotos. RcloneView Mobile verbindet sich direkt mit 68 Clouds; diese Anleitung nutzt OneDrive, Dropbox oder einen Amazon-S3-Bucket als Beispiele. Google Photos funktioniert als Ziel für diese Aufgabe nicht, weil Free up space (PLUS) für Google-Photos-Ziele nicht angeboten wird.
- Eine PLUS-Lizenz. Es gibt keine Testversion in der App.
- **Deine iCloud-Fotos-Einstellung.** Apple weist darauf hin, dass bei aktivierten iCloud-Fotos ein auf einem Gerät gelöschtes Foto auf allen Geräten gelöscht wird, die mit demselben Apple Account angemeldet sind, Stand Dezember 2026 ([Apple Support](https://support.apple.com/en-us/108922)). Das ist in Ordnung, wenn deine andere Cloud jetzt das Zuhause dieser Fotos ist. Wenn die iCloud-Kopien bleiben sollen, entferne nichts, bis du dich entschieden hast.

## Einrichten

### Schritt 1 — PLUS auf dem iPhone erhalten

1. Installiere **RcloneView: Photo Backup** aus dem App Store.
2. Wähle einen Weg, PLUS zu aktivieren: Kaufe **Plus Yearly** oder **Plus Lifetime** als In-App-Kauf, registriere einen vorhandenen Lizenzschlüssel oder übernimm die Lizenz per QR-Import aus RcloneView Desktop (Schritt 2).

Du solltest jetzt im Kontobereich der **Settings** deine Lizenz sehen, nicht „Using RcloneView for free“. PLUS schon auf einem anderen iPhone gekauft? Nutze **Restore Purchases**.

### Schritt 2 — Die Familien-Cloud verbinden

1. Füge auf dem Tab **Home** mit **Add manually** eine Cloud hinzu: Suche nach OneDrive oder Dropbox und melde dich auf der Seite an, die sich in der App öffnet. Für einen S3-Bucket gibst du Access Key, Secret Key und Region ein.
2. Oder, wenn die Cloud bereits auf einem Computer in RcloneView Desktop eingerichtet ist, klicke dort auf **Send to Mobile**, tippe dann auf dem iPhone auf **Import from Desktop** → **Start QR Scan** und gib die 6-stellige PIN ein. Der QR-Code ist 60 Sekunden gültig.

Du solltest die Cloud jetzt unter „My clouds“ sehen. Tippe einmal darauf, um sicherzugehen, dass sich die Ordner öffnen.

### Schritt 3 — Media Backup starten

1. Öffne den Tab **Media Backup** (PLUS) und erlaube den Zugriff auf Fotos. Wählst du eingeschränkten Zugriff, zeigt die App „Only the photos you selected will be backed up“; tippe auf **Change selection**, um ihn zu erweitern.
2. Wähle unter „Where do we back up?“ die Cloud und einen Ordner, z. B. `Family/iPhone-Mum`.
3. Behalte die Standard-Ordnerstruktur **Year / Month folders** bei.
4. Unter „Backup rules“ ist **Only on Wi-Fi** standardmäßig an und **Minimum battery** auf 30 %. Fotos und Videos sind enthalten; Screenshots sind aus, solange du sie nicht einschaltest.
5. Tippe auf **Start backup**.

Du solltest jetzt „Looking through your media“ sehen und danach eine steigende Anzahl. HEIC-Fotos werden unverändert als HEIC hochgeladen. Bei einem Live Photo wird nur das Standbild gesichert.

Auf dem iPhone entscheidet iOS, wann die App im Hintergrund arbeiten darf, daher passiert der Großteil des Uploads bei geöffneter App. Lass sie beim ersten Durchlauf über Nacht geöffnet, am Ladegerät und im WLAN.

### Schritt 4 — Bestätigen, dass jedes Element in der Cloud angekommen ist

1. Scrolle auf dem Tab **Media Backup** nach unten zu den Backup-Einstellungen.
2. Tippe unter der Integritätsprüfung auf **Run check now**. Sie vergleicht die Fotos auf dem iPhone mit den Kopien in der Cloud und lädt Fehlendes hoch.
3. Schalte **Monthly auto check** ein, damit sich der Vergleich von selbst wiederholt.

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="Backup-Einstellungen von RcloneView Mobile auf dem iPhone: Folder structure auf Year / Month, Schalter Monthly auto check, Run check now, Delete backed-up photos from phone und Disable backup" class="img-phone img-center" />

Du solltest jetzt „All items verified (\{count\})“ sehen. Steht dort „Missing files detected“, lass den Upload fertig laufen und starte die Prüfung erneut.

## Den Speicher freigeben

### Schritt 5 — Vor dem Löschen die Prüfung starten

1. Tippe in derselben Einstellungsliste auf **Delete backed-up photos from phone**.
2. Lies den Startbildschirm: Er nennt, wie viele gesicherte Elemente geprüft werden, dass jedes mit seiner Cloud-Kopie verglichen wird und dass die Cloud nicht angetastet wird.
3. Tippe auf **Start check**.

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="Startbildschirm von Delete backed-up photos from phone in RcloneView Mobile: 48 gesicherte Elemente werden mit ihren Cloud-Kopien abgeglichen, die Cloud bleibt unberührt, entfernte Elemente lassen sich 30 Tage wiederherstellen, dazu eine Schaltfläche Start check" class="img-phone img-center" />

Im Hintergrund wird jedes Element erneut mit der Cloud abgeglichen: über den Hash der Cloud, die Größe und die beim Hochladen gespeicherte Prüfsumme. Nur exakte Übereinstimmungen werden angeboten.

### Schritt 6 — Prüfen, dann entfernen

1. Sieh dir die Zusammenfassung an: die Anzahl der Elemente und ihren Speicherplatz, nach Monat gruppiert.
2. Prüfe die ausgelassenen Elemente und die Gründe. „Original is only in iCloud“ bedeutet, dass das vollständige Original nicht auf dem iPhone liegt und die App es daher nicht zum Entfernen anbietet. „Edited — the original wasn't backed up“ lässt deine bearbeiteten Aufnahmen auf dem Handy. Live Photos sind standardmäßig ausgeschlossen; schließt du sie ein, geht der Bewegungsteil verloren.
3. Tippe auf `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Prüfergebnis in RcloneView Mobile: 48 entfernbare Elemente, etwa 136 MB, Fotos nach Monat gruppiert und alle ausgewählt, mit einer Schaltfläche Remove 48 (136 MB)" class="img-phone img-center" />

## Prüfen, ob es geklappt hat

1. Sieh dir den freien Speicher des iPhones erneut in der iOS-App Einstellungen an.
2. Öffne in der Fotos-App das Album **Zuletzt gelöscht**: Die entfernten Elemente warten dort 30 Tage.
3. Öffne in RcloneView Mobile die Cloud auf dem Tab **Home** und gehe in den Ordner dieses Monats. Die Kopien sind alle da; Free up space löscht nie Cloud-Dateien.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Free up space | Verfügbar | Android 11 oder neuer |
| Wohin entfernte Elemente gehen | Fotos „Zuletzt gelöscht“, 30 Tage | System-Papierkorb plus der eigene **Trash** der App, 30 Tage |
| Backup im Hintergrund | Wenn iOS es zulässt; meist bei geöffneter App | Läuft als Vordergrunddienst weiter |
| PLUS erhalten | In-App-Kauf, ein Lizenzschlüssel oder QR-Import aus Desktop | Ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| „Media backup is a PLUS feature“ | Kein PLUS auf diesem iPhone | In der App kaufen, **Restore Purchases** nutzen oder aus Desktop importieren |
| Das Backup kommt über Nacht kaum voran | Die App war geschlossen; iOS führt sie im Hintergrund nur ab und zu aus | Am Ladegerät und im WLAN geöffnet lassen |
| „Backup hasn't progressed for a day“ | Das Backup wartet auf WLAN oder Akku, oder Elemente schlagen wiederholt fehl | Backup-Regeln prüfen, den Fehlergrund lesen und auf **Retry** tippen |
| Viele Fotos als „Original is only in iCloud“ gelistet | Die Originale liegen in iCloud, nicht auf dem iPhone | Nichts zu tun: Sie werden nicht entfernt, also geht nichts verloren |
| Weniger Elemente angeboten als erwartet | Einige entsprechen ihrer Cloud-Kopie noch nicht | **Run check now**, dann erneut **Start check** |

## FAQ

**Werden die Fotos dadurch aus meiner Cloud gelöscht?** Nein. Das Backup kopiert nur, und beim Freigeben von Speicher werden die Cloud-Kopien nie angetastet.

**Das iPhone meines Partners nutzt dasselbe iCloud-Konto. Was passiert?** Bei aktivierten iCloud-Fotos verschwinden entfernte Fotos von allen Geräten dieses Apple Accounts, also sprecht euch vorher ab.

**Kann ich nur bestimmte Alben auswählen?** Eine Auswahl pro Album gibt es nicht. Mit eingeschränktem Fotozugriff werden nur die ausgewählten Fotos gesichert.

## Was kostenlos ist und was PLUS braucht

- OneDrive, Dropbox oder S3 hinzufügen, QR-Import aus Desktop, Browsen und Herunterladen: kostenlos
- Media Backup mit der Integritätsprüfung: PLUS
- Delete backed-up photos from phone (Free up space): PLUS

Auf dem iPhone ist PLUS ein In-App-Kauf; unter Android aktivierst du es mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Schütze auch die Cloud-Kopie: [3-2-1-Backup zu Hause](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) zeigt, wie du vom Computer aus eine zweite Kopie auf ein NAS legst. Wenn du auch RcloneView Desktop nutzt, importierst du alle Remotes mit einem QR-Code, und eine PLUS-Lizenz deckt beide Apps ab.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Apple Support — Fotos löschen, wenn iCloud-Fotos aktiviert ist](https://support.apple.com/en-us/108922)

---

**Verwandte Anleitungen:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: Handy mit der eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Google-Speicher voll? Neue Handyfotos in einer anderen Cloud sichern](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud, eingerichtet vom Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
