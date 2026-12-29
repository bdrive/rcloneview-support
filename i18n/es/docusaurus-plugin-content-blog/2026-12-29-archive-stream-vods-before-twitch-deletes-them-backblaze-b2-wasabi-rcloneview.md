---
slug: archive-stream-vods-before-twitch-deletes-them-backblaze-b2-wasabi-rcloneview
title: "Conserva tus directos cuando Twitch borre los VOD: archiva grabaciones locales en Backblaze B2 o Wasabi"
authors:
  - steve
description: "Twitch borra los VOD pasado un tiempo. Archiva tus grabaciones locales en Backblaze B2 o Wasabi con RcloneView, verifícalas y luego libera el disco de juegos."
keywords:
  - "Conserva tus directos cuando Twitch borre los VOD: archiva grabaciones locales en Backblaze B2 o Wasabi"
  - "archivar VOD de Twitch"
  - "cuánto tiempo guarda Twitch los VOD"
  - "copia de seguridad de grabaciones de directos en la nube"
  - "guardar grabaciones de directos en Backblaze B2"
  - "grabaciones de directos en Wasabi"
  - "archivo de vídeo en Cloudflare R2"
  - "liberar el disco de juegos de grabaciones"
  - "subir archivos MKV grandes a B2"
  - "verificar la copia en la nube antes de borrar"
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

# Conserva tus directos cuando Twitch borre los VOD: archiva grabaciones locales en Backblaze B2 o Wasabi

:::tip[Respuesta rápida]

- Graba en local mientras emites, copia la carpeta de grabaciones a un bucket de Backblaze B2 o Wasabi con un trabajo de copia, confírmalo con Folder Compare y borra después los archivos locales.
- Cinco pasos, sin terminal. Ten a mano las claves del bucket y tu carpeta de grabaciones. RcloneView sube archivos que ya están en tu disco; no descarga de Twitch.
- El trabajo de copia, Upload concurrency, Dry Run y Folder Compare son gratis. Subir a una hora fija es Job Scheduling (PLUS).

:::

Emites en directo cuatro noches por semana, y cada sesión deja otra grabación enorme en el mismo disco que tus juegos. El disco está lleno, los VOD del mes pasado desaparecen de tu canal y te gustaría tener los originales cuando por fin montes ese vídeo de mejores momentos.

<!-- truncate -->

## Cuánto tiempo guarda Twitch un VOD

Cuando **Store past broadcasts** está activado, Twitch guarda cada directo durante un tiempo limitado. La [guía de Streamlabs](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) da estos plazos (a fecha de diciembre de 2026):

| Cuenta | El VOD se guarda durante |
|---|---|
| Usuario estándar | 7 días |
| Afiliado | 14 días |
| Partner, Turbo o Prime | 60 días |

