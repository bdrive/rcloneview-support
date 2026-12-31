---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — Lösung für NAS und Server"
authors:
  - morgan
description: "SFTP meldet unable to authenticate, no supported methods remain? Lesen Sie die Klammern im Fehler und korrigieren Sie Passwort oder SSH-Schlüssel für Ihr NAS in RcloneView."
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'Synology SFTP Anmeldung fehlgeschlagen'
  - 'rclone SFTP key_file'
  - 'NAS SFTP Passwort oder SSH-Schlüssel'
  - 'RcloneView SFTP Anmeldung fehlgeschlagen'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — Lösung für NAS und Server

:::tip[Kurze Antwort]

- Der Server hat geantwortet, aber Ihre Anmeldung abgelehnt. Sehen Sie sich das Wort in den Klammern nach "attempted methods" an: `password` heißt, das Passwort wurde abgelehnt, `publickey` heißt, der Schlüssel wurde abgelehnt, und `none` allein heißt, dass der Server die eingerichtete Anmeldeart nicht akzeptiert.
- Öffnen Sie **Edit Remote** in RcloneView, korrigieren Sie **user** und **pass** oder wechseln Sie zu einer Schlüsseldatei und öffnen Sie den Remote erneut. Für eine Passwortkorrektur brauchen Sie kein Terminal.
- SFTP-Remotes und der Schutz bei fehlgeschlagener Anmeldung sind kostenlos.

:::

Sie verbinden Ihren Computer per SFTP mit dem NAS, um dessen Ordner in eine Cloud zu kopieren. Die Adresse stimmt, das NAS läuft, und trotzdem erscheint eine lange Zeile, die mit "no supported methods remain" endet. Ein neuer Versuch mit denselben Angaben hilft nicht, und bei einem NAS kann Ihr Computer dadurch gesperrt werden.

<!-- truncate -->

## Was "unable to authenticate ... no supported methods remain" bedeutet

Die vollständige Meldung sieht so aus:

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP läuft über SSH, und diese Zeile stammt von rclone, der Engine in RcloneView. Ihr Computer hat den Server erreicht, Host und Port führen also zu einem SSH-Dienst. Fehlgeschlagen ist die Anmeldung: Alle Methoden, die Ihr Remote anbieten konnte, sind aufgebraucht.

rclone kann sich mit einem Passwort, einer Schlüsseldatei oder einem ssh-agent anmelden ([rclone-Dokumentation zu SFTP](https://rclone.org/sftp/), Stand Dezember 2026). Die Klammern zeigen, was versucht wurde. Wir haben jeden Fall mit rclone 1.76 an Testservern geprüft:

| In den Klammern | Was passiert ist | Weiter zu |
|---|---|---|
| `[none password]`, manchmal gefolgt von `keyboard-interactive` | Ein Passwort wurde gesendet und abgelehnt | Schritte 2 und 3 |
| `[none publickey]` | Ein Schlüssel wurde angeboten und abgelehnt | Schritt 4 |
| `[none]` | Der Server akzeptiert die eingerichtete Art nicht, etwa ein Passwort auf einem Server, der nur Schlüssel zulässt | Schritt 4 |

`none` steht immer da. Es ist die erste Anfrage, mit der der Server gefragt wird, was er akzeptiert.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Falsches oder altes Passwort | Melden Sie sich mit demselben Konto auf der NAS-Webseite an | In **pass** neu eingeben (Schritt 2) |
| Falscher Benutzername | **user** zeigt den Benutzernamen Ihres Computers | Den Namen des NAS-Kontos eingeben (Schritt 2) |
| Das Konto darf SFTP nicht verwenden | Andere Konten können sich verbinden | Auf dem NAS erlauben (Schritt 3) |
| Der Server akzeptiert nur Schlüssel | Die Klammern zeigen `[none]` | Eine Schlüsseldatei hinzufügen (Schritt 4) |
| Der Server kennt Ihren Schlüssel nicht | Die Klammern zeigen `[none publickey]` | Den öffentlichen Schlüssel für dieses Konto hinterlegen (Schritt 4) |
| Passwort direkt in `rclone.conf` oder eine Docker-Datei eingefügt | Der Remote wurde nicht in einem Formular erstellt | In **Edit Remote** eingeben oder zuerst mit `rclone obscure` umwandeln |
| Der Server lässt nur bestimmte Netzwerke zu | Es klappt aus einem Netzwerk, aus einem anderen nicht | Den Administrator bitten, Ihre Adresse zuzulassen |

Die letzten beiden stammen aus echten Fällen. Ein Synology-Besitzer hatte [das Passwort base64-kodiert](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016), um es für ein Docker-Volume zu verwenden, und bekam den Rat, stattdessen `rclone obscure` zu nutzen. In einem anderen Thread berichtete ein Nutzer im rclone-Forum, dass der Fehler verschwand, nachdem [sein Netzwerk auf der Seite des SFTP-Servers zugelassen](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976) wurde, obwohl das Protokoll auf das Passwort hindeutete.

## Schritt für Schritt beheben

Sie brauchen den Kontonamen für das NAS oder den Server, das zugehörige Passwort oder den privaten Schlüssel und RcloneView 1.7 oder neuer auf Ihrem eigenen Computer. RcloneView ist eine Desktop-App, die sich über das Netzwerk verbindet; installieren Sie sie nicht auf dem NAS.

### Schritt 1 — Meldung lesen und noch nicht auf Retry klicken

1. Öffnen Sie den SFTP-Remote in einem Explorer-Bereich. Bei einem abgelehnten Passwort steht dort **Sign-in failed** und darunter die Meldung von rclone.
2. Merken Sie sich das Wort in den Klammern.

Unter der Meldung sollten Sie jetzt **Edit Remote** und **Retry** sehen.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Explorer-Bereich von RcloneView für den SFTP-Remote Office NAS mit Sign-in failed, der Meldung ssh: unable to authenticate, attempted methods none password, no supported methods remain und den Schaltflächen Edit Remote und Retry" class="img-large img-center" />

Jeder neue Versuch mit demselben Passwort ist eine weitere fehlgeschlagene Anmeldung. Die automatische Blockierung (Auto Block) von Synology sperrt eine IP-Adresse nach zu vielen davon ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), Stand Dezember 2026). RcloneView ab Version 1.6 prüft ein Passwort einmal und hört auf, wenn es abgelehnt wird. Andere Programme auf demselben Computer versuchen es eventuell weiter, pausieren Sie sie also.

