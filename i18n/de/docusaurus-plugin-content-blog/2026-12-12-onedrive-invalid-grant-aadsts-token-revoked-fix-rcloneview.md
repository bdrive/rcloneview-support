---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\" (AADSTS50173 / Token widerrufen) — neu verbinden und Wiederholung verhindern"
authors:
  - alex
description: "OneDrive \"invalid_grant\" AADSTS50173 in rclone und RcloneView beheben: warum Microsoft das Token widerruft, wie Sie das Remote neu anmelden und eine Wiederholung verhindern."
keywords:
  - 'OneDrive "invalid_grant" (AADSTS50173 / Token widerrufen) - neu verbinden und Wiederholung verhindern'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive Aktualisierungstoken nach Passwortänderung widerrufen rclone
  - OneDrive Token läuft nach 90 Tagen ab rclone
  - OneDrive for Business Token wird ständig widerrufen
  - OneDrive-Remote in RcloneView neu verbinden
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant" (AADSTS50173 / Token widerrufen) — neu verbinden und Wiederholung verhindern

:::tip[Kurze Antwort]

- Microsoft hat das Aktualisierungstoken (Refresh Token) des Remotes widerrufen, meist weil Ihr Passwort geändert wurde oder ein Administrator Ihre Sitzungen widerrufen hat. Melden Sie das OneDrive-Remote erneut an; rclone kann ein widerrufenes Token nicht selbst erneuern.
- Vier Schritte: Fehler bestätigen, Ursache finden, über **Edit Remote** neu anmelden und den Job erneut ausführen. Kein Terminal nötig.
- Die erneute Anmeldung, Job History und E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos. Geplante Läufe (PLUS) und das RcloneView Email Relay (PLUS) sind in der 14-tägigen kostenlosen Testversion enthalten.

:::

Ihr nächtliches OneDrive-for-Business-Backup lief monatelang. Dann ist der Job eines Morgens fehlgeschlagen, das Remote öffnet sich nicht, und das Protokoll zeigt `invalid_grant` mit `AADSTS50173`. Sie beheben es, und zwei Wochen später passiert es wieder. Hier erfahren Sie, was Microsoft Ihnen mitteilt und wie die Lösung dauerhaft hält.

<!-- truncate -->

## Was „invalid_grant“ (AADSTS50173) bedeutet

rclone meldet sich per OAuth bei OneDrive an. Microsoft stellt ein kurzlebiges Zugriffstoken und ein länger gültiges Aktualisierungstoken aus, und rclone tauscht das Aktualisierungstoken im Hintergrund gegen neue Zugriffstoken. `invalid_grant` ist Microsofts Antwort, wenn dieses Aktualisierungstoken nicht mehr akzeptiert wird. Die vollständige Meldung lautet:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

Microsofts Fehlerreferenz führt diesen Text für AADSTS50173 auf ([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes), Stand Dezember 2026). Die Seite zu Aktualisierungstoken erklärt, wann Token widerrufen werden: bei einer Passwortänderung durch den Benutzer, einer Self-Service-Kennwortzurücksetzung, einer Kennwortzurücksetzung durch einen Administrator oder wenn ein Administrator oder Benutzer alle Aktualisierungstoken widerruft ([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens), Stand Dezember 2026). rclone kann das nicht umgehen: Das Remote muss sich erneut im Browser anmelden.

