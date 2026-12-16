---
slug: mount-cloud-storage-on-macos-nfsmount-explained-rcloneview
title: "Montar almacenamiento en la nube en macOS: nfsmount, FUSE-T y macFUSE explicados — sin extensión del kernel"
authors:
  - robin
description: "Montar almacenamiento en la nube en macOS: qué hacen nfsmount, FUSE-T y macFUSE, por qué RcloneView monta Google Drive, OneDrive o SMB en Finder con nfsmount, y los pasos."
keywords:
  - montar almacenamiento en la nube en macOS nfsmount FUSE-T macFUSE explicados
  - rclone nfsmount macOS
  - rclone mount Mac sin macFUSE
  - FUSE-T vs macFUSE vs nfsmount
  - montar Google Drive en Finder
  - montar OneDrive en Mac como carpeta
  - montar recurso compartido SMB Mac rclone
  - RcloneView Mount Manager macOS
  - rclone mount Mac Sequoia
  - unidad en la nube macOS sin extensión del kernel
tags:
  - RcloneView
  - macos
  - mount
  - google-drive
  - onedrive
  - smb
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Montar almacenamiento en la nube en macOS: nfsmount, FUSE-T y macFUSE explicados — sin extensión del kernel

:::tip[Respuesta rápida]

- En macOS, RcloneView monta con **nfsmount**: rclone ejecuta un pequeño servidor NFS en tu Mac y el cliente NFS integrado en macOS lo conecta a una carpeta. No instalas macFUSE (una extensión del kernel) ni FUSE-T.
- Cuatro pasos en Mount Manager, sin terminal: elige la carpeta del remoto, elige **Standard** o **Media streaming**, elige una carpeta vacía como ubicación de montaje y luego **Save and mount**. Necesitas macOS 12.7 o posterior, RcloneView 1.7 o posterior y el remoto ya añadido.
- Montar, ambos tipos de montaje y Mount Manager son gratuitos. Volver a montar en cada inicio de sesión necesita **Auto mount** (PLUS).

:::

Quieres que Google Drive, OneDrive o el recurso compartido SMB de la oficina aparezcan en Finder como cualquier otra carpeta. Buscas "rclone mount Mac" y encuentras tres respuestas: instalar macFUSE, instalar FUSE-T o usar nfsmount, cada una con un hilo de foro lleno de quejas. Este artículo explica qué hace cada una y configura la que usa RcloneView.

<!-- truncate -->

## nfsmount, FUSE-T y macFUSE: qué es cada uno

