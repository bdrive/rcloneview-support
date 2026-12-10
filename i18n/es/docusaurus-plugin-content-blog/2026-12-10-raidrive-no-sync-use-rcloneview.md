---
slug: raidrive-no-sync-use-rcloneview
title: "RaiDrive no sincroniza: monta y sincroniza tus nubes en una sola app"
authors:
  - kai
description: "RaiDrive no sincroniza: solo monta. Descubre cómo RcloneView monta Google Drive como letra de unidad y lo sincroniza con OneDrive o Amazon S3 con la licencia FREE."
keywords:
  - RaiDrive no sincroniza
  - alternativa a RaiDrive para sincronizar
  - montar y sincronizar almacenamiento en la nube en una sola app
  - RaiDrive vs RcloneView
  - asignar Google Drive como letra de unidad y sincronizar con OneDrive
  - RaiDrive Amazon S3 solo lectura
  - montar unidad en la nube gratis en Windows
  - sincronizar Google Drive con Amazon S3 en Windows
  - comparar carpetas en la nube en Windows
  - alternativa a RaiDrive para macOS y Linux
tags:
  - RcloneView
  - comparison
  - mount
  - cloud-sync
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# RaiDrive no sincroniza: monta y sincroniza tus nubes en una sola app

:::tip[Respuesta rápida]

- RaiDrive asigna nubes como unidades de red en el Explorador de Windows, pero no tiene función de sincronización (a junio de 2026). Si solo necesitas letras de unidad para nubes de consumo, su plan gratuito lo hace.
- Si además quieres mantener una carpeta al día con otra nube, RcloneView hace ambas cosas en una ventana: monta Google Drive como letra de unidad, sincronízalo con OneDrive o Amazon S3 y comprueba el resultado con Folder Compare. Sin terminal.
- Montar, la sincronización unidireccional, Dry Run y Folder Compare básico son gratuitos, incluido el acceso de escritura a Amazon S3. Las ejecuciones nocturnas necesitan Job Scheduling (PLUS).

:::

Usas RaiDrive para que Google Drive aparezca como letra de unidad en el Explorador de archivos, y esa parte funciona. Luego quieres copiar la misma carpeta a OneDrive o a un bucket de Amazon S3 cada semana y descubres que no hay nada que configurar: RaiDrive monta, no sincroniza. Copiar a mano entre dos letras de unidad funciona una vez, pero la siguiente no sabrás qué cambió.

<!-- truncate -->

## De un vistazo

