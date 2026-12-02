---
slug: fix-email-smtp-notifications-not-sending-rcloneview
title: "E-Mail-SMTP-Benachrichtigungen werden nicht gesendet — Fehlerbehebung für RcloneView"
authors:
  - morgan
description: "Beheben Sie fehlgeschlagene RcloneView E-Mail-SMTP-Benachrichtigungen. Lösen Sie Port-Blockaden, Authentifizierungsfehler und falsch konfigurierte Schwellenwerte für Job-Benachrichtigungen."
keywords:
  - RcloneView E-Mail-Benachrichtigungen beheben
  - SMTP-Benachrichtigung wird nicht gesendet
  - RcloneView E-Mail-Benachrichtigungsfehler
  - SMTP-Authentifizierung fehlgeschlagen
  - Fehlerbehebung bei Sync-Job-Benachrichtigungen
  - Port 587 blockiert SMTP
  - Backup-Benachrichtigung nicht erhalten
  - RcloneView E-Mail-Benachrichtigungseinstellungen
tags:
  - RcloneView
  - troubleshooting
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# E-Mail-SMTP-Benachrichtigungen werden nicht gesendet — Fehlerbehebung für RcloneView

> Wenn die E-Mail-Benachrichtigungen von RcloneView ausbleiben, liegt die Ursache fast immer in der SMTP-Konfiguration, einer Port-Blockade oder einem zu hoch eingestellten Übertragungsschwellenwert — so diagnostizieren und beheben Sie jedes dieser Probleme.

E-Mail-Benachrichtigungen sind nur nützlich, wenn sie auch tatsächlich ankommen. Wenn ein geplantes Backup unbemerkt fehlschlägt und die Benachrichtigung nie im Posteingang landet, verfehlt die gesamte unbeaufsichtigte Überwachung ihren Zweck. Das SMTP-Benachrichtigungssystem von RcloneView hängt von einigen Einstellungen ab, die leicht falsch konfiguriert werden, und dieser Leitfaden geht die häufigsten Fehlerquellen durch, damit Ihre Job-Benachrichtigungen wieder zuverlässig funktionieren.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Authentifizierungs- und Hostfehler

Die häufigste Ursache für ausbleibende Benachrichtigungen ist eine falsche SMTP-Authentifizierung. Wenn Ihr E-Mail-Anbieter ein anwendungsspezifisches Passwort verlangt (üblich bei Gmail- und Microsoft-365-Konten mit aktivierter Zwei-Faktor-Authentifizierung), schlägt die Verbindung fehl, wenn Sie Ihr reguläres Kontopasswort eingeben — auch wenn das Feld den Wert ohne offensichtlichen Fehler akzeptiert. Erzeugen Sie stattdessen ein App-Passwort in den Sicherheitseinstellungen Ihres Anbieters.

Überprüfen Sie auch das Feld **SMTP host** — ein Tippfehler wie `smtp.gmial.com` oder die Verwendung des IMAP-Hosts anstelle des SMTP-Hosts führt zu einem fehlgeschlagenen Verbindungsaufbau. Klicken Sie nach der Korrektur der Anmeldedaten immer auf **Send test email**, bevor Sie sich für echte Jobs auf die Konfiguration verlassen — so lassen sich Authentifizierungsprobleme von Problemen mit Empfängern und Schwellenwert trennen.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP host, port, username, from email address, and Password / App key fields in RcloneView email notification settings" class="img-large img-center" />

## Port-Blockaden und Netzwerkprobleme

RcloneView empfiehlt **Port 587** mit STARTTLS für die SMTP-Zustellung. Wenn Sie RcloneView in einem Netzwerk mit restriktiven ausgehenden Firewall-Regeln betreiben — üblich in Unternehmensnetzwerken, bei manchen VPS-Anbietern und bestimmten privaten Internetanbietern — kann Port 587 (und besonders Port 25) komplett blockiert sein, sodass die Test-E-Mail in ein Timeout läuft, statt mit einem klaren Fehler zu scheitern.

