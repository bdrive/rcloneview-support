---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Cloudflare R2 GUI-Client für Mac, Windows und Linux — Buckets durchsuchen, einbinden und hochladen"
authors:
  - casey
description: "Nutzen Sie RcloneView als Cloudflare R2 GUI-Client unter Mac, Windows und Linux: mit einem API-Token verbinden, Buckets durchsuchen, einen als Laufwerk einbinden und große Uploads abstimmen."
keywords:
  - Cloudflare R2 GUI-Client für Mac, Windows und Linux
  - Cloudflare R2 GUI-Client
  - Cloudflare R2 Desktop-App
  - Cloudflare R2 Bucket durchsuchen
  - Cloudflare R2 als Laufwerk einbinden
  - Cloudflare R2 Dateimanager
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - große Dateien zu Cloudflare R2 hochladen
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cloudflare R2 GUI-Client für Mac, Windows und Linux — Buckets durchsuchen, einbinden und hochladen

:::tip[Kurze Antwort]

- RcloneView verbindet sich über das S3-Backend von rclone mit Cloudflare R2: Geben Sie die Access Key ID, den Secret Access Key eines R2-API-Tokens und Ihren Konto-Endpunkt in ein Formular ein, und Ihre Buckets öffnen sich in einem Datei-Explorer.
- Fünf Schritte, etwa 10 Minuten, unter Windows, macOS oder Linux. Sie brauchen ein Cloudflare-Konto mit R2, ein API-Token und Ihre Account ID. Kein Terminal und keine `rclone config`-Abfragen.
- Durchsuchen, Hochladen, Einbinden eines Buckets und Upload-Abstimmung pro Job sind kostenlos. Automatisches Einbinden beim Start (PLUS) und geplante Uploads mit Job Scheduling (PLUS) sind die kostenpflichtigen Extras.

:::

Sie schieben statische Assets, Modell-Checkpoints oder nächtliche Datenbank-Dumps nach R2, und das Cloudflare-Dashboard ist für eine Datei in Ordnung, für einen Ordner mit 4.000 Dateien aber langsam. Die CLI funktioniert, doch Sie möchten den Bucket einfach sehen, Dateien hinein- und herausziehen und ein Objekt öffnen, ohne Flags zu schreiben.

<!-- truncate -->

## Bevor Sie beginnen

- **Ein Cloudflare-Konto mit aktiviertem R2** und mindestens ein Bucket.
- **Ihre Account ID**, im Cloudflare-Dashboard auf der Registerkarte **Settings** des Buckets unter **S3 API** angezeigt.
- **RcloneView 1.7 oder neuer.** Windows: x64-Installer. macOS: 12.7 oder neuer, Intel und Apple Silicon. Linux: x86_64 oder aarch64 mit Desktop (X11 oder Wayland) und GTK 3. Zum Einbinden unter Linux wird FUSE benötigt (fuse3 empfohlen).
- **Etwa 10 Minuten.** Den größten Teil nimmt das Erstellen des Tokens in Schritt 1 ein.

## Schritt 1 — R2-API-Token erstellen

