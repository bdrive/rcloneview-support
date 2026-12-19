---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — Lösung für rclone und RcloneView"
authors:
  - casey
description: "iCloud-Fehler \"Missing PCS cookies from the request\" (HTTP 423) in rclone und RcloneView beheben: Webzugriff, Bestätigung für den erweiterten Datenschutz und eine saubere Neuverbindung."
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) beheben'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud HTTP-Fehler 423 Locked
  - rclone iclouddrive requestPCS Fehler
  - iCloud erweiterter Datenschutz rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - iCloud-Drive-Remote funktioniert nicht in RcloneView
  - rclone iCloud trust_token cookies zurücksetzen
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — Lösung für rclone und RcloneView

:::tip[Kurze Antwort]

- Apple hat rclone die zusätzlichen Schlüssel verweigert, die es zum Lesen von iCloud Drive braucht. Schalten Sie **Access iCloud Data on the Web** ein, bestätigen Sie die Abfrage auf Ihrem iPhone und führen Sie dann `rclone config reconnect` für das Remote aus. Hilft das nicht, löschen Sie das Remote und legen Sie es neu an.
- Bis zu fünf Schritte im Tab **Terminal** von RcloneView, mit dem iPhone in Reichweite. Änderungen an Apple-Einstellungen können Stunden brauchen, bis sie greifen.
- Jeder Schritt hier ist kostenlos. Geplante Läufe (PLUS) und das RcloneView Email Relay (PLUS) sind in der 14-tägigen kostenlosen Testversion enthalten.

:::

Sie haben `rclone config` für iCloud Drive abgeschlossen, der 2FA-Code wurde akzeptiert und das Remote erscheint in RcloneView. Dann schlägt die erste Auflistung mit `HTTP error 423 (423 Locked)` und `"errorReason":"Missing PCS cookies from the request"` fehl. Manche sehen den Fehler, obwohl sie sicher sind, dass der erweiterte Datenschutz aus ist. Hier erfahren Sie, was die Meldung bedeutet und wie Sie sie beseitigen.

<!-- truncate -->

## Was "Missing PCS cookies from the request" bedeutet

