---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "iCloud Drive „HTTP error 400“ beim Verbinden mit rclone — was Sie versuchen können"
authors:
  - kai
description: "iCloud Drive „HTTP error 400“ oder „Invalid Session Token“ in rclone und RcloneView: rclone-Version prüfen, neu anmelden und was laut Nutzern hilft."
keywords:
  - 'iCloud Drive „HTTP error 400“ beim Verbinden mit rclone'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'rclone config reconnect icloud Fehler'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'rclone iCloud user-agent Workaround'
  - 'rclone iCloud keine 2FA-Abfrage'
  - 'RcloneView iCloud Drive einrichten'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud Drive „HTTP error 400“ beim Verbinden mit rclone — was Sie versuchen können

:::tip[Kurze Antwort]

- Steht `Invalid Session Token` in der Meldung, prüfen Sie Ihre rclone-Version. rclone hat seine iCloud-Anmeldung in v1.74.0 ersetzt, und die Berichte über diese Meldung stammen von älteren Versionen. Aktualisieren Sie und legen Sie den Remote dann neu an.
- Wenn Sie v1.74 oder neuer nutzen und trotzdem einen 400 erhalten, versuchen Sie es mit einem frischen Remote. Für diesen Fall gibt es keine bestätigte Lösung, deshalb finden Sie hier auch einen Weg auf dem Mac, der die Anmeldung umgeht.
- Bis zu fünf Schritte im Tab Terminal von RcloneView, mit Ihrem iPhone oder einem anderen vertrauenswürdigen Gerät in der Nähe. Jeder Schritt ist kostenlos.

:::

Sie haben auf Ihrem Mac Ihre Apple ID und Ihr Passwort in `rclone config` eingegeben, und statt nach einem 2FA-Code zu fragen, brach rclone mit `HTTP error 400 (400 Bad Request)` ab. Oder der Remote lief einen Monat lang und lässt sich jetzt nicht mehr verbinden. Ihr Passwort kann durchaus stimmen: Einige Betroffene konnten sich weiterhin bei iCloud.com anmelden.

<!-- truncate -->

