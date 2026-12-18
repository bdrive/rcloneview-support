---
slug: cold-archive-last-seasons-weddings-off-your-nas-batch-template-rcloneview
title: "Mueve las bodas de la temporada pasada de tu NAS a almacenamiento en frío con la plantilla Cold archive — primero la vista previa, luego el movimiento"
authors:
  - tayson
description: "Mueve las bodas de la temporada pasada de tu Synology NAS a Backblaze B2 o Wasabi con la plantilla por lotes Cold archive de RcloneView, una vista previa con Dry Run y una comprobación gratuita."
keywords:
  - Mueve las bodas de la temporada pasada de tu NAS a almacenamiento en frío con la plantilla Cold archive
  - archivar fotos de boda antiguas del NAS en la nube
  - plantilla por lotes Cold archive RcloneView
  - mover archivos RAW antiguos de Synology a Backblaze B2
  - mover carpetas de bodas antiguas a Wasabi
  - liberar espacio en el NAS fotógrafo de bodas
  - rclone move archivos de más de N días GUI
  - plantilla de trabajo por lotes para mover archivos antiguos
  - verificar el archivo antes de borrar del NAS
tags:
  - RcloneView
  - photography
  - synology
  - backblaze-b2
  - wasabi
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mueve las bodas de la temporada pasada de tu NAS a almacenamiento en frío con la plantilla Cold archive — primero la vista previa, luego el movimiento

:::tip[Respuesta rápida]

- Carga la plantilla **Cold archive (move old files only)** en un Batch Job (PLUS), apunta su paso a la carpeta de la temporada pasada en el NAS y a un bucket de Backblaze B2 o Wasabi, revísalo con **Dry Run** y luego pulsa **Run**.
- Seis pasos, sin terminal. Ten a mano el inicio de sesión del NAS, las claves del bucket y la ruta de la carpeta de la temporada.
- Batch Jobs y sus plantillas son PLUS (prueba de 7 días en FREE). Conectar el NAS y el bucket, Dry Run en un trabajo Copy, Folder Compare y Job History son gratuitos, así que el mismo archivado también se puede hacer a mano.

:::

La temporada está entregada, las galerías están en línea y el NAS está lleno de RAW de parejas de las que quizá no sepas nada hasta que pidan un álbum de aniversario. Quieres sacar la temporada pasada del NAS y llevarla a un bucket que controlas, sin perder ningún archivo que todavía no haya llegado allí.

<!-- truncate -->

## Novedades

RcloneView 1.7 añadió plantillas a Batch Jobs (PLUS — prueba de 7 días con la licencia FREE) en Windows, macOS y Linux. Una de ellas, **Cold archive (move old files only)**, se describe en su tarjeta como «Automatically move files older than N days to cheaper storage» y se carga como un solo paso. Batch Jobs salió de Beta en 1.7; si la prueba termina, tus trabajos por lotes guardados se conservan pero quedan bloqueados.

## Antes de empezar

