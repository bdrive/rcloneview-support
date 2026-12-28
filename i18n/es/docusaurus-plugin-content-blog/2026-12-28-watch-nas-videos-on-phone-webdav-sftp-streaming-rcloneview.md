---
slug: watch-nas-videos-on-phone-webdav-sftp-streaming-rcloneview
title: "Ver vídeos de tu NAS en el teléfono por WebDAV o SFTP — sin descargar y sin servidor multimedia"
authors:
  - alex
description: "Mira vídeos de tu NAS en el teléfono por WebDAV o SFTP con RcloneView Mobile: añade el NAS, abre la carpeta y reproduce MKV o MP4 en streaming sin descargar."
keywords:
  - 'Ver vídeos de tu NAS en el teléfono por WebDAV o SFTP'
  - 'streaming de vídeo del NAS al iPhone'
  - 'streaming de vídeo del NAS a Android'
  - 'reproductor de vídeo WebDAV para el teléfono'
  - 'reproductor de vídeo SFTP iPhone Android'
  - 'reproducir MKV de un NAS Synology en el teléfono'
  - 'streaming de vídeo del NAS sin Plex'
  - 'app de streaming WebDAV para Synology'
  - 'streaming con RcloneView Mobile'
tags:
  - RcloneView
  - mobile
  - nas
  - webdav
  - sftp
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Ver vídeos de tu NAS en el teléfono por WebDAV o SFTP — sin descargar y sin servidor multimedia

:::tip[Respuesta rápida]

- Activa WebDAV o SFTP en el NAS, añádelo a RcloneView Mobile, abre la carpeta y toca el vídeo. **Streaming** (PLUS) lo reproduce sin guardar el archivo en el teléfono.
- Cuatro pasos. Ten a mano la dirección, el puerto, el nombre de usuario y la contraseña del NAS. No hay que instalar nada más en el NAS aparte de su propio servicio WebDAV o SFTP.
- Añadir el NAS y explorarlo es gratis; reproducir sin descargar es PLUS. Consigue la app en [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) o en la [App Store](https://apps.apple.com/app/id6773249753).

:::

Tus películas y vídeos caseros están en el NAS, y Plex o Jellyfin los sirve en la tele. Pero algunos archivos nunca llegaron a la biblioteca: un clip que copiaste anoche, grabaciones de dron, una carpeta de tomas en bruto. Quieres tocar uno en el teléfono y verlo, sin escanear una biblioteca ni copiar antes 8 GB.

<!-- truncate -->

## Antes de empezar

- Un iPhone con iOS 15.0 o posterior, o un teléfono Android con Android 7.0 o posterior.
- Una licencia para Streaming (PLUS). Sin ella, la app ofrece **Download and open** en su lugar.
- Un usuario del NAS que pueda leer la carpeta de vídeos. Para ver basta con acceso de solo lectura.
- Unos diez minutos, la mayor parte en el lado del NAS.

Esto es un reproductor de archivos, no un cliente de Plex o Jellyfin: reproduce el archivo que tocas y no muestra carátulas ni listas de seguimiento. El servidor multimedia puede seguir funcionando a la vez.

## WebDAV o SFTP: elige uno

Ambos funcionan y solo necesitas uno. Los puertos son los predeterminados de Synology, a diciembre de 2026.

| | WebDAV | SFTP |
|---|---|---|
| Cómo activarlo (Synology) | Instala y abre WebDAV Server, y después **Settings** > **HTTP/HTTPS** > **Enable HTTPS** ([Synology](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server)) | **Control Panel** > **File Services** > **FTP** > **Enable SFTP service** ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp)) |
| Puerto predeterminado | 5006 (HTTPS), 5005 (HTTP) | 22 |
| Qué introduces | Una dirección completa con el puerto | Host, puerto, usuario, contraseña |
| Elígelo cuando | El NAS tiene un nombre de host con un certificado válido | Te conectas por dirección IP en casa o no tienes certificado |