:::caution[iCloud Drive ist ein experimentelles rclone-Backend]
rclone führt es in Tier 4, „Experimental“ ([rclone-Supportstufen](https://rclone.org/tiers/), Stand Dezember 2026). Es kann ausfallen oder sich ändern, sobald Apple seine Anmeldung ändert. Die folgenden Lösungen beruhen auf dem Changelog und auf Berichten von Nutzern und sind keine Garantie.
:::

## Was „HTTP error 400“ bedeutet

Der Anmeldeserver von Apple hat die Anfrage von rclone abgelehnt, bevor die Anmeldung abgeschlossen war. Deshalb erscheint oft keine 2FA-Abfrage. Der Fehler tritt auf, wenn Sie den Remote mit `rclone config` anlegen oder wenn Sie nach dem Ende der alten Sitzung `rclone config reconnect` ausführen. Zwei Varianten der Meldung sind im Umlauf:

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

Diese Variante füllt einen [Thread mit 60 Beiträgen im rclone-Forum](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019), von Juli 2025 bis Februar 2026, unter macOS, Linux und Windows. Die dort genannten Versionsnummern reichen von v1.70 bis v1.72.

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

Diese hier gekürzte Variante stammt aus dem neueren Anmeldecode. Ein Nutzer [meldete sie im Dezember 2026](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580) mit rclone v1.76.0 auf einem Mac mit Apple-Chip.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| rclone ist älter als v1.74.0 und nutzt die alte Anmeldung | Die Meldung enthält `Invalid Session Token`; `rclone version` zeigt v1.73 oder niedriger | rclone aktualisieren (Schritte 1 und 2) |
| Die gespeicherte Sitzung ist abgelaufen | Der Remote ist etwa einen Monat alt; das Vertrauens-Token gilt 30 Tage | Neu verbinden (Schritt 3) |
| Alte Anmeldedaten sind im Remote zurückgeblieben | Das erneute Verbinden liefert denselben Fehler | Remote neu anlegen (Schritt 4) |
| Apple lehnt die erste Anfrage der neuen Anmeldung ab | `authSRPInit` und `-900007` mit v1.74 oder neuer | Warten und erneut versuchen oder die Anmeldung umgehen (Schritte 4 und 5) |
| App-spezifisches Passwort | Sie haben das Passwort auf Apples Account-Seite für eine einzelne App erzeugt | Verwenden Sie Ihr normales Apple-ID-Passwort. Laut der [rclone-Dokumentation](https://rclone.org/iclouddrive/) werden app-spezifische nicht akzeptiert |

## Schritt für Schritt beheben

### Schritt 1 — Prüfen, welches rclone läuft

1. Sehen Sie in die Fußzeile des RcloneView-Fensters. Sie zeigt das verbundene rclone, zum Beispiel `rclone v1.76.0`.
2. Klicken Sie unten auf den Tab **Terminal** und führen Sie aus:

```
rclone version
```

An beiden Stellen sollte jetzt v1.74.0 oder höher stehen. iCloud Drive gibt es seit v1.69, aber das [rclone-Changelog](https://rclone.org/changelog/) führt „Replace plaintext signin with SRP authentication“ unter v1.74.0 (Mai 2026) auf. Spätere Versionen behoben weitere Probleme: die Freigabe mit Advanced Data Protection in v1.74.3 und gültige 2FA-Codes, die mit einem 409 scheiterten, in v1.75.0.

Weichen die Nummern voneinander ab oder kam der 400 in einer anderen Terminal-App, dann gibt es auf dem Mac ein zweites, möglicherweise älteres rclone.

### Schritt 2 — rclone aktualisieren, falls es älter ist

1. Aktualisieren Sie RcloneView selbst: Tab **Help** → **Check for Updates**. Aktuelle Builds enthalten rclone v1.76.0.
2. Um nur rclone zu aktualisieren, öffnen Sie **Settings** → **Rclone Connections**, klicken bei der eingebetteten Verbindung auf **Self Update** und dann auf **Install Stable**. Die [Anleitung zu Verbindungen](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) zeigt den Bildschirm. Unter Linux lässt sich das mitgelieferte rclone so nicht ersetzen; laden Sie dort stattdessen ein neues RcloneView-Paket herunter.
3. Führen Sie `rclone version` erneut aus.

Jetzt sollten Sie die neue Nummer sehen. Wenn Sie bereits v1.74 oder neuer hatten, fahren Sie mit Schritt 3 fort.

### Schritt 3 — Weg A: einen vorhandenen Remote neu verbinden

Sie legen den Remote zum ersten Mal an? Gehen Sie zu Schritt 4.

1. Öffnen Sie auf Ihrem iPhone Einstellungen > Apple Account > iCloud und aktivieren Sie **Access iCloud Data on the Web** (Zugriff auf iCloud-Daten im Web). rclone braucht das.
2. Führen Sie im Terminal `rclone listremotes` aus, um den genauen Namen des Remotes zu erhalten.
3. Führen Sie dies mit Ihrem Namen und einem Doppelpunkt am Ende aus:

```
rclone config reconnect icloud:
```

4. Geben Sie den Code bei `config_2fa>` ein. Kein Apple-Gerät zur Hand? Geben Sie `sms` ein, um ihn als Textnachricht zu erhalten.

Der Befehl sollte jetzt ohne Fehler enden. Mehrere Nutzer erwähnen ein zweites 2FA-Pop-up auf dem Telefon; bei ihnen funktionierte der erste Code.

### Schritt 4 — Weg B: den Remote neu anlegen

Die rclone-Dokumentation empfiehlt, alte Anmeldedaten zu löschen oder den Remote zu entfernen und neu anzulegen, wenn ein veralteter Zustand zurückbleibt.

1. Öffnen Sie auf dem Tab **Remote** den **Remote Manager** und löschen Sie den iCloud-Remote. Das entfernt die Verbindung, nicht Ihre Dateien.
2. Wenn Sie auf einem Mac über **New Remote** → **iCloud Drive** beginnen, verweist RcloneView 1.7.7 Sie auf die Befehlszeile:

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView unter macOS mit dem Dialog Add iCloud Drive, der meldet, dass iclouddrive nur über die Befehlszeile hinzugefügt werden kann, und die Schaltflächen Use CLI instead und Cancel anbietet" class="img-large img-center" />

3. Führen Sie im Tab **Terminal** `rclone config` aus und geben Sie `n` ein.
4. Geben Sie denselben Namen wie zuvor ein, damit gespeicherte Jobs weiterhin passen. Geben Sie bei `Storage>` den Wert `iclouddrive` ein.
5. Behalten Sie bei `service>` den Wert `drive` bei. Geben Sie Ihre Apple ID ein, antworten Sie mit `y`, um Ihr eigenes Passwort einzutippen, und geben Sie Ihr normales Passwort ein.
6. Beantworten Sie die Frage nach der erweiterten Konfiguration mit `n`, geben Sie den 2FA-Code ein und bestätigen Sie mit `y`. Geben Sie `q` ein, um die Einrichtung zu verlassen.

Jetzt sollten Sie den Remote im **Remote Manager** sehen. Die [iCloud-Drive-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) führt jede Abfrage auf.

Immer noch `-900007`? Lassen Sie es eine Weile ruhen und führen Sie es erneut aus. Bei dem Nutzer aus dem Dezember-Bericht scheiterten zwei Versuche auf demselben Mac an zwei verschiedenen Stellen, ein einzelner Fehlschlag sagt also nicht viel aus.

### Schritt 5 — Weg C: die Anmeldung auf einem Mac umgehen

Ihr Mac hat iCloud Drive bereits im Finder. Wenn Sie Dateien in eine andere Cloud oder auf ein NAS bringen möchten, können Sie das rclone-Backend umgehen:

1. Öffnen Sie im Finder **iCloud Drive** und kopieren Sie den benötigten Ordner in einen normalen Ordner, zum Beispiel `~/icloud-export`. Achten Sie darauf, dass der Mac genug Platz dafür hat.
2. Warten Sie, bis der Finder mit dem Kopieren fertig ist.
3. Öffnen Sie in RcloneView diesen lokalen Ordner in einem Bereich und das Ziel im anderen.
4. Klicken Sie auf dem Tab **Home** auf **Copy**, führen Sie einen **Dry run** aus und klicken Sie dann auf **Run**.

Jetzt sollten Sie im Tab **Transfer** sehen, wie die Dateien ankommen. Wirkt der lokale Ordner leer, blockiert macOS den Zugriff: siehe [Lokale Ordner auf dem Mac nicht sichtbar](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac).

## Workarounds, die nicht mehr helfen

- **`--user-agent` mit einer zufälligen Zeichenfolge.** Nutzer bestätigten das im September 2025. Im November 2025 schrieb die Person, die es gepostet hatte, dass Apple es inzwischen offenbar blockiert, und spätere Antworten stimmen dem zu.
- **rclone aus dem Quellcode bauen.** Das half einigen und anderen nicht, und es galt für Versionen vor der neuen Anmeldung.
- **Skripte, die Cookies aus Ihrem Browser kopieren.** Nutzer berichteten bis Februar 2026 von Erfolgen. Solche Skripte übergeben Ihre aktive iCloud-Sitzung an Code von Dritten; probieren Sie also ein aktuelles rclone, bevor Sie eines in Betracht ziehen.

## Prüfen, ob es behoben ist

1. Führen Sie im Terminal `rclone lsd icloud:` aus. Es sollte Ihre obersten iCloud-Drive-Ordner auflisten.
2. Öffnen Sie den Remote in einem Explorer-Bereich und gehen Sie in zwei oder drei Ordner.
3. Starten Sie den Job, der fehlgeschlagen war. **Job History** sollte **Completed** anzeigen.

Scheitert die Auflistung stattdessen mit `Missing PCS cookies`, ist der 400 gelöst und Sie haben ein anderes Problem: [den PCS-Cookies-Fehler beheben](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview).

<RvCta title="Die iCloud-Anmeldung in einem Fenster testen" subtitle="RcloneView zeigt die rclone-Version in der Fußzeile und führt rclone config im eigenen Terminal aus, sodass Sie iCloud Drive an einem Ort prüfen, neu verbinden und durchsuchen können." bullets={["Integriertes Terminal für rclone config", "rclone-Version in der Fußzeile", "E-Mail-Benachrichtigungen über unser Relay (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vermeiden

- **Planen Sie eine monatliche Anmeldung ein.** Das Vertrauens-Token gilt 30 Tage ([rclone-Dokumentation](https://rclone.org/iclouddrive/), Stand Dezember 2026). Tragen Sie `rclone config reconnect icloud:` in Ihren Kalender ein, bevor es abläuft.
- **Lassen Sie sich benachrichtigen, wenn ein Lauf fehlschlägt.** Wenn Sie iCloud Drive jede Nacht mit Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) kopieren, stoppt eine abgelaufene Sitzung das Backup. E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos; das RcloneView Email Relay (PLUS) braucht keinen Server.

## Immer noch keine Lösung?

1. Öffnen Sie **Settings** → **Embedded Rclone** und aktivieren Sie **Enable rclone Logging**.
2. Setzen Sie **Log level** auf DEBUG und klicken Sie auf **Restart Embedded Rclone**.
3. Öffnen Sie den iCloud-Remote erneut, damit der Fehler aufgezeichnet wird. Bei einem Fehler während der Einrichtung führen Sie im Terminal `rclone config -vv` aus und kopieren die letzten Zeilen.
4. Klicken Sie auf **Open log folder**. Entfernen Sie Apple ID, Cookies und Tokens aus dem Text und posten Sie ihn dann mit Ihrer rclone-Version im [RcloneView-Forum](https://forum.rcloneview.com).

## FAQ

**Sperrt Apple mein Konto?** Die Berichte deuten nicht darauf hin. Nutzer, die es geprüft haben, konnten sich bei iCloud.com anmelden, während rclone abgewiesen wurde.

**Ich bekomme HTTP error 302 mit `iCloud.com.cn`. Ist das dasselbe?** Nein. Diese Antwort betrifft Konten in Festlandchina. Im Oktober 2025 bestätigte ein Freiwilliger im Forum, dass rclone sie nicht unterstützte.

## Was kostenlos ist und was PLUS braucht

- Tab Terminal, Remote Manager und rclone-Updates: kostenlos.
- Copy-Jobs, Dry Run und Job History: kostenlos.
- E-Mail-Benachrichtigungen mit eigenem SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Sobald `rclone lsd icloud:` Ihre Ordner auflistet, legen Sie eine zweite Kopie an, solange die Sitzung frisch ist: [iCloud Drive zu Google Drive migrieren](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone-Changelog](https://rclone.org/changelog/) · [rclone-Forum: iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [rclone-Forum: Anmeldung scheitert mit v1.76.0](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**Verwandte Anleitungen:**

- [iCloud Drive (Verbindung über die CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Das Terminal in RcloneView verwenden](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud „Missing PCS cookies from the request“ (HTTP 423) — Lösung](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [iCloud Drive zu Google Drive migrieren](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
