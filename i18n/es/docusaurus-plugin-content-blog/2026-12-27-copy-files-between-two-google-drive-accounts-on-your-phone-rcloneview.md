---
slug: copy-files-between-two-google-drive-accounts-on-your-phone-rcloneview
title: "Copia archivos entre dos cuentas de Google Drive en tu teléfono, de nube a nube — con RcloneView Mobile"
authors:
  - casey
description: "Copia una carpeta de una cuenta de Google Drive a otra en tu iPhone o Android con RcloneView Mobile: añade ambas cuentas, revisa la vista previa y ejecuta la copia."
keywords:
  - copiar archivos entre dos cuentas de Google Drive en el teléfono
  - transferir archivos entre cuentas de Google Drive Android
  - transferir archivos entre cuentas de Google Drive iPhone
  - copiar de Google Drive a Google Drive en el teléfono
  - mover carpeta de Google Drive a otra cuenta
  - dos cuentas de Google Drive en una app
  - rclone Android de Google Drive a Google Drive
  - app de transferencia de nube a nube
  - trabajo de sincronización de RcloneView Mobile
tags:
  - RcloneView
  - google-drive
  - mobile
  - cloud-to-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copia archivos entre dos cuentas de Google Drive en tu teléfono, de nube a nube — con RcloneView Mobile

:::tip[Respuesta rápida]

- Añade ambas cuentas de Google a RcloneView Mobile y crea un trabajo de Sync (PLUS) desde una carpeta de un Drive hacia una carpeta del otro. Elige **Backup**, que nunca elimina nada en el destino.
- Seis pasos, sin ordenador ni terminal. Ten a mano los datos de acceso de ambas cuentas de Google y usa Wi-Fi.
- Añadir cuentas, explorar, descargar y subir es gratis, así que puedes pasar unos cuantos archivos sin PLUS.
- Consigue la app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Una cuenta de Google está llena, o es la antigua que vas a dejar, y sus carpetas deben estar en la otra cuenta. Lo único que tienes a mano es un teléfono. Compartir cada archivo y hacer copias a mano sirve para tres documentos, pero no para un árbol de carpetas con años de escaneos.

<!-- truncate -->

## Configúralo

### Paso 1 — Añade ambas cuentas de Google

1. Instala **RcloneView: Photo Backup** desde Google Play o el App Store. Es el nombre de RcloneView Mobile en las tiendas.
2. Toca **Add manually** y luego Google Drive en el selector **Add a cloud**. Ponle un nombre según su función, por ejemplo `Drive Old`.
3. Inicia sesión en la página de Google, que se abre dentro de la app, y permite el acceso.
4. Añade Google Drive otra vez desde la pestaña **Home** como `Drive New`. Antes de permitir el acceso, lee la dirección en la página de Google. Tiene que ser la segunda cuenta.

Ahora deberías ver `Drive Old` y `Drive New` en «My clouds». Abre cada una y busca una carpeta que sepas que le pertenece.

**Si usas RcloneView Desktop,** hay una vía mejor para Google Drive. Los remotos añadidos en el teléfono usan el ID de cliente que comparten todos los usuarios de rclone, y el autor de rclone [informó en el foro de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) en noviembre de 2026 de que tendrá un límite de solicitudes muy estricto a partir del 1 de abril de 2027. Configura ambas cuentas en el ordenador con [tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). Después abre allí **Send to Mobile**, toca «Import from Desktop» en el teléfono, escanea el código QR e introduce el PIN de 6 dígitos.

### Paso 2 — Elige la carpeta de origen

1. Abre la pestaña **Sync** e inicia un **New Sync job** (PLUS).
2. En **Choose a source**, toca `Drive Old`.
3. En **Source folder**, toca **Change** y abre la carpeta que quieres copiar. Se copia todo lo que contiene.
4. Toca **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-source-ios-dark-01.png" alt="New Sync job de RcloneView Mobile, paso 1 de 5, Choose a source: una lista con My Device y tres nubes de demostración, una seleccionada, y la carpeta de origen /Photos con el botón Change" class="img-phone img-center" />

