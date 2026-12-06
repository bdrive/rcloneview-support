---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "Google Drive mit rclone langsam oder 403? Wahrscheinlich liegt es an Ihrer Client-ID — Lösung für Plex und Jellyfin"
authors:
  - tayson
description: "Google Drive mit rclone unter Plex oder Jellyfin langsam oder 403? Unterscheiden Sie die zwei 403-Ursachen, setzen Sie in RcloneView Ihre eigene Client-ID und binden Sie für Streaming neu ein."
keywords:
  - "Google Drive mit rclone langsam oder 403"
  - rclone gemeinsame Client-ID langsam
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded Google Drive Upload
  - Plex Google Drive rclone Mount langsam
  - Jellyfin Google Drive rclone 403
  - rclone eigene client_id Google Drive
  - RcloneView Media streaming Mount
  - Google Drive Upload-Limit 750 GB pro Tag
  - RcloneView Google Drive Client-ID
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive mit rclone langsam oder 403? Wahrscheinlich liegt es an Ihrer Client-ID — Lösung für Plex und Jellyfin

:::tip[Kurze Antwort]

- Wenn Ordnerlisten kriechen oder mit 403 fehlschlagen, während Plex oder Jellyfin ein eingebundenes Google Drive scannt, nutzt das Remote mit ziemlicher Sicherheit die gemeinsame Client-ID von rclone. Tragen Sie Ihre eigene `client_id` und Ihr `client_secret` ein, melden Sie sich neu an und binden Sie neu ein.
- 5 Schritte, kein Terminal: einer in der Google Cloud Console, vier in RcloneView 1.7 oder neuer.
- Ein 403, das nur bei großen Uploads auftritt (`userRateLimitExceeded` oder das Limit von 750 GB pro Tag), ist ein anderes Limit; Ihre eigene Client-ID hebt es nicht auf.
- Der Client-ID-Hinweis, Edit Remote und das Einbinden (einschließlich **Media streaming**) sind kostenlos. Auto mount (PLUS) bindet das Laufwerk nach einem Neustart wieder ein.

:::

Ihre Filmbibliothek liegt in Google Drive, mit rclone eingebunden, damit Plex oder Jellyfin sie lesen kann. In letzter Zeit dauert ein Bibliotheksscan ewig, Poster laden eins nach dem anderen, und im Serverprotokoll stehen 403-Fehler. Bevor Sie an den Cache-Einstellungen drehen, prüfen Sie, mit welcher Client-ID sich dieses Remote anmeldet.

<!-- truncate -->

## Bevor Sie beginnen

- RcloneView 1.7 oder neuer unter Windows, macOS oder Linux, mit bereits hinzugefügtem Google-Drive-Remote.
- Ein Google-Konto für die Google Cloud Console. Es muss nicht der Eigentümer des Drive sein.
- Halten Sie den Plex- oder Jellyfin-Scan während der Arbeit an: Das Remote muss sich erneut bei Google anmelden, und in Schritt 5 binden Sie die Bibliothek neu ein.
- Mounts unter Windows benötigen WinFsp; unter Linux FUSE (fuse3 empfohlen).

## Schritt 1 — Herausfinden, welches 403 Sie haben

