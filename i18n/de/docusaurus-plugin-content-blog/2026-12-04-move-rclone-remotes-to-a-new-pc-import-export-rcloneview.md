---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "rclone-Remotes auf einen neuen PC umziehen: Remotes importieren / exportieren — Schritt für Schritt"
authors:
  - robin
description: "Ziehen Sie Ihre rclone-Remotes mit dem Import / Export von RcloneView auf einen neuen PC um: rclone.conf einlesen, Namenskonflikte klären und nur dort neu anmelden, wo es nötig ist."
keywords:
  - rclone-Remotes auf neuen PC umziehen
  - rclone Remotes importieren exportieren
  - rclone-Konfiguration auf anderen Rechner übertragen
  - rclone.conf auf neuen Computer kopieren
  - RcloneView Import remotes from a file
  - rclone Remotes neuer Laptop Google Drive OneDrive S3
  - rclone-Remotes ohne Passwörter und Tokens exportieren
  - Speicherort der rclone-Konfigurationsdatei
  - empty token found rclone config reconnect
  - RcloneView Remote Manager Import
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone-Remotes auf einen neuen PC umziehen: Remotes importieren / exportieren — Schritt für Schritt

:::tip[Kurze Antwort]

- Holen Sie die `rclone.conf` vom alten Rechner (aus RcloneView exportieren oder die Datei kopieren, die die rclone CLI verwendet), öffnen Sie dann auf dem neuen PC den **Remote Manager** und wählen Sie **Import remotes from a file…**.
- Vier Schritte, kein Terminal auf dem neuen PC. Sie brauchen RcloneView 1.7 oder neuer und Zugriff auf die Dateien des alten Rechners.
- Import und Export gehören zu Remote Import & Export (PLUS, mit eigener 7-Tage-Testphase). **Undo a recent import** und **Where are my remotes saved?** sind kostenlos.

:::

Sie nutzen rclone seit Jahren auf der Kommandozeile: ein Google-Drive-Remote mit eigener Client-ID, ein OneDrive-Remote für die Arbeit, ein Amazon-S3-Bucket für Archive. Jetzt steht ein neuer PC auf dem Schreibtisch, und Sie möchten `rclone config` nicht dreimal durchlaufen oder später feststellen, dass eine kopierte Datei zu "empty token found" führt. Diese Anleitung zieht alle Remotes in einem Durchgang um und zeigt genau, wo noch eine Anmeldung nötig ist.

<!-- truncate -->

## Was ist neu

RcloneView 1.7 oder neuer bringt unter Windows, macOS und Linux Remote Import & Export (PLUS — in der 14-tägigen kostenlosen Testversion enthalten, mit eigener 7-Tage-Testphase auf FREE): ein Menü im **Remote Manager** mit dem Tooltip "Back up or restore remotes". Es liest jede rclone-Konfigurationsdatei, vergleicht sie mit Ihren vorhandenen Remotes und lässt Sie pro Remote entscheiden, was passiert. Außerdem schreibt es Ihre Remotes in eine Datei, auf Wunsch ohne Passwörter und Tokens. Da RcloneView dasselbe `rclone.conf`-Format wie die rclone CLI verwendet, lässt sich eine Datei von einem reinen CLI-Rechner genauso importieren wie eine aus RcloneView exportierte.

## Bevor Sie beginnen

