---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "Cliente GUI de Cloudflare R2 para Mac, Windows y Linux — Explora, monta y sube buckets"
authors:
  - casey
description: "Usa RcloneView como cliente GUI de Cloudflare R2 en Mac, Windows y Linux: conéctate con un token de API, explora buckets, monta uno como unidad y ajusta las subidas grandes."
keywords:
  - Cliente GUI de Cloudflare R2 para Mac, Windows y Linux
  - cliente GUI de Cloudflare R2
  - aplicación de escritorio para Cloudflare R2
  - explorar un bucket de Cloudflare R2
  - montar Cloudflare R2 como unidad
  - gestor de archivos para Cloudflare R2
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - subir archivos grandes a Cloudflare R2
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Cliente GUI de Cloudflare R2 para Mac, Windows y Linux — Explora, monta y sube buckets

:::tip[Respuesta rápida]

- RcloneView se conecta a Cloudflare R2 a través del backend S3 de rclone: introduce en un formulario el Access Key ID y el Secret Access Key de un token de API de R2 y el endpoint de tu cuenta, y tus buckets se abren en un explorador de archivos.
- Cinco pasos, unos 10 minutos, en Windows, macOS o Linux. Necesitas una cuenta de Cloudflare con R2, un token de API y tu Account ID. Sin terminal y sin preguntas de `rclone config`.
- Explorar, subir, montar un bucket y ajustar las subidas por trabajo es gratis. El montaje automático al iniciar (PLUS) y las subidas programadas con Job Scheduling (PLUS) son los extras de pago.

:::

Envías recursos estáticos, checkpoints de modelos o volcados nocturnos de bases de datos a R2, y el panel de Cloudflare va bien para un archivo pero es lento para una carpeta de 4.000. La CLI funciona, pero solo quieres ver el bucket, arrastrar archivos dentro y fuera y abrir un objeto sin escribir flags.

<!-- truncate -->

## Antes de empezar

- **Una cuenta de Cloudflare con R2 habilitado** y al menos un bucket.
- **Tu Account ID**, que aparece en la pestaña **Settings** del bucket, bajo **S3 API**, en el panel de Cloudflare.
- **RcloneView 1.7 o posterior.** Windows: instalador x64. macOS: 12.7 o posterior, Intel y Apple Silicon. Linux: x86_64 o aarch64 con escritorio (X11 o Wayland) y GTK 3. Montar en Linux requiere FUSE (se recomienda fuse3).
- **Unos 10 minutos.** La mayor parte es crear el token en el paso 1.

## Paso 1 — Crea un token de API de R2

