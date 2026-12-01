---
slug: rcloneview-asustor-nas-cloud-backup
title: "RcloneView mit einem ASUSTOR NAS für automatisiertes Cloud-Backup nutzen"
authors:
  - tayson
description: "ASUSTOR-NAS-Geräte können rclone in Docker ausführen. Verbinden Sie RcloneView auf Ihrem Computer damit, um geplante Cloud-Backups einzurichten und Übertragungen zu überwachen, die auf dem NAS laufen."
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView mit einem ASUSTOR NAS für automatisiertes Cloud-Backup nutzen

> Ihr ASUSTOR NAS läuft rund um die Uhr — überlassen Sie ihm die schwere Arbeit beim Cloud-Backup. Betreiben Sie rclone auf dem NAS und verwalten Sie es mit RcloneView auf Ihrem Computer, inklusive geplanter Backups und Echtzeit-Übertragungsüberwachung.

ASUSTOR-NAS-Geräte werden mit Intel- oder ARM-Prozessoren ausgeliefert, laufen mit dem Betriebssystem ADM (ASUSTOR Data Master) und unterstützen Docker über die Portainer-App oder die Kommandozeile. RcloneView selbst ist eine Desktop-App für Windows, macOS und Linux und kein Docker-Image, läuft also nicht auf dem NAS. Auf dem NAS läuft das reine rclone: Starten Sie den Remote-Control-Daemon von rclone in einem Container, verbinden Sie RcloneView damit, und Ihre Backups zu Backblaze B2, Google Drive oder S3 laufen auf dem NAS, während Sie sie über eine vertraute Zwei-Fenster-GUI verwalten.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Warum Cloud-Backup auf dem NAS ausführen

Cloud-Backup direkt auf Ihrem NAS auszuführen, bietet gegenüber der Ausführung auf einer Workstation mehrere Vorteile:

- **Übertragungen laufen auf dem NAS** — sobald ein Job startet, liest rclone auf dem NAS die Daten und lädt sie hoch; Ihr Computer sendet die Befehle und zeigt den Fortschritt an.
- **Zugriff auf NAS-Daten mit LAN-Geschwindigkeit** — Dateien müssen vor dem Upload nicht erst über das Netzwerk auf einen PC geholt werden. Das NAS liest direkt von seinen eigenen Festplatten.
- **Remotes auf dem NAS gespeichert** — Cloud-Remotes, die Sie im verbundenen Zustand hinzufügen, werden in der rclone-Konfiguration auf dem NAS gespeichert.
- **Keine Belastung der Workstation** — CPU- und Bandbreitenkosten großer Übertragungen werden auf das NAS ausgelagert.

Eines bleibt auf Ihrem Computer: RcloneView selbst. Es ist die GUI, über die Sie Jobs verwalten, und es startet geplante Jobs. Lassen Sie es daher auf einem Rechner laufen, der eingeschaltet bleibt.

## ASUSTOR-NAS-Kompatibilität

Für rclone in Docker benötigen Sie ein ASUSTOR-Modell mit:

- **Intel-basierten** (x86_64) Prozessoren: AS31, AS32, AS33, AS52, AS54, AS61, AS62, AS63, AS64, AS65, AS67, Lockerstor, Lockerstor Pro und die Flashstor-Serie.
- **ARM-basierten** Prozessoren: Drivestor- und Drivestor-Pro-Serie (AS11, AS33 ARM-Varianten) — überprüfen Sie die Docker-Unterstützung für Ihr spezifisches Modell.
- **ADM 4.0 oder neuer** mit über das App Central installiertem Docker (Portainer).
- **Mindestens 2 GB RAM** empfohlen (4 GB+ für gleichzeitige große Übertragungen).
- **Einem Windows-, macOS- oder Linux-Computer**, auf dem RcloneView zur Verwaltung des NAS läuft.

## rclone auf einem ASUSTOR über Docker betreiben

