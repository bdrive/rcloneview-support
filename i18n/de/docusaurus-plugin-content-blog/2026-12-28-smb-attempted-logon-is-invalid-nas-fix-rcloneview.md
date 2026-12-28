---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "SMB \"The attempted logon is invalid\" beim Verbinden mit einem NAS — Benutzer, Passwort oder Domäne korrigieren"
authors:
  - robin
description: "SMB \"The attempted logon is invalid\" heißt: Das NAS hat Benutzer, Passwort oder Domäne abgelehnt. So finden und korrigieren Sie das falsche Feld in RcloneView."
keywords:
  - 'SMB "The attempted logon is invalid" beim Verbinden mit einem NAS'
  - 'couldn''t connect SMB response error'
  - 'rclone SMB Authentifizierungsfehler'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'rclone SMB Domäne WORKGROUP'
  - 'Synology SMB Anmeldung fehlgeschlagen'
  - 'SMB-Freigabe funktioniert in Windows, aber nicht in rclone'
  - 'RcloneView SMB-Remote'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SMB "The attempted logon is invalid" beim Verbinden mit einem NAS — Benutzer, Passwort oder Domäne korrigieren

:::tip[Kurze Antwort]

- Das NAS hat geantwortet und die Anmeldung abgelehnt. Öffnen Sie **Edit Remote**, tragen Sie in **user** das NAS-Konto ein, geben Sie in **pass** das echte Passwort neu ein und setzen Sie **domain** zurück auf `WORKGROUP`, sofern Ihr NAS keiner Windows-Domäne beigetreten ist.
- Vier Schritte. Halten Sie Benutzernamen und Passwort des NAS bereit, dazu eine Administratoranmeldung, falls das Konto selbst geändert werden muss.
- Alles in dieser Anleitung ist kostenlos, auch der Schutz, der RcloneView daran hindert, ein abgelehntes Passwort zu wiederholen.

:::

Sie fügen Ihr NAS zu RcloneView hinzu, damit seine Ordner eine zweite Kopie in der Cloud bekommen. Die Adresse stimmt, die Freigabe lässt sich in Windows oder im Finder öffnen, und trotzdem endet die Verbindung mit einem Anmeldefehler. Das grenzt die Ursache ein: Das Netzwerk funktioniert, und eines von drei Anmeldefeldern entspricht nicht dem, was das NAS erwartet.

<!-- truncate -->

## Was "The attempted logon is invalid" bedeutet

Die vollständige Meldung von rclone, der Engine in RcloneView, sieht so aus:

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

Die zweite Hälfte ist die Antwort des Servers selbst. Microsoft führt diesen Text als Status `0xC000006D`, `STATUS_LOGON_FAILURE` ([Microsoft NTSTATUS-Werte](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55), Stand Dezember 2026). Kabel, Firewalls und Port 445 brauchen Sie also nicht weiter zu prüfen: Ein Gerät unter dieser Adresse hat Ihre Anmeldung erhalten und abgewiesen.

Der Fehler erscheint, wenn Sie das Remote öffnen oder wenn ein Mount oder Job es verwenden will. In RcloneView 1.6 oder neuer zeigt der Bereich dann **Sign-in failed**, den Grund und die Schaltflächen **Edit Remote** und **Retry**.

Zwei ähnliche Meldungen haben andere Lösungen:

- "The user account has been automatically locked because too many invalid logon attempts…" bedeutet, dass das Konto gesperrt ist. Entsperren Sie es zuerst auf dem NAS.
- "The specified share name cannot be found on the remote server" bedeutet, dass die Anmeldung geklappt hat und der Freigabename im Pfad falsch ist.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Falsches oder veraltetes Passwort | Melden Sie sich mit demselben Konto auf der Webseite des NAS an | In **pass** neu eingeben (Schritt 2) |
| **user** ist leer oder enthält den Benutzernamen Ihres Computers | Sehen Sie sich das Feld **user** an; ist es leer, verwendet rclone den aktuellen Benutzernamen ([rclone SMB](https://rclone.org/smb/)) | Den Namen des NAS-Kontos eintragen |
| **domain** passt nicht | Achten Sie auf `localhost`, einen PC-Namen oder eine alte Firmendomäne | `WORKGROUP`, den Standardwert von rclone, oder Ihre tatsächliche Windows-Domäne eintragen |
| Das Passwort in `rclone.conf` wurde von Hand eingetragen | Sie oder ein Skript haben die Datei bearbeitet | Das Passwort im Formular neu eingeben, nicht in der Datei |
| Das Konto darf SMB nicht verwenden | Dieselbe Anmeldung scheitert auch in Windows oder im Finder | SMB für das Konto auf dem NAS erlauben (Schritt 4) |
| Sie haben versucht, sich ohne Anmeldung zu verbinden | **user** und **pass** sind beide leer | Ein Konto verwenden; für Gastzugriff `guest` mit leerem Passwort eintragen |

## Schritt für Schritt beheben

RcloneView ist eine Desktop-App, die das NAS über das Netzwerk erreicht. Diese Schritte führen Sie auf Ihrem Computer aus, nicht auf dem NAS.

### Schritt 1 — Das abgelehnte Remote öffnen

1. Klicken Sie auf der Registerkarte **Remote** auf **Remote Manager**.
2. Suchen Sie die Karte mit dem Hinweis **Sign-in failed**. Wenn Sie mehrere NAS-Remotes haben, sehen Sie hier, welche Anmeldung abgelehnt wurde.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager in RcloneView mit den Karten MEGA, Google Drive und Home NAS mit Nutzungsringen sowie Office NAS mit Schlosssymbol und Sign-in failed" class="img-large img-center" />

3. Klicken Sie auf **Open**, um den Grund im Explorer-Bereich zu lesen, und dann auf **Edit Remote**.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Explorer-Bereich in RcloneView mit Schlosssymbol, Sign-in failed, dem Grund für die abgelehnte Anmeldung und den Schaltflächen Edit Remote und Retry" class="img-large img-center" />

Die Screenshots zeigen ein SFTP-Remote. Bei einem SMB-Remote sehen Sie dieselbe Ansicht, nur mit der oben genannten Anmeldemeldung anstelle des SSH-Textes.

Sie sollten jetzt die Einstellungen des Remotes sehen. Weitere Wege dorthin finden Sie unter [Remote-Speicher hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).

### Schritt 2 — user, pass und domain korrigieren

Das sind die Felder eines SMB-Remotes, hier im Formular für ein neues:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formular Add SMB / CIFS in RcloneView mit Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, leerem Feld pass, domain WORKGROUP und der Schaltfläche Add Remote" class="img-large img-center" />

1. **host**: nur die Adresse oder der Name des NAS, etwa `192.168.1.20`. Lassen Sie `smb://`, Backslashes und den Freigabenamen weg.
2. **port**: `445`, sofern Sie ihn auf dem NAS nicht geändert haben.
3. **user**: das auf dem NAS angelegte Konto, etwa `backup`. Ein Windows- oder Mac-Benutzername funktioniert nur, wenn das NAS ein Konto mit demselben Namen und Passwort hat.
4. **pass**: Leeren Sie das Feld und geben Sie das echte Passwort ein. Fügen Sie nicht den verschleierten Wert aus `rclone.conf` ein.
5. **domain**: `WORKGROUP` für ein NAS mit lokalen Konten zu Hause oder im kleinen Büro. Ist das NAS einer Windows-Domäne beigetreten, tragen Sie deren Namen ein.
6. Klicken Sie auf **Save**.

Sie sollten jetzt wieder in RcloneView sein, mit aktualisierter Anmeldung.

Bei zwei Berichten im rclone-Forum lag es am Passwort beziehungsweise an der Domäne. Ein Nutzer stellte fest, dass sein Passwort [in der Konfigurationsdatei nicht mit obscure verschleiert war](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061), also nicht in der Form vorlag, die rclone braucht. Ein anderer, der mit `domain = localhost` begonnen hatte, konnte die Freigabe in Windows öffnen, aber nicht in rclone, und [nannte schließlich ein Domänenproblem](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320) als Ursache.

### Schritt 3 — Dieselbe Anmeldung außerhalb von RcloneView testen

Wird die Anmeldung weiterhin abgelehnt, finden Sie heraus, ob es am Konto oder am Remote liegt.

- **Windows:** Öffnen Sie die Eingabeaufforderung und führen Sie die folgende Zeile mit Ihrer eigenen Adresse, Freigabe und Ihrem Konto aus. Durch das `*` fragt Windows nach dem Passwort ([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29), Stand Dezember 2026).

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** Wählen Sie im Finder **Go** > **Connect to Server**, geben Sie `smb://192.168.1.20` ein und melden Sie sich mit demselben Konto an ([Apple: Mit Servern verbinden](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac), Stand Dezember 2026).

Geben Sie die Anmeldung wirklich ein, statt sich auf eine bereits geöffnete Freigabe zu verlassen: Dieses Fenster verwendet möglicherweise ein anderes, gespeichertes Konto.

Klappt diese Anmeldung, gehen Sie zurück zu Schritt 2 und vergleichen Sie **user** und **domain** Zeichen für Zeichen. Scheitert sie ebenfalls, machen Sie mit Schritt 4 weiter.

### Schritt 4 — Das Konto auf dem NAS prüfen

Auf einer Synology mit DSM 7 (Menüs Stand Dezember 2026), als Administrator:

1. Gehen Sie zu **Control Panel** > **File Services** und prüfen Sie, ob **Enable SMB service** aktiviert ist ([Synology: SMB-Einstellungen](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings)).
2. Gehen Sie zu **Control Panel** > **Application Privileges**, wählen Sie SMB aus und klicken Sie auf **Edit**. Das Konto sollte **Allow** haben; ein **Deny** beim Benutzer oder bei einer Gruppe hat Vorrang ([Synology: Anwendungsberechtigungen](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)).
3. Wenn Sie beim Passwort unsicher sind, vergeben Sie für dieses Konto ein neues und wiederholen Sie Schritt 2.

Bei einer anderen NAS-Marke prüfen Sie dieselben drei Punkte: SMB-Dienst eingeschaltet, Konto aktiv, Konto für SMB zugelassen.

## Prüfen, ob es behoben ist

1. Öffnen Sie das Remote erneut, oder klicken Sie auf **Retry**, falls die Meldung noch angezeigt wird.
2. Auf der obersten Ebene sollten die Freigaben des NAS als Ordner erscheinen. Öffnen Sie eine und prüfen Sie, ob Sie Dateien sehen.
3. Im **Remote Manager** sollte der Hinweis **Sign-in failed** verschwunden sein.
4. Kopieren Sie eine kleine Datei vom NAS in einen lokalen Ordner. Funktioniert die Anmeldung, aber eine Freigabe bleibt verschlossen, fehlt dem Konto die Berechtigung dafür.

<RvCta title="Sehen, welche NAS-Anmeldung abgelehnt wurde" subtitle="RcloneView zeigt, warum ein NAS Ihr Passwort abgelehnt hat, und führt Sie zu den Feldern, die Sie korrigieren müssen." bullets={["Eine Prüfung, dann kein erneutes Verbinden", "SMB-, SFTP-, FTP- und WebDAV-Remotes", "Kostenlos für Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Legen Sie ein NAS-Konto nur für Backups an.** Dann bricht das Remote nicht mehr, wenn Sie Ihr eigenes Passwort ändern.
- **Aktualisieren Sie nach einer Passwortänderung jedes Remote.** Ein NAS kann ein SMB- und ein SFTP-Remote haben, jeweils mit eigenem gespeichertem Passwort.
- **Lassen Sie sich benachrichtigen, wenn ein Durchgang fehlschlägt.** Wenn Sie das NAS mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) in eine Cloud kopieren, schaut um 2 Uhr nachts niemand zu. Schalten Sie E-Mail-Benachrichtigungen ein: Der eigene SMTP-Server ist kostenlos, und RcloneView Email Relay (PLUS) kommt ohne SMTP-Einrichtung aus.

Wenn das NAS nach vielen fehlgeschlagenen Versuchen nicht mehr antwortet, ist das ein anderes Problem: siehe [Synology hat Ihre IP blockiert?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## Immer noch kein Erfolg?

1. Gehen Sie zu Settings > **Embedded Rclone** und aktivieren Sie **Enable rclone Logging**.
2. Stellen Sie die Protokollstufe auf **DEBUG** und klicken Sie auf **Restart Embedded Rclone**. Laufende Mounts und Übertragungen werden dabei beendet.
3. Öffnen Sie das SMB-Remote einmal, um den Fehler zu reproduzieren.
4. Klicken Sie auf **Open log folder** und suchen Sie die Zeile mit `couldn't connect SMB`.

Posten Sie diese Zeile, Ihr NAS-Modell und den Wert von **domain** im [RcloneView-Forum](https://forum.rcloneview.com). Entfernen Sie vorher Benutzernamen und Adressen.

## FAQ

**Die Freigabe öffnet sich in Windows. Warum hier nicht?** Windows meldet sich möglicherweise mit gespeicherten Anmeldedaten oder einer anderen Domäne an. Vergleichen Sie das dort verwendete Konto mit **user** und **domain** im Remote.

**Kann ich stattdessen SFTP oder WebDAV verwenden?** Ja, wenn das NAS sie anbietet. Beide sind in RcloneView kostenlos und haben kein Feld **domain**, das falsch sein kann: [SFTP einrichten](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

## Was kostenlos ist und was PLUS braucht

- SMB-, SFTP- und WebDAV-Remotes: kostenlos.
- Schutz bei fehlgeschlagener Anmeldung mit **Edit Remote** und **Retry**: kostenlos.
- E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server: kostenlos.
- Job Scheduling und RcloneView Email Relay: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn sich die Freigaben öffnen, geben Sie ihnen die zweite Kopie: [3-2-1-Backup zu Hause](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) führt vom NAS-Remote bis zur Kopie in der Cloud.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Microsoft: NTSTATUS-Werte](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: SMB-Einstellungen](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: Anwendungsberechtigungen](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**Verwandte Anleitungen:**

- [Synology-NAS-Integration: automatische Erkennung, Einrichtung und Dateiübertragung](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [SFTP und SMB als lokale Laufwerke einbinden](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
