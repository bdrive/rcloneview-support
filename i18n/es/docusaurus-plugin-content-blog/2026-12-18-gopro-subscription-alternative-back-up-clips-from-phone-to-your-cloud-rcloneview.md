---
slug: gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview
title: "Alternativa a la suscripción de GoPro: haz una copia de seguridad de los clips de tu móvil en tu propia nube — Google Drive, OneDrive o Backblaze B2"
authors:
  - kai
description: "Una alternativa a la suscripción de GoPro: RcloneView Mobile hace una copia de seguridad de los clips de cámara de acción de tu móvil en Google Drive, OneDrive o Backblaze B2 y los verifica."
keywords:
  - Alternativa a la suscripción de GoPro copia de seguridad de los clips de tu móvil en tu propia nube
  - alternativa a la suscripción de GoPro
  - copia de seguridad de clips de GoPro del móvil a Google Drive
  - copia de seguridad de vídeos de cámara de acción en OneDrive
  - copia de seguridad de vídeos del móvil en Backblaze B2
  - copia de seguridad de grabaciones de cámara de acción sin suscripción
  - copia de seguridad automática de vídeos Android iPhone en tu propia nube
  - RcloneView Mobile Media Backup vídeos
  - verificar la copia de seguridad de vídeos del móvil en la nube
tags:
  - RcloneView
  - mobile
  - backup
  - google-drive
  - backblaze-b2
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Alternativa a la suscripción de GoPro: haz una copia de seguridad de los clips de tu móvil en tu propia nube — Google Drive, OneDrive o Backblaze B2

:::tip[Respuesta rápida]

- Guarda los clips desde la app de la cámara en la fototeca de tu móvil y deja que **Media Backup** (PLUS) de RcloneView Mobile copie cada foto y vídeo nuevo en una carpeta de Google Drive, OneDrive o Backblaze B2.
- Cinco pasos en el móvil: activar PLUS, añadir la nube, elegir la carpeta, el diseño y las reglas. **Check backup integrity** (PLUS) confirma que llegó cada clip.
- Añadir nubes y explorarlas es gratis. iPhone: compra dentro de la app. Android: una clave de licencia o importación por QR desde RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Grabas con una cámara de acción, pasas los mejores clips al móvil con la app de la cámara y la única otra copia vive en una nube de suscripción que estás pensando dejar. Quieres esos clips en un almacenamiento que ya pagas o controlas, subidos desde el Wi-Fi de hoteles y campings que se corta a mitad de un archivo 4K.

<!-- truncate -->

## Antes de empezar