Ahora deberías estar en el paso 2 de 5. Las capturas muestran servidores de demostración; en tu lista aparecen los nombres de los dos Drive.

### Paso 3 — Elige la carpeta de destino

1. En **Choose a destination**, toca `Drive New`. La cuenta de origen aparece atenuada con «Same as source — not selectable», así que no puedes elegirla por error.
2. En **Destination folder**, toca **Change** y crea una carpeta nueva, por ejemplo `From old account`. Una carpeta aparte mantiene la copia separada de lo que ya hay.
3. Revisa la línea **Full path** y toca **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-destination-ios-dark-01.png" alt="New Sync job de RcloneView Mobile, paso 2 de 5, Choose a destination: la nube de origen aparece atenuada y no se puede seleccionar, hay otra nube seleccionada y se muestra la ruta completa de la carpeta de destino" class="img-phone img-center" />

Ahora deberías ver el paso 3, **Choose the operation**.

### Paso 4 — Elige Backup, no Sync

1. Toca **Backup**, marcado como SAFE y «Same as rclone copy».
2. Toca **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-operation-ios-dark-01.png" alt="RcloneView Mobile, paso 3 de 5, Choose the operation: está seleccionado Backup, marcado como SAFE, y Sync, marcado como CAUTION, avisa de que los archivos que faltan en el origen se eliminan del destino" class="img-phone img-center" />

| | Backup | Sync |
|---|---|---|
| Archivos nuevos en el origen | Se copian | Se copian |
| Archivos modificados | Sobrescriben el destino | Sobrescriben el destino |
| Archivos que solo existen en el destino | Se conservan | **Se eliminan** |

**Sync** hace que la carpeta de destino coincida con el origen. Si apunta a una carpeta con otros archivos, los elimina. Para una copia única entre cuentas, no lo necesitas.

### Paso 5 — Define cuándo se ejecuta

1. En **When to run?**, elige «Manual only».
2. En la última pantalla, pon nombre al trabajo y deja **Wi-Fi only** activado.
3. Lee el resumen y toca **Create job**.

Ahora deberías ver el trabajo en la pestaña **Sync**.

## Vista previa y ejecución

### Paso 6 — Revisa la lista antes de copiar nada

1. Abre el trabajo y usa **Preview changes**. Es una ejecución de prueba que no copia nada.
2. Revisa ADD, UPDATE y DELETE. En un **Backup** a una carpeta nueva, todo debería estar en ADD y DELETE debería estar vacío.
3. Si la lista es correcta, ejecuta el trabajo. También puedes iniciarlo más tarde con **Run now**.
4. Si la copia es larga, mantén la app abierta y el teléfono conectado al cargador.

Ahora deberías ver el progreso con un recuento de archivos y un botón **Stop**.

«De nube a nube» significa que no tienes que guardar los archivos en el teléfono y volver a subirlos tú. No significa que el teléfono no haga nada: cuenta con que los datos pasan por su conexión, bajando de una cuenta y subiendo a la otra. Por eso conviene dejar **Wi-Fi only** activado.

## Comprueba que funcionó

1. Cuando termine la ejecución, lee el resultado: el número de Transferred debería coincidir con la vista previa y Failed debería ser 0.
2. En **Home**, abre `Drive New`, ve a `From old account` y abre algunos archivos.
3. Usa **Preview changes** una vez más. Si no cambió nada en el origen, ADD debería estar vacío o mostrar solo lo que falta por copiar.
4. Deja los originales en `Drive Old` hasta que lo hayas comprobado.

**Consigue RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Qué pasa con Documentos, Hojas de cálculo y Presentaciones de Google

