---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "Abschluss in Sicht? Verschieben Sie Ihr Schul-Google-Drive auf ein privates Konto, bevor es gelöscht wird — Schritt für Schritt"
authors:
  - morgan
description: "Abschluss in Sicht? Kopieren Sie Ihr Schul-Google-Drive mit RcloneView auf ein privates Google-Konto, bevor die Schule es löscht: zwei Remotes, ein Dry run, ein Copy-Job."
keywords:
  - Abschluss in Sicht? Schul-Google-Drive auf ein privates Konto verschieben, bevor es gelöscht wird
  - Schul-Google-Drive auf privates Konto verschieben
  - Uni-Google-Drive in privates Gmail kopieren
  - Dateien aus dem Schul-Google-Drive vor dem Abschluss sichern
  - Google Drive vom Schulkonto auf das private Konto übertragen
  - Google-Drive-Konto für Studierende nach dem Abschluss gelöscht
  - Google Drive zwischen zwei Konten ohne Download kopieren
  - rclone Schul-Google-Drive in privates Drive kopieren
  - RcloneView Google Drive zwei Konten
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Abschluss in Sicht? Verschieben Sie Ihr Schul-Google-Drive auf ein privates Konto, bevor es gelöscht wird — Schritt für Schritt

:::tip[Kurze Antwort]

- Verbinden Sie Ihr Schul-Google-Drive und Ihr privates Google Drive in RcloneView als zwei Remotes, prüfen Sie die Übertragung mit **Dry run** vorab und führen Sie dann einen **Copy**-Vorgang in einen Ordner Ihres privaten Drive aus.
- Sechs Schritte; die Einrichtung dauert etwa 15 Minuten, danach läuft die Kopie von selbst. Sie brauchen beide Google-Anmeldungen, ein noch aktives Schulkonto und genug freien Speicher im privaten Konto. Kein Terminal, keine Downloads auf Ihren Laptop.
- Remotes, der Copy-Job, Dry run und Folder Compare sind kostenlos. Die Kopie bis zur Schließung des Kontos jede Woche erneut auszuführen, nutzt Job Scheduling (PLUS).

:::

Ihr Schulkonto wird bald geschlossen, und sein Google Drive enthält vier Jahre an Hausarbeiten, ein Abschlussprojekt und Ihr Portfolio. Die meisten Schulen schließen Studierendenkonten nach einem festen Zeitplan, nachdem Sie gegangen sind, und die Dateien verschwinden mit ihnen. Die Arbeit gehört Ihnen, das Konto nicht.

<!-- truncate -->

## Welcher Weg zu Ihnen passt

