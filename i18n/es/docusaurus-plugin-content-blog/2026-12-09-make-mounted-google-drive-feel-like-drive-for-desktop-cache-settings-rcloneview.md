---
slug: make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview
title: "Haz que un Google Drive montado se sienta como Drive for Desktop: los ajustes de caché que importan"
authors:
  - jay
description: "Haz que un Google Drive montado en Windows se sienta como Drive for Desktop: los cuatro ajustes de caché de RcloneView que importan, qué escribir y cómo comprobarlos."
keywords:
  - Hacer que un Google Drive montado se sienta como Drive for Desktop
  - ajustes de caché de rclone mount para Google Drive
  - montar Google Drive con letra de unidad en Windows
  - vfs cache mode full Google Drive
  - rclone mount como Google Drive for desktop
  - Google Drive montado tarda en abrir archivos
  - Folder listing cache time Google Drive
  - Maximum cache size rclone mount
  - montar Google Drive automáticamente al inicio
  - RcloneView Mount Manager
tags:
  - RcloneView
  - google-drive
  - mount
  - vfs
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Haz que un Google Drive montado se sienta como Drive for Desktop: los ajustes de caché que importan

:::tip[Respuesta rápida]

- Monta Google Drive con **Cache mode** en `full`, un **Maximum cache size** que quepa en tu disco, un **Cache retention time** largo y un **Folder listing cache time** largo. Los archivos que abres una vez se vuelven a abrir desde el disco local, cerca del modo de streaming de Drive for desktop.
- Cuatro pasos en RcloneView 1.7 o posterior, sin terminal: conectar Drive, crear el montaje, ajustar cuatro campos de caché, guardar y montar.
- Montar y todos los ajustes de caché son gratis. Que la unidad se monte sola al iniciar RcloneView es Auto mount (PLUS).

:::

Quieres Google Drive como letra de unidad en el Explorador de archivos, como lo muestra Drive for desktop, pero sin esa app. Lo montaste con los valores predeterminados y ahora un PDF de 30 MB tarda mucho en abrirse cada vez, y un archivo que un compañero añadió en la web aparece minutos después. Ambas cosas las deciden los ajustes de caché.

<!-- truncate -->

## Antes de empezar

- **Windows** con **RcloneView 1.7 o posterior**. Los campos de caché siguientes tienen estos nombres desde la 1.7.
- **Un remoto de Google Drive.** Si aún no lo has añadido, el paso 1 lo explica.
- **Espacio libre en disco para la caché**, idealmente en un SSD. Calcula el tamaño de las carpetas con las que trabajas cada semana, no todo el Drive.
- **Unos 10 minutos.**

## Lo que puedes copiar de Drive for desktop y lo que no