No son archivos corrientes, así que no llegan tal como salieron. A fecha de diciembre de 2026, la [página de Google Drive de rclone](https://rclone.org/drive/) indica que los exporta de forma predeterminada como `.docx`, `.xlsx` y `.pptx` y que no los vuelve a convertir al subirlos. En la cuenta nueva obtienes archivos de Office. Si un documento tiene que seguir siendo un documento de Google, compártelo con la otra cuenta y [haz allí una copia](https://support.google.com/docs/answer/49114).

## Unos pocos archivos, sin PLUS

**Copy** y **Move** en el explorador de archivos se quedan dentro de una misma nube, así que no pueden pasar de una cuenta a otra. Para unos pocos archivos:

1. En `Drive Old`, abre el menú «⋯» del archivo y toca **Download**.
2. En `Drive New`, inicia una subida, elige **Files** y selecciona el archivo descargado.

Ocupa espacio en el teléfono, pero es gratis.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Salir de la app durante una ejecución que iniciaste | Continúa en iOS 26 o posterior, como Live Activity; iOS puede terminarla igualmente. Por debajo de iOS 26, unos 30 segundos | Continúa en segundo plano |
| «Run automatically» (PLUS), si quieres repeticiones | iOS decide cuándo; no hay hora exacta. Si no puede ejecutarse en una hora, recibes una notificación para tocar | Se ejecuta a la hora fijada una vez permitido «Alarms & reminders» |
| Dónde guarda **Download** | App Files > RcloneView | Download/RcloneView |
| Conseguir PLUS | Compra dentro de la app | Una clave de licencia o importación por QR desde RcloneView Desktop |

«Notify me» es un recordatorio en ambos: lo tocas para iniciar el trabajo.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Ambas entradas muestran los mismos archivos | La página de Google inició sesión otra vez con la primera cuenta | Elimina la segunda entrada desde su menú «⋯» (tus archivos siguen en la nube) y repite el paso 1 |
| «Sync is a PLUS feature» | La app está en la versión gratuita | Activa PLUS o usa la vía de descargar y subir |
| La copia es lenta o Google avisa de un límite de solicitudes | El ID de cliente compartido está saturado o hay muchos archivos pequeños | Espera y ejecuta el trabajo de nuevo, o importa remotos con tu propio ID de cliente ([por qué va lento](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)) |
| Una copia muy grande se detiene a medias | Los límites de Google Workspace permiten a cada usuario [750 GB de subidas y copias en 24 horas](https://support.google.com/a/answer/172541) (a fecha de diciembre de 2026), o la cuenta nueva está llena | Comprueba el espacio libre y ejecuta el trabajo de nuevo al día siguiente. Los archivos ya copiados se omiten |
| Aparece «Re-authenticate» | El inicio de sesión de esa cuenta ha caducado | Tócalo e inicia sesión con la misma cuenta |

## Qué es gratis y qué necesita PLUS

- Añadir ambas cuentas de Google, a mano o por QR: gratis
- Explorar, descargar y subir: gratis
- Trabajos de Sync con **Backup**, **Sync** y **Preview changes**: PLUS

iPhone: compra PLUS dentro de la app. Android: usa una clave de licencia o la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Si vas a dejar la cuenta antigua para siempre, sigue la guía para [pasar el Google Drive del centro educativo a una cuenta personal](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview); sus comprobaciones sirven para cualquier cuenta que estés a punto de perder. Si también usas RcloneView Desktop, un solo QR importa todos sus remotos al teléfono y una licencia PLUS cubre ambas apps.

**Consigue RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Backend de Google Drive de rclone](https://rclone.org/drive/) · [Google: límites de almacenamiento y subida](https://support.google.com/a/answer/172541) · [Foro de rclone: anuncio sobre el ID de cliente de Google Drive](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guías relacionadas:**

- [Usa tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [¿Te gradúas? Pasa el Google Drive del centro educativo a una cuenta personal](https://rcloneview.com/support/blog/graduating-move-school-google-drive-to-personal-account-rcloneview)
- [Sincroniza dos cuentas de Google Drive en un ordenador](https://rcloneview.com/support/blog/sync-two-google-drive-accounts-rcloneview)
- [Copy, Sync y Move: ¿cuál elimina archivos?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