Los datos del competidor proceden de la página de precios de RaiDrive, a junio de 2026. Los planes y precios cambian, así que consulta la página de [precios de RaiDrive](https://www.raidrive.com/pricing) antes de decidir.

| | RaiDrive (a junio de 2026) | RcloneView |
|---|---|---|
| Plataformas | Centrado en Windows, sin app para macOS | Windows, macOS y Linux |
| Montar nubes como unidad | Sí (unidad de red) | Sí, gratis (letra de unidad en Windows, carpeta en macOS y Linux) |
| Sincronización de carpetas | Sin función de sincronización | Sincronización unidireccional gratis; Bidirection en Beta |
| Plan gratuito | Anuncios, hasta 8 unidades, soporte en foro | Sin anuncios; montaje y sincronización incluidos |
| Escritura en Amazon S3, Azure, Backblaze B2 | Solo lectura en el plan gratuito; escritura desde el plan Team o como complemento de pago en Essential | Lectura/escritura con la licencia FREE |
| Varias cuentas de un proveedor a la vez | No es posible | Sí, de 1 a 4 paneles de Explorer |
| Control por línea de comandos | Ninguno | Motor rclone con una pestaña Terminal integrada |
| Proveedores | Catálogo amplio | Más de 90 mediante rclone |

## En qué destaca RaiDrive

RaiDrive es una herramienta de montaje para Windows muy capaz. Los analistas destacan su streaming de medios desde la nube sin descargar primero, y su catálogo de proveedores es amplio. Su plan gratuito escribe en Google Drive, OneDrive, Dropbox, WebDAV, SFTP y FTP. Si lo único que quieres es una letra de unidad para uno de ellos en un PC con Windows, el plan gratuito de RaiDrive lo cubre.

RcloneView monta con las opciones VFS de rclone y ofrece un tipo de montaje **Media streaming** para Plex, Jellyfin y reproductores de vídeo, pero si el streaming desde una letra de unidad es todo lo que necesitas, cualquiera de las dos herramientas puede hacerlo.

## Dónde encaja RcloneView

El flujo siguiente mantiene lo que usas de RaiDrive —Google Drive como letra de unidad— y añade la mitad que falta: un trabajo guardado que copia una carpeta de Google Drive a OneDrive o a un bucket de Amazon S3, con vista previa antes de ejecutarse. Son cuatro pasos y funciona con la licencia FREE.

### Paso 1 — Monta Google Drive como letra de unidad

1. Añade tu remoto de Google Drive si aún no lo tienes (pestaña **Remote** → **New Remote** y luego inicia sesión en el navegador).
2. En la pestaña **Remote**, haz clic en **Mount Manager** y luego en **New mount**.
3. Elige el remoto de Google Drive y una carpeta (haz clic en **Browse** para elegirla).
4. Elige el tipo de montaje: **Standard** para documentos y fotos, **Media streaming** para vídeos y música.
5. En **Mount location**, deja **Auto** o elige una letra de unidad y haz clic en **Save and mount**.

Ahora deberías ver el montaje en **Mount Manager** con el estado **Mounted** y la letra de unidad en el Explorador de archivos. La captura se tomó en Windows; en macOS y Linux el punto de montaje es una carpeta, no una letra de unidad.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager de RcloneView en Windows con Google Drive Music montado como unidad M: con la etiqueta Media streaming y una carpeta Family Photos de Home NAS montada como unidad P:, ambas con el estado Mounted" class="img-large img-center" />

La lista completa de opciones está en [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Paso 2 — Crea un trabajo de sincronización hacia la segunda nube

1. Añade el remoto de destino: OneDrive inicia sesión en el navegador; Amazon S3 necesita Access Key ID, Secret Access Key y Region ([cómo obtenerlos](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)).
2. En la pestaña **Home**, abre **Job Manager** y haz clic en **Add Job**.
3. En **Configure Storage**, selecciona la carpeta de Google Drive como origen y la carpeta de OneDrive o S3 como destino.
4. Escribe un **Job Name**, por ejemplo `gdrive-to-s3` (solo letras, números, `-` y `_`).
5. Mantén la dirección **Modifying destination only**. El destino se deja idéntico al origen, así que los archivos que solo existen en el destino se eliminan.
6. Avanza con **Next** por **Advanced Settings** y **Filtering Settings** (los valores predeterminados sirven) y guarda el trabajo.

Ahora deberías ver el origen y el destino lado a lado en **Configure Storage**. En la captura, el destino es un remoto de MEGA (con el icono de estrella de un remoto Alias); con OneDrive o S3 verás el nombre de ese remoto.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Diálogo Sync de RcloneView en Windows en el paso 1 Configure Storage con Google Drive como origen, un remoto alias de MEGA como destino y el aviso de dirección de sincronización" class="img-large img-center" />

### Paso 3 — Previsualiza con Dry Run y luego ejecuta

1. En **Job Manager**, selecciona el trabajo y haz clic en **Dry run**.
2. Revisa la vista previa: qué archivos se copiarán y cuáles se eliminarán del destino. Haz clic en **See details** para ver la lista completa.
3. Si la lista es correcta, haz clic en **Run** en la vista previa para ejecutar exactamente lo que previsualizaste.

Ahora deberías ver el progreso del trabajo en la pestaña **Transfer**. Los pasos coinciden con nuestra guía [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

### Paso 4 — Comprueba ambos lados con Folder Compare

1. Abre la carpeta de Google Drive en el panel izquierdo de Explorer y la carpeta de destino en el panel derecho.
2. Haz clic en **Compare** en la pestaña **Home**.
3. Haz clic en **Show left-only files** para listar lo que aún falta a la derecha.
4. Para cubrir un hueco a mano, selecciona los archivos y haz clic en **Copy →**.

Ahora deberías ver los archivos coincidentes marcados como iguales en ambos lados y nada bajo left-only tras una sincronización correcta.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Ventana Compare de RcloneView en Windows con la raíz de Google Drive a la izquierda y un remoto alias de MEGA a la derecha; tres archivos de música y summer_010 a summer_012 marcados como Left Only y el resto idénticos" class="img-large img-center" />

<RvCta title="Conserva tu letra de unidad y añade la sincronización" subtitle="RcloneView monta Google Drive en el Explorador de archivos y mantiene una copia en OneDrive o Amazon S3 desde la misma ventana." bullets={["Montaje y sincronización unidireccional en FREE", "Escribe en S3, Azure y B2 gratis", "Ejecuciones nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Cambiarse

Cambiarse cuesta menos de lo que parece, porque RcloneView no necesita la configuración de RaiDrive:

1. **Remotos.** Añade cada nube una vez en RcloneView (**New Remote**). Las nubes OAuth inician sesión en el navegador; S3, Azure y Backblaze B2 usan sus claves.
2. **Letras de unidad.** Vuelve a crear cada unidad de RaiDrive como montaje en **Mount Manager**. Para que se monten al iniciar RcloneView, activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días). Sin ello, montas a mano o desde el menú de la bandeja.
3. **Evita dos unidades para una carpeta.** Cuando una carpeta esté montada en RcloneView, deja de usar su unidad de RaiDrive, para no editar una carpeta en la nube a través de dos montajes a la vez.
4. **Trabajos.** Crea los trabajos de sincronización del paso 2. Para ejecutarlos cada noche, añade una programación en el paso **Scheduling** del trabajo; Job Scheduling (PLUS) necesita RcloneView en ejecución.

## Elige RaiDrive si…

- Solo trabajas en Windows.
- Solo necesitas letras de unidad para Google Drive, OneDrive, Dropbox, WebDAV, SFTP o FTP, y no te molestan los anuncios ni el límite de 8 unidades del plan gratuito.
- Tu uso principal es el streaming de medios desde una unidad asignada.

## Elige RcloneView si…

- Necesitas copiar o sincronizar una carpeta con una segunda nube, previsualizarla con Dry Run y comprobarla con Folder Compare.
- Escribes en Amazon S3, Azure o Backblaze B2 y no quieres un plan de pago para ello.
- También usas un Mac o un PC con Linux, o abres dos cuentas de la misma nube lado a lado.

## Preguntas frecuentes

**¿Puede RcloneView sincronizar en ambas direcciones como un cliente de sincronización de escritorio?** Su modo bidireccional, **Bidirection**, está en Beta y es experimental. Para una copia de seguridad, usa **Modifying destination only**, el modo estable y oficial.

**¿Tengo que desinstalar RaiDrive?** No. Puedes tener ambos instalados; solo no montes la misma carpeta en la nube en los dos a la vez.

## Qué es gratis y qué necesita PLUS

- Montar y desmontar (manual), el tipo de montaje **Media streaming** y Mount Manager: gratis.
- Trabajos de sincronización unidireccional, Dry Run, Job History y Folder Compare básico: gratis.
- Acceso de escritura a Amazon S3, Azure y Backblaze B2: gratis.
- Auto mount al inicio y Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Empieza por el montaje del que ya dependes en RaiDrive, luego añade un trabajo de sincronización y previsualízalo con Dry Run; [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) explica cada opción de montaje.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Precios de RaiDrive](https://www.raidrive.com/pricing)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Previsualiza los cambios de sincronización con Dry Run antes de transferir](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)
- [Haz que un Google Drive montado se sienta como Drive for desktop: los ajustes de caché que importan](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Soluciona Auto mount que no funciona al iniciar](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)

<CloudSupportGrid />
