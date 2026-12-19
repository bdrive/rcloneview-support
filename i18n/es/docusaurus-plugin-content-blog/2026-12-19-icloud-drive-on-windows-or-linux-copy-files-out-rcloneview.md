---
slug: icloud-drive-on-windows-or-linux-copy-files-out-rcloneview
title: "¿Almacenamiento de iCloud lleno en Windows o Linux? Copia archivos de iCloud Drive a otra nube — OneDrive o Google Drive"
authors:
  - morgan
description: "¿Almacenamiento de iCloud lleno y trabajas en Windows o Linux? Copia archivos de iCloud Drive a OneDrive o Google Drive con RcloneView, compruébalos y luego libera iCloud."
keywords:
  - almacenamiento de iCloud lleno en Windows o Linux copiar archivos de iCloud Drive a otra nube
  - copiar iCloud Drive a OneDrive
  - copiar iCloud Drive a Google Drive
  - iCloud Drive en Linux
  - iCloud Drive en Windows sin iCloud para Windows
  - remoto iclouddrive de rclone
  - liberar almacenamiento de iCloud sin comprar más
  - sacar archivos de iCloud Drive
  - configurar 2FA de iCloud Drive en rclone
tags:
  - RcloneView
  - cloud-migration
  - onedrive
  - google-drive
  - windows
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Almacenamiento de iCloud lleno en Windows o Linux? Copia archivos de iCloud Drive a otra nube — OneDrive o Google Drive

:::tip[Respuesta rápida]

- Conecta iCloud Drive una vez desde la pestaña **Terminal** de RcloneView (contraseña del Apple ID + código 2FA), añade OneDrive o Google Drive con un inicio de sesión en el navegador y ejecuta un trabajo **Copy** de iCloud Drive a la nueva nube.
- Siete pasos, unos 15 minutos de configuración más la copia en sí. Necesitas el iPhone cerca para el código 2FA; el backend de iCloud Drive de rclone es experimental.
- Conectar nubes, Copy, Dry Run, Folder Compare y Job History son gratuitos. Volver a ejecutar la copia automáticamente cada semana requiere Job Scheduling (PLUS), incluido en la prueba gratuita de 14 días.

:::

Tu iPhone dice que el almacenamiento de iCloud está lleno. Ya tienes espacio en OneDrive o Google Drive y prefieres no comprar un plan de iCloud más grande. Pero tu ordenador usa Windows o Linux, sin arrastrar y soltar entre iCloud Drive y otra nube. Esta guía mueve los archivos desde ese ordenador y los comprueba antes de que borres nada en iCloud.

<!-- truncate -->

## Antes de empezar

