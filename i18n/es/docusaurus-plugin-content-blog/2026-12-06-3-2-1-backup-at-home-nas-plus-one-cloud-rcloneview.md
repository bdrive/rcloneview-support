---
slug: 3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview
title: "Copia de seguridad 3-2-1 en casa: un NAS más una nube, configurado desde tu escritorio"
authors:
  - kai
description: "Copia de seguridad 3-2-1 en casa con RcloneView: copia tu NAS a Backblaze B2 y a una unidad USB con un solo trabajo desde tu escritorio, comprueba el resultado y luego prográmalo."
keywords:
  - "copia de seguridad 3-2-1 en casa NAS más una nube"
  - copia de seguridad 3-2-1 Synology Backblaze B2
  - copia de seguridad externa del NAS en la nube
  - copia de seguridad del NAS a unidad USB externa y a la nube
  - rclone copiar NAS a Backblaze B2 GUI
  - copia de seguridad de un origen a varios destinos
  - copia de seguridad del NAS doméstico desde el escritorio
  - RcloneView trabajo de copia 1:N
  - programar copia de seguridad del NAS a B2
tags:
  - RcloneView
  - nas
  - synology
  - backblaze-b2
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copia de seguridad 3-2-1 en casa: un NAS más una nube, configurado desde tu escritorio

:::tip[Respuesta rápida]

- Mantén los originales en tu NAS y ejecuta desde tu escritorio un trabajo Copy que escriba la misma carpeta en una unidad USB y en un bucket de Backblaze B2. Son tres copias, en dos tipos de soporte, con una fuera de casa.
- 6 pasos, sin terminal: conectar el NAS, conectar B2, elegir la carpeta USB, crear el trabajo con dos destinos, Dry Run, ejecutar.
- Los remotos, el trabajo 1:N, Dry Run y Job History son gratuitos. Ejecutarlo cada noche requiere Job Scheduling (PLUS).

:::

Tus fotos familiares, documentos escaneados y archivos multimedia están en un único NAS en casa. RAID cubre un disco averiado, pero no un incendio, un robo ni un ransomware que cifre las carpetas compartidas. Quieres una copia más fuera de casa, sin aprender la línea de comandos.

<!-- truncate -->

## Antes de empezar

La regla 3-2-1, tal como la [describe](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) Backblaze (a diciembre de 2026): tres copias de tus datos, en dos soportes de almacenamiento distintos, con una copia fuera de casa. Aquí eso significa el NAS (copia 1), una unidad USB (copia 2) y Backblaze B2 (copia 3, fuera de casa).

- **Un ordenador de sobremesa o portátil** con RcloneView 1.7 o posterior (Windows, macOS o Linux). RcloneView es una app de escritorio con interfaz gráfica, no un paquete para NAS: se ejecuta en tu ordenador y accede al NAS por la red. Los datos viajan NAS → ordenador → unidad USB y B2, así que el ordenador debe estar encendido durante una ejecución.
- **Un servicio de archivos en el NAS**: SMB, SFTP o WebDAV activado, y una cuenta del NAS que pueda leer las carpetas compartidas que vas a copiar.
- **Un bucket de Backblaze B2** y una clave de aplicación (Key ID + Application Key). Backblaze explica las claves en [Create and Manage App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys).
- **Una unidad USB** conectada al ordenador, con espacio libre suficiente para las carpetas que vas a copiar.

## Paso 1 — Conecta el NAS

1. Si tienes un NAS Synology en la misma red, RcloneView lo muestra automáticamente (**Auto-detect Synology NAS** en General settings). Elígelo y selecciona un método de conexión: **WebDAV**, **SMB**, **FTP** o **SFTP**.
2. Si no, haz clic en **+ New Remote** en la pestaña **Remote** y elige tú mismo SMB, SFTP o WebDAV.
3. Escribe el host (por ejemplo `192.168.1.100`) y el puerto (para WebDAV, la URL completa), además de tu **Username** y **Password** del NAS. Cambia el **Remote Name** por algo claro, como `HomeNAS`.
4. Haz clic en **Add Remote**.

Ahora deberías ver las carpetas compartidas del NAS al abrir el remoto en un panel del Explorer. Nuestro tutorial [Integración de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) cubre cada método de conexión.

<img src="/support/images/en/tutorials/synology-nas-auto-detect.png" alt="Lista de RcloneView con los dispositivos Synology NAS detectados en la red local, con nombre del dispositivo, dirección IP y puerto DSM" class="img-large img-center" />

