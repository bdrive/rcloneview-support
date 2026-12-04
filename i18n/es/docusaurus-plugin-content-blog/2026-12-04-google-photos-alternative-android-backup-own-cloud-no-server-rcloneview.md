---
slug: google-photos-alternative-android-backup-own-cloud-no-server-rcloneview
title: "Alternativa a Google Photos sin servidor: haz una copia de seguridad de las fotos de Android en tu propia nube — Backblaze B2, OneDrive o tu NAS"
authors:
  - alex
description: "Una alternativa a Google Photos sin servidor: RcloneView Mobile hace copia de seguridad automática de las fotos y vídeos de Android en Backblaze B2, OneDrive o tu NAS Synology."
keywords:
  - alternativa a Google Photos sin servidor
  - copia de seguridad de fotos de Android en tu propia nube
  - copia de seguridad de fotos de Android en Backblaze B2
  - copia de seguridad de fotos de Android en un NAS Synology
  - copia de seguridad de fotos de Android en OneDrive
  - copia de seguridad de fotos autoalojada sin Docker
  - app de copia de seguridad automática de fotos Android
  - RcloneView Mobile Media Backup
  - comprobar la integridad de la copia de fotos
  - RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - android
  - backup
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Alternativa a Google Photos sin servidor: haz una copia de seguridad de las fotos de Android en tu propia nube — Backblaze B2, OneDrive o tu NAS

:::tip[Respuesta rápida]

- Instala RcloneView Mobile, añade Backblaze B2, OneDrive o tu NAS y activa **Media Backup** (PLUS): las fotos y vídeos nuevos y existentes del teléfono se suben a la carpeta que elijas. Nada que alojar, sin Docker, sin cuenta.
- Siete pasos en la app. Ten a mano el inicio de sesión o las claves de tu nube y haz la primera ejecución con Wi-Fi.
- Añadir nubes y navegar por los archivos es gratuito. Media Backup, Check backup integrity y Free up space son PLUS (Android: una clave de licencia o la importación por QR desde RcloneView Desktop).
- **Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Tu teléfono no deja de avisar de que el almacenamiento de Google está lleno, y la salida habitual es una galería autoalojada como Immich, que necesita un servidor que instalas y mantienes en marcha. Quieres algo más pequeño: que cada foto y cada vídeo de tu teléfono Android se copien automáticamente a un almacenamiento que ya controlas, ya sea un bucket de Backblaze B2, un plan de OneDrive que pagas de todos modos o el NAS Synology del armario.

<!-- truncate -->

## Antes de empezar

