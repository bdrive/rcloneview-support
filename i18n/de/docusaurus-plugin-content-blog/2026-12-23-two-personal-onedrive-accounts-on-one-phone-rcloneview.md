---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "Zwei private OneDrive-Konten auf einem Smartphone öffnen, ohne sich abzumelden — mit RcloneView Mobile"
authors:
  - casey
description: "Zwei private OneDrive-Konten auf einem Smartphone öffnen, ohne sich abzumelden: Fügen Sie jedes als eigene Cloud in RcloneView Mobile hinzu, kostenlos auf iPhone und Android."
keywords:
  - "Zwei private OneDrive-Konten auf einem Smartphone öffnen, ohne sich abzumelden"
  - "zwei private OneDrive-Konten auf einem Smartphone"
  - "zweites privates OneDrive-Konto Android"
  - "mehrere OneDrive-Konten iPhone"
  - "OneDrive-App nur ein privates Konto"
  - "OneDrive-Konten wechseln ohne Abmelden"
  - "zwei Microsoft-Konten auf einem Smartphone"
  - "zwei Google-Drive-Konten in einer App"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Zwei private OneDrive-Konten auf einem Smartphone öffnen, ohne sich abzumelden — mit RcloneView Mobile

:::tip[Kurze Antwort]

- Die OneDrive-App nimmt jeweils nur ein privates Konto an. Fügen Sie in RcloneView Mobile jedes Microsoft-Konto als eigene Cloud hinzu, und beide bleiben angemeldet im Tab **Home**.
- Vier Schritte. Halten Sie beide E-Mail-Adressen und Passwörter bereit, dazu das Telefon oder die App für die Sicherheitscodes von Microsoft.
- Beide Konten hinzufügen, durchsuchen, hochladen und herunterladen ist Free. Direkt von einem Konto ins andere zu kopieren ist ein Sync-Job (PLUS).
- App holen: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Ein OneDrive enthält die Familienfotos unter einer alten Hotmail-Adresse. Das andere kam mit dem Outlook.com-Konto, das Sie heute nutzen. Jedes Mal, wenn Sie eine Datei aus dem "anderen" brauchen, melden Sie sich ab, melden sich an, warten auf einen Sicherheitscode und machen dann alles noch einmal, um zurückzukommen.

<!-- truncate -->

## Warum die OneDrive-App Sie zum Abmelden zwingt

Es ist eine Grenze der App, kein Fehler in Ihren Konten. Stand Dezember 2026 sagen Microsofts Seiten für [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) und [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) beide, dass Sie der OneDrive-App "nur ein privates Konto" hinzufügen können. Um ein anderes privates Konto zu öffnen, melden Sie sich vom aktuellen ab.

Sind Ihre beiden Konten ein privates und ein Geschäfts- oder Schulkonto, brauchen Sie diese Anleitung nicht. Die OneDrive-App kann beide halten und zwischen ihnen wechseln.

RcloneView Mobile verändert weder die OneDrive-App noch Ihre Konten. Es verbindet sich direkt mit OneDrive und speichert jede Anmeldung als eigene Cloud, sodass zwei private Konten zwei Einträge in einer Liste sind. Die OneDrive-App können Sie ebenfalls installiert lassen.

## Bevor Sie beginnen

- Ein iPhone mit iOS 15.0 oder neuer, oder ein Android-Smartphone mit Android 7.0 oder neuer.
- E-Mail-Adresse und Passwort beider Microsoft-Konten.
- Ein Merkmal, um die Konten zu unterscheiden, etwa ein Ordner, den es nur in einem davon gibt.

## Einrichten

### Schritt 1 — Die App installieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play oder dem App Store. So heißt RcloneView Mobile im Store.
2. Öffnen Sie die App und tippen Sie auf **Add manually**. Ein RcloneView-Konto müssen Sie nicht anlegen.

Sie sollten jetzt die Auswahl **Add a cloud** sehen.

### Schritt 2 — Das erste OneDrive-Konto hinzufügen

1. Tippen Sie `OneDrive` in das Suchfeld, oder wischen Sie durch "Frequently used".
2. Tippen Sie auf OneDrive. Geben Sie einen Namen ein, an dem Sie das Konto erkennen, zum Beispiel `OneDrive Family`.
3. Fahren Sie zur Anmeldeseite von Microsoft fort, die in einem Browser innerhalb der App öffnet. Melden Sie sich mit dem ersten Konto an und akzeptieren Sie die Berechtigungen.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="Auswahl Add a cloud in RcloneView Mobile mit Suchfeld, Import from Desktop, Frequently-used-Karten für Google Drive, Amazon S3, WebDAV und SFTP sowie einer Object-Storage-Liste" class="img-phone img-center" />

Sie sollten jetzt `OneDrive Family` unter "My clouds" im Tab **Home** sehen.

### Schritt 3 — Das zweite Konto hinzufügen

1. Tippen Sie unter **Home** auf die Schaltfläche **+**, um **Add a cloud** erneut zu öffnen.
2. Wählen Sie noch einmal OneDrive und vergeben Sie einen anderen Namen, zum Beispiel `OneDrive Personal`.
3. Bevor Sie auf der Anmeldeseite etwas akzeptieren, sehen Sie nach, welches Konto angezeigt wird. Wird das erste angeboten, wählen Sie ein anderes Konto und geben die zweite E-Mail-Adresse ein.

Sie sollten jetzt zwei OneDrive-Einträge unter "My clouds" sehen. Das Hinzufügen des zweiten hat das erste nicht abgemeldet.

### Schritt 4 — Beide öffnen

