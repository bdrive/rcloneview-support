---
slug: best-expandrive-alternatives-rcloneview
title: "ExpanDrive-Alternativen zum Einbinden und Synchronisieren von Cloud-Speicher — S3, B2 und Google Drive in einer App"
authors:
  - alex
description: "ExpanDrive-Alternativen zum Einbinden und Synchronisieren von Cloud-Speicher: Plattformen und Umfang vergleichen, dann S3, B2 und Drive mit RcloneView einbinden, vergleichen und synchronisieren."
keywords:
  - ExpanDrive-Alternativen zum Einbinden und Synchronisieren von Cloud-Speicher
  - ExpanDrive-Alternative
  - ExpanDrive vs. RcloneView
  - S3-Bucket als Laufwerk einbinden
  - Backblaze B2 Desktop-Client
  - S3- und B2-Buckets vergleichen
  - Cloud-Laufwerk-App für Linux
  - rclone GUI
  - S3 mit Backblaze B2 synchronisieren
tags:
  - RcloneView
  - comparison
  - mount
  - amazon-s3
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ExpanDrive-Alternativen zum Einbinden und Synchronisieren von Cloud-Speicher — S3, B2 und Google Drive in einer App

:::tip[Kurze Antwort]

- Bleiben Sie bei ExpanDrive, wenn eingebundene Cloud-Laufwerke Ihren Bedarf decken. Es ist für die private Nutzung kostenlos und läuft unter macOS, Windows und Linux.
- Nehmen Sie RcloneView, wenn Sie außerdem sehen möchten, worin sich zwei Buckets unterscheiden, nur die fehlenden Dateien kopieren und Einweg-Synchronisationsjobs ausführen wollen – über 90+ Speicherdienste hinweg.
- In RcloneView sind das Einbinden, die Einweg-Synchronisation und das einfache Folder Compare kostenlos. Multi-Window (PLUS) und Job Scheduling (PLUS) sind optional.

:::

Sie bewahren Build-Artefakte in Amazon S3 auf, eine zweite Kopie in Backblaze B2 und gemeinsame Dokumente in Google Drive. Ein eingebundenes Laufwerk macht das Öffnen eines Buckets angenehm. Es verrät Ihnen aber nicht, welche Dateien nie im anderen Bucket angekommen sind, und meist beginnen Entwickler genau dann, sich umzusehen. Diese Seite vergleicht die Optionen und führt anschließend diese Prüfung von Anfang bis Ende durch.

<!-- truncate -->

## Auf einen Blick

Alle Angaben zu Mitbewerbern: Stand Juni 2026.

| | Läuft unter | Hauptaufgabe | Kostenlose Nutzung |
|---|---|---|---|
| **ExpanDrive** | macOS, Windows, Linux | Cloud-Speicher als Laufwerke einbinden, mit etwas Spielraum bei der Synchronisation | Kostenlos für die private Nutzung |
| **RcloneView** | Windows, macOS, Linux | Einbinden, Einweg-Synchronisation, Folder Compare, Datei-Explorer | FREE-Lizenz, keine Werbung; einige Funktionen erfordern PLUS |
| **Mountain Duck** | macOS, Windows | Nur Einbinden | Kostenpflichtige Lizenz pro Hauptversion |
| **CloudMounter** | macOS, Windows | Nur Einbinden | Eingeschränkte kostenlose Version |
| **RaiDrive** | Schwerpunkt Windows, keine macOS-App | Nur Einbinden | Kostenlose Stufe mit Werbung, bis zu 8 Laufwerke |

Beim Preis liegen ExpanDrive und RcloneView für Einzelnutzer nah beieinander, er ist also kein Grund für einen Wechsel. Wenn Sie unter Linux arbeiten, scheiden Mountain Duck und CloudMounter aus, denn sie decken macOS und Windows ab. Die ersten beiden Zeilen unterscheiden sich durch die Arbeit, die Sie rund um das eingebundene Laufwerk erledigen.

## Wo ExpanDrive stärker ist

- **Eine kostenlose Stufe für Privatnutzer.** Wenn Sie privat nur eingebundene Laufwerke brauchen, haben Sie diese bereits.
- **Ein fokussiertes Werkzeug.** Es ist um das eingebundene Laufwerk herum gebaut und hat eine Multithread-Übertragungs-Engine. RcloneView hat mehr Bereiche, Jobs und Einstellungen, in die Sie sich erst einarbeiten müssen, bevor sie sich auszahlen.

Auch die reinen Mount-Tools haben ihre eigenen Stärken. CloudMounter bietet clientseitige AES-256-Verschlüsselung, und Mountain Duck bringt die Protokollunterstützung der Cyberduck-Familie mit.

## Wo RcloneView passt

