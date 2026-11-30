---
slug: migrate-seafile-to-koofr-rcloneview
title: "Von Seafile zu Koofr migrieren — Dateien mit RcloneView übertragen"
authors:
  - robin
description: "Verschieben Sie Bibliotheken von einem Seafile-Server mit RcloneView zu Koofr. Verbinden Sie beide Remotes, prüfen Sie vorab mit Dry Run, kopieren Sie von Cloud zu Cloud und verifizieren Sie mit Folder Compare."
keywords:
  - seafile zu koofr migrieren
  - seafile zu koofr übertragung
  - dateien von seafile verschieben
  - seafile migrationstool
  - koofr migration
  - migration von self-hosted in die cloud
  - cloud-zu-cloud-übertragung
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Von Seafile zu Koofr migrieren — Dateien mit RcloneView übertragen

> Legen Sie einen selbst gehosteten Seafile-Server still, indem Sie seine Bibliotheken mit einem Job nach Koofr kopieren, den Sie aus einem Fenster heraus vorab prüfen, überwachen und verifizieren können.

Seafile selbst zu betreiben gibt Ihnen Kontrolle, bedeutet aber auch, den Server zu patchen, Festplatten im Blick zu behalten und Backups zu testen. Viele kleine Teams kommen an den Punkt, an dem ein gehosteter Dienst wie Koofr sinnvoller ist. Seafile bietet keinen integrierten Export in eine andere Cloud, daher lädt man üblicherweise alles auf einen Arbeitsplatzrechner herunter und wieder hoch. RcloneView verbindet sich gleichzeitig mit beiden Diensten und kopiert Dateien über rclone zwischen ihnen, sodass die Migration als einzelner Cloud-zu-Cloud-Job läuft.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Seafile und Koofr als Remotes verbinden

Öffnen Sie den Remote-Tab und klicken Sie auf **New Remote**. Wählen Sie Seafile und geben Sie Ihre Serveradresse und Ihre Zugangsdaten ein. Fügen Sie dann Koofr mit Ihren Koofr-Kontodaten hinzu. RcloneView bringt eine eingebettete rclone-Binärdatei mit, Sie brauchen also keine separate rclone-Installation.

Öffnen Sie zwei Explorer-Panels nebeneinander, mit Seafile links und Koofr rechts. Jede Seafile-Bibliothek erscheint als Ordner der obersten Ebene. Klicken Sie vor dem Start mit der rechten Maustaste auf eine Bibliothek und wählen Sie **Get Size**, um ihre Gesamtgröße mit dem freien Speicherplatz in Ihrem Koofr-Konto abzugleichen.

<img src="/support/images/en/blog/new-remote.png" alt="Seafile- und Koofr-Remotes in RcloneView hinzufügen" class="img-large img-center" />

## Den Kopier-Job planen und mit Dry Run vorab prüfen

Verwenden Sie für eine Migration einen **Copy**-Job. Er fügt Dateien zu Koofr hinzu und löscht dort nie etwas. Wählen Sie **Sync** nur, wenn Koofr Seafile exakt spiegeln soll, einschließlich Löschungen.

Legen Sie im Job Manager eine Seafile-Bibliothek als Quelle und einen Koofr-Ordner als Ziel fest. Aktivieren Sie **Create empty directories**, wenn Ihr Team eine leere Ordnerstruktur als Vorlage nutzt. In Step 3 halten Filter Ballast aus dem neuen Konto fern. Eine benutzerdefinierte Regel wie `.git/` überspringt Repository-Ordner, und **Max file age** lässt veraltete Archive zurück.

Führen Sie vor der eigentlichen Übertragung einen **Dry Run** aus. Nehmen Sie ein Ingenieurbüro mit 400 GB, verteilt auf ein Dutzend Seafile-Bibliotheken. Der Dry Run listet jede Datei auf, die der Job kopieren würde, sodass das Team die Ordnerstruktur bestätigen kann, bevor es sich auf stundenlange Übertragungen einlässt.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-zu-Cloud-Kopie von Seafile zu Koofr in RcloneView" class="img-large img-center" />

## Die Übertragung starten und den Fortschritt verfolgen

Starten Sie den Job und verfolgen Sie ihn im Transferring-Tab, der Fortschritt, Geschwindigkeit und Dateianzahl anzeigt. Erstellen Sie einen Job pro Bibliothek. Tritt bei einem Lauf ein Fehler auf, führen Sie nur diese Bibliothek erneut aus und lassen die anderen unberührt. Job History erfasst Status, Gesamtgröße und Dateianzahl jedes Laufs und liefert Ihnen so ein Migrationsprotokoll, das Sie mit dem Team teilen können.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Eine Übertragung von Seafile zu Koofr in RcloneView überwachen" class="img-large img-center" />

## Vor dem Abschalten von Seafile mit Folder Compare verifizieren

Bevor Sie den Server außer Betrieb nehmen, öffnen Sie **Compare** mit der Seafile-Bibliothek auf der einen und dem Koofr-Ordner auf der anderen Seite. Filtern Sie nach nur links vorhandenen und abweichenden Dateien, um alles zu finden, was nicht angekommen ist, und schließen Sie die Lücken mit **Copy right**. Wenn während des Umzugs weiter in Seafile gearbeitet wurde, führen Sie den Copy-Job erneut aus. Es werden nur neue oder geänderte Dateien übertragen.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Seafile- und Koofr-Ordner nach der Migration in RcloneView vergleichen" class="img-large img-center" />

## Erste Schritte

1. **Laden Sie RcloneView** von [rcloneview.com](https://rcloneview.com/src/download.html) herunter.
2. Fügen Sie Ihren Seafile-Server und Ihr Koofr-Konto als Remotes hinzu.
3. Erstellen Sie einen Copy-Job pro Seafile-Bibliothek und prüfen Sie jeden mit Dry Run.
4. Führen Sie die Jobs aus und bestätigen Sie die Ergebnisse mit Folder Compare, bevor Sie Seafile abschalten.

Kopieren, Vergleichen und Synchronisation sind alle in der FREE License enthalten, sodass Sie die gesamte Migration durchführen und verifizieren können, bevor Sie den Server vom Netz nehmen.

---

**Verwandte Anleitungen:**

- [Seafile-Speicher verwalten — Dateien mit RcloneView synchronisieren und sichern](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Koofr-Speicher verwalten — Dateien mit RcloneView synchronisieren und sichern](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [Von Box zu Koofr migrieren — Dateien mit RcloneView übertragen](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
