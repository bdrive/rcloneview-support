---
slug: rcloneview-truenas-cloud-backup-sync
title: "RcloneView mit TrueNAS kombinieren für Cloud-Backup und Multi-Cloud-Synchronisation"
authors:
  - tayson
description: "TrueNAS ist für lokalen Speicher konzipiert. In Kombination mit RcloneView erweitern Sie es in die Cloud — sichern Sie Datasets nach S3, synchronisieren Sie Pools mit Google Drive und verwalten Sie Multi-Cloud-Speicher aus einer Desktop-App."
keywords:
  - truenas cloud backup
  - truenas rclone
  - truenas cloud sync
  - truenas s3 backup
  - truenas google drive
  - truenas offsite backup
  - truenas rcloneview
  - truenas cloud storage
  - freenas cloud sync
  - truenas multi cloud
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-storage
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView mit TrueNAS kombinieren für Cloud-Backup und Multi-Cloud-Synchronisation

> TrueNAS bietet mit ZFS absolut zuverlässigen lokalen Speicher. Aber lokaler Speicher allein ist keine Backup-Strategie. Mit RcloneView synchronisieren Sie Ihre NAS-Datasets über einen visuellen Dateimanager in die Cloud.

TrueNAS (früher FreeNAS) ist eines der beliebtesten NAS-Betriebssysteme und wird wegen seiner durch ZFS gewährleisteten Datenintegrität geschätzt. Doch ZFS schützt vor Laufwerksausfällen, nicht vor Bränden, Diebstahl, Ransomware oder Katastrophen, die den gesamten Standort betreffen. Für echten Datenschutz benötigen Sie Offsite-Backups. RcloneView ergänzt Ihr TrueNAS-Setup um eine visuelle Cloud-Verwaltung und macht es einfach, Datasets mit über 70 Cloud-Anbietern zu synchronisieren.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Warum TrueNAS + RcloneView?

TrueNAS enthält eine grundlegende Cloud-Sync-Task-Funktion, die jedoch im Umfang begrenzt und schwer zu debuggen ist. RcloneView bietet:

- **Visuelles Datei-Browsing** — sehen Sie Ihre TrueNAS-Dateien neben Ihrem Cloud-Speicher
- **70+ Cloud-Anbieter** — weit mehr, als TrueNAS Cloud Sync nativ unterstützt
- **Ordnervergleich** — überprüfen Sie, ob Backups vollständig und korrekt sind
- **Job-Planung** — flexible Zeitplanung mit Überwachung
- **Verschlüsselte Backups** — Crypt-Remotes für Zero-Knowledge-Verschlüsselung

## Bereitstellungsoptionen

RcloneView ist eine Desktop-GUI-App für Windows, macOS und Linux. Sie wird weder als Docker-Image noch als TrueNAS-App verteilt und kann nicht headless auf dem NAS laufen. Deshalb kombinieren Sie sie auf eine von zwei Arten mit TrueNAS.

### RcloneView auf dem Desktop, TrueNAS als Remote (am einfachsten)

Installieren Sie RcloneView auf einem Windows-, macOS- oder Linux-Rechner und fügen Sie Ihre TrueNAS-Datasets als SFTP- oder SMB-Remote hinzu. Auf dem NAS wird nichts installiert, und Sie durchsuchen seine Datasets direkt neben Ihrem Cloud-Speicher.

### rclone auf TrueNAS, RcloneView als Steuerzentrale

Damit Übertragungen auf dem NAS selbst laufen, betreiben Sie dort das reine rclone — zum Beispiel mit dem offiziellen Docker-Image `rclone/rclone` auf TrueNAS SCALE — und starten dessen Remote-Control-Daemon mit `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Öffnen Sie dann in RcloneView **Settings > Rclone Connections > New Connection**, geben Sie `http://<truenas-ip>:5572` mit demselben Benutzernamen und Passwort ein, klicken Sie auf **Test Connection** und speichern Sie. Die Daten fließen dann von TrueNAS in die Cloud, ohne über Ihren Desktop zu laufen. Machen Sie Port 5572 nur aus Ihrem lokalen Netzwerk erreichbar.

In beiden Fällen startet RcloneView geplante Jobs selbst. Lassen Sie die App daher auf einem Rechner laufen, der eingeschaltet bleibt (sie kann im System-Tray bleiben).

## Wichtige Workflows

### Datasets nach S3 oder B2 sichern

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="TrueNAS to cloud backup" class="img-large img-center" />

Durchsuchen Sie Ihre TrueNAS-Datasets in einem Fensterbereich und den Cloud-Speicher im anderen. Erstellen Sie Sync-Jobs, die kritische Datasets nach Backblaze B2, AWS S3 oder Wasabi sichern.

### Nächtliche Backups planen

Richten Sie automatisierte nächtliche Backups ein, damit Ihre Cloud-Kopie stets aktuell bleibt:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule TrueNAS backup" class="img-large img-center" />

### Backup-Integrität überprüfen

ZFS-Prüfsummen schützen lokale Daten. Nutzen Sie den Ordnervergleich, um zu überprüfen, ob die Cloud-Backups mit Ihrem NAS übereinstimmen:

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify TrueNAS backup" class="img-large img-center" />

### Vor dem Hochladen verschlüsseln

Schützen Sie sensible NAS-Daten mit Crypt-Remotes. Ihr Backup-Anbieter kann die Dateien nicht lesen — nur Sie besitzen die Verschlüsselungsschlüssel.

### Multi-Cloud-Redundanz

Sichern Sie gleichzeitig bei zwei oder mehr Anbietern. Fällt ein Anbieter aus, sind Ihre Daten beim anderen sicher.

## Empfohlene Backup-Strategie

| Datentyp | Cloud-Tier | Zeitplan |
|-----------|-----------|----------|
| Kritische Dokumente | S3 Standard | Alle 6 Stunden |
| Medienbibliothek | Backblaze B2 | Nächtlich |
| Archive | S3 Glacier | Wöchentlich |

## Erste Schritte

1. **RcloneView installieren** auf Ihrem Desktop, dann TrueNAS als SFTP- oder SMB-Remote hinzufügen — oder über Rclone Connections mit `rclone rcd` auf dem NAS verbinden.
2. **Cloud-Konten hinzufügen** im Remote-Manager.
3. **Backup-Jobs erstellen** für kritische Datasets.
4. **Planen und überprüfen** mit dem Ordnervergleich.

ZFS schützt Ihre Daten lokal. RcloneView schützt sie überall sonst.

---

**Verwandte Anleitungen:**

- [Rclone in Docker ausführen, mit RcloneView konfiguriert](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [NAS auf mehrere Clouds sichern](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [Cloud-Backups verschlüsseln](https://rcloneview.com/support/blog/encrypt-cloud-backups-crypt-remote-guide-rcloneview)

<CloudSupportGrid />