RcloneView ist eine Desktop-App für Windows, macOS und Linux. Sie wird nicht als Docker-Image verteilt; der Container auf dem NAS ist daher das reine rclone, und RcloneView auf Ihrem Computer verbindet sich damit.

### Schritt 1 — Docker aus dem App Central installieren

1. Öffnen Sie **App Central** in Ihrer ADM-Weboberfläche.
2. Suchen Sie nach **Portainer** (oder Docker-CE, falls verfügbar).
3. Installieren und starten Sie die Portainer-App.

### Schritt 2 — rclone-Container bereitstellen

Erstellen Sie in Portainer einen neuen Container oder stellen Sie per SSH über die Kommandozeile das offizielle Image `rclone/rclone` bereit, gestartet im Remote-Control-Modus:

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

Wichtige Volume-Zuordnungen:

- `/volume1/Docker/rclone/config` — speichert Ihre rclone-Remote-Konfigurationen dauerhaft.
- `/volume1` — stellt rclone Ihr Haupt-NAS-Volume unter `/data/volume1` für Backup-Vorgänge bereit.

Verwenden Sie ein starkes Passwort und machen Sie Port 5572 nur aus Ihrem lokalen Netzwerk erreichbar.

### Schritt 3 — RcloneView mit dem NAS verbinden

Öffnen Sie RcloneView auf Ihrem Computer und gehen Sie zu **Settings > Rclone Connections > New Connection**. Geben Sie einen Anzeigenamen, `http://your-nas-ip:5572` als Remote-Adresse sowie Benutzernamen und Passwort aus dem obigen Befehl ein. Klicken Sie auf **Test Connection**, speichern Sie und verbinden Sie sich.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## Cloud-Remotes verbinden

Fügen Sie Ihre Cloud-Speicheranbieter hinzu, während RcloneView mit dem NAS verbunden ist:

### Gängige Einrichtungen für NAS-Backups

- **Backblaze B2** — kostengünstig für große NAS-Backups zu 6 $/TB/Monat.
- **Wasabi** — S3-kompatibler Speicher mit Pauschalpreis und ohne Ausgangsgebühren.
- **Google Drive** — wichtige Ordner zwischen NAS und Drive synchronisieren.
- **Amazon S3** — Haltbarkeit auf Unternehmensniveau mit flexiblen Speicherklassen.
- **SFTP** — Backup auf einen Remote-Server oder ein zweites NAS.

Jedes Remote wird in der rclone-Konfiguration auf dem NAS gespeichert. S3-kompatible Dienste benötigen nur API-Schlüssel. Für OAuth-Anbieter wie Google Drive und OneDrive hat das NAS keinen Browser für die Anmeldung; folgen Sie daher [Google Drive ohne Browser zu einem externen Rclone hinzufügen](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) und fügen Sie stattdessen ein Token hinzu.

## Automatisierte Backups planen

Wenn rclone auf Ihrem NAS läuft, laufen die Backups selbst dort, direkt bei den Daten. So richten Sie sie ein:

### Einen Backup-Job erstellen

1. Öffnen Sie den zweigeteilten Explorer in RcloneView.
2. Setzen Sie den linken Bereich auf den NAS-Ordner, wie ihn der rclone-Container sieht (z. B. `/data/volume1/Photos`).
3. Setzen Sie den rechten Bereich auf Ihr Cloud-Remote (z. B. `backblaze-b2:nas-backup/photos/`).
4. Wählen Sie **Sync**, um den NAS-Ordner mit der Cloud zu spiegeln, oder **Copy**, um neue Dateien hinzuzufügen, ohne Löschungen zu übernehmen.
5. Speichern Sie den Vorgang als benannten Job.

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### Den Job planen

Legen Sie fest, dass der Job automatisch ausgeführt wird (Job-Planung ist eine PLUS-Funktion, und RcloneView startet geplante Jobs selbst — lassen Sie die App also laufen, zum Beispiel im System-Tray):

