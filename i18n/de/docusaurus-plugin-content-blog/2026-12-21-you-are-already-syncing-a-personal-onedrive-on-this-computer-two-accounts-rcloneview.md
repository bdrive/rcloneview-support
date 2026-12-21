---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — trotzdem ein zweites privates OneDrive öffnen"
authors:
  - jay
description: "\"You are already syncing a personal OneDrive on this computer\" beheben: das zweite private OneDrive als eigenes Remote in RcloneView hinzufügen und als Laufwerk einbinden."
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - trotzdem ein zweites privates OneDrive öffnen'
  - zwei private OneDrive-Konten auf einem PC
  - zweites privates OneDrive-Konto Windows
  - OneDrive nur ein privates Konto
  - zweites OneDrive als Laufwerksbuchstaben einbinden
  - zwei OneDrive-Konten gleichzeitig öffnen
  - rclone OneDrive mount Windows
  - RcloneView OneDrive mount
  - mehrere Microsoft-Konten OneDrive Desktop
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — trotzdem ein zweites privates OneDrive öffnen

:::tip[Kurze Antwort]

- Die OneDrive-App akzeptiert pro Benutzer nur ein privates Microsoft-Konto. Lassen Sie sie, wie sie ist, fügen Sie das zweite private Konto als eigenes OneDrive-Remote in RcloneView hinzu und binden Sie es unter einem anderen Laufwerksbuchstaben ein.
- Zwei Teile, etwa zehn Klicks: eine Browser-Anmeldung für das zweite Konto, dann das Einbinden. Sie brauchen das Passwort des zweiten Kontos und einen freien Laufwerksbuchstaben. Kein Terminal.
- Das Remote hinzufügen und manuell einbinden ist Free. Es bei jedem App-Start automatisch wieder einzubinden ist Auto mount (PLUS).

:::

Sie haben zwei private Microsoft-Konten: vielleicht eine alte Hotmail-Adresse mit Familienfotos aus vielen Jahren und das Outlook.com-Konto, das Sie heute nutzen. Die OneDrive-App verwendet bereits eines davon. Wenn Sie das zweite hinzufügen wollen, stoppt OneDrive Sie mit "You are already syncing a personal OneDrive on this computer", und ein Kontowechsel bedeutet, die Verknüpfung des ersten aufzuheben.

<!-- truncate -->

## Was "You are already syncing a personal OneDrive on this computer" bedeutet

Die Meldung erscheint in der OneDrive-Desktop-App, wenn Sie **Settings** > **Account** > **Add an account** öffnen und sich mit einem zweiten privaten Microsoft-Konto anmelden. Nichts ist kaputt. Stand Dezember 2026 sagt Microsofts Seite [Konto hinzufügen](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23), dass Sie mehrere Geschäfts- oder Schulkonten haben können, „aber nur ein privates OneDrive-Konto“, unter Windows wie unter Mac.

RcloneView ändert weder die OneDrive-App noch diese Grenze. Es spricht mit OneDrive über rclones eigenes OneDrive-Backend, daher wird jedes hinzugefügte Konto ein eigenes Remote mit eigener Anmeldung. Zwei private Konten sind zwei Remotes nebeneinander, und jedes kann als eigenes Laufwerk eingebunden werden.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Die OneDrive-App hat bereits ein privates Konto | OneDrive **Settings** > **Account** zeigt ein privates Konto | Behalten Sie es. Fügen Sie das zweite Konto in RcloneView hinzu und binden Sie es ein (Schritte unten) |
| Sie brauchen beide Konten gleichzeitig im Datei-Explorer | Sie wechseln den ganzen Tag Windows-Benutzer oder Browser-Tabs | Binden Sie das zweite Konto unter einem eigenen Laufwerksbuchstaben ein, z. B. `O:` |
| Sie brauchen die Dateien des zweiten Kontos offline | Sie arbeiten am Laptop ohne Internet | Eine Einbindung holt Dateien bei Bedarf. Kopieren Sie die benötigten Ordner stattdessen mit einem Sync-Job in einen lokalen Ordner (siehe FAQ) |
| Sie öffnen das zweite Konto nur gelegentlich | Ein paar Downloads im Monat | onedrive.com in einem privaten Browserfenster genügt; keine Einrichtung nötig |

## Schritt für Schritt beheben

