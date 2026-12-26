---
slug: laptop-storage-full-mount-cloud-instead-of-syncing-rcloneview
title: "¿SSD del portátil lleno? Monta tu nube como unidad en lugar de sincronizarlo todo"
authors:
  - tayson
description: "¿El SSD del portátil está lleno de archivos sincronizados? Monta Google Drive, OneDrive o Dropbox como unidad con RcloneView, limita la caché y elimina las copias locales sin riesgos."
keywords:
  - 'SSD del portátil lleno montar la nube como unidad'
  - 'almacenamiento del portátil lleno sincronización en la nube'
  - 'montar almacenamiento en la nube en lugar de sincronizar'
  - 'montar Google Drive sin sincronizar'
  - 'montar OneDrive como letra de unidad'
  - 'montar Dropbox como unidad de red'
  - 'evitar que la sincronización llene el SSD'
  - 'rclone mount tamaño de caché portátil'
  - 'RcloneView montar'
tags:
  - RcloneView
  - mount
  - google-drive
  - onedrive
  - dropbox
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿SSD del portátil lleno? Monta tu nube como unidad en lugar de sincronizarlo todo

:::tip[Respuesta rápida]

- Monta Google Drive, OneDrive o Dropbox en RcloneView. Los archivos se quedan en la nube, los abres desde el Explorador de archivos o Finder, y el disco solo guarda una caché cuyo tamaño eliges tú.
- Cinco pasos, sin terminal: conecta la nube, crea el montaje, limita la caché, móntalo y luego elimina las copias sincronizadas antiguas en el orden correcto. Necesitas conexión a internet para abrir los archivos.
- Montar y ajustar la caché es gratis. Que se vuelva a montar solo al iniciar es Auto mount (PLUS).

:::

Tu portátil tiene un SSD de 256 GB, y las carpetas sincronizadas de Google Drive, OneDrive y Dropbox se han comido la mayor parte. En una semana abres quizá una docena de esos archivos, pero todos tienen una copia completa en el disco. Los quieres a mano, pero no guardados todos por duplicado.

<!-- truncate -->

## Antes de empezar

- **RcloneView 1.7 o posterior** en Windows, macOS o Linux.
- **Un controlador de montaje, si tu sistema lo necesita.** En Windows se usa WinFsp; la ventana de montaje muestra su dirección si aún tienes que instalarlo. Linux necesita FUSE (se recomienda fuse3) y una sesión de escritorio. macOS usa su cliente NFS integrado, así que no hay nada que añadir.
- **Unos pocos GB de espacio libre** para la caché.
- **Una lista de las carpetas que necesitas sin conexión.** Esas deberían seguir sincronizadas. Un montaje no puede abrir un archivo sin conexión.

## Sincronizar, solo en línea o montar: qué ocupa tu disco

| Método | Qué queda en el SSD | Funciona sin conexión |
|---|---|---|
| Sincronización completa, o "duplicación" en Google Drive | Una copia completa de cada archivo | Sí |
| Archivos solo en línea en la aplicación de la propia nube | Los archivos que abriste, hasta que los vuelvas a poner solo en línea | Solo los archivos abiertos |
| Montaje de RcloneView | Una caché con el límite de tamaño que tú fijes | No, considéralo en línea |

Si usas una sola nube y te gusta su aplicación, puede que los archivos solo en línea sean todo lo que necesitas (Paso 5). Un montaje tiene más sentido cuando tienes varias nubes, quieres un límite de caché para cada una o prefieres no ejecutar tres aplicaciones de sincronización.

