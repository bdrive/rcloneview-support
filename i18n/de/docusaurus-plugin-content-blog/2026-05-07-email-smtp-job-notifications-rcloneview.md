---
slug: email-smtp-job-notifications-rcloneview
title: "E-Mail-SMTP-Job-Benachrichtigungen — Immer informiert über den Synchronisationsstatus in RcloneView"
authors:
  - tayson
description: "Richten Sie kostenlose E-Mail-Benachrichtigungen in RcloneView mit Ihrem eigenen SMTP-Server ein, um Benachrichtigungen über den Abschluss von Synchronisationsjobs zu erhalten, mehrere Empfänger zu informieren und unbeaufsichtigte Backup-Jobs per E-Mail zu überwachen."
keywords:
  - RcloneView E-Mail-Benachrichtigungen
  - SMTP-Synchronisationsbenachrichtigung
  - Cloud-Sync-E-Mail-Benachrichtigung
  - Job-Benachrichtigung SMTP
  - Backup-Überwachung per E-Mail
  - RcloneView kostenlose E-Mail-Benachrichtigungen
  - Benachrichtigung über Synchronisationsabschluss
  - rclone E-Mail-Benachrichtigung
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# E-Mail-SMTP-Job-Benachrichtigungen — Immer informiert über den Synchronisationsstatus in RcloneView

> RcloneView kann Ihnen das Ergebnis jedes Synchronisationsjobs über Ihren eigenen SMTP-Server per E-Mail senden — kostenlos mit jeder Lizenz —, sodass Ihr Team immer weiß, wann ein Backup abgeschlossen ist — oder fehlgeschlagen ist —, ohne manuell nachzusehen.

Cloud-Synchronisations- und Backup-Jobs nach einem Zeitplan auszuführen ist nur die halbe Miete der Automatisierung. Die andere Hälfte besteht darin, das Ergebnis zu kennen, ohne die Anwendung öffnen und den Job-Verlauf manuell überprüfen zu müssen. RcloneView versendet E-Mail-Benachrichtigungen kostenlos über Ihren eigenen SMTP-Server und liefert Statusmeldungen zur Synchronisation direkt in Ihr Postfach, sobald ein Job abgeschlossen ist; PLUS-Nutzer können stattdessen den RcloneView Email Relay Service verwenden, der keine SMTP-Einrichtung erfordert. Dies macht die unbeaufsichtigte Backup-Überwachung sowohl für Einzelpersonen als auch für Teams praktikabel.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## SMTP in RcloneView konfigurieren

Um E-Mail-Benachrichtigungen einzurichten, öffnen Sie **Settings**, wechseln zum Tab **Interfaces & Notifications** und scrollen zu **Email notifications**. Aktivieren Sie **Send email when job completes** und wählen Sie dann einen **Email Service Type**: **Own SMTP Server** (Standard, für alle Nutzer kostenlos) oder **RcloneView Email Relay Service** (nur PLUS, keine SMTP-Einstellungen erforderlich). Für Ihren eigenen Server füllen Sie die **SMTP Settings** aus:

- **SMTP host**: Der ausgehende Mailserver Ihres E-Mail-Anbieters (zum Beispiel `smtp.gmail.com` für Gmail oder der Exchange/SMTP-Server Ihrer Organisation).
- **Port**: Üblicherweise Port **587** für STARTTLS (empfohlen) oder Port 465 für SSL. Vermeiden Sie Port 25 in den meisten Consumer- und Cloud-Umgebungen, da er häufig blockiert wird.
- **Username** und **Password / App key**: Ihr E-Mail-Login und das zugehörige Passwort oder ein anwendungsspezifisches Passwort. Verwenden Sie für Gmail ein App-Passwort, wenn 2FA für Ihr Konto aktiviert ist.
- **From email address**: Die Absenderadresse, die auf Benachrichtigungs-E-Mails angezeigt wird.

Nachdem Sie die Daten eingegeben haben, klicken Sie auf **Send test email**, um eine Test-E-Mail zu senden und zu bestätigen, dass die SMTP-Verbindung funktioniert, bevor Sie sich für produktive Benachrichtigungen darauf verlassen.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## Empfänger und einen Größenschwellenwert festlegen