- RcloneView 1.7 oder neuer auf dem neuen PC installiert ([Download-Seite](https://rcloneview.com/src/download.html)).
- Zugriff auf den alten Rechner oder eine Kopie seiner `rclone.conf` auf einem USB-Stick oder in einem erreichbaren Ordner.
- Der neue PC ist mit dem **Embedded Rclone** (Standard) verbunden. Solange RcloneView mit einem externen rclone verbunden ist, ist der Import nicht verfügbar.
- Falls die alte Konfiguration mit einem Konfigurationspasswort verschlüsselt ist: einen Plan, dieses Passwort zuerst zu entfernen (siehe Schritt 1).
- Etwa zehn Minuten, plus eine Browser-Anmeldung für jedes OAuth-Remote, das Sie neu autorisieren.

## Schritt 1 — Die rclone.conf vom alten Rechner holen

Wählen Sie den Weg, der zum alten Rechner passt.

**Weg A — auf dem alten Rechner läuft RcloneView 1.7 oder neuer**

1. Öffnen Sie den Tab **Remote** und klicken Sie auf **Remote Manager**.
2. Klicken Sie auf die Menüschaltfläche mit dem Tooltip "Back up or restore remotes" und wählen Sie **Export remotes to a file…**.
3. Entscheiden Sie über **Leave out passwords and tokens**. Eingeschaltet kennzeichnet der Dialog die Datei als "Safe to share", aber jedes OAuth-Remote braucht auf dem neuen PC eine neue Anmeldung. Ausgeschaltet enthält die Datei funktionierende Tokens; behandeln Sie sie wie ein Passwort und löschen Sie sie nach dem Umzug.
4. Speichern Sie die Datei an einem Ort, den der neue PC lesen kann.

Jetzt sollten Sie die exportierte Datei im gewählten Ordner sehen.

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="RcloneView unter Windows: das Fenster Export remotes über dem Remote Manager, mit eingeschaltetem Leave out passwords and tokens und der Kennzeichnung Safe to share" class="img-large img-center" />

**Weg B — auf dem alten Rechner gibt es nur die rclone CLI**

1. Führen Sie auf dem alten Rechner `rclone config file` aus. Wie die [rclone-Dokumentation](https://rclone.org/docs/#config-string) erklärt, gibt der Befehl den Speicherort Ihrer Konfigurationsdatei aus.
2. Kopieren Sie diese `rclone.conf` auf einen USB-Stick oder in einen freigegebenen Ordner.
3. Hat die Konfiguration ein Konfigurationspasswort (rclone fragt vor jedem Befehl danach), entfernen Sie es zuerst in `rclone config` über `s) Set configuration password` und kopieren Sie erneut. RcloneView lehnt verschlüsselte Konfigurationsdateien beim Import ab.

Jetzt sollten Sie eine `rclone.conf` im Klartext haben, die mit Zeilen wie `[gdrive]` und `type = drive` beginnt.

## Schritt 2 — Den Import auf dem neuen PC öffnen

1. Öffnen Sie in RcloneView auf dem neuen PC den Tab **Remote** und klicken Sie auf **Remote Manager**.
2. Klicken Sie auf die Menüschaltfläche mit dem Tooltip "Back up or restore remotes".
3. Wählen Sie **Import remotes from a file…** und die `rclone.conf` aus Schritt 1.

Jetzt sollten Sie eine Liste sehen, die jedes Remote der Datei als neu, identisch oder "Same name, different settings" einordnet.

## Schritt 3 — Namenskonflikte klären

Auf einem frischen PC erscheint jedes Remote als neu, es gibt also nichts zu entscheiden. Haben Sie bereits ein oder zwei Remotes von Hand angelegt, überschneiden sich einige Namen.

1. Klicken Sie für jedes Remote mit "Same name, different settings" auf **See what's different**. Die Gegenüberstellung blendet Geheimnisse aus und kann daher auch auf einem geteilten Bildschirm angezeigt werden.
2. Wählen Sie eine von drei Antworten:
   - **Keep mine** — das Remote auf diesem PC bleibt unverändert.
   - **Use imported** — es wird durch die Version aus der Datei ersetzt.
   - **Keep both** — Ihres bleibt, und das importierte wird daneben hinzugefügt.
3. Bestätigen Sie den Import.

Jetzt sollten Sie die importierten Remotes als Karten im **Remote Manager** sehen, bereit zum Öffnen in einem Explorer-Bereich.

## Schritt 4 — Dort neu anmelden, wo Tokens weggelassen wurden

Remotes, deren Zugangsdaten mit der Datei übernommen wurden, öffnen sich sofort. Für die übrigen:

1. Klicken Sie im **Remote Manager** auf der Google-Drive- oder OneDrive-Karte auf **Edit**.
2. Authentifizieren Sie das Remote neu und schließen Sie die Browser-Anmeldung für dieses Konto ab. Behalten Sie bei Google Drive die `client_id` und das `client_secret` aus der Datei, damit Sie bei Ihrer eigenen Client-ID bleiben. Hat das Remote keine, zeigt RcloneView einen Hinweis mit dem Link **How to create your own client ID**.
3. Prüfen Sie bei Amazon S3 die Felder **Access Key ID** und **Secret Access Key** und tragen Sie fehlende Werte ein.

Jetzt sollten Sie jedes Remote öffnen und seine Ordner auflisten können.

## Prüfen, ob es funktioniert hat

- Öffnen Sie jedes Remote in einem Explorer-Bereich. Eine Ordnerliste bedeutet, dass die Zugangsdaten funktionieren.
- Unsicher, welche Datei RcloneView verwendet? Im selben Menü zeigt **Where are my remotes saved?** (kostenlos) den Pfad der `rclone.conf` an und kopiert ihn.
- Die falsche Datei importiert? **Undo a recent import** (kostenlos) stellt den Snapshot wieder her, den RcloneView vor dem Import im sicheren Speicher abgelegt hat.

<RvCta title="Alle Remotes mit einem Import umziehen" subtitle="RcloneView liest Ihre vorhandene rclone.conf, zeigt die Unterschiede und lässt Sie jedes Remote behalten, ersetzen oder duplizieren, ohne rclone-config-Abfragen." bullets={["Import remotes from a file (PLUS)", "Undo a recent import ist kostenlos", "Dieselbe rclone.conf wie die rclone CLI"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

Remotes sind nur die halbe Einrichtung. Gespeicherte Jobs werden getrennt abgelegt, ziehen Sie sie also als Nächstes um. Im **Job Manager** speichert **Export** auf dem alten Rechner Ihre Jobs als Datei `rclone_jobs_~.json`, und **Import** auf dem neuen PC lädt sie. Das ist Job Import & Export (PLUS, ebenfalls mit 7-Tage-Testphase; vor 1.7 war es kostenlos). Wurden die Remote-Namen unverändert übernommen, verweisen die importierten Jobs auf die richtigen Remotes.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Der Import lehnt die Datei ab | Die Konfiguration ist mit einem Konfigurationspasswort verschlüsselt | Passwort auf dem alten Rechner entfernen, erneut kopieren. Siehe [rclone-Konfigurationspasswort-Fehler beheben](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| Der Import ist im Menü nicht verfügbar | RcloneView ist mit einem externen rclone verbunden | Unter **Settings** > **Rclone Connections** zurück zum Embedded Rclone wechseln |
| `empty token found - please run "rclone config reconnect gdrive:"` | Das Token wurde aus der Datei weggelassen oder nie geschrieben | Auf dem Remote auf **Edit** klicken und neu anmelden (Schritt 4) |
| Google-Anmeldung schlägt bei einem alten Remote fehl | Das Remote nutzt eine alte oder gelöschte Client-ID | Eine neue Client-ID erstellen: [Schritt-für-Schritt-Anleitung](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Ein importiertes Remote hat eines ersetzt, das Sie behalten wollten | Bei einem Konflikt wurde **Use imported** gewählt | **Undo a recent import**, dann erneut importieren und **Keep both** wählen |

## FAQ

**Kann ich die rclone.conf nicht einfach an die richtige Stelle kopieren?** Ja. Die Antwort im rclone-Forum lautet genau so: rclone installieren, `rclone config file` ausführen und die alte Datei unter diesem Pfad ablegen ([Thread](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)). Der Import ergänzt, was einer reinen Kopie fehlt: einen Vergleich mit vorhandenen Remotes, Entscheidungen pro Remote und ein Rückgängigmachen.

**Funktioniert ein kopiertes Token weiter?** Nicht immer. Ein Nutzer im rclone-Forum [berichtete](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472), dass ein kopiertes Google-Drive-Remote auf dem neuen Rechner nicht funktionierte, und als Lösung wurde `rclone config reconnect` vorgeschlagen. Schlägt ein Remote nach dem Umzug fehl, melden Sie sich über **Edit** neu an.

## Was kostenlos ist und was PLUS braucht

- Import remotes from a file / Export remotes to a file: PLUS (Remote Import & Export, 7-Tage-Testphase).
- Undo a recent import und Where are my remotes saved?: kostenlos.
- Remote Manager, Edit Remote und das Durchsuchen von Remotes: kostenlos.
- Job Import & Export: PLUS (7-Tage-Testphase).
- Send to Mobile: kostenlos.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn die Remotes da sind, sichern Sie die neue Einrichtung selbst: [RcloneView-Konfiguration sichern, wiederherstellen und migrieren](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview) zeigt, wie Sie eine Kopie für den nächsten Umzug aufbewahren.

Ihr Smartphone kann dieselben Remotes nutzen: **Send to Mobile** im Tab **Remote** übergibt sie per QR-Code an RcloneView Mobile, wo Sie mit der kostenlosen App über 68 Clouds hinweg durchsuchen und übertragen und PLUS Streaming, Synchronisation, Foto-Backup und Speicherplatz freigeben hinzufügt. Laden Sie die App bei [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) oder im [App Store](https://apps.apple.com/app/id6773249753) und lesen Sie, [was RcloneView Mobile kann](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: Speicherort der Konfigurationsdatei](https://rclone.org/docs/#config-string) · [rclone-Forum: Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [rclone-Forum: How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**Verwandte Anleitungen:**

- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Eine verschlüsselte rclone-Konfigurationsdatei verwenden](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [RcloneView-Konfiguration sichern, wiederherstellen und migrieren — vollständige Anleitung](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [Eigene Google-Drive-Client-ID für rclone erstellen — Schritt für Schritt (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
