---
slug: media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview
title: "Montaje de rclone para Plex y Jellyfin sin tirones: el montaje Media streaming — Google Drive, B2 o SFTP"
authors:
  - morgan
description: "Configura un montaje de rclone para Plex y Jellyfin en RcloneView con el tipo de montaje Media streaming: caché y lectura anticipada ya rellenadas, solo lectura, sin flags que escribir."
keywords:
  - montaje de rclone para Plex y Jellyfin sin tirones
  - montaje Media streaming RcloneView
  - montaje rclone Plex tirones
  - montaje rclone Jellyfin almacenamiento en búfer
  - ajustes de montaje de Google Drive para Plex
  - montaje Backblaze B2 para Jellyfin
  - montaje SFTP para la biblioteca de Plex
  - rclone vfs read ahead Plex
  - Mount Manager RcloneView
  - montaje en la nube de solo lectura para servidor multimedia
tags:
  - RcloneView
  - mount
  - plex
  - media
  - feature
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Montaje de rclone para Plex y Jellyfin sin tirones: el montaje Media streaming — Google Drive, B2 o SFTP

:::tip[Respuesta rápida]

- En RcloneView 1.7 o posterior, elige **Media streaming** al crear un montaje. Rellena los valores de caché y de lectura anticipada para reproductores de vídeo y monta la carpeta en solo lectura, así que no tienes que ajustar flags VFS a mano.
- Cuatro pasos en Mount Manager, sin terminal: elige la carpeta del remoto, elige **Media streaming**, define la ubicación del montaje y pulsa **Save and mount**. Ten ya añadido el remoto (Google Drive, Backblaze B2 o SFTP).
- El montaje y Mount Manager son gratuitos. Volver a montarlo en cada inicio necesita **Auto mount** (PLUS).

:::

Guardas la biblioteca de películas y series en Google Drive, en un bucket de Backblaze B2 o en un equipo al que accedes por SFTP, y Plex o Jellyfin la lee a través de un montaje de rclone. Los episodios saltan, se detienen para cargar o tardan medio minuto en empezar, y cada hilo de foro responde con una lista distinta de flags `--vfs-*`.

<!-- truncate -->

## Qué hay de nuevo

En RcloneView 1.7 o posterior en Windows, macOS y Linux, la ventana para crear y editar montajes se abre con dos tarjetas. **Standard** es «For opening and saving files, such as documents and photos». **Media streaming** rellena los valores de caché y lectura anticipada «so Plex, Jellyfin and video players can read videos without stuttering». Además monta en solo lectura y calcula el tamaño máximo de caché según el espacio libre del disco. Mount Manager marca estos montajes con la etiqueta «Media streaming». Ambas tarjetas son gratuitas en Windows, macOS y Linux.