Wenn der Test durchgängig ein Timeout statt eines Authentifizierungsfehlers liefert, liegt das Problem fast sicher auf Netzwerkebene, nicht bei den Zugangsdaten. Versuchen Sie, auf Port 465 (SSL) zu wechseln, falls Ihr Anbieter das unterstützt, oder lassen Sie von Ihrem Netzwerkadministrator prüfen, ob ausgehender SMTP-Verkehr erlaubt ist. Wenn Sie sich mit einer externen rclone-Instanz auf einem entfernten Server oder in einem Docker-Container verbinden, stellen Sie sicher, dass auch dessen ausgehende Regeln SMTP-Verkehr zulassen, da die Verbindung von dort ausgeht, wo rclone tatsächlich läuft.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email Service Type with Own SMTP Server selected and SMTP host and port fields in RcloneView Settings" class="img-large img-center" />

## Fehlkonfigurierte Schwellenwerte und Empfänger

Wenn SMTP erfolgreich verbindet und testet, Benachrichtigungen für tatsächliche Jobs aber nie ankommen, prüfen Sie die Einstellung **Only send email for jobs larger than**. Dieser Schwellenwert (in MB oder GB) gilt für alle Jobs — nützlich, um die Benachrichtigungsmüdigkeit bei häufig laufenden Jobs mit wenig oder keiner Datenbewegung zu reduzieren, bedeutet aber auch, dass ein Job, der nur wenige Dateien überträgt, unter dem Schwellenwert bleiben und gar keine E-Mail erzeugen kann. Setzen Sie den Schwellenwert vorübergehend herab oder entfernen Sie ihn, um dies auszuschließen.

Überprüfen Sie außerdem die Adressen unter **Notification recipients** im selben Abschnitt. Die Empfänger bilden eine einzige globale Liste — eine Empfängereinstellung pro Job gibt es nicht —, sodass bei leerer Liste oder einer falsch geschriebenen Adresse keine Job-Benachrichtigung in diesem Postfach ankommt. Prüfen Sie dann den **Email Service Type**: Der **RcloneView Email Relay Service** erfordert PLUS; ist er mit einer Free-Lizenz ausgewählt, wird keine E-Mail gesendet — wechseln Sie zu **Own SMTP Server** (kostenlos) oder aktivieren Sie PLUS. Und wenn manuelle Läufe E-Mails senden, geplante Läufe aber nie, prüfen Sie, ob Ihre PLUS-Lizenz aktiv ist, denn die Job-Planung selbst ist eine PLUS-Funktion.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Checking job history for a completed sync job in RcloneView" class="img-large img-center" />

## Erste Schritte

1. **RcloneView herunterladen** von [rcloneview.com](https://rcloneview.com/src/download.html), falls noch nicht geschehen, und **Settings** → **Interfaces & Notifications** → **Email notifications** öffnen.
2. SMTP-Zugangsdaten erneut eingeben, bei Bedarf mit einem anwendungsspezifischen Passwort, und dann auf **Send test email** klicken.
3. Läuft der Test in ein Timeout, von Port 587 auf Port 465 wechseln oder Firewall-Regeln prüfen, die ausgehendes SMTP blockieren.
4. Die Liste **Notification recipients** und den Schwellenwert **Only send email for jobs larger than** überprüfen und ohne PLUS **Own SMTP Server** ausgewählt lassen.

Sobald SMTP-Zugangsdaten, Netzwerkzugriff und Benachrichtigungseinstellungen überprüft sind, werden E-Mail-Benachrichtigungen zu einem verlässlichen Sicherheitsnetz für jede im Hintergrund laufende geplante Synchronisation.

---

**Verwandte Anleitungen:**

- [E-Mail-SMTP-Job-Benachrichtigungen — Immer informiert über den Synchronisationsstatus in RcloneView](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Benachrichtigungen und Alarme für die Cloud-Synchronisation in RcloneView einrichten](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [Geplante Synchronisation läuft nicht — Automatisierte Cloud-Jobs in RcloneView beheben](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
