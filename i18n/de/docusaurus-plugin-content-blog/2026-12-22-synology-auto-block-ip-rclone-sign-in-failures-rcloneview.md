---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "Synology hat Ihre IP blockiert? Wiederholte rclone-Anmeldefehler stoppen — Sperre aufheben, korrigieren, neu verbinden"
authors:
  - kai
description: "Synology hat Ihre IP nach wiederholten rclone-Anmeldefehlern blockiert? Heben Sie die Sperre in DSM auf und korrigieren Sie das gespeicherte Passwort in RcloneView."
keywords:
  - Synology hat Ihre IP blockiert? Wiederholte rclone-Anmeldefehler stoppen
  - Synology Automatische Blockierung IP-Adresse
  - Synology IP-Adresse entsperren
  - rclone Synology Anmeldung fehlgeschlagen
  - rclone SFTP unable to authenticate Synology
  - Synology Zulassungsliste IP
  - NAS blockiert Backup-Computer
  - rclone falsches Passwort IP-Sperre
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Synology hat Ihre IP blockiert? Wiederholte rclone-Anmeldefehler stoppen — Sperre aufheben, korrigieren, neu verbinden

:::tip[Kurze Antwort]

- Halten Sie alles an, was noch das alte Passwort verwendet, entfernen Sie die IP-Adresse Ihres Computers aus der Sperrliste in DSM und korrigieren Sie dann das Passwort in RcloneView mit **Edit Remote**.
- Fünf Schritte, kein Terminal. Sie brauchen ein DSM-Administratorkonto und ein zweites Gerät, weil der blockierte Computer DSM möglicherweise nicht öffnen kann.
- RcloneView 1.6 oder neuer stoppt bei SFTP-, FTP-, WebDAV- und SMB-Remotes nach einem abgelehnten Passwort und erzeugt daher keine weiteren Fehlversuche. Dieser Schutz ist kostenlos.

:::

Am Freitag hat jemand das Passwort der Synology im Büro geändert. Am Montag ist das nächtliche Backup fehlgeschlagen, die freigegebenen Ordner lassen sich vom Backup-PC nicht öffnen, und das NAS wirkt von diesem einen Computer aus wie tot, während alle anderen normal arbeiten. Dem NAS fehlt nichts. Es hat das alte Passwort zu oft gesehen und den Computer blockiert, der es sendet.

<!-- truncate -->

## Warum ein altes Passwort zur Sperre eines Computers führt

Die automatische Blockierung von DSM sperrt eine IP-Adresse, die innerhalb einer festgelegten Anzahl von Minuten eine festgelegte Anzahl fehlgeschlagener Anmeldungen überschreitet. Sie gilt unter anderem für SSH, FTP, SMB, WebDAV und DSM selbst ([Synology Wissenszentrum](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), Stand Dezember 2026).