Después, el VOD se borra, y la misma guía dice que desaparece para siempre. Recomienda grabar en local mientras emites. Las reglas pueden cambiar, así que consulta la [página de ayuda de Twitch](https://help.twitch.tv/s/article/video-on-demand) para tu propia cuenta.

## Antes de empezar

- **Tu carpeta de grabaciones**, por ejemplo `D:\Recordings`. En Streamlabs Desktop, la ubicación está en Settings → Output → Recording. Los VOD que hayas guardado con las herramientas del propio Twitch pueden ir en la misma carpeta.
- **Un bucket privado y sus claves** de un proveedor:

| Proveedor | Qué necesitas | Dónde conseguirlo |
|---|---|---|
| Backblaze B2 | Application Key ID, Application Key | [Claves de aplicación de Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) |
| Wasabi | Clave de acceso, clave secreta, endpoint de la región del bucket | [Claves de acceso de Wasabi](https://docs.wasabi.com/docs/creating-a-new-access-key), [endpoints por región](https://docs.wasabi.com/docs/what-are-the-service-urls-for-wasabi-s-different-storage-regions) |
| Cloudflare R2 | Clave de acceso, clave secreta, endpoint de la cuenta | [Guía de credenciales de R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) |

- **RcloneView 1.7 o posterior** en el PC con el que emites: Windows, macOS o Linux con escritorio.
- **Tiempo para la primera subida.** Las grabaciones acumuladas pueden tardar muchas horas, así que planifícala para tus días libres.

## Paso 1 — Conecta tu bucket

1. En la pestaña **Remote**, haz clic en **New Remote** y busca tu proveedor.
2. Escribe un **Remote name**, como `StreamArchive`.
3. Rellena las claves:
   - **Backblaze B2:** el Key ID va en **account** y la Application Key en **key**. No uses el ID de tu cuenta: la documentación de rclone dice que entonces B2 responde con un error 401 ([rclone B2](https://rclone.org/b2/)).
   - **Wasabi o Cloudflare R2:** la clave de acceso, la clave secreta y el endpoint.
4. Haz clic en **Add Remote**.

Ahora deberías ver tu bucket como una carpeta al abrir el remoto en un panel Explorer. Las guías de [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) y de [servicios compatibles con S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3) muestran los formularios.

## Paso 2 — Nombra y ordena las grabaciones antes de subirlas

Hazlo antes de la primera subida. Un trabajo de copia reconoce los archivos por ruta y nombre: si renombras una grabación más tarde, el archivo entero vuelve a subirse con el nombre nuevo y el antiguo se queda en el bucket.

1. Crea una carpeta por mes y mueve allí las grabaciones.
2. Pon a cada archivo un nombre que puedas buscar dentro de un año:

```text
Recordings/
  2026-12/
    2026-12-20_elden-ring_part-04.mkv
    2026-12-22_just-chatting_christmas-qna.mkv
```

Ahora deberías tener un árbol de carpetas que te apetezca recorrer en el bucket, porque la copia lo conserva tal cual.

## Paso 3 — Crea el trabajo de copia

Elige **Copy**, no **Sync**. Vas a borrar grabaciones locales, y un Sync las borraría entonces también del bucket para igualarlo.

1. Abre `D:\Recordings` en un panel y el bucket, por ejemplo `StreamArchive:my-streams/recordings`, en el otro.
2. En la pestaña **Home**, haz clic en **Copy**. En **Configure Storage**, comprueba que **Source** es la carpeta local y **Destination** es el bucket.
3. Haz clic en **Next** para abrir **Advanced Settings** y busca **Upload concurrency (backend)**. Define cuántas partes de un archivo se suben a la vez, solo para este trabajo. Guíate por la tabla de abajo.
4. Haz clic en **Save to Jobs** y ponle nombre al trabajo, por ejemplo `stream-archive`.

Ahora deberías ver `stream-archive` en **Job Manager**. [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explica los demás campos.

Esas partes esperan en la memoria, y eso importa en un PC que también ejecuta un juego. La cantidad es **Number of file transfers** × concurrencia de subida × tamaño de fragmento. Con los valores predeterminados de rclone (a fecha de diciembre de 2026):

| Backend | Valores predeterminados | Memoria con archivos grandes, hasta |
|---|---|---|
| Backblaze B2 ([documentación](https://rclone.org/b2/)) | 4 transferencias × 4 partes × 96 MiB | Unos 1,5 GiB |
| Wasabi, R2 ([documentación de S3](https://rclone.org/s3/)) | 4 transferencias × 4 partes × 5 MiB | Unos 80 MiB, más con archivos muy grandes |

Si el PC va a tirones, pon **Number of file transfers** en `1` o `2`. Si te sobra memoria y la línea de subida no está llena, sube **Upload concurrency (backend)** a `8` y mira si ayuda.

## Paso 4 — Previsualiza y luego sube

1. Detén primero tu programa de grabación. rclone rechaza un archivo que cambia mientras se lee.
2. En **Job Manager**, selecciona `stream-archive` y haz clic en **Dry run**. La vista previa muestra la cantidad que se transferirá y el número de archivos. El número de eliminados debería ser 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resultado de Dry run en RcloneView con 7 MB por transferir, 0 archivos y 0 directorios por eliminar, 10 de 10 archivos, un enlace See details y los botones Cancel y Run" class="img-large img-center" />

3. Haz clic en **Run**.

Ahora deberías ver cada grabación en la pestaña **Transfer** con su progreso. La captura muestra un Sync pequeño entre dos nubes; tus totales serán mucho mayores. Si la subida se interrumpe, vuelve a ejecutar el trabajo: los archivos que ya llegaron completos se omiten.

## Paso 5 — Compara y luego vacía el disco de juegos

Que el trabajo haya terminado es buena señal. Pero lo que quieres ver antes de borrar un original es una comparación.

1. Abre `D:\Recordings\2026-12` a la izquierda y la misma carpeta del bucket a la derecha.
2. En la pestaña **Home**, haz clic en **Compare**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Ventana Compare de RcloneView con dos carpetas lado a lado, flechas verdes en los archivos que solo existen a la izquierda, signos de igual en los archivos coincidentes y los botones de copiar y eliminar sobre la lista" class="img-large img-center" />

3. Una flecha verde marca una grabación que falta en el bucket. Selecciona esos archivos y haz clic en **Copy →**.
4. Compare empareja los archivos por tamaño. Para una comprobación más estricta, marca **Use hashes for comparison**. Tarda más, porque hay que leer entero cada archivo local.
5. Cuando no falte nada ni haya diferencias, selecciona las grabaciones de la izquierda y haz clic en el icono de papelera del lado izquierdo. Este borrado es permanente, así que asegúrate de estar en el lado local.

Ahora deberías haber recuperado el espacio en tu disco de juegos, y el bucket sigue teniendo todos los archivos. La [guía de comparación](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) explica cada icono.

## Comprueba que ha funcionado

1. Antes de borrar, lee el resumen **Comparison Completed**. Debe indicar **Left Only: 0 files** y **Different Files: 0 files**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Resumen Comparison Completed en RcloneView con Left Only 10 archivos, Right Only 0 archivos, Different Files 0 archivos e Identical Files 27 archivos" class="img-large img-center" />

Este ejemplo no está listo para borrar: **Left Only: 10 files** significa que diez archivos no tienen copia en el otro lado.

2. En **Job Manager**, haz clic en el icono **History** junto al trabajo. **Status** debería mostrar **Completed**.
3. Descarga una grabación del bucket a otra carpeta y reproduce un minuto de la mitad.

<RvCta title="Saca los directos terminados de tu disco de juegos" subtitle="RcloneView copia tus grabaciones a Backblaze B2, Wasabi o Cloudflare R2 y te muestra qué falta antes de que borres nada." bullets={["Los trabajos de copia nunca eliminan archivos del bucket", "Folder Compare es gratis", "Subidas a una hora fija (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ve más allá

- **Sube mientras duermes.** Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) ejecuta el trabajo cada día a una hora en la que nunca estás en directo. RcloneView tiene que estar en marcha a esa hora. La [guía de programación](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) muestra las pantallas.
- **Entérate por Discord.** Remote Control (PLUS) te envía las notificaciones de los trabajos como mensaje directo de Discord. Sigue el [tutorial de Discord](https://rcloneview.com/support/tutorials/discord-remote-control).

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| `can't copy - source file is being updated` | La grabación todavía se está escribiendo ([documentación de rclone](https://rclone.org/local/)) | Detén la grabación y vuelve a ejecutar el trabajo |
| B2 responde con 401 | En **account** está el ID de la cuenta en lugar del Application Key ID | Edita el remoto. Consulta [Solucionar errores de subida a Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| El remoto de Wasabi conecta, pero el bucket no se abre | El endpoint es de otra región | Escribe el endpoint de la región del bucket. Consulta [Solucionar errores de sincronización de Wasabi](https://rcloneview.com/support/blog/fix-wasabi-sync-errors-rcloneview) |
| El juego o el directo va a tirones durante una subida | El trabajo usa memoria y tu línea de subida | Sube después del directo o reduce **Number of file transfers** |
| La misma grabación está dos veces en el bucket | Se renombró o se movió después de subirla | Borra la copia antigua del bucket y, en adelante, renombra antes de subir (paso 2) |

## FAQ

**¿Puede RcloneView guardar un VOD directamente desde Twitch?** No. Trabaja con archivos de tu disco. Graba en local o descarga tu propio VOD con las herramientas de Twitch antes de que caduque, y luego archiva ese archivo.

**¿Puedo guardar el archivo en dos sitios?** Sí. **Add Destination** en **Configure Storage** envía un mismo trabajo a B2 y a Wasabi. Es gratis.

## Qué es gratis y qué necesita PLUS

- Remotos de B2, Wasabi y R2: gratis.
- Trabajo de copia, varios destinos, Upload concurrency, Dry Run y Job History: gratis.
- Folder Compare, con o sin hashes: gratis.
- Job Scheduling: PLUS.
- Remote Control para Discord: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Avanza con lo acumulado mes a mes: copia, compara, borra. Si también editas para YouTube, [esta copia de seguridad nocturna del material](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview) configura la programación y un informe por correo.

RcloneView Mobile abre el mismo bucket en tu teléfono: gratis puedes explorar 68 nubes y transferir archivos, y PLUS añade streaming, sincronización, copia de seguridad de fotos y liberación de espacio. Lee [qué hace RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) o consíguelo en [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Streamlabs: cómo ver directos antiguos de Twitch](https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams) · [rclone: Backblaze B2](https://rclone.org/b2/) · [rclone: proveedores de almacenamiento S3](https://rclone.org/s3/) · [rclone: sistema de archivos local](https://rclone.org/local/)

---

**Guías relacionadas:**

- [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Haz una copia del material original de tu canal de YouTube cada noche](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Copia de seguridad 3-2-1 en casa: un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Entrega el material a tu editor de vídeo](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)

<CloudSupportGrid />
