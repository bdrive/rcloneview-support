---
slug: raidrive-for-mac-alternative-mount-cloud-drives-macos-rcloneview
title: "¿RaiDrive para Mac? Monta tus unidades en la nube en macOS — Google Drive, OneDrive y tu NAS como carpetas"
authors:
  - steve
description: "¿No hay RaiDrive para Mac? Monta Google Drive, OneDrive y un NAS SFTP como carpetas en macOS con RcloneView, revísalos en Mount Manager y móntalos al iniciar sesión."
keywords:
  - ¿RaiDrive para Mac? Monta unidades en la nube en macOS
  - RaiDrive para Mac
  - alternativa a RaiDrive en macOS
  - montar Google Drive en Mac como carpeta
  - montar OneDrive en macOS
  - montar un NAS SFTP en Mac
  - RcloneView vs RaiDrive Mac
  - montar unidad en la nube en macOS gratis
  - Mount Manager macOS rclone GUI
tags:
  - RcloneView
  - comparison
  - macos
  - mount
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿RaiDrive para Mac? Monta tus unidades en la nube en macOS — Google Drive, OneDrive y tu NAS como carpetas

:::tip[Respuesta rápida]

- A fecha de junio de 2026, RaiDrive no tiene app para macOS: está centrado en Windows. En un Mac, RcloneView monta Google Drive, OneDrive, un NAS SFTP y más de 90 proveedores como carpetas que abres en el Finder.
- La configuración son unos cuatro pasos por unidad en **Mount Manager**, sin terminal. Mantén RaiDrive en un PC con Windows si allí ya te funciona.
- Los montajes manuales, Mount Manager y los trabajos Copy/Sync unidireccionales son gratuitos. Montar al arrancar es Auto mount (PLUS), y una copia de seguridad nocturna es Job Scheduling (PLUS).

:::

Has pasado de un PC con Windows a un Mac, o tienes ambos en tu escritorio. En Windows, RaiDrive te daba Google Drive y el NAS de la oficina como unidades en el Explorador de archivos. En el Mac buscas "RaiDrive for Mac" y descubres que no existe. Sigues queriendo lo mismo: carpetas en la nube que abras en el Finder, listas al iniciar sesión, y una copia de seguridad que se ejecute sola.

<!-- truncate -->

## De un vistazo

