---
slug: deliver-wedding-photos-to-client-google-drive-or-dropbox-folder-rcloneview
title: "Entregar las fotos finales de boda en la carpeta de Google Drive o Dropbox del cliente (solo los JPEG) — los RAW se quedan en casa"
authors:
  - robin
description: "Entrega las fotos finales de boda en la carpeta de Google Drive o Dropbox del cliente con RcloneView: un trabajo Copy con filtros RAW envía solo los JPEG, revisado antes con Dry Run."
keywords:
  - entregar las fotos finales de boda en la carpeta de Google Drive o Dropbox del cliente
  - enviar fotos de boda al Google Drive del cliente
  - entregar fotos en la carpeta de Dropbox del cliente
  - copiar solo archivos JPEG excluir RAW
  - entrega de fotos de boda desde Synology NAS
  - excluir archivos CR3 NEF ARW filtro de sincronización
  - Google Drive compartido conmigo subir fotos
  - Dry Run antes de entregar fotos
  - flujo de entrega al cliente para fotógrafos
  - filtros de trabajo Copy de RcloneView
tags:
  - RcloneView
  - photography
  - google-drive
  - dropbox
  - filters
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Entregar las fotos finales de boda en la carpeta de Google Drive o Dropbox del cliente (solo los JPEG) — los RAW se quedan en casa

:::tip[Respuesta rápida]

- Ejecuta un trabajo **Copy** desde tu carpeta de boda editada hacia la carpeta compartida de Google Drive o Dropbox del cliente, con filtros personalizados que excluyan tus extensiones RAW (`.CR3`, `.NEF`, `.ARW`…) y los archivos auxiliares `.xmp`. Solo viajan los JPEG.
- Cuatro pasos, sin terminal. Ten a mano: la carpeta compartida del cliente (te la comparte en Google Drive o Dropbox), tu carpeta de edición en el NAS o local, y RcloneView 1.7 o posterior.
- El trabajo Copy, los filtros del paso 3 y Dry Run son gratuitos. Guardar el conjunto de filtros como un trabajo reutilizable también es gratis; ejecutarlo con temporizador usa Job Scheduling (PLUS).

:::

La boda fue hace tres semanas, la edición está terminada y la pareja te ha enviado un enlace a una carpeta de Google Drive o Dropbox llamada algo como `Our Wedding Photos`. Tu carpeta de esa boda en el Synology NAS contiene 600 JPEG exportados junto a 2.400 archivos RAW y sus archivos auxiliares. Quieres esos 600 en la carpeta del cliente y nada más, sin arrastrarlos por lotes en una subida desde el navegador.

<!-- truncate -->

## Antes de empezar

