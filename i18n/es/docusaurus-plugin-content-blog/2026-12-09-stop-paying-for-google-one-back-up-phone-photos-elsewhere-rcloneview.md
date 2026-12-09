---
slug: stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview
title: "¿Almacenamiento de Google lleno? Mantén las nuevas fotos del móvil respaldadas en otra nube — OneDrive, Dropbox o pCloud"
authors:
  - steve
description: "¿Almacenamiento de Google lleno? Mantén las nuevas fotos del móvil respaldadas en OneDrive, Dropbox o pCloud con Media Backup de RcloneView Mobile, en iPhone y Android, paso a paso."
keywords:
  - '¿Almacenamiento de Google lleno? Respaldar las nuevas fotos del móvil en otra nube'
  - almacenamiento de Google lleno fotos del móvil
  - copia de seguridad de fotos del móvil en OneDrive en vez de Google Fotos
  - copia de seguridad automática de fotos del iPhone en Dropbox
  - copia de seguridad de fotos de Android en pCloud
  - copia de seguridad de fotos familiares sin Google One
  - copia de seguridad automática de fotos en otra nube
  - RcloneView Mobile Media Backup
  - app RcloneView Photo Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Almacenamiento de Google lleno? Mantén las nuevas fotos del móvil respaldadas en otra nube — OneDrive, Dropbox o pCloud

:::tip[Respuesta rápida]

- Dirige la copia de seguridad de fotos del móvil a una nube donde ya tengas espacio: **Media Backup** (PLUS) de RcloneView Mobile sube las fotos y vídeos de tu móvil a una carpeta de OneDrive, Dropbox o pCloud, y sigue añadiendo los nuevos.
- Seis pasos en la app en iPhone o Android; luego desactiva la copia de seguridad en Google Fotos para que las fotos nuevas dejen de contar en la cuota de Google. Ten a mano tu inicio de sesión de OneDrive, Dropbox o pCloud.
- Añadir la nube y explorar archivos es gratis. Media Backup es PLUS: en iPhone por compra dentro de la app; en Android con una clave de licencia o importando el QR desde RcloneView Desktop.
- **Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

