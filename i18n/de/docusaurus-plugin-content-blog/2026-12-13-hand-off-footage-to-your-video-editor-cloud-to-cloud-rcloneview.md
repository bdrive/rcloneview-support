---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "Rohmaterial ins Google Drive deines Videoeditors senden, ohne es vorher herunterzuladen — direkt aus Dropbox oder vom NAS kopieren"
authors:
  - jay
description: "Rohmaterial ins Google Drive deines Editors senden, ohne es vorher herunterzuladen: Mit RcloneView ziehst du Clips aus Dropbox oder von einem Synology NAS direkt in den freigegebenen Ordner."
keywords:
  - Rohmaterial ins Google Drive des Videoeditors senden ohne vorher herunterzuladen
  - große Videodateien an das Google Drive des Editors senden
  - Dropbox nach Google Drive kopieren ohne Download
  - Rohmaterial mit Videoeditor teilen
  - vom NAS in freigegebenen Google-Drive-Ordner kopieren
  - Google Drive Für mich freigegeben hochladen rclone
  - Videodateien von Cloud zu Cloud übertragen
  - Google Drive 750 GB tägliches Upload-Limit Footage
  - RcloneView Drag & Drop zwischen Clouds
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Rohmaterial ins Google Drive deines Videoeditors senden, ohne es vorher herunterzuladen — direkt aus Dropbox oder vom NAS kopieren

:::tip[Kurze Antwort]

- Füge den freigegebenen Google-Drive-Ordner des Editors in RcloneView als Remote hinzu, öffne Dropbox oder dein NAS im anderen Bereich und ziehe die Clips hinüber. RcloneView kopiert von Remote zu Remote, es gibt also keinen Umweg über lokalen Download und erneuten Upload.
- Sechs Schritte, kein Terminal. Du brauchst: einen Ordner, den der Editor für dein Google-Konto freigegeben hat (mit Bearbeitungsrechten), deine Dropbox- oder NAS-Anmeldung und RcloneView 1.7 oder neuer.
- Das Kopieren per Drag & Drop, der Transfer-Tab und der Stopp am Tageslimit sind kostenlos. Einen „an den Editor“-Ordner zeitgesteuert erneut zu senden, nutzt Job Scheduling (PLUS).

:::

Der Dreh ist vorbei, die Karten von A- und B-Kamera liegen schon in Dropbox oder auf deinem Synology NAS, und der Editor arbeitet in seinem eigenen Google Drive. Der übliche Weg: 200 GB Clips auf einen Laptop ohne Platz herunterladen, sie wieder hochladen und hoffen, dass der Browser-Tab die Nacht übersteht.

<!-- truncate -->

## Bevor du beginnst

