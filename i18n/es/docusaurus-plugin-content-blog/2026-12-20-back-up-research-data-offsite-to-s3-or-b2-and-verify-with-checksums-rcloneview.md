---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "Hacer una copia de seguridad externa de datos de investigación en S3 o Backblaze B2 y verificar cada archivo con sumas de comprobación — sin línea de comandos"
authors:
  - alex
description: "Haz una copia de seguridad externa de tus datos de investigación en Amazon S3 o Backblaze B2 con RcloneView y verifica cada archivo con sumas de comprobación mediante Enable checksum y un Folder Compare por hash."
keywords:
  - copia de seguridad externa de datos de investigación en S3 o Backblaze B2 y verificar cada archivo con sumas de comprobación
  - copia de seguridad externa de datos de investigación
  - verificar copia de seguridad con sumas de comprobación
  - copia de seguridad de datos de laboratorio en Amazon S3
  - copia de seguridad de datos de investigación en Backblaze B2
  - verificar copia en la nube con MD5 SHA1
  - regla 3-2-1 datos de investigación
  - comparar carpetas usando hashes
  - GUI de sumas de comprobación de rclone
  - RcloneView datos de investigación
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Hacer una copia de seguridad externa de datos de investigación en S3 o Backblaze B2 y verificar cada archivo con sumas de comprobación — sin línea de comandos

:::tip[Respuesta rápida]

- Copia la carpeta de datos a un bucket de S3 o B2 con un trabajo Copy que tenga **Enable checksum** activado y luego ejecuta **Compare** con **Use hashes for comparison** para confirmar que cada archivo coincide por hash.
- Cuatro pasos, sin terminal. Ten a mano: el bucket y sus claves de acceso, los datos en un disco local o en un servidor de laboratorio accesible por SFTP, y RcloneView 1.7 o posterior.
- Los trabajos Copy, Enable checksum, Folder Compare con hashes, Dry Run y Job History son gratuitos. Las ejecuciones nocturnas usan Job Scheduling (PLUS); conservar versiones sobrescritas usa Keep old versions (PLUS).

:::

La salida de los instrumentos de tu laboratorio, los scripts de análisis y el conjunto de datos del artículo del próximo año están en una estación de trabajo o un servidor del laboratorio. Dos guías universitarias de gestión de datos dan el mismo consejo: tres copias en dos tipos de almacenamiento, una de ellas externa ([Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/), [University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)). Indiana University añade: comprueba con regularidad que los datos se pueden restaurar. Este artículo crea la copia externa y la comprobación de «¿está todo de verdad?».

<!-- truncate -->

## Antes de empezar

- **Aprobación del almacenamiento.** La ubicación externa debe ajustarse a la clasificación de seguridad de tus datos y ser un servicio aprobado por tu institución. Consulta a tu oficina de datos de investigación o a seguridad informática antes de subir nada sensible. Este artículo no hace ninguna afirmación de cumplimiento normativo sobre S3 o B2.
- **Un bucket y claves.** Amazon S3: un Access Key ID, un Secret Access Key y la región del bucket ([guía de claves de AWS](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)). Backblaze B2: un Application Key ID y una Application Key ([guía de B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)).
- **El origen.** Una carpeta en tu estación de trabajo, un disco externo o un servidor de laboratorio al que te conectas por **SFTP** ([guía de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)).
- **RcloneView 1.7 o posterior** en Windows, macOS o Linux. Los reintentos de trabajos y Run desde Dry Run funcionan desde la 1.7.
- **Tiempo.** Unos 15 minutos de configuración. La primera subida de un conjunto de datos grande puede tardar horas o días; la comprobación de hash posterior vuelve a leer cada archivo.

## Por qué las sumas de comprobación necesitan el mismo hash en ambos lados

