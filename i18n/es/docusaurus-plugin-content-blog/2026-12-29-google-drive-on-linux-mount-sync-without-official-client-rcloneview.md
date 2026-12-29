---
slug: google-drive-on-linux-mount-sync-without-official-client-rcloneview
title: "Google Drive en Linux en 2026: montar y sincronizar sin cliente oficial"
authors:
  - jay
description: "Google Drive en Linux sin cliente oficial: conéctalo en RcloneView, móntalo en tu gestor de archivos y sincroniza una carpeta para usarla sin conexión, paso a paso."
keywords:
  - "Google Drive en Linux en 2026: montar y sincronizar sin cliente oficial"
  - "Google Drive en Linux"
  - "cliente de Google Drive para Linux"
  - "montar Google Drive en Linux"
  - "sincronizar Google Drive en Linux"
  - "Google Drive Linux GUI"
  - "rclone GUI Linux Google Drive"
  - "carpeta sin conexión de Google Drive en Linux"
  - "client ID propio de Google Drive rclone"
  - "montar Google Drive automáticamente en Linux"
tags:
  - RcloneView
  - linux
  - google-drive
  - mount
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive en Linux en 2026: montar y sincronizar sin cliente oficial

:::tip[Respuesta rápida]

- Google no tiene una app de Drive para el escritorio de Linux. Conecta Drive en RcloneView, móntalo como carpeta para los archivos de cada día y ejecuta un trabajo de sincronización para las carpetas que necesites sin conexión.
- Cinco pasos. Necesitas una cuenta de Google, una sesión de escritorio en X11 o Wayland, GTK+ 3 y FUSE. La terminal solo hace falta para instalar paquetes.
- Montar, la sincronización unidireccional y Dry Run son gratis. Montar al iniciar es Auto mount (PLUS), y las sincronizaciones programadas son Job Scheduling (PLUS).

:::

Has pasado tu escritorio a Linux y tus documentos siguen en Google Drive. El navegador basta para un archivo, pero quieres tener Drive en el gestor de archivos y en cada cuadro de Guardar, además de una carpeta de proyecto que se abra en un tren sin cobertura.

<!-- truncate -->

## Antes de empezar

