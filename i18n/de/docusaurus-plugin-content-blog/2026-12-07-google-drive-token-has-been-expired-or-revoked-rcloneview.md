---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — warum Tokens nach 7 Tagen ablaufen und die Lösung"
authors:
  - morgan
description: "Google Drive \"Token has been expired or revoked\" in rclone und RcloneView beheben: warum eine OAuth-App im Status Testing nach 7 Tagen abläuft und wie Sie sie veröffentlichen und sich neu anmelden."
keywords:
  - 'Google Drive "Token has been expired or revoked" - warum Tokens nach 7 Tagen ablaufen und die Lösung'
  - '"Token has been expired or revoked" rclone'
  - rclone Google Drive Token läuft alle 7 Tage ab
  - rclone invalid_grant Google Drive
  - Google OAuth-App Veröffentlichungsstatus Testing
  - Google Cloud OAuth-App für rclone veröffentlichen
  - rclone config reconnect Google Drive
  - rclone eigene Client-ID Token abgelaufen
  - Google Drive Remote neu anmelden RcloneView
  - rclone Google Drive Refresh-Token widerrufen
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — warum Tokens nach 7 Tagen ablaufen und die Lösung

:::tip[Kurze Antwort]

- Wenn Sie eine eigene Google-Drive-Client-ID erstellt und die OAuth-App im Status **Testing** gelassen haben, lässt Google deren Anmeldung nach 7 Tagen ablaufen. Veröffentlichen Sie die App in der Google Cloud Console und melden Sie das Remote dann neu an.
- Fünf Schritte: Remote prüfen, Veröffentlichungsstatus prüfen, veröffentlichen (oder eine wöchentliche Neuanmeldung in Kauf nehmen) und über **Edit Remote** neu anmelden. Kein Terminal nötig.
- Die Neuanmeldung, der Client-ID-Hinweis und E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos. Geplante Jobs (PLUS) und das RcloneView Email Relay (PLUS) sind in der 14-tägigen kostenlosen Testversion enthalten.

:::

Sie sind dem Rat gefolgt, haben eine eigene Google-Drive-Client-ID für rclone erstellt, und alles lief. Eine Woche später schlägt die nächtliche Kopie fehl, `rclone lsd` bricht mit einem Fehler ab, und im Log steht `Token has been expired or revoked`. Sie haben nichts geändert – warum ist das Token abgelaufen, und wie verhindern Sie, dass es jeden Montag wieder passiert?

<!-- truncate -->

## Was "Token has been expired or revoked" bedeutet

rclone meldet sich per OAuth bei Google Drive an. Google stellt ein kurzlebiges Access-Token und ein langlebiges Refresh-Token aus, und rclone tauscht das Refresh-Token im Hintergrund gegen neue Access-Tokens. Dieser Fehler ist Googles Antwort, wenn das Refresh-Token nicht mehr gültig ist. rclone kann das nicht selbst beheben: Das Remote muss sich im Browser neu anmelden.

Das 7-Tage-Muster hat eine gut dokumentierte Ursache. Laut Googles OAuth-Dokumentation erhält ein Projekt „mit einem OAuth-Zustimmungsbildschirm für den externen Nutzertyp und dem Veröffentlichungsstatus 'Testing' ein Refresh-Token, das nach 7 Tagen abläuft“ ([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration), Stand Dezember 2026). Die Drive-Dokumentation von rclone sagt es deutlich: Im Status Testing „laufen alle Berechtigungen nach einer Woche ab“ ([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)).

In RcloneView sehen Sie das als Job, der in der Job History mit dem Status **Errored** endet, und als Google-Meldung im Tab **Log**. Dasselbe Remote lädt auch im Explorer nicht mehr.

## Ursachen und Lösungen

| Ursache | So prüfen Sie es | Lösung |
|---|---|---|
| Die OAuth-App Ihrer eigenen Client-ID ist **External** und noch im Status **Testing** | Google Cloud Console → **Audience** zeigt **Publishing status** Testing; der Fehler tritt etwa eine Woche nach der letzten Anmeldung auf | App veröffentlichen (Schritt 3), dann neu anmelden (Schritt 5) |
| Sie haben der App den Zugriff in Ihrem Google-Konto entzogen | Die App steht nicht mehr in der Liste der Drittanbieter-Apps mit Zugriff auf Ihr Google-Konto | Neu anmelden (Schritt 5) |
| Das Remote wurde sechs Monate nicht genutzt | Die Job History zeigt seit Monaten keinen erfolgreichen Lauf | Neu anmelden (Schritt 5) |
| Mehr als 100 Anmeldungen eines Google-Kontos mit einer Client-ID | Sie haben dasselbe Konto auf vielen PCs oder Remotes angemeldet; Google verwirft das älteste Token ohne Warnung | Auf dem fehlgeschlagenen Rechner neu anmelden und ein Remote wiederverwenden, statt neue anzulegen |
| Ein Google-Workspace-Administrator hat den Zugriff eingeschränkt | Die Browser-Anmeldung stoppt mit `admin_policy_enforced` | Den Administrator bitten, die App zuzulassen; auf Ihrer Seite lässt sich das nicht umgehen |

