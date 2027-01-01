---
slug: back-up-phone-videos-to-pcloud-or-dropbox-automatically-rcloneview
title: "Copia de seguridad automática de los vídeos del móvil en pCloud o Dropbox solo con Wi-Fi — con RcloneView Mobile"
authors:
  - alex
description: "Copia de seguridad automática de los vídeos del móvil en pCloud o Dropbox solo con Wi-Fi. Configura Media Backup de RcloneView Mobile en cinco pasos y comprueba cada clip."
keywords:
  - copia de seguridad automática de los vídeos del móvil en pCloud o Dropbox solo con Wi-Fi
  - copia de seguridad de vídeos del móvil en pCloud
  - copia de seguridad de vídeos del móvil en Dropbox
  - copia de seguridad automática de vídeos solo con Wi-Fi
  - subir vídeos del iPhone a Dropbox automáticamente
  - copia de seguridad de vídeos de Android en pCloud
  - copia de seguridad de vídeos del móvil en calidad original
  - copia de seguridad de grabaciones del móvil para freelancers
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - pcloud
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copia de seguridad automática de los vídeos del móvil en pCloud o Dropbox solo con Wi-Fi — con RcloneView Mobile

:::tip[Respuesta rápida]

- Activa **Media Backup** (PLUS) en RcloneView Mobile, elige pCloud o Dropbox como destino y deja **Only on Wi-Fi** activado. Lo está de forma predeterminada.
- Cinco pasos en el móvil. Ten a mano tus datos de acceso a pCloud o Dropbox y una licencia PLUS; no hace falta ordenador.
- Añadir la nube, explorarla y subir clips a mano es gratis. En iPhone, iOS decide cuándo se ejecutan las subidas en segundo plano, así que la mayoría ocurre con la app abierta.
- Consigue la app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Grabas con el móvil por trabajo: clips entre bastidores, planos de producto, una entrevista rápida para el canal de un cliente. Los archivos son grandes, una tarifa móvil no es el lugar para subirlos y se quedan en el móvil hasta que te acuerdas de moverlos. Quieres cada clip en la cuenta de pCloud o Dropbox que ya usas, en su calidad original y sin tener que pensar en ello.

<!-- truncate -->

## Antes de empezar

- **Un móvil** con iOS 15 o posterior, o Android 7.0 o posterior.
- **Una cuenta de pCloud o Dropbox** con espacio para tus vídeos. La primera ejecución incluye los vídeos que ya están en el móvil, no solo los nuevos, así que compara el tamaño de tu fototeca con el espacio libre en la nube.
- **Una licencia PLUS.** Media Backup (PLUS) es la función que sube por sí sola.
- **Una decisión: ¿pCloud o Dropbox?** La app tiene un solo destino de copia de seguridad, así que elige la cuenta donde quieras el archivo. Es posible tener una segunda copia en la otra nube, y se explica más abajo.

