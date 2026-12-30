---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "Fotos und Videos aus der Feldarbeit automatisch vom Smartphone auf das OneDrive Ihrer Universität sichern — und überprüfen"
authors:
  - kai
description: "Sichern Sie Fotos und Videos aus der Feldarbeit mit RcloneView Mobile vom Smartphone auf das OneDrive Ihrer Universität: Datumsordner, WLAN-Regeln und Integritätsprüfung."
keywords:
  - Fotos und Videos aus der Feldarbeit automatisch vom Smartphone auf das Uni-OneDrive sichern
  - Backup von Feldarbeitsfotos
  - Handyfotos auf das OneDrive der Universität sichern
  - Forschungsdaten vom Smartphone sichern
  - OneDrive Geschäfts- oder Schulkonto Foto-Backup
  - Feldfotos in Datumsordnern in der Cloud sichern
  - Foto-Backup vom Smartphone überprüfen OneDrive
  - Need admin approval OneDrive Universität
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Fotos und Videos aus der Feldarbeit automatisch vom Smartphone auf das OneDrive Ihrer Universität sichern — und überprüfen

:::tip[Kurze Antwort]

- Richten Sie **Media Backup** (PLUS) in RcloneView Mobile auf einen Ordner im OneDrive Ihrer Universität. Es lädt neue Fotos und Videos in Datumsordner hoch, und **Check backup integrity** (PLUS) vergleicht das Smartphone mit der Cloud.
- Vier Schritte auf dem Smartphone, erledigt vor der Abreise: Bei einem Universitätskonto muss eventuell die IT die App genehmigen. Auf dem iPhone läuft der Großteil des Uploads, während die App geöffnet ist.
- OneDrive hinzuzufügen und zu durchsuchen ist kostenlos. iPhone: In-App-Kauf. Android: Lizenzschlüssel oder QR-Import aus RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Sie fotografieren Probeflächen, Grabungsschnitte, Intervieworte oder Messwerte mit dem Smartphone, und tagelang liegt dort die einzige Kopie. Sie möchten diese Dateien in dem Speicher haben, den Ihre Universität bereitstellt, nach Datum abgelegt, damit sie zu Ihren Feldnotizen passen, und mit dem Nachweis, dass nichts fehlt, bevor das Smartphone wieder in einer nassen Tasche verschwindet.

<!-- truncate -->

## Bevor Sie ins Feld aufbrechen

- **Prüfen Sie Ihren Datenmanagementplan.** Ob Feldfotos in eine Cloud dürfen, hängt davon ab, wie Ihre Einrichtung sie einstuft. Sehen Sie also zuerst in Ihren Datenmanagementplan oder fragen Sie das Forschungsdatenteam. Besondere Vorsicht gilt bei erkennbaren Personen und sensiblen Orten: Dateien werden im Originalformat hochgeladen, und auf Android gehört der eingebettete Standort dazu.
- **Testen Sie die OneDrive-Anmeldung auf dem Campus.** Viele Universitäten schränken ein, welche Apps sich mit einem Geschäfts- oder Schulkonto verbinden dürfen. Wenn die IT zustimmen muss, möchten Sie das diese Woche erfahren und nicht erst an der Feldstation.
- **Wissen Sie, was gesichert wird.** Media Backup (PLUS) umfasst die gesamte Fotomediathek des Smartphones, nicht ein einzelnes Album. Wenn private Bilder draußen bleiben müssen, siehe unten „Private Fotos heraushalten“.
- **Planen Sie Sprachaufnahmen gesondert.** Sie sind weder Fotos noch Videos, daher überspringt Media Backup sie. Einen kostenlosen manuellen Weg finden Sie in den FAQ.
- **Ein Smartphone** mit iOS 15 oder neuer oder Android 7.0 oder neuer und eine PLUS-Lizenz.

## Einrichten

### Schritt 1 — App installieren und PLUS aktivieren

1. Installieren Sie **RcloneView: Photo Backup** aus Google Play oder dem App Store.
2. Kaufen Sie PLUS auf dem iPhone in der App. Öffnen Sie auf Android **Settings** und verwenden Sie **Register license** mit Ihrer E-Mail-Adresse und Ihrem Lizenzschlüssel, oder übernehmen Sie die Lizenz per QR-Import aus RcloneView Desktop.

Sie sollten jetzt in **Settings** Ihren Lizenzstatus statt "Using RcloneView for free" sehen.

### Schritt 2 — Das OneDrive der Universität verbinden

1. Tippen Sie auf **Add manually** und suchen Sie in der Auswahl **Add a cloud** nach `OneDrive`.
2. Vergeben Sie einen Namen, den Sie nicht mit einem privaten Konto verwechseln, zum Beispiel `Uni OneDrive`.
3. Melden Sie sich auf der Microsoft-Seite, die sich in der App öffnet, mit Ihrer Universitätsadresse an und durchlaufen Sie die übliche Bestätigung Ihrer Einrichtung.

