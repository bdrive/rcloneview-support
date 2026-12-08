---
slug: back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview
title: "Haz copia de seguridad del material en bruto de tu canal de YouTube en Backblaze B2 o Wasabi cada noche"
authors:
  - alex
description: "Haz copia de seguridad de tu material en bruto de YouTube en Backblaze B2 o Wasabi cada noche con RcloneView: un trabajo Copy desde tu disco de edición o NAS, una programación y un correo cuando termina."
keywords:
  - "copia de seguridad del material en bruto de YouTube en Backblaze B2 o Wasabi cada noche"
  - "copia de seguridad de vídeo en bruto en Backblaze B2"
  - "copia de seguridad de material de vídeo en Wasabi"
  - "copia nocturna de material para YouTubers"
  - "programación de copia en la nube para editores de vídeo"
  - "material de Synology NAS a B2"
  - "rclone copy material a almacenamiento de objetos GUI"
  - "upload concurrency para archivos de vídeo grandes"
  - "notificación por correo de trabajos de copia SMTP"
  - "liberar el disco de edición tras la copia"
tags:
  - RcloneView
  - backblaze-b2
  - wasabi
  - video-production
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Haz copia de seguridad del material en bruto de tu canal de YouTube en Backblaze B2 o Wasabi cada noche

:::tip[Respuesta rápida]

- Crea un trabajo Copy desde tu carpeta de material (disco de edición o recurso compartido del NAS) a un bucket de Backblaze B2 o Wasabi, prográmalo para cada noche y recibe un correo cuando termine.
- 6 pasos, sin terminal: conectar el bucket, (opcionalmente) el NAS, crear el trabajo Copy, previsualizarlo y ejecutarlo una vez, programarlo y configurar el correo.
- El trabajo Copy, Upload concurrency, Dry Run, Job History y el correo mediante tu propio servidor SMTP son gratuitos. La programación nocturna es Job Scheduling (PLUS); el RcloneView Email Relay sin configuración también es PLUS.

:::

Cada grabación añade unos cientos de gigabytes más de archivos de cámara a tu disco de edición o NAS, y la única copia del material del mes pasado es la que estás a punto de sobrescribir para hacer sitio. Quieres que cada tarjeta nueva esté en la nube por la mañana, sin tener que acordarte de iniciar nada.

<!-- truncate -->

## Antes de empezar