- **RcloneView 1.7 o posterior** en un ordenador de escritorio en la red del NAS. RcloneView es una aplicación con interfaz gráfica que llega al NAS por la red; no se instala en el NAS.
- **La carpeta de la temporada** en el NAS, por ejemplo `photo/Weddings/2025`. Guarda cada temporada en su propia carpeta para que el archivado tenga un límite claro.
- **Un bucket** en Backblaze B2 o Wasabi y sus claves: un **Application Key ID** y una **Application Key** de B2 ([Backblaze: crear claves de aplicación](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)), o una clave de acceso y una clave secreta de Wasabi ([Wasabi: crear una clave de acceso](https://docs.wasabi.com/docs/creating-a-new-access-key)).
- **Un vistazo a las fechas.** Revisa la columna **Modified** de la carpeta de la temporada en RcloneView. Una regla de antigüedad juzga los archivos por esa fecha; si tu herramienta de importación marcó los archivos con el día de la copia, parecerán nuevos.
- **Tus condiciones de conservación.** Cuánto tiempo guardas los RAW lo fija tu contrato con el cliente. Este artículo mueve archivos; no decide qué borrar.

## Paso 1 — Conecta el NAS

1. Asegúrate de que **Auto-detect Synology NAS** está activado en los ajustes **General**. Tu NAS aparece en la lista de detectados con su nombre y su IP.
2. Selecciónalo y elige un método de conexión: **WebDAV** (el predeterminado), **SMB**, **FTP** o **SFTP**.
3. Introduce la URL y el puerto (WebDAV) o el host y el puerto, además de tu **Username** y **Password** de DSM. Cambia el nombre del remoto, por ejemplo a `StudioNAS`, y guarda.

Ahora deberías ver las carpetas compartidas del NAS al abrir `StudioNAS` en un panel del Explorer. Todos los métodos se muestran en [Integración de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer).

## Paso 2 — Conecta Backblaze B2 o Wasabi

1. En la pestaña **Remote**, haz clic en **+ New Remote**.
2. **B2:** escribe `b2` en **Search Provider**, selecciona **Backblaze B2**, introduce un **Remote name** como `B2Archive`, pega el Key ID en **account** y la Application Key en **key**, y haz clic en **Add Remote**.
3. **Wasabi:** busca `wasabi`, selecciona **S3**, establece **provider** en Wasabi, introduce el **Access Key ID**, la **Secret Access Key** y el **endpoint** de la región de tu bucket, llama al remoto `WasabiArchive` y guarda.

Ahora deberías ver el remoto en **Remote Manager**, y el bucket se abre como una carpeta. Pantallas de cada campo: [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) y [AWS S3 y compatibles con S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Paso 3 — Carga la plantilla Cold archive

1. En la pestaña **Home**, abre el menú **Job Manager** (▾) y elige **Add Batch Job**.
2. En el panel **Templates** de la izquierda, escribe `cold` en **Search templates...** o filtra por categoría.
3. Haz clic en **Cold archive (move old files only)**. La tarjeta muestra «1 steps».

Ahora deberías ver el editor de Batch Job con un paso en la fila de pasos, seguido de **Add step** y **Schedule**.

<img src="/support/images/en/captures/windows/batch-jobs-win-dark-01.png" alt="Editor de Batch Job de RcloneView en Windows con el panel Templates que lista Drop folder to Upload and cleanup, Safe Sync, Cleanup history, Cold archive (move old files only), Multi-cloud dual backup y Media server automation, y un paso Copy Folder con los campos Source y Destination" class="img-large img-center" />

La captura muestra otro trabajo cargado (un paso Copy Folder); la tarjeta **Cold archive** es la cuarta de la lista.

## Paso 4 — Apunta el paso a la temporada pasada

1. Introduce un **Job name**, por ejemplo `weddings-2025-archive`.
2. En la pestaña **Basic** del paso, haz clic en **Select** bajo **Source** y elige `StudioNAS` con la ruta `photo/Weddings/2025`.
3. Haz clic en **Select** bajo **Destination** y elige `B2Archive` (o `WasabiArchive`) con una ruta como `wedding-archive/2025`.
4. Desplázate hasta **Expected rclone CLI Preview** abajo y lee el comando. Es el comando de rclone que ejecutará este paso, incluida la regla de antigüedad que aplica la plantilla. La opción de rclone para «solo archivos más antiguos que esto» es `--min-age` ([filtrado de rclone](https://rclone.org/filtering/)); si la antigüedad mostrada no es la que quieres, ajústala en el paso antes de seguir.

Ahora deberías ver el origen, el destino y la regla de antigüedad juntos en la línea de vista previa.

## Paso 5 — Vista previa con Dry Run

1. Haz clic en **Dry Run** en la barra de herramientas del editor.
2. Lee la lista. Debe contener solo archivos de la temporada pasada y nada del trabajo de esta temporada.

Todavía no se ha movido nada. Si la lista es incorrecta, corrige el paso (consulta Cuando falla) y vuelve a ejecutar **Dry Run**.

## Paso 6 — Ejecuta el movimiento

1. Haz clic en **Save** y luego en **Run**. Para seguir trabajando mientras se sube, elige **Run in background** y síguelo en la pestaña **Transfer**.
2. Observa el progreso hasta que el paso termine.

El move de rclone copia cada archivo y borra el original solo si la copia no tuvo errores ([rclone move](https://rclone.org/commands/rclone_move/)). Un archivo que falla se queda en el NAS; usa **Retry Failed Steps** para enviarlo de nuevo.

<RvCta title="Archiva una temporada terminada en un solo lote" subtitle="RcloneView carga la plantilla Cold archive, muestra el comando exacto de rclone y te deja revisar cada archivo antes de que salga del NAS." bullets={["Plantilla Cold archive (PLUS)", "Dry Run antes de mover cualquier archivo", "Backblaze B2, Wasabi y Synology NAS"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Comprueba que funcionó

1. Abre `B2Archive:wedding-archive/2025`. Las carpetas de las parejas deberían estar allí.
2. Si el día de la sesión también descargas las tarjetas a un disco externo, abre la carpeta 2025 de ese disco a la izquierda y el archivo a la derecha, y haz clic en **Compare** en la pestaña **Home**. **Show left-only files** lista todo lo que está en el disco y nunca llegó al bucket; si no hay nada, el archivo está completo. Folder Compare es gratuito; consulta [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).
3. De vuelta en el NAS, `photo/Weddings/2025` solo contiene lo que dejó la regla de antigüedad. Pueden quedar carpetas vacías: el move de rclone las deja salvo que se use `--delete-empty-src-dirs` ([rclone move](https://rclone.org/commands/rclone_move/)).

## Para ir más allá

Haz clic en **Save as Template** para reutilizar este lote la próxima temporada desde **My Templates** cambiando el año. Para que el lote verifique el archivo por sí mismo, haz clic en **Add step**, establece **Operation** en **Check** y compara la carpeta de la temporada de tu disco externo con la carpeta del archivo. Desde 1.7, un paso Check falla cuando los archivos difieren ([rclone check](https://rclone.org/commands/rclone_check/) compara tamaños y hashes y nunca modifica ninguno de los dos lados).

## ¿Sin PLUS? Hazlo con trabajos gratuitos

1. En la pestaña **Home**, haz clic en **Copy**. Origen `StudioNAS:photo/Weddings/2025`, destino `B2Archive:wedding-archive/2025`, un **Job Name** y luego **Save to Jobs**.
2. En **Job Manager**, haz clic en **Dry run**, revisa la lista y luego pulsa **Run** desde la vista previa.
3. Ejecuta **Compare** entre la carpeta del NAS y el archivo. Cuando no quede nada solo a la izquierda, borra tú mismo la carpeta de la temporada en el NAS.

Los trabajos Copy, Dry Run, Folder Compare y Job History son gratuitos. [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explica cada campo.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Dry Run** no lista ningún archivo | Las fechas Modified de los archivos son más recientes que la regla de antigüedad | Revisa la columna **Modified**; ajusta la antigüedad en el paso o usa la ruta gratuita de Copy y luego Compare |
| **Dry Run** lista carpetas de esta temporada | La **Path** de origen está demasiado arriba (por ejemplo `photo/Weddings`) | Establece la ruta en la propia carpeta de la temporada |
| **Sign-in failed** en el remoto del NAS | La contraseña de DSM cambió o se escribió mal | Haz clic en **Edit Remote**, corrige la contraseña y luego **Retry** |
| El paso de B2 falla al empezar | La clave de aplicación no tiene acceso a ese bucket | Crea una clave con acceso al bucket y edita el remoto. Consulta [Solucionar errores de subida a Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| El lote abre el cuadro de diálogo de licencia | Terminó la prueba de 7 días de Batch Jobs | Activa PLUS para desbloquear el lote guardado o usa la ruta gratuita de arriba |

## Preguntas frecuentes

**¿La plantilla borrará mis archivos si la subida falla?** No. Un archivo que no se copia se queda en el origen; solo los archivos copiados correctamente se eliminan del NAS.

## Qué es gratis y qué necesita PLUS

- Añadir el NAS (detección automática) y el bucket de B2 o Wasabi: gratis
- Trabajo Copy, Dry Run, Folder Compare y Job History: gratis
- Batch Jobs, incluidos la plantilla **Cold archive**, **Save as Template** y el paso Check: PLUS (prueba de 7 días en FREE; PLUS también está incluido en la prueba gratuita de 14 días de la primera instalación)

Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con la temporada pasada archivada, dale a la temporada actual una copia externa desde el primer día: [Copia de seguridad 3-2-1 en casa: un NAS más una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) configura el trabajo nocturno. ¿Grabas clips del detrás de cámaras con el móvil? RcloneView Mobile explora y transfiere entre 68 nubes gratis, y con PLUS añade streaming, sincronización, copia de seguridad de fotos y liberación de espacio ([Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753); [qué hace](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone move](https://rclone.org/commands/rclone_move/) · [filtrado de rclone](https://rclone.org/filtering/) · [rclone check](https://rclone.org/commands/rclone_check/) · [Backblaze: crear claves de aplicación](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: crear una clave de acceso](https://docs.wasabi.com/docs/creating-a-new-access-key)

---

**Guías relacionadas:**

- [Integración de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Verifica la integridad de archivos en la nube con las funciones Check y Compare de RcloneView](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Copia de seguridad 3-2-1 en casa: un NAS más una nube, configurada desde tu escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Almacenamiento en la nube para fotógrafos de bodas — copia de seguridad y entrega con RcloneView](https://rcloneview.com/support/blog/cloud-storage-wedding-photography-rcloneview)

<CloudSupportGrid />