Si eliges Dropbox y su aplicación de escritorio sincroniza toda tu cuenta, los vídeos nuevos también pueden acabar en el disco de tu ordenador. La [sincronización selectiva](https://help.dropbox.com/sync/selective-sync-overview) de Dropbox te permite dejar fuera la carpeta de la copia (a enero de 2027).

## Configuración

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde Google Play o el App Store.
2. iPhone: compra PLUS en la app. Android: en **Settings** › License Management, usa **Register license** con tu correo electrónico y tu clave de licencia, o **Import QR from desktop**.

Ahora deberías ver el estado de tu licencia en **Settings**.

### Paso 2 — Añade pCloud o Dropbox

1. Toca **Add manually** en la primera pantalla para abrir el selector **Add a cloud**.
2. Escribe `pCloud` o `Dropbox` en el cuadro de búsqueda y tócalo.
3. Ponle un nombre que reconozcas, por ejemplo `Client Dropbox`.
4. Inicia sesión en la página que se abre dentro de la app y permite el acceso.

Ahora deberías ver la nube en «My clouds», en la pestaña **Home**. Tócala una vez para asegurarte de que tus carpetas se cargan y de que es la cuenta correcta.

### Paso 3 — Elige dónde van los vídeos

1. Abre la pestaña **Media Backup**. Recorre la introducción y permite el acceso a tus fotos y vídeos.
2. En «Where do we back up?», toca tu entrada de pCloud o Dropbox.
3. En **Backup folder path**, escribe una carpeta como `phone-videos`, o toca **Browse folders** y elige una.
4. Lee la línea de vista previa bajo el campo y toca **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Pantalla Where do we back up? de RcloneView Mobile con cuatro nubes de demostración y una seleccionada, el campo Backup folder path, el botón Browse folders, una vista previa de la ruta y el botón Continue" class="img-phone img-center" />

La captura muestra nubes de demostración; en la tuya aparece el nombre del paso 2. Ahora deberías ver «Folder layout».

### Paso 4 — Elige el diseño de carpetas

1. Deja **Year / Month folders**, el ajuste recomendado, o elige **Year / Month / Day folders** si grabas para un cliente distinto cada día.
2. Toca **Continue**.

Ahora deberías ver «Backup rules».

### Paso 5 — Ajusta solo Wi-Fi y vídeos, y empieza

1. Deja **Only on Wi-Fi** activado. Así las subidas esperan siempre que el móvil use datos móviles.
2. Revisa **Minimum battery**. El valor predeterminado es 30 %, y la copia se pausa por debajo del nivel que fijes. Súbelo si grabas todo el día sin cargador.
3. En «Media types», deja **Videos** activado. Desactiva **Photos** si esta nube debe guardar solo vídeo.
4. Deja **Screenshots** desactivado, que es lo predeterminado.
5. Toca **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Pantalla Backup rules de RcloneView Mobile con Only on Wi-Fi activado, Minimum battery al 30 %, Photos y Videos activados, Screenshots desactivado y el botón Start backup" class="img-phone img-center" />

Ahora deberías ver «Looking through your media» mientras la app lee tu fototeca, y después la subida.

<img src="/support/images/en/captures/ios/media-backup-running-ios-dark-01.png" alt="Pantalla Media backup de RcloneView Mobile durante una copia, con barra de progreso, los botones Pause y Open destination, la carpeta de destino, los contadores Done, Pending y Errors, y la regla Only on Wi-Fi marcada" class="img-phone img-center" />

**Pending** cuenta lo que aún espera. **Pause** detiene la subida hasta que la reanudes, algo útil cuando una videollamada necesita el ancho de banda. La primera ejecución es la larga: iníciala por la noche, con tu propio Wi-Fi, el móvil cargando y la app abierta.

## Comprueba que funcionó

1. Cuando **Pending** y **Errors** muestren 0, toca **Open destination** o abre la nube desde la pestaña **Home**.
2. Ve a la carpeta del año y mes actuales. Tu último clip debería estar ahí.
3. De vuelta en la pestaña **Media Backup**, ejecuta **Check backup integrity** (PLUS). Compara el contenido multimedia del móvil con la nube.

Ahora deberías ver «All items verified» con un recuento. Si en su lugar ves «Missing files detected», la app vuelve a subir los elementos que faltan.

**Descarga RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Guarda una segunda copia en la otra nube

El trabajo de tus clientes está más protegido en dos cuentas. Media Backup tiene un solo destino, pero un trabajo Sync (PLUS) puede copiar la carpeta de la copia a la otra nube:

1. Añade la segunda nube como en el paso 2.
2. En la pestaña **Sync**, inicia un **New Sync job**. Elige la carpeta `phone-videos` como origen y una carpeta de la otra nube como destino.
3. En «Choose the operation», elige **Backup**, que nunca borra nada en el destino. **Sync** sí lo haría.
4. Define cuándo ejecutarlo, activa **Wi-Fi only** y pon nombre al trabajo.
5. Usa **Preview changes** para ver qué se copiará y confirma.

Ahora deberías ver el trabajo en la pestaña **Sync**, con cada ejecución en «Run history». La app no tiene ningún servidor intermedio, así que los vídeos pasan por la conexión de tu móvil. Por eso **Wi-Fi only** también importa aquí. En un iPhone, mantén la app abierta durante la ejecución: en iOS 26 o posterior, una ejecución iniciada en la app puede continuar después de salir de ella, pero en versiones anteriores se detiene tras unos 30 segundos.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Subida en segundo plano | iOS decide cuándo; la mayoría de las subidas ocurre con la app abierta | Sigue en marcha, salvo que el gestor de batería del móvil la detenga |
| Qué ajustar | Abre la app con regularidad en Wi-Fi, mejor mientras carga | Pon el uso de batería de la app en **Unrestricted** |
| Acceso limitado a fotos | Solo se copian los vídeos que seleccionaste; usa **Change selection** para añadir más | — |
| Obtener PLUS | Compra dentro de la app | Clave de licencia o importación por QR desde RcloneView Desktop |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Fuera de casa no se sube nada | **Only on Wi-Fi** está activado y el móvil usa datos móviles | Es lo esperado. Continúa cuando el móvil está en Wi-Fi y se cumplen las demás reglas |
| Con Wi-Fi tampoco se sube nada | La batería está por debajo de **Minimum battery** | Carga el móvil o baja el valor |
| «Backup hasn't progressed for a day» | En iPhone, no se abrió la app; en Android, la detuvo el gestor de batería | Abre la app en Wi-Fi; en Android, ajusta también **Unrestricted** |
| Hay clips en **Errors** | Se cortó la conexión, o la nube rechazó el archivo, por ejemplo porque está llena | Lee el motivo que se muestra, resuélvelo y toca **Retry** |
| Las subidas se detienen y la nube pide iniciar sesión | La sesión de pCloud o Dropbox caducó | Toca **Re-authenticate** e inicia sesión otra vez |

## Preguntas frecuentes

**¿Los vídeos se comprimen o convierten?** No. Los archivos se suben en su formato original.

**Si borro un clip del móvil, ¿desaparece de pCloud o Dropbox?** No. La copia de seguridad solo copia, y la app lo indica: «We never delete cloud files».

**¿Puedo copiar solo los clips de un álbum?** No hay selección de álbumes. Usa **Exclude from backup** para los clips que no quieras subir. En iPhone también puedes dar a la app acceso solo a los elementos seleccionados.

**¿Puedo hacerlo gratis?** A mano, sí. Abre la nube en la pestaña **Home**, toca el botón de subida y elige **Photos & videos**. Tú eliges los clips cada vez.

## Qué es gratis y qué necesita PLUS

- Añadir pCloud o Dropbox, explorar y subir a mano: gratis
- Media Backup, incluidas las reglas de Wi-Fi y batería: PLUS
- Check backup integrity: PLUS
- Trabajos Sync entre dos nubes: PLUS
- Free up space: PLUS

iPhone: PLUS es una compra dentro de la app. Android: una clave de licencia o importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando el móvil se llene, **Free up space** (PLUS; Android 11+ en Android) elimina solo los elementos que coinciden con su copia en la nube. [Mira cómo funciona en iPhone](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview). Si usas RcloneView Desktop, un solo QR importa todos sus remotos al móvil, y una licencia PLUS cubre ambas apps. La app funciona con 68 nubes, así que puedes añadir el almacenamiento de un cliente de la misma forma.

**Descarga RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Ayuda de Dropbox: sincronización selectiva](https://help.dropbox.com/sync/selective-sync-overview)

---

**Guías relacionadas:**

- [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Libera espacio en el iPhone sin perder fotos: borra solo lo verificado en tu nube](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3 (gratis)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: haz copias de seguridad, transmite y sincroniza tu teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
