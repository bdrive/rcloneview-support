---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "Von Workspace zum persönlichen Google Drive: Dateien kopieren, bevor Ihr Konto geschlossen wird — Schritt für Schritt"
authors:
  - tayson
description: "Von Workspace zum persönlichen Google Drive mit RcloneView: Kopieren Sie erlaubte Dateien in einem Durchgang in Ihr Drive und auf eine externe Festplatte."
keywords:
  - "Von Workspace zum persönlichen Google Drive: Dateien kopieren, bevor das Konto geschlossen wird"
  - Google Workspace zu persönlichem Google Drive
  - Google Drive Arbeitskonto auf privates Gmail übertragen
  - Firma verlassen Google Drive Dateien
  - Google Workspace Dateien in privates Konto kopieren
  - Eigentümerschaft außerhalb der Organisation nicht übertragbar Google Drive
  - Dateien zwischen zwei Google Drive Konten verschieben
  - Google Drive an zwei Ziele kopieren
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Von Workspace zum persönlichen Google Drive: Dateien kopieren, bevor Ihr Konto geschlossen wird — Schritt für Schritt

:::tip[Kurze Antwort]

- Google lässt nicht zu, dass Sie die Eigentümerschaft an einer Arbeitsdatei auf ein privates Konto übertragen. Erstellen Sie deshalb Kopien: Fügen Sie beide Google-Konten in RcloneView hinzu und übertragen Sie die erlaubten Ordner mit **Copy** in Ihr persönliches Drive und, wenn Sie eine zweite Kopie möchten, im selben Durchgang auf eine externe Festplatte.
- Sechs Schritte, kein Terminal. Sie brauchen das Einverständnis Ihres Arbeitgebers, ein Arbeitskonto, mit dem Sie sich noch anmelden können, und einen Workspace-Admin, der Drittanbieter-Apps nicht blockiert hat.
- Die Remotes, das Kopieren an mehrere Ziele, Dry run und Folder Compare sind kostenlos. Wenn Sie die Kopie bis zu Ihrem letzten Tag nach Zeitplan wiederholen möchten, brauchen Sie Job Scheduling (PLUS).

:::

Sie haben gekündigt, und irgendwo in Ihrem Arbeits-Drive liegen Dinge, die Ihnen gehören: Gehaltsabrechnungen, Zertifikate, Empfehlungsschreiben und die Portfolio-Arbeiten, die Sie laut Ihrer Führungskraft behalten dürfen. Sobald die IT das Konto schließt, ist auch Ihr Zugang weg.

<!-- truncate -->

## Warum Sie nicht einfach den Eigentümer ändern können