El aviso de "almacenamiento lleno" no deja de aparecer, y las fotos de tus hijos son la razón. El almacenamiento gratuito de cada cuenta de Google se comparte entre Gmail, Google Drive y Google Fotos ([Ayuda de Google One](https://support.google.com/googleone/answer/9312312), a diciembre de 2026), así que cada nuevo vídeo de la función del colegio también se come espacio de tu correo. Ya pagas un plan familiar de Microsoft 365, una cuenta de Dropbox o de pCloud, y preferirías que las fotos nuevas fueran allí.

<!-- truncate -->

## Qué cambia y qué no

- **Cubre las fotos y vídeos de tu móvil**: los que ya están y cada uno nuevo que hagas.
- **No mueve tu biblioteca actual de Google Fotos.** Las apps de terceros no pueden leerla a través de la API de Google: desde el 31 de marzo de 2025, la Google Photos Library API solo gestiona el contenido que la propia app subió ([Google Photos APIs updates](https://developers.google.com/photos/support/updates), a diciembre de 2026). Para obtener una copia de todo lo que ya está en Google Fotos, usa Google Takeout, como en [Copia de seguridad de Google Fotos con Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

## Antes de empezar

- Un móvil con iOS 15 o posterior, o Android 7.0 o posterior.
- Una cuenta de OneDrive, Dropbox o pCloud con espacio para tus fotos, y su contraseña.
- Una licencia PLUS: Media Backup (PLUS) la necesita y la app no tiene prueba dentro de la app.
- Wi-Fi y un cargador cerca para la primera ejecución: sube todo lo que ya está en el móvil.

## Configurarlo

### Paso 1 — Instalar la app y conseguir PLUS

1. Instala **RcloneView: Photo Backup** desde el App Store o Google Play.
2. Consigue PLUS:
   - **iPhone:** cómpralo en la app ("Plus Yearly" o "Plus Lifetime"). La compra también envía una clave de licencia a tu correo, que RcloneView Desktop también acepta.
   - **Android:** usa **Register license** con tu correo y la clave de 16 caracteres, o importa el QR desde RcloneView Desktop.

Ahora deberías ver tu licencia en **Settings**, por ejemplo "Lifetime License" o "Subscription · until \{date\}", en lugar de "Using RcloneView for free".

### Paso 2 — Añadir OneDrive, Dropbox o pCloud

1. En la primera pantalla, toca **Add manually** (o **Import** si la nube ya está en RcloneView Desktop).
2. En "Add a cloud", escribe `OneDrive`, `Dropbox` o `pCloud` en el cuadro de búsqueda y elígelo.
3. Inicia sesión en la página que se abre dentro de la app y permite el acceso.

Ahora deberías ver la nube en "My clouds" en la pestaña **Home**. Tócala y abre una carpeta una vez, para asegurarte de que el inicio de sesión funciona.

### Paso 3 — Abrir Media Backup y permitir el acceso a las fotos

1. Toca la pestaña **Media Backup** y sigue la introducción.
2. Permite el acceso a fotos y vídeos cuando el móvil lo pida.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Primera pantalla de Media Backup en RcloneView Mobile: Keep your photos and videos safe, con tarjetas de cualquier nube, solo Wi-Fi y no borrar nunca archivos de la nube, y un botón Start backup" class="img-phone img-center" />

En iPhone, si permites solo algunas fotos, la app indica "Only the photos you selected will be backed up". Para un archivo familiar, permite el acceso completo o toca "Change selection" más tarde.

Ahora la siguiente pantalla debería preguntar "Where do we back up?".

### Paso 4 — Elegir la nube y una carpeta

1. En "Where do we back up?", toca la nube del paso 2.
2. Define la carpeta de copia de seguridad. Si ambos padres respaldan en el mismo OneDrive o Dropbox, da a cada móvil su propia carpeta, por ejemplo `photos-mom` y `photos-dad`.
3. Comprueba la ruta completa en la línea de vista previa.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Pantalla Where do we back up? de RcloneView Mobile con Home NAS WebDAV seleccionado entre SFTP Server, S3 Archive y Encrypted NAS, media-backup como carpeta de copia de seguridad y una vista previa de la ruta" class="img-phone img-center" />

La captura muestra servidores de demostración; tu nube aparece en la misma lista.

Cada móvil tiene un único destino de copia de seguridad.

### Paso 5 — Elegir la estructura de carpetas

1. En "Folder layout", deja **Year / Month folders**, el valor predeterminado.

Las carpetas por año y mes hacen que "Navidad 2026" sea fácil de encontrar dentro de años.

### Paso 6 — Definir las reglas y empezar

1. En "Backup rules", deja **Only on Wi-Fi** activado, para que unas vacaciones en el extranjero no gasten tus datos móviles.
2. Deja **Minimum battery** en 30 %.
3. Deja **Photos** y **Videos** activados. Las capturas de pantalla están desactivadas por defecto; actívalas solo si las quieres.
4. Toca **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Pantalla Backup rules de RcloneView Mobile con Only on Wi-Fi activado, Minimum battery al 30 por ciento, Photos y Videos activados, Screenshots desactivado y el botón Start backup" class="img-phone img-center" />

Ahora deberías ver "Looking through your media" mientras la app analiza, y luego un contador de subidas. Las fotos se suben en su formato original: HEIC sigue siendo HEIC, y en los pares RAW+JPG se suben ambos.

### Paso 7 — Evitar que Google Fotos llene el almacenamiento de Google

Hazlo solo después de que la comprobación de integridad de "Comprueba que funcionó" diga que todos los elementos están verificados, para que nunca haya un hueco.

1. Abre la app Google Fotos y toca tu foto de perfil.
2. Toca **Photos settings** › **Backup** y desactiva **Backup** ([Ayuda de Google Fotos](https://support.google.com/photos/answer/6193313), pasos para Android, a diciembre de 2026).

Ahora deberías ver el interruptor **Backup** desactivado en Google Fotos; las fotos nuevas solo van a tu otra nube.

## Comprueba que funcionó

1. En la pestaña **Media Backup**, toca **Run check now** en "Check backup integrity". Compara el contenido de tu móvil con las copias en la nube.
2. Espera a "All items verified (\{count\})". Si dice "Missing files detected", la app vuelve a subir lo que falta; después, ejecuta la comprobación otra vez.
3. Activa **Monthly auto check**.
4. Abre la nube en la pestaña **Home**, o en tu ordenador, y mira dentro de una carpeta `Year/Month`.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Subidas en segundo plano | iOS decide cuándo puede ejecutarse la app en segundo plano, así que la mayor parte de la subida ocurre con la app abierta. Ábrela con Wi-Fi de vez en cuando | Se ejecuta como servicio en primer plano. Ajusta el uso de batería de la app a "Unrestricted" para que el ahorro de batería del fabricante no la detenga |
| Live Photos | Solo se respalda la imagen fija | — |
| Conseguir PLUS | Compra dentro de la app | Clave de licencia, o importar el QR desde RcloneView Desktop |
| Free up space (PLUS) | Disponible | Android 11 o posterior |

## Ir más allá: libera también el móvil

Cuando la comprobación diga que todo está verificado, **Free up space** (PLUS, dentro de Media Backup) elimina del móvil solo los elementos que coinciden con su copia en la nube. Toca **Start check** y luego el botón `Remove {count} ({size})`. Los elementos eliminados van a "Eliminado recientemente" en iPhone, o a la papelera del sistema y a la **Trash** de la app en Android, durante 30 días. Las copias en OneDrive, Dropbox o pCloud nunca se tocan. En un iPhone con Fotos en iCloud activado, eliminar una foto también la elimina de iCloud y de tus otros dispositivos Apple.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| "Media backup is a PLUS feature" | No hay licencia PLUS en este móvil | Compra PLUS en la app (iPhone), o usa **Register license** / importa el QR desde el escritorio (Android) |
| "Backup hasn't progressed for a day" | No hay Wi-Fi, o la batería está por debajo de **Minimum battery** | Conéctate a Wi-Fi y carga, o ajusta "Backup rules" |
| Las subidas se detienen al cerrar la app (Android) | El ahorro de batería restringe la app | Ajusta el uso de batería a "Unrestricted" |
| Las subidas van muy lentas en iPhone | iOS deja que la app se ejecute en segundo plano solo de vez en cuando | Deja la app abierta con Wi-Fi y cargando hasta que termine la primera ejecución |
| Un elemento falla con un mensaje de inicio de sesión | El inicio de sesión de OneDrive, Dropbox o pCloud caducó | Usa "Re-authenticate" en la nube y luego toca **Retry** |

## Preguntas frecuentes

**¿Esto libera espacio en mi cuenta de Google?** No por sí solo. Evita que se sumen fotos nuevas una vez desactivada la copia de seguridad de Google Fotos. El espacio solo vuelve cuando eliminas elementos de Google Fotos, así que haz antes una copia con Takeout.

**¿Funciona con 68 nubes o solo con estas tres?** RcloneView Mobile funciona con 68 nubes. OneDrive, Dropbox y pCloud son simplemente opciones habituales para las familias.

## Qué es gratis y qué necesita PLUS

- Añadir OneDrive, Dropbox o pCloud, explorar, subir y descargar archivos: gratis.
- Media Backup (copia de seguridad automática de fotos y vídeos): PLUS.
- Check backup integrity: PLUS, parte de Media Backup.
- Free up space: PLUS (Android 11 o posterior en Android).

iPhone: compra PLUS en la app. Android: actívalo con una clave de licencia, o importando el QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

¿Tienes ya varios años de fotos en Google Fotos? Expórtalas una vez con Google Takeout y cópialas a la misma nube, siguiendo [Copia de seguridad de Google Fotos con Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview). Si usas RcloneView en un ordenador, puedes importar todos sus remotos con un QR (**Send to Mobile**) en lugar de iniciar sesión de nuevo en cada móvil, y una licencia PLUS cubre ambas apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Ayuda de Google One: cómo funciona tu almacenamiento de Google](https://support.google.com/googleone/answer/9312312) · [Ayuda de Google Fotos: hacer copias de seguridad de fotos y vídeos](https://support.google.com/photos/answer/6193313) · [Google Photos APIs: actualizaciones](https://developers.google.com/photos/support/updates)

---

**Guías relacionadas:**

- [Tipos de licencia de RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/free-license-vs-plus-license)
- [RcloneView Mobile: copia de seguridad, streaming y sincronización del móvil con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Cómo hacer copia de seguridad de Google Fotos en un disco externo o NAS — Google Takeout + RcloneView](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview)
- [¿Almacenamiento en la nube lleno? 5 formas de liberar espacio en varias nubes](https://rcloneview.com/support/blog/cloud-storage-full-free-up-space-multiple-clouds-rcloneview)

<CloudSupportGrid />
