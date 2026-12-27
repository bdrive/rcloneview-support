---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "Dateien vom HPC-Cluster oder Laborserver Ihrer Universität ohne Kommandozeile kopieren — mit RcloneView"
authors:
  - morgan
description: "Kopieren Sie Dateien vom HPC-Cluster oder Laborserver der Universität mit RcloneView auf Ihren Laptop oder in OneDrive: SFTP oder SMB, SSH-Schlüssel, Drag-and-drop."
keywords:
  - Dateien vom HPC-Cluster oder Laborserver der Universität ohne Kommandozeile kopieren
  - Dateien vom HPC-Cluster auf den Laptop herunterladen
  - HPC-Dateiübertragung GUI
  - SFTP-Client für Forschende
  - Dateien vom Laborserver nach OneDrive kopieren
  - SFTP-Anmeldung mit SSH-Schlüssel GUI
  - Cluster-Datentransferknoten SFTP
  - Dateien von SMB-Laborfreigabe kopieren
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Dateien vom HPC-Cluster oder Laborserver Ihrer Universität ohne Kommandozeile kopieren — mit RcloneView

:::tip[Kurzantwort]

- Fügen Sie den Dateitransferknoten des Clusters in RcloneView als SFTP-Remote hinzu (oder eine Laborfreigabe als SMB), öffnen Sie ihn neben Ihrer Festplatte oder OneDrive und ziehen Sie die Ergebnisse hinüber.
- Vier Schritte. Halten Sie bereit: den Hostnamen für Übertragungen, den Port, Ihren Benutzernamen und einen beim Cluster registrierten SSH-Schlüssel. Das Kopieren selbst braucht kein Terminal.
- Verbinden, Durchsuchen, Vorschau und Drag-and-drop sind kostenlos. Für eine Wiederholung nach Zeitplan brauchen Sie Job Scheduling (PLUS).

:::

Ihr Rechenjob ist über Nacht fertig geworden, und in einem Ordner auf dem Cluster liegen 40 GB Ergebnisse. Die Diagramme brauchen Sie vor der Gruppenbesprechung auf dem Laptop, die Rohdaten im OneDrive der Universität. Die Anleitung des Clusters antwortet mit `scp` und `rsync`, Sie möchten aber lieber beide Ordner sehen und ziehen.

<!-- truncate -->

## Bevor Sie beginnen

- **Den Transferhost, nicht den Login-Knoten.** Viele Cluster haben eigene Rechner für Dateiübertragungen. Das Rechenzentrum für Forschung der USC zum Beispiel verweist seine Nutzer auf `hpc-transfer1.usc.edu` oder `hpc-transfer2.usc.edu` ([CARC-Anleitung](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui), Stand Dezember 2026). Suchen Sie in der Anleitung Ihres Clusters nach „transferring data“ und notieren Sie Host und Port.
- **Einen SSH-Schlüssel, den der Cluster akzeptiert.** Die Anleitung Ihres Clusters erklärt, wie Sie ihn erstellen und registrieren. Das ist meist eine einmalige Aufgabe, die einen Befehl erfordern kann.
- **VPN-Zugang,** falls der Server von außerhalb des Campus nicht erreichbar ist.
- **Die Erlaubnis, die Daten zu übertragen.** Die Anleitung der USC bittet darum, vertrauliche Informationen nach Möglichkeit wegzulassen. Prüfen Sie Ihre eigenen Datenregeln, bevor etwas auf einen Laptop oder in eine Cloud gelangt.
- **RcloneView 1.7 oder neuer** auf Ihrem Computer mit Windows, macOS oder Linux. Es ist eine Desktop-App, die sich von außen mit dem Cluster verbindet; auf dem Cluster wird also nichts installiert.

### Passwort, Schlüssel oder Duo?

Verwenden Sie nach Möglichkeit einen Schlüssel. Manche Cluster verlangen bei jeder Verbindung einen zweiten Faktor wie Duo. Ein Übertragungsprogramm kann mehrere Verbindungen öffnen, und eine interaktive Abfrage erreicht Sie womöglich nie. Laut Anleitung ist Duo an der USC Pflicht. Prüfen Sie also, ob Ihr Cluster für SFTP eine Anmeldung per Schlüssel anbietet und ob danach trotzdem noch eine Abfrage kommt.

