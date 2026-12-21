---
slug: upload-phone-files-to-nas-or-s3-manually-free-rcloneview
title: "Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3 (gratis) — Paso a paso con RcloneView Mobile"
authors:
  - steve
description: "Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3 gratis con RcloneView Mobile: añade el almacenamiento, elige los archivos y síguelos en Transfers."
keywords:
  - Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3 (gratis)
  - subir fotos del teléfono al NAS
  - subir archivos del iPhone a un bucket S3
  - app Android para subir a un bucket S3
  - subir fotos del teléfono a un Synology NAS por WebDAV
  - subir fotos a Wasabi desde el teléfono
  - app gratis para subir a S3 iPhone Android
  - RcloneView Mobile subir
  - app de transferencia de archivos del teléfono al NAS
tags:
  - RcloneView
  - mobile
  - nas
  - s3
  - photography
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3 (gratis) — Paso a paso con RcloneView Mobile

:::tip[Respuesta rápida]

- Añade tu NAS (WebDAV, SFTP o SMB) o tu bucket S3 (Amazon S3, Wasabi y otro almacenamiento compatible con S3) a RcloneView Mobile, abre la carpeta de destino, toca subir y elige **Photos & videos**, **Take photo** o **Files**.
- Cinco pasos. Ten a mano la dirección, el usuario y la contraseña del NAS, o la clave de acceso, la clave secreta y el endpoint del bucket. Sin cuenta y sin servidor intermedio.
- Las subidas manuales y la pestaña **Transfers** con **Retry** son Free. La copia de seguridad automática de todo el carrete es Media Backup (PLUS).

:::

Fotografías en exteriores y eliges tus mejores tomas en el teléfono: unas cuantas fotos, algunos clips, quizá archivos RAW que pasaron de la cámara a la app Archivos. Quieres esos originales en tu propio NAS en casa y en un bucket S3 fuera de ella, dos copias bajo tu control, y no quieres una app de suscripción solo para moverlos.

<!-- truncate -->

## Antes de empezar

- Un iPhone con iOS 15.0 o posterior, o un teléfono Android con Android 7.0 o posterior.
- **Para el NAS:** un servicio de archivos al que llegue el teléfono y un usuario con permiso de escritura en una carpeta compartida. En un Synology puede ser el paquete [WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server), SFTP o SMB.
- **Para el bucket:** un ID de clave de acceso y una clave de acceso secreta que puedan escribir en el bucket, además de la región y el endpoint del bucket.
- Unos cinco minutos para la primera configuración. Después, cada subida son tres toques.

## Configúralo

### Paso 1 — Instala RcloneView Mobile

1. Instala **RcloneView: Photo Backup** desde Google Play o la App Store.
2. Ábrela. No hay registro: la pantalla de bienvenida ofrece **Import**, **Add manually** y **Maybe later**.

Ahora deberías ver la pantalla de bienvenida "Your desktop, in your hand.".

¿Ya usas RcloneView Desktop con el NAS y el bucket? Toca **Import**, luego en el ordenador haz clic en **Send to Mobile** en la pestaña **Remote**, escanea el QR e introduce el PIN de 6 dígitos. El QR caduca a los 60 segundos. Ambos remotos llegan a la vez y puedes saltar al paso 4.

### Paso 2 — Añade el NAS

1. Toca **Add manually**. El selector **Add a cloud** cubre las 68 nubes de la app y se abre con los grupos "Frequently used", "Object Storage", "File Servers", "Cloud Drives" y "Wrappers".
2. En "File Servers", toca el protocolo que ofrece tu NAS. Aquí se usa WebDAV.
3. Rellena el formulario:
   - **Remote name:** `My NAS`
   - **Url:** la dirección de tu NAS con `https://` y el puerto configurado en el paquete WebDAV Server, con la forma `https://nas.example.com:port`
   - **User** y **Pass:** el usuario del NAS que puede escribir en la carpeta compartida
4. Toca **Save and verify**.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulario Add WebDAV de RcloneView Mobile con Remote name My NAS, la Url https://nas.example.com/webdav, User demo, el campo Pass vacío, Advanced settings y el botón Save and verify" class="img-phone img-center" />

Ahora deberías ver `My NAS` en "My clouds" en la pestaña **Home**. La contraseña se guarda en el llavero de iOS o en el Android Keystore; la app no guarda ningún archivo rclone.conf en el teléfono.