Sie sollten `Uni OneDrive` jetzt unter "My clouds" auf der Registerkarte **Home** sehen. Öffnen Sie es und prüfen Sie, ob Sie die Ordner wiedererkennen.

Zeigt Microsoft stattdessen "Need admin approval" oder "Approval required" an, hören Sie hier auf. Ihre Universität entscheidet, welche Apps Nutzer zulassen dürfen, wie Microsofts [Übersicht zur Einwilligung](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) erklärt (Stand Dezember 2026), und keine Einstellung in der App ändert das. Schicken Sie der IT einen Screenshot zusammen mit [dieser Erklärung der Meldung](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). Lehnt sie ab, fragen Sie, welchen Speicher sie unterstützt: Die App spricht direkt mit 68 Clouds, darunter Google Drive und SFTP-Server wie ein Rechner im Labor.

### Schritt 3 — Ordner und Datumsstruktur wählen

1. Öffnen Sie die Registerkarte **Media Backup**, gehen Sie die Einführung durch und erlauben Sie den Zugriff auf Ihre Fotos und Videos.
2. Wählen Sie unter "Where do we back up?" `Uni OneDrive` aus.
3. Geben Sie in **Backup folder path** einen Projektordner wie `Fieldwork/phone-photos` ein oder tippen Sie auf **Browse folders**, um einen auszuwählen. Tippen Sie auf **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Bildschirm Where do we back up? in RcloneView Mobile mit einem ausgewählten Demo-WebDAV-Remote, drei weiteren Demo-Remotes, dem auf media-backup gesetzten Feld Backup folder path, Browse folders, einer Pfadvorschau und der Schaltfläche Continue" class="img-phone img-center" />

Die Vorschau unter dem Pfadfeld zeigt, wo die Dateien landen, mit Ihrem Remote anstelle der Demo-Remotes im Screenshot. Die App hat genau ein Backup-Ziel; wählen Sie also das Konto, das die Projektunterlagen aufnehmen soll.

4. Wählen Sie unter "Folder layout" **Year / Month / Day folders** und tippen Sie auf **Continue**.

Sie sollten jetzt den Bildschirm "Backup rules" sehen. Mit einem Ordner pro Tag lassen sich Fotos schnell einer datierten Notizbuchseite zuordnen.

### Schritt 4 — Regeln festlegen und starten

1. Lassen Sie unter "Backup rules" **Only on Wi-Fi** eingeschaltet (Standard), wenn mobile Daten knapp oder teuer sind.
2. Stellen Sie **Minimum battery** ein. Der Standardwert ist 30 %; erhöhen Sie ihn, wenn das Smartphone auch Ihr GPS ist.
3. Lassen Sie **Photos** und **Videos** eingeschaltet. Schalten Sie **Screenshots** nur ein, wenn Sie App-Messwerte oder Karten auf diese Weise festhalten.
4. Tippen Sie auf **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Bildschirm Backup rules in RcloneView Mobile mit eingeschaltetem Only on Wi-Fi, Minimum battery 30 %, eingeschalteten Photos und Videos, ausgeschalteten Screenshots und der Schaltfläche Start backup" class="img-phone img-center" />

Sie sollten jetzt "Looking through your media" sehen, gefolgt vom Upload-Fortschritt. Vorhandene Fotos sind eingeschlossen; lassen Sie diesen ersten Durchgang also zu Hause abschließen, damit für die Reise nur neue Dateien bleiben.

## Im Feld

Rechnen Sie damit, dass das Backup wartet. Bei lückenhafter Verbindung pausiert es und macht weiter, sobald die Regeln erfüllt sind, und vielleicht wird es erst fertig, wenn Sie wieder in der Stadt sind. Bis die Prüfung unten bestanden ist, behandeln Sie das Smartphone als einzige Kopie.

- **Jeden Abend:** Verbinden Sie sich mit dem WLAN der Station oder Unterkunft, schließen Sie das Ladegerät an und öffnen Sie die App.
- **Auf dem iPhone:** Lassen Sie die App während des Uploads geöffnet. iOS entscheidet, wann Apps im Hintergrund arbeiten dürfen.
- **Auf Android:** Stellen Sie die Akkunutzung der App auf **Unrestricted**, damit die Akkuverwaltung des Smartphones das Backup nicht stoppt.
- **Nach mehreren Tagen offline:** Sie sehen vielleicht "Backup hasn't progressed for a day". Das ist eine Erinnerung, kein Datenverlust.

## Prüfen, ob es funktioniert hat

