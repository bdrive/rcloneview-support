---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive \"User rate limit exceeded\" nach 750 GB: Das tägliche Upload-Limit erklärt — und wie Sie den Upload abschließen"
authors:
  - tayson
description: "Google Drive \"User rate limit exceeded\" nach 750 GB ist das tägliche Upload-Limit. So stoppt RcloneView große RAW-Uploads, setzt sie fort und plant sie."
keywords:
  - 'Google Drive "User rate limit exceeded" nach 750 GB: das tägliche Upload-Limit erklärt'
  - Google Drive 750 GB tägliches Upload-Limit
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 Google Drive Upload
  - Google Drive tägliches Upload-Limit erreicht
  - rclone 750GB pro Tag Limit
  - große Fotobibliothek zu Google Drive hochladen
  - Google Drive Upload am nächsten Tag fortsetzen rclone
  - Google Drive Backup mit RcloneView planen
  - RAW-Dateien in Google Drive sichern
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "User rate limit exceeded" nach 750 GB: Das tägliche Upload-Limit erklärt — und wie Sie den Upload abschließen

:::tip[Kurze Antwort]

- Beginnt der Fehler nach etwa 750 GB an einem Tag, haben Sie das tägliche Upload-Limit von Google Drive erreicht. Nichts erhöht es: Warten Sie, bis es sich erneuert (innerhalb von 24 Stunden), und führen Sie denselben Job erneut aus. Bereits kopierte Dateien werden übersprungen.
- RcloneView 1.7 oder neuer stoppt den Job mit "Google Drive daily upload limit reached", statt tagelang neu zu versuchen. Erneut ausführen ist ein Klick; eine große Bibliothek über mehrere Tage zu verteilen, erledigt ein Zeitplan. Kein Terminal nötig.
- Limit-Behandlung, Job-Wiederholungen, Dry Run und Job History sind kostenlos. Den Job jede Nacht auszuführen erfordert Job Scheduling (PLUS), enthalten in der 14-tägigen kostenlosen Testversion.

:::

Sie haben eine Hochzeitssaison in RAW fotografiert, Ihr NAS enthält die Originale, und Sie möchten eine zweite Kopie in Google Drive. Der erste Upload von 2 TB läuft stundenlang gut, dann schlägt jede Datei mit `User rate limit exceeded` fehl und der Fortschrittsbalken bewegt sich kaum noch. Sie haben nichts geändert, und die Dateien sind nicht das Problem: Google hat eine tägliche Obergrenze, und Sie haben sie gerade erreicht.

<!-- truncate -->

## Was "User rate limit exceeded" bedeutet

Google gibt `Error 403: User rate limit exceeded` (reason `userRateLimitExceeded`) in zwei verschiedenen Situationen zurück, und die Lösung hängt davon ab, in welcher Sie sich befinden:

1. **Das tägliche Upload-Limit.** Laut der Google-Admin-Hilfe kann jeder Nutzer "innerhalb von 24 Stunden 750 GB in Drive hochladen und kopieren", Nutzer, die es erreichen, "können keine weiteren Dateien hochladen oder kopieren, bis sich das Limit erneuert", und "nur die erste Datei, die das Limit überschreitet, wird vollständig hochgeladen" ([Google Workspace Admin-Hilfe: Speicher- und Upload-Limits](https://support.google.com/a/answer/172541), Stand Dezember 2026). Die Drive-Dokumentation von rclone beschreibt dasselbe Limit von 750 GiB pro Tag ([rclone: Google Drive](https://rclone.org/drive/)).
2. **Zu viele API-Anfragen.** Ein Remote, das die gemeinsame Client-ID von rclone verwendet, teilt sein Anfragekontingent mit vielen anderen rclone-Nutzern und kann daher bei jeder Datenmenge an Ratenlimits stoßen.

Im [rclone-Forenthread](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956) hinter dieser Suche stoppte die Kopie eines Nutzers mit genau dieser Meldung, und die Übertragungsrate blieb auch nach dem Verlangsamen von rclone bei null. Ein erfahrenes Forenmitglied verwies auf das tägliche Upload-Kontingent von 750 GB und ergänzte, dass Google es auf Anfrage nicht erhöht: Man wartet, bis es sich erneuert.

Vor 1.7 konnte ein Job, der das Limit erreichte, noch lange danach weiter neu versuchen. Seit Version 1.7 erkennt RcloneView das tägliche Limit von Google, stoppt den Job und zeigt den Dialog **Google Drive daily upload limit reached**, der erklärt, dass ein späteres erneutes Ausführen die bereits kopierten Dateien überspringt.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Tägliches Upload-Limit von 750 GB erreicht | Der Fehler begann nach einem großen Upload; die in den letzten 24 Stunden übertragenen Dateien ergeben etwa 750 GB; RcloneView zeigt **Google Drive daily upload limit reached** | Bis zu 24 Stunden warten, dann denselben Job erneut ausführen (Schritte 1–3). Bei einer großen Bibliothek einmal täglich ausführen (Schritt 4) |
| API-Ratenlimit auf der gemeinsamen Client-ID von rclone | Der Fehler tritt früh auf, schon bei kleinen Mengen; **Edit Remote** zeigt den Hinweis zur gemeinsamen Client-ID von rclone | Eine eigene Client-ID erstellen ([Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)), dann den Job erneut ausführen |
| Dasselbe Google-Konto lädt auch von anderswo hoch | Ein anderer PC, Drive for desktop oder eine Handy-Sicherung lädt am selben Tag in dasselbe Konto hoch | Die 750 GB gelten pro Nutzer; pausieren Sie die anderen Uploads oder rechnen Sie sie in Ihren Tagesplan ein |
| Eine einzelne Datei, größer als der heutige Rest des Limits | Eine riesige Video- oder Archivdatei in der Warteschlange | Nur die erste Datei, die das Limit überschreitet, wird fertig; lassen Sie den Job stoppen, der nächste Lauf setzt mit den übrigen Dateien fort |

## Schritt für Schritt beheben

Die Schritte folgen dem Job einer Fotografin, der einen NAS-Ordner mit RAW-Dateien nach Google Drive kopiert. Die Bezeichnungen stammen aus unserer Anleitung [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

### Schritt 1 — Die Stoppmeldung lesen und die Uhrzeit notieren

1. Wenn der Job stoppt, lesen Sie den Dialog. **Google Drive daily upload limit reached** bestätigt Ursache 1 aus der Tabelle.
2. Notieren Sie die Uhrzeit. Das Limit erneuert sich innerhalb von 24 Stunden; planen Sie den nächsten Lauf also für morgen zur gleichen Zeit oder später.
3. Starten Sie den Job nicht sofort neu. Weitere Versuche gegen ein ausgeschöpftes Limit bewegen keine Daten.

Sie sollten jetzt sehen, dass der Job gestoppt ist und die bisher hochgeladenen Dateien bereits in Google Drive liegen.

### Schritt 2 — Die Wiederholungseinstellung des Jobs prüfen

Seit 1.7 führt die Wiederholungseinstellung einen fehlgeschlagenen Sync- oder Copy-Job tatsächlich erneut aus. Das hilft bei kurzen Netzwerkfehlern, nicht beim täglichen Limit; behalten Sie also den Standard bei.

1. Öffnen Sie **Job Manager** auf dem Tab **Home**, wählen Sie den Job aus und klicken Sie auf **Edit Job**.
2. Klicken Sie auf **Next**, um zu **Advanced Settings** zu gelangen, und scrollen Sie zu **Error control**.
3. Lassen Sie **Retry the entire operation if it fails this many times** leer, um den rclone-Standard von 3 zu verwenden, oder geben Sie eine Zahl ein.
4. Klicken Sie auf **Save**.

Sie sollten jetzt das Wiederholungsfeld wie im Screenshot sehen: leer, mit dem rclone-Standard 3 in Grau.

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="RcloneView Sync-Dialog, Schritt Advanced Settings unter macOS: Detect renamed files und Keep old versions ausgeschaltet, das Feld Retry the entire operation if it fails this many times unter Error control leer mit dem rclone-Standard 3" class="img-large img-center" />

### Schritt 3 — Den Job erneut ausführen, wenn sich das Limit erneuert hat

1. Öffnen Sie am nächsten Tag **Job Manager**, wählen Sie denselben Job aus und klicken Sie auf **Dry run**.
2. Prüfen Sie die Vorschau: Dateien, die Google Drive bereits erreicht haben, werden nicht zum Kopieren aufgeführt, nur der Rest.
3. Klicken Sie in der Vorschau auf **Run**, um genau den Job zu starten, den Sie sich angesehen haben.

Sie sollten jetzt im Tab **Transfer** sehen, wie die Übertragung dort weitermacht, wo der letzte Lauf aufgehört hat. Bei einer 2-TB-Bibliothek bedeutet das drei oder vier Läufe, einen pro Tag.

### Schritt 4 — Eine große Bibliothek mit einem Zeitplan über mehrere Tage verteilen

Bei einem Archiv von mehreren Terabyte lassen Sie RcloneView den Job jede Nacht starten.

1. Wählen Sie in **Job Manager** den Job aus, klicken Sie auf **Edit Job** und gehen Sie zum Schritt **Scheduling**. Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt gespeicherte Jobs nach Zeitplan aus.
2. Schalten Sie **Enable schedule** ein und wählen Sie **Simple**.
3. Wählen Sie **Every day** und eine Uhrzeit, zu der niemand die Upload-Bandbreite braucht, zum Beispiel 02:00.
4. Klicken Sie auf **Simulate**, um die nächsten Ausführungszeiten zu sehen, dann auf **Save**.

Sie sollten jetzt einen Kalender mit den nächsten Läufen sehen, wie im Screenshot (aufgenommen bei einem anderen Job, Summer Photos Backup).

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="RcloneView Edit Job, Schritt Scheduling unter macOS: Enable schedule eingeschaltet, Simple-Modus auf Every day um 02:00 gesetzt und das Simulate-Ergebnis mit einem Drei-Monats-Kalender und den nächsten zehn Ausführungszeiten" class="img-large img-center" />

Jeder nächtliche Lauf lädt hoch, bis er das Limit erreicht oder fertig ist, und in der nächsten Nacht geht es weiter. RcloneView muss für geplante Jobs laufen, und sie werden aus dem Hauptfenster ausgeführt. Siehe [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

Kein PLUS? Teilen Sie die Bibliothek stattdessen auf: ein gespeicherter Job pro Jahresordner (2023, 2024, 2025), jeder unter 750 GB, und führen Sie einen pro Tag von Hand aus.

<RvCta title="Einen mehrtägigen Google-Drive-Upload abschließen" subtitle="RcloneView stoppt am täglichen Upload-Limit von Google, statt tagelang neu zu versuchen, und der nächste Lauf überspringt bereits kopierte Dateien." bullets={["Stoppt mit einem Dialog zum Tageslimit", "Dry Run zeigt, was noch fehlt", "Nächtliche Läufe mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prüfen, ob es behoben ist

1. Öffnen Sie **Job Manager** und klicken Sie auf das Verlaufssymbol neben dem Job.
2. Sehen Sie sich den neuesten Lauf in Job History an. Seine Details listen die **Changed Items** mit der Action **Transferred** auf.
3. Wenn ein Lauf nichts mehr zu kopieren hat, listet ein **Dry run** des Jobs keine zu übertragenden Dateien auf. Ihr RAW-Archiv existiert jetzt zweimal: auf dem NAS und in Google Drive.

## Beim nächsten Mal vorbeugen

- **Den ersten Upload einplanen.** Teilen Sie die Größe der Bibliothek durch etwa 700 GB, um die Anzahl der Tage zu schätzen, und sagen Sie Kunden oder Ihrem Team, wann die zweite Kopie fertig ist.
- **Eine eigene Client-ID verwenden.** Sie beseitigt Ursache 2 aus der Tabelle; folgen Sie [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).
- **Benachrichtigt werden, wenn ein Lauf endet.** Email Notifications über Ihren eigenen SMTP-Server sind kostenlos. Ohne SMTP-Server sendet sie das RcloneView Email Relay (PLUS); E-Mails für geplante Läufe benötigen Job Scheduling.
- **Tägliche Änderungen klein halten.** Nach dem ersten Upload kopieren die nächtlichen Läufe nur neue Shootings.

## Immer noch nicht gelöst?

Tritt der Fehler schon bei kleinen Mengen auf oder stoppt der Job nie mit dem Dialog zum Tageslimit, sammeln Sie ein Protokoll:

1. Öffnen Sie Settings → **Embedded Rclone** und schalten Sie **Enable rclone Logging** ein.
2. Setzen Sie **Log level** auf DEBUG.
3. Klicken Sie auf **Restart Embedded Rclone**.
4. Führen Sie den Job erneut aus, bis der Fehler auftritt.
5. Klicken Sie auf **Open log folder** und senden Sie die Datei an rcloneview@bdrive.com oder posten Sie sie, ohne Geheimnisse, im [RcloneView-Forum](https://forum.rcloneview.com).

## FAQ

**Kann ich Google bitten, das 750-GB-Limit zu erhöhen?** Nein. Im Forenthread lautete die Antwort, dass Google es auf Anfrage nicht ändert; das Limit erneuert sich einfach.

**Zählt das Herunterladen aus Google Drive mit?** Das 750-GB-Limit gilt für das Hochladen und Kopieren in Drive. Das Herunterladen auf Ihr NAS ist die andere Richtung und gehört nicht dazu.

## Was kostenlos ist und was PLUS braucht

- Stoppen am täglichen Upload-Limit von Google Drive und Überspringen kopierter Dateien beim nächsten Lauf: kostenlos.
- **Retry the entire operation if it fails this many times**, Dry Run und Job History: kostenlos.
- Email Notifications über Ihren eigenen SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling (nächtliche Läufe): PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Stellen Sie den Job auf nächtliche Ausführung und lassen Sie ihn das Archiv abarbeiten; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) behandelt die Zeitplanoptionen und wie Sie geplante Läufe prüfen.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

Wenn Sie auch mit dem Handy fotografieren: RcloneView Mobile durchsucht und überträgt kostenlos über 68 Clouds und fügt mit PLUS Streaming, Synchronisation, Fotosicherung und Speicherplatz freigeben hinzu: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Lesen Sie, [wie RcloneView Mobile Ihr Handy in Ihre eigene Cloud sichert](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Quellen:** [Google Workspace Admin-Hilfe: Speicher- und Upload-Limits](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [rclone-Forum: Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Job-Planung und automatisierte Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Google Drive mit rclone langsam oder 403? Wahrscheinlich liegt es an Ihrer Client-ID](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [3-2-1-Backup zu Hause: Ein NAS plus eine Cloud, eingerichtet vom Desktop](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [E-Mail-SMTP-Job-Benachrichtigungen — über den Sync-Status informiert bleiben](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