Para SFTP el formulario pide `host`, `user` y `pass` de rclone; para SMB el nombre del recurso compartido es la primera carpeta de la ruta ([rclone SFTP](https://rclone.org/sftp/), [rclone SMB](https://rclone.org/smb/)).

### Paso 3 — Añade el bucket S3

1. Abre de nuevo el selector **Add a cloud** y escribe `S3` en el cuadro de búsqueda, o busca en "Object Storage".
2. Toca la tarjeta de tu proveedor, por ejemplo Amazon S3 o Wasabi.
3. Rellena los campos que muestra el formulario. Son opciones S3 de rclone ([rclone S3](https://rclone.org/s3/)): `access_key_id`, `secret_access_key`, `region` y, para Wasabi, el `endpoint` de la región de tu bucket. A diciembre de 2026, la [lista de URL de servicio](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) de Wasabi indica `s3.wasabisys.com` para US East 1.
4. Ponle un nombre, por ejemplo `Offsite Bucket`, y guarda.

Ahora deberías ver `Offsite Bucket` junto a `My NAS` en la pestaña **Home**. Ábrelo: tus buckets aparecen como carpetas de nivel superior.

### Paso 4 — Abre la carpeta de destino

1. En **Home**, toca `My NAS` y navega hasta la carpeta de esta sesión, por ejemplo `Photos/2026 Summer`.
2. Si aún no existe, usa **New folder**.

<img src="/support/images/en/captures/ios/file-browser-photos-list-ios-dark-01.png" alt="Explorador de archivos de RcloneView Mobile en Home NAS WebDAV, Photos, 2026 Summer, con los archivos jpg IMG_2041 a IMG_2049, sus tamaños y fechas y el botón de subir" class="img-phone img-center" />

Ahora deberías ver el contenido de la carpeta con tamaños y fechas. La captura usa un remoto de demostración llamado Home NAS WebDAV.

### Paso 5 — Sube los archivos

1. Toca el botón de subir. Una hoja muestra la carpeta de destino y tres orígenes.
2. Elige el origen:
   - **Photos & videos** — elige fotos y clips de la fototeca.
   - **Take photo** — dispara ahora y sube la foto directamente a esta carpeta.
   - **Files** — elige documentos o archivos RAW desde la app Archivos (iPhone) o el selector de archivos (Android).

<img src="/support/images/en/captures/ios/upload-source-sheet-ios-dark-01.png" alt="Hoja de subida de RcloneView Mobile para el destino Home NAS WebDAV, Documents, con las opciones Photos and videos, Take photo y Files" class="img-phone img-center" />

3. Selecciona los archivos y confirma.

Ahora deberías ver las subidas en la pestaña **Transfers** en "Preparing" e "In progress", y luego en "Recently completed". Si un nombre ya existe en la carpeta, **Add numbers and continue** conserva ambos archivos.

### Haz la segunda copia

Repite los pasos 4 y 5 con `Offsite Bucket`. Sube desde el teléfono una segunda vez: **Move** y **Copy** en el explorador de archivos funcionan solo dentro de una nube, así que no pueden copiar la carpeta del NAS al bucket.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Comprueba que ha funcionado

1. Abre `My NAS` y la carpeta de la sesión. Todos los archivos deberían aparecer con su tamaño y fecha.
2. Abre la pestaña **Transfers**. No debería quedar nada en "Failed". **Transfer history** conserva el registro después de cerrar la app.
3. Para un archivo que quieras compartir con un editor, tócalo, elige **Get info** y **Copy path**.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Orígenes de subida | **Photos & videos**, **Take photo**, **Files** | Igual |
| "My device" en la app | Solo la carpeta propia de la app: Archivos > En mi iPhone > RcloneView | Todo el almacenamiento compartido tras conceder "All files access" |
| Dónde guarda **Download** | App Archivos > RcloneView | Download/RcloneView |
| Conseguir PLUS | Compra dentro de la app | Una clave de licencia, o importación por QR desde RcloneView Desktop |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Save and verify** falla con el NAS | URL, puerto, usuario o contraseña incorrectos, o el servicio WebDAV/SFTP/SMB está apagado | Abre la misma dirección desde un ordenador con el mismo usuario, corrige el formulario y verifica de nuevo |
| Las subidas acaban en "Failed" fuera de casa | La dirección del NAS solo funciona en tu red doméstica | Toca **Retry all** cuando vuelvas al Wi-Fi de casa |
| El bucket sigue vacío o da error al abrirlo | `region` o `endpoint` incorrectos, o una clave sin permiso de escritura | Copia el endpoint de la lista de regiones de tu proveedor y revisa los permisos de la clave |
| Aparece "Re-authenticate" | Ha caducado el inicio de sesión de una nube | Tócalo e inicia sesión de nuevo; la configuración del remoto se mantiene |
| "Media backup is a PLUS feature" | Abriste la pestaña **Media Backup** (PLUS) con Free | La subida manual desde el explorador de archivos sigue siendo Free; Media Backup (PLUS) necesita una licencia PLUS |

## Ve más allá

Subir a mano encaja con una sesión seleccionada. Cuando quieras que cada foto y vídeo nuevo salga del teléfono por sí solo, eso es **Media Backup** (PLUS): copia los elementos nuevos y existentes del carrete a una carpeta elegida, nunca borra archivos de la nube y hace copia de seguridad de ambos archivos de un par RAW+JPG. Después, un trabajo Sync (PLUS) en la pestaña **Sync** puede copiar esa carpeta del NAS al bucket, de nube a nube.

## Qué es gratis y qué necesita PLUS

- Añadir un NAS o un bucket S3, y la importación por QR desde RcloneView Desktop: Free.
- Explorar, subir, descargar, **New folder**, renombrar, mover y copiar dentro de una nube: Free.
- La pestaña **Transfers**, **Retry** y **Transfer history**: Free.
- Media Backup y trabajos Sync: PLUS.

iPhone: compra PLUS dentro de la app. Android: actívalo con una clave de licencia o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con la sesión en el NAS y en el bucket, lee [RcloneView Mobile: copia de seguridad, streaming y sincronización del teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) para ver qué más hace la app con los mismos dos remotos. ¿Ya usas RcloneView Desktop? Importa todos sus remotos al teléfono con un solo QR, y una licencia PLUS cubre ambas apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [rclone S3](https://rclone.org/s3/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone SMB](https://rclone.org/smb/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server) · [URL de servicio de Wasabi](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Guías relacionadas:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [AWS S3 y almacenamiento compatible con S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Copia de seguridad automática de fotos de Android a un Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [RcloneView Mobile: copia de seguridad, streaming y sincronización del teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Copia de seguridad 3-2-1 en casa: un NAS más una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
