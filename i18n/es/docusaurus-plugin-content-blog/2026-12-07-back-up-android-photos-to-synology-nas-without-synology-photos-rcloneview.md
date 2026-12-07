---
slug: back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview
title: "Haz copia de seguridad automática de las fotos de Android en un NAS Synology (sin Synology Photos) — por SMB, SFTP o WebDAV"
authors:
  - casey
description: "Haz copia de seguridad automática de las fotos de Android en un NAS Synology con RcloneView Mobile por SMB, SFTP o WebDAV: sin Synology Photos, solo una carpeta compartida y la app."
keywords:
  - Copia de seguridad automática de fotos de Android en un NAS Synology (sin Synology Photos)
  - copia de seguridad de fotos de Android en NAS Synology
  - copia de fotos de Android en Synology sin Synology Photos
  - copia de seguridad de fotos de Android por SMB
  - copia de seguridad de fotos de Android por SFTP
  - copia de seguridad de fotos de Android por WebDAV
  - app Android para copia de fotos en NAS Synology
  - RcloneView Mobile Media Backup NAS
  - copia de seguridad automática del móvil en el NAS de casa
tags:
  - RcloneView
  - mobile
  - android
  - synology
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Haz copia de seguridad automática de las fotos de Android en un NAS Synology (sin Synology Photos) — por SMB, SFTP o WebDAV

:::tip[Respuesta rápida]

- RcloneView Mobile se conecta directamente a una carpeta compartida de tu Synology por SMB, SFTP o WebDAV, y **Media Backup** (PLUS) copia allí en segundo plano las fotos y vídeos nuevos y existentes. En el NAS no se instala nada aparte del servicio de archivos.
- Seis pasos: preparar un usuario y una carpeta en DSM, activar PLUS, añadir el NAS y elegir la carpeta, la estructura y las reglas. Ten a mano la dirección del NAS, el usuario y la contraseña.
- Añadir el NAS y explorarlo es gratis. Media Backup es PLUS; en Android se activa con una clave de licencia o con la importación por QR desde RcloneView Desktop.

:::

Tu Synology ya guarda los documentos familiares y las copias de seguridad del portátil viejo, y quieres tener allí también el carrete del móvil, sin instalar una suite de fotos. Necesitas que cada foto y vídeo nuevo de tu móvil Android se copie solo a una carpeta del NAS mientras el móvil está en el Wi-Fi de casa.

<!-- truncate -->

## Antes de empezar

- Un móvil Android con Android 7.0 o posterior.
- Un NAS Synology en tu red doméstica, con su dirección local (por ejemplo `192.168.1.20`) o un nombre de host.
- Un usuario de DSM que pueda escribir en una carpeta compartida. Un usuario dedicado y una carpeta como `phone-backup` mantienen la copia separada del resto.
- Un servicio de archivos activado en DSM: SMB, SFTP o WebDAV (consulta la tabla de abajo).
- Una licencia PLUS: Media Backup (PLUS) la necesita, y la app no tiene prueba dentro de la app.
- La primera ejecución sube todo el carrete: empiézala con Wi-Fi y el móvil cargando.

La copia escribe archivos normales en la carpeta compartida. No necesita Synology Photos ni ningún otro paquete en el NAS.

## Elige cómo llega el móvil al NAS

RcloneView Mobile llega al NAS mediante los backends de protocolo de rclone, que forman parte de sus 68 nubes. Elige el que tu NAS ya ofrece.