- **No hay una app oficial que esperar.** Los requisitos del sistema de Google incluyen Drive para ordenadores en Windows y macOS, y sobre Linux dicen: "The desktop version isn't available" (la versión de escritorio no está disponible) ([Ayuda de Google Drive](https://support.google.com/drive/answer/2375082), a fecha de diciembre de 2026).
- **Un escritorio Linux de 64 bits**, x86_64 o aarch64, con X11 o Wayland y GTK+ 3. RcloneView es una aplicación gráfica y no funciona en un servidor sin pantalla.
- **FUSE para montar.** Se recomienda el paquete `fuse3`.
- **RcloneView 1.7 o posterior.** Incluye su propio rclone, así que no hay nada más que descargar.
- **Una carpeta vacía donde montar**, por ejemplo `~/GoogleDrive`.

Montar y sincronizar resuelven problemas distintos, así que decide carpeta por carpeta:

| Quieres… | Usa | Dónde están los archivos |
|---|---|---|
| Abrir, editar y guardar archivos en todo Drive | Montaje | En Google Drive; se obtienen al abrirlos |
| Trabajar en una carpeta sin conexión | Trabajo de sincronización, Drive → ordenador | Una copia completa en tu disco |
| Guardar en Drive una copia de una carpeta local | Trabajo de sincronización o de copia, ordenador → Drive | En tu disco y en Drive |

## Paso 1 — Instala RcloneView

1. Consigue el paquete para tu sistema en la [página de descarga](https://rcloneview.com/src/download.html): `.deb` para Debian y Ubuntu, `.rpm` para Fedora y RHEL, o `.AppImage` para otras distribuciones.
2. Abre una terminal en la carpeta de descargas y ejecuta la línea que corresponda:

```bash
# Debian, Ubuntu and relatives
sudo dpkg -i rclone_view-*-linux-*.deb

# Fedora, RHEL and relatives
sudo rpm -i rclone_view-*-linux-*.rpm

# AppImage
chmod +x RcloneView-*.AppImage && ./RcloneView-*.AppImage
```

3. Si falta `fuse3`, instálalo desde los paquetes de tu propia distribución.

Ahora deberías ver la ventana de RcloneView. No hay paquete en AUR, Snap, Flathub ni en un repositorio apt. La versión de Linux tampoco se actualiza sola, así que vuelve a la página de descarga para obtener versiones nuevas.

## Paso 2 — Conecta Google Drive con tu propio client ID

1. En la pestaña **Remote**, haz clic en **New Remote**, busca `google` y selecciona **Google Drive**.
2. Escribe un **Remote name**, como `GDrive`.
3. Lee el aviso de la parte superior. Sin `client_id`, el remoto usa el client ID compartido de rclone, que puede ir lento o fallar con errores 403.
4. Haz clic en **Show advanced options** y pega tus propios valores en **client_id** y **client_secret**. ¿Aún no los tienes? **How to create your own client ID** abre las instrucciones de rclone, y [nuestra guía](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) muestra todas las pantallas de Google Cloud.
5. Haz clic en **Add Remote**, inicia sesión en Google en el navegador que se abre y permite el acceso.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Cuadro para añadir Google Drive en RcloneView con el aviso sobre el client ID compartido de rclone, el enlace How to create your own client ID, el campo Remote name y Show advanced options" class="img-large img-center" />

Ahora deberías ver tus carpetas de Drive en un panel Explorer. (Las capturas son de Windows; en Linux el cuadro tiene los mismos campos).

Puedes dejar los dos campos vacíos y conectarte igualmente, pero no bases en eso tu uso diario. A fecha de diciembre de 2026, la [documentación de rclone](https://rclone.org/drive/#making-your-own-client-id) dice que el client ID compartido se está retirando y pide a los usuarios que creen el suyo. En cambio, una [publicación del autor de rclone de noviembre de 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) dice que, en lugar de eso, Google limitará mucho su frecuencia de uso a partir del 1 de abril de 2027.

## Paso 3 — Monta Google Drive como carpeta

1. En la pestaña **Remote**, haz clic en **Mount Manager** y luego en **New mount**.
2. Selecciona `GDrive`. Deja la ruta vacía para usar toda Mi unidad, o haz clic en **Browse** y elige una carpeta.
3. Elige la tarjeta **Standard**, pensada para abrir y guardar archivos.
4. Define **Mount location** con tu carpeta vacía, como `/home/you/GoogleDrive`.
5. Deja **Cache mode** en `writes`, el valor predeterminado, y haz clic en **Save and mount**.

Ahora deberías ver que la fila cambia a **Mounted** en Mount Manager. Haz clic en **⋯** › **Open folder** para ir a ella en tu gestor de archivos. La [guía de montaje](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) explica las demás opciones.

## Paso 4 — Sincroniza una carpeta para trabajar sin conexión

Un montaje necesita conexión. Para el proyecto que te llevas al tren, guarda una copia real en el disco.

1. Crea para ello una carpeta nueva y vacía, como `~/Offline/Thesis`. Una sincronización iguala el destino al origen y elimina los archivos sobrantes del destino, así que nunca apuntes a una carpeta que contenga otros archivos.
2. En la pestaña **Home**, haz clic en **Sync**.
3. En **Configure Storage**, usa los iconos de carpeta para poner la carpeta de Drive en **Source** y la nueva carpeta local en **Destination**.
4. Deja **Sync direction** en **Modifying destination only**.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Cuadro Sync de RcloneView en Configure Storage con Google Drive como origen, un segundo remoto como destino, Modifying destination only seleccionado y una advertencia de que la sincronización puede eliminar datos del destino" class="img-large img-center" />

5. Haz clic en **Next** y luego en **Dry run**. Comprueba cuántos archivos se transferirán y eliminarán. En una primera ejecución hacia una carpeta vacía no debería eliminarse nada.
6. Haz clic en **Run** en la vista previa.
7. Para reutilizar la configuración, haz clic en **Save to Jobs** y ponle un nombre como `thesis-offline`.

Ahora deberías ver cómo llegan los archivos en la pestaña **Transfer**. En la captura el destino es otra nube; para una copia sin conexión, el tuyo es la carpeta local.

Los cambios que hagas en la copia sin conexión no vuelven a Drive. La siguiente sincronización los sobrescribe con la versión de Drive, así que guarda los cambios a través del montaje o ejecuta un trabajo de copia aparte de tu ordenador a Drive. **Bidirection** combina ambos lados, pero es Beta, así que no le confíes tu única copia de nada. [Copy vs Sync vs Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview) compara los tipos de trabajo.

## Paso 5 — Recupera el montaje tras reiniciar

Un montaje iniciado a mano desaparece al reiniciar. **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días) lo vuelve a iniciar:

1. En **Mount Manager**, abre **⋯** › **Edit** en la fila `GDrive` y activa **Auto mount**.
2. En **Settings** › **General**, activa **Launch at login**. Añade **Start minimized** si solo quieres el icono de la bandeja.

Ahora deberías ver `GDrive` marcado en la columna **Auto**. Tras tu próximo inicio de sesión, la carpeta se llena cuando RcloneView ha arrancado. Con la licencia gratuita, inicia el montaje tú mismo desde el menú **Mount** del icono de la bandeja.

## Comprueba que ha funcionado

1. Guarda un pequeño archivo de texto en `~/GoogleDrive` desde cualquier aplicación. Espera unos segundos y abre drive.google.com: el archivo está ahí.
2. Abre **Job Manager** y haz clic en el icono **History** junto al trabajo guardado. Tras una ejecución desde Job Manager, **Status** muestra **Completed**, con el número de archivos y el tamaño total.
3. Desactiva la Wi-Fi y abre un archivo de `~/Offline/Thesis`. Se abre desde tu disco.

<RvCta title="Pon Google Drive en tu gestor de archivos de Linux" subtitle="RcloneView monta Google Drive como carpeta y sincroniza las carpetas que necesitas sin conexión, desde una sola ventana en tu escritorio Linux." bullets={["Paquetes nativos .deb, .rpm y AppImage", "El montaje manual y la sincronización unidireccional son gratis", "Auto mount al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ve más allá

- **Actualiza la copia sin conexión de forma programada.** Edita el trabajo guardado y, en el paso **Scheduling**, elige **Simple** y **Every day**. Es Job Scheduling (PLUS) y se ejecuta mientras RcloneView está abierto. Consulta [Programación de trabajos y ejecución automática](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Conserva lo que una sincronización reemplazaría.** Activa **Keep old versions** (PLUS) en **Advanced Settings**. Los archivos sobrescritos y eliminados pasan a una carpeta de copia de seguridad con fecha.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Las carpetas cargan lento o devuelven 403 | El remoto sigue usando el client ID compartido de rclone | Añade el tuyo (paso 2). Consulta [Google Drive lento o con 403 en rclone](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview) |
| Funciona una semana y luego aparece `invalid_grant` | Tu app de Google Cloud está en **Testing**, donde un inicio de sesión dura 7 días ([Google](https://support.google.com/cloud/answer/15549945), a fecha de diciembre de 2026) | Inicia sesión de nuevo o publica la app |
| `"fusermount3": executable file not found in $PATH` | Falta `fuse3` | Instálalo y haz clic en **Remount**. Consulta la [solución de fusermount3](https://rcloneview.com/support/blog/fusermount3-not-found-in-path-linux-mount-fix-rcloneview) |
| Un documento u hoja de Google ocupa 0 bytes en el montaje | rclone no puede saber su tamaño antes de descargarlo ([documentación de rclone](https://rclone.org/drive/#limitations-of-google-docs)) | Ábrelo en el navegador |
| No hay icono en la bandeja | Falta la biblioteca AppIndicator | Instala `libayatana-appindicator3-1`. Consulta [Recuperar el icono de la bandeja](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview) |

## FAQ

**¿Se incluyen los documentos de Google en la carpeta sin conexión?** De forma predeterminada, no. Los filtros predefinidos de RcloneView dejan los archivos de Google Docs fuera de los trabajos de sincronización. Si desactivas ese filtro en **Filtering Settings**, rclone los exporta como archivos de Office, por ejemplo `.docx` y `.xlsx`, según [su documentación](https://rclone.org/drive/#import-export-of-google-documents).

**Ya uso rclone. ¿Tengo que empezar de cero?** No hace falta. RcloneView funciona con un `rclone.conf` estándar. **Settings** › **Embedded Rclone** › **Local Rclone config location** define qué archivo lee.

## Qué es gratis y qué necesita PLUS

- Remoto de Google Drive y aviso del client ID: gratis.
- Montaje manual y Mount Manager: gratis.
- Sincronización unidireccional, trabajos de copia, Dry Run y Job History: gratis.
- Auto mount, Job Scheduling y **Keep old versions**: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Si los archivos que abres a menudo van lentos, ajusta después la caché del montaje. [Los ajustes de caché que importan](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) se escribió en Windows, pero los campos son los mismos.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Ayuda de Google Drive: requisitos del sistema](https://support.google.com/drive/answer/2375082) · [rclone: Google Drive](https://rclone.org/drive/) · [Foro de rclone: acción necesaria para usuarios de Google Drive](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005) · [Google: gestionar la audiencia de la app](https://support.google.com/cloud/answer/15549945)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Usa tu propio client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Haz que un Google Drive montado se parezca a Drive para ordenadores](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)
- [Copy, Sync y Move: diferencias explicadas](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Montaje automático al iniciar](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)

<CloudSupportGrid />