Diese Schritte folgen unseren Anleitungen [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) und [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive). Sie brauchen RcloneView 1.7 oder neuer unter Windows, macOS oder Linux; die Screenshots stammen von Windows.

### Schritt 1 — Im Browser vom ersten Konto abmelden

1. Öffnen Sie Ihren Standardbrowser und gehen Sie zu onedrive.com.
2. Wenn dort das Konto angezeigt wird, das die OneDrive-App bereits verwendet, melden Sie sich ab.

Sie sollten jetzt die Microsoft-Anmeldeseite ohne vorausgefülltes Konto sehen. Das ist wichtig, weil RcloneView die Anmeldung in Ihrem Standardbrowser öffnet und ein noch angemeldeter Browser einfach mit dem ersten Konto weitermachen kann.

### Schritt 2 — Das zweite private Konto als neues Remote hinzufügen

1. Öffnen Sie in RcloneView den Tab **Remote** und klicken Sie auf **New Remote**.
2. Wählen Sie **Microsoft OneDrive** aus der Anbieterliste. Der Tab **personal** grenzt die Liste ein.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="RcloneView New Remote Anbieterliste unter Windows mit den Kategorie-Tabs all, personal, s3_compatible, servers, virtual und business" class="img-large img-center" />

3. Geben Sie unter **Remote name** einen Namen ein, der die Konten unterscheidet, zum Beispiel `OneDrive-Family`. Lassen Sie **Show advanced options** geschlossen.
4. Klicken Sie auf **Add Remote**. Ihr Browser öffnet die Microsoft-Anmeldeseite.
5. Melden Sie sich mit dem **zweiten** privaten Konto an und akzeptieren Sie die Berechtigungen.

Sie sollten jetzt `OneDrive-Family` in einem Explorer-Bereich von RcloneView sehen, mit den Ordnern des zweiten Kontos. Das erste Konto in der OneDrive-App bleibt unberührt.

### Schritt 3 — Das zweite Konto unter einem freien Laufwerksbuchstaben einbinden

1. Öffnen Sie im Bereich `OneDrive-Family` den Ordner, der die oberste Ebene des Laufwerks sein soll, oder bleiben Sie für das ganze Konto im Stammverzeichnis.
2. Klicken Sie in der Symbolleiste des Bereichs auf das Symbol **Mount folder**. Das Mount-Fenster öffnet sich mit ausgefülltem Remote-Pfad.
3. Wählen Sie die Karte **Standard** ("For opening and saving files, such as documents and photos").
4. Öffnen Sie **Mount location** und wählen Sie einen freien Buchstaben, zum Beispiel `O:`. Buchstaben, die von lokalen Datenträgern und anderen Einbindungen belegt sind, sind in der Liste gekennzeichnet.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Mount location Auswahlliste unter Windows mit Laufwerksbuchstaben, C: und D: als lokale Laufwerke und M: bereits durch eine Google Drive Einbindung belegt" class="img-large img-center" />

5. Geben Sie unter **Volume name** `OneDrive Family` ein, damit der Datei-Explorer eine lesbare Bezeichnung zeigt.
6. Klicken Sie auf **Save and mount**.

Sie sollten jetzt `O:` im Datei-Explorer neben Ihrem normalen OneDrive-Ordner sehen. Unter macOS und Linux ist **Mount location** ein Ordnerpfad statt eines Buchstabens; wählen Sie mit **Browse** einen leeren Ordner.

Lassen Sie **Cache mode** auf dem Standardwert `writes`. Geöffnete Dateien werden bei Bedarf aus der Cloud geholt, gespeicherte Dateien zuerst in einen lokalen Cache geschrieben und dann hochgeladen.

## Prüfen, ob es behoben ist

1. Öffnen Sie den Tab **Remote** und klicken Sie auf **Mount Manager**.
2. Suchen Sie die Zeile für `OneDrive-Family`. **Status** sollte **Mounted** zeigen und **Mount point** `O:`.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager unter Windows mit zwei Zeilen im Status Mounted: Google Drive:/Music auf M: mit Media streaming Tag und Home NAS:/Family Photos auf P:" class="img-large img-center" />

Der Screenshot zeigt zwei andere Remotes; Ihre Liste zeigt `OneDrive-Family` auf `O:`.

