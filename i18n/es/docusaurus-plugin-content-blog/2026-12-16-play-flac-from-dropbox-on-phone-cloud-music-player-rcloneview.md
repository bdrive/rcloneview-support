---
slug: play-flac-from-dropbox-on-phone-cloud-music-player-rcloneview
title: "Reproducir FLAC desde Dropbox o tu NAS en el teléfono sin descargar — con RcloneView Mobile"
authors:
  - alex
description: "Reproducir FLAC desde Dropbox o tu NAS en el teléfono sin descargar: RcloneView Mobile transmite música directamente desde la nube, con controles en la pantalla de bloqueo."
keywords:
  - reproducir FLAC desde Dropbox o tu NAS en el teléfono sin descargar
  - transmitir FLAC desde Dropbox en iPhone
  - transmitir FLAC desde NAS en Android
  - reproductor de música en la nube FLAC
  - reproducir música desde WebDAV en el teléfono
  - app de streaming de música para Synology NAS
  - RcloneView Mobile streaming
  - reproducir música sin pérdida desde almacenamiento en la nube
  - app reproductora de música para Dropbox
tags:
  - RcloneView
  - mobile
  - dropbox
  - nas
  - webdav
  - media
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Reproducir FLAC desde Dropbox o tu NAS en el teléfono sin descargar — con RcloneView Mobile

:::tip[Respuesta rápida]

- RcloneView Mobile reproduce FLAC, MP3, M4A, AAC, OGG, Opus y WAV directamente desde Dropbox o tu NAS (por WebDAV) con **Streaming** (PLUS). No se guarda nada en el teléfono y la reproducción continúa en la pantalla de bloqueo.
- Cuatro pasos: activar PLUS, añadir Dropbox o el NAS, abrir la carpeta de música y tocar una pista. Ten a mano tu inicio de sesión de Dropbox o la dirección, el usuario y la contraseña del NAS.
- Añadir nubes y explorarlas es gratis. Streaming es PLUS: una compra dentro de la app en iPhone; en Android, una clave de licencia o la importación por QR desde RcloneView Desktop.

:::

Tus CD ripeados están como archivos FLAC en Dropbox o en un Synology en casa, unos cientos de gigabytes que nunca cabrán en el teléfono. Quieres elegir un álbum en el tren y reproducirlo, sin descargar antes cada archivo y borrarlo después para recuperar espacio.

<!-- truncate -->

## Antes de empezar

- Un iPhone con iOS 15.0 o posterior, o un teléfono Android con Android 7.0 o posterior.
- **RcloneView: Photo Backup** (el nombre en la tienda de RcloneView Mobile) desde Google Play o la App Store.
- Una licencia PLUS: Streaming (PLUS) la necesita y la app no tiene prueba dentro de la app.
- Para Dropbox: tu inicio de sesión de Dropbox.
- Para un NAS: una dirección WebDAV, usuario y contraseña. En un Synology, es el paquete WebDAV Server; su puerto HTTPS predeterminado es 5006 ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), a diciembre de 2026).
- Tu música en carpetas por artista o álbum. La app no tiene búsqueda dentro de la nube, así que navegarás hasta el álbum.

## Configuración

### Paso 1 — Activar PLUS

1. Abre **Settings** en la app y ve a License Management.
2. En iPhone, compra "Plus Yearly" o "Plus Lifetime" en la app. En Android, usa **Register license** con tu correo y la clave de 16 caracteres, o **Import QR from desktop** si RcloneView Desktop en tu ordenador ya tiene PLUS.

Ahora ves tu licencia en el área de cuenta de **Settings** en lugar de "Using RcloneView for free".

### Paso 2 — Añadir Dropbox o tu NAS