RcloneView ist eine Desktop-App auf Basis der quelloffenen rclone-Engine. Das Szenario: Eine Fachkraft für Data Engineering hat einen Bucket `reports` in S3 und eine Kopie in B2 und muss wissen, ob die Kopie vollständig ist.

### Schritt 1 — S3, B2 und Google Drive hinzufügen

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote** und suchen Sie nach `s3`. Wählen Sie den Anbieter **AWS** und geben Sie dann die **Access Key ID**, den **Secret Access Key** und die **region** des Buckets ein. Speichern Sie das Remote als `s3-reports`.
2. Klicken Sie erneut auf **New Remote** und wählen Sie **Backblaze B2**. Tragen Sie die Application Key ID bei **account** und den Application Key bei **key** ein. Speichern Sie das Remote als `b2-reports`.
3. Fügen Sie **Google Drive** auf dieselbe Weise hinzu und melden Sie sich im Browserfenster an, das sich öffnet.

Sie sollten jetzt alle drei Remotes im **Remote Manager** sehen. Hilfe zu den einzelnen Feldern: [S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) und [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

### Schritt 2 — Den Bucket einbinden, den Sie täglich öffnen

1. Klicken Sie auf der Registerkarte **Remote** auf **Mount Manager** und dann auf **New mount**.
2. Wählen Sie `s3-reports` und suchen Sie mit **Browse** den Bucket aus.
3. Wählen Sie die Art **Standard** und legen Sie die **Mount location** fest: einen Laufwerksbuchstaben unter Windows, einen Ordner unter macOS und Linux.
4. Aktivieren Sie bei einem Produktions-Bucket **Read only**, damit nichts auf Ihrem Computer ihn über das eingebundene Laufwerk ändern kann.
5. Klicken Sie auf **Save and mount**.

Sie sollten jetzt sehen, dass die Zeile als **Mounted** markiert ist, und der Bucket lässt sich im Dateimanager öffnen.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager unter Windows: Google Drive:/Music ist unter M: und Home NAS:/Family Photos unter P: eingebunden, beide mit dem Status Mounted und der Methode WinFsp" class="img-large img-center" />

*Aufgenommen unter Windows mit einem Google-Drive- und einem NAS-Remote. Unter macOS und Linux zeigt die Spalte **Mount point** einen Ordner statt eines Laufwerksbuchstabens.*

Unter Linux erfordert das Einbinden FUSE (fuse3 empfohlen).

### Schritt 3 — Die beiden Buckets vergleichen

1. Öffnen Sie `s3-reports` im linken Explorer-Bereich und `b2-reports` im rechten, und wechseln Sie in beiden zum selben Ordner.
2. Klicken Sie auf der Registerkarte **Home** auf **Compare**.

Sie sollten jetzt **Comparison Completed** mit vier Zahlen sehen: **Left Only**, **Right Only**, **Different Files** und **Identical Files**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView-Zusammenfassung Comparison Completed mit Left Only 10 Dateien, Right Only 0 Dateien, Different Files 0 Dateien und Identical Files 27 Dateien" class="img-large img-center" />

*Die Screenshots in diesem und dem nächsten Schritt vergleichen Google Drive mit MEGA. Bei zwei Buckets sieht es genauso aus.*

Standardmäßig werden Dateien nach Name und Größe abgeglichen. **Use hashes for comparison** vergleicht stattdessen Inhalts-Hashes, aber nur, wenn beide Dienste denselben Hash-Typ bereitstellen. S3 bietet MD5 und B2 bietet SHA1 ([rclone-Übersicht](https://rclone.org/overview/), Stand Dezember 2026), verwenden Sie für dieses Paar also den Größenvergleich.

### Schritt 4 — Nur das Fehlende kopieren

1. Schließen Sie die Zusammenfassung. Dateien, die nur links vorhanden sind, haben einen grünen Pfeil.
2. Klicken Sie auf das Symbol **Show left-only files** neben **Display**, um alles andere auszublenden.
3. Wählen Sie die Dateien mit Strg + Klick oder Umschalt + Klick aus und klicken Sie dann auf **Copy →**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="RcloneView-Fenster Compare mit Google Drive links und MEGA rechts; drei Music-Dateien und die letzten Sommerfotos haben grüne Pfeile, weil sie nur links vorhanden sind" class="img-large img-center" />

Sie sollten jetzt sehen, dass die kopierten Dateien als gleich markiert sind. Die Schaltflächen und Symbole erklärt [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

<RvCta title="Finden Sie, was Ihrem zweiten Bucket fehlt" subtitle="RcloneView bindet Ihre Buckets ein und vergleicht sie nebeneinander, sodass Sie nur die Dateien kopieren, die nie angekommen sind." bullets={["S3, Backblaze B2 und Google Drive zusammen", "Folder Compare mit der FREE-Lizenz", "Getrennte Fenster mit Multi-Window (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### Schritt 5 — Einen wiederholbaren Job daraus machen

1. Klicken Sie auf der Registerkarte **Home** auf **Sync**. Wählen Sie den S3-Ordner als Quelle und den B2-Ordner als Ziel, und behalten Sie die Richtung **Modifying destination only** bei.
2. Klicken Sie auf **Dry run** und lesen Sie die Liste. Die Einweg-Synchronisation löscht Dateien im Ziel, die nicht in der Quelle sind; wenn B2 sie behalten soll, verwenden Sie **Copy** statt **Sync**.
3. Wenn die Vorschau stimmt, klicken Sie auf **Run** oder speichern Sie den Job für später.

Sie sollten den Job jetzt auf der Registerkarte **Transfer** sehen. Um einen gespeicherten Job jede Nacht auszuführen, verwenden Sie Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten). RcloneView muss zu diesem Zeitpunkt laufen.

Um Staging und Produktion zu trennen, klicken Sie auf der Registerkarte **Home** auf **New Window**. Multi-Window (PLUS) gibt jedem Fenster einen eigenen Zustand, und ein Fenster kann sich mit einem rclone verbinden, das auf einem anderen Rechner läuft, etwa auf einem EC2-Server ([Anleitung](https://rcloneview.com/support/howto/rcloneview-advanced/multi-window)).

## Von ExpanDrive wechseln

- **Verbindungen:** Fügen Sie jedes Konto erneut als Remote hinzu. Halten Sie Ihre S3- und B2-Schlüssel bereit; Google Drive erfordert eine neue Anmeldung im Browser.
- **Laufwerke:** Lassen Sie ExpanDrive seine Uploads abschließen und trennen Sie das Laufwerk, bevor Sie denselben Laufwerksbuchstaben oder Ordner an RcloneView vergeben.
- **Pfade in Skripten:** Legen Sie dieselbe **Mount location** wie zuvor fest oder passen Sie die Skripte an, die auf den alten Pfad verweisen.
- **Testlauf:** Beide Apps können installiert bleiben. Stellen Sie einen Bucket um, arbeiten Sie eine Woche damit und stellen Sie dann den Rest um.

## Wann ExpanDrive, wann RcloneView?

**Wählen Sie ExpanDrive, wenn:**

- Sie eingebundene Laufwerke für die private Nutzung möchten und keine Vergleichs- oder Job-Werkzeuge brauchen.
- alle Ihre Dienste auf der Liste der unterstützten Dienste stehen und die aktuelle Einrichtung funktioniert.

**Wählen Sie RcloneView, wenn:**

- Sie Daten zwischen Clouds verschieben und prüfen müssen, ob sie angekommen sind.
- Sie weniger verbreiteten Speicher nutzen und dafür eine einzige App möchten: RcloneView verbindet 90+ Dienste, darunter zahlreiche S3-kompatible.
- Sie unter Windows, macOS und Linux dieselbe App mit rclone als Unterbau möchten.

## FAQ

**Ist RcloneView für S3 und B2 kostenlos, auch zum Schreiben?** Ja. Lesen, Schreiben, Einbinden und Einweg-Synchronisation funktionieren mit der FREE-Lizenz.

**Ersetzt ein eingebundenes Laufwerk einen Synchronisationsjob?** Nein. Ein eingebundenes Laufwerk zeigt Dateien, die in der Cloud bleiben. Ein Synchronisations- oder Kopierjob erstellt eine zweite Kopie an einem anderen Ort.

**Kann ich es auf einem Server ohne Bildschirm ausführen?** Nein. RcloneView ist eine Desktop-App. Führen Sie rclone auf dem Server aus und verbinden Sie sich von RcloneView auf Ihrem Computer aus damit.

## Was kostenlos ist und was PLUS braucht

- Remotes, der Explorer und manuelles Einbinden: kostenlos.
- Folder Compare und das Kopieren aus den Ergebnissen: kostenlos.
- Einweg-Jobs für Sync und Copy mit Dry run: kostenlos.
- Job Scheduling: PLUS.
- Multi-Window: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald die beiden Buckets übereinstimmen, halten Sie sie so: [Synchronisationsjobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) zeigt, wie Sie den Job von S3 nach B2 mit Filtern und Übertragungseinstellungen speichern.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [ExpanDrive](https://www.expandrive.com) · [Mountain Duck](https://mountainduck.io) · [CloudMounter](https://cloudmounter.net) · [RaiDrive-Preise](https://www.raidrive.com/pricing) · [rclone-Übersicht: Hashes](https://rclone.org/overview/)

---

**Verwandte Anleitungen:**

- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Forschungsdaten in S3 oder Backblaze B2 sichern und mit Prüfsummen verifizieren](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy vs. Sync vs. Move: Cloud-Dateien erklärt](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