- **RcloneView 1.7 o posterior** en el equipo que llega al material: tu estación de edición o cualquier equipo de escritorio en la misma red que el NAS.
- **Un bucket** en Backblaze B2 o Wasabi, y sus claves:
  - B2: un **Application Key ID** y una **Application Key** ([Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)).
  - Wasabi: una **Access Key**, una **Secret Key** y el endpoint de la región de tu bucket ([Wasabi: Creating a New Access Key](https://docs.wasabi.com/docs/creating-a-new-access-key), [URL de servicio por región](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)).
- **Tu carpeta de material**, por ejemplo `D:\Footage\Raw` o el recurso compartido del NAS `/video/raw`.
- **Un equipo que siga encendido por la noche.** RcloneView es una aplicación de escritorio, no un servicio de Windows. Un trabajo programado solo se inicia mientras RcloneView está en ejecución, desde su ventana principal; puede quedarse minimizado en la bandeja del sistema.

## Paso 1 — Conecta Backblaze B2 o Wasabi

**Backblaze B2:**

1. En la pestaña **Remote**, haz clic en **+ New Remote**. Escribe `b2` en la barra **Search Provider** y selecciona **Backblaze B2**.
2. Introduce un **Remote name**, como `B2Footage`.
3. Pega el Key ID en **account** y la Application Key en **key**. Haz clic en **Add Remote**.

**Wasabi:**

1. Haz clic en **+ New Remote**, busca `Wasabi` y selecciona el mosaico **Wasabi**.
2. Introduce un **Remote name** (`WasabiFootage`), el **Access Key ID**, la **Secret Access Key** y el **Endpoint** de la región de tu bucket (por ejemplo `s3.ap-northeast-2.wasabisys.com`). Haz clic en **Add Remote**.

Ahora deberías ver el remoto en **Remote Manager**, y tu bucket aparece como una carpeta al abrirlo en un panel de Explorer. Pantallas paso a paso: [guía de Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) y [Usar Wasabi con RcloneView](https://rcloneview.com/support/tutorials/how-do-i-use-rcloneview-with-wasabi).

## Paso 2 — Conecta el NAS (omítelo si el material está en un disco local)

1. Si tu Synology NAS está en la misma red, RcloneView lo muestra automáticamente. Elígelo y selecciona un método de conexión: **WebDAV**, **SMB**, **FTP** o **SFTP**.
2. Introduce el host y el puerto (para WebDAV, la URL completa) y el **Username** y **Password** del NAS. Cambia el nombre del remoto, por ejemplo `StudioNAS`. Haz clic en **Add Remote**.

Ahora deberías ver los recursos compartidos del NAS en un panel de Explorer. Un disco local no necesita remoto: aparece entre tus discos locales. Consulta [Integración de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) para cada método.

## Paso 3 — Crea el trabajo Copy

Usa **Copy**, no **Sync**. Cuando termina un proyecto, borras los clips en bruto localmente para liberar espacio. Un Sync los borraría entonces del bucket en la ejecución de la noche siguiente. Copy solo añade y actualiza, así que la nube conserva cada clip que hayas respaldado.

1. Abre la carpeta de material en el panel izquierdo y el bucket en el derecho, por ejemplo `B2Footage:channel-raw/footage`.
2. En la pestaña **Home**, haz clic en **Copy**. En **Configure Storage**, revisa el origen y el destino, e introduce un **Job Name** como `yt-raw-nightly` (solo letras, números, `-` y `_`).
3. Haz clic en **Next** para ir a **Advanced Settings**. Busca **Upload concurrency (backend)**. Establece el `upload_concurrency` de rclone solo para este trabajo: el número de fragmentos del mismo archivo que se suben a la vez. Déjalo vacío para usar el valor predeterminado de rclone (4 para B2, según la [documentación de rclone para B2](https://rclone.org/b2/), a diciembre de 2026). Los fragmentos se guardan en memoria, hasta **Number of file transfers** × upload concurrency a la vez, así que súbelo con cuidado en una estación en la que también editas.
4. Haz clic en **Next** para ir a **Filtering Settings**. Si tus carpetas de proyecto contienen previsualizaciones de render o carpetas de caché que tu editor vuelve a generar de todos modos, añade una regla personalizada como `Cache/` para omitirlas.
5. Haz clic en **Save to Jobs**.

Ahora deberías ver `yt-raw-nightly` en **Job Manager**. Cada campo se explica en [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Paso 4 — Previsualiza y ejecuta la primera copia

1. En **Job Manager**, selecciona el trabajo y haz clic en **Dry run**. La vista previa lista los archivos que se copiarían; un trabajo Copy no lista nada para eliminar.
2. Haz clic en **Run** en la vista previa para iniciar exactamente ese trabajo.

Ahora deberías ver la transferencia en la pestaña **Transfer**, con el progreso, el número de archivos y el tamaño. La primera ejecución sube todo tu archivo y es la que más tarda. A partir de ahí, cada ejecución envía solo archivos nuevos y modificados.

## Paso 5 — Prográmalo para cada noche

Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días):

1. En **Job Manager**, selecciona `yt-raw-nightly` y haz clic en **Edit Job**. Ve al paso **Scheduling**.
2. Activa **Enable schedule**, elige **Simple**, luego **Every day**, y fija la hora, por ejemplo `02:00`, cuando no estés editando.
3. Haz clic en **Simulate**. Aparecen un calendario y las próximas horas de ejecución. Revísalas y guarda.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Paso Scheduling de Edit Job de RcloneView en Windows con Enable schedule activado, modo Simple, todos los días a las 02:00 y el resultado de Simulate con un calendario y las próximas 10 ejecuciones" class="img-large img-center" />

Ahora deberías ver la próxima ejecución en **Upcoming Schedule** dentro de **Job Manager**. ¿Solo días laborables? Elige **Advanced** y usa los campos crontab, como muestra la [guía de programación de trabajos](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## Paso 6 — Recibe un correo cuando termine el trabajo

El correo mediante tu propio servidor SMTP es gratuito.

1. Abre **Settings** › **Interfaces & Notifications** › **Email notifications** y activa **Send email when job completes**.
2. Mantén seleccionado **Own SMTP Server**. Rellena **SMTP host**, **Port** (587), **Username**, **From email address** y **Password / App key**.
3. Añade tu dirección en **Notification recipients**.
4. Opcional: establece **Only send email for jobs larger than** para que las noches tranquilas sin material nuevo no te envíen correo.

Ahora deberías recibir un correo por ejecución. Si prefieres no mantener tu propia configuración SMTP, el RcloneView Email Relay (PLUS) envía los mismos correos sin configuración. Más detalles: [Notificaciones de trabajos por correo](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

<RvCta title="Tu material en bruto en la nube por la mañana" subtitle="RcloneView copia cada noche los clips nuevos de tu disco de edición o NAS a Backblaze B2 o Wasabi y te envía el resultado por correo." bullets={["Copy nunca borra clips del bucket", "Ejecuciones nocturnas con Job Scheduling (PLUS)", "Correo mediante tu propio SMTP, gratis"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Comprueba que ha funcionado

1. A la mañana siguiente, abre **Job Manager** y haz clic en el icono **History** junto a `yt-raw-nightly`.
2. La fila más reciente debe mostrar **Execution Type** **Scheduled** y **Status** **Completed**. **Files** y **Total Size** muestran lo enviado; una noche sin material nuevo muestra 0 archivos.
3. Abre los detalles de la ejecución: **Changed Items** lista cada clip como **Transferred** o **Failed**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Ventana de historial de trabajos de RcloneView en Windows con una ejecución manual marcada como completed y los botones de filtro por fecha" class="img-large img-center" />

La captura muestra una ejecución manual; las ejecuciones programadas aparecen en la misma lista con **Scheduled** como tipo de ejecución.

## Ir más allá

Antes de borrar del disco de edición los clips en bruto de un proyecto terminado, comprueba que están en el bucket. Abre la carpeta del proyecto a la izquierda y la misma carpeta del bucket a la derecha, haz clic en **Compare** en la pestaña **Home** y espera al resumen. **Left Only 0** significa que cada clip está en la nube. Folder Compare es gratuito; consulta [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| No hay ejecución programada en el historial | El equipo estaba suspendido o RcloneView cerrado a esa hora | Mantén la aplicación en ejecución en la bandeja y evita la suspensión a esa hora. Consulta [Solucionar la sincronización programada que no se ejecuta](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| La ejecución en B2 termina en **Errored** | La clave de aplicación no tiene acceso a ese bucket | Revisa el acceso de la clave al bucket. Consulta [Solucionar errores de subida a Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| El remoto de Wasabi no abre el bucket | El endpoint no coincide con la región del bucket | Edita el remoto y usa la URL de servicio de esa región de la lista de Wasabi |
| La estación se ralentiza durante una ejecución | Muchos fragmentos grandes en memoria a la vez | Baja **Upload concurrency (backend)** o **Number of file transfers** para este trabajo |
| No llega ningún correo | Host, puerto, usuario o contraseña SMTP incorrectos, o el umbral de tamaño omitió una ejecución pequeña | Revisa los campos SMTP y **Only send email for jobs larger than** |

## Preguntas frecuentes

**¿B2 es lo mismo que la copia de seguridad de ordenadores de Backblaze?** No. B2 es almacenamiento de objetos que tú controlas: eliges el bucket, la estructura de carpetas y lo que se copia.

**¿Puede el NAS ejecutar el trabajo por sí solo?** No con RcloneView: es una aplicación de escritorio con interfaz gráfica y no puede ejecutarse como servicio. Mantenlo en ejecución en un equipo de escritorio que llegue al NAS.

**¿Puedo enviar material a B2 y a un segundo disco?** Sí. **Add Destination** en la página **Configure Storage** da a un trabajo Copy varios destinos (gratis).

## Qué es gratis y qué necesita PLUS

- Remotos de B2, Wasabi y NAS: gratis.
- Trabajo Copy, Upload concurrency, Dry Run, Job History y Folder Compare: gratis.
- Notificaciones por correo mediante tu propio servidor SMTP: gratis.
- Job Scheduling (la ejecución nocturna): PLUS.
- RcloneView Email Relay: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando el trabajo nocturno lleve una semana sin errores, prueba una restauración: copia un clip del bucket a una carpeta de prueba y reprodúcelo. Para una segunda copia en casa, consulta [Copia 3-2-1 con un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview).

¿También grabas con el móvil? RcloneView Mobile funciona con los mismos buckets: Free te permite explorar y transferir entre 68 nubes, y PLUS añade streaming, sincronización, copia de fotos y liberar espacio. Consulta [RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) o descárgalo en [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: Backblaze B2](https://rclone.org/b2/) · [Backblaze: Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [Wasabi: URL de servicio por región](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions)

---

**Guías relacionadas:**

- [Programación de trabajos y ejecución automática](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Notificaciones de trabajos por correo con tu propio servidor SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Solucionar la sincronización programada que no se ejecuta](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)
- [Copia 3-2-1 en casa: un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