- **Ein freigegebener Ordner vom Editor.** Die Freigabe erfolgt in Google Drive, nicht in RcloneView: Der Editor gibt einen Ordner wie `Incoming – Episode 42` für das Google-Konto frei, mit dem du dich anmeldest, und gibt dir **Editor**-Zugriff ([Googles Hilfe zum Teilen](https://support.google.com/drive/answer/2494822)). Mit Viewer-Zugriff siehst du den Ordner, kannst aber nichts hineinkopieren.
- **Deine Quelle.** Ein Dropbox-Konto oder ein Synology NAS im selben Netzwerk, auf dem in DSM WebDAV, SMB oder SFTP aktiviert ist.
- **RcloneView 1.7 oder neuer** unter Windows, macOS oder Linux. Der unten beschriebene Stopp am Tageslimit kam mit 1.7.
- **Zeit.** Die Einrichtung dauert ein paar Minuten. Die Kopie selbst hängt von deiner Upload-Bandbreite ab: Die Daten laufen von der Quelle über die Verbindung deines Computers zu Google, also lass den Computer wach, bis der Transfer-Tab Success anzeigt.

## Schritt 1 — Die Quelle deines Materials verbinden

1. Klicke auf **+ New Remote**.
2. Für Dropbox wählst du **Dropbox** im Tab **Provider**, überspringst **Options**, klickst auf **Save** und meldest dich auf der Browserseite an, die sich öffnet.
3. Für ein Synology NAS lässt du es von der automatischen Erkennung in RcloneView auflisten, wählst **WebDAV** (Standard) und gibst URL, Port sowie deinen DSM-Benutzernamen und dein Passwort ein. Das [Synology-NAS-Tutorial](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) zeigt jedes Feld.

Du solltest jetzt das neue Remote in einem Explorer-Bereich sehen, mit deinen Material-Ordnern.

## Schritt 2 — Den Ordner des Editors als „Shared with me“-Remote hinzufügen

Ein Ordner, der jemand anderem gehört, liegt nicht in deinem eigenen My Drive, daher zeigt ihn ein normales Google-Drive-Remote nicht an. Lege stattdessen ein zweites Google-Drive-Remote an, das deine „Shared with me“-Liste liest.

1. Klicke auf **+ New Remote** und wähle **Google Drive** im Tab **Provider**.
2. Gib ihm einen Namen, den du wiedererkennst, zum Beispiel `editor-shared`.
3. Klicke im Tab **Options** auf **Show advanced options**, suche `shared_with_me` und setze es auf **true**.
4. Klicke auf **Save** und melde dich mit dem Google-Konto an, für das der Editor den Ordner freigegeben hat.

Du solltest jetzt den Ordner des Editors auf der obersten Ebene des neuen Remotes sehen. rclone dokumentiert diese Option sowohl für das Auflisten als auch für das Kopieren in freigegebene Elemente ([rclone-Dokumentation zu Google Drive](https://rclone.org/drive/)). Die [Auto-Login-Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) zeigt denselben Advanced-Options-Bildschirm.

Wenn New Remote einen Hinweis zeigt, dass rclones gemeinsame Client-ID langsam sein oder 403 zurückgeben kann, folge **How to create your own client ID**, bevor du einen großen Job sendest. Unsere [Anleitung zur eigenen Client-ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) führt durch die Schritte.

## Schritt 3 — Quelle und Ziel nebeneinander öffnen

1. Öffne im linken Bereich dein Dropbox- oder NAS-Remote und gehe zum Drehordner, z. B. `2026/Episode-42/RAW`.
2. Klicke im rechten Bereich auf den Tab **+**, wähle `editor-shared` und öffne den Eingangsordner des Editors.
3. Wenn die Bereiche falsch herum gestapelt sind, wechsle über **Settings > Layout**.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView unter Windows mit zwei Explorer-Bereichen nebeneinander: links ein Google-Drive-Stammverzeichnis, rechts die Ordnerliste eines zweiten Remotes" class="img-large img-center" />

Du solltest jetzt auf der einen Seite deine Clips und auf der anderen den (vermutlich leeren) Ordner des Editors sehen.

## Schritt 4 — Die Clips auswählen

1. Klicke auf den ersten Clip und dann mit **Shift + Click** auf den letzten, um einen Bereich auszuwählen.
2. Mit **Ctrl + Click** fügst du einzelne Dateien hinzu oder entfernst sie, etwa einen beschädigten Take, den du nicht senden willst.
3. Um vorher die Gesamtgröße zu prüfen, klicke mit der rechten Maustaste auf die Auswahl und wähle **Get Size**.

Du solltest jetzt die ausgewählten Dateien hervorgehoben sehen und nach **Get Size** die Gesamtmenge, die der Editor erhält.

## Schritt 5 — In den Ordner des Editors ziehen

1. Ziehe die Auswahl aus dem linken Bereich und lege sie im rechten Bereich ab.
2. Ziehen zwischen zwei verschiedenen Remotes ist immer ein **Copy**, es wird also nichts aus Dropbox oder vom NAS entfernt.
3. Bestätige den Dialog, der fragt, ob du die Elemente wirklich in den Zielordner kopieren willst.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Bestätigungsdialog in RcloneView mit dem Text Are you sure you want to copy 6 items to 2025 Summer? und aktiviertem Kontrollkästchen Confirm drag and drop" class="img-large img-center" />

Du solltest jetzt eine neue Copy-Zeile im **Transfer**-Tab unten im Fenster sehen. Um den Dialog künftig zu überspringen, entferne den Haken bei **Confirm drag and drop**; unter **Settings > General settings** kannst du ihn wieder einschalten.

## Schritt 6 — Den Transfer-Tab beobachten

Der **Transfer**-Tab zeigt Fortschritt, Geschwindigkeit, Dateianzahl und Größe der Kopie sowie ein ✕ zum Abbrechen. Einstündige Aufnahmen von jeweils einigen Gigabyte brauchen ihre Zeit, also lass sie laufen. Wenn du eine Explorer-Übertragung versehentlich abbrichst, bekommt sie eine **Retry**-Schaltfläche.

## Prüfen, ob es geklappt hat

1. Warte im **Transfer**-Tab, bis die Copy-Zeile **Success** und 100 % zeigt.
2. Drücke im rechten Bereich F5 (Cmd+R auf dem Mac), um den Ordner des Editors neu zu laden.
3. Wähle dort die kopierten Clips aus, klicke mit der rechten Maustaste, wähle **Get Size** und vergleiche die Summe mit dem Wert aus Schritt 4.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Nach einer Drag-and-Drop-Kopie in RcloneView: Der Zielbereich listet die kopierten Fotos, und der Transfer-Tab zeigt einen Copy-Job mit Success 100 % und einer Zeile pro Datei" class="img-large img-center" />

Wenn die Größen übereinstimmen, gib dem Editor Bescheid. Er öffnet den Ordner wie gewohnt in seinem eigenen Google Drive und braucht kein RcloneView.

<RvCta title="Material von Cloud zu Cloud übergeben" subtitle="Kopiere Clips aus Dropbox oder vom NAS in den freigegebenen Google-Drive-Ordner eines Editors, indem du sie zwischen zwei Bereichen ziehst." bullets={["Ziehen zwischen Remotes kopiert, verschiebt nie", "Hält sauber am täglichen Upload-Limit von Google an", "Kostenlos unter Windows, macOS und Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Das tägliche Upload-Limit von Google Drive

Google erlaubt jedem Nutzer, innerhalb von 24 Stunden 750 GB in Drive hochzuladen und zu kopieren, Stand Dezember 2026 ([Google-Drive-Limits](https://support.google.com/a/answer/172541)). Das Limit zählt für das Konto, das kopiert, also für deines. Eine ganze Staffel 6K-Material kann es überschreiten.

Seit Version 1.7 stoppt RcloneView den Job an diesem Punkt mit „Google Drive daily upload limit reached“, statt tagelang neu zu versuchen. Starte dieselbe Kopie erneut, nachdem das Limit zurückgesetzt wurde: Bereits kopierte Dateien werden übersprungen, nur der Rest wird hochgeladen. Es gibt keine Einstellung, die das Limit umgeht, also plane große Übergaben über zwei Tage. Unser Beitrag zum [750-GB-Limit](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) erklärt die Details.

## Weiterführend

Wenn du dem Editor alle paar Tage neues Material schickst, lege es in einen `to-editor`-Ordner auf dem NAS und mache aus der Übergabe einen gespeicherten Copy-Job von diesem Ordner zu `editor-shared` ([Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Einen gespeicherten Job von Hand auszuführen ist kostenlos, und ein **Dry Run** zeigt vorher, was kopiert würde. **Job Scheduling** (PLUS — in der 14-tägigen kostenlosen Testphase enthalten) führt ihn dann stündlich oder jede Nacht von selbst aus, und **Email Notifications** können dir melden, wenn er fertig ist: Mit deinem eigenen SMTP-Server ist das kostenlos, das RcloneView Email Relay (PLUS) braucht keine Mail-Einrichtung.

## Wenn es fehlschlägt

| Symptom | Ursache | Lösung |
|---|---|---|
| Der Ordner des Editors erscheint nicht in `editor-shared` | Für das Remote ist `shared_with_me` nicht gesetzt, oder du hast dich mit einem anderen Google-Konto angemeldet als dem, für das freigegeben wurde | Remote bearbeiten, `shared_with_me` auf **true** setzen und mit dem richtigen Konto neu authentifizieren |
| Der Ordner ist sichtbar, aber Dateien schlagen im Transfer-Tab fehl | Du hast nur Viewer-Zugriff | Bitte den Editor, deinen Zugriff in Google Drive auf Editor zu ändern, und ziehe erneut |
| „Google Drive daily upload limit reached“ | Du hast das Tageskontingent von 750 GB pro Nutzer erreicht | Warte auf das Zurücksetzen und wiederhole die Kopie; kopierte Dateien werden übersprungen ([Details](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Langsame Auflistung oder 403-Fehler bei Google Drive | Das Remote nutzt rclones gemeinsame Client-ID | Eigene Client-ID erstellen ([Anleitung](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| **Sign-in failed** beim NAS-Remote | Das NAS hat das Passwort abgelehnt; RcloneView hört mit Wiederholungen auf, um eine IP-Sperre zu vermeiden | Auf **Edit Remote** klicken, Passwort korrigieren, dann **Retry** ([NAS-Verbindungsfehler](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## FAQ

**Muss ich die Clips zuerst auf meinen Computer herunterladen?** Nein. RcloneView kopiert in einem Schritt von einem Remote zum anderen. Die Daten laufen über die Internetverbindung deines Computers, nicht über einen fremden Server, also halte den Computer online, bis die Kopie fertig ist.

**Braucht der Editor ein RcloneView-Konto oder die App?** Nein. Er gibt einen Ordner in Google Drive frei und arbeitet wie gewohnt darin.

**Kann ich aus Dropbox und vom NAS in einem Rutsch senden?** Ziehe zweimal, einmal pro Quelle. Beide Kopien erscheinen als eigene Zeilen im Transfer-Tab.

## Was kostenlos ist und was PLUS braucht

- Remotes hinzufügen, Explorer mit zwei Bereichen und Kopieren per Drag & Drop zwischen Remotes: kostenlos
- Transfer-Tab, Retry für abgebrochene Übertragungen und der Stopp am Tageslimit: kostenlos
- Gespeicherte Copy-Jobs, von Hand ausgeführt, und Dry Run: kostenlos
- Job Scheduling: PLUS
- Email Notifications: kostenlos mit eigenem SMTP-Server; RcloneView Email Relay ist PLUS

PLUS-Funktionen sind in der 14-tägigen kostenlosen Testphase enthalten. Siehe [Preise](https://rcloneview.com/src/pricing.html).

## Nächster Schritt

Für eine wiederkehrende Übergabe speicherst du die Kopie mit [Sync-Jobs erstellen](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) als Job. Du drehst B-Roll mit dem Handy? Mit RcloneView Mobile kannst du kostenlos in 68 Clouds browsen und übertragen, PLUS ergänzt Streaming, Sync, Fotosicherung und Speicher freigeben: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — siehe [RcloneView Mobile für dein Handy](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[RcloneView herunterladen](https://rcloneview.com/src/download.html?utm_content=end)** — kostenlos unter Windows, macOS und Linux.

**Quellen:** [Google-Drive-Speicher- und Upload-Limits](https://support.google.com/a/answer/172541) · [Dateien aus Google Drive freigeben](https://support.google.com/drive/answer/2494822) · [rclone-Google-Drive-Backend (`shared_with_me`)](https://rclone.org/drive/)

---

**Verwandte Anleitungen:**

- [Dateiverwaltung mit RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Mühelose Synology-NAS-Integration mit RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Das Rohmaterial deines YouTube-Kanals jede Nacht in Backblaze B2 oder Wasabi sichern](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Google Drive „Für mich freigegeben“ verwalten — Dateien mit RcloneView synchronisieren und sichern](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Das tägliche Upload-Limit von Google Drive erklärt](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