3. Öffnen Sie `O:` im Datei-Explorer und öffnen Sie ein Foto oder Dokument. Es sollte nach einem kurzen Download aufgehen.
4. Speichern Sie eine kleine Testdatei in `O:` und prüfen Sie dann onedrive.com, angemeldet mit dem zweiten Konto. Die Datei sollte dort erscheinen.

Beide privaten Konten sind jetzt auf demselben Computer geöffnet: das erste in der OneDrive-App, das zweite als `O:`.

<RvCta title="Zwei private OneDrives auf einem PC" subtitle="Fügen Sie jedes Microsoft-Konto als eigenes Remote in RcloneView hinzu und binden Sie das zweite unter einem Laufwerksbuchstaben ein, ohne die OneDrive-App anzufassen." bullets={["OneDrive-Anmeldung im Browser", "Manuelles Einbinden auf jedem freien Buchstaben", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

Eine manuelle Einbindung ist nach einem Neustart weg, bis Sie sie über **Mount Manager** oder das Tray-Symbol wieder einbinden. Damit `O:` von selbst zurückkommt, schalten Sie für diese Einbindung **Auto mount** ein (PLUS — in der 14-tägigen kostenlosen Testversion enthalten):

1. Öffnen Sie im **Mount Manager** das ⋯-Menü in der Zeile `OneDrive-Family` und wählen Sie **Edit**.
2. Schalten Sie **Auto mount** ein und klicken Sie auf **Save**.

Sie sollten die Zeile jetzt in der Spalte **Auto** markiert sehen. Wenn RcloneView startet und die Einbindung fehlt, kennzeichnet Mount Manager sie als **Disconnected** ("Auto mount is on, but this is not mounted"), damit Sie es bemerken. Schalten Sie in den allgemeinen Einstellungen **Launch at login** ein, damit die App und mit ihr die Einbindung startet, wenn Sie sich bei Windows anmelden.

## FAQ

**Synchronisiert das die Dateien des zweiten Kontos wie die OneDrive-App auf meinen PC?** Nein. Eine Einbindung ist keine Offline-Synchronisation: Die Dateien bleiben in der Cloud und werden beim Öffnen heruntergeladen. Für eine Offline-Kopie einiger Ordner erstellen Sie einen einseitigen Sync-Job (Free) von `OneDrive-Family` in einen lokalen Ordner. Diesen Job nach Zeitplan auszuführen ist Job Scheduling (PLUS).

**Kann ich ein drittes oder viertes privates Konto hinzufügen?** Ja. Jedes Konto ist ein weiteres Remote mit eigenem Namen und Laufwerksbuchstaben.

**Kann ich Dateien zwischen den beiden Konten kopieren?** Ja. Öffnen Sie beide Remotes in zwei Bereichen und ziehen Sie Dateien hinüber, oder erstellen Sie einen Copy-Job.

## Immer noch Probleme?

Wenn die Anmeldung oder die Einbindung fehlschlägt, sammeln Sie ein Protokoll:

1. Öffnen Sie **Settings** > **Embedded Rclone** und setzen Sie den Haken bei **Enable rclone Logging**.
2. Stellen Sie **Log level** auf **DEBUG** und klicken Sie dann auf **Restart Embedded Rclone**.
3. Wiederholen Sie den fehlgeschlagenen Schritt.
4. Klicken Sie auf **Open log folder** und senden Sie die neueste Protokolldatei an rcloneview@bdrive.com, oder posten Sie die Fehlerzeilen im [RcloneView-Forum](https://forum.rcloneview.com).

## Was kostenlos ist und was PLUS braucht

- New Remote mit OneDrive-Browser-Anmeldung: Free.
- Manuelles Einbinden, Mount Manager und das Tray-Mount-Menü: Free.
- Einseitige Sync- und Copy-Jobs, von Hand ausgeführt: Free.
- Auto mount beim Start: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Mit beiden geöffneten Konten können Sie Dateien Ordner für Ordner vom einen ins andere verschieben. [Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) zeigt, wie Sie die Remotes später umbenennen oder bearbeiten.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Microsoft Support: So fügen Sie ein Konto in Microsoft OneDrive hinzu](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [rclone OneDrive-Backend](https://rclone.org/onedrive/)

---

**Verwandte Anleitungen:**

- [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Automatische Anmeldung (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Dateien vom OneDrive-Geschäftskonto ins private OneDrive verschieben](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [Auto mount funktioniert beim Start nicht beheben](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Eingebundenes Google Drive wie Drive for Desktop: Cache-Einstellungen](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
