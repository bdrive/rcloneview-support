---
slug: fix-mount-manager-edit-delete-greyed-out-rcloneview
title: "Edit y Delete desactivados en Mount Manager — Cambia la configuración de montaje en RcloneView"
authors:
  - steve
description: "¿Edit o Delete aparecen desactivados en Mount Manager de RcloneView? Descubre por qué se bloquean las unidades montadas, cómo desmontarlas con seguridad y cómo cambiar la caché y la unidad."
keywords:
  - RcloneView Mount Manager
  - editar montaje desactivado
  - no se puede eliminar montaje RcloneView
  - cambiar configuración de montaje
  - desmontar unidad en la nube
  - configuración de montaje rclone GUI
  - cambiar modo de caché VFS
  - solución de problemas de unidad en la nube
  - botón Open de montaje desactivado
tags:
  - RcloneView
  - troubleshooting
  - tips
  - mount
  - vfs
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Edit y Delete desactivados en Mount Manager — Cambia la configuración de montaje en RcloneView

> Si el botón Edit o Delete no responde en Mount Manager, el montaje sigue activo: desmóntalo primero, cambia la configuración y vuelve a montarlo.

Abres Mount Manager para cambiar el modo de caché de una unidad en la nube o asignarle otra letra de unidad, y los botones **Edit** y **Delete** están desactivados. No hay nada roto: RcloneView bloquea la configuración de un montaje mientras ese montaje está activo. Esta guía explica la regla, la forma segura de aplicar cambios y el caso relacionado en el que **Open** aparece desactivado. A diferencia de las herramientas que solo montan, RcloneView también sincroniza y compara carpetas, con la licencia FREE.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Por qué los botones están desactivados

Mount Manager muestra acciones distintas según el estado de cada montaje. Una entrada **Mounted** ofrece **Unmount** y **Open** (abrir en el explorador de archivos). Una entrada **Unmounted** ofrece **Mount**, **Edit** y **Delete**. Por tanto, Edit y Delete están desactivados mientras una unidad está montada, y Open está desactivado mientras está desmontada.

El bloqueo evita que a una unidad en funcionamiento se le cambien el destino, el modo de caché o la ruta remota mientras hay archivos abiertos. Imagina a un editor de vídeo con un proyecto abierto desde la unidad montada `S:`: cambiar la configuración de la caché en plena sesión podría dejar archivos a medio escribir en un estado inconsistente.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Mount Manager in RcloneView showing mounted and unmounted drives" class="img-large img-center" />

## Desmonta con seguridad y luego edita

1. Cierra los archivos y las aplicaciones que usen la unidad montada y deja que terminen las subidas pendientes. Con el modo de caché predeterminado **writes**, los archivos guardados recientemente pueden seguir subiéndose en segundo plano, así que dales tiempo para terminar antes de desmontar.
2. En Mount Manager, selecciona la unidad y haz clic en **Unmount**. También puedes alternarla desde el menú Mount del icono de la bandeja del sistema.
3. La entrada ahora aparece como Unmounted, y **Edit** y **Delete** quedan disponibles.
4. Haz clic en **Edit**, cambia lo que necesites y pulsa **Save and mount** para volver a montar la unidad con la nueva configuración.

Si Unmount falla porque todavía hay un archivo abierto, cierra la aplicación que lo mantiene (un terminal situado en la carpeta montada también cuenta) e inténtalo de nuevo.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Mounting a cloud folder from the Remote Explorer in RcloneView" class="img-large img-center" />

## Ajustes que conviene revisar de paso

El cuadro de diálogo de edición es un buen momento para revisar las opciones que causan la mayoría de las quejas sobre montajes:

- **Cache mode** — off, minimal, writes (predeterminado) o full. Las aplicaciones que necesitan acceso aleatorio a archivos grandes suelen funcionar mejor con full.
- **Maximum cache size** — vacío de forma predeterminada (valor predeterminado de rclone, ilimitado). Establece un tamaño como `10G` si la caché está llenando tu disco local.
- **Folder listing cache time** — controla durante cuánto tiempo se confía en los listados de carpetas; redúcelo si los archivos nuevos de la nube aparecen con retraso.
- **Read only** — útil para unidades de archivo que nunca deben modificarse.
- **Mount location** — una letra de unidad en Windows o una ruta personalizada en macOS y Linux.
- **Auto mount** — vuelve a montar la unidad al iniciar (licencia PLUS).

<img src="/support/images/en/blog/new-remote.png" alt="Reviewing remote and mount configuration in RcloneView" class="img-large img-center" />

## Cuándo Delete es la opción correcta

Eliminar una entrada de montaje solo elimina la configuración del montaje, no el remoto ni tus archivos en la nube. Si ya no necesitas una unidad, desmóntala y elimina la entrada para mantener Mount Manager ordenado. Puedes volver a crearla desde el Remote Explorer en cualquier momento.

## Primeros pasos

1. **Descarga RcloneView** desde [rcloneview.com](https://rcloneview.com/src/download.html).
2. Abre **Mount Manager** desde la pestaña Remote y comprueba el estado de la unidad que quieres cambiar.
3. Cierra los archivos abiertos y luego haz **Unmount** de la unidad para desbloquear Edit y Delete.
4. Edita la configuración y haz clic en **Save and mount** para aplicarla.

Una vez que conoces la regla de montado/desmontado, cambiar la configuración de una unidad en la nube se convierte en una tarea rutinaria en lugar de una adivinanza.

---

**Guías relacionadas:**

- [Soluciona conflictos de letra de unidad al montar — Solución de problemas de almacenamiento en la nube en Windows con RcloneView](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Montaje de solo lectura — Protege los archivos en la nube de cambios accidentales con RcloneView](https://rcloneview.com/support/blog/read-only-mount-protect-cloud-files-rcloneview)
- [Montaje automático al iniciar — Unidades en la nube siempre listas con RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