- Un teléfono Android con Android 7.0 o posterior. Free up space (PLUS), el último paso opcional, necesita Android 11+.
- Un destino y sus datos de acceso:
  - **Backblaze B2:** un Application Key ID y una Application Key ([cómo obtenerlos](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
  - **OneDrive:** tu cuenta de Microsoft; el inicio de sesión se hace en un navegador dentro de la app.
  - **NAS Synology:** SFTP o WebDAV activado, más un usuario y una contraseña ([configuración de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Una licencia PLUS: Media Backup (PLUS) la necesita, y RcloneView Mobile no tiene prueba dentro de la app.
- Wi-Fi y el teléfono cargado para la primera ejecución, que sube todo lo que ya hay en el teléfono.

Lo que esto no hace: hace copia de seguridad de las fotos y vídeos guardados en tu teléfono. Las fotos que solo están en Google Photos no se tocan, y las apps de terceros no pueden sacarlas mediante la API de Google: desde el 31 de marzo de 2025 la Google Photos Library API solo gestiona el contenido que subió la propia app conectada (a diciembre de 2026, [anuncio de Google](https://developers.google.com/photos/support/updates)). Para exportarlas, usa Google Takeout ([guía Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)). Esta guía no conecta ningún remoto de Google Photos.

## Configuración

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde Google Play.
2. Activa PLUS. En Android no hay compras dentro de la app: usa **Register license** (correo electrónico más la clave de 16 caracteres) o **Import QR from desktop** si RcloneView Desktop ya tiene tu licencia PLUS.

Ahora deberías ver el estado de tu licencia en **Settings**.

### Paso 2 — Añade tu nube

1. En la pantalla de bienvenida, elige **Add manually** (o **Import** si tus remotos ya están en RcloneView Desktop).
2. En "Add a cloud", escribe el proveedor en el cuadro de búsqueda, por ejemplo "B2", "OneDrive" o "SFTP".
3. Rellena el formulario: B2 pide el par de claves; OneDrive abre una página de inicio de sesión; SFTP o WebDAV piden la dirección del NAS, el usuario y la contraseña.

Ahora deberías ver la nube en "My clouds" en la pestaña **Home**. Ábrela una vez y navega por una carpeta para confirmar que el inicio de sesión funciona. Las credenciales se guardan en el Android Keystore.

### Paso 3 — Abre Media Backup y permite el acceso a las fotos

1. Toca la pestaña **Media Backup**.
2. Sigue la introducción y concede acceso a fotos y vídeos cuando Android lo pida.

Ahora deberías ver que la configuración empieza en "Where do we back up?". Media Backup lee los originales con los datos de ubicación intactos.

### Paso 4 — Elige dónde hacer la copia

1. En "Where do we back up?", elige la nube del paso 2.
2. Define la carpeta de copia, por ejemplo `media-backup`, y revisa la vista previa de la ruta.

Ahora deberías ver la nube elegida resaltada y la ruta de destino completa debajo.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="RcloneView Mobile Media Backup: Where do we back up? con Home NAS WebDAV seleccionado, SFTP Server, S3 Archive y Encrypted NAS en la lista, y media-backup como carpeta de copia con vista previa de la ruta" class="img-phone img-center" />

Un teléfono hace copia en un solo destino. Si quieres una segunda copia, haz la copia en una nube aquí y copia desde allí, por ejemplo con un trabajo Sync entre nubes (PLUS) en la pestaña **Sync** de la app.

### Paso 5 — Elige una estructura de carpetas

1. En "Folder layout", elige **Year / Month folders** (la predeterminada), **Year / Month / Day folders** o **Flat folder**.

Ahora deberías ver la estructura elegida en el resumen. Year / Month mantiene un NAS o un bucket de B2 fácil de recorrer años después.

### Paso 6 — Define las reglas de copia

1. En "Backup rules", deja **Only on Wi-Fi** activado (el valor predeterminado) salvo que tengas datos móviles ilimitados.
2. Mantén **Minimum battery** en el 30 % o súbelo.
3. Elige qué incluir: **Photos** y **Videos** están activados; las capturas de pantalla están desactivadas de forma predeterminada.

Ahora deberías ver un resumen de las reglas antes del paso final.

### Paso 7 — Inicia la copia

1. Toca **Start backup**.
2. Espera mientras "Looking through your media" revisa la biblioteca; después empieza la subida.

Ahora deberías ver un contador de progreso que termina con los elementos hechos, cero pendientes y cero errores.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="RcloneView Mobile Media Backup terminado: DONE 48/48 items, con Done 48, Pending 0 y Errors 0, las reglas de copia y la tarjeta Check backup integrity" class="img-phone img-center" />

Los archivos se suben en su formato original. HEIC sigue siendo HEIC, y los pares RAW+JPG se guardan los dos. La app nunca borra archivos de la nube.

## Mantenerlo en marcha en Android

Android ejecuta Media Backup como servicio en primer plano, así que sigue funcionando aunque cierres la app. Aun así, el ahorro de batería del fabricante puede detenerlo. Abre los ajustes de batería de la app y configura el uso de batería como **Unrestricted**, el ajuste que la propia app sugiere. Si las subidas se detienen un día, la app te avisa con "Backup hasn't progressed for a day".

## Comprobar que funcionó

1. En la pestaña **Media Backup**, busca "Check backup integrity" (PLUS), que compara el contenido del teléfono con la copia en la nube, y toca **Run check now**.
2. Espera el resultado.

Ahora deberías ver "All items verified" con un recuento. Si el resultado es "Missing files detected", la comprobación vuelve a subir los elementos que faltan por ti. Activa **Monthly auto check** para que se ejecute sola.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="RcloneView Mobile tras Check backup integrity: un aviso en la parte inferior dice All items verified (48)" class="img-phone img-center" />

También puedes abrir la nube desde la pestaña **Home** y recorrer las carpetas `Year/Month` para ver los archivos.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone y Android

| | Android | iPhone |
|---|---|---|
| Copia en segundo plano | Servicio en primer plano; configura el uso de batería como "Unrestricted" | iOS decide cuándo puede ejecutarse la app, así que la mayor parte de la subida ocurre con la app abierta |
| Free up space | Android 11+ | Disponible |
| Obtener PLUS | Clave de licencia o importación por QR desde el escritorio | Compra dentro de la app, clave de licencia o importación por QR |

## Ir más allá: liberar espacio en el teléfono

Una vez verificada la copia, **Free up space** elimina del teléfono solo los elementos que coinciden con su copia en la nube ("Only items that match their cloud copy are removed"). Toca **Start check**, revisa la lista y luego toca `Remove {count} ({size})`. Cada elemento se vuelve a comprobar con la nube antes, y en Android las fotos eliminadas quedan 30 días en la papelera del sistema y en la **Trash** de la app. Las copias en la nube nunca se tocan. No está disponible cuando Google Photos es el destino.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| La copia se detiene con la pantalla apagada | El ahorro de batería restringe la app | Configura el uso de batería como **Unrestricted** |
| "Backup hasn't progressed for a day" | Sin Wi-Fi, o batería por debajo del mínimo | Conéctate a Wi-Fi y carga, o ajusta **Backup rules** |
| Un elemento muestra un motivo de error | Sesión caducada o destino inaccesible | Toca **Retry**; si la sesión caducó, vuelve a autenticar la nube |
| "Media backup is a PLUS feature" | No hay licencia PLUS en este teléfono | **Register license**, o importa el QR desde RcloneView Desktop |
| "Missing files detected" | Algunas subidas nunca llegaron a la nube | Deja que la comprobación de integridad las vuelva a subir y ejecútala otra vez |

## Preguntas frecuentes

**¿Necesito un servidor?** No. Immich necesita un servidor; RcloneView Mobile se comunica directamente con tu nube o NAS —funciona con 68 nubes— sin servidor intermedio y sin cuenta.

**¿Moverá lo que ya está en Google Photos?** No. Hace copia del contenido del teléfono, nuevo y existente. Para las fotos que solo existen en Google Photos, usa Google Takeout.

**¿Puedo omitir algunas fotos?** Sí: marca los elementos con **Exclude from backup** y aparecerán en el filtro "Excluded".

## Qué es gratuito y qué necesita PLUS

- Añadir nubes, importación por QR desde el escritorio, navegación y transferencias: gratuitos.
- Media Backup: PLUS.
- Check backup integrity: PLUS (parte de Media Backup).
- Free up space: PLUS (Android 11+ en Android).

iPhone: compra PLUS dentro de la app. Android: actívalo con una clave de licencia o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

¿Ya usas RcloneView en un ordenador? Importa todos tus remotos desde RcloneView Desktop con un solo QR (**Send to Mobile**) en lugar de escribir claves en el teléfono, y una licencia PLUS cubre las dos apps. Para una visión general que incluye streaming y sincronización, lee [RcloneView Mobile: copia de seguridad, streaming y sincronización de tu teléfono](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Guías relacionadas:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [RcloneView Mobile: copia de seguridad, streaming y sincronización de tu teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Cómo hacer una copia de seguridad de Google Photos en un disco externo o un NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Synology → nube, fácil: copias externas y sincronización con RcloneView](https://rcloneview.com/support/blog/synology-to-cloud-backup-with-rcloneview)

<CloudSupportGrid />
