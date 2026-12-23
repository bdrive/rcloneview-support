---
slug: copy-vs-sync-vs-move-cloud-files-explained-rcloneview
title: "Copy vs. Sync vs. Move: ¿cuál elimina archivos? (Conceptos básicos de copia de seguridad en la nube)"
authors:
  - morgan
description: "Copy vs. Sync vs. Move: Copy no elimina nada, Sync elimina en el destino y Move elimina en el origen. Compruébalo antes con un Dry run en RcloneView."
keywords:
  - "Copy vs. Sync vs. Move: ¿cuál elimina archivos? (Conceptos básicos de copia de seguridad en la nube)"
  - "copy o sync para copia de seguridad en la nube"
  - "la sincronización elimina archivos"
  - "rclone copy vs sync"
  - "sync eliminó mis archivos"
  - "conceptos básicos de copia de seguridad en la nube"
  - "copia de seguridad de Google Drive a OneDrive"
  - "rclone move vs copy"
  - "dry run sincronización en la nube"
  - "tarea copy de RcloneView"
tags:
  - RcloneView
  - sync
  - copy
  - backup
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copy vs. Sync vs. Move: ¿cuál elimina archivos? (Conceptos básicos de copia de seguridad en la nube)

:::tip[Respuesta rápida]

- **Copy** no elimina nada. **Sync** elimina en el destino los archivos que no están en el origen. **Move** elimina los archivos del origen una vez que han llegado.
- Para una copia de seguridad, usa **Copy**. La guía de abajo son cinco pasos con Google Drive y OneDrive, sin terminal, y muestra lo que Sync eliminaría antes de que ocurra nada.
- Copy, Sync unidireccional y Dry run son Free. Conservar la versión anterior de cada archivo modificado o eliminado es Keep old versions (PLUS).

:::

Quieres una segunda copia de tus fotos de Google Drive en OneDrive y te ofrecen tres operaciones que suenan todas a "pon mis archivos allí". Si eliges mal, una limpieza en un lado puede vaciar la copia de seguridad del otro. Esta página muestra qué operación elimina qué y luego te deja probar cada una en una carpeta pequeña.

<!-- truncate -->

## ¿Cuál elimina archivos?

| | Copy | Sync (unidireccional) | Move |
|---|---|---|---|
| Archivos nuevos en el origen | Se añaden al destino | Se añaden al destino | Se añaden al destino |
| Archivos modificados en el origen | Se sobrescriben en el destino | Se sobrescriben en el destino | Se sobrescriben en el destino |
| Archivos que existen en el destino y no en el origen | Se conservan | **Se eliminan** | Se conservan |
| Archivos en el origen después | Se conservan | Se conservan | **Se eliminan** |
| Úsalo para | Copias de seguridad | Un espejo exacto | Trasladar archivos definitivamente |