| Weg | Was Google sagt | Für diese Aufgabe geeignet? |
|---|---|---|
| **Eigentümerschaft übertragen** im Freigabedialog von Drive | Mit einem Arbeits- oder Schulkonto können Sie die Eigentümerschaft nur an Personen in Ihrer Organisation übertragen ([Google Drive-Hilfe](https://support.google.com/drive/answer/2494892)) | Nein, eine Gmail-Adresse liegt außerhalb |
| Ihr Admin verschiebt die Dateien | Admins können die Dateien ausscheidender Personen einem anderen Nutzer in der Organisation zuweisen, aber keinem externen Konto ([Google Workspace-Hilfe](https://support.google.com/a/answer/1247799)) | Nein, aber so behält Ihr Team seine Dateien |
| Google Takeout | Exportiert Ihre Daten als Archiv ([Google-Konto-Hilfe](https://support.google.com/accounts/answer/3024190)) | Ja, wenn Sie das Archiv entpacken und wieder hochladen möchten |
| Von Konto zu Konto kopieren | Sie erhalten neue Dateien, die Ihrem persönlichen Konto gehören | Ja, mit den Schritten unten |

Alle Angaben Stand Dezember 2026.

## Bevor Sie beginnen

- **Holen Sie die Erlaubnis ein.** Halten Sie sich an die Unternehmensrichtlinien und fragen Sie bei Grenzfällen schriftlich in der Personalabteilung nach. Kundendaten, Quellcode und interne Dokumente bleiben normalerweise im Unternehmen.
- **Listen Sie die Ordner auf, die Sie mitnehmen dürfen**, zum Beispiel `Personal/Payslips` und `Portfolio-approved`.
- **Prüfen Sie Ihren Speicherplatz.** Ein Google-Konto enthält bis zu 15 GB, die sich Gmail, Drive und Fotos teilen ([Google One-Hilfe](https://support.google.com/googleone/answer/9312312), Stand Dezember 2026).
- **Halten Sie RcloneView 1.7 oder neuer bereit**, unter Windows, macOS oder Linux und auf einem Computer, den Sie dafür verwenden dürfen.

Werden Sie ein paar Tage früher fertig, damit Zeit bleibt, die Kopie zu prüfen oder die IT um Hilfe zu bitten. Die Dateien laufen über die Internetverbindung Ihres Computers: RcloneView liest aus dem einen Konto und lädt in das andere hoch.

## Schritt 1 — Das Arbeitskonto schreibgeschützt verbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote** und wählen Sie **Google Drive**.
2. Geben Sie einen **Remote name** ein, etwa `WorkDrive`.
3. Klicken Sie auf **Show advanced options** und setzen Sie die rclone-Option `scope` auf `drive.readonly`. rclone beschreibt das als reinen Lesezugriff auf Metadaten und Inhalte der Dateien ([rclone-Dokumentation](https://rclone.org/drive/)). Nichts, was Sie in RcloneView tun, kann also eine Firmendatei ändern oder löschen.
4. Klicken Sie auf **Add Remote**, melden Sie sich im Browser mit Ihrem Arbeitskonto an und erlauben Sie den Zugriff.

Ihr Arbeits-Drive sollte jetzt in einem Explorer-Bereich erscheinen.

**Wenn Google die Anmeldung ablehnt,** hat Ihr Admin wahrscheinlich Drittanbieter-Apps eingeschränkt. Workspace-Admins können Apps den Zugriff auf Drive-Daten sperren und die angezeigte Meldung anpassen ([Google Workspace-Hilfe](https://support.google.com/a/answer/7281227)). Bitten Sie die IT, die App freizugeben oder Ihnen die Dateien zu überlassen.

Der Dialog kann auch darauf hinweisen, dass das Remote die gemeinsam genutzte Client-ID von rclone verwendet. Für eine kleine Kopie können Sie `client_id` leer lassen; für eine große sollten Sie [eine eigene Client-ID erstellen](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Schritt 2 — Ihr persönliches Konto verbinden

1. Klicken Sie erneut auf **New Remote**, wählen Sie **Google Drive** und nennen Sie das Remote `MyDrive`.
2. Lassen Sie die erweiterten Optionen unverändert; dieses Remote muss Dateien schreiben können.
3. Klicken Sie auf **Add Remote** und wählen Sie im Browser Ihre private Gmail-Adresse. Falls der Browser direkt zum Arbeitskonto springt, wechseln Sie auf der Google-Seite das Konto, bevor Sie den Zugriff erlauben.

Sie sollten jetzt zwei Remotes haben. Die Anmeldung im Detail beschreibt die [Auto-Login-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Schritt 3 — Beide nebeneinander öffnen und die Größe prüfen

1. Öffnen Sie `WorkDrive` im linken und `MyDrive` im rechten Bereich.
2. Klicken Sie im linken Bereich mit der rechten Maustaste auf jeden Ordner Ihrer Liste und wählen Sie **Get Size**.
3. Vergleichen Sie die Summe mit dem freien Speicherplatz in der Pfadleiste des rechten Bereichs.
4. Klicken Sie im rechten Bereich mit der rechten Maustaste, wählen Sie **New Folder** und vergeben Sie einen Namen, zum Beispiel `From-Work-2026`.

So sieht die Anordnung aus, hier mit Google Drive links und MEGA rechts:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView unter Windows mit Google-Drive-Ordnern im linken und MEGA-Ordnern im rechten Bereich; jede Pfadleiste zeigt den freien Speicherplatz" class="img-large img-center" />

Bei Google Docs, Sheets und Slides kann rclone die Größe nicht vorab lesen ([rclone-Dokumentation](https://rclone.org/drive/)). Planen Sie deshalb etwas Reserve ein.

## Schritt 4 — Eine Kopie mit zwei Zielen einrichten

1. Klicken Sie auf der Registerkarte **Home** auf **Copy**.
2. Klicken Sie unter **Configure Storage** auf das Ordnersymbol neben **Source** und wählen Sie einen Ordner von Ihrer Liste, zum Beispiel `WorkDrive:Personal`.
3. Setzen Sie **Destination** auf `MyDrive:From-Work-2026/Personal`.
4. Optional: Klicken Sie auf **Add Destination** und wählen Sie einen Ordner auf einer externen Festplatte. Ein Durchgang füllt dann beide Orte.
5. Klicken Sie auf **Next**.

Das ist der Schritt **Configure Storage** im Dialog **Sync**, mit **Add Destination** unter dem Ziel. Wählen Sie für diese Aufgabe **Copy**: Die orangefarbene Warnung betrifft Sync, das das Ziel an die Quelle angleicht und dort Dateien löschen kann.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Sync-Dialog von RcloneView im Schritt Configure Storage mit Google Drive als Source, MEGA als Destination, der Schaltfläche Add Destination und einer Warnung, dass eine Synchronisation Daten im Ziel löschen kann" class="img-large img-center" />

## Schritt 5 — Filter prüfen, dann einen Dry run ausführen

1. Behalten Sie unter **Advanced Settings** die Standardwerte bei und klicken Sie auf **Next**.
2. Sehen Sie sich unter **Filtering Settings** den vordefinierten Filter **Google Docs** an. Ist er angehakt, werden diese Dateien ausgelassen; entfernen Sie das Häkchen, um sie einzuschließen.
3. Um einen Unterordner auszulassen, der dem Unternehmen gehört, fügen Sie eine eigene Regel wie `Clients/` hinzu. Sie schließt jeden Ordner mit diesem Namen aus.
4. Klicken Sie auf **Dry run**, dann auf **See details**, und prüfen Sie, ob die Liste etwas enthält, das im Unternehmen bleiben sollte.

Sie sollten jetzt eine Zusammenfassung wie diese sehen: wie viel übertragen wird und dass 0 Dateien gelöscht werden.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Dry-run-Ergebnis in RcloneView: 7 MB werden übertragen, 0 Dateien und 0 Verzeichnisse werden gelöscht, 10 von 10 Dateien, mit See details, Cancel und Run" class="img-large img-center" />

Google Docs, Sheets und Slides werden unterwegs exportiert, standardmäßig als `docx`, `xlsx` und `pptx` ([rclone-Dokumentation](https://rclone.org/drive/)). Sie erhalten bearbeitbare Dateien, aber nicht die Kommentarverläufe oder den Versionsverlauf der Originale.

## Schritt 6 — Ausführen

1. Klicken Sie im Ergebnis des Dry run auf **Run**. Damit läuft genau der Job, den Sie gerade in der Vorschau gesehen haben.
2. Beobachten Sie die Registerkarte **Transfer**, bis der Eintrag eine Zeit unter **Completed at** hat.
3. Wiederholen Sie die Schritte 4 und 5 für den nächsten Ordner auf Ihrer Liste, oder klicken Sie im Dialog auf **Save to Jobs**, um die Einstellungen für einen zweiten Durchgang zu behalten.

Die Ordner sollten jetzt in Ihrem persönlichen Drive zu sehen sein.

## Prüfen, ob es funktioniert hat

1. Öffnen Sie links den Arbeitsordner und rechts seine Kopie, und klicken Sie dann auf der Registerkarte **Home** auf **Compare**.
2. Aktivieren Sie **Show left-only files**. Was hier aufgeführt ist, ist noch nicht angekommen: Wählen Sie es aus und klicken Sie auf **Copy right**.
3. Exportierte Google-Dateien können als Unterschiede erscheinen, weil sich ihr Format geändert hat. Öffnen Sie zwei oder drei davon, um sicherzugehen, dass sie sich richtig lesen lassen.
4. Machen Sie dasselbe für die externe Festplatte.

<RvCta title="Nehmen Sie Ihre eigenen Dateien mit" subtitle="Öffnen Sie Ihr Arbeits- und Ihr persönliches Google Drive in einem Fenster, prüfen Sie die Liste vorab und kopieren Sie in einem Durchgang in Ihr Drive und auf eine externe Festplatte." bullets={["Zwei Google-Konten nebeneinander", "Mehrere Ziele in einer Kopie", "Wiederholen, bis Sie gehen: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

Wenn Ihnen noch Wochen bleiben und sich genehmigte Dateien weiter ändern, speichern Sie die Kopie als Job und lassen Sie ihn von Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) ausführen: Wählen Sie im Zeitplanschritt des Jobs **Simple** und **Every week**. RcloneView muss zu diesem Zeitpunkt laufen ([Anleitung zur Zeitplanung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)).

Eine wiederholte Kopie ersetzt ältere Versionen in Ihrem persönlichen Drive. Um sie zu behalten, aktivieren Sie **Keep old versions** (PLUS) unter **Advanced Settings**; ersetzte Dateien werden in einen datierten Backup-Ordner verschoben.

Öffnen Sie an Ihrem letzten Tag **Remote Manager** und klicken Sie bei `WorkDrive` auf **Delete**. Das entfernt die Verbindung, keine Dateien.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Google blockiert die Anmeldung des Arbeitskontos | Ihr Admin schränkt Drittanbieter-Apps ein | Bitten Sie die IT um Freigabe oder um Herausgabe der Dateien |
| Docs und Sheets fehlen in der Kopie | Der vordefinierte Filter **Google Docs** war angehakt | Häkchen entfernen und erneut ausführen |
| Uploads stoppen, weil das persönliche Drive voll ist | Das kostenlose Kontingent ist aufgebraucht | Große Ordner auf die externe Festplatte kopieren oder [Google-Speicher voll](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) lesen |
| "Google Drive daily upload limit reached" | Google erlaubt 750 GB Uploads pro Nutzer in 24 Stunden ([Google Workspace-Hilfe](https://support.google.com/a/answer/172541), Stand Dezember 2026) | Führen Sie den Job einen Tag später erneut aus; bereits kopierte Dateien werden übersprungen |

## FAQ

**Kann mein Arbeitgeber sehen, dass ich das getan habe?** Gehen Sie davon aus. Die Admin-Konsole von Google führt die Drittanbieter-Apps auf, die auf Daten der Organisation zugegriffen haben ([Google Workspace-Hilfe](https://support.google.com/a/answer/7281227)).

**Was ist mit geteilten Ablagen?** Dateien dort gehören der Organisation, deshalb lässt diese Anleitung sie außen vor.

## Was kostenlos ist und was PLUS braucht

- Google-Drive-Remotes, der zweigeteilte Explorer und **Get Size**: kostenlos.
- Kopieren an mehrere Ziele, Filter und Dry run: kostenlos.
- Folder Compare und Job History: kostenlos.
- Job Scheduling: PLUS.
- Keep old versions: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Damit Ihr persönliches Drive auch an einem anderen Ort gesichert bleibt, richten Sie mit [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) einen wiederholbaren Job ein.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google Drive-Hilfe: Eine andere Person zum Eigentümer einer Datei machen](https://support.google.com/drive/answer/2494892) · [Google Workspace-Hilfe: Drive-Dateien als Admin an einen neuen Eigentümer übertragen](https://support.google.com/a/answer/1247799) · [Google Workspace-Hilfe: Festlegen, welche Apps auf Daten zugreifen](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Verwandte Anleitungen:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Google-Speicher voll? Drive-Dateien in eine andere Cloud verschieben](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [Jobwechsel? OneDrive-Arbeitsdateien kopieren](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
