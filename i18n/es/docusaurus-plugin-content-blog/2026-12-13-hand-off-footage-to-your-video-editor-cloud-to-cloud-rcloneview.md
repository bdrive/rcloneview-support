---
slug: hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview
title: "Envía el material en bruto al Google Drive de tu editor de vídeo sin descargarlo antes — copia directamente desde Dropbox o tu NAS"
authors:
  - jay
description: "Envía el material en bruto al Google Drive de tu editor sin descargarlo antes: con RcloneView, arrastra los clips desde Dropbox o un Synology NAS directamente a la carpeta compartida."
keywords:
  - enviar material en bruto al Google Drive del editor de vídeo sin descargarlo antes
  - enviar archivos de vídeo grandes al Google Drive del editor
  - copiar de Dropbox a Google Drive sin descargar
  - compartir material en bruto con el editor de vídeo
  - copiar del NAS a una carpeta compartida de Google Drive
  - Google Drive compartido conmigo subir rclone
  - transferencia de archivos de vídeo de nube a nube
  - límite diario de subida de 750 GB de Google Drive material
  - RcloneView arrastrar y soltar entre nubes
tags:
  - RcloneView
  - video-production
  - google-drive
  - dropbox
  - cloud-to-cloud
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Envía el material en bruto al Google Drive de tu editor de vídeo sin descargarlo antes — copia directamente desde Dropbox o tu NAS

:::tip[Respuesta rápida]

- Añade en RcloneView la carpeta compartida de Google Drive del editor como remoto, abre tu Dropbox o NAS en el otro panel y arrastra los clips. RcloneView copia de remoto a remoto, así que no hay ida y vuelta de descarga local y nueva subida.
- Seis pasos, sin terminal. Necesitas: que el editor comparta la carpeta con tu cuenta de Google (con acceso de edición), tu inicio de sesión de Dropbox o del NAS, y RcloneView 1.7 o posterior.
- La copia con arrastrar y soltar, la pestaña Transfer y la parada en el límite diario son gratuitas. Reenviar una carpeta «para el editor» con un temporizador usa Job Scheduling (PLUS).

:::

Terminaste el rodaje, las tarjetas de la cámara A y la cámara B ya están volcadas en Dropbox o en tu Synology NAS, y el editor trabaja en su propio Google Drive. Lo habitual es descargar 200 GB de clips en un portátil que no tiene espacio, volver a subirlos y esperar que la pestaña del navegador aguante toda la noche.

<!-- truncate -->

## Antes de empezar