Google Drive gibt 403 für zwei verschiedene Limits zurück. Googles [Fehlerreferenz](https://developers.google.com/workspace/drive/api/guides/handle-errors) (Stand Dezember 2026) unterscheidet sie: `rateLimitExceeded` bedeutet, dass das Ratenlimit des *Projekts* erreicht wurde, und `userRateLimitExceeded`, dass ein Limit *pro Benutzer* erreicht wurde.

| Wann es auftritt | Wahrscheinliche Ursache | Hilft Ihre eigene Client-ID? |
|---|---|---|
| Verbinden, Ordner auflisten, Bibliotheksscan, Mount öffnen | Das Remote nutzt die gemeinsame Client-ID von rclone, deren „Projekt“-Kontingent sich alle rclone-Nutzer teilen, die `client_id` leer gelassen haben | Ja |
| Hochladen eines großen Stapels neuer Medien | `userRateLimitExceeded` oder Googles Upload-Limit von 750 GB pro Tag für Ihr Konto | Nein — warten und erneut ausführen |

So prüfen Sie das Remote:

1. Klicken Sie auf der Registerkarte **Remote** auf **Remote Manager** und dann auf **Edit** auf der Karte des Google-Drive-Remotes.
2. Sehen Sie oben in den Dialog. Ein Hinweis besagt, dass das Remote die gemeinsame Client-ID von rclone nutzt, die langsam sein oder 403 zurückgeben kann, mit dem Link **How to create your own client ID**.

Jetzt wissen Sie, welcher Fall vorliegt. Hinweis vorhanden und Probleme bei Scans: weiter mit Schritt 2. Kein Hinweis und Fehler nur beim Hochladen: springen Sie zu „Wenn es fehlschlägt“.

Derselbe Hinweis erscheint im Dialog **Add Google Drive**, wenn Sie ein Google-Drive-Remote ohne Client-ID anlegen:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="RcloneView-Dialog Add Google Drive unter Windows mit dem Hinweis, dass das Remote die gemeinsame Client-ID von rclone nutzt, dem Link How to create your own client ID und dem Remote-Namen Team Drive" class="img-large img-center" />

Warum das gerade jetzt wichtig ist: Laut rclones [Dokumentation](https://rclone.org/drive/#making-your-own-client-id) wird die gemeinsame Client-ID abgeschafft, und am 26. November 2026 berichtete rclones Autor [im rclone-Forum](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28), dass Google sie stattdessen ab dem 1. April 2027 stark drosseln wird. Ein Medienserver, der Tausende Ordner scannt, spürt das zuerst.

## Schritt 2 — Eine Client-ID in der Google Cloud Console erstellen

Die vollständige Anleitung mit Screenshots finden Sie in unserem Leitfaden [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). Die Kurzfassung mit den Bezeichnungen der Console, Stand Dezember 2026:

1. Erstellen Sie in der [Google Cloud Console](https://console.cloud.google.com/) ein Projekt und aktivieren Sie die **Google Drive API**.
2. Klicken Sie unter **APIs & Services** › **Credentials** auf **Configure consent screen** und dann auf **Get started**. Geben Sie einen **App name** ein, wählen Sie unter **Audience** **External** und klicken Sie auf **Create**.
3. Klicken Sie unter **Data Access** auf **Add or remove scopes** und fügen Sie `https://www.googleapis.com/auth/docs`, `https://www.googleapis.com/auth/drive` und `https://www.googleapis.com/auth/drive.metadata.readonly` hinzu. Klicken Sie auf **Save**.
4. Fügen Sie unter **Audience** das Google-Konto, dem das Drive gehört, als Testnutzer hinzu.
5. Erstellen Sie unter **Clients** einen Client mit dem **Application type** **Desktop app**. Kopieren Sie **Client ID** und **Client secret**, bevor Sie auf **OK** klicken: Das Secret lässt sich später nicht mehr anzeigen.

Jetzt sollten beide Werte an einem sicheren Ort gespeichert sein.

Ein Medienserver läuft unbeaufsichtigt, achten Sie also auf den Veröffentlichungsstatus. Laut [rclones Dokumentation](https://rclone.org/drive/#making-your-own-client-id) (Stand Dezember 2026) laufen bei einer App im Status **Testing** die Anmeldeberechtigungen nach einer Woche ab. Für einen Server, der monatelang lesen soll, veröffentlichen Sie die App oder planen Sie, sich wöchentlich neu anzumelden.

## Schritt 3 — Die Client-ID in das Remote einfügen

1. Öffnen Sie **Remote Manager** und klicken Sie erneut auf **Edit** beim Remote.
2. Klicken Sie auf **Show advanced options**.
3. Fügen Sie die Client-ID in **client_id** und das Secret in **client_secret** ein.
4. Klicken Sie auf **Save**.

Der Hinweis zur gemeinsamen Client-ID verschwindet, sobald **client_id** einen Wert hat. RcloneView schreibt beide Werte in Ihre `rclone.conf`, sodass auch eine rclone-Befehlszeile mit derselben Konfigurationsdatei sie übernimmt.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Dialog Edit Google Drive mit ausgefüllten Feldern client_id und client_secret und ohne den Hinweis zur gemeinsamen Client-ID" class="img-large img-center" />

## Schritt 4 — Erneut bei Google anmelden

Ein Token, das für die gemeinsame Client-ID ausgestellt wurde, funktioniert mit Ihrer nicht.

1. Nach **Save** öffnet Ihr Browser die Google-Anmeldeseite. Wählen Sie das Konto, das Sie als Testnutzer hinzugefügt haben.
2. Google warnt, dass die App nicht überprüft wurde; das ist die App, die Sie in Schritt 2 erstellt haben. Klicken Sie auf **Advanced**, dann auf den Link zum Fortfahren zu Ihrer App, und erlauben Sie den Zugriff.
3. Schließen Sie den Tab, wenn rclones Erfolgsseite erscheint.

Jetzt sollten Sie das Remote in einem Explorer-Bereich öffnen und Ihre Bibliotheksordner sehen können. Wenn das alte Remote weiterhin fehlschlägt, klicken Sie auf der Registerkarte **Remote** auf **+ New Remote**, wählen Sie **Google Drive** aus der Anbieterliste, geben Sie einen **Remote name** ein, öffnen Sie **Show advanced options**, fügen Sie dieselben zwei Werte ein und klicken Sie auf **Add Remote**. Löschen Sie dann das alte Remote.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="RcloneView-Dialog New Remote unter Windows mit der Anbieterliste und ihren Kategorie-Registerkarten" class="img-large img-center" />

## Schritt 5 — Die Bibliothek für Streaming neu einbinden

1. Klicken Sie auf der Registerkarte **Remote** auf **Mount Manager**. Läuft ein alter Mount dieses Remotes, hängen Sie ihn zuerst aus.
2. Klicken Sie auf **New mount** und wählen Sie mit **Browse** das Remote und den Bibliotheksordner (zum Beispiel `/Movies`).
3. Wählen Sie die Karte **Media streaming** statt **Standard**. Sie füllt Cache- und Read-Ahead-Werte für Plex, Jellyfin und Videoplayer aus, bindet schreibgeschützt ein und bemisst die maximale Cache-Größe nach Ihrem freien Speicherplatz.
4. Prüfen Sie **Mount location**: ein Laufwerksbuchstabe unter Windows, ein Ordner unter macOS und Linux.
5. Klicken Sie auf **Save and mount**.

Jetzt sollte der Mount in Mount Manager als **Mounted** mit dem Tag „Media streaming“ erscheinen. Richten Sie Ihre Plex- oder Jellyfin-Bibliothek auf diesen Laufwerksbuchstaben oder Ordner.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="RcloneView-Fenster Mount unter Windows mit der Art Media streaming für Google Drive /Music, Mount-Ort Laufwerk M: und dem noch angezeigten Banner zur gemeinsamen Client-ID, da das Remote noch keine client_id hatte" class="img-large img-center" />

*Windows-Screenshot, aufgenommen bevor die Client-ID gesetzt war: Der Mount erhält den Laufwerksbuchstaben M:. Unter macOS und Linux ist der Mount-Ort ein Ordner, kein Laufwerksbuchstabe, und macOS nutzt für Media streaming immer nfsmount.*

## Prüfen, ob es funktioniert hat

1. Öffnen Sie **Edit** beim Remote erneut: kein Hinweis zur gemeinsamen Client-ID.
2. Öffnen Sie den Mount im Dateimanager und durchsuchen Sie ein paar Ordner.
3. Starten Sie einen Bibliotheksscan. Beobachten Sie Mount Manager: Die Zeile sollte **Mounted** bleiben. Der Status **Error** zeigt rclones Begründung mit einer Schaltfläche **Remount**.

<RvCta title="Client-ID reparieren, dann streamen" subtitle="RcloneView zeigt, welche Google-Drive-Remotes noch die gemeinsame Client-ID von rclone nutzen, und bindet das reparierte Remote mit streamingtauglichen Cache-Werten ein." bullets={["Hinweis bei Remotes mit leerer client_id", "Mount-Art Media streaming, kostenlos", "Auto mount beim Start (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Weiterführend

Ein Medienserver startet irgendwann neu, und Plex findet einen leeren Ordner, wenn das Laufwerk nicht zurück ist. **Auto mount** (PLUS — in der 14-tägigen kostenlosen Testversion enthalten) bindet die Bibliothek beim Start von RcloneView neu ein; aktivieren Sie es in den Einstellungen des Mounts, und Mount Manager markiert einen Mount, der eingebunden sein sollte, es aber nicht ist, als **Disconnected**.

Wenn Sie außerdem regelmäßig neue Downloads nach Drive kopieren, enthalten Batch Jobs (PLUS, mit eigener 7-tägiger Testphase) eine Vorlage „Media server automation (Plex/Jellyfin)“.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| `403 User Rate Limit Exceeded` beim Hochladen | Ein Limit pro Benutzer ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) | Senken Sie **Number of file transfers** in den Advanced Settings des Jobs und führen Sie ihn später erneut aus. Siehe [Google-Drive-403-Fehler beheben](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| „Google Drive daily upload limit reached“ | 750 GB pro Tag und Benutzer ([Google](https://developers.google.com/workspace/drive/api/guides/limits), für Workspace-Nutzer angegeben) | Nach 24 Stunden erneut ausführen; RcloneView überspringt bereits kopierte Dateien |
| Lief eine Woche, dann Anmeldefehler | App im Status **Testing**: Berechtigungen laufen nach einer Woche ab | Erneut anmelden oder die App veröffentlichen |
| `redirect_uri_mismatch` im Browser | Der Client ist kein **Desktop app**-Client | Siehe [redirect_uri_mismatch beheben](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| Wiedergabe ruckelt, Cache-Festplatte läuft voll | Cache zu groß für die Festplatte | Siehe [VFS-Cache-Fehler bei voller Festplatte beheben](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## FAQ

**Kann ich eine Client-ID für mehrere Remotes verwenden?** Ja. Jedes Remote muss sich damit erneut anmelden.

**Warum nicht einfach mehr Cache?** Cache hilft beim Lesen von Dateien, die Sie bereits geöffnet haben. Ein Scan listet Ordner über die API auf, und diese Anfragen zählen gegen das Kontingent der Client-ID.

**Kann Plex mit Media streaming Dateien schreiben?** Nein. Es bindet schreibgeschützt ein. Verwenden Sie für Uploads einen **Standard**-Mount oder einen Kopierjob.

## Was kostenlos ist und was PLUS braucht

- Hinweis zur gemeinsamen Client-ID, New Remote und Edit Remote: kostenlos.
- Einbinden, einschließlich der Art **Media streaming**, und Mount Manager: kostenlos.
- Auto mount: PLUS.
- Batch Jobs: PLUS, mit 7-tägiger Testphase.

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testversion enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Wenn die Client-ID gesetzt und die Bibliothek eingebunden ist, optimieren Sie die Wiedergabe: [Cloud-Speicher als lokales Laufwerk einbinden](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) behandelt Mount Manager und das Tray-Menü.

Möchten Sie dieselbe Bibliothek auf dem Handy? RcloneView Mobile durchsucht und überträgt kostenlos über 68 Clouds hinweg und bietet mit PLUS Streaming, Synchronisation, Foto-Backup und Speicher freigeben: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Siehe [RcloneView Mobile: mit Ihrer eigenen Cloud sichern, streamen und synchronisieren](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos für Windows, macOS und Linux.

**Quellen:** [rclone: Eigene client_id erstellen](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API: Fehler beheben](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API: Nutzungslimits](https://developers.google.com/workspace/drive/api/guides/limits) · [rclone-Forum: Ankündigung zur Client-ID](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Verwandte Anleitungen:**

- [Eigene Google-Drive-Client-ID verwenden](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Eigene Google-Drive-Client-ID für rclone erstellen — Schritt für Schritt](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Plex-Pufferprobleme mit RcloneView beheben](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [VFS-Cache-Fehler bei voller Festplatte beheben](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