- **Täglich um 2:00 Uhr** — Backups während Zeiten geringer Auslastung, um die NAS-Leistung nicht zu beeinträchtigen.
- **Wöchentliche Vollsynchronisation** — eine umfassende Synchronisation am Wochenende, wenn der Bandbreitenbedarf am geringsten ist.
- **Auf Abruf** — ein Backup manuell auslösen, bevor größere Änderungen vorgenommen werden.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## Cloud-Speicher einbinden

Das Einbinden funktioniert auf dem Computer, auf dem RcloneView läuft: Mit dem eingebetteten rclone bindet der Mount Manager ein Remote als lokales Laufwerk oder lokalen Ordner auf diesem Computer ein. Das ist nützlich für:

- **Zugriff auf archivierte Dateien**, ohne sie manuell herunterzuladen.
- **Medien-Streaming** aus dem Cloud-Speicher mit dem Mount-Typ Media streaming.
- **Cloud-Dateien direkt öffnen** in Ihren Desktop-Apps.

Diese Anleitung behandelt nicht, wie Cloud-Speicher für NAS-Apps in das Dateisystem des NAS eingebunden wird.

## Übertragungen überwachen

Während Backup-Jobs laufen, zeigt die Übertragungsüberwachung von RcloneView den Fortschritt in Echtzeit:

- Dateien, die aktuell übertragen werden
- Übertragungsgeschwindigkeit und ETA
- Fehler und Wiederholungsversuche
- Anzahl abgeschlossener Dateien

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

Überprüfen Sie den Job-Verlauf, um zu bestätigen, dass geplante Backups erfolgreich abgeschlossen wurden. Schlägt ein Job fehl (Netzwerkausfall, abgelaufene Anmeldedaten), protokolliert RcloneView den Fehler zur Fehlerbehebung.

## Best Practices für ASUSTOR-NAS-Backups

- **Beginnen Sie mit Ihren wichtigsten Daten** — zuerst Fotos, Dokumente und Datenbanken. Mediatheken können folgen.
- **Verwenden Sie Bandbreitenbegrenzungen** während der Geschäftszeiten, um Ihre Internetverbindung nicht zu überlasten: setzen Sie `--bwlimit 10M` in den Job-Optionen.
- **Aktivieren Sie Versionierung** in Ihrem Cloud-Speicher, um sich vor Ransomware oder versehentlichem Überschreiben zu schützen.
- **Sichern Sie Ihre rclone-Konfiguration** — der Ordner `/volume1/Docker/rclone/config` auf dem NAS enthält Ihre Cloud-Zugangsdaten. Kopieren Sie ihn an einen zweiten Ort.
- **Überwachen Sie die Festplattengesundheit** — Cloud-Backup nützt nichts, wenn die NAS-Festplatte ausfällt, bevor das Backup läuft. Nutzen Sie die Benachrichtigungen des ADM Storage Manager.

## Erste Schritte

1. **Installieren Sie Portainer** aus dem ASUSTOR App Central.
2. **Stellen Sie den rclone-Container bereit** (`rclone/rclone` mit `rclone rcd`) mit den oben gezeigten Volume-Zuordnungen.
3. **Verbinden Sie RcloneView** auf Ihrem Computer über Settings > Rclone Connections.
4. **Fügen Sie Ihre Cloud-Remotes hinzu** — Backblaze B2, S3, Google Drive oder einen anderen unterstützten Anbieter.
5. **Erstellen und planen Sie Backup-Jobs** für Ihre wichtigsten NAS-Freigaben.
6. **Prüfen Sie wöchentlich den Job-Verlauf**, um sicherzustellen, dass alles reibungslos läuft.

Ihr ASUSTOR NAS schützt Ihre Daten bereits lokal mit RAID. Mit rclone auf dem NAS und RcloneView als Steuerzentrale ergänzen Sie echten Offsite-Schutz, wobei die Übertragungen auf dem NAS selbst laufen.

---

**Verwandte Anleitungen:**

- [Cloud-zu-NAS-Brücke: Backup auf Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [RcloneView mit TrueNAS nutzen](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [Tägliche Cloud-Backups automatisieren](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
