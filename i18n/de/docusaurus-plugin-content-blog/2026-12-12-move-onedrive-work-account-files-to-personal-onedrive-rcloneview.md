---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "Jobwechsel? OneDrive-Arbeitsdateien in das private OneDrive kopieren (ohne Herunterladen) — Schritt für Schritt"
authors:
  - robin
description: "Jobwechsel? Kopieren Sie Ihre OneDrive-Arbeitsdateien mit RcloneView in Ihr privates OneDrive: zwei Remotes nebeneinander, ein Dry run, dann ein einziger Copy-Job. Kein Sync-Client nötig."
keywords:
  - 'Jobwechsel? OneDrive-Arbeitsdateien in das private OneDrive kopieren (ohne Herunterladen)'
  - OneDrive for Business in privates OneDrive kopieren
  - Dateien vom Arbeits-OneDrive ins private OneDrive verschieben
  - OneDrive Arbeitskonto auf privates Konto übertragen
  - OneDrive Business zu OneDrive privat ohne Download
  - Dateien behalten beim Jobwechsel OneDrive
  - zwischen zwei OneDrive-Konten kopieren
  - rclone copy OneDrive Business zu privat
  - RcloneView OneDrive zwei Konten
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Jobwechsel? OneDrive-Arbeitsdateien in das private OneDrive kopieren (ohne Herunterladen) — Schritt für Schritt

:::tip[Kurze Antwort]

- Fügen Sie Ihr Arbeits-OneDrive und Ihr privates OneDrive als zwei Remotes in RcloneView hinzu, prüfen Sie die Vorschau mit **Dry run** und führen Sie dann einen einzigen **Copy** vom Arbeitsordner in einen Ordner Ihres privaten Kontos aus.
- Fünf Schritte, etwa 15 Minuten Einrichtung plus Übertragungszeit. Sie benötigen beide Microsoft-Anmeldungen, und das Arbeitskonto muss noch aktiv sein. Kein Terminal, und nichts wird auf Ihrer Festplatte gespeichert.
- Beide Remotes, der Copy-Job, Dry run, Filter und Folder Compare sind kostenlos. Eine nächtliche Wiederholung bis zu Ihrem letzten Arbeitstag nutzt Job Scheduling (PLUS).

:::

Ihre Kündigungsfrist läuft, und Ihr Arbeits-OneDrive enthält jahrelang gesammeltes eigenes Material: einen Lebenslauf, Schulungszertifikate, persönliche Notizen, vielleicht 300 GB davon. Microsofts vorgeschlagener Weg ist, beide Konten mit dem PC zu synchronisieren und von Ordner zu Ordner zu kopieren. Das erfordert ebenso viel freien Speicherplatz und viel Geduld. So kopieren Sie stattdessen von Cloud zu Cloud aus einem einzigen Fenster.

<!-- truncate -->

## Bevor Sie beginnen

- **Prüfen Sie zuerst die Datenrichtlinie Ihres Arbeitgebers.** Kopieren Sie nur, was Ihnen gehört. Laut Microsofts eigener Seite bleiben Dokumente mit vertraulichen Informationen oder geistigem Eigentum Eigentum Ihres Arbeitgebers und dürfen nicht kopiert werden, es sei denn, Richtlinien oder Gesetze erlauben es ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31), Stand Dezember 2026). Fragen Sie im Zweifel die IT oder die Personalabteilung.
- **Erledigen Sie es vor Ihrem letzten Arbeitstag.** Sobald das Arbeitskonto deaktiviert ist, kann sich RcloneView nicht mehr daran anmelden.
- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux, auf einem Computer, der während der Übertragung eingeschaltet bleiben kann.
- **Ein privates Microsoft-Konto** mit genug freiem OneDrive-Speicher für das, was Sie kopieren.
- **Wissen Sie, wie die Kopie läuft.** Dies ist keine serverseitige Kopie zwischen Microsoft-Konten. RcloneView liest jede Datei aus dem Arbeitskonto und lädt sie über die Internetverbindung Ihres Computers in das private Konto hoch. Die Dateien werden nicht auf Ihrer Festplatte gespeichert, aber Ihre Verbindung überträgt die Daten zweimal (herunter und hoch).

## Schritt 1 — Arbeits-OneDrive als Remote hinzufügen

1. Klicken Sie im Tab **Remote** auf **+ New Remote** und wählen Sie **Microsoft OneDrive**.
2. Geben Sie einen **Remote name** wie `WorkOneDrive` ein (ohne Leerzeichen bleibt es in Jobnamen übersichtlich).
3. Klicken Sie auf **Add Remote**. Ihr Browser öffnet die Anmeldeseite von Microsoft.
4. Melden Sie sich mit Ihrem Arbeitskonto an und akzeptieren Sie die Berechtigungen.

