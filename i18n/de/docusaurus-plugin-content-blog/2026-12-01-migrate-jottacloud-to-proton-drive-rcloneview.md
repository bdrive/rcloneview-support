---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "Jottacloud zu Proton Drive migrieren — Dateien mit RcloneView übertragen"
authors:
  - jay
description: "Migrieren Sie Jottacloud mit RcloneView zu Proton Drive: Beide Remotes verbinden, per Dry Run prüfen, von Cloud zu Cloud kopieren und jeden Ordner mit Folder Compare verifizieren."
keywords:
  - Jottacloud zu Proton Drive migrieren
  - Jottacloud zu Proton Drive Übertragung
  - Jottacloud Proton Drive Migration
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - Cloud-zu-Cloud-Migration
  - Dateien von Jottacloud verschieben
  - Migration von datenschutzfreundlichem Cloud-Speicher
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Jottacloud zu Proton Drive migrieren — Dateien mit RcloneView übertragen

> Verschieben Sie ein Jottacloud-Archiv direkt von Cloud zu Cloud in Proton Drive — mit einer Vorschau, bevor etwas kopiert wird, und einer Prüfung Ordner für Ordner danach.

Viele Jottacloud-Nutzer, die sich für eine Zusammenführung in Proton Drive entscheiden, laden am Ende alles auf einen Laptop herunter und wieder hoch — ein langsamer Vorgang, der beim ersten Netzwerkaussetzer abbricht. RcloneView verbindet Jottacloud und Proton Drive nebeneinander und führt die Übertragung direkt zwischen beiden aus, sodass Sie den Umzug in einem Fenster planen, prüfen und verifizieren können. RcloneView bindet 90+ Anbieter ein UND synchronisiert sie in einem Fenster, unter Windows, macOS und Linux.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Jottacloud und Proton Drive als Remotes verbinden

Öffnen Sie den Tab **Remote** und klicken Sie auf **New Remote**, um zuerst Jottacloud hinzuzufügen, und folgen Sie den Anweisungen für Ihr Konto. Fügen Sie dann Proton Drive hinzu: Es verwendet Ihre Proton-E-Mail-Adresse und Ihr Passwort, optional mit einem 2FA-Code, falls für Ihr Konto die Zwei-Faktor-Authentifizierung aktiviert ist. Die Unterstützung für Proton Drive erfordert rclone v1.69 oder neuer — das mit RcloneView ausgelieferte Embedded rclone erfüllt dies, und Sie können die Version in der Fußleiste prüfen.

> **Hinweis zu Proton Drive:** Das rclone-Backend für Proton Drive ist experimentell. Es kann ausfallen oder sich ändern, wenn Proton seinen Dienst aktualisiert. Bewahren Sie daher eine separate Kopie wichtiger Dateien auf und prüfen Sie die Ergebnisse (zum Beispiel mit Compare), bevor Sie sich auf eine Übertragung verlassen.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

Sobald beide Remotes gespeichert sind, öffnen Sie sie in zwei Explorer-Panels. Verwenden Sie **Get Size** für Ihre Jottacloud-Ordner der obersten Ebene, um zu sehen, wie viele Daten Sie verschieben, und legen Sie in Proton Drive einen Zielordner wie `Jottacloud-Import` an, damit die migrierten Inhalte von bereits vorhandenen getrennt bleiben.

## Den Umzug mit Dry Run prüfen

Klicken Sie im Home-Tab auf **Sync**. Wählen Sie in Step 1 einen Jottacloud-Ordner als Quelle und den Proton-Drive-Ordner als Ziel, und geben Sie dem Job einen eindeutigen Namen wie `jotta-to-proton-photos`. Behalten Sie die Einweg-Richtung („Modifying destination only“) bei, damit Jottacloud als Ausweichkopie unangetastet bleibt.

Verwenden Sie vor dem echten Lauf **Dry Run**. Es listet die Dateien auf, die kopiert würden, sowie alle, die am Ziel gelöscht würden, ohne etwas zu ändern. Bei einem Familienarchiv mit 300 GB Fotos und gescannten Dokumenten entdecken Sie hier einen unerwarteten Ordner oder einen Filter, der zu viel ausschließt.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## Übertragung anpassen und ausführen

Erwägen Sie in Step 2 (Advanced Settings), die Anzahl der Dateiübertragungen und der Equality Checker zu verringern, wenn Fehler oder Verlangsamungen auftreten; RcloneView empfiehlt für langsame Backends 4 oder weniger Equality Checker. Lassen Sie **Retry the entire operation if it fails this many times** auf dem Standardwert 3, damit ein vorübergehender Fehler den Job nicht beendet. In Step 3 können Sie Ballast wie `.tmp`-Dateien überspringen oder Dateien nach Größe begrenzen.

Führen Sie den Job aus und verfolgen Sie den Fortschritt im Tab **Transferring**. Große Bibliotheken lassen sich leichter verwalten, wenn sie auf mehrere Jobs aufgeteilt werden — einen pro Ordner der obersten Ebene —, sodass jeder für sich abgeschlossen und geprüft werden kann.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Mit Folder Compare und Job History verifizieren

Öffnen Sie nach jedem Job **Compare** mit dem Jottacloud-Ordner links und dem Proton-Drive-Ordner rechts. Filtern Sie nach nur links vorhandenen und abweichenden Dateien, um alles zu finden, was nicht angekommen ist, und verwenden Sie dann **Copy right**, um die Lücken zu füllen. **Job History** zeichnet Status, Größe und Dateianzahl jedes Laufs auf und liefert Ihnen so eine Dokumentation der Migration.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## Erste Schritte

1. **Laden Sie RcloneView** von [rcloneview.com](https://rcloneview.com/src/download.html) herunter.
2. Fügen Sie Jottacloud und Proton Drive über **New Remote** als Remotes hinzu.
3. Erstellen Sie pro Ordner der obersten Ebene einen Einweg-Sync-Job und prüfen Sie ihn mit **Dry Run**.
4. Führen Sie die Jobs aus und bestätigen Sie die Ergebnisse dann mit **Folder Compare** und **Job History**.

Gehen Sie den Umzug Ordner für Ordner an und lassen Sie Jottacloud unverändert, bis jeder Vergleich ohne Abweichungen ist.

---

**Verwandte Anleitungen:**

- [Proton-Drive-Dateien und Cloud-Synchronisation mit RcloneView verwalten](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [pCloud zu Proton Drive migrieren — Dateien mit RcloneView übertragen](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Jottacloud-Synchronisationsfehler beheben — Fehlerbehebung mit RcloneView](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