- **Una carpeta compartida por el editor.** El uso compartido se hace en Google Drive, no en RcloneView: el editor comparte una carpeta como `Incoming – Episode 42` con la cuenta de Google con la que iniciarás sesión y te da acceso de **Editor** ([ayuda de Google sobre compartir](https://support.google.com/drive/answer/2494822)). Con acceso de Viewer ves la carpeta, pero no puedes copiar en ella.
- **Tu origen.** Una cuenta de Dropbox, o un Synology NAS en la misma red con WebDAV, SMB o SFTP activado en DSM.
- **RcloneView 1.7 o posterior** en Windows, macOS o Linux. La parada en el límite diario que se describe abajo llegó con la 1.7.
- **Tiempo.** La configuración lleva unos minutos. La copia en sí depende de tu ancho de banda de subida: los datos van del origen a Google a través de la conexión de tu ordenador, así que mantén el ordenador despierto hasta que la pestaña Transfer diga Success.

## Paso 1 — Conecta el origen de tu material

1. Haz clic en **+ New Remote**.
2. Para Dropbox, elige **Dropbox** en la pestaña **Provider**, omite **Options**, haz clic en **Save** e inicia sesión en la página del navegador que se abre.
3. Para un Synology NAS, deja que la detección automática de RcloneView muestre el NAS, elige **WebDAV** (el predeterminado) e introduce la URL, el puerto y tu usuario y contraseña de DSM. El [tutorial de Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) recoge todos los campos.

Ahora deberías ver el nuevo remoto en un panel del Explorer, con tus carpetas de material.

## Paso 2 — Añade la carpeta del editor como remoto «Shared with me»

Una carpeta que pertenece a otra persona no está en tu propio My Drive, así que un remoto normal de Google Drive no la muestra. Crea un segundo remoto de Google Drive que lea tu lista «Shared with me».

1. Haz clic en **+ New Remote** y selecciona **Google Drive** en la pestaña **Provider**.
2. Ponle un nombre que reconozcas, por ejemplo `editor-shared`.
3. En la pestaña **Options**, haz clic en **Show advanced options**, busca `shared_with_me` y ponlo en **true**.
4. Haz clic en **Save** e inicia sesión con la cuenta de Google con la que el editor compartió la carpeta.

Ahora deberías ver la carpeta del editor en el nivel superior del nuevo remoto. rclone documenta esta opción tanto para listar como para copiar en elementos compartidos ([documentación de rclone para Google Drive](https://rclone.org/drive/)). La [guía de Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) muestra la misma pantalla de Advanced Options.

Si New Remote muestra un aviso de que el ID de cliente compartido de rclone puede ser lento o devolver 403, sigue **How to create your own client ID** antes de enviar un trabajo grande. Nuestra [guía del ID de cliente propio](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) lo explica paso a paso.

## Paso 3 — Abre origen y destino uno al lado del otro

1. En el panel izquierdo, abre tu remoto de Dropbox o del NAS y ve a la carpeta del rodaje, p. ej. `2026/Episode-42/RAW`.
2. En el panel derecho, haz clic en la pestaña **+**, selecciona `editor-shared` y abre la carpeta de entrada del editor.
3. Si los paneles se apilan al revés, cámbialo en **Settings > Layout**.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView en Windows con dos paneles del Explorer uno al lado del otro: la raíz de Google Drive a la izquierda y la lista de carpetas de un segundo remoto a la derecha" class="img-large img-center" />

Ahora deberías ver tus clips en un lado y la carpeta (probablemente vacía) del editor en el otro.

## Paso 4 — Selecciona los clips

1. Haz clic en el primer clip y luego **Shift + Click** en el último para seleccionar un rango.
2. Usa **Ctrl + Click** para añadir o quitar archivos sueltos, como una toma dañada que no quieres enviar.
3. Para comprobar el total antes de enviarlo, haz clic derecho en la selección y elige **Get Size**.

Ahora deberías ver los archivos seleccionados resaltados y, tras **Get Size**, el total que recibirá el editor.

## Paso 5 — Arrástralos a la carpeta del editor

1. Arrastra la selección desde el panel izquierdo y suéltala en el panel derecho.
2. Arrastrar entre dos remotos distintos siempre es un **Copy**, así que no se elimina nada de Dropbox ni del NAS.
3. Confirma el cuadro de diálogo que pregunta si seguro que quieres copiar los elementos a la carpeta de destino.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-01.png" alt="Cuadro de confirmación en RcloneView con el texto Are you sure you want to copy 6 items to 2025 Summer? y la casilla Confirm drag and drop marcada" class="img-large img-center" />

Ahora deberías ver una nueva fila Copy en la pestaña **Transfer**, en la parte inferior de la ventana. Para omitir el cuadro la próxima vez, desmarca **Confirm drag and drop**; puedes volver a activarlo en **Settings > General settings**.

## Paso 6 — Vigila la pestaña Transfer

La pestaña **Transfer** muestra el progreso, la velocidad, el número de archivos y el tamaño de la copia, y una ✕ para cancelarla. Las grabaciones de una hora de varios gigabytes cada una tardan, así que déjala trabajar. Si cancelas por error una transferencia del explorador, aparece un botón **Retry**.

## Comprueba que funcionó

1. En la pestaña **Transfer**, espera a que la fila Copy muestre **Success** y 100 %.
2. Pulsa F5 (Cmd+R en Mac) en el panel derecho para recargar la carpeta del editor.
3. Selecciona allí los clips copiados, haz clic derecho, elige **Get Size** y compara el total con el número que anotaste en el paso 4.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="Tras una copia con arrastrar y soltar en RcloneView: el panel de destino lista las fotos copiadas y la pestaña Transfer muestra un trabajo Copy en Success 100 % con una fila por archivo" class="img-large img-center" />

Cuando los tamaños coincidan, avisa al editor. Abre la carpeta en su propio Google Drive como siempre; no necesita RcloneView.

<RvCta title="Entrega material de nube a nube" subtitle="Copia clips desde Dropbox o tu NAS a la carpeta compartida de Google Drive de un editor arrastrándolos entre dos paneles." bullets={["Arrastrar entre remotos copia, nunca mueve", "Se detiene limpiamente en el límite diario de subida de Google", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## El límite diario de subida de Google Drive

Google permite que cada usuario suba y copie 750 GB a Drive en 24 horas, a diciembre de 2026 ([límites de Google Drive](https://support.google.com/a/answer/172541)). El límite cuenta para la cuenta que hace la copia, que es la tuya. Una temporada completa de material en 6K puede superarlo.

Desde la versión 1.7, RcloneView detiene el trabajo en ese punto con «Google Drive daily upload limit reached» en lugar de reintentar durante días. Vuelve a ejecutar la misma copia cuando se renueve el límite: los archivos ya copiados se omiten y solo sube el resto. No hay ningún ajuste que evite el límite, así que planifica las entregas grandes en dos días. Nuestro artículo sobre el [límite de 750 GB](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) da los detalles.

## Ir más allá

Si envías material nuevo al editor cada pocos días, déjalo en una carpeta `to-editor` del NAS y convierte la entrega en un trabajo Copy guardado de esa carpeta a `editor-shared` ([Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)). Ejecutar a mano un trabajo guardado es gratis, y un **Dry Run** muestra antes lo que se copiaría. **Job Scheduling** (PLUS — incluido en la prueba gratuita de 14 días) lo ejecuta entonces cada hora o cada noche por sí solo, y **Email Notifications** puede avisarte cuando termine: con tu propio servidor SMTP es gratis, y RcloneView Email Relay (PLUS) no necesita configurar correo.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| La carpeta del editor no aparece en `editor-shared` | El remoto no tiene `shared_with_me` activado, o iniciaste sesión con otra cuenta de Google distinta de la que compartió el editor | Edita el remoto, pon `shared_with_me` en **true** y vuelve a autenticarte con la cuenta correcta |
| La carpeta se ve, pero los archivos fallan en la pestaña Transfer | Solo tienes acceso de Viewer | Pide al editor que cambie tu acceso a Editor en Google Drive y vuelve a arrastrar |
| «Google Drive daily upload limit reached» | Alcanzaste la cuota diaria de 750 GB por usuario | Espera a que se renueve y repite la copia; los archivos copiados se omiten ([detalles](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Listado lento o errores 403 en Google Drive | El remoto usa el ID de cliente compartido de rclone | Crea tu propio ID de cliente ([guía](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) |
| **Sign-in failed** en el remoto del NAS | El NAS rechazó la contraseña; RcloneView deja de reintentar para evitar un bloqueo de IP | Haz clic en **Edit Remote**, corrige la contraseña y luego **Retry** ([errores de conexión del NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview)) |

## Preguntas frecuentes

**¿Tengo que descargar los clips a mi ordenador primero?** No. RcloneView copia de un remoto al otro en un solo paso. Los datos pasan por la conexión a internet de tu ordenador, no por un servidor de terceros, así que mantén el ordenador conectado hasta que termine la copia.

**¿El editor necesita una cuenta de RcloneView o la aplicación?** No. Comparte una carpeta desde Google Drive y trabaja en ella como siempre.

**¿Puedo enviar desde Dropbox y el NAS de una vez?** Haz dos arrastres, uno por origen. Ambas copias aparecen como filas separadas en la pestaña Transfer.

## Qué es gratis y qué necesita PLUS

- Añadir remotos, Explorer de dos paneles y copia con arrastrar y soltar entre remotos: gratis
- Pestaña Transfer, Retry en transferencias canceladas y parada en el límite diario: gratis
- Trabajos Copy guardados ejecutados a mano y Dry Run: gratis
- Job Scheduling: PLUS
- Email Notifications: gratis con tu propio servidor SMTP; RcloneView Email Relay es PLUS

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Para una entrega recurrente, guarda la copia como trabajo con [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs). ¿Grabas B-roll con el móvil? RcloneView Mobile te permite explorar y transferir entre 68 nubes gratis, y con PLUS añade streaming, sincronización, copia de seguridad de fotos y liberar espacio: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753) — consulta [RcloneView Mobile para tu teléfono](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Límites de almacenamiento y subida de Google Drive](https://support.google.com/a/answer/172541) · [Compartir archivos desde Google Drive](https://support.google.com/drive/answer/2494822) · [Backend de Google Drive de rclone (`shared_with_me`)](https://rclone.org/drive/)

---

**Guías relacionadas:**

- [Gestión de archivos con RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Integración sencilla de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Haz copia de seguridad del material en bruto de tu canal de YouTube en Backblaze B2 o Wasabi cada noche](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Gestiona Google Drive «Compartido conmigo» — sincroniza y haz copia de seguridad con RcloneView](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [El límite diario de subida de Google Drive, explicado](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