1. Öffnen Sie im Cloudflare-Dashboard **R2 Object Storage** → **Overview** und klicken Sie neben **API Tokens** auf **Manage**.
2. Klicken Sie auf **Create API Token** und geben Sie ihm einen Namen wie `rcloneview-laptop`.
3. Wählen Sie eine Berechtigung. **Admin Read & Write** kann Buckets auflisten und erstellen. **Object Read & Write** beschränkt das Token auf das Lesen, Schreiben und Auflisten von Objekten in den Buckets, die Sie auswählen ([Cloudflare-R2-Dokumentation](https://developers.cloudflare.com/r2/api/tokens/), Stand Dezember 2026).
4. Klicken Sie auf **Create API Token** und kopieren Sie die **Access Key ID** und den **Secret Access Key**. Das Secret wird nur einmal angezeigt.

Jetzt sollten Sie drei Werte haben: Access Key ID, Secret Access Key und den Endpunkt `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. Buckets, die in der EU-Jurisdiktion erstellt wurden, verwenden stattdessen `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com` ([Cloudflare R2 Datenstandort](https://developers.cloudflare.com/r2/reference/data-location/), Stand Dezember 2026). Die [Anleitung zu Cloudflare-R2-Zugangsdaten](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) zeigt jeden Dashboard-Bildschirm.

## Schritt 2 — R2-Remote in RcloneView hinzufügen

1. Klicken Sie auf der Registerkarte **Remote** auf **New Remote** und wählen Sie **Cloudflare R2**. Das Formular **Add Cloudflare R2** öffnet sich mit **provider** bereits auf **Cloudflare** gesetzt.
2. Geben Sie einen **Remote name** ein, zum Beispiel `R2`.
3. Fügen Sie den Schlüssel in **access_key_id** und das Secret in **secret_access_key** ein.
4. Geben Sie Ihren Konto-Endpunkt in **endpoint** ein.

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="Formular Add Cloudflare R2 in RcloneView unter macOS mit Remote name Cloudflare R2, provider Cloudflare, leeren Feldern access_key_id und secret_access_key, dem endpoint-Dropdown, Show advanced options sowie den Schaltflächen Cancel und Add Remote" class="img-large img-center" />

5. Verwendet Ihr Token **Object Read & Write**, klicken Sie auf **Show advanced options** und setzen Sie die rclone-Option `no_check_bucket` auf `true`. Laut rclone-Dokumentation benötigen Tokens auf Objektebene sie eventuell, damit Uploads funktionieren ([rclone-S3-Dokumentation](https://rclone.org/s3/)). Die erweiterte Liste enthält auch die anderen S3-Backend-Optionen von rclone, etwa `upload_concurrency` (Standard 4) und `force_path_style`:

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="Formular Add Cloudflare R2 mit eingeblendeten erweiterten Optionen, gescrollt zu upload_concurrency mit dem Standardwert 4, zwischen role_external_id und force_path_style auf true" class="img-large img-center" />

6. Klicken Sie auf **Add Remote**.

Jetzt sollte sich das neue Remote in einem Explorer-Bereich öffnen und Ihre Buckets auflisten. RcloneView schreibt das Remote in dieselbe `rclone.conf`, die die rclone-CLI liest, daher sieht es auch `rclone lsf R2:` im Terminal. Zum allgemeinen S3-Formular siehe [AWS S3 und S3-kompatibel](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Schritt 3 — Buckets durchsuchen und Dateien verschieben

1. Öffnen Sie `R2` im linken Bereich und einen lokalen Ordner (oder eine andere Cloud) im rechten Bereich.
2. Doppelklicken Sie auf einen Bucket, um ihn zu öffnen. Mit einem **Object Read & Write**-Token kann die Bucket-Liste leer bleiben, weil das Token keine Buckets auflisten kann; geben Sie `R2:your-bucket` in die Pfadleiste ein und drücken Sie die Eingabetaste.
3. Ziehen Sie Dateien aus dem rechten Bereich in den Bucket. Zwischen verschiedenen Remotes kopiert Drag & Drop, die Quelldateien bleiben also, wo sie sind.
4. Klicken Sie mit der rechten Maustaste auf ein Objekt für **Download**, **Rename**, **Delete** oder **Get Size**. Klicken Sie mit der rechten Maustaste auf die Pfadleiste und wählen Sie **Copy Full Path (with Remote)**, um `R2:bucket/path` für die CLI zu kopieren.

Das Zwei-Bereiche-Layout sieht so aus; hier ist links Google Drive und rechts ein MEGA-Alias-Remote, mit R2 und Ihrer lokalen Festplatte ist es genauso:

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView unter macOS im Dunkelmodus mit zwei Explorer-Bereichen: links der Google-Drive-Ordner Clients, rechts der MEGA-Ordner Clients, jeweils mit drei Kundenordnern" class="img-large img-center" />

Jetzt sollten Sie hochgeladene Objekte mit Größe und Änderungsdatum in der Bucket-Liste sehen. Wenn Sie ein einzelnes Bild oder PDF auswählen, öffnet sich ein Vorschaubereich. Die [Anleitung zur Dateiverwaltung](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage) behandelt jede Rechtsklick-Aktion.

## Schritt 4 — Einen Bucket als Laufwerk einbinden

1. Öffnen Sie den Bucket im Explorer und klicken Sie in der Symbolleiste des Bereichs auf das Symbol **Mount**.
2. Wählen Sie **Standard** ("For opening and saving files, such as documents and photos").
3. Legen Sie **Mount location** fest: **Auto** oder ein Laufwerksbuchstabe unter Windows; ein Ordnerpfad unter macOS und Linux (verwenden Sie **Browse**).
4. Klicken Sie auf **Save and mount**.

Jetzt sollten Sie den Bucket im Datei-Explorer, im Finder oder in Ihrem Linux-Dateimanager sehen, und **Mount Manager** führt ihn als **Mounted**. Der Standard-Cache-Modus **writes** lässt Editoren Dateien normal speichern. Manuelles Einbinden ist kostenlos; die [Mount-Anleitung](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) erklärt jede Option.

<RvCta title="Ihre R2-Buckets in einem Datei-Explorer" subtitle="Verbinden Sie Cloudflare R2 über ein Token-Formular, ziehen Sie Dateien hinein und heraus und binden Sie einen Bucket unter Windows, macOS oder Linux als Laufwerk ein." bullets={["Dieselbe rclone.conf wie die rclone-CLI", "Manuelles Einbinden ist kostenlos", "Automatisches Einbinden beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Schritt 5 — Große Ordner mit einem Copy-Job hochladen

Für ein paar Dateien reicht Ziehen. Für einen Release-Ordner oder ein 40-GB-Backup verwenden Sie einen Job, damit Sie eine Vorschau, Wiederholungen und ein Protokoll erhalten.

1. Klicken Sie auf der Registerkarte **Home** auf **Copy**.
2. Wählen Sie unter **Configure Storage** den lokalen Ordner als Quelle und `R2:your-bucket/backups` als Ziel.
3. Setzen Sie bei Bedarf unter **Advanced Settings** die **Upload concurrency**. Sie setzt rclones `upload_concurrency` nur für diesen Job, sodass Sie den Wert bei einer wackeligen Verbindung senken können, ohne das Remote zu ändern. **Retry the entire operation if it fails this many times** steht standardmäßig auf 3.
4. Klicken Sie auf **Dry run**, prüfen Sie die Liste und klicken Sie dann auf **Run**.

Jetzt sollten Sie den Job auf der Registerkarte **Transfer** mit Fortschritt, Geschwindigkeit und Dateianzahl sehen, und eine **Completed at**-Zeit, wenn er endet.

## Prüfen, ob es funktioniert hat

1. Legen Sie den lokalen Quellordner in den linken Bereich und das R2-Ziel in den rechten Bereich.
2. Klicken Sie auf der Registerkarte **Home** auf **Compare** und aktivieren Sie dann **Show left-only files** und **Show different files**.
3. Eine leere Liste bedeutet, dass jede Datei mit derselben Größe angekommen ist. Im **Job Manager** zeigt der Verlauf des Jobs **Completed** mit Gesamtgröße und Dateianzahl.

## Weiterführend

Lassen Sie den Upload mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) jede Nacht laufen: Speichern Sie den Job mit **Save to Jobs** und wählen Sie dann in Schritt 4 des Job-Dialogs den Modus **Simple** → **Every day** ([Job-Planung und automatisierte Ausführung](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)). Aktivieren Sie Auto mount (PLUS) in den Mount-Einstellungen, damit der Bucket bei jedem Start von RcloneView eingebunden wird.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| `SignatureDoesNotMatch ... status code: 403` bei großen Dateien, während kleine Dateien problemlos hochgeladen werden | Multipart-Uploads scheitern unterwegs | Senken Sie die **Upload concurrency** im Job und führen Sie ihn erneut aus. Im rclone-Forum [berichtete ein Nutzer](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778), dass der Wechsel von WLAN zu einer kabelgebundenen Verbindung das Problem behob. Mehr in [Cloudflare-R2-Upload-Fehler beheben](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| Das Remote öffnet sich, zeigt aber keine Buckets oder einen Zugriffsfehler | Das Token ist **Object Read & Write** und kann keine Buckets auflisten | Geben Sie `R2:your-bucket` in die Pfadleiste ein (Schritt 3) |
| Durchsuchen funktioniert, aber Uploads scheitern mit einem Zugriffsfehler | Token auf Objektebene ohne `no_check_bucket` | Remote bearbeiten, **Show advanced options**, `no_check_bucket` auf `true` setzen |
| Ein Bucket, den Sie im Dashboard sehen, wird nicht gefunden | Der Bucket liegt in der EU-Jurisdiktion | Ändern Sie **endpoint** auf die Adresse `.eu.r2.cloudflarestorage.com` |
| Einbinden scheitert unter Linux | FUSE fehlt | Installieren Sie fuse3 aus Ihrer Distribution und binden Sie erneut ein |

## FAQ

**Kann ich das auf einem Headless-Server ausführen?** Nein. RcloneView ist eine Desktop-GUI. Führen Sie auf einem Server rclone selbst aus und verbinden Sie RcloneView von Ihrem Desktop aus über **Rclone Connections** damit.

**Funktioniert es auch mit Amazon S3 oder Backblaze B2?** Ja. Fügen Sie jedes als eigenes Remote hinzu und kopieren Sie zwischen den Bereichen, wie in [S3, Wasabi und Cloudflare R2 zentral verwalten](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview).

## Was kostenlos ist und was PLUS braucht

- R2-Remote, Explorer, Drag & Drop, Vorschau: kostenlos.
- Manuelles Einbinden und Mount Manager: kostenlos.
- Copy-Jobs mit Dry run, **Upload concurrency** und Folder Compare: kostenlos.
- Automatisches Einbinden beim Start: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sie ziehen von einem anderen Objektspeicher um? [Amazon S3 zu Cloudflare R2 migrieren](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) verwendet das gerade hinzugefügte Remote als Ziel.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Cloudflare R2: API-Tokens](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2: Datenstandort](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2: rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone: Amazon S3 (Abschnitt Cloudflare R2)](https://rclone.org/s3/)

---

**Verwandte Anleitungen:**

- [Cloudflare-R2-Zugangsdaten und Endpunkt erhalten](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Cloudflare-R2-Upload-Fehler beheben](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Amazon S3 zu Cloudflare R2 migrieren](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [S3, Wasabi und Cloudflare R2 zentral verwalten](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