1. Vergewissern Sie sich auf der Registerkarte **Media Backup**, dass **Pending** und **Errors** beide auf 0 stehen.
2. Tippen Sie auf derselben Registerkarte auf **Check backup integrity** (PLUS). Die App vergleicht die Medien auf dem Smartphone mit der Cloud. Dieselbe Prüfung finden Sie in "Backup settings" als **Run check now**.
3. Öffnen Sie auf der Registerkarte **Home** `Uni OneDrive` und sehen Sie in den Ordner eines Tages, an den Sie sich erinnern.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Bildschirm Media backup in RcloneView Mobile nach einer Integritätsprüfung: 48 von 48 Elementen erledigt, Pending 0, Errors 0 und die Meldung All items verified (48)" class="img-phone img-center" />

Sie sollten jetzt "All items verified" mit der Anzahl Ihrer Elemente sehen. Erscheint "Missing files detected", lädt die App diese Elemente erneut hoch; bleiben Sie im WLAN und wiederholen Sie die Prüfung danach. Schalten Sie bei langen Projekten **Monthly auto check** in "Backup settings" ein.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Private Fotos heraushalten

- **iPhone:** Erlauben Sie nur ausgewählte Fotos, wenn iOS nach dem Fotozugriff fragt. Die App meldet dann "Only the photos you selected will be backed up", und über **Change selection** fügen Sie weitere hinzu. Die Feldfotos jedes Tages müssen Sie selbst hinzufügen.
- **Beide Systeme:** Verwenden Sie **Exclude from backup** für einzelne Elemente, die nicht hochgeladen werden sollen.
- **Eigenes Gerät:** Mit einem Projekttelefon ohne private Inhalte stellt sich die Frage nicht.

## iPhone und Android

| | iPhone | Android |
|---|---|---|
| Backup im Hintergrund | Wenn iOS es zulässt; der Großteil des Uploads läuft bei geöffneter App | Läuft weiter; auf manchen Smartphones muss die Akkunutzung auf **Unrestricted** stehen |
| Live Photos | Nur das Standbild wird gesichert | — |
| PLUS erhalten | In-App-Kauf | Lizenzschlüssel oder QR-Import aus RcloneView Desktop |

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| "Need admin approval" bei der Anmeldung | Die Universität schränkt ein, welche Apps sich verbinden dürfen | Bitten Sie die IT um Genehmigung oder nutzen Sie einen Speicher, den sie unterstützt |
| Im Camp wird nichts hochgeladen | Kein WLAN, oder der Akku liegt unter Ihrem Mindestwert | Laden Sie auf und verbinden Sie sich mit einem WLAN. Schalten Sie **Only on Wi-Fi** nur aus, wenn Ihr Datenvolumen reicht |
| Uploads stoppen mit einer Anmeldemeldung | Die Anmeldung bei der Universität ist abgelaufen | Tippen Sie auf **Re-authenticate** und melden Sie sich erneut an |
| Elemente unter **Errors** | Die Verbindung brach ab, oder die Cloud hat die Datei abgelehnt | Lesen Sie den angezeigten Grund und tippen Sie dann auf **Retry** |

## FAQ

**Wie sichere ich Interviewaufnahmen?** Speichern oder exportieren Sie sie in die Dateien des Smartphones, öffnen Sie auf der Registerkarte **Home** den Projektordner in `Uni OneDrive` und laden Sie sie mit **Files** hoch. Das ist kostenlos, aber Handarbeit.

**Wenn ich ein Foto vom Smartphone lösche, verschwindet es dann auch aus OneDrive?** Nein. In der App steht "We never delete cloud files".

**Reicht eine Kopie in OneDrive?** Nicht bei Daten, die Sie nicht noch einmal erheben können. Bewahren Sie eine zweite Kopie an einem Ort auf, der nicht vom selben Konto abhängt, etwa auf einem Laborserver oder in einer anderen Cloud; der Link unter „Nächster Schritt“ zeigt einen Weg.

## Was kostenlos ist und was PLUS braucht

- OneDrive hinzufügen, durchsuchen und Dateien von Hand hochladen: kostenlos
- Media Backup: PLUS
- Check backup integrity: PLUS

iPhone: PLUS ist ein In-App-Kauf. Android: Lizenzschlüssel oder QR-Import aus RcloneView Desktop. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Zurück am Schreibtisch erstellen Sie die zweite Kopie: [Forschungsdaten extern sichern und mit Prüfsummen verifizieren](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview). Wenn Sie dort RcloneView Desktop nutzen, bringt ein QR-Code alle Remotes auf das Smartphone, und eine PLUS-Lizenz gilt für beide Apps.

**RcloneView Mobile holen** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Quellen:** [Microsoft: Benutzer- und Administratoreinwilligung](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**Verwandte Anleitungen:**

- [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["Need admin approval" beim Verbinden von OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Forschungsdaten extern sichern und mit Prüfsummen verifizieren](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Dateien ohne Kommandozeile von einem Uni-HPC oder Laborserver kopieren](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