rclone puede poner un remoto en una carpeta del Mac de tres maneras ([documentación de rclone mount](https://rclone.org/commands/rclone_mount/), a diciembre de 2026):

| Método | Cómo aparece la carpeta | Qué instalas | Lo usa |
|---|---|---|---|
| **nfsmount** | rclone inicia un servidor NFS y lo monta con el cliente NFS integrado en macOS ([rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/)) | Nada adicional | RcloneView en macOS (predeterminado; el tipo Media streaming siempre lo usa) |
| **macFUSE** | Un controlador FUSE tradicional que carga una extensión del kernel de macOS (kext) | macFUSE, y permitir su extensión del kernel | La línea de comandos de rclone (`rclone mount`) |
| **FUSE-T** | Un sistema FUSE alternativo que "monta" a través de un servidor NFSv4 local; sin kext | FUSE-T | La línea de comandos de rclone (`rclone mount`) |

En macOS 26 y posteriores, FUSE-T también puede usar FSKit de Apple. Un usuario del foro de rclone [describe esa configuración](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) para la línea de comandos e informó que activar la extensión en Ajustes del Sistema le llevó varios intentos.

Qué significa para ti: la ventana de montaje de RcloneView no usa macFUSE, FUSE-T ni FSKit. Usa nfsmount, por eso no hay que instalar nada y no aparece ningún aviso de seguridad por una extensión del kernel. Si ya instalaste macFUSE o FUSE-T para otra herramienta, puedes dejarlo; RcloneView no lo necesita.

Dos comportamientos de nfsmount importan para los pasos siguientes. Sin un modo de caché VFS, un montaje NFS en macOS es de solo lectura. Con `writes`, los archivos que guardas se escriben primero en una caché local y se suben después de cerrarse y quedar sin uso unos segundos (`--vfs-write-back` de rclone, 5 segundos por defecto) ([documentación de rclone mount](https://rclone.org/commands/rclone_mount/)).

## Antes de empezar

- macOS 12.7 o posterior; RcloneView 1.7 o posterior (Intel o Apple Silicon, la misma app).
- El remoto añadido en RcloneView: Google Drive u OneDrive (inicia sesión en el navegador), o un recurso compartido SMB (host, nombre de usuario y contraseña). Consulta [Añadir y administrar almacenamientos remotos](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).
- Una carpeta vacía donde montar, por ejemplo `/Users/Shared/RcloneView/Work`. Una carpeta fuera de Escritorio, Documentos y Descargas evita los avisos de privacidad de macOS.
- Espacio libre en disco para la caché.
- Unos cinco minutos.

## Paso 1 — Iniciar un nuevo montaje en Mount Manager

1. Haz clic en la pestaña **Remote** y luego en **Mount Manager**.
2. Haz clic en **New mount**.
3. Selecciona el remoto y usa **Browse** para elegir la carpeta a montar, por ejemplo `Work` en OneDrive o una carpeta compartida en el servidor SMB.

Ahora ves la ventana de montaje con la ruta del remoto rellenada y dos tarjetas arriba. También puedes empezar desde el explorador: selecciona una carpeta y haz clic en el icono Mount de la barra de herramientas del panel, como muestra la [guía de montaje](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

## Paso 2 — Elegir Standard o Media streaming

1. Para documentos, hojas de cálculo y fotos que editas, haz clic en **Standard** ("For opening and saving files, such as documents and photos").
2. Para una biblioteca de música o vídeo que un reproductor solo lee, haz clic en **Media streaming**. Rellena valores de caché y lectura anticipada, monta en solo lectura y dimensiona la caché máxima según el espacio libre en disco.

Ahora ves tu elección resaltada. En macOS, Media streaming está fijado a nfsmount.

<img src="/support/images/en/captures/macos/mount-media-streaming-mac-dark-01.png" alt="Ventana de montaje de RcloneView en macOS con la tarjeta Media streaming seleccionada para una carpeta /Music de Google Drive, ubicación de montaje /Users/Shared/RcloneView/Music, valores de caché de solo lectura y lectura anticipada rellenados, y un aviso sobre el client ID compartido de Google Drive" class="img-large img-center" />

La franja de la captura aparece en remotos de Google Drive sin `client_id`: el client ID compartido de rclone puede ser lento o devolver 403. Finder lista carpetas a menudo, así que sigue primero [Usar tu propio Client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Paso 3 — Definir la ubicación de montaje y comprobar el modo de caché

1. Junto a **Mount location**, haz clic en **Browse** y elige tu carpeta vacía.
2. Deja **Mount type** en **nfsmount**.
3. Para un montaje Standard, mantén **Cache mode** en **writes** (predeterminado). Ponerlo en off hace que el montaje NFS sea de solo lectura.
4. Opcional: escribe un **Volume name**, como `OneDrive Work`, para reconocerlo en Finder.

Ahora ves la ruta completa bajo **Mount location**.

## Paso 4 — Guardar y montar

1. Haz clic en **Save and mount**.
2. En Mount Manager, haz clic en **⋯** en la nueva fila y luego en **Open folder**.

Ahora ves una ventana de Finder con tus carpetas de la nube dentro de la ubicación de montaje.

## Comprobar que funcionó

1. En Mount Manager, la fila muestra **Mounted**, el origen, el punto de montaje y el método nfsmount. La línea de resumen dice "\{n\} mounts · \{m\} mounted · 0 need attention".
2. En un montaje Standard, copia un archivo pequeño a la carpeta en Finder. Espera unos segundos, abre el mismo remoto en un panel del explorador de RcloneView y haz clic en Actualizar. El archivo está ahí.
3. Usa **⋯** → **Copy path** cuando otra app pida la ubicación de la carpeta.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager de RcloneView en macOS con dos filas, Google Drive:/Music con la etiqueta Media streaming y Home NAS:/Family Photos, ambas Mounted con nfsmount, y el resumen 2 mounts · 2 mounted · 0 need attention" class="img-large img-center" />

<RvCta title="Tu nube en Finder sin macFUSE" subtitle="RcloneView monta Google Drive, OneDrive y recursos compartidos SMB en macOS con nfsmount, así que no hay extensión del kernel que instalar ni aprobar." bullets={["Tipos de montaje Standard y Media streaming", "Mount Manager muestra el estado y Remount", "Auto mount al iniciar sesión (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

- **Montar en cada inicio de sesión.** Activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días) en la ventana de montaje. Si más tarde falta el montaje, Mount Manager muestra **Disconnected** ("Auto mount is on, but this is not mounted").
- **Hacer copias con un trabajo en lugar de Finder.** Una copia con Finder a un montaje no muestra el progreso de subida, como comprobaron usuarios del [foro de rclone](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600). Para una copia de seguridad nocturna de una carpeta local, crea un trabajo Copy en Job Manager: la pestaña **Transfer** muestra el progreso y Job History guarda cada ejecución. Job Scheduling (PLUS) lo ejecuta cada día a una hora fija. La guía [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) recorre el diálogo.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Finder termina una copia grande al instante, pero el archivo aún no está en la nube | El archivo fue a la caché VFS; rclone lo sube después de cerrarse | Espera antes de desmontar o salir. Para lotes grandes, usa un trabajo Copy y observa la pestaña **Transfer** |
| Finder dice que no puedes guardar en la carpeta | El montaje es **Media streaming** (solo lectura), o **Cache mode** está en off | Usa un montaje **Standard** con **Cache mode** writes |
| Leer archivos grandes a través del montaje es muy lento | Un usuario del foro de rclone [informó](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253) lecturas lentas con nfsmount tras una actualización de macOS | Usa **Media streaming** para la reproducción; copia archivos grandes con un trabajo en vez de con Finder |
| El montaje o la vista previa se cuelga; Relay privado de iCloud está activado | Relay privado más un remoto que usa HTTP simple | Settings → Embedded Rclone → **Compatible DNS mode** |
| Estado **Error**, o **Sign-in failed** en el recurso SMB | La conexión se cortó o la contraseña fue rechazada | Haz clic en **Remount**; para fallos de inicio de sesión usa **Edit Remote** y luego **Retry** |
| "Too many open files" | El límite predeterminado de descriptores de archivo de macOS | [Aumentar el límite de descriptores de archivo](https://rcloneview.com/support/howto/FAQ/increase-file-handle-limit-on-macos) |

## Preguntas frecuentes

**¿Necesito macFUSE para montar almacenamiento en la nube con RcloneView?** No. RcloneView monta con nfsmount, que usa el cliente NFS que ya trae macOS.

**¿Puede RcloneView montar con FUSE-T o FSKit?** No. Su ventana de montaje usa nfsmount. FUSE-T y FSKit son opciones para la línea de comandos de rclone, fuera de RcloneView.

**¿Por qué la carpeta montada se ve vacía?** Puede que la ubicación de montaje esté dentro de Escritorio, Documentos o Descargas, que macOS protege. Concede acceso como en [No se ven las carpetas locales en Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac), o monta en `/Users/Shared`.

## Qué es gratis y qué necesita PLUS

- Montaje manual, tipos de montaje Standard y Media streaming: gratis.
- Mount Manager, **Remount**, **Open folder**, **Copy path**: gratis.
- Trabajos Copy, la pestaña Transfer y Job History: gratis.
- Auto mount al iniciar sesión: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Si el Google Drive montado va lento al abrir archivos, ajusta la caché a continuación: [Haz que un Google Drive montado se sienta como Drive for Desktop](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview). ¿Montas una biblioteca de música o vídeo? RcloneView Mobile también la transmite a tu teléfono (PLUS) y te permite explorar y transferir entre 68 nubes gratis: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) · [qué hace](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [documentación de rclone mount](https://rclone.org/commands/rclone_mount/) · [rclone nfsmount](https://rclone.org/commands/rclone_nfsmount/) · [foro de rclone: montaje en macOS Sequoia](https://forum.rclone.org/t/issues-rclone-mount-mac-sequoia/49600) · [foro de rclone: FUSE-T mediante FSKit](https://forum.rclone.org/t/macos-rclone-mount-with-fuse-t-via-fskit/53608) · [foro de rclone: nfsmount lento en macOS](https://forum.rclone.org/t/nfsmount-on-macos-extremely-slow/52253)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Haz que un Google Drive montado se sienta como Drive for Desktop: los ajustes de caché que importan](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Solucionar Auto mount que no funciona al iniciar — restaurar unidades en la nube con RcloneView](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Montaje de rclone para Plex y Jellyfin sin tirones: el montaje Media Streaming](https://rcloneview.com/support/blog/media-streaming-mount-plex-jellyfin-without-stuttering-rcloneview)

<CloudSupportGrid />