In RcloneView sehen Sie das als Job mit dem Status **Errored** in Job History, als Microsoft-Meldung im Tab **Log** und als Remote, das im Explorer keine Ordner mehr anzeigt. In der Ausgabe von rclone selbst erscheint es oft als `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Sie haben Ihr Microsoft-Passwort geändert oder zurückgesetzt | Die Fehler begannen direkt nach der Änderung; die Meldung erwähnt „changed or reset their password“ | Nach jeder Passwortänderung neu anmelden (Schritt 3) |
| Ein Administrator hat Ihre Sitzungen widerrufen oder Ihr Passwort zurückgesetzt | Fragen Sie die IT; im Microsoft Entra Admin Center ist das **Revoke sessions** bei Ihrem Benutzer | Neu anmelden (Schritt 3); bei der IT nachfragen, ob es einmalig war |
| Das Remote wurde 90 Tage nicht genutzt | Job History zeigt seit etwa drei Monaten keinen erfolgreichen Lauf | Neu anmelden (Schritt 3); das Remote mindestens monatlich nutzen |
| Ihre Organisation verlangt neu MFA | Die Meldung nennt `AADSTS50076` und erwähnt die mehrstufige Authentifizierung | Neu anmelden (Schritt 3) und MFA im Browser abschließen |
| Ihrer eigenen App-Registrierung fehlt `offline_access` | Sie haben **client_id** gesetzt; das Remote schlägt etwa eine Stunde nach jeder Anmeldung fehl | `offline_access` zu den API-Berechtigungen der App hinzufügen, dann neu anmelden |

Die 90-Tage-Regel stammt aus der [OneDrive-Dokumentation von rclone](https://rclone.org/onedrive/) („If you don't use rclone for 90 days the refresh token will expire“), die auch den MFA-Fall `AADSTS50076` beschreibt. Die Berechtigungsliste für Ihre eigene App, einschließlich `offline_access`, steht auf derselben Seite. Microsoft erklärt, warum das wichtig ist: Eine App muss den Bereich `offline_access` anfordern, um Aktualisierungstoken zu erhalten, und ein Zugriffstoken allein ist etwa eine Stunde gültig ([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc), Stand Dezember 2026). Im rclone-Forum erlebte ein Nutzer mit Universitäts-OneDrive fast täglich einen Token-Widerruf; der Autor von rclone verwies auf den AADSTS50173-Text und schlug vor, die Universität nach ihrer Token-Richtlinie zu fragen ([Forenthread](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479)). Ein anderer Nutzer berichtete das Muster des Ausfalls nach einer Stunde mit einer selbst registrierten App ([Forenthread](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582)).

## Schritt für Schritt beheben

### Schritt 1 — Bestätigen, dass es das Token ist und nicht das Netzwerk

1. Klicken Sie im **Job Manager** auf das **History**-Symbol neben dem fehlgeschlagenen Job ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Prüfen Sie, dass der Lauf **Errored** zeigt.
3. Öffnen Sie unten den Tab **Log** und suchen Sie nach `invalid_grant` und einem `AADSTS`-Code.

Sie sollten nun den Code kennen: `AADSTS50173` (widerrufen) oder `AADSTS50076` (MFA). Beide behebt eine erneute Anmeldung. Ein Timeout oder DNS-Fehler bedeutet dagegen ein Netzwerkproblem, nicht dieses.

### Schritt 2 — Die Ursache finden, bevor Sie es beheben

1. Überlegen Sie: Haben Sie kurz vor dem ersten Fehler Ihr Microsoft-Passwort geändert, oder hat die IT es zurückgesetzt?
2. Wenn Sie eine eigene **client_id** gesetzt haben, prüfen Sie, ob die Fehler etwa eine Stunde nach jeder Anmeldung beginnen. Falls ja, öffnen Sie Ihre App-Registrierung in Microsoft Entra, gehen Sie zu **API permissions** und fügen Sie `offline_access` hinzu (Microsoft Graph, delegiert).
3. Trifft beides nicht zu und es passiert immer wieder, fragen Sie die IT, ob eine Richtlinie Sitzungen Ihres Kontos widerruft.

Sie sollten nun wissen, ob eine erneute Anmeldung genügt oder ob zuerst die App-Registrierung oder die IT etwas ändern muss.

### Schritt 3 — Das Remote erneut anmelden

1. Klicken Sie im Tab **Remote** auf **Remote Manager** und dann auf **Edit** auf der Karte des OneDrive-Remotes. Sie können auch auf das **gear icon** eines Explorer-Bereichs klicken, der das Remote anzeigt ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)).
2. Wenn Sie eine eigene App verwenden, klicken Sie auf **Show advanced options** und prüfen Sie, dass **client_id** und **client_secret** noch Ihre Werte enthalten.
3. Klicken Sie auf **Save**. Ihr Browser öffnet die Anmeldeseite von Microsoft.
4. Melden Sie sich mit dem Konto an, dem dieses OneDrive gehört, mit Ihrem neuen Passwort, und schließen Sie MFA ab, falls gefragt.
5. Wenn der Browser die Erfolgsseite von rclone zeigt, schließen Sie den Tab und kehren Sie zu RcloneView zurück.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="RcloneView-Dialog Add Microsoft OneDrive unter macOS mit geöffneten erweiterten Optionen: das Feld client_id mit dem Hinweis Leave blank normally, client_secret, token, auth_url, token_url, client_credentials auf false, region global und Hide advanced options" class="img-large img-center" />

Das oben beim Hinzufügen eines Remotes gezeigte OneDrive-Formular hat in **Edit Remote** dieselben erweiterten Felder. Mit der Standard-App von rclone lassen Sie **client_id** leer.

Sie sollten die Ordner des Remotes nun wieder im Explorer sehen. Schlägt das Remote weiterhin fehl, löschen Sie es im **Remote Manager** und fügen Sie es mit demselben Namen erneut hinzu (**+ New Remote** → **Microsoft OneDrive** → **Add Remote**), damit gespeicherte Jobs, die diesen Remote-Namen nutzen, weiter funktionieren.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="RcloneView-Formular Add Microsoft OneDrive unter macOS mit dem Feld Remote name auf Work OneDrive, Launch CLI Terminal, Show advanced options sowie den Schaltflächen Cancel und Add Remote" class="img-large img-center" />

Lieber die Befehlszeile? Der Tab **Terminal** führt rclone direkt aus, daher bewirkt `rclone config reconnect WorkOneDrive:` (mit Ihrem Remote-Namen) dasselbe ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

### Schritt 4 — Den fehlgeschlagenen Job erneut ausführen

1. Wählen Sie im **Job Manager** den Job aus und klicken Sie auf **Run**.
2. Beobachten Sie den Tab **Transfer**, bis er fertig ist.

Sie sollten nun einen neuen Lauf mit dem Status **Completed** im Verlauf des Jobs sehen. Vor dem Fehler kopierte Dateien werden übersprungen, die Wiederholung überträgt also nur, was fehlte.

## Bestätigen, dass es behoben ist

1. Durchsuchen Sie zwei oder drei Ordner des Remotes im Explorer.
2. Prüfen Sie, dass der letzte Lauf in Job History **Completed** zeigt.
3. Wenn Sie in Schritt 2 `offline_access` hinzugefügt haben, warten Sie mehr als eine Stunde und öffnen Sie das Remote erneut. Es sollte ohne neue Anmeldung weiterhin laden.

<RvCta title="OneDrive per Formular neu verbinden" subtitle="RcloneView startet die Microsoft-Anmeldung aus Edit Remote neu und zeigt fehlgeschlagene Läufe in Job History, sodass ein widerrufenes Token ohne rclone-config-Eingaben erkannt und behoben wird." bullets={["Neu anmelden über Edit Remote", "Errored-Läufe in Job History", "E-Mail-Benachrichtigungen mit eigenem SMTP"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Machen Sie Passwortänderungen zur Erinnerung.** Jede Änderung oder Zurücksetzung des Passworts widerruft das Token. Melden Sie das Remote am selben Tag neu an.
- **Nutzen Sie das Remote mindestens monatlich.** Ein Remote, das 90 Tage ungenutzt bleibt, verliert sein Aktualisierungstoken. Job Scheduling (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) führt das Backup jede Nacht aus und hält so auch das Token in Gebrauch. Geplante Jobs laufen aus dem Hauptfenster von RcloneView, lassen Sie die App also laufen (sie kann im System Tray bleiben).
- **Lassen Sie sich über fehlgeschlagene Läufe informieren.** Aktivieren Sie unter Settings → **Interfaces & Notifications** → **Email notifications** die Option **Send email when job completes**, lassen Sie **Email Service Type** auf **Own SMTP Server** (kostenlos) und fügen Sie Ihre Adresse unter **Notification recipients** hinzu. Kein SMTP-Server? Das RcloneView Email Relay (PLUS) sendet die E-Mail ohne einen. E-Mails für geplante Läufe benötigen Job Scheduling.
- **Eigene App? Behalten Sie `offline_access`.** Ohne diese Berechtigung gibt es kein Aktualisierungstoken, und das Remote schlägt jede Stunde fehl.

## Immer noch Probleme?

Sammeln Sie ein Protokoll und bitten Sie um Hilfe:

1. Öffnen Sie Settings → **Embedded Rclone** und aktivieren Sie **Enable rclone Logging**.
2. Setzen Sie **Log level** auf DEBUG.
3. Klicken Sie auf **Restart Embedded Rclone**.
4. Führen Sie den fehlschlagenden Job erneut aus.
5. Klicken Sie auf **Open log folder**, um die Datei zu finden, und senden Sie sie mit entfernten Token und Passwörtern an rcloneview@bdrive.com oder posten Sie sie im [RcloneView-Forum](https://forum.rcloneview.com).

## FAQ

**Verursacht das Kopieren meiner rclone.conf auf einen zweiten Computer dieses Problem?** Nicht für sich allein. Laut Microsoft ersetzen sich Aktualisierungstoken bei jeder Verwendung selbst, und alte Token werden bei der Verwendung nicht widerrufen ([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)). Widerrufe kommen von den oben genannten Passwort- und Administratorereignissen.

**Verliere ich Dateien oder Job-Einstellungen?** Nein. Die erneute Anmeldung ersetzt nur das Token. Ihre Dateien bleiben in OneDrive, und Ihre Jobs verweisen weiterhin auf denselben Remote-Namen.

## Was kostenlos ist und was PLUS braucht

- Edit Remote, Remote Manager und die erneute Anmeldung: kostenlos.
- Job History, der Tab Log und der Tab Terminal: kostenlos.
- E-Mail-Benachrichtigungen mit eigenem SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Richten Sie die E-Mail-Benachrichtigung jetzt ein, damit der nächste widerrufene Token noch am selben Morgen in Ihrem Posteingang landet: [E-Mail-Benachrichtigungen per SMTP für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Microsoft Entra-Fehlercodes für Authentifizierung und Autorisierung](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Aktualisierungstoken in der Microsoft Identity Platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Bereiche und Berechtigungen in der Microsoft Identity Platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**Verwandte Anleitungen:**

- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [E-Mail-Benachrichtigungen per SMTP für Jobs](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [OneDrive-Drosselungsfehler 429 beheben](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
