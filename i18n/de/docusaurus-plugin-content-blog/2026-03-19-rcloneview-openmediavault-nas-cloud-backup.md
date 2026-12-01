---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "RcloneView mit OpenMediaVault nutzen — Cloud-Backup für Ihr DIY-NAS"
authors:
  - tayson
description: "OpenMediaVault verwandelt jeden PC in ein NAS. Verbinden Sie RcloneView mit Ihren OMV-Freigaben, um sie für Offsite-Backups und Multi-Cloud-Verwaltung mit Cloud-Speicher zu synchronisieren."
keywords:
  - openmediavault cloud backup
  - openmediavault rclone
  - omv cloud sync
  - openmediavault s3 backup
  - omv rcloneview
  - openmediavault offsite backup
  - omv google drive
  - openmediavault docker rclone
  - diy nas cloud backup
  - omv backup solution
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView mit OpenMediaVault nutzen — Cloud-Backup für Ihr DIY-NAS

> OpenMediaVault (OMV) bietet Ihnen ein leistungsstarkes NAS auf preiswerter Hardware. Aber lokaler Speicher allein ist nicht sicher. Fügen Sie RcloneView hinzu, um Ihre NAS-Daten für die Notfallwiederherstellung in die Cloud zu übertragen.

OpenMediaVault ist das bevorzugte NAS-Betriebssystem für DIY-Bastler — betreiben Sie es auf einem alten PC, einem Raspberry Pi oder speziell dafür gebauter Hardware. Es bietet RAID, SMB/NFS-Freigabe und eine Weboberfläche. Was es nicht bietet, ist ein Cloud-Backup. RcloneView schließt diese Lücke von Ihrem Desktop aus, verbindet sich mit Ihren OMV-Freigaben und synchronisiert sie mit mehr als 90 Cloud-Anbietern.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Warum OMV + RcloneView?

Die integrierten Funktionen von OMV verwalten lokalen Speicher gut, aber die Cloud-Integration ist begrenzt. RcloneView ergänzt:

- **90+ Cloud-Anbieter** — Google Drive, S3, B2, Wasabi und mehr
- **Visuelle Dateiverwaltung** — NAS neben Cloud-Speicher durchsuchen
- **Geplante Backups** — automatisierter Offsite-Schutz
- **Verifizierung** — Ordnervergleich bestätigt die Integrität des Backups
- **Verschlüsselung** — Crypt-Remotes für private Backups

## So verbinden Sie RcloneView mit OMV

RcloneView ist eine Desktop-App für Windows, macOS und Linux und kein Docker-Image, läuft also nicht innerhalb von OMV selbst. Wählen Sie eine von zwei Varianten:

- **Freigaben als Remotes (am einfachsten)** — führen Sie RcloneView auf Ihrem Computer aus und fügen Sie Ihre freigegebenen OMV-Ordner als SMB- oder SFTP-Remote hinzu.
- **rclone auf OMV** — OMV unterstützt Docker über das omv-extras-Plugin. Führen Sie das offizielle Image `rclone/rclone` mit Ihren freigegebenen Ordnern als Volumes aus und starten Sie es mit `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Fügen Sie es dann in RcloneView unter **Settings > Rclone Connections > New Connection** mit `http://<omv-ip>:5572` und demselben Benutzernamen und Passwort hinzu, klicken Sie auf **Test Connection** und speichern Sie. Die Übertragungen laufen dann auf dem NAS. Machen Sie Port 5572 nur aus Ihrem lokalen Netzwerk erreichbar.

RcloneView startet geplante Jobs selbst. Lassen Sie die App daher auf einem Rechner laufen, der eingeschaltet bleibt.

## Wichtige Workflows

### Freigaben in die Cloud sichern

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### Nächtliche Offsite-Backups planen

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### Backup-Integrität überprüfen

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### Sensible Daten verschlüsseln

Verwenden Sie Crypt-Remotes, um Backups zu verschlüsseln, bevor sie Ihr Netzwerk verlassen.

## Empfohlene Konfiguration

| OMV-Freigabe | Backup-Ziel | Zeitplan |
|-----------|-------------------|----------|
| Dokumente | Google Drive | Alle 6 Stunden |
| Fotos | Backblaze B2 | Nächtlich |
| Medien | Wasabi | Nächtlich |
| Systemkonfiguration | B2 | Wöchentlich |

## Erste Schritte

1. **RcloneView installieren** auf Ihrem Windows-, macOS- oder Linux-Rechner.
2. **OMV-Freigaben verbinden** als SMB- oder SFTP-Remotes — oder `rclone rcd` im Docker-Image von rclone auf OMV ausführen (Docker über omv-extras) und in Rclone Connections hinzufügen.
3. **Cloud-Konten hinzufügen** und Backup-Jobs erstellen.
4. **Planen und verifizieren**.

DIY-NAS, professionelles Cloud-Backup.

---

**Verwandte Anleitungen:**

- [Rclone in Docker ausführen, mit RcloneView konfiguriert](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [RcloneView mit TrueNAS kombinieren](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [RcloneView mit Unraid nutzen](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