1. En el panel de Cloudflare, abre **R2 Object Storage** → **Overview** y haz clic en **Manage** junto a **API Tokens**.
2. Haz clic en **Create API Token** y dale un nombre como `rcloneview-laptop`.
3. Elige un permiso. **Admin Read & Write** permite listar y crear buckets. **Object Read & Write** limita el token a leer, escribir y listar objetos en los buckets que elijas ([documentación de Cloudflare R2](https://developers.cloudflare.com/r2/api/tokens/), a diciembre de 2026).
4. Haz clic en **Create API Token** y copia el **Access Key ID** y el **Secret Access Key**. El secreto solo se muestra una vez.

Ahora deberías tener tres valores: Access Key ID, Secret Access Key y el endpoint `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. Los buckets creados en la jurisdicción de la UE usan `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com` en su lugar ([ubicación de datos de Cloudflare R2](https://developers.cloudflare.com/r2/reference/data-location/), a diciembre de 2026). La [guía de credenciales de Cloudflare R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential) muestra cada pantalla del panel.

## Paso 2 — Añade el remoto R2 en RcloneView

1. En la pestaña **Remote**, haz clic en **New Remote** y elige **Cloudflare R2**. Se abre el formulario **Add Cloudflare R2** con **provider** ya establecido en **Cloudflare**.
2. Escribe un **Remote name**, por ejemplo `R2`.
3. Pega la clave en **access_key_id** y el secreto en **secret_access_key**.
4. Introduce el endpoint de tu cuenta en **endpoint**.

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="Formulario Add Cloudflare R2 en RcloneView para macOS con Remote name Cloudflare R2, provider Cloudflare, campos access_key_id y secret_access_key vacíos, el desplegable endpoint, Show advanced options y los botones Cancel y Add Remote" class="img-large img-center" />

5. Si tu token usa **Object Read & Write**, haz clic en **Show advanced options** y establece la opción `no_check_bucket` de rclone en `true`. La documentación de rclone indica que los tokens a nivel de objeto pueden necesitarla para que las subidas funcionen ([documentación S3 de rclone](https://rclone.org/s3/)). La lista avanzada también incluye otras opciones del backend S3 de rclone, como `upload_concurrency` (predeterminado 4) y `force_path_style`:

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="Formulario Add Cloudflare R2 con las opciones avanzadas visibles, desplazado hasta upload_concurrency con su valor predeterminado 4, entre role_external_id y force_path_style establecido en true" class="img-large img-center" />

6. Haz clic en **Add Remote**.

Ahora deberías ver el nuevo remoto abierto en un panel del Explorer, con tus buckets listados. RcloneView escribe el remoto en el mismo `rclone.conf` que lee la CLI de rclone, así que `rclone lsf R2:` en una terminal también lo ve. Para el formulario S3 general, consulta [AWS S3 y compatibles con S3](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3).

## Paso 3 — Explora los buckets y mueve archivos

1. Abre `R2` en el panel izquierdo y una carpeta local (u otra nube) en el panel derecho.
2. Haz doble clic en un bucket para abrirlo. Con un token **Object Read & Write**, la lista de buckets puede quedar vacía porque el token no puede listar buckets; escribe `R2:your-bucket` en la barra de ruta y pulsa Enter.
3. Arrastra archivos del panel derecho al bucket. Entre remotos distintos, arrastrar y soltar copia, así que los archivos de origen se quedan donde están.
4. Haz clic derecho en cualquier objeto para **Download**, **Rename**, **Delete** o **Get Size**. Haz clic derecho en la barra de ruta y elige **Copy Full Path (with Remote)** para copiar `R2:bucket/path` y usarlo con la CLI.

La disposición de dos paneles se ve así; aquí Google Drive está a la izquierda y un remoto alias de MEGA a la derecha, y con R2 y tu disco local es igual:

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView en macOS en modo oscuro con dos paneles del Explorer: la carpeta Clients de Google Drive a la izquierda y la carpeta Clients de MEGA a la derecha, cada una con tres carpetas de clientes" class="img-large img-center" />

Ahora deberías ver los objetos subidos en la lista del bucket con su tamaño y fecha de modificación. Al seleccionar una sola imagen o PDF se abre un panel de vista previa. La [guía de gestión de archivos](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage) cubre todas las acciones del clic derecho.

## Paso 4 — Monta un bucket como unidad

1. Abre el bucket en el Explorer y haz clic en el icono **Mount** de la barra de herramientas del panel.
2. Elige **Standard** ("For opening and saving files, such as documents and photos").
3. Configura **Mount location**: **Auto** o una letra de unidad en Windows; una ruta de carpeta en macOS y Linux (usa **Browse**).
4. Haz clic en **Save and mount**.

Ahora deberías ver el bucket en el Explorador de archivos, Finder o tu gestor de archivos de Linux, y **Mount Manager** lo muestra como **Mounted**. El modo de caché predeterminado, **writes**, permite que los editores guarden archivos con normalidad. Montar manualmente es gratis; la [guía de montaje](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) explica cada opción.

<RvCta title="Tus buckets de R2 en un explorador de archivos" subtitle="Conecta Cloudflare R2 con un formulario de token, arrastra archivos dentro y fuera y monta un bucket como unidad en Windows, macOS o Linux." bullets={["El mismo rclone.conf que la CLI de rclone", "El montaje manual es gratis", "Montaje automático al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Paso 5 — Sube carpetas grandes con un trabajo Copy

Arrastrar sirve para unos pocos archivos. Para una carpeta de versión o una copia de seguridad de 40 GB, usa un trabajo para obtener una vista previa, reintentos y un registro.

1. En la pestaña **Home**, haz clic en **Copy**.
2. En **Configure Storage**, elige la carpeta local como origen y `R2:your-bucket/backups` como destino.
3. En **Advanced Settings**, ajusta **Upload concurrency** si lo necesitas. Establece el `upload_concurrency` de rclone solo para este trabajo, así puedes bajarlo con una conexión inestable sin cambiar el remoto. **Retry the entire operation if it fails this many times** es 3 de forma predeterminada.
4. Haz clic en **Dry run**, revisa la lista y luego haz clic en **Run**.

Ahora deberías ver el trabajo en la pestaña **Transfer** con progreso, velocidad y número de archivos, y una hora en **Completed at** cuando termine.

## Comprueba que funcionó

1. Coloca la carpeta local de origen en el panel izquierdo y el destino de R2 en el derecho.
2. En la pestaña **Home**, haz clic en **Compare** y activa **Show left-only files** y **Show different files**.
3. Una lista vacía significa que todos los archivos llegaron con el mismo tamaño. En **Job Manager**, el historial del trabajo muestra **Completed** con el tamaño total y el número de archivos.

## Ir más allá

Haz que la subida sea nocturna con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días): guarda el trabajo con **Save to Jobs** y elige el modo **Simple** → **Every day** en el paso 4 del diálogo del trabajo ([Programación de trabajos y ejecución automatizada](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)). Activa Auto mount (PLUS) en los ajustes de montaje para que el bucket se monte cada vez que RcloneView se inicie.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| `SignatureDoesNotMatch ... status code: 403` en archivos grandes mientras los pequeños se suben bien | Las subidas multiparte fallan por el camino | Baja **Upload concurrency** en el trabajo y vuelve a ejecutarlo. En el foro de rclone, [un usuario informó](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778) de que pasar de Wi-Fi a una conexión por cable lo solucionó. Más en [Corregir errores de subida a Cloudflare R2](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| El remoto se abre pero no muestra buckets, o da un error de acceso | El token es **Object Read & Write** y no puede listar buckets | Escribe `R2:your-bucket` en la barra de ruta (paso 3) |
| Explorar funciona pero las subidas fallan con un error de acceso | Token a nivel de objeto sin `no_check_bucket` | Edita el remoto, **Show advanced options**, establece `no_check_bucket` en `true` |
| No se encuentra un bucket que ves en el panel | El bucket está en la jurisdicción de la UE | Cambia **endpoint** a la dirección `.eu.r2.cloudflarestorage.com` |
| El montaje falla en Linux | Falta FUSE | Instala fuse3 desde tu distribución y vuelve a montar |

## Preguntas frecuentes

**¿Puedo ejecutarlo en un servidor sin interfaz gráfica?** No. RcloneView es una GUI de escritorio. En un servidor, ejecuta rclone directamente y conecta RcloneView a él desde tu escritorio mediante **Rclone Connections**.

**¿Funciona también con Amazon S3 o Backblaze B2?** Sí. Añade cada uno como su propio remoto y copia entre paneles, como en [Centraliza S3, Wasabi y Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview).

## Qué es gratis y qué necesita PLUS

- Remoto R2, Explorer, arrastrar y soltar, vista previa: gratis.
- Montaje manual y Mount Manager: gratis.
- Trabajos Copy con Dry run, **Upload concurrency** y Folder Compare: gratis.
- Montaje automático al iniciar: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

¿Te mudas desde otro almacenamiento de objetos? [Migrar Amazon S3 a Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) usa el remoto que acabas de añadir como destino.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Cloudflare R2: tokens de API](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2: ubicación de datos](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2: rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone: Amazon S3 (sección Cloudflare R2)](https://rclone.org/s3/)

---

**Guías relacionadas:**

- [Cómo obtener las credenciales y el endpoint de Cloudflare R2](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Corregir errores de subida a Cloudflare R2](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [Migrar Amazon S3 a Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [Centraliza S3, Wasabi y Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