Google describe dos modos de Drive for desktop. En **streaming**, los archivos están en la nube y el almacenamiento local solo se usa para los archivos con los que trabajas y los usados recientemente o con frecuencia. En **mirroring**, hay una copia completa en tu ordenador ([Ayuda de Google Drive: transmitir y duplicar archivos](https://support.google.com/drive/answer/13401938), a diciembre de 2026).

Un montaje de rclone puede acercarse al streaming. Con el modo de caché `full` de rclone, los datos que lees se guardan en disco y los archivos de caché son dispersos: si una app solo lee el principio de un archivo, solo se guarda esa parte ([rclone mount: VFS file caching](https://rclone.org/commands/rclone_mount/#vfs-file-caching)). No es un espejo. Un archivo que nunca has abierto no está en tu disco, y un voluntario del foro de rclone lo dijo claramente: un montaje [no puede emular el cliente de Google Drive](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). Los ajustes siguientes hacen que los archivos que usas a menudo se sientan locales.

## Paso 1 — Conectar Google Drive

1. En la pestaña **Remote**, haz clic en **New Remote** y elige **Google Drive**.
2. Inicia sesión en tu cuenta de Google en el navegador que se abre y permite el acceso.
3. Si el formulario muestra un aviso de que el ID de cliente compartido de rclone puede ser lento o devolver 403, sigue **How to create your own client ID** y luego introduce tu `client_id` y tu `client_secret` en el remoto.

Ahora deberías ver el remoto de Google Drive en **Remote Manager**. Para una unidad que usarás todo el día, el ID de cliente propio vale los diez minutos: [Usar tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Paso 2 — Crear el montaje

1. En la pestaña **Remote**, haz clic en **Mount Manager** y luego en **New mount**.
2. Selecciona tu remoto de Google Drive. Deja la ruta vacía para todo Mi unidad, o usa **Browse** para elegir una carpeta como `Work`.
3. Elige la tarjeta **Standard** ("For opening and saving files, such as documents and photos"). **Media streaming** es para Plex, Jellyfin y reproductores de vídeo, y monta en solo lectura.
4. En **Basic**, ajusta **Mount location**: `Auto` o una letra de unidad libre como `G:`. Escribe un **Volume name** como `Google Drive`, para que el Explorador de archivos muestre un nombre legible.

No guardes todavía. La guía completa de la ventana de montaje está en [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Paso 3 — Ajustar los cuatro campos de caché

Los ajustes se agrupan en **Basic / Cache / Playback / Folder listing / Writing / Permissions / Other**. Un campo vacío muestra en gris el valor propio de rclone. Los valores usan la sintaxis de rclone, por ejemplo `24h` o `20G`.

| Campo (grupo) | Escribe | Por qué |
|---|---|---|
| **Cache mode** (Cache) | `full` | El valor predeterminado de RcloneView es `writes`, que solo guarda en caché lo que guardas. `full` también conserva lo que lees, así que un PDF reabierto viene del disco |
| **Maximum cache size** (Cache) | p. ej. `20G` | El valor predeterminado de rclone es sin límite. Elige un tamaño que tu disco pueda ceder |
| **Cache retention time** (Cache) | p. ej. `720h` (30 días) | El valor predeterminado de rclone es `1h`: un archivo sin usar durante una hora se descarta y se vuelve a descargar la próxima vez |
| **Folder listing cache time** (Folder listing) | p. ej. `24h` | El valor predeterminado de rclone es `5m`. Más largo significa que las carpetas se abren desde memoria en vez de preguntar a Google cada vez |

1. En **Cache**, ajusta **Cache mode** a `full`.
2. Escribe **Maximum cache size** y **Cache retention time**.
3. En **Folder listing**, escribe **Folder listing cache time**.

Ahora deberías ver tus valores en negro en esos cuatro campos y los valores predeterminados grises de rclone en el resto.

Por qué un tiempo largo de listado de carpetas es seguro en Google Drive: los cambios hechos a través del montaje aparecen al instante y, en los remotos que admiten sondeo, rclone recoge los cambios hechos en otro lugar dentro de su intervalo de sondeo, `--poll-interval`, por defecto `1m` ([documentación de rclone mount](https://rclone.org/commands/rclone_mount/), a diciembre de 2026). En el foro de rclone, un voluntario señala que Google Drive es un remoto con sondeo y [sugiere un tiempo de listado mucho más largo](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109) que 24 horas para montajes de Drive. Si mantienes el tamaño pequeño, los archivos simplemente salen antes de la caché. No se pierde nada de Drive.

## Paso 4 — Guardar y montar

1. Haz clic en **Save and mount**.
2. Deja la ventana abierta en la lista de **Mount Manager**.

Ahora deberías ver la nueva fila con **Status** `Mounted`, la letra de unidad en **Mount point** y la línea de resumen contándolo como montado.

## Comprueba que funcionó

1. En **Mount Manager**, confirma que la fila dice **Mounted**. Usa el menú ⋯ → **Open folder** para ir directamente.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="RcloneView Mount Manager en Windows con un montaje Google Drive:/Music en M: etiquetado Media streaming y un montaje Home NAS Family Photos en P:, ambos con estado Mounted" class="img-large img-center" />

Tu montaje Standard aparece igual, sin la etiqueta **Media streaming**.

2. En el Explorador de archivos, el montaje es una unidad normal con tu **Volume name**, y las carpetas de fotos muestran miniaturas como en un disco local.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Explorador de archivos de Windows mostrando una unidad montada por RcloneView, Home NAS Family Photos (P:), abierta en la carpeta 2025 Summer con doce miniaturas grandes de fotos" class="img-large img-center" />

3. Abre un PDF grande, ciérralo y vuelve a abrirlo. La segunda vez lee de la caché en lugar de descargar de nuevo.
4. Añade un archivo en Google Drive desde la web. Debería aparecer en el Explorador de archivos dentro del intervalo de sondeo de rclone (un minuto por defecto), sin esperar el tiempo de listado de carpetas.

<RvCta title="Google Drive como letra de unidad que tú ajustas" subtitle="RcloneView muestra cada opción de caché de rclone de un montaje de Google Drive en campos con nombre, para que ajustes el modo, el tamaño y la retención de la caché sin escribir comandos de montaje." bullets={["El montaje manual y los campos de caché son gratis", "Mount Manager muestra el estado y los errores", "Auto mount al inicio (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá — G: lista al iniciar sesión

Drive for desktop se inicia con Windows. Para tener la misma sensación, activa **Launch at login** en **General settings**, luego abre el montaje con **Edit** desde el menú ⋯ y activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días). RcloneView montará `G:` por sí solo cada vez que se inicie. Activa también **Open in file manager after mounting** si quieres que la unidad se abra en pantalla. Más: [Montaje automático al inicio](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

Si un montaje con **Auto mount** activado no está montado, Mount Manager lo marca como **Disconnected**: "Auto mount is on, but this is not mounted".

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Los archivos grandes tardan en abrirse cada vez | **Cache mode** es `writes` u `off`, o **Cache retention time** sigue en `1h` | Ajusta `full` y una retención más larga, y vuelve a montar. Consulta [Solucionar la apertura lenta de archivos en montajes en la nube](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| La unidad del sistema se llena | No hay **Maximum cache size** con el modo `full` | Escribe un tamaño como `20G`. Consulta [Solucionar errores de disco lleno de la caché VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Las carpetas tardan en abrirse o Drive devuelve 403 | El ID de cliente compartido de rclone está limitado | Crea tu propio ID de cliente. Consulta [Google Drive lento o 403 con rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Un archivo editado en la web sigue viéndose antiguo tras unos minutos | El sondeo está desactivado (flags personalizados con `--poll-interval 0`), así que solo **Folder listing cache time** actualiza el listado | Quita ese flag, o acorta **Folder listing cache time** y vuelve a montar. Consulta [Solucionar un montaje que muestra archivos desactualizados](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview) |
| Estado **Error** en Mount Manager | rclone no pudo montar, por ejemplo la letra de unidad está ocupada | Lee el motivo que aparece junto al estado, corrígelo con **Edit** y haz clic en **Remount** |

## Preguntas frecuentes

**¿Puedo tener todos los archivos sin conexión, como en mirroring?** No con un montaje. Si necesitas todo el Drive en disco, cópialo a una carpeta local con un trabajo Copy o Sync unidireccional, y usa el montaje para navegar.

**¿Puedo tener montadas dos cuentas de Google?** Sí, un montaje por remoto, cada uno con su propia letra de unidad y sus propios ajustes de caché.

**¿La caché cuenta para mi almacenamiento de Google?** No. Es una copia local en tu disco.

## Qué es gratis y qué necesita PLUS

- Remoto de Google Drive e ID de cliente propio: gratis.
- Montaje, Mount Manager y todos los campos de caché: gratis.
- Launch at login y Open in file manager after mounting: gratis.
- Auto mount al inicio: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Usa la unidad durante una semana, luego mira cuánto de la caché llenas realmente y ajusta **Maximum cache size**. Si los vídeos del mismo Drive se entrecortan, añade un segundo montaje de esa carpeta con la tarjeta **Media streaming**, como en [Ajustes de caché VFS para Plex](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Ayuda de Google Drive: transmitir y duplicar archivos con Drive for desktop](https://support.google.com/drive/answer/13401938) · [rclone mount](https://rclone.org/commands/rclone_mount/) · [Foro de rclone: ajustes para que un Google Drive montado se comporte como la app de Google](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539) · [Foro de rclone: flags de montaje para remotos de Google Drive](https://forum.rclone.org/t/guidance-req-mount-flags-for-gdrive-remotes-to-emulate-windows-gdrive-client-behavior/54109)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Usar tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Montaje automático al inicio — unidades en la nube siempre listas en RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Solucionar un montaje que muestra archivos desactualizados — Dir Cache Time explicado](https://rcloneview.com/support/blog/fix-mount-stale-files-dir-cache-rcloneview)
- [Solucionar errores de disco lleno de la caché VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
