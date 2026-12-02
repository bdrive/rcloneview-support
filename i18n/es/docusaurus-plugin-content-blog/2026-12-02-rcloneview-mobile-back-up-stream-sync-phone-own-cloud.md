---
slug: rcloneview-mobile-back-up-stream-sync-phone-own-cloud
title: "RcloneView Mobile: haz copias de seguridad, transmite y sincroniza tu teléfono con tu propia nube"
authors:
  - kai
description: "RcloneView Mobile hace copias de seguridad de las fotos del teléfono, transmite contenido multimedia y sincroniza carpetas con Google Drive, OneDrive, Amazon S3 o tu NAS — 68 nubes, sin necesidad de cuenta."
keywords:
  - RcloneView Mobile
  - copia de seguridad del teléfono en tu propia nube
  - copia de seguridad de fotos del teléfono en Google Drive
  - transmitir vídeos de la nube en el teléfono
  - sincronizar el teléfono con Amazon S3
  - copia de seguridad del teléfono en Synology NAS
  - app de rclone para Android y iPhone
  - RcloneView Photo Backup
  - importar remotos de rclone al teléfono
tags:
  - RcloneView
  - mobile
  - android
  - ios
  - backup
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RcloneView Mobile: haz copias de seguridad, transmite y sincroniza tu teléfono con tu propia nube

> Guarda las fotos, vídeos y carpetas de tu teléfono en el almacenamiento que ya pagas y controlas, sin comandos y sin una cuenta nueva.

La mayoría de las apps de copia de seguridad para móviles te empujan a su propia nube. RcloneView Mobile funciona al revés: se comunica directamente con 68 nubes, incluidas Google Drive, OneDrive, Amazon S3 y tu propio NAS, sin servidor intermediario y sin inicio de sesión. Si nunca has configurado una copia de seguridad en la nube, esta guía te muestra qué hace la app y cómo poner en marcha tu primera copia de seguridad en pocos minutos.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

<!-- truncate -->

## Conecta tu nube de dos maneras

Ambas opciones son gratuitas. **Add manually** abre el selector "Add a cloud", agrupado en Frequently used, Object Storage, File Servers, Cloud Drives y Wrappers. Google Drive y OneDrive inician sesión a través de un navegador; Amazon S3 solicita tus claves de acceso; un Synology NAS se puede añadir desde File Servers, por ejemplo mediante SFTP o WebDAV.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="RcloneView Mobile en iPhone: el selector Add a cloud con los grupos Frequently used y Object Storage" class="img-phone img-center" />

**Import from Desktop** es más rápido si ya usas RcloneView en un ordenador. Elige **Send to Mobile** en el escritorio, escanea el código QR con "Start QR Scan" e introduce el PIN de 6 dígitos. El QR está cifrado y caduca a los 60 segundos, y nada pasa por un servidor. Las credenciales se quedan en el iOS Keychain o en el Android Keystore.

<img src="/support/images/en/captures/ios/qr-import-desktop-ios-dark-01.png" alt="RcloneView Mobile en iPhone: pasos de Import from Desktop con el botón Start QR Scan" class="img-phone img-center" />

En la versión gratuita puedes explorar, subir, descargar, renombrar y eliminar archivos en todas las nubes conectadas.

## Haz copias de seguridad de fotos y vídeos automáticamente

**Media Backup** (PLUS) sube las fotos y vídeos nuevos y existentes a una carpeta de la nube que elijas. La configuración pregunta "Where do we back up?" y después por la estructura de carpetas; "Year / Month folders" es la opción predeterminada. Los archivos conservan su formato original (HEIC no se convierte) y la app nunca elimina archivos de la nube.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Media Backup de RcloneView Mobile en iPhone: elegir dónde guardar la copia de fotos y vídeos" class="img-phone img-center" />

Los valores predeterminados protegen tu plan de datos: "Only on Wi-Fi" está activado y "Minimum battery" es del 30 %. En Android, la copia de seguridad se ejecuta como servicio en primer plano; en iPhone, iOS decide cuándo puede trabajar la app en segundo plano, por lo que la mayor parte de la subida ocurre mientras la app está abierta. Una vez verificados los elementos en la nube, **Free up space** (PLUS, Android 11+ en Android) elimina del teléfono solo las copias coincidentes.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Reglas de copia de RcloneView Mobile en iPhone: Only on Wi-Fi y batería mínima del 30 %" class="img-phone img-center" />

## Transmite sin descargar

**Streaming** (PLUS) reproduce vídeos, música y fotos directamente desde la nube —un vídeo de vacaciones en OneDrive o una carpeta de música en S3— sin guardar archivos en el teléfono. Incluye puntos de reanudación, subtítulos y audio en segundo plano.

<img src="/support/images/en/captures/ios/video-player-ios-dark-01.png" alt="RcloneView Mobile en iPhone reproduciendo un vídeo directamente desde un NAS, con controles de subtítulos y audio" class="img-phone img-center" />

## Mantén las carpetas sincronizadas

La **Sync tab** (PLUS) ejecuta trabajos de carpetas entre nubes o entre el teléfono y la nube. Elige **Backup** (el destino nunca se elimina) o **Sync** (el destino coincide con el origen) y revisa "Preview changes" antes de la primera ejecución. Una programación puede usar "Notify me", que envía un recordatorio que tocas para ejecutar. "Run automatically" inicia el trabajo por sí solo: en Android, a la hora programada; en iPhone, iOS decide cuándo se ejecuta y, si no puede ejecutarse en una hora, recibes una notificación que tocas para ejecutarlo.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="RcloneView Mobile en iPhone: elegir Manual only, Notify me o Run automatically para un trabajo de Sync" class="img-phone img-center" />

## Primeros pasos

1. **Instala RcloneView: Photo Backup** desde [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) o la [App Store](https://apps.apple.com/app/id6773249753).
2. Añade tu nube manualmente o importa todos los remotos de RcloneView Desktop con un solo QR; una licencia PLUS cubre ambas apps.
3. Activa PLUS: en Android con una clave de licencia o importación por QR desde el escritorio; en iPhone, también dentro de la app.
4. Abre Media Backup, elige la carpeta de destino e inicia tu primera copia de seguridad.

Los recuerdos de tu teléfono acaban en la nube que tú eliges, organizados como prefieras.

---

**Guías relacionadas:**

- [Cómo hacer una copia de seguridad de Google Fotos en un disco externo o NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [Cómo hacer una copia de seguridad, migrar y gestionar tu configuración de Rclone con RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Usa rclone en un Synology NAS con una GUI: sin necesidad de SSH](https://rcloneview.com/support/blog/rcloneview-synology-rclone-gui)

<CloudSupportGrid />