- **La contraseña de tu Apple ID y un iPhone, iPad o Mac con sesión iniciada en él.** rclone inicia sesión con tu contraseña normal del Apple ID más un código 2FA. No acepta contraseñas específicas de app ([documentación de iCloud Drive de rclone](https://rclone.org/iclouddrive/), a diciembre de 2026).
- **"Access iCloud Data on the Web" activado.** En el iPhone, abre Ajustes > [tu nombre] (Cuenta de Apple) > iCloud y marca **Access iCloud Data on the Web**. Si usas la protección de datos avanzada, lee la nota del paso 2.
- **Una cuenta de OneDrive o Google Drive con suficiente espacio libre** para lo que vas a mover.
- **RcloneView 1.7 o posterior** en Windows (x64) o Linux (x86_64 o ARM64). En Linux, RcloneView necesita una sesión de escritorio (X11 o Wayland) y GTK+ 3.
- **Una idea de qué mover.** En nuestro ejemplo, las carpetas `Scans` y `Kids School` de una familia ocupan 140 GB de un plan de 200 GB y van a OneDrive.

:::caution iCloud Drive es un backend experimental de rclone
rclone clasifica iCloud Drive en el Tier 4, "experimental" ([rclone support tiers](https://rclone.org/tiers/), a diciembre de 2026): puede fallar o cambiar cuando Apple cambia su servicio. Verifica la copia (paso 7) antes de borrar nada. El backend necesita rclone v1.69 o posterior; RcloneView incluye una versión más reciente.
:::

## Paso 1 — Abre la pestaña Terminal

El inicio de sesión de Apple pide un código 2FA durante la configuración, así que el remoto de iCloud Drive se crea con `rclone config` en lugar de con un formulario ([guía de iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)). El Terminal integrado de RcloneView lo ejecuta; no hace falta instalar rclone aparte.

1. Inicia RcloneView.
2. Haz clic en la pestaña **Terminal** en la parte inferior de la ventana.

Ahora deberías ver un símbolo del sistema dentro de RcloneView. Si escribes `rclone` y un espacio, se listan los comandos disponibles.

<img src="/support/images/en/howto/rcloneview-basic/terminal/terminal-bottom.png" alt="Ventana de RcloneView con la pestaña Terminal seleccionada en el panel inferior" class="img-large img-center" />

## Paso 2 — Crea el remoto de iCloud Drive

1. En el Terminal, escribe `rclone config` y pulsa Enter.
2. Escribe `n` para **New remote** y dale un nombre corto, por ejemplo `icloud`.
3. En `Storage>`, escribe `iclouddrive`.
4. Si rclone pregunta por `service`, pulsa Enter para mantener el valor predeterminado `drive` (iCloud Drive).
5. En `apple_id>`, introduce el correo de tu Apple ID. Elige `y` para escribir tu propia contraseña e introdúcela dos veces.
6. En `Edit advanced config?`, responde `n`.
7. En `config_2fa>`, introduce el código de seis dígitos que muestra tu iPhone. También puedes escribir `sms` para recibir el código por mensaje de texto.
8. Confirma con `y` y sal del menú con `q`.

```
rclone config
n                 # New remote
name> icloud
Storage> iclouddrive
apple_id> you@icloud.com
config_2fa> 123456
```

Compruébalo enseguida:

```
rclone lsd icloud:
```

Ahora deberías ver listadas las carpetas de primer nivel de iCloud Drive.

**¿Tienes activada la protección de datos avanzada (ADP)?** La documentación de rclone dice que ADP es compatible, pero Apple puede pedirte que apruebes el inicio de sesión en un dispositivo de confianza después del paso 2FA. Apruébalo. Si `rclone lsd` falla con "Missing PCS cookies from the request", esa aprobación no se completó: activa **Access iCloud Data on the Web**, aprueba el aviso y ejecuta `rclone config reconnect icloud:`.

## Paso 3 — Comprueba el remoto en RcloneView

1. En la pestaña **Remote**, haz clic en **Remote Manager**.
2. Busca el remoto `icloud` en la lista.

Ahora deberías verlo junto a tus otros remotos. Ábrelo en un panel del Explorer como cualquier otra nube y recorre una o dos carpetas.

<img src="/support/images/en/howto/Remote Storage Connection Settings/Connect using CLI/add-icloud-verify-step2.png" alt="Remote Manager de RcloneView con el remoto de iCloud Drive creado con rclone config" class="img-large img-center" />

## Paso 4 — Añade OneDrive o Google Drive

1. Haz clic en **+ New Remote**.
2. En la pestaña **Provider**, elige **Microsoft OneDrive** o **Google Drive**.
3. Introduce un nombre (por ejemplo `onedrive`), omite **Options** y haz clic en **Save**.
4. Inicia sesión en tu cuenta en la ventana del navegador que se abre y permite el acceso.

Ahora deberías ver las carpetas del nuevo remoto en un panel del Explorer. Consulta [Inicio de sesión automático (OneDrive, Box …)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) para ver el flujo completo.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Cuadro de diálogo New Remote de RcloneView en Windows con la lista de proveedores de nube y las pestañas de categoría all, personal, s3_compatible, servers, virtual y business" class="img-large img-center" />

Para Google Drive, RcloneView muestra un aviso cuando el remoto usa el ID de cliente compartido de rclone. Para un traslado grande, sigue primero [Usa tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Paso 5 — Configura un trabajo Copy, no un Sync

Usa **Copy** para este traslado. Copy solo añade archivos al destino. Una sincronización unidireccional (Sync) hace que el destino coincida con el origen, así que borra los archivos del destino que no están en iCloud.

El cuadro de diálogo **Sync** advierte de ello en su primer paso:

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Cuadro de diálogo Sync de RcloneView en Windows en el paso Configure Storage, con Google Drive como origen, un alias de MEGA como destino y el aviso de que una sincronización puede borrar datos existentes en la carpeta de destino" class="img-large img-center" />

1. Abre `icloud:` en el panel izquierdo del Explorer y la carpeta de destino (por ejemplo `onedrive:iCloud-Archive`) en el derecho.
2. En la pestaña **Home**, haz clic en **Copy**.
3. En **Configure Storage**, revisa las carpetas de origen y destino e introduce un **Job Name** como `icloud-to-onedrive` (solo letras, números, `-` y `_`).
4. ¿Quieres también una segunda copia en Google Drive? Haz clic en **Add Destination** y elige una carpeta de Google Drive. Esta copia 1:N es gratuita.
5. Deja **Advanced Settings** con los valores predeterminados. En **Filtering Settings**, puedes omitir los vídeos grandes con **Max file size** si van a otro sitio.

Ahora deberías ver ambas carpetas rellenadas en el paso **Configure Storage**.

## Paso 6 — Previsualiza con Dry Run y luego ejecuta

1. Haz clic en **Dry run**. RcloneView lista lo que se copiaría sin mover nada.
2. Haz clic en **See details** y revisa la lista: las carpetas correctas, nada inesperado.
3. Haz clic en **Run** en la vista previa. Se ejecuta exactamente el trabajo que previsualizaste.
4. Haz clic en **Save to Jobs** si quieres volver a ejecutarlo más tarde desde **Job Manager**.

Ahora deberías ver el progreso de la copia en la pestaña **Transfer** de la parte inferior. Cada archivo pasa por tu ordenador, así que mantenlo despierto y conectado hasta que termine el trabajo.

<RvCta title="Mueve archivos de iCloud Drive desde un PC con Windows" subtitle="RcloneView ejecuta el inicio de sesión de iCloud Drive en su propio Terminal y luego copia, previsualiza y comprueba los archivos en una ventana en lugar de con comandos de rclone." bullets={["Terminal integrado para rclone config", "Vista previa con Dry Run antes de copiar", "Repetición semanal con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Paso 7 — Comprueba que funcionó

No borres nada en iCloud hasta que pasen las tres comprobaciones.

1. **Job History**: abre **Job Manager**, haz clic en el icono **History** junto a `icloud-to-onedrive` y comprueba que el **Status** de la ejecución es **Completed** y que el número de **Files** parece correcto.
2. **Folder Compare**: abre `icloud:Scans` a la izquierda y `onedrive:iCloud-Archive/Scans` a la derecha y haz clic en **Compare** en la pestaña **Home**. Activa **Show left-only files** y **Show different files**. Una lista vacía significa que todo llegó. Si aparecen archivos, selecciónalos y haz clic en **Copy →**.
3. **Comprobación puntual**: abre algunos archivos en la app web de OneDrive, sobre todo PDF grandes y los archivos más recientes.

Después libera el espacio: borra de iCloud Drive las carpetas movidas en tu iPhone (app Archivos) o en iCloud.com.

## Ir más allá

Siguen llegando archivos nuevos a iCloud Drive desde el iPhone. Activa Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) en el paso **Scheduling** del trabajo guardado: el modo **Simple** con **Every week** vuelve a ejecutar el Copy, que copia solo archivos nuevos o modificados. RcloneView debe estar abierto a esa hora. Para recibir un correo tras cada ejecución sin servidor SMTP, añade RcloneView Email Relay (PLUS); con tu propio servidor SMTP, las notificaciones por correo son gratuitas.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| `Missing PCS cookies from the request` (HTTP 423) | La aprobación de la protección de datos avanzada no se completó o el acceso web está desactivado | Activa **Access iCloud Data on the Web**, aprueba el aviso en el iPhone y ejecuta `rclone config reconnect icloud:` |
| `rclone config` no lista `iclouddrive` | RcloneView está conectado a un rclone externo anterior a v1.69 | Actualiza ese rclone o vuelve al rclone integrado en la pestaña Settings → **Rclone Connections** |
| El inicio de sesión falla aunque la contraseña es correcta | Se usó una contraseña específica de app | Usa tu contraseña normal del Apple ID más el código 2FA |
| El remoto dejó de funcionar semanas después | El token de confianza es válido durante 30 días, según la [documentación de rclone](https://rclone.org/iclouddrive/) (a diciembre de 2026) | Ejecuta `rclone config reconnect icloud:` en el Terminal e introduce un nuevo código 2FA |
| "Google Drive daily upload limit reached" | El límite de subida de Google de 750 GB al día ([Google](https://support.google.com/a/answer/172541), a diciembre de 2026) | Vuelve a ejecutar el trabajo al día siguiente. Los archivos ya copiados se omiten |

Para más errores de iCloud Drive, consulta [Soluciona errores de sincronización de iCloud Drive](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview).

## Preguntas frecuentes

**¿Puedo hacerlo también en un Mac?** Sí, los pasos son los mismos en RcloneView para macOS.

**¿Se copiarán las fotos de mi iPhone?** No a través de este remoto. iCloud Drive e iCloud Photos son servicios distintos, e iCloud Photos es un remoto Beta independiente y de solo lectura en RcloneView. Para las fotos nuevas, consulta Siguiente paso.

## Qué es gratis y qué necesita PLUS

- New Remote, la pestaña Terminal y Remote Manager: gratis.
- Trabajos Copy, destinos 1:N, Dry Run y Job History: gratis.
- Folder Compare (básico): gratis.
- Job Scheduling: PLUS.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando los archivos de iCloud Drive estén fuera, lo siguiente que llenará iCloud serán las fotos nuevas del iPhone. RcloneView Mobile puede hacer copia de seguridad de ellas directamente en tu propia nube: explorar y transferir entre 68 nubes es gratis; streaming, sincronización, copia de seguridad de fotos y liberar espacio son PLUS. **Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Consulta [RcloneView Mobile: copia de seguridad, streaming y sincronización del teléfono](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [rclone: Support tiers](https://rclone.org/tiers/)

---

**Guías relacionadas:**

- [iCloud Drive (conexión con la CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [¿Almacenamiento de iCloud lleno? Haz copia de seguridad de las fotos nuevas del iPhone en tu propia nube](https://rcloneview.com/support/blog/icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview)
- [Comprobar y verificar la integridad de archivos en la nube](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Notificaciones de trabajos por correo SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