1. Tippen Sie auf `OneDrive Family` und suchen Sie den Ordner, den es nur dort gibt.
2. Gehen Sie zurück zu **Home**, tippen Sie auf `OneDrive Personal` und prüfen Sie dessen eigene Ordner.

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="Tab Home in RcloneView Mobile mit My device oben und vier Demo-Einträgen unter My clouds: Home NAS WebDAV, SFTP Server, S3 Archive und Encrypted NAS, dazu eine Plus-Schaltfläche" class="img-phone img-center" />

Der Screenshot zeigt Demo-Clouds. Bei Ihnen stehen an derselben Stelle die beiden OneDrive-Namen, und zum Wechseln des Kontos tippen Sie auf den anderen Namen.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Prüfen, ob es geklappt hat

1. Schließen Sie die App vollständig und öffnen Sie sie wieder. Beide Einträge sollten sich ohne Passwort öffnen.
2. Laden Sie eine kleine Testdatei in ein Konto hoch: Öffnen Sie einen Ordner, tippen Sie auf die Hochladen-Schaltfläche und wählen Sie **Photos & videos**, **Take photo** oder **Files**.
3. Öffnen Sie den Tab **Transfers**. Die Datei sollte unter "Recently completed" erscheinen.
4. Prüfen Sie, dass die Datei in diesem Konto liegt und nicht im anderen.

## Eine Datei von einem Konto ins andere bringen

**Move** und **Copy** im Dateibrowser arbeiten innerhalb einer Cloud. Ihre beiden Konten zählen als zwei Clouds, wählen Sie also eine dieser Möglichkeiten:

- **Ein paar Dateien, Free:** Öffnen Sie im ersten Konto das Menü "⋯" der Datei und tippen Sie auf **Download**. Öffnen Sie dann das zweite Konto, tippen Sie auf die Hochladen-Schaltfläche, wählen Sie **Files** und dann die eben gespeicherte Datei. Sie läuft über Ihr Smartphone, braucht also Speicherplatz und zweimal Datenvolumen.
- **Ganze Ordner, mit einem Sync-Job (PLUS):** Legen Sie im Tab **Sync** einen **New Sync job** an, mit einem OneDrive als Quelle und dem anderen als Ziel. Wählen Sie **Backup**, das am Ziel nie löscht, und nutzen Sie **Preview changes**, bevor Sie ihn ausführen. Die Dateien müssen nicht erst auf dem Smartphone gespeichert werden.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Speicherort von **Download** | Dateien-App > RcloneView | Download/RcloneView |
| "My device" in der App | Nur der eigene Ordner der App | Gesamter gemeinsamer Speicher, nachdem Sie "All files access" erteilt haben |
| Wo die Anmeldungen liegen | iOS Keychain | Android Keystore |
| PLUS erhalten | In-App-Kauf | Ein Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| Beide Einträge zeigen dieselben Dateien | Die Anmeldeseite hat das erste Konto wiederverwendet | Öffnen Sie unter **Home** das Menü "⋯", entfernen Sie den zweiten Eintrag mit **Delete** und wiederholen Sie Schritt 3. Das entfernt die Verbindung; Dateien in der Cloud bleiben, wie sie sind |
| Bei einem Konto erscheint "Re-authenticate" | Diese Anmeldung ist abgelaufen | Tippen Sie darauf und melden Sie sich mit demselben Konto an. Das andere ist nicht betroffen |
| Sie finden eine Datei nicht über ihren Namen | Die App hat keine Suche innerhalb einer Cloud | Öffnen Sie den Ordner und sortieren Sie nach **Name** oder **Date** |
| "Sync is a PLUS feature" | Sie haben den Tab **Sync** mit Free geöffnet | Für ein paar Dateien: **Download**, dann hochladen |

## FAQ

**Kann ich ein drittes Konto hinzufügen?** Ja. Wiederholen Sie Schritt 3 mit einem weiteren Namen.

**Geht das auch mit zwei Google-Drive- oder Dropbox-Konten?** Ja. Wählen Sie unter **Add a cloud** Google Drive oder Dropbox, einmal pro Konto. Die App unterstützt 68 Clouds, und verschiedene Dienste stehen in derselben Liste.

**Laufen meine Dateien über Ihre Server?** Nein. Die App spricht direkt mit OneDrive, ohne Server dazwischen.

## Was kostenlos ist und was PLUS braucht

- Beide OneDrive-Konten hinzufügen und nebeneinander in der Liste öffnen: Free.
- Hochladen, **Download**, umbenennen, löschen sowie innerhalb eines Kontos verschieben oder kopieren: Free.
- Der Tab **Transfers**: Free.
- Sync-Jobs zwischen den beiden Konten: PLUS.

iPhone: PLUS als In-App-Kauf erwerben. Android: Mit einem Lizenzschlüssel oder per QR-Import aus RcloneView Desktop aktivieren. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sind beide Konten auf dem Smartphone, machen Sie dasselbe am Computer: [ein zweites privates OneDrive auf einem PC öffnen](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview). Sind beide bereits in RcloneView Desktop, können Sie alle Remotes mit einem QR-Code auf das Smartphone importieren, statt sich erneut anzumelden, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Microsoft-Support: OneDrive unter Android verwenden](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Microsoft-Support: OneDrive unter iOS verwenden](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**Verwandte Anleitungen:**

- [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — trotzdem ein zweites privates OneDrive öffnen](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [Fotos und Dateien vom Smartphone auf ein NAS oder einen S3-Bucket hochladen (kostenlos)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: Ihr Smartphone mit Ihrer eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