Google hat dafür ein eigenes Werkzeug. Wenn Ihre Schule es aktiviert hat, kopiert **Transfer your content** die Drive-Dateien, die Ihnen gehören (und Gmail), in ein privates Google-Konto; laut Google kann das bis zu einer Woche dauern ([Google-Konto-Hilfe](https://support.google.com/accounts/answer/6386856), Stand Dezember 2026). Hat Ihre Schule es nicht aktiviert, steht es nicht zur Verfügung.

Verwenden Sie RcloneView, wenn dieses Werkzeug deaktiviert ist, wenn Sie Ordner auswählen möchten oder wenn Sie zusätzlich eine Kopie auf einem USB-Laufwerk wollen.

## Bevor Sie beginnen

- **Prüfen Sie Ihre Frist** auf der IT-Seite Ihrer Schule und beginnen Sie mindestens zwei Wochen vorher: Große Drives brauchen Zeit, und Google begrenzt die täglichen Uploads pro Konto.
- **Prüfen Sie die Regeln Ihrer Schule.** Forschungsdaten oder Dateien, die einem Labor gehören, dürfen Sie eventuell nicht mitnehmen. Fragen Sie im Zweifel nach.
- **Kennen Sie Ihren Speicherplatz.** Ein privates Google-Konto umfasst bis zu 15 GB, geteilt zwischen Gmail, Google Drive und Google Photos ([Google One-Hilfe](https://support.google.com/googleone/answer/9312312), Stand Dezember 2026). Ist Ihr Schul-Drive größer, kopieren Sie nur, was Sie brauchen, oder kopieren Sie den Rest auf ein externes Laufwerk (Schritt 4 zeigt, wie).
- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux, auf einem Computer, der eingeschaltet bleiben kann, während die Kopie läuft.
- **Wie die Daten übertragen werden.** RcloneView liest jede Datei aus dem Schul-Drive und lädt sie über Ihre Verbindung in das private hoch. Auf Ihrer Festplatte wird nichts gespeichert.

## Schritt 1 — Schul-Google-Drive verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote** und wählen Sie **Google Drive**.
2. Geben Sie einen **Remote name** ein, zum Beispiel `SchoolDrive`.
3. Klicken Sie auf **Add Remote**. Ihr Browser öffnet die Google-Anmeldeseite.
4. Melden Sie sich mit Ihrem Schulkonto an (oft über die eigene Anmeldeseite der Schule) und erlauben Sie den Zugriff.

Jetzt sollte Ihr Schul-**My Drive** in einem Explorer-Bereich geöffnet sein. Zeigt Google eine Seite, dass die App blockiert ist, schränkt der Google-Workspace-Administrator Ihrer Schule ein, welche Drittanbieter-Apps Drive-Daten öffnen dürfen ([Google Workspace-Admin-Hilfe](https://support.google.com/a/answer/7281227)). Nur die Schule kann das aufheben; fragen Sie die IT oder weichen Sie auf Googles Übertragungswerkzeug oder einen Download aus.

Warnt der Dialog, dass die gemeinsame Client-ID von rclone langsam sein oder 403 zurückgeben kann, können Sie fortfahren; treten später beim Kopieren 403-Fehler auf, siehe [Eigene Google Drive Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Schritt 2 — Privates Google Drive verbinden

1. Klicken Sie erneut auf **New Remote**, wählen Sie **Google Drive** und nennen Sie es `PersonalDrive`.
2. Klicken Sie auf **Add Remote**. Wählen Sie in Googles Kontoauswahl Ihr privates Gmail-Konto. Springt der Browser direkt in das Schulkonto, wählen Sie „anderes Konto verwenden“ oder fügen Sie den Anmeldelink in ein privates Fenster ein.

Jetzt sollten Sie beide Remotes haben. Öffnen Sie `SchoolDrive` im linken Bereich und `PersonalDrive` im rechten Bereich. Hier ist links Google Drive und rechts ein MEGA-Alias-Remote:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView unter Windows im Dunkelmodus mit zwei Explorer-Bereichen: links eine Ordnerliste des Google-Drive-Stammverzeichnisses, rechts eine Ordnerliste des MEGA-Stammverzeichnisses" class="img-large img-center" />

Die Pfadleiste des rechten Bereichs zeigt den freien Speicher des privaten Kontos (`{free} free`). Klicken Sie im linken Bereich mit der rechten Maustaste auf die Ordner, die Sie kopieren möchten, und wählen Sie **Get Size**. Passen sie nicht, lassen Sie einige weg.

## Schritt 3 — Zielordner im privaten Drive anlegen

1. Klicken Sie im rechten Bereich mit der rechten Maustaste und wählen Sie **New Folder**.
2. Benennen Sie ihn nach seiner Herkunft, zum Beispiel `School-Drive-2026`.

Jetzt sollten Sie den leeren Ordner sehen. Ein eigener Ordner hält die Schuldateien getrennt und macht die Prüfung in Schritt 6 einfach.

## Schritt 4 — Copy einrichten und einen Dry run ausführen

1. Klicken Sie auf der Registerkarte **Home** auf **Copy**.
2. Wählen Sie unter **Configure Storage** `SchoolDrive:` (oder einen einzelnen Ordner darin) als Quelle und `PersonalDrive:School-Drive-2026` als Ziel. Verwenden Sie einen Jobnamen wie `school-to-personal`.
3. Optional: Klicken Sie auf **Add Destination** und fügen Sie einen Ordner auf einem externen Laufwerk hinzu. Dieselben Dateien landen in einem Durchlauf an beiden Orten (1:N, kostenlos).
4. Klicken Sie zweimal auf **Next**, um zu **Filtering Settings** zu gelangen. Ist unter den vordefinierten Filtern **Google Docs** angehakt, entfernen Sie den Haken, sonst werden Ihre Docs, Sheets und Slides übersprungen.
5. Klicken Sie auf **Dry run**.

Der Schritt **Configure Storage** sieht so aus. Der Screenshot stammt aus dem **Sync**-Dialog mit Google Drive als Quelle und MEGA als Ziel; der **Copy**-Dialog hat denselben Schritt.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView-Schritt Configure Storage unter Windows mit Google Drive als Source und MEGA als Destination, darunter die Richtungsoptionen und ein Warnhinweis" class="img-large img-center" />

Jetzt sollten Sie die Vorschau sehen, die jede zu kopierende Datei auflistet, und null zu löschende Dateien. Wählen Sie **Copy**, nicht **Sync**: Sync gleicht das Ziel an die Quelle an und kann dort Dateien löschen.

Eines sollten Sie vor dem Start wissen: Google Docs, Sheets und Slides lassen sich bei einer einfachen Kopie nicht als Google-Dateien zwischen Konten übertragen. rclone exportiert sie standardmäßig als `docx`, `xlsx` und `pptx` ([rclone-Dokumentation zu Google Drive](https://rclone.org/drive/)). Sie kommen als Office-Dateien an, die Sie in Ihrem privaten Drive weiterhin in Google Docs öffnen und bearbeiten können, aber Kommentare und Versionsverlauf bleiben zurück.

## Schritt 5 — Kopie ausführen

1. Klicken Sie in der Dry-run-Vorschau auf **Run**. Es wird genau der Job ausgeführt, den Sie in der Vorschau gesehen haben.
2. Verfolgen Sie den Fortschritt auf der Registerkarte **Transfer** unten.
3. Klicken Sie auf **Save to Jobs**, wenn Sie dieselbe Kopie später aus dem **Job Manager** erneut ausführen möchten. Ein zweiter Durchlauf kopiert nur neue oder geänderte Dateien.

Jetzt sollten Sie sehen, wie der Job auf der Registerkarte **Transfer** mit einer **Completed at**-Zeit abgeschlossen wird.

<RvCta title="Behalten Sie Ihre Schularbeiten nach dem Abschluss" subtitle="Kopieren Sie Ihr Schul-Google-Drive direkt in Ihr privates Google-Konto, mit einer Dry-run-Vorschau vorab, ohne manuelles Herunter- und Hochladen." bullets={["Zwei Google-Konten in einem Fenster", "Dry run listet zuerst jede Datei auf", "Wöchentliche Wiederholung mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Schritt 6 — Prüfen, ob es funktioniert hat

1. Wählen Sie im linken Bereich den Quellordner der Schule und im rechten Bereich `PersonalDrive:School-Drive-2026`.
2. Klicken Sie auf der Registerkarte **Home** auf **Compare**.
3. Wenn die Zusammenfassung erscheint, aktivieren Sie **Show left-only files**. Alles, was aufgelistet ist, ist nicht angekommen; markieren Sie es und klicken Sie auf **Copy right**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="RcloneView-Zusammenfassung Comparison Completed unter Windows mit Left Only 10, Right Only 0, Different 0 und Identical 27" class="img-large img-center" />

Ein Ergebnis wie dieses (10 Dateien nur links) bedeutet, dass diese Dateien noch kopiert werden müssen. Docs, Sheets und Slides können markiert werden, weil exportierte Dateien sich von den Originalen unterscheiden; öffnen Sie eine in Ihrem privaten Drive, um zu prüfen, dass sie angekommen ist. Auch **Job History** im **Job Manager** zeigt den Durchlauf als **Completed** mit Gesamtgröße und Dateianzahl.

## Dateien, die andere mit Ihnen geteilt haben

Dateien unter **Shared with me** gehören jemand anderem, daher überspringt die Kopie oben sie. Um diejenigen zu behalten, die Sie behalten dürfen, fügen Sie ein drittes Google-Drive-Remote hinzu: Klicken Sie in **New Remote** auf **Show advanced options**, setzen Sie `shared_with_me` auf **true**, melden Sie sich mit dem Schulkonto an und kopieren Sie die benötigten Dateien. [Google Drive Shared with Me verwalten](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) führt Sie durch den Ablauf.

## Weiterführend

Sie kopieren im April, schließen aber im Juni ab? Planen Sie den gespeicherten Job mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten), um neue Kursarbeiten wöchentlich mitzunehmen: Modus **Simple**, **Every week** in Schritt 4 des Job-Dialogs. Siehe [Job-Planung und automatisierte Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos; das RcloneView Email Relay (PLUS) versendet sie ohne eigenen Server.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Google meldet bei der Anmeldung mit dem Schulkonto, dass die App blockiert ist | Ihre Schule schränkt den Drittanbieterzugriff auf Drive ein | Bitten Sie die IT um Freigabe oder nutzen Sie Googles **Transfer your content**, falls aktiviert |
| Das zweite Remote öffnet wieder Ihr Schul-Drive | Der Browser hat die Schulanmeldung wiederverwendet | Wählen Sie auf der Google-Seite ein anderes Konto oder melden Sie sich in einem privaten Fenster an |
| Uploads schlagen mit einem Speicherkontingentfehler fehl | Der Speicher des privaten Kontos ist voll | Weniger Ordner kopieren oder große Ordner mit **Add Destination** auf ein externes Laufwerk schicken |
| "Google Drive daily upload limit reached" | Googles tägliches Upload-Limit für ein Konto | Führen Sie den Job am nächsten Tag erneut aus; bereits kopierte Dateien werden übersprungen ([Tageslimit erklärt](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Viele 403-Fehler während der Kopie | Ratenlimits der gemeinsamen Client-ID von rclone | [Eigene Client-ID erstellen](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) und erneut ausführen |

## FAQ

**Was ist mit meinen Fotos im Google Photos der Schule?** RcloneView kann eine bestehende Google-Photos-Bibliothek nicht lesen: Google lässt Drittanbieter-Apps nur Fotos sehen, die sie selbst hochgeladen haben, und ein Google-Photos-Remote braucht Ihre eigene OAuth-Client-ID. Exportieren Sie die Bibliothek stattdessen mit Google Takeout; [diese Takeout-Anleitung](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview) zeigt die Schritte.

**Werden meine Freigabeeinstellungen übernommen?** Nein. Die Kopien sind neue Dateien, die Ihrem privaten Konto gehören; geben Sie sie bei Bedarf erneut frei.

## Was kostenlos ist und was PLUS braucht

- Google-Drive-Remotes, der Explorer und **Get Size**: kostenlos.
- Copy-Job mit Dry run, Filtern und 1:N-Zielen: kostenlos.
- Folder Compare und Job History: kostenlos.
- E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Lernen Sie den Rest des Job-Dialogs kennen, einschließlich der erneuten Ausführung eines gespeicherten Jobs, in [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google-Konto-Hilfe: Inhalte aus Ihrem Schulkonto in ein anderes Konto kopieren](https://support.google.com/accounts/answer/6386856) · [Google One-Hilfe: So funktioniert Ihr Google-Speicher](https://support.google.com/googleone/answer/9312312) · [Google Workspace-Admin-Hilfe: Festlegen, welche Apps auf Google Workspace-Daten zugreifen](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Verwandte Anleitungen:**

- [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google Drive Shared with Me verwalten](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Google Drive Tageslimit für Uploads erreicht](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [Google Drive Client-ID für rclone erstellen](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