Así los define rclone, el motor que lleva RcloneView: [copy](https://rclone.org/commands/rclone_copy/) "no elimina archivos del destino", [sync](https://rclone.org/commands/rclone_sync/) hace que el destino coincida con el origen, "incluida la eliminación de archivos si es necesario", y [move](https://rclone.org/commands/rclone_move/) quita el original después de transferirlo.

Esto es lo que significa un mes después. Hiciste una copia de seguridad de `Photos/2025 Summer` de Google Drive a OneDrive y luego eliminaste por error 40 fotos de Google Drive:

- Ejecutas **Copy** otra vez: las 40 fotos siguen en OneDrive.
- Ejecutas **Sync** otra vez: las 40 fotos se eliminan también de OneDrive.

Copy tiene un punto débil. Sigue sobrescribiendo. Si una foto se dañó o se editó mal en Google Drive, el siguiente Copy reemplaza la versión buena en OneDrive. De eso trata la sección "Para ir más lejos".

## Antes de empezar

- RcloneView 1.7 o posterior en Windows, macOS o Linux.
- Google Drive y OneDrive añadidos como remotos. Cada uno es un inicio de sesión en el navegador: [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).
- Una carpeta de prueba pequeña en Google Drive, por ejemplo `Photos/2025 Summer` con una docena de fotos.
- Una carpeta vacía en OneDrive con el mismo nombre, por ejemplo `Backup/2025 Summer`. rclone transfiere el contenido de la carpeta de origen, no la carpeta en sí, así que da a cada copia de seguridad su propia carpeta.

## Paso 1 — Abre ambas carpetas lado a lado

1. En el panel izquierdo del explorador, haz clic en la pestaña **+**, abre Google Drive y ve a `Photos/2025 Summer`.
2. En el panel derecho, abre OneDrive y ve a `Backup/2025 Summer`.

Ahora deberías ver tus fotos a la izquierda y una carpeta vacía a la derecha. La pestaña izquierda será el origen y la derecha el destino, así que comprueba los lados antes de seguir.

## Paso 2 — Haz la copia de seguridad con Copy

1. En la pestaña **Home**, haz clic en **Copy**.
2. En **Configure Storage**, confirma que **Source** es Google Drive y **Destination** es OneDrive.
3. Haz clic en **Next** y luego en **Dry run**. Todavía no se transfiere nada.
4. Lee el resumen. En un Copy, el número de archivos que se eliminarán debería ser 0.
5. Haz clic en **Run**. Ejecuta exactamente la tarea que has previsualizado.

Ahora deberías ver la tarea en la pestaña **Transfer**, en la parte inferior de la ventana, y las fotos en el panel derecho cuando termine.

## Paso 3 — Prepara un Sync, pero no lo ejecutes

Para ver la diferencia, dale a Sync algo que eliminar.

1. En OneDrive, añade cualquier archivo extra a `Backup/2025 Summer`, por ejemplo `only-in-backup.jpg`.
2. En la pestaña **Home**, haz clic en **Sync**. Comprueba de nuevo **Source** y **Destination**.
3. Deja **Sync direction** en **Modifying destination only**. Esa es la sincronización unidireccional.
4. Lee el aviso naranja: "Performing a sync operation may delete existing data in the destination folder." (Una sincronización puede eliminar datos existentes en la carpeta de destino).

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Diálogo Sync en Configure Storage con Google Drive como Source, MEGA como Destination, Modifying destination only seleccionado y un aviso naranja de que una sincronización puede eliminar datos existentes en la carpeta de destino" class="img-large img-center" />

Ahora deberías ver tus dos carpetas en el diálogo. La captura usa MEGA como destino; la tuya dirá OneDrive. La guía **Sincronice remotos al instante** explica [cada campo de este diálogo](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages).

## Paso 4 — Lee la línea de eliminación en el Dry run

1. Haz clic en **Next** y luego en **Dry run**.
2. Busca la línea que termina en "will be deleted".
3. Haz clic en **See details** para ver los archivos por nombre.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resultado del Dry run con 7 MB will be transferred, 0 files, 0 dirs will be deleted y 10/10 files will be transferred, junto a See details, Cancel y Run" class="img-large img-center" />

La ejecución de la captura no tiene nada que eliminar, por eso dice "0 files, 0 dirs will be deleted". En la tuya deberías ver ahora 1 archivo: `only-in-backup.jpg`. Esa es toda la diferencia entre Copy y Sync.

4. Haz clic en **Cancel** para conservar el archivo. Haz clic en **Run** solo cuando quieras que OneDrive sea un espejo exacto y todos los nombres de esa lista puedan desaparecer.

## Paso 5 — Mueve archivos con cuidado

Move sirve para trasladar archivos, no para hacer copias de seguridad: después queda una sola copia, en el sitio nuevo.

- **Directamente:** haz clic derecho en los archivos y elige **Cut**; luego haz clic derecho en el otro panel y elige **Paste**.
- **Con una comprobación intermedia:** ejecuta un **Copy** como en el Paso 2, compara las dos carpetas con **Compare** en la pestaña **Home** y elimina tú los originales cuando no falte nada.

Ahora deberías ver los archivos en el destino y ya no en el origen. Para todo lo que no puedas reemplazar, elige la segunda vía.

Arrastrar tiene su propia regla. Entre dos remotos distintos, arrastrar **copia**. Dentro del mismo remoto, arrastrar **mueve**.

## Comprueba que ha funcionado

1. Abre la pestaña **Transfer**. El Copy debería indicar **Success** al 100%, con una fila por archivo.
2. Compara los pies de los dos paneles. El número de archivos y el tamaño total deberían coincidir después de tu Copy; el archivo de prueba extra del Paso 3 suma uno en el lado de OneDrive.
3. Para consultarlo más adelante, guarda la tarea con **Save to Jobs**, ejecútala desde **Job Manager** y abre allí su **History**. El campo **Job Type** te dice si una ejecución fue un Copy o un Sync.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Carpeta de Google Drive a la izquierda y carpeta de Home NAS a la derecha, ambas con 12 archivos y 13.7 MB, y una tarea Copy marcada como Success al 100% en la pestaña Transfer" class="img-large img-center" />

La captura muestra un Copy terminado a un NAS. Un Copy a OneDrive aparece igual.

<RvCta title="Ve las eliminaciones antes de que ocurran" subtitle="Previsualiza un Copy o un Sync entre dos nubes en RcloneView, lee la lista de archivos que eliminaría y ejecuta exactamente esa tarea." bullets={["Dry run muestra copias y eliminaciones", "Run inicia la tarea previsualizada", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Para ir más lejos

**Keep old versions** (PLUS — incluido en la prueba gratuita de 14 días) cubre el punto débil de la sobrescritura. Los archivos que una ejecución sobrescribiría o eliminaría se mueven a una carpeta con marca de tiempo.

1. Abre de nuevo **Copy** o **Sync** y ve a **Advanced Settings**.
2. Activa **Keep old versions**.
3. Comprueba la **Backup folder**. No debe solaparse con la carpeta de destino.
4. Opcional: activa **Auto-clean old versions** y define **Versions to keep**, por ejemplo `10`.

<img src="/support/images/en/captures/windows/backup-versioning-win-dark-01.png" alt="Advanced Settings en el diálogo Sync con Keep old versions activado, una Backup folder en Home NAS, Auto-clean old versions activado y Versions to keep en 10" class="img-large img-center" />

Ahora deberías ver una ruta de ejemplo con la fecha y la hora bajo el campo de la carpeta. Tras la siguiente ejecución que cambie algo, los archivos reemplazados estarán en esa carpeta.

Cuando la copia de seguridad haga lo que quieres, Job Scheduling (PLUS) puede ejecutar la tarea guardada cada día o cada semana, para que ya no dependa de tu memoria.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| "Mi tarea copy eliminó archivos" | Probablemente la tarea era un Sync. En [un hilo del foro de rclone](https://forum.rclone.org/t/rclone-copy-deleting-data-in-destination/35702), el desarrollador de rclone señaló que el registro que un usuario publicó como "copy" venía de un sync | Comprueba **Job Type** en la **History** de la tarea y vuelve a crearla con **Copy** |
| El Dry run quiere eliminar mucho más de lo esperado | El origen está un nivel demasiado profundo, o el destino contiene también otras carpetas | Haz clic en **Cancel** y da al origen su propia carpeta de destino |
| Sync deja archivos antiguos en su sitio: `not deleting files as there were IO errors` | rclone [omite las eliminaciones](https://rclone.org/commands/rclone_sync/) cuando se produce cualquier error durante la ejecución. Un [usuario del foro](https://forum.rclone.org/t/sync-not-removing-deleted-files/30865) informó de este error con lo que parecía un solo archivo ilegible | Busca el archivo fallido en la pestaña **Log**, corrígelo o exclúyelo, y ejecuta el Sync otra vez |
| La copia de seguridad conserva archivos que eliminaste hace mucho | Copy está diseñado así | Elimínalos a mano en el destino, o usa Sync después de un Dry run |

## FAQ

**¿Puedo recuperar archivos que un Sync eliminó?** A menudo sí, si actúas pronto. De forma predeterminada, rclone envía los archivos eliminados a la papelera en [Google Drive](https://rclone.org/drive/#deleting-files) y [OneDrive](https://rclone.org/onedrive/#deleting-files). A fecha de diciembre de 2026, [Google Drive](https://support.google.com/drive/answer/2375102) vacía su papelera a los 30 días, y un [OneDrive](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) personal conserva los archivos eliminados durante 30 días. Otros almacenamientos pueden no tener papelera, así que considera definitiva una eliminación de Sync.

**¿Qué hace Bidirection?** Combina los cambios de ambos lados, eliminaciones incluidas. La sincronización bidireccional es Beta, así que no la uses para tu única copia de seguridad.

**¿Sync es alguna vez adecuado para una copia de seguridad?** Para un espejo que deba coincidir exactamente con el origen, sí. Combínalo con Keep old versions, o conserva un Copy aparte.

## Qué es gratis y qué necesita PLUS

- Copy, Sync unidireccional y Cut/Paste entre nubes: Free.
- Dry run, y Run desde su vista previa: Free.
- Compare y Job History: Free.
- Keep old versions: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Tu carpeta de prueba ya tiene copia de seguridad, así que repite el Paso 2 con las carpetas que importan y guarda cada una como tarea: [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explica cómo. Si las fotos de tu teléfono también necesitan una copia de seguridad, RcloneView Mobile ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)) puede [guardarlas en tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) con Media Backup (PLUS).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone sync](https://rclone.org/commands/rclone_sync/) · [rclone move](https://rclone.org/commands/rclone_move/) · [Ayuda de Google Drive: eliminar archivos en Google Drive](https://support.google.com/drive/answer/2375102)

---

**Guías relacionadas:**

- [Sincronice remotos al instante](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Ejecutar y gestionar un trabajo](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Copia de seguridad 3-2-1 en casa: un NAS más una nube, configurado desde tu escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [¿Almacenamiento de Google lleno? Mueve los archivos de Drive a otra nube — copiar, verificar y luego eliminar](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)

<CloudSupportGrid />