## Schritt 1 — Den Server als Remote hinzufügen

**Für einen Cluster oder einen Linux-Laborserver (SFTP):**

1. Klicken Sie im Tab **Remote** auf **+ New Remote** und wählen Sie **SFTP**.
2. **Remote name:** ein Name, den Sie wiedererkennen, etwa `Cluster`.
3. **host:** der Transferknoten, zum Beispiel `transfer.hpc.example.edu`. **port:** `22`, sofern Ihre Anleitung nichts anderes angibt.
4. **user:** Ihr Benutzername auf dem Cluster. Er kann von Ihrer E-Mail-Adresse abweichen.
5. Lassen Sie **pass** leer. Klicken Sie auf **Show advanced options** und geben Sie in `key_file` den Pfad Ihres privaten Schlüssels ein, zum Beispiel `C:\Users\you\.ssh\id_ed25519` oder `~/.ssh/id_ed25519`. Wählen Sie den privaten Schlüssel, nicht die Datei mit der Endung `.pub`.
6. Klicken Sie auf **Add Remote**.

Falls Ihr Schlüssel eine Passphrase hat: Laut der [SFTP-Seite von rclone](https://rclone.org/sftp/) (Stand Dezember 2026) lässt sich ein Schlüssel mit Passphrase im neueren OpenSSH-Format nur über einen ssh-agent laden. Laden Sie den Schlüssel in diesem Fall in den Agent Ihres Computers und lassen Sie `key_file` und **pass** leer.

**Für eine Laborfreigabe nach Windows-Art (SMB):**

1. Klicken Sie auf **+ New Remote** und wählen Sie **SMB / CIFS**.
2. Geben Sie **host**, **user** und **pass** ein. Lassen Sie **port** auf `445`.
3. Ersetzen Sie `WORKGROUP` unter **domain** durch die Domäne Ihrer Universität, falls die IT Ihnen eine genannt hat.
4. Klicken Sie auf **Add Remote**.

Der Server sollte sich jetzt in einem Explorer-Bereich öffnen. Ein SFTP-Remote beginnt in Ihrem Home-Verzeichnis, ein SMB-Remote mit der Liste der Freigaben. Die [SFTP-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) erklärt die Grundfelder.

## Schritt 2 — Den Zielort der Dateien öffnen

1. Lassen Sie den Server im rechten Bereich und gehen Sie zu Ihrem Ergebnisordner.
2. **Auf Ihren Computer:** Öffnen Sie im linken Bereich den Tab **Local Disk** und wählen Sie einen Ordner.
3. **Nach OneDrive:** Klicken Sie im linken Bereich auf **+**, dann auf **New Remote**, und wählen Sie **Microsoft OneDrive**. Geben Sie einen Namen ein und klicken Sie auf **Add Remote**. Ein Browserfenster öffnet sich; melden Sie sich mit Ihrem Universitätskonto an.
4. Legen Sie einen Ordner für diesen Lauf an: Rechtsklick und **New Folder** wählen.

Sie sollten jetzt beide Orte nebeneinander sehen, mit dem freien Speicherplatz oben im Bereich, sofern der Speicher ihn meldet.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView unter Windows mit zwei Explorer-Bereichen: links ein Google-Drive-Ordner mit 12 Fotos, rechts ein SFTP-Server-Ordner mit 6 Fotos, jeweils mit Ordnerbaum und freiem Speicherplatz" class="img-large img-center" />

Der Screenshot zeigt einen Demo-SFTP-Server und Google Drive. Ein Cluster und OneDrive liegen in denselben zwei Bereichen.

Zeigt OneDrive statt der Anmeldung eine Genehmigungsmeldung, schränkt Ihre Universität externe Apps ein: siehe [„Need admin approval“ beim Verbinden von OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview).

## Schritt 3 — Vorschau ansehen und auswählen

1. Klicken Sie im Serverbereich auf ein Bild oder eine PDF. Bei Dateien bis 50 MB öffnet sich neben der Liste eine Vorschau.
2. Wählen Sie die Dateien zum Kopieren aus. **Ctrl + Click** wählt einzelne Dateien, **Shift + Click** einen Bereich.
3. Klicken Sie bei einem ganzen Ordner mit der rechten Maustaste darauf und wählen Sie **Get Size**, bevor Sie Platz auf dem Laptop dafür verplanen.

Ihre Auswahl sollte jetzt in der Liste angehakt sein.

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView mit einem ausgewählten Bild auf einem SFTP-Server und dessen geöffneter Vorschau am rechten Fensterrand" class="img-large img-center" />

## Schritt 4 — Die Dateien hinüberziehen

1. Ziehen Sie die Auswahl aus dem Serverbereich in den Zielbereich.
2. Bestätigen Sie die Kopie, falls ein Pop-up fragt.
3. Verfolgen Sie sie unten im Tab **Transfer**.

Zwischen zwei verschiedenen Remotes wird beim Ziehen **kopiert**, und die Originale bleiben auf dem Server. Innerhalb desselben Remotes wird **verschoben**. Seien Sie also vorsichtig, wenn beide Bereiche den Cluster zeigen.

Sie sollten jetzt im Tab **Transfer** einen Eintrag **Copy** mit einer Zeile pro Datei sehen.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView nach einer Kopie per Drag-and-drop: Beide Bereiche zeigen 12 Dateien, und der Tab Transfer führt einen Copy-Job mit Success und 100 % sowie eine Zeile pro Datei auf" class="img-large img-center" />

Der Screenshot zeigt die andere Richtung, von Google Drive zum Demo-Server. Das funktioniert genauso: Ziehen Sie Eingabedateien oder Skripte von Ihrem Computer in den Serverbereich.

Wenn Sie vom Cluster nach OneDrive kopieren, erledigt Ihr Computer die Arbeit. Lassen Sie ihn eingeschaltet und, falls nötig, mit dem VPN verbunden, bis die Kopie fertig ist.

## Prüfen, ob es geklappt hat

1. Im Tab **Transfer** sollten **Success** und 100 % stehen. Der Filter **Failed/Canceled** sollte leer sein.
2. Vergleichen Sie Dateianzahl und Gesamtgröße in der Fußzeile beider Bereiche.
3. Öffnen Sie bei einem großen Ordner auf beiden Seiten denselben Ordner und klicken Sie im Tab **Home** auf **Compare**. **Show left-only files** und **Show right-only files** listen auf, was auf einer Seite fehlt ([Ordnerinhalte vergleichen](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
4. Tun Sie das, bevor Sie den Scratch-Speicher auf dem Cluster aufräumen.

<RvCta title="Cluster und Laptop nebeneinander" subtitle="Verbinden Sie einen Transferknoten per SFTP, sehen Sie sich die Ergebnisse an und ziehen Sie sie auf Ihre Festplatte oder in OneDrive." bullets={["SSH-Schlüssel per Formular eintragen", "Drag-and-drop zwischen Servern und Clouds", "Kostenlos für Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weitergehen

Landen täglich neue Ergebnisse im selben Ordner, speichern Sie die Kopie als Job. Öffnen Sie beide Ordner, klicken Sie im Tab **Home** auf **Copy**, benennen Sie den Job und klicken Sie auf **Save to Jobs**. Von Hand starten können Sie ihn kostenlos, und unverändert vorhandene Dateien werden übersprungen.

Soll er ohne Sie laufen, fügen Sie im Zeitplanschritt des Jobs **Job Scheduling** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) hinzu. RcloneView muss zu dieser Zeit laufen, und die Anmeldung muss ohne Abfrage funktionieren, ein weiterer Grund für einen Schlüssel. Überschreiben Ihre Skripte Dateien mit gleichem Namen, verschiebt **Keep old versions** (PLUS) die vorherige Kopie in einen Ordner mit Datum, statt sie zu ersetzen.

Prüfen Sie, ob Ihr Cluster unbeaufsichtigte Übertragungen erlaubt, bevor Sie etwas planen.

## Wenn es nicht klappt

| Symptom | Ursache | Lösung |
|---|---|---|
| **Sign-in failed** mit „ssh: unable to authenticate“ und „no supported methods remain“ | Falscher Benutzername oder falsches Passwort, ein nicht registrierter Schlüssel oder ein Server, der auf einem zweiten Faktor besteht | Klicken Sie auf **Edit Remote** und prüfen Sie `user` und `key_file`. Verlangt der Cluster Duo, fragen Sie den Support nach SFTP mit Schlüssel ([weitere Lösungen für Schlüssel](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)) |
| Zeitüberschreitung bei der Verbindung | Sie sind außerhalb des Campus ohne VPN oder nutzen den falschen Host oder Port | Verbinden Sie das VPN und nutzen Sie den dokumentierten Transferknoten ([Lösungen bei Zeitüberschreitung](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)) |
| Der Schlüssel funktioniert anderswo, aber nicht hier | Er hat eine Passphrase und nutzt das neuere OpenSSH-Format | Laden Sie ihn in einen ssh-agent und lassen Sie `key_file` leer |
| Sie sehen Ihren Home-Ordner, aber nicht den Projektordner | Projekt- und Scratch-Speicher liegen oft außerhalb Ihres Home-Verzeichnisses | Fragen Sie nach dem vollständigen Pfad und geben Sie ihn in der Path Bar ein; öffnet er sich nicht, bitten Sie den Support um einen Link in Ihrem Home-Ordner |
| Einige Dateien schlagen fehl, der Rest kommt an | Ihr Konto darf sie auf dem Server nicht lesen | Bitten Sie den Eigentümer um Lesezugriff und kopieren Sie diese Dateien erneut |

RcloneView 1.6 und neuer prüft ein Passwort einmal und stoppt, wenn der Server es ablehnt. Es versucht es nicht immer wieder, sodass ein Tippfehler nicht Ihre Versuche aufbraucht und das Konto sperrt. Korrigieren Sie den Eintrag, bevor Sie auf **Retry** klicken.

## FAQ

**Kann ich RcloneView stattdessen auf dem Cluster installieren?** Nein. Es ist eine Desktop-App, die einen Bildschirm braucht. Führen Sie sie auf Ihrem eigenen Computer aus und verbinden Sie sich.

**Prüft es, ob ich mit dem echten Server spreche?** Standardmäßig nicht. rclone prüft den Hostschlüssel des Servers nur, wenn Sie die Option `known_hosts_file` setzen, wie [die Dokumentation](https://rclone.org/sftp/) erklärt. Setzen Sie sie, wenn Ihre Sicherheitsrichtlinie es verlangt.

**Kann ich direkt von einem Server zum anderen kopieren?** Ja. Öffnen Sie beide als Remote und ziehen Sie zwischen den Bereichen. Die Daten laufen über Ihren Computer.

## Was kostenlos ist und was PLUS braucht

- Remotes für SFTP, SMB und OneDrive: kostenlos
- Explorer, Dateivorschau und Drag-and-drop: kostenlos
- Folder Compare und von Hand gestartete Copy-Jobs: kostenlos
- Job Scheduling: PLUS
- Keep old versions: PLUS

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sind die Ergebnisse vom Cluster heruntergeladen, geben Sie ihnen einen zweiten Aufbewahrungsort: [Forschungsdaten extern sichern und mit Prüfsummen verifizieren](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [USC CARC: Daten über eine grafische Oberfläche übertragen](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [rclone-Backend für SFTP](https://rclone.org/sftp/) · [rclone-Backend für SMB](https://rclone.org/smb/)

---

**Verwandte Anleitungen:**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Dateiverwaltung mit RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Forschungsdaten extern in S3 oder Backblaze B2 sichern und jede Datei mit Prüfsummen verifizieren](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy, Sync und Move im Vergleich: Was löscht Dateien?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