Los datos de RaiDrive proceden de su [página de precios](https://www.raidrive.com/pricing) y de nuestro análisis de la competencia, a fecha de junio de 2026. Los planes cambian, así que revisa la página antes de decidir.

| | RaiDrive (a junio de 2026) | RcloneView |
|---|---|---|
| App para macOS | No — centrado en Windows | Sí: un único .dmg Universal para Intel y Apple Silicon, macOS 12.7 o posterior |
| Montar nubes | Unidad de red en Windows | Carpeta en la ruta que elijas en macOS (nfsmount), gratis |
| Sincronización de carpetas | Sin función de sincronización | Sincronización unidireccional y trabajos Copy, gratis |
| Plan gratuito | Anuncios, hasta 8 unidades, soporte en el foro | Sin anuncios |
| Con escritura en el plan gratuito | Google Drive, OneDrive, Dropbox, Naver MYBOX, WebDAV, SFTP, FTP; el resto, solo lectura | Lectura/escritura, incluidos Amazon S3, Azure y Backblaze B2 |
| Dos cuentas del mismo proveedor a la vez | No es posible | Sí, de 1 a 4 paneles del Explorer |
| Línea de comandos | Ninguna | Pestaña Terminal de rclone integrada |

## Dónde RaiDrive es más fuerte

RaiDrive es una herramienta de montaje para Windows muy capaz, con un catálogo amplio de proveedores, y los analistas destacan su buena transmisión de contenido multimedia desde la nube sin descargarlo antes. Si tu PC con Windows solo necesita letras de unidad para Google Drive, OneDrive, Dropbox, WebDAV, SFTP o FTP, su plan gratuito escribe en todos ellos. No hay motivo para sustituirlo en ese PC.

El hueco es el Mac. Ahí es donde ayuda el resto de esta entrada.

## Dónde encaja RcloneView: tus unidades de RaiDrive, reconstruidas en un Mac

El ejemplo es un pequeño estudio de diseño: Google Drive para las carpetas de clientes, OneDrive para los archivos de contabilidad y un NAS al que se accede por SFTP para el archivo de fotos. Cada uno se convierte en una carpeta dentro de `/Users/Shared/RcloneView/`.

### Paso 1 — Instala RcloneView y añade tus remotos

1. Descarga el .dmg desde [rcloneview.com](https://rcloneview.com/src/download.html) y abre `RcloneView-{version}.dmg` para instalar la app.
2. En la pestaña **Remote**, haz clic en **New Remote** y elige el proveedor. Para Google Drive y Microsoft OneDrive, escribe un **Remote name** y haz clic en **Add Remote**; iniciarás sesión en el navegador ([guía de Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
3. Para el NAS, elige **SFTP** e introduce el host y el inicio de sesión SSH, como en la [guía de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

Ahora deberías ver cada remoto nuevo abierto en un panel del Explorer. Puedes abrir dos remotos uno al lado del otro, incluso dos cuentas de la misma nube.

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="RcloneView en macOS con dos paneles del Explorer: a la izquierda una carpeta Clients de Google Drive y a la derecha la carpeta Clients de otra nube, cada una con tres carpetas de clientes" class="img-large img-center" />

### Paso 2 — Crea un montaje en Mount Manager

1. En la pestaña **Remote**, haz clic en **Mount Manager** y luego en **New mount**.
2. Selecciona el remoto y haz clic en **Browse** para elegir la carpeta que vas a montar, por ejemplo `Clients` en Google Drive.
3. Elige el tipo de montaje: **Standard** ("For opening and saving files, such as documents and photos") o **Media streaming** para vídeos y música. Un montaje Media streaming es de solo lectura.

Ahora deberías ver la ruta del remoto rellenada y los ajustes debajo de las dos tarjetas. También puedes empezar desde un panel abierto del Explorer: selecciona la carpeta y haz clic en el icono Mount de la barra de herramientas del panel.

### Paso 3 — Define la ubicación del montaje y guarda

1. En **Mount location**, haz clic en **Browse** y elige una carpeta vacía, por ejemplo `/Users/Shared/RcloneView/Clients`.
2. Deja **Mount type** en nfsmount, el valor predeterminado de macOS, y **Cache mode** en **writes** (predeterminado). Los campos vacíos muestran en gris los valores propios de rclone.
3. Activa **Open in file manager after mounting** si quieres que el Finder abra la carpeta por ti.
4. Haz clic en **Save and mount**.

Ahora deberías ver la carpeta montada en esa ruta en el Finder, con tus carpetas de Google Drive dentro; con **Open in file manager after mounting** activado, el Finder la abre por ti. Repite los pasos 2 y 3 para OneDrive y el NAS. La lista completa de opciones está en [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Paso 4 — Revisa todos los montajes en una tabla

1. Vuelve a abrir **Mount Manager**. Las columnas son **Status / Source / Mount point / Method / Auto**.
2. Lee la línea de resumen, por ejemplo "2 mounts · 2 mounted · 0 need attention".
3. Usa el menú ⋯ de una fila para **Open folder**, **Copy path**, **Edit**, **Duplicate** o **Delete**.

Ahora deberías ver cada unidad con el estado **Mounted** y el método nfsmount. En la captura, una carpeta `Music` de Google Drive usa el tipo **Media streaming**, y un remoto SFTP llamado `Home NAS` (`Home NAS:/Family Photos`) está montado a su lado.

<img src="/support/images/en/captures/macos/mount-manager-mac-dark-01.png" alt="Mount Manager en macOS con Google Drive Music y la etiqueta Media streaming montado en /Users/Shared/RcloneView/Music y, a su lado, Family Photos del remoto SFTP Home NAS, ambos Mounted con nfsmount, y la línea 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

Si una fila muestra **Error**, indica el motivo de rclone y un botón **Remount**. Si el NAS rechaza tu contraseña, RcloneView deja de reintentar y ofrece **Edit Remote** y **Retry**, para que el NAS no bloquee tu IP tras varios inicios de sesión fallidos.

<RvCta title="Tus unidades en la nube, de vuelta en tu Mac" subtitle="RcloneView monta Google Drive, OneDrive y tu NAS como carpetas del Finder y muestra el estado de cada montaje en una sola tabla." bullets={["Montajes manuales gratis en macOS", "Compilación Universal para Intel y Apple Silicon", "Montaje al arrancar con Auto mount (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

### Paso 5 — Monta al iniciar sesión y haz copias de seguridad programadas

1. En **Settings** > **General**, activa **Launch at login** (gratis).
2. En **Mount Manager**, elige **Edit** en cada fila y activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días). Sin él, montas a mano desde Mount Manager o desde el menú **Mount** del icono de RcloneView en la bandeja.
3. Para la copia de seguridad, abre **Home** > **Job Manager** > **Add Job**. Elige una carpeta local, como `Documents/Invoices`, como origen y el remoto de OneDrive como destino, y haz clic en **Dry run** para previsualizar los archivos.
4. En el paso **Scheduling** del trabajo, elige **Simple** > **Every day**. Ese paso es Job Scheduling (PLUS). Los trabajos programados solo se ejecutan desde la ventana principal de RcloneView, así que mantén la app abierta.

Ahora deberías ver **Auto** marcado en cada montaje en Mount Manager, y las ejecuciones del trabajo listadas como Scheduled en Job History. Si una carpeta local aparece vacía en RcloneView, concede acceso en **Privacy & Security** ([Can't See Local Folders on Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac)).

## Cambiar de equipo

- **De Windows a Mac:** añade cada nube una vez en el Mac (paso 1). Si también usas RcloneView en el PC con Windows, **Export remotes to a file…** allí e **Import remotes from a file…** en el Mac los traslada de una vez. Eso es Remote Import & Export (PLUS; también tiene su propia prueba de 7 días).
- **Las letras de unidad se convierten en rutas.** En un Mac, un montaje es una carpeta en la ruta que elijas, no `G:`. Elige una ruta fija como `/Users/Shared/RcloneView/Clients` para que las apps y los accesos directos la sigan encontrando.
- **Conserva ambos si usas ambos.** RaiDrive puede quedarse en el PC con Windows. Evita montar la misma carpeta de la nube desde dos equipos y editar el mismo archivo en ambos a la vez.

## Elige RaiDrive si…

- Todo tu trabajo ocurre en PC con Windows.
- Solo necesitas letras de unidad para Google Drive, OneDrive, Dropbox, WebDAV, SFTP o FTP, y te parecen bien los anuncios y el límite de 8 unidades del plan gratuito.
- El uso principal es transmitir contenido multimedia desde una unidad asignada en Windows.

## Elige RcloneView si…

- Trabajas en un Mac, o alternas entre Mac, Windows y Linux.
- También quieres un trabajo Copy o Sync junto a tus montajes, previsualizado con Dry Run.
- Escribes en Amazon S3, Azure o Backblaze B2, o abres dos cuentas de la misma nube una al lado de la otra.

## Preguntas frecuentes

**¿Cómo monta RcloneView en macOS?** Con nfsmount de rclone de forma predeterminada; los montajes Media streaming lo usan siempre. Nuestra [explicación de nfsmount](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview) cubre los detalles.

**¿Hay otras herramientas de montaje para Mac?** A fecha de junio de 2026, CloudMounter y Mountain Duck funcionan en macOS y Windows y solo montan. Consulta nuestras comparativas con CloudMounter y Mountain Duck en las guías relacionadas.

## Qué es gratis y qué necesita PLUS

- Montar y desmontar manualmente, Mount Manager, el tipo **Media streaming**: gratis.
- Trabajos Copy y Sync unidireccionales, Dry Run, Job History: gratis.
- Auto mount al arrancar: PLUS.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS (prueba de 7 días con FREE).
- Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Monta la carpeta que más abres y luego añade Auto mount cuando funcione como quieres. Si los montajes no vuelven tras reiniciar, [Soluciona que Auto Mount no funcione al arrancar](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview) repasa las comprobaciones.

**[Descarga RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Precios de RaiDrive](https://www.raidrive.com/pricing)

---

**Guías relacionadas:**

- [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Montar almacenamiento en la nube en macOS: nfsmount, FUSE-T y macFUSE explicados](https://rcloneview.com/support/blog/mount-cloud-storage-on-macos-nfsmount-explained-rcloneview)
- [RcloneView vs CloudMounter: montaje multinube y gestión de archivos comparados](https://rcloneview.com/support/blog/rcloneview-vs-cloudmounter-comparison)
- [RcloneView vs Mountain Duck — Comparativa de montaje y transferencia de almacenamiento en la nube](https://rcloneview.com/support/blog/rcloneview-vs-mountain-duck-comparison)

<CloudSupportGrid />