| Protocolo | Qué activar en DSM | Qué pide el formulario de la app |
|---|---|---|
| SMB | El servicio SMB ([Synology: servicio de archivos Windows/macOS](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_winmacnfs_winmac)). Si tus ordenadores ya abren las carpetas compartidas del NAS, está activado | `host`, `user`, `pass`; el nombre del recurso compartido es la primera carpeta de la ruta ([rclone SMB](https://rclone.org/smb/)) |
| SFTP | El servicio SFTP ([Synology: SFTP](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/file_ftp_sftp)) | `host`, `user`, `pass` y `port` si lo cambiaste ([rclone SFTP](https://rclone.org/sftp/)) |
| WebDAV | El paquete WebDAV Server ([Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)) | **Url**, **User**, **Pass** ([rclone WebDAV](https://rclone.org/webdav/)) |

Una dirección local como `192.168.1.20` solo llega al NAS desde tu red doméstica. Las subidas hechas fuera fallan y esperan a **Retry**, algo que encaja con un móvil que vuelve a casa cada tarde.

## Configúralo

### Paso 1 — Prepara el usuario y la carpeta en el NAS

1. En DSM, crea la carpeta compartida para la copia, por ejemplo `phone-backup`.
2. Da a tu usuario de DSM permiso de lectura/escritura sobre ella.
3. Activa el servicio de archivos que elegiste arriba.

Ahora deberías poder abrir `phone-backup` desde un ordenador con la contraseña de ese usuario.

### Paso 2 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde Google Play.
2. En **Settings**, abre License Management y usa **Register license** (tu correo y la clave de 16 caracteres). Si RcloneView Desktop en tu ordenador ya tiene PLUS, **Import QR from desktop** trae la licencia junto con tus remotos.

Ahora deberías ver tu licencia, y no "Using RcloneView for free", en **Settings**.

### Paso 3 — Añade el NAS

1. En la pantalla de bienvenida toca **Add manually**, o abre más tarde el selector **Add a cloud**.
2. Busca en "File Servers" o escribe `WebDAV`, `SFTP` o `SMB` en el cuadro de búsqueda.
3. Ponle un nombre al remoto, por ejemplo `My NAS`, y rellena los campos de la tabla. Para WebDAV, la **Url** es la dirección de tu NAS con el puerto de WebDAV Server y `https://`.
4. Toca **Save and verify**.

Ahora deberías ver `My NAS` en "My clouds", en la pestaña **Home**. Ábrelo y navega hasta `phone-backup` para confirmar que el usuario ve la carpeta.

<img src="/support/images/en/captures/ios/add-cloud-webdav-form-ios-dark-01.png" alt="Formulario Add WebDAV de RcloneView Mobile con el nombre de remoto My NAS, la Url https://nas.example.com/webdav, el usuario demo, un campo Pass vacío, Advanced settings y el botón Save and verify" class="img-phone img-center" />

La dirección de la captura es un ejemplo. La contraseña se guarda en el Android Keystore.

¿Ya tienes el NAS en RcloneView Desktop? Elige **Import**, escanea el QR de **Send to Mobile** e introduce el PIN de 6 dígitos. Así no tienes que escribir la dirección ni la contraseña.

### Paso 4 — Apunta Media Backup a la carpeta del NAS

1. Toca la pestaña **Media Backup**, recorre la introducción y permite el acceso a fotos y vídeos.
2. En "Where do we back up?", selecciona `My NAS`.
3. Indica la carpeta de copia dentro del recurso compartido, por ejemplo `phone-backup/media-backup` (con SMB, el nombre del recurso va primero).

Ahora deberías ver el NAS seleccionado y la ruta de destino completa en la vista previa.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Pantalla Where do we back up? de RcloneView Mobile con el remoto Home NAS WebDAV seleccionado, también SFTP Server, S3 Archive y Encrypted NAS en la lista, media-backup como carpeta de copia y una vista previa de la ruta" class="img-phone img-center" />

La captura usa un remoto de demostración llamado Home NAS WebDAV; en tu lista aparece `My NAS`. Un móvil tiene un solo destino de copia. Elige aquí el NAS y copia desde el NAS a otro sitio cuando quieras una segunda copia (consulta Ir más allá).

### Paso 5 — Elige la estructura de carpetas

1. En "Folder layout", deja **Year / Month folders**.

Ahora deberías ver la estructura en el resumen; el NAS recibe carpetas del tipo `2026/12`.

### Paso 6 — Define las reglas de copia y empieza

1. En "Backup rules", deja **Only on Wi-Fi** activado y **Minimum battery** en 30 %.
2. Mantén **Photos** y **Videos** activados; activa las capturas de pantalla si las quieres.
3. Toca **Start backup**.

Ahora deberías ver "Looking through your media" mientras la app examina la biblioteca, y después el recuento de subidas.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Pantalla Backup rules de RcloneView Mobile con Only on Wi-Fi activado, Minimum battery 30 %, Photos y Videos activados, Screenshots desactivado y el botón Start backup" class="img-phone img-center" />

Los archivos llegan al NAS en su formato original: HEIC no se convierte y los pares RAW+JPG se suben ambos.

## Mantenlo en marcha en segundo plano

En Android, Media Backup se ejecuta como servicio en primer plano después de salir de la app. La gestión de batería del fabricante aún puede detenerlo, así que configura el uso de batería de la app como **Unrestricted**, como sugiere la app. Si no avanza nada durante un día, recibes el recordatorio "Backup hasn't progressed for a day".

## Comprueba que funcionó

1. En la pestaña **Home**, abre `My NAS` y entra en las carpetas `Year / Month`. Las fotos más recientes deberían estar allí.
2. En la pestaña **Media Backup**, toca **Run check now** en "Check backup integrity". La app compara los archivos multimedia del móvil con la copia del NAS.
3. Activa **Monthly auto check** para que la comparación se repita sola.

Ahora deberías ver `All items verified ({count})`. "Missing files detected" significa que algunos elementos nunca llegaron; la comprobación los vuelve a subir.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone y Android

| | Android | iPhone |
|---|---|---|
| Copia en segundo plano | Servicio en primer plano; configura el uso de batería como **Unrestricted** | iOS decide cuándo puede ejecutarse la app, así que la mayoría de las subidas ocurren con la app abierta |
| Acceso a fotos | Lee los originales con datos de ubicación | "Only the photos you selected will be backed up" si concediste acceso limitado |
| Obtener PLUS | Clave de licencia o importación por QR desde RcloneView Desktop | Compra dentro de la app, clave de licencia o importación por QR |

## Ir más allá

- **Free up space** (PLUS, dentro de Media Backup) elimina fotos del móvil solo después de que cada una coincida con su copia en el NAS. Requiere Android 11+. Toca **Start check** y luego `Remove {count} ({size})`; los elementos eliminados permanecen 30 días en la papelera del sistema y en la **Trash** de la app.
- **Una copia fuera de casa:** un trabajo Sync (PLUS) en la pestaña **Sync** puede copiar `phone-backup` del NAS a una nube como Backblaze B2. Elige **Backup** como operación para que no se elimine nada en el destino.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Save and verify** falla | Dirección, puerto o contraseña incorrectos, o el servicio de archivos está desactivado | Comprueba el servicio en DSM e inicia sesión desde un ordenador con el mismo usuario |
| Las subidas fallan cuando estás fuera | La dirección del NAS es de la red doméstica | Toca **Retry** en casa, o deja **Only on Wi-Fi** activado y deja que se ponga al día |
| Las subidas se detienen con la pantalla apagada | La gestión de batería pausó la app | Configura el uso de batería como **Unrestricted** |
| "Media backup is a PLUS feature" | No hay licencia PLUS en el móvil | **Register license** o importa el QR desde RcloneView Desktop |
| Un motivo de error en algunos elementos | El usuario no tiene permiso de escritura en la carpeta | Da al usuario de DSM lectura/escritura en el recurso compartido y toca **Retry** |

## Preguntas frecuentes

**Si borro una foto en el móvil, ¿desaparece del NAS?** No. Media Backup solo copia ("We never delete cloud files").

**¿Se conservan las Live Photos?** Solo se copia la imagen fija.

## Qué es gratis y qué necesita PLUS

- Añadir el NAS, la importación por QR desde el escritorio y explorar archivos: gratis.
- Media Backup y Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).
- Trabajos Sync en la pestaña Sync: PLUS.

iPhone: compra PLUS dentro de la app. Android: actívalo con una clave de licencia o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con las fotos en el NAS, dales una copia fuera de casa: [Copia 3-2-1 en casa: un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) lo configura desde tu ordenador.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [rclone SMB](https://rclone.org/smb/) · [rclone SFTP](https://rclone.org/sftp/) · [rclone WebDAV](https://rclone.org/webdav/) · [Synology: WebDAV Server](https://kb.synology.com/en-global/DSM/help/WebDAVServer/webdav_server)

---

**Guías relacionadas:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Copia 3-2-1 en casa: un NAS y una nube, configurada desde tu escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [RcloneView Mobile: copia, reproduce y sincroniza tu móvil con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Synology → nube, fácil: copias externas y sincronización con RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