SMB es una tercera opción si es el que ya está en marcha: en la ruta, el nombre del recurso compartido va primero ([rclone SMB](https://rclone.org/smb/)).

## Configuración

### Paso 1 — Activa PLUS

1. Abre **Settings** y toca el recuadro que hay bajo **Account**.
2. En iPhone, elige Plus Yearly o Plus Lifetime como compra dentro de la app. En Android, introduce una clave de licencia o usa la importación por QR desde RcloneView Desktop.

Ahora deberías ver un distintivo **PLUS** en ese recuadro.

### Paso 2 — Añade el NAS

1. En **Home**, abre el selector **Add a cloud**. Muestra las 68 nubes de la app; escribe `WebDAV` o `SFTP` en el cuadro de búsqueda.
2. Introduce un **Remote name** que reconozcas, como `My NAS`.
3. Para WebDAV, rellena **Url** con `https://`, el nombre del NAS y el puerto, por ejemplo `https://nas.example.com:5006`, y después **User** y **Pass**.
4. Para SFTP, introduce la dirección del NAS en el campo `host` de rclone, por ejemplo `192.168.1.20`, y después `user`, `port` y `pass` ([rclone SFTP](https://rclone.org/sftp/)).
5. Toca **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulario Add WebDAV de RcloneView Mobile con Remote name My NAS, una Url de ejemplo y User demo, el campo Pass aún vacío y el botón Save and verify en la parte inferior" class="img-phone img-center" />

Ahora deberías ver el NAS en **Home**, bajo "My clouds".

Si RcloneView Desktop ya conoce tu NAS, puedes ahorrarte teclear. Haz clic allí en **Send to Mobile**, escanea el QR con el teléfono e introduce el PIN de 6 dígitos antes de que el código caduque a los 60 segundos.

### Paso 3 — Toca el vídeo

1. Abre el NAS y ve a la carpeta, por ejemplo `Videos`.
2. Toca un archivo. Se admiten MP4, MOV, M4V, MKV, AVI, WebM, TS, M2TS, WMV, FLV y 3GP.

Ahora deberías ver la imagen y, debajo, la carpeta y el tamaño del archivo.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile reproduciendo el vídeo de dron Autumn bog from above.mkv desde la carpeta Videos de un remoto llamado Home NAS WebDAV, con barra de progreso, velocidad 1.0x y botones Subtitles, Audio, bloqueo y pantalla completa" class="img-phone img-center" />

La captura usa un servidor de demostración. Los controles bajo la imagen:

- **Speed**: el botón que indica `1.0×`.
- **Subtitles**: usa un archivo de subtítulos con el vídeo.
- **Audio**: cambia de pista cuando el archivo tiene más de un idioma.
- **Lock controls** y **Full screen**: los dos últimos botones.

Cierra una película a medias y vuelve a tocarla más tarde: la app ofrece "Resume from" con el momento exacto, o "Start over".

### Paso 4 — Decide qué ocurre con datos móviles

1. Abre **Settings** y desplázate hasta **Streaming**.
2. Activa **Play only on Wi-Fi** para impedir el vídeo con tu tarifa de datos. Mientras está desactivado, la app pregunta antes de reproducir con datos móviles.
3. Deja **Auto-play next item** activado para una serie, o desactívalo para parar después de cada archivo.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Settings de RcloneView Mobile con la sección Streaming, que muestra Play only on Wi-Fi desactivado, Auto-play next item activado y Clear resume history" class="img-phone img-center" />

Ahora ya tienes las reglas de reproducción que quieres antes de salir de casa.

## Comprueba que funcionó

1. Reproduce un vídeo durante un minuto y arrastra la barra de progreso hasta la mitad. La reproducción debería continuar desde ahí.
2. Sal del vídeo y ábrelo de nuevo. "Resume from" debería mostrar el momento en que lo dejaste.
3. Mira en **Download location** (**Files app > RcloneView** en iPhone, Download/RcloneView en Android). La película no debería estar ahí: lo que se reproduce en streaming se queda solo en memoria.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Ver fuera de casa

Una dirección como `192.168.1.20` solo existe dentro de tu red doméstica. Para reproducir desde otro lugar, el NAS necesita una dirección accesible desde fuera. La [guía de acceso externo](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) de Synology explica el nombre de host DDNS, el reenvío de puertos y los ajustes de seguridad que los acompañan. Usa para esto WebDAV sobre HTTPS o SFTP, no HTTP sin cifrar, e introduce ese nombre de host al añadir el NAS. La velocidad de subida de tu conexión doméstica limita entonces lo que se reproduce con fluidez.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Obtener PLUS | Compra dentro de la app | Clave de licencia o importación por QR desde RcloneView Desktop |
| Dónde guarda **Download** | Files app > RcloneView | Download/RcloneView |

En ambos, la imagen se detiene al salir de la app y el audio continúa.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Save and verify** falla en WebDAV con la contraseña correcta | La dirección `https://` es una IP, o el certificado es para otro nombre; rclone comprueba tanto el certificado como el nombre de host ([documentación de rclone](https://rclone.org/docs/#no-check-certificate)) | Usa el nombre de host del certificado o añade el NAS por SFTP |
| "Streaming is a PLUS feature" | No hay licencia PLUS en este teléfono | Actívala (Paso 1) o toca **Download and open** |
| "This format isn't supported" | El reproductor no admite ese códec | Toca **Download and open in another app** |
| El vídeo se reproduce, pero no puedes avanzar | El servidor no informa del tamaño del archivo | Añade el mismo NAS con el otro protocolo |
| Funciona en el sofá, pero no en el tren | Dirección de la red doméstica, o **Play only on Wi-Fi** está activado | Consulta "Ver fuera de casa" y el Paso 4 |

## FAQ

**¿El vídeo pasa por vuestros servidores?** No. El teléfono se conecta directamente a tu NAS, sin servidor intermedio y sin cuenta.

**¿Puedo guardar una película para un vuelo?** Sí. Toca **Download** bajo el reproductor o en el menú del archivo. Es gratis y necesita espacio en el teléfono; el streaming en sí no conserva ninguna copia sin conexión.

## Qué es gratis y qué necesita PLUS

- Añadir un NAS por WebDAV, SFTP o SMB: gratis.
- Explorar, **Download** y abrir el archivo en otra app: gratis.
- Reproducir vídeo, música y fotos en streaming: PLUS.

En iPhone, PLUS es una compra dentro de la app. En Android, actívalo con una clave de licencia o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

El mismo remoto del NAS también reproduce tu música: [Reproducir FLAC desde Dropbox o tu NAS en el teléfono](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview) trata los álbumes y los controles de la pantalla de bloqueo. Si usas RcloneView Desktop, un solo QR importa todos sus remotos al teléfono, y una licencia PLUS cubre ambas apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Synology: WebDAV Server](https://kb.synology.com/en-us/DSM/help/WebDAVServer/webdav_server) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: acceso externo](https://kb.synology.com/en-us/DSM/tutorial/Quick_Start_External_Access) · [rclone: SFTP](https://rclone.org/sftp/)

---

**Guías relacionadas:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Reproducir FLAC desde Dropbox o tu NAS en el teléfono](https://rcloneview.com/support/blog/play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview)
- [Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Montaje de rclone para Plex y Jellyfin sin tirones](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