### Schritt 2 — Benutzernamen und Passwort korrigieren

1. Klicken Sie auf **Edit Remote**.
2. Prüfen Sie **user**. rclone trägt standardmäßig den Benutzernamen Ihres Computers ein, und der ist oft nicht das NAS-Konto.
3. Leeren Sie **pass** und tippen Sie das Passwort von Hand ein. An einem kopierten Passwort kann am Ende ein Leerzeichen hängen.
4. Prüfen Sie **host** und **port**. Der SFTP-Standard ist `22`, das NAS kann aber einen eigenen Port verwenden.
5. Speichern Sie die Änderung und öffnen Sie den Remote erneut.

Sie sollten jetzt die Ordner des NAS sehen. Die Felder sind dieselben wie im Formular **Add SFTP**:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formular Add SFTP in RcloneView mit Remote name Synology SFTP, host 192.168.1.20, port 22, user demo, einem leeren Feld pass mit der Beschreibung SSH password, leave blank to use ssh-agent und dem Link Show advanced options" class="img-large img-center" />

Für eine neue Verbindung folgen Sie der [Anleitung zur SFTP-Einrichtung](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

### Schritt 3 — Dem Konto SFTP auf dem NAS erlauben

Wenn das Passwort auf der NAS-Webseite funktioniert, hier aber nicht, prüfen Sie die Rechte des Kontos. Unter Synology DSM 7:

1. Öffnen Sie **Control Panel** > **File Services** > **FTP** und suchen Sie den Abschnitt SFTP. **Enable SFTP service** sollte aktiviert sein, und der Port sollte zu Ihrem Remote passen.
2. Öffnen Sie **Control Panel** > **User & Group**, wählen Sie das Konto aus und klicken Sie auf **Edit**.
3. Prüfen Sie, dass das Konto nicht deaktiviert ist und seine Anwendungsberechtigungen SFTP erlauben. Gehört das Konto zu mehreren Gruppen, suchen Sie nach einer Verweigerung (Deny): [Bei Synology hat Verweigern Vorrang vor Erlauben](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create).

Sie sollten den Remote jetzt mit **Retry** öffnen können. Fragen Sie bei einem Linux-Server den Administrator nach `PasswordAuthentication` und `AllowUsers`. Die erste Option schaltet Passwortanmeldungen ein oder aus, die zweite begrenzt, wer sich anmelden darf ([Handbuch zu sshd_config](https://man.openbsd.org/sshd_config)).

### Schritt 4 — Alternative: mit einem Schlüssel anmelden

Nutzen Sie diesen Weg, wenn die Klammern `[none]` oder `[none publickey]` zeigen.

1. Stellen Sie sicher, dass der **öffentliche** Schlüssel (die `.pub`-Datei) auf dem Server für das Konto in **user** hinterlegt ist. Die [Synology-Anleitung zu Schlüsselpaaren](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers) zeigt das für ein Administratorkonto. Dafür wird ein Terminal verwendet.
2. Leeren Sie in **Edit Remote** das Feld **pass** und klicken Sie auf **Show advanced options**.
3. Geben Sie in `key_file` den vollständigen Pfad des **privaten** Schlüssels ein, zum Beispiel `C:\Users\you\.ssh\id_rsa` oder `~/.ssh/id_rsa`.
4. Speichern Sie die Änderung und öffnen Sie den Remote erneut.

Sie sollten jetzt Ihre Ordner sehen. Ändert sich die Meldung zu "no key found", zeigt der Pfad auf die `.pub`-Datei oder auf eine Datei, die kein Schlüssel ist.

Hat Ihr Schlüssel eine Passphrase, geben Sie sie in `key_file_pass` ein. Laut [rclone-Dokumentation](https://rclone.org/sftp/) (Stand Dezember 2026) lassen sich passphrasengeschützte Schlüssel im neueren OpenSSH-Format nicht verwenden, in unserem Test mit rclone 1.76 ließ sich ein solcher Schlüssel aber öffnen. Wird Ihrer abgelehnt, laden Sie ihn in den ssh-agent Ihres Computers und lassen Sie **pass** und `key_file` leer. Unter Windows unterstützt rclone als Agent nur Pageant von PuTTY.

## Prüfen, ob es behoben ist

1. Öffnen Sie den Remote und gehen Sie in einen freigegebenen Ordner. Die Dateien sollten aufgelistet werden.
2. Öffnen Sie auf der Registerkarte **Remote** den **Remote Manager**. Ein Remote mit abgelehntem Passwort trägt den Hinweis **Sign-in failed** dort, wo die anderen ihren Speicherplatz anzeigen. Bei Ihrem Remote sollte er nicht mehr stehen.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager von RcloneView: MEGA, Google Drive und Home NAS zeigen Ringe zur Speichernutzung, der SFTP-Remote Office NAS zeigt ein Schlosssymbol und Sign-in failed, den Hinweis, auf den Sie achten sollten" class="img-large img-center" />

3. Kopieren Sie eine kleine Datei auf das NAS und wieder zurück. Das beweist, dass das Konto nicht nur lesen, sondern auch schreiben kann.

<RvCta title="Sehen Sie, warum Ihr NAS die Anmeldung abgelehnt hat" subtitle="RcloneView zeigt die Meldung von rclone direkt neben der Schaltfläche Edit Remote und hört nach einem abgelehnten Passwort auf." bullets={["SFTP-, FTP-, WebDAV- und SMB-Remotes", "Schlüsseldatei oder Passwort in einem Formular", "Kostenlos für Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Legen Sie ein eigenes NAS-Konto zum Kopieren an.** Dann unterbricht eine Änderung Ihres eigenen Passworts den Remote nicht.
- **Aktualisieren Sie nach einer Passwortänderung jeden Remote.** Ein SFTP- und ein SMB-Remote für dasselbe NAS speichern das Passwort jeweils getrennt.
- **Lassen Sie sich über Fehler informieren.** Wenn Sie das NAS nachts mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) kopieren, schalten Sie auch E-Mail-Benachrichtigungen ein. Mit Ihrem eigenen SMTP-Server sind sie kostenlos. Remote Control (PLUS) sendet den Job-Status an Slack, Discord oder Telegram.

## Immer noch kein Erfolg?

1. Öffnen Sie in den Einstellungen **Embedded Rclone** und aktivieren Sie **Enable rclone Logging**.
2. Setzen Sie **Log level** auf **DEBUG** und starten Sie das eingebettete rclone neu.
3. Öffnen Sie den Remote einmal und klicken Sie dann auf **Open log folder**.
4. Entfernen Sie Host- und Benutzernamen und posten Sie die Zeilen rund um "handshake failed" auf [forum.rcloneview.com](https://forum.rcloneview.com).

Fragen Sie auch nach dem Protokoll des Servers. Dort steht meist, warum er die Anmeldung abgelehnt hat, was der Client nie erfährt.

## FAQ

**Dieselbe Anmeldung funktioniert in WinSCP. Warum hier nicht?** Vergleichen Sie, was jede App sendet: den Benutzernamen, den Port und ob WinSCP einen gespeicherten Schlüssel verwendet. Prüfen Sie auch, ob beide auf demselben Computer laufen, denn ein Server, der nur bestimmte Adressen zulässt, behandelt zwei Rechner unterschiedlich.

**Die Verbindung steht, aber rclone-Befehle schlagen auf meinem Synology seltsam fehl. Warum?** Beginnen Sie den Pfad mit einem Schrägstrich, wie in `rclone lsd "Synology SFTP:/"`. Die [rclone-Dokumentation](https://rclone.org/sftp/) nennt Synology als Beispiel für einen Server, der das führende `/` braucht.

**Ist "connection refused" dasselbe Problem?** Nein. In diesem Fall hat die Anmeldung gar nicht erst begonnen. Siehe [SFTP-Fehler "Connection Refused" und Zeitüberschreitungen beheben](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Was kostenlos ist und was PLUS braucht

- SFTP-Remotes mit Passwort oder Schlüssel: kostenlos.
- Schutz bei fehlgeschlagener Anmeldung, **Edit Remote** und **Retry**: kostenlos.
- E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server: kostenlos.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Das NAS ist verbunden, also nutzen Sie es: [Synology-NAS-Integration](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) zeigt, wie Sie seine Ordner in eine Cloud kopieren.

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen (Stand Dezember 2026):** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: Schutz (automatische Blockierung)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**Verwandte Anleitungen:**

- [SFTP-Remote einrichten](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Synology hat Ihre IP blockiert? Freigeben, beheben, neu verbinden](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [3-2-1-Backup zu Hause: ein NAS plus eine Cloud](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
