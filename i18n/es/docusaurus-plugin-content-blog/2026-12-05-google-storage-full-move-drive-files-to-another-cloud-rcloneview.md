---
slug: google-storage-full-move-drive-files-to-another-cloud-rcloneview
title: "¿Almacenamiento de Google lleno? Mueve los archivos de Drive a otra nube y deja de pagar por más — copiar, verificar y luego eliminar"
authors:
  - jay
description: "¿Almacenamiento de Google lleno? Mueve archivos de Google Drive a OneDrive o pCloud con RcloneView: copia de nube a nube, verifica con Folder Compare y libera el espacio de forma segura."
keywords:
  - "¿Almacenamiento de Google lleno? Mueve los archivos de Drive a otra nube y deja de pagar por más"
  - mover archivos de Google Drive a OneDrive
  - mover Google Drive a pCloud
  - liberar almacenamiento de Google sin ampliar el plan
  - qué hacer si el almacenamiento de Google Drive está lleno
  - copiar Google Drive a otra nube sin descargar
  - verificar la transferencia en la nube antes de eliminar
  - 15 GB de Google Drive compartidos con Gmail y Photos
  - migración de Google Drive con RcloneView
tags:
  - RcloneView
  - google-drive
  - migration
  - onedrive
  - pcloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Almacenamiento de Google lleno? Mueve los archivos de Drive a otra nube y deja de pagar por más — copiar, verificar y luego eliminar

:::tip[Respuesta rápida]

- Copia tus carpetas grandes de Google Drive directamente a una nube que ya tienes (OneDrive, pCloud, …), confirma con Folder Compare que no falta nada, luego elimínalas de Drive y vacía la papelera de Drive.
- Siete pasos en RcloneView, sin terminal y sin descargar primero a tu propio disco. Necesitas la cuenta de la nueva nube y suficiente espacio libre en ella.
- Explorer, los trabajos Copy, Dry Run, Folder Compare y Job History son gratuitos. Programar una copia de actualización es Job Scheduling (PLUS).

:::

El aviso «Tu almacenamiento está casi lleno» ya te persigue de Gmail a Drive. Ya pagas por espacio en otro sitio, un OneDrive incluido con Microsoft 365 o una cuenta de pCloud, y prefieres llenarlo antes que añadir otro plan de Google. La forma segura de salir es mover los archivos de Drive y comprobar que cada uno llegó antes de eliminar nada.

<!-- truncate -->

## Antes de empezar