Una comprobación de suma solo funciona si ambos extremos pueden informar del **mismo tipo** de hash. rclone lo dice directamente: para verificar sumas de comprobación entre dos sistemas de almacenamiento, «they must support a common hash type» ([rclone overview](https://rclone.org/overview/)). A diciembre de 2026, esa tabla indica:

| Almacenamiento | Hash que rclone puede leer |
|---|---|
| Disco local | Todos los tipos |
| Servidor SFTP | MD5, SHA-1 (cuando el servidor lo permite) |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| Recurso compartido SMB | Ninguno |

Disco local o SFTP y S3 comparten MD5; disco local o SFTP y B2 comparten SHA-1. Un recurso compartido SMB no tiene hash, así que una comparación por hash desde SMB no puede probar nada; copia desde el servidor del laboratorio por SFTP o desde un disco local. Para archivos grandes, rclone guarda el hash como metadato adicional al subir: `X-Amz-Meta-Md5chksum` en S3 ([rclone S3](https://rclone.org/s3/)) y `large_file_sha1` en B2 ([rclone B2](https://rclone.org/b2/)). Los objetos que alguien subió con otra herramienta pueden no tenerlo, así que haz la copia con la misma herramienta con la que verificas.

## Paso 1 — Añadir el bucket como remoto

1. Haz clic en **+ New Remote**.
2. Elige **Amazon S3** (o **Backblaze B2**) en la pestaña **Provider**.
3. Introduce las claves (y la región para S3) en la pestaña **Options**, nombra el remoto, p. ej. `lab-offsite`, y haz clic en **Save**.
4. Si los datos están en un servidor de laboratorio, añádelo del mismo modo como remoto **SFTP**.

Ahora deberías ver `lab-offsite` en un panel de Explorer, con tu bucket en la lista. Crea dentro una carpeta como `lab-backup/2026`.

## Paso 2 — Crear un trabajo Copy con Enable checksum

1. Abre la carpeta de datos en el panel izquierdo y `lab-backup/2026` en el derecho.
2. Haz clic en **Copy** en la pestaña **Home**. Un Copy nunca borra nada del bucket.
3. **Configure Storage:** nombra el trabajo `lab-offsite-copy` (solo letras, dígitos, `-` y `_`).
4. **Advanced Settings:** marca **Enable checksum**. rclone compara entonces los archivos por hash y tamaño en lugar de por fecha de modificación y tamaño. Deja **Retry the entire operation if it fails this many times** en su valor predeterminado de 3.

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="Paso Advanced Settings de un trabajo de RcloneView con el número de transferencias, la opción Enable checksum y el número de reintentos" class="img-large img-center" />

5. **Filtering Settings:** excluye los datos temporales que no necesitas fuera, p. ej. una carpeta `tmp/`. Déjalo vacío para copiar todo ([Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)).
6. Haz clic en **Save to Jobs**.

Ahora deberías ver `lab-offsite-copy` en **Job Manager**.

## Paso 3 — Dry run y luego ejecutar

1. En **Job Manager**, selecciona el trabajo y haz clic en **Dry run**. Comprueba que el número de archivos y el tamaño coinciden con la carpeta de datos.
2. Haz clic en **Run** en la vista previa para iniciar la copia real.

Ahora deberías ver el progreso, la velocidad y el número de archivos en la pestaña **Transfer**. Mantén el equipo despierto hasta que termine.

## Paso 4 — Verificar cada archivo con una comparación por hash

Cuando la copia haya terminado, compruébala de forma independiente del trabajo:

1. Mantén la carpeta de datos a la izquierda y `lab-backup/2026` a la derecha.
2. Haz clic en **Compare** en la pestaña **Home** con **Use hashes for comparison** activado, para que los archivos se comparen por hash en lugar de por tamaño ([Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
3. Lee el resumen **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Resumen Comparison Completed de RcloneView en Windows: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

El resultado que buscas: **Left Only 0** y **Different 0**, con todos los archivos contados como idénticos. En el ejemplo anterior, 10 archivos existen solo a la izquierda, así que aún no han llegado al destino.

4. Si hay algo solo a la izquierda o diferente, haz clic en **Show left-only files** y **Show different files** para listarlos y vuelve a ejecutar el trabajo.

## Comprobar que funcionó

1. Abre **Job Manager** y haz clic en el icono **History** junto a `lab-offsite-copy`.
2. La última ejecución debería indicar **Completed**. Abre sus detalles: **Changed Items** lista cada archivo como Transferred, y las filas Failed son las que hay que investigar ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
3. Ejecuta el trabajo una vez más. Si nada ha cambiado, la ejecución transfiere 0 archivos.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Ventana Job history de RcloneView para un trabajo de copia de seguridad con una ejecución Manual marcada como completed, 0 B y 0 files, y botones de filtro por fecha" class="img-large img-center" />

4. Haz una prueba de restauración: copia una subcarpeta del bucket a una carpeta local vacía y abre algunos archivos.

<RvCta title="Copia externa de investigación, comprobada por hash" subtitle="Copia datos de laboratorio a S3 o Backblaze B2 y confirma cada archivo con un Folder Compare por hash, sin escribir comandos de rclone." bullets={["Enable checksum es gratis en cada trabajo", "Compara por hash, no solo por tamaño", "Ejecuciones nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

Una copia que depende de que recuerdes hacer clic en Run se descuidará en un trimestre ajetreado. **Job Scheduling** (PLUS — incluido en la prueba gratuita de 14 días) ejecuta `lab-offsite-copy` cada noche desde el paso 4 del diálogo del trabajo, y **Simulate** muestra las próximas horas de ejecución. Si cambias a un Sync unidireccional para que el bucket refleje renombrados y limpiezas, activa **Keep old versions** (PLUS): los archivos que se sobrescribirían o borrarían se mueven a una carpeta de copia con marca de tiempo, y **Versions to keep** elimina las antiguas. Para una comprobación de hash desatendida tras cada ejecución, un flujo de **Batch Jobs** (PLUS, prueba de 7 días) puede encadenar un paso Copy Folder con un paso **Check**, que falla cuando hay archivos distintos.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Compare muestra archivos diferentes tras la copia | El origen cambió durante la copia, o los dos lados no comparten ningún tipo de hash | Vuelve a ejecutar el trabajo y compara de nuevo; copia desde SFTP o un disco local, no desde SMB |
| La comparación por hash se ejecuta pero no prueba nada | El origen es un recurso compartido SMB (sin hash) | Añade el servidor del laboratorio como SFTP o copia desde un disco local |
| Acceso denegado al listar o escribir en el bucket | La clave no tiene permiso para ese bucket, o la región es incorrecta | Corrige los permisos de la clave o la región y edita el remoto ([errores de acceso a S3](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)) |
| Job History muestra **Errored** | Cortes de red durante una subida larga | El trabajo reintenta toda la ejecución hasta 3 veces; vuelve a ejecutarlo y solo se envían los archivos que faltan |
| Algunos archivos aparecen como **Failed** en Changed Items | Permisos o archivos ilegibles en el origen | Comprueba que tu cuenta puede leer esos archivos en el origen y vuelve a ejecutar el trabajo ([errores de B2](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)) |

## Preguntas frecuentes

**¿Enable checksum ralentiza la copia?** Lee y compara los hashes de cada archivo, así que en conjuntos de datos grandes la fase de comprobación tardará más que una ejecución que solo compara tamaños.

**¿Una coincidencia de hash garantiza la integridad?** Confirma que la copia del bucket coincide con el origen por ese hash en el momento de la comprobación, siempre que ambos lados compartan un tipo de hash. No sustituye a una prueba de restauración ni a las normas de conservación de tu institución.

**¿Puedo usar OneDrive en su lugar?** Si tu institución aprueba OneDrive, se aplican los mismos pasos. Consulta la tabla overview de rclone para ver qué tipo de hash comparten ambos lados antes de confiar en la comparación.

## Qué es gratis y qué necesita PLUS

- Trabajos Copy y Sync ejecutados a mano, con Enable checksum: gratis
- Folder Compare con Use hashes for comparison: gratis
- Dry Run y Job History con Changed Items: gratis
- Job Scheduling y Keep old versions: PLUS
- Batch Jobs (con el paso Check): PLUS, con prueba de 7 días

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

En cuanto la primera comparación por hash salga limpia, programa el trabajo para que la copia externa se mantenga al día; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) explica el programador paso a paso.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone overview (tipos de hash)](https://rclone.org/overview/) · [Backend Amazon S3 de rclone](https://rclone.org/s3/) · [Backend Backblaze B2 de rclone](https://rclone.org/b2/)

---

**Guías relacionadas:**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 y almacenamiento compatible con S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [Copia 3-2-1 en casa: un NAS más una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Solucionar errores de suma de comprobación al sincronizar en RcloneView](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [Verificar la integridad de archivos en la nube con Check y Compare de RcloneView](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