Fügen Sie unterhalb der SMTP-Einstellungen unter **Notification recipients** die Personen hinzu, die benachrichtigt werden sollen. Sie können mehrere Adressen hinzufügen: Adresse eingeben und Enter drücken oder auf Add klicken. Die Empfängerliste gilt global, nicht pro Job: Sobald ein Job endet, erhält jede Adresse auf der Liste die Ergebnis-E-Mail mit einem Betreff wie „[RcloneView] SUCCESS — …“ (bzw. FAILED, PARTIAL oder CANCELLED).

Außerdem können Sie unter **Only send email for jobs larger than** eine Größe in MB oder GB festlegen; Jobs unterhalb dieser Größe lösen keine E-Mail aus. Wie die Empfängerliste gilt auch dieser Schwellenwert für alle Jobs. Dies ist nützlich für Jobs, die häufig ausgeführt werden und oft ohne Änderungen abgeschlossen werden: Sie erhalten nur dann eine Benachrichtigung, wenn tatsächlich etwas Relevantes passiert ist, was die Benachrichtigungsmüdigkeit reduziert.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## Anwendungsfälle für E-Mail-Benachrichtigungen

**Unbeaufsichtigte Backup-Überwachung** ist der primäre Anwendungsfall. Wenn Sie ein nächtliches Backup Ihrer lokalen Dateien nach Backblaze B2 planen, konfigurieren Sie eine E-Mail-Benachrichtigung an Ihre persönliche Adresse. Falls der Job fehlschlägt — aufgrund eines Netzwerkausfalls, eines Problems mit den Anmeldedaten oder einer vollen Festplatte — erhalten Sie am Morgen eine Fehler-E-Mail, anstatt das Problem erst Wochen später bei einem Wiederherstellungsversuch zu entdecken.

**Team-Bewusstsein** ist ebenso wertvoll. Wenn ein gemeinsam genutzter Cloud-Sync-Job abgeschlossen ist — zum Beispiel eine wöchentliche Synchronisation eines gemeinsamen Projektordners nach Amazon S3 — bestätigt die Benachrichtigung des gesamten Teams, dass die Synchronisation aktuell ist, ohne dass sich jemand bei RcloneView anmelden muss. Tragen Sie die Adressen der Teammitglieder oder ein gemeinsames Team-Postfach in die Empfängerliste ein, damit alle dieselben Job-Ergebnisse sehen.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## Erste Schritte

1. **RcloneView herunterladen** von [rcloneview.com](https://rcloneview.com/src/download.html). E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server funktionieren mit der Free-Lizenz; der Email Relay Service und die Job-Planung erfordern PLUS (in der 14-tägigen kostenlosen Testversion enthalten).
2. Öffnen Sie **Settings** → **Interfaces & Notifications**, aktivieren Sie **Send email when job completes** und lassen Sie **Own SMTP Server** ausgewählt.
3. Geben Sie SMTP-Host, Port 587, Benutzernamen, Absenderadresse und Passwort bzw. App-Schlüssel ein und klicken Sie auf **Send test email**, um die Verbindung zu überprüfen.
4. Fügen Sie unter **Notification recipients** die zu benachrichtigenden E-Mail-Adressen hinzu.
5. Legen Sie optional **Only send email for jobs larger than** fest, sodass Benachrichtigungen nur ausgelöst werden, wenn erhebliche Datenmengen verschoben werden.

E-Mail-Benachrichtigungen in RcloneView — kostenlos mit Ihrem eigenen SMTP-Server — schließen die Lücke bei der automatisierten Backup-Überwachung: Sie geben Ihnen die Gewissheit, dass Ihre Cloud-Synchronisationsjobs erfolgreich ausgeführt werden, oder benachrichtigen Sie sofort, wenn dies nicht der Fall ist.

---

**Weiterführende Anleitungen:**

- [Benachrichtigungsalarme für den Abschluss der Synchronisation mit RcloneView](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [Tägliche Cloud-Backups mit RcloneView automatisieren](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [RcloneView Telegram-Fernsteuerung](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