Das Remote sollte sich nun in einem Explorer-Bereich mit Ihren Arbeitsdateien öffnen. Zeigt Microsoft stattdessen „Need admin approval“, blockiert Ihr Mandant die Benutzerzustimmung; siehe [die Lösung für „Need admin approval“](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). Die [Auto-Login-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) beschreibt den OAuth-Ablauf im Detail.

## Schritt 2 — Privates OneDrive als zweites Remote hinzufügen

1. Klicken Sie erneut auf **+ New Remote** und wählen Sie **Microsoft OneDrive**.
2. Nennen Sie es `PersonalOneDrive` und klicken Sie auf **Add Remote**.
3. Wählen Sie auf der Anmeldeseite von Microsoft Ihr privates Konto. Meldet der Browser Sie direkt mit dem Arbeitskonto an, wählen Sie ein anderes Konto oder kopieren Sie den Anmeldelink in ein privates Browserfenster.

Sie sollten jetzt zwei Remotes haben. Öffnen Sie das Arbeits-Remote im linken und das private Remote im rechten Bereich – dieselbe Zwei-Bereich-Ansicht, hier mit anderen Clouds gezeigt:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView unter Windows im Dunkelmodus mit zwei Explorer-Bereichen nebeneinander, links eine Ordnerliste im Stammverzeichnis von Google Drive, rechts eine Ordnerliste im Stammverzeichnis von MEGA" class="img-large img-center" />

Die Pfadleiste (Breadcrumb) des rechten Bereichs zeigt den freien Speicher Ihres privaten OneDrive („`{size} free`“). Klicken Sie im linken Bereich mit der rechten Maustaste auf die Ordner, die Sie kopieren möchten, und wählen Sie **Get Size**, um zu vergleichen.

## Schritt 3 — Einen Zielordner im privaten OneDrive anlegen

1. Klicken Sie im rechten Bereich mit der rechten Maustaste und wählen Sie **New Folder**.
2. Benennen Sie ihn nach der Herkunft der Dateien, zum Beispiel `From-Contoso-Work`.

Sie sollten nun den leeren Ordner in Ihrem privaten OneDrive sehen. Liegt die Kopie in einem eigenen Ordner, wird nichts in Ihren privaten Dateien überschrieben.

Bei wenigen Dateien können Sie hier aufhören: Ziehen Sie sie aus dem linken Bereich auf diesen Ordner. Zwischen verschiedenen Remotes ist Drag & Drop ein Kopiervorgang, die Originale bei der Arbeit bleiben also erhalten ([File-Management-Anleitung](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)). Für ganze Ordner verwenden Sie einen Copy-Job (Schritt 4): Er zeigt zuerst eine Vorschau und protokolliert den Lauf.

## Schritt 4 — Copy einrichten und mit Dry run prüfen

1. Klicken Sie im Tab **Home** auf **Copy**.
2. Wählen Sie in **Configure Storage** den Arbeitsordner als Quelle (zum Beispiel `WorkOneDrive:Documents/Personal`) und `PersonalOneDrive:From-Contoso-Work` als Ziel.
3. Klicken Sie auf **Next** zu **Advanced Settings** und behalten Sie die Standardwerte bei.
4. Klicken Sie auf **Next** zu **Filtering Settings**. Schließen Sie unter den benutzerdefinierten Filtern alles aus, was Ihrem Arbeitgeber gehört, zum Beispiel mit einer Ordnerregel wie `Clients/` (alle `Clients`-Ordner) oder einem Dateityp wie `.pst`.
5. Klicken Sie auf **Dry run**.

Der Schritt **Configure Storage** sieht so aus. Der Screenshot wurde im **Sync**-Dialog mit Google Drive und MEGA aufgenommen; der **Copy**-Dialog hat denselben Schritt, mit Ihren beiden OneDrive-Remotes an deren Stelle.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="RcloneView-Schritt Configure Storage unter Windows mit Google Drive als Source, MEGA als Destination und darunter der Synchronisationsrichtung und dem Warnhinweis" class="img-large img-center" />

Sie sollten jetzt die Vorschau sehen: die Liste der Dateien, die kopiert würden, und die Anzahl der zu löschenden Dateien, die bei Copy null sein muss. Prüfen Sie die Liste auf Vertrauliches, bevor Sie fortfahren. Verwenden Sie für diese Aufgabe **Copy**, nicht **Sync**: Sync macht das Ziel identisch mit der Quelle und löscht dort Dateien, die in der Quelle nicht vorhanden sind.

## Schritt 5 — Die Kopie ausführen

1. Klicken Sie in der Dry-run-Vorschau auf **Run**. Es wird genau der Job ausgeführt, den Sie geprüft haben.
2. Verfolgen Sie im Tab **Transfer** unten Fortschritt, Geschwindigkeit und Dateianzahl.
3. Um dieselbe Kopie später erneut auszuführen (etwa nach einem letzten Aufräumen), speichern Sie die Einrichtung mit **Save to Jobs** als Job und starten Sie sie erneut über den **Job Manager**. Eine Wiederholung überspringt Dateien, die bereits vorhanden und unverändert sind.