- **Los clips deben estar en la fototeca del móvil.** Media Backup (PLUS) lee Fotos en iPhone y la galería en Android. Guarda o exporta cada clip allí desde la app GoPro Quik (o la app de DJI). RcloneView no se conecta a la cámara ni a la nube de GoPro y no puede importar desde ellas.
- **¿Vas a dejar la suscripción?** Revisa las condiciones de GoPro antes de cancelar para saber qué pasa con las grabaciones guardadas en su nube.
- **Un móvil** con iOS 15 o posterior, o Android 7.0 o posterior.
- **Una cuenta en la nube:** Google Drive, OneDrive o un bucket de Backblaze B2 con un **Application Key ID** y una **Application Key** ([Backblaze: crear claves de aplicación](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
- **Una licencia PLUS.** Media Backup la necesita y la app no tiene prueba dentro de la app.

## Configuración

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde Google Play o el App Store.
2. iPhone: compra PLUS en la app («Plus Yearly» o «Plus Lifetime»). Android: abre **Settings** › License Management y usa **Register license** (correo electrónico y clave de 16 caracteres) o **Import QR from desktop**.

Ahora deberías ver tu licencia en lugar de «Using RcloneView for free» en **Settings**.

### Paso 2 — Añade tu nube

1. En la pantalla de bienvenida toca **Add manually**, o abre el selector **Add a cloud** desde **Home**.
2. **Google Drive u OneDrive:** escribe su nombre en el cuadro de búsqueda, selecciónalo e inicia sesión en el navegador integrado.
3. **Backblaze B2:** busca `b2`, selecciónalo e introduce el Key ID en `account` y la Application Key en `key` ([rclone B2](https://rclone.org/b2/)).
4. Pon nombre al remoto, por ejemplo `ClipsB2`, y guarda.

Ahora deberías ver la nube en «My clouds» en la pestaña **Home**. La app habla directamente con 68 nubes, sin servidor intermedio. ¿Ya lo tienes configurado en RcloneView Desktop? Toca **Import** en su lugar, escanea el QR de **Send to Mobile** e introduce el PIN de 6 dígitos; no hace falta volver a iniciar sesión.

Google Drive en el móvil inicia sesión a través del cliente OAuth compartido de rclone, así que no podemos prometer cuánto tiempo seguirá estable esa sesión. Para un archivo del que quieras olvidarte, B2 usa claves.

### Paso 3 — Elige la carpeta de destino

1. Abre la pestaña **Media Backup**, recorre la introducción y permite el acceso a fotos y vídeos.
2. En «Where do we back up?», elige tu nube y escribe una carpeta, por ejemplo `action-cam`.

Ahora deberías ver la nube y la carpeta seleccionadas. Hay un destino de copia de seguridad por móvil, así que elige la nube que quieres conservar.

### Paso 4 — Elige el diseño de carpetas

1. En «Folder layout», deja **Year / Month folders**.

Ahora deberías ver el diseño en el resumen. Un viaje en julio acaba en `2026/07`.

### Paso 5 — Define las reglas e inicia

1. En «Backup rules», deja **Only on Wi-Fi** activado (el valor predeterminado), para que los clips 4K nunca usen tus datos móviles.
2. Deja **Minimum battery** en 30 %.
3. Deja **Videos** activado. Desactiva **Photos** si solo quieres clips; las capturas de pantalla están desactivadas por defecto.
4. Toca **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Pantalla Backup rules de RcloneView Mobile con Only on Wi-Fi activado, Minimum battery 30 %, Photos y Videos activados, Screenshots desactivado y el botón Start backup" class="img-phone img-center" />

Ahora deberías ver «Looking through your media» mientras la app analiza la fototeca, y luego el recuento de subidas. Los clips nuevos y los existentes se suben en su formato original.

## Subir clips grandes con el Wi-Fi de viaje

- **Subidas fallidas:** Media Backup muestra el motivo de cada fallo con palabras sencillas, con **Retry**. Tócalo cuando tengas mejor Wi-Fi.
- **Pausa:** puedes pausar la copia de seguridad en cualquier momento, incluso mientras espera Wi-Fi o carga.
- **Atascada:** si nada avanza durante un día, recibes «Backup hasn't progressed for a day».
- **Android:** la copia de seguridad sigue ejecutándose en segundo plano. Si el gestor de batería del fabricante la detiene, configura el uso de batería de la app en **Unrestricted**.
- **iPhone:** iOS decide cuándo puede trabajar la app en segundo plano, así que la mayor parte de la subida ocurre con la app abierta. De viaje, abre la app con Wi-Fi mientras el móvil se carga por la noche.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Pantalla Media backup de RcloneView Mobile que muestra DONE 48 of 48 items, una carpeta de destino con Year / Month folders y Photos + Videos, Done 48, Pending 0, Errors 0, las reglas de copia de seguridad y la tarjeta Check backup integrity" class="img-phone img-center" />

La captura usa un destino WebDAV de demostración; en la tuya aparecen tu nube y tu carpeta. **Done**, **Pending** y **Errors** te dicen de un vistazo si aún quedan clips en cola.

**Descarga RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Comprueba que funcionó

1. En la pestaña **Home**, abre tu nube y entra en `action-cam/2026/…`. Tus clips deberían estar allí.
2. En la pestaña **Media Backup**, toca **Check backup integrity** (PLUS) y luego **Run check now**. La app compara los archivos multimedia del móvil con la nube.
3. Activa **Monthly auto check**.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Pantalla Media backup de RcloneView Mobile con el mensaje All items verified (48) tras una comprobación de integridad" class="img-phone img-center" />

Ahora deberías ver «All items verified (N)». «Missing files detected» significa que algunos clips nunca llegaron; la comprobación los vuelve a subir.

## iPhone y Android

| | Android | iPhone |
|---|---|---|
| Copia de seguridad en segundo plano | Sigue ejecutándose; configura el uso de batería en **Unrestricted** | Oportunista; la mayor parte de la subida ocurre con la app abierta |
| Acceso a fotos | Lee los originales con datos de ubicación | «Only the photos you selected will be backed up» si concediste acceso limitado |
| Obtener PLUS | Clave de licencia o importación por QR desde RcloneView Desktop | Compra dentro de la app, clave de licencia o importación por QR |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Un clip nunca aparece en la copia de seguridad | Sigue solo en la app de la cámara, no en la fototeca | Guárdalo en Fotos o en la galería del móvil y espera al siguiente análisis |
| «Media backup is a PLUS feature» | No hay licencia PLUS en el móvil | Activa PLUS (paso 1) |
| Las subidas esperan durante horas | **Only on Wi-Fi** está activado y el móvil usa datos móviles, o la batería está por debajo del 30 % | Conéctate a Wi-Fi y carga; en iPhone, mantén la app abierta |
| Elementos fallidos en Media Backup | El Wi-Fi se cortó durante la subida | Toca **Retry** con una conexión estable |
| Las subidas a Google Drive se detienen con un mensaje de inicio de sesión | La sesión caducó | Toca **Re-authenticate** en el remoto |

## Preguntas frecuentes

**Si borro un clip en el móvil, ¿se elimina de la nube?** No. Media Backup solo copia: «We never delete cloud files».

**¿Puedo quitar los clips del móvil después?** Sí, con **Free up space** (PLUS) dentro de Media Backup. Solo elimina los elementos que coinciden con su copia en la nube, y quedan en la papelera del móvil durante 30 días. Con Fotos de iCloud activado, el borrado también llega a iCloud. En Android necesita Android 11+.

## Qué es gratis y qué necesita PLUS

- Añadir Google Drive, OneDrive o B2, importación por QR desde el escritorio, exploración y transferencias: gratis
- Media Backup: PLUS
- Check backup integrity: PLUS
- Free up space: PLUS (Android 11+ en Android)

iPhone: compra PLUS dentro de la app. Android: una clave de licencia o importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

¿También editas en un ordenador? RcloneView Desktop envía todos sus remotos al móvil con un solo QR, y una licencia PLUS cubre ambas apps. Consulta [RcloneView Mobile: copia de seguridad, streaming y sincronización de tu móvil](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Descarga RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [rclone B2](https://rclone.org/b2/) · [Backblaze: crear claves de aplicación](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Guías relacionadas:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Libera espacio en el iPhone sin perder fotos: borra solo lo verificado en tu nube](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Copia de seguridad de fotos de Android en OneDrive y luego libera espacio en el móvil de forma segura](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview)
- [Envía el material en bruto al Google Drive de tu editor de vídeo sin descargarlo antes](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