Die 2FA-Anmeldung gibt rclone eine Sitzung. Zum Lesen von iCloud-Drive-Dateien sind außerdem PCS-Cookies von Apple nötig. Wenn der erweiterte Datenschutz (ADP) eingeschaltet ist, fordert rclone diese Cookies nach der 2FA an, und Apple kann verlangen, dass Sie das zuerst auf einem vertrauenswürdigen Gerät bestätigen. Kommen die Cookies nie an, wird jede Anfrage mit HTTP 423 "Locked" beantwortet. Die rclone-Dokumentation sagt es so: Der Fehler oder ein `requestPCS:`-Fehler bedeutet "the ADP approval flow did not complete successfully" ([rclone: iCloud Drive – Fehlerbehebung](https://rclone.org/iclouddrive/#troubleshooting), Stand Dezember 2026).

Apples Seite dazu: Bei eingeschaltetem ADP ist der Zugriff auf Ihre Daten über iCloud.com standardmäßig deaktiviert, und Sie müssen ihn einschalten ([Apple: Übersicht über die Datensicherheit in iCloud](https://support.apple.com/en-us/102651), Stand Dezember 2026).

In RcloneView tritt er auf, wenn Sie das iCloud-Drive-Remote in einem Explorer-Bereich öffnen oder wenn ein Job, der davon liest, in Job History mit **Errored** endet. Im Tab **Terminal** zeigt `rclone lsd icloud:` die vollständige Meldung.

Denken Sie daran, dass iCloud Drive in rclone ein experimentelles Backend ist (Tier 4, [rclone support tiers](https://rclone.org/tiers/)). Es kann ausfallen oder sich ändern, wenn Apple seinen Dienst ändert, und RcloneView hat dafür kein Formular: Das Remote wird mit `rclone config` erstellt.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| **Access iCloud Data on the Web** ist aus | iPhone: Einstellungen > [Ihr Name] (Apple Account) > iCloud | Einschalten (Schritt 2) |
| ADP ist an und die Bestätigung auf dem vertrauenswürdigen Gerät wurde verpasst | Der Fehler kam direkt nach der Einrichtung; auf iPhone oder Mac wurde keine Abfrage bestätigt | Neu verbinden und die Abfrage bestätigen (Schritt 3) |
| Das Remote hat veraltete Cookies oder ein veraltetes Vertrauens-Token | Schritte 2 und 3 sind erledigt, der Fehler bleibt | Remote löschen und neu anlegen (Schritt 4) |
| Apple hat eine geänderte Einstellung noch nicht übernommen | Sie haben Webzugriff oder ADP innerhalb des letzten Tages geändert | Warten, dann Schritt 3 oder 4 wiederholen (Schritt 5) |
| Sie nutzen ein älteres rclone | `rclone version` im Terminal; ein altes externes rclone unter **Rclone Connections** | Das eingebettete rclone verwenden oder das externe aktualisieren |

Die Empfehlung zu ADP hat sich mit der Zeit geändert. Im Januar 2025 antwortete der rclone-Autor im Forum, ADP werde nicht unterstützt und müsse ausgeschaltet werden ([rclone-Forum](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)). Die aktuelle rclone-Dokumentation sagt, dass ADP mit dem Bestätigungsschritt unterstützt wird. Versuchen Sie zuerst den Bestätigungsweg; ADP auszuschalten ist der Ausweg zuletzt.

## Schritt für Schritt beheben

### Schritt 1 — Bestätigen, dass es der PCS-Fehler ist

1. Klicken Sie in RcloneView unten auf den Tab **Terminal**.
2. Führen Sie `rclone listremotes` aus, um den genauen Namen des Remotes zu sehen.
3. Führen Sie `rclone lsd icloud:` aus (mit Ihrem Remote-Namen).

Sie sehen jetzt entweder Ihre iCloud-Drive-Ordner (nichts zu beheben) oder die Meldung `423 Locked` / `Missing PCS cookies from the request`. Jeder andere Fehler, etwa ein falsches Passwort, gehört zu [iCloud-Drive-Synchronisationsfehler beheben](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview). Der [Terminal-Leitfaden](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview) erklärt den Tab selbst.

### Schritt 2 — Webzugriff auf iCloud-Daten einschalten

1. Öffnen Sie auf dem iPhone **Einstellungen** und tippen Sie auf Ihren Namen.
2. Tippen Sie auf **iCloud**.
3. Schalten Sie **Access iCloud Data on the Web** ein.

Sie sehen jetzt den Schalter eingeschaltet. Bei eingeschaltetem ADP ist er standardmäßig aus, prüfen Sie ihn also auch, wenn Sie ihn nie angefasst haben.

### Schritt 3 — Weg A: neu verbinden und auf dem Gerät bestätigen

1. Halten Sie Ihr iPhone (oder ein anderes vertrauenswürdiges Apple-Gerät) entsperrt neben sich.
2. Führen Sie im Terminal aus:

```
rclone config reconnect icloud:
```

3. Geben Sie den 2FA-Code ein, wenn rclone nach `config_2fa` fragt. Geben Sie stattdessen `sms` ein, wenn Sie den Code per SMS möchten.
4. Erscheint auf iPhone oder Mac eine Bestätigungsabfrage, bestätigen Sie sie.
5. Führen Sie `rclone lsd icloud:` erneut aus.

Sie sehen jetzt Ihre iCloud-Drive-Ordner der obersten Ebene. Bleibt der 423, gehen Sie zu Schritt 4.

### Schritt 4 — Weg B: das Remote mit sauberer Anmeldung neu anlegen

Laut rclone-Dokumentation kann ein veralteter Anmeldestatus eine Neuverbindung überstehen. Leeren Sie die Felder `cookies` und `trust_token` oder löschen Sie das Remote und legen Sie es neu an. Neu anlegen ist der einfachere Weg:

1. Öffnen Sie im Tab **Remote** den **Remote Manager** und löschen Sie das iCloud-Remote. Ihre Dateien in iCloud bleiben unberührt.
2. Führen Sie im Terminal `rclone config` aus und wählen Sie `n` für ein neues Remote.
3. Verwenden Sie den **gleichen Namen** wie zuvor (zum Beispiel `icloud`), damit gespeicherte Jobs es weiterhin finden.
4. Geben Sie bei `Storage>` `iclouddrive` ein. Lassen Sie `service` auf dem Standard `drive`. Geben Sie Ihre Apple-ID und Ihr normales Passwort ein (rclone akzeptiert keine app-spezifischen Passwörter).
5. Geben Sie den 2FA-Code ein, bestätigen Sie jede Abfrage auf Ihrem Gerät und bestätigen Sie mit `y`.

Sie sehen das Remote jetzt wieder im **Remote Manager**, und `rclone lsd icloud:` listet Ihre Ordner. Die [iCloud-Drive-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) zeigt jede Abfrage von `rclone config`.

Wenn Sie dafür **New Remote** versuchen, zeigt RcloneView für macOS (1.7.7) den folgenden Dialog. iCloud Drive wird stattdessen im Terminal eingerichtet.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView für macOS: Dialog Add iCloud Drive über der Anbieterliste von New Remote mit dem Hinweis, dass iclouddrive nur über die Befehlszeile hinzugefügt werden kann, und den Schaltflächen Use CLI instead und Cancel" class="img-large img-center" />

### Schritt 5 — Weg C: Apple Zeit geben oder ADP ausschalten

1. Wenn Sie **Access iCloud Data on the Web** oder ADP gerade geändert haben, warten Sie. Der rclone-Autor schrieb, dass die Änderung "may not take effect immediately", manchmal erst nach einigen Stunden oder einem Tag, und riet, die Konfiguration zu leeren und neu zu verbinden, bis es funktioniert ([Forumsantwort](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)).
2. Wenn Weg A und Weg B mit eingeschaltetem ADP weiter fehlschlagen, können Sie ADP auf dem iPhone ausschalten (Einstellungen > [Ihr Name] > iCloud > **Advanced Data Protection**) und Schritt 4 wiederholen. ADP erweitert die Ende-zu-Ende-Verschlüsselung auf mehr Ihrer iCloud-Daten ([Apple](https://support.apple.com/en-us/102651)), also entscheiden Sie vor der Änderung, ob Sie diesen Kompromiss wollen.

Ein Nutzer im rclone-Forum meldete denselben 423 bei bereits ausgeschaltetem ADP und eingeschaltetem Webzugriff ([Thread](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)). In diesem Fall bleiben die Schritte 4 und 5 (sauberes Remote, dann Zeit).

## Bestätigen, dass es behoben ist

1. Im Terminal listet `rclone lsd icloud:` Ihre Ordner ohne 423.
2. Öffnen Sie das iCloud-Remote in einem Explorer-Bereich und öffnen Sie zwei oder drei Ordner.
3. Führen Sie den fehlgeschlagenen Job aus. Öffnen Sie **Job Manager**, klicken Sie auf das Symbol **History** daneben und prüfen Sie, dass der neue Lauf **Completed** zeigt.

<RvCta title="iCloud Drive neu verbinden, ohne die App zu verlassen" subtitle="RcloneView führt rclone config reconnect im eigenen Terminal aus, und Explorer und Job History zeigen sofort, ob iCloud Drive wieder antwortet." bullets={["Integriertes Terminal mit dem mitgelieferten rclone", "Job History markiert fehlgeschlagene Läufe als Errored", "Geplante Jobs mit E-Mail-Benachrichtigung (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Lassen Sie den Webzugriff eingeschaltet.** Wenn Sie **Access iCloud Data on the Web** später ausschalten, kann der Fehler zurückkehren.
- **Rechnen Sie mit einer monatlichen Neuanmeldung.** Laut [rclone-Dokumentation](https://rclone.org/iclouddrive/) ist das iCloud-Vertrauens-Token 30 Tage gültig (Stand Dezember 2026); danach führen Sie `rclone config reconnect icloud:` erneut aus.
- **Zuerst eine Vorschau.** Ein kostenloser **Dry run** des Jobs listet Dateien aus iCloud auf, bevor etwas kopiert wird, sodass eine defekte Anmeldung vor dem echten Lauf auffällt.
- **Am selben Tag Bescheid wissen.** E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos. Das RcloneView Email Relay (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) versendet sie ohne SMTP-Server. Läuft der Job nachts mit Job Scheduling (PLUS), sagt Ihnen die E-Mail vor dem nächsten Lauf, dass das iCloud-Remote Aufmerksamkeit braucht.

## Immer noch nicht gelöst?

1. Öffnen Sie Settings → **Embedded Rclone** und schalten Sie **Enable rclone Logging** ein.
2. Setzen Sie **Log level** auf DEBUG und klicken Sie auf **Restart Embedded Rclone**.
3. Führen Sie `rclone lsd icloud:` oder den fehlschlagenden Job erneut aus.
4. Klicken Sie auf **Open log folder** und senden Sie das Log (ohne Ihre Apple-ID) an rcloneview@bdrive.com oder posten Sie es im [RcloneView-Forum](https://forum.rcloneview.com).

## FAQ

**Sind meine iCloud-Daten gefährdet, wenn ich das Remote lösche?** Nein. Das Löschen eines Remotes im Remote Manager entfernt nur die Verbindungseinstellungen.

**Gilt das auch für iCloud Photos?** In RcloneView ist iCloud Photos ein separates, schreibgeschütztes Beta-Remote. Dieser Beitrag behandelt das Remote `iclouddrive` für iCloud Drive.

**Kann ich ein app-spezifisches Passwort verwenden, um das zu vermeiden?** Nein. Laut rclone-Dokumentation funktioniert nur Ihr normales Apple-ID-Passwort mit 2FA.

## Was kostenlos ist und was PLUS braucht

- Der Tab Terminal, Remote Manager und die Neuverbindung des Remotes: kostenlos.
- Dry Run, Job History und rclone-Protokollierung: kostenlos.
- E-Mail-Benachrichtigungen mit eigenem SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald iCloud Drive wieder antwortet, setzen Sie die begonnene Aufgabe fort, zum Beispiel das Herauskopieren mit [iCloud Drive zu Google Drive migrieren](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: Übersicht über die Datensicherheit in iCloud](https://support.apple.com/en-us/102651) · [rclone-Forum: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**Verwandte Anleitungen:**

- [iCloud Drive (Verbindung über die CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Das Terminal in RcloneView verwenden](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud Drive zu Google Drive migrieren](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [Job-Benachrichtigungen per E-Mail (SMTP)](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Synchronisation vor der Übertragung mit Dry Run prüfen](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