Ein Backup-Tool kann diese Zahl erreichen, ohne dass jemand eine Taste berührt. rclone versucht eine fehlgeschlagene Synchronisation standardmäßig 3-mal ([rclone-Dokumentation](https://rclone.org/docs/)), und ein Skript oder ein geplanter Job startet das Ganze später von vorn.

RcloneView geht seit Version 1.6 anders vor: Es prüft eine Passwortanmeldung einmal, und wenn das NAS sie ablehnt, stellt es keine Verbindung mehr her und informiert Sie. Seit 1.7 bieten auch Mounts und Jobs, die über Mount Manager oder ein Job-Fenster gestartet werden, dieselben Schaltflächen **Edit Remote** und **Retry**.

## Bevor Sie beginnen

- **Ein DSM-Administratorkonto** oder die Person, die eines hat.
- **Ein zweites Gerät** mit einer anderen IP-Adresse, etwa ein anderer Büro-PC, um DSM zu öffnen.
- **Der aktuelle NAS-Benutzername und das Passwort** für Ihr Backup.
- **Die IP-Adresse des blockierten Computers** aus dessen Netzwerkeinstellungen. Wenn Sie sich über das Internet verbinden, sieht das NAS stattdessen die öffentliche Adresse Ihres Büros oder Ihres Zuhauses.
- **RcloneView 1.7 oder neuer** auf einem Computer mit Windows, macOS oder Linux. Es ist eine Desktop-App, die das NAS über das Netzwerk erreicht; Sie installieren sie nicht auf der Synology.

## Schritt 1 — Alles anhalten, was noch das alte Passwort verwendet

Wenn Sie zuerst die Sperre aufheben, kann der nächste Versuch Sie sofort wieder auf die Liste bringen.

1. Brechen Sie in RcloneView auf der Registerkarte **Transfer** alle laufenden Jobs für dieses NAS ab.
2. Öffnen Sie auf der Registerkarte **Remote** den **Mount Manager** und trennen Sie Laufwerke, die auf das NAS verweisen.
3. Pausieren Sie rclone-Skripte, geplante Aufgaben und andere Sync-Tools auf demselben Computer, die sich am NAS anmelden.
4. Wenn eine öffentliche Adresse gesperrt ist, tun Sie dasselbe auf jedem Gerät hinter diesem Anschluss. Sie teilen sich eine Adresse, also kann jedes davon die Sperre auslösen.

Auf diesem Computer sollte jetzt nichts mehr versuchen, das NAS zu erreichen.

## Schritt 2 — Ihre IP-Adresse aus der DSM-Sperrliste entfernen

Diese Schritte folgen der Hilfeseite von Synology für DSM 7:

1. Melden Sie sich vom zweiten Gerät aus als Administrator bei DSM an.
2. Gehen Sie zu **Control Panel** > **Security** > **Protection**.
3. Klicken Sie auf **Allow/Block List** und öffnen Sie die Registerkarte **Block List**.
4. Wählen Sie die IP-Adresse Ihres Computers aus und klicken Sie auf **Remove**.

Die Liste sollte Ihre Adresse jetzt nicht mehr enthalten. Sehen Sie sich auch **Enable block expiration** an: Mit einem Wert unter **Unblock after (days)** wird eine künftige Sperre nach so vielen Tagen von selbst aufgehoben.

Wenn Ihre Adresse nicht auf der Liste stand, ist die automatische Blockierung nicht die Ursache. Lesen Sie stattdessen [SFTP-Fehler bei abgelehnter Verbindung und Zeitüberschreitung beheben](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Schritt 3 — Das Remote mit dem abgelehnten Passwort finden

1. Klicken Sie in RcloneView auf der Registerkarte **Remote** auf **Remote Manager**.
2. Suchen Sie nach einer Karte, auf der **Sign-in failed** steht, wo sonst das Speicherdiagramm wäre.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager von RcloneView mit drei funktionierenden Remotes samt Speicherdiagrammen und dem SFTP-Remote Office NAS mit Schlosssymbol und Sign-in failed" class="img-large img-center" />

3. Klicken Sie auf dieser Karte auf **Open**, um den Grund zu lesen. Der Explorer-Bereich zeigt die Meldung von rclone, darunter **Edit Remote** und **Retry**.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Explorer-Bereich von RcloneView für Office NAS mit Sign-in failed, der Meldung ssh: unable to authenticate, attempted methods none password und den Schaltflächen Edit Remote und Retry" class="img-large img-center" />

Das ist ein Beispiel für SFTP; der Wortlaut hängt von Protokoll und Server ab. "Unable to authenticate" bedeutet, dass das NAS geantwortet und das Passwort abgelehnt hat. Eine Zeitüberschreitung bedeutet, dass es gar nicht geantwortet hat, und so kann eine gesperrte Adresse aussehen: Ein Nutzer im rclone-Forum [berichtete nur von Zeitüberschreitungen](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905), nachdem sein Hoster seine IP gesperrt hatte.

Klicken Sie noch nicht auf **Retry**. Mit demselben falschen Passwort ist das nur eine weitere fehlgeschlagene Anmeldung.

## Schritt 4 — Das Passwort korrigieren

1. Klicken Sie auf **Edit Remote** (oder auf **Edit** auf der Karte im **Remote Manager**).
2. Prüfen Sie **user**. Dort muss der Name des NAS-Kontos stehen, nicht der Benutzername Ihres Computers.
3. Geben Sie das neue Passwort in **pass** ein.
4. Vergleichen Sie **host** und **port** mit der Tabelle unten und klicken Sie dann auf **Save**.

| Verbindung | Was Sie eingeben | Üblicher Port |
|---|---|---|
| SFTP | **host**: die Adresse des NAS, etwa `192.168.1.20` | 22 |
| SMB / CIFS | **host**: die Adresse des NAS; **domain**: `WORKGROUP`, sofern Ihr Büro nichts anderes verwendet | 445 |
| WebDAV | **url**: die vollständige Adresse mit Port, etwa `https://abc.synology.me:5006` | In der URL |

Wenn DSM einen anderen Port verwendet, geben Sie diesen ein. Das Formular **Add SFTP** hat dieselben Felder:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formular Add SFTP in RcloneView mit Remote name Synology SFTP, host 192.168.1.20, port 22, user demo und leerem Feld pass" class="img-large img-center" />

Öffnen Sie das Remote erneut, oder klicken Sie auf **Retry**, falls die Meldung noch angezeigt wird. Sie sollten jetzt die Ordner des NAS sehen. Wiederholen Sie das für jedes Remote mit dem Hinweis **Sign-in failed**: Ein NAS hat oft ein SFTP-Remote und ein SMB-Remote, jeweils mit eigenem gespeichertem Passwort. Details zu den Feldern: [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp), [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav).

## Schritt 5 — Verhindern, dass der Backup-Computer erneut blockiert wird

Wählen Sie, was zu Ihrem Büro passt:

- **Setzen Sie den Computer auf die Zulassungsliste.** Öffnen Sie im selben DSM-Fenster die Registerkarte **Allow List**, klicken Sie auf **Create** > **Add IP address** und geben Sie die Adresse ein. Tun Sie das nur für einen vertrauenswürdigen Computer mit fester Adresse.
- **Verwenden Sie im Büro SMB.** Laut Synology unternehmen SMB-Clients von sich aus Anmeldeversuche. Deshalb übergeht die automatische Blockierung die ersten SMB-Fehlversuche jeder Adresse und sperrt nur öffentliche Adressen ([dieselbe Seite](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)). Klicken Sie zum Hinzufügen auf **New Remote**, wählen Sie **SMB / CIFS**, füllen Sie das Formular aus und klicken Sie auf **Add Remote**:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formular Add SMB / CIFS in RcloneView mit Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, leerem Feld pass und domain WORKGROUP" class="img-large img-center" />

- **Geben Sie Backups ein eigenes NAS-Konto,** damit die Passwortänderung einer Kollegin oder eines Kollegen sie nicht betrifft.

Lassen Sie die automatische Blockierung eingeschaltet: Sie hindert Fremde daran, Passwörter zu erraten.

## Prüfen, ob es funktioniert hat

1. Öffnen Sie das Remote im Explorer und wechseln Sie in einen freigegebenen Ordner. Die Dateien sollten aufgelistet werden.
2. Im **Remote Manager** sollte auf der Karte nicht mehr **Sign-in failed** stehen.
3. Klicken Sie auf **Job Manager**, wählen Sie Ihren Backup-Job aus und klicken Sie auf **Run**. Klicken Sie dann auf das Symbol **History**: Der letzte Durchgang sollte **Completed** anzeigen.
4. Schalten Sie Ihre Skripte und anderen Sync-Tools nacheinander mit dem neuen Passwort wieder ein. Prüfen Sie die DSM-Sperrliste am nächsten Tag erneut.

<RvCta title="Damit ein altes Passwort Sie nicht aussperrt" subtitle="RcloneView prüft ein NAS-Passwort einmal, stoppt bei Ablehnung und zeigt, welches Remote Sie korrigieren müssen." bullets={["Für SFTP, FTP, WebDAV und SMB", "Hinweis Sign-in failed im Remote Manager", "Nächtliche NAS-Backups: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

Ein fehlgeschlagenes nächtliches Backup kann tagelang unbemerkt bleiben. So bemerken Sie es früher:

- Führen Sie das NAS-Backup mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) aus, damit jeder Durchgang in der Job History erfasst wird. RcloneView muss zu diesem Zeitpunkt laufen; siehe [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- Lassen Sie sich Job-Ergebnisse auf das Telefon oder in den Posteingang senden. E-Mail über Ihren eigenen SMTP-Server ist kostenlos; Remote Control (PLUS) meldet den Job-Status in Slack, Discord oder Telegram.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Erneut **Sign-in failed**, nachdem Sie das neue Passwort eingegeben haben | Der Benutzername ist falsch, oder das Konto hat keinen Zugriff auf diesen Dienst | Prüfen Sie **user** und fragen Sie dann den Administrator, ob das Konto SFTP, SMB oder WebDAV verwenden darf |
| Innerhalb von Minuten wieder blockiert | Ein anderes Programm oder Gerät sendet noch das alte Passwort | Wiederholen Sie Schritt 1, auch für Geräte mit gemeinsamer öffentlicher Adresse |
| Zeitüberschreitungen, aber Ihre Adresse steht nicht auf der Sperrliste | Der Dienst ist ausgeschaltet, oder eine Firewall oder ein falscher Port ist im Weg | Siehe [Erkennungs- und Verbindungsfehler bei Synology NAS beheben](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| Die Adresse ist zugelassen, aber das Konto wird abgelehnt | Der separate Kontoschutz von DSM blockiert nicht vertrauenswürdige Clients nach fehlgeschlagenen Anmeldungen ([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | Ein Administrator kann ihn unter **Manage Protected Accounts** auf der Registerkarte **Account** aufheben |
| Ein anderer Server als Ihr NAS sperrt Sie, obwohl das Passwort stimmt | Zu viele Anfragen, nicht fehlgeschlagene Anmeldungen | Fügen Sie `--tpslimit 1` zu **Global Rclone Flags** unter Settings → **Embedded Rclone** hinzu. Der [oben erwähnte Forennutzer](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) berichtete danach von keiner weiteren Sperre, allerdings werden auch andere Remotes langsamer |

## FAQ

**Gilt der Schutz auch für rclone-Befehle, die ich in einem Skript ausführe?** Nein. Er ist Teil von RcloneView. Aktualisieren Sie also das Passwort im Skript, bevor Sie es wieder einschalten.

**Würde ein SSH-Schlüssel das Problem vermeiden?** Bei SFTP ersetzt ein Schlüssel das Passwort, sodass eine Passwortänderung das Remote nicht mehr lahmlegt. Die Schlüsseloptionen finden Sie unter **Show advanced options**; die üblichen Fehler behandelt [Fehler bei der SFTP-Authentifizierung mit öffentlichem Schlüssel beheben](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview).

## Was kostenlos ist und was PLUS braucht

- SFTP-, SMB- und WebDAV-Remotes: kostenlos.
- Schutz bei Anmeldefehlern mit **Edit Remote** und **Retry**: kostenlos.
- Jobs von Hand ausführen, Job History und E-Mail über Ihren eigenen SMTP-Server: kostenlos.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sehen Sie sich nun das Backup selbst an: [Synology-NAS-Integration](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) führt vom Verbinden des NAS bis zum Kopieren seiner Ordner in eine Cloud.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Synology: Schutz (Automatische Blockierung)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology: Konto](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology: Spezifikationen zu Sicherheit und Anmeldeschutz](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone: Globale Flags und Wiederholungen](https://rclone.org/docs/)

---

**Verwandte Anleitungen:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [NAS in mehreren Clouds sichern](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [E-Mail-Benachrichtigungen per SMTP für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