Un usuario del foro de rclone quería que un Google Drive montado lo guardara todo en el disco como el cliente de Google, y le respondieron que [un montaje no puede hacer eso](https://forum.rclone.org/t/suggested-settings-to-have-an-rclone-mounted-google-drive-behave-like-googles-app/53539). En un portátil lleno, de eso se trata precisamente.

## Paso 1 — Conecta tus nubes

1. En la pestaña **Remote**, haz clic en **New Remote**.
2. Elige **Google Drive**, **Microsoft OneDrive** o **Dropbox** y ponle un nombre.
3. Inicia sesión en tu cuenta en la ventana del navegador que se abre y permite el acceso.

Ahora deberías ver cada nube en **Remote Manager**. La [guía de inicio de sesión automático](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) muestra las pantallas. Para un Google Drive que vayas a usar a diario, [crea tu propio ID de cliente](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id), porque el compartido de rclone puede ser lento.

## Paso 2 — Crea el montaje

1. En la pestaña **Remote**, haz clic en **Mount Manager** y luego en **New mount**.
2. Selecciona el remoto. Deja la ruta vacía para la nube completa o usa **Browse** para elegir una carpeta.
3. Elige la tarjeta **Standard**, pensada para abrir y guardar documentos y fotos. **Media streaming** monta en modo de solo lectura, así que aquí no la uses.
4. En **Basic**, define **Mount location**. En Windows, deja `Auto` o elige una letra de unidad libre.
5. Escribe un **Volume name**, por ejemplo `Work Drive`.

Ahora deberías ver rellenados el remoto y la ubicación. No guardes todavía.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Ventana Mount de RcloneView en Windows con la lista Mount location abierta, que muestra Auto, letras de unidad libres, C: y D: marcadas como unidades locales y M: ya usada por un montaje de Google Drive" class="img-large img-center" />

*Pantalla de Windows. En macOS y Linux, la ubicación del montaje es una carpeta y no una letra de unidad: usa **Browse** para elegir una vacía.*

La [guía de montaje](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) explica las demás opciones.

## Paso 3 — Limita la caché para que el montaje siga siendo pequeño

Un montaje también ocupa algo de disco. Estos tres campos del grupo **Cache** deciden cuánto.

| Campo | Para un SSD casi lleno | Qué hace |
|---|---|---|
| **Cache mode** | `writes` (valor predeterminado de RcloneView) | Los archivos que solo lees llegan directamente de la nube. Los que editas o guardas pasan por el disco antes de subirse |
| **Maximum cache size** | `5G` | Sin un valor, rclone no pone ningún límite |
| **Cache retention time** | Déjalo vacío (el valor predeterminado de rclone es `1h`) | Se descarta un archivo en caché que nadie ha tocado durante ese tiempo |

1. Abre el grupo **Cache** y comprueba que **Cache mode** sea `writes`.
2. Escribe `5G` en **Maximum cache size**.

Ahora deberías ver tu tamaño en el campo y, en los vacíos, los valores predeterminados de rclone en gris.

El límite no es un muro infranqueable. rclone lo comprueba a intervalos y no puede expulsar un archivo que está abierto ([rclone mount: caché de archivos VFS](https://rclone.org/commands/rclone_mount/#vfs-file-caching), a diciembre de 2026). Deja algo de margen.

## Paso 4 — Móntalo y pruébalo con un archivo real

1. Haz clic en **Save and mount**.
2. En **Mount Manager**, comprueba el **Status** de la fila.
3. Abre el menú ⋯ y haz clic en **Open folder**.
4. Abre un documento del montaje, cambia una palabra, guárdalo y ciérralo.
5. Mira el mismo archivo en el sitio web de la nube.

Ahora deberías ver **Mounted** en la lista y tu cambio en línea. rclone sube un archivo cuando se ha cerrado y nadie lo ha tocado durante unos segundos, así que dale un momento.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager de RcloneView en Windows con una carpeta Music de Google Drive montada en M: y una carpeta Family Photos de Home NAS montada en P:, ambas con el estado Mounted" class="img-large img-center" />

*Pantalla de Windows. En macOS y Linux, la columna **Mount point** muestra la ruta de una carpeta.*

Repite los pasos 1 a 4 para cada nube que esté llenando tu disco.

## Paso 5 — Elimina las copias sincronizadas en el orden correcto

:::danger[No borres archivos de una carpeta que todavía se está sincronizando]
Mientras la aplicación de sincronización esté conectada, borrar un archivo en su carpeta también lo borra en la nube. Lo mismo ocurre con la unidad montada: muestra los archivos reales de la nube.
:::

1. Deja que cada aplicación de sincronización termine. Su estado no debería mostrar nada pendiente.
2. Abre el sitio web de la nube y comprueba que tus archivos recientes están ahí.
3. Elige una columna para cada nube:

| Nube | Conservar la aplicación y liberar espacio | Dejar de usar la aplicación |
|---|---|---|
| Google Drive | Settings > Preferences > Folders from Drive > **Stream files**, cierra Drive for desktop y luego borra la antigua carpeta duplicada ([Google](https://support.google.com/drive/answer/13401938)) | Haz lo mismo y después deja Drive for desktop cerrado |
| OneDrive | Clic derecho en una carpeta > **Free up space** ([Microsoft](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) | Configuración de OneDrive > **Account** > **Unlink this PC** (**Unlink this Mac** en macOS) ([Microsoft](https://support.microsoft.com/en-us/office/turn-off-disable-or-uninstall-onedrive-f32a17ce-3336-40fe-9c38-6efb09f944b0)) y luego borra la carpeta local |
| Dropbox | Clic derecho en una carpeta > **Make online-only** ([Dropbox](https://help.dropbox.com/sync/make-files-online-only)) | Desinstala la aplicación, que deja la carpeta en el disco, y luego bórrala ([Dropbox](https://help.dropbox.com/installs/uninstall-dropbox)) |

*Menús de cada proveedor a diciembre de 2026.*

**Comprueba esto antes de borrar una carpeta de OneDrive.** Si OneDrive hace copia de seguridad de tu Escritorio, Documentos o Imágenes, esos archivos están dentro de la carpeta de OneDrive. Al detener la copia de seguridad, Windows pregunta si quieres conservarlos solo en OneDrive o solo en tu PC; en un Mac se quedan en la carpeta de OneDrive ([Microsoft](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)). Saca antes lo que quieras conservar en el portátil, o usa **Free up space** y mantén la aplicación.

Ahora deberías ver más espacio libre una vez vaciada la papelera, con todos los archivos todavía en el sitio web de la nube.

## Comprueba que ha funcionado

1. Abre la unidad montada en el Explorador de archivos o Finder y recorre algunas carpetas.
2. Comprueba el espacio libre del disco del sistema ahora y otra vez dentro de unos días. Si se reduce de forma constante, baja **Maximum cache size**.

<img src="/support/images/en/captures/windows/mount-explorer-win-dark-01.png" alt="Explorador de archivos de Windows abierto en una unidad montada por RcloneView, Home NAS Family Photos (P:), con doce miniaturas de fotos en la carpeta 2025 Summer" class="img-large img-center" />

*Una carpeta de NAS montada en el Explorador de archivos de Windows; un montaje de la nube se abre igual. En macOS y Linux se abre como una carpeta.*

<RvCta title="Tus nubes como unidades, no como copias" subtitle="RcloneView monta Google Drive, OneDrive y Dropbox desde una sola ventana y te permite fijar un límite de caché distinto para cada una." bullets={["El montaje manual es gratis", "Límite de tamaño de caché para cada montaje", "Auto mount al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Un paso más — ten las unidades listas después de reiniciar

Un montaje manual hay que volver a iniciarlo tras reiniciar, desde **Mount Manager** o el icono de la bandeja. Para evitarlo:

1. En **General settings**, activa **Launch at login**.
2. En **Mount Manager**, desmonta la unidad, abre el menú ⋯ y haz clic en **Edit**.
3. Activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días) y guarda.

Ahora deberías ver que la unidad vuelve tras el siguiente inicio de sesión. Si no es así, Mount Manager marca la fila como **Disconnected**.

Sin las copias sincronizadas, puede que la nube tenga la última copia de tus archivos. Haz una copia de seguridad con un trabajo **Copy** en un disco externo o en una segunda nube: gratis si lo ejecutas tú, o cada semana con Job Scheduling (PLUS).

## Cuando algo falla

| Síntoma | Causa | Solución |
|---|---|---|
| El disco vuelve a llenarse | **Maximum cache size** está vacío, o **Cache mode** es `full` con un límite alto | Define un tamaño menor y vuelve a montar. Consulta [Solucionar errores de disco lleno por la caché VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |
| Un PDF de 30 MB se abre despacio cada vez | En el modo `writes`, cada lectura llega de la nube | Usa `full`, que también conserva lo que lees, con un límite de tamaño. Consulta [Solucionar la apertura lenta de archivos](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview) |
| Los archivos no se abren en un tren o un avión | El montaje no tiene conexión | Mantén esas carpetas sincronizadas o cópialas al disco antes de salir |
| El estado muestra **Error** | rclone no pudo montar, por ejemplo porque la letra de unidad está ocupada | Lee el motivo en la fila, corrígelo con **Edit** y luego haz clic en **Remount** |
| Un cambio aún no está en línea | El portátil entró en suspensión o RcloneView se cerró antes de que terminara la subida | Vuelve a montar la unidad con la misma configuración; rclone reanuda las subidas pendientes |

## FAQ

**¿Puedo ejecutar programas o editar vídeo desde el montaje?** Va bien para documentos y fotos. Para proyectos de vídeo y bases de datos, copia los archivos de trabajo al SSD y devuélvelos cuando termines.

## Qué es gratis y qué necesita PLUS

- Conectar nubes, montaje manual y Mount Manager: gratis.
- Ajustes de modo, tamaño y retención de la caché: gratis.
- Auto mount al iniciar: PLUS.
- Trabajos Copy que ejecutas tú: gratis. Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Empieza por la nube que más espacio ocupa, usa su montaje unos días y luego elimina la copia local de esa nube. Cuando quieras dejarlo así de forma permanente, sigue [Montaje automático al iniciar](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone mount](https://rclone.org/commands/rclone_mount/) · [Ayuda de Google Drive: transmitir y duplicar archivos](https://support.google.com/drive/answer/13401938) · [Microsoft: Archivos a petición de OneDrive](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e) · [Dropbox: archivos solo en línea](https://help.dropbox.com/sync/make-files-online-only)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Montaje automático al iniciar — unidades en la nube siempre listas en RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Haz que un Google Drive montado se sienta como Drive for Desktop: los ajustes de caché que importan](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Solucionar errores de disco lleno por la caché VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
