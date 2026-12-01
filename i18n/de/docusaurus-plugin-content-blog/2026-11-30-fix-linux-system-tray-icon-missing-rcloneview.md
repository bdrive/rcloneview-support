---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Fehlendes System-Tray-Symbol unter Linux beheben — Hintergrundzugriff in RcloneView wiederherstellen"
authors:
  - alex
description: "Das RcloneView-Tray-Symbol fehlt unter Linux? Prüfen Sie die AppIndicator-Bibliothek, die Tray-Unterstützung Ihres Desktops und die Einstellung Start minimized, um Tray und Mounts zurückzuholen."
keywords:
  - rcloneview tray-symbol fehlt linux
  - linux system-tray-symbol wird nicht angezeigt
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui system tray linux
  - appindicator tray-symbol lösung
  - rcloneview linux fehlerbehebung
  - cloud-synchronisation im hintergrund linux
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Fehlendes System-Tray-Symbol unter Linux beheben — Hintergrundzugriff in RcloneView wiederherstellen

> Wenn das Tray-Symbol von RcloneView unter Linux nicht erscheint, liegt das fast immer an einer fehlenden Indicator-Bibliothek, einem Desktop ohne Tray-Unterstützung oder an einer Kombination von Einstellungen, die das Fenster verbirgt.

Das System-Tray-Symbol von RcloneView übernimmt viele Aufgaben. Darüber können Sie eingebundene Laufwerke prüfen, Mounts ein- und ausschalten, einen neuen Mount starten und das Hauptfenster wieder öffnen, während Jobs im Hintergrund weiterlaufen. Unter Linux stützen sich Tray-Symbole auf den AppIndicator-Stack und D-Bus statt auf eine einheitliche API, daher zeigt eine Neuinstallation auf einem minimalen Desktop manchmal gar kein Symbol. Die folgenden Lösungen dauern nur wenige Minuten und lassen Ihre Remotes und Jobs unberührt.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Die von RcloneView benötigte AppIndicator-Bibliothek installieren

RcloneView ist eine Flutter-Desktop-App. Unter Linux benötigt sie GTK+ 3.0, einen laufenden X11- oder Wayland-Displayserver und eine Indicator-Bibliothek für das Tray: **libayatana-appindicator3-1** oder **libappindicator3-1**. Fehlen beide, lässt sich das Hauptfenster zwar öffnen, aber das Tray-Symbol kann sich nirgends registrieren.

Installieren Sie eines dieser Pakete mit dem Paketmanager Ihrer Distribution, beenden Sie RcloneView vollständig und starten Sie es erneut. Die .deb- und .rpm-Pakete von [rcloneview.com](https://rcloneview.com/src/download.html) werden direkt installiert, nicht über ein Paket-Repository. Auf einem abgespeckten System kann daher eine Abhängigkeit fehlen, auch wenn die App selbst sauber installiert wurde. Die getestete Basis von RcloneView ist Ubuntu 22.04 LTS. Auf anderen Distributionen prüfen Sie den Namen des Indicator-Pakets in den Repositories Ihrer Distribution.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView-Hauptfenster auf einem Linux-Desktop" class="img-large img-center" />

## Prüfen, ob Ihr Desktop überhaupt Tray-Symbole anzeigt

Einige Desktop-Umgebungen und Fenstermanager zeigen AppIndicator-Symbole standardmäßig nicht an und benötigen zuerst eine Tray-Erweiterung, ein Panel-Applet oder ein Statusleisten-Modul. Fehlen auch die Tray-Symbole anderer Apps, liegt das Problem an der Desktop-Sitzung, nicht an RcloneView. Aktivieren Sie die Indicator- oder Status-Notifier-Unterstützung Ihrer Umgebung, melden Sie sich ab und wieder an und starten Sie RcloneView erneut.

Ein schneller Test: Wenn sich das Hauptfenster öffnet und Sie Mounts über den **Mount Manager** verwenden können, ist die App selbst in Ordnung und nur das Tray fehlt.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mounts im Mount Manager verwalten, während das Tray-Symbol nicht verfügbar ist" class="img-large img-center" />

## Die „Start minimized“-Falle beachten

Unter Settings > General startet **Start minimized** RcloneView direkt ins Tray, und **Launch at login** startet es automatisch bei der Anmeldung. Wenn das Tray-Symbol nicht erscheinen kann, wirkt es mit beiden Einstellungen zusammen so, als sei die App nie gestartet, denn sie läuft ohne Fenster und ohne Symbol. Starten Sie RcloneView über Ihr Anwendungsmenü. Erscheint dann immer noch kein Fenster, deaktivieren Sie **Start minimized**, bis das Tray funktioniert. Aktivieren Sie außerdem, solange das Tray fehlt, **Quit on close**, damit die Schließen-Schaltfläche die App wirklich beendet, statt sie dort zu verstecken, wo Sie sie nicht erreichen.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Mit Job History in RcloneView prüfen, ob Hintergrund-Jobs gelaufen sind" class="img-large img-center" />

## Prüfen, ob Hintergrund-Jobs weiterlaufen

Jobs laufen weiter, ob das Tray-Symbol angezeigt wird oder nicht. Öffnen Sie **Job History**, um zu bestätigen, dass die letzten Läufe mit dem Status Completed beendet wurden. Wenn Sie Protokolle für eine Supportanfrage benötigen, aktivieren Sie das rclone-Logging unter Settings > Embedded Rclone und setzen Sie die Protokollstufe auf DEBUG.

## Erste Schritte

1. **Laden Sie RcloneView** von [rcloneview.com](https://rcloneview.com/src/download.html) herunter.
2. Installieren Sie libayatana-appindicator3-1 oder libappindicator3-1 und stellen Sie sicher, dass eine GTK+-3-Desktop-Sitzung läuft.
3. Aktivieren Sie die Tray- oder Indicator-Unterstützung Ihres Desktops und starten Sie RcloneView erneut.
4. Schalten Sie **Start minimized** erst wieder ein, wenn das Tray-Symbol erscheint.

RcloneView bindet über 90 Anbieter aus einem Fenster unter Windows, macOS und Linux ein und synchronisiert sie, und das Tray hält all das nur einen Klick entfernt.

---

**Verwandte Anleitungen:**

- [System Tray und Hintergrund-Synchronisation — Cloud-Jobs in RcloneView am Laufen halten](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [RcloneView unter Debian Linux — Synchronisation und Backup von Cloud-Speicher](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [RcloneView unter Linux Mint installieren und für die Cloud-Synchronisation nutzen](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