- **La carpeta del cliente.** El uso compartido se configura en Google Drive o Dropbox, no en RcloneView: el cliente comparte la carpeta con la cuenta con la que vas a iniciar sesión y te da permiso de edición ([compartir en Google Drive](https://support.google.com/drive/answer/2494822), [compartir en Dropbox](https://help.dropbox.com/share/share-with-others)). La caducidad del enlace y quién más puede ver la carpeta también se configuran allí.
- **Tu carpeta de edición.** En un Synology NAS (conectado por WebDAV, SMB o SFTP) o en tu disco local, p. ej. `Weddings/2026-11-29-Kim-Lee`.
- **Tus extensiones RAW.** Abre la carpeta en el Explorer de RcloneView y anota exactamente cómo están escritas las extensiones. Canon `.CR3`, Nikon `.NEF`, Sony `.ARW`, Fujifilm `.RAF`, exportaciones DNG y los auxiliares `.xmp` de Lightroom son el conjunto habitual. Las mayúsculas importan (ver paso 3).
- **RcloneView 1.7 o posterior** en Windows, macOS o Linux. Ejecutar un trabajo directamente desde la vista previa de Dry Run llegó en la 1.7.
- **Tiempo.** Unos diez minutos de configuración; la subida tarda luego lo que tu conexión necesite solo para los JPEG.

## Paso 1 — Conectar el NAS y la carpeta del cliente

1. Haz clic en **+ New Remote**. Añade el NAS como remoto **WebDAV**, SMB o SFTP; el [tutorial de Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) enumera cada campo. Omite esto si tus ediciones están en un disco local.
2. **Cliente con Google Drive:** haz clic de nuevo en **+ New Remote**, elige **Google Drive** en la pestaña **Provider**, llámalo `client-shared` y, en la pestaña **Options**, haz clic en **Show advanced options** y pon `shared_with_me` en **true**. Una carpeta que alguien comparte contigo está en «Compartido conmigo», no en tu unidad, y esta opción es la que la hace visible ([guía de Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login), [documentación de rclone para Google Drive](https://rclone.org/drive/)).
3. **Cliente con Dropbox:** acepta primero la invitación del cliente en Dropbox. Una carpeta compartida a la que te has unido aparece en tu propio Dropbox, así que tu remoto **Dropbox** habitual la muestra.
4. Haz clic en **Save** e inicia sesión en la página del navegador que se abre.

Ahora deberías ver la carpeta del cliente en la parte superior de `client-shared` o entre tus carpetas de Dropbox.

## Paso 2 — Ver ambas carpetas lado a lado

1. En el panel izquierdo, abre el remoto del NAS y la carpeta de la boda.
2. En el panel derecho, abre `client-shared` (o Dropbox) y la carpeta del cliente.
3. Usa la columna **Type** para ver qué archivos son JPEG y cuáles RAW, y anota el número de JPEG de una carpeta de exportaciones (el pie muestra el número de archivos y el tamaño total). Lo comprobarás al final.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView en Windows con dos paneles de Explorer: a la izquierda una carpeta de Google Drive Photos/2025 Summer con 12 fotos y a la derecha una carpeta de Home NAS Family Photos/2025 Summer con 6 fotos" class="img-large img-center" />

Ahora deberías ver la carpeta mixta de la boda en un lado y la carpeta vacía (o parcialmente llena) del cliente en el otro.

## Paso 3 — Crear un trabajo Copy que deje fuera los RAW

1. Con la carpeta de la boda seleccionada a la izquierda y la del cliente a la derecha, haz clic en **Copy** en la pestaña **Home**.
2. **Configure Storage:** revisa el origen y el destino y da al trabajo un nombre con solo letras, dígitos, `-` y `_`, como `Kim-Lee-delivery`. Un **Copy** añade archivos a la carpeta del cliente y nunca borra nada de lo que ya está, justo lo que quieres en una carpeta que el cliente también usa.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Paso Configure Storage del diálogo de trabajos de RcloneView en Windows, mostrado para un trabajo Sync, con un origen de Google Drive, un remoto alias llamado MEGA como destino y el aviso de dirección" class="img-large img-center" />

La captura muestra este paso para un trabajo Sync; **Copy** abre el mismo diálogo de cuatro pasos.

3. **Advanced Settings:** deja los valores predeterminados.
4. **Filtering Settings:** en los filtros personalizados, añade una regla por cada extensión RAW:

```
.CR3
.cr3
.NEF
.ARW
.RAF
.DNG
.xmp
```

Cada regla excluye los archivos con esa extensión, igual que el ejemplo `.iso` de la guía excluye todos los archivos `.iso` ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Los patrones de filtro de rclone distinguen mayúsculas de minúsculas por defecto, así que `.CR3` no captura `.cr3`; añade ambas grafías si tu carpeta las mezcla ([filtrado de rclone](https://rclone.org/filtering/)). Guarda el conjunto de reglas como preajuste de filtro para que la próxima boda sea un solo clic.

<img src="/support/images/en/howto/rcloneview-basic/jobs-filtering-setttings-details.png" alt="Paso Filtering Settings de un trabajo en RcloneView con campos de tamaño de archivo, antigüedad y profundidad de carpetas, filtros predefinidos y reglas de filtro personalizadas" class="img-large img-center" />

Ahora deberías ver tus reglas RAW en los filtros personalizados. Para una entrega única, omite el último paso del diálogo.

## Paso 4 — Dry run y luego ejecutar desde la vista previa

1. Haz clic en **Dry run**. No se sube nada; RcloneView enumera lo que el trabajo copiaría.
2. Lee la línea de resumen: el número de archivos debe coincidir con el de JPEG del paso 2, y el tamaño debe ser el de los JPEG, no el de toda la sesión. Haz clic en **See details** y desplázate: no debería aparecer ningún `.CR3` ni `.xmp`.
3. Si las cifras cuadran, haz clic en **Run** en la vista previa. Ejecuta exactamente el trabajo que acabas de previsualizar.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resultado de Dry run en RcloneView que dice On the MEGA: 7 MB will be transferred, 0 files deleted, 10/10 files, con los botones Run y Cancel" class="img-large img-center" />

Ahora deberías ver la copia en curso en la pestaña **Transfer**, con un número de archivos cercano al de JPEG.

Si el dry run muestra archivos RAW, falta una regla o tiene mal las mayúsculas. Haz clic en **Cancel**, corrige el paso 3 y repite el dry run.

## Comprobar que funcionó

1. Espera a que el trabajo termine en la pestaña **Transfer**.
2. Recarga la carpeta del cliente en el panel derecho (F5, o Cmd+R en Mac) y compara el número de elementos y el tamaño total con tu número de JPEG. Clic derecho y **Get Size** da el total.
3. Abre el historial del trabajo en **Job Manager** (el icono **History** junto al trabajo). La lista **Changed Items** de la ejecución muestra cada archivo como Transferred, y una fila Failed si algo no llegó ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).

<RvCta title="Envía los JPEG, conserva los RAW" subtitle="Copia solo los archivos de entrega desde tu NAS a la carpeta compartida de Google Drive o Dropbox de un cliente, con un Dry Run antes." bullets={["Reglas de exclusión por extensión", "Dry Run y luego Run desde la vista previa", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

Después avisa a la pareja de que sus fotos ya están. Abren la carpeta en Google Drive o Dropbox como siempre y no necesitan RcloneView. Conserva tu propia copia de archivo de los RAW y los JPEG en el NAS; la carpeta del cliente es suya para reorganizarla o borrarla.

## Ir más allá

Si entregas por rondas (primero un adelanto, después el conjunto completo), haz clic en **Save to Jobs** en lugar de una ejecución única y vuelve a ejecutar `Kim-Lee-delivery` desde **Job Manager** cada vez que exportes más. Un Copy solo envía lo que la carpeta del cliente aún no tiene. Para una edición larga en la que exportas unas decenas de imágenes cada tarde, **Job Scheduling** (PLUS — incluido en la prueba gratuita de 14 días) puede ejecutar el trabajo cada noche, y **Email Notifications** puede enviarte un correo al terminar: gratis con tu propio servidor SMTP, o mediante el RcloneView Email Relay (PLUS) sin configurar correo. Para reutilizar el trabajo de entrega en un PC nuevo, **Job Import & Export** (PLUS, prueba de 7 días) lo traslada como archivo.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| La carpeta del cliente no aparece en `client-shared` | `shared_with_me` no está activado, o iniciaste sesión con otra cuenta de Google distinta de la que compartió el cliente | Edita el remoto, pon `shared_with_me` en **true** e inicia sesión de nuevo con la cuenta correcta |
| El dry run muestra archivos `.CR3` o `.xmp` | Falta una regla o tiene mal las mayúsculas | Añade la grafía exacta que muestra el Explorer y repite el dry run ([filtros que no excluyen archivos](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)) |
| Los archivos fallan en la pestaña Transfer con errores de permisos | El cliente te dio acceso de solo lectura | Pide al cliente que cambie tu acceso a edición en Google Drive o Dropbox |
| Dropbox no muestra la carpeta del cliente | No se ha aceptado la invitación | Acéptala en Dropbox y recarga el remoto |
| "Google Drive daily upload limit reached" | Google detiene las subidas por cuenta en unos 750 GB al día | Ejecuta el trabajo más tarde; los archivos ya copiados se omiten ([detalles](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |

## Preguntas frecuentes

**¿Borrará el trabajo algo de la carpeta del cliente?** No. Un trabajo Copy solo añade y actualiza archivos. Un Sync unidireccional eliminaría archivos que el cliente añadió; por eso este artículo usa Copy.

**¿Tengo que descargar primero las ediciones a mi ordenador?** No. El trabajo lee del NAS y escribe en la carpeta de la nube en una sola pasada.

## Qué es gratis y qué necesita PLUS

- Remotos, Explorer de doble panel y el trabajo Copy ejecutado a mano: gratis
- Filtros del paso 3 y preajustes de filtro: gratis
- Dry Run y Run desde la vista previa, Job History con Changed Items: gratis
- Job Scheduling y Job Import & Export: PLUS
- Email Notifications: gratis con tu propio SMTP; RcloneView Email Relay es PLUS

Las funciones PLUS están incluidas en la prueba gratuita de 14 días (Job Import & Export también tiene su propia prueba de 7 días). Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Guarda ahora el preajuste de filtro y el trabajo de entrega, para que la próxima boda solo necesite un nuevo origen y destino. La guía [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explica cómo guardar y editar trabajos. ¿Tus clientes te envían fotos del móvil de ese día? RcloneView Mobile te permite explorar y transferir entre 68 nubes gratis, y añade streaming, sincronización, copia de seguridad de fotos y liberar espacio con PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — consulta [RcloneView Mobile para tu teléfono](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Compartir archivos desde Google Drive](https://support.google.com/drive/answer/2494822) · [Dropbox: compartir archivos y carpetas](https://help.dropbox.com/share/share-with-others) · [Filtrado de rclone (mayúsculas y minúsculas)](https://rclone.org/filtering/) · [Backend de Google Drive de rclone (`shared_with_me`)](https://rclone.org/drive/)

---

**Guías relacionadas:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Integración sencilla de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Mover las bodas de la temporada pasada del NAS a almacenamiento en frío](https://rcloneview.com/support/blog/cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview)
- [Copia 3-2-1 en casa: un NAS más una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Solucionar filtros de sincronización que no excluyen archivos](https://rcloneview.com/support/blog/fix-sync-filters-not-excluding-files-rcloneview)

<CloudSupportGrid />