## Paso 2 — Conecta Backblaze B2

1. Haz clic en **+ New Remote** y escribe `b2` en la barra de búsqueda. Selecciona **Backblaze B2**.
2. Escribe un **Remote name** (por ejemplo `B2Offsite`).
3. Pega el Key ID en **account** y la Application Key en **key**.
4. Haz clic en **Add Remote**.

Ahora deberías ver tu bucket al abrir `B2Offsite` en un panel del Explorer. Detalles: [Guía de Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

<img src="/support/images/en/howto/remote-storage-connection-settings/remote-configure-backblaze-b2.png" alt="Formulario de remoto Backblaze B2 de RcloneView con los campos Remote name, account y key y el botón Add Remote" class="img-large img-center" />

## Paso 3 — Elige la carpeta en la unidad USB

1. Abre un segundo panel del Explorer y elige tus discos locales.
2. Abre la unidad USB y crea una carpeta para la copia, como `NAS-Backup` (clic derecho › **New Folder**).

Ahora deberías ver la carpeta vacía en el panel. En macOS, si la unidad no aparece, explora `/Volumes` y crea un remoto Alias hacia ella (consulta [SSD externo en macOS](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Paso 4 — Crea un trabajo Copy con dos destinos

Usa **Copy**, no **Sync**. Una sincronización unidireccional hace que cada destino coincida con el NAS, así que un archivo eliminado o cifrado en el NAS se elimina o se sobrescribe en la copia en la siguiente ejecución. Copy solo añade y actualiza; nunca elimina archivos del destino.

1. En la pestaña **Home**, haz clic en **Copy**. El cuadro de diálogo del trabajo se abre en **Configure Storage**.
2. Selecciona el origen: `HomeNAS` y la carpeta compartida que quieres proteger, por ejemplo `/photo`.
3. Selecciona el primer destino: `B2Offsite` y una carpeta en tu bucket, por ejemplo `home-nas/photo`.
4. Haz clic en **Add Destination** y selecciona la carpeta USB del paso 3.
5. Escribe un **Job Name** usando solo letras, números, `-` o `_`, por ejemplo `nas-photo-321`.
6. Haz clic en **Next** a través de **Advanced Settings** y **Filtering Settings**; los valores predeterminados sirven para una primera ejecución. Haz clic en **Save to Jobs**.

Ahora deberías ver `nas-photo-321` en Job Manager. Un origen a varios destinos (1:N) es gratuito, y cada destino recibe el mismo contenido.

<img src="/support/images/en/captures/macos/one-to-many-mac-dark-01.png" alt="Cuadro de diálogo de trabajo de RcloneView, paso Configure Storage en macOS, con un origen y dos destinos y el botón Add Destination; este ejemplo usa Google Drive:Photos como origen y Home NAS:Backups y MEGA:Photos como destinos" class="img-large img-center" />

*Ejemplo del cuadro de diálogo Sync con carpetas de demostración. El trabajo Copy usa el mismo paso Configure Storage; tu origen es la carpeta compartida del NAS y tus destinos son B2 y la carpeta USB.*

## Paso 5 — Previsualiza con Dry run

1. En **Job Manager**, selecciona el trabajo y haz clic en **Dry run** (consulta [Ejecutar y gestionar trabajos](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Lee la vista previa: la lista de archivos que se copiarán a cada destino. Un trabajo Copy no lista nada para eliminar.
3. Si la lista es correcta, haz clic en **Run** en la vista previa. Ejecuta exactamente el trabajo que previsualizaste.

Ahora deberías ver el trabajo en marcha en la pestaña **Transfer** de abajo, con el progreso, el número de archivos y el tamaño. La primera ejecución copia todo y es la que más tarda; las siguientes solo copian archivos nuevos y modificados.

## Paso 6 — Comprueba que funcionó

1. En **Job Manager**, haz clic en el icono **History** junto al trabajo. Con varios destinos, cada destino tiene su propia pestaña. El **Status** de la ejecución debería ser **Completed**, con **Files** y **Total Size** rellenados.
2. Abre los detalles del trabajo: **Changed Items** lista cada archivo con la acción **Transferred** (o **Failed**).
3. Explora `B2Offsite` y la carpeta USB en paneles del Explorer y abre algunos archivos.

Si el estado es **Errored**, los detalles muestran qué archivos fallaron. Vuelve a ejecutar el trabajo: los archivos ya copiados se omiten.

<RvCta title="Un trabajo, tres copias de tu NAS" subtitle="RcloneView copia una carpeta compartida del NAS a una unidad USB y a un bucket de Backblaze B2 en un solo trabajo desde tu escritorio, con una vista previa antes de escribir nada." bullets={["Un origen, varios destinos, gratis", "Vista previa con Dry Run antes de cada ejecución", "Ejecuciones nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

Una copia de seguridad que hay que acordarse de ejecutar acaba saltándose. Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) ejecuta el trabajo por ti:

1. En Job Manager, edita `nas-photo-321` y ve al paso **Scheduling**.
2. Elige **Simple** y **Every day**, o elige **Advanced** para fijar una hora exacta con los campos crontab (por ejemplo Minute `0` y Hour `2` para las 2:00 de cada noche, cuando el ordenador está encendido pero sin uso).
3. Haz clic en **Simulate** para ver las próximas ejecuciones y guarda.

Los trabajos programados se ejecutan desde la ventana principal de RcloneView, así que mantén la app abierta (puede quedarse en la bandeja del sistema) e impide que el ordenador entre en reposo a esa hora.

Copy conserva todos los archivos, pero un archivo sobrescrito en el NAS sustituye la versión antigua en la copia. **Keep old versions** (PLUS) en **Advanced Settings** mueve el archivo sustituido a una carpeta de copia con marca de tiempo, y **Versions to keep** limita cuántas de esas carpetas se conservan. La carpeta de copia no debe solaparse con el destino. Consulta [Copias de seguridad con versiones usando backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview).

Para enterarte cuando una ejecución falla, las notificaciones por correo electrónico a través de tu propio servidor SMTP son gratuitas; consulta [Notificaciones de trabajos por correo electrónico](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Sign-in failed** en el remoto del NAS | Contraseña del NAS incorrecta; RcloneView deja de reintentar para que el NAS no bloquee tu IP | Haz clic en **Edit Remote**, corrige la contraseña y luego **Retry** |
| El NAS no está en la lista de detectados | El NAS está en una VLAN u otro segmento de red, donde la detección automática puede no encontrarlo | Añade el remoto por IP con **+ New Remote**. Consulta [Corregir errores de detección de Synology NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| Falta la unidad USB en macOS | Permisos de archivos de macOS, o el volumen no aparece en la lista | Explora `/Volumes` y crea un remoto Alias |
| La ejecución en B2 termina en **Errored** | Clave sin acceso al bucket, o un límite (cap) del bucket | Revisa el acceso de la clave al bucket. Consulta [Corregir errores de subida a Backblaze B2](https://rcloneview.com/support/blog/fix-backblaze-b2-upload-errors-rcloneview) |
| La ejecución nocturna no se produjo | Ordenador en reposo, o la app estaba cerrada | Consulta [Corregir la sincronización programada que no se ejecuta](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |

## Preguntas frecuentes

**¿Puedo instalar RcloneView en el NAS?** No. RcloneView es una app de escritorio con interfaz gráfica y no puede ejecutarse sin pantalla. Para un servidor, ejecuta allí rclone y conecta RcloneView a él mediante **Rclone Connections** en la pestaña Settings.

**¿Por qué no un trabajo Sync con dos destinos?** Sync replica las eliminaciones. Para una copia de seguridad, Copy es la opción más segura; añade **Keep old versions** si también quieres versiones antiguas de los archivos.

**¿Puedo copiar varias carpetas compartidas?** Sí. Crea un trabajo Copy por carpeta compartida, o elige una carpeta superior como origen.

## Qué es gratis y qué necesita PLUS

- Remotos del NAS y de Backblaze B2, Explorer: gratis.
- Trabajo Copy con varios destinos (1:N), Dry Run, Job History: gratis.
- Notificaciones por correo electrónico con tu propio servidor SMTP: gratis.
- Job Scheduling: PLUS.
- Keep old versions (Backup Versioning): PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Practica una restauración antes de necesitarla: copia una carpeta de B2 de vuelta a una carpeta de prueba. [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) recorre cada página del cuadro de diálogo del trabajo.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Backblaze: La estrategia de copia de seguridad 3-2-1](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/) · [Backblaze: Crear y gestionar App Keys](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

---

**Guías relacionadas:**

- [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Programación de trabajos y ejecución automática](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copias de seguridad con versiones usando backup-dir](https://rcloneview.com/support/blog/backup-dir-versioned-sync-rcloneview)
- [Corregir la sincronización programada que no se ejecuta](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview)

<CloudSupportGrid />