1. En la pantalla de bienvenida toca **Add manually**, o abre más tarde el selector **Add a cloud** desde la pestaña **Home**.
2. Para Dropbox, elígelo de la lista o escribe `Dropbox` en el cuadro de búsqueda e inicia sesión. El inicio de sesión se abre en un navegador dentro de la app.
3. Para el NAS, elige **WebDAV** en "Frequently used". Introduce un **Remote name** como `Home NAS`, la **Url** (por ejemplo `https://192.168.1.20:5006`, la dirección de tu NAS y el puerto WebDAV), el **User** y el **Pass**, y toca **Save and verify** ([rclone WebDAV](https://rclone.org/webdav/)).

Ahora ves el nuevo remoto en "My clouds" en la pestaña **Home**.

¿Ya usas Dropbox o el NAS en RcloneView Desktop? Elige **Import** en su lugar: en el ordenador haz clic en **Send to Mobile** y luego, en la app, toca **Start QR Scan** e introduce el PIN de 6 dígitos. El QR caduca a los 60 segundos y la licencia PLUS del escritorio se importa con él.

### Paso 3 — Abrir tu carpeta de música

1. En la pestaña **Home**, toca el remoto.
2. Toca hasta llegar a la carpeta del álbum, por ejemplo `Music` › `Artist` › `Album`. Cambia entre lista y cuadrícula, y ordena por **Name** para mantener el orden de las pistas.

Ahora ves los archivos `.flac` del álbum con sus tamaños.

<img src="/support/images/en/captures/ios/file-browser-nas-root-ios-dark-01.png" alt="Explorador de archivos de RcloneView Mobile en la raíz de un remoto NAS WebDAV llamado Home NAS WebDAV, con cinco carpetas: Documents, Encrypted, Music, Photos y Videos" class="img-phone img-center" />

El remoto de la captura es un servidor WebDAV de demostración llamado Home NAS WebDAV; tu lista muestra tus propias carpetas del NAS o de Dropbox.

### Paso 4 — Tocar una pista y reproducir

1. Toca el primer archivo FLAC. La reproducción empieza mientras rclone obtiene el archivo de la nube; no se escribe nada en el almacenamiento del teléfono.
2. Usa **Next track**, **Shuffle** o **Repeat** (todas o una) para reproducir el resto de la carpeta.
3. Bloquea el teléfono. El audio sigue sonando y los controles de la pantalla de bloqueo / Now Playing pausan y saltan.

Ahora oyes el álbum y ves la pista en la pantalla de bloqueo.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Configurar el streaming para datos móviles

1. Abre **Settings** y desplázate hasta **Streaming**.
2. Activa **Play only on Wi-Fi** si un álbum FLAC por datos móviles se comería tu plan. Si lo dejas desactivado, la app muestra en su lugar un aviso de datos móviles.
3. Mantén **Auto-play next item** activado para que la carpeta se reproduzca entera.
4. **Clear resume history** borra las posiciones de reproducción guardadas.

Ahora ves las tres opciones de Streaming con tus ajustes.

<img src="/support/images/en/captures/ios/settings-ios-dark-01.png" alt="Pantalla Settings de RcloneView Mobile con una PLUS Lifetime License en el área de cuenta, Appearance, Language, Clear cache 0 B, Download location Files app > RcloneView y la sección Streaming con Play only on Wi-Fi desactivado, Auto-play next item activado y Clear resume history" class="img-phone img-center" />

Los archivos FLAC son más grandes que los MP3, así que un álbum sin pérdida usa más datos por minuto. Un NAS al que se accede con una dirección doméstica como `192.168.1.20` solo transmite en el Wi-Fi de casa.

## Comprobar que funcionó

1. Reproduce una pista completa y salta a la siguiente con **Next track**.
2. Bloquea el teléfono, pausa desde la pantalla de bloqueo y reanuda.
3. Reproduce un segundo álbum de otra carpeta para confirmar que toda la biblioteca es accesible.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Obtener PLUS | Compra dentro de la app, clave de licencia o importación por QR | Clave de licencia o importación por QR desde RcloneView Desktop (sin compra dentro de la app) |
| Audio en segundo plano | Sigue sonando con controles en la pantalla de bloqueo | Sigue sonando con controles en la pantalla de bloqueo |
| Dónde guarda **Download** un archivo | Files app > RcloneView | Download/RcloneView |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| "Streaming is a PLUS feature" | No hay licencia PLUS en este teléfono | Activa PLUS (Paso 1) o usa **Download and open** |
| "This format isn't supported" | El reproductor no admite el códec del archivo | Toca **Download and open in another app** |
| El NAS no se abre fuera de casa | La **Url** de WebDAV es una dirección de la red doméstica | Reproduce desde el NAS en el Wi-Fi de casa o guarda los álbumes de viaje en Dropbox |
| Dropbox pide iniciar sesión de nuevo | La sesión caducó | Toca **Re-authenticate** en el remoto |
| No se reproduce nada con datos móviles | **Play only on Wi-Fi** está activado | Desactívalo en **Settings** › **Streaming** |

## Preguntas frecuentes

**¿Puedo escuchar sin conexión en un vuelo?** Streaming no guarda archivos en caché para uso sin conexión. Antes de salir, abre el menú ⋯ de cada archivo y toca **Download**, que guarda una copia en el teléfono (gratis).

**¿La app lee mis archivos desde un servidor de Bdrive?** No. La app habla directamente con Dropbox o tu NAS; no hay servidor intermedio ni cuenta.

**¿Puedo transmitir vídeo desde el mismo NAS?** Sí. Streaming (PLUS) también reproduce MP4, MKV, MOV y otros formatos de vídeo, y muestra fotos sin descargarlas.

## Qué es gratis y qué necesita PLUS

- Añadir Dropbox o un NAS, y la importación por QR desde el escritorio: gratis.
- Explorar carpetas, **Download**, la pestaña **Transfers**: gratis.
- Transmitir música, vídeo y fotos: PLUS.

iPhone: compra PLUS dentro de la app. Android: actívalo con una clave de licencia o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Una vez que suenen los álbumes, la misma app puede hacer copia de seguridad de tu carrete en el NAS con Media Backup (PLUS): [Copia de seguridad automática de fotos de Android en un Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview).

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [rclone WebDAV](https://rclone.org/webdav/) · [rclone Dropbox](https://rclone.org/dropbox/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Guías relacionadas:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [RcloneView Mobile: copia de seguridad, streaming y sincronización del teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Copia de seguridad automática de fotos de Android en un Synology NAS (sin Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Montaje de rclone para Plex y Jellyfin sin tirones: el montaje Media Streaming](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