Lo que cambia el preajuste es la ruta de lectura. rclone lee por delante del reproductor `--buffer-size` más `--vfs-read-ahead` bytes, lo primero en memoria y lo segundo en disco ([documentación de rclone mount](https://rclone.org/commands/rclone_mount/), a diciembre de 2026). La tarjeta Media streaming rellena por ti los valores de caché y lectura anticipada. Para saber qué hace cada modo de caché, lee [Optimiza el rendimiento de Plex con la caché VFS de RcloneView](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview); este artículo trata solo la configuración.

## Antes de empezar

- RcloneView 1.7 o posterior, instalado en el mismo equipo que ejecuta Plex Media Server o Jellyfin. El montaje es una carpeta local o una letra de unidad, así que el servidor multimedia debe estar junto a él. RcloneView es una aplicación de escritorio y necesita pantalla; en un servidor sin interfaz gráfica, usa allí la línea de comandos de rclone.
- El remoto que contiene tu biblioteca, ya añadido: Google Drive (inicio de sesión en el navegador), Backblaze B2 (Application Key ID y Application Key, consulta la [guía de Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)) o SFTP (host e inicio de sesión SSH, consulta la [guía de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- Espacio libre en disco para la caché. El preajuste calcula la caché a partir de él, así que un disco del sistema casi lleno deja poco margen.
- Unos cinco minutos.

## Paso 1 — Abre Mount Manager y crea un montaje nuevo

1. Haz clic en la pestaña **Remote** y luego en **Mount Manager**.
2. Haz clic en **New mount**.
3. Selecciona el remoto y usa **Browse** para elegir la carpeta de la biblioteca, por ejemplo `Movies` o `Music`.

Ahora deberías ver la ventana de montaje con la ruta del remoto rellenada. También puedes empezar desde el explorador: selecciona la carpeta y haz clic en el icono Mount de la barra de herramientas del panel, como muestra la [guía de montaje](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Paso 2 — Elige Media streaming

1. En la parte superior de la ventana, haz clic en la tarjeta **Media streaming**.
2. Deja los campos de caché y lectura anticipada como los rellenó el preajuste. Un campo vacío muestra en gris el valor propio de rclone; no tienes que escribir nada.

Ahora deberías ver **Media streaming** seleccionado y **Read only** activado.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="Ventana de montaje de RcloneView en macOS con el tipo Media streaming seleccionado para Plex y Jellyfin, en solo lectura con caché y lectura anticipada rellenadas, Google Drive /Music con la ubicación de montaje /Users/Shared/RcloneView/Music y un aviso sobre el client ID compartido" class="img-large img-center" />

Los remotos de Google Drive con `client_id` vacío muestran el aviso de la captura: el client ID compartido de rclone puede ser lento o devolver 403. Una biblioteca multimedia lista muchas carpetas, así que sigue [Usa tu propio Client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) antes de apuntar Plex al montaje.

## Paso 3 — Define la ubicación del montaje

1. En **Mount location**, deja **Auto** para una letra de unidad en Windows o elige una de la lista. En macOS y Linux, haz clic en **Browse** y elige una carpeta vacía como `/Users/Shared/RcloneView/Movies`.
2. Para una biblioteca SFTP que recibe archivos nuevos, configura **Refresh new files** en los ajustes del montaje, para que los episodios nuevos aparezcan sin volver a montar. En Windows no está disponible cuando cmount se ejecuta como proceso independiente.

Ahora deberías ver la ruta real (y en Windows el nombre de la unidad en el Explorador) bajo **Mount location**. En macOS, Media streaming usa siempre nfsmount, así que no hace falta instalar nada más.

## Paso 4 — Guarda y monta

1. Haz clic en **Save and mount**.

Ahora deberías ver la fila en Mount Manager con el estado **Mounted** y la etiqueta «Media streaming».

## Comprueba que funcionó

1. En Mount Manager, lee la línea de resumen: «\{n\} mounts · \{m\} mounted · 0 need attention».
2. Haz clic en **⋯** en la fila y luego en **Open folder**. Las carpetas de tu biblioteca se abren en Finder o en el Explorador de archivos.
3. Usa **⋯** → **Copy path** y pega esa ruta en la lista de carpetas de tu biblioteca de Plex o Jellyfin.
4. Reproduce un archivo largo de principio a fin y luego avanza una vez.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager de RcloneView en macOS con Google Drive:/Music y la etiqueta Media streaming montado en /Users/Shared/RcloneView/Music y Home NAS:/Family Photos, ambos Mounted con nfsmount, y el resumen 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

Si un montaje se cae, su estado pasa a **Error** con el motivo de rclone y la hora, y el botón **Remount** lo recupera.

<RvCta title="Monta tu biblioteca multimedia para Plex" subtitle="RcloneView rellena los valores de caché y lectura anticipada para reproducir vídeo cuando eliges Media streaming, así que la biblioteca se monta sin flags VFS escritos a mano." bullets={["Tipo de montaje Media streaming, solo lectura", "Mount Manager muestra el estado y Remount", "Auto mount al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

- **Ten la biblioteca lista antes de que arranque el servidor multimedia.** Activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días) en la ventana de montaje. Mount Manager mostrará entonces **Disconnected** («Auto mount is on, but this is not mounted») cada vez que falte, así que un servidor que se reinició por la noche es fácil de detectar. [Auto Mount al iniciar](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview) lo explica paso a paso.
- **¿Vas a mover el servidor a otro PC?** En Remote Manager, abre el menú con la descripción emergente «Back up or restore remotes» y usa **Export remotes to a file…** (Remote Import & Export (PLUS), prueba de 7 días), y luego **Import remotes from a file…** en el equipo nuevo. Mantén ese archivo en privado salvo que marques **Leave out passwords and tokens**.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Plex no puede añadir archivos ni borrar contenido | El montaje Media streaming es de solo lectura por diseño | Añade archivos con el explorador o con un trabajo de sincronización, o crea un segundo montaje **Standard** para escribir |
| Estado **Error** en Mount Manager | La conexión se cortó; se muestra el motivo de rclone | Haz clic en **Remount**; en SFTP con **Sign-in failed**, usa **Edit Remote** y luego **Retry** |
| El listado de Google Drive es lento o devuelve 403 | El remoto usa el client ID compartido de rclone | [Crea tu propio client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) e introdúcelo en Edit Remote |
| Plex muestra la biblioteca vacía tras reiniciar | El montaje no estaba montado cuando arrancó el servidor | Monta desde Mount Manager y vuelve a escanear; o activa Auto mount (PLUS) |
| Los tirones ocurren solo en un dispositivo | Quizá no sea el montaje: en un [hilo del foro de rclone](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148), el registro mostraba reproducción desde la caché y el autor sospechó después del reproductor del navegador | Prueba el mismo archivo en otro reproductor antes de cambiar los ajustes del montaje |

## Preguntas frecuentes

**Sigue cargando. ¿El problema es el montaje?** Comprueba primero dónde se va el tiempo. En un [hilo del foro de rclone](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367), el registro mostró que el archivo ya estaba en la caché, lo que trasladó el problema al servidor, a la red hasta el reproductor o a la transcodificación. Pregúntate si Plex reproduce directamente o transcodifica, y si el servidor y el reproductor están lejos.

**¿Puedo cambiar los valores que rellenó el preajuste?** Sí. Los ajustes se agrupan en Basic, Cache, Playback, Folder listing, Writing, Permissions y Other, y todos los campos siguen siendo editables.

**¿Funciona también con Jellyfin y otros reproductores?** Sí. El montaje es una carpeta o unidad normal, así que cualquier servidor multimedia de ese equipo puede leerlo.

## Qué es gratis y qué necesita PLUS

- Tipo de montaje Media streaming y montaje manual: gratis.
- Mount Manager, **Remount**, **Open folder** y **Copy path**: gratis.
- Auto mount al iniciar: PLUS.
- Remote Import & Export: PLUS (prueba de 7 días).

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando la reproducción sea estable, ajusta la caché a tu disco y al tamaño de la biblioteca con [Optimiza el rendimiento de Plex con la caché VFS de RcloneView](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview). ¿Quieres la misma biblioteca en el móvil? RcloneView Mobile reproduce en streaming vídeo de tu nube (PLUS) y te permite explorar y transferir entre 68 nubes gratis: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [qué hace](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descarga RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [documentación de rclone mount](https://rclone.org/commands/rclone_mount/) · [foro de rclone: tirones del montaje VFS al reproducir en Plex](https://forum.rclone.org/t/vfs-mount-stuttering-skipping-during-plex-playback/28148) · [foro de rclone: mucho almacenamiento en búfer con Plex vía montaje de rclone](https://forum.rclone.org/t/lots-of-buffering-plex-via-rclone-mount/31367)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Optimiza el rendimiento de Plex con la caché VFS de RcloneView — reproducción fluida desde la nube](https://rcloneview.com/support/blog/plex-vfs-cache-rcloneview)
- [Auto Mount al iniciar — unidades en la nube siempre listas en RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Soluciona Auto Mount que no funciona al iniciar — recupera las unidades en la nube con RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