- **Debes saber qué cuenta.** A diciembre de 2026, Google indica que el almacenamiento de cada cuenta (hasta 15 GB en el nivel gratuito) lo comparten Gmail, Google Drive y Google Photos ([Ayuda de Google One](https://support.google.com/googleone/answer/9312312)). Esta publicación mueve **archivos de Drive**. Photos y Gmail necesitan su propia limpieza.
- **Google Photos no forma parte de esto.** RcloneView no puede leer la biblioteca existente de Photos (la API de Google muestra a una aplicación de terceros solo los elementos que ella misma subió, y un remoto de Google Photos necesita tu propio OAuth client ID). Para exportar fotos, usa Google Takeout; consulta [Cómo hacer una copia de seguridad de Google Photos en un disco externo o NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).
- **La cuenta de destino**: OneDrive o pCloud, con más espacio libre que las carpetas que piensas mover.
- **RcloneView 1.7 o posterior** en Windows, macOS o Linux.
- **Tiempo**: unos 15 minutos de configuración. La copia en sí se ejecuta entre las dos nubes y tarda lo que requieran tus datos.

Un caso realista: una diseñadora freelance con 14,6 GB de 15 GB, con 9 GB de proyectos de clientes terminados en `Drive/Clients/Archive`. Esos proyectos van a pCloud; el trabajo activo se queda en Drive.

## Paso 1 — Encuentra las carpetas que ocupan el espacio

1. Abre la página de almacenamiento de Google Drive (en tu navegador) para ver cuánto es Drive y cuánto es Gmail o Photos.
2. En RcloneView, abre tu remoto de Google Drive en un panel de Explorer (el paso 2 lo conecta si aún no lo has hecho).
3. Haz clic con el botón derecho en una carpeta que parezca grande y elige **Get Size**.

Ahora deberías ver el tamaño total de esa carpeta. Repite con las carpetas de nivel superior y anota las dos o tres más grandes. Eso es lo que vas a mover.

## Paso 2 — Conecta Google Drive y la nueva nube

1. En la pestaña **Remote**, haz clic en **New Remote**, elige **Google Drive**, introduce un **Remote name** como `gdrive` y haz clic en **Add Remote**. Tu navegador abre el inicio de sesión de Google; permite el acceso.
2. Repite para el destino: elige **Microsoft OneDrive** o **pCloud**. Ambos también inician sesión a través del navegador.

La versión paso a paso con capturas está en [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login). Si el formulario de Google Drive muestra un aviso sobre el client ID compartido, el remoto funciona igualmente; para movimientos grandes, [tu propio client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) evita listados lentos y errores 403.

Ahora deberías ver ambos remotos como tarjetas en un panel de Explorer vacío.

## Paso 3 — Abre las dos nubes lado a lado

1. En el panel izquierdo, haz clic en **+** en la cabecera del panel y elige tu remoto de Google Drive.
2. En el panel derecho, haz clic en **+** y elige el remoto de destino.
3. En el panel derecho, haz clic con el botón derecho, elige **New Folder**, llámala `From-Google-Drive` y ábrela.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="Dos paneles de Explorer: carpetas raíz de Google Drive a la izquierda y carpetas raíz de un segundo remoto en la nube a la derecha" class="img-large img-center" />

La captura usa otro remoto de destino; OneDrive o pCloud se ven igual. La barra de ruta del panel derecho muestra el espacio libre del destino («`{free} free`»); compáralo con el paso 1.

Ahora deberías ver Google Drive a la izquierda y la carpeta vacía `From-Google-Drive` a la derecha.

## Paso 4 — Configura un trabajo Copy, no un Sync

Por qué Copy: un **Sync** unidireccional hace que el destino coincida con el origen, así que después del paso 7 una nueva ejecución eliminaría también de la nueva nube los archivos movidos. **Copy** nunca elimina en el destino.

1. En el panel izquierdo, selecciona la carpeta que vas a mover (por ejemplo `Clients/Archive`). En el panel derecho, quédate en `From-Google-Drive`.
2. En la pestaña **Home**, haz clic en **Copy**. Se abre el paso **Configure Storage** con ambas rutas ya rellenadas.
3. Introduce un **Job name** con letras, números, `-` o `_`, por ejemplo `gdrive-archive-to-pcloud`.
4. Haz clic en **Next** en **Advanced Settings** y **Filtering Settings**; los valores predeterminados sirven para este movimiento.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Paso Configure Storage del diálogo de trabajo con Google Drive como origen y un segundo remoto en la nube como destino, con texto de dirección y advertencia" class="img-large img-center" />

La captura muestra el mismo paso **Configure Storage** abierto desde **Sync**; el diálogo Copy usa el mismo diseño. Los Documentos, Hojas de cálculo y Presentaciones de Google no son archivos normales: rclone los exporta como `.docx`, `.xlsx` y `.pptx` de forma predeterminada ([documentación de rclone sobre Google Drive](https://rclone.org/drive/#import-export-of-google-documents)).

Ahora deberías ver la configuración del trabajo, lista para ejecutarse.

## Paso 5 — Previsualiza con Dry Run y luego ejecútalo

1. Haz clic en **Dry run**. Todavía no se copia nada; RcloneView enumera lo que se transferiría y eliminaría.
2. Revisa el resumen: el tamaño transferido debería ser cercano al tamaño del paso 1 y debería indicar **0 files deleted**.
3. Haz clic en **Run** en la vista previa. Se ejecuta exactamente el trabajo que previsualizaste.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resultado de Dry run con el tamaño que se transferirá, 0 files deleted, un recuento de 10 de 10 archivos y los botones Run y Cancel" class="img-large img-center" />

Ahora deberías ver el trabajo en la pestaña **Transfer** de la parte inferior, con progreso, velocidad y número de archivos. La copia va de nube a nube; tu propio disco no interviene. Para conservar el trabajo, haz clic en **Save to Jobs** en el diálogo y vuelve a ejecutarlo desde **Job Manager**. Más detalles: [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

## Paso 6 — Comprueba que funcionó

Haz esto antes de eliminar un solo archivo.

1. Deja abierta la carpeta de Google Drive a la izquierda y la carpeta copiada a la derecha.
2. En la pestaña **Home**, haz clic en **Compare**.
3. Lee el resumen **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Resumen Comparison Completed con Left Only 10, Right Only 0, Different 0 e Identical 27" class="img-large img-center" />

El objetivo es **Left Only 0**. En la captura, 10 archivos existen a la izquierda pero no a la derecha: no llegaron. Haz clic en **Show left-only files** para listarlos, selecciónalos y haz clic en **Copy →**. Los archivos copiados pasan a **equal**. Después ejecuta Compare de nuevo.

Abre también el **Job History** del trabajo: el estado debería ser **Completed**, no **Errored**, y **Changed Items** enumera cada archivo transferido. La guía completa de Compare está en [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents).

<RvCta title="Copia Drive a tu otra nube y verifica" subtitle="RcloneView copia carpetas de Google Drive directamente a OneDrive o pCloud y muestra en Folder Compare qué archivos no llegaron." bullets={["Dry Run antes de mover nada", "Archivos solo a la izquierda listados en Compare", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Paso 7 — Elimina de Drive y vacía la papelera

1. En el panel izquierdo, haz clic con el botón derecho en la carpeta que moviste, elige **Delete** y confirma. O elimínala en el sitio web de Google Drive.
2. Abre Google Drive en tu navegador y vacía la papelera. rclone envía a la papelera los archivos de Drive eliminados de forma predeterminada ([documentación de rclone](https://rclone.org/drive/#deleting-files)), y Google indica vaciar la papelera como solución a corto plazo para una cuenta llena ([Ayuda de Google Drive](https://support.google.com/drive/answer/6374270)).

Ahora deberías ver el espacio liberado en la página de almacenamiento de Google; Google indica que la cifra se actualiza al cabo de un rato.

## Ir más allá

- **Mantenlo al día mientras cambias.** Si sigues guardando en la carpeta de Drive unas semanas más, Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) ejecuta el mismo trabajo Copy cada día desde el paso **Scheduling**. Consulta [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Deja una carpeta fuera de la comprobación.** Si conservas a propósito una subcarpeta en Drive, Folder Compare with Filter (PLUS) la excluye para que el resumen cuente solo los archivos que moviste.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| El listado de Google Drive es lento o el trabajo se detiene con errores **403** | El remoto usa el client ID compartido de rclone | Crea tu propio client ID: [publicación paso a paso](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Los archivos de Google Docs aparecen en **Show different files** | rclone no puede conocer el tamaño de un documento de Google antes de exportarlo ([documentación de rclone](https://rclone.org/drive/#limitations-of-google-docs)) | Abre algunos de los archivos `.docx` / `.xlsx` copiados en el destino para confirmar que están completos |
| El almacenamiento sigue lleno después de eliminar | Los archivos están en la papelera de Drive, o Gmail y Photos usan el resto | Vacía la papelera; revisa el desglose en la página de almacenamiento de Google |
| No se copiaron los archivos que otros compartieron contigo | Están en «Compartido conmigo», no en «Mi unidad», y cuentan en el almacenamiento del propietario, no en el tuyo | No hay nada que liberar; cópialos si quieres tu propia copia |
| El trabajo se detiene a mitad con errores en el destino | El destino se quedó sin espacio | Compara la cifra «`{free} free`» con el paso 1; mueve una carpeta cada vez |

## Preguntas frecuentes

**¿Puedo mover Google Photos de la misma forma?** No. Usa Google Takeout para la biblioteca existente y luego copia la exportación: [Copia de seguridad de Google Photos en un disco externo o NAS](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview).

**¿Y si simplemente dejo la cuenta por encima de su límite?** A diciembre de 2026, Google indica que, cuando superas la cuota, no puedes subir archivos a Drive ni enviar o recibir correos de Gmail, y que el contenido puede eliminarse tras dos años por encima de la cuota ([Ayuda de Google One](https://support.google.com/googleone/answer/9312312)).

## Qué es gratis y qué necesita PLUS

- Explorer, New Remote y Get Size: gratis.
- Trabajos Copy ejecutados a mano, Dry Run y Job History: gratis.
- Folder Compare: gratis. Folder Compare with Filter: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el espacio recuperado, decide qué se queda en Drive y qué vive en la nueva nube. Si la nueva nube es OneDrive, [Cómo migrar de Google Drive a OneDrive](https://rcloneview.com/support/blog/migrate-google-drive-to-onedrive-rcloneview) explica cómo mover el resto de la cuenta.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Ayuda de Google One: Cómo funciona tu almacenamiento de Google](https://support.google.com/googleone/answer/9312312) · [Ayuda de Google Drive: Gestionar tu almacenamiento](https://support.google.com/drive/answer/6374270) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Guías relacionadas:**

- [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Crea tu propio client ID de Google Drive para rclone — paso a paso (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Migrar Google Drive a pCloud — transferir archivos con RcloneView](https://rcloneview.com/support/blog/migrate-google-drive-to-pcloud-rcloneview)
- [Vista previa con Dry Run — prueba la sincronización en la nube antes de aplicar cambios en RcloneView](https://rcloneview.com/support/blog/dry-run-preview-cloud-sync-rcloneview)

<CloudSupportGrid />