Die Sechs-Monats- und die 100-Token-Regel stammen von derselben [Google-Seite](https://developers.google.com/identity/protocols/oauth2#expiration); der Administrator-Fall wird im rclone-Forum-Thread [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080) beschrieben.

## Schritt für Schritt beheben

### Schritt 1 — Prüfen, welche Client-ID das Remote verwendet

1. Klicken Sie im Tab **Remote** auf **Remote Manager**.
2. Klicken Sie auf der Karte des Google-Drive-Remotes auf **Edit** (oder auf das **gear icon** des Explorer-Bereichs, der das Remote anzeigt). Siehe [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings).
3. Klicken Sie auf **Show advanced options** und sehen Sie sich **client_id** an.

Sie sehen jetzt eine von zwei Varianten. Ein Hinweis, dass die gemeinsame Client-ID von rclone langsam sein oder 403 liefern kann, mit dem Link **How to create your own client ID**, bedeutet, dass `client_id` leer ist. Dann ist die 7-Tage-Testing-Regel nicht Ihre Ursache: Gehen Sie die anderen Zeilen der Tabelle durch und dann zu Schritt 5. Enthält `client_id` einen Wert, der auf `.apps.googleusercontent.com` endet, fahren Sie mit Schritt 2 fort.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView-Dialog Add Google Drive unter Windows im Dunkelmodus mit dem Hinweis zur gemeinsamen Client-ID von rclone, dem Link How to create your own client ID und dem Remote-Namen Team Drive" class="img-large img-center" />

Derselbe Hinweis erscheint in **Add Google Drive** (oben) und in **Edit Remote**, sobald `client_id` leer ist.

### Schritt 2 — Veröffentlichungsstatus in Google Cloud prüfen

1. Öffnen Sie die [Google Cloud Console](https://console.cloud.google.com/) und wählen Sie das Projekt mit Ihrer Client-ID.
2. Klicken Sie im linken Bereich auf **Audience**.

Sie sehen jetzt **Publishing status**. **Testing** mit Ihrem Konto unter **Test users** bestätigt den 7-Tage-Ablauf. Ist der Nutzertyp **Internal** (Google Workspace), gibt es keinen Veröffentlichungsstatus, und diese Ursache trifft nicht zu.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Google-Cloud-Seite Audience mit Publishing status Testing, ausgegrautem Publish-app-Button und dem Bereich Add users mit einem Testnutzer" class="img-large img-center" />

### Schritt 3 — Weg A: die App veröffentlichen

1. Klicken Sie auf der Seite **Audience** auf **Publish app** und bestätigen Sie.
2. Ist **Publish app** ausgegraut ("To publish your app, you must complete your configuration on the Branding page"), öffnen Sie **Branding**, tragen Startseite der Anwendung, Link zur Datenschutzerklärung und eine autorisierte Domain ein, speichern und kehren zu **Audience** zurück.

Sie sehen jetzt **Publishing status** In production. Für die private Nutzung mit unter 100 Nutzern ist eine Google-App-Überprüfung meist nicht nötig; bei der Anmeldung erscheint eine Warnung "unverified app", die Sie akzeptieren können ([Drive-Dokumentation von rclone](https://rclone.org/drive/#making-your-own-client-id)). Ihr vorhandenes Token wurde im Status Testing ausgestellt – melden Sie sich daher in Schritt 5 neu an, um eins ohne 7-Tage-Grenze zu erhalten.

### Schritt 4 — Weg B: in Testing bleiben und wöchentlich anmelden

Wenn Sie die Branding-Seite nicht ausfüllen können, lassen Sie die App in **Testing** und wiederholen Sie Schritt 5 etwa einmal pro Woche. Im rclone-Forum riet ein Nutzer, als die Branding-Prüfungen die Veröffentlichung blockierten, in Testing zu bleiben und das eigene Konto unter **Test users** einzutragen ([Forum-Thread](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)).

Jetzt kennen Sie Ihren Rhythmus: Weg A einmal, Weg B jede Woche.

### Schritt 5 — Das Remote neu anmelden

1. Öffnen Sie erneut **Edit Remote** für das Google-Drive-Remote (Schritt 1).
2. Klicken Sie auf **Save**. Ihr Browser öffnet die Google-Anmeldeseite.
3. Melden Sie sich mit dem Google-Konto an, dem das Drive gehört. Wenn Sie **External** gewählt haben, muss es unter **Test users** stehen.
4. Zeigt Google die Warnung "unverified app", klicken Sie auf **Advanced** und dann auf **Go to rclone (unsafe)** (Google zeigt hier Ihren eigenen App-Namen).
5. Wenn der Browser die Erfolgsseite von rclone anzeigt, schließen Sie den Tab und kehren zu RcloneView zurück.

Die Ordner des Remotes laden jetzt wieder im Explorer. Schlägt das Remote weiterhin fehl, fügen Sie ein neues Google-Drive-Remote mit derselben Client-ID und demselben Secret hinzu und löschen das alte im **Remote Manager**, wie im [Leitfaden zur eigenen Client-ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) beschrieben.

Lieber die Kommandozeile? Der Tab **Terminal** führt rclone direkt aus, daher erledigt `rclone config reconnect gdrive:` (mit Ihrem Remote-Namen) dieselbe Neuanmeldung ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

## Prüfen, ob es behoben ist

1. Öffnen Sie das Remote in einem Explorer-Bereich und durchsuchen Sie zwei oder drei Ordner.
2. Führen Sie den fehlgeschlagenen Job aus. In der Job History sollte der neue Lauf **Completed** zeigen.
3. Wenn Sie in Schritt 3 veröffentlicht haben, kommt der eigentliche Test nächste Woche: Der Job läuft über Tag 7 hinaus ohne erneute Anmeldung weiter.

<RvCta title="Google Drive per Formular neu anmelden" subtitle="RcloneView markiert Google-Drive-Remotes ohne eigene Client-ID und startet die Google-Anmeldung aus Edit Remote neu, ohne rclone-config-Abfragen." bullets={["Hinweis bei Remotes mit leerer client_id", "Job History markiert fehlgeschlagene Läufe als Errored", "Geplante Läufe mit E-Mail-Benachrichtigung (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Beim nächsten Mal vorbeugen

- **Veröffentlichen Sie die App** (Schritt 3). Das beseitigt den wöchentlichen Ablauf an der Quelle.
- **Noch am selben Tag Bescheid wissen.** E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server sind kostenlos und senden eine E-Mail, wenn ein Job endet – ein fehlgeschlagener Lauf landet so in Ihrem Posteingang statt erst eine Woche später aufzufallen. Kein SMTP-Server? Das RcloneView Email Relay (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) sendet die E-Mail ohne einen.
- **Nach Zeitplan ausführen.** Job Scheduling (PLUS) führt die Sicherung jede Nacht aus; E-Mails für geplante Läufe setzen es voraus. Remote Control (PLUS) kann den Jobstatus stattdessen in Slack, Discord oder Telegram posten.

Nutzen Sie die gemeinsame Client-ID? Der Autor von rclone berichtete am 26. November 2026, dass Google die integrierte Client-ID von rclone beibehält, sie aber ab dem 1. April 2027 stark drosselt ([rclone-Forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)). Eine eigene, veröffentlichte Client-ID löst beide Probleme.

## Immer noch Probleme?

Sammeln Sie ein Log und bitten Sie um Hilfe:

1. Öffnen Sie Settings → **Embedded Rclone** und aktivieren Sie **Enable rclone Logging**.
2. Setzen Sie **Log level** auf DEBUG.
3. Klicken Sie auf **Restart Embedded Rclone**.
4. Führen Sie den fehlgeschlagenen Job erneut aus.
5. Klicken Sie auf **Open log folder**, um die Datei zu finden, und senden Sie sie an rcloneview@bdrive.com oder posten Sie sie (ohne Geheimnisse) im [RcloneView-Forum](https://forum.rcloneview.com).

## FAQ

**Sind meine verschlüsselten Daten verloren, wenn das Token unter einem Crypt-Remote abgelaufen ist?** Nein. Das Crypt-Remote umhüllt das Google-Drive-Remote; sobald sich das Drive-Remote neu angemeldet hat, funktioniert die Crypt-Ansicht mit denselben Passwörtern.

**Funktioniert die Lösung mit einem Konto im Google-Programm für den erweiterten Schutz (Advanced Protection)?** Vielleicht nicht. Ein Nutzer im rclone-Forum berichtete, dass Advanced Protection eine nicht überprüfte Client-ID sowohl in Testing als auch in Produktion mit `Error 400: policy_enforced` blockierte ([Bericht](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

## Was kostenlos ist und was PLUS braucht

- Edit Remote, die Neuanmeldung und der Hinweis zur gemeinsamen Client-ID: kostenlos.
- Job History, der Tab Log und der Tab Terminal: kostenlos.
- E-Mail-Benachrichtigungen über Ihren eigenen SMTP-Server: kostenlos. RcloneView Email Relay: PLUS.
- Job Scheduling und Remote Control (Slack, Discord, Telegram): PLUS.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn Sie noch keine eigene Client-ID erstellt haben oder sie als veröffentlichte App neu anlegen möchten, folgen Sie Schritt für Schritt [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [rclone-Forum: Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Verwandte Anleitungen:**

- [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Remote-Speicher in RcloneView hinzufügen und verwalten](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Eigene Google-Drive-Client-ID für rclone erstellen — Schritt für Schritt](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [E-Mail-SMTP-Jobbenachrichtigungen — immer über den Sync-Status informiert](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