Sie sollten nun sehen, wie die Übertragung im Tab **Transfer** abgeschlossen wird, mit der Abschlusszeit unter **Completed at**.

<RvCta title="Zwischen zwei OneDrive-Konten kopieren" subtitle="Öffnen Sie Arbeits- und privates OneDrive nebeneinander in RcloneView und kopieren Sie ganze Ordner nach einer Dry-run-Vorschau, ohne Sync-Client und ohne lokalen Speicherplatz." bullets={["Zwei OneDrive-Remotes in einem Fenster", "Dry run zeigt zuerst jede Datei", "Nächtliche Wiederholung mit Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Prüfen, ob es funktioniert hat

1. Klicken Sie im Tab **Home** auf **Compare** und vergleichen Sie den Quellordner bei der Arbeit mit `PersonalOneDrive:From-Contoso-Work`.
2. Aktivieren Sie **Show left-only files** und **Show different files**. Ein leeres Ergebnis bedeutet, dass alles angekommen ist; aufgeführte Dateien können Sie mit **Copy right** hinüberkopieren.
3. Klicken Sie im **Job Manager** auf das **History**-Symbol neben dem Job: Der Lauf zeigt **Completed** mit Gesamtgröße und Dateianzahl.

Microsoft behandelt die Kopien als neue Dateien. Angaben wie „Date created“ und „Modified By“ bleiben daher nicht erhalten, und alles, was Sie vom Arbeitskonto aus geteilt hatten, müssen Sie vom privaten Konto aus erneut teilen ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)).

## Weiterführend

Arbeiten Sie noch einige Wochen, planen Sie den gespeicherten Job mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten), damit neue private Dateien bis zu Ihrem letzten Tag jede Nacht übernommen werden. Schritt 4 des Job-Dialogs stellt den Modus **Simple** ein, zum Beispiel **Every day**; siehe [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Aktivieren Sie E-Mail-Benachrichtigungen unter Settings → **Interfaces & Notifications** mit **Own SMTP Server** (kostenlos) oder ohne SMTP-Server mit dem RcloneView Email Relay (PLUS), damit Sie von einer fehlgeschlagenen Nacht erfahren.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| „Need admin approval“ im Browser beim Hinzufügen des Arbeits-Remotes | Ihr Mandant erlaubt Benutzern keine Zustimmung zu Apps | Ein Administrator muss zustimmen; siehe [die Lösung zur Administratorzustimmung](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| Der Browser meldet sich beim falschen Konto an | Der Browser ist bereits mit dem Arbeitskonto angemeldet | Wählen Sie auf der Microsoft-Seite das andere Konto oder nutzen Sie ein privates Fenster und fügen Sie das Remote erneut hinzu |
| Einige Dateien schlagen fehl und Job History zeigt **Errored** mit Fehlern zur Pfadlänge | Der vollständige Pfad im privaten OneDrive ist länger, als OneDrive erlaubt | Verwenden Sie einen kürzeren Zielordnernamen; siehe [Fehler wegen zu langer OneDrive-Pfade](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| Der Lauf wird langsamer oder meldet 429-Fehler | Microsoft drosselt hohen Datenverkehr | Senken Sie **Number of file transfers** in **Advanced Settings**; siehe [OneDrive-Drosselungsfehler 429](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| Das Arbeits-Remote lädt nach Ihrem letzten Tag nicht mehr | Das Arbeitskonto wurde deaktiviert | Von Ihrer Seite aus nicht zu beheben; kopieren Sie, bevor Sie gehen |

## FAQ

**Kann ich verschieben statt kopieren, damit nichts bei der Arbeit bleibt?** Kopieren Sie zuerst und prüfen Sie mit Folder Compare. Das Entfernen von Dateien aus einem Arbeitskonto entscheidet Ihr Arbeitgeber, fragen Sie also die IT, bevor Sie dort etwas löschen.

**Kann ich die Dateien stattdessen nach Google Drive oder auf ein USB-Laufwerk kopieren?** Ja. Fügen Sie dieses Remote hinzu (oder wählen Sie einen lokalen Ordner) und setzen Sie es in Schritt 4 als Ziel; die Schritte bleiben gleich.

## Was kostenlos ist und was PLUS braucht

- Zwei OneDrive-Remotes, der Explorer und Drag & Drop: kostenlos.
- Copy-Job mit Dry run, Filtern und Job History: kostenlos.
- Folder Compare: kostenlos.
- E-Mail-Benachrichtigungen mit eigenem SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Speichern Sie die Kopie als Job und lernen Sie den Rest des Job-Dialogs in [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) kennen.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Microsoft Support: Dateien in Ihr persönliches OneDrive kopieren, übertragen oder importieren](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**Verwandte Anleitungen:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Fehler wegen zu langer OneDrive-Pfade beheben](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [E-Mail-Benachrichtigungen per SMTP für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
