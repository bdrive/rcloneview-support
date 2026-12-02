---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Eigene Google Drive Client-ID für rclone erstellen — Schritt für Schritt (2026)"
authors:
  - tayson
description: "Erstellen Sie Schritt für Schritt Ihre eigene Google Drive Client-ID für rclone und fügen Sie sie in RcloneView unter New Remote oder Edit Remote ein, um langsame Auflistungen und 403-Fehler zu vermeiden."
keywords:
  - eigene Google Drive Client-ID für rclone erstellen
  - rclone Google Drive Client-ID
  - rclone client_id client_secret
  - Google Drive OAuth-Client rclone
  - rclone Google Drive 403
  - rclone gemeinsame Client-ID langsam
  - Google Drive API-Anmeldedaten rclone
  - RcloneView Google Drive einrichten
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Eigene Google Drive Client-ID für rclone erstellen — Schritt für Schritt (2026)

> Mit einer persönlichen OAuth-Client-ID erhält Ihr Google Drive Remote ein eigenes API-Kontingent, statt es mit allen anderen rclone-Nutzern zu teilen.

Wenn Sie rclone bereits über die Kommandozeile nutzen, haben Sie wahrscheinlich erlebt, dass Google Drive-Auflistungen extrem langsam werden oder mit 403-Fehlern abbrechen. Die übliche Ursache ist die gemeinsame Client-ID von rclone, deren API-Kontingent sich alle Nutzer teilen, die keine eigene eingerichtet haben. RcloneView verwendet dieselbe rclone-Engine und dieselbe `rclone.conf`, daher ist die Lösung identisch: Erstellen Sie einmal Ihre eigene Client-ID und tragen Sie sie im Remote ein. RcloneView bindet 90+ Anbieter aus einem Fenster ein und synchronisiert sie, unter Windows, macOS und Linux — und es weist Sie darauf hin, wenn ein Drive Remote noch die gemeinsame ID verwendet.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Warum RcloneView bei leerer client_id warnt

In aktuellen RcloneView-Builds (Version 1.7 oder neuer — aktualisieren Sie, falls Sie den Hinweis nicht sehen) zeigen **New Remote** und **Edit Remote** einen Hinweis an, wenn das Feld `client_id` eines Google Drive Remotes leer ist: Die gemeinsame Client-ID von rclone kann langsam sein oder 403 zurückgeben. Daneben steht der Link **How to create your own client ID**, der die offizielle rclone-Anleitung unter `rclone.org/drive/#making-your-own-client-id` öffnet. RcloneView liefert keine eigene verifizierte Client-ID mit — die Anmeldedaten, die Sie erstellen, gehören zu Ihrem Google-Konto.

Der Hinweis erscheint auch bei Google Drive-Mounts, die mit der Art **Media streaming** erstellt wurden; dort zeigen sich langsame Auflistungen zuerst als ruckelnde Wiedergabe.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView New Remote-Dialog zum Hinzufügen eines Google Drive Remotes" class="img-large img-center" />

## Schritt für Schritt in der Google Cloud Console

Die rclone-Anleitung ist die maßgebliche Referenz; der Ablauf im Überblick:

1. Melden Sie sich in der Google Cloud Console an und erstellen Sie ein neues Projekt (oder wählen Sie ein bestehendes aus).
2. Aktivieren Sie die **Google Drive API** für dieses Projekt.
3. Konfigurieren Sie den OAuth-Zustimmungsbildschirm, fügen Sie Ihr eigenes Google-Konto als Nutzer hinzu und ergänzen Sie die Drive-Bereiche, die rclone benötigt.
4. Erstellen Sie eine **OAuth client ID** vom Typ **Desktop app**.
5. Kopieren Sie die **client ID** und das **client secret**.

Google ändert diese Bildschirme häufig. Folgen Sie daher dem aktuellen Wortlaut der rclone-Anleitung statt eines alten Screenshots.

## Anmeldedaten in RcloneView einfügen

Öffnen Sie den **Remote Manager**, wählen Sie Ihr Google Drive Remote aus und klicken Sie auf **Edit**, oder erstellen Sie mit **New Remote** ein neues. Tragen Sie die Werte in `client_id` und `client_secret` ein, speichern Sie und authentifizieren Sie sich im Browserfenster erneut. Der Hinweis verschwindet, sobald `client_id` ausgefüllt ist.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Google Drive und eine andere Cloud nebeneinander in den Explorer-Bereichen von RcloneView" class="img-large img-center" />

Sie sind nicht sicher, welche Konfigurationsdatei RcloneView bearbeitet? **Where are my remotes saved?** im Remote Manager zeigt den Pfad der `rclone.conf` kostenlos an. Um Remotes von einem CLI-Rechner zu übernehmen, vergleicht **Import remotes from a file** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten; Remote Import & Export hat zusätzlich eine eigene 7-tägige Testphase) jedes Remote und lässt Sie zwischen Keep mine, Use imported und Keep both wählen.

## Große Drive-Jobs sicher ausführen

Eine persönliche Client-ID beseitigt den Engpass des gemeinsamen Kontingents, aber Googles Upload-Limit von ca. 750 GB pro Tag gilt weiterhin. RcloneView stoppt den Job mit „Google Drive daily upload limit reached", statt tagelang erneut zu versuchen; ein späterer erneuter Lauf überspringt bereits kopierte Dateien. **Job Scheduling** (PLUS) kann die Kopie täglich erneut ausführen, bis sie abgeschlossen ist, während manuelle Ausführungen und **Dry Run** kostenlos bleiben.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="RcloneView-Schritt zur Job-Planung für einen wiederkehrenden Google Drive-Kopierjob" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Einen Google Drive-Ordner aus dem Remote-Explorer von RcloneView einbinden" class="img-large img-center" />

## Erste Schritte

1. **Laden Sie RcloneView** von [rcloneview.com](https://rcloneview.com/src/download.html) herunter.
2. Erstellen Sie anhand der rclone-Anleitung einen Desktop-app-OAuth-Client in der Google Cloud Console.
3. Fügen Sie `client_id` und `client_secret` in New Remote oder Edit Remote ein und authentifizieren Sie sich erneut.
4. Durchsuchen Sie das Laufwerk, führen Sie einen Dry Run aus und starten Sie dann Ihren Kopier- oder Synchronisationsjob.

Eine kurze Einrichtung in der Google Cloud Console bringt Ihnen ein Drive Remote, das mit seinem eigenen Kontingent antwortet.

---

**Verwandte Anleitungen:**

- [Google Drive 403-Fehler und Ratenlimits beheben: Ein Praxisleitfaden mit RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Rclone-Konfiguration mit RcloneView sichern, migrieren und verwalten](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Google Drive mit RcloneView unter Windows und macOS als lokales Laufwerk einbinden](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
